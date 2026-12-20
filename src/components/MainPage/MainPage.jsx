"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { kogama, norwester, nunito, orewa } from "@/app/fonts";
import { DEVFOLIO_URL } from "@/config/event";
import { assetPath } from "@/lib/assetPath";
import Countdown from "./Countdown";
import Navbar from "./Navbar";
import { computeLayout } from "./layout";
import { getHeroAssets } from "./scene/config";
import styles from "./MainPage.module.css";

export default function MainPage() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const navRef = useRef(null);
  const sceneRef = useRef(null);
  const layoutRef = useRef(computeLayout(1280, 720));

  const [firstFrame, setFirstFrame] = useState(false);
  const [uiVisible, setUiVisible] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [perfEnabled, setPerfEnabled] = useState(false);
  const [perfStats, setPerfStats] = useState(null);

  const syncLayout = useCallback((el) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const layout = computeLayout(rect.width, rect.height);
    layoutRef.current = layout;
    el.style.setProperty("--u", `${layout.s}px`);
    el.style.setProperty("--ox", `${layout.ox}px`);
    el.style.setProperty("--oy", `${layout.oy}px`);
    el.style.setProperty("--fit", layout.fit);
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
        if (cancelled) return;
        setWebglFailed(true);
        setUiVisible(true);
      });

    return () => {
      cancelled = true;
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

  return (
    <section
      id="home"
      ref={heroRef}
      className={`${styles.hero} ${orewa.variable} ${kogama.variable} ${norwester.variable}`}
      aria-label="Electrothon 9.0 Hero"
    >
      {webglFailed ? (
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

      <div className={uiClass}>
        <Navbar ref={navRef} reducedMotion={reducedMotion} />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/images/MainPage/spec-logo.png")}
          alt="SPEC NITH"
          draggable={false}
          className={styles.specLogo}
        />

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

      <Countdown visible={firstFrame || reducedMotion || webglFailed} />

      {perfEnabled && perfStats && (
        <div className={styles.perfOverlay} aria-hidden="true">
          <div>{perfStats.fps} fps ({perfStats.frameMs} ms)</div>
          <div>DPR {perfStats.dpr} | calls {perfStats.calls}</div>
        </div>
      )}
    </section>
  );
}
