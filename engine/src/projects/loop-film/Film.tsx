/**
 * Loop (fictional smart bottle), premium product film, 20 s. Supers only, no VO.
 * Plan: docs/validation/03-product-ad-loop-bottle/{script,storyboard}.md. One ring of light carries the idea.
 *
 *  S1 0–78     "You forget to drink."  dim words ink in one by one, "drink" sinks back; a band of light
 *              drifts across the empty stage (time passing) and collapses into a point at the cap.
 *  S2 78–150   "Loop doesn't."  the point becomes the light that reveals the bottle: it lights the dark cap,
 *              then travels down the body; the bottle exists only where the light has reached. The ring stays
 *              dark (its first light is S3's ignition, so "the cap glows" is a visible change).
 *  S3 150–258  "When it's time, the cap glows."  the ring ignites and its light spills onto cap and stage.
 *  S4 258–438  "Every sip is counted, and your whole day fills one ring."  sip, light out, crane, SIGNATURE
 *              anchor-locked match cut cap ring → app ring, pull-back.  (validation scene, reused)
 *  S5 438–600  the app ring fills to 100 % ("Goal reached."), REVERSE match cut back to the real cap ring,
 *              complete and lit; the camera descends to the hero angle as the bottle turns its mark to the
 *              lens; wordmark, line, CTA; living hold.
 *
 * Type system: Instrument Sans for every super; the one emphasis device is the Instrument Serif italic.
 * Every state is a pure function of the frame. Tokens only; the emitted light uses the luminous cold.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { StageProvider, THEMES, per, useStage, type AspectName, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C, LIB, clamp01, mix, progress, wiggle } from "../../lib/motion";
import { Environment } from "../../components/v2/Environment";
import { Cut, MaskRise } from "../../components/v2/TextFx";
import { Studio } from "../../three/Studio";
import { PhoneFrame2D, phoneHeight } from "../../components/library/ui";
import { Counter, ProgressRing } from "../../components/library/data";
import { Bottle3D, BOTTLE, FloorShadow } from "../../validation/v3/Bottle3D";
import { F as T, FILL, DAY_L, GOAL_L, SWEEP_DUR, SWEEP_EASE, fillAt, glowAt, sipAt } from "../../validation/v3/beats";
import { HERO, RING, RING_THICKNESS, cameraAt, project, toCam, topPose, type Pose } from "../../validation/v3/camera";
import { DURATION, F, S3, local } from "./beats";

/** Sans everywhere; app figures too (one family for the UI, tabular figures). */
export const TYPE: TypeSet = { display: "Instrument Serif", text: "Instrument Sans", mono: "Instrument Sans" };

/* ---------------------------------------------------------------- shared state (pure) */

/** Cap centre on screen in the resting hero pose (S1's point of light lands here). */
const capPoint = (a: AspectName) => project(cameraAt(0, a), a, [0, BOTTLE.capTop, 0]);

/** App ring fill across S4 → S5. */
const ringValue = (f: number) => (f < F.fillGo ? fillAt(local(f)) : mix(FILL, 1, progress(f, F.fillGo, F.goal - F.fillGo, C.whip)));

/** Light on the scene: S3 ignition → S4 answered; S5 the completed ring lights again and breathes. */
const lightAt = (f: number) => {
  if (f < S3) return 0;
  if (f < F.goal) return glowAt(local(f));
  const breath = 0.5 - 0.5 * Math.cos((2 * Math.PI * Math.max(0, f - F.goal - 10)) / 48);
  return progress(f, F.goal + 2, 8, C.reveal) * (1 - 0.3 * breath);
};

/* ---------------------------------------------------------------- S1: light band → point */

