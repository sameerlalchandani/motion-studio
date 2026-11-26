/**
 * RetentionChart (validation 07, scenes 6–7): two cohort-retention curves on one shared axis, with a
 * time axis that stretches from 12 to 36 months while both curves keep drawing.
 *
 * Why not the library LineChart: it draws one series, its x range is fixed to its `values` array, and it
 * interpolates between samples (a Fritsch–Carlson spline). This scene needs two series on one scale, an
 * axis whose domain animates, and the exact curve 100 × (1 − churn)^month at every pixel (the shape of
 * the curve is the point, so no spline approximations). Reported as a library gap in report.md.
 *
 * Meaning: danger = 5 % monthly churn, ok = 2.5 %. Colour is never the only cue: every curve carries a
 * direct label ("at 5 % churn"). Frame-pure; colours from the theme, fonts from the TypeSet, sizes from
 * labelPx(aspect).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { per, useStage, type AspectName } from "../../style/theme";
import { C, LIB, clamp01, mix, progress, springTo, tween, wiggle } from "../../lib/motion";
import { alpha, labelPx, polyD } from "../../components/library/data";
import { shadow } from "../../components/v2/Environment";
import { F } from "./beats";

// ---------------------------------------------------------------- the maths (checked in report.md)
export const RATE = { now: 0.05, fix: 0.025 } as const;
/** customers left of 100 after `month` months at a monthly churn `rate` */
export const retained = (rate: number, month: number) => 100 * Math.pow(1 - rate, month);
/** how many times more customers the 2.5 % cohort keeps */
export const ratioAt = (month: number) => retained(RATE.fix, month) / retained(RATE.now, month);

// ---------------------------------------------------------------- state curves (pure functions of frame)
/** months the x axis shows: 12 until "compounds", then stretches to 36, landing on "year three" */
export const domainAt = (f: number) => (f < F.extend ? 12 : tween(f, F.extend, F.extendDur, 12, 36, C.heavy));
/** both tips sit at the axis end once it stretches: one shared driver, so only the curve shape differs */
const nowTipAt = (f: number) => domainAt(f); // the 5 % series arrives fully drawn from scene 5
const fixTipAt = (f: number) => (f < F.extend ? 12 * progress(f, F.draw2, F.draw2Dur, LIB["inOut.sine"]) : domainAt(f));
/** focus hand-off: the old series steps back while the new one draws, returns for the comparison */
const nowFocusAt = (f: number) => 1 - 0.6 * progress(f, F.now, 8, C.drift) * (1 - progress(f, F.seventyFour - 4, 10, C.drift));
/** slow push while the two numbers hold, released as the axis stretches (no dead hold) */
const pushAt = (f: number) => (f < F.extend ? tween(f, F.draw2 + F.draw2Dur, F.extend - F.draw2 - F.draw2Dur, 1, 1.025, C.drift) : tween(f, F.extend, 40, 1.025, 1, C.heavy));

// ---------------------------------------------------------------- layout per aspect (composed, not scaled)
type Plot = { x0: number; x1: number; y0: number; y1: number };
const PLOT: Record<AspectName, Plot> = {
  // portrait: chart fills the stage under the statement; labels in the column right of the plot (x 728–940)
  portrait: { x0: 130, x1: 700, y0: 560, y1: 1390 },
  // landscape: the width goes to the time axis (36 months need it); labels in the right column
  landscape: { x0: 230, x1: 1440, y0: 240, y1: 880 },
};
export const plotFor = (a: AspectName) => PLOT[a];

/** STUDIO_DIRECTION typography: stage labels are 26–34 px; labelPx() alone can go to 22 on landscape */
const LABEL_FLOOR = 26;

const X_LABELS = [
  { m: 0, text: "Start" },
  { m: 12, text: "Year 1" },
  { m: 24, text: "Year 2" },
  { m: 36, text: "Year 3" },
];

