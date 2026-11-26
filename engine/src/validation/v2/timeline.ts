/**
 * Validation 02 · "The last night of an automated lighthouse": the one global timeline (30 s, 900 f).
 * Every picture state is a pure function of the global frame. Test compositions are windows onto it
 * (see ../V2.tsx), so test frames map 1:1 to the storyboard (docs/validation/02-cinematic-lighthouse).
 *
 * Built scenes: S1 (f0–180), S4 (f540–750), S5 (f750–900). S2/S3 are storyboard-only.
 */
import { C, LIB, clamp01, mix, progress } from "../../lib/motion";

export const TOTAL = 900;
export const S1_END = 180;

/** Storyboard frames (estimated, no VO). */
export const F = {
  stamp1: 8, // `04:12` cuts in
  flare1: 30, // first beam on the lens
  line1: 34, // "The light still turns." dim base cuts in, just before the beam unfurls through it
  cut4: 540, // S3 → S4 anchor-locked match cut (time jump)
  pullOut: 545, // long pull-out from the anchored close
  pullOutDur: 185,
  slow: 555, // lamp starts winding down
  slowDur: 90, // ω → 0 (stops at f645)
  offStart: 663, // after a 0.6 s lit hold the lamp goes out
  offDur: 42,
  lampOff: 705, // stamp gains "lamp off"
  stampOut: 740, // the machine's voice leaves with the machine
  glow: 650, // handoff: horizon brightens where the beam points
  glowDur: 90,
  dawn: 630,
  dawnDur: 150,
  calm: 675,
  calmDur: 120,
  push5: 750, // S5 near-still push
  ghost: 760, // last line ghosts in
  ink: 766, // first word darkens to ink
} as const;

/** Frames per half revolution: one of the two opposed beams faces the lens every 4 s. */
export const HALF_REV = 120;
const OMEGA = Math.PI / HALF_REV;

/**
 * Lamp rotation (rad). Constant ω (a machine), then an ease-out-quad wind-down whose start slope equals
 * ω, so there's no seam. θ0 puts a beam on the lens at F.flare1; the wind-down then lands beam 0 at
 * φ = 3π/4 (pointing away-right, toward the horizon point) at f645. Constraint (mod one half turn):
 * slow + slowDur/2 ≡ flare1 + 3/4 · HALF_REV.
 */
const THETA0 = -OMEGA * F.flare1;
export const thetaAt = (f: number) => {
  if (f < F.slow) return THETA0 + OMEGA * f;
  const p = clamp01((f - F.slow) / F.slowDur);
  return THETA0 + OMEGA * F.slow + ((OMEGA * F.slowDur) / 2) * (1 - (1 - p) * (1 - p));
};

/** Lamp output 1 → 0: one smooth fall, no flicker (calm register). */
export const lampAt = (f: number) => 1 - progress(f, F.offStart, F.offDur, LIB["inOut.sine"]);

/** Sky lift 0 (night) → 1 (blue hour / paper morning). A hint is already there after the S4 cut. */
export const dawnAt = (f: number) => (f < F.cut4 ? 0 : mix(0.08, 1, progress(f, F.dawn, F.dawnDur, C.drift)));

/** Handoff glow at the beam's vanishing point. */
export const glowAt = (f: number) => progress(f, F.glow, F.glowDur, C.drift);

/** Sea settling 0 → 1. */
export const calmAt = (f: number) => progress(f, F.calm, F.calmDur, C.drift);

/** Uneven word-ink offsets for the last line (reading pace, never an even stagger). */
export const INK_STEPS = [0, 6, 12, 17, 24, 29, 35];
export const INK_DUR = 8;
