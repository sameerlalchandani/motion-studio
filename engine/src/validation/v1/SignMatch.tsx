/**
 * Validation 01 · representative test: Scenes 7 + 8 of "How a passkey replaces your password".
 *   Scene 7 "Your phone signs it, after a quick face or fingerprint check."
 *     The seal (private key) lifts out of its well and waits over the challenge card while a biometric
 *     ring closes, then stamps the card. Check first, then sign. The seal goes back home.
 *   Scene 8 "The site checks the signature with the public key. A match. You're in."
 *     The stamped card rides the wire to the site. The stencil (public key) lifts, hunts over the imprint
 *     (two ticks, just short) and snaps on "match": the signature move (U-OBJ-CONVERGE-HOLD-SNAP-LOCK).
 *     The sign-in button morphs to "Signed in" (U-UI-SINGLE-CONTAINER-STATE-MORPH).
 *
 * Layers: A grammar (StageCaption + meaning keyword boxes) around B techniques. Every value is a function
 * of the frame; colours come from the theme; timing comes from beats.ts (estimated, no VO).
 * Portrait is a vertical world the camera trucks through; landscape shows both parties side by side.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StageProvider, useStage, type AspectName, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C, LIB, arc, clamp01, mix, progress, springTo, tween, wiggle } from "../../lib/motion";
import { Environment, ContactShadow } from "../../components/v2/Environment";
import { StageCaption } from "../../components/Caption";
import { AppWindow, PhoneFrame2D } from "../../components/library/ui";
import { ProgressRing } from "../../components/library/data";
import { carryRect } from "../../components/library/transitions";
import { CameraRig, type RigKey, type RigState } from "../../components/library/space";
import { ChallengeCard, KeyTray, Seal, SealWell, SignInButton, StageLabel, Stencil } from "./objects";
import { ARRIVE, DEPART, F, IMPACT, PHRASES, STAMP_FALL, TRAVEL, t } from "./beats";

export const TYPE: TypeSet = { display: "Bricolage Grotesque", text: "Manrope", mono: "Geist Mono" };
const CODE = "7F3A 91C2";

// ---------------------------------------------------------------- layout per aspect (world px)
type Pt = { x: number; y: number };
type Layout = {
  phone: { x: number; y: number; w: number };
  site: { x: number; y: number; w: number; h: number };
  card: { w: number; h: number };
  D: number; // seal / imprint / stencil diameter
  cardOnPhone: Pt; cardOnSite: Pt; // card centres
  well: Pt; tray: Pt & { s: number }; button: Pt & { w: number; h: number };
  header: Pt & { w: number };
  wire: [Pt, Pt];
  cam: { start: Partial<RigState>; push: Partial<RigState>; site: Partial<RigState> };
};

const LAYOUT: Record<AspectName, Layout> = {
  // Vertical world: site window on top, wire down the centre, phone below. The camera trucks with the card.
  portrait: {
    phone: { x: 340, y: 1700, w: 400 },
    site: { x: 110, y: 560, w: 760, h: 580 },
    card: { w: 300, h: 290 }, D: 124,
    cardOnPhone: { x: 540, y: 1990 }, cardOnSite: { x: 540, y: 808 },
    well: { x: 540, y: 2300 }, tray: { x: 225, y: 780, s: 150 }, button: { x: 540, y: 1050, w: 260, h: 76 },
    header: { x: 540, y: 1788, w: 380 },
    wire: [{ x: 540, y: 1140 }, { x: 540, y: 1700 }],
    cam: { start: { y: 1104, z: 0 }, push: { z: 70 }, site: { y: -120, z: 0 } }, // site view keeps the phone header below frame (IG bar)
  },
  // Side by side: phone left, site right, wire across. The width carries the story, so the camera only re-weights.
  landscape: {
    phone: { x: 275, y: 217, w: 330 },
    site: { x: 820, y: 150, w: 900, h: 600 },
    card: { w: 232, h: 224 }, D: 96,
    cardOnPhone: { x: 440, y: 440 }, cardOnSite: { x: 1150, y: 440 },
    well: { x: 440, y: 706 }, tray: { x: 1440, y: 418, s: 130 }, button: { x: 1150, y: 668, w: 230, h: 64 },
    header: { x: 440, y: 270, w: 310 },
    wire: [{ x: 605, y: 440 }, { x: 820, y: 440 }],
    cam: { start: { x: -120, z: 90 }, push: { z: 120 }, site: { x: 90, z: 50 } },
  },
};

const PRINT_Y = 0.69; // imprint centre as a share of the card height (below the code)
const imprintOf = (L: Layout, c: Pt): Pt => ({ x: c.x, y: c.y - L.card.h / 2 + L.card.h * PRINT_Y });

// ---------------------------------------------------------------- colour helper (mixes two theme tokens)
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixColor = (a: string, b: string, p: number) => {
  if (p <= 0) return a;
  if (p >= 1) return b;
  const A = hex(a), B = hex(b);
  return `#${A.map((v, i) => Math.round(mix(v, B[i], p)).toString(16).padStart(2, "0")).join("")}`;
};

// ---------------------------------------------------------------- state curves (pure functions of frame)
const LIFT_START = F.signs + 4; // after a 4 f anticipation sink
const LIFT_DUR = 18;
const HOME_AT = IMPACT + 7; // the seal goes home before the card leaves: the key stays
const HOME_DUR = 16;
const HOVER_SCALE = 1.16;

/** Seal: position, scale, lift (0..1). */
const sealState = (f: number, L: Layout) => {
  const home = L.well;
  const hover = imprintOf(L, L.cardOnPhone);
  if (f < F.signs) return { ...home, s: 1, lift: 0 };
  if (f < LIFT_START) {
    const p = progress(f, F.signs, 4, C.wind);
    return { x: home.x, y: home.y + 5 * p, s: 1 - 0.02 * p, lift: 0 };
  }
  if (f < F.stamp) {
    const p = arc(f, LIFT_START, { x: home.x, y: home.y + 5 }, hover, { dur: LIFT_DUR });
    const k = progress(f, LIFT_START, LIFT_DUR, C.land);
    const w = wiggle(f, { x: 2, y: 2 }, { start: LIFT_START + LIFT_DUR, seed: 5, freq: 0.6 });
    return { x: p.x + w.x, y: p.y + w.y, s: mix(0.98, HOVER_SCALE, k), lift: k };
  }
  if (f < IMPACT) {
    const p = progress(f, F.stamp, STAMP_FALL, LIB["in.cubic"]); // fastest at contact
    return { ...hover, s: mix(HOVER_SCALE, 1, p), lift: 1 - p };
  }
  if (f < HOME_AT) return { ...hover, s: springTo(f, IMPACT, 0.95, 1, { response: 0.25, damping: 0.6 }), lift: 0 };
  const p = arc(f, HOME_AT, hover, home, { dur: HOME_DUR });
  const k = progress(f, HOME_AT, HOME_DUR, C.land);
  const up = Math.sin(Math.PI * k); // lifts off the card, sets down in the well
  return { x: p.x, y: p.y, s: 1 + 0.06 * up, lift: 0.35 * up };
};

