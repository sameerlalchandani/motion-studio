/**
 * IrisTransition: a circle grows from a point (a pressed control, a dot, a lens) until it covers the
 * frame, revealing the incoming scene (TRN-IRIS-FROM-BUTTON). `mode="close"` runs it the other way:
 * the outgoing scene shrinks into the point. Optional meaning-coloured ring rides the edge.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, mix, progress } from "../../../lib/motion";
import { renderSlot, resolveSlots, type TransitionProps } from "./slot";

export type IrisTransitionProps = TransitionProps & {
  /** iris centre in composition px (default frame centre) */
  origin?: { x: number; y: number };
  /** "open": `to` grows out of the point; "close": `from` shrinks into it */
  mode?: "open" | "close";
  /** starting radius px for "open" (e.g. the button's radius) */
  startRadius?: number;
  /** ring on the iris edge in this meaning colour */
  ring?: Meaning;
};

/** Circular reveal from a point. */
export const IrisTransition: React.FC<IrisTransitionProps> = (props) => {
  const { at, durFrames, ease = C.heavy, mode = "open", startRadius = 0, ring } = props;
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { theme, aspect } = useStage();
  const { from, to } = resolveSlots(props);
  const o = props.origin ?? { x: width / 2, y: height / 2 };
  const p = progress(f, at, durFrames, ease);
  if (f < at) return <AbsoluteFill>{renderSlot(from, 0)}</AbsoluteFill>;
  if (p >= 1) return <AbsoluteFill>{renderSlot(to, 1)}</AbsoluteFill>;
  const R = Math.max(Math.hypot(o.x, o.y), Math.hypot(width - o.x, o.y), Math.hypot(o.x, height - o.y), Math.hypot(width - o.x, height - o.y)) + 4;
  const r = mode === "open" ? mix(startRadius, R, p) : mix(R, 0, p);
  const clip = `circle(${r}px at ${o.x}px ${o.y}px)`;
  const rw = 3 * aspect.unit;
  return (
    <AbsoluteFill>
      {mode === "open" ? (
        <>
          <AbsoluteFill>{renderSlot(from, p)}</AbsoluteFill>
          <AbsoluteFill style={{ clipPath: clip }}>{renderSlot(to, p)}</AbsoluteFill>
        </>
      ) : (
        <>
          <AbsoluteFill>{renderSlot(to, p)}</AbsoluteFill>
          <AbsoluteFill style={{ clipPath: clip }}>{renderSlot(from, p)}</AbsoluteFill>
        </>
      )}
      {ring ? (
        <div style={{ position: "absolute", left: o.x - r, top: o.y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", boxSizing: "border-box", border: `${rw}px solid ${theme.meaning[ring]}`, opacity: 1 - p * p }} />
      ) : null}
    </AbsoluteFill>
  );
};
