import { addDays, hijriOf } from '../utils/calendar';

export type ReligiousDayId =
  | 'hijriNewYear'
  | 'ashura'
  | 'mawlid'
  | 'threeMonths'
  | 'regaib'
  | 'miraj'
  | 'barat'
  | 'ramadanStart'
  | 'qadr'
  | 'ramadanEve'
  | 'eidAlFitr'
  | 'arafah'
  | 'eidAlAdha';

export interface ReligiousEvent {
  id: ReligiousDayId;
  /** night: o günün akşamı başlayan mübarek gece (kandiller) */
  kind: 'day' | 'night';
  /** Bayramlar ve Ramazan gibi birkaç gün önceden hatırlatılan büyük günler */
  major: boolean;
  /** Bayramların kaçıncı günü (1'den başlar) */
  feastDay?: number;
}

const THURSDAY = 4;

/**
 * Verilen (Miladi) güne denk gelen dini gün ve geceler.
 * Kandiller, Hicri günün başladığı önceki akşam işaretlenir
 * (ör. Mevlid Kandili: 12 Rebiülevvel'den önceki gece).
 *
 * Not: Hicri tarih Umm al-Qura takvimine göredir; Diyanet takvimiyle
 * nadiren bir gün fark olabilir.
 */
export function getReligiousEvents(date: Date): ReligiousEvent[] {
  const h = hijriOf(date);
  const next = hijriOf(addDays(date, 1));
  const is = (d: { month: number; day: number }, month: number, day: number) =>
    d.month === month && d.day === day;

  const events: ReligiousEvent[] = [];
  const add = (id: ReligiousDayId, kind: ReligiousEvent['kind'], extra = {}) =>
    events.push({ id, kind, major: false, ...extra });

  if (is(h, 1, 1)) add('hijriNewYear', 'day');
  if (is(h, 1, 10)) add('ashura', 'day');
  if (is(next, 3, 12)) add('mawlid', 'night');
  if (is(h, 7, 1)) add('threeMonths', 'day');
  // Recep ayının ilk cumasına bağlanan gece (perşembe akşamı)
  if (date.getDay() === THURSDAY && next.month === 7 && next.day <= 7) {
    add('regaib', 'night');
  }
  if (is(next, 7, 27)) add('miraj', 'night');
  if (is(next, 8, 15)) add('barat', 'night');
  if (is(h, 9, 1)) add('ramadanStart', 'day', { major: true });
  if (is(next, 9, 27)) add('qadr', 'night');
  if (is(next, 10, 1)) add('ramadanEve', 'day');
  if (h.month === 10 && h.day <= 3) {
    add('eidAlFitr', 'day', { major: true, feastDay: h.day });
  }
  if (is(h, 12, 9)) add('arafah', 'day');
  if (h.month === 12 && h.day >= 10 && h.day <= 13) {
    add('eidAlAdha', 'day', { major: true, feastDay: h.day - 9 });
  }
  return events;
}

export interface UpcomingEvent extends ReligiousEvent {
  date: Date;
  /** 1 = yarın */
  daysUntil: number;
}

/**
 * Hatırlatılacak yaklaşan günler: yarınki her şey, büyük günler
 * (bayramın ilk günü, Ramazan başlangıcı) ise `withinDays` gün öncesinden.
 */
export function getUpcomingEvents(from: Date, withinDays = 7): UpcomingEvent[] {
  const upcoming: UpcomingEvent[] = [];
  for (let d = 1; d <= withinDays; d++) {
    const date = addDays(from, d);
    for (const event of getReligiousEvents(date)) {
      const isFirstDay = event.feastDay === undefined || event.feastDay === 1;
      if (d === 1 || (event.major && isFirstDay)) {
        upcoming.push({ ...event, date, daysUntil: d });
      }
    }
  }
  return upcoming;
}
