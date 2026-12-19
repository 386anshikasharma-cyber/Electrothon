import { assetPath } from "@/lib/assetPath";
import { DESIGN_HEIGHT, DESIGN_WIDTH } from "../layout";

export const CATS_AREA = Object.freeze({
  CAT_W: 66,
  CAT_H: 96,
  CAT_PITCH: 65,
  GROUP_CENTER_X: 366,
  CAT_CENTER_Y: 468,
  TABLET_W: 24.08,
  TABLET_H: 29.804,
  TABLET_CENTER_DY: 27.765,
  VALUE_Y_RATIO: 0.42,
  UNIT_Y_RATIO: 0.77,
  VALUE_FONT: 12.04,
  UNIT_FONT: 5.7,
  PILL_W: 261,
  PILL_H: 22,
  PILL_CENTER_X: 367.5,
  PILL_CENTER_Y: 524,
});

export const SCENE_CONFIG = {
  designWidth: DESIGN_WIDTH,
  designHeight: DESIGN_HEIGHT,
  bgColor: 0x2a140e,
  openDelay: 0.6,
  openTime: 2.6,
  uiRevealK: 0.75,
  petalRevealK: 0.3,
  doorway: {
    x0: 130,
    x1: 630,
    y0: 59,
    y1: 464,
    width: 250,
    height: 405,
  },
  cats: {
    width: CATS_AREA.CAT_W,
    height: CATS_AREA.CAT_H,
    y: CATS_AREA.CAT_CENTER_Y,
    groupCenterX: CATS_AREA.GROUP_CENTER_X,
    pitch: CATS_AREA.CAT_PITCH,
  },
  lanterns: {
    left: {
      y0: 9,
      width: 180 * 0.6875,
      height: 180,
      edgeOffset: 46,
    },
    right: {
      y0: 5,
      width: 180 * 0.6875,
      height: 180,
      edgeOffset: 46,
    },
  },
  petals: {
    width: 6,
    height: 4,
    color: 0xf3a0a6,
    opacity: 0.8,
    baseCount: 28,
    maxCount: 40,
    minSpeed: 18,
    speedRange: 25,
    driftXFactor: 0.6,
    swayAmp: 8,
    spawnY: -10,
  },
  renderOrder: {
    bg: 0,
    door: 2,
    cats: 2.5,
    petals: 5,
    lanterns: 6,
  },
  frameCapMs: 1000 / 65,
  maxDt: 0.05,
  adaptiveDpr: {
    windowFrames: 60,
    slowFrameMs: 22,
    requiredSlowWindows: 2,
    step: 0.25,
    minDpr: 1,
    maxDpr: 2,
  },
};

export function getHeroAssets() {
  return {
    bg: assetPath("/images/MainPage/bg.jpg"),
    door: assetPath("/images/MainPage/door.jpg"),
    cat: assetPath("/images/MainPage/cat.png"),
    lantern: assetPath("/images/MainPage/lantern.png"),
  };
}
