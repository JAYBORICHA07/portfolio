import { HOME, trips } from "../data/travel";
import { TERRAIN } from "./terrain";

/**
 * Builds the journey as one unbroken stroke, split into consecutive segments so
 * each can carry its own colour. Terrain segments are real ground heights.
 */
const PX_PER_KM = 1.25;
const PX_PER_M = 0.125;
const SEA = 540;

export interface Segment {
  d: string;
  kind: "ground" | "place" | "home";
  /** Index of the trip this belongs to. */
  trip: number;
}
export interface Label {
  x: number;
  y: number;
  text: string;
  anchor?: "middle";
}

class Pen {
  x = 0;
  y = 0;
  d = "";
  constructor(x: number, y: number) {
    this.move(x, y);
  }
  move(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  /** Pairs of relative offsets, each a straight stroke. */
  l(...p: number[]) {
    for (let i = 0; i < p.length; i += 2) this.end(`l${p[i]} ${p[i + 1].toFixed(1)}`, p[i], p[i + 1]);
    return this;
  }
  c(a: number, b: number, c: number, d: number, x: number, y: number) {
    return this.end(`c${[a, b, c, d, x, y].map((v) => +v.toFixed(1)).join(" ")}`, x, y);
  }
  a(rx: number, ry: number, sweep: 0 | 1, x: number, y: number) {
    return this.end(`a${rx} ${ry} 0 0 ${sweep} ${x} ${y}`, x, y);
  }
  private end(cmd: string, x: number, y: number) {
    this.d += cmd;
    this.x += x;
    this.y += y;
    return this;
  }
}

const dome = (p: Pen, w: number, post: number) => p.l(0, -post).c(0, -w * 0.75, w, -w * 0.75, w, 0).l(0, post);
const waves = (p: Pen, n: number) => {
  for (let i = 0; i < n; i++) p.c(6, -9, 16, -9, 22, 0);
  return p;
};
const pine = (p: Pen) =>
  p.l(14, 0, 0, -9, -13, 0, 9, -17, -5, 0, 8, -16, -4, 0, 5, -16, 5, 16, -4, 0, 8, 16, -5, 0, 9, 17, -13, 0, 0, 9, 16, 0);
const spire = (p: Pen, w: number, h: number) =>
  p.c(w * 0.1, -h * 0.5, w * 0.3, -h * 0.8, w / 2, -h).l(0, -12, 0, 12).c(w * 0.2, h * 0.2, w * 0.4, h * 0.5, w / 2, h);

/** Each drawing starts and ends at ground level, pen never lifted. */
const DRAW: Record<string, (p: Pen) => void> = {
  "imagicaa-khopoli-2024-04": (p) => {
    p.c(45, 0, 55, -200, 120, -200).c(62, 0, 58, 180, 122, 180).c(66, 0, 112, -42, 112, -100);
    p.a(56, 56, 0, -112, 0).c(0, 58, 46, 100, 112, 100).c(62, 0, 58, -130, 112, -130).c(52, 0, 60, 150, 112, 150);
  },
  "manali-2024-11": (p) => {
    p.l(58, -92, 22, 22, 68, -122, 13, 32, -8, 12, 20, 24, 10, -14, 28, 56, 52, -86, 11, 25, -7, 11, 44, 72, 28, -26, 40, 86);
    pine(p);
    pine(p);
    pine(p).l(20, 0);
  },
  "mumbai-matheran-2025-07": (p) => {
    // Gateway of India: outline first, then back along the ground to draw the arches.
    dome(p.l(30, 0, 0, -136), 18, 12).l(20, 0, 0, -12);
    dome(p, 20, 14).l(28, 0);
    dome(p, 20, 14).l(0, 12, 20, 0);
    dome(p, 18, 12).l(0, 136);
    p.l(-54, 0, 0, -58).c(0, -24, -10, -34, -28, -46).c(-18, 12, -28, 22, -28, 46).l(0, 58);
    p.l(-14, 0, 0, -40).a(10, 12, 0, -20, 0).l(0, 40, 118, 0, 0, -40).a(10, 12, 1, 20, 0).l(0, 40, 26, 0);
    waves(p, 7);
    // Up the hill to Matheran, and its toy train.
    p.c(50, 0, 60, -78, 120, -78).l(18, 0, 0, -20, 12, 0, 0, -12, 7, 0, 0, 12, 18, 0, 0, 20);
    for (let i = 0; i < 3; i++) p.l(7, 0, 0, -28, 34, 0, 0, 28);
    p.l(18, 0).c(50, 0, 60, 78, 116, 78);
  },
  "udaipur-2026-02": (p) => {
    waves(p, 5).l(0, -58);
    dome(p, 20, 14).l(22, 0);
    dome(p, 20, 14).l(16, 0, 0, -26);
    dome(p, 20, 12).l(20, 0, 0, -20);
    dome(p, 40, 18).l(0, 20, 20, 0);
    dome(p, 20, 12).l(0, 26, 16, 0);
    dome(p, 20, 14).l(22, 0);
    dome(p, 20, 14).l(0, 58);
    for (let i = 0; i < 7; i++) p.l(-14, 0, 0, -26).a(10, 12, 0, -20, 0).l(0, 26);
    p.l(238 + 18, 0);
    waves(p, 5);
  },
  "mount-abu-2026-08": (p) => {
    p.c(36, -6, 40, -112, 104, -112).c(38, 0, 32, 46, 66, 46).c(40, 0, 44, 66, 84, 66);
    spire(p.l(10, 0), 36, 66);
    spire(p, 58, 120);
    spire(p, 36, 66).l(16, 0);
    waves(p, 3).l(-10, -12, 30, 0, 0, -50, 28, 42, -28, 0, 0, 8, 32, 0, -12, 12);
    waves(p.l(6, 0), 3);
  },
};

const home = (p: Pen) => {
  p.l(26, 0, 0, -34);
  dome(p, 40, 8).l(0, 34, -12, 0, 0, -16).a(8, 10, 0, -16, 0).l(0, 16, 28, 0, 26, 0);
};

export function build() {
  const segments: Segment[] = [];
  const labels: Label[] = [];
  const ground = (m: number) => SEA - m * PX_PER_M;
  const homeY = ground(TERRAIN[trips[0].slug][0]);
  const p = new Pen(0, homeY);
  const cut = (kind: Segment["kind"], trip: number) => {
    segments.push({ d: p.d, kind, trip });
    p.move(p.x, p.y);
  };

  p.l(260, 0);
  trips.forEach((trip, i) => {
    labels.push({ x: p.x + 46, y: homeY + 34, text: HOME.place, anchor: "middle" });
    home(p);
    cut("home", i);

    const heights = TERRAIN[trip.slug];
    const step = (trip.km * PX_PER_KM) / (heights.length - 1);
    const x0 = p.x;
    const at = (k: number) => [x0 + k * step, ground(heights[k])] as const;
    for (let k = 1; k < heights.length; k++) {
      // Curve through midpoints so 11 km samples don't read as facets.
      const [ax, ay] = at(k);
      const [bx, by] = k === heights.length - 1 ? [ax, ay] : [(ax + at(k + 1)[0]) / 2, (ay + at(k + 1)[1]) / 2];
      p.d += `Q${ax.toFixed(1)} ${ay.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
      p.x = bx;
      p.y = by;
    }
    const top = Math.max(...heights);
    const peak = heights.indexOf(top);
    if (peak > 5 && peak < 95) labels.push({ x: at(peak)[0], y: ground(top) - 18, text: `${top.toLocaleString("en-IN")} m`, anchor: "middle" });
    cut("ground", i);

    DRAW[trip.slug](p);
    cut("place", i);

    // Home again: roll down to Ahmedabad with a loop of the pen.
    const drop = homeY - p.y;
    p.c(50, 0, 70, drop * 0.55 - 10, 120, drop * 0.55 - 10).c(42, 0, 42, -58, 0, -58).c(-42, 0, -42, 58, 0, 58);
    p.c(60, 0, 80, drop * 0.45 + 10, 160, drop * 0.45 + 10);
    cut("home", i);
  });
  labels.push({ x: p.x + 46, y: homeY + 34, text: HOME.place, anchor: "middle" });
  home(p);
  p.l(200, 0);
  cut("home", trips.length - 1);

  return { segments, labels, width: p.x };
}
