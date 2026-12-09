import Geolocation, {
  GeolocationError,
  GeolocationOptions,
} from '@react-native-community/geolocation';
import { GeoPoint } from '../types';

Geolocation.setRNConfiguration({
  skipPermissionRequests: false, // izin, ilk konum isteğinde sorulur
  authorizationLevel: 'whenInUse',
  locationProvider: 'auto',
});

export type LocationFailure = 'denied' | 'unavailable';

export class LocationError extends Error {
  constructor(public readonly reason: LocationFailure, message: string) {
    super(message);
  }
}

const PERMISSION_DENIED = 1;

function request(options: GeolocationOptions): Promise<GeoPoint> {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      (error: GeolocationError) =>
        reject(
          new LocationError(
            error.code === PERMISSION_DENIED ? 'denied' : 'unavailable',
            error.message,
          ),
        ),
      options,
    );
  });
}

/**
 * Önce hızlı, düşük doğruluklu (son bilinen konum da olur) bir konum ister;
 * olmazsa GPS'ten taze konum dener. Vakit hesabı için şehir düzeyinde
 * doğruluk yeterlidir ve GPS internet gerektirmez.
 */
export async function getCurrentPosition(): Promise<GeoPoint> {
  try {
    return await request({
      enableHighAccuracy: false,
      timeout: 10_000,
      maximumAge: 30 * 60_000,
    });
  } catch (error) {
    if (error instanceof LocationError && error.reason === 'denied') {
      throw error;
    }
    return request({
      enableHighAccuracy: true,
      timeout: 20_000,
      maximumAge: 0,
    });
  }
}
