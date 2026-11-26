/**
 * House caption (patterns CAP-WORD-BLUR-IN, CAP-KEYWORD-SELECT-BOX, CAP-PHRASE-CLEAR).
 * - one phrase (1–5 words) at a time, line 1 fixed at centerY, grows down
 * - each word appears 1 f before it is spoken: 1 frame blurred, then sharp
 * - the current word is bold; earlier words drop to regular muted 1 f before the next word
 * - keyword words get a selection box (2 handles) built over 4 f in a meaning colour; never dim
 * - phrase clears with 1 muted frame then 2 blank frames before the next phrase
 *
 * `look` makes it theme/aspect aware. <Caption> (v1) uses the reference tokens;
 * <StageCaption> (v2) builds the look from useStage().
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { CAPTION, FONT, LEGEND, type LegendKey } from "../style/tokens";
import { useStage, type Meaning } from "../style/theme";
import { prog } from "../lib/anim";
import type { PhraseSpec, Word } from "../lib/timeline";

export type BoxColors = { stroke: string; fill: string };
export type CaptionLook = {
  canvasW: number; centerY: number; fontSize: number; lineHeight: number; maxWidth: number; fontFamily: string;
  active: string; prior: string; weightActive: number; weightPrior: number; boxStrokeWidth: number; handleFill: string;
  boxFor: (key: string | undefined) => BoxColors; shadow?: string;
};

const v1Look: CaptionLook = {
  canvasW: 1080, centerY: CAPTION.centerY, fontSize: CAPTION.fontSize, lineHeight: CAPTION.lineHeight, maxWidth: CAPTION.maxWidth,
  fontFamily: FONT.sans, active: CAPTION.dark.active, prior: CAPTION.dark.prior, weightActive: CAPTION.weightActive,
  weightPrior: CAPTION.weightPrior, boxStrokeWidth: CAPTION.dark.boxStrokeWidth, handleFill: "#FFFFFF",
  boxFor: (k) => (!k || k === "neutral" ? { stroke: CAPTION.dark.boxStroke, fill: CAPTION.dark.boxFill } : LEGEND[k as LegendKey]),
};

const appearAt = (w: Word) => w.startFrame - CAPTION.leadFrames;

const KeywordBox: React.FC<{ startFrame: number; c: BoxColors; look: CaptionLook }> = ({ startFrame, c, look }) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0) return null;
  const [px, py] = CAPTION.box.padding;
  const build = CAPTION.box.buildFrames;
  const handles = prog(f, 0, 1);
  const stroke = prog(f, 1, build - 2);
  const fill = prog(f, 2, build - 2);
  const d = CAPTION.box.handleDiameter;
  const handle = (style: React.CSSProperties): React.CSSProperties => ({
    position: "absolute", width: d, height: d, borderRadius: d, background: look.handleFill,
    border: `${look.boxStrokeWidth}px solid ${c.stroke}`, boxSizing: "border-box", transform: `scale(${handles})`, ...style,
  });
  return (
    <span style={{ position: "absolute", left: -px, right: -px, top: -py, bottom: -py, zIndex: 0, pointerEvents: "none" }}>
      <span style={{ position: "absolute", inset: 0, background: c.fill, opacity: fill }} />
      <span style={{ position: "absolute", inset: 0, border: `${look.boxStrokeWidth}px solid ${c.stroke}`, clipPath: `inset(0 ${(1 - stroke) * 100}% 0 0)` }} />
      <span style={handle({ left: -d / 2, top: -d / 2 })} />
      <span style={handle({ right: -d / 2, bottom: -d / 2 })} />
    </span>
  );
};

type Props = { words: Word[]; phrases: PhraseSpec[]; holdAfterLastFrames?: number; maxHoldFrames?: number; look?: CaptionLook };

export const Caption: React.FC<Props> = ({ words, phrases, holdAfterLastFrames = 24, maxHoldFrames = 24, look = v1Look }) => {
  const frame = useCurrentFrame();
  const { greyFrames, blankFrames } = CAPTION.clear;
  const clearAtOf = (k: number) => {
    const p = phrases[k];
    const next = phrases[k + 1];
    const lastEnd = words[p.to].endFrame;
    return next ? Math.min(appearAt(words[next.from]) - blankFrames, lastEnd + maxHoldFrames + greyFrames) : lastEnd + holdAfterLastFrames;
  };
  const active = phrases.findIndex((p, k) => frame >= appearAt(words[p.from]) && frame < clearAtOf(k));
  if (active < 0) return null;
  const p = phrases[active];
  const greyPhase = frame >= clearAtOf(active) - greyFrames;

  const visible: number[] = [];
  for (let i = p.from; i <= p.to; i++) if (frame >= appearAt(words[i])) visible.push(i);
  const lastVisible = visible[visible.length - 1];

  return (
    <div
      style={{
        position: "absolute", left: (look.canvasW - look.maxWidth) / 2, width: look.maxWidth, top: look.centerY - look.lineHeight / 2,
        display: "flex", flexWrap: "wrap", justifyContent: "center", alignContent: "flex-start", columnGap: `${CAPTION.wordGapEm}em`,
        fontFamily: look.fontFamily, fontSize: look.fontSize, lineHeight: `${look.lineHeight}px`, zIndex: 50, textShadow: look.shadow,
      }}
    >
      {visible.map((i) => {
        const w = words[i];
        const boxed = p.box?.includes(i);
        const nextAppear = i < p.to ? appearAt(words[i + 1]) : Infinity;
        const isActive = boxed || (i === lastVisible && frame < nextAppear - 1);
        const dim = greyPhase || !isActive;
        const sinceAppear = frame - appearAt(w);
        const first = sinceAppear < CAPTION.reveal.blurFrames;
        return (
          <span key={i} style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
            {boxed && !greyPhase ? <KeywordBox startFrame={appearAt(w) + CAPTION.box.lagFrames} c={look.boxFor(p.legend?.[i] as string | undefined)} look={look} /> : null}
            <span style={{
              position: "relative", zIndex: 1, color: dim ? look.prior : look.active, fontWeight: dim ? look.weightPrior : look.weightActive,
              filter: first ? `blur(${CAPTION.reveal.blurPx}px)` : undefined, opacity: first ? CAPTION.reveal.opacityFirstFrame : 1,
            }}>
              {w.text}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** v2 caption: look from the stage (theme × aspect × chosen text face). Legend keys are Meaning names. */
export const StageCaption: React.FC<Omit<Props, "look"> & { weightActive?: number; weightPrior?: number }> = ({ weightActive = 700, weightPrior = 400, ...rest }) => {
  const { theme, aspect, type } = useStage();
  const look: CaptionLook = {
    canvasW: aspect.W, centerY: aspect.caption.centerY, fontSize: aspect.caption.fontSize, lineHeight: aspect.caption.lineHeight,
    maxWidth: aspect.caption.maxWidth, fontFamily: type.text, active: theme.text, prior: theme.textMuted,
    weightActive, weightPrior, boxStrokeWidth: 2, handleFill: theme.box.handle,
    boxFor: (k) => (!k || k === "neutral" ? { stroke: theme.box.stroke, fill: theme.box.fill } : theme.meaningBox(k as Meaning)),
  };
  return <Caption {...rest} look={look} />;
};
