/**
 * Lambert conformal conic, the projection Indian national maps normally use.
 * src/data/india-map.ts was generated through this same function, so any
 * [lat, lng] projected here lands exactly on the drawn map. Changing a constant
 * means regenerating the map paths too (scripts/build-india-map.mjs).
 */
const RAD = Math.PI / 180;
const LNG0 = 80;
const LAT0 = 24;
const LAT1 = 12.472944;
const LAT2 = 35.172806;

const t = (lat: number) => Math.tan(Math.PI / 4 + (lat * RAD) / 2);
const n = Math.log(Math.cos(LAT1 * RAD) / Math.cos(LAT2 * RAD)) / Math.log(t(LAT2) / t(LAT1));
const f = (Math.cos(LAT1 * RAD) * t(LAT1) ** n) / n;
const rho0 = f / t(LAT0) ** n;

/** Places the projected country inside the 600 × 670 viewBox. */
const SCALE = 1244;
const X0 = 257;
const Y0 = 305;

/** Latitude first, the order Google Maps copies to the clipboard. */
export type LatLng = readonly [lat: number, lng: number];
export type Point = readonly [x: number, y: number];

export function project([lat, lng]: LatLng): Point {
  const rho = f / t(lat) ** n;
  const theta = n * (lng - LNG0) * RAD;
  return [X0 + SCALE * rho * Math.sin(theta), Y0 - SCALE * (rho0 - rho * Math.cos(theta))];
}
