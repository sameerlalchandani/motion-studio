/**
 * Sound-design cue contract. A project exports getCues() from src/projects/<slug>/cues.ts;
 * `npx tsx scripts/export-cues.ts <slug>` writes them to projects/<slug>/cues.json, and the
 * audio pipeline (scripts/audio/) turns them into a mixed, loudness-normalised track.
 * Cues are derived from the same word-timed frames the visuals use, so picture and sound
 * can never drift apart.
 */
export type CueKind =
  | "whoosh" // fast camera move / fly-in
  | "swish-soft" // gentle slide, card move
  | "impact" // stamp, number landing, slam
  | "tick" // counter steps, small UI events
  | "ui-tap" // button press, tap ring
  | "pop" // small element appears
  | "riser" // tension build into a reveal
  | "freeze" // ice / frost crackle
  | "warm" // warm swell / thaw
  | "shimmer" // sheen, sparkle (use sparingly)
  | "drone"; // ambient bed under a scene

export type Cue = {
  frame: number; // start frame (fps from the composition)
  kind: CueKind;
  durationFrames?: number; // for beds / risers
  gainDb?: number; // relative level, 0 = default for the kind
  pan?: number; // -1..1
  note?: string; // what it accompanies, for review
};

export type CueSheet = { project: string; fps: number; durationFrames: number; cues: Cue[] };
