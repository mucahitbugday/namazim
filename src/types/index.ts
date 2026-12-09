export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface City extends GeoPoint {
  name: string;
  /** ISO 3166-1 alpha-2 */
  countryCode: string;
}

/** Vakit hesabı için gereken minimum konum bilgisi */
export interface PrayerLocation extends GeoPoint {
  countryCode: string;
}

export type LocationSource = 'gps' | 'cache' | 'default';

export interface UserLocation extends PrayerLocation {
  city: string;
  source: LocationSource;
  /** Konumun alındığı an (ms) */
  updatedAt: number;
}

/** locating: konum aranıyor; denied: izin yok; unavailable: GPS sinyali/servisi yok */
export type LocationStatus = 'locating' | 'ready' | 'denied' | 'unavailable';

export type DailyPrayerTimes = Record<PrayerId, Date>;

export interface PrayerEntry {
  id: PrayerId;
  /** Bugünkü vakit başlangıcı */
  time: Date;
  /** Bir sonraki başlangıç (geçtiyse yarın) */
  nextOccurrence: Date;
  isCurrent: boolean;
}

export interface PrayerState {
  current: PrayerId;
  /** Mevcut vaktin başladığı an (yatsı gece yarısından sonra dünden başlar) */
  currentStartedAt: Date;
  /** Mevcut vaktin bittiği an (= bir sonraki vaktin başlangıcı) */
  currentEndsAt: Date;
  entries: PrayerEntry[];
  /** Oruç kartı için: sahur bitişi (imsak) ve iftar */
  suhoor: Date;
  iftaar: Date;
}
