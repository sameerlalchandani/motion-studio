/**
 * WhipBlur: a fast directional camera whip between scenes with motion blur scaled by the actual
 * on-screen velocity (TRN-WHIP-INSERT-RETURN, TRN-PUSH-UP-BLUR, UI-SCROLL-BLUR). The blur is
 * anisotropic (SVG feGaussianBlur along the move axis only), so it reads as speed, not defocus.
 */
import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { C, clamp01 } from "../../../lib/motion";
import { renderSlot, resolveSlots, type TransitionProps } from "./slot";
import type { PushDirection } from "./PushTransition";

export type WhipBlurProps = TransitionProps & {
  /** direction the content moves (camera whips the opposite way) */
  direction?: PushDirection;
  /** blur px per px/frame of velocity */
  blurPerVelocity?: number;
  /** blur cap px (scale with the frame) */
  maxBlur?: number;
  /** gap between the scenes as a fraction of the frame (the whip travels 1 + gap frames) */
  gap?: number;
};

/** Directional whip with velocity-scaled motion blur. */
export const WhipBlur: React.FC<WhipBlurProps> = (props) => {
  const { at, durFrames, ease = C.whip, direction = "left", blurPerVelocity = 0.12, gap = 0.08 } = props;
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const id = useId().replace(/:/g, "");
  const { from, to } = resolveSlots(props);
  const horizontal = direction === "left" || direction === "right";
  const D = (horizontal ? width : height) * (1 + gap);
  const pAt = (t: number) => ease(clamp01((t - at) / Math.max(1, durFrames)));
  const p = pAt(f);
  if (f < at) return <AbsoluteFill>{renderSlot(from, 0)}</AbsoluteFill>;
  if (p >= 1 && f >= at + durFrames) return <AbsoluteFill>{renderSlot(to, 1)}</AbsoluteFill>;
  const vel = Math.abs(pAt(f + 0.5) - pAt(f - 0.5)) * D; // px per frame
  const maxBlur = props.maxBlur ?? Math.round(Math.max(width, height) * 0.04);
  const sigma = Math.min(maxBlur, vel * blurPerVelocity);
  const sign = direction === "left" || direction === "up" ? -1 : 1;
  const off = sign * p * D;
  const t = (v: number) => (horizontal ? `translateX(${v}px)` : `translateY(${v}px)`);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <defs>
          <filter id={`whip${id}`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={horizontal ? `${sigma} 0` : `0 ${sigma}`} edgeMode="duplicate" />
          </filter>
        </defs>
      </svg>
      <AbsoluteFill style={{ filter: sigma > 0.4 ? `url(#whip${id})` : undefined }}>
        <AbsoluteFill style={{ transform: t(off) }}>{renderSlot(from, p)}</AbsoluteFill>
        <AbsoluteFill style={{ transform: t(off - sign * D) }}>{renderSlot(to, p)}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
