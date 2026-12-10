import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings, DEFAULT_SETTINGS } from '../settings/types';
import {
  CURRENT_PLACE_ID,
  PlacesState,
  SavedPlace,
  UserLocation,
} from '../types';
import { parseTesbihatGroups, TesbihatGroups } from '../utils/tesbihat';
import { DayLog, parseDayLog } from '../utils/tracker';

const KEYS = {
  location: '@namazim/location',
  settings: '@namazim/settings',
  places: '@namazim/places',
  /** "Namazını kıldın mı?" sorusunun en son cevaplandığı vakit */
  prayedPrompt: '@namazim/prayedPrompt',
  tesbihat: '@namazim/tesbihat',
} as const;

/** Gün kayıtlarının (namaz, oruç takibi) saklandığı anahtarlar */
export const DAY_LOG_KEYS = {
  prayers: '@namazim/tracker',
  fasting: '@namazim/fasting',
} as const;
export type DayLogKind = keyof typeof DAY_LOG_KEYS;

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
  }
}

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
function parsePlaces(v: unknown): PlacesState {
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
function mergeSettings(v: unknown): AppSettings | null {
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
  loadDayLog: async <Id extends string>(
    kind: DayLogKind,
    ids: readonly Id[],
  ) => parseDayLog(await readJson(DAY_LOG_KEYS[kind]), ids),
  saveDayLog: (kind: DayLogKind, log: DayLog) =>
    write(DAY_LOG_KEYS[kind], log),
  loadPrayedPrompt: async () => {
    const value = await readJson(KEYS.prayedPrompt);
    return typeof value === 'string' ? value : null;
  },
  savePrayedPrompt: (id: string) => write(KEYS.prayedPrompt, id),
  loadTesbihat: async () => parseTesbihatGroups(await readJson(KEYS.tesbihat)),
  saveTesbihat: (groups: TesbihatGroups) => write(KEYS.tesbihat, groups),
};
