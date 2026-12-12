import type { Branded } from '@/shared/types/branded';
import type { Result } from '@/shared/types/result';

type Coordinates = {
  readonly latitude: number;
  readonly longitude: number;
};

/** A place on the map, in decimal degrees (WGS 84). Distances between points are always in meters. */
export type GeoPoint = Branded<Coordinates, 'GeoPoint'>;

export function createGeoPoint({
  latitude,
  longitude,
}: Coordinates): Result<GeoPoint, 'INVALID_LATITUDE' | 'INVALID_LONGITUDE'> {
  if (!isWithin(latitude, 90)) return { ok: false, error: 'INVALID_LATITUDE' };
  if (!isWithin(longitude, 180)) return { ok: false, error: 'INVALID_LONGITUDE' };

  return { ok: true, value: { latitude, longitude } as GeoPoint };
}

// `NaN` fails every comparison, and infinities are always beyond the limit.
const isWithin = (degrees: number, limit: number) => Math.abs(degrees) <= limit;
