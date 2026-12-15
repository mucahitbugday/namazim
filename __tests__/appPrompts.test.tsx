import React from 'react';
import { Linking, Share, Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps } from '@react-native-firebase/app';
import { getString } from '@react-native-firebase/remote-config';
import { AppUpdateSheet, RateAppSheet, SideMenu } from '../src/components';
import { APP_VERSION } from '../src/constants/app';
import {
  resetLaunchRecord,
  useAppUpdate,
  useRatePrompt,
} from '../src/hooks/useAppPrompts';
import { PLAY_STORE_URL } from '../src/services/appStore';
import { SettingsProvider } from '../src/settings';
import {
  answerRating,
  compareVersions,
  countLaunch,
  decideUpdate,
  INITIAL_RATE_STATE,
  parseNotes,
  parseRateState,
  RATE_ASK_AGAIN_AFTER,
  RATE_FIRST_ASK,
  shouldAskRating,
  UPDATE_REMIND_AFTER_MS,
} from '../src/utils/appPrompts';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

const wrap = (node: React.ReactNode) => (
  <SafeAreaProvider>
    <SettingsProvider>{node}</SettingsProvider>
  </SafeAreaProvider>
);

const textOf = (tree: ReactTestRenderer.ReactTestRenderer) =>
  tree.root
    .findAllByType(Text)
    .map(node => [node.props.children].flat().join(''))
    .join('\n');

const press = (tree: ReactTestRenderer.ReactTestRenderer, label: string) =>
  ReactTestRenderer.act(() =>
    // Panelin arka planı da aynı etiketi taşır; ikisi de aynı işi yapar
    tree.root
      .findAll(
        node =>
          node.props.accessibilityLabel === label &&
          typeof node.props.onPress === 'function',
      )[0]
      .props.onPress(),
  );

const hasLabel = (tree: ReactTestRenderer.ReactTestRenderer, label: string) =>
  tree.root.findAll(node => node.props.accessibilityLabel === label).length > 0;

beforeEach(async () => {
  await AsyncStorage.clear();
  resetLaunchRecord();
  jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
});

afterEach(() => {
  jest.restoreAllMocks();
  (getApps as jest.Mock).mockReturnValue([]);
  (getString as jest.Mock).mockReturnValue('');
});

describe('update decision', () => {
  test('compares versions numerically', () => {
    expect(compareVersions('1.2.10', '1.2.9')).toBe(1);
    expect(compareVersions('1.2', '1.2.0')).toBe(0);
    expect(compareVersions('v2.0.0', '10.0.0')).toBe(-1);
    expect(compareVersions('1.x', '1.0')).toBeNull();
    expect(compareVersions('', '1.0')).toBeNull();
  });

  test('splits notes on new lines, "\\n" and "|" and drops bullets', () => {
    expect(parseNotes('- Yeni rehber\\nHata düzeltmeleri | • Hız\n\n')).toEqual(
      ['Yeni rehber', 'Hata düzeltmeleri', 'Hız'],
    );
  });

  const config = { latestVersion: '1.3.0', minVersion: '', notes: 'A|B' };
  const now = 1_000_000_000_000;

  test('offers only a newer version', () => {
    expect(decideUpdate('1.3.0', config, null, now)).toEqual({ kind: 'none' });
    expect(decideUpdate('1.4.0', config, null, now)).toEqual({ kind: 'none' });
    expect(decideUpdate('1.0.0', null, null, now)).toEqual({ kind: 'none' });
    expect(
      decideUpdate('1.0.0', { ...config, latestVersion: 'bad' }, null, now),
    ).toEqual({ kind: 'none' });
    expect(decideUpdate('1.2.0', config, null, now)).toEqual({
      kind: 'optional',
      version: '1.3.0',
      notes: ['A', 'B'],
    });
  });

  test('"later" snoozes the same version for a few days, not a newer one', () => {
    const snoozed = { version: '1.3.0', at: now - 1000 };
    expect(decideUpdate('1.2.0', config, snoozed, now).kind).toBe('none');
    expect(
      decideUpdate('1.2.0', config, snoozed, now + UPDATE_REMIND_AFTER_MS).kind,
    ).toBe('optional');
    expect(
      decideUpdate('1.2.0', { ...config, latestVersion: '1.4.0' }, snoozed, now)
        .kind,
    ).toBe('optional');
  });

  test('versions below the minimum must update, even after "later"', () => {
    const strict = { ...config, minVersion: '1.2.5' };
    const snoozed = { version: '1.3.0', at: now };
    expect(decideUpdate('1.2.0', strict, snoozed, now).kind).toBe('required');
    expect(decideUpdate('1.2.5', strict, null, now).kind).toBe('optional');
  });
});

describe('rating decision', () => {
  test('asks after a few launches, again later, and never after an answer', () => {
    let state = INITIAL_RATE_STATE;
    for (let i = 1; i < RATE_FIRST_ASK; i++) {
      state = countLaunch(state);
      expect(shouldAskRating(state)).toBe(false);
    }
    state = countLaunch(state);
    expect(shouldAskRating(state)).toBe(true);

    state = answerRating(state, 'later');
    expect(shouldAskRating(state)).toBe(false);
    for (let i = 0; i < RATE_ASK_AGAIN_AFTER; i++) {
      state = countLaunch(state);
    }
    expect(shouldAskRating(state)).toBe(true);

    expect(shouldAskRating(answerRating(state, 'rate'))).toBe(false);
    expect(shouldAskRating(answerRating(state, 'never'))).toBe(false);
  });

  test('ignores broken saved data', () => {
    expect(parseRateState(null)).toEqual(INITIAL_RATE_STATE);
    expect(parseRateState({ launches: 'x' })).toEqual(INITIAL_RATE_STATE);
    expect(parseRateState({ launches: 3, askAt: 5, done: false })).toEqual({
      launches: 3,
      askAt: 5,
      done: false,
    });
  });
});

