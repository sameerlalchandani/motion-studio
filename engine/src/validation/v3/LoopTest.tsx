/**
 * Validation 3 ("Loop" smart bottle, premium product film): representative test of storyboard
 * scenes S3 + S4 (film 5.0–14.6 s, estimated timing, no VO).
 *
 *  S3  "When it's time, the cap glows."  3D hero at a 3/4 angle, slow push; the cap's light ring ignites
 *      on "glows" and breathes; supers set as a hierarchy stack (sans setup, italic-serif payoff).
 *  S4  "Every sip is counted,"  the bottle lifts and tips toward the lens (a sip with no person), sets
 *      down, the reminder light goes out; "+250 ml" is tethered to the cap (Callout).
 *      "and your whole day fills one ring."  the camera cranes over the cap; the ring starts filling as a
 *      lit arc; SIGNATURE: anchor-locked match cut to the app ring at the same centre, radius and
 *      stroke, the fill continuing through the cut; the phone is revealed by a pull-back around the
 *      fixed ring while the litre counter stays locked to the fill.
 *
 * Type: Instrument Sans (text), Instrument Serif italic (one accent line), Geist Mono (figures).
 * Meaning colour: cold = the reminder light and intake (one meaning colour in both scenes).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StageProvider, per, useStage, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C, LIB, mix, progress, react, wiggle } from "../../lib/motion";
import { Environment } from "../../components/v2/Environment";
import { Cut } from "../../components/v2/TextFx";
import { Studio } from "../../three/Studio";
import { Callout, KineticHeadline } from "../../components/library/type";
import { PhoneFrame2D, phoneHeight } from "../../components/library/ui";
import { Counter, ProgressRing } from "../../components/library/data";
import { Bottle3D, BOTTLE, FloorShadow } from "./Bottle3D";
import { F, FILL, DAY_L, GOAL_L, SWEEP_DUR, SWEEP_EASE, fillAt, glowAt, sipAt, tintAt } from "./beats";
import { RING, RING_THICKNESS, cameraAt, project } from "./camera";

export const TYPE: TypeSet = { display: "Instrument Serif", text: "Instrument Sans", mono: "Geist Mono" };

/* ---------------------------------------------------------------- 3D hero (before the cut) */

const Hero3D: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const cam = cameraAt(f, aspect.name);
  const sip = sipAt(f);
  const drift = wiggle(f, { yaw: 0.04, roll: 0.008 }, { freq: 0.2, seed: 11 });
  const calm = 1 - progress(f, F.crane, 24, C.drift); // the bottle settles square as the camera rises
  // as the camera rises the bottle turns its etched mark aside (seen from above it would read inverted)
  const yaw = mix(mix(-0.42, -0.12, progress(f, 0, F.crane, C.drift)), -1.25, 1 - calm) + drift.yaw * calm;
  return (
    <Studio theme={theme.name} width={aspect.W} height={aspect.H} camera={cam} floorY={0}>
      <FloorShadow theme={theme.name} lift={sip.lift} />
      <Bottle3D
        theme={theme.name}
        type={type}
        glow={glowAt(f)}
        arc={f >= F.sweep ? fillAt(f) : 0}
        position={[0, sip.lift, 0]}
        rotation={[sip.tip, yaw, drift.roll * calm]}
      />
    </Studio>
  );
};

/** "+250 ml" tethered to the cap's left edge, re-projected every frame (the camera keeps drifting). */
const SipCallout: React.FC = () => {
  const f = useCurrentFrame();
  const { aspect } = useStage();
  if (f < F.callout || f >= F.crane + 16) return null;
  const p = project(cameraAt(f, aspect.name), aspect.name, [-BOTTLE.capR * 0.97, BOTTLE.capTop - 0.16, 0]);
  const off = per(aspect.name, { portrait: { x: -150, y: -120 }, landscape: { x: -220, y: -100 } });
  return (
    <Callout at={F.callout} outAt={F.calloutOut} point={p} label={{ x: p.x + off.x, y: p.y + off.y }} text="+250 ml" meaning="cold" />
  );
};

/* ---------------------------------------------------------------- 2D app (after the cut) */

