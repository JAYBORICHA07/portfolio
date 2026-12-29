/**
 * Landmark silhouettes shared by the murmuration, window-seat and pop-up drafts.
 * Each is drawn in a 600 × 300 box standing on y = 300. Shapes paint in order.
 */
export type Tone = "ink" | "accent" | "paper";
export interface Shape {
  d: string;
  tone: Tone;
  /** Present → stroke of this width; absent → fill. */
  w?: number;
}
export interface Art {
  /** The station board: Hindi above, English below. */
  board: [hindi: string, english: string];
  shapes: Shape[];
}

const pine = (x: number, h: number) =>
  `M${x} ${300 - h}l${h * 0.16} ${h * 0.34}h${-h * 0.07}l${h * 0.15} ${h * 0.3}h${-h * 0.08}l${h * 0.16} ${h * 0.28}H${x - h * 0.32}l${h * 0.16} ${-h * 0.28}h${-h * 0.08}l${h * 0.15} ${-h * 0.3}h${-h * 0.07}z`;
/** A domed pavilion standing on y. */
const chhatri = (x: number, y: number, w: number) =>
  `M${x} ${y}v${-w * 0.7}h${-w * 0.12}q${w * 0.06} ${-w * 0.62} ${w * 0.62} ${-w * 0.66}q${w * 0.56} ${w * 0.04} ${w * 0.62} ${w * 0.66}h${-w * 0.12}v${w * 0.7}z`;
