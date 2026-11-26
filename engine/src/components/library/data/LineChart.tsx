/**
 * LineChart: a monotone-smooth line draws left→right led by a dot; optional area fill under it.
 * Follow mode: a camera that keeps the tip framed (zoomed in), then optionally pulls back to show the
 * whole chart. The camera maths is exported (lineChartLayout / lineTipAt / lineFollowTransform) so a
 * parent can apply the same transform to a larger group (titles, annotations) and pass no `follow`.
 */
import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, mix, progress, type Ease } from "../../../lib/motion";
import { alpha, formatNumber, labelPx, polyD, safeSize, toneColor, type NumberFormat, type SeriesTone } from "./util";

export type LineFollow = {
  /** zoom while following (default 2.2) */
  zoom?: number;
  /** where the tip sits in the viewport, as fractions (default [0.62, 0.5]) */
  anchor?: [number, number];
  /** frame the camera pulls back to the full chart (omit to stay on the tip) */
  until?: number;
  /** frames of camera lag smoothing on the tip (default 8) */
  smooth?: number;
};

export type LineChartProps = {
  values: number[];
  /** frame the line starts drawing */
  at: number;
  /** frames to draw the whole line (default 60) */
  drawDur?: number;
  ease?: Ease;
  width?: number;
  height?: number;
  /** y-axis range (default: data range with headroom) */
  min?: number;
  max?: number;
  tone?: SeriesTone;
  area?: boolean;
  /** number of horizontal hairline gridlines (default 3) */
  gridLines?: number;
  /** labels under points (sparse arrays fine: empty strings are skipped) */
  xLabels?: string[];
  /** show the value at the tip (counts with the line) */
  tipLabel?: boolean;
  format?: NumberFormat;
  follow?: LineFollow;
};

type Pt = { x: number; y: number };

