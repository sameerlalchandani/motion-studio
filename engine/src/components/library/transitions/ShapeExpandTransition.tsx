/**
 * ShapeExpandTransition: a shape element (circle, rounded square or pill) appears at a point, then
 * expands to fill the frame and stays as the next scene's background (TRN-CARD-TO-FULLSCREEN,
 * TRN-CONTAINER-MORPH family). `revealTo="after"`: the incoming scene draws on top of the colour once
 * it covers (give it a transparent background). `"inside"`: the incoming scene is visible through the
 * shape as it grows, while the colour gives way.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, mix, progress, spring } from "../../../lib/motion";
import { renderSlot, resolveSlots, type TransitionProps } from "./slot";

export type ShapeExpandTransitionProps = TransitionProps & {
  /** shape centre in composition px (default frame centre) */
  origin?: { x: number; y: number };
  /** starting size px (height; pill is 2.2× wider). Default 140 × unit */
  size?: number;
  shape?: "circle" | "rounded" | "pill";
  /** shape colour = the next background. Pass a theme value; default theme.meaning.brand */
  color?: string;
  /** frames at the start where the shape pops in before expanding (0 if it already exists in `from`) */
  popFrames?: number;
  revealTo?: "after" | "inside";
};

/** A shape grows from an element to full frame and becomes the next background. */
export const ShapeExpandTransition: React.FC<ShapeExpandTransitionProps> = (props) => {
  const { at, durFrames, ease = C.heavy, shape = "circle", popFrames = 10, revealTo = "after" } = props;
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { theme, aspect } = useStage();
  const { from, to } = resolveSlots(props);
  const o = props.origin ?? { x: width / 2, y: height / 2 };
  const s = props.size ?? 140 * aspect.unit;
  const color = props.color ?? theme.meaning.brand;
  const total = progress(f, at, durFrames);
  if (f < at) return <AbsoluteFill>{renderSlot(from, 0)}</AbsoluteFill>;
  const popSp = spring({ response: 0.3, damping: 0.7 }, fps);
  const pop = popFrames > 0 ? popSp.ease(clamp01((f - at) / Math.min(popSp.frames, popFrames + 6))) : 1;
  const e = progress(f, at + popFrames, durFrames - popFrames, ease);
  const done = total >= 1;
  // geometry: half extents + corner radius
  const w0 = shape === "pill" ? s * 2.2 : s;
  const maxX = Math.max(o.x, width - o.x) + 2;
  const maxY = Math.max(o.y, height - o.y) + 2;
  let hw: number, hh: number, rad: number;
  if (shape === "circle") {
    const R = Math.hypot(maxX, maxY);
    hw = hh = mix(s / 2, R, e) * pop;
    rad = hw;
  } else {
    hw = mix(w0 / 2, maxX, e) * pop;
    hh = mix(s / 2, maxY, e) * pop;
    rad = mix(shape === "pill" ? s / 2 : s * 0.26, 0, e) * pop;
  }
  const shapeStyle: React.CSSProperties = { position: "absolute", left: o.x - hw, top: o.y - hh, width: 2 * hw, height: 2 * hh, borderRadius: rad };
  const clip = shape === "circle" ? `circle(${hw}px at ${o.x}px ${o.y}px)` : `inset(${o.y - hh}px ${width - o.x - hw}px ${height - o.y - hh}px ${o.x - hw}px round ${rad}px)`;
  const insideFade = clamp01(e / 0.35);
  return (
    <AbsoluteFill>
      {!done ? <AbsoluteFill>{renderSlot(from, e)}</AbsoluteFill> : null}
      {revealTo === "inside" ? (
        <>
          {!done ? <AbsoluteFill style={{ clipPath: clip }}>{renderSlot(to, e)}</AbsoluteFill> : <AbsoluteFill>{renderSlot(to, 1)}</AbsoluteFill>}
          {insideFade < 1 ? <div style={{ ...shapeStyle, background: color, opacity: 1 - insideFade }} /> : null}
        </>
      ) : (
        <>
          <div style={{ ...shapeStyle, background: color }} />
          {done ? <AbsoluteFill>{renderSlot(to, 1)}</AbsoluteFill> : null}
        </>
      )}
    </AbsoluteFill>
  );
};
