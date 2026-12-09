import { HijriDate, toHijri } from './hijri';

export type CalendarView = 'gregorian' | 'hijri';

export interface CalendarDay {
  /** Cihaz saatine göre günün öğlesi (yaz saati geçişlerinden etkilenmez) */
  date: Date;
  /** "2024-09-12" */
  key: string;
  year: number;
  /** 0-11 */
  month: number;
  day: number;
  /** 0 = Pazar */
  weekday: number;
  hijri: HijriDate;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function dayKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}`;
}

/** Aynı takvim gününün öğle saati */
export function noonOf(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
}

export function addDays(date: Date, days: number): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + days,
    12,
  );
}

export function hijriOf(date: Date): HijriDate {
  return toHijri(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function makeDay(date: Date): CalendarDay {
  const d = noonOf(date);
  return {
    date: d,
    key: dayKey(d),
    year: d.getFullYear(),
    month: d.getMonth(),
    day: d.getDate(),
    weekday: d.getDay(),
    hijri: hijriOf(d),
  };
}

/** Pazartesi ile başlayan haftanın 7 günü */
export function weekDays(date: Date): CalendarDay[] {
  const offsetFromMonday = (date.getDay() + 6) % 7;
  const monday = addDays(date, -offsetFromMonday);
  return Array.from({ length: 7 }, (_, i) => makeDay(addDays(monday, i)));
}

/** Seçili günün içinde bulunduğu ayın ilk günü */
export function firstDayOfMonth(view: CalendarView, date: Date): Date {
  if (view === 'gregorian') {
    return new Date(date.getFullYear(), date.getMonth(), 1, 12);
  }
  return addDays(date, -(hijriOf(date).day - 1));
}

/** Ayın tüm günleri (Miladi ya da Hicri aya göre) */
export function monthDays(view: CalendarView, date: Date): CalendarDay[] {
  const first = firstDayOfMonth(view, date);
  const days: CalendarDay[] = [];
  if (view === 'gregorian') {
    for (let d = first; d.getMonth() === first.getMonth(); d = addDays(d, 1)) {
      days.push(makeDay(d));
    }
  } else {
    const month = hijriOf(first).month;
    for (let d = first; hijriOf(d).month === month; d = addDays(d, 1)) {
      days.push(makeDay(d));
    }
  }
  return days;
}

/** Önceki/sonraki ayın ilk günü */
export function shiftMonth(
  view: CalendarView,
  date: Date,
  delta: 1 | -1,
): Date {
  if (view === 'gregorian') {
    return new Date(date.getFullYear(), date.getMonth() + delta, 1, 12);
  }
  const first = firstDayOfMonth('hijri', date);
  if (delta === -1) {
    return firstDayOfMonth('hijri', addDays(first, -1));
  }
  const days = monthDays('hijri', first);
  return addDays(days[days.length - 1].date, 1);
}

export function isSameDay(a: Date, b: Date): boolean {
  return dayKey(a) === dayKey(b);
}
