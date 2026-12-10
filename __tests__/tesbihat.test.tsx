import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { Alert, Text, TextInput } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DEFAULT_TESBIHAT, DHIKR_IDS, DHIKRS } from '../src/data/tesbihat';
import { en } from '../src/i18n/translations/en';
import { tr } from '../src/i18n/translations/tr';
import { TesbihatScreen } from '../src/screens';
import { SettingsProvider } from '../src/settings';
import {
  addCustomDhikr,
  isModified,
  parseTesbihatGroups,
  removeDhikr,
  resetGroup,
  updateDhikr,
} from '../src/utils/tesbihat';

// İlk çalıştırmada modül dönüştürme yavaş olabiliyor
jest.setTimeout(20000);

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

describe('default dhikr', () => {
  test('every dhikr has a reading and a meaning in both languages', () => {
    for (const id of DHIKR_IDS) {
      expect(DHIKRS[id].reading.length).toBeGreaterThan(0);
      expect(tr.tesbihat.meanings[id].length).toBeGreaterThan(0);
      expect(en.tesbihat.meanings[id].length).toBeGreaterThan(0);
    }
  });

  test('groups for after prayer, morning, evening and bedtime are filled', () => {
    expect(DEFAULT_TESBIHAT.afterPrayer.length).toBeGreaterThan(3);
    expect(DEFAULT_TESBIHAT.morning.length).toBeGreaterThan(3);
    expect(DEFAULT_TESBIHAT.evening.length).toBeGreaterThan(3);
    expect(DEFAULT_TESBIHAT.bedtime.length).toBeGreaterThan(3);
    expect(DEFAULT_TESBIHAT.mine).toEqual([]);
  });
});

describe('editing groups', () => {
  const defaults = parseTesbihatGroups(null);

  test('add, update and remove a custom dhikr', () => {
    let groups = addCustomDhikr(
      defaults,
      'mine',
      { reading: '  Lâ havle  ', arabic: ' ', target: 0 },
      'custom-a',
    );
    expect(groups.mine).toEqual([
      {
        kind: 'custom',
        id: 'custom-a',
        reading: 'Lâ havle',
        arabic: undefined,
        meaning: undefined,
        target: 1,
      },
    ]);
    groups = updateDhikr(groups, 'mine', 'custom-a', {
      reading: 'Lâ havle ve lâ kuvvete illâ billâh',
      meaning: 'Güç ve kuvvet ancak Allah’ındır',
      target: 100,
    });
    expect(groups.mine[0]).toMatchObject({
      reading: 'Lâ havle ve lâ kuvvete illâ billâh',
      meaning: 'Güç ve kuvvet ancak Allah’ındır',
      target: 100,
    });
    expect(removeDhikr(groups, 'mine', 'custom-a').mine).toEqual([]);
    expect(addCustomDhikr(defaults, 'mine', { reading: ' ', target: 3 })).toBe(
      defaults,
    );
  });

  test('built-in dhikr only change their count and can be restored', () => {
    let groups = updateDhikr(defaults, 'bedtime', 'allahuEkber', {
      reading: 'ignored',
      target: 33,
    });
    expect(groups.bedtime.find(x => x.id === 'allahuEkber')).toEqual({
      kind: 'default',
      id: 'allahuEkber',
      target: 33,
    });
    groups = removeDhikr(groups, 'bedtime', 'ayetelKursi');
    groups = addCustomDhikr(groups, 'bedtime', { reading: 'X', target: 3 }, 'c');
    expect(isModified(groups, 'bedtime')).toBe(true);

    groups = resetGroup(groups, 'bedtime');
    expect(isModified(groups, 'bedtime')).toBe(false);
    // kullanıcının eklediği zikir korunur
    expect(groups.bedtime.map(x => x.id)).toContain('c');
  });

  test('parsing keeps valid items and seeds missing groups', () => {
    const groups = parseTesbihatGroups({
      afterPrayer: [
        { kind: 'default', id: 'istigfar', target: 5 },
        { kind: 'default', id: 'unknown', target: 5 },
        { kind: 'custom', id: 'c1', reading: 'Hû', target: 99999 },
        { kind: 'custom', id: 'c1', reading: 'Tekrar', target: 3 },
        { kind: 'custom', id: 'c2', reading: '', target: 3 },
        'bozuk',
      ],
    });
    expect(groups.afterPrayer).toEqual([
      { kind: 'default', id: 'istigfar', target: 5 },
      {
        kind: 'custom',
        id: 'c1',
        reading: 'Hû',
        arabic: undefined,
        meaning: undefined,
        target: 9999,
      },
    ]);
    expect(groups.morning).toBe(DEFAULT_TESBIHAT.morning);
  });
});

