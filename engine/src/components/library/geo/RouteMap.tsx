/**
 * RouteMap: a self-contained vector map (no tiles, no network). Land comes in as polygon rings
 * (GeoJSON-like [x, y][] arrays) and/or outline path strings in the same coordinates. Pins pop as the
 * route reaches them; each leg draws as a gentle arc led by a travelling dot.
 *
 * coords "geo": x = longitude, y = latitude (y up), equirectangular with cos(mid-latitude) correction.
 * coords "plain": x/y already in a y-down drawing space (e.g. an SVG you traced).
 * The projection is affine, so outline paths are drawn inside one SVG transform, untouched.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, dur, mix, progress, spring, type Ease } from "../../../lib/motion";
import { alongPolyline, labelPx, polyD, safeSize, sampleQuad, toneColor, type SeriesTone } from "../data/util";

export type MapPin = { id: string; x: number; y: number; label?: string; /** label side (default "right") */ side?: "left" | "right" | "above" | "below" };

export type RouteMapProps = {
  /** land polygons: rings of [x, y] in source coordinates */
  land?: [number, number][][];
  /** extra outline paths (SVG d) in source coordinates */
  outlines?: string[];
  coords?: "geo" | "plain";
  /** source-coordinate bounds to frame [x0, y0, x1, y1] (default: land + pins) */
  bounds?: [number, number, number, number];
  pins: MapPin[];
  /** pin ids in travel order */
  route: string[];
  /** frame the map appears */
  at: number;
  /** frame the first leg starts (default at + 14) */
  routeAt?: number;
  /** frames per leg (default from leg length) */
  legDur?: number;
  /** hold between legs (default 6) */
  legPause?: number;
  /** arc bulge as a share of leg length (default 0.18; 0 = straight) */
  bulge?: number;
  ease?: Ease;
  tone?: SeriesTone;
  /** graticule spacing in source units (geo only; default none) */
  graticule?: number;
  width?: number;
  height?: number;
};

/** Affine projection fitted to a box. Returns a point mapper and the matching SVG matrix. */
export const fitProjection = (bounds: [number, number, number, number], W: number, H: number, coords: "geo" | "plain", pad: number) => {
  const [x0, y0, x1, y1] = bounds;
  const c = coords === "geo" ? Math.cos((((y0 + y1) / 2) * Math.PI) / 180) : 1;
  const bw = (x1 - x0) * c, bh = y1 - y0;
  const k = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh);
  const ox = (W - bw * k) / 2, oy = (H - bh * k) / 2;
  const geo = coords === "geo";
  const map = (x: number, y: number) => ({ x: ox + (x - x0) * k * c, y: geo ? oy + (y1 - y) * k : oy + (y - y0) * k });
  const matrix = geo ? `matrix(${k * c} 0 0 ${-k} ${ox - x0 * k * c} ${oy + y1 * k})` : `matrix(${k} 0 0 ${k} ${ox - x0 * k} ${oy - y0 * k})`;
  return { map, matrix, k };
};