const S1Light: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect } = useStage();
  if (f >= F.ringOpen + 14) return null;
  const pt = capPoint(aspect.name);
  const diag = Math.hypot(aspect.W, aspect.H);
  // already moving on frame 0, decelerating into the cap point
  const off = mix(-0.5 * diag, 0, progress(f, -16, F.point + 16, C.drift));
  const collapse = progress(f, F.point, F.ringOpen - F.point, C.heavy);
  const len = mix(diag * 1.7, 0, collapse);
  const thick = mix(620 * aspect.unit, 0, collapse);
  const band = theme.name === "dark" ? `${theme.text}22` : `${theme.surface}E6`;
  const light = THEMES.dark.meaning.cold;
  // the point hands over to the 3D light that reveals the bottle
  const dot = 9 * aspect.unit * collapse * (1 - progress(f, F.ringOpen + 2, 12, C.drift));
  return (
    <AbsoluteFill>
      {len > 1 ? (
        <div
          style={{
            position: "absolute", left: pt.x, top: pt.y, width: len, height: thick,
            transform: `translate(-50%, -50%) translate(${off * Math.SQRT1_2}px, ${off * Math.SQRT1_2}px) rotate(-45deg)`,
            background: `linear-gradient(to bottom, transparent, ${band} 50%, transparent)`,
          }}
        />
      ) : null}
      {dot > 0.2 ? (
        <div style={{ position: "absolute", left: pt.x - dot, top: pt.y - dot, width: dot * 2, height: dot * 2, borderRadius: dot, background: light, boxShadow: `0 0 ${dot * 3}px ${dot}px ${light}88` }} />
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- 3D: S2–S4 hero */

const Hero3D: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const t = local(f);
  const tc = Math.max(0, t); // S2 holds the S3 opening pose: the object is still, the light moves
  const cam = cameraAt(tc, aspect.name);
  const sip = sipAt(t);
  const drift = wiggle(tc, { yaw: 0.04, roll: 0.008 }, { freq: 0.2, seed: 11 });
  const calm = 1 - progress(t, T.crane, 24, C.drift);
  const yaw = mix(mix(-0.42, -0.12, progress(tc, 0, T.crane, C.drift)), -1.25, 1 - calm) + drift.yaw * calm;
  // overhead: the floor pool and shadows leave so the ground is flat when it cuts to the app
  const floorFade = 1 - progress(t, T.crane + 10, T.cut - T.crane - 14, C.drift);
  // S2: the point of light arrives at the cap, then travels down the bottle (its reflection slides down the body)
  const sw = progress(f, F.light, F.lightEnd - F.light, LIB["inOut.sine"]);
  const swOn = progress(f, F.ringOpen, 10, C.land) * (1 - progress(f, F.lightEnd, 22, C.drift));
  return (
    <Studio theme={theme.name} width={aspect.W} height={aspect.H} camera={cam} floorY={0} floorFade={floorFade}>
      <FloorShadow theme={theme.name} lift={sip.lift} fade={floorFade} />
      <Bottle3D theme={theme.name} type={type} glow={lightAt(f)} arc={t >= T.sweep ? fillAt(t) : 0} position={[0, sip.lift, 0]} rotation={[sip.tip, yaw, drift.roll * calm]} />
      {swOn > 0.01 ? <pointLight position={[-0.5, mix(BOTTLE.capTop + 0.45, 0.15, sw), 1.4]} color="#ffffff" intensity={7 * swOn} distance={4} decay={1.4} /> : null}
    </Studio>
  );
};

/** S2 light-mask reveal: the bottle exists only where the light has reached (cap first, then a sweep down). */
const RevealMask: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { aspect } = useStage();
  if (f >= F.lightEnd + 2) return <>{children}</>;
  const pt = capPoint(aspect.name);
  const R = per(aspect.name, { portrait: 190, landscape: 150 });
  const r = R * progress(f, F.ringOpen, 14, C.land);
  const feather = 300 * aspect.unit;
  const y = mix(pt.y - R, aspect.H + feather, progress(f, F.light, F.lightEnd - F.light, LIB["inOut.sine"]));
  const m = `radial-gradient(circle at ${pt.x}px ${pt.y}px, #000 ${r * 0.55}px, transparent ${Math.max(1, r)}px), linear-gradient(to bottom, #000 ${y - feather}px, transparent ${y}px)`;
  return <AbsoluteFill style={{ maskImage: m, WebkitMaskImage: m }}>{children}</AbsoluteFill>;
};

/* ---------------------------------------------------------------- 3D: S5 return (reverse match cut) */

const ReturnHero: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const h = HERO[aspect.name];
  // overhead pose that matches the app ring at its resting scale (1), so the cut back lands on the same circle
  const top = topPose(aspect.name, 1);
  const c = progress(f, F.descend, F.landed - F.descend, C.heavy);
  const push = progress(f, F.landed, DURATION - F.landed, C.drift);
  // end card: aim a touch higher so the bottle sits lower, clear of the wordmark stack
  const endLift = per(aspect.name, { portrait: 0.22, landscape: 0 });
  const hero: Pose = { target: [h.target[0], h.target[1] + endLift, h.target[2]], dist: h.dist * mix(1, 0.93, push), elev: h.elev };
  const lerp3 = (u: [number, number, number], v: [number, number, number]): [number, number, number] => [mix(u[0], v[0], c), mix(u[1], v[1], c), mix(u[2], v[2], c)];
  // distance leads the angle slightly so the camera pulls away and comes round in one gesture
  const cam = toCam({ target: lerp3(top.target, hero.target), dist: mix(top.dist, hero.dist, clamp01(c * 1.08)), elev: mix(top.elev, hero.elev, c) });
  // the bottle turns its etched mark to the lens as the camera arrives (seen from above it was turned aside)
  const settle = wiggle(f, { yaw: 0.03 }, { freq: 0.2, seed: 21, start: F.landed, fadeInFrames: 24 });
  const yaw = mix(-1.25, 0, progress(f, F.descend + 6, F.landed - F.descend, C.heavy)) + settle.yaw;
  const floorFade = progress(f, F.descend + 8, F.landed - F.descend - 4, C.drift);
  return (
    <Studio theme={theme.name} width={aspect.W} height={aspect.H} camera={cam} floorY={0} floorFade={floorFade}>
      <FloorShadow theme={theme.name} lift={0} fade={floorFade} />
      <Bottle3D theme={theme.name} type={type} glow={lightAt(f)} arc={1} rotation={[0, yaw, 0]} />
    </Studio>
  );
};

