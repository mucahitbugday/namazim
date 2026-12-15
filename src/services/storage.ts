import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings, DEFAULT_SETTINGS } from '../settings/types';
import {
  CURRENT_PLACE_ID,
  PlacesState,
  SavedPlace,
  UserLocation,
} from '../types';
import {
  parseRateState,
  RatePromptState,
  UpdateDismissal,
} from '../utils/appPrompts';
import { parseTesbihatGroups, TesbihatGroups } from '../utils/tesbihat';
import { DayLog, parseDayLog } from '../utils/tracker';

const KEYS = {
  location: '@namazim/location',
  settings: '@namazim/settings',
  places: '@namazim/places',
  /** "Namazını kıldın mı?" sorusunun en son cevaplandığı vakit */
  prayedPrompt: '@namazim/prayedPrompt',
  tesbihat: '@namazim/tesbihat',
  /** Bulut yedeğinin bu cihazda hangi kullanıcıyla eşleştiği (yedeğe girmez) */
  backupMeta: '@namazim/backupMeta',
  /** Açılış sayısı ve "uygulamayı değerlendir" sorusunun durumu (yedeğe girmez) */
  ratePrompt: '@namazim/ratePrompt',
  /** "Daha sonra" denen güncelleme (yedeğe girmez) */
  updateDismissal: '@namazim/updateDismissal',
} as const;

/** Gün kayıtlarının (namaz, oruç takibi) saklandığı anahtarlar */
export const DAY_LOG_KEYS = {
  prayers: '@namazim/tracker',
  fasting: '@namazim/fasting',
} as const;
export type DayLogKind = keyof typeof DAY_LOG_KEYS;

/** Bulut yedeğine giren kayıtlar; bunlar değişince yedekleme tetiklenir */
const BACKED_UP_KEYS: ReadonlySet<string> = new Set([
  KEYS.settings,
  KEYS.places,
  KEYS.tesbihat,
  DAY_LOG_KEYS.prayers,
  DAY_LOG_KEYS.fasting,
]);

/** Bu cihazdaki yedekleme durumu */
export interface BackupMeta {
  /** Yerel verilerin en son eşleştiği Firebase kullanıcısı */
  userId: string;
  /** Son başarılı yedeğin zamanı (ISO 8601) */
  lastBackupAt: string | null;
}

const backupListeners = new Set<() => void>();

async function readJson(key: string): Promise<unknown> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function write(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Kaydetme hatası uygulamayı durdurmamalı
    return;
  }
  if (BACKED_UP_KEYS.has(key)) {
    backupListeners.forEach(listener => listener());
  }
}

const isBackupMeta = (v: unknown): v is BackupMeta => {
  const m = v as BackupMeta;
  return (
    typeof m === 'object' &&
    m !== null &&
    typeof m.userId === 'string' &&
    (m.lastBackupAt === null || typeof m.lastBackupAt === 'string')
  );
};

const isLocation = (v: unknown): v is UserLocation => {
  const l = v as UserLocation;
  return (
    typeof l === 'object' &&
    l !== null &&
    Number.isFinite(l.latitude) &&
    Number.isFinite(l.longitude) &&
    typeof l.city === 'string' &&
    typeof l.countryCode === 'string'
  );
};

const isPlace = (v: unknown): v is SavedPlace => {
  const p = v as SavedPlace;
  return (
    typeof p === 'object' &&
    p !== null &&
    typeof p.id === 'string' &&
    typeof p.name === 'string' &&
    typeof p.countryCode === 'string' &&
    Number.isFinite(p.latitude) &&
    Number.isFinite(p.longitude)
  );
};

/** Bozuk kayıtları ayıklar; seçili konum silinmişse bulunulan konuma döner */
export function parsePlaces(v: unknown): PlacesState {
  const raw = (
    typeof v === 'object' && v !== null ? v : {}
  ) as Partial<PlacesState>;
  const saved = Array.isArray(raw.saved) ? raw.saved.filter(isPlace) : [];
  const selectedId =
    typeof raw.selectedId === 'string' &&
    saved.some(place => place.id === raw.selectedId)
      ? raw.selectedId
      : CURRENT_PLACE_ID;
  return { selectedId, saved };
}

/** Eksik/eski alanları varsayılanlarla tamamlar (sürüm geçişlerine dayanıklı) */
export function mergeSettings(v: unknown): AppSettings | null {
  if (typeof v !== 'object' || v === null) {
    return null;
  }
  const s = v as Partial<AppSettings>;
  const n = s.notifications ?? DEFAULT_SETTINGS.notifications;
  return {
    language: ['system', 'tr', 'en'].includes(s.language as string)
      ? (s.language as AppSettings['language'])
      : DEFAULT_SETTINGS.language,
    notifications: {
      atTime: n.atTime ?? DEFAULT_SETTINGS.notifications.atTime,
      perPrayer: {
        ...DEFAULT_SETTINGS.notifications.perPrayer,
        ...n.perPrayer,
      },
      reminder: { ...DEFAULT_SETTINGS.notifications.reminder, ...n.reminder },
      religiousDays:
        n.religiousDays ?? DEFAULT_SETTINGS.notifications.religiousDays,
    },
  };
}

export const storage = {
  loadLocation: async () => {
    const value = await readJson(KEYS.location);
    return isLocation(value) ? value : null;
  },
  saveLocation: (location: UserLocation) => write(KEYS.location, location),
  loadSettings: async () => mergeSettings(await readJson(KEYS.settings)),
  saveSettings: (settings: AppSettings) => write(KEYS.settings, settings),
  loadPlaces: async () => parsePlaces(await readJson(KEYS.places)),
  savePlaces: (places: PlacesState) => write(KEYS.places, places),
  loadDayLog: async <Id extends string>(kind: DayLogKind, ids: readonly Id[]) =>
    parseDayLog(await readJson(DAY_LOG_KEYS[kind]), ids),
  saveDayLog: (kind: DayLogKind, log: DayLog) => write(DAY_LOG_KEYS[kind], log),
  loadPrayedPrompt: async () => {
    const value = await readJson(KEYS.prayedPrompt);
    return typeof value === 'string' ? value : null;
  },
  savePrayedPrompt: (id: string) => write(KEYS.prayedPrompt, id),
  loadTesbihat: async () => parseTesbihatGroups(await readJson(KEYS.tesbihat)),
  saveTesbihat: (groups: TesbihatGroups) => write(KEYS.tesbihat, groups),
  loadBackupMeta: async () => {
    const value = await readJson(KEYS.backupMeta);
    return isBackupMeta(value) ? value : null;
  },
  saveBackupMeta: (meta: BackupMeta) => write(KEYS.backupMeta, meta),
  loadRatePrompt: async () => parseRateState(await readJson(KEYS.ratePrompt)),
  saveRatePrompt: (state: RatePromptState) => write(KEYS.ratePrompt, state),
  loadUpdateDismissal: async (): Promise<UpdateDismissal | null> => {
    const v = (await readJson(KEYS.updateDismissal)) as UpdateDismissal | null;
    return v && typeof v.version === 'string' && Number.isFinite(v.at)
      ? { version: v.version, at: v.at }
      : null;
  },
  saveUpdateDismissal: (dismissal: UpdateDismissal) =>
    write(KEYS.updateDismissal, dismissal),
  /** Yedeğe giren bir kayıt değiştiğinde çağrılır; aboneliği bitiren fonksiyon döner */
  onBackedUpDataChange: (listener: () => void) => {
    backupListeners.add(listener);
    return () => {
      backupListeners.delete(listener);
    };
  },
};
