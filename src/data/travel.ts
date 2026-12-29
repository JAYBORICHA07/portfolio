import { INDIA, type StateId } from "./india-map";
import type { LatLng } from "../lib/india-projection";

interface TripEntry {
  /** Town or place, as it should read on the page. */
  place: string;
  /** For tight spots, if `place` is long. */
  short?: string;
  /** Two-letter state/UT code. The full list is in ./india-map.ts. */
  state: StateId;
  /** [latitude, longitude]: right-click the place in Google Maps and paste. */
  at: LatLng;
  /** "YYYY-MM" */
  when: string;
  /** One or two sentences, optional. */
  note?: string;
}

/** Where every string starts. Distances are measured from here. */
export const HOME: { place: string; state: StateId; at: LatLng } = {
  place: "Ahmedabad",
  state: "GJ",
  at: [23.0225, 72.5714],
};

// Trips sort by date; within one month they keep the order written here.
const entries: TripEntry[] = [
  { place: "Imagicaa, Khopoli", short: "Imagicaa", state: "MH", at: [18.768, 73.279], when: "2024-04" },
  { place: "Manali", state: "HP", at: [32.2432, 77.1892], when: "2024-11" },
  { place: "Mumbai & Matheran", short: "Mumbai", state: "MH", at: [19.076, 72.8777], when: "2025-07" },
  { place: "Udaipur", state: "RJ", at: [24.5854, 73.7125], when: "2026-02" },
  { place: "Mount Abu", state: "RJ", at: [24.5926, 72.7156], when: "2026-08" },
  { place: "Red Fort, Delhi", short: "Delhi", state: "DL", at: [28.6561, 77.2408], when: "2026-12" },
  { place: "Rishikesh", state: "UK", at: [30.1087, 78.2916], when: "2026-12" },
  // Placed at Hanuman Chatti, where the trek starts; the summit isn't on public maps.
  { place: "Gulabi Kantha", short: "Gulabi", state: "UK", at: [30.9312, 78.3996], when: "2026-12", note: "A trek above the Yamuna valley." },
];

/** Great-circle distance in km. */
function distance([lat1, lng1]: LatLng, [lat2, lng2]: LatLng): number {
  const r = Math.PI / 180;
  const h =
    Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
    Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lng2 - lng1) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export function stateName(id: StateId): string {
  return INDIA.find((s) => s.id === id)!.name;
}

/** "Eight", for headings. Falls back to digits past twelve. */
export function countWord(n: number): string {
  return ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"][n] ?? String(n);
}

export interface Trip extends TripEntry {
  slug: string;
  /** Home → place in a straight line, one way. */
  km: number;
  /** Running totals up to and including this trip. States include home. */
  totalKm: number;
  totalStates: number;
}

const seen = new Set<StateId>([HOME.state]);
let totalKm = 0;

/** All trips, oldest first, with distances worked out. */
export const trips: Trip[] = entries
  .sort((a, b) => a.when.localeCompare(b.when))
  .map((t) => {
    const km = Math.round(distance(HOME.at, t.at));
    totalKm += km;
    seen.add(t.state);
    const slug = `${t.place}-${t.when}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return { ...t, slug, km, totalKm, totalStates: seen.size };
  });
