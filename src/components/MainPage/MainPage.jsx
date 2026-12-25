"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { kogama, norwester, nunito, orewa } from "@/app/fonts";
import { DEVFOLIO_URL } from "@/config/event";
import { assetPath } from "@/lib/assetPath";
import Countdown from "./Countdown";
import Navbar from "./Navbar";
import { computeHeroCssVars, computeLayout, DESIGN_HEIGHT, DESIGN_WIDTH } from "./layout";
import { CATS_AREA, getHeroAssets, SCENE_CONFIG } from "./scene/config";
import styles from "./MainPage.module.css";

const PRE_PAINT_LAYOUT_SCRIPT = `(() => {
  var el = document.getElementById("home");
  if (!el) return;
  var r = el.getBoundingClientRect();
  var vw = Math.max(1, r.width);
  var vh = Math.max(1, r.height);
  var W = ${DESIGN_WIDTH};
  var H = ${DESIGN_HEIGHT};
  var a = vw / vh;
  var s = a > W / H ? vh / H : Math.max(vw / W, vh / H);
  var isP = vw < 700 || a < 1.1;
  var fit = a < 1.1 ? Math.min(1, (0.92 * vw) / (s * 1100)) : 1;
  var ox = (vw - W * s) / 2;
  var oy = (vh - H * s) / 2;
  var ls = fit * (isP ? ${SCENE_CONFIG.lanterns.portraitScale} : 1);
  var ly0 = isP ? ${SCENE_CONFIG.lanterns.left.portraitY0} : ${SCENE_CONFIG.lanterns.left.y0};
  if (isP) {
    var tt = ${SCENE_CONFIG.lanterns.portraitTitleCenterY} - ${SCENE_CONFIG.lanterns.portraitTitleCapHalf} * fit;
    var mb = tt - ${SCENE_CONFIG.lanterns.portraitMinTitleGap};
    ly0 = Math.max(${SCENE_CONFIG.lanterns.portraitMinY0}, Math.min(ly0, mb - ${SCENE_CONFIG.lanterns.left.height} * ls));
  }
  el.style.setProperty("--u", s + "px");
  el.style.setProperty("--ox", ox + "px");
  el.style.setProperty("--oy", oy + "px");
  el.style.setProperty("--fit", String(fit));
  el.style.setProperty("--lantern-scale", String(ls));
  el.style.setProperty("--lantern-top", Math.max(0, oy) + ly0 * s + "px");
  if (isP) el.dataset.portrait = "true"; else delete el.dataset.portrait;
})();`;

