import AsyncStorage from '@react-native-async-storage/async-storage';
import Geolocation from '@react-native-community/geolocation';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useLocation } from '../src/hooks/useLocation';

type Result = ReturnType<typeof useLocation>;

async function renderHook(): Promise<{ current: Result }> {
  const ref = {} as { current: Result };
  function Probe() {
    ref.current = useLocation();
    return null;
  }
  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<Probe />);
  });
  return ref;
}

const mockPosition = (latitude: number, longitude: number) =>
  (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(success =>
    success({ coords: { latitude, longitude }, timestamp: Date.now() }),
  );

const mockError = (code: number) =>
  (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(
    (_s, error) => error({ code, message: 'mock' }),
  );

beforeEach(async () => {
  await AsyncStorage.clear();
});

it('resolves GPS position to nearest city and caches it', async () => {
  mockPosition(41.04, 29.0);
  const result = await renderHook();
  expect(result.current.status).toBe('ready');
  expect(result.current.location).toMatchObject({
    city: 'İstanbul',
    countryCode: 'TR',
    source: 'gps',
  });
  expect(await AsyncStorage.getItem('@namazim/location')).toContain('İstanbul');
});

it('offline / no GPS: falls back to last cached location', async () => {
  mockPosition(39.92, 32.85);
  await renderHook(); // Ankara kaydedilir

  mockError(2);
  const result = await renderHook();
  expect(result.current.status).toBe('unavailable');
  expect(result.current.location).toMatchObject({
    city: 'Ankara',
    source: 'cache',
  });
});

it('permission denied without cache: uses default location', async () => {
  mockError(1);
  const result = await renderHook();
  expect(result.current.status).toBe('denied');
  expect(result.current.location?.source).toBe('default');
});

const KONYA = {
  name: 'Konya',
  countryCode: 'TR',
  latitude: 37.87,
  longitude: 32.48,
};

it('shows the cached location immediately while GPS updates silently', async () => {
  mockPosition(39.92, 32.85);
  await renderHook(); // Ankara kaydedilir

  // GPS hiç yanıt vermiyor: yine de son konum hemen gösterilmeli
  (Geolocation.getCurrentPosition as jest.Mock).mockImplementation(() => {});
  const result = await renderHook();
  expect(result.current.status).toBe('locating');
  expect(result.current.location).toMatchObject({ city: 'Ankara' });
});

it('adds a city, selects it and remembers it across launches', async () => {
  mockPosition(41.04, 29.0);
  const result = await renderHook();

  await ReactTestRenderer.act(async () => result.current.addPlace(KONYA));
  expect(result.current.location).toMatchObject({
    city: 'Konya',
    source: 'manual',
  });

  const relaunched = await renderHook();
  expect(relaunched.current.places.map(p => p.name)).toEqual(['Konya']);
  expect(relaunched.current.location).toMatchObject({ city: 'Konya' });
  // GPS arka planda güncellenmeye devam eder ama seçili şehri değiştirmez
  expect(relaunched.current.gpsLocation).toMatchObject({ city: 'İstanbul' });
});

it('switches back to the current location and removes saved cities', async () => {
  mockPosition(41.04, 29.0);
  const result = await renderHook();
  await ReactTestRenderer.act(async () => result.current.addPlace(KONYA));

  await ReactTestRenderer.act(async () => result.current.select('current'));
  expect(result.current.location).toMatchObject({ city: 'İstanbul' });

  await ReactTestRenderer.act(async () => result.current.select('TR:Konya'));
  await ReactTestRenderer.act(async () =>
    result.current.removePlace('TR:Konya'),
  );
  expect(result.current.places).toEqual([]);
  expect(result.current.selectedId).toBe('current');
  expect(result.current.location).toMatchObject({ city: 'İstanbul' });
});
