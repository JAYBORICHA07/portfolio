import type { Shape, Tone } from "./art";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Deterministic pseudo-random in [0, 1). */
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Site colour token as a canvas colour. */
export function token(name: string, alpha = 1): string {
  const rgb = getComputedStyle(document.documentElement).getPropertyValue(`--c-${name}`).trim().split(/\s+/).join(",");
  return `rgba(${rgb},${alpha})`;
}

/** Runs `fn` now and whenever the site theme flips. */
export function onTheme(fn: () => void) {
  fn();
  new MutationObserver(fn).observe(document.documentElement, { attributeFilter: ["data-theme"] });
}

/** Keeps a canvas at its CSS size × device pixels (max 2). */
export function fit(canvas: HTMLCanvasElement, resized: (w: number, h: number) => void) {
  const ctx = canvas.getContext("2d")!;
  const apply = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    resized(w, h);
  };
  apply();
  new ResizeObserver(apply).observe(canvas);
  return ctx;
}

const cache = new Map<string, Path2D>();
export function paintShapes(ctx: CanvasRenderingContext2D, shapes: Shape[], colour: Record<Tone, string>) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const { d, tone, w } of shapes) {
    let path = cache.get(d);
    if (!path) cache.set(d, (path = new Path2D(d)));
    if (w) {
      ctx.lineWidth = w;
      ctx.strokeStyle = colour[tone];
      ctx.stroke(path);
    } else {
      ctx.fillStyle = colour[tone];
      ctx.fill(path);
    }
  }
}
