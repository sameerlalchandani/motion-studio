/**
 * QuoteCard: a testimonial or quote, purely typographic. A hanging quote mark in the meaning colour
 * lands, the quote rises word by word (TextFx MaskRise, offsets compressed so long quotes still read
 * in under a second), then a short rule wipes (TextFx Wipe) and the attribution cuts in. No avatars.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { shadow } from "../../v2/Environment";
import { MaskRise, Wipe } from "../../v2/TextFx";
import { react, springTo } from "../../../lib/motion";
import { panelMotion } from "../ui/enter";

export type QuoteCardProps = {
  /** frame the card rises */
  at: number;
  /** frame the card leaves; omit to hold */
  outAt?: number;
  quote: string;
  /** attribution name */
  name: string;
  /** attribution role or source, muted */
  role?: string;
  /** quote mark + rule colour; default brand */
  meaning?: Meaning;
  /** card width px (default 880 × unit) */
  width?: number;
  /** quote size px (default 52 × unit) */
  fontSize?: number;
  /** draw on a raised surface card (default) or straight on the stage */
  surface?: boolean;
  style?: React.CSSProperties;
};

/** Typographic quote with hanging mark, word rise and an attribution rule. */
export const QuoteCard: React.FC<QuoteCardProps> = ({ at, outAt, quote, name, role, meaning = "brand", width, fontSize, surface = true, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  const u = aspect.unit;
  const motion = panelMotion(f, at, outAt, 48 * u, fps);
  if (!motion) return null;
  const size = fontSize ?? (aspect.name === "portrait" ? 52 : 58);
  const words = quote.split(" ").length;
  const spread = Math.min(1, 48 / Math.max(1, react(words - 1, 1, 60)));
  const textAt = at + 8;
  const quoteEnd = textAt + react(words - 1, spread, fps) + 12;
  const color = theme.meaning[meaning];
  const markS = springTo(f, at + 2, 0.6, 1, { response: 0.4, damping: 0.75 }, fps);
  return (
    <div
      style={{
        position: "relative", width: width ?? 880 * u, boxSizing: "border-box",
        padding: surface ? `${40 * u + size * 1.5}px ${64 * u}px ${56 * u}px` : `${size * 1.5}px 0 0`,
        background: surface ? theme.surface : undefined, border: surface ? `1px solid ${theme.hairline}` : undefined,
        borderRadius: 36 * u, boxShadow: surface ? shadow(theme, 30) : undefined, ...motion, ...style,
      }}
    >
      <div style={{ position: "absolute", left: surface ? 58 * u : -4 * u, top: surface ? 28 * u : -12 * u, fontFamily: type.display, fontWeight: 700, fontSize: size * 3, lineHeight: 1, color, transform: `scale(${markS})`, transformOrigin: "30% 60%" }}>
        {"“"}
      </div>
      <MaskRise at={textAt} text={quote} spread={spread} durFrames={14} style={{ fontFamily: type.display, fontWeight: 500, fontSize: size, lineHeight: 1.2, letterSpacing: "-0.01em", color: theme.text, columnGap: "0.24em" }} />
      <div style={{ position: "relative", height: 3 * u, width: 64 * u, marginTop: 40 * u }}>
        <Wipe at={quoteEnd} color={color} durFrames={9} style={{ left: 0, top: 0, width: "100%", height: "100%" }} />
      </div>
      {f >= quoteEnd + 4 ? (
        <div style={{ marginTop: 20 * u, fontFamily: type.text, fontSize: 30 * u, lineHeight: 1.3 }}>
          <span style={{ fontWeight: 600, color: theme.text }}>{name}</span>
          {role ? <span style={{ fontWeight: 400, color: theme.textMuted }}>{`, ${role}`}</span> : null}
        </div>
      ) : (
        <div style={{ marginTop: 20 * u, height: 30 * u * 1.3 }} />
      )}
    </div>
  );
};
