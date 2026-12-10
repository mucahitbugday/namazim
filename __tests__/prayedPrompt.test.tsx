import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PrayedPromptSheet } from '../src/components';
import { usePrayerTracker } from '../src/hooks/useDayLog';
import { usePrayedPrompt } from '../src/hooks/usePrayedPrompt';
import { SettingsProvider } from '../src/settings';
import { PrayerId, PrayerPhase } from '../src/types';
import {
  pendingPrompt,
  previousPrayer,
  promptId,
} from '../src/utils/prayedPrompt';

// İlk çalıştırmada modül dönüştürme yavaş olabiliyor
jest.setTimeout(20000);

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

const at = (h: number, m = 0, day = 10) => new Date(2026, 11, day, h, m);
const state = (current: PrayerId, phase: PrayerPhase, startedAt: Date) => ({
  current,
  phase,
  currentStartedAt: startedAt,
});

describe('previous prayer', () => {
  test('after sunrise the fajr prayer has ended', () => {
    expect(previousPrayer(state('fajr', 'sunrise', at(6, 40)))).toEqual({
      id: 'fajr',
      dayKey: '2026-12-10',
    });
  });

  test('at fajr time yesterday’s isha has ended', () => {
    expect(previousPrayer(state('fajr', 'fajr', at(6, 40)))).toEqual({
      id: 'isha',
      dayKey: '2026-12-09',
    });
  });

  test('dhuhr follows fajr (sunrise is not a prayer)', () => {
    expect(previousPrayer(state('dhuhr', 'dhuhr', at(12, 50))).id).toBe(
      'fajr',
    );
  });

  test('after midnight isha asks about the maghrib of the evening before', () => {
    // Yatsı dün akşam 19:30'da başladı, saat şimdi 01:00
    expect(previousPrayer(state('isha', 'isha', at(19, 30, 9)))).toEqual({
      id: 'maghrib',
      dayKey: '2026-12-09',
    });
  });
});

describe('pending prompt', () => {
  const candidate = { id: 'asr' as const, dayKey: '2026-12-10' };

  test('waits until data is loaded', () => {
    expect(pendingPrompt(candidate, null, null)).toBeNull();
    expect(pendingPrompt(candidate, {}, undefined)).toBeNull();
  });

  test('is skipped when already marked or already answered', () => {
    expect(pendingPrompt(candidate, { '2026-12-10': ['asr'] }, null)).toBeNull();
    expect(pendingPrompt(candidate, {}, promptId(candidate))).toBeNull();
    expect(pendingPrompt(candidate, {}, '2026-12-10:dhuhr')).toEqual(candidate);
  });
});

test('answering "yes" marks the prayer and the question is not asked again', async () => {
  await AsyncStorage.clear();
  let tracker!: ReturnType<typeof usePrayerTracker>;
  const startedAt = new Date();
  startedAt.setHours(17, 0, 0, 0); // akşam vakti başladı → ikindi sorulur

  function Harness() {
    tracker = usePrayerTracker();
    const prayed = usePrayedPrompt(state('maghrib', 'maghrib', startedAt));
    return (
      <PrayedPromptSheet
        prompt={prayed.prompt}
        onAnswer={prayed.answer}
        onDismiss={prayed.dismiss}
      />
    );
  }

  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <SettingsProvider>
          <Harness />
        </SettingsProvider>
      </SafeAreaProvider>,
    );
  });

  const texts = tree.root
    .findAllByType(Text)
    .map(node => [node.props.children].flat().join(''));
  expect(texts).toContain('İkindi namazını kıldın mı?');

  const yes = tree.root.find(
    node =>
      node.props.accessibilityRole === 'button' &&
      typeof node.props.onPress === 'function' &&
      node.findAllByType(Text).some(t => t.props.children === 'Evet, kıldım'),
  );
  await ReactTestRenderer.act(async () => yes.props.onPress());

  const key = Object.keys(tracker.log ?? {})[0];
  expect(tracker.log?.[key]).toEqual(['asr']);
  expect(await AsyncStorage.getItem('@namazim/prayedPrompt')).toBe(
    JSON.stringify(`${key}:asr`),
  );

  // Soru kalmadığı için panel kapanır; kapanış animasyonunun bitmesini bekle
  await ReactTestRenderer.act(
    () => new Promise<void>(resolve => setTimeout(resolve, 400)),
  );
  expect(tree.root.findAllByType(Text)).toHaveLength(0);
  await ReactTestRenderer.act(async () => tree.unmount());
});
