/**
 * Validation 3 ("Loop") test timing: scenes S3 + S4 of the storyboard (film 5.0–14.6 s).
 * Frames are local to the test composition (0 = film 5.0 s). Basis: ESTIMATED (no VO) — reading
 * speed ~2.6 words/s plus holds. Re-time from words.json if a voiceover is ever recorded.
 *
 * Every visual state below is a pure function of the frame, and the ring fill is shared by the
 * 3D cap arc and the 2D app ring so the match cut carries one continuous motion.
 */
import { C, LIB, clamp01, mix, progress } from "../../lib/motion";

export const FPS = 30;
export const DURATION = 288; // 9.6 s
export const FILM_OFFSET_S = 5.0; // test frame 0 = film time 5.0 s

export const F = {
  // S3 "When it's time, the cap glows."
  chunk1: 6, // "When it's time,"
  glows: 24, // "the cap glows." + ignition
  s3Out: 104,
  // S4 "Every sip is counted, and your whole day fills one ring."
  line4: 110, // "Every sip is counted,"
  lift: 116, // lift and tip toward the lens
  hold: 132,
  setDown: 140,
  callout: 152, // "+250 ml" tethered to the cap
  calloutOut: 186,
  line4Out: 176,
  line5: 182, // "and your whole day fills one ring."
  crane: 180, // camera cranes over the cap
  sweep: 202, // the cap's progress arc starts sweeping (shared with the app ring)
  cut: 224, // anchor-locked match cut: cap ring → app ring (SIGNATURE)
  pullEnd: 264,
  header: 242, // app header cuts in once it has pulled back under the supers
  rows: 250,
} as const;

/** Day intake: 1.6 of 2.5 L. */
export const GOAL_L = 2.5;
export const DAY_L = 1.6;
export const FILL = DAY_L / GOAL_L; // 0.64
export const SWEEP_DUR = 62;
export const SWEEP_EASE = LIB["carbon.productive"];

/** Ring fill 0..FILL: one curve drives the 3D cap arc before the cut and the app ring + counter after. */
export const fillAt = (f: number) => mix(0, FILL, progress(f, F.sweep, SWEEP_DUR, SWEEP_EASE));

/** Whole-ring reminder glow: ignites on "glows", breathes (one breath ≈ 1.6 s), goes out as the bottle is set down. */
export const glowAt = (f: number) => {
  const ignite = progress(f, F.glows, 8, C.reveal);
  const breath = 0.5 - 0.5 * Math.cos((2 * Math.PI * Math.max(0, f - F.glows - 8)) / 48);
  const answered = 1 - progress(f, F.setDown + 2, 12, C.drift);
  return ignite * (1 - 0.3 * breath) * answered;
};

/** Sip: lift + tip toward the lens, short hold, set down with a soft landing. Returns lift (units) and tip (rad). */
export const sipAt = (f: number) => {
  const up = progress(f, F.lift, F.hold - F.lift, C.heavy);
  const down = progress(f, F.setDown, 14, C.land);
  const k = up * (1 - down);
  // a short settle after landing (8 f of tiny compression, read as contact)
  const settle = f >= F.setDown + 12 && f < F.setDown + 20 ? Math.sin(((f - F.setDown - 12) / 8) * Math.PI) * -0.006 : 0;
  // tip kept small: a big tip toward the lens read as a camera move rather than a sip
  return { lift: 0.42 * k + settle, tip: 0.34 * k };
};

/** Cold tint pool strength in the Environment (follows the light, never decorative). */
export const tintAt = (f: number) => (f < F.cut ? 0.25 + 0.75 * glowAt(f) + 0.6 * clamp01(fillAt(f) / FILL) : 0.35);
