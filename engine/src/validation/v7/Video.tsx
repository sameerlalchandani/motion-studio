/**
 * Validation 07 (business-churn) representative test: scenes 6 "the fix" and 7 "it compounds" as one
 * continuous shot on one chart (global frames P.halve → P.payoff, 12 s). Timing is ESTIMATED (no VO).
 *
 * Register: calm editorial explainer for founders. Type: Schibsted Grotesk (confident, newsy) for words,
 * Geist Mono for every figure. Meaning: danger = 5 % churn, ok = 2.5 % churn and the lead it builds.
 * Captions: no word-by-word band (there is no words.json to time it from); one short statement line per
 * passage carries the point for muted viewing, hard-cut on its word (studio rule for supporting text).
 */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { StageProvider, per, useStage, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C, progress } from "../../lib/motion";
import { Environment } from "../../components/v2/Environment";
import { Cut } from "../../components/v2/TextFx";
import { labelPx } from "../../components/library/data";
import { RetentionChart } from "./RetentionChart";
import { F, P, TEST } from "./beats";

export const TYPE: TypeSet = { display: "Schibsted Grotesk", text: "Schibsted Grotesk", mono: "Geist Mono" };

/** One statement per passage; `hi` words take a meaning colour. */
const STATEMENTS: { at: number; until: number; parts: { t: string; tone?: "danger" | "ok" }[] }[] = [
  { at: P.halve, until: P.compounds, parts: [{ t: "Halve churn to " }, { t: "2.5%", tone: "ok" }, { t: " a month" }] },
  { at: P.compounds, until: P.year3, parts: [{ t: "That lead compounds, like interest" }] },
  { at: P.year3, until: P.payoff, parts: [{ t: "Year 3: " }, { t: "40", tone: "ok" }, { t: " customers vs " }, { t: "16", tone: "danger" }] },
];

const Statement: React.FC = () => {
  const { theme, type, aspect } = useStage();
  const lab = labelPx(aspect);
  const pos = per(aspect.name, {
    portrait: { left: 80, top: 250, width: 860, size: lab * 2 },
    landscape: { left: 230, top: 84, width: 1460, size: Math.round(lab * 2.3) },
  });
  return (
    <>
      {STATEMENTS.map((s) => (
        <Cut key={s.at} at={s.at} until={s.until}
          style={{ position: "absolute", left: pos.left, top: pos.top, width: pos.width, fontFamily: type.display, fontWeight: 700, fontSize: pos.size, lineHeight: 1.12, letterSpacing: "-0.015em", color: theme.text }}>
          {s.parts.map((p, i) => (
            <span key={i} style={{ color: p.tone ? theme.meaning[p.tone] : undefined }}>{p.t}</span>
          ))}
        </Cut>
      ))}
    </>
  );
};

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const fontsOk = useFontsGate();
  if (!fontsOk) return null;
  // the colour of the room follows the story: the red leak steps back as the fix arrives
  const danger = 0.35 * (1 - 0.5 * progress(f, F.now, 30, C.drift));
  const ok = 0.45 * progress(f, F.draw2, 60, C.drift);
  return (
    <AbsoluteFill>
      <Environment tints={[{ color: theme.meaning.danger, strength: danger }, { color: theme.meaning.ok, strength: ok }]} seed={11} />
      <RetentionChart />
      <Statement />
    </AbsoluteFill>
  );
};

/** Renders the test window; children see GLOBAL frames of the full piece (Sequence offset). */
export const Val7FixCompound: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Sequence from={-TEST.from} layout="none">
      <Stage />
    </Sequence>
  </StageProvider>
);