export const RetentionChart: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const P = PLOT[aspect.name];
  const lab = labelPx(aspect); // 32 portrait, 26 landscape
  const small = Math.max(LABEL_FLOOR, Math.round(lab * 0.9)); // secondary labels
  const tipPx = Math.round(lab * per(aspect.name, { portrait: 2.6, landscape: 2.8 }));
  const stroke = Math.max(4, Math.round(5 * aspect.unit));
  const domain = domainAt(f);
  const X = (m: number) => P.x0 + (m / domain) * (P.x1 - P.x0);
  const Y = (v: number) => P.y1 - (v / 100) * (P.y1 - P.y0);
  const curve = (rate: number, tip: number) => {
    const n = Math.max(2, Math.ceil(tip * 12));
    return polyD(Array.from({ length: n + 1 }, (_, i) => ({ x: X((tip * i) / n), y: Y(retained(rate, (tip * i) / n)) })));
  };

  const nowTip = nowTipAt(f), fixTip = fixTipAt(f);
  const nowV = retained(RATE.now, nowTip), fixV = retained(RATE.fix, fixTip);
  const red = theme.meaning.danger, green = theme.meaning.ok;
  const nowFocus = nowFocusAt(f);
  const fixDrawn = f >= F.draw2;

  // living hold: seeded drift + a slow push around the plot centre
  const w = wiggle(f, { x: 3, y: 2 }, { freq: 0.22, seed: 7 });
  const push = pushAt(f);
  const cx = (P.x0 + P.x1) / 2, cy = (P.y0 + P.y1) / 2;

  // "Seventy-four": the number lands with a felt pulse (transform only)
  const fixPulse = f >= F.seventyFour ? springTo(f, F.seventyFour, 1.22, 1, { response: 0.4, damping: 0.7 }) : 1;
  // the riding label waits until the new line has left the shared start point (no collision at month 0)
  const fixLabelOn = clamp01((fixTip - 1.2) / 1.2);

  // gap connector + ratio chip ("that lead compounds")
  const gapDraw = progress(f, F.lead, 10, C.land);
  const chipOn = f >= F.lead + 3;
  const verdict = f >= F.times; // colour flips at once (VERDICT-TINT): no tween on colour
  const chipScale = verdict ? springTo(f, F.times, 1, per(aspect.name, { portrait: 1.25, landscape: 1.5 }), { response: 0.45, damping: 1 }) : 1;
  const box = theme.meaningBox("ok");

  const tipLabel = (v: number, tone: string, sub: string, subOn: boolean, opacity: number, scale = 1) => (
    <div style={{ position: "absolute", left: X(domain) + lab * 0.9, top: Y(v), transform: `translateY(-${tipPx * 0.55}px) scale(${scale})`, transformOrigin: "0% 50%", opacity }}>
      <div style={{ fontFamily: type.mono, fontWeight: 600, fontSize: tipPx, lineHeight: 1.05, color: tone, fontVariantNumeric: "tabular-nums" }}>{Math.round(v)}</div>
      {subOn ? <div style={{ fontFamily: type.text, fontWeight: 500, fontSize: small, color: theme.textMuted, whiteSpace: "nowrap" }}>{sub}</div> : null}
    </div>
  );

  return (
    <AbsoluteFill style={{ transform: `translate(${w.x}px, ${w.y}px) scale(${push})`, transformOrigin: `${cx}px ${cy}px` }}>
      {/* axis title */}
      <div style={{ position: "absolute", left: P.x0, top: P.y0 - lab * 2.4, fontFamily: type.text, fontWeight: 500, fontSize: lab, color: theme.textMuted }}>
        Customers left, of 100
      </div>
      <svg width={aspect.W} height={aspect.H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[0, 25, 50, 75, 100].map((v) => (
          <line key={v} x1={P.x0} x2={P.x1} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? theme.textFaint : theme.hairline} strokeWidth={2} />
        ))}
        {/* month ticks: they crowd together as the axis stretches, so time visibly compresses */}
        {Array.from({ length: Math.floor(domain + 1e-6) }, (_, i) => i + 1).map((m) => (
          <line key={m} x1={X(m)} x2={X(m)} y1={P.y1} y2={P.y1 + (m % 12 === 0 ? 18 : 9)} stroke={m % 12 === 0 ? theme.textMuted : theme.textFaint} strokeWidth={2} />
        ))}
        <path d={curve(RATE.now, nowTip)} fill="none" stroke={red} strokeOpacity={nowFocus} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
        {fixDrawn ? <path d={curve(RATE.fix, fixTip)} fill="none" stroke={green} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /> : null}
        {/* the lead: a measured gap between the two tips */}
        {gapDraw > 0 ? (
          <line x1={X(domain)} x2={X(domain)} y1={Y(fixV) + stroke * 2.4} y2={mix(Y(fixV) + stroke * 2.4, Y(nowV) - stroke * 2.4, gapDraw)}
            stroke={theme.textMuted} strokeWidth={2} strokeDasharray="6 7" />
        ) : null}
        {[
          { x: X(nowTip), y: Y(nowV), c: red, o: nowFocus, on: true },
          { x: X(fixTip), y: Y(fixV), c: green, o: 1, on: fixDrawn },
        ].map((d, i) =>
          d.on ? (
            <g key={i} opacity={d.o}>
              <circle cx={d.x} cy={d.y} r={stroke * 3.2} fill={alpha(d.c, 0.22)} />
              <circle cx={d.x} cy={d.y} r={stroke * 1.5} fill={d.c} stroke={theme.ground} strokeWidth={stroke * 0.6} />
            </g>
          ) : null,
        )}
      </svg>
      {/* y labels */}
      {[0, 50, 100].map((v) => (
        <div key={v} style={{ position: "absolute", left: P.x0 - lab * 3.4, width: lab * 2.8, top: Y(v) - lab * 0.62, textAlign: "right", fontFamily: type.mono, fontSize: lab, color: theme.textMuted, fontVariantNumeric: "tabular-nums" }}>
          {v}
        </div>
      ))}
      {/* x labels: later years slide in from the axis end as the domain reaches them */}
      {X_LABELS.map((l) => {
        // fades in over the last 1.5 months before the axis reaches it (sliding in from the axis end)
        const o = l.m <= 12 ? 1 : clamp01((domain - (l.m - 1.5)) / 1.5);
        if (o <= 0) return null;
        return (
          <div key={l.m} style={{ position: "absolute", left: X(l.m) - 150, width: 300, top: P.y1 + 30, textAlign: "center", fontFamily: type.text, fontWeight: 500, fontSize: lab, color: theme.textMuted, opacity: o }}>
            {l.text}
          </div>
        );
      })}
      {/* direct labels riding the tips (TIP-RIDER): colour is never the only cue */}
      {tipLabel(nowV, red, "at 5% churn", true, nowFocus)}
      {fixDrawn ? (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${X(fixTip) - X(domain)}px)` }}>
          {tipLabel(fixV, green, "at 2.5% churn", f >= F.seventyFour, fixLabelOn, fixPulse)}
        </div>
      ) : null}
      {/* ratio chip in the empty top-right of the plot, straight above the gap it measures */}
      {chipOn ? (
        <div
          style={{
            position: "absolute", right: aspect.W - X(domain), top: P.y0 - lab * 0.4, transform: `scale(${chipScale})`, transformOrigin: "100% 0%",
            padding: `${lab * 0.3}px ${lab * 0.6}px`, borderRadius: lab * 0.5, textAlign: "right",
            background: verdict ? box.fill : theme.surface, border: `2px solid ${verdict ? box.stroke : theme.hairline}`, boxShadow: shadow(theme, 14),
          }}
        >
          <div style={{ fontFamily: type.mono, fontWeight: 600, fontSize: lab * 1.6, lineHeight: 1.1, color: verdict ? green : theme.text, fontVariantNumeric: "tabular-nums" }}>
            {ratioAt(domain).toFixed(1)}×
          </div>
          <div style={{ fontFamily: type.text, fontWeight: 500, fontSize: small, color: theme.textMuted, whiteSpace: "nowrap" }}>
            {verdict ? "as many customers" : "the lead"}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