/* ---------------------------------------------------------------- 2D app (S4 cut → S5 cut back) */

const AppRing: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const L = RING[aspect.name];
  const s = mix(L.s0, 1, progress(f, F.cut, F.pullEnd - F.cut, LIB["out.cubic"]));
  const breath = wiggle(f, { s: 0.004 }, { freq: 0.25, seed: 3, start: F.pullEnd });
  const w = per(aspect.name, { portrait: 440, landscape: 380 });
  const h = phoneHeight(w);
  const bezel = w * 0.034;
  const sw = w - 2 * bezel;
  const sh = h - 2 * bezel;
  const ringY = sh * 0.36;
  const left = L.cx - w / 2;
  const top = L.cy - (bezel + ringY);
  const u = sw / 410;
  const ui = (px: number) => Math.round(px * u);
  const v = ringValue(f);
  const rows: [string, string][] = [
    ["14:02", "250 ml"],
    ["12:45", "450 ml"],
    ["10:30", "500 ml"],
  ];
  return (
    <AbsoluteFill style={{ transformOrigin: `${L.cx}px ${L.cy}px`, transform: `scale(${s * (1 + breath.s)})` }}>
      <div style={{ position: "absolute", left, top }}>
        <PhoneFrame2D at={F.cut} enter="cut" width={w} time="14:02" statusBar={f >= F.header}>
          {/* header cuts in once the pull-back has brought it under the supers (at cut scale it would collide) */}
          <Cut at={F.header} style={{ position: "absolute", left: ui(30), right: ui(30), top: sh * 0.085, display: "flex", alignItems: "baseline", justifyContent: "space-between", fontFamily: type.text }}>
            <span style={{ fontSize: ui(34), fontWeight: 600, color: theme.text }}>Today</span>
            <span style={{ fontSize: ui(26), fontWeight: 500, color: theme.textMuted }}>Goal {GOAL_L} L</span>
          </Cut>
          <div style={{ position: "absolute", left: sw / 2 - L.D / 2, top: ringY - L.D / 2 }}>
            <ProgressRing value={v} from={v} at={0} dur={1} size={L.D} thickness={RING_THICKNESS} tone="cold" center="none" />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: ui(6) }}>
              {f < F.fillGo ? (
                <Counter at={F.sweep} from={0} to={DAY_L} dur={SWEEP_DUR} ease={SWEEP_EASE} decimals={1} suffix="L" size={Math.round(L.D * 0.22)} unitScale={0.6} />
              ) : (
                <Counter at={F.fillGo} from={DAY_L} to={GOAL_L} dur={F.goal - F.fillGo} ease={C.whip} decimals={1} suffix="L" size={Math.round(L.D * 0.22)} unitScale={0.6} />
              )}
              <span style={{ fontFamily: type.text, fontSize: ui(26), color: theme.textMuted }}>of {GOAL_L} L</span>
            </div>
          </div>
          {/* the sip log is already there: the pull-back reveals it (no pop-in) */}
          <div style={{ position: "absolute", left: ui(30), right: ui(30), top: sh * 0.65, fontFamily: type.text }}>
            {rows.map(([time, ml], i) => (
              <div key={time} style={{ display: "flex", alignItems: "center", height: ui(64), borderTop: `1px solid ${theme.hairline}` }}>
                <span style={{ width: ui(14), height: ui(14), borderRadius: ui(7), marginRight: ui(16), background: i === 0 ? theme.meaning.cold : theme.hairline }} />
                <span style={{ fontSize: ui(26), color: theme.text, opacity: 0.72, width: ui(110), fontVariantNumeric: "tabular-nums" }}>{time}</span>
                <span style={{ fontSize: ui(28), color: theme.text, flex: 1 }}>Sip</span>
                <span style={{ fontSize: ui(28), fontWeight: 600, color: i === 0 ? theme.meaning.cold : theme.text, fontVariantNumeric: "tabular-nums" }}>{ml}</span>
              </div>
            ))}
          </div>
        </PhoneFrame2D>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- supers (one system: sans + one serif-italic accent) */

