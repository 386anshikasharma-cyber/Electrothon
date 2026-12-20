import assert from "node:assert/strict";
import { test } from "node:test";
import { getTimelinePose, getTimelineReveal, attachTimelineMotion } from "./motion.mjs";

test("entry, reading and exit remain bounded at different viewport sizes", () => {
  for (const height of [500, 768, 900, 1080]) {
    for (let column = 0; column < 4; column++) {
      const rect = (top) => ({ top, bottom: top + height * 0.32 });
      assert(getTimelinePose(rect(height * 0.9), height, column).y > 0);
      const middle = getTimelinePose(rect(height * 0.35), height, column);
      assert.deepEqual(middle, { opacity: 1, y: 0, scale: 1 });
      assert(getTimelinePose(rect(-height * 0.24), height, column).y < 0);
      for (let top = -height * 2; top <= height * 2; top += 5) {
        const pose = getTimelinePose(rect(top), height, column);
        assert(pose.opacity >= 0.45 && pose.opacity <= 1);
        assert(pose.scale >= 0.965 && pose.scale <= 1);
        assert(Number.isFinite(pose.y));
      }
    }
  }
});

test("four cards unfold in order and finish before the reading interval", () => {
  for (const runway of [600, 864, 1200]) {
    let previous = [0, 0, 0, 0];
    for (let progress = -1; progress <= 1; progress += 0.005) {
      const current = previous.map((_, index) =>
        getTimelineReveal(-progress * runway, runway, index));
      current.forEach((value, index) => {
        assert(value >= previous[index]);
        if (index) assert(value <= current[index - 1]);
      });
      previous = current;
    }
    assert(previous.every((value) => value === 1));
    assert([0, 1, 2, 3].every((index) =>
      getTimelineReveal(-runway * 0.7, runway, index) === 1));
    assert.equal(getTimelineReveal(0, runway, 3), 0);
  }
});

test("scroll jump, reverse, reduced-motion change and cleanup", () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const handlers = new Map();
  const values = new Map();
  let callback;
  let top = 690;
  let frameId = 0;
  const style = {
    setProperty: (key, value) => values.set(key, value),
    removeProperty: (key) => values.delete(key),
  };
  const slot = {
    style,
    offsetLeft: 0,
    offsetWidth: 200,
    getBoundingClientRect: () => ({ top, bottom: top + 280 }),
  };
  const root = {
    querySelectorAll: () => [slot],
    getBoundingClientRect: () => ({ top: top - 100, bottom: top + 600 }),
  };
  const media = {
    matches: false,
    addListener: (handler) => handlers.set("change", handler),
    removeListener: () => handlers.delete("change"),
  };
  globalThis.window = {
    innerHeight: 800,
    matchMedia: () => media,
    requestAnimationFrame: (handler) => { callback = handler; return ++frameId; },
    cancelAnimationFrame: () => { callback = null; },
    addEventListener: (event, handler) => handlers.set(event, handler),
    removeEventListener: (event) => handlers.delete(event),
  };
  globalThis.document = { body: {} };
  const flush = () => { const fn = callback; callback = null; fn(); };
  try {
    const dispose = attachTimelineMotion(root);
    flush();
    assert(Number(values.get("--timeline-opacity")) < 1);

    top = 300;
    handlers.get("scroll")();
    flush();
    assert.equal(values.get("--timeline-opacity"), "1.000");

    top = -250;
    handlers.get("scroll")();
    flush();
    assert(parseFloat(values.get("--timeline-y")) < 0);

    top = 300;
    handlers.get("scroll")();
    flush();
    assert.equal(values.get("--timeline-opacity"), "1.000");

    media.matches = true;
    handlers.get("change")();
    assert.equal(values.size, 0);
    media.matches = false;
    handlers.get("change")();
    flush();
    assert.equal(values.get("--timeline-opacity"), "1.000");

    dispose();
    assert.equal(values.size, 0);
    assert.equal(handlers.size, 0);
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});

test("desktop panel stays readable before releasing and folds in reverse", () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  let callback;
  let scroll = 0;
  const handlers = new Map();
  const media = {
    matches: false,
    addEventListener: (event, handler) => handlers.set(event, handler),
    removeEventListener: (event) => handlers.delete(event),
  };
  const slots = Array.from({ length: 5 }, (_, index) => {
    const values = new Map();
    return {
      values,
      offsetLeft: Math.max(0, index - 1) * 220,
      offsetWidth: 200,
      style: {
        setProperty: (key, value) => values.set(key, value),
        removeProperty: (key) => values.delete(key),
      },
      getBoundingClientRect: () => {
        const top = index === 0 ? 70 : 200;
        return { top, bottom: top + (index === 0 ? 80 : 340) };
      },
    };
  });
  const root = {
    firstElementChild: { getBoundingClientRect: () => ({ top: 0, bottom: 800, height: 800 }) },
    querySelectorAll: () => slots,
    getBoundingClientRect: () => ({ top: -scroll, bottom: 1760 - scroll, height: 1760 }),
  };
  globalThis.window = {
    innerHeight: 800,
    matchMedia: () => media,
    requestAnimationFrame: (handler) => { callback = handler; return 1; },
    cancelAnimationFrame: () => { callback = null; },
    addEventListener: (event, handler) => handlers.set(event, handler),
    removeEventListener: (event) => handlers.delete(event),
  };
  globalThis.document = { body: {} };
  const flush = () => { const fn = callback; callback = null; fn(); };
  const reveals = () => slots.slice(1).map((slot) =>
    parseFloat(slot.values.get("--timeline-reveal")));
  try {
    const dispose = attachTimelineMotion(root);
    flush();
    const initial = reveals();
    assert(initial[0] > initial[1] && initial[1] >= initial[2]);
    assert(initial[3] < 100);

    scroll = 960 * 0.72;
    handlers.get("scroll")();
    flush();
    assert.deepEqual(reveals(), [100, 100, 100, 100]);
    assert(slots.every((slot) => slot.values.get("--timeline-opacity") === "1.000"));

    scroll = 0;
    handlers.get("scroll")();
    flush();
    assert.deepEqual(reveals(), initial);
    dispose();
    assert(slots.every((slot) => slot.values.size === 0));
    assert.equal(handlers.size, 0);
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});
