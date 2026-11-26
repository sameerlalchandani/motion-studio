/**
 * Stage text primitives.
 * - Counter (TXT-LIVE-COUNTER): tabular digits; expo-out for a fact arriving, linear for a live
 *   process at its true rate; vertical blur only while digits move.
 * - Label (TXT-LEADER-CALLOUT): hairline leader draws in 3 f, tracked caps label blurs in over 2 f.
 * - Footnote (TXT-SOURCE-FOOTNOTE) and Disclosure (TXT-DISCLOSURE-NOTE): small grey honesty layer.
 * - Stamp (OBJ-STAMP-SLAM): 2.6→1 in 4 f at −12°, then a ring 4–8 f.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { COLOR, DUR, FONT, FOOTNOTE, LABEL, ZONES } from "../style/tokens";
import { type EaseName, lerp, prog } from "../lib/anim";
import { BlurIn, DirBlur } from "./Motion";

type Seg = { at: number; to: number; dur?: number; ease?: EaseName };

/** Value of a counter that passes through several segments over time. */
export const counterValue = (frame: number, initial: number, segs: Seg[]) => {
  let v = initial;
  for (const s of segs) {
    if (frame < s.at) break;
    v = lerp(prog(frame, s.at, s.dur ?? DUR.counterFact, s.ease ?? "expoOut"), v, s.to);
  }
  return v;
};

export const Counter: React.FC<{
  initial: number; segs: Seg[]; format?: (n: number) => string; color?: string | ((n: number) => string);
  size?: number; weight?: number; style?: React.CSSProperties; suffix?: React.ReactNode;
}> = ({ initial, segs, format = (n) => `${Math.round(n)}`, color = COLOR.bigNumber, size = 140, weight = 800, style, suffix }) => {
  const frame = useCurrentFrame();
  const v = counterValue(frame, initial, segs);
  const moving = Math.abs(v - counterValue(frame - 1, initial, segs)) > 0.05;
  const c = typeof color === "function" ? color(v) : color;
  return (
    <DirBlur bx={0} by={moving ? 2.5 : 0} style={{ position: "absolute", ...style }}>
      <span style={{ fontFamily: FONT.sans, fontWeight: weight, fontSize: size, color: c, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
        {format(v)}
        {suffix}
      </span>
    </DirBlur>
  );
};

export const Label: React.FC<{
  start: number; x: number; y: number; text: string; toX: number; toY: number; align?: "left" | "right"; color?: string; opacity?: number;
}> = ({ start, x, y, text, toX, toY, align = "left", color = COLOR.label, opacity = 1 }) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const line = prog(frame, start, LABEL.leaderDrawFrames, "enter");
  const ex = lerp(line, toX, x);
  const ey = lerp(line, toY, y);
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={toX} y1={toY} x2={ex} y2={ey} stroke={color} strokeWidth={LABEL.leaderWidth} opacity={0.7} />
        <circle cx={toX} cy={toY} r={4} fill={color} opacity={line} />
      </svg>
      <BlurIn start={start + LABEL.leaderDrawFrames - 1} dur={LABEL.blurInFrames}
        style={{
          position: "absolute", top: y - LABEL.size * 0.62, left: align === "left" ? x + 12 : undefined, right: align === "right" ? 1080 - x + 12 : undefined,
          fontFamily: FONT.sans, fontWeight: 700, fontSize: LABEL.size, letterSpacing: `${LABEL.trackingEm}em`, color, textTransform: "uppercase", whiteSpace: "nowrap",
        }}>
        {text}
      </BlurIn>
    </div>
  );
};

export const Footnote: React.FC<{ start: number; text: string; y?: number }> = ({ start, text, y = ZONES.shelf[1] - 10 }) => (
  <BlurIn start={start} dur={3} style={{ position: "absolute", left: FOOTNOTE.x, top: y, fontFamily: FONT.sans, fontSize: FOOTNOTE.size, color: COLOR.footnote }}>
    {text}
  </BlurIn>
);

export const Disclosure: React.FC<{ start: number; text: string }> = ({ start, text }) => (
  <BlurIn start={start} dur={3} style={{ position: "absolute", left: FOOTNOTE.disclosure.x, top: FOOTNOTE.disclosure.y, fontFamily: FONT.sans, fontSize: FOOTNOTE.size, color: COLOR.footnote, fontStyle: "italic" }}>
    {text}
  </BlurIn>
);

export const Stamp: React.FC<{ start: number; text: string; color: string; x: number; y: number; size?: number }> = ({ start, text, color, x, y, size = 64 }) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const st = DUR.stamp as any;
  const p = prog(frame, start, st.frames30, "exit");
  const ring = prog(frame, start + st.ring.start_frame, st.ring.end_frame - st.ring.start_frame, "pullOut");
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, -50%)" }}>
      {frame >= start + st.ring.start_frame && ring < 1 ? (
        <div style={{
          position: "absolute", left: "50%", top: "50%", width: lerp(ring, st.ring.r_px[0], st.ring.r_px[1]) * 2, height: lerp(ring, st.ring.r_px[0], st.ring.r_px[1]) * 2,
          transform: "translate(-50%,-50%)", borderRadius: "50%", border: `${st.ring.stroke_px}px solid ${color}`, opacity: lerp(ring, st.ring.opacity[0], st.ring.opacity[1]),
        }} />
      ) : null}
      <div style={{
        transform: `scale(${lerp(p, st.scale_from, 1)}) rotate(${st.rotate_deg[0]}deg)`, opacity: lerp(p, st.opacity_from, 1),
        border: `5px solid ${color}`, borderRadius: 14, padding: "6px 22px", color, fontFamily: FONT.sans, fontWeight: 800,
        fontSize: size, letterSpacing: "0.04em", whiteSpace: "nowrap", textTransform: "uppercase",
      }}>
        {text}
      </div>
    </div>
  );
};
