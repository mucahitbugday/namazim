import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { PRAYERS } from '../constants/prayers';
import { DayLogKind, storage } from '../services/storage';
import { PrayerId } from '../types';
import {
  DayLog,
  FASTING_IDS,
  FastingId,
  toggleDayItem,
} from '../utils/tracker';

export interface DayLogState<Id extends string> {
  /** null: kayıtlar henüz cihazdan okunmadı */
  log: DayLog<Id> | null;
  toggle: (key: string, id: Id) => void;
}

const resetters: Array<() => void> = [];

/**
 * Bellekteki gün kayıtlarını unutturur; bir sonraki kullanımda cihazdan
 * yeniden okunur (ör. bulut yedeği geri yüklendikten sonra).
 */
export function reloadDayLogs() {
  resetters.forEach(reset => reset());
}

/**
 * Cihazda saklanan bir gün kaydı için ortak depo. Aynı kaydı kullanan tüm
 * ekranlar (ör. ana ekrandaki kart ve takip ekranı) birlikte güncellenir.
 */
function createDayLogStore<Id extends string>(
  kind: DayLogKind,
  ids: readonly Id[],
) {
  let log: DayLog<Id> | null = null;
  let loading = false;
  let loadGeneration = 0;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach(listener => listener());

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const getSnapshot = () => log;

  const ensureLoaded = () => {
    if (log || loading) {
      return;
    }
    loading = true;
    const generation = loadGeneration;
    storage.loadDayLog(kind, ids).then(saved => {
      // Okuma sürerken kayıtlar sıfırlandıysa bu sonuç eskidir
      if (generation !== loadGeneration) {
        return;
      }
      log = saved;
      loading = false;
      emit();
    });
  };

  resetters.push(() => {
    loadGeneration += 1;
    log = null;
    loading = false;
    emit();
    if (listeners.size > 0) {
      ensureLoaded();
    }
  });

  return function useDayLog(): DayLogState<Id> {
    const current = useSyncExternalStore(subscribe, getSnapshot);
    useEffect(ensureLoaded, []);
    const toggle = useCallback((key: string, id: Id) => {
      if (!log) {
        return;
      }
      log = toggleDayItem(log, key, id, ids);
      storage.saveDayLog(kind, log);
      emit();
    }, []);
    return { log: current, toggle };
  };
}

/** Namaz takibi: günün kılınan vakitleri */
export const usePrayerTracker = createDayLogStore<PrayerId>('prayers', PRAYERS);

/** Oruç takibi: oruç tutulan günler */
export const useFastingTracker = createDayLogStore<FastingId>(
  'fasting',
  FASTING_IDS,
);
