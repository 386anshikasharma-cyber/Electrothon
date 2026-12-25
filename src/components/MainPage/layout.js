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

/**
 * Compute CSS custom properties for the hero DOM layer from a layout snapshot.
 * @param {ReturnType<typeof computeLayout>} layout
 * @param {object} lanCfg
 */
export function computeHeroCssVars(layout, lanCfg) {
  const lanternScale = layout.fit * (layout.isPortrait ? lanCfg.portraitScale : 1);
  let lanternY0 = layout.isPortrait ? lanCfg.left.portraitY0 : lanCfg.left.y0;
  if (layout.isPortrait) {
    const titleTop = lanCfg.portraitTitleCenterY - lanCfg.portraitTitleCapHalf * layout.fit;
    const maxBottom = titleTop - lanCfg.portraitMinTitleGap;
    lanternY0 = Math.max(
      lanCfg.portraitMinY0,
      Math.min(lanternY0, maxBottom - lanCfg.left.height * lanternScale)
    );
  }
  return {
    u: `${layout.s}px`,
    ox: `${layout.ox}px`,
    oy: `${layout.oy}px`,
    fit: String(layout.fit),
    lanternScale: String(lanternScale),
    lanternTop: `${Math.max(0, layout.oy) + lanternY0 * layout.s}px`,
  };
}
