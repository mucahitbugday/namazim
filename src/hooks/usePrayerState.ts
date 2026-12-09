import { useMemo } from 'react';
import { PrayerLocation, PrayerState } from '../types';
import { computePrayerState } from '../utils/prayerState';
import { deviceUtcOffset } from '../utils/time';
import { useNow } from './useNow';

export function usePrayerState(
  location: PrayerLocation,
): PrayerState & { now: Date; utcOffsetMinutes: number } {
  const now = useNow();
  const utcOffsetMinutes = deviceUtcOffset(now);
  const { latitude, longitude, countryCode } = location;
  const state = useMemo(
    () =>
      computePrayerState(
        now,
        { latitude, longitude, countryCode },
        utcOffsetMinutes,
      ),
    [now, latitude, longitude, countryCode, utcOffsetMinutes],
  );
  return { ...state, now, utcOffsetMinutes };
}