const BOX = {
  portrait: { left: 90, top: 236, width: 900 },
  landscape: { left: 1110, top: 330, width: 720 },
} as const;

const S1Line: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  if (f >= F.s1Out + 8) return null;
  const portrait = aspect.name === "portrait";
  const out = progress(f, F.s1Out, 8, C.leave);
  const words = ["You", "forget", "to", "drink."];
  // U-TXT-DIM-TO-INK-WORD-BUILD, last step reversed: the key word (serif accent) un-inks — it is the thing you forget
  return (
    <div
      style={{
        position: "absolute", ...per(aspect.name, { portrait: { left: 90, top: 860, width: 920 }, landscape: { left: 160, top: 470, width: 1100 } }),
        fontFamily: type.text, fontWeight: 500, fontSize: portrait ? 92 : 104, lineHeight: 1.08, letterSpacing: "-0.015em", color: theme.text,
        opacity: 1 - out, transform: `translateY(${-28 * out}px)`, display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: "0.24em",
      }}
    >
      {words.map((w, i) => {
        const ink = progress(f, F.words[i], 5, C.reveal);
        const sink = i === 3 ? progress(f, F.drinkDim, 18, C.drift) : 0;
        const accent = i === 3 ? { fontFamily: type.display, fontStyle: "italic" as const, fontWeight: 400, fontSize: "1.16em" } : null;
        return (
          <span key={w} style={{ opacity: mix(0.3, 1, ink * (1 - 0.62 * sink)), ...accent }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Supers: React.FC = () => {
  const f = useCurrentFrame();
  const { theme, aspect, type } = useStage();
  const portrait = aspect.name === "portrait";
  const box = BOX[aspect.name];
  const size = portrait ? 76 : 88; // statement size: every super
  const serif = { fontFamily: type.display, fontStyle: "italic" as const, fontWeight: 400, fontSize: "1.18em", letterSpacing: "-0.005em" };
  const line: React.CSSProperties = { fontFamily: type.text, fontWeight: 500, fontSize: size, lineHeight: 1.1, letterSpacing: "-0.015em", color: theme.text };
  const out3 = progress(f, F.s3Out, 8, C.leave);
  const out4 = progress(f, F.line4Out, 6, C.leave);
  const goalOut = progress(f, F.goalOut, 8, C.leave);
  return (
    <>
      {/* S2 */}
      <Cut at={F.loopSuper} until={F.chunk1} style={{ position: "absolute", ...box, ...line }}>
        <span style={serif}>Loop</span> doesn’t.
      </Cut>
      {/* S3 */}
      {f >= F.chunk1 && f < F.s3Out + 8 ? (
        <div style={{ position: "absolute", ...box, ...line, opacity: 1 - out3, transform: `translateY(${-28 * out3}px)` }}>
          <Cut at={F.chunk1} style={{ color: theme.textMuted }}>When it’s time,</Cut>
          <Cut at={F.glows}>
            the cap <span style={serif}>glows.</span>
          </Cut>
        </div>
      ) : null}
      {/* S4 */}
      {f >= F.line4 && f < F.line4Out + 6 ? (
        <div style={{ position: "absolute", ...box, ...line, display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: "0.26em", opacity: 1 - out4, transform: `translateY(${-20 * out4}px)` }}>
          <MaskRise at={F.line4} text="Every sip is" />
          <MaskRise at={F.line4 + 7} text="counted," style={serif} />
        </div>
      ) : null}
      <Cut at={F.line5} until={F.goal} style={{ position: "absolute", ...box, ...line }}>
        <div>and your whole day</div>
        <div>
          fills <span style={serif}>one ring.</span>
        </div>
      </Cut>
      {/* S5 */}
      {f >= F.goal && f < F.goalOut + 8 ? (
        <div style={{ position: "absolute", ...box, ...line, opacity: 1 - goalOut, transform: `translateY(${-28 * goalOut}px)` }}>
          Goal <span style={serif}>reached.</span>
        </div>
      ) : null}
      {f >= F.wordmark ? (
        <div style={{ position: "absolute", ...box }}>
          <MaskRise at={F.wordmark} text="Loop" durFrames={14} style={{ fontFamily: type.display, fontStyle: "italic", fontSize: portrait ? 176 : 196, lineHeight: 0.95, letterSpacing: "-0.02em", color: theme.text }} />
          <Cut at={F.tagline} style={{ ...line, color: theme.textMuted, fontSize: portrait ? 56 : 60, marginTop: portrait ? 8 : 12 }}>
            Drink on time.
          </Cut>
          <Cut at={F.pill} style={{ marginTop: portrait ? 40 : 48, display: "inline-flex", alignItems: "center", height: portrait ? 92 : 88, padding: `0 ${portrait ? 40 : 38}px`, borderRadius: 999, background: theme.text, color: theme.ground, fontFamily: type.text, fontWeight: 600, fontSize: portrait ? 38 : 36, letterSpacing: "-0.005em" }}>
            Pre-order today
          </Cut>
        </div>
      ) : null}
    </>
  );
};

/* ---------------------------------------------------------------- stage */

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const fontsOk = useFontsGate();
  if (!fontsOk) return null;
  const t = local(f);
  // the cold pool is the ring's light on the stage: it exists only while the ring is lit or filling
  const tint = 0.05 + 0.7 * lightAt(f) + (t >= T.sweep && t < T.cut ? 0.4 * (fillAt(t) / FILL) : 0) + (t >= T.cut && f < F.goal ? 0.25 : 0);
  return (
    <AbsoluteFill>
      <Environment tint={theme.meaning.cold} tintStrength={tint} seed={13} />
      <S1Light />
      {f >= F.ringOpen && t < T.cut ? (
        <RevealMask>
          <Hero3D />
        </RevealMask>
      ) : null}
      {t >= T.cut && f < F.goal ? <AppRing /> : null}
      {f >= F.goal ? <ReturnHero /> : null}
      <S1Line />
      <Supers />
    </AbsoluteFill>
  );
};

export const LoopFilm: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);
