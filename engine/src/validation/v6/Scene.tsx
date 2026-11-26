/**
 * val6: storyboard scenes 5 + 6 of "Broad Street, 1854" (history/documentary, style-selected).
 * S5 the rostrum camera trucks along Broad Street while deaths stack house by house, then pulls back
 *    to the whole district: the marks ripple into the danger colour around one spot and the pump lights.
 * S6 the camera dives toward the pump, the pin is promoted into a drawn pump (carry), the date rail
 *    moves to 8 September and the handle is lifted away. The pump stays: same slot, new state.
 * Everything is a pure function of the frame; every look value comes from the stage.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { StageProvider, per, useStage, type TypeSet, type VariantProps } from "../../style/theme";
import { useFontsGate } from "../../style/useFontsGate";
import { C, clamp01, mix, progress, rand, react, tween } from "../../lib/motion";
import { ContactShadow, Environment } from "../../components/v2/Environment";
import { Cut, MaskRise, TrackIn } from "../../components/v2/TextFx";
import { RouteMap, Timeline, fitProjection } from "../../components/library/geo";
import { CameraRig, rigAt, type RigKey, type RigState } from "../../components/library/space";
import { Callout } from "../../components/library/type";
import { carryRect } from "../../components/library/transitions";
import { alpha, labelPx } from "../../components/library/data/util";
import { HOUSES, MAP_H, MAP_W, OTHER_PUMPS, PUMP_W, blockRings, gardenPath, warp, type House } from "./soho";
import { PumpDrawing, PUMP_VB } from "./Pump";
import { F } from "./beats";

export const TYPE: TypeSet = { display: "Instrument Serif", text: "Schibsted Grotesk", mono: "Geist Mono" };

type Rect = { x: number; y: number; w: number; h: number };
type Layout = {
  view: Rect; // the map plate (camera window)
  kicker: { x: number; y: number; w: number };
  headline: { x: number; y: number; w: number; size: number };
  rail: Rect;
  callout: { x: number; y: number };
  hero: Rect;
};

const LAYOUT = {
  portrait: {
    view: { x: 60, y: 446, w: 960, h: 824 },
    kicker: { x: 60, y: 200, w: 880 },
    headline: { x: 60, y: 246, w: 880, size: 96 },
    rail: { x: 60, y: 1284, w: 880, h: 256 },
    callout: { x: 404, y: 520 },
    hero: { x: 370, y: 600, w: 340, h: 510 },
  },
  landscape: {
    view: { x: 660, y: 70, w: 1140, h: 920 },
    kicker: { x: 120, y: 150, w: 480 },
    headline: { x: 120, y: 196, w: 480, size: 92 },
    rail: { x: 120, y: 700, w: 480, h: 240 },
    callout: { x: 626, y: 560 },
    hero: { x: 1080, y: 290, w: 300, h: 450 },
  },
} satisfies Record<string, Layout>;

const BOUNDS: [number, number, number, number] = [0, 0, MAP_W, MAP_H];

// ---------------------------------------------------------------- camera (rostrum)
/** Rig state that puts map point (mx, my) at the window centre at zoom Z. */
const focus = (proj: ReturnType<typeof fitProjection>, view: Rect, P: number, mx: number, my: number, Z: number, roll = 0): Partial<RigState> => {
  const p = proj.map(mx, my);
  // CSS applies rotateZ before translate, so the point to centre is the rotated one
  const r = (roll * Math.PI) / 180, qx = p.x - view.w / 2, qy = p.y - view.h / 2;
  return { x: qx * Math.cos(r) - qy * Math.sin(r), y: qx * Math.sin(r) + qy * Math.cos(r), z: P * (1 - 1 / Z), roll };
};

