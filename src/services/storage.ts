import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings, DEFAULT_SETTINGS } from '../settings/types';
import { UserLocation } from '../types';

const KEYS = {
  location: '@namazim/location',
  settings: '@namazim/settings',
} as const;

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
};
