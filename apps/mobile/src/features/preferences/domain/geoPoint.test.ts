import { createGeoPoint } from './geoPoint';

describe('createGeoPoint (BR-GEO-001)', () => {
  it.each([
    [0, 0],
    [90, 180],
    [-90, -180],
    [-23.55052, -46.633308],
  ])('accepts %d, %d', (latitude, longitude) => {
    expect(createGeoPoint({ latitude, longitude })).toEqual({
      ok: true,
      value: { latitude, longitude },
    });
  });

  it.each([90.000001, -90.000001, NaN, Infinity, -Infinity])('refuses latitude %d', (latitude) => {
    expect(createGeoPoint({ latitude, longitude: 0 })).toEqual({
      ok: false,
      error: 'INVALID_LATITUDE',
    });
  });

  it.each([180.000001, -180.000001, NaN, Infinity, -Infinity])(
    'refuses longitude %d',
    (longitude) => {
      expect(createGeoPoint({ latitude: 0, longitude })).toEqual({
        ok: false,
        error: 'INVALID_LONGITUDE',
      });
    },
  );
});
