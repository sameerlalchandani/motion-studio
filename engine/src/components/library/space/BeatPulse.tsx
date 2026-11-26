/**
 * BeatPulse: audio-synced accents. On each beat frame the children get a fast attack and an eased
 * decay: a small scale kick, a brighten, or a meaning-colour glow. Feed it beat frames from a beat map
 * or word timings. Overlapping beats take the stronger envelope (no stacking blow-ups).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../../style/theme";
import { clamp01 } from "../../../lib/motion";
import { alpha, toneColor, type SeriesTone } from "../data/util";

/** Envelope 0..1 at `frame` for a list of beat frames (pure). attack/decay in frames. */
export const beatEnvelope = (frame: number, beats: number[], attack = 2, decay = 10) => {
  let e = 0;
  for (const b of beats) {
    const d = frame - b;
    if (d < 0 || d > attack + decay) continue;
    const v = d < attack ? clamp01((d + 1) / (attack + 1)) : Math.pow(1 - clamp01((d - attack) / decay), 2);
    e = Math.max(e, v);
  }
  return e;
};

export type BeatPulseProps = {
  /** beat frames */
  beats: number[];
  /** "scale" kick, "brighten" (luminance lift on dark; an ink-press deepen on light), or "glow" in a meaning colour */
  mode?: "scale" | "brighten" | "glow";
  /** strength (scale: 0.06 = +6 %; brighten: 0.35; glow: radius in px × unit) */
  amount?: number;
  attack?: number;
  decay?: number;
  /** glow colour (default brand) */
  tone?: SeriesTone;
  /** per-beat strength multipliers, index-aligned with beats (accent downbeats) */
  accents?: number[];
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/** Wrapper that pulses its children on beat frames. */
export const BeatPulse: React.FC<BeatPulseProps> = ({ beats, mode = "scale", amount, attack = 2, decay = 10, tone = "brand", accents, style, children }) => {
  const frame = useCurrentFrame();
  const { theme, aspect } = useStage();
  const env = accents
    ? beats.reduce((m, b, i) => Math.max(m, beatEnvelope(frame, [b], attack, decay) * (accents[i] ?? 1)), 0)
    : beatEnvelope(frame, beats, attack, decay);
  let transform: string | undefined, filter: string | undefined;
  if (mode === "scale") transform = `scale(${1 + (amount ?? 0.06) * env})`;
  else if (mode === "brighten") {
    const a = (amount ?? 0.35) * env;
    // light paper has no headroom above white: the accent deepens instead (ink press)
    filter = theme.name === "dark" ? `brightness(${1 + a})` : `brightness(${1 - a * 0.3}) contrast(${1 + a * 0.6}) saturate(${1 + a})`;
  } else {
    const r = (amount ?? 28) * aspect.unit * env;
    filter = env > 0.01 ? `drop-shadow(0 0 ${r.toFixed(1)}px ${alpha(toneColor(theme, tone), 0.85 * env)})` : undefined;
  }
  return <div style={{ display: "inline-block", transform, filter, transformOrigin: "50% 50%", ...style }}>{children}</div>;
};
