import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { fallbackLocation } from '../data/defaults';
import { findNearestCity } from '../services/geocoding';
import { getCurrentPosition, LocationError } from '../services/geolocation';
import { storage } from '../services/storage';
import {
  City,
  CURRENT_PLACE_ID,
  LocationStatus,
  PlacesState,
  SavedPlace,
  UserLocation,
} from '../types';
import { placeId } from '../utils/search';

/** Uygulama öne geldiğinde konum bu süreden eskiyse yenilenir (seyahat için) */
const REFRESH_AFTER_MS = 30 * 60_000;

const placeToLocation = (place: SavedPlace): UserLocation => ({
  latitude: place.latitude,
  longitude: place.longitude,
  city: place.name,
  countryCode: place.countryCode,
  source: 'manual',
  updatedAt: 0,
});

/**
 * Konum akışı:
 * 1. İlk açılışta kayıtlı konum yoksa GPS beklenir (LocatingView)
 * 2. Sonraki açılışlarda son konum hemen gösterilir; GPS arka planda sessizce
 *    yenilenir ve sonuç kaydedilir
 * 3. GPS başarısızsa kayıtlı konumla, o da yoksa varsayılan konumla devam edilir
 * 4. Kullanıcı listeden bir şehir seçtiyse vakitler o şehre göre gösterilir
 */
export function useLocation() {
  const [gpsLocation, setGpsLocation] = useState<UserLocation | null>(null);
  const [status, setStatus] = useState<LocationStatus>('locating');
  const [places, setPlaces] = useState<PlacesState>({
    selectedId: CURRENT_PLACE_ID,
    saved: [],
  });
  const [loaded, setLoaded] = useState(false);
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
        setGpsLocation(next);
        setStatus('ready');
      }
    } catch (error) {
      if (mounted.current) {
        setStatus(
          error instanceof LocationError ? error.reason : 'unavailable',
        );
        setGpsLocation(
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
      const [cached, savedPlaces] = await Promise.all([
        storage.loadLocation(),
        storage.loadPlaces(),
      ]);
      if (!mounted.current) {
        return;
      }
      if (cached) {
        setGpsLocation(prev => prev ?? { ...cached, source: 'cache' });
      }
      setPlaces(savedPlaces);
      setLoaded(true);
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

  const updatePlaces = useCallback(
    (updater: (prev: PlacesState) => PlacesState) =>
      setPlaces(prev => {
        const next = updater(prev);
        storage.savePlaces(next);
        return next;
      }),
    [],
  );

  const select = useCallback(
    (id: string) => {
      updatePlaces(prev => ({ ...prev, selectedId: id }));
      if (id === CURRENT_PLACE_ID) {
        locate();
      }
    },
    [locate, updatePlaces],
  );

  /** Şehri listeye ekler (zaten varsa yalnızca seçer) */
  const addPlace = useCallback(
    (city: City) => {
      const id = placeId(city);
      updatePlaces(prev => ({
        selectedId: id,
        saved: prev.saved.some(place => place.id === id)
          ? prev.saved
          : [...prev.saved, { ...city, id }],
      }));
    },
    [updatePlaces],
  );

  const removePlace = useCallback(
    (id: string) => {
      const wasSelected = places.selectedId === id;
      updatePlaces(prev => ({
        selectedId: prev.selectedId === id ? CURRENT_PLACE_ID : prev.selectedId,
        saved: prev.saved.filter(place => place.id !== id),
      }));
      if (wasSelected) {
        locate();
      }
    },
    [locate, places.selectedId, updatePlaces],
  );

  const location = useMemo(() => {
    if (!loaded) {
      return null;
    }
    const selected = places.saved.find(p => p.id === places.selectedId);
    return selected ? placeToLocation(selected) : gpsLocation;
  }, [loaded, places, gpsLocation]);

  return {
    /** Vakitlerin hesaplandığı etkin konum */
    location,
    /** Bulunulan konum (GPS ya da son kayıt) */
    gpsLocation,
    /** GPS durumu */
    status,
    places: places.saved,
    selectedId: places.selectedId,
    select,
    addPlace,
    removePlace,
    refresh: locate,
  };
}
