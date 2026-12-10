import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { TrackerCard } from '../src/components';
import { usePrayerTracker } from '../src/hooks/useDayLog';
import { PrayerId } from '../src/types';

const DAY = '2026-12-10';
let first!: ReturnType<typeof usePrayerTracker>;
let second!: ReturnType<typeof usePrayerTracker>;

function First() {
  first = usePrayerTracker();
  return null;
}
function Second() {
  second = usePrayerTracker();
  return null;
}

test('home card and tracker screen share the same log and it is saved', async () => {
  await AsyncStorage.setItem(
    '@namazim/tracker',
    JSON.stringify({ [DAY]: ['fajr'] }),
  );
  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(
      <>
        <First />
        <Second />
      </>,
    );
  });
  expect(first.log?.[DAY]).toEqual(['fajr']);

  await ReactTestRenderer.act(async () => first.toggle(DAY, 'asr'));
  expect(second.log?.[DAY]).toEqual(['fajr', 'asr']);
  expect(JSON.parse((await AsyncStorage.getItem('@namazim/tracker'))!)).toEqual(
    { [DAY]: ['fajr', 'asr'] },
  );
});

test('card toggles enabled prayers and ignores ones not yet due', async () => {
  const onToggle = jest.fn();
  const ids: PrayerId[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <TrackerCard
        items={ids.map((id, i) => ({
          id,
          name: id,
          checked: i === 0,
          disabled: i > 2,
        }))}
        onToggle={onToggle}
        onOpen={jest.fn()}
        toggleLabel={name => `toggle ${name}`}
        openLabel="open"
      />,
    );
  });
  const boxes = tree.root.findAll(
    node =>
      node.props.accessibilityRole === 'checkbox' &&
      typeof node.props.onPress === 'function',
  );
  const byLabel = (label: string) =>
    boxes.find(node => node.props.accessibilityLabel === label)!;

  expect(byLabel('toggle fajr').props.accessibilityState).toMatchObject({
    checked: true,
  });
  await ReactTestRenderer.act(() => byLabel('toggle asr').props.onPress());
  expect(onToggle).toHaveBeenCalledWith('asr');
  expect(byLabel('toggle isha').props.disabled).toBe(true);
});