export default function MainPage() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const navRef = useRef(null);
  const sceneRef = useRef(null);
  const layoutRef = useRef(computeLayout(1280, 720));

  const [firstFrame, setFirstFrame] = useState(false);
  const [uiVisible, setUiVisible] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [loadingTimedOut, setLoadingTimedOut] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [perfEnabled, setPerfEnabled] = useState(false);
  const [perfStats, setPerfStats] = useState(null);

  const syncLayout = useCallback((el) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const layout = computeLayout(rect.width, rect.height);
    layoutRef.current = layout;
    const vars = computeHeroCssVars(layout, SCENE_CONFIG.lanterns);
    el.style.setProperty("--u", vars.u);
    el.style.setProperty("--ox", vars.ox);
    el.style.setProperty("--oy", vars.oy);
    el.style.setProperty("--fit", vars.fit);
    el.style.setProperty("--lantern-scale", vars.lanternScale);
    el.style.setProperty("--lantern-top", vars.lanternTop);

    if (layout.isPortrait) {
      el.dataset.portrait = "true";
    } else {
      delete el.dataset.portrait;
    }

    if (navRef.current && rect.width >= 700 && rect.width <= 1100) {
      const navRect = navRef.current.getBoundingClientRect();
      const logoLeft = rect.left + layout.ox + 60 * layout.s;
      const maxLogoWidth = Math.max(0, navRect.left - logoLeft - 12);
      el.style.setProperty("--logo-max-w", `${maxLogoWidth}px`);
    } else {
      el.style.removeProperty("--logo-max-w");
    }

    sceneRef.current?.resize();
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = canvasRef.current;
    if (!heroEl || !canvas) return undefined;

    let cancelled = false;
    let sceneInstance = null;
    let isVisible = true;
    let isIntersecting = true;
    let firstFrameDone = false;

    const preloadUrls = [
      "/images/MainPage/door.jpg",
      "/images/MainPage/bg.jpg",
      "/images/MainPage/cat.png",
      "/images/MainPage/lantern.png",
      "/images/MainPage/spec-logo.png",
      "/images/MainPage/devfolio-d.png",
    ];
    for (const url of preloadUrls) {
      const img = new window.Image();
      img.fetchPriority = "high";
      img.src = assetPath(url);
    }

    const loadTimeoutId = window.setTimeout(() => {
      if (cancelled || firstFrameDone) return;
      setLoadingTimedOut(true);
      setUiVisible(true);
    }, 4500);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initialReduced = motionQuery.matches;

    const searchParams = new URLSearchParams(window.location.search);
    const showPerf = searchParams.has("perf");

    const initFrameId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      setReducedMotion(initialReduced);
      setPerfEnabled(showPerf);
      if (initialReduced) {
        setUiVisible(true);
      }
    });

    syncLayout(heroEl);

    const resizeObserver = new ResizeObserver(() => {
      syncLayout(heroEl);
    });
    resizeObserver.observe(heroEl);

    const updatePlayback = () => {
      if (!sceneInstance) return;
      if (isVisible && isIntersecting) {
        sceneInstance.start();
      } else {
        sceneInstance.stop();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(heroEl);

    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
      updatePlayback();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = (event) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setUiVisible(true);
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    import("./scene/createScene")
      .then(({ createScene }) => {
        if (cancelled) return null;
        return createScene({
          canvas,
          getLayout: () => layoutRef.current,
          assets: getHeroAssets(),
          reducedMotion: initialReduced,
          onFirstFrame: () => {
            firstFrameDone = true;
            window.clearTimeout(loadTimeoutId);
            if (!cancelled) setFirstFrame(true);
          },
          onUiReveal: () => {
            if (!cancelled) setUiVisible(true);
          },
          onPerf: showPerf
            ? (stats) => {
                if (!cancelled) setPerfStats(stats);
              }
            : undefined,
        });
      })
      .then((controller) => {
        if (!controller) return;
        if (cancelled) {
          controller.dispose();
          return;
        }
        sceneInstance = controller;
        sceneRef.current = controller;
        syncLayout(heroEl);
        updatePlayback();
      })
      .catch(() => {
        window.clearTimeout(loadTimeoutId);
        if (cancelled) return;
        setWebglFailed(true);
        setUiVisible(true);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(loadTimeoutId);
      window.cancelAnimationFrame(initFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      sceneRef.current = null;
      if (sceneInstance) {
        sceneInstance.dispose();
        sceneInstance = null;
      }
    };
  }, [syncLayout]);

  const uiClass = reducedMotion
    ? `${styles.ui} ${styles.uiInstant}`
    : `${styles.ui} ${uiVisible ? styles.uiOn : ""}`;

  const showFallback = webglFailed || loadingTimedOut;
  const showClosedDoors = !firstFrame && !showFallback;

  return (
    <section
      id="home"
      ref={heroRef}
      className={`${styles.hero} ${orewa.variable} ${kogama.variable} ${norwester.variable}`}
      aria-label="Electrothon 9.0 Hero"
    >
      <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_LAYOUT_SCRIPT }} />
      {showClosedDoors && (
        <div
          aria-hidden="true"
          className={styles.closedDoorsLayer}
          style={{
            backgroundImage: `url(${assetPath("/images/MainPage/bg.jpg")})`,
          }}
        >
          <div className={styles.closedDoorsFrame}>
            <div
              className={styles.closedDoorHalf}
              style={{
                backgroundImage: `url(${assetPath("/images/MainPage/door.jpg")})`,
              }}
            />
            <div
              className={styles.closedDoorHalf}
              style={{
                backgroundImage: `url(${assetPath("/images/MainPage/door.jpg")})`,
              }}
            />
          </div>
          {[0, 1, 2, 3].map((i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={i}
              src={assetPath("/images/MainPage/cat.png")}
              alt=""
              fetchPriority="high"
              className={styles.closedCat}
              style={{
                left: `calc(var(--ox) + ${CATS_AREA.GROUP_CENTER_X} * var(--u) + (${i} - 1.5) * ${CATS_AREA.CAT_PITCH} * var(--u) * var(--fit))`,
              }}
            />
          ))}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/MainPage/lantern.png")}
            alt=""
            fetchPriority="high"
            className={styles.closedLanternLeft}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/MainPage/lantern.png")}
            alt=""
            fetchPriority="high"
            className={styles.closedLanternRight}
          />
        </div>
      )}

      {showFallback ? (
        <div
          aria-hidden="true"
          className={styles.fallbackBg}
          style={{
            backgroundImage: `url(${assetPath("/images/MainPage/bg.jpg")})`,
          }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`${styles.canvas} ${firstFrame ? styles.canvasReady : ""}`}
        />
      )}

      <Navbar ref={navRef} reducedMotion={reducedMotion} />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetPath("/images/MainPage/spec-logo.png")}
        alt="SPEC NITH"
        draggable={false}
        className={styles.specLogo}
      />

      <div className={uiClass}>
        <h1 className={`${styles.centered} ${styles.title}`} aria-label="ELECTROTHON 9.0">
          <span aria-hidden="true">ELECTROTHON</span>
          <span aria-hidden="true" className={styles.titleDigits}>9.0</span>
        </h1>

        <p
          className={`${styles.centered} ${styles.subtitle}`}
        >
          Kintsugi of Paragons
        </p>

        <a
          className={`${styles.centered} ${styles.devfolio} ${nunito.variable}`}
          href={DEVFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/MainPage/devfolio-d.png")}
            alt=""
            aria-hidden="true"
            className={styles.devfolioIcon}
          />
          Apply with Devfolio
        </a>
      </div>

      <Countdown visible />

      {perfEnabled && perfStats && (
        <div className={styles.perfOverlay} aria-hidden="true">
          <div>{perfStats.fps} fps ({perfStats.frameMs} ms)</div>
          <div>DPR {perfStats.dpr} | calls {perfStats.calls}</div>
        </div>
      )}
    </section>
  );
}
