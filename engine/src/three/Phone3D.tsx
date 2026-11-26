/**
 * Phone3D: a procedural, brand-free flagship phone for explainer reels.
 *
 * Built in millimetres (71.5 × 147 × 8, the common 6.1" flagship envelope) and scaled to scene
 * units by MM. Every per-frame change (screen pixels, frost) is driven by useCurrentFrame() and
 * written in a layout effect, so it lands before @remotion/three advances the R3F frame.
 *
 * Layers, front to back: frost film → cover glass (emissive display under a clearcoat) → metal
 * frame (anisotropic, brushed along its length) → matte back glass → camera module.
 */
import React, { useLayoutEffect, useMemo, useEffect } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { useCurrentFrame } from "remotion";
import type { ThemeName } from "../style/theme";
import { fbm, sdRoundRect } from "./noise";

/** Scene units per millimetre. Phone height = 147 × 0.02 = 2.94 units. */
export const MM = 0.02;
export const PHONE_MM = { w: 71.5, h: 147, d: 8, r: 10.5 } as const;
export const PHONE_UNITS = { w: PHONE_MM.w * MM, h: PHONE_MM.h * MM, d: PHONE_MM.d * MM } as const;

/** Draws one frame of the display. Coordinates are display pixels; the context is pre-clipped. */
export type ScreenDraw = (ctx: CanvasRenderingContext2D, w: number, h: number, frame: number) => void;

type Vec3 = [number, number, number];

export type Phone3DProps = {
  theme: ThemeName;
  rotation?: Vec3;
  position?: Vec3;
  scale?: number;
  screen?: ScreenDraw;
  /** 0..1 frost / ice film, grows in from the glass edges. */
  frost?: number;
};

/* ---------------------------------------------------------------- dimensions (mm) */

const W = PHONE_MM.w;
const H = PHONE_MM.h;
const R = PHONE_MM.r;
const FRAME_DEPTH = 7.1; // metal band; the two glass slabs make up the rest of the 8 mm
const GLASS_INSET = 0.75; // metal lip visible around the cover glass
const GLASS_T = 0.75;
const WG = W - 2 * GLASS_INSET;
const HG = H - 2 * GLASS_INSET;
const RG = R - GLASS_INSET;
const GLASS_Z = FRAME_DEPTH / 2 - 0.3 + GLASS_T / 2; // centre of front slab (top at 4.0 mm)
const BEZEL = 1.55; // black border between glass edge and active display
const PX_PER_MM = 15;
const TEX_W = Math.round(WG * PX_PER_MM);
const TEX_H = Math.round(HG * PX_PER_MM);

/* ---------------------------------------------------------------- finishes per theme */

type Finish = {
  frame: string;
  frameRough: number;
  back: string;
  backRough: number;
  module: string;
  band: string; // antenna bands
  frostTint: string;
  frostGlow: number; // self-illumination of the ice so it reads as white, not grey, on a dark stage
};

const FINISH: Record<ThemeName, Finish> = {
  // graphite-coated titanium for the dark stage
  dark: { frame: "#5f626a", frameRough: 0.3, back: "#1c1d21", backRough: 0.42, module: "#202227", band: "#2a2c31", frostTint: "#e6f2ff", frostGlow: 0.3 },
  // natural titanium for the paper stage
  light: { frame: "#c9c4ba", frameRough: 0.34, back: "#d8d4cc", backRough: 0.45, module: "#cfcac1", band: "#a29d93", frostTint: "#b4cde6", frostGlow: 0 },
};

/* ---------------------------------------------------------------- geometry helpers */

const roundedRectShape = (w: number, h: number, r: number): THREE.Shape => {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
};

/** Rounded-rect slab centred on z = 0 with rounded (bevelled) edges, total size w × h × depth. */
const roundedSlab = (w: number, h: number, r: number, depth: number, bevelSize: number, bevelT: number, segments: number) => {
  const g = new THREE.ExtrudeGeometry(roundedRectShape(w - 2 * bevelSize, h - 2 * bevelSize, Math.max(r - bevelSize, 0.2)), {
    depth: depth - 2 * bevelT,
    bevelEnabled: true,
    bevelSize,
    bevelThickness: bevelT,
    bevelSegments: segments,
    curveSegments: 40,
    steps: 1,
  });
  g.translate(0, 0, -(depth - 2 * bevelT) / 2);
  return g;
};

