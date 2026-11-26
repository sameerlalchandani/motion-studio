import type { CueSheet } from "../../lib/cues";

/** 12 s fake sheet for the audio pipeline: every CueKind at least once, at 30 fps. */
export const getCues = (): CueSheet => ({
  project: "_audio-test",
  fps: 30,
  durationFrames: 360,
  cues: [
    { frame: 0, kind: "drone", durationFrames: 360, note: "scene bed" },
    { frame: 12, kind: "whoosh", durationFrames: 18, note: "phone flies in" },
    { frame: 30, kind: "impact", note: "phone lands" },
    { frame: 54, kind: "pop", note: "label appears" },
    { frame: 72, kind: "swish-soft", durationFrames: 14, pan: -0.3, note: "card slides left" },
    { frame: 96, kind: "tick", note: "counter 20" },
    { frame: 101, kind: "tick", note: "counter 19" },
    { frame: 106, kind: "tick", note: "counter 18" },
    { frame: 111, kind: "tick", note: "counter 17" },
    { frame: 126, kind: "ui-tap", note: "tap ring" },
    { frame: 150, kind: "freeze", note: "frost spreads" },
    { frame: 186, kind: "riser", durationFrames: 45, note: "build into reveal" },
    { frame: 231, kind: "impact", gainDb: -2, note: "number stamps" },
    { frame: 231, kind: "shimmer", gainDb: -3, note: "sheen on the number" },
    { frame: 262, kind: "warm", durationFrames: 75, note: "thaw" },
    { frame: 300, kind: "pop", pan: 0.2, note: "second label" },
    { frame: 318, kind: "swish-soft", durationFrames: 14, pan: 0.3, note: "card slides out" },
  ],
});