const T1 = F.key + 4; // stencil ticks: 16° → 8° → 3°, closing the height, then snap on "match"
const T2 = F.key + 12;
/** Stencil: position, rotation, scale, lift. */
const stencilState = (f: number, L: Layout) => {
  const home = { x: L.tray.x, y: L.tray.y };
  const target = imprintOf(L, L.cardOnSite);
  if (f < F.publicKey) return { ...home, r: 0, s: 1, lift: 0 };
  if (f >= F.match) return { ...target, r: 0, s: 1, lift: 0 }; // the snap: one frame
  const hgt = f < T1 ? 30 : f < T2 ? tween(f, T1, 4, 30, 16, C.whip) : tween(f, T2, 4, 16, 9, C.whip);
  const p = arc(f, F.publicKey, home, { x: target.x, y: target.y - 30 }, { dur: 14 });
  const k = progress(f, F.publicKey, 14, C.land);
  const r = f < T1 ? mix(0, 16, k) : f < T2 ? tween(f, T1, 4, 16, 8, C.whip) : tween(f, T2, 4, 8, 3, C.whip);
  const hunt = wiggle(f, { x: 1.5 }, { start: F.publicKey + 14, seed: 8, freq: 1.2 });
  return { x: p.x + hunt.x, y: p.y + (30 - hgt), r, s: mix(1, 1.08, k), lift: k };
};

