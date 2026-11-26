/**
 * Sound design for battery-cold-v2. Restrained: one signature whoosh (the dive), tactile ticks on
 * the falling reading, cold texture where the cold is the subject, a warm swell for the payoff.
 * Every cue comes from the same beat frames as the picture (beats.ts).
 */
import type { Cue, CueSheet } from "../../lib/cues";
import { DURATION, F } from "./beats";

export const getCues = (): CueSheet => {
  const cues: Cue[] = [
    { frame: 0, kind: "whoosh", durationFrames: 18, gainDb: -6, note: "phone rises into frame" },
    { frame: F.lose, kind: "freeze", gainDb: -4, note: "frost forms on the glass" },
    { frame: F.cold, kind: "tick", gainDb: -7, note: "reading drops" },
    { frame: F.cold + 5, kind: "tick", gainDb: -8, pan: 0.1, note: "reading drops" },
    { frame: F.cold + 10, kind: "tick", gainDb: -9, pan: -0.1, note: "reading drops" },
    { frame: F.hiding + 2, kind: "shimmer", gainDb: -8, note: "hidden charge revealed" },
    { frame: F.dive, kind: "whoosh", durationFrames: F.cellIn - F.dive, gainDb: -1, note: "signature push into the screen" },
    { frame: F.cellIn, kind: "swish-soft", durationFrames: 12, gainDb: -6, note: "cell settles" },
    { frame: F.coldWord, kind: "freeze", gainDb: -3, note: "cold floods the cell" },
    { frame: F.coldWord, kind: "drone", durationFrames: F.backToPhone - F.coldWord, gainDb: -10, note: "cold bed under the mechanism" },
    { frame: F.sags, kind: "impact", gainDb: -9, note: "voltage sags" },
    { frame: F.backToPhone - 4, kind: "swish-soft", durationFrames: 16, gainDb: -6, note: "pull back to the phone" },
    { frame: F.five, kind: "impact", gainDb: -4, note: "reading lands on five" },
    { frame: F.warm, kind: "warm", durationFrames: 60, gainDb: -4, note: "warm light, frost melts" },
    { frame: F.charge + 2, kind: "tick", gainDb: -8, note: "reading climbs" },
    { frame: F.charge + 7, kind: "tick", gainDb: -8, pan: 0.1, note: "reading climbs" },
    { frame: F.back, kind: "shimmer", gainDb: -5, note: "charge restored" },
  ];
  return { project: "battery-cold-v2", fps: 30, durationFrames: DURATION, cues };
};