const cameraKeys = (proj: ReturnType<typeof fitProjection>, view: Rect, P: number, wide: number) => {
  const pump = PUMP_W;
  const start = focus(proj, view, P, 590, 428, 2.6, -2.5);
  const keys: RigKey[] = [
    // S5: slow truck west along Broad Street with a settling roll (rostrum over a document)
    { at: 0, dur: 104, ease: C.drift, ...focus(proj, view, P, 440, 420, 2.35, -1.2) },
    // "crowded": pull back to the whole district so the scatter becomes a pattern (signature move)
    { at: F.crowded - 3, dur: 56, ease: C.heavy, ...focus(proj, view, P, 480, 410, wide, 0) },
    // hold is alive: a slow documentary push toward the junction
    { at: F.crowded + 56, dur: 80, ease: C.drift, ...focus(proj, view, P, 440, 414, wide * 1.05, 0) },
    // S6: dive toward the pump (detail beat)
    { at: F.s6 + 2, dur: 40, ease: C.heavy, ...focus(proj, view, P, pump.x, pump.y, 1.6, 0) },
  ];
  return { start, keys };
};

/** Screen position (composition px) of a map point under the camera at this frame. */
const screenOf = (frame: number, proj: ReturnType<typeof fitProjection>, view: Rect, P: number, cam: ReturnType<typeof cameraKeys>, mx: number, my: number) => {
  const s = rigAt(frame, cam.keys, cam.start);
  const p = proj.map(mx, my);
  const Z = P / (P - s.z);
  const r = (s.roll * Math.PI) / 180;
  const qx = p.x - view.w / 2, qy = p.y - view.h / 2;
  const rx = qx * Math.cos(r) - qy * Math.sin(r) - s.x, ry = qx * Math.sin(r) + qy * Math.cos(r) - s.y;
  return { x: view.x + view.w / 2 + rx * Z, y: view.y + view.h / 2 + ry * Z };
};

// ---------------------------------------------------------------- deaths, house by house
const appearAt = (h: House, i: number) => {
  const inBand = h.y > 230 && h.y < 610 && h.x > 150;
  return inBand ? ((760 - h.x) / 440) * 58 + rand(i * 1.7) * 6 : F.crowded - 3 + 34 * rand(i * 2.3) + h.d * 0.03;
};

