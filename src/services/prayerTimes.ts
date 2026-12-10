import { Coordinates, PrayerTimes } from 'adhan';
import { DailyPrayerTimes, PrayerLocation } from '../types';
import { toZonedParts } from '../utils/time';
import { getCalculationParameters } from './calculationMethod';

/**
 * Verilen anın, yerel takvimdeki gününe ait vakitleri hesaplar (tamamen çevrimdışı).
 * adhan yerel yıl/ay/gün bileşenlerini kullanıp UTC anlar döndürür,
 * bu yüzden günü yerel bir Date olarak veriyoruz.
 */
export function getDailyPrayerTimes(
  location: PrayerLocation,
  at: Date,
  utcOffsetMinutes: number,
): DailyPrayerTimes {
  const { year, month, day } = toZonedParts(at, utcOffsetMinutes);
  const coordinates = new Coordinates(location.latitude, location.longitude);
  const times = new PrayerTimes(
    coordinates,
    new Date(year, month, day),
    getCalculationParameters(location.countryCode, coordinates),
  );
  return {
    fajr: times.fajr,
    sunrise: times.sunrise,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha,
  };
}
