/**
 * Validation 04, scenes 7–8 ("At sunset…" → "…make it through."). ESTIMATED timing (no VO): 2.9 words/s
 * ≈ 10.3 frames per word, from docs/validation/04-science-blue-sky/script.md. Frames are local to the test
 * composition (local 0 = global frame 588 of the 885-frame piece). Re-derive from words.json with
 * makeTimeline() once a voice take exists; nothing else needs to change.
 */
const WF = 10.3; // frames per word (estimated)
const w = (start: number, i: number) => Math.round(start + i * WF);

const S7 = 0; // "At sunset, the light crosses much more air."
const S8 = 95; // "The blue is scattered out along the way. / Reds and oranges make it through."
const S8b = S8 + Math.round(8 * WF) + 9; // second sentence after a short breath

export const F = {
  s7: S7,
  sunset: w(S7, 1),
  light: w(S7, 3),
  crosses: w(S7, 4),
  more: w(S7, 6),
  air: w(S7, 7),
  s8: S8,
  blue: w(S8, 1),
  scattered: w(S8, 3),
  way: w(S8, 7),
  reds: w(S8b, 0),
  through: w(S8b, 5),
  speechEnd: w(S8b, 6),
};

/** 1.6 s final hold after the last word (explainer end-hold range 1.5–2.5 s). */
export const DURATION = F.speechEnd + 48;

/** Global frame of local 0 in the full piece (for the storyboard). */
export const GLOBAL_OFFSET = 588;
