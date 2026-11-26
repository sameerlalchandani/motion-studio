/**
 * Beats for the representative test (Scenes 7 + 8: "signs" → "You're in"). Every frame is derived from
 * the estimated word timeline (words.ts), re-based so test frame 0 = piece frame START. With a real
 * voiceover, replace windowWords(...) with the aligned words.json window and nothing else changes.
 */
import { makeTimeline, type PhraseSpec } from "../../lib/timeline";
import { windowWords } from "./words";

/** Piece frame where the test window opens: the challenge card has just landed on the phone (end of P6). */
export const START = 494;
/** Piece frame where the window closes: ~0.7 s of living hold after "You're in." */
export const END = 760;

export const wf = windowWords(6, 7, START, END); // passages P7 + P8 (0-based 6..7)
export const t = makeTimeline(wf);
export const DURATION = wf.durationFrames;

export const F = {
  your: t.at("your"),
  signs: t.at("signs"),
  quick: t.at("quick"),
  check: t.at("check"),
  /** the stamp starts falling just after "check" lands, so the impact sits on the word's stress */
  stamp: t.at("check") + 2,
  site: t.at("the"),
  checks: t.at("checks"),
  publicKey: t.at("public"),
  key: t.at("key"),
  match: t.at("match"),
  youre: t.at("you're"),
  inn: t.at("in"),
};

/** Stamp fall and impact (frames). */
export const STAMP_FALL = 5;
export const IMPACT = F.stamp + STAMP_FALL;
/** The stamped card leaves the phone right after the seal has started home. */
export const DEPART = F.site;
export const TRAVEL = 32;
export const ARRIVE = DEPART + TRAVEL;

/**
 * Caption phrases (word indices within the window). One boxed keyword per phrase, coloured by meaning:
 * brand = your private key's action, cold = the public key, ok = the match.
 */
export const PHRASES: PhraseSpec[] = [
  { from: 0, to: 3, box: [2], legend: { 2: "brand" } }, // Your phone [signs] it,
  { from: 4, to: 7 }, // after a quick face
  { from: 8, to: 10 }, // or fingerprint check.
  { from: 11, to: 13 }, // The site checks
  { from: 14, to: 15, box: [15], legend: { 15: "brand" } }, // the [signature]
  { from: 16, to: 19, box: [18], legend: { 18: "cold" } }, // with the [public] key.
  { from: 20, to: 21, box: [21], legend: { 21: "ok" } }, // A [match.]
  { from: 22, to: 23 }, // You're in.
];
