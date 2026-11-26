/**
 * Style tokens for the engine. Single source of truth: knowledge-base/style.json
 * (derived from the 44 analysed reference reels). This file only picks values out of it
 * and gives them typed, short names. Never hardcode a look value in a component —
 * add it to style.json and read it here.
 */
import style from "../../../knowledge-base/style.json";

type Leaf<T> = { value: T };
const v = <T,>(leaf: Leaf<T> | undefined, fallback: T): T => (leaf && leaf.value !== undefined ? leaf.value : fallback);

const s = style as any;

export const CANVAS = { width: 1080, height: 1920, fps: 30 } as const;

export const COLOR = {
  groundDark: v<string>(s.colour.ground.dark, "#111111"),
  groundLight: v<string>(s.colour.ground.light, "#F9F9F9"),
  groundPromo: v<string>(s.colour.ground.promo, "#1B1B16"),
  grid: v<{ pitch: number; lineDark: string }>(s.colour.ground.grid, { pitch: 60, lineDark: "#181818" }),
  gold: v<string[]>(s.colour.accent.gold, ["#E9A026", "#F6B43D"]),
  check: v<string>(s.colour.accent.check, "#38E848"),
  negative: v<string>(s.stageType.bigNumber.negative, "#DF3644"),
  bigNumber: v<string>(s.stageType.bigNumber.color, "#F6F8FB"),
  footnote: v<string>(s.stageType.footnote.color, "#8E8E8E"),
  label: v<string>(s.stageType.label.color, "#FFFFFF"),
};

/** Caption-as-legend colours: one meaning per colour for the whole reel (law 7). */
export const LEGEND = {
  neutral: v(s.caption.legendBox.neutral, { stroke: "#4878D8", fill: "#081828" }),
  gold: v(s.caption.legendBox.gold, { stroke: "#E8C858", fill: "#282808" }),
  red: v(s.caption.legendBox.red, { stroke: "#E84868", fill: "#280808" }),
  green: v(s.caption.legendBox.green, { stroke: "#88B828", fill: "#182808" }),
  purple: v(s.caption.legendBox.purple, { stroke: "#B888E8", fill: "#281838" }),
} as const;
export type LegendKey = keyof typeof LEGEND;

export const FONT = {
  sans: "Figtree",
  mono: "JetBrains Mono",
};

export const CAPTION = {
  centerY: v(s.caption.centerY, 358),
  fontSize: v(s.caption.fontSize, 66),
  lineHeight: v(s.caption.lineHeight, 84),
  maxWidth: v(s.caption.maxWidth, 940),
  wordGapEm: v(s.caption.wordGap, 0.25),
  weightActive: v(s.caption.weights.active, 700),
  weightPrior: v(s.caption.weights.prior, 400),
  dark: {
    active: v(s.caption.dark.active, "#F8F8F8"),
    prior: v(s.caption.dark.prior, "#686868"),
    boxFill: v(s.caption.dark.boxFill, "#081528"),
    boxStroke: v(s.caption.dark.boxStroke, "#4375CD"),
    boxStrokeWidth: v(s.caption.dark.boxStrokeWidth, 2),
  },
  box: {
    handleDiameter: v(s.caption.box.handleDiameter, 11),
    padding: v<number[]>(s.caption.box.padding, [6, 3]),
    buildFrames: v(s.caption.box.buildFrames, 4),
    lagFrames: 2,
  },
  reveal: {
    blurPx: v(s.caption.reveal.blurPx, 6),
    blurFrames: v(s.caption.reveal.blurFrames, 1),
    opacityFirstFrame: v(s.caption.reveal.opacityFirstFrame, 0.7),
  },
  clear: { greyFrames: 1, blankFrames: 2 },
  leadFrames: 1, // caption word appears 1 f before the spoken word (audio.caption.lead_frames)
};

export const LABEL = {
  size: v(s.stageType.label.size, 24),
  trackingEm: v(s.stageType.label.tracking, 0.12),
  leaderWidth: v(s.stageType.label.leaderWidth, 1),
  leaderDrawFrames: 3,
  blurInFrames: v(s.stageType.label.blurInFrames, 2),
};

export const FOOTNOTE = {
  size: v(s.stageType.footnote.size, 17),
  x: v(s.stageType.footnote.x, 50),
  disclosure: v(s.stageType.disclosureTopLeft, { x: 49, y: 238 }),
};

export const ZONES = {
  stage: v<number[]>(s.composition.zones.stageNarratorFree, [538, 1459]),
  heroCenterY: v<number[]>(s.composition.zones.heroCenterY, [920, 960]),
  shelf: v<number[]>(s.composition.zones.shelf, [1420, 1530]),
  gutter: v(s.composition.zones.gutter, 50),
  focusDim: v(s.composition.focusDim, { opacity: 0.35, deepOpacity: 0.15, frames: 3 }),
};

const m = s.motion;
export const BEZIER = {
  enter: (m.easing.enter.value as number[]) ?? [0.16, 1, 0.3, 1],
  move: (m.easing.move.value as number[]) ?? [0.65, 0, 0.35, 1],
  dock: (m.easing.dock.value as number[]) ?? [0.45, 0, 0.2, 1],
  dive: (m.easing.dive.value as number[]) ?? [0.5, 0, 0.2, 1],
};

export const DUR = {
  flyIn: m.durations.flyIn.frames30 ?? 11,
  flyInTravel: m.durations.flyIn.travel_px ?? 700,
  dropIn: m.durations.dropIn.frames30 ?? 4,
  pop: m.durations.pop.frames30 ?? 3,
  popScaleFrom: m.durations.pop.scale_from ?? 0.6,
  stamp: m.durations.stampSlam ?? { frames30: 4, scale_from: 2.6, opacity_from: 0.4, rotate_deg: [-12, -20], ring: { start_frame: 4, end_frame: 8, r_px: [70, 220], stroke_px: 2, opacity: [0.6, 0] } },
  heroPromote: m.durations.heroPromote.frames30 ?? 11,
  dock: m.durations.dock.frames30 ?? 15,
  sheen: m.durations.sheen.frames30 ?? 6,
  focusDim: 3,
  barGrow: m.durations.barGrow?.frames30 ?? 11,
  counterFact: m.counters.fact.default_frames30 ?? 16,
};

export const BLUR = {
  maxPx: 24,
  pxPerSpeed: 1 / 6, // n_px = min(24, |v px/frame| / 6)
  dissolve: m.blur.blurDissolve ?? { outgoing_px: [0, 20], outgoing_scale: [1, 1.12], incoming_px: [12, 0], frames30: 4 },
};

export const TRANSITION = {
  blurDissolve: m.transitions.blurDissolve.frames30 ?? 4,
  pushUp: m.transitions.pushUpStreak.frames30 ?? 5,
};

export const LOOP = { crossfade: m.loop.crossfade_frames30 ?? 6, hold: m.loop.hold_frames30 ?? 22 };
