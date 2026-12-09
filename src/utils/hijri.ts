import { Translations } from '../i18n/types';
import { toZonedParts } from './time';

export interface HijriDate {
  year: number;
  month: number; // 1-12
  day: number;
}

/**
 * Tablo (aritmetik) Hicri takvim dönüşümü.
 * Resmi ilan edilen takvimden ±1 gün sapabilir.
 */
export function gregorianToHijri(
  year: number,
  month: number,
  day: number,
): HijriDate {
  const t = Math.trunc;
  const a = t((month - 14) / 12);
  const jd =
    t((1461 * (year + 4800 + a)) / 4) +
    t((367 * (month - 2 - 12 * a)) / 12) -
    t((3 * t((year + 4900 + a) / 100)) / 4) +
    day -
    32075;

  let l = jd - 1948440 + 10632;
  const n = t((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    t((10985 - l) / 5316) * t((50 * l) / 17719) +
    t(l / 5670) * t((43 * l) / 15238);
  l =
    l -
    t((30 - j) / 15) * t((17719 * j) / 50) -
    t(j / 16) * t((15238 * j) / 43) +
    29;
  const hMonth = t((24 * l) / 709);
  const hDay = l - t((709 * hMonth) / 24);
  const hYear = 30 * n + j - 30;
  return { year: hYear, month: hMonth, day: hDay };
}

/** Intl biçimleyici bir kez oluşturulur; desteklenmiyorsa null */
let umalquraFormatter: Intl.DateTimeFormat | null | undefined;

function getUmalquraFormatter(): Intl.DateTimeFormat | null {
  if (umalquraFormatter === undefined) {
    try {
      const formatter = new Intl.DateTimeFormat(
        'en-u-ca-islamic-umalqura-nu-latn',
        { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' },
      );
      umalquraFormatter = formatter
        .resolvedOptions()
        .calendar.startsWith('islamic')
        ? formatter
        : null;
    } catch {
      umalquraFormatter = null;
    }
  }
  return umalquraFormatter;
}

/**
 * Cihazın Intl desteği varsa Umm al-Qura (resmî) takvimi kullanılır,
 * yoksa tablo hesabına düşülür.
 */
function umalquraFromIntl(
  year: number,
  month: number,
  day: number,
): HijriDate | null {
  const formatter = getUmalquraFormatter();
  if (!formatter) {
    return null;
  }
  try {
    const parts = formatter.formatToParts(
      new Date(Date.UTC(year, month - 1, day)),
    );
    const get = (type: string) =>
      parseInt(parts.find(part => part.type === type)?.value ?? '', 10);
    const result = { year: get('year'), month: get('month'), day: get('day') };
    return Object.values(result).every(Number.isFinite) ? result : null;
  } catch {
    return null;
  }
}

const hijriCache = new Map<string, HijriDate>();

/** Miladi (ay 1-12) tarihi Hicri'ye çevirir; sonuçlar önbelleğe alınır */
export function toHijri(year: number, month: number, day: number): HijriDate {
  const key = `${year}-${month}-${day}`;
  let result = hijriCache.get(key);
  if (!result) {
    result =
      umalquraFromIntl(year, month, day) ?? gregorianToHijri(year, month, day);
    hijriCache.set(key, result);
  }
  return result;
}

/** "9 Rebiülevvel 1446" */
export function formatHijriDate(
  date: Date,
  utcOffsetMinutes: number,
  t: Translations,
): string {
  const p = toZonedParts(date, utcOffsetMinutes);
  const h = toHijri(p.year, p.month + 1, p.day);
  return `${h.day} ${t.date.hijriMonths[h.month - 1]} ${h.year}`;
}