function RateProbe() {
  const rate = useRatePrompt();
  return <RateAppSheet visible={rate.ask} onAnswer={rate.answer} />;
}

async function launchRateProbe() {
  resetLaunchRecord();
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(wrap(<RateProbe />));
  });
  return tree;
}

test('rating sheet appears on the 5th launch and "rate" opens Google Play once', async () => {
  for (let i = 1; i < RATE_FIRST_ASK; i++) {
    const tree = await launchRateProbe();
    expect(textOf(tree)).not.toContain('Namazım’ı beğendin mi?');
    await ReactTestRenderer.act(() => tree.unmount());
  }
  const tree = await launchRateProbe();
  expect(textOf(tree)).toContain('Namazım’ı beğendin mi?');
  expect(textOf(tree)).toContain('Bir daha sorma');

  await press(tree, 'Değerlendir');
  expect(Linking.openURL).toHaveBeenCalledWith(
    'market://details?id=com.kunduzsoft.namazim',
  );
  await ReactTestRenderer.act(() => tree.unmount());

  // Değerlendirdikten sonra bir daha sorulmaz
  for (let i = 0; i < RATE_ASK_AGAIN_AFTER + 1; i++) {
    const again = await launchRateProbe();
    expect(hasLabel(again, 'Bir daha sorma')).toBe(false);
    await ReactTestRenderer.act(() => again.unmount());
  }
});

function UpdateProbe() {
  const update = useAppUpdate('tr');
  return (
    <AppUpdateSheet
      offer={update.offer}
      onUpdate={update.update}
      onLater={update.later}
    />
  );
}

async function launchUpdateProbe() {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(wrap(<UpdateProbe />));
  });
  return tree;
}

const remoteValues = (values: Record<string, string>) => {
  (getApps as jest.Mock).mockReturnValue([{}]);
  (getString as jest.Mock).mockImplementation(
    (_config, key: string) => values[key] ?? '',
  );
};

test('no update sheet when Firebase has no newer version', async () => {
  const none = await launchUpdateProbe();
  expect(textOf(none)).not.toContain('Yeni sürüm hazır');
  await ReactTestRenderer.act(() => none.unmount());

  remoteValues({ latest_version: APP_VERSION });
  const same = await launchUpdateProbe();
  expect(textOf(same)).not.toContain('Yeni sürüm hazır');
  await ReactTestRenderer.act(() => same.unmount());
});

test('update sheet lists the notes, "later" snoozes it, "update" opens the store', async () => {
  remoteValues({
    latest_version: '99.0.0',
    update_notes_tr: 'Namaz rehberi|Kadın ve erkek çizimleri',
  });
  const tree = await launchUpdateProbe();
  const text = textOf(tree);
  expect(text).toContain('Yeni sürüm hazır');
  expect(text).toContain('Namazım 99.0.0 Google Play’de.');
  expect(text).toContain(`Yüklü sürüm: ${APP_VERSION}`);
  expect(text).toContain('Kadın ve erkek çizimleri');

  await press(tree, 'Daha sonra');
  await ReactTestRenderer.act(() => tree.unmount());
  const snoozed = await launchUpdateProbe();
  expect(textOf(snoozed)).not.toContain('Yeni sürüm hazır');
  await ReactTestRenderer.act(() => snoozed.unmount());

  await AsyncStorage.clear();
  const again = await launchUpdateProbe();
  // Not gelmezse genel bir not gösterilir
  await press(again, 'Güncelle');
  expect(Linking.openURL).toHaveBeenCalledWith(
    'market://details?id=com.kunduzsoft.namazim',
  );
  await ReactTestRenderer.act(() => again.unmount());
});

test('required update cannot be postponed', async () => {
  remoteValues({ latest_version: '99.0.0', min_version: '98.0.0' });
  const tree = await launchUpdateProbe();
  const text = textOf(tree);
  expect(text).toContain('Güncelleme gerekli');
  expect(text).toContain('Hata düzeltmeleri ve iyileştirmeler');
  expect(hasLabel(tree, 'Daha sonra')).toBe(false);

  await press(tree, 'Güncelle');
  // Mağazadan dönünce panel hâlâ açık
  expect(textOf(tree)).toContain('Güncelleme gerekli');
});

test('side menu shares the store link and opens the store for rating', async () => {
  const share = jest
    .spyOn(Share, 'share')
    .mockResolvedValue({ action: 'sharedAction', activityType: undefined });
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      wrap(<SideMenu visible onClose={jest.fn()} onSelect={jest.fn()} />),
    );
  });
  await press(tree, 'Paylaş');
  expect(share).toHaveBeenCalledWith(
    expect.objectContaining({
      title: 'Namazım’ı paylaş',
      message: expect.stringContaining(PLAY_STORE_URL),
    }),
    { dialogTitle: 'Namazım’ı paylaş' },
  );

  await press(tree, 'Değerlendir');
  expect(Linking.openURL).toHaveBeenCalledWith(
    'market://details?id=com.kunduzsoft.namazim',
  );
});

test('falls back to the web store page without Play Store', async () => {
  const open = jest
    .spyOn(Linking, 'openURL')
    .mockRejectedValueOnce(new Error('no market'))
    .mockResolvedValue(undefined);
  const { openStorePage } = require('../src/services/appStore');
  await openStorePage();
  expect(open).toHaveBeenLastCalledWith(PLAY_STORE_URL);
});
