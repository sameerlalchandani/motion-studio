/**
 * val8 · the light budget. Pure functions of the frame, no rendering.
 *
 * One rule drives the whole piece: the field holds a FIXED amount of light (shares sum to 1).
 * Each "other" light drains on its own schedule; the chosen light's share is never animated,
 * it is computed as 1 − Σ others. It cannot brighten unless something else dims.
 *
 * Positions are fractions of the frame per aspect (composed separately, never a crop).
 */
import type { AspectName } from "../../style/theme";
import { C, LIB, clamp01, dur, mix, progress, rand, react } from "../../lib/motion";

export type Pt = { x: number; y: number };

/** Timeline of the representative test (frames @30 fps). Test f0 = piece f228 (scene 3 start). */
export const T = {
  // scene 3: "Say yes to one thing, / and everything else dims."
  l1Ghost: 4,
  l1: [8, 16, 25, 32, 40], // Say · yes · to · one · thing,
  yes: 16,
  transfer: 20, // light starts moving 4 f after "yes" lands: the word causes it
  l2Ghost: 54,
  l2: [60, 68, 79, 88], // and · everything · else · dims.
  dimsFall: 98, // "dims." sinks to the muted colour
  // scene 4: push-in + thesis
  textExit: 146,
  push: 146,
  pushDur: 66,
  payGhost: 168,
  pay: [174, 183, 196, 202, 209, 224, 231, 243], // Every · yes · is · a · no · to · something · else.
  ember: 233, // on "something": one ember gives up its last light
  end: 300,
} as const;

export const N = 7;
export const CHOSEN = 3;
/** the ember that goes out on "something else", per aspect (chosen so it stays in frame after the push) */
export const EMBER: Record<AspectName, number> = { portrait: 1, landscape: 5 };
/** others keep this fraction of their equal share once the yes has taken its light */
const FLOOR = 0.25;

/** Rest layout (fractions of W, H). Loose, asymmetric constellation; chosen sits near the golden point. */
const LAYOUT: Record<AspectName, [number, number][]> = {
  portrait: [[0.219, 0.281], [0.741, 0.26], [0.38, 0.469], [0.548, 0.375], [0.833, 0.453], [0.163, 0.542], [0.648, 0.516]],
  landscape: [[0.135, 0.278], [0.292, 0.537], [0.448, 0.185], [0.583, 0.389], [0.729, 0.565], [0.833, 0.241], [0.875, 0.6]],
};
/** where the camera push lands the chosen light (fraction of W, H) and the push scale */
export const PUSH: Record<AspectName, { to: [number, number]; k: number }> = {
  portrait: { to: [0.5, 0.28], k: 1.4 },
  landscape: { to: [0.27, 0.48], k: 1.4 },
};

export const restPoints = (aspect: AspectName, W: number, H: number): Pt[] => LAYOUT[aspect].map(([x, y]) => ({ x: x * W, y: y * H }));

// ---------------------------------------------------------------- transfer schedule
export type Mote = { from: number; start: number; dur: number; bulge: number };

const MOTES_PER_SOURCE = 4;

/** Order of the six sources: nearest gives first (react offsets, never an even stagger). */
const sourceOrder = (pts: Pt[]) =>
  pts
    .map((p, i) => ({ i, d: Math.hypot(p.x - pts[CHOSEN].x, p.y - pts[CHOSEN].y) }))
    .filter((o) => o.i !== CHOSEN)
    .sort((a, b) => a.d - b.d);

export type Schedule = { motes: Mote[]; drain: { start: number; end: number }[] };

export const schedule = (pts: Pt[], aspect: AspectName): Schedule => {
  const motes: Mote[] = [];
  const drain: { start: number; end: number }[] = pts.map(() => ({ start: Infinity, end: Infinity }));
  sourceOrder(pts).forEach(({ i, d }, rank) => {
    const s0 = T.transfer + react(rank, 2.2);
    const md = dur(d, 1.9); // light is heavy here: slow, distance-based travel
    let last = s0;
    for (let j = 0; j < MOTES_PER_SOURCE; j++) {
      const st = s0 + j * 7 + Math.floor(rand(i * 31 + j) * 4);
      motes.push({ from: i, start: st, dur: md + Math.floor(rand(i * 17 + j) * 6), bulge: (rand(i * 7 + j * 3) - 0.5) * 0.7 });
      last = st + md;
    }
    drain[i] = { start: s0 + 2, end: last + 4 };
  });
  // scene 4: the ember's last light goes to the yes
  const e = EMBER[aspect];
  const ed = dur(Math.hypot(pts[e].x - pts[CHOSEN].x, pts[e].y - pts[CHOSEN].y), 1.9);
  motes.push({ from: e, start: T.ember + 2, dur: ed, bulge: 0.18 }, { from: e, start: T.ember + 9, dur: ed + 4, bulge: -0.12 });
  return { motes, drain };
};

/** Share of the whole budget held by light i at frame f. Σ shares = 1 at every frame. */
export const shares = (f: number, sch: Schedule, aspect: AspectName): number[] => {
  const eq = 1 / N;
  const out = new Array<number>(N).fill(eq);
  let others = 0;
  for (let i = 0; i < N; i++) {
    if (i === CHOSEN) continue;
    const dr = sch.drain[i];
    const p = progress(f, dr.start, dr.end - dr.start, LIB["inOut.sine"]);
    let s = mix(eq, eq * FLOOR, p);
    if (i === EMBER[aspect]) s *= 1 - progress(f, T.ember, 30, C.leave); // goes out on "something else"
    out[i] = s;
    others += s;
  }
  out[CHOSEN] = 1 - others; // conservation: computed, never animated
  return out;
};

/** Position of a mote along a bent path from its source to the chosen light (null when not in flight). */
export const motePos = (f: number, m: Mote, pts: Pt[]): { x: number; y: number; life: number } | null => {
  const p = clamp01((f - m.start) / m.dur);
  if (f < m.start || p >= 1) return null;
  const a = pts[m.from], b = pts[CHOSEN];
  const dx = b.x - a.x, dy = b.y - a.y;
  const c = { x: (a.x + b.x) / 2 - dy * m.bulge, y: (a.y + b.y) / 2 + dx * m.bulge };
  const u = C.leave(p); // leaves gently, accelerates into the light that absorbs it
  const x = (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x;
  const y = (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y;
  return { x, y, life: p };
};
