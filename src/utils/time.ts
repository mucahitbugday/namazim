import { Translations } from '../i18n/types';

const MINUTE = 60 * 1000;
export const DAY = 24 * 60 * MINUTE;

/** Cihazın o andaki UTC farkı (dakika, yaz saati dahil) */
export function deviceUtcOffset(date: Date): number {
  return -date.getTimezoneOffset();
}

export interface ZonedParts {
  year: number;
  month: number; // 0-11
  day: number;
  weekday: number;
  hours: number;
  minutes: number;
}

/** Bir anı verilen UTC farkındaki duvar saati bileşenlerine çevirir */
export function toZonedParts(date: Date, utcOffsetMinutes: number): ZonedParts {
  const shifted = new Date(date.getTime() + utcOffsetMinutes * MINUTE);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth(),
    day: shifted.getUTCDate(),
    weekday: shifted.getUTCDay(),
    hours: shifted.getUTCHours(),
    minutes: shifted.getUTCMinutes(),
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

/** 24 saat: "13:05" · 12 saat: "1:05 PM" */
export function formatClock(
  date: Date,
  utcOffsetMinutes: number,
  clock24h: boolean,
): string {
  const { hours, minutes } = toZonedParts(date, utcOffsetMinutes);
  if (clock24h) {
    return `${pad(hours)}:${pad(minutes)}`;
  }
  const suffix = hours < 12 ? 'AM' : 'PM';
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${h12}:${pad(minutes)} ${suffix}`;
}

/** "Cuma, 12 Eylül 2024" / "Friday, 12 Sept 2024" */
export function formatGregorianDate(
  date: Date,
  utcOffsetMinutes: number,
  t: Translations,
): string {
  const p = toZonedParts(date, utcOffsetMinutes);
  return `${t.date.weekdays[p.weekday]}, ${p.day} ${t.date.months[p.month]} ${
    p.year
  }`;
}

/** Kalan süre, 24 saat biçiminde: "01:33:12" */
export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
