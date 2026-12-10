import { PRAYERS } from '../constants/prayers';
import { PrayerId } from '../types';

/**
 * Gün anahtarı (YYYY-MM-DD) → o gün işaretlenen öğeler.
 * Namaz takibinde öğeler vakitlerdir, oruç takibinde tek öğe vardır.
 */
export type DayLog<Id extends string = string> = Record<string, Id[]>;

/** Bozuk kayıtları ayıklar; öğeleri `ids` sırasında tutar */
export function parseDayLog<Id extends string>(
  value: unknown,
  ids: readonly Id[],
): DayLog<Id> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return {};
  }
  const log: DayLog<Id> = {};
  for (const [key, items] of Object.entries(value)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !Array.isArray(items)) {
      continue;
    }
    const valid = ids.filter(id => items.includes(id));
    if (valid.length) {
      log[key] = valid;
    }
  }
  return log;
}

export function toggleDayItem<Id extends string>(
  log: DayLog<Id>,
  key: string,
  id: Id,
  ids: readonly Id[],
): DayLog<Id> {
  const current = log[key] ?? [];
  const next = current.includes(id)
    ? current.filter(item => item !== id)
    : ids.filter(item => item === id || current.includes(item));
  const rest = { ...log };
  delete rest[key];
  return next.length ? { ...rest, [key]: next } : rest;
}

/** Namaz takibi */
export type TrackerLog = DayLog<PrayerId>;

export const parseTrackerLog = (value: unknown): TrackerLog =>
  parseDayLog(value, PRAYERS);

export const togglePrayer = (
  log: TrackerLog,
  key: string,
  id: PrayerId,
): TrackerLog => toggleDayItem(log, key, id, PRAYERS);

/** Oruç takibinde günün tek öğesi */
export const FASTING_IDS = ['fast'] as const;
export type FastingId = (typeof FASTING_IDS)[number];
