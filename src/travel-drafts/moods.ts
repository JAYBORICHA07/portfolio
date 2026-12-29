/** Weather and light outside the train: one mood per trip (keyed by slug), plus the night run home. */
export interface Mood {
  sky: [string, string];
  sun?: [x: number, y: number, r: number, colour: string];
  far: string;
  mid: string;
  field: string;
  near: string;
  ink: string;
  rain?: boolean;
  stars?: boolean;
  snow?: boolean;
}
const MOODS: Record<string, Mood> = {
  "imagicaa-khopoli-2024-04": { sky: ["#f3c9a0", "#fbead0"], sun: [0.24, 0.42, 30, "#f08a4b"], far: "#c9a59a", mid: "#8fa07a", field: "#b9b46f", near: "#5d6f45", ink: "#4a4a3c" },
  "manali-2024-11": { sky: ["#7fb0d6", "#e4f0f5"], sun: [0.8, 0.2, 24, "#fff6dc"], far: "#a9bfd2", mid: "#6d8a86", field: "#93a883", near: "#3f5b4e", ink: "#2f4454", snow: true },
  "mumbai-matheran-2025-07": { sky: ["#7c8d95", "#b9c6c6"], far: "#84969b", mid: "#547667", field: "#5f8a5c", near: "#2f5440", ink: "#33474a", rain: true },
  "udaipur-2026-02": { sky: ["#f2b45c", "#fbe4a8"], sun: [0.7, 0.36, 38, "#fff3c9"], far: "#d49a63", mid: "#b98a55", field: "#d8b56d", near: "#8a6a3c", ink: "#6b4a30" },
  // Delhi in December: a pale sun through the haze.
  "red-fort-delhi-2026-12": { sky: ["#c3c0b4", "#ece2cb"], sun: [0.3, 0.3, 26, "#fbf3dc"], far: "#c4bba6", mid: "#9ea287", field: "#b7b083", near: "#6c7352", ink: "#4d4a41" },
  "rishikesh-2026-12": { sky: ["#5fa8ae", "#dcefe4"], sun: [0.16, 0.24, 26, "#fff4cf"], far: "#8fb9ae", mid: "#4f8472", field: "#7fa777", near: "#2c5747", ink: "#25493f" },
  // Gulabi is Hindi for pink, so: first light on the snow.
  "gulabi-kantha-2026-12": { sky: ["#8d86b8", "#f7b9b4"], sun: [0.86, 0.34, 26, "#ffe3c4"], far: "#c99bb0", mid: "#8a7a9c", field: "#d8c3cf", near: "#4b4a66", ink: "#4a3f63", snow: true },
  "mount-abu-2026-08": { sky: ["#51406f", "#f08d6a"], sun: [0.35, 0.56, 34, "#ffd08a"], far: "#7c587f", mid: "#4d4a5e", field: "#4f5c4c", near: "#2b3a34", ink: "#352c46" },
};
export const NIGHT: Mood = { sky: ["#0e1830", "#2b3a5c"], sun: [0.9, 0.2, 18, "#f4efd9"], far: "#22304e", mid: "#1b2740", field: "#1a2836", near: "#0d1622", ink: "#0f1a2c", stars: true };
const PLAIN = MOODS["imagicaa-khopoli-2024-04"]; // for a trip nobody has given weather yet

export const moodOf = (slug: string): Mood => MOODS[slug] ?? PLAIN;
