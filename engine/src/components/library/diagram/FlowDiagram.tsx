/**
 * FlowDiagram: nodes and connectors build in order. A node pops (spring, felt overshoot), its
 * outgoing connectors draw with the arrowhead riding the drawing tip, and the next node pops when a
 * connector arrives. Once drawn, connectors carry travelling dashes to show direction of flow.
 * Timing is automatic from the graph, or pinned per node with `node.at` (for word-synced beats).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, dur, mix, progress, spring } from "../../../lib/motion";
import { shadow } from "../../v2/Environment";
import { alongPolyline, labelPx, polyD, safeSize, toneColor, type SeriesTone } from "../data/util";
import { arrowD, polyLength, route, type Box } from "./geometry";

export type FlowNode = {
  id: string;
  label: string;
  /** small muted line under the label */
  sub?: string;
  /** centre position as fractions of the diagram box */
  x: number;
  y: number;
  tone?: SeriesTone;
  /** pin this node's pop frame (otherwise derived from incoming connectors) */
  at?: number;
  /** width override (px) */
  w?: number;
};

export type FlowEdge = { from: string; to: string; label?: string; route?: "straight" | "elbow"; tone?: SeriesTone };

export type FlowDiagramProps = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  /** frame the first node pops */
  at: number;
  width?: number;
  height?: number;
  /** default node size in px */
  nodeW?: number;
  nodeH?: number;
  /** travelling dashes on drawn connectors (default true) */
  flow?: boolean;
  /** frames between unconnected nodes (default 8) */
  step?: number;
};

/** Pop/draw schedule for a flow graph (pure; exported for cue sheets). */
export const flowSchedule = (nodes: FlowNode[], edges: FlowEdge[], at: number, lengthOf: (e: FlowEdge) => number, step = 8, fps = 30) => {
  const lead = Math.round(fps * 0.25); // a connector leaves once its node has mostly landed
  const T: Record<string, number> = {};
  const E: { start: number; dur: number }[] = edges.map(() => ({ start: Infinity, dur: 0 }));
  nodes.forEach((n, i) => {
    if (n.at !== undefined) T[n.id] = n.at;
    else if (i === 0) T[n.id] = at;
    else {
      const arrivals = edges
        .map((e, k) => ({ e, k }))
        .filter(({ e }) => e.to === n.id && T[e.from] !== undefined)
        .map(({ e }) => T[e.from] + lead + dur(lengthOf(e), 0.8, fps));
      T[n.id] = arrivals.length ? Math.max(...arrivals) : T[nodes[i - 1].id] + step;
    }
  });
  edges.forEach((e, k) => {
    if (T[e.from] === undefined) return;
    E[k] = { start: T[e.from] + lead, dur: dur(lengthOf(e), 0.8, fps) };
  });
  return { nodeAt: T, edgeAt: E };
};

/** Node-and-connector flow diagram built in order. */
export const FlowDiagram: React.FC<FlowDiagramProps> = ({ nodes, edges, at, width, height, nodeW, nodeH, flow = true, step = 8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const safe = safeSize(aspect);
  const W = width ?? safe.w;
  const H = height ?? safe.h * 0.7;
  const lab = labelPx(aspect);
  const nw = nodeW ?? Math.round(Math.min(W * 0.3, 300 * aspect.unit));
  const nh = nodeH ?? Math.round(lab * 2.9);
  const box = (n: FlowNode): Box => ({ x: n.x * W, y: n.y * H, w: n.w ?? nw, h: n.sub ? nh + lab * 0.9 : nh });
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const paths = edges.map((e) => route(box(byId[e.from]), box(byId[e.to]), e.route, lab * 0.35));
  const sched = flowSchedule(nodes, edges, at, (e) => polyLength(paths[edges.indexOf(e)]), step, fps);
  const pop = spring({ response: 0.42, damping: 0.72 }, fps);
  const stroke = Math.max(2.5, 3.5 * aspect.unit);

  return (
    <div style={{ position: "relative", width: W, height: H, fontFamily: type.text }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {edges.map((e, k) => {
          const { start, dur: dd } = sched.edgeAt[k];
          if (frame < start) return null;
          const pts = paths[k];
          const len = polyLength(pts);
          const p = progress(frame, start, dd, C.land);
          const head = alongPolyline(pts, p);
          const color = e.tone ? toneColor(theme, e.tone) : theme.textMuted;
          const done = frame - (start + dd);
          return (
            <g key={k}>
              <path d={polyD(pts)} fill="none" stroke={done > 0 && flow ? theme.textFaint : color} strokeWidth={stroke}
                strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} strokeLinejoin="round" />
              {done > 0 && flow ? (
                <path d={polyD(pts)} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
                  strokeDasharray={`${stroke * 2.5} ${stroke * 5}`} strokeDashoffset={-done * stroke * 0.9} opacity={clamp01(done / 6)} />
              ) : null}
              <path d={arrowD(head, head.angle, lab * 0.45)} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      {edges.map((e, k) => {
        const { start, dur: dd } = sched.edgeAt[k];
        if (!e.label || frame < start + dd) return null;
        const mid = alongPolyline(paths[k], 0.5);
        return (
          <div
            key={`l${k}`}
            style={{
              position: "absolute", left: mid.x, top: mid.y, transform: "translate(-50%, -50%)", padding: `${lab * 0.1}px ${lab * 0.35}px`,
              background: theme.ground, borderRadius: lab * 0.3, fontFamily: type.mono, fontSize: lab * 0.8, color: theme.textMuted, whiteSpace: "nowrap",
            }}
          >
            {e.label}
          </div>
        );
      })}
      {nodes.map((n) => {
        const t0 = sched.nodeAt[n.id];
        if (frame < t0) return null;
        const b = box(n);
        const s = mix(0.82, 1, pop.ease(clamp01((frame - t0) / pop.frames)));
        const tone = n.tone ? toneColor(theme, n.tone) : null;
        return (
          <div
            key={n.id}
            style={{
              position: "absolute", left: b.x - b.w / 2, top: b.y - b.h / 2, width: b.w, height: b.h, boxSizing: "border-box",
              borderRadius: lab * 0.55, background: theme.surface, border: `2px solid ${tone ?? theme.hairline}`, boxShadow: shadow(theme, 12),
              transform: `scale(${s})`, opacity: clamp01((frame - t0 + 1) / 3),
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: lab * 0.15, padding: lab * 0.3,
            }}
          >
            <div style={{ fontSize: lab, fontWeight: 600, color: theme.text, whiteSpace: "nowrap" }}>{n.label}</div>
            {n.sub ? <div style={{ fontSize: lab * 0.8, color: theme.textMuted, whiteSpace: "nowrap" }}>{n.sub}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
