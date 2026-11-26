/**
 * StepList: numbered steps rise in one by one (MaskRise), then an active-step plate slides between
 * them as the narration moves on. The active badge fills with its meaning colour; finished steps turn
 * into checks (optional).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "../../../style/theme";
import { C, clamp01, mix, progress, react, spring } from "../../../lib/motion";
import { MaskRise } from "../../v2/TextFx";
import { shadow } from "../../v2/Environment";
import { labelPx, safeSize, toneColor, type SeriesTone } from "../data/util";

export type Step = { title: string; detail?: string };

export type StepListProps = {
  steps: (Step | string)[];
  /** frame the first step appears */
  at: number;
  /** per-step reveal frames (default: at + react(i, 2.4)) */
  revealAt?: number[];
  /** frame each step becomes active (index-aligned); steps without a frame are never active */
  activeAt?: number[];
  tone?: SeriesTone;
  /** finished steps show a check in this tone; null keeps their numbers */
  doneTone?: SeriesTone | null;
  width?: number;
};

/** Numbered step list with a travelling active plate. */
export const StepList: React.FC<StepListProps> = ({ steps, at, revealAt, activeAt = [], tone = "brand", doneTone = "ok", width }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const W = width ?? Math.min(safeSize(aspect).w, 1100 * aspect.unit);
  const lab = labelPx(aspect);
  const items = steps.map((s) => (typeof s === "string" ? { title: s } : s));
  const hasDetail = items.some((s) => s.detail);
  const rowH = lab * (hasDetail ? 3.6 : 2.5);
  const badge = lab * 1.6;
  const pop = spring({ response: 0.4, damping: 0.8 }, fps);
  const color = toneColor(theme, tone);

  // the active plate: index position blended across activation moments (pure)
  let idx = -1, plateY = 0, plateOn = 0;
  activeAt.forEach((t, i) => {
    if (t === undefined || frame < t) return;
    const p = progress(frame, t, 12, C.whip);
    plateY = idx < 0 ? i * rowH : mix(plateY, i * rowH, p);
    plateOn = idx < 0 ? progress(frame, t, 8, C.land) : 1;
    idx = i;
  });

  return (
    <div style={{ position: "relative", width: W, height: rowH * items.length, fontFamily: type.text }}>
      {idx >= 0 ? (
        <div
          style={{
            position: "absolute", left: -lab * 0.6, right: -lab * 0.6, top: plateY + lab * 0.1, height: rowH - lab * 0.2,
            borderRadius: lab * 0.6, background: theme.surface, border: `2px solid ${theme.hairline}`, boxShadow: shadow(theme, 14),
            opacity: plateOn, transform: `scaleX(${mix(0.96, 1, plateOn)})`,
          }}
        />
      ) : null}
      {items.map((s, i) => {
        const t0 = revealAt?.[i] ?? at + react(i, 2.4, fps);
        if (frame < t0) return null;
        const isActive = i === idx;
        const isDone = idx > i && activeAt[i] !== undefined && doneTone !== null;
        const ps = pop.ease(clamp01((frame - t0) / pop.frames));
        const actP = isActive ? progress(frame, activeAt[i], 8, C.land) : 0;
        const doneColor = doneTone ? toneColor(theme, doneTone) : theme.textMuted;
        return (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * rowH, height: rowH, display: "flex", alignItems: "center", gap: lab * 0.8 }}>
            <div style={{ position: "relative", width: badge, height: badge, flex: "none", transform: `scale(${mix(0.5, 1, ps)})` }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: badge, border: `2px solid ${isDone ? doneColor : theme.textFaint}` }} />
              <div style={{ position: "absolute", inset: 0, borderRadius: badge, background: color, opacity: actP }} />
              {isDone ? (
                <svg viewBox="0 0 24 24" width={badge} height={badge} style={{ position: "absolute", inset: 0 }}>
                  <path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke={doneColor} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <div
                  style={{
                    position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: type.mono,
                    fontWeight: 600, fontSize: lab * 0.85, color: actP > 0.5 ? theme.ground : theme.textMuted,
                  }}
                >
                  {i + 1}
                </div>
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: lab * 0.2, minWidth: 0 }}>
              <MaskRise at={t0} text={s.title} durFrames={14}
                style={{ fontSize: lab * 1.1, fontWeight: isActive ? 600 : 500, color: isActive || idx < 0 ? theme.text : theme.textMuted, lineHeight: 1.2 }} />
              {s.detail ? <div style={{ fontSize: lab * 0.85, color: theme.textMuted, opacity: frame >= t0 + 6 ? 1 : 0 }}>{s.detail}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
