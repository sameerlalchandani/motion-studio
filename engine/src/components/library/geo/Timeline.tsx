/**
 * Timeline: a ticked axis draws on, events appear as ticks with labels on their beats, and an active
 * marker travels from event to event while the travelled stretch of axis fills with a meaning colour.
 * Long timelines: set `visibleSpan` (axis units in view) and the camera pans to keep the marker framed.
 * Horizontal (labels alternate above/below) or vertical (dates left, labels right; suits portrait).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, mix, progress, spring } from "../../../lib/motion";
import { MaskRise } from "../../v2/TextFx";
import { labelPx, safeSize, toneColor, type SeriesTone } from "../data/util";

export type TimelineEvent = {
  /** position on the axis (e.g. a year) */
  t: number;
  label: string;
  /** display text for the position (default: t) */
  date?: string;
  /** frame the event appears (and the marker moves to it) */
  at: number;
  tone?: SeriesTone;
};

export type TimelineProps = {
  events: TimelineEvent[];
  /** frame the axis starts drawing */
  at: number;
  orientation?: "horizontal" | "vertical";
  /** axis range (default: event range with 8% margin) */
  range?: [number, number];
  /** axis units visible at once; smaller than the range = the camera pans */
  visibleSpan?: number;
  /** minor tick spacing in axis units (default: none) */
  tickEvery?: number;
  /** colour of the marker and travelled axis */
  tone?: SeriesTone;
  width?: number;
  height?: number;
  /** frames for the marker to travel between events (default 20) */
  moveDur?: number;
};

/** Marker position (axis units) at `frame`: sequential blend toward each event as it lands. */
export const timelineMarkerAt = (frame: number, events: TimelineEvent[], moveDur = 20) => {
  const ev = [...events].sort((a, b) => a.at - b.at);
  let m: number | null = null;
  for (const e of ev) {
    if (frame < e.at) break;
    m = m === null ? e.t : mix(m, e.t, progress(frame, e.at, moveDur, C.heavy));
  }
  return m;
};

