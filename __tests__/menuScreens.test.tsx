import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SideMenu } from '../src/components';
import { MenuHeaderArt } from '../src/components/SideMenu/MenuHeaderArt';
import { APP_VERSION } from '../src/constants/app';
import { TesbihatScreen, TrackerScreen } from '../src/screens';
import { SettingsProvider } from '../src/settings';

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

test('side menu shows the header art, app name and the menu sections and the version', async () => {
  const onSelect = jest.fn();
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      wrap(<SideMenu visible onClose={jest.fn()} onSelect={onSelect} />),
    );
  });
  expect(tree.root.findAllByType(MenuHeaderArt)).toHaveLength(1);
  await ReactTestRenderer.act(() =>
    tree.root
      .find(node => node.props.accessibilityLabel === 'Tesbihatlar')
      .props.onPress(),
  );
  expect(onSelect).toHaveBeenCalledWith('tesbihat');

  await ReactTestRenderer.act(() =>
    tree.root
      .find(node => node.props.accessibilityLabel === 'Oruç Takibim')
      .props.onPress(),
  );
  expect(onSelect).toHaveBeenCalledWith('fasting');

  await ReactTestRenderer.act(() =>
    tree.root
      .find(node => node.props.accessibilityLabel === 'Namaz Rehberi')
      .props.onPress(),
  );
  expect(onSelect).toHaveBeenCalledWith('guide');

  const text = textOf(tree);
  for (const label of [
    'Namazım',
    'Namaz Rehberi',
    'Namaz Takibim',
    'Oruç Takibim',
    'Tesbihatlar',
  ]) {
    expect(text).toContain(label);
  }
  expect(text).not.toContain('Camiler');
  expect(APP_VERSION).toBe(require('../package.json').version);
  expect(text).toContain(`Sürüm ${APP_VERSION}`);
}, 20000); // ilk çalıştırmada modül dönüştürme yavaş olabiliyor

test('tracker and tesbihat screens render', async () => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      wrap(
        <>
          <TrackerScreen
            visible
            onClose={jest.fn()}
            today={{ now: new Date(), times: [], formatTime: String }}
          />
          <TesbihatScreen visible onClose={jest.fn()} />
        </>,
      ),
    );
  });
  const text = textOf(tree);
  expect(text).toContain('vakitten');
  expect(text).toContain('Sübhânallâh');
});