const cardRect = (f: number, L: Layout) => {
  const { w, h } = L.card;
  const a = { x: L.cardOnPhone.x - w / 2, y: L.cardOnPhone.y - h / 2, w, h };
  const b = { x: L.cardOnSite.x - w / 2, y: L.cardOnSite.y - h / 2, w, h };
  const r = carryRect(f, DEPART, TRAVEL, a, b, { ease: C.heavy });
  const travelling = f >= DEPART && f < ARRIVE ? Math.sin(Math.PI * r.p) : 0;
  const kick = f >= IMPACT && f < IMPACT + 8 ? 3 * (1 - progress(f, IMPACT, 8, C.land)) : 0; // the stamp pushes the card
  const bump = f >= ARRIVE ? springTo(f, ARRIVE, 0.97, 1, { response: 0.35, damping: 0.65 }) : 1; // the pad receives it
  return { x: r.x, y: r.y + kick, elevation: 10 + 26 * travelling, scale: bump };
};

// ---------------------------------------------------------------- scene
const Wire: React.FC<{ L: Layout }> = ({ L }) => {
  const { theme, aspect } = useStage();
  const [a, b] = L.wire;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={theme.textFaint} strokeOpacity={0.75} strokeWidth={5 * aspect.unit} strokeLinecap="round" />
    </svg>
  );
};

const abs = (x: number, y: number, extra?: React.CSSProperties): React.CSSProperties => ({ position: "absolute", left: x, top: y, ...extra });

