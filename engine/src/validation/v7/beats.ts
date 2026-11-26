/**
 * Validation 07 (business-churn): timing for the full 30 s piece and the representative test window.
 * ESTIMATED (no VO): reading-speed timing at ~2.8 words/s plus 0.3–0.6 s breaths after reveals
 * (workflows/semantic-script.md §timing). Re-time from words.json once a voiceover exists.
 * All frames are GLOBAL frames of the full piece at 30 fps.
 */
export const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

/** Passage starts (estimated). */
export const P = {
  hook: 0, //            "Five percent churn a month sounds small."
  turn: s(2.6), //       "Over a year, it costs you almost half your customers."
  hundred: s(6.6), //    "Start with a hundred."
  monthly: s(8.0), //    "Each month, five percent of whoever's left walks away."
  twelve: s(11.4), //    "After twelve months, fifty-four remain."
  halve: s(13.8), //     "Now halve churn to two and a half percent."
  stay: s(17.0), //      "Seventy-four stay."
  compounds: s(18.8), // "And that lead compounds, like interest."
  year3: s(21.2), //     "By year three, it's forty customers to sixteen. Two and a half times as many."
  payoff: s(25.8), //    "Before you chase more sign-ups, fix the leak."
  end: s(30.0),
};

/** Visual events inside the test window (scenes 6 and 7). Visuals lead the word by 0–3 frames. */
export const F = {
  now: P.halve, //                     focus hands over to the new series
  draw2: P.halve + 14, //              2.5 % curve starts drawing ("halve")
  draw2Dur: 72, //                     lands at f500, a beat before "Seventy-four"
  seventyFour: P.stay, //              74 promoted; 54 comes back to full strength
  lead: P.compounds, //                gap connector + ratio chip ("that lead")
  extend: P.compounds + 20, //         time axis starts stretching ("compounds")
  extendDur: 66, //                    lands on 36 months as "year three" is said
  year3: P.year3, //                   statement: 40 vs 16
  times: P.year3 + 84, //              "Two and a half times": the verdict
};

/** The representative test renders global frames [from, from + dur). */
export const TEST = { from: P.halve, dur: P.payoff - P.halve };
