export const DESIGN_WIDTH = 1920;
export const DESIGN_HEIGHT = 1080;

const PORTRAIT_ASPECT_THRESHOLD = 1.1;

/**
 * Compute scale, origin offsets, and orthographic camera bounds for the 1920x1080 design space.
 * @param {number} vw
 * @param {number} vh
 */
export function computeLayout(vw, vh) {
  const safeVw = Math.max(1, vw);
  const safeVh = Math.max(1, vh);
  const aspect = safeVw / safeVh;

  let s =
    aspect > DESIGN_WIDTH / DESIGN_HEIGHT
      ? safeVh / DESIGN_HEIGHT
      : Math.max(safeVw / DESIGN_WIDTH, safeVh / DESIGN_HEIGHT);

  const isPortrait = safeVw < 700 || aspect < PORTRAIT_ASPECT_THRESHOLD;
  const fit = aspect < PORTRAIT_ASPECT_THRESHOLD
    ? Math.min(1, (0.92 * safeVw) / (s * 1100))
    : 1;

  const ox = (safeVw - DESIGN_WIDTH * s) / 2;
  const oy = (safeVh - DESIGN_HEIGHT * s) / 2;

  const left = -ox / s;
  const right = (safeVw - ox) / s;
  const top = oy / s;
  const bottom = -(safeVh - oy) / s;

  return {
    vw: safeVw,
    vh: safeVh,
    s,
    fit,
    isPortrait,
    ox,
    oy,
    left,
    right,
    top,
    bottom,
    visibleWidth: right - left,
  };
}
