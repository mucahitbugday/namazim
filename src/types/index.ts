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

/** manual: kullanıcının listeden seçtiği kayıtlı konum */
export type LocationSource = 'gps' | 'cache' | 'default' | 'manual';

export interface UserLocation extends PrayerLocation {
  city: string;
  source: LocationSource;
  /** Konumun alındığı an (ms) */
  updatedAt: number;
}

/** Kullanıcının eklediği konum (şehir listesinden) */
export interface SavedPlace extends City {
  id: string;
}

/** Bulunulan konum (GPS) seçiliyken kullanılan kimlik */
export const CURRENT_PLACE_ID = 'current';

export interface PlacesState {
  /** CURRENT_PLACE_ID veya kayıtlı konumun id'si */
  selectedId: string;
  saved: SavedPlace[];
}

/** locating: konum aranıyor; denied: izin yok; unavailable: GPS sinyali/servisi yok */
export type LocationStatus = 'locating' | 'ready' | 'denied' | 'unavailable';

/** Günün vakitleri ve güneşin doğuşu (imsak vaktinin bitişi) */
export type DailyPrayerTimes = Record<PrayerId, Date> & { sunrise: Date };

/** Ana ekranda gösterilen an: beş vakitten biri ya da güneşin doğuşundan öğleye kadar olan süre */
export type PrayerPhase = PrayerId | 'sunrise';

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
  /**
   * Ekranda gösterilen dönem: imsakta güneş doğduktan sonra 'sunrise' olur
   * (imsak vakti biter, öğleye kadar vakit yoktur)
   */
  phase: PrayerPhase;
  /** Geri sayımın hedefi: imsakta önce güneşin doğuşu, sonra öğle */
  countdownTo: { id: PrayerPhase; at: Date };
  entries: PrayerEntry[];
}
