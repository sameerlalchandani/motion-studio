/**
 * KineticHeadline: a headline that rises out of its own baseline word by word (or line by line),
 * with chosen words carrying the weight: heavier face, optional meaning colour, a scale that lands,
 * and an optional TextFx `Wipe` underline. Same mask-rise recipe as TextFx.MaskRise (C.reveal,
 * uneven react() offsets), extended with per-word emphasis and an exit.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage, type Meaning } from "../../../style/theme";
import { C, clamp01, exitDur, mix, progress, react, spring, type Ease } from "../../../lib/motion";
import { Wipe } from "../../v2/TextFx";

export type KineticHeadlineProps = {
  /** first frame of the reveal */
  at: number;
  /** headline; "\n" starts a new line (in "line" mode each line is one reveal unit) */
  text: string;
  /** "word": each word rises on its own offset; "line": each line rises as one block */
  mode?: "word" | "line";
  /** emphasised words: zero-based word index across the whole text, or the word itself (punctuation and case ignored) */
  emphasis?: (number | string)[];
  /** colour for emphasised words; omit to keep the text colour and emphasise by weight and scale only */
  emphasisMeaning?: Meaning;
  /** draw a TextFx Wipe underline under each emphasised word as it lands */
  mark?: boolean;
  /** px; default 112 × aspect.unit */
  fontSize?: number;
  weight?: number;
  emphasisWeight?: number;
  /** scale an emphasised word arrives at before it springs down to 1 */
  emphasisScale?: number;
  align?: "left" | "center" | "right";
  maxWidth?: number;
  /** frames for one word's (or line's) rise */
  durFrames?: number;
  /** multiplies the react() offsets: <1 tighter, >1 looser */
  spread?: number;
  ease?: Ease;
  /** frame the words start leaving (rise out the top of their masks); omit to hold */
  outAt?: number;
  style?: React.CSSProperties;
};

const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const MASK: React.CSSProperties = { overflow: "hidden", paddingTop: "0.16em", marginTop: "-0.16em", paddingBottom: "0.12em", marginBottom: "-0.12em" };

/** Headline with word/line mask reveals and weight/scale emphasis on chosen words. */
export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  at, text, mode = "word", emphasis = [], emphasisMeaning, mark = false, fontSize, weight = 600, emphasisWeight = 800,
  emphasisScale = 1.14, align = "left", maxWidth, durFrames = 15, spread = 1, ease = C.reveal, outAt, style,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme, type, aspect } = useStage();
  if (f < at) return null;
  const size = fontSize ?? (aspect.name === "portrait" ? 112 : 128);
  const lines = text.split("\n").map((l) => l.split(" ").filter(Boolean));
  const emphWords = new Set(emphasis.filter((e): e is string => typeof e === "string").map(norm));
  const emphIdx = new Set(emphasis.filter((e): e is number => typeof e === "number"));
  const land = spring({ response: 0.42, damping: 0.8 }, fps);
  const exitFrames = exitDur(size, 1, fps);
  const accent = emphasisMeaning ? theme.meaning[emphasisMeaning] : theme.text;
  const justify = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start";
  const outP = (delay: number) => (outAt === undefined ? 0 : progress(f, outAt + delay, exitFrames, C.leave));
  let gi = 0;

  return (
    <div style={{ fontFamily: type.display, fontSize: size, fontWeight: weight, lineHeight: 1.04, letterSpacing: "-0.02em", color: theme.text, maxWidth, display: "flex", flexDirection: "column", alignItems: justify, textAlign: align, ...style }}>
      {lines.map((words, li) => {
        const lineDelay = react(li, spread * 1.4, fps);
        const lineY = mix(115, 0, progress(f, at + lineDelay, durFrames, ease)) - 145 * outP(react(li, 0.5, fps));
        const row = (
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: "0.24em", justifyContent: justify, transform: mode === "line" ? `translateY(${lineY}%)` : undefined }}>
            {words.map((w) => {
              const i = gi++;
              const isE = emphIdx.has(i) || emphWords.has(norm(w));
              const delay = mode === "word" ? react(i, spread, fps) : lineDelay;
              const y = mode === "word" ? mix(115, 0, progress(f, at + delay, durFrames, ease)) - 145 * outP(react(i, 0.5, fps)) : 0;
              const landAt = at + delay + Math.round(durFrames * 0.3);
              const s = isE ? mix(emphasisScale, 1, land.ease(clamp01((f - landAt) / land.frames))) : 1;
              const word = (
                <span style={{ display: "inline-block", position: "relative", transform: `translateY(${y}%)` }}>
                  <span style={{ display: "inline-block", transform: `scale(${s})`, transformOrigin: "50% 85%", fontWeight: isE ? emphasisWeight : weight, color: isE ? accent : undefined }}>{w}</span>
                  {isE && mark ? <Wipe at={landAt + 2} color={accent} durFrames={10} style={{ left: 0, right: 0, bottom: "0.02em", height: "0.07em" }} /> : null}
                </span>
              );
              return (
                <span key={i} style={mode === "word" ? { display: "inline-block", ...MASK } : { display: "inline-block" }}>
                  {word}
                </span>
              );
            })}
          </div>
        );
        return mode === "line" ? (
          <div key={li} style={MASK}>
            {row}
          </div>
        ) : (
          <React.Fragment key={li}>{row}</React.Fragment>
        );
      })}
    </div>
  );
};
