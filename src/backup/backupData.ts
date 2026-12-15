import { APP_VERSION } from '../constants/app';
import { PRAYERS } from '../constants/prayers';
import { mergeSettings, parsePlaces, storage } from '../services/storage';
import { AppSettings, DEFAULT_SETTINGS } from '../settings/types';
import { PlacesState, PrayerId } from '../types';
import { parseTesbihatGroups, TesbihatGroups } from '../utils/tesbihat';
import { DayLog, FASTING_IDS, FastingId, parseDayLog } from '../utils/tracker';

/** Yedek biçimi değişirse artırılır; eski yedekler okunurken dikkate alınır */
export const BACKUP_SCHEMA_VERSION = 1;

/**
 * Kullanıcının bulut yedeği. Firestore'da kullanıcı başına TEK belge olarak
 * saklanır (userBackups/{userId}); her veri için ayrı koleksiyon açılmaz.
 * Anahtarlar İngilizcedir.
 */
export interface BackupData {
  /** Firebase kullanıcı kimliği (belge kimliğiyle aynı) */
  userId: string;
  email: string | null;
  schemaVersion: number;
  appVersion: string;
  /** Yedeğin alındığı an (ISO 8601) */
  updatedAt: string;
  /** Dil ve bildirim tercihleri */
  settings: AppSettings;
  /** Kayıtlı konumlar ve seçili konum */
  places: PlacesState;
  /** Namaz takibi: "YYYY-MM-DD" → kılınan vakitler */
  prayerTracker: DayLog<PrayerId>;
  /** Oruç takibi: "YYYY-MM-DD" → ["fast"] */
  fastingTracker: DayLog<FastingId>;
  /** Tesbihat listeleri (kullanıcının eklediği zikirler dahil) */
  tesbihat: TesbihatGroups;
  /** Kaza namazları (özellik eklendiğinde doldurulacak) */
  missedPrayers: unknown[];
}

/** Firestore `undefined` kabul etmez; JSON'a çevirip geri okuyarak temizlenir */
const toPlainJson = <T>(value: T): T => JSON.parse(JSON.stringify(value));

/** Cihazdaki verilerden yedek belgesini oluşturur */
export async function collectBackup(
  userId: string,
  email: string | null,
): Promise<BackupData> {
  const [settings, places, prayerTracker, fastingTracker, tesbihat] =
    await Promise.all([
      storage.loadSettings(),
      storage.loadPlaces(),
      storage.loadDayLog('prayers', PRAYERS),
      storage.loadDayLog('fasting', FASTING_IDS),
      storage.loadTesbihat(),
    ]);
  return toPlainJson({
    userId,
    email,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    appVersion: APP_VERSION,
    updatedAt: new Date().toISOString(),
    settings: settings ?? DEFAULT_SETTINGS,
    places,
    prayerTracker,
    fastingTracker,
    tesbihat,
    missedPrayers: [],
  });
}

/** Buluttan gelen belgeyi doğrular; bozuk alanlar varsayılanlarla tamamlanır */
export function parseBackup(value: unknown): BackupData | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return null;
  }
  const v = value as Record<string, unknown>;
  if (typeof v.userId !== 'string') {
    return null;
  }
  return {
    userId: v.userId,
    email: typeof v.email === 'string' ? v.email : null,
    schemaVersion:
      typeof v.schemaVersion === 'number'
        ? v.schemaVersion
        : BACKUP_SCHEMA_VERSION,
    appVersion: typeof v.appVersion === 'string' ? v.appVersion : '',
    updatedAt: typeof v.updatedAt === 'string' ? v.updatedAt : '',
    settings: mergeSettings(v.settings) ?? DEFAULT_SETTINGS,
    places: parsePlaces(v.places),
    prayerTracker: parseDayLog(v.prayerTracker, PRAYERS),
    fastingTracker: parseDayLog(v.fastingTracker, FASTING_IDS),
    tesbihat: parseTesbihatGroups(v.tesbihat),
    missedPrayers: Array.isArray(v.missedPrayers) ? v.missedPrayers : [],
  };
}

/** Yedeği cihaza yazar (mevcut yerel verilerin yerine geçer) */
export async function restoreBackup(backup: BackupData): Promise<void> {
  await Promise.all([
    storage.saveSettings(backup.settings),
    storage.savePlaces(backup.places),
    storage.saveDayLog('prayers', backup.prayerTracker),
    storage.saveDayLog('fasting', backup.fastingTracker),
    storage.saveTesbihat(backup.tesbihat),
  ]);
}
