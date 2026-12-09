import { UserLocation } from '../types';

/**
 * GPS'e hiç ulaşılamadığında ve kayıtlı konum da yoksa kullanılan konum.
 */
export const fallbackLocation: Omit<UserLocation, 'updatedAt'> = {
  city: 'İstanbul',
  countryCode: 'TR',
  latitude: 41.0082,
  longitude: 28.9784,
  source: 'default',
};
