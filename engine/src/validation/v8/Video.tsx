/**
 * val8 · "Attention is finite": representative test = scene 3 (turn) + scene 4 (payoff), 10 s.
 * Piece f228–528 (see docs/validation/08-abstract-attention/storyboard.md).
 *
 * S3  "Say yes to one thing, / and everything else dims."  On "yes" the chosen light starts drawing
 *     light from the six others along threads of motes (signature move). Its share is 1 − Σ others.
 * S4  Light leaves the S3 words in reading order; the camera pushes in on the chosen light while the
 *     others fall out of focus; the thesis builds dim-to-ink, larger; on "something" one ember goes out
 *     and its last light joins the yes.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { StageProvider, per, useStage, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { Environment } from "../../components/v2/Environment";
import { CameraRig, rigAt, type RigKey } from "../../components/library/space";
import { C, mix, noise1, progress, wiggle } from "../../lib/motion";
import { CHOSEN, PUSH, T, restPoints, schedule, shares, type Pt } from "./field";
import { LightField } from "./LightField";
import { InkLine, type InkWord } from "./InkLine";

export const TYPE: TypeSet = { display: "Instrument Serif", text: "Instrument Serif", mono: "Geist Mono" };
export const DURATION = T.end;

const w = (text: string, at: number, extra: Partial<InkWord> = {}): InkWord => ({ text, at, ...extra });

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { aspect, isPortrait } = useStage();
  const { W, H } = aspect;

  const rest = useMemo(() => restPoints(aspect.name, W, H), [aspect.name, W, H]);
  const sch = useMemo(() => schedule(rest, aspect.name), [rest, aspect.name]);

  // living detail: each light drifts on its own seeded noise (never a visible loop)
  const amp = 7 * (isPortrait ? 1 : 1.1);
  const pts: Pt[] = rest.map((p, i) => {
    const d = wiggle(f, { x: amp, y: amp * 0.8 }, { freq: 0.16, seed: 11 + i * 5, fps, fadeInFrames: 1 });
    return { x: p.x + d.x, y: p.y + d.y };
  });
  const sh = shares(f, sch, aspect.name);

  // camera: push so the chosen light lands at PUSH.to, scaled by k (2.5D rig, perspective = 1.6 W)
  const P = W * 1.6;
  const { to, k } = PUSH[aspect.name];
  const c0 = rest[CHOSEN];
  const key: RigKey = {
    at: T.push, dur: T.pushDur, ease: C.heavy,
    x: c0.x - W / 2 - (to[0] * W - W / 2) / k,
    y: c0.y - H / 2 - (to[1] * H - H / 2) / k,
    z: P * (1 - 1 / k),
  };
  const rig = rigAt(f, [key]);
  const kNow = P / (P - rig.z);
  const chosenScreen = { x: W / 2 + kNow * (pts[CHOSEN].x - W / 2 - rig.x), y: H / 2 + kNow * (pts[CHOSEN].y - H / 2 - rig.y) };
  const pushP = progress(f, T.push, T.pushDur, C.heavy);
  const transferP = progress(f, T.transfer, 60, C.drift);
  const breathe = 1 + 0.025 * noise1(f / fps * 0.5, 4);

  // type (sizes from the typography guide's scale, as fractions of frame width)
  const s3 = per(aspect.name, {
    portrait: { size: Math.round(W * 0.068), left: Math.round(W * 0.093), top: Math.round(H * 0.665) },
    landscape: { size: Math.round(W * 0.04), left: Math.round(W * 0.083), top: Math.round(H * 0.705) },
  });
  const pay = per(aspect.name, {
    portrait: { size: Math.round(W * 0.104), left: 0, top: Math.round(H * 0.55), width: W, align: "center" as const },
    landscape: { size: Math.round(W * 0.058), left: Math.round(W * 0.45), top: Math.round(H * 0.36), width: Math.round(W * 0.5), align: "left" as const },
  });
  const P_ = T.pay;
  const payLines: InkWord[][] = isPortrait
    ? [[w("Every", P_[0]), w("yes", P_[1], { italic: true })], [w("is", P_[2]), w("a", P_[3]), w("no", P_[4], { italic: true })], [w("to", P_[5]), w("something", P_[6]), w("else.", P_[7])]]
    : [[w("Every", P_[0]), w("yes", P_[1], { italic: true }), w("is", P_[2]), w("a", P_[3]), w("no", P_[4], { italic: true })], [w("to", P_[5]), w("something", P_[6]), w("else.", P_[7])]];

  return (
    <AbsoluteFill>
      {/* the room's key light gathers above the chosen light as it takes the budget */}
      <Environment seed={8} keyX={mix(0.5, chosenScreen.x / W, 0.55 * transferP)} keyY={mix(-0.05, chosenScreen.y / H - 0.35, 0.35 * transferP)} />
      <CameraRig keys={[key]} breath={2.5} seed={8}>
        <LightField f={f} pts={pts} shares={sh} sch={sch} defocus={mix(0, 5.5, pushP)} breathe={breathe} />
      </CameraRig>
      <InkLine
        ghostAt={T.l1Ghost}
        exitAt={T.textExit}
        size={s3.size}
        style={{ left: s3.left, top: s3.top }}
        lines={[
          [w("Say", T.l1[0]), w("yes", T.l1[1], { italic: true }), w("to", T.l1[2]), w("one", T.l1[3]), w("thing,", T.l1[4])],
        ]}
      />
      <InkLine
        ghostAt={T.l2Ghost}
        exitAt={T.textExit + 5}
        size={s3.size}
        style={{ left: s3.left, top: s3.top + s3.size * 1.1 }}
        lines={[[w("and", T.l2[0]), w("everything", T.l2[1]), w("else", T.l2[2]), w("dims.", T.l2[3], { settleAt: T.dimsFall })]]}
      />
      <InkLine ghostAt={T.payGhost} size={pay.size} align={pay.align} style={{ left: pay.left, top: pay.top, width: pay.width }} lines={payLines} />
    </AbsoluteFill>
  );
};

const Gate: React.FC = () => (useFontsGate() ? <Stage /> : null);

export const Val8: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Gate />
  </StageProvider>
);
