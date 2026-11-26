import { Easing, interpolate } from "remotion";
import { BEZIER } from "../style/tokens";

export type EaseName = "enter" | "exit" | "move" | "dock" | "dive" | "inOut" | "pullOut" | "linear" | "expoOut";

const bez = (b: number[]) => Easing.bezier(b[0], b[1], b[2], b[3]);

export const EASE: Record<EaseName, (t: number) => number> = {
  enter: bez(BEZIER.enter),
  exit: Easing.in(Easing.cubic),
  move: bez(BEZIER.move),
  dock: bez(BEZIER.dock),
  dive: bez(BEZIER.dive),
  inOut: Easing.inOut(Easing.cubic),
  pullOut: Easing.out(Easing.cubic),
  linear: (t) => t,
  expoOut: Easing.out(Easing.exp),
};

/** 0→1 progress of an animation that starts at `start` and lasts `dur` frames. */
export const prog = (frame: number, start: number, dur: number, ease: EaseName = "linear") =>
  interpolate(frame, [start, start + Math.max(1, dur)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE[ease],
  });

/** Map progress onto a range. */
export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;

/** Piecewise keyframes: [[frame, value], ...] with one easing for every segment. */
export const keys = (frame: number, kf: Array<[number, number]>, ease: EaseName = "inOut") => {
  if (frame <= kf[0][0]) return kf[0][1];
  for (let i = 1; i < kf.length; i++) {
    const [f0, v0] = kf[i - 1];
    const [f1, v1] = kf[i];
    if (frame <= f1) return lerp(prog(frame, f0, f1 - f0, ease), v0, v1);
  }
  return kf[kf.length - 1][1];
};

/** Seeded pseudo-random in [0,1) so renders are deterministic. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
