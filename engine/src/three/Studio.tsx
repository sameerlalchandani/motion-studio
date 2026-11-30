/**
 * Studio: a lit, transparent ThreeCanvas per theme.
 *
 * Lighting = CC0 Poly Haven studio HDRI (image-based light + reflections) baked into a cube map
 * together with art-directed light strips, plus a key light and a cool rim light. Shadows are two
 * layers like the 2D system: a tight contact shadow and a wide soft ambient one, tinted with the
 * theme's shadow colour so they sit on the dark ground and the paper ground alike. The canvas
 * background stays transparent, so the 2D ground/gradient layer underneath shows through.
 *
 * The HDRI is loaded before the canvas mounts (delayRender), so nothing inside the canvas suspends
 * and every frame renders with the environment already in place.
 */
import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import { staticFile, useDelayRender } from "remotion";
import { THEMES, type ThemeName } from "../style/theme";

type Vec3 = [number, number, number];

export type StudioCamera = { position: Vec3; target: Vec3; fov: number };

type Softbox = { dir: Vec3; size: [number, number]; roll: number; intensity: number; color: string };

type Look = {
  hdri: string;
  envIntensity: number;
  envRotationY: number;
  exposure: number;
  key: { color: string; intensity: number; position: Vec3 };
  rim: { color: string; intensity: number; position: Vec3 };
  /** emissive cards baked into the environment; they are what the glass and metal reflect */
  softboxes: Softbox[];
  pool: number; // peak opacity of the floor light pool
};

/** Art-directed per theme: dark = crisp speculars on black; light = soft wraparound on paper. */
const LOOKS: Record<ThemeName, Look> = {
  dark: {
    hdri: "hdri/studio_small_02_2k.hdr",
    envIntensity: 0.55,
    envRotationY: 0.6,
    exposure: 1.0,
    key: { color: "#ffffff", intensity: 1.6, position: [-4, 6, 5] },
    rim: { color: "#c9d6ff", intensity: 2.6, position: [5, 3.5, -4] },
    softboxes: [
      // front-left diagonal stripe: its reflection sweeps across the cover glass as the phone turns
      { dir: [-0.5, 0.3, 0.81], size: [2.6, 22], roll: 0.55, intensity: 1.6, color: "#ffffff" },
      // narrow strips behind-right / behind-left: rim highlights along the metal frame
      { dir: [0.9, 0.15, -0.4], size: [1.2, 14], roll: 0, intensity: 6, color: "#dfe6ff" },
      { dir: [-0.9, 0.1, -0.45], size: [1.0, 14], roll: 0, intensity: 3, color: "#dfe6ff" },
      // top bar: highlight on the upper edge
      { dir: [0, 1, 0.15], size: [10, 2], roll: 0, intensity: 1.6, color: "#ffffff" },
    ],
    pool: 1,
  },
  light: {
    hdri: "hdri/studio_small_08_2k.hdr",
    envIntensity: 0.75,
    envRotationY: 0.4,
    exposure: 1.0,
    key: { color: "#fffaf2", intensity: 1.8, position: [-4, 6, 5] },
    rim: { color: "#ffffff", intensity: 1.4, position: [5, 3.5, -4] },
    softboxes: [
      { dir: [-0.5, 0.3, 0.81], size: [2.6, 22], roll: 0.55, intensity: 1.4, color: "#ffffff" },
      { dir: [0.9, 0.15, -0.4], size: [1.4, 14], roll: 0, intensity: 3, color: "#ffffff" },
      { dir: [-0.9, 0.1, -0.45], size: [1.2, 14], roll: 0, intensity: 1.5, color: "#ffffff" },
      { dir: [0, 1, 0.15], size: [10, 2], roll: 0, intensity: 1.4, color: "#ffffff" },
    ],
    pool: 0.7,
  },
};

/* ---------------------------------------------------------------- HDRI loading (shared per URL) */

const hdrCache = new Map<string, Promise<THREE.DataTexture>>();
const loadHdr = (path: string) => {
  let p = hdrCache.get(path);
  if (!p) {
    p = new HDRLoader().loadAsync(staticFile(path)).then((t) => {
      t.mapping = THREE.EquirectangularReflectionMapping;
      return t;
    });
    hdrCache.set(path, p);
  }
  return p;
};

const useHdr = (path: string) => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender(`Loading HDRI ${path}`));
  const [tex, setTex] = useState<THREE.DataTexture | null>(null);
  useEffect(() => {
    loadHdr(path)
      .then(setTex)
      .catch((e) => cancelRender(e));
  }, [path, cancelRender]);
  // Release only after the commit that mounted the canvas, whose own delayRender is then pending.
  // Releasing in the same tick as setTex leaves a gap with no handle and a blank screenshot.
  useEffect(() => {
    if (tex) continueRender(handle);
  }, [tex, handle, continueRender]);
  return tex;
};

