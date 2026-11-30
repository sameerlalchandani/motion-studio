/**
 * Bottle3D (validation 3, "Loop"): a procedural smart water bottle for the Studio.
 *
 * Built in scene units with the base at y = 0 (so rotations pivot on the base, like a bottle being
 * lifted). Body and cap are lathed profiles; the cap carries a flush light-pipe ring on its top face.
 * The ring has two states driven by props (pure functions of the frame upstream):
 *   - `glow` 0..1: the whole ring lit (the reminder), with a soft additive halo and a small cold
 *     point light that spills onto the cap and shoulder.
 *   - `arc` 0..1: only an arc lit, starting at 12 o'clock as seen from above and running clockwise
 *     (the intake progress that hands over to the app ring in the match cut). The arc is data, so it
 *     uses the theme's own `cold` (the same colour the app ring uses after the cut).
 *
 * Every colour is derived from theme tokens: body/cap from ground/surface/text tokens, the light from
 * the luminous cold token (THEMES.dark.meaning.cold) in both themes, because it is emitted light,
 * not text (the light theme's darker `cold` is a text-contrast variant).
 */
import React, { useMemo } from "react";
import * as THREE from "three";
import { THEMES, type ThemeName, type TypeSet } from "../../style/theme";

/** Geometry in scene units (bottle ~2.5 tall, ~0.76 wide: a 750 ml bottle at 1 unit ≈ 10 cm). */
export const BOTTLE = {
  bodyR: 0.38,
  capR: 0.316,
  capY0: 2.155,
  capTop: 2.5,
  ringR: 0.225, // centre-line radius of the light ring
  ringTube: 0.02,
} as const;

const SEGMENTS = 128;

/* ---------------------------------------------------------------- finishes (token-derived) */

type Finish = { body: string; bodyMetal: number; bodyRough: number; cap: string; capRough: number; ringOff: string; mark: string; light: string; data: string };

const lerpHex = (a: string, b: string, t: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString()}`;

const finishFor = (name: ThemeName): Finish => {
  const t = THEMES[name];
  const light = THEMES.dark.meaning.cold; // luminous cold: emitted light in both themes
  return name === "dark"
    ? {
        // graphite anodised aluminium + soft-touch black cap on the dark stage
        body: lerpHex(t.surfaceRaised, t.textMuted, 0.3),
        bodyMetal: 0.6,
        bodyRough: 0.34,
        cap: lerpHex(t.groundDeep, t.surfaceRaised, 0.6),
        capRough: 0.62,
        ringOff: lerpHex(t.surfaceRaised, t.textFaint, 0.55),
        mark: lerpHex(t.surfaceRaised, t.textMuted, 0.62),
        light,
        data: t.meaning.cold,
      }
    : {
        // warm stone powder-coat + ink cap on the paper stage (the ring always sits on a dark cap)
        body: lerpHex(t.groundDeep, t.textMuted, 0.2),
        bodyMetal: 0.08,
        bodyRough: 0.52,
        cap: t.text,
        capRough: 0.58,
        ringOff: lerpHex(t.text, t.textFaint, 0.5),
        mark: lerpHex(t.groundDeep, t.textMuted, 0.5),
        light,
        data: t.meaning.cold,
      };
};

/* ---------------------------------------------------------------- geometry */

const V = (x: number, y: number) => new THREE.Vector2(x, y);

/** Body: rounded base, straight wall, soft shoulder into the neck. UV v = height / cap start. */
const bodyGeometry = () => {
  const R = BOTTLE.bodyR;
  const pts = [
    V(0, 0), V(0.3, 0), V(0.345, 0.008), V(0.368, 0.026), V(0.378, 0.05), V(R, 0.085),
    V(R, 1.94), V(0.378, 1.985), V(0.37, 2.025), V(0.355, 2.06), V(0.336, 2.09), V(0.318, 2.12), V(0.308, 2.145), V(0.305, BOTTLE.capY0 + 0.004),
  ];
  // phiStart = π: u = 0.5 faces +z (the camera side), so the etched mark can sit at u = 0.5
  const g = new THREE.LatheGeometry(pts, SEGMENTS, Math.PI, Math.PI * 2);
  const pos = g.getAttribute("position");
  const uv = g.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / BOTTLE.capY0);
  uv.needsUpdate = true;
  return g;
};

/** Cap: a short cylinder with a softly rounded top edge, closed at the top face. */
const capGeometry = () => {
  const R = BOTTLE.capR;
  const top = BOTTLE.capTop;
  const pts = [
    V(0.303, BOTTLE.capY0), V(0.312, BOTTLE.capY0 + 0.006), V(R, BOTTLE.capY0 + 0.016),
    V(R, top - 0.04), V(R - 0.003, top - 0.022), V(R - 0.011, top - 0.009), V(R - 0.024, top - 0.002), V(R - 0.04, top), V(0, top),
  ];
  return new THREE.LatheGeometry(pts, SEGMENTS);
};

/* ---------------------------------------------------------------- textures (built once per theme) */

/** Body colour map with a small etched wordmark at the front (u = 0.5), drawn with the piece's serif. */
const useBodyMap = (f: Finish, type: TypeSet) =>
  useMemo(() => {
    const W = 2048;
    const H = 1024;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = f.body;
    ctx.fillRect(0, 0, W, H);
    // circumference 2π·0.38 ≈ 2.39 units over 2048 px; height 2.155 units over 1024 px → squash x to keep glyphs round
    const pxPerUnitX = W / (2 * Math.PI * BOTTLE.bodyR);
    const pxPerUnitY = H / BOTTLE.capY0;
    const yUnits = 1.42; // mark height on the wall
    ctx.save();
    ctx.translate(W * 0.5, H * (1 - yUnits / BOTTLE.capY0));
    ctx.scale(pxPerUnitX / pxPerUnitY, 1);
    ctx.fillStyle = f.mark;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic 400 ${Math.round(0.2 * pxPerUnitY)}px "${type.display}"`;
    ctx.fillText("loop", 0, 0);
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [f, type.display]);

