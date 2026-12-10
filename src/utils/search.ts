import { CITIES } from '../data/cities';
import { City } from '../types';

/** Kayıtlı konum kimliği, ör. "TR:Ankara" */
export const placeId = (city: City) => `${city.countryCode}:${city.name}`;

/** Aramada büyük/küçük harf ve aksanları yok sayar: "İstanbul" → "istanbul", "Şanlıurfa" → "sanliurfa" */
export function normalizeSearch(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Gömülü şehir listesinde şehir veya ülke adına göre arar.
 * Adı sorguyla başlayan şehirler önce gelir.
 */
export function searchCities(
  query: string,
  countryName: (code: string) => string,
  exclude: ReadonlySet<string> = new Set(),
  cities: City[] = CITIES,
): City[] {
  const q = normalizeSearch(query);
  const pool = cities.filter(city => !exclude.has(placeId(city)));
  if (!q) {
    return pool;
  }
  const starts: City[] = [];
  const contains: City[] = [];
  for (const city of pool) {
    const name = normalizeSearch(city.name);
    if (name.startsWith(q)) {
      starts.push(city);
    } else if (
      name.includes(q) ||
      normalizeSearch(countryName(city.countryCode)).includes(q)
    ) {
      contains.push(city);
    }
  }
  return [...starts, ...contains];
}
