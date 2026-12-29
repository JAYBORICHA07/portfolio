import { clamp, easeInOut, lerp } from "./canvas";

/**
 * Clock for the drafts that play themselves. The picture is a pure function of
 * `time`, so next, back and scrubbing just move `time`: skipping forward
 * fast-forwards through the journey between two places, going back rewinds it.
 *
 * Controls are found inside `root` by attribute: [data-begin], [data-pause],
 * [data-prev], [data-next], [data-speed], [data-chapter="n"], and [data-swipe]
 * for the surface that takes swipes. Arrow keys and space work page-wide.
 * `root.dataset.state` is idle | playing | paused | done.
 */
export interface Chapter {
  start: number;
  /** Arrived: the moment next, back and reduced motion land on. */
  still: number;
  /** Setting off again. */
  leave: number;
}

/** Playback rates the speed button steps through. */
const RATES = [1, 1.5, 2];

export function createPlayer(
  root: HTMLElement,
  chapters: Chapter[],
  duration: number,
  frame: (time: number, clock: number, started: boolean) => void,
  /** Seconds a skip between neighbouring places takes. */
  skip = 1.3,
) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const one = <T extends Element>(q: string) => root.querySelector<T>(q);
  const pause = one<HTMLButtonElement>("[data-pause]");
  const prev = one<HTMLButtonElement>("[data-prev]");
  const next = one<HTMLButtonElement>("[data-next]");
  const speed = one<HTMLButtonElement>("[data-speed]");
  const say = one<HTMLElement>("[data-say]");
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-chapter]")];
  const bar = buttons[0]?.parentElement;
  let time = 0;
  let last = 0;
  let clock = 0;
  let raf = 0;
  let rate = 0;
  let state: "idle" | "playing" | "paused" | "done" = "idle";
  let visible = true;
  let seek: { from: number; to: number; p: number; index: number } | null = null;
  let scrubbing = false;
  let awake = 0; // keep drawing until then even if paused, for things the visitor touches

  const chapterAt = (t: number) => Math.max(0, chapters.findLastIndex((c) => t >= c.start - 0.001));

  function set(to: typeof state) {
    state = to;
    root.dataset.state = to;
    pause?.setAttribute("aria-pressed", String(to === "paused"));
  }

  function paint() {
    const now = chapterAt(time);
    // Reduced motion: hold each chapter's still, no travel in between.
    const shown = reduced.matches && state !== "idle" && state !== "done" ? chapters[now].still : time;
    frame(shown, reduced.matches ? 0 : clock, state !== "idle");
    buttons.forEach((b, i) => {
      const end = chapters[i + 1]?.start ?? duration;
      const p = state === "idle" ? 0 : clamp((time - chapters[i].start) / (end - chapters[i].start));
      b.style.setProperty("--p", p.toFixed(3));
      if (state !== "idle" && i === now) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    // aria-disabled, not disabled: a button that disables itself drops keyboard focus.
    prev?.setAttribute("aria-disabled", String(back() < 0));
    next?.setAttribute("aria-disabled", String(state === "done"));
  }

  function tick(at: number) {
    raf = 0;
    // A frame can be stamped just before the click that asked for it, so never step backwards.
    const dt = clamp((at - last) / 1000, 0, 0.1);
    last = at;
    if (state !== "paused" || seek) clock += dt;
    if (seek) {
      seek.p = Math.min(1, seek.p + dt / skip);
      time = lerp(seek.from, seek.to, easeInOut(seek.p));
      if (seek.p >= 1) {
        time = seek.to;
        seek = null;
        if (time >= duration) set("done");
      }
    } else if (state === "playing" && !scrubbing) {
      time = Math.min(duration, time + dt * RATES[rate]);
      if (time >= duration) set("done");
    }
    paint();
    request(true);
  }
  /** Ambient movement keeps running when idle or done, never when paused, hidden or off-screen. */
  function request(inLoop = false) {
    if (raf || !visible || document.hidden) return;
    const moving = seek || performance.now() < awake;
    if (!moving && (state === "paused" || (reduced.matches && state !== "playing"))) return;
    // Only when starting from rest: resetting mid-loop would drop the time spent drawing.
    if (!inLoop) last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function begin() {
    seek = null;
    time = 0;
    set("playing");
    request();
    pause?.focus({ preventScroll: true });
  }

  /** Index `back` would go to: the place on show, or if that's on screen now, the one before. */
  function back() {
    if (state === "idle") return -1;
    if (seek) return seek.index - 1;
    const i = chapters.findLastIndex((c) => time >= c.still - 0.01);
    if (i < 0) return -1;
    return state !== "done" && time <= chapters[i].leave ? i - 1 : i;
  }
  function ahead() {
    if (seek) return seek.index + 1;
    const i = chapters.findIndex((c) => c.still > time + 0.01);
    return i < 0 ? chapters.length : i;
  }

  /** Travel to a place. Past the last one means the closing view. */
  function go(i: number) {
    if (i < 0 || i > chapters.length || (i === chapters.length && state === "done")) return;
    const to = i === chapters.length ? duration : chapters[i].still;
    const here = seek ? seek.index : state === "idle" ? -1 : chapterAt(time);
    // Far jumps don't race through everything between: they set out from the last leg.
    const from = i < chapters.length && Math.abs(i - here) > 1 ? chapters[i].start : time;
    if (state === "idle" || state === "done") set("playing");
    if (say) say.textContent = buttons[i]?.textContent ?? "";
    if (reduced.matches) {
      time = to;
      seek = null;
      if (time >= duration) set("done");
    } else seek = { from, to, p: 0, index: i };
    paint();
    request();
  }

  const toggle = () => {
    if (state === "playing") {
      seek = null;
      set("paused");
    } else if (state === "paused") {
      set("playing");
      request();
    }
  };
  root.querySelectorAll("[data-begin]").forEach((b) => b.addEventListener("click", begin));
  pause?.addEventListener("click", toggle);
  prev?.addEventListener("click", () => go(back()));
  next?.addEventListener("click", () => go(ahead()));
  speed?.addEventListener("click", () => {
    rate = (rate + 1) % RATES.length;
    speed.textContent = `${RATES[rate]}×`;
    speed.setAttribute("aria-label", `Speed ${RATES[rate]} times`);
  });

  // ---- Progress bar: click a place, or drag to scrub ------------------------
  let grab: { x: number; moved: boolean } | null = null;
  let swallow = false;
  buttons.forEach((b, i) => b.addEventListener("click", () => !swallow && go(i)));
  bar?.addEventListener("pointerdown", (e) => {
    swallow = false;
    if (e.button === 0) grab = { x: e.clientX, moved: false };
  });
  bar?.addEventListener("pointermove", (e) => {
    if (!grab) return;
    if (!grab.moved) {
      if (Math.abs(e.clientX - grab.x) < 5) return;
      grab.moved = scrubbing = true;
      bar.setPointerCapture(e.pointerId);
      seek = null;
      if (state === "done") set("playing");
    }
    const boxes = buttons.map((b) => b.getBoundingClientRect());
    const i = Math.max(0, boxes.findLastIndex((r) => e.clientX >= r.left));
    const end = chapters[i + 1]?.start ?? duration;
    time = Math.min(duration - 0.05, lerp(chapters[i].start, end, clamp((e.clientX - boxes[i].left) / boxes[i].width)));
    paint();
  });
  for (const type of ["pointerup", "pointercancel"])
    bar?.addEventListener(type, () => {
      swallow = grab?.moved ?? false;
      grab = null;
      scrubbing = false;
      request();
    });

  // ---- Keys and swipes --------------------------------------------------------
  window.addEventListener("keydown", (e) => {
    if (!visible || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const on = e.target as HTMLElement;
    if (on.closest?.("input, textarea, select, [contenteditable]")) return;
    if (e.key === "ArrowRight") state === "idle" ? begin() : go(ahead());
    else if (e.key === "ArrowLeft") go(back());
    else if (e.key === " " && !on.closest?.("a, button") && (state === "playing" || state === "paused")) toggle();
    else return;
    e.preventDefault();
  });
  const surface = one<HTMLElement>("[data-swipe]");
  let touch: { x: number; y: number } | null = null;
  let swiped = false;
  surface?.addEventListener("pointerdown", (e) => {
    swiped = false;
    touch = e.pointerType === "touch" ? { x: e.clientX, y: e.clientY } : null;
  });
  surface?.addEventListener("pointercancel", () => (touch = null));
  surface?.addEventListener("pointerup", (e) => {
    if (!touch) return;
    const dx = e.clientX - touch.x;
    const dy = e.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swiped = true;
    if (dx > 0) go(back());
    else if (state === "idle") begin();
    else go(ahead());
  });

  document.addEventListener("visibilitychange", () => request());
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    request();
  }).observe(root);

  root.dataset.state = "idle";
  paint();
  request();
  return {
    repaint: paint,
    go,
    /** True for the click that ends a swipe. */
    swiped: () => swiped,
    /** Draw for a moment even while paused, because the visitor touched something. */
    poke(ms = 400) {
      awake = performance.now() + ms;
      request();
    },
  };
}
