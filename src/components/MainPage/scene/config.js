import { assetPath } from "@/lib/assetPath";
import { DESIGN_HEIGHT, DESIGN_WIDTH } from "../layout";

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
    width: 268,
    height: 96,
    x: 366,
    y: 468,
  },
  lanterns: {
    left: {
      x0: 0,
      y0: 9,
      width: 87,
      height: 195,
      px: 43.5,
      edgeOffset: 46,
    },
    right: {
      x0: 676,
      y0: 5,
      width: 87,
      height: 195,
      px: 719,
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
    cats: assetPath("/images/MainPage/cats.png"),
    lanternLeft: assetPath("/images/MainPage/lantern-left.png"),
    lanternRight: assetPath("/images/MainPage/lantern-right.png"),
  };
}
