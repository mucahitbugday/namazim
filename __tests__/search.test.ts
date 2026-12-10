import { normalizeSearch, searchCities } from '../src/utils/search';

const country = (code: string) =>
  ({ TR: 'Türkiye', DE: 'Almanya' }[code] ?? code);

it('ignores case and Turkish diacritics', () => {
  expect(normalizeSearch('  İSTANBUL ')).toBe('istanbul');
  expect(normalizeSearch('Şanlıurfa')).toBe('sanliurfa');
  expect(normalizeSearch('Çanakkale')).toBe('canakkale');
});

it('finds cities by name, prefix matches first', () => {
  const names = searchCities('kon', country).map(c => c.name);
  expect(names[0]).toBe('Konya');
});

it('finds cities without diacritics', () => {
  expect(searchCities('sanliurfa', country).map(c => c.name)).toContain(
    'Şanlıurfa',
  );
});

it('finds cities by country name and excludes saved ones', () => {
  const all = searchCities('almanya', country);
  expect(all.length).toBeGreaterThan(0);
  expect(all.every(c => c.countryCode === 'DE')).toBe(true);

  const withoutFirst = searchCities(
    'almanya',
    country,
    new Set([`DE:${all[0].name}`]),
  );
  expect(withoutFirst).toHaveLength(all.length - 1);
});
