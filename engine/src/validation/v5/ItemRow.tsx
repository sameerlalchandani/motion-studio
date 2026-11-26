/**
 * ItemRow: the signature move. A printed receipt line lifts off the photo, travels on an arc and
 * lands as a tappable app row (TRN-SHARED-OBJECT-MATCH via carryRect). On the way the paper becomes
 * the app surface, the Portuguese mono print becomes the translated sans name, and the price stays
 * mono the whole way (the number is the thing that must not change). After landing the same element
 * IS the row: selection, assignment line and price live here, so there is no hand-off frame.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { THEMES, useStage } from "../../style/theme";
import { carryRect, type Rect } from "../../components/library/transitions";
import { alpha } from "../../components/library/data";
import { shadow } from "../../components/v2/Environment";
import { C, clamp01, mix, progress } from "../../lib/motion";
import { ITEMS, eur, rowSub, F } from "./beats";
import { UI } from "./layout";

const ptComma = (v: number) => v.toFixed(2).replace(".", ",");
/** [selected from, deselected at] per row */
const SELECT: Record<number, [number, number]> = { 2: [F.tapPrawns, F.tapPasteis], 4: [F.tapPasteis, Infinity] };

export type ItemRowProps = {
  i: number;
  /** source rect (the line on the photo) and target rect (the row), composition px */
  from: Rect;
  to: Rect;
  /** rotation of the printed line at lift-off (deg) */
  fromRot: number;
  start: number;
  durFrames: number;
  /** receipt print size at lift-off (px) */
  fromFont: number;
  /** app px per pt */
  k: number;
};

export const ItemRow: React.FC<ItemRowProps> = ({ i, from, to, fromRot, start, durFrames, fromFont, k }) => {
  const f = useCurrentFrame();
  const { theme, type } = useStage();
  if (f < start) return null;
  const it = ITEMS[i];
  const r = carryRect(f, start, durFrames, from, to, { arc: true, ease: C.heavy, radius: [3, 14 * k] });
  const p = r.p;
  const landed = f >= start + durFrames;
  const mA = 1 - clamp01((p - 0.2) / 0.4); // receipt look
  const mB = clamp01((p - 0.42) / 0.4); // app look
  const font = mix(fromFont, UI.pt.row * k, p);
  const lift = Math.sin(Math.PI * p) * 30;
  const [selOn, selOff] = SELECT[i] ?? [Infinity, Infinity];
  const selV = progress(f, selOn, 5, C.whip) * (1 - progress(f, selOff, 6));
  const sub = rowSub(i, f);
  const subOp = progress(f, start + durFrames - 2, 6);
  const brandBox = theme.meaningBox("brand");
  const paper = THEMES.light;
  // landing press: the row settles with a tiny scale dip when it lands (felt, not seen)
  const settle = landed ? mix(0.985, 1, progress(f, start + durFrames, 8, C.land)) : 1;
  const tapDip = (at: number) => (f >= at && f < at + 10 ? mix(0.975, 1, progress(f, at, 10, C.land)) : 1);
  const press = i === 2 ? tapDip(F.tapPrawns) : i === 4 ? tapDip(F.tapPasteis) : 1;
  return (
    <div
      style={{
        position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: r.radius,
        transform: `rotate(${mix(fromRot, 0, p)}deg) scale(${settle * press})`,
        boxShadow: lift > 0.5 ? shadow(theme, lift) : undefined,
      }}
    >
      {/* A: the printed line, still on its paper, framed by the detection box */}
      {mA > 0 ? (
        <div style={{ position: "absolute", inset: 0, borderRadius: r.radius, background: paper.surface, border: `1.5px solid ${theme.meaning.brand}`, opacity: mA, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${font * 0.45}px`, fontFamily: type.mono, fontSize: font * 0.68, color: paper.text, whiteSpace: "nowrap", overflow: "hidden" }}>
          <span>{it.receipt}</span>
          <span>{ptComma(it.price)}</span>
        </div>
      ) : null}
      {/* B: the app row */}
      {mB > 0 ? (
        <div style={{ position: "absolute", inset: 0, borderRadius: r.radius, background: theme.surface, border: `1px solid ${theme.hairline}`, opacity: mB, overflow: "hidden" }}>
          {/* selection: brand ring + tinted fill */}
          <div style={{ position: "absolute", inset: 0, borderRadius: r.radius, background: brandBox.fill, border: `2px solid ${brandBox.stroke}`, opacity: selV }} />
          <div style={{ position: "absolute", left: 14 * k, top: r.h * (8 / UI.rowCardH), fontFamily: type.text, fontWeight: 600, fontSize: font, color: theme.text, whiteSpace: "nowrap" }}>{it.name}</div>
          <div style={{ position: "absolute", right: 14 * k, top: r.h * (8 / UI.rowCardH), fontFamily: type.mono, fontWeight: 500, fontSize: font, color: theme.text, fontVariantNumeric: "tabular-nums" }}>{eur(it.price)}</div>
          <div style={{ position: "absolute", left: 14 * k, top: 31 * k, display: "flex", alignItems: "center", gap: 5 * k, fontFamily: type.text, fontWeight: sub.assigned ? 600 : 500, fontSize: UI.pt.rowSub * k, color: sub.assigned ? theme.meaning.ok : theme.textMuted, opacity: subOp, whiteSpace: "nowrap" }}>
            {sub.assigned ? <div style={{ width: 6 * k, height: 6 * k, borderRadius: "50%", background: theme.meaning.ok }} /> : null}
            {sub.text}
          </div>
          {/* faint brand trace of the detection box, fading as the row settles */}
          <div style={{ position: "absolute", inset: 0, borderRadius: r.radius, border: `1.5px solid ${alpha(theme.meaning.brand, 0.8)}`, opacity: (1 - mA) * (1 - progress(f, start + durFrames, 10)) }} />
        </div>
      ) : null}
    </div>
  );
};