const AppRing: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const L = RING[aspect.name];
  // close-to-context pull-back around the fixed ring: fast start, long settle
  const s = mix(L.s0, 1, progress(f, F.cut, F.pullEnd - F.cut, LIB["out.cubic"]));
  const breath = wiggle(f, { s: 0.004 }, { freq: 0.25, seed: 3, start: F.pullEnd }); // living hold
  const w = per(aspect.name, { portrait: 440, landscape: 380 });
  const h = phoneHeight(w);
  const bezel = w * 0.034;
  const sw = w - 2 * bezel;
  const sh = h - 2 * bezel;
  const ringY = sh * 0.36; // ring centre inside the screen
  const left = L.cx - w / 2;
  const top = L.cy - (bezel + ringY);
  const u = sw / 410; // UI scale relative to the portrait screen
  const ui = (px: number) => Math.round(px * u);
  const rows: [string, string][] = [
    ["14:02", "250 ml"],
    ["12:45", "450 ml"],
    ["10:30", "500 ml"],
  ];
  return (
    <AbsoluteFill style={{ transformOrigin: `${L.cx}px ${L.cy}px`, transform: `scale(${s * (1 + breath.s)})` }}>
      <div style={{ position: "absolute", left, top }}>
        <PhoneFrame2D at={F.cut} enter="cut" width={w} time="14:02" statusBar={f >= F.header}>
          {/* header: cuts in once the pull-back has brought it under the supers (at full cut scale it would collide) */}
          <Cut at={F.header} style={{ position: "absolute", left: ui(30), right: ui(30), top: sh * 0.085, display: "flex", alignItems: "baseline", justifyContent: "space-between", fontFamily: type.text }}>
            <span style={{ fontSize: ui(34), fontWeight: 600, color: theme.text }}>Today</span>
            <span style={{ fontSize: ui(26), fontWeight: 500, color: theme.textMuted }}>Goal {GOAL_L} L</span>
          </Cut>
          {/* the ring: same fill curve as the cap arc, so the sweep continues through the cut */}
          <div style={{ position: "absolute", left: sw / 2 - L.D / 2, top: ringY - L.D / 2 }}>
            <ProgressRing value={FILL} from={0} at={F.sweep} dur={SWEEP_DUR} ease={SWEEP_EASE} size={L.D} thickness={RING_THICKNESS} tone="cold" center="none" />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: ui(6) }}>
              <Counter at={F.sweep} from={0} to={DAY_L} dur={SWEEP_DUR} ease={SWEEP_EASE} decimals={1} suffix="L" size={Math.round(L.D * 0.22)} unitScale={0.45} />
              <span style={{ fontFamily: type.text, fontSize: ui(26), color: theme.textMuted }}>of {GOAL_L} L</span>
            </div>
          </div>
          {/* sip log: the newest sip is the one just counted */}
          <div style={{ position: "absolute", left: ui(30), right: ui(30), top: sh * 0.65, fontFamily: type.text }}>
            {rows.map(([time, ml], i) => (
              <Cut key={time} at={F.rows + react(i, 1.2)} style={{ display: "flex", alignItems: "center", height: ui(64), borderTop: `1px solid ${theme.hairline}` }}>
                <span style={{ width: ui(14), height: ui(14), borderRadius: ui(7), marginRight: ui(16), background: i === 0 ? theme.meaning.cold : theme.hairline }} />
                <span style={{ fontFamily: type.mono, fontSize: ui(26), color: theme.textMuted, width: ui(110) }}>{time}</span>
                <span style={{ fontSize: ui(28), color: theme.text, flex: 1 }}>Sip</span>
                <span style={{ fontFamily: type.mono, fontSize: ui(28), fontWeight: 600, color: i === 0 ? theme.meaning.cold : theme.text }}>{ml}</span>
              </Cut>
            ))}
          </div>
        </PhoneFrame2D>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- supers */

const Supers: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const portrait = aspect.name === "portrait";
  const box = per(aspect.name, {
    portrait: { left: 90, top: 236, width: 840 },
    landscape: { left: 1110, top: 330, width: 690 },
  });
  const head = portrait ? 64 : 80;
  // S3 supers leave together, accelerating up
  const out3 = progress(f, F.s3Out, 8, C.leave);
  return (
    <>
      {f < F.s3Out + 8 ? (
        <div style={{ position: "absolute", ...box, opacity: 1 - out3, transform: `translateY(${-28 * out3}px)` }}>
          {/* U-TXT-HIERARCHY-STACK: unstressed setup (sans), stressed payoff (italic serif), hard-on at each onset */}
          <Cut at={F.chunk1} style={{ fontFamily: type.text, fontWeight: 500, fontSize: head, lineHeight: 1.1, color: theme.textMuted }}>
            When it’s time,
          </Cut>
          <Cut at={F.glows} style={{ fontFamily: type.display, fontStyle: "italic", fontWeight: 400, fontSize: portrait ? 132 : 156, lineHeight: 1.0, letterSpacing: "-0.01em", color: theme.text, marginTop: portrait ? 6 : 10 }}>
            the cap glows.
          </Cut>
        </div>
      ) : null}
      {f >= F.line4 && f < F.line5 ? (
        <div style={{ position: "absolute", ...box }}>
          <KineticHeadline
            at={F.line4}
            outAt={F.line4Out}
            text={portrait ? "Every sip is counted," : "Every sip\nis counted,"}
            emphasis={["counted"]}
            fontSize={portrait ? 76 : 96}
            weight={500}
            emphasisWeight={700}
            emphasisScale={1}
            style={{ fontFamily: type.text }}
          />
        </div>
      ) : null}
      <Cut at={F.line5} style={{ position: "absolute", ...box, fontFamily: type.text, fontWeight: 500, fontSize: portrait ? 68 : 70, lineHeight: 1.12, letterSpacing: "-0.01em", color: theme.text }}>
        <div>and your whole day</div>
        <div>
          fills <span style={{ color: theme.meaning.cold, fontWeight: 700 }}>one ring.</span>
        </div>
      </Cut>
    </>
  );
};

/* ---------------------------------------------------------------- stage */

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const fontsOk = useFontsGate();
  if (!fontsOk) return null;
  return (
    <AbsoluteFill>
      <Environment tint={theme.meaning.cold} tintStrength={tintAt(f)} seed={13} />
      {f < F.cut ? <Hero3D /> : <AppRing />}
      <SipCallout />
      <Supers />
    </AbsoluteFill>
  );
};

export const LoopTest: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);
