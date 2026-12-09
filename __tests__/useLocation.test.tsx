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