/** Planar UVs across a w × h rectangle, so a texture maps 1:1 onto the slab's face. */
const planarUV = (g: THREE.BufferGeometry, w: number, h: number) => {
  const pos = g.getAttribute("position");
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
};

const roundRectPath = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

/* ---------------------------------------------------------------- frost textures (seeded, built once) */

type FrostMaps = { mask: THREE.DataTexture; normal: THREE.DataTexture };
let frostCache: FrostMaps | null = null;

/**
 * mask.r = growth threshold (frost covers where r < amount; low at the edges, fingered by noise)
 * mask.g = crystal density (inward-growing ridged feathers + fine rime grain),
 * mask.b = "inner" factor (thinner film towards the warm centre of the display).
 */
const buildFrostMaps = (): FrostMaps => {
  if (frostCache) return frostCache;
  const tw = 384;
  const th = 768;
  const mask = new Uint8Array(tw * th * 4);
  const height = new Float32Array(tw * th);
  for (let j = 0; j < th; j++) {
    const py = (j / (th - 1) - 0.5) * HG;
    for (let i = 0; i < tw; i++) {
      const px = (i / (tw - 1) - 0.5) * WG;
      const dist = Math.max(0, -sdRoundRect(px, py, WG / 2, HG / 2, RG));
      // reach: ~20 mm in at 0.8; the display's warmth keeps the centre clearest
      const e = Math.min(1, dist / 24);
      // inward frame (normal points away from the nearest edge): feathers grow along it
      const gx = sdRoundRect(px + 0.3, py, WG / 2, HG / 2, RG) - sdRoundRect(px - 0.3, py, WG / 2, HG / 2, RG);
      const gy = sdRoundRect(px, py + 0.3, WG / 2, HG / 2, RG) - sdRoundRect(px, py - 0.3, WG / 2, HG / 2, RG);
      const gl = Math.hypot(gx, gy) || 1;
      const nx = -gx / gl;
      const ny = -gy / gl;
      const wx = px + (fbm(px / 12, py / 12, 3, 41) - 0.5) * 6;
      const wy = py + (fbm(px / 12, py / 12, 3, 43) - 0.5) * 6;
      const a = wx * -ny + wy * nx; // along the edge
      const d = wx * nx + wy * ny; // inward
      const n1 = fbm(wx / 7, wy / 7, 4, 11);
      const n2 = fbm(wx / 1.6, wy / 1.6, 3, 23);
      const t = Math.min(1, Math.max(0, e * 0.95 + (n1 - 0.5) * 0.5 + (n2 - 0.5) * 0.16));
      // feathers: ridged noise stretched inward (stems) and along both diagonals (branches)
      const ridge = (u: number, v: number, seed: number) => 1 - Math.abs(2 * fbm(u, v, 3, seed) - 1);
      const stems = ridge(a / 0.55, d / 3.2, 5);
      const b1 = ridge((a + d) * 0.707 / 0.35, (d - a) * 0.707 / 1.6, 17);
      const b2 = ridge((a - d) * 0.707 / 0.35, (d + a) * 0.707 / 1.6, 19);
      const ferns = Math.pow(stems, 7) * 0.85 + Math.pow(b1, 9) * 0.45 + Math.pow(b2, 9) * 0.45;
      // rime: fine granular crystals between the feathers
      const grain = fbm(px / 0.22, py / 0.22, 2, 71);
      const dens = Math.min(1, Math.max(0, 0.38 + 0.22 * grain + 0.3 * ferns)); // soft rime, ferns as a hint (dense ferns read as fur)
      const inner = Math.min(1, Math.max(0, (e - 0.12) / 0.6));
      const k = (j * tw + i) * 4;
      mask[k] = Math.round(t * 255);
      mask[k + 1] = Math.round(dens * 255);
      mask[k + 2] = Math.round(inner * 255);
      mask[k + 3] = 255;
      height[j * tw + i] = ferns * 0.7 + grain * 0.3;
    }
  }
  const normal = new Uint8Array(tw * th * 4);
  const strength = 2.2;
  for (let j = 0; j < th; j++) {
    for (let i = 0; i < tw; i++) {
      const hl = height[j * tw + Math.max(0, i - 1)];
      const hr = height[j * tw + Math.min(tw - 1, i + 1)];
      const hd = height[Math.max(0, j - 1) * tw + i];
      const hu = height[Math.min(th - 1, j + 1) * tw + i];
      let nx = (hl - hr) * strength;
      let ny = (hd - hu) * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      nz /= len;
      const k = (j * tw + i) * 4;
      normal[k] = Math.round((nx * 0.5 + 0.5) * 255);
      normal[k + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normal[k + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normal[k + 3] = 255;
    }
  }
  const mk = (data: Uint8Array) => {
    const t = new THREE.DataTexture(data, tw, th, THREE.RGBAFormat);
    t.colorSpace = THREE.NoColorSpace;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  };
  frostCache = { mask: mk(mask), normal: mk(normal) };
  return frostCache;
};

/** MeshPhysicalMaterial whose alpha grows from the frost threshold map as uFrost rises. */
const makeFrostMaterial = (finish: Finish, maps: FrostMaps, screenTex: THREE.Texture) => {
  const uniforms = { uFrost: { value: 0 }, uFrostGlow: { value: finish.frostGlow } };
  const m = new THREE.MeshPhysicalMaterial({
    color: finish.frostTint,
    roughness: 0.55,
    metalness: 0,
    specularIntensity: 0.7,
    transparent: true,
    depthWrite: false,
    alphaMap: maps.mask,
    normalMap: maps.normal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    // light from the display scatters through the ice film
    emissive: new THREE.Color("#ffffff"),
    emissiveMap: screenTex,
    emissiveIntensity: 0,
  });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uFrost = uniforms.uFrost;
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uFrost;")
      .replace(
        "#include <alphamap_fragment>",
        `#ifdef USE_ALPHAMAP
          vec4 fm = texture2D( alphaMap, vAlphaMapUv );
          float on = smoothstep( 0.0, 0.06, uFrost );
          float cover = 1.0 - smoothstep( uFrost - 0.22, uFrost + 0.04, fm.r ); // feathered growth front
          float body = cover * ( 0.3 + 0.45 * fm.g ) * mix( 1.0, 0.45, fm.b );
          float haze = uFrost * 0.14 * ( 0.5 + 0.5 * fm.g );
          diffuseColor.a *= clamp( ( body + haze ) * on, 0.0, 0.78 );
        #endif`,
      );
  };
  m.customProgramCacheKey = () => "phone-frost-v3";
  return { material: m, uniforms };
};

/* ---------------------------------------------------------------- the phone */

export const Phone3D: React.FC<Phone3DProps> = ({ theme, rotation = [0, 0, 0], position = [0, 0, 0], scale = 1, screen, frost = 0 }) => {
  const frame = useCurrentFrame();
  const finish = FINISH[theme];
  const f = Math.min(1, Math.max(0, frost));

  const geo = useMemo(() => {
    const frameG = roundedSlab(W, H, R, FRAME_DEPTH, 1.15, 1.35, 10);
    const glass = planarUV(roundedSlab(WG, HG, RG, GLASS_T, 0.45, 0.32, 6), WG, HG);
    const back = roundedSlab(WG, HG, RG, GLASS_T, 0.45, 0.32, 6);
    const frostG = planarUV(new THREE.ShapeGeometry(roundedRectShape(WG - 0.9, HG - 0.9, RG - 0.45), 40), WG, HG);
    return { frameG, glass, back, frostG };
  }, []);

  const screenCanvas = useMemo(() => {
    const main = document.createElement("canvas");
    main.width = TEX_W;
    main.height = TEX_H;
    const content = document.createElement("canvas");
    content.width = TEX_W;
    content.height = TEX_H;
    const tex = new THREE.CanvasTexture(main);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    return { main, content, tex };
  }, []);

  const mats = useMemo(() => {
    const frameM = new THREE.MeshPhysicalMaterial({
      color: finish.frame,
      metalness: 1,
      roughness: finish.frameRough,
      anisotropy: 0.55,
      anisotropyRotation: Math.PI / 2,
      clearcoat: 0.35,
      clearcoatRoughness: 0.18,
    });
    const glassM = new THREE.MeshPhysicalMaterial({
      color: "#000000",
      metalness: 0,
      roughness: 0.05,
      ior: 1.52,
      specularIntensity: 1,
      emissive: new THREE.Color("#ffffff"),
      emissiveMap: screenCanvas.tex,
      emissiveIntensity: 1.05,
    });
    const backM = new THREE.MeshPhysicalMaterial({ color: finish.back, roughness: finish.backRough, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.35 });
    const moduleM = new THREE.MeshPhysicalMaterial({ color: finish.module, roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
    const bandM = new THREE.MeshPhysicalMaterial({ color: finish.band, roughness: 0.55, metalness: 0 });
    const ringM = new THREE.MeshPhysicalMaterial({ color: finish.frame, metalness: 1, roughness: 0.18 });
    const lensM = new THREE.MeshPhysicalMaterial({
      color: "#05070a",
      roughness: 0.04,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      iridescence: 1,
      iridescenceIOR: 1.35,
      iridescenceThicknessRange: [180, 420],
    });
    const innerM = new THREE.MeshStandardMaterial({ color: "#010102", roughness: 0.3 });
    const flashM = new THREE.MeshPhysicalMaterial({ color: "#efe6cf", roughness: 0.35, transmission: 0, clearcoat: 1 });
    const portM = new THREE.MeshStandardMaterial({ color: "#050506", roughness: 0.6 });
    const frostMat = makeFrostMaterial(finish, buildFrostMaps(), screenCanvas.tex);
    return { frameM, glassM, backM, moduleM, bandM, ringM, lensM, innerM, flashM, portM, frostMat };
  }, [finish, screenCanvas]);

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      screenCanvas.tex.dispose();
      Object.values(mats).forEach((m) => ("dispose" in m ? m.dispose() : m.material.dispose()));
    },
    [geo, mats, screenCanvas],
  );

  // Draw the display and set frost-dependent material state for this frame.
  useLayoutEffect(() => {
    const { main, content, tex } = screenCanvas;
    const dx = BEZEL * PX_PER_MM;
    const dw = TEX_W - 2 * dx;
    const dh = TEX_H - 2 * dx;
    const dr = (RG - BEZEL) * PX_PER_MM;

    const c = content.getContext("2d")!;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, TEX_W, TEX_H);
    c.fillStyle = "#000000";
    c.fillRect(0, 0, TEX_W, TEX_H);
    if (screen) {
      c.save();
      c.translate(dx, dx);
      roundRectPath(c, 0, 0, dw, dh, dr);
      c.clip();
      screen(c, dw, dh, frame);
      c.restore();
    }

    const ctx = main.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.filter = "none";
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, TEX_W, TEX_H);
    ctx.save();
    roundRectPath(ctx, dx, dx, dw, dh, dr);
    ctx.clip();
    // ice on the cover glass softens the pixels beneath it
    ctx.filter = f > 0.01 ? `blur(${(f * 3.5).toFixed(2)}px)` : "none";
    ctx.drawImage(content, 0, 0);
    ctx.filter = "none";
    ctx.restore();
    // punch-hole front camera
    const cx = TEX_W / 2;
    const cy = dx + 5.2 * PX_PER_MM;
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.arc(cx, cy, 1.65 * PX_PER_MM, 0, Math.PI * 2);
    ctx.fill();
    const lens = ctx.createRadialGradient(cx - 6, cy - 6, 1, cx, cy, 1.1 * PX_PER_MM);
    lens.addColorStop(0, "#1a2233");
    lens.addColorStop(1, "#020203");
    ctx.fillStyle = lens;
    ctx.beginPath();
    ctx.arc(cx, cy, 0.95 * PX_PER_MM, 0, Math.PI * 2);
    ctx.fill();
    tex.needsUpdate = true;

    // frost: cover-glass reflections dull, metal frosts over, ice film grows and glows with the screen
    mats.glassM.roughness = 0.05 + f * 0.08;
    mats.frameM.roughness = finish.frameRough + f * 0.22;
    mats.frameM.color.set(finish.frame).lerp(new THREE.Color(finish.frostTint), f * 0.22);
    mats.frostMat.uniforms.uFrost.value = f;
    mats.frostMat.material.emissiveIntensity = 0.28 * f;
  }, [frame, screen, f, screenCanvas, mats, finish]);

  // camera module layout (back face, top corner that sits on the viewer's left from behind)
  const modW = 21;
  const modH = 33;
  const modX = W / 2 - 6.5 - modW / 2;
  const modY = H / 2 - 6.5 - modH / 2;
  const backZ = -(FRAME_DEPTH / 2 - 0.3 + GLASS_T / 2);
  const modZ = backZ - GLASS_T / 2 - 0.55;
  const lensFace = modZ - 0.7;

  const lens = (y: number) => (
    <group key={`lens${y}`} position={[modX, y, lensFace]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={mats.ringM} position={[0, 0.45, 0]}>
        <cylinderGeometry args={[6.6, 6.8, 1.1, 64]} />
      </mesh>
      <mesh material={mats.lensM} position={[0, 1.02, 0]}>
        <cylinderGeometry args={[5.4, 5.4, 0.1, 64]} />
      </mesh>
      <mesh material={mats.innerM} position={[0, 1.05, 0]}>
        <cylinderGeometry args={[2.4, 2.4, 0.04, 48]} />
      </mesh>
    </group>
  );

  const band = (key: string, size: Vec3, at: Vec3) => (
    <mesh key={key} material={mats.bandM} position={at}>
      <boxGeometry args={size} />
    </mesh>
  );

  const sideZ = 4.2; // antenna band depth (fits inside the flat part of the frame side)

  return (
    <group position={position} rotation={rotation} scale={scale * MM}>
      {/* metal frame */}
      <mesh geometry={geo.frameG} material={mats.frameM} />
      {/* cover glass with display */}
      <mesh geometry={geo.glass} material={mats.glassM} position={[0, 0, GLASS_Z]} />
      {/* frost film just above the glass */}
      <mesh geometry={geo.frostG} material={mats.frostMat.material} position={[0, 0, GLASS_Z + GLASS_T / 2 + 0.02]} renderOrder={2} />
      {/* back glass */}
      <mesh geometry={geo.back} material={mats.backM} position={[0, 0, backZ]} />
      {/* camera module */}
      <RoundedBox args={[modW, modH, 1.3]} radius={0.6} smoothness={6} position={[modX, modY, modZ]} material={mats.moduleM} />
      {lens(modY + 7.6)}
      {lens(modY - 7.6)}
      <mesh material={mats.flashM} position={[modX + 7.2, modY + 0.2, modZ - 0.66]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.7, 1.7, 0.1, 32]} />
      </mesh>
      {/* side buttons */}
      <RoundedBox args={[1.2, 15, 3.2]} radius={0.55} smoothness={5} position={[W / 2 + 0.2, 21, 0]} material={mats.frameM} />
      <RoundedBox args={[1.2, 10, 3.2]} radius={0.55} smoothness={5} position={[-W / 2 - 0.2, 31, 0]} material={mats.frameM} />
      <RoundedBox args={[1.2, 10, 3.2]} radius={0.55} smoothness={5} position={[-W / 2 - 0.2, 18.5, 0]} material={mats.frameM} />
      {/* antenna bands */}
      {band("b1", [0.16, 1.0, sideZ], [W / 2, H / 2 - 17, 0])}
      {band("b2", [0.16, 1.0, sideZ], [-W / 2, H / 2 - 17, 0])}
      {band("b3", [0.16, 1.0, sideZ], [W / 2, -H / 2 + 17, 0])}
      {band("b4", [0.16, 1.0, sideZ], [-W / 2, -H / 2 + 17, 0])}
      {band("b5", [1.0, 0.16, sideZ], [W / 2 - 19, H / 2, 0])}
      {band("b6", [1.0, 0.16, sideZ], [-W / 2 + 19, -H / 2, 0])}
      {/* USB-C port */}
      <RoundedBox args={[8.6, 0.4, 3.0]} radius={0.15} smoothness={4} position={[0, -H / 2, 0]} material={mats.portM} />
    </group>
  );
};
