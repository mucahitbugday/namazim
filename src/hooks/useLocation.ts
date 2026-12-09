import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { fallbackLocation } from '../data/defaults';
import { findNearestCity } from '../services/geocoding';
import { getCurrentPosition, LocationError } from '../services/geolocation';
import { storage } from '../services/storage';
import { LocationStatus, UserLocation } from '../types';

/** Uygulama öne geldiğinde konum bu süreden eskiyse yenilenir (seyahat için) */
const REFRESH_AFTER_MS = 30 * 60_000;

/**
 * Konum akışı:
 * 1. Kayıtlı son konum hemen yüklenir (internet/GPS olmadan açılış)
 * 2. GPS'ten güncel konum istenir, en yakın şehir çevrimdışı bulunur, kaydedilir
 * 3. GPS başarısızsa kayıtlı konumla, o da yoksa varsayılan konumla devam edilir
 */
export function useLocation() {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [status, setStatus] = useState<LocationStatus>('locating');
  const mounted = useRef(true);
  const busy = useRef(false);
  const lastFix = useRef(0);

  const locate = useCallback(async () => {
    if (busy.current) {
      return;
    }
    busy.current = true;
    setStatus('locating');
    try {
      const point = await getCurrentPosition();
      const city = findNearestCity(point);
      const next: UserLocation = {
        ...point,
        city: city.name,
        countryCode: city.countryCode,
        source: 'gps',
        updatedAt: Date.now(),
      };
      lastFix.current = next.updatedAt;
      await storage.saveLocation(next);
      if (mounted.current) {
        setLocation(next);
        setStatus('ready');
      }
    } catch (error) {
      if (mounted.current) {
        setStatus(
          error instanceof LocationError ? error.reason : 'unavailable',
        );
        setLocation(
          prev => prev ?? { ...fallbackLocation, updatedAt: Date.now() },
        );
      }
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    (async () => {
      const cached = await storage.loadLocation();
      if (cached && mounted.current) {
        setLocation(prev => prev ?? { ...cached, source: 'cache' });
      }
      await locate();
    })();

    const subscription = AppState.addEventListener('change', state => {
      if (
        state === 'active' &&
        Date.now() - lastFix.current > REFRESH_AFTER_MS
      ) {
        locate();
      }
    });

    return () => {
      mounted.current = false;
      subscription.remove();
    };
  }, [locate]);

  return { location, status, refresh: locate };
}