const arch = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}v${-h * 0.62}q0 ${-h * 0.26} ${w / 2} ${-h * 0.38}q${w / 2} ${h * 0.12} ${w / 2} ${h * 0.38}v${h * 0.62}z`;
const water = (x: number, y: number, n: number) => `M${x} ${y}` + "q9 -8 18 0t18 0".repeat(n);
const spire = (x: number, w: number, h: number, y: number) =>
  `M${x} ${y}q${w * 0.12} ${-h * 0.62} ${w / 2} ${-h}q${w * 0.38} ${h * 0.38} ${w / 2} ${h}z`;

const track =
  "M0 292C45 292 60 70 125 70C190 70 180 262 245 262C315 262 352 215 352 150A58 58 0 1 0 236 150C236 215 280 262 345 262C415 262 405 110 460 110C515 110 520 292 600 292";

/** Battlements along the top of a wall, from x to x + n × 16. */
const merlons = (x: number, y: number, n: number) => Array.from({ length: n }, (_, i) => `M${x + i * 16} ${y}v-8q5 -8 10 0v8z`).join("");
/** One walker heading right, pack on their back. */
const walker = (x: number, y: number) => `M${x} ${y}l5 -17l6 17M${x + 5} ${y - 17}v-15M${x + 6} ${y - 28}l11 10M${x + 17} ${y - 22}v24`;
const heads = (at: [number, number][]) => at.map(([x, y]) => `M${x} ${y - 40}a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z`).join("");
const packs = (at: [number, number][]) => at.map(([x, y]) => `M${x - 7} ${y - 34}h10v18h-10z`).join("");
const WALKERS: [number, number][] = [[96, 284], [156, 276], [214, 270]];

export const ART: Record<string, Art> = {
  "imagicaa-khopoli-2024-04": {
    board: ["इमॅजिका · खोपोली", "IMAGICAA · KHOPOLI"],
    shapes: [
      { d: "M10 300C60 228 130 236 180 258C240 268 300 186 360 194C430 200 480 268 540 300z", tone: "ink" },
      { d: "M70 300V160M98 300V92M125 300V70M152 300V92M180 300V190M432 300V150M460 300V110M488 300V146M516 300V230M294 300V262", tone: "paper", w: 9 },
      { d: "M70 300V160M98 300V92M125 300V70M152 300V92M180 300V190M432 300V150M460 300V110M488 300V146M516 300V230M294 300V262", tone: "ink", w: 4 },
      { d: track, tone: "paper", w: 20 },
      { d: track, tone: "accent", w: 10 },
      { d: "M272 82l14 -12h34l14 12l-6 14h-50z", tone: "ink" },
    ],
  },
  "manali-2024-11": {
    board: ["मनाली", "MANALI"],
    shapes: [
      { d: "M0 300L64 186L104 222L196 74L236 138L312 8L384 146L424 98L492 206L528 178L600 300z", tone: "ink" },
      { d: "M312 8L276 70l16 14l14 -18l18 30l16 -22l14 16zM196 74L168 119l14 10l12 -14l14 20l14 -18zM424 98L402 124l14 12l10 -12l16 18z", tone: "paper" },
      { d: "M168 119L196 74L222 116M276 70L312 8L352 84M402 124L424 98L446 132", tone: "ink", w: 5 },
      { d: "M0 300q90 -56 190 -34t200 -14t210 48z", tone: "paper" },
      { d: "M0 300q90 -44 190 -24t200 -12t210 36z", tone: "ink" },
      { d: [pine(60, 96), pine(104, 74), pine(470, 88), pine(516, 112), pine(556, 76)].join(""), tone: "accent" },
    ],
  },
  "mumbai-matheran-2025-07": {
    board: ["मुंबई · माथेरान", "MUMBAI · MATHERAN"],
    shapes: [
      { d: "M20 270V170h40v-46h30v70h34v-94h28v80h22v90zM430 270v-96h26v-70h34v52h26v-30h30v80h34v64z", tone: "ink" },
      { d: "M176 276V84h248v192z", tone: "paper" },
      { d: "M188 276V120h224v156zM230 120V96h140v24z", tone: "accent" },
      { d: [chhatri(188, 120, 26), chhatri(386, 120, 26), chhatri(232, 96, 30), chhatri(338, 96, 30)].join(""), tone: "accent" },
      { d: [arch(262, 276, 76, 128), arch(204, 276, 36, 74), arch(360, 276, 36, 74)].join(""), tone: "paper" },
      { d: "M188 134h224", tone: "paper", w: 4 },
      { d: "M150 276h300", tone: "ink", w: 8 },
      { d: water(12, 290, 16), tone: "ink", w: 5 },
    ],
  },
  "udaipur-2026-02": {
    board: ["उदयपुर", "UDAIPUR"],
    shapes: [
      { d: "M0 256C60 160 130 96 210 126C280 70 390 56 450 128C520 134 570 196 600 256z", tone: "ink" },
      { d: "M44 256v-88h512v88z", tone: "paper" },
      { d: "M56 254v-68h488v68zM150 186v-30h110v30zM340 186v-30h110v30zM262 186v-54h76v54z", tone: "accent" },
      { d: [chhatri(62, 186, 28), chhatri(110, 186, 24), chhatri(160, 156, 24), chhatri(220, 156, 24), chhatri(280, 132, 40), chhatri(356, 156, 24), chhatri(416, 156, 24), chhatri(466, 186, 24), chhatri(510, 186, 28)].join(""), tone: "accent" },
      { d: [70, 106, 142, 178, 214, 250, 286, 322, 358, 394, 430, 466, 502].map((x) => arch(x, 254, 22, 46)).join("") + arch(278, 180, 18, 34) + arch(304, 180, 18, 34), tone: "paper" },
      { d: water(20, 270, 15) + water(56, 284, 13) + water(110, 297, 10), tone: "ink", w: 5 },
    ],
  },
  "mount-abu-2026-08": {
    board: ["आबू पर्वत", "MOUNT ABU"],
    shapes: [
      { d: "M0 262C50 170 120 120 176 150C214 40 300 20 350 116C400 70 500 110 600 262z", tone: "ink" },
      { d: "M196 262v-36h14C214 180 224 146 262 108C300 146 310 180 314 226h20v36z", tone: "paper" },
      { d: spire(222, 80, 128, 250) + spire(196, 44, 72, 250) + spire(284, 44, 72, 250) + "M190 250h144v14H190z", tone: "accent" },
      { d: arch(252, 262, 20, 36), tone: "paper" },
      { d: "M262 122v-18l14 6l-14 6", tone: "accent", w: 3 },
      { d: water(16, 276, 16) + water(60, 292, 13), tone: "ink", w: 5 },
      { d: "M430 270h84l-14 18h-56zM470 266v-66l34 58z", tone: "accent" },
    ],
  },
  "red-fort-delhi-2026-12": {
    board: ["दिल्ली · लाल क़िला", "DELHI · RED FORT"],
    shapes: [
      { d: "M0 290V196h196v94zM404 290V196h196v94z" + merlons(2, 196, 12) + merlons(408, 196, 12), tone: "accent" },
      { d: "M0 216h190M410 216h190M0 262h190M410 262h190", tone: "paper", w: 3 },
      { d: "M172 290V88h256v202z", tone: "paper" },
      { d: "M182 290V108l12 -10h32l12 10v182zM362 290V108l12 -10h32l12 10v182zM244 290V126h112v164z", tone: "accent" },
      { d: "M182 128h56M362 128h56M182 176h56M362 176h56", tone: "paper", w: 3 },
      { d: chhatri(192, 98, 36) + chhatri(372, 98, 36), tone: "ink" },
      { d: [246, 262, 278, 294, 310, 326, 342].map((x) => chhatri(x, 126, 12)).join(""), tone: "ink" },
      { d: arch(262, 290, 76, 132), tone: "paper" },
      { d: arch(276, 290, 48, 92), tone: "ink" },
      { d: [196, 376].map((x) => arch(x, 170, 28, 34) + arch(x, 244, 28, 50)).join(""), tone: "paper" },
      { d: "M300 108V14", tone: "ink", w: 5 },
      { d: "M302 14q22 -9 40 0t34 0v34q-16 9 -34 0t-40 0z", tone: "accent" },
      { d: "M0 294h600", tone: "ink", w: 8 },
    ],
  },
  "rishikesh-2026-12": {
    board: ["ऋषिकेश", "RISHIKESH"],
    shapes: [
      { d: "M0 236C40 150 110 60 190 112C240 20 340 6 408 96C470 50 556 120 600 236z", tone: "ink" },
      { d: "M10 218V150l8 -6v-22l8 -6v-22l8 -6v-20l20 -30l20 30v20l8 6v22l8 6v22l8 6v68z", tone: "paper" },
      { d: "M18 217v-61h72v61zM26 150v-24h56v24zM34 120v-22h40v22zM42 92v-18l12 -20l12 20v18z", tone: "accent" },
      { d: arch(28, 208, 14, 30) + arch(47, 208, 14, 30) + arch(66, 208, 14, 30) + arch(48, 150, 12, 18), tone: "paper" },
      { d: "M0 222h600M146 70Q300 300 454 70M146 70L104 222M454 70L600 214", tone: "paper", w: 18 },
      { d: "M136 262V62h20v200zM444 262V62h20v200z", tone: "paper", w: 12 },
      { d: "M170 222V104M194 222V134M218 222V156M242 222V171M266 222V181M290 222V185M314 222V185M338 222V179M362 222V168M386 222V152M410 222V128M434 222V98M490 222V108M520 222V138M550 222V166", tone: "accent", w: 4 },
      { d: "M146 70Q300 300 454 70M146 70L104 222M454 70L600 214", tone: "accent", w: 7 },
      { d: "M0 222h600", tone: "accent", w: 11 },
      { d: "M138 262V62h16v200zM446 262V62h16v200zM130 62h32v-9h-32zM438 62h32v-9h-32z", tone: "accent" },
      { d: water(4, 256, 16) + water(30, 274, 15) + water(70, 291, 12), tone: "ink", w: 5 },
    ],
  },
  "gulabi-kantha-2026-12": {
    board: ["गुलाबी कांठा", "GULABI KANTHA"],
    shapes: [
      { d: "M0 300V214L70 146L128 182L214 58L262 96L332 10L404 118L446 92L530 176L600 220V300z", tone: "ink" },
      { d: "M214 58L150 151l22 14l22 -26l20 36l24 -44l20 28l22 -50l-18 -13zM332 10L281 73l14 40l20 -30l18 50l22 -46l18 40l20 -26zM446 92L412 114l14 26l16 -18l18 26l18 -24z", tone: "paper" },
      { d: "M0 300V226Q150 186 330 212T600 216V300z", tone: "paper" },
      { d: "M150 151L214 58L262 96M262 96L332 10L395 107M412 114L446 92L478 124", tone: "ink", w: 5 },
      { d: "M330 294l44 -66l44 66zM430 294l34 -50l34 50z", tone: "accent" },
      { d: "M364 294l10 -30l10 30zM457 294l7 -22l7 22z", tone: "paper" },
      { d: WALKERS.map(([x, y]) => walker(x, y)).join(""), tone: "ink", w: 5 },
      { d: heads(WALKERS), tone: "ink" },
      { d: packs(WALKERS), tone: "accent" },
      { d: pine(536, 84) + pine(576, 64) + pine(24, 58), tone: "ink" },
      { d: "M0 297h600", tone: "ink", w: 6 },
    ],
  },
};
