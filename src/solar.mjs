/**
 * Open, zero-dependency astronomical solar geometry utilities for architectural
 * insolation and shadow studies across Argentina and the Southern Hemisphere.
 *
 * Uses Cooper (1969) solar declination and standard spherical astronomy at local
 * apparent solar time (solar noon = 12:00).
 *
 * License: MIT — CodeAustral / Argentina 3D (https://www.argentina3d.com/)
 */

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const TWO_PI = 2 * Math.PI;

/** Grazing-altitude cutoff (~2.86 deg) below which flat-ground shadow multipliers diverge. */
export const MIN_SHADOW_ALTITUDE_RAD = 0.05;

/** Grazing-incidence cosine threshold (~4.6 deg off facade plane) for direct facade sunlight. */
export const MIN_FACADE_INCIDENCE_DOT = 0.08;

/** Reference days of year for Southern Hemisphere seasons. */
export const WINTER_SOLSTICE_DAY = 172; // June 21
export const EQUINOX_DAY = 80; // March 21
export const SUMMER_SOLSTICE_DAY = 355; // December 21

function assertFiniteNumber(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError(`${name} must be a finite number`);
  }
}

/**
 * Computes solar altitude and true-North clockwise azimuth at local apparent solar time.
 *
 * @param {number} lat - Geographic latitude in decimal degrees (negative in Southern Hemisphere, e.g. -34.6037).
 * @param {number} dayOfYear - Day of year in [1..366] (e.g. 172 for June 21, 80 for March 21, 355 for Dec 21).
 * @param {number} solarHour - Local apparent solar hour in [0..24] (12 = solar noon).
 * @returns {{
 *   altitudeRad: number,
 *   altitudeDeg: number,
 *   azimuthRad: number,
 *   azimuthDeg: number,
 *   declinationDeg: number
 * }}
 */
export function solarPosition(lat, dayOfYear, solarHour) {
  assertFiniteNumber(lat, "lat");
  assertFiniteNumber(dayOfYear, "dayOfYear");
  assertFiniteNumber(solarHour, "solarHour");

  const declinationDeg = 23.45 * Math.sin(((284 + dayOfYear) / 365) * TWO_PI);
  const declinationRad = declinationDeg * DEG_TO_RAD;
  const phi = lat * DEG_TO_RAD;
  const hourAngleRad = (solarHour - 12) * 15 * DEG_TO_RAD;

  const sinAltitude = Math.max(
    -1,
    Math.min(
      1,
      Math.sin(phi) * Math.sin(declinationRad) +
        Math.cos(phi) * Math.cos(declinationRad) * Math.cos(hourAngleRad),
    ),
  );
  const altitudeRad = Math.asin(sinAltitude);

  const rawAzimuthRad = Math.atan2(
    -Math.cos(declinationRad) * Math.sin(hourAngleRad),
    Math.sin(declinationRad) * Math.cos(phi) -
      Math.cos(declinationRad) * Math.sin(phi) * Math.cos(hourAngleRad),
  );
  const azimuthRad = ((rawAzimuthRad % TWO_PI) + TWO_PI) % TWO_PI;

  return {
    altitudeRad,
    altitudeDeg: altitudeRad * RAD_TO_DEG,
    azimuthRad,
    azimuthDeg: azimuthRad * RAD_TO_DEG,
    declinationDeg,
  };
}

/**
 * Horizontal shadow length cast on flat ground per 1 meter of vertical height.
 * Returns `null` when the sun is below or within ~2.86 deg of the horizon.
 *
 * @param {number} altitudeRad - Solar altitude angle in radians.
 * @returns {number | null} Shadow-to-height ratio (m of shadow per 1 m of height), or null when grazing/night.
 */
export function shadowPerMeter(altitudeRad) {
  if (typeof altitudeRad !== "number" || !Number.isFinite(altitudeRad)) {
    return null;
  }
  if (altitudeRad <= MIN_SHADOW_ALTITUDE_RAD) {
    return null;
  }
  return 1 / Math.tan(altitudeRad);
}

/**
 * Estimates direct sunlight hours on front and opposite (rear) vertical facades
 * for a given latitude, day of year, and front-facade compass bearing.
 *
 * Integrates across the 24-hour solar day in 15-minute (0.25 h) intervals.
 *
 * @param {number} lat - Geographic latitude in decimal degrees (negative in Southern Hemisphere).
 * @param {number} dayOfYear - Day of year (e.g. 172 for winter solstice, 355 for summer solstice).
 * @param {number} [bearingDeg=0] - Outward normal bearing of the front facade, degrees clockwise from true North (0=N, 90=E, 180=S, 270=W).
 * @returns {{
 *   frontHours: number,
 *   rearHours: number,
 *   peakAltitudeDeg: number
 * }}
 */
export function facadeSunHours(lat, dayOfYear, bearingDeg = 0) {
  assertFiniteNumber(lat, "lat");
  assertFiniteNumber(dayOfYear, "dayOfYear");
  assertFiniteNumber(bearingDeg, "bearingDeg");

  const bearingRad = bearingDeg * DEG_TO_RAD;
  const nx = Math.sin(bearingRad);
  const nz = Math.cos(bearingRad);

  let front = 0;
  let rear = 0;
  let peakAltitudeRad = 0;

  for (let hour = 0; hour < 24; hour += 0.25) {
    const pos = solarPosition(lat, dayOfYear, hour);
    if (pos.altitudeRad > peakAltitudeRad) {
      peakAltitudeRad = pos.altitudeRad;
    }
    if (pos.altitudeRad <= MIN_SHADOW_ALTITUDE_RAD) {
      continue;
    }

    const cosAlt = Math.cos(pos.altitudeRad);
    const sx = Math.sin(pos.azimuthRad) * cosAlt;
    const sz = Math.cos(pos.azimuthRad) * cosAlt;
    const dot = sx * nx + sz * nz;

    if (dot > MIN_FACADE_INCIDENCE_DOT) {
      front += 0.25;
    } else if (-dot > MIN_FACADE_INCIDENCE_DOT) {
      rear += 0.25;
    }
  }

  return {
    frontHours: Math.round(front * 100) / 100,
    rearHours: Math.round(rear * 100) / 100,
    peakAltitudeDeg: Math.round(peakAltitudeRad * RAD_TO_DEG * 10) / 10,
  };
}