/** Animated route between pins over a vector map. */
export const RouteMap: React.FC<RouteMapProps> = ({
  land = [], outlines = [], coords = "geo", bounds, pins, route, at, routeAt, legDur, legPause = 6, bulge = 0.18, ease = C.heavy,
  tone = "brand", graticule, width, height,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const safe = safeSize(aspect);
  const W = width ?? safe.w;
  const H = height ?? safe.h * 0.8;
  const lab = labelPx(aspect);
  const color = toneColor(theme, tone);
  const stroke = Math.max(3, 4 * aspect.unit);

  const all = [...land.flat(), ...pins.map((p) => [p.x, p.y] as [number, number])];
  const bb: [number, number, number, number] = bounds ?? [
    Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[0])), Math.max(...all.map((p) => p[1])),
  ];
  const proj = fitProjection(bb, W, H, coords, lab * 1.5);
  const byId = Object.fromEntries(pins.map((p) => [p.id, { ...p, ...proj.map(p.x, p.y) }]));

  // legs: sampled arcs + timing
  const r0 = routeAt ?? at + 14;
  let tCursor = r0;
  const legs = route.slice(1).map((id, i) => {
    const a = byId[route[i]], b = byId[id];
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    // bulge perpendicular, always bowing upward-ish (consistent flight arcs)
    let nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
    if (ny > 0) { nx = -nx; ny = -ny; }
    const pts = sampleQuad(a, { x: mx + nx * len * bulge, y: my + ny * len * bulge }, b, 64);
    const d = legDur ?? dur(len, 1.1, fps);
    const leg = { pts, start: tCursor, dur: d, to: id };
    tCursor += d + legPause;
    return leg;
  });
  const reachAt: Record<string, number> = { [route[0]]: r0 - 6 };
  legs.forEach((l) => (reachAt[l.to] = reachAt[l.to] ?? l.start + l.dur));
  const pop = spring({ response: 0.38, damping: 0.72 }, fps);
  const mapIn = progress(frame, at, 24, C.land);

  // travelling dot: on the active leg, else resting at the last reached pin
  let dot: { x: number; y: number } | null = null;
  for (const l of legs) {
    if (frame >= l.start) {
      const p = progress(frame, l.start, l.dur, ease);
      dot = alongPolyline(l.pts, p);
    }
  }
  if (!dot && frame >= reachAt[route[0]]) dot = byId[route[0]];

  const grat: React.ReactNode[] = [];
  if (graticule && coords === "geo") {
    for (let x = Math.ceil(bb[0] / graticule) * graticule; x <= bb[2]; x += graticule) {
      const a = proj.map(x, bb[1]), b = proj.map(x, bb[3]);
      grat.push(<line key={`gx${x}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={theme.hairline} strokeWidth={1.5} />);
    }
    for (let y = Math.ceil(bb[1] / graticule) * graticule; y <= bb[3]; y += graticule) {
      const a = proj.map(bb[0], y), b = proj.map(bb[2], y);
      grat.push(<line key={`gy${y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={theme.hairline} strokeWidth={1.5} />);
    }
  }

  if (frame < at) return <div style={{ width: W, height: H }} />;
  return (
    <div style={{ position: "relative", width: W, height: H, fontFamily: type.text }}>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", transform: `scale(${mix(1.04, 1, mapIn)})`, transformOrigin: "50% 50%" }}>
        {grat}
        <g transform={proj.matrix}>
          {land.map((ring, i) => (
            <path key={i} d={`${ring.map((p, j) => `${j ? "L" : "M"}${p[0]} ${p[1]}`).join(" ")} Z`} fill={theme.surface} stroke={theme.textFaint}
              strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          ))}
          {outlines.map((d, i) => (
            <path key={`o${i}`} d={d} fill={theme.surface} stroke={theme.textFaint} strokeWidth={1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          ))}
        </g>
        {legs.map((l, i) => {
          if (frame < l.start) return null;
          const p = progress(frame, l.start, l.dur, ease);
          const n = Math.max(1, Math.floor(p * (l.pts.length - 1)));
          const pts = [...l.pts.slice(0, n), alongPolyline(l.pts, p)];
          return <path key={i} d={polyD(pts)} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${stroke * 0.1} ${stroke * 2.4}`} />;
        })}
        {route.map((id) => {
          const t0 = reachAt[id];
          if (t0 === undefined || frame < t0) return null;
          const p = byId[id];
          const s = pop.ease(clamp01((frame - t0) / pop.frames));
          const ring = frame - t0;
          return (
            <g key={id}>
              {ring < 22 ? <circle cx={p.x} cy={p.y} r={lab * mix(0.4, 1.4, progress(ring, 0, 22, C.land))} fill="none" stroke={color} strokeWidth={2} opacity={1 - ring / 22} /> : null}
              <circle cx={p.x} cy={p.y} r={lab * 0.42 * s} fill={theme.ground} />
              <circle cx={p.x} cy={p.y} r={lab * 0.28 * s} fill={color} />
            </g>
          );
        })}
        {pins.filter((p) => !route.includes(p.id)).map((p) => {
          const q = byId[p.id];
          return <circle key={p.id} cx={q.x} cy={q.y} r={lab * 0.18} fill={theme.textMuted} />;
        })}
        {dot ? (
          <>
            <circle cx={dot.x} cy={dot.y} r={lab * 0.55} fill={color} opacity={0.22} />
            <circle cx={dot.x} cy={dot.y} r={lab * 0.3} fill={color} stroke={theme.ground} strokeWidth={stroke * 0.6} />
          </>
        ) : null}
      </svg>
      {pins.map((p) => {
        const q = byId[p.id];
        const t0 = reachAt[p.id] ?? at;
        if (!p.label || frame < t0 + 3) return null;
        const side = p.side ?? "right";
        const off = lab * 0.9;
        const pos: React.CSSProperties =
          side === "right" ? { left: q.x + off, top: q.y, transform: "translateY(-50%)" }
          : side === "left" ? { left: q.x - off, top: q.y, transform: "translate(-100%, -50%)" }
          : side === "above" ? { left: q.x, top: q.y - off, transform: "translate(-50%, -100%)" }
          : { left: q.x, top: q.y + off, transform: "translate(-50%, 0)" };
        const onRoute = route.includes(p.id);
        return (
          <div key={p.id} style={{ position: "absolute", ...pos, fontSize: lab * 0.9, fontWeight: onRoute ? 600 : 400, color: onRoute ? theme.text : theme.textMuted, whiteSpace: "nowrap" }}>
            {p.label}
          </div>
        );
      })}
    </div>
  );
};
