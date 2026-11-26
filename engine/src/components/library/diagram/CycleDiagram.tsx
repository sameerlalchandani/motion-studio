/**
 * CycleDiagram: N stages on a circle joined by clockwise arcs with arrowheads. Stage 1 pops, its arc
 * draws to stage 2, which pops on arrival, and so on round to close the loop. Optional `activeAt`
 * then walks a lit marker around the cycle, one stage per beat, lighting the stage it reaches.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, dur, mix, progress, spring } from "../../../lib/motion";
import { labelPx, safeSize, toneColor, type SeriesTone } from "../data/util";
import { arrowD } from "./geometry";

export type CycleDiagramProps = {
  stages: string[];
  /** frame the first stage pops */
  at: number;
  /** frames each stage becomes the active one (stage = index % stages.length) */
  activeAt?: number[];
  tone?: SeriesTone;
  /** circle diameter px (default: fits the safe area) */
  size?: number;
  /** text in the middle of the cycle */
  center?: string;
};

/** Closed loop of stages with a travelling active marker. */
export const CycleDiagram: React.FC<CycleDiagramProps> = ({ stages, at, activeAt = [], tone = "brand", size, center }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const safe = safeSize(aspect);
  const lab = labelPx(aspect);
  const pad = lab * 5.5; // room for labels outside the circle
  const D = size ?? Math.min(safe.w - 2 * pad, safe.h * 0.9 - 2 * pad);
  const Rc = D / 2;
  const N = stages.length;
  const nodeR = lab * 0.75;
  const S = D + pad * 2;
  const cx = S / 2, cy = S / 2;
  const theta = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N;
  const pt = (a: number, r = Rc) => ({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  const gapA = (nodeR * 1.9) / Rc; // arc clears the node badges
  const arcLen = Rc * ((2 * Math.PI) / N - 2 * gapA);
  const drawDur = dur(arcLen, 0.8, fps);
  const lead = Math.round(fps * 0.2);
  const nodeT = stages.map((_, i) => at + i * (lead + drawDur));
  const pop = spring({ response: 0.4, damping: 0.75 }, fps);
  const color = toneColor(theme, tone);
  const stroke = Math.max(2.5, 3.5 * aspect.unit);

  // active marker state
  let active = -1, markerA = 0, moving = false;
  activeAt.forEach((t, k) => {
    if (frame < t) return;
    const i = k % N;
    if (active < 0) { markerA = theta(i); active = i; return; }
    const from = theta(active);
    let to = theta(i);
    while (to <= from) to += 2 * Math.PI;
    const p = progress(frame, t, 16, C.whip);
    markerA = mix(from, to, p);
    moving = p < 1;
    active = p >= 0.85 ? i : active;
  });

  const arcD = (a0: number, a1: number) => {
    const s = pt(a0), e = pt(a1);
    return `M${s.x} ${s.y} A${Rc} ${Rc} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${e.x} ${e.y}`;
  };

  return (
    <div style={{ position: "relative", width: S, height: S, fontFamily: type.text }}>
      <svg width={S} height={S} style={{ position: "absolute", inset: 0 }}>
        {stages.map((_, i) => {
          const start = nodeT[i] + lead;
          if (frame < start) return null;
          const p = progress(frame, start, drawDur, C.land);
          const a0 = theta(i) + gapA;
          const a1 = a0 + (theta(i + 1) - gapA - a0) * p;
          const tipA = a1;
          const tip = pt(tipA);
          return (
            <g key={i}>
              <path d={arcD(a0, a1)} fill="none" stroke={theme.textFaint} strokeWidth={stroke} strokeLinecap="round" />
              <path d={arrowD(tip, tipA + Math.PI / 2, lab * 0.42)} fill="none" stroke={theme.textFaint} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {active >= 0 && moving ? (
          <circle cx={pt(markerA).x} cy={pt(markerA).y} r={nodeR * 0.42} fill={color} />
        ) : null}
        {stages.map((_, i) => {
          if (frame < nodeT[i]) return null;
          const { x, y } = pt(theta(i));
          const s = mix(0.4, 1, pop.ease(clamp01((frame - nodeT[i]) / pop.frames)));
          const on = i === active;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <circle r={nodeR} fill={on ? color : theme.surface} stroke={on ? color : theme.textMuted} strokeWidth={stroke} />
              <text textAnchor="middle" dominantBaseline="central" fontFamily={type.mono} fontWeight={600} fontSize={lab * 0.75} fill={on ? theme.ground : theme.textMuted}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      {stages.map((label, i) => {
        if (frame < nodeT[i] + 3) return null;
        const a = theta(i);
        const { x, y } = pt(a, Rc + nodeR + lab * 0.6);
        const cos = Math.cos(a), sin = Math.sin(a);
        // anchor the label away from the circle
        const tx = cos > 0.3 ? "0%" : cos < -0.3 ? "-100%" : "-50%";
        const ty = sin > 0.3 ? "0%" : sin < -0.3 ? "-100%" : "-50%";
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: x, top: y, transform: `translate(${tx}, ${ty})`, fontSize: lab, whiteSpace: "nowrap",
              color: i === active ? theme.text : theme.textMuted, fontWeight: i === active ? 600 : 400,
            }}
          >
            {label}
          </div>
        );
      })}
      {center && frame >= nodeT[N - 1] ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: cy - lab, textAlign: "center", fontFamily: type.display, fontWeight: 600, fontSize: lab * 1.3, color: theme.text }}>
          {center}
        </div>
      ) : null}
    </div>
  );
};
