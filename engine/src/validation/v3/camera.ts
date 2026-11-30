/**
 * Camera for the Loop test: a hero pose per aspect, a slow push across S3–S4, and the crane that
 * ends looking straight down on the cap so its ring lands exactly where the app ring sits after the
 * match cut (same centre, same radius, same stroke). The top-down pose is solved from the 2D layout,
 * not measured: the cap face is parallel to the image plane, so the projection is exact.
 */
import * as THREE from "three";
import { ASPECTS, type AspectName } from "../../style/theme";
import { C, clamp01, mix, progress, wiggle } from "../../lib/motion";
import type { StudioCamera } from "../../three/Studio";
import { BOTTLE } from "./Bottle3D";
import { F } from "./beats";

export const FOV = 22;
const TAN = Math.tan(((FOV / 2) * Math.PI) / 180);

/** App ring layout (composition px) after the pull-back, and its scale at the moment of the cut. */
export type RingLayout = { cx: number; cy: number; D: number; s0: number };
export const RING: Record<AspectName, RingLayout> = {
  portrait: { cx: 540, cy: 900, D: 300, s0: 2.6 },
  landscape: { cx: 640, cy: 440, D: 250, s0: 2.3 }, // 2.3: the phone clears the right-hand supers at the cut
};
/** Stroke share of the radius that matches the torus seen from above: T/r = 2·tube/ringR. */
const K = BOTTLE.ringTube / BOTTLE.ringR;
export const RING_THICKNESS = (2 * K) / (1 + K);

export type Pose = { target: [number, number, number]; dist: number; elev: number };
export const HERO: Record<AspectName, Pose> = {
  // portrait: bottle centred in the stage band under the supers; landscape: bottle in the left third
  portrait: { target: [0, 1.84, 0], dist: 13.4, elev: 0.33 },
  landscape: { target: [1.05, 1.42, 0], dist: 9.6, elev: 0.33 },
};

/** Top-down pose that puts the cap ring at RING.cx/cy with radius s0 × (app ring centre-line radius); pass scale 1 to match the app ring after its pull-back. */
export const topPose = (a: AspectName, scale?: number): Pose => {
  const { W, H } = ASPECTS[a];
  const L = { ...RING[a], s0: scale ?? RING[a].s0 };
  const R = L.D / 2;
  const r = R - (R * RING_THICKNESS) / 2;
  const wpp = BOTTLE.ringR / (r * L.s0); // world units per px on the cap plane
  const d = (wpp * H) / (2 * TAN);
  // looking straight down with screen-up = world −z: screen x ↔ +x, screen y ↔ +z
  const x = -(L.cx - W / 2) * wpp;
  const z = -(L.cy - H / 2) * wpp;
  return { target: [x, BOTTLE.capTop, z], dist: d, elev: Math.PI / 2 - 1e-4 };
};

export const toCam = (p: Pose): StudioCamera => ({
  position: [p.target[0], p.target[1] + p.dist * Math.sin(p.elev), p.target[2] + p.dist * Math.cos(p.elev)],
  target: p.target,
  fov: FOV,
});

/** Camera at frame f (only used before the cut). */
export const cameraAt = (f: number, a: AspectName): StudioCamera => {
  const h = HERO[a];
  // S3–S4: slow premium push (−7 % distance) and a breath on the target
  const push = progress(f, 0, F.crane, C.drift);
  const w = wiggle(f, { x: 0.025, y: 0.018 }, { freq: 0.18, seed: 5 });
  const calm = 1 - progress(f, F.crane, 20, C.drift);
  const hero: Pose = { target: [h.target[0] + w.x * calm, h.target[1] + w.y * calm, 0], dist: h.dist * mix(1, 0.93, push), elev: h.elev };
  // crane: arc over the cap (elevation → 90°, distance and target interpolated) on a heavy curve
  const top = topPose(a);
  const c = progress(f, F.crane, F.cut - F.crane, C.heavy);
  if (c <= 0) return toCam(hero);
  const lerp3 = (u: [number, number, number], v: [number, number, number]): [number, number, number] => [mix(u[0], v[0], c), mix(u[1], v[1], c), mix(u[2], v[2], c)];
  // distance eases slightly faster than the angle so the camera rises and closes in one gesture
  const dc = clamp01(c * 1.08);
  return toCam({ target: lerp3(hero.target, top.target), dist: mix(hero.dist, top.dist, dc), elev: mix(hero.elev, top.elev, c) });
};

/** Project a world point to composition px for a Studio camera (pure; mirrors Studio's rig). */
export const project = (cam: StudioCamera, a: AspectName, p: [number, number, number]) => {
  const { W, H } = ASPECTS[a];
  const c = new THREE.PerspectiveCamera(cam.fov, W / H, 0.1, 200);
  c.position.set(...cam.position);
  c.lookAt(...cam.target);
  c.updateMatrixWorld();
  c.updateProjectionMatrix();
  const v = new THREE.Vector3(...p).project(c);
  return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H };
};
