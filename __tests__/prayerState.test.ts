import { findNearestCity } from '../src/services/geocoding';
import { getCalculationParameters } from '../src/services/calculationMethod';
import { gregorianToHijri, toHijri } from '../src/utils/hijri';
import { computePrayerState } from '../src/utils/prayerState';
import { formatClock, formatCountdown } from '../src/utils/time';
import { Coordinates } from 'adhan';

const DUBAI = { latitude: 25.2048, longitude: 55.2708, countryCode: 'AE' };
const ISTANBUL = { latitude: 41.0082, longitude: 28.9784, countryCode: 'TR' };
const DUBAI_OFFSET = 240;
const ISTANBUL_OFFSET = 180;

/** Yerel saati (verilen UTC farkıyla) UTC anına çevirir */
const at = (iso: string, offset: string) => new Date(`${iso}${offset}`);
const dubai = (iso: string) => at(iso, '+04:00');

const clockTable = (
  loc: typeof DUBAI,
  now: Date,
  offset: number,
): Record<string, string> =>
  Object.fromEntries(
    computePrayerState(now, loc, offset).entries.map(e => [
      e.id,
      formatClock(e.time, offset, false),
    ]),
  );

describe('computePrayerState', () => {
  const cases: Array<[string, string]> = [
    ['2024-09-12T03:00:00', 'isha'], // gece yarısından sonra, sabahtan önce
    ['2024-09-12T05:00:00', 'fajr'],
    ['2024-09-12T13:00:00', 'dhuhr'],
    ['2024-09-12T16:00:00', 'asr'],
    ['2024-09-12T18:40:00', 'maghrib'],
    ['2024-09-12T22:00:00', 'isha'],
  ];

  it.each(cases)('%s => %s', (time, expected) => {
    expect(computePrayerState(dubai(time), DUBAI, DUBAI_OFFSET).current).toBe(
      expected,
    );
  });

  it('gives plausible Dubai times', () => {
    expect(clockTable(DUBAI, dubai('2024-09-12T12:00:00'), DUBAI_OFFSET))
      .toMatchInlineSnapshot(`
      {
        "asr": "3:46 PM",
        "dhuhr": "12:18 PM",
        "fajr": "4:46 AM",
        "isha": "7:44 PM",
        "maghrib": "6:29 PM",
      }
    `);
  });

  it('uses Diyanet method in Türkiye (İstanbul, 12 Sept 2024)', () => {
    // adhan Turkey: 18°/17° + Diyanet temkinleri (öğle +5, ikindi +4, akşam +7 dk)
    const t = clockTable(
      ISTANBUL,
      at('2024-09-12T12:00:00', '+03:00'),
      ISTANBUL_OFFSET,
    );
    expect(t).toMatchInlineSnapshot(`
      {
        "asr": "4:37 PM",
        "dhuhr": "1:05 PM",
        "fajr": "5:08 AM",
        "isha": "8:46 PM",
        "maghrib": "7:25 PM",
      }
    `);
  });

  it('isha ends at next fajr (same night and after midnight)', () => {
    const evening = computePrayerState(
      dubai('2024-09-12T22:00:00'),
      DUBAI,
      DUBAI_OFFSET,
    );
    const lateNight = computePrayerState(
      dubai('2024-09-13T01:00:00'),
      DUBAI,
      DUBAI_OFFSET,
    );
    expect(evening.currentEndsAt.getTime()).toBe(
      lateNight.currentEndsAt.getTime(),
    );
    expect(evening.currentEndsAt > dubai('2024-09-13T04:00:00')).toBe(true);
  });

  describe('countdown target', () => {
    const state = (time: string) =>
      computePrayerState(dubai(time), DUBAI, DUBAI_OFFSET);

    it('counts down to sunrise during imsak', () => {
      const s = state('2024-09-12T05:00:00');
      expect(s.phase).toBe('fajr');
      expect(s.countdownTo.id).toBe('sunrise');
      expect(formatClock(s.countdownTo.at, DUBAI_OFFSET, true)).toBe('06:01');
      expect(s.entries.find(e => e.isCurrent)?.id).toBe('fajr');
    });

    it('counts down to dhuhr after sunrise, with no current prayer', () => {
      const s = state('2024-09-12T09:00:00');
      expect(s.current).toBe('fajr');
      expect(s.phase).toBe('sunrise');
      expect(s.countdownTo.id).toBe('dhuhr');
      expect(s.countdownTo.at.getTime()).toBe(
        s.entries.find(e => e.id === 'dhuhr')!.time.getTime(),
      );
      expect(s.entries.some(e => e.isCurrent)).toBe(false);
    });

    it.each([
      ['2024-09-12T13:00:00', 'asr'],
      ['2024-09-12T22:00:00', 'fajr'],
      ['2024-09-12T03:00:00', 'fajr'],
    ])('%s counts down to %s', (time, target) => {
      const s = state(time);
      expect(s.countdownTo.id).toBe(target);
      expect(s.countdownTo.at.getTime()).toBe(s.currentEndsAt.getTime());
    });
  });

  it('upcoming entries point to the future', () => {
    const now = dubai('2024-09-12T16:00:00');
    const s = computePrayerState(now, DUBAI, DUBAI_OFFSET);
    s.entries.forEach(e => expect(e.nextOccurrence > now).toBe(true));
  });

  it('works at high latitudes (Oslo, midsummer)', () => {
    const oslo = { latitude: 59.91, longitude: 10.75, countryCode: 'NO' };
    const s = computePrayerState(
      at('2024-06-21T12:00:00', '+02:00'),
      oslo,
      120,
    );
    s.entries.forEach(e => expect(Number.isNaN(e.time.getTime())).toBe(false));
  });
});

