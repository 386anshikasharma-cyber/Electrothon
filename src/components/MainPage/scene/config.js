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
    x0: 326,
    x1: 1592,
    y0: 73,
    y1: 1002,
    width: 633,
    height: 929,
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
    portraitScale: 0.85,
    portraitTitleTopBase: 222 - 52.5,
    portraitTitleCenterY: 222,
    portraitTitleCapHalf: 52.5,
    portraitMinTitleGap: 12,
    portraitMinY0: 8,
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
    width: 14,
    height: 10,
    color: 0xf6a9bc,
    opacity: 0.88,
    baseCount: 48,
    maxCount: 68,
    frontRatio: 0.38,
    minSpeed: 38,
    speedRange: 44,
    driftX: 10,
    swayAmp: 16,
    fadeInTime: 0.45,
    restMinTime: 2.2,
    restMaxTime: 4.0,
    fadeOutTime: 0.65,
    indoorClipY: 978,
    canopies: [
      // Left foreground overhanging branch
      { x0: 350, x1: 600, y0: 90, y1: 245, weight: 1.4, portraitWeight: 0.4, layer: "both" },
      { x0: 595, x1: 795, y0: 84, y1: 168, weight: 1.1, portraitWeight: 2.4, layer: "both" },
      { x0: 495, x1: 655, y0: 210, y1: 295, weight: 0.9, portraitWeight: 0.8, layer: "both" },
      // Left main mid-ground canopy
      { x0: 345, x1: 610, y0: 330, y1: 605, weight: 1.6, portraitWeight: 0.3, layer: "back" },
      { x0: 590, x1: 815, y0: 485, y1: 665, weight: 1.2, portraitWeight: 2.4, layer: "back" },
      // Right foreground branches
      { x0: 1445, x1: 1580, y0: 86, y1: 230, weight: 1.1, portraitWeight: 0.2, layer: "both" },
      { x0: 1265, x1: 1415, y0: 235, y1: 390, weight: 1.1, portraitWeight: 1.6, layer: "both" },
      { x0: 1410, x1: 1580, y0: 215, y1: 435, weight: 1.3, portraitWeight: 0.2, layer: "both" },
      { x0: 1425, x1: 1575, y0: 435, y1: 540, weight: 0.7, portraitWeight: 0.1, layer: "both" },
      // Lower-right background tree behind railing
      { x0: 1145, x1: 1400, y0: 635, y1: 725, weight: 0.7, portraitWeight: 1.8, layer: "back" },
    ],
    deckGround: {
      yMin: 874,
      yMax: 962,
    },
    floorGround: {
      yMinSide: 1012,
      yMinCenter: 1038,
      yMax: 1070,
      centerMinX: 668,
      centerMaxX: 1252,
    },
  },
  renderOrder: {
    bg: 0,
    door: 2,
    backPetals: 2.2,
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
