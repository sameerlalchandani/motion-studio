/**
 * TallyScreen: the app chrome that lives inside PhoneFrame2D (screen-relative, logical pt × k).
 * Rows and the photo are NOT drawn here: they are carried elements in composition space (ItemRow,
 * the photo card) so they can arrive from outside the screen without a hand-off.
 *
 * Status pill = one container that morphs through every state of the flow
 * (U-UI-SINGLE-CONTAINER-STATE-MORPH): its width changes first, its content only swaps once the
 * shape is (nearly) still.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage, type Theme } from "../../style/theme";
import { alpha } from "../../components/library/data";
import { C, LIB, clamp01, mix, progress, react, springTo } from "../../lib/motion";
import { F, ITEMS, PEOPLE, assignedCount, balanceAt, chipFill, chipOnAt, eur } from "./beats";
import { LOGICAL_W, UI, chipL } from "./layout";

const onBrand = (t: Theme) => (t.name === "dark" ? t.ground : t.surface);

type PillState = { at: number; w: number; text: string; dot: "brand" | "ok" | null; bar?: boolean };
const PILL: PillState[] = [
  { at: -100, w: 150, text: "Reading receipt…", dot: "brand", bar: true },
  { at: F.liftStart, w: 124, text: "Adding items…", dot: "brand" },
  { at: F.statusFound, w: 124, text: "6 items found", dot: "ok" },
  { at: F.statusHint, w: 214, text: "Tap an item, then who had it", dot: null },
];

export const TallyScreen: React.FC<{ k: number; landFrames: number[]; scan: number }> = ({ k, landFrames, scan }) => {
  const f = useCurrentFrame();
  const { theme, type } = useStage();
  const pt = (v: number) => v * k;
  const txt = (size: number, weight = 500, color = theme.text): React.CSSProperties => ({ position: "absolute", fontFamily: type.text, fontSize: pt(size), fontWeight: weight, color, whiteSpace: "nowrap" });
  const total = ITEMS.reduce((s, it, i) => s + it.price * progress(f, landFrames[i], 12, LIB["out.quart"]), 0);

  // ---- status pill
  let si = 0;
  PILL.forEach((s, i) => { if (f >= s.at) si = i; });
  const cur = PILL[si], prev = PILL[Math.max(0, si - 1)];
  const morph = si === 0 ? 1 : progress(f, cur.at, 12, C.heavy);
  const pillW = mix(prev.w, cur.w, morph);
  const oldOp = si === 0 ? 0 : 1 - progress(f, cur.at, 4);
  const newOp = si === 0 ? 1 : progress(f, cur.at + 5, 5);
  const pillText = (s: PillState, op: number) =>
    op > 0.01 ? (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: pt(6), paddingLeft: pt(s.dot ? 10 : 12), opacity: op }}>
        {s.dot ? <div style={{ width: pt(6), height: pt(6), borderRadius: "50%", background: theme.meaning[s.dot] }} /> : null}
        <span style={{ fontFamily: type.text, fontSize: pt(UI.pt.pill), fontWeight: 600, color: s.dot === "ok" ? theme.meaning.ok : theme.textMuted, whiteSpace: "nowrap" }}>{s.text}</span>
      </div>
    ) : null;

  // ---- assign section entrance
  const inP = (i: number) => progress(f, F.assignIn + react(i, 1, 30), 14, C.land);
  const rise = (i: number): React.CSSProperties => ({ opacity: progress(f, F.assignIn + react(i, 1, 30), 5), transform: `translateY(${mix(pt(18), 0, inP(i))}px)` });
  const allPress = progress(f, F.tapAll, 3) * (1 - progress(f, F.tapAll + 10, 12));
  const allDip = f >= F.tapAll && f < F.tapAll + 12 ? mix(0.92, 1, progress(f, F.tapAll, 12, C.land)) : 1;
  const count = assignedCount(f);
  const barP = mix(count === 2 ? 1 / 6 : 0, count / 6, progress(f, count === 2 ? F.tapAll : F.tapR, 10, C.land));

  return (
    <div style={{ position: "absolute", inset: 0, background: theme.ground }}>
      {/* header */}
      <div style={{ position: "absolute", left: pt(UI.thumb.x), top: pt(UI.thumb.y), width: pt(UI.thumb.w), height: pt(UI.thumb.h), borderRadius: pt(8), border: `${Math.max(1, pt(1.2))}px dashed ${theme.textFaint}` }} />
      <div style={{ ...txt(UI.pt.title, 700), left: pt(76), top: pt(UI.header.y) }}>{f < F.titleKnown ? "New bill" : "Tasca do Bairro"}</div>
      <div style={{ ...txt(UI.pt.sub, 500, theme.textMuted), left: pt(76), top: pt(UI.header.y + 28) }}>Lisbon trip · 26 Nov</div>
      <div style={{ ...txt(UI.pt.total, 600), fontFamily: type.mono, right: pt(20), top: pt(UI.header.y + 1), fontVariantNumeric: "tabular-nums" }}>{eur(total)}</div>
      <div style={{ ...txt(UI.pt.sub, 500, theme.textMuted), right: pt(20), top: pt(UI.header.y + 28) }}>total</div>

      {/* status pill */}
      <div style={{ position: "absolute", left: pt(UI.pill.x), top: pt(UI.pill.y), width: pt(pillW), height: pt(UI.pill.h), borderRadius: pt(UI.pill.h / 2), background: theme.surfaceRaised, border: `1px solid ${theme.hairline}`, overflow: "hidden" }}>
        {cur.bar ? <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${clamp01(scan) * 100}%`, background: alpha(theme.meaning.brand, 0.18) }} /> : null}
        {si > 0 ? pillText(prev, oldOp) : null}
        {pillText(cur, newOp)}
      </div>

      {/* assign section */}
      {f >= F.assignIn ? (
        <>
          <div style={{ ...txt(UI.pt.label, 600, theme.textMuted), left: pt(20), top: pt(UI.chipsLabelY), ...rise(0) }}>Who had it?</div>
          <div style={{ position: "absolute", left: pt(UI.everyone.x), top: pt(UI.everyone.y), width: pt(UI.everyone.w), height: pt(UI.everyone.h), ...rise(1) }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: pt(UI.everyone.h / 2), border: `1.5px solid ${theme.hairline}`, background: theme.surfaceRaised, transform: `scale(${allDip})`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: theme.meaning.brand, opacity: allPress }} />
              <span style={{ position: "relative", fontFamily: type.text, fontSize: pt(UI.pt.pill), fontWeight: 600, color: allPress > 0.5 ? onBrand(theme) : theme.text }}>Everyone</span>
            </div>
          </div>
          {PEOPLE.map((p, i) => {
            const c = chipL(i);
            const fill = chipFill(i, f);
            const on = chipOnAt(i, f);
            const pop = on === null ? 1 : springTo(f, on, 0.84, 1, { response: 0.3, damping: 0.6 });
            const bal = balanceAt(i, f);
            return (
              <div key={p.init} style={{ position: "absolute", left: 0, top: 0, ...rise(i + 1) }}>
                <div style={{ position: "absolute", left: pt(c.x - UI.chipD / 2), top: pt(c.y - UI.chipD / 2), width: pt(UI.chipD), height: pt(UI.chipD), borderRadius: "50%", background: theme.surfaceRaised, border: `1px solid ${theme.hairline}`, transform: `scale(${pop})`, overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, background: theme.meaning.brand, opacity: fill }} />
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.text, fontSize: pt(UI.pt.chipInit), fontWeight: 700, color: fill > 0.5 ? onBrand(theme) : theme.text }}>{p.init}</div>
                </div>
                <div style={{ ...txt(UI.pt.chipName, 600, theme.textMuted), left: pt(c.x - 30), width: pt(60), textAlign: "center", top: pt(UI.chipNameY) }}>{p.name}</div>
                <div style={{ ...txt(UI.pt.chipAmt, 500, bal > 0.005 ? theme.text : theme.textFaint), fontFamily: type.mono, left: pt(c.x - 30), width: pt(60), textAlign: "center", top: pt(UI.chipAmtY), fontVariantNumeric: "tabular-nums" }}>{eur(bal)}</div>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", ...rise(6) }}>
            <div style={{ ...txt(UI.pt.label, 600, theme.textMuted), left: pt(20), top: pt(UI.progressY) }}>{count} of 6 assigned</div>
            <div style={{ position: "absolute", left: pt(170), width: pt(LOGICAL_W - 190), top: pt(UI.progressY + 7), height: pt(4), borderRadius: pt(2), background: theme.hairline, overflow: "hidden" }}>
              <div style={{ width: `${barP * 100}%`, height: "100%", background: theme.meaning.ok }} />
            </div>
            <div style={{ position: "absolute", left: pt(20), width: pt(LOGICAL_W - 40), top: pt(UI.button.y), height: pt(UI.button.h), borderRadius: pt(UI.button.h / 2), background: theme.surfaceRaised, border: `1px solid ${theme.hairline}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.text, fontSize: pt(UI.pt.button), fontWeight: 600, color: theme.textFaint }}>
              Send settle-up links
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};