const DeathMarks: React.FC<{ matrix: string }> = ({ matrix }) => {
  const f = useCurrentFrame();
  const { theme } = useStage();
  const marks: React.ReactNode[] = [];
  HOUSES.forEach((h, i) => {
    const a = appearAt(h, i);
    if (f < a || h.deaths === 0) return;
    const flip = F.spot + h.d / 22;
    const color = f < flip ? theme.text : h.d <= 260 ? theme.meaning.danger : theme.textMuted;
    const deg = (h.angle * 180) / Math.PI;
    for (let k = 0; k < h.deaths; k++) {
      const s = progress(f, a + k * 1.6, 4, C.land);
      if (s <= 0) break;
      const off = 6 + k * 5.6;
      const cx = h.x + h.nx * off, cy = h.y + h.ny * off;
      marks.push(
        <rect key={`${i}-${k}`} x={-6.5} y={-2} width={13} height={4} rx={1} fill={color}
          transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${deg.toFixed(2)}) scale(${s.toFixed(3)} 1)`} />,
      );
    }
  });
  return <g transform={matrix}>{marks}</g>;
};

/** Distance rings drawn out from the pump on "spot": proximity, not a decoration. */
const Rings: React.FC<{ map: (x: number, y: number) => { x: number; y: number }; k: number }> = ({ map, k }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { theme } = useStage();
  const c = map(PUMP_W.x, PUMP_W.y);
  const fade = 1 - progress(f, F.s6, 16, C.leave);
  return (
    <>
      {[118, 236].map((r, i) => {
        const p = progress(f, F.spot + react(i, 1.4, fps), 22, C.heavy);
        if (p <= 0) return null;
        return (
          <circle key={r} cx={c.x} cy={c.y} r={r * k} fill="none" stroke={alpha(theme.meaning.danger, (i ? 0.45 : 0.7) * fade)} strokeWidth={2}
            pathLength={1} strokeDasharray={`${p} 1`} transform={`rotate(-90 ${c.x} ${c.y})`} />
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- the map plate
const MapWorld: React.FC<{ L: Layout; proj: ReturnType<typeof fitProjection> }> = ({ L, proj }) => {
  const f = useCurrentFrame();
  const { theme, type, aspect } = useStage();
  const lab = labelPx(aspect);
  const { w: W, h: H } = L.view;
  const dim = mix(1, 0.3, progress(f, F.s6 + 4, 22, C.drift));
  const label = proj.map(warp(452, 396).x, warp(452, 396).y);
  const halo = `0 0 6px ${theme.surface}, 0 0 3px ${theme.surface}, 0 0 1px ${theme.surface}`;
  return (
    <AbsoluteFill style={{ opacity: dim }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H }}>
        <RouteMap
          land={blockRings} outlines={[gardenPath]} coords="plain" bounds={BOUNDS} width={W} height={H} at={-40}
          pins={[{ id: "broad", x: PUMP_W.x, y: PUMP_W.y }, ...OTHER_PUMPS.map((p, i) => ({ id: `p${i}`, x: p.x, y: p.y }))]}
          route={["broad"]} routeAt={F.pump + 6} tone="cold"
        />
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <DeathMarks matrix={proj.matrix} />
          <Rings map={proj.map} k={proj.k} />
        </svg>
        {f >= F.broad ? (
          <div style={{ position: "absolute", left: label.x, top: label.y, transform: "translate(-50%, -50%)" }}>
            <TrackIn at={F.broad} text="Broad Street" fromEm={0.3} durFrames={26}
              style={{ fontFamily: type.display, fontStyle: "italic", fontSize: lab * 1.15, color: theme.text, textShadow: halo }} />
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** Double neatline around the plate: the archival frame, drawn once and left alone. */
const Neatline: React.FC<{ view: Rect }> = ({ view }) => {
  const { theme } = useStage();
  return (
    <>
      <div style={{ position: "absolute", left: view.x - 10, top: view.y - 10, width: view.w + 20, height: view.h + 20, border: `1.5px solid ${theme.textFaint}`, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: view.x, top: view.y, width: view.w, height: view.h, border: `1px solid ${theme.hairline}`, boxSizing: "border-box" }} />
    </>
  );
};

// ---------------------------------------------------------------- stage
const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const ready = useFontsGate();
  const { theme, type, aspect } = useStage();
  const L: Layout = per(aspect.name, LAYOUT);
  const lab = labelPx(aspect);
  const P = width * 1.6; // CameraRig's default perspective
  const proj = fitProjection(BOUNDS, L.view.w, L.view.h, "plain", lab * 1.5);
  const cam = cameraKeys(proj, L.view, P, per(aspect.name, { portrait: 1.12, landscape: 1 }));
  if (!ready) return null;

  const pumpNow = screenOf(f, proj, L.view, P, cam, PUMP_W.x, PUMP_W.y);
  const carryAt = F.s6 + 4;
  const from0 = screenOf(carryAt, proj, L.view, P, cam, PUMP_W.x, PUMP_W.y);
  const ratio = PUMP_VB.w / PUMP_VB.h;
  const hero = carryRect(f, carryAt, 34, { x: from0.x - 12 * ratio, y: from0.y - 12, w: 24 * ratio, h: 24 }, L.hero, { arc: true });

  const danger = tween(f, F.spot, 30, 0, 0.55, C.drift) * mix(1, 0.25, progress(f, F.s6, 30, C.drift));
  const cold = tween(f, F.s6, 30, 0, 0.6, C.drift);
  const H = L.headline;
  const serif: React.CSSProperties = { fontFamily: type.display, fontStyle: "italic", fontWeight: 400, fontSize: H.size, lineHeight: 1.04, letterSpacing: "-0.01em", color: theme.text };

  return (
    <AbsoluteFill>
      <Environment tints={[{ color: theme.meaning.danger, strength: danger }, { color: theme.meaning.cold, strength: cold }]} keyX={per(aspect.name, { portrait: 0.5, landscape: 0.62 })} seed={6} />

      {/* the plate: camera window over the map */}
      <div style={{ position: "absolute", left: L.view.x, top: L.view.y, width: L.view.w, height: L.view.h, overflow: "hidden", background: theme.groundDeep }}>
        <CameraRig keys={cam.keys} start={cam.start}>
          <MapWorld L={L} proj={proj} />
        </CameraRig>
      </div>
      <Neatline view={L.view} />

      {/* kicker: place and year, a fact not a citation */}
      <div style={{ position: "absolute", left: L.kicker.x, top: L.kicker.y, width: L.kicker.w, fontFamily: type.mono, fontSize: lab * 0.95, color: theme.textMuted, letterSpacing: "0.02em" }}>
        Soho, London · 1854
      </div>

      {/* serif headline: the one idea of the beat (also carries the story muted) */}
      <div style={{ position: "absolute", left: H.x, top: H.y, width: H.w }}>
        <Cut at={F.houseByHouse} until={F.pump - 11}>
          <MaskRise at={F.houseByHouse} text="House by house." durFrames={16} style={serif} />
        </Cut>
        <Cut at={F.pump - 11} until={F.s6}>
          <MaskRise at={F.pump - 11} text="One pump." durFrames={16} style={serif} />
        </Cut>
        <Cut at={F.eighth}>
          <MaskRise at={F.eighth} text="8 September." durFrames={16} style={serif} />
        </Cut>
        <Cut at={F.handle}>
          <MaskRise at={F.handle} text="The handle is removed." durFrames={14}
            style={{ fontFamily: type.text, fontSize: lab * 1.2, lineHeight: 1.3, color: theme.textMuted, marginTop: lab * 0.5 }} />
        </Cut>
      </div>

      {/* pump callout (screen space, follows the camera) */}
      <Callout at={F.pump + 4} outAt={F.s6} point={pumpNow} label={L.callout} text="Broad Street pump" meaning="cold" />

      {/* hero pump: the pin promoted into a drawing (carry), then its state changes in place */}
      {f >= carryAt ? (
        <>
          <div style={{ opacity: clamp01(hero.p * 1.4) }}>
            <ContactShadow x={hero.x + hero.w / 2} y={hero.y + hero.h * 0.97} width={hero.w * 0.9} />
          </div>
          {/* clipped to the plate: the handle leaves the document, not the frame */}
          <div style={{ position: "absolute", left: L.view.x, top: L.view.y, width: L.view.w, height: L.view.h, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: hero.x - L.view.x, top: hero.y - L.view.y, width: hero.w, height: hero.h }}>
              <PumpDrawing handleTint={progress(f, F.handle, 8, C.reveal)} removeAt={F.removed} dripFrom={carryAt + 20} />
            </div>
          </div>
        </>
      ) : null}

      {/* date rail: the recurring timeline motif */}
      <div style={{ position: "absolute", left: L.rail.x, top: L.rail.y, width: L.rail.w, height: L.rail.h }}>
        <Timeline
          at={-80} width={L.rail.w} height={L.rail.h} range={[-2, 12]} tickEvery={1} tone="danger" moveDur={30}
          events={[
            { t: 0, date: "31 Aug", label: "Outbreak", at: -40 },
            { t: 8, date: "8 Sep", label: "Handle removed", at: F.september, tone: "cold" },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Val6: React.FC<VariantProps> = ({ theme, aspect }) => (
  <StageProvider theme={theme} aspect={aspect} type={TYPE}>
    <Stage />
  </StageProvider>
);
