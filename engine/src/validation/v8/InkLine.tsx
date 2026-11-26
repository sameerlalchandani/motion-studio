/**
 * InkLine: U-TXT-DIM-TO-INK-WORD-BUILD, used here as meaning rather than voice pacing.
 * The line is ghosted in place, then each word receives light (full ink) on its frame, the way a
 * thing receives attention. Exits run the same law backwards: light leaves the words in reading order.
 *
 * Library gap: no dim-to-ink component exists (TextFx.Sweep is per-character and time-swept, not
 * word-timed), so this lives in the validation folder.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { useStage } from "../../style/theme";
import { C, mix, progress, react } from "../../lib/motion";
import { mixHex } from "./color";

export type InkWord = { text: string; at: number; italic?: boolean; settleAt?: number };

export const InkLine: React.FC<{
  lines: InkWord[][];
  ghostAt: number;
  exitAt?: number;
  size: number;
  align?: "left" | "center";
  style?: React.CSSProperties;
}> = ({ lines, ghostAt, exitAt, size, align = "left", style }) => {
  const f = useCurrentFrame();
  const { theme, type } = useStage();
  if (f < ghostAt) return null;
  const ghost = theme.name === "dark" ? 0.13 : 0.15;
  let idx = 0;
  return (
    <div style={{ position: "absolute", fontFamily: type.display, fontWeight: 400, fontSize: size, lineHeight: 1.1, letterSpacing: "-0.01em", textAlign: align, ...style }}>
      {lines.map((line, li) => (
        <div key={li} style={{ whiteSpace: "nowrap" }}>
          {line.map((w, wi) => {
            const i = idx++;
            const lit = progress(f, w.at, 7, C.reveal);
            const out = exitAt === undefined ? 0 : progress(f, exitAt + react(i, 1.1), 10, C.leave);
            const settle = w.settleAt === undefined ? 0 : progress(f, w.settleAt, 26, C.drift);
            const color = settle > 0 ? mixHex(theme.text, theme.textMuted, settle) : theme.text;
            return (
              <span key={wi} style={{
                display: "inline-block", marginRight: wi < line.length - 1 ? "0.24em" : 0, color,
                fontStyle: w.italic ? "italic" : "normal",
                opacity: mix(ghost, 1, lit) * (1 - out),
                transform: `translateY(${mix(0.05, 0, lit) - 0.04 * out}em)`,
              }}>
                {w.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
