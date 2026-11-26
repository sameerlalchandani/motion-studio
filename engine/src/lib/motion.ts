/**
 * Motion library v2: frame-pure animation maths for Remotion.
 *
 * Ported and adapted from motion-kit by Hugh Phan (MIT, https://github.com/hughminhphan/motion-kit):
 * curve library, distance-based durations, uneven reaction offsets, closed-form spring,
 * seeded noise/wiggle, inertial bounce, speed ramps. Original licence notice:
 *   MIT License — Copyright (c) 2026 Hugh Phan. Permission is hereby granted, free of charge,
 *   to any person obtaining a copy of this software… (full text in licenses/motion-kit-LICENSE.txt)
 *
 * Differences from the original: everything is a pure function of the frame (no GSAP, no DOM),
 * timings are in frames at the composition fps (the kit assumed 60 fps), and helpers return values
 * instead of writing to elements.
 */

// ---------- cubic bezier (same numbers as CSS / After Effects handles)
export type Ease = (p: number) => number;

export const bez = (x1: number, y1: number, x2: number, y2: number): Ease => {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const solve = (x: number) => {
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x, d = dx(t);
      if (Math.abs(e) < 1e-6) return t;
      if (Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    let lo = 0, hi = 1;
    t = x;
    for (let i = 0; i < 30; i++) {
      const v = sx(t);
      if (Math.abs(v - x) < 1e-6) break;
      if (v < x) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return t;
  };
  return (p) => (p <= 0 ? 0 : p >= 1 ? 1 : sy(solve(p)));
};

/** Motion-design curves: each is a character, not a strength. */
export const C = {
  land: bez(0.1, 0.75, 0.15, 1), // arrives at speed, long confident settle (entrances from off-frame)
  heavy: bez(0.75, 0, 0.18, 1), // slow push-off, decisive arrival (big objects, camera)
  whip: bez(0.85, 0, 0.15, 1), // hang, snap, hang (state changes, transitions)
  reveal: bez(0.22, 1, 0.36, 1), // masked type: almost all travel in the first third
  leave: bez(0.55, 0, 0.9, 0.35), // accelerates out, never settles (exits)
  wind: bez(0.45, 0, 0.55, 1), // anticipation counter-move
  drift: bez(0.4, 0, 0.6, 1), // continuous camera breath
  linear: (p: number) => p,
};

/** Published curve library (easings.net, Material 3, IBM Carbon, speed ramps). */
export const LIB: Record<string, Ease> = {
  "out.sine": bez(0.61, 1, 0.88, 1), "inOut.sine": bez(0.37, 0, 0.63, 1),
  "out.quad": bez(0.5, 1, 0.89, 1), "inOut.quad": bez(0.45, 0, 0.55, 1),
  "out.cubic": bez(0.33, 1, 0.68, 1), "inOut.cubic": bez(0.65, 0, 0.35, 1), "in.cubic": bez(0.32, 0, 0.67, 0),
  "out.quart": bez(0.25, 1, 0.5, 1), "inOut.quart": bez(0.76, 0, 0.24, 1),
  "out.quint": bez(0.22, 1, 0.36, 1), "inOut.quint": bez(0.83, 0, 0.17, 1),
  "out.expo": bez(0.16, 1, 0.3, 1), "inOut.expo": bez(0.87, 0, 0.13, 1), "in.expo": bez(0.7, 0, 0.84, 0),
  "out.circ": bez(0, 0.55, 0.45, 1), "inOut.circ": bez(0.85, 0, 0.15, 1),
  "m3.standard": bez(0.2, 0, 0, 1), "m3.emphasizedDecelerate": bez(0.05, 0.7, 0.1, 1), "m3.emphasizedAccelerate": bez(0.3, 0, 0.8, 0.15),
  "carbon.productive": bez(0.2, 0, 0.38, 0.9), "carbon.expressive": bez(0.4, 0.14, 0.3, 1), "carbon.expressiveEntrance": bez(0, 0, 0.3, 1),
  "ramp.slowMid": bez(0.1, 0.6, 0.9, 0.4), "ramp.speedUp": bez(0.6, 0, 0.9, 0.55), "ramp.slowDown": bez(0.1, 0.45, 0.4, 1),
  ...Object.fromEntries(Object.entries(C).map(([k, v]) => [`kit.${k}`, v])),
};

export const curve = (name: string): Ease => {
  const c = LIB[name];
  if (!c) throw new Error(`motion: no curve "${name}"`);
  return c;
};

// ---------- core helpers
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** 0→1 progress for an animation starting at `start` lasting `dur` frames. */
export const progress = (frame: number, start: number, dur: number, ease: Ease = C.linear) =>
  ease(clamp01((frame - start) / Math.max(1, dur)));

/** Value from `a` to `b` over [start, start+dur]. */
export const tween = (frame: number, start: number, dur: number, a: number, b: number, ease: Ease = C.land) =>
  mix(a, b, progress(frame, start, dur, ease));

/**
 * Duration from distance and weight (frames at `fps`). Light things over short distances are quick;
 * heavy things over long distances take longer, sub-linearly. weight 0.7 light, 1 normal, 1.35 heavy.
 */
export const dur = (distancePx: number, weight = 1, fps = 30) =>
  Math.max(2, Math.round(((9 + 1.15 * Math.sqrt(Math.max(0, distancePx))) * weight * fps) / 60));

/** Exit duration: ~0.65 × the matching entrance, accelerating out. */
export const exitDur = (distancePx: number, weight = 1, fps = 30) => dur(distancePx, weight * 0.65, fps);

const REACT = [0, 4, 9, 15, 22, 30]; // at 60 fps
/** Uneven reaction offsets (frames): followers answer a lead quickly, then less so. Never an even stagger. */
export const react = (i: number, scale = 1, fps = 30) => {
  const at60 = REACT[i] ?? REACT[REACT.length - 1] + 8 * (i - REACT.length + 1);
  return Math.round((at60 * scale * fps) / 60);
};

// ---------- springs
/**
 * Closed-form damped spring normalised to land exactly on 1. Returns the ease and its natural settle
 * time in frames. damping 1 = no overshoot (premium tail), 0.8–0.85 felt-not-seen, 0.6–0.75 physical.
 * response = seconds-ish speed: 0.25–0.35 snappy, 0.35–0.5 standard, 0.5–0.7 weighty.
 * Transforms only: never put a spring on opacity or colour.
 */
export const spring = ({ response = 0.45, damping = 0.85 } = {}, fps = 30): { ease: Ease; frames: number } => {
  const w = (2 * Math.PI) / response;
  const pos = (t: number) => {
    if (damping >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
    const wd = w * Math.sqrt(1 - damping * damping);
    return 1 - Math.exp(-damping * w * t) * (Math.cos(wd * t) + ((damping * w) / wd) * Math.sin(wd * t));
  };
  let T = 4 * response;
  for (let i = 400; i >= 0; i--) {
    const t = (i / 400) * 4 * response;
    if (Math.abs(1 - pos(t)) > 0.002) {
      T = ((i + 1) / 400) * 4 * response;
      break;
    }
  }
  const end = pos(T);
  const ease: Ease = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : pos(p * T) + p * (1 - end));
  return { ease, frames: Math.max(2, Math.round(T * fps)) };
};

/** Spring a value from a→b starting at `start`: duration is the spring's own settle time. */
export const springTo = (frame: number, start: number, a: number, b: number, opts?: { response?: number; damping?: number }, fps = 30) => {
  const s = spring(opts, fps);
  return mix(a, b, s.ease(clamp01((frame - start) / s.frames)));
};

/**
 * Inertial bounce (the classic AE expression): keeps its arrival speed and rings past the target.
 * Wrap an ease that ends moving (linear, an ease-in, C.leave). `seconds` = the move's duration.
 */
export const withBounce = (base: Ease, seconds: number, { share = 0.45, freq = 2.4, decay = 6 } = {}): Ease => {
  const T = 1 - share, w = 2 * Math.PI * freq, h = 1e-3;
  const v = (base(1) - base(1 - h)) / h / (T * seconds);
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    if (p < T) return base(p / T);
    const tau = (p - T) * seconds, s = (p - T) / share;
    return 1 + ((v * Math.sin(w * tau)) / w) * Math.exp(-decay * tau) * (1 - s * s * s);
  };
};

// ---------- anticipation / arcs / follow-through
/** Anticipation: small counter-move (≈5 % of travel) then the main move. Returns the value. */
export const anticipate = (frame: number, start: number, from: number, to: number, opts: { amount?: number; windFrames?: number; dur?: number; ease?: Ease } = {}, fps = 30) => {
  const travel = to - from;
  const back = from - travel * (opts.amount ?? 0.05);
  const wind = opts.windFrames ?? Math.round((9 * fps) / 60);
  const d = opts.dur ?? dur(Math.abs(travel), 1, fps);
  if (frame < start + wind) return mix(from, back, progress(frame, start, wind, C.wind));
  return mix(back, to, progress(frame, start + wind, d, opts.ease ?? C.whip));
};

/** Arc travel: x and y get different curves and slightly different durations so the path bends. */
export const arc = (frame: number, start: number, from: { x: number; y: number }, to: { x: number; y: number }, opts: { weight?: number; dur?: number } = {}, fps = 30) => {
  const d = opts.dur ?? dur(Math.hypot(to.x - from.x, to.y - from.y), opts.weight ?? 1, fps);
  return {
    x: mix(from.x, to.x, progress(frame, start, d, C.land)),
    y: mix(from.y, to.y, progress(frame, start, Math.round(d * 1.12), C.heavy)),
  };
};

/** Drag / follow-through: a child's lag offset (px) that decays after the parent's move. */
export const drag = (frame: number, start: number, parentDur: number, lagPx: number, delay = 2, extra = 4) =>
  mix(lagPx, 0, progress(frame, start + delay, parentDur + extra, C.land));

// ---------- noise / wiggle (seeded, deterministic)
export const noise1 = (x: number, seed: number) => {
  const h = (n: number) => {
    const s = Math.sin((n + seed * 101.3) * 127.1) * 43758.5453;
    return (s - Math.floor(s)) * 2 - 1;
  };
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return h(i) * (1 - u) + h(i + 1) * u;
};

/**
 * Wiggle: smooth seeded noise so holds stay alive (camera breath, floating hero).
 * Returns offsets per key. freq in cycles per second. Put it on a wrapper, never stack with other moves on one element.
 */
export const wiggle = <K extends string>(frame: number, amps: Record<K, number>, { freq = 0.35, seed = 1, fadeInFrames = 12, start = 0, fps = 30 } = {}) => {
  const t = (frame - start) / fps;
  const k = clamp01((frame - start) / Math.max(1, fadeInFrames));
  const out = {} as Record<K, number>;
  (Object.keys(amps) as K[]).forEach((key, j) => {
    const n = noise1(t * freq, seed + j * 13) * 0.7 + noise1(t * freq * 2.1, seed + j * 13 + 7) * 0.3;
    out[key] = k * amps[key] * n;
  });
  return out;
};

// ---------- time remap
/** Speed ramp: maps output frame → section frame through a ramp curve (flat = slow motion). */
export const ramp = (frame: number, start: number, outFrames: number, sectionFrames: number, rampCurve: Ease = LIB["ramp.slowMid"]) =>
  frame < start ? 0 : frame >= start + outFrames ? sectionFrames : rampCurve(clamp01((frame - start) / outFrames)) * sectionFrames;

/** Seeded pseudo-random in [0,1). */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
