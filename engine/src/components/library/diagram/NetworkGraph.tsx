/**
 * NetworkGraph: nodes ripple in outward from the first node, each edge draws once both ends exist,
 * and timed pulses travel edges as small comets. When a pulse lands, the target node flashes its
 * meaning colour and throws one ring. Use for hub-and-spoke, packet flow, signal chains.
 */
import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, dur, mix, progress, react, spring } from "../../../lib/motion";
import { labelPx, safeSize, toneColor, type SeriesTone } from "../data/util";

export type NetNode = { id: string; x: number; y: number; label?: string; tone?: SeriesTone; /** radius scale (default 1) */ size?: number };

export type NetPulse = {
  /** edge as [fromId, toId]; travels from → to */
  edge: [string, string];
  at: number;
  tone?: SeriesTone;
  /** travel frames (default from edge length) */
  dur?: number;
};

export type NetworkGraphProps = {
  nodes: NetNode[];
  edges: [string, string][];
  pulses?: NetPulse[];
  /** frame the first node appears */
  at: number;
  width?: number;
  height?: number;
  /** stagger scale for the node ripple (default 1.2) */
  stagger?: number;
  /** base node radius px (default 16 × unit) */
  radius?: number;
};

/** Node + edge network with travelling pulses. */
export const NetworkGraph: React.FC<NetworkGraphProps> = ({ nodes, edges, pulses = [], at, width, height, stagger = 1.2, radius }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const uid = useId().replace(/:/g, "");
  const safe = safeSize(aspect);
  const W = width ?? safe.w;
  const H = height ?? safe.h * 0.7;
  const lab = labelPx(aspect);
  const R0 = radius ?? 16 * aspect.unit;
  const pos = Object.fromEntries(nodes.map((n) => [n.id, { x: n.x * W, y: n.y * H, n }]));
  // ripple order: by distance from the first node
  const origin = pos[nodes[0].id];
  const order = [...nodes].sort((a, b) => Math.hypot(pos[a.id].x - origin.x, pos[a.id].y - origin.y) - Math.hypot(pos[b.id].x - origin.x, pos[b.id].y - origin.y));
  const T = Object.fromEntries(order.map((n, i) => [n.id, at + react(i, stagger, fps)]));
  const pop = spring({ response: 0.38, damping: 0.78 }, fps);
  const stroke = Math.max(2, 3 * aspect.unit);

  const lenOf = (a: string, b: string) => Math.hypot(pos[b].x - pos[a].x, pos[b].y - pos[a].y);
  // arrival flash per node: strongest recent pulse landing there
  const flash: Record<string, { k: number; tone?: SeriesTone; ring: number }> = {};
  for (const p of pulses) {
    const [a, b] = p.edge;
    if (!pos[a] || !pos[b]) continue;
    const d = p.dur ?? dur(lenOf(a, b), 0.7, fps);
    const since = frame - (p.at + d);
    if (since < 0) continue;
    const k = Math.exp(-since / 9);
    if (!flash[b] || k > flash[b].k) flash[b] = { k, tone: p.tone, ring: since };
  }

  return (
    <div style={{ position: "relative", width: W, height: H, fontFamily: type.text }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {edges.map(([a, b], i) => {
          if (!pos[a] || !pos[b]) return null;
          const start = Math.max(T[a], T[b]) + 4;
          if (frame < start) return null;
          const p = progress(frame, start, dur(lenOf(a, b), 0.7, fps), C.land);
          const A = pos[a], B = pos[b];
          return <line key={i} x1={A.x} y1={A.y} x2={mix(A.x, B.x, p)} y2={mix(A.y, B.y, p)} stroke={theme.textFaint} strokeWidth={stroke} strokeLinecap="round" />;
        })}
        {pulses.map((p, i) => {
          const [a, b] = p.edge;
          if (!pos[a] || !pos[b]) return null;
          const d = p.dur ?? dur(lenOf(a, b), 0.7, fps);
          if (frame < p.at || frame > p.at + d) return null;
          const A = pos[a], B = pos[b];
          const color = toneColor(theme, p.tone ?? "brand");
          // comet: a gradient tail (≈6 frames of travel) behind a solid head
          const th = progress(frame, p.at, d, C.drift);
          const tt = progress(frame - 6, p.at, d, C.drift);
          const H = { x: mix(A.x, B.x, th), y: mix(A.y, B.y, th) }, Tl = { x: mix(A.x, B.x, tt), y: mix(A.y, B.y, tt) };
          const gid = `pc${uid}${i}`;
          return (
            <g key={i}>
              <defs>
                <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={Tl.x} y1={Tl.y} x2={H.x} y2={H.y}>
                  <stop offset="0" stopColor={color} stopOpacity={0} />
                  <stop offset="1" stopColor={color} stopOpacity={0.9} />
                </linearGradient>
              </defs>
              {Math.hypot(H.x - Tl.x, H.y - Tl.y) > 1 ? <line x1={Tl.x} y1={Tl.y} x2={H.x} y2={H.y} stroke={`url(#${gid})`} strokeWidth={R0 * 0.7} strokeLinecap="round" /> : null}
              <circle cx={H.x} cy={H.y} r={R0 * 0.55} fill={color} />
            </g>
          );
        })}
        {nodes.map((n) => {
          const t0 = T[n.id];
          if (frame < t0) return null;
          const { x, y } = pos[n.id];
          const r = R0 * (n.size ?? 1) * mix(0.4, 1, pop.ease(clamp01((frame - t0) / pop.frames)));
          const fl = flash[n.id];
          const base = n.tone ? toneColor(theme, n.tone) : theme.textMuted;
          const hot = fl ? toneColor(theme, fl.tone ?? "brand") : base;
          return (
            <g key={n.id}>
              {fl && fl.ring < 20 ? (
                <circle cx={x} cy={y} r={r * mix(1, 2.8, progress(fl.ring, 0, 20, C.land))} fill="none" stroke={hot} strokeWidth={stroke}
                  opacity={1 - fl.ring / 20} />
              ) : null}
              <circle cx={x} cy={y} r={r + stroke * 1.5} fill={theme.ground} />
              <circle cx={x} cy={y} r={r} fill={base} />
              {fl ? <circle cx={x} cy={y} r={r} fill={hot} opacity={fl.k} /> : null}
            </g>
          );
        })}
      </svg>
      {nodes.map((n) =>
        n.label && frame >= T[n.id] + 4 ? (
          <div
            key={n.id}
            style={{
              position: "absolute", left: pos[n.id].x - 200, width: 400, top: pos[n.id].y + R0 * (n.size ?? 1) + lab * 0.4, textAlign: "center",
              fontSize: lab * 0.85, color: flash[n.id] && flash[n.id].k > 0.3 ? theme.text : theme.textMuted, whiteSpace: "nowrap",
              textShadow: `0 0 ${lab * 0.3}px ${theme.ground}, 0 0 ${lab * 0.15}px ${theme.ground}, 0 0 2px ${theme.ground}`,
            }}
          >
            {n.label}
          </div>
        ) : null,
      )}
    </div>
  );
};