/** Radial alpha for the halo plane: peaks on the ring radius, falls off both ways. */
const useHaloAlpha = (outer: number) =>
  useMemo(() => {
    const N = 256;
    const c = document.createElement("canvas");
    c.width = c.height = N;
    const ctx = c.getContext("2d")!;
    const img = ctx.createImageData(N, N);
    const peak = BOTTLE.ringR / outer; // ring radius as a share of the plane's outer radius
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const dx = (i + 0.5) / N - 0.5;
        const dy = (j + 0.5) / N - 0.5;
        const r = Math.hypot(dx, dy) * 2; // 0..1 at the outer radius
        const d = r - peak;
        const a = Math.exp(-(d * d) / (d < 0 ? 0.004 : 0.02)); // tighter inside, longer tail outside
        const v = Math.round(255 * a * (r < 1 ? 1 : 0));
        const k = (j * N + i) * 4;
        img.data[k] = img.data[k + 1] = img.data[k + 2] = v;
        img.data[k + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.NoColorSpace;
    return tex;
  }, [outer]);

/* ---------------------------------------------------------------- component */

export type Bottle3DProps = {
  theme: ThemeName;
  type: TypeSet;
  /** whole-ring reminder glow 0..1 */
  glow: number;
  /** lit progress arc 0..1 (12 o'clock, clockwise seen from above) */
  arc: number;
  position?: [number, number, number];
  /** Euler (x, y, z), pivoting on the base centre */
  rotation?: [number, number, number];
};

const HALO_OUTER = 0.46;

export const Bottle3D: React.FC<Bottle3DProps> = ({ theme, type, glow, arc, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const f = useMemo(() => finishFor(theme), [theme]);
  const body = useMemo(bodyGeometry, []);
  const cap = useMemo(capGeometry, []);
  const ringGeo = useMemo(() => new THREE.TorusGeometry(BOTTLE.ringR, BOTTLE.ringTube, 20, 160), []);
  const arcGeo = useMemo(
    () => (arc > 0.002 ? new THREE.TorusGeometry(BOTTLE.ringR, BOTTLE.ringTube * 1.06, 20, Math.max(8, Math.round(160 * arc)), Math.PI * 2 * Math.min(1, arc)) : null),
    [arc],
  );
  const bodyMap = useBodyMap(f, type);
  const halo = useHaloAlpha(HALO_OUTER);
  const lightCol = useMemo(() => new THREE.Color(f.light), [f.light]);
  const dataCol = useMemo(() => new THREE.Color(f.data), [f.data]);
  const g = Math.max(0, Math.min(1, glow));
  const spill = g + 0.35 * Math.min(1, arc);
  const capTop = BOTTLE.capTop;
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={body}>
        <meshPhysicalMaterial map={bodyMap} metalness={f.bodyMetal} roughness={f.bodyRough} clearcoat={0.15} clearcoatRoughness={0.4} />
      </mesh>
      <mesh geometry={cap}>
        <meshPhysicalMaterial color={f.cap} metalness={0} roughness={f.capRough} sheen={0.4} sheenRoughness={0.6} sheenColor={f.ringOff} />
      </mesh>
      {/* light-pipe ring, unlit diffuser + emissive whole-ring glow */}
      <mesh geometry={ringGeo} position={[0, capTop, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color={f.ringOff} roughness={0.35} emissive={lightCol} emissiveIntensity={g * 2.4} toneMapped={false} />
      </mesh>
      {/* progress arc: torus arc starts at +x and turns toward +y; rotX(π/2) puts +y on +z (screen-down from above),
          rotY(π/2) moves the start to −z (12 o'clock from above) → clockwise on screen; minus the bottle yaw so the
          start stays at 12 o'clock on screen whatever way the bottle has turned */}
      {arcGeo ? (
        <group rotation={[0, Math.PI / 2 - rotation[1], 0]} position={[0, capTop, 0]}>
          <mesh geometry={arcGeo} rotation={[Math.PI / 2, 0, 0]}>
            <meshBasicMaterial color={dataCol} toneMapped={false} />
          </mesh>
        </group>
      ) : null}
      {/* halo: light bleeding over the cap face (additive, so it only ever brightens) */}
      {g > 0.003 ? (
        <mesh position={[0, capTop + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <circleGeometry args={[HALO_OUTER, 96]} />
          <meshBasicMaterial color={lightCol} alphaMap={halo} transparent opacity={g * 0.85} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
      ) : null}
      {spill > 0.003 ? <pointLight position={[0, capTop + 0.16, 0.05]} color={lightCol} intensity={spill * 1.6} distance={1.8} decay={1.6} /> : null}
    </group>
  );
};

/* ---------------------------------------------------------------- floor shadow (two layers) */

/** Soft radial falloff (alpha in the green channel), shared by both shadow layers. */
const useSoftDisc = () =>
  useMemo(() => {
    const N = 128;
    const c = document.createElement("canvas");
    c.width = c.height = N;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, N, N);
    const g = ctx.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2 - 1);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const v = Math.round(255 * Math.exp(-4.2 * t * t) * (1 - t));
      g.addColorStop(t, `rgb(${v},${v},${v})`);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, N, N);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.NoColorSpace;
    return tex;
  }, []);

/**
 * The Studio's contact shadows only see a tall cylinder's base disc (mostly hidden behind the bottle from
 * a low camera), so the bottle gets its own two-layer floor shadow consistent with the Studio key
 * (top-left-front): a tight contact pool under the base and a long soft cast toward back-right.
 * Both shrink and fade as the bottle lifts. Colour = the theme's shadow tint (warm on paper).
 */
export const FloorShadow: React.FC<{ theme: ThemeName; lift: number; fade?: number }> = ({ theme, lift, fade = 1 }) => {
  const t = THEMES[theme];
  const disc = useSoftDisc();
  const col = useMemo(() => new THREE.Color(`rgb(${t.shadowRgb})`), [t.shadowRgb]);
  const k = 1 / (1 + Math.max(0, lift) * 4);
  const o = Math.max(0, Math.min(1, fade));
  const cast = { x: 0.55, z: -0.84 }; // back-right on the floor, away from the key
  const yaw = Math.atan2(-cast.z, cast.x); // rotY(yaw) maps the plane's long (x) axis onto `cast`
  const castLen = 2.2;
  return (
    <>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.25 / k, 1.25 / k, 1]} renderOrder={-1}>
        <planeGeometry args={[BOTTLE.bodyR * 2, BOTTLE.bodyR * 2]} />
        <meshBasicMaterial color={col} alphaMap={disc} transparent opacity={t.contactShadowOpacity * 1.1 * k * o} depthWrite={false} toneMapped={false} />
      </mesh>
      <group position={[cast.x * castLen * 0.42, 0.001, cast.z * castLen * 0.42]} rotation={[0, yaw, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={-1}>
          <planeGeometry args={[castLen, BOTTLE.bodyR * 2.6]} />
          <meshBasicMaterial color={col} alphaMap={disc} transparent opacity={t.ambientShadowOpacity * 0.75 * k * o} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
};
