const clamp = (value) => Math.min(1, Math.max(0, value));
const smoothstep = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

// Use the current viewport and untransformed wrappers, so upstream pinned
// sections and viewport resizes cannot leave the timeline with stale triggers.
export function getTimelinePose(rect, viewportHeight, column = 0) {
  const height = Math.max(1, viewportHeight);
  const stagger = Math.min(3, Math.max(0, column)) * 0.035;
  const enter = smoothstep((height - rect.top) / (height * (0.36 + stagger)));
  const leave = smoothstep(rect.bottom / (height * (0.29 + stagger * 0.5)));
  const visibility = Math.min(enter, leave);

  return {
    // Preserve some visibility even during rapid scroll or transition.
    opacity: 0.45 + 0.55 * visibility,
    y: 64 * (1 - enter) - 42 * (1 - leave),
    scale: 0.965 + 0.035 * visibility,
  };
}

// Start the first scroll before the panel pins. The following three
// unfold in overlapping intervals, leaving the end of the track for reading.
export function getTimelineReveal(trackTop, runway, index) {
  const progress = -trackTop / Math.max(1, runway);
  const start = -0.26 + index * 0.21;
  return smoothstep((progress - start) / 0.32);
}

export function attachTimelineMotion(root) {
  if (!root) return undefined;
  const elements = Array.from(root.querySelectorAll("[data-timeline-motion]"));
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function reset() {
    for (const el of elements) {
      el.style.removeProperty("--timeline-opacity");
      el.style.removeProperty("--timeline-y");
      el.style.removeProperty("--timeline-scale");
      el.style.removeProperty("--timeline-reveal");
      el.style.removeProperty("--timeline-edge");
      el.style.removeProperty("--timeline-shadow");
    }
  }

  function update() {
    frame = 0;
    if (media.matches) return;
    const viewport = window.innerHeight;
    const bounds = root.getBoundingClientRect();
    if (bounds.bottom < -viewport || bounds.top > viewport * 2) return;

    // A panel held in the viewport should remain at full visibility.
    const stage = root.firstElementChild?.getBoundingClientRect();
    const runway = stage ? bounds.height - stage.height : 0;
    const sticky = runway > 1;
    const held = sticky && Math.abs(stage.top) <= 1 && bounds.top < 0
      && stage.height <= viewport + 2 && stage.bottom >= viewport - 2;

    // Batch layout reads before writing any styles.
    const positions = elements.map((el, index) => {
      const rect = el.getBoundingClientRect();
      const column = index === 0 ? 0 : Math.round(el.offsetLeft / Math.max(1, el.offsetWidth));
      const pose = held ? { opacity: 1, y: 0, scale: 1 } : getTimelinePose(rect, viewport, column);
      if (index > 0) {
        const reveal = sticky
          ? getTimelineReveal(bounds.top, runway, index - 1)
          : smoothstep((viewport - rect.top) / (Math.max(1, viewport) * (0.26 + Math.min(3, column) * 0.04)));
        // Limit the offset to keep the folded panels within the stage.
        pose.y += (1 - reveal) * 20;
        pose.reveal = reveal;
      }
      return pose;
    });

    elements.forEach((el, index) => {
      const pose = positions[index];
      el.style.setProperty("--timeline-opacity", pose.opacity.toFixed(3));
      el.style.setProperty("--timeline-y", pose.y.toFixed(2) + "px");
      el.style.setProperty("--timeline-scale", pose.scale.toFixed(4));
      if (pose.reveal !== undefined) {
        const reveal = pose.reveal;
        el.style.setProperty("--timeline-reveal", (22 + reveal * 78).toFixed(2) + "%");
        el.style.setProperty("--timeline-edge", (1 - reveal).toFixed(3));
        el.style.setProperty("--timeline-shadow", (25 * reveal ** 8).toFixed(2) + "px");
      } else {
        el.style.removeProperty("--timeline-reveal");
        el.style.removeProperty("--timeline-edge");
        el.style.removeProperty("--timeline-shadow");
      }
    });
  }

  function schedule() {
    if (!media.matches && !frame) frame = window.requestAnimationFrame(update);
  }

  function onPreferenceChange() {
    if (media.matches) {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      reset();
    } else {
      schedule();
    }
  }

  // Capture scroll from the page or any scroll container without intercepting it.
  window.addEventListener("scroll", schedule, { passive: true, capture: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("pageshow", schedule);
  if (media.addEventListener) media.addEventListener("change", onPreferenceChange);
  else media.addListener?.(onPreferenceChange);

  const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
  observer?.observe(root);
  observer?.observe(document.body);
  const intersection = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(schedule, { threshold: [0, 0.25, 0.5, 0.75, 1] })
    : null;
  elements.forEach((el) => intersection?.observe(el));
  schedule();

  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("pageshow", schedule);
    if (media.removeEventListener) media.removeEventListener("change", onPreferenceChange);
    else media.removeListener?.(onPreferenceChange);
    observer?.disconnect();
    intersection?.disconnect();
    reset();
  };
}
