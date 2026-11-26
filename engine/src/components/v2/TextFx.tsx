/**
 * Text treatments v2 (motion-kit §6, ported to frame-pure React). Decide what the move IS before
 * how it eases. Default for supporting text is a hard cut on the spoken word; spend a crafted
 * entrance only where it means something. No generic fade/blur-ins.
 *
 * - Cut: element is simply there from `at`.
 * - MaskRise: words rise out of their own baseline (masked), uneven reaction offsets.
 * - TrackIn: letter-spacing settles from wide to set, no fade.
 * - TypeOn: stepped character reveal (mono / terminal / readouts).
 * - Sweep: one move swept across characters with a soft leading edge (AE text range selector).
 * - Scramble: characters decode left→right (deterministic glyph cycling).
 * - Wipe: highlight / underline bar grows from one side.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, clamp01, mix, progress, react, type Ease } from "../../lib/motion";

type Base = { at: number; style?: React.CSSProperties; children?: React.ReactNode };

export const Cut: React.FC<Base & { until?: number }> = ({ at, until, style, children }) => {
  const f = useCurrentFrame();
  if (f < at || (until !== undefined && f >= until)) return null;
  return <div style={style}>{children}</div>;
};

export const MaskRise: React.FC<{ at: number; text: string; style?: React.CSSProperties; durFrames?: number; spread?: number; ease?: Ease }> = ({
  at, text, style, durFrames = 15, spread = 1, ease = C.reveal,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const words = text.split(" ");
  return (
    <div style={{ ...style, display: "flex", flexWrap: "wrap", columnGap: "0.26em" }}>
      {words.map((w, i) => {
        const p = progress(f, at + react(i, spread, fps), durFrames, ease);
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em" }}>
            <span style={{ display: "inline-block", transform: `translateY(${mix(112, 0, p)}%)` }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const TrackIn: React.FC<{ at: number; text: string; fromEm?: number; toEm?: number; durFrames?: number; style?: React.CSSProperties }> = ({
  at, text, fromEm = 0.45, toEm = 0, durFrames = 24, style,
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const ls = mix(fromEm, toEm, progress(f, at, durFrames, C.heavy));
  return <div style={{ ...style, letterSpacing: `${ls}em`, whiteSpace: "nowrap" }}>{text}</div>;
};

export const TypeOn: React.FC<{ at: number; text: string; framesPerChar?: number; caret?: boolean; style?: React.CSSProperties }> = ({
  at, text, framesPerChar = 0.8, caret = true, style,
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = Math.min(text.length, Math.floor((f - at) / framesPerChar) + 1);
  const typing = n < text.length;
  const blinkOn = typing || Math.floor((f - at) / 15) % 2 === 0;
  return (
    <div style={{ ...style, whiteSpace: "pre" }}>
      {text.slice(0, n)}
      {caret ? <span style={{ opacity: blinkOn ? 1 : 0, marginLeft: 2 }}>▍</span> : null}
    </div>
  );
};

type SweepFrom = Partial<{ y: number; x: number; scale: number; opacity: number; rotate: number }>;
export const Sweep: React.FC<{
  at: number; text: string; durFrames?: number; from?: SweepFrom; width?: number; direction?: "left" | "right" | "center"; ease?: Ease; style?: React.CSSProperties;
}> = ({ at, text, durFrames = 20, from = { y: 0.6, opacity: 0 }, width = 0.35, direction = "left", ease = C.linear, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const chars = [...text];
  const n = chars.length;
  const sweep = ease(clamp01((f - at) / durFrames)) * (1 + width);
  const smooth = (u: number) => u * u * (3 - 2 * u);
  return (
    <div style={{ ...style, whiteSpace: "pre" }}>
      {chars.map((ch, i) => {
        const t = i / Math.max(1, n - 1);
        const pos = direction === "right" ? 1 - t : direction === "center" ? Math.abs(t - 0.5) * 2 : t;
        const s = smooth(clamp01((sweep - pos) / width));
        const y = mix(from.y ?? 0, 0, s);
        const x = mix(from.x ?? 0, 0, s);
        const sc = mix(from.scale ?? 1, 1, s);
        const op = mix(from.opacity ?? 1, 1, s);
        const r = mix(from.rotate ?? 0, 0, s);
        return (
          <span key={i} style={{ display: "inline-block", transform: `translate(${x}em, ${y}em) scale(${sc}) rotate(${r}deg)`, opacity: op }}>
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </div>
  );
};

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=/<>";
export const Scramble: React.FC<{ at: number; text: string; durFrames?: number; style?: React.CSSProperties }> = ({ at, text, durFrames = 18, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = clamp01((f - at) / durFrames);
  const done = Math.floor(p * text.length);
  const step = Math.floor((f - at) / 2);
  const out = [...text].map((ch, i) => (i < done || ch === " " ? ch : GLYPHS[(i * 7 + step * 13) % GLYPHS.length])).join("");
  return <div style={{ ...style, whiteSpace: "pre", fontVariantNumeric: "tabular-nums" }}>{out}</div>;
};

/** Highlight/underline bar that grows from one side behind or under a word. */
export const Wipe: React.FC<{ at: number; color: string; durFrames?: number; from?: "left" | "right"; style: React.CSSProperties }> = ({ at, color, durFrames = 9, from = "left", style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = progress(f, at, durFrames, C.whip);
  return <div style={{ position: "absolute", background: color, transform: `scaleX(${s})`, transformOrigin: from === "left" ? "0% 50%" : "100% 50%", ...style }} />;
};
