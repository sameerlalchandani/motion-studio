/**
 * BarChart: bars grow from the baseline on uneven reaction offsets (react(i)); each value label
 * counts up in lockstep with its bar. Durations come from bar length (dur(px)). Optional highlight:
 * one bar floods a meaning colour while the rest step back.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, dur, mix, progress, react, type Ease } from "../../../lib/motion";
import { formatNumber, labelPx, safeSize, toneColor, type NumberFormat, type SeriesTone } from "./util";

export type BarDatum = { label: string; value: number; tone?: SeriesTone };

export type BarChartProps = {
  data: BarDatum[];
  /** start frame of the first bar */
  at: number;
  orientation?: "vertical" | "horizontal";
  width?: number;
  height?: number;
  /** axis maximum (default: largest value) */
  max?: number;
  /** stagger scale for react(i) (1 = house offsets) */
  stagger?: number;
  /** override every bar's grow duration (frames); default derives from bar length */
  barDur?: number;
  ease?: Ease;
  /** index of the bar to highlight */
  highlight?: number;
  highlightTone?: SeriesTone;
  /** frame the highlight lands (default: just after the last bar settles) */
  highlightAt?: number;
  format?: NumberFormat;
  /** thickness of a bar as a share of its slot (default 0.56) */
  barShare?: number;
};

/** Timing for bar i, exported so a parent can sync cues to bar arrivals. */
export const barTiming = (i: number, length: number, at: number, stagger = 1, barDur?: number, fps = 30) => ({
  start: at + react(i, stagger, fps),
  dur: barDur ?? dur(length, 1, fps),
});

/** Bar chart, vertical or horizontal, sized from the stage unless width/height are given. */
export const BarChart: React.FC<BarChartProps> = ({
  data, at, orientation = "vertical", width, height, max, stagger = 1, barDur, ease = C.land,
  highlight, highlightTone = "energy", highlightAt, format = {}, barShare = 0.56,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const safe = safeSize(aspect);
  const W = width ?? safe.w;
  const H = height ?? safe.h * 0.6;
  const top = max ?? Math.max(...data.map((d) => d.value), 1e-9);
  const lab = labelPx(aspect);
  const valPx = Math.round(lab * 1.15);
  const vertical = orientation === "vertical";
  const n = data.length;

  // geometry along the value axis
  const labelBand = vertical ? lab * 1.9 : Math.min(W * 0.3, lab * 7);
  const valueBand = vertical ? valPx * 1.6 : valPx * 3.2;
  const axisLen = vertical ? H - labelBand - valueBand : W - labelBand - valueBand;
  const slot = (vertical ? W : H) / n;
  const thick = slot * barShare;

  const timings = data.map((d, i) => barTiming(i, (axisLen * d.value) / top, at, stagger, barDur, fps));
  const last = timings.reduce((m, t) => Math.max(m, t.start + t.dur), at);
  const hiP = highlight === undefined ? 0 : progress(frame, highlightAt ?? last + 6, 10, C.whip);
  const hiColor = toneColor(theme, highlightTone);

  return (
    <div style={{ position: "relative", width: W, height: H, fontFamily: type.text }}>
      {/* baseline */}
      <div
        style={{
          position: "absolute", background: theme.hairline,
          ...(vertical ? { left: 0, right: 0, top: valueBand + axisLen, height: 2 } : { top: 0, bottom: 0, left: labelBand, width: 2 }),
        }}
      />
      {data.map((d, i) => {
        const { start, dur: dd } = timings[i];
        const p = progress(frame, start, dd, ease);
        if (frame < start) return null;
        const len = (axisLen * d.value) / top;
        const isHi = i === highlight;
        const dim = highlight === undefined || isHi ? 1 : mix(1, 0.42, hiP);
        const base = toneColor(theme, d.tone);
        const valueColor = isHi ? hiColor : theme.text;
        const centre = slot * (i + 0.5);
        const val = formatNumber(d.value * p, format);
        const valueText = (
          <span style={{ fontFamily: type.mono, fontWeight: 600, fontSize: valPx, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", color: theme.text }}>
            {format.prefix ? <span style={{ fontSize: valPx * 0.6, color: theme.textMuted }}>{format.prefix}</span> : null}
            <span style={{ color: isHi && hiP > 0.5 ? valueColor : theme.text }}>{val}</span>
            {format.suffix ? <span style={{ fontSize: valPx * 0.6, color: theme.textMuted }}>{format.suffix}</span> : null}
          </span>
        );
        const bar = (
          <>
            <div style={{ position: "absolute", inset: 0, background: base, borderRadius: thick * 0.08 }} />
            {isHi ? <div style={{ position: "absolute", inset: 0, background: hiColor, borderRadius: thick * 0.08, opacity: hiP }} /> : null}
          </>
        );
        return vertical ? (
          <React.Fragment key={i}>
            <div
              style={{
                position: "absolute", left: centre - thick / 2, width: thick, top: valueBand + axisLen - len, height: len,
                transform: `scaleY(${p})`, transformOrigin: "50% 100%", opacity: dim,
              }}
            >
              {bar}
            </div>
            <div
              style={{
                position: "absolute", left: centre - slot / 2, width: slot, top: valueBand + axisLen - len * p - valPx * 1.35,
                textAlign: "center", opacity: dim,
              }}
            >
              {valueText}
            </div>
            <div
              style={{
                position: "absolute", left: centre - slot / 2, width: slot, top: valueBand + axisLen + lab * 0.5, textAlign: "center",
                fontSize: lab, color: isHi && hiP > 0.5 ? theme.text : theme.textMuted, whiteSpace: "nowrap",
              }}
            >
              {d.label}
            </div>
          </React.Fragment>
        ) : (
          <React.Fragment key={i}>
            <div
              style={{
                position: "absolute", left: 0, width: labelBand - lab * 0.6, top: centre - lab * 0.65, textAlign: "right",
                fontSize: lab, lineHeight: `${lab * 1.3}px`, color: isHi && hiP > 0.5 ? theme.text : theme.textMuted, whiteSpace: "nowrap",
                overflow: "hidden", textOverflow: "ellipsis",
              }}
            >
              {d.label}
            </div>
            <div
              style={{
                position: "absolute", top: centre - thick / 2, height: thick, left: labelBand + 2, width: len,
                transform: `scaleX(${p})`, transformOrigin: "0% 50%", opacity: dim,
              }}
            >
              {bar}
            </div>
            <div style={{ position: "absolute", top: centre - valPx * 0.62, left: labelBand + 2 + len * p + valPx * 0.5, opacity: dim }}>{valueText}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
