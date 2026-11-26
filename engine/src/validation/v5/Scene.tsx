/**
 * val5 representative test: Tally storyboard scenes 3 + 4 as one continuous shot (no cuts).
 *   S3 "Every line becomes an item."  scan → each printed line lifts off the photo and lands as an app
 *      row (signature move) → the photo is absorbed into the header thumbnail → total counts up.
 *   S4 "Tap who had what. Shared plates split themselves."  chips arrive; touch flow assigns prawns to
 *      Rhea + Jai, then pastéis to Everyone (cascade); balances count (landscape: Balances panel).
 * Type: Bricolage Grotesque (headline: warm, a little playful, friends on a trip) · Manrope (consumer
 * app UI) · Geist Mono (receipt print and every amount). Meaning: brand = Tally / your selection,
 * ok = assigned.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { StageProvider, useStage, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { Environment, shadow } from "../../components/v2/Environment";
import { PhoneFrame2D } from "../../components/library/ui";
import { KineticHeadline } from "../../components/library/type";
import { CameraRig } from "../../components/library/space";
import { carryRect, type Rect } from "../../components/library/transitions";
import { LIB, dur, mix, progress, springTo, wiggle } from "../../lib/motion";
import { F, ITEMS, liftAt } from "./beats";
import { LINE, PHOTO, PAPER, UI, chipL, layoutFor, lineCentreInPhoto, lpt, lrect, rowRect, type Layout } from "./layout";
import { ReceiptPhoto } from "./ReceiptPhoto";
import { ItemRow } from "./ItemRow";
import { TallyScreen } from "./TallyScreen";
import { TapDot } from "./TapDot";
import { Ledger } from "./Ledger";

export const TYPE: TypeSet = { display: "Bricolage Grotesque", text: "Manrope", mono: "Geist Mono" };

/** floating capture card (landscape): resting tilt + slow living drift */
const cardPose = (L: Layout, f: number) => {
  if (!L.photoFloats) return { rot: 0, y: 0 };
  const w = wiggle(f, { r: 0.6, y: 5 }, { freq: 0.3, seed: 4, fadeInFrames: 1 });
  return { rot: 2.2 + w.r, y: w.y };
};

const rotateAbout = (p: { x: number; y: number }, c: { x: number; y: number }, deg: number) => {
  const a = (deg * Math.PI) / 180;
  const dx = p.x - c.x, dy = p.y - c.y;
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) };
};

