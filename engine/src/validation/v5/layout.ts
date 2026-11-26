/**
 * val5 layout: the app is designed once in logical points (a 390 pt wide phone screen) and mapped to
 * composition px through the phone's real screen rect, so a carried element can fly from anywhere in
 * the frame and land exactly on its in-app slot. Per-aspect staging is recomposed, never scaled.
 */
import type { AspectName } from "../../style/theme";
import type { Rect } from "../../components/library/transitions";
import type { RigKey } from "../../components/library/space";
import { C } from "../../lib/motion";
import { F } from "./beats";

export const LOGICAL_W = 390;

export type PhoneGeo = { left: number; top: number; width: number; sx: number; sy: number; k: number };

/** PhoneFrame2D geometry: bezel = 3.4 % of width (see PhoneFrame2D.tsx). */
export const phoneGeo = (left: number, top: number, width: number): PhoneGeo => {
  const bezel = width * 0.034;
  return { left, top, width, sx: left + bezel, sy: top + bezel, k: (width - 2 * bezel) / LOGICAL_W };
};
export const lrect = (g: PhoneGeo, x: number, y: number, w: number, h: number): Rect => ({ x: g.sx + x * g.k, y: g.sy + y * g.k, w: w * g.k, h: h * g.k });
export const lpt = (g: PhoneGeo, x: number, y: number) => ({ x: g.sx + x * g.k, y: g.sy + y * g.k });

/** App layout in logical points, plus the app's type scale (pt). */
export const UI = {
  header: { y: 62 },
  thumb: { x: 20, y: 62, w: 42, h: 56 },
  pill: { x: 20, y: 130, h: 26 },
  rowsTop: 172,
  rowH: 58,
  rowInset: 12,
  rowCardH: 52,
  photo: { x: 12, y: 166, w: 366, h: 488 },
  chipsLabelY: 534,
  everyone: { x: 282, y: 528, w: 88, h: 28 },
  chipsY: 566,
  chipD: 42,
  chipNameY: 614,
  chipAmtY: 631,
  progressY: 668,
  button: { y: 712, h: 50 },
  pt: { title: 20, sub: 13, row: 17, rowSub: 12.5, chipInit: 17, chipName: 11.5, chipAmt: 11, pill: 12.5, button: 15, total: 19, label: 13 },
} as const;

export const rowRect = (g: PhoneGeo, i: number) => lrect(g, UI.rowInset, UI.rowsTop + i * UI.rowH, LOGICAL_W - 2 * UI.rowInset, UI.rowCardH);
const chipStep = (LOGICAL_W - 40 - UI.chipD) / 5;
/** chip centre in logical points */
export const chipL = (i: number) => ({ x: 20 + UI.chipD / 2 + i * chipStep, y: UI.chipsY + UI.chipD / 2 });

export type Layout = {
  phone: PhoneGeo;
  /** where the captured receipt photo sits at frame 0 (composition px, 3:4) */
  photo: Rect;
  /** landscape: the photo is a floating capture card beside the phone; portrait: it fills the screen */
  photoFloats: boolean;
  headline: { x: number; y: number; size: number; maxWidth: number };
  /** landscape only: the Balances panel that fills the space the photo leaves */
  ledger: { x: number; y: number; w: number } | null;
  cam: RigKey[];
  breath: number;
};

export const layoutFor = (aspect: AspectName): Layout => {
  if (aspect === "portrait") {
    const phone = phoneGeo(240, 430, 600);
    return {
      phone,
      photo: lrect(phone, UI.photo.x, UI.photo.y, UI.photo.w, UI.photo.h),
      photoFloats: false,
      headline: { x: 60, y: 200, size: 64, maxWidth: 900 },
      ledger: null,
      // dive toward the rows + chips once tapping starts (U-CAM-DIVE-TO-DETAIL-RETURN, held for the test)
      cam: [{ at: F.assignIn, dur: 36, ease: C.heavy, y: 70, z: 150 }],
      breath: 2.5,
    };
  }
  const phone = phoneGeo(300, 64, 460);
  return {
    phone,
    photo: { x: 1120, y: 236, w: 480, h: 640 },
    photoFloats: true,
    headline: { x: 960, y: 110, size: 60, maxWidth: 820 },
    ledger: { x: 960, y: 236, w: 640 },
    cam: [],
    breath: 3,
  };
};

// ------------------------------------------------------------ receipt photo geometry (design px, 360 × 480)
export const PHOTO = { w: 360, h: 480 } as const;
export const PAPER = { cx: 180, cy: 252, w: 250, h: 444, rot: -2.5 } as const;
export const LINE = { x: 12, w: 226, h: 24, top: 118, step: 30 } as const;

/** Centre of receipt line i in photo design px (paper rotation applied). */
export const lineCentreInPhoto = (i: number) => {
  const dx = LINE.x + LINE.w / 2 - PAPER.w / 2;
  const dy = LINE.top + i * LINE.step + LINE.h / 2 - PAPER.h / 2;
  const a = (PAPER.rot * Math.PI) / 180;
  return { x: PAPER.cx + dx * Math.cos(a) - dy * Math.sin(a), y: PAPER.cy + dx * Math.sin(a) + dy * Math.cos(a) };
};