describe('offline geocoding', () => {
  it.each([
    [{ latitude: 41.04, longitude: 29.0 }, 'İstanbul', 'TR'], // Üsküdar
    [{ latitude: 39.92, longitude: 32.85 }, 'Ankara', 'TR'],
    [{ latitude: 21.42, longitude: 39.82 }, 'Mecca', 'SA'],
    [{ latitude: 51.5, longitude: -0.12 }, 'London', 'GB'],
    [{ latitude: 25.1, longitude: 55.2 }, 'Dubai', 'AE'],
  ])('%j => %s', (point, name, cc) => {
    expect(findNearestCity(point)).toMatchObject({ name, countryCode: cc });
  });

  it('picks method by country', () => {
    const c = new Coordinates(41, 29);
    expect(getCalculationParameters('TR', c).method).toBe('Turkey');
    expect(getCalculationParameters('SA', c).method).toBe('UmmAlQura');
    expect(getCalculationParameters('PK', c).madhab).toBe('hanafi');
    expect(getCalculationParameters('DE', c).method).toBe('MuslimWorldLeague');
  });
});

describe('formatting', () => {
  it('formats countdown as HH:MM:SS', () => {
    expect(formatCountdown(((60 + 33) * 60 + 12) * 1000)).toBe('01:33:12');
    expect(formatCountdown(5_999)).toBe('00:00:05');
    expect(formatCountdown(-5)).toBe('00:00:00');
    expect(formatCountdown(13 * 3600_000)).toBe('13:00:00');
  });

  it('formats clock as 24h for Turkish', () => {
    const d = new Date('2024-09-12T10:05:00Z');
    expect(formatClock(d, 180, true)).toBe('13:05');
    expect(formatClock(d, 180, false)).toBe('1:05 PM');
  });

  it('converts to hijri (umm al-qura, tabular ±1 day)', () => {
    expect(gregorianToHijri(2024, 9, 12).day).toBe(8);
    expect(toHijri(2024, 9, 12)).toEqual({ year: 1446, month: 3, day: 9 });
    expect(gregorianToHijri(2025, 3, 1)).toEqual({
      year: 1446,
      month: 9,
      day: 1,
    });
  });
});
