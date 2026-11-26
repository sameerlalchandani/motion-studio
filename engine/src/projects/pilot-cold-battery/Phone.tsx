/** Hero object for the pilot: a redrawn phone showing a battery readout, with a frost layer. */
import React from "react";
import { COLOR, FONT } from "../../style/tokens";
import { rand } from "../../lib/anim";

export const PHONE = { cx: 540, cy: 960, w: 400, h: 820, r: 68 };

type Props = { percent: number; color: string; frost: number; sheen?: number };

const FrostLayer: React.FC<{ amount: number }> = ({ amount }) => {
  if (amount <= 0.01) return null;
  const flakes = Array.from({ length: 70 }, (_, i) => ({
    x: rand(i + 1) * PHONE.w, y: rand(i + 101) * PHONE.h, r: 2 + rand(i + 201) * 7, o: 0.25 + rand(i + 301) * 0.5,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: PHONE.r, overflow: "hidden", opacity: amount }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 120% 90% at 50% 50%, rgba(170,205,235,0.05) 35%, rgba(190,220,245,0.55) 100%)" }} />
      <svg width={PHONE.w} height={PHONE.h} style={{ position: "absolute", inset: 0 }}>
        {flakes.map((f, i) => (
          <circle key={i} cx={f.x} cy={f.y} r={f.r} fill="#DCEBF7" opacity={f.o * (Math.abs(f.y / PHONE.h - 0.5) + Math.abs(f.x / PHONE.w - 0.5))} />
        ))}
      </svg>
    </div>
  );
};

export const Phone: React.FC<Props> = ({ percent, color, frost, sheen = -1 }) => {
  const level = Math.max(0, Math.min(1, percent / 100));
  return (
    <div style={{ position: "absolute", left: PHONE.cx - PHONE.w / 2, top: PHONE.cy - PHONE.h / 2, width: PHONE.w, height: PHONE.h }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: PHONE.r, background: "linear-gradient(160deg, #2A2A2C, #141416 55%, #222224)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)" }} />
      <div style={{ position: "absolute", inset: 14, borderRadius: PHONE.r - 14, background: "#050506", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "50%", top: 22, width: 118, height: 34, marginLeft: -59, borderRadius: 20, background: "#000" }} />
        {/* battery glyph */}
        <div style={{ position: "absolute", left: 96, top: 250, width: 180, height: 86, borderRadius: 20, border: "5px solid #8A8A8E", boxSizing: "border-box", padding: 7 }}>
          <div style={{ width: `${level * 100}%`, height: "100%", borderRadius: 10, background: color }} />
        </div>
        <div style={{ position: "absolute", left: 282, top: 278, width: 12, height: 30, borderRadius: "0 6px 6px 0", background: "#8A8A8E" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONT.sans, fontWeight: 800, fontSize: 150, color, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
          {Math.round(percent)}
          <span style={{ fontSize: 70, color: COLOR.footnote, fontWeight: 700 }}>%</span>
        </div>
        {sheen >= 0 && sheen <= 1 ? (
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${sheen * 140 - 40}%, rgba(255,255,255,0.22) ${sheen * 140 - 25}%, transparent ${sheen * 140 - 10}%)` }} />
        ) : null}
      </div>
      <FrostLayer amount={frost} />
    </div>
  );
};
