/**
 * Callout (label with a drawn leader): a target dot lands on the point, a hairline leader draws out
 * to a short shelf, and the label rises (TextFx MaskRise) at the shelf's end. Exit: label cuts, the
 * leader retracts into the point, the dot goes last. Coordinates are composition px.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, dur, progress, springTo } from "../../../lib/motion";
import { MaskRise } from "../../v2/TextFx";

export type Point = { x: number; y: number };

export type CalloutProps = {
  /** frame the target dot lands */
  at: number;
  /** frame the label cuts out and the leader starts retracting; omit to hold */
  outAt?: number;
  /** what the callout points at (composition px) */
  point: Point;
  /** where the shelf ends and the label begins (composition px); the label reads away from the point */
  label: Point;
  text: string;
  /** optional second line, muted */
  sub?: string;
  /** dot + leader colour; default brand */
  meaning?: Meaning;
  /** frames to draw the leader; default from its length (dur()) */
  drawFrames?: number;
  /** horizontal shelf length before the label, px (default 56 × unit) */
  shelf?: number;
};

/** Point-to-label callout with a drawn elbow leader. */
export const Callout: React.FC<CalloutProps> = ({ at, outAt, point, label, text, sub, meaning = "brand", drawFrames, shelf }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  if (f < at) return null;
  const u = aspect.unit;
  const dir = label.x >= point.x ? 1 : -1;
  const sh = shelf ?? 56 * u;
  const knee = { x: label.x - dir * sh, y: label.y };
  const len = Math.hypot(knee.x - point.x, knee.y - point.y) + sh;
  const draw = drawFrames ?? dur(len, 0.9, fps);
  const lineAt = at + 4;
  const textAt = lineAt + draw - 2;
  const out = outAt === undefined ? 0 : progress(f, outAt, Math.round(draw * 0.65), C.leave);
  const dotOut = outAt === undefined ? 0 : progress(f, outAt + Math.round(draw * 0.5), 8, C.leave);
  if (dotOut >= 1) return null;
  const drawn = progress(f, lineAt, draw, C.heavy);
  const dash = 1 - drawn + out;
  const dotS = springTo(f, at, 0, 1, { response: 0.32, damping: 0.7 }, fps) * (1 - dotOut);
  const color = theme.meaning[meaning];
  const labelShown = outAt === undefined || f < outAt;
  const textW = dir > 0 ? width - label.x - 16 * u : label.x - 16 * u;
  return (
    <>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <polyline points={`${point.x},${point.y} ${knee.x},${knee.y} ${label.x},${label.y}`} fill="none" stroke={color} strokeWidth={2.5 * u}
          strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={Math.min(1, dash)} />
        <g transform={`translate(${point.x} ${point.y}) scale(${dotS})`}>
          <circle r={18 * u} fill="none" stroke={color} strokeOpacity={0.45} strokeWidth={1.5 * u} />
          <circle r={7 * u} fill={color} />
        </g>
      </svg>
      {labelShown ? (
        <div style={{ position: "absolute", top: label.y, left: dir > 0 ? label.x + 16 * u : undefined, right: dir < 0 ? width - label.x + 16 * u : undefined, width: textW, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: dir > 0 ? "flex-start" : "flex-end" }}>
          <MaskRise at={textAt} text={text} durFrames={12} style={{ fontFamily: type.text, fontWeight: 600, fontSize: 34 * u, lineHeight: 1.15, color: theme.text, justifyContent: dir > 0 ? "flex-start" : "flex-end" }} />
          {sub ? <MaskRise at={textAt + 4} text={sub} durFrames={12} style={{ fontFamily: type.text, fontWeight: 400, fontSize: 26 * u, lineHeight: 1.3, color: theme.textMuted, marginTop: 4 * u, justifyContent: dir > 0 ? "flex-start" : "flex-end" }} /> : null}
        </div>
      ) : null}
    </>
  );
};
