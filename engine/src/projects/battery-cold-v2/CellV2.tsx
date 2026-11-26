/**
 * v2 battery cell: a 2.5D cross-section slab (anode | electrolyte | cathode) in soft perspective,
 * living drift, glowing lithium ions with speed-proportional trails, a visible cold event (tint sweep
 * + edge frost), an optional warm state, and a `morph` from the phone's ghost charge bar into the card
 * (the match cut). All colours from the theme.
 */
import React, { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../style/theme";
import { clamp01, mix, rand, wiggle } from "../../lib/motion";
import { shadow, ContactShadow } from "../../components/v2/Environment";

export type CellLayout = { cx: number; cy: number; w: number; h: number };

type Props = {
  layout: CellLayout; // current rect (callers interpolate it for the morph)
  speed: (f: number) => number; // ion speed px/frame
  cold: number; // 0..1 cold sweep across the electrolyte
  frost: number; // 0..1 edge frost
  warm?: number; // 0..1 warm electrolyte (recovery)
  morph?: number; // 0 = ghost charge bar, 1 = full card
  seed?: number;
};

const ION_COUNT = 34;

const travel = (frame: number, speed: (f: number) => number) => {
  let d = 0;
  for (let f = 0; f < frame; f++) d += speed(f);
  return d;
};

export const CellV2: React.FC<Props> = ({ layout, speed, cold, frost, warm = 0, morph = 1, seed = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme } = useStage();
  const id = useId().replace(/:/g, "");
  const { w, h } = layout;
  const electrodeW = w * 0.17;
  const laneX0 = electrodeW, laneX1 = w - electrodeW, laneW = laneX1 - laneX0;
  const d = travel(frame, speed);
  const v = speed(frame);
  const sway = wiggle(frame, { rx: 2.2, ry: 3.0 }, { freq: 0.18, seed: 11 + seed, fps });
  const dark = theme.name === "dark";
  const content = clamp01((morph - 0.35) / 0.5); // electrodes/ions fade in as the bar opens

  const neutral = dark ? "linear-gradient(180deg, #18282F 0%, #121E24 60%, #0E181D 100%)" : "linear-gradient(180deg, #ECE7DD 0%, #E2DBCF 60%, #D8D0C2 100%)";
  const coldCol = dark ? "#0B2240" : "#BFD6EC";
  const warmCol = theme.meaning.energy;
  const anode = dark
    ? "repeating-linear-gradient(180deg, #2A2C31 0 18px, #34373D 18px 22px, #26282C 22px 26px)"
    : "repeating-linear-gradient(180deg, #5C5F66 0 18px, #6E727A 18px 22px, #555860 22px 26px)";
  const cathode = dark
    ? "radial-gradient(circle at 35% 35%, #8A6A4E 0 7px, transparent 8px) 0 0/30px 30px, radial-gradient(circle at 70% 75%, #6E5440 0 6px, transparent 7px) 0 0/30px 30px, #4A3A2E"
    : "radial-gradient(circle at 35% 35%, #B58D69 0 7px, transparent 8px) 0 0/30px 30px, radial-gradient(circle at 70% 75%, #9A7656 0 6px, transparent 7px) 0 0/30px 30px, #7C624C";
  const ion = theme.meaning.energy;
  const iceTint = dark ? "rgba(214,234,252,0.9)" : "rgba(236,246,255,0.95)";
  const sweep = cold * 130; // % position of the cold front, left → right
  const clear = mix(125, 62, clamp01(frost)); // frost stays at the casing edges; ions stay visible
  const radius = mix(h / 2, 30, morph); // starts as the pill-shaped ghost bar

  return (
    <div style={{ position: "absolute", left: layout.cx - w / 2, top: layout.cy - h / 2, width: w, height: h, perspective: 2200 }}>
      {morph > 0.6 ? <ContactShadow x={w / 2} y={h + 46} width={w * 0.9} lift={10} /> : null}
      <div
        style={{
          position: "absolute", inset: 0, borderRadius: radius, overflow: "hidden", transformStyle: "preserve-3d",
          transform: `rotateX(${(14 + sway.rx) * morph}deg) rotateY(${(-10 + sway.ry) * morph}deg)`,
          boxShadow: morph > 0.3 ? shadow(theme, 46 * morph) : undefined,
          border: morph < 1 ? `${mix(4, 1, morph)}px ${morph < 0.5 ? "dashed" : "solid"} ${morph < 0.5 ? theme.meaning.energy : theme.hairline}` : `1px solid ${theme.hairline}`,
          background: morph < 0.5 ? `${theme.meaning.energy}55` : undefined,
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: content }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: electrodeW, background: anode }} />
          <div style={{ position: "absolute", left: laneX0, right: electrodeW, top: 0, bottom: 0, background: neutral }} />
          {/* cold front sweeps left → right, electrolyte turns deep cold */}
          <div style={{ position: "absolute", left: laneX0, right: electrodeW, top: 0, bottom: 0, opacity: 0.85 * clamp01(cold * 1.2),
            background: `linear-gradient(90deg, ${coldCol} 0%, ${coldCol} ${sweep - 20}%, transparent ${sweep}%)` }} />
          {warm > 0 ? <div style={{ position: "absolute", left: laneX0, right: electrodeW, top: 0, bottom: 0, opacity: 0.35 * warm,
            background: `radial-gradient(120% 120% at 50% 50%, ${warmCol}, transparent 80%)` }} /> : null}
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: electrodeW, background: cathode }} />
          <div style={{ position: "absolute", left: laneX0 + laneW / 2 - 2, top: 0, bottom: 0, width: 4, background: dark ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.6)" }} />
          <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <radialGradient id={`ion${id}`}>
                <stop offset="0" stopColor={ion} stopOpacity="1" />
                <stop offset="0.45" stopColor={ion} stopOpacity="0.55" />
                <stop offset="1" stopColor={ion} stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`tr${id}`} x1="0" x2="1">
                <stop offset="0" stopColor={ion} stopOpacity="0" />
                <stop offset="1" stopColor={ion} stopOpacity="0.6" />
              </linearGradient>
            </defs>
            {Array.from({ length: ION_COUNT }, (_, i) => {
              const k = 0.75 + rand(i + 50 + seed) * 0.5;
              const x = laneX0 + ((rand(i + 7 + seed) * laneW + d * k) % laneW);
              const y = Math.max(8, h * 0.07) + rand(i + 90 + seed) * (h - 2 * Math.max(8, h * 0.07)) + Math.sin((frame + i * 17) / 11) * Math.min(5, h * 0.02);
              const trail = Math.min(w * 0.1, v * k * 8);
              const r = Math.min(14, h * 0.05);
              return (
                <g key={i}>
                  {trail > 4 ? <rect x={x - trail} y={y - 2} width={trail} height={4} rx={2} fill={`url(#tr${id})`} /> : null}
                  <circle cx={x} cy={y} r={r} fill={`url(#ion${id})`} />
                  <circle cx={x} cy={y} r={r * 0.32} fill={dark ? "#FFF3D6" : "#FFFFFF"} />
                </g>
              );
            })}
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.22, background: `linear-gradient(180deg, rgba(255,255,255,${dark ? 0.08 : 0.35}), transparent)` }} />
          {frost > 0.01 ? (
            <svg width={w} height={h} style={{ position: "absolute", inset: 0,
              WebkitMaskImage: `radial-gradient(${clear}% ${clear * 0.9}% at 50% 50%, transparent 55%, black 100%)`,
              maskImage: `radial-gradient(${clear}% ${clear * 0.9}% at 50% 50%, transparent 55%, black 100%)` }}>
              <filter id={`fr${id}`} x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.05 0.012" numOctaves={4} seed={7} />
                <feColorMatrix type="matrix" values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 ${3 * frost} ${-0.75 + 0.5 * frost}`} />
              </filter>
              <rect width={w} height={h} filter={`url(#fr${id})`} fill={iceTint} />
            </svg>
          ) : null}
        </div>
      </div>
    </div>
  );
};

