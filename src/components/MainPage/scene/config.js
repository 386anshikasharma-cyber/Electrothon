import { assetPath } from "@/lib/assetPath";
import { DESIGN_HEIGHT, DESIGN_WIDTH } from "../layout";

export const CATS_AREA = Object.freeze({
  CAT_W: 133.7,
  CAT_H: 198,
  CAT_PITCH: 144,
  GROUP_CENTER_X: 960,
  CAT_CENTER_Y: 934,
  PORTRAIT_CAT_CENTER_Y: 918,
  TABLET_W: 70,
  TABLET_H: 73,
  TABLET_CENTER_DX: -0.5,
  TABLET_CENTER_DY: 59.5,
  VALUE_Y_RATIO: 0.4,
  UNIT_Y_RATIO: 0.76,
  VALUE_FONT: 39,
  UNIT_FONT: 14.82,
  PILL_W: 440,
  PILL_H: 62,
  PILL_CENTER_X: 960,
  PILL_CENTER_Y: 799.5,
  PORTRAIT_PILL_CENTER_Y: 778,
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
    x0: 327,
    x1: 1578,
    y0: 92,
    y1: 1000,
    width: 625.5,
    height: 908,
  },
  cats: {
    width: CATS_AREA.CAT_W,
    height: CATS_AREA.CAT_H,
    y: CATS_AREA.CAT_CENTER_Y,
    portraitY: CATS_AREA.PORTRAIT_CAT_CENTER_Y,
    groupCenterX: CATS_AREA.GROUP_CENTER_X,
    pitch: CATS_AREA.CAT_PITCH,
  },
  lanterns: {
    left: {
      y0: 112,
      portraitY0: 33,
      width: 177,
      height: 382,
      edgeOffset: 138,
    },
    right: {
      y0: 112,
      portraitY0: 33,
      width: 177,
      height: 382,
      edgeOffset: 138,
    },
  },
  petals: {
    width: 11.9,
    height: 7.9,
    color: 0xf3a0a6,
    opacity: 0.8,
    baseCount: 28,
    maxCount: 40,
    minSpeed: 35.604,
    speedRange: 49.45,
    driftXFactor: 0.6,
    swayAmp: 15.824,
    spawnY: -19.78,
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
