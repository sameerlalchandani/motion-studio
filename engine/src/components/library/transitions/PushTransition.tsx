/**
 * PushTransition: the incoming scene pushes the outgoing one off frame (TRN-DECK-SLIDE-RECEDE family).
 * `outgoingTravel` < 1 gives a parallax push: the old scene moves less and dims under the new one,
 * which reads as depth instead of a flat slide.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, progress } from "../../../lib/motion";
import { renderSlot, resolveSlots, type TransitionProps } from "./slot";

export type PushDirection = "left" | "right" | "up" | "down";

export type PushTransitionProps = TransitionProps & {
  /** direction the content moves: "left" = new scene enters from the right */
  direction?: PushDirection;
  /** fraction of a frame the outgoing scene travels (1 = full push; 0.3 = parallax) */
  outgoingTravel?: number;
};

const VEC: Record<PushDirection, [number, number]> = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };

/** A pushes B in a direction, optionally with parallax depth. */
export const PushTransition: React.FC<PushTransitionProps> = (props) => {
  const { at, durFrames, ease = C.whip, direction = "left", outgoingTravel = 1 } = props;
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { theme } = useStage();
  const { from, to } = resolveSlots(props);
  const p = progress(f, at, durFrames, ease);
  if (f < at) return <AbsoluteFill>{renderSlot(from, 0)}</AbsoluteFill>;
  if (p >= 1) return <AbsoluteFill>{renderSlot(to, 1)}</AbsoluteFill>;
  const [vx, vy] = VEC[direction];
  const D = vx !== 0 ? width : height;
  const out = p * D * outgoingTravel;
  const inn = (p - 1) * D;
  const dim = outgoingTravel < 1 ? p * 0.45 : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${vx * out}px, ${vy * out}px)` }}>
        {renderSlot(from, p)}
        {dim > 0 ? <AbsoluteFill style={{ background: `rgba(${theme.shadowRgb},${dim})` }} /> : null}
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `translate(${vx * inn}px, ${vy * inn}px)` }}>{renderSlot(to, p)}</AbsoluteFill>
    </AbsoluteFill>
  );
};
