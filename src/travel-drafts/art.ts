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
  /** Name as a Hindi station board would carry it. */
  hindi: string;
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

export const ART: Record<string, Art> = {
  "imagicaa-khopoli-2024-04": {
    hindi: "खोपोली",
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
    hindi: "मनाली",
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
    hindi: "मुंबई",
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
    hindi: "उदयपुर",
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
    hindi: "आबू पर्वत",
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
};
