import {
  arcPoint,
  arcProgress,
  PALETTES,
} from '../src/components/PrayerHero/scenes';
import { computePrayerState } from '../src/utils/prayerState';

const DUBAI = { latitude: 25.2048, longitude: 55.2708, countryCode: 'AE' };
const dubai = (iso: string) => new Date(`${iso}+04:00`);

describe('sun / moon arc', () => {
  it('moves continuously from one prayer to the next', () => {
    // Bir vaktin sonu, sonrakinin başlangıcıyla aynı noktada
    expect(arcProgress('fajr', 1)).toBe(arcProgress('dhuhr', 0));
    expect(arcProgress('dhuhr', 1)).toBe(arcProgress('asr', 0));
    expect(arcProgress('asr', 1)).toBe(arcProgress('maghrib', 0));
  });

  it('is highest at dhuhr and below horizon at end of maghrib', () => {
    const noon = arcPoint(arcProgress('dhuhr', 0));
    expect(noon.y).toBeLessThan(arcPoint(arcProgress('asr', 0.5)).y);
    expect(arcPoint(arcProgress('maghrib', 1)).y).toBeGreaterThan(250);
  });

  it('clamps progress', () => {
    expect(arcProgress('asr', -1)).toBe(arcProgress('asr', 0));
    expect(arcProgress('asr', 5)).toBe(arcProgress('asr', 1));
  });

  it('every palette defines all layers', () => {
    Object.values(PALETTES).forEach(p => {
      expect(p.sky).toHaveLength(3);
      expect(p.mountains).toHaveLength(4);
    });
  });
});

describe('currentStartedAt', () => {
  it('after midnight, isha started yesterday', () => {
    const s = computePrayerState(dubai('2024-09-13T01:00:00'), DUBAI, 240);
    expect(s.current).toBe('isha');
    expect(s.currentStartedAt < dubai('2024-09-13T00:00:00')).toBe(true);
    expect(s.currentStartedAt > dubai('2024-09-12T19:00:00')).toBe(true);
  });

  it('during the day, it is today’s prayer time', () => {
    const s = computePrayerState(dubai('2024-09-12T16:00:00'), DUBAI, 240);
    expect(s.current).toBe('asr');
    expect(s.currentStartedAt).toEqual(
      s.entries.find(e => e.id === 'asr')!.time,
    );
  });
});
