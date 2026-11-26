/**
 * The Broad Street pump as an original ink drawing (generic cast-iron street pump, not a likeness of
 * the memorial or any photo). viewBox 200 × 300; the handle pivots at (124, 98).
 * Colours from the theme only: body = raised surface with ink line, water = cold, handle accent = cold.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../style/theme";
import { C, clamp01, mix, progress } from "../../lib/motion";
import { alpha } from "../../components/library/data/util";

export const PUMP_VB = { w: 200, h: 300 };

type Props = {
  /** 0..1 handle outlined in the water colour ("its handle") */
  handleTint: number;
  /** frame the handle is lifted away (anticipation then exit) */
  removeAt: number;
  /** frame water starts dripping from the spout; drips stop spawning at removeAt */
  dripFrom: number;
};

const PIVOT = { x: 124, y: 98 };

export const PumpDrawing: React.FC<Props> = ({ handleTint, removeAt, dripFrom }) => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const ink = theme.text;
  const body = theme.surfaceRaised;
  const water = theme.meaning.cold;
  const sw = 3.2;

  // handle: small downward wind-up (anticipation), then it is lifted up and away (accelerating exit)
  // (anticipation starts 8 f before the word so the lift lands on "removed")
  const wind = progress(f, removeAt - 8, 6, C.wind) * (1 - progress(f, removeAt - 2, 4, C.linear));
  const lift = progress(f, removeAt - 2, 15, C.leave);
  const rot = mix(0, 7, wind) + mix(0, -38, lift);
  const ty = mix(0, -520, lift);
  const tx = mix(0, 90, lift);
  const handleStroke = handleTint > 0 ? water : ink;

  // drips: one every 26 frames from the spout, frame-pure; none spawn after the handle is gone
  const drips: React.ReactNode[] = [];
  for (let s = dripFrom; s < removeAt; s += 26) {
    const age = f - s;
    if (age < 0 || age > 22) continue;
    const p = clamp01(age / 22);
    drips.push(<ellipse key={s} cx={38} cy={mix(186, 262, C.leave(p))} rx={3.4} ry={mix(3.4, 5.2, p)} fill={water} opacity={1 - p * 0.6} />);
  }

  return (
    <svg viewBox={`0 0 ${PUMP_VB.w} ${PUMP_VB.h}`} width="100%" height="100%" style={{ overflow: "visible" }}>
      {/* plinth */}
      <rect x={54} y={268} width={92} height={22} rx={4} fill={body} stroke={ink} strokeWidth={sw} />
      {/* column */}
      <rect x={74} y={82} width={52} height={190} rx={12} fill={body} stroke={ink} strokeWidth={sw} />
      <line x1={86} y1={96} x2={86} y2={258} stroke={theme.hairline} strokeWidth={5} strokeLinecap="round" />
      {/* collars */}
      <rect x={68} y={120} width={64} height={11} rx={3} fill={body} stroke={ink} strokeWidth={sw} />
      <rect x={68} y={232} width={64} height={11} rx={3} fill={body} stroke={ink} strokeWidth={sw} />
      {/* cap + finial */}
      <path d="M68 84 Q100 34 132 84 Z" fill={body} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      <circle cx={100} cy={46} r={7} fill={body} stroke={ink} strokeWidth={sw} />
      {/* spout */}
      <path d="M76 158 L48 158 Q38 158 38 168 L38 178" fill="none" stroke={ink} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M76 158 L48 158 Q38 158 38 168 L38 178" fill="none" stroke={body} strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" />
      {drips}
      {/* handle (pivot boss stays on the column) */}
      <g transform={`translate(${tx} ${ty}) rotate(${rot} ${PIVOT.x} ${PIVOT.y})`}>
        {handleTint > 0 ? (
          <path d="M120 98 Q176 88 182 138 L190 176" fill="none" stroke={alpha(water, 0.28 * handleTint)} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        ) : null}
        <path d="M120 98 Q176 88 182 138 L190 176" fill="none" stroke={handleStroke} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={190} cy={180} r={8} fill={body} stroke={handleStroke} strokeWidth={sw} />
      </g>
      <circle cx={PIVOT.x} cy={PIVOT.y} r={7.5} fill={body} stroke={ink} strokeWidth={sw} />
    </svg>
  );
};