/** Plot geometry for a LineChart of a given size. Pure; shared by the chart and the follow camera. */
export const lineChartLayout = (values: number[], W: number, H: number, opts: { min?: number; max?: number; padLeft?: number; padRight?: number; padBottom?: number; padTop?: number } = {}) => {
  const lo = opts.min ?? Math.min(...values);
  const hi = opts.max ?? Math.max(...values);
  const span = hi - lo || 1;
  const y0 = opts.padTop ?? 0, y1 = H - (opts.padBottom ?? 0);
  const x0 = opts.padLeft ?? 0, x1 = W - (opts.padRight ?? 0);
  const n = values.length;
  const xOf = (i: number) => x0 + ((x1 - x0) * i) / Math.max(1, n - 1);
  const yOf = (v: number) => y1 - ((v - lo) / span) * (y1 - y0);
  // Fritsch–Carlson monotone tangents (no overshoot between points)
  const d = values.slice(1).map((v, i) => v - values[i]);
  const m = values.map((_, i) => (i === 0 ? d[0] ?? 0 : i === n - 1 ? d[n - 2] ?? 0 : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  /** value at continuous index u ∈ [0, n-1] */
  const valueAt = (u: number) => {
    const i = Math.min(n - 2, Math.max(0, Math.floor(u)));
    const t = clamp01(u - i), t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * values[i] + (t3 - 2 * t2 + t) * m[i] + (-2 * t3 + 3 * t2) * values[i + 1] + (t3 - t2) * m[i + 1];
  };
  const pointAt = (u: number): Pt => ({ x: xOf(u), y: yOf(n < 2 ? values[0] : valueAt(u)) });
  return { n, x0, x1, y0, y1, xOf, yOf, valueAt, pointAt };
};
export type LineLayout = ReturnType<typeof lineChartLayout>;

/** Index-space progress of the tip at `frame` (0 … n-1). */
export const lineTipU = (frame: number, at: number, drawDur: number, ease: Ease, layout: LineLayout) =>
  progress(frame, at, drawDur, ease) * (layout.n - 1);

/** Tip point (chart px) at `frame`. */
export const lineTipAt = (frame: number, at: number, drawDur: number, ease: Ease, layout: LineLayout) =>
  layout.pointAt(lineTipU(frame, at, drawDur, ease, layout));

/**
 * Camera that keeps the tip framed: `transform` is a CSS transform (origin 0 0); z/x/y are its parts. Eases in over 18 frames from `at`, eases back to
 * identity from `follow.until`. Camera lag = mean tip over the last `smooth` frames (frame-pure).
 */
export const lineFollowTransform = (frame: number, at: number, drawDur: number, ease: Ease, layout: LineLayout, W: number, H: number, follow: LineFollow) => {
  const zoom = follow.zoom ?? 2.2;
  const [ax, ay] = follow.anchor ?? [0.62, 0.5];
  const smooth = Math.max(1, follow.smooth ?? 8);
  let sx = 0, sy = 0;
  for (let k = 0; k < smooth; k++) {
    const p = lineTipAt(frame - k, at, drawDur, ease, layout);
    sx += p.x; sy += p.y;
  }
  const tip = { x: sx / smooth, y: sy / smooth };
  const kIn = progress(frame, at - 6, 18, C.heavy);
  const kOut = follow.until === undefined ? 0 : progress(frame, follow.until, 30, C.heavy);
  const k = kIn * (1 - kOut);
  const z = mix(1, zoom, k);
  const tx = Math.max(W - W * z, Math.min(0, ax * W - tip.x * z));
  const ty = Math.max(H - H * z, Math.min(0, ay * H - tip.y * z));
  return { z, x: tx * k, y: ty * k, transform: `translate(${(tx * k).toFixed(2)}px, ${(ty * k).toFixed(2)}px) scale(${z.toFixed(4)})` };
};

/** Line chart with a drawing tip; see LineFollow for the camera mode. */
export const LineChart: React.FC<LineChartProps> = ({
  values, at, drawDur = 60, ease = C.drift, width, height, min, max, tone = "brand", area = false, gridLines = 3, xLabels,
  tipLabel = true, format = {}, follow,
}) => {
  const frame = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const id = useId().replace(/:/g, "");
  const safe = safeSize(aspect);
  const W = width ?? safe.w;
  const H = height ?? safe.h * 0.55;
  const lab = labelPx(aspect);
  const valPx = Math.round(lab * 1.1);
  const lo = min ?? Math.min(...values), hi = max ?? Math.max(...values);
  const head = (hi - lo) * 0.12;
  const stroke = Math.max(3, 5 * aspect.unit);
  const layout = lineChartLayout(values, W, H, {
    min: min ?? lo - head, max: max ?? hi + head, padRight: tipLabel ? valPx * 3.6 : stroke * 4, padLeft: xLabels ? lab * 1.2 : stroke * 4,
    padBottom: xLabels ? lab * 2 : 0, padTop: valPx * 1.2,
  });
  const color = toneColor(theme, tone);

  const u = lineTipU(frame, at, drawDur, ease, layout);
  const pts: Pt[] = [];
  const S = 24; // samples per segment
  for (let s = 0; s <= (layout.n - 1) * S; s++) {
    const us = s / S;
    if (us >= u) break;
    pts.push(layout.pointAt(us));
  }
  const tip = layout.pointAt(u);
  pts.push(tip);
  const started = frame >= at;
  const d = polyD(pts);
  const areaD = `${d} L${tip.x.toFixed(2)} ${layout.y1} L${layout.x0} ${layout.y1} Z`;
  const cam = follow ? lineFollowTransform(frame, at, drawDur, ease, layout, W, H, follow) : undefined;
  const transform = cam?.transform;
  const tipValue = layout.valueAt(u);
  // follow mode scales the content; keep strokes and labels legible by counter-scaling them
  const z = cam?.z ?? 1;

  return (
    <div style={{ position: "relative", width: W, height: H, overflow: follow ? "hidden" : "visible", fontFamily: type.text }}>
      <div style={{ position: "absolute", inset: 0, transform, transformOrigin: "0 0" }}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id={`a${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity={theme.name === "dark" ? 0.3 : 0.2} />
              <stop offset="1" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          {Array.from({ length: gridLines }, (_, g) => {
            const y = mix(layout.y0, layout.y1, g / Math.max(1, gridLines - 1));
            return <line key={g} x1={0} x2={W} y1={y} y2={y} stroke={theme.hairline} strokeWidth={2 / z} />;
          })}
          {started && area ? <path d={areaD} fill={`url(#a${id})`} /> : null}
          {started ? <path d={d} fill="none" stroke={color} strokeWidth={stroke / z} strokeLinecap="round" strokeLinejoin="round" /> : null}
          {started ? (
            <>
              <circle cx={tip.x} cy={tip.y} r={(stroke * 3.2) / z} fill={alpha(color, 0.22)} />
              <circle cx={tip.x} cy={tip.y} r={(stroke * 1.5) / z} fill={color} stroke={theme.ground} strokeWidth={(stroke * 0.6) / z} />
            </>
          ) : null}
        </svg>
        {xLabels?.map((l, i) =>
          l ? (
            <div
              key={i}
              style={{
                position: "absolute", left: layout.xOf(i) - 200, width: 400, top: layout.y1 + lab * 0.6, textAlign: "center",
                fontSize: lab / z, color: theme.textMuted, whiteSpace: "nowrap", transformOrigin: "50% 0",
              }}
            >
              {l}
            </div>
          ) : null,
        )}
        {started && tipLabel ? (
          <div
            style={{
              position: "absolute", left: tip.x + (stroke * 4) / z, top: tip.y - (valPx * 1.5) / z, fontFamily: type.mono, fontWeight: 600,
              fontSize: valPx / z, color: theme.text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap",
            }}
          >
            {format.prefix ? <span style={{ color: theme.textMuted, fontSize: (valPx * 0.6) / z }}>{format.prefix}</span> : null}
            {formatNumber(tipValue, format)}
            {format.suffix ? <span style={{ color: theme.textMuted, fontSize: (valPx * 0.6) / z }}>{format.suffix}</span> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};
