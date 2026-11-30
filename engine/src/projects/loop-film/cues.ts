/**
 * Sound design for the Loop film. Premium register: few cues, soft, all on picture frames.
 * The bed (long tones, synthesised, scripts/audio/synth_bed.py) carries the piece; mix with
 * --music-rel -3 --sfx-trim 12 (no VO, so the reference level is nominal); cues mark the
 * light (bloom, sweep, ignition), the physical object (set-down, arrival) and the two cuts.
 */
import type { Cue, CueSheet } from "../../lib/cues";
import { DURATION, F, FPS } from "./beats";

export const getCues = (): CueSheet => {
  const cues: Cue[] = [
    { frame: F.point, kind: "warm", durationFrames: 40, gainDb: -2, note: "light collapses to a point at the cap" },
    { frame: F.light, kind: "swish-soft", durationFrames: F.lightEnd - F.light, gainDb: -8, note: "light travels down the bottle" },
    { frame: F.glows, kind: "shimmer", gainDb: 0, note: "cap ring ignites (glassy tink)" },
    { frame: F.setDown + 12, kind: "impact", gainDb: -12, note: "bottle set down (soft tock)" },
    { frame: F.crane, kind: "whoosh", durationFrames: F.cut - F.crane, gainDb: -7, note: "crane over the cap" },
    { frame: F.cut, kind: "ui-tap", gainDb: -9, note: "match cut cap ring to app ring" },
    { frame: F.fillGo, kind: "riser", durationFrames: F.goal - F.fillGo, gainDb: 0, note: "ring fills to 100 %" },
    { frame: F.goal, kind: "shimmer", gainDb: -2, note: "cut back: the real ring is complete and lights" },
    { frame: F.goal, kind: "impact", gainDb: -10, note: "weight under the cut back" },
    { frame: F.descend, kind: "whoosh", durationFrames: F.landed - F.descend, gainDb: -9, note: "camera descends, bottle turns to the lens" },
    { frame: F.landed, kind: "impact", gainDb: -11, note: "arrives frontal" },
    { frame: F.pill, kind: "ui-tap", gainDb: -11, note: "CTA" },
  ];
  return { project: "loop-film", fps: FPS, durationFrames: DURATION, cues };
};
