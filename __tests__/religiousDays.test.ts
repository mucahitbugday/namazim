import { TRANSLATIONS } from '../src/i18n';
import {
  eventName,
  getReligiousEvents,
  getUpcomingEvents,
  ReligiousDayId,
} from '../src/religious';
import { buildNotificationPlan } from '../src/services/notificationPlan';
import { DEFAULT_SETTINGS } from '../src/settings/types';
import { monthDays, shiftMonth, weekDays } from '../src/utils/calendar';

const day = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);
const ids = (date: Date) => getReligiousEvents(date).map(e => e.id);

describe('religious days (Diyanet 2024–2025 ile karşılaştırma)', () => {
  const cases: Array<[string, Date, ReligiousDayId]> = [
    ['Mevlid Kandili 2024', day(2024, 9, 14), 'mawlid'],
    ['Regaib Kandili 2025', day(2025, 1, 2), 'regaib'],
    ['Miraç Kandili 2025', day(2025, 1, 26), 'miraj'],
    ['Berat Kandili 2025', day(2025, 2, 13), 'barat'],
    ['Ramazan başlangıcı 2025', day(2025, 3, 1), 'ramadanStart'],
    ['Kadir Gecesi 2025', day(2025, 3, 26), 'qadr'],
    ['Ramazan Bayramı arefesi 2025', day(2025, 3, 29), 'ramadanEve'],
    ['Ramazan Bayramı 2025', day(2025, 3, 30), 'eidAlFitr'],
    ['Kurban arefesi 2025', day(2025, 6, 5), 'arafah'],
    ['Kurban Bayramı 2025', day(2025, 6, 6), 'eidAlAdha'],
    ['Hicri yılbaşı 1447', day(2025, 6, 26), 'hijriNewYear'],
    ['Aşure 1447', day(2025, 7, 5), 'ashura'],
  ];

  it.each(cases)('%s', (_, date, id) => {
    expect(ids(date)).toContain(id);
  });

  it('marks all eid days with day numbers', () => {
    const feast = [30, 31].map(d => getReligiousEvents(day(2025, 3, d))[0]);
    feast.push(getReligiousEvents(day(2025, 4, 1))[0]);
    expect(feast.map(e => e.feastDay)).toEqual([1, 2, 3]);
    expect(eventName(feast[1], TRANSLATIONS.tr)).toBe('Ramazan Bayramı 2. gün');
    expect(ids(day(2025, 4, 2))).toEqual([]);
  });

  it('ordinary days have no events', () => {
    expect(ids(day(2024, 9, 20))).toEqual([]);
  });
});

describe('upcoming reminders', () => {
  it('says "tomorrow" for the eid the day before', () => {
    const [first] = getUpcomingEvents(day(2025, 3, 29));
    expect(first).toMatchObject({ id: 'eidAlFitr', daysUntil: 1 });
    expect(
      TRANSLATIONS.tr.religious.tomorrow(eventName(first, TRANSLATIONS.tr)),
    ).toBe('Yarın Ramazan Bayramı 1. gün');
  });

  it('announces major days up to a week ahead, minor ones only a day ahead', () => {
    const upcoming = getUpcomingEvents(day(2025, 3, 25));
    expect(upcoming.map(e => [e.id, e.daysUntil])).toEqual([
      ['qadr', 1],
      ['eidAlFitr', 5],
    ]);
  });

  it('schedules a reminder the evening before', () => {
    const plan = buildNotificationPlan({
      now: day(2025, 3, 28),
      location: { latitude: 41.0082, longitude: 28.9784, countryCode: 'TR' },
      preferences: { ...DEFAULT_SETTINGS.notifications, atTime: false },
      t: TRANSLATIONS.tr,
    });
    const eid = plan.find(p => p.id.endsWith('religious-eidAlFitr'))!;
    const at = new Date(eid.timestamp);
    expect([at.getMonth() + 1, at.getDate(), at.getHours()]).toEqual([
      3, 29, 20,
    ]);
    expect(plan.every(p => p.kind === 'religious')).toBe(true);
  });
});

describe('calendar', () => {
  it('builds gregorian and hijri months', () => {
    expect(monthDays('gregorian', day(2024, 2, 10))).toHaveLength(29);
    const ramadan = monthDays('hijri', day(2025, 3, 10));
    expect(ramadan[0].key).toBe('2025-03-01');
    expect(ramadan.every(d => d.hijri.month === 9)).toBe(true);
  });

  it('moves between hijri months', () => {
    const next = shiftMonth('hijri', day(2025, 3, 10), 1);
    expect(next.getDate()).toBe(30);
    const prev = shiftMonth('hijri', day(2025, 3, 10), -1);
    expect(monthDays('hijri', prev)[0].hijri.month).toBe(8);
  });

  it('weeks start on Monday', () => {
    const week = weekDays(day(2024, 9, 12)); // Perşembe
    expect(week[0].weekday).toBe(1);
    expect(week[0].key).toBe('2024-09-09');
    expect(week).toHaveLength(7);
  });
});
