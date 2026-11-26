/**
 * The captured receipt photo (design size 360 × 480, the parent scales it). It is a photograph, so
 * its colours are physical, not UI: a dark café table and white thermal paper in BOTH themes. They are
 * still tokens: the table borrows the dark theme's ground ladder, the paper and ink the light theme's
 * surface and text. Only the app's scan overlay (scan line, detection boxes) uses the active theme.
 */
import React from "react";
import { THEMES, useStage } from "../../style/theme";
import { alpha } from "../../components/library/data";
import { clamp01, mix } from "../../lib/motion";
import { ITEMS, TOTAL } from "./beats";
import { LINE, PAPER, PHOTO } from "./layout";

const TABLE = THEMES.dark;
const PAPERT = THEMES.light;
const ptComma = (v: number) => v.toFixed(2).replace(".", ",");

export type ReceiptPhotoProps = {
  /** 0..1 scan line position (1 = done) */
  scan: number;
  /** 0..1 scan overlay visibility */
  scanVis: number;
  /** per line 0..1: how far the line has lifted off (ink ghosts, box leaves with it) */
  lifted: number[];
};

export const ReceiptPhoto: React.FC<ReceiptPhotoProps> = ({ scan, scanVis, lifted }) => {
  const { theme, type } = useStage();
  const brand = theme.meaning.brand;
  const ink = PAPERT.text;
  const scanY = scan * PAPER.h;
  const mono: React.CSSProperties = { fontFamily: type.mono, color: ink, position: "absolute", whiteSpace: "pre" };
  const rule = (top: number) => (
    <div style={{ position: "absolute", left: 12, right: 12, top, borderTop: `1.5px dashed ${alpha(ink, 0.45)}` }} />
  );
  return (
    <div style={{ position: "relative", width: PHOTO.w, height: PHOTO.h, overflow: "hidden", background: TABLE.surface }}>
      {/* table: key light from the upper left, falling off into the deep ground */}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(90% 70% at 22% 8%, ${TABLE.surfaceRaised}, ${TABLE.surface} 55%, ${TABLE.groundDeep} 100%)` }} />
      {/* paper */}
      <div
        style={{
          position: "absolute", left: PAPER.cx - PAPER.w / 2, top: PAPER.cy - PAPER.h / 2, width: PAPER.w, height: PAPER.h,
          transform: `rotate(${PAPER.rot}deg)`, background: PAPERT.surface,
          boxShadow: `0 3px 4px rgba(${TABLE.shadowRgb},0.45), 4px 16px 30px rgba(${TABLE.shadowRgb},0.5)`,
        }}
      >
        {/* paper shading: a soft fold across the middle and a slight curl at the right edge */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 44%, rgba(${PAPERT.shadowRgb},0.08) 50%, transparent 56%), linear-gradient(90deg, transparent 82%, rgba(${PAPERT.shadowRgb},0.10) 100%)` }} />
        <div style={{ ...mono, left: 0, right: 0, top: 22, textAlign: "center", fontSize: 15, fontWeight: 700, letterSpacing: "0.04em" }}>TASCA DO BAIRRO</div>
        <div style={{ ...mono, left: 0, right: 0, top: 44, textAlign: "center", fontSize: 9, color: PAPERT.textMuted }}>R. DA ROSA 21 · LISBOA</div>
        <div style={{ ...mono, left: 0, right: 0, top: 58, textAlign: "center", fontSize: 9, color: PAPERT.textMuted }}>26/11/26  21:47  MESA 4</div>
        {rule(84)}
        <div style={{ ...mono, left: 14, top: 94, fontSize: 9, color: PAPERT.textMuted }}>DESCRICAO</div>
        <div style={{ ...mono, right: 14, top: 94, fontSize: 9, color: PAPERT.textMuted }}>EUR</div>
        {ITEMS.map((it, i) => {
          const top = LINE.top + i * LINE.step;
          const l = lifted[i] ?? 0;
          const seen = clamp01((scanY - (top + LINE.h / 2)) / 14);
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: LINE.x, top, width: LINE.w, height: LINE.h, opacity: mix(1, 0.16, l) }}>
                <div style={{ ...mono, left: 4, top: 5, fontSize: 11.5 }}>{it.receipt}</div>
                <div style={{ ...mono, right: 4, top: 5, fontSize: 11.5 }}>{ptComma(it.price)}</div>
              </div>
              {/* detection box: drawn by the app as the scan passes; it leaves with the lifted line */}
              <div style={{ position: "absolute", left: LINE.x - 3, top: top - 2, width: LINE.w + 6, height: LINE.h + 4, borderRadius: 4, border: `1.5px solid ${brand}`, background: alpha(brand, 0.1), opacity: seen * scanVis * (l > 0 ? 0 : 1) }} />
            </React.Fragment>
          );
        })}
        {rule(LINE.top + ITEMS.length * LINE.step + 6)}
        <div style={{ ...mono, left: 16, top: LINE.top + ITEMS.length * LINE.step + 16, fontSize: 14, fontWeight: 700 }}>TOTAL</div>
        <div style={{ ...mono, right: 16, top: LINE.top + ITEMS.length * LINE.step + 16, fontSize: 14, fontWeight: 700 }}>{ptComma(TOTAL)}</div>
        <div style={{ ...mono, left: 16, top: LINE.top + ITEMS.length * LINE.step + 38, fontSize: 9, color: PAPERT.textMuted }}>IVA INCL. 13%</div>
        <div style={{ ...mono, left: 0, right: 0, top: PAPER.h - 52, textAlign: "center", fontSize: 10, letterSpacing: "0.2em" }}>OBRIGADO!</div>
        {/* scan line (app overlay) */}
        {scanVis > 0.01 ? (
          <>
            <div style={{ position: "absolute", left: -6, right: -6, top: scanY - 70, height: 70, background: `linear-gradient(180deg, transparent, ${alpha(brand, 0.22)})`, opacity: scanVis }} />
            <div style={{ position: "absolute", left: -6, right: -6, top: scanY - 1, height: 2.5, background: brand, opacity: scanVis, boxShadow: `0 0 10px ${alpha(brand, 0.7)}` }} />
          </>
        ) : null}
      </div>
    </div>
  );
};
