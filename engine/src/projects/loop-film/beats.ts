/**
 * Loop (premium product film, 20 s): film timing.
 *
 * Basis: ESTIMATED (no VO). The piece is supers only, so timing is reading speed (~2.6 words/s)
 * plus holds, from docs/validation/03-product-ad-loop-bottle/storyboard.md.
 *
 * S3 + S4 are the validation scenes (engine/src/validation/v3), reused as-is: their frames are
 * local to film frame S3 (= 150), so `local(f)` converts a film frame for those helpers.
 */
import { F as T } from "../../validation/v3/beats";

export const FPS = 30;
export const DURATION = 600; // 20.0 s
export const S3 = 150; // film frame of validation-test frame 0
export const local = (f: number) => f - S3;

const shift = <K extends string>(o: Record<K, number>, by: number) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, (v as number) + by])) as Record<K, number>;

export const F = {
  // S1 "You forget to drink." (0–78): dim words ink in one by one; "drink" sinks back; the light band collapses to a point
  words: [6, 13, 19, 27],
  drinkDim: 44,
  s1Out: 60,
  point: 62, // the band collapses into a point of light at the cap
  // S2 "Loop doesn't." (78–150): the point opens into the cap ring, a light sweep reveals the bottle
  ringOpen: 78,
  light: 92, // light sweep down the bottle
  lightEnd: 128,
  loopSuper: 100,
  ringRest: 120, // the reveal light settles off so S3's ignition means something
  // S3 + S4 (150–438), from the validation test
  ...shift(T, S3),
  // S5 "Goal reached." / "Loop. Drink on time." / "Pre-order today." (438–600)
  fillGo: 438, // app ring 64 % → 100 %
  goal: 462, // ring full → reverse match cut back to the real cap ring, which ignites
  descend: 466, // camera descends from overhead to the hero angle; the bottle turns its mark to the lens
  landed: 504,
  goalOut: 496,
  wordmark: 504,
  tagline: 516,
  pill: 530,
} as const;

