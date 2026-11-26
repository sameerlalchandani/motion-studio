/**
 * ProgressRing: a single arc fills from `from` to `value` around a hairline track; the centre
 * percentage counts in lockstep. One meaning colour per ring.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../../style/theme";
import { C, mix, progress, type Ease } from "../../../lib/motion";
import { formatNumber, labelPx, toneColor, type SeriesTone } from "./util";

export type ProgressRingProps = {
  /** target fill 0..1 */
  value: number;
  /** start fill 0..1 (default 0) */
  from?: number;
  /** start frame */
  at: number;
  /** frames to fill (default 42) */
  dur?: number;
  ease?: Ease;
  /** diameter px (default 360 × aspect.unit) */
  size?: number;
  /** stroke as share of the radius (default 0.12) */
  thickness?: number;
  tone?: SeriesTone;
  /** text under the percentage */
  label?: string;
  /** centre readout: percent (default), a custom string, or none */
  center?: "percent" | "none" | string;
};

/** Single-value ring gauge. */
export const ProgressRing: React.FC<ProgressRingProps> = ({
  value, from = 0, at, dur = 42, ease = C.land, size, thickness = 0.12, tone = "ok", label, center = "percent",
}) => {
  const frame = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const D = size ?? Math.round(360 * aspect.unit);
  const R = D / 2;
  const T = R * thickness;
  const r = R - T / 2;
  const circ = 2 * Math.PI * r;
  const v = mix(from, value, progress(frame, at, dur, ease));
  const color = toneColor(theme, tone);
  const lab = labelPx(aspect);
  return (
    <div style={{ position: "relative", width: D, height: D, fontFamily: type.text }}>
      <svg width={D} height={D} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
        <circle cx={R} cy={R} r={r} fill="none" stroke={theme.hairline} strokeWidth={T} />
        {v > 0.001 ? (
          <circle cx={R} cy={R} r={r} fill="none" stroke={color} strokeWidth={T} strokeLinecap="round" strokeDasharray={`${v * circ} ${circ}`} />
        ) : null}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: lab * 0.15 }}>
        {center === "none" ? null : (
          <div style={{ fontFamily: type.mono, fontWeight: 600, fontSize: R * 0.42, lineHeight: 1, color: theme.text, fontVariantNumeric: "tabular-nums" }}>
            {center === "percent" ? (
              <>
                {formatNumber(v * 100)}
                <span style={{ fontSize: R * 0.2, color: theme.textMuted }}>%</span>
              </>
            ) : (
              center
            )}
          </div>
        )}
        {label ? <div style={{ fontSize: lab, color: theme.textMuted }}>{label}</div> : null}
      </div>
    </div>
  );
};
