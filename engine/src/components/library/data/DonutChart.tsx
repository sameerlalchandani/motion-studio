/**
 * DonutChart: one sweep travels clockwise from 12 o'clock and fills each segment in turn (segments
 * appear in sequence, separated by small gaps). Centre readout counts with the sweep. Optional legend
 * rows cut in as their segment starts.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../../style/theme";
import { C, progress, type Ease } from "../../../lib/motion";
import { formatNumber, labelPx, toneColor, type NumberFormat, type SeriesTone } from "./util";

export type DonutSegment = { label: string; value: number; tone?: SeriesTone };

export type DonutChartProps = {
  segments: DonutSegment[];
  /** frame the sweep starts */
  at: number;
  /** frames for the full sweep (default 54) */
  sweepDur?: number;
  ease?: Ease;
  /** outer diameter in px (default 520 × aspect.unit) */
  size?: number;
  /** ring thickness as a share of the radius (default 0.26) */
  thickness?: number;
  /** centre number (default: total of segments); null hides it */
  centerValue?: number | null;
  centerLabel?: string;
  format?: NumberFormat;
  /** gap between segments in px (default 6 × unit) */
  gap?: number;
  legend?: "right" | "below" | "none";
};

/** Donut / ring chart with a sequential sweep and a centre value. */
export const DonutChart: React.FC<DonutChartProps> = ({
  segments, at, sweepDur = 54, ease = C.heavy, size, thickness = 0.26, centerValue, centerLabel, format = {}, gap, legend = "none",
}) => {
  const frame = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const D = size ?? Math.round(520 * aspect.unit);
  const lab = labelPx(aspect);
  const R = D / 2;
  const T = R * thickness;
  const r = R - T / 2;
  const circ = 2 * Math.PI * r;
  const g = gap ?? 6 * aspect.unit;
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const p = progress(frame, at, sweepDur, ease);
  const head = p * circ;

  let acc = 0;
  const arcs = segments.map((s) => {
    const start = acc;
    const len = (s.value / total) * circ;
    acc += len;
    return { start, len, seg: s };
  });

  const centre = centerValue === null ? null : centerValue ?? total;
  const legendRows = legend === "none" ? null : (
    <div style={{ display: "flex", flexDirection: "column", gap: lab * 0.55 }}>
      {arcs.map(({ start, seg }, i) => (
          // rows reserve their space from the start so the layout never shifts; each cuts in with its segment
          <div key={i} style={{ display: "flex", alignItems: "center", gap: lab * 0.5, fontSize: lab, color: theme.textMuted, whiteSpace: "nowrap", opacity: head > start ? 1 : 0 }}>
            <span style={{ width: lab * 0.5, height: lab * 0.5, borderRadius: lab, background: toneColor(theme, seg.tone) }} />
            <span style={{ color: theme.text }}>{seg.label}</span>
            <span style={{ fontFamily: type.mono, fontVariantNumeric: "tabular-nums" }}>{Math.round((seg.value / total) * 100)}%</span>
          </div>
      ))}
    </div>
  );

  return (
    <div
      style={{
        display: "flex", flexDirection: legend === "below" ? "column" : "row", alignItems: "center", gap: lab * 2, fontFamily: type.text,
      }}
    >
      <div style={{ position: "relative", width: D, height: D, flex: "none" }}>
        <svg width={D} height={D} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
          <circle cx={R} cy={R} r={r} fill="none" stroke={theme.hairline} strokeWidth={T} />
          {arcs.map(({ start, len, seg }, i) => {
            const visible = Math.max(0, Math.min(len - g, head - start));
            if (visible <= 0) return null;
            return (
              <circle
                key={i} cx={R} cy={R} r={r} fill="none" stroke={toneColor(theme, seg.tone)} strokeWidth={T}
                strokeDasharray={`${visible} ${circ}`} strokeDashoffset={-start - g / 2}
              />
            );
          })}
        </svg>
        {centre !== null ? (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: lab * 0.2 }}>
            <div style={{ fontFamily: type.mono, fontWeight: 600, fontSize: R * 0.36, lineHeight: 1, color: theme.text, fontVariantNumeric: "tabular-nums" }}>
              {format.prefix ? <span style={{ fontSize: R * 0.2, color: theme.textMuted }}>{format.prefix}</span> : null}
              {formatNumber(centre * p, format)}
              {format.suffix ? <span style={{ fontSize: R * 0.2, color: theme.textMuted }}>{format.suffix}</span> : null}
            </div>
            {centerLabel ? <div style={{ fontSize: lab, color: theme.textMuted }}>{centerLabel}</div> : null}
          </div>
        ) : null}
      </div>
      {legendRows}
    </div>
  );
};
