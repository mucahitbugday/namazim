import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TrackerCalendar } from '../src/components';
import { FastingScreen, TrackerScreen } from '../src/screens';
import { SettingsProvider } from '../src/settings';
import { dayKey, monthDays, noonOf } from '../src/utils/calendar';
import { parseDayLog, toggleDayItem } from '../src/utils/tracker';

// İlk çalıştırmada modül dönüştürme yavaş olabiliyor
jest.setTimeout(20000);

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

const wrap = (node: React.ReactNode) => (
  <SafeAreaProvider>
    <SettingsProvider>{node}</SettingsProvider>
  </SafeAreaProvider>
);

const today = noonOf(new Date());
const todayKey = dayKey(today);

/** Takvimdeki bir günün altındaki noktaların dolu olup olmadığı */
function dotsOf(tree: ReactTestRenderer.ReactTestRenderer, key: string) {
  const calendar = tree.root.findByType(TrackerCalendar);
  return calendar.props.marks(key) as boolean[];
}

describe('day log helpers', () => {
  test('work for any item list (fasting has a single item)', () => {
    const ids = ['fast'] as const;
    let log = toggleDayItem({}, '2026-03-01', 'fast', ids);
    expect(log).toEqual({ '2026-03-01': ['fast'] });
    log = toggleDayItem(log, '2026-03-01', 'fast', ids);
    expect(log).toEqual({});
    expect(
      parseDayLog({ '2026-03-02': ['fast', 'x'], bad: ['fast'] }, ids),
    ).toEqual({ '2026-03-02': ['fast'] });
  });
});

test('prayer tracker shows the whole month with 5 dots per day', async () => {
  await AsyncStorage.setItem(
    '@namazim/tracker',
    JSON.stringify({ [todayKey]: ['fajr', 'dhuhr'] }),
  );
  // Yatsı dışındaki vakitler girmiş; yatsıya bir saat var
  const now = new Date();
  const hour = 60 * 60 * 1000;
  const todayTimes = {
    now,
    times: (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const).map(id => ({
      id,
      time: new Date(now.getTime() + (id === 'isha' ? hour : -hour)),
    })),
    formatTime: () => '19:30',
  };
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      wrap(<TrackerScreen visible onClose={jest.fn()} today={todayTimes} />),
    );
  });

  const calendar = tree.root.findByType(TrackerCalendar);
  expect(calendar.props.days).toHaveLength(
    monthDays('gregorian', today).length,
  );
  expect(dotsOf(tree, todayKey)).toEqual([true, true, false, false, false]);

  const checkbox = (prayer: string) =>
    tree.root.find(
      node =>
        node.props.accessibilityRole === 'checkbox' &&
        node.props.accessibilityLabel ===
          `${prayer} kılındı olarak işaretle` &&
        typeof node.props.onPress === 'function',
    );

  // Seçili gün (bugün) için İkindi işaretlenir, takvimdeki nokta da dolar
  await ReactTestRenderer.act(() => checkbox('İkindi').props.onPress());
  expect(dotsOf(tree, todayKey)).toEqual([true, true, true, false, false]);

  // Vakti girmemiş yatsı işaretlenemez ve nedeni yazılır
  expect(checkbox('Yatsı').props.disabled).toBe(true);
  expect(checkbox('Akşam').props.disabled).toBe(false);
  expect(checkbox('Yatsı').props.accessibilityHint).toBe(
    'Vakti henüz girmedi · 19:30',
  );
});

test('fasting tracker uses the same calendar with one dot per day', async () => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      wrap(<FastingScreen visible onClose={jest.fn()} />),
    );
  });
  expect(dotsOf(tree, todayKey)).toEqual([false]);

  const fasted = tree.root.find(
    node =>
      node.props.accessibilityRole === 'checkbox' &&
      typeof node.props.onPress === 'function',
  );
  await ReactTestRenderer.act(() => fasted.props.onPress());
  expect(dotsOf(tree, todayKey)).toEqual([true]);
  expect(JSON.parse((await AsyncStorage.getItem('@namazim/fasting'))!)).toEqual(
    { [todayKey]: ['fast'] },
  );
});
