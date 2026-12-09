import { CITIES } from '../data/cities';
import { Translations } from '../i18n';
import { City, GeoPoint } from '../types';

const EARTH_RADIUS_KM = 6371;
const toRad = (deg: number) => (deg * Math.PI) / 180;

export function distanceKm(a: GeoPoint, b: GeoPoint): number {
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) *
      Math.cos(toRad(b.latitude)) *
      Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** İnternetsiz ters geocoding: gömülü listeden en yakın şehir */
export function findNearestCity(point: GeoPoint): City {
  let best = CITIES[0];
  let bestDistance = Infinity;
  for (const city of CITIES) {
    const d = distanceKm(point, city);
    if (d < bestDistance) {
      best = city;
      bestDistance = d;
    }
  }
  return best;
}

/** "İstanbul, Türkiye" */
export function formatPlaceName(
  city: string,
  countryCode: string,
  t: Translations,
): string {
  return `${city}, ${t.countries[countryCode] ?? countryCode}`;
}
