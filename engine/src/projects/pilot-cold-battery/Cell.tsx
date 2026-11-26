/** Battery cell cross-section: anode | electrolyte with drifting lithium ions | cathode, frost tint, voltage readout. */
import React from "react";
import { COLOR, FONT } from "../../style/tokens";
import { rand } from "../../lib/anim";

export const CELL = { x: 110, y: 700, w: 860, h: 520 };
const ELECTRODE_W = 150;
const LANE = { x0: CELL.x + ELECTRODE_W, x1: CELL.x + CELL.w - ELECTRODE_W };
const ION_COUNT = 30;

/** Ion travel distance (px) accumulated up to `frame`, given a speed curve (px per frame). */
const travel = (frame: number, speed: (f: number) => number) => {
  let d = 0;
  for (let f = 0; f < frame; f++) d += speed(f);
  return d;
};

type Props = { frame: number; speed: (f: number) => number; frost: number; volts: number; voltColor: string; ionOpacity?: number };

export const Cell: React.FC<Props> = ({ frame, speed, frost, volts, voltColor, ionOpacity = 1 }) => {
  const d = travel(frame, speed);
  const laneW = LANE.x1 - LANE.x0;
  const gold = COLOR.gold[1];
  return (
    <>
      <div style={{ position: "absolute", left: CELL.x, top: CELL.y, width: CELL.w, height: CELL.h, borderRadius: 28, overflow: "hidden", border: "3px solid #3A3A3D", background: "#0B1622" }}>
        {/* electrolyte */}
        <div style={{ position: "absolute", left: ELECTRODE_W, right: ELECTRODE_W, top: 0, bottom: 0, background: "linear-gradient(180deg, #0E2236, #0A1A2A)" }} />
        {/* anode: graphite layers */}
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: ELECTRODE_W, background: "repeating-linear-gradient(180deg, #2E2E31 0 22px, #3B3B3F 22px 30px)" }} />
        {/* cathode: oxide grains */}
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: ELECTRODE_W, background: "radial-gradient(circle at 30% 30%, #5A4636 0 9px, transparent 10px) 0 0/34px 34px, #3E3128" }} />
        {/* ions */}
        <svg width={CELL.w} height={CELL.h} style={{ position: "absolute", inset: 0, opacity: ionOpacity }}>
          {Array.from({ length: ION_COUNT }, (_, i) => {
            const off = rand(i + 7) * laneW;
            const x = ELECTRODE_W + ((off + d * (0.8 + rand(i + 50) * 0.4)) % laneW);
            const y = 40 + rand(i + 90) * (CELL.h - 80) + Math.sin((frame + i * 13) / 9) * 6;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={15} fill={gold} opacity={0.18} />
                <circle cx={x} cy={y} r={8} fill={gold} />
              </g>
            );
          })}
        </svg>
        {/* cold tint */}
        <div style={{ position: "absolute", inset: 0, opacity: frost, background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(160,200,235,0.10), rgba(200,228,250,0.45))" }} />
      </div>
      {/* voltage readout (mono, machine-true value) */}
      <div style={{ position: "absolute", left: CELL.x, width: CELL.w, top: CELL.y + CELL.h + 36, textAlign: "right", fontFamily: FONT.mono, fontWeight: 700, fontSize: 64, color: voltColor, fontVariantNumeric: "tabular-nums" }}>
        {volts.toFixed(2)} V
      </div>
    </>
  );
};
