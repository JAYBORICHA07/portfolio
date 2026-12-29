import type { Point } from "./india-projection";

/**
 * Kite geometry, shared by the server render (every kite at rest) and the
 * scroll script (kites mid-flight). `t` runs 0 (in hand) → 1 (over the place).
 */

/** Height of the bridle above the tail tip, in map units. The string ties here. */
const BRIDLE = 19;
/** Kite size while it's the trip being read, and once the next one is up. */
export const KITE_ACTIVE = 1.3;
export const KITE_REST = 0.9;

/**
 * Resting tilt in degrees for each kite. Normally a slight lean away from home;
 * where places are close together, kites lean over until they clear each other.
 * Tail tips never move, so every kite still marks its true place.
 */
export function leans(home: Point, places: Point[]): number[] {
  const reach = BRIDLE * KITE_REST;
  const centre = ([x, y]: Point, lean: number): Point => {
    const rad = (lean * Math.PI) / 180;
    return [x + Math.sin(rad) * reach, y - Math.cos(rad) * reach];
  };
  const natural = places.map(([x]) => Math.max(-12, Math.min(12, (x - home[0]) / 14)));
  const chosen = [...natural];
  const room = (i: number, lean: number) => {
    const c = centre(places[i], lean);
    return Math.min(
      Infinity,
      ...places.map((p, k) => {
        if (k === i) return Infinity;
        const o = centre(p, chosen[k]);
        return Math.hypot(c[0] - o[0], c[1] - o[1]);
      }),
    );
  };
  // A few rounds, because moving one kite can free or crowd another.
  for (let round = 0; round < 4; round++)
    places.forEach((_, i) => {
      if (room(i, chosen[i]) >= 27) return;
      const options = [natural[i], -45, 45, -70, 70, -95, 95];
      const free = options.find((lean) => room(i, lean) >= 27);
      chosen[i] = free ?? options.reduce((a, b) => (room(i, b) > room(i, a) ? b : a));
    });
  return chosen;
}

export function flight(home: Point, place: Point, lean: number, t: number, scale = 1) {
  const dx = place[0] - home[0];
  const dy = place[1] - home[1];
  const dist = Math.hypot(dx, dy) || 1;
  const slack = 1 - t;

  // Unit normal to the route, always pointing down the map so the string sags.
  const side = dx >= 0 ? 1 : -1;
  const nx = (-dy / dist) * side;
  const ny = (dx / dist) * side;

  // A weave that dies out as the string goes taut, plus some lift mid-flight.
  const phase = t * Math.PI * 3;
  const weave = Math.sin(phase) * slack * Math.min(34, dist * 0.16);
  const x = home[0] + dx * t + nx * weave;
  const y = home[1] + dy * t + ny * weave - Math.sin(Math.PI * t) * dist * 0.1;

  const angle = lean + Math.cos(phase) * slack * 32;

  const rad = (angle * Math.PI) / 180;
  const bx = x + Math.sin(rad) * BRIDLE * scale;
  const by = y - Math.cos(rad) * BRIDLE * scale;

  const sag = dist * t * (0.09 + 0.3 * slack);
  const cx = (home[0] + bx) / 2 + nx * sag;
  const cy = (home[1] + by) / 2 + ny * sag;

  const f = (v: number) => v.toFixed(1);
  return {
    string: `M${f(home[0])} ${f(home[1])}Q${f(cx)} ${f(cy)} ${f(bx)} ${f(by)}`,
    kite: `translate(${f(x)} ${f(y)}) rotate(${f(angle)}) scale(${scale.toFixed(3)})`,
  };
}
