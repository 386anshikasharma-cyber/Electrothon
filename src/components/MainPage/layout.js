export const DESIGN_WIDTH = 765;
export const DESIGN_HEIGHT = 546;

const PORTRAIT_ASPECT_THRESHOLD = 1.1;
const PORTRAIT_DIVISOR = 520;

/**
 * Compute scale, origin offsets, and orthographic camera bounds for the 765x546 design space.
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

  if (aspect < PORTRAIT_ASPECT_THRESHOLD) {
    s = safeVw / PORTRAIT_DIVISOR;
  }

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
    ox,
    oy,
    left,
    right,
    top,
    bottom,
    visibleWidth: right - left,
  };
}