/** Voltage readout: label, big mono value (unit half-size, muted), and a full-width trace over a time window. */
export const VoltReadout: React.FC<{ x: number; y: number; width: number; volts: (f: number) => number; danger: boolean; startFrame: number; window: [number, number]; align?: "left" | "center" }> = ({
  x, y, width, volts, danger, startFrame, window, align = "center",
}) => {
  const frame = useCurrentFrame();
  const { theme, type } = useStage();
  if (frame < startFrame) return null;
  const [w0, w1] = window;
  const last = Math.min(frame, w1);
  const pts: string[] = [];
  for (let f = w0; f <= last; f += 1) {
    pts.push(`${(((f - w0) / (w1 - w0)) * width).toFixed(1)},${mix(70, 6, clamp01((volts(f) - 3.3) / 0.65)).toFixed(1)}`);
  }
  const v = volts(frame);
  const col = danger ? theme.meaning.danger : theme.text;
  return (
    <div style={{ position: "absolute", left: x, top: y, width, textAlign: align, fontFamily: type.text }}>
      <div style={{ fontSize: 28, color: theme.textMuted, fontWeight: 500 }}>Cell voltage</div>
      <div style={{ fontFamily: type.mono, fontSize: 96, fontWeight: 600, color: col, fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>
        {v.toFixed(2)}<span style={{ fontSize: 48, color: theme.textMuted, marginLeft: 10 }}>V</span>
      </div>
      <svg width={width} height={76} style={{ marginTop: 12, overflow: "visible" }}>
        <line x1={0} y1={74} x2={width} y2={74} stroke={theme.hairline} strokeWidth={1} />
        <polyline points={pts.join(" ")} fill="none" stroke={col} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};
