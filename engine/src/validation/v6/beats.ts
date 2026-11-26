/**
 * Test-local frames for storyboard scenes 5 + 6 (global 13.5–25.5 s). No voiceover exists, so every
 * word frame is ESTIMATED at ~2.6 words/s (≈11.5 f/word at 30 fps). Re-time from words.json once a VO exists.
 *
 * S5 "He traced each death, house by house. The deaths crowded around one spot: the pump on Broad Street."
 * S6 "On the eighth of September, its handle was removed."
 */
export const FPS = 30;
export const DURATION = 360;

export const F = {
  // scene 5
  traced: 12,
  houseByHouse: 46, // first "house"
  crowded: 107,
  spot: 141,
  pump: 169,
  broad: 192,
  // scene 6
  s6: 240, // "On"
  eighth: 263,
  september: 286,
  handle: 318,
  removed: 341,
} as const;
