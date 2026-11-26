/**
 * val5 (Tally, UI demo): data and timing for the representative test = storyboard scenes 3 + 4
 * ("Every line becomes an item." → "Tap who had what. Shared plates split themselves.").
 * Timing is ESTIMATED (no VO): test frame 0 = full-piece frame 198 (6.6 s). Re-time from words.json
 * once a voiceover exists.
 */
import { LIB, mix, progress, react } from "../../lib/motion";

export const FPS = 30;
export const DURATION = 270; // 9.0 s

/** Receipt lines (Portuguese, as printed) → app rows (translated). Total 161.50. */
export const ITEMS = [
  { receipt: "POLVO GRELHADO", name: "Grilled octopus", price: 24.0 },
  { receipt: "CATAPLANA P/2", name: "Cataplana for two", price: 38.0 },
  { receipt: "GAMBAS ALHO X2", name: "Garlic prawns ×2", price: 32.0 },
  { receipt: "VINHO VERDE X2", name: "Vinho verde ×2", price: 44.0 },
  { receipt: "PASTEIS NATA X6", name: "Pastéis de nata ×6", price: 9.0 },
  { receipt: "SARDINHAS", name: "Grilled sardines", price: 14.5 },
] as const;
export const TOTAL = ITEMS.reduce((s, it) => s + it.price, 0);

export const PEOPLE = [
  { init: "A", name: "Ana" },
  { init: "M", name: "Maya" },
  { init: "R", name: "Rhea" },
  { init: "J", name: "Jai" },
  { init: "S", name: "Sam" },
  { init: "K", name: "Kabir" },
] as const;

/** Beat frames (test-local). */
export const F = {
  scanEnd: 28, // scan line reaches the foot of the receipt
  titleKnown: 8, // merchant line read → header title swaps
  liftStart: 30, // first receipt line lifts off the photo
  liftSpread: 1.6, // react() scale for the uneven lift offsets
  absorbAt: 58, // photo travels into the header thumbnail
  statusFound: 90, // pill: "6 items found"
  superAOut: 94,
  assignIn: 100, // chips + (landscape) balances panel arrive; portrait camera push
  superBAt: 104,
  statusHint: 118,
  tapIn: 112,
  tapPrawns: 134,
  tapR: 154,
  tapJ: 170,
  tapPasteis: 198,
  tapAll: 218,
  hoverNext: 252,
} as const;

export const liftAt = (i: number) => F.liftStart + react(i, F.liftSpread, FPS);
/** cascade offsets when "Everyone" is tapped */
export const allAt = (i: number) => F.tapAll + 2 + react(i, 1.2, FPS);

// ------------------------------------------------------------ assignment state (pure functions of frame)
const PRAWNS = 2, PASTEIS = 4;

export const selectedRow = (f: number): number | null => (f >= F.tapPasteis ? PASTEIS : f >= F.tapPrawns ? PRAWNS : null);

/** Row sub-line: what the app shows under each item. */
export const rowSub = (i: number, f: number): { text: string; assigned: boolean } => {
  if (i === PRAWNS && f >= F.tapJ) return { text: "Rhea, Jai · €16.00 each", assigned: true };
  if (i === PRAWNS && f >= F.tapR) return { text: "Rhea · €32.00", assigned: true };
  if (i === PASTEIS && f >= F.tapAll) return { text: "Everyone · €1.50 each", assigned: true };
  return { text: "Not assigned", assigned: false };
};

/** Intervals [on, off) in which each chip is filled (it belongs to the selected row). */
const CHIP_ON: Record<number, [number, number][]> = {
  0: [[allAt(0), Infinity]],
  1: [[allAt(1), Infinity]],
  2: [[F.tapR, F.tapPasteis], [allAt(2), Infinity]],
  3: [[F.tapJ, F.tapPasteis], [allAt(3), Infinity]],
  4: [[allAt(4), Infinity]],
  5: [[allAt(5), Infinity]],
};
export const chipFill = (i: number, f: number) =>
  Math.max(0, ...CHIP_ON[i].map(([a, b]) => progress(f, a, 6) * (1 - progress(f, b, 5))));
/** last frame this chip switched on (for the pop), or null */
export const chipOnAt = (i: number, f: number) => {
  const on = CHIP_ON[i].filter(([a]) => f >= a).map(([a]) => a);
  return on.length ? on[on.length - 1] : null;
};

/** Per-person balance changes: [frame, new value]. */
const BAL: Record<number, [number, number][]> = {
  0: [[allAt(0), 1.5]],
  1: [[allAt(1), 1.5]],
  2: [[F.tapR, 32], [F.tapJ, 16], [allAt(2), 17.5]],
  3: [[F.tapJ, 16], [allAt(3), 17.5]],
  4: [[allAt(4), 1.5]],
  5: [[allAt(5), 1.5]],
};
export const COUNT_FRAMES = 18;
export const balanceAt = (i: number, f: number) => {
  let v = 0;
  for (const [at, to] of BAL[i]) {
    if (f < at) break;
    v = mix(v, to, progress(f, at, COUNT_FRAMES, LIB["out.quart"]));
  }
  return v;
};
/** 0..1 highlight while a balance changes (ledger row tint) */
export const balancePulse = (i: number, f: number) =>
  Math.max(0, ...BAL[i].map(([at]) => progress(f, at, 3) * (1 - progress(f, at + 6, 22))));

export const assignedCount = (f: number) => (f >= F.tapAll ? 2 : f >= F.tapR ? 1 : 0);

export const eur = (v: number) => `€${v.toFixed(2)}`;