const textOf = (tree: ReactTestRenderer.ReactTestRenderer) =>
  tree.root
    .findAllByType(Text)
    .map(node => [node.props.children].flat().join(''))
    .join('\n');

const pressText = async (
  tree: ReactTestRenderer.ReactTestRenderer,
  label: string,
) => {
  const target = tree.root.find(
    node =>
      typeof node.props.onPress === 'function' &&
      node.findAllByType(Text).some(t => String(t.props.children) === label),
  );
  await ReactTestRenderer.act(async () => target.props.onPress());
};

test('user can add a dhikr of their own, count it and delete it', async () => {
  await AsyncStorage.clear();
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <SettingsProvider>
          <TesbihatScreen visible onClose={jest.fn()} />
        </SettingsProvider>
      </SafeAreaProvider>,
    );
  });
  expect(textOf(tree)).toContain('Estağfirullâh');

  await pressText(tree, 'Yatmadan önce');
  expect(textOf(tree)).toContain('Uyumadan önce okunan zikirler');

  await pressText(tree, 'Zikirlerim');
  expect(textOf(tree)).toContain('Henüz kendi zikrin yok');

  // Formu aç, zikri yaz, 7 kez seç ve kaydet
  await pressText(tree, 'Zikir ekle');
  const reading = tree.root
    .findAllByType(TextInput)
    .find(node => node.props.accessibilityLabel === 'Zikir')!;
  await ReactTestRenderer.act(async () =>
    reading.props.onChangeText('Yâ Latîf'),
  );
  await pressText(tree, '7');
  await pressText(tree, 'Kaydet');

  const saved = JSON.parse((await AsyncStorage.getItem('@namazim/tesbihat'))!);
  expect(saved.mine).toEqual([
    expect.objectContaining({ kind: 'custom', reading: 'Yâ Latîf', target: 7 }),
  ]);
  expect(textOf(tree)).toContain('Yâ Latîf');

  const counter = tree.root.find(
    node =>
      typeof node.props.onPress === 'function' &&
      node.props.accessibilityLabel === 'Saymak için dokun: 0/7',
  );
  await ReactTestRenderer.act(async () => counter.props.onPress());
  expect(
    tree.root.findAll(
      node => node.props.accessibilityLabel === 'Saymak için dokun: 1/7',
    ).length,
  ).toBeGreaterThan(0);

  // Düzenle → sil → onayla
  jest
    .spyOn(Alert, 'alert')
    .mockImplementation((_title, _message, buttons) =>
      buttons?.find(b => b.style === 'destructive')?.onPress?.(),
    );
  await pressText(tree, 'Düzenle');
  const remove = tree.root.find(
    node =>
      typeof node.props.onPress === 'function' &&
      node.props.accessibilityLabel === 'Yâ Latîf zikrini sil',
  );
  await ReactTestRenderer.act(async () => remove.props.onPress());
  expect(
    JSON.parse((await AsyncStorage.getItem('@namazim/tesbihat'))!).mine,
  ).toEqual([]);

  // Panelin kapanış animasyonunu bekleyip ağacı kaldır
  await ReactTestRenderer.act(
    () => new Promise<void>(resolve => setTimeout(resolve, 400)),
  );
  await ReactTestRenderer.act(async () => tree.unmount());
});
