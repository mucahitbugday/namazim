import { Translations } from '../i18n/types';
import { CalendarDay } from './calendar';

/** "Cumartesi, 14 Eylül 2024 · 11 Rebiülevvel 1446" */
export function formatDayLabel(day: CalendarDay, t: Translations): string {
  const { hijri } = day;
  return (
    `${t.date.weekdays[day.weekday]}, ${day.day} ${
      t.calendar.monthNames[day.month]
    } ${day.year}` +
    ` · ${hijri.day} ${t.date.hijriMonths[hijri.month - 1]} ${hijri.year}`
  );
}

/** Ay başlığının altındaki diğer takvim aralığı, ör. "Safer – Rebiülevvel 1446" */
export function formatHijriRange(
  first: CalendarDay,
  last: CalendarDay,
  t: Translations,
) {
  const a = first.hijri;
  const b = last.hijri;
  const name = (m: number) => t.date.hijriMonths[m - 1];
  if (a.month === b.month) {
    return `${name(a.month)} ${a.year}`;
  }
  return a.year === b.year
    ? `${name(a.month)} – ${name(b.month)} ${b.year}`
    : `${name(a.month)} ${a.year} – ${name(b.month)} ${b.year}`;
}

export function formatGregorianRange(
  first: CalendarDay,
  last: CalendarDay,
  t: Translations,
) {
  const name = (m: number) => t.calendar.monthNames[m];
  if (first.month === last.month) {
    return `${name(first.month)} ${first.year}`;
  }
  return first.year === last.year
    ? `${name(first.month)} – ${name(last.month)} ${last.year}`
    : `${name(first.month)} ${first.year} – ${name(last.month)} ${last.year}`;
}
