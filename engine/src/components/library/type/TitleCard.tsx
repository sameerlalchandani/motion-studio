/**
 * TitleCard: chapter / section title. The index decodes (TextFx Scramble) as a rule draws across the
 * safe area (TextFx Wipe), then the title and optional subtitle rise out of their baselines.
 * Exit: the whole block is pulled up into its top edge while the rule retracts.
 * Fills the safe area and centres vertically; set `align` for left or centred composition.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, exitDur, progress, react } from "../../../lib/motion";
import { MaskRise, Scramble, Wipe } from "../../v2/TextFx";

export type TitleCardProps = {
  /** frame the rule starts drawing */
  at: number;
  /** frame the block starts leaving; omit to hold */
  outAt?: number;
  title: string;
  /** chapter index, e.g. "02" (mono, decodes in) */
  index?: string;
  /** one supporting line, muted */
  sub?: string;
  /** index + rule accent colour; default brand */
  meaning?: Meaning;
  align?: "left" | "center";
  /** title size px (default 120 × unit) */
  fontSize?: number;
  /** rule draw frames */
  ruleFrames?: number;
};

/** Chapter title with a drawn rule line, decoding index and masked title. */
export const TitleCard: React.FC<TitleCardProps> = ({ at, outAt, title, index, sub, meaning = "brand", align = "left", fontSize, ruleFrames = 20 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  if (f < at) return null;
  const u = aspect.unit;
  const size = fontSize ?? 120 * u;
  const out = outAt === undefined ? 0 : progress(f, outAt, exitDur(size, 1, fps), C.leave);
  if (out >= 1) return null;
  const { x0, y0, x1, y1 } = aspect.safe;
  const center = align === "center";
  const ruleOut = outAt === undefined ? 0 : progress(f, outAt, 10, C.leave);
  const color = theme.meaning[meaning];
  return (
    <div style={{ position: "absolute", left: x0, top: y0, width: x1 - x0, height: y1 - y0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: center ? "center" : "flex-start", textAlign: center ? "center" : "left" }}>
      <div style={{ width: "100%", clipPath: `inset(0 0 ${out * 100}% 0)`, transform: `translateY(${-out * 40 * u}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 * u, justifyContent: center ? "center" : "flex-start" }}>
          {index ? <Scramble at={at} text={index} durFrames={14} style={{ fontFamily: type.mono, fontWeight: 500, fontSize: 34 * u, color, flex: "none" }} /> : null}
          <div style={{ position: "relative", height: 2 * u, flex: center ? "0 0 40%" : "1 1 auto", transform: `scaleX(${1 - ruleOut})`, transformOrigin: "100% 50%" }}>
            <Wipe at={at + 2} color={theme.textFaint} durFrames={ruleFrames} style={{ inset: 0 }} />
            <Wipe at={at + 2} color={color} durFrames={Math.round(ruleFrames * 0.6)} style={{ left: 0, top: 0, bottom: 0, width: 72 * u }} />
          </div>
        </div>
        <MaskRise at={at + react(2, 1, fps)} text={title} durFrames={16} style={{ fontFamily: type.display, fontWeight: 700, fontSize: size, lineHeight: 1.02, letterSpacing: "-0.025em", color: theme.text, marginTop: 36 * u, justifyContent: center ? "center" : "flex-start", columnGap: "0.24em" }} />
        {sub ? <MaskRise at={at + react(3, 1, fps)} text={sub} durFrames={14} style={{ fontFamily: type.text, fontWeight: 400, fontSize: 36 * u, lineHeight: 1.3, color: theme.textMuted, marginTop: 22 * u, justifyContent: center ? "center" : "flex-start" }} /> : null}
      </div>
    </div>
  );
};
