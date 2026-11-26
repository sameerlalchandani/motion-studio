/**
 * Ledger (landscape only): the app's Balances panel, shown large beside the phone. Each tap in the
 * phone changes a number here, so landscape uses its width for cause (left) → effect (right).
 * Numbers are mono and tabular; a row tints brand for the moment its balance changes.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../style/theme";
import { panelMotion } from "../../components/library/ui";
import { labelPx } from "../../components/library/data";
import { shadow } from "../../components/v2/Environment";
import { progress, react } from "../../lib/motion";
import { PEOPLE, balanceAt, balancePulse, eur } from "./beats";

export const Ledger: React.FC<{ x: number; y: number; w: number; at: number }> = ({ x, y, w, at }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const motion = panelMotion(f, at, undefined, 70 * aspect.unit, fps);
  if (!motion) return null;
  const label = labelPx(aspect); // 26 px on landscape
  const title = Math.round(label * 1.3);
  const rowH = Math.round(label * 2.75);
  const pad = Math.round(label * 1.1);
  const box = theme.meaningBox("brand");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, borderRadius: label, background: theme.surface, border: `1px solid ${theme.hairline}`, boxShadow: shadow(theme, 34), padding: pad, boxSizing: "border-box", ...motion }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div style={{ fontFamily: type.text, fontSize: title, fontWeight: 700, color: theme.text }}>Balances</div>
        <div style={{ fontFamily: type.text, fontSize: label * 0.85, fontWeight: 500, color: theme.textMuted }}>Tasca do Bairro</div>
      </div>
      <div style={{ height: label * 0.6 }} />
      {PEOPLE.map((p, i) => {
        const bal = balanceAt(i, f);
        const pulse = balancePulse(i, f);
        const op = progress(f, at + 4 + react(i, 1.1, fps), 6);
        return (
          <div key={p.init} style={{ position: "relative", height: rowH, display: "flex", alignItems: "center", gap: label * 0.7, padding: `0 ${label * 0.5}px`, opacity: op, borderTop: i ? `1px solid ${theme.hairline}` : undefined }}>
            <div style={{ position: "absolute", inset: `3px -${label * 0.2}px`, borderRadius: label * 0.5, background: box.fill, border: `1.5px solid ${box.stroke}`, opacity: pulse }} />
            <div style={{ position: "relative", width: label * 1.8, height: label * 1.8, borderRadius: "50%", background: theme.surfaceRaised, border: `1px solid ${theme.hairline}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.text, fontSize: label * 0.8, fontWeight: 700, color: theme.text }}>{p.init}</div>
            <div style={{ position: "relative", flex: 1, fontFamily: type.text, fontSize: label * 1.05, fontWeight: 600, color: theme.text }}>{p.name}</div>
            <div style={{ position: "relative", fontFamily: type.mono, fontSize: label * 1.15, fontWeight: 500, color: bal > 0.005 ? theme.text : theme.textFaint, fontVariantNumeric: "tabular-nums" }}>{eur(bal)}</div>
          </div>
        );
      })}
    </div>
  );
};