/* ---------------------------------------------------------------- scene pieces */

const CameraRig: React.FC<StudioCamera> = ({ position, target, fov }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  useLayoutEffect(() => {
    camera.position.set(...position);
    camera.fov = fov;
    camera.near = 0.1;
    camera.far = 200;
    camera.aspect = size.width / size.height;
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
  }, [camera, size, position, target, fov]);
  return null;
};

/** A flat emissive card 10 units out along `dir`, facing the origin, rolled about its normal. */
const SoftboxCard: React.FC<{ box: Softbox }> = ({ box }) => {
  const { position, quaternion, color } = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(...box.dir).normalize().multiplyScalar(10);
    o.lookAt(0, 0, 0);
    o.rotateZ(box.roll);
    return { position: o.position.clone(), quaternion: o.quaternion.clone(), color: new THREE.Color(box.color).multiplyScalar(box.intensity) };
  }, [box]);
  return (
    <mesh position={position} quaternion={quaternion}>
      <planeGeometry args={box.size} />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
};

/** HDRI on an inverted sphere + light strips, rendered once into the scene's environment cube. */
const StudioEnvironment: React.FC<{ hdr: THREE.Texture; look: Look }> = ({ hdr, look }) => (
  <Environment resolution={1024} frames={1} environmentIntensity={look.envIntensity} environmentRotation={[0, look.envRotationY, 0]}>
    <mesh scale={50}>
      <sphereGeometry args={[1, 96, 48]} />
      <meshBasicMaterial map={hdr} side={THREE.BackSide} toneMapped={false} />
    </mesh>
    {look.softboxes.map((b, i) => (
      <SoftboxCard key={i} box={b} />
    ))}
  </Environment>
);

/** Radial alpha falloff so the light pool melts into the 2D ground. */
const usePoolTexture = () =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d")!;
    // alphaMap samples the green channel, so encode the falloff as opaque greyscale
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, 256, 256);
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 127);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const v = Math.round(255 * Math.pow(1 - t, 2.2));
      g.addColorStop(t, `rgb(${v},${v},${v})`);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.NoColorSpace;
    return tex;
  }, []);

const Floor: React.FC<{ theme: ThemeName; y: number; look: Look; fade: number }> = ({ theme, y, look, fade }) => {
  const t = THEMES[theme];
  const pool = usePoolTexture();
  const shadow = `rgb(${t.shadowRgb})`;
  // on dark the pool is a touch lighter than the raised surface so the shadow has something to darken
  const poolColor = useMemo(
    () => (theme === "dark" ? new THREE.Color(t.surfaceRaised).lerp(new THREE.Color(t.text), 0.05) : new THREE.Color(t.surface)),
    [theme, t],
  );
  return (
    <>
      {/* key-light pool on the floor (ties object to ground; lightest under the object) */}
      <mesh position={[0, y - 0.01, -0.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[9, 6, 1]} renderOrder={-2}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color={poolColor} alphaMap={pool} transparent opacity={look.pool * fade} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* wide ambient occlusion */}
      <ContactShadows position={[0, y - 0.004, 0]} scale={9} resolution={512} blur={3.2} far={3.2} near={0.01} opacity={t.ambientShadowOpacity * fade} color={shadow} renderOrder={-1} />
      {/* tight contact shadow */}
      <ContactShadows position={[0, y, 0]} scale={5} resolution={1024} blur={1.1} far={0.9} near={0.01} opacity={t.contactShadowOpacity * fade} color={shadow} renderOrder={-1} />
    </>
  );
};

/* ---------------------------------------------------------------- Studio */

export type StudioProps = {
  theme: ThemeName;
  width: number;
  height: number;
  camera: StudioCamera;
  /** world-space y of the floor the shadows fall on */
  floorY: number;
  /** 0..1 multiplier on the floor pool and contact shadows (fade them out for an overhead view that must match a flat 2D ground) */
  floorFade?: number;
  children: React.ReactNode;
};

export const Studio: React.FC<StudioProps> = ({ theme, width, height, camera, floorY, floorFade = 1, children }) => {
  const look = LOOKS[theme];
  const hdr = useHdr(look.hdri);
  if (!hdr) return null;
  return (
    <ThreeCanvas
      width={width}
      height={height}
      dpr={1}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: look.exposure, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <CameraRig {...camera} />
      <StudioEnvironment hdr={hdr} look={look} />
      <directionalLight color={look.key.color} intensity={look.key.intensity} position={look.key.position} />
      <spotLight color={look.rim.color} intensity={look.rim.intensity} position={look.rim.position} angle={0.6} penumbra={1} decay={0} />
      <Floor theme={theme} y={floorY} look={look} fade={floorFade} />
      {children}
    </ThreeCanvas>
  );
};