const World: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect } = useStage();
  const L = LAYOUT[aspect.name];
  const M = theme.meaning;
  const sitePrint = imprintOf(L, L.cardOnSite);

  const seal = sealState(f, L);
  const sten = stencilState(f, L);
  const card = cardRect(f, L);
  const snapped = progress(f, F.match, 6, LIB["out.sine"]); // colour flips never spring
  const codeColor = mixColor(M.energy, theme.text, progress(f, IMPACT, 8, LIB["out.sine"])); // answered → neutral
  const ink = mixColor(M.brand, M.ok, snapped);
  const stencilTone = mixColor(M.cold, M.ok, snapped);
  const ringOn = clamp01(progress(f, F.quick - 4, 4) * (1 - progress(f, IMPACT, 5)));
  const ringD = L.D * 1.42;
  const hover = imprintOf(L, L.cardOnPhone);
  const snapP = progress(f, F.match, 24, LIB["out.expo"]);
  const punch = springTo(f, F.match, 1, 1.035, { response: 0.3, damping: 0.8 });
  const pad = { w: L.card.w + 28 * aspect.unit, h: L.card.h + 28 * aspect.unit };

  return (
    <AbsoluteFill style={{ transform: `scale(${punch})`, transformOrigin: `${sitePrint.x}px ${sitePrint.y}px` }}>
      <Wire L={L} />
      {/* the website */}
      <div style={abs(L.site.x, L.site.y)}>
        <AppWindow at={-60} enter="cut" url="example.com" width={L.site.w} height={L.site.h} />
      </div>
      <div style={abs(L.cardOnSite.x - pad.w / 2, L.cardOnSite.y - pad.h / 2, { width: pad.w, height: pad.h, borderRadius: pad.w * 0.08, border: `2px dashed ${theme.hairline}`, background: theme.ground, opacity: 0.9 })} />
      <div style={abs(L.tray.x - L.tray.s / 2, L.tray.y - L.tray.s / 2)}>
        <KeyTray W={L.tray.s} H={L.tray.s} />
      </div>
      <div style={abs(L.tray.x - 140, L.tray.y + L.tray.s / 2 + 12 * aspect.unit)}>
        <StageLabel text="Public key" width={280} />
      </div>
      <div style={abs(L.button.x, L.button.y, { transform: "translate(-50%, -50%)" })}>
        <SignInButton W={L.button.w} H={L.button.h} done={progress(f, F.youre, 16, C.heavy)} okColor={M.ok} />
      </div>
      {/* the phone */}
      <div style={abs(L.phone.x, L.phone.y)}>
        <PhoneFrame2D at={-60} enter="cut" width={L.phone.w} />
      </div>
      <div style={abs(L.header.x - L.header.w / 2, L.header.y)}>
        <StageLabel text="Sign in to example.com" width={L.header.w} k={0.82} />
      </div>
      <div style={abs(L.well.x - (L.D * 1.22) / 2, L.well.y - (L.D * 1.22) / 2)}>
        <SealWell D={L.D * 1.22} />
      </div>
      <div style={abs(L.well.x - 140, L.well.y + L.D * 0.61 + 12 * aspect.unit)}>
        <StageLabel text="Private key" width={280} />
      </div>
      {/* the challenge card (the payload) */}
      <div style={abs(card.x, card.y, { transform: `scale(${card.scale})` })}>
        <ChallengeCard
          W={L.card.w} H={L.card.h} D={L.D} code={CODE} codeColor={codeColor} elevation={card.elevation}
          imprint={f >= IMPACT ? 1 : 0} imprintInk={ink} imprintAt={{ x: L.card.w / 2, y: L.card.h * PRINT_Y }}
        />
      </div>
      {/* biometric check: the ring closes around the waiting seal */}
      {ringOn > 0.001 ? (
        <div style={abs(hover.x - ringD / 2, hover.y - ringD / 2, { opacity: ringOn })}>
          <ProgressRing value={1} at={F.quick - 2} dur={F.check - F.quick + 2} ease={LIB["inOut.sine"]} size={ringD} thickness={0.07} tone="brand" center="none" />
        </div>
      ) : null}
      {/* the seal (private key) */}
      {seal.lift > 0.05 ? <ContactShadow x={seal.x} y={seal.y + L.D * 0.55} width={L.D * 0.9} lift={seal.lift * 60} /> : null}
      <div style={abs(seal.x - L.D / 2, seal.y - L.D / 2, { transform: `scale(${seal.s})` })}>
        <Seal D={L.D} lift={seal.lift} tone={M.brand} />
      </div>
      {/* the stencil (public key) */}
      <div style={abs(sten.x - L.D / 2, sten.y - L.D / 2, { transform: `rotate(${sten.r}deg) scale(${sten.s})` })}>
        <Stencil D={L.D} tone={stencilTone} lift={sten.lift} />
      </div>
      {/* the snap ring */}
      {f >= F.match && snapP < 1 ? (
        <svg style={abs(0, 0, { overflow: "visible" })} width={1} height={1}>
          <circle cx={sitePrint.x} cy={sitePrint.y} r={mix(L.D * 0.5, L.D * 1.6, snapP)} fill="none" stroke={M.ok} strokeWidth={4 * aspect.unit} strokeOpacity={1 - progress(f, F.match, 24)} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Caption scrim (Layer A CAP-SCRIM-BAND): a soft ground-coloured band behind the caption so the wire and the
 * set never run through the words. Screen space, feathered, theme ground only.
 */
const CaptionScrim: React.FC = () => {
  const { theme, aspect } = useStage();
  const c = aspect.caption;
  const half = c.lineHeight * 1.6;
  const top = c.centerY - half;
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top: top - half * 0.6, height: half * 3.2, pointerEvents: "none",
      background: `linear-gradient(180deg, transparent 0%, ${theme.ground}E6 22%, ${theme.ground}E6 74%, transparent 100%)`,
    }} />
  );
};

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect } = useStage();
  const ok = useFontsGate();
  if (!ok) return null;
  const L = LAYOUT[aspect.name];
  const keys: RigKey[] = [
    { at: F.your, dur: 40, ease: C.drift, ...L.cam.push },
    { at: DEPART - 4, dur: 38, ease: C.heavy, ...L.cam.site }, // follows the card, arriving with it
  ];
  const tints = [
    { color: theme.meaning.brand, strength: 0.55 * progress(f, 0, 30, C.drift) * (1 - progress(f, DEPART, 30, C.drift)) },
    { color: theme.meaning.cold, strength: 0.5 * progress(f, DEPART, 30, C.drift) * (1 - progress(f, F.match, 12, C.drift)) },
    { color: theme.meaning.ok, strength: 0.6 * progress(f, F.match, 14, LIB["out.sine"]) },
  ];
  return (
    <AbsoluteFill>
      <Environment tints={tints} seed={11} />
      <CameraRig keys={keys} start={L.cam.start} breath={2} seed={4}>
        <World />
      </CameraRig>
      {aspect.name === "portrait" ? <CaptionScrim /> : null /* landscape: the caption sits on clear floor */}
      <StageCaption words={t.words} phrases={PHRASES} />
    </AbsoluteFill>
  );
};

export const SignMatch: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);
