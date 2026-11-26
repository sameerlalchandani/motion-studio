/**
 * MaskWipe: the incoming scene is revealed behind a straight front, linear or at any angle, with an
 * optional feathered edge and an optional thin meaning-coloured line riding the front (TRN-SECTION-CUT-REVEAL
 * family). Pure CSS masks, no geometry: works at any aspect.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, progress } from "../../../lib/motion";
import { renderSlot, resolveSlots, type TransitionProps } from "./slot";

export type MaskWipeProps = TransitionProps & {
  /** travel direction in degrees: 0 = left→right, 90 = top→bottom, 180 = right→left, 30 = angled */
  angle?: number;
  /** feather width of the front, px (0 = hard edge) */
  softness?: number;
  /** draw a line in this meaning colour on the front */
  edge?: Meaning;
  /** edge line thickness px (default 4 × unit) */
  edgeWidth?: number;
};

/** Linear or angled wipe from `from` to `to`. */
export const MaskWipe: React.FC<MaskWipeProps> = (props) => {
  const { at, durFrames, ease = C.whip, angle = 0, softness = 0, edge, edgeWidth } = props;
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { theme, aspect } = useStage();
  const { from, to } = resolveSlots(props);
  const p = progress(f, at, durFrames, ease);
  if (f < at) return <AbsoluteFill>{renderSlot(from, 0)}</AbsoluteFill>;
  if (p >= 1) return <AbsoluteFill>{renderSlot(to, 1)}</AbsoluteFill>;
  const css = angle + 90;
  const a = (css * Math.PI) / 180;
  const L = Math.abs(width * Math.sin(a)) + Math.abs(height * Math.cos(a)); // gradient line length
  const ew = edgeWidth ?? 4 * aspect.unit;
  const front = p * (L + softness + ew);
  const mask = `linear-gradient(${css}deg, black ${front - softness - ew}px, transparent ${front - ew}px)`;
  const band = `linear-gradient(${css}deg, transparent ${front - softness / 2 - ew}px, black ${front - softness / 2 - ew}px, black ${front - softness / 2}px, transparent ${front - softness / 2}px)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill>{renderSlot(from, p)}</AbsoluteFill>
      <AbsoluteFill style={{ maskImage: mask, WebkitMaskImage: mask }}>{renderSlot(to, p)}</AbsoluteFill>
      {edge ? <AbsoluteFill style={{ background: theme.meaning[edge], maskImage: band, WebkitMaskImage: band }} /> : null}
    </AbsoluteFill>
  );
};
