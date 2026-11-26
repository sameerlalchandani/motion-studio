/**
 * Shared panel motion for library surfaces (windows, cards, frames): rises into place on C.land
 * with a short opacity ramp so it never pops, scale settles from 0.97; leaves on C.leave, ~0.65×.
 * Returns null when the panel is not on screen.
 */
import type React from "react";
import { C, dur, exitDur, mix, progress } from "../../../lib/motion";

export type EnterMode = "rise" | "cut";

/** Style (transform + opacity) for a panel entering at `at` from `distance` px below and leaving at `outAt`. */
export const panelMotion = (f: number, at: number, outAt: number | undefined, distance: number, fps: number, mode: EnterMode = "rise"): React.CSSProperties | null => {
  if (f < at) return null;
  const pOut = outAt === undefined ? 0 : progress(f, outAt, exitDur(distance, 1, fps), C.leave);
  if (pOut >= 1) return null;
  if (mode === "cut") return pOut > 0 ? { transform: `translateY(${pOut * distance * 0.6}px)`, opacity: 1 - pOut } : {};
  const pIn = progress(f, at, dur(distance, 1.1, fps), C.land);
  const op = progress(f, at, 5);
  return {
    transform: `translateY(${mix(distance, 0, pIn) + pOut * distance * 0.6}px) scale(${mix(0.97, 1, pIn)})`,
    opacity: op * (1 - pOut),
  };
};