const World: React.FC<{ L: Layout }> = ({ L }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme } = useStage();
  const g = L.phone;
  const s0 = L.photo.w / PHOTO.w;
  const photoC = { x: L.photo.x + L.photo.w / 2, y: L.photo.y + L.photo.h / 2 };
  const thumb = lrect(g, UI.thumb.x, UI.thumb.y, UI.thumb.w, UI.thumb.h);

  // ---- line flights: frozen source = where the line is on the (posed) photo at its lift frame
  const flights = useMemo(
    () =>
      ITEMS.map((_, i) => {
        const start = liftAt(i);
        const pose = cardPose(L, start);
        const c = lineCentreInPhoto(i);
        const raw = { x: L.photo.x + c.x * s0, y: L.photo.y + c.y * s0 };
        const ctr = rotateAbout(raw, photoC, pose.rot);
        const w = LINE.w * s0, h = LINE.h * s0;
        const from: Rect = { x: ctr.x - w / 2, y: ctr.y + pose.y - h / 2, w, h };
        const to = rowRect(g, i);
        const d = dur(Math.hypot(to.x - from.x, to.y - from.y), 1.15, fps);
        return { from, to, start, d, rot: PAPER.rot + pose.rot };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [L, fps],
  );
  const landFrames = flights.map((x) => x.start + x.d);

  // ---- photo: scan, then absorbed into the header thumbnail (U-UI-ITEM-ABSORBED-BY-TARGET)
  const absorbDur = dur(Math.hypot(thumb.x - L.photo.x, thumb.y - L.photo.y), 1.2, fps);
  const pr = carryRect(f, F.absorbAt, absorbDur, L.photo, thumb, { arc: L.photoFloats, radius: [L.photoFloats ? 18 : 14 * g.k, 8 * g.k] });
  const pose = cardPose(L, f);
  const landed = F.absorbAt + absorbDur;
  const receive = f >= landed ? springTo(f, landed, 1.14, 1, { response: 0.32, damping: 0.6 }, fps) : 1;
  const scan = progress(f, -4, F.scanEnd + 4, LIB["inOut.sine"]);
  const scanVis = 1 - progress(f, F.scanEnd, 8);
  const lifted = ITEMS.map((_, i) => progress(f, liftAt(i), 3));
  const elev = L.photoFloats ? mix(44, 3, pr.p) : mix(8, 3, pr.p);

  // ---- touch path (arrival frames), in world px
  const rowCentre = (i: number) => lpt(g, 170, UI.rowsTop + i * UI.rowH + UI.rowCardH / 2);
  const chip = (i: number) => lpt(g, chipL(i).x, chipL(i).y);
  const path = [
    { ...lpt(g, 300, 790), frame: F.tapIn },
    { ...rowCentre(2), frame: F.tapPrawns - 1 },
    { ...chip(2), frame: F.tapR - 1 },
    { ...chip(3), frame: F.tapJ - 1 },
    { ...rowCentre(4), frame: F.tapPasteis - 1 },
    { ...lpt(g, UI.everyone.x + UI.everyone.w / 2, UI.everyone.y + UI.everyone.h / 2), frame: F.tapAll - 1 },
    { ...lpt(g, 230, UI.rowsTop + 3 * UI.rowH + UI.rowCardH / 2 + 4), frame: F.hoverNext },
  ];

  return (
    <CameraRig keys={L.cam} breath={L.breath}>
      <div style={{ position: "absolute", left: g.left, top: g.top }}>
        <PhoneFrame2D at={0} enter="cut" width={g.width} time="21:52">
          <TallyScreen k={g.k} landFrames={landFrames} scan={scan} />
        </PhoneFrame2D>
      </div>
      {L.ledger ? <Ledger x={L.ledger.x} y={L.ledger.y} w={L.ledger.w} at={F.assignIn + 4} /> : null}
      <div
        style={{
          position: "absolute", left: pr.x, top: pr.y, width: pr.w, height: pr.h, borderRadius: pr.radius, overflow: "hidden",
          transform: `translateY(${pose.y * (1 - pr.p)}px) rotate(${pose.rot * (1 - pr.p)}deg) scale(${receive})`,
          boxShadow: shadow(theme, elev), border: `1px solid ${theme.hairline}`,
        }}
      >
        <div style={{ width: PHOTO.w, height: PHOTO.h, transform: `scale(${pr.w / PHOTO.w})`, transformOrigin: "0 0" }}>
          <ReceiptPhoto scan={scan} scanVis={scanVis} lifted={lifted} />
        </div>
      </div>
      {flights.map((fl, i) => (
        <ItemRow key={i} i={i} from={fl.from} to={fl.to} fromRot={fl.rot} start={fl.start} durFrames={fl.d} fromFont={16.5 * s0} k={g.k} />
      ))}
      <TapDot path={path} clicks={[F.tapPrawns, F.tapR, F.tapJ, F.tapPasteis, F.tapAll]} at={F.tapIn} size={40 * g.k} />
    </CameraRig>
  );
};

const Stage: React.FC = () => {
  const { theme, aspect } = useStage();
  const fontsOk = useFontsGate();
  const L = useMemo(() => layoutFor(aspect.name), [aspect.name]);
  if (!fontsOk) return null;
  const h = L.headline;
  return (
    <AbsoluteFill>
      <Environment tint={theme.meaning.brand} tintStrength={0.32} seed={5} keyX={aspect.name === "landscape" ? 0.3 : 0.5} />
      <World L={L} />
      <div style={{ position: "absolute", left: h.x, top: h.y }}>
        <KineticHeadline at={1} outAt={F.superAOut} text="Every line becomes an item." emphasis={["item"]} emphasisMeaning="brand" fontSize={h.size} maxWidth={h.maxWidth} />
      </div>
      <div style={{ position: "absolute", left: h.x, top: h.y }}>
        <KineticHeadline at={F.superBAt} text="Tap who had what." emphasis={["who"]} emphasisMeaning="brand" fontSize={h.size} maxWidth={h.maxWidth} />
      </div>
    </AbsoluteFill>
  );
};

export const TallyItemiseAssign: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);