/** Event timeline with a travelling active marker and optional panning camera. */
export const Timeline: React.FC<TimelineProps> = ({
  events, at, orientation = "horizontal", range, visibleSpan, tickEvery, tone = "brand", width, height, moveDur = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const safe = safeSize(aspect);
  const vertical = orientation === "vertical";
  const W = width ?? safe.w;
  const H = height ?? (vertical ? safe.h * 0.85 : safe.h * 0.5);
  const lab = labelPx(aspect);
  const color = toneColor(theme, tone);
  const stroke = Math.max(2.5, 3 * aspect.unit);

  const ts = events.map((e) => e.t);
  const lo = range?.[0] ?? Math.min(...ts) - (Math.max(...ts) - Math.min(...ts)) * 0.08;
  const hi = range?.[1] ?? Math.max(...ts) + (Math.max(...ts) - Math.min(...ts)) * 0.08;
  const L = vertical ? H : W; // viewport length along the axis
  const span = Math.min(hi - lo, visibleSpan ?? hi - lo) || 1;
  const pxPerT = L / span;
  const total = (hi - lo) * pxPerT;
  const main = (t: number) => (t - lo) * pxPerT;
  const crossC = vertical ? Math.min(W * 0.32, lab * 6) : H / 2;

  const axisP = progress(frame, at, Math.min(40, 18 + total / 80), C.heavy);
  const m = timelineMarkerAt(frame, events, moveDur);
  const markerPx = m === null ? 0 : main(m);
  // camera: keep the marker at 55% of the viewport, clamped to the axis ends
  const pan = total > L ? Math.max(0, Math.min(total - L, markerPx - L * 0.55)) : 0;
  const pop = spring({ response: 0.36, damping: 0.8 }, fps);
  // the active event is the latest one to land (the marker's current target)
  const activeIdx = events.reduce((best, e, i) => (frame >= e.at && (best < 0 || e.at >= events[best].at) ? i : best), -1);

  // a panning timeline feathers its leading/trailing edges so events slide in rather than being cut
  const mask = total > L ? `linear-gradient(${vertical ? "180deg" : "90deg"}, transparent 0%, #000 7%, #000 93%, transparent 100%)` : undefined;
  const xy = (mainPx: number, cross: number) => (vertical ? { left: cross, top: mainPx } : { left: mainPx, top: cross });

  const minor = tickEvery
    ? Array.from({ length: Math.floor((hi - lo) / tickEvery) + 1 }, (_, k) => Math.ceil(lo / tickEvery) * tickEvery + k * tickEvery).filter((t) => t <= hi)
    : [];

  return (
    <div style={{ position: "relative", width: W, height: H, overflow: "hidden", fontFamily: type.text, WebkitMaskImage: mask, maskImage: mask }}>
      <div style={{ position: "absolute", inset: 0, transform: vertical ? `translateY(${-pan}px)` : `translateX(${-pan}px)` }}>
        {/* axis + travelled fill */}
        <div style={{ position: "absolute", background: theme.textFaint, ...(vertical ? { left: crossC - 1, top: 0, width: 2, height: total * axisP } : { top: crossC - 1, left: 0, height: 2, width: total * axisP }) }} />
        {m !== null ? (
          <div style={{ position: "absolute", background: color, ...(vertical ? { left: crossC - stroke / 2, top: 0, width: stroke, height: markerPx } : { top: crossC - stroke / 2, left: 0, height: stroke, width: markerPx }) }} />
        ) : null}
        {minor.map((t, k) =>
          main(t) <= total * axisP ? (
            <div key={k} style={{ position: "absolute", background: theme.textFaint, ...(vertical ? { left: crossC - lab * 0.2, top: main(t) - 1, width: lab * 0.4, height: 2 } : { top: crossC - lab * 0.2, left: main(t) - 1, height: lab * 0.4, width: 2 }) }} />
          ) : null,
        )}
        {events.map((e, i) => {
          if (frame < e.at) return null;
          const p = pop.ease(clamp01((frame - e.at) / pop.frames));
          const mp = main(e.t);
          const isActive = i === activeIdx;
          const reached = m !== null && m >= e.t - 1e-6;
          const tickLen = lab * 1.1 * p;
          const above = !vertical && i % 2 === 0;
          const eColor = e.tone ? toneColor(theme, e.tone) : color;
          const dateText = e.date ?? String(e.t);
          return (
            <React.Fragment key={i}>
              {/* event tick */}
              <div
                style={{
                  position: "absolute", background: reached ? eColor : theme.textMuted,
                  ...(vertical
                    ? { left: crossC, top: mp - 1, height: 2, width: tickLen }
                    : { left: mp - 1, width: 2, top: above ? crossC - tickLen : crossC, height: tickLen }),
                }}
              />
              {/* event dot */}
              <div
                style={{
                  position: "absolute", ...xy(mp, crossC), width: lab * 0.55, height: lab * 0.55, borderRadius: lab, marginLeft: -lab * 0.275, marginTop: -lab * 0.275,
                  background: reached ? eColor : theme.surface, border: `2px solid ${reached ? eColor : theme.textMuted}`, boxSizing: "border-box", transform: `scale(${p})`,
                }}
              />
              {vertical ? (
                <>
                  <div style={{ position: "absolute", right: W - crossC + lab * 0.8, top: mp - lab * 0.62, fontFamily: type.mono, fontSize: lab * 0.9, color: isActive ? eColor : theme.textMuted, whiteSpace: "nowrap" }}>
                    {dateText}
                  </div>
                  <div style={{ position: "absolute", left: crossC + lab * 1.6, top: mp - lab * 0.68, right: 0 }}>
                    <MaskRise at={e.at} text={e.label} durFrames={14} style={{ fontSize: lab * 1.05, lineHeight: 1.25, color: isActive ? theme.text : theme.textMuted, fontWeight: isActive ? 600 : 400 }} />
                  </div>
                </>
              ) : (
                <div
                  style={{
                    position: "absolute", left: mp - 300, width: 600, display: "flex", flexDirection: above ? "column-reverse" : "column", alignItems: "center", gap: lab * 0.2,
                    ...(above ? { bottom: H - crossC + lab * 1.5 } : { top: crossC + lab * 1.5 }),
                  }}
                >
                  <div style={{ fontFamily: type.mono, fontSize: lab * 0.9, color: isActive ? eColor : theme.textMuted }}>{dateText}</div>
                  <MaskRise at={e.at} text={e.label} durFrames={14} style={{ fontSize: lab * 1.05, lineHeight: 1.25, color: isActive ? theme.text : theme.textMuted, fontWeight: isActive ? 600 : 400, justifyContent: "center", whiteSpace: "nowrap" }} />
                </div>
              )}
            </React.Fragment>
          );
        })}
        {m !== null ? (
          <div
            style={{
              position: "absolute", ...xy(markerPx, crossC), width: lab * 1.3, height: lab * 1.3, marginLeft: -lab * 0.65, marginTop: -lab * 0.65,
              borderRadius: lab, border: `${stroke}px solid ${color}`, boxSizing: "border-box",
            }}
          />
        ) : null}
      </div>
    </div>
  );
};
