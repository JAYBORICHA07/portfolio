import { clamp } from "./canvas";

/**
 * Clock for the drafts that play themselves. The picture is a pure function of
 * `time`, so pausing, skipping and replaying need no extra state.
 *
 * Controls are found inside `root` by attribute: [data-begin], [data-pause],
 * [data-chapter="n"]. `root.dataset.state` is idle | playing | paused | done.
 */
export interface Chapter {
  start: number;
  /** A moment that reads well as a still: used for skips under reduced motion. */
  still: number;
}

export function createPlayer(
  root: HTMLElement,
  chapters: Chapter[],
  duration: number,
  frame: (time: number, clock: number, started: boolean) => void,
) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pause = root.querySelector<HTMLButtonElement>("[data-pause]");
  const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-chapter]")];
  let time = 0;
  let last = 0;
  let clock = 0;
  let raf = 0;
  let state: "idle" | "playing" | "paused" | "done" = "idle";
  let visible = true;

  const chapterAt = (t: number) => chapters.findLastIndex((c) => t >= c.start - 0.001);

  function set(next: typeof state) {
    state = next;
    root.dataset.state = next;
    pause?.setAttribute("aria-pressed", String(next === "paused"));
    request();
  }

  function paint() {
    const now = chapterAt(time);
    // Reduced motion: hold each chapter's still, no travel in between.
    const shown = reduced.matches && state !== "idle" && state !== "done" ? chapters[now].still : time;
    frame(shown, reduced.matches ? 0 : clock, state !== "idle");
    buttons.forEach((b, i) => {
      const end = chapters[i + 1]?.start ?? duration;
      const p = state === "idle" ? 0 : Math.min(1, Math.max(0, (time - chapters[i].start) / (end - chapters[i].start)));
      b.style.setProperty("--p", p.toFixed(3));
      if (state !== "idle" && i === now) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
  }

  function tick(at: number) {
    raf = 0;
    // A frame can be stamped just before the click that asked for it, so never step backwards.
    const dt = clamp((at - last) / 1000, 0, 0.1);
    last = at;
    if (state !== "paused") clock += dt;
    if (state === "playing") {
      time = Math.min(duration, time + dt);
      if (time >= duration) set("done");
    }
    paint();
    request();
  }
  /** Ambient movement keeps running when idle or done, never when paused, hidden or off-screen. */
  function request() {
    if (raf || !visible || document.hidden || state === "paused") return;
    if (reduced.matches && state !== "playing") return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function begin() {
    time = 0;
    set("playing");
    pause?.focus({ preventScroll: true });
  }
  root.querySelectorAll("[data-begin]").forEach((b) => b.addEventListener("click", begin));
  pause?.addEventListener("click", () => set(state === "paused" ? "playing" : "paused"));
  buttons.forEach((b, i) =>
    b.addEventListener("click", () => {
      time = chapters[i].start;
      set("playing");
      paint();
    }),
  );
  document.addEventListener("visibilitychange", request);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    request();
  }).observe(root);

  root.dataset.state = "idle";
  paint();
  request();
  return { repaint: paint };
}
