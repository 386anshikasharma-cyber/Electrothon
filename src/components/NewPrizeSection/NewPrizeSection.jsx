"use client";

import { useEffect, useRef } from "react";
import { IBM_Plex_Mono, Noto_Serif_JP, Outfit, Shippori_Mincho, Yuji_Syuku } from "next/font/google";
import { assetPath } from "@/lib/assetPath";
import "./new-prize-section.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-nps-outfit", display: "swap" });
const notoSerifJp = Noto_Serif_JP({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-noto-serif-jp", display: "swap" });
const shippori = Shippori_Mincho({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-shippori", display: "swap" });
const yuji = Yuji_Syuku({ subsets: ["latin"], weight: "400", variable: "--font-yuji", display: "swap" });
const ibmMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-ibm-mono", display: "swap" });

const STAGE_ASPECT = 1344 / 756;

// Scroll phases within progress [0 .. 1]
const WALK_START_PROGRESS = 0.02;
const WALK_END_PROGRESS = 0.94;

const FALL_SPAN = 0.095;

// Pot scatter trajectories (indices 0..4, bottom pot -> top pot)
const POT_SLOT_PRESETS = [
  { delay: 0.012, targetRot: -88, restDx: -1.0, bounceHeight: 1.0, peakRise: 0.8 },
  { delay: 0.008, targetRot: 92, restDx: -0.34, bounceHeight: 1.4, peakRise: 1.6 },
  { delay: 0.004, targetRot: -94, restDx: 0.34, bounceHeight: 1.7, peakRise: 2.3 },
  { delay: 0.0, targetRot: 95, restDx: 1.0, bounceHeight: 2.0, peakRise: 3.0 },
  { delay: 0.0, targetRot: 176, restDx: 1.38, bounceHeight: 2.2, peakRise: 3.6 },
];

const DEVICE_PROFILES = {
  desktop: {
    stackXs: [32.5, 50.0, 67.5],
    triggerOffset: 3.0,
    groundY: 85.5,
    verticalStep: 5.85,
    scatterRadius: 3.2,
    samuraiStartX: 16.5,
    samuraiEndX: 108.5,
    samuraiBaseY: 77.5,
    samuraiShadowOffsetY: 15.0,
  },
  tablet: {
    stackXs: [22.0, 50.0, 78.0],
    triggerOffset: 4.5,
    groundY: 83.5,
    verticalStep: 5.2,
    scatterRadius: 5.2,
    samuraiStartX: 12.0,
    samuraiEndX: 112.0,
    samuraiBaseY: 76.5,
    samuraiShadowOffsetY: 13.5,
  },
  mobile: {
    stackXs: [17.0, 50.0, 83.0],
    triggerOffset: 5.5,
    groundY: 82.0,
    verticalStep: 3.7,
    scatterRadius: 4.6,
    samuraiStartX: 11.0,
    samuraiEndX: 115.0,
    samuraiBaseY: 75.5,
    samuraiShadowOffsetY: 9.2,
  },
};

// Ascending order by prize tier: 3RD = 3 pots, 2ND = 4 pots, 1ST = 5 pots (largest)
const STACK_DEFS = [
  { id: 0, potCount: 3, sprites: [4, 3, 2] },
  { id: 1, potCount: 4, sprites: [4, 3, 2, 1] },
  { id: 2, potCount: 5, sprites: [4, 3, 2, 1, 2] },
];

const DEFAULT_PRIZES = [
  {
    tier: "THIRD",
    sealedKanji: "参",
    sealedSub: "3RD · SEALED",
    verticalNote: "敢闘賞",
    kanjiHero: "三位",
    hanko: "入賞",
    tierLabel: "3RD PLACE · TECHNICAL",
    bounty: "₹25,000",
    perk: "2TB NVMe SSD + API Credits & Bronze Seal",
  },
  {
    tier: "RUNNER_UP",
    sealedKanji: "弐",
    sealedSub: "2ND · SEALED",
    verticalNote: "準優勝",
    kanjiHero: "準優勝",
    hanko: "特選",
    tierLabel: "2ND PLACE · RUNNER-UP",
    bounty: "₹50,000",
    perk: "Studio Audio + Mechanical Kit & Mentorship",
  },
  {
    tier: "CHAMPION",
    sealedKanji: "極",
    sealedSub: "1ST · SEALED",
    verticalNote: "最優秀賞",
    kanjiHero: "優勝",
    hanko: "極上",
    tierLabel: "1ST PLACE · CHAMPION",
    bounty: "₹1,00,000",
    perk: "Pro Workstation + GPU Credits & Plaque",
  },
];

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function NewPrizeSection({
  heading = "PRIZES",
  prizes = DEFAULT_PRIZES,
}) {
  const scrollTrackRef = useRef(null);
  const stickyViewportRef = useRef(null);
  const stageRef = useRef(null);
  const potsLayerRef = useRef(null);
  const samuraiWrapRef = useRef(null);
  const samuraiShadowRef = useRef(null);
  const fxCanvasRef = useRef(null);
  const cardRefs = useRef([]);
  const slashRefs = useRef([]);

  useEffect(() => {
    const scrollTrack = scrollTrackRef.current;
    const stickyViewport = stickyViewportRef.current;
    const stageEl = stageRef.current;
    const potsLayer = potsLayerRef.current;
    const samuraiWrap = samuraiWrapRef.current;
    const samuraiShadow = samuraiShadowRef.current;
    const fxCanvas = fxCanvasRef.current;

    if (!scrollTrack || !stickyViewport || !stageEl || !potsLayer || !fxCanvas) return;

    const fxCtx = fxCanvas.getContext("2d");
    let activeProfileKey = "desktop";
    let activeProfile = DEVICE_PROFILES.desktop;

    function getWalkFraction(progress) {
      if (progress <= WALK_START_PROGRESS) return 0;
      if (progress >= WALK_END_PROGRESS) return 1;
      const u = (progress - WALK_START_PROGRESS) / (WALK_END_PROGRESS - WALK_START_PROGRESS);
      return 0.8 * u + 0.2 * easeInOutSine(u);
    }

    function getSamuraiX(progress) {
      return (
        activeProfile.samuraiStartX +
        (activeProfile.samuraiEndX - activeProfile.samuraiStartX) * getWalkFraction(progress)
      );
    }

    function getProgressForSamuraiX(targetX) {
      const targetF =
        (targetX - activeProfile.samuraiStartX) /
        (activeProfile.samuraiEndX - activeProfile.samuraiStartX);
      let lo = WALK_START_PROGRESS;
      let hi = WALK_END_PROGRESS;
      for (let i = 0; i < 24; i++) {
        const mid = (lo + hi) * 0.5;
        if (getWalkFraction(mid) < targetF) lo = mid;
        else hi = mid;
      }
      return (lo + hi) * 0.5;
    }

    potsLayer.innerHTML = "";
    const stackModels = STACK_DEFS.map((def) => {
      const pots = [];
      for (let i = 0; i < def.potCount; i++) {
        const potEl = document.createElement("img");
        potEl.src = assetPath(`/images/new-prize-section/pot-${def.sprites[i]}.png`);
        potEl.alt = "";
        potEl.className = "nps-pot-sprite";
        potEl.draggable = false;

        const shadowEl = document.createElement("div");
        shadowEl.className = "nps-pot-shadow";

        potEl.style.zIndex = String(10 + i);
        shadowEl.style.zIndex = "9";

        potsLayer.appendChild(shadowEl);
        potsLayer.appendChild(potEl);

        const preset = POT_SLOT_PRESETS[i];
        const dirFlip = def.id === 1 ? -1 : 1;

        pots.push({
          index: i,
          el: potEl,
          shadowEl,
          baseX: 0,
          baseY: 0,
          delay: preset.delay,
          restX: 0,
          restY: 0,
          peakRise: preset.peakRise,
          targetRot: preset.targetRot * (i % 2 === 0 ? 1 : dirFlip),
          bounceHeight: preset.bounceHeight,
          fallSpan: FALL_SPAN + i * 0.007,
          preset,
        });
      }

      return {
        ...def,
        x: 50,
        triggerP: 0.5,
        pots,
        cardEl: cardRefs.current[def.id],
        slashEl: slashRefs.current[def.id],
        lastTriggered: false,
      };
    });

    function applyProfileCoordinates() {
      stackModels.forEach((stack) => {
        const sx = activeProfile.stackXs[stack.id];
        stack.x = sx;
        stack.triggerP = getProgressForSamuraiX(sx - activeProfile.triggerOffset);
        if (stack.cardEl) {
          stack.cardEl.style.setProperty("--stack-x", `${sx}%`);
        }
        if (stack.slashEl) {
          stack.slashEl.style.setProperty("--stack-x", `${sx}%`);
        }
        stack.pots.forEach((pot) => {
          pot.baseX = sx;
          pot.baseY = activeProfile.groundY - pot.index * activeProfile.verticalStep;
          pot.restX =
            sx +
            pot.preset.restDx * activeProfile.scatterRadius * (stack.id === 1 ? 0.92 : 1);
          pot.restY = activeProfile.groundY + 0.35 + (pot.index % 2) * 0.4;
        });
      });
    }

    function layoutSceneStage() {
      const vw = stickyViewport.clientWidth || window.innerWidth;
      const vh = stickyViewport.clientHeight || window.innerHeight;
      const vpAspect = vw / vh;

      let stageW;
      let stageH;
      if (vw < 600 || vpAspect < 0.85) {
        activeProfileKey = "mobile";
        stageW = vw;
        stageH = vh;
      } else if (vpAspect < 1.25) {
        activeProfileKey = "tablet";
        stageW = vw;
        stageH = vh;
      } else {
        activeProfileKey = "desktop";
        if (vpAspect >= STAGE_ASPECT) {
          stageW = vw;
          stageH = vw / STAGE_ASPECT;
        } else {
          stageH = vh;
          stageW = vh * STAGE_ASPECT;
        }
      }

      activeProfile = DEVICE_PROFILES[activeProfileKey];
      stageEl.classList.toggle("is-mobile", activeProfileKey === "mobile");
      stageEl.classList.toggle("is-tablet", activeProfileKey === "tablet");

      stageEl.style.width = `${Math.round(stageW)}px`;
      stageEl.style.height = `${Math.round(stageH)}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = Math.max(1, Math.round(stageW * dpr));
      fxCanvas.height = Math.max(1, Math.round(stageH * dpr));

      applyProfileCoordinates();
    }

    const leaves = Array.from({ length: 16 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: 0.015 + Math.random() * 0.024,
      vy: 0.02 + Math.random() * 0.026,
      size: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 1.8,
      swayPhase: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? "rgba(218, 122, 54, 0.72)" : "rgba(182, 82, 38, 0.65)",
    }));
    const dustParticles = [];

    function spawnImpactBurst(stageXPercent, stageYPercent, count = 14) {
      for (let i = 0; i < count; i++) {
        const angle = Math.PI + (Math.random() - 0.5) * Math.PI * 0.95;
        const speed = 0.04 + Math.random() * 0.13;
        dustParticles.push({
          x: stageXPercent / 100 + (Math.random() - 0.5) * 0.03,
          y: stageYPercent / 100,
          vx: Math.cos(angle) * speed * (Math.random() > 0.35 ? 1 : -1),
          vy: -Math.abs(Math.sin(angle)) * speed * 0.55 - 0.02,
          radius: 3 + Math.random() * 8,
          alpha: 0.42 + Math.random() * 0.25,
          life: 0,
          maxLife: 0.6 + Math.random() * 0.4,
          warm: Math.random() > 0.55,
        });
      }
    }

    function stepAndRenderFx(dt) {
      const w = fxCanvas.width;
      const h = fxCanvas.height;
      fxCtx.clearRect(0, 0, w, h);
      const scaleRef = Math.max(w, 720) / 1344;

      for (const leaf of leaves) {
        leaf.swayPhase += dt * 1.9;
        leaf.x += (leaf.vx + Math.sin(leaf.swayPhase) * 0.012) * dt;
        leaf.y += leaf.vy * dt;
        leaf.rot += leaf.rotSpeed * dt;

        if (leaf.y > 1.04) {
          leaf.y = -0.04;
          leaf.x = Math.random() * 0.95;
        }
        if (leaf.x > 1.04) leaf.x = -0.04;

        fxCtx.save();
        fxCtx.translate(leaf.x * w, leaf.y * h);
        fxCtx.rotate(leaf.rot);
        fxCtx.fillStyle = leaf.color;
        fxCtx.beginPath();
        fxCtx.ellipse(0, 0, leaf.size * scaleRef, leaf.size * 0.44 * scaleRef, 0, 0, Math.PI * 2);
        fxCtx.fill();
        fxCtx.restore();
      }

      for (let i = dustParticles.length - 1; i >= 0; i--) {
        const p = dustParticles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          dustParticles.splice(i, 1);
          continue;
        }
        const prog = p.life / p.maxLife;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.08 * dt;
        p.vx *= 0.96;

        const alpha = p.alpha * (1 - prog) * (1 - prog);
        const r = p.radius * (1 + prog * 1.3) * scaleRef;
        const gx = p.x * w;
        const gy = p.y * h;

        const grad = fxCtx.createRadialGradient(gx, gy, 0, gx, gy, r);
        if (p.warm) {
          grad.addColorStop(0, `rgba(255, 215, 130, ${alpha})`);
          grad.addColorStop(1, "rgba(255, 180, 90, 0)");
        } else {
          grad.addColorStop(0, `rgba(210, 178, 152, ${alpha * 0.78})`);
          grad.addColorStop(1, "rgba(160, 128, 108, 0)");
        }
        fxCtx.fillStyle = grad;
        fxCtx.beginPath();
        fxCtx.arc(gx, gy, r, 0, Math.PI * 2);
        fxCtx.fill();
      }
    }

    function getTargetScrollProgress() {
      const rect = scrollTrack.getBoundingClientRect();
      const scrollable = scrollTrack.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return clamp01(-rect.top / scrollable);
    }

    function renderSceneAtProgress(progress, clock) {
      // 1. Samurai Walk (0.02 -> 0.64)
      const walkFrac = getWalkFraction(progress);
      const samX = getSamuraiX(progress);
      const isMoving = walkFrac > 0 && walkFrac < 1;

      const strideAngle = walkFrac * Math.PI * 16;
      const stepBob = isMoving
        ? -Math.abs(Math.sin(strideAngle)) * 0.6
        : Math.sin(clock * 1.6) * 0.12;
      const gaitTilt = isMoving ? Math.sin(strideAngle) * 1.25 + 0.9 : 0;

      samuraiWrap.style.left = `${samX}%`;
      samuraiWrap.style.top = `${activeProfile.samuraiBaseY + stepBob}%`;
      samuraiWrap.style.transform = `translate(-50%, -50%) rotate(${gaitTilt.toFixed(2)}deg)`;

      const shadowScale = isMoving ? 1 - Math.abs(Math.sin(strideAngle)) * 0.08 : 1;
      const stageH = stageEl.clientHeight || 1;
      const samHalfH = samuraiWrap.offsetHeight ? (samuraiWrap.offsetHeight / stageH) * 50 : 0;
      const shadowOffsetY = samHalfH > 0 ? samHalfH * 0.94 : activeProfile.samuraiShadowOffsetY;
      samuraiShadow.style.left = `${samX + 0.8}%`;
      samuraiShadow.style.top = `${activeProfile.samuraiBaseY + shadowOffsetY}%`;
      samuraiShadow.style.transform = `translate(-50%, -50%) scale(${shadowScale.toFixed(3)})`;
      samuraiShadow.style.opacity = samX > 102 ? String(Math.max(0, 1 - (samX - 102) / 6)) : "1";

      // 2. Ascending Pot Stacks (3 -> 4 -> 5) & Sealed->Revealed Shrine Widgets
      for (const stack of stackModels) {
        const deltaP = progress - stack.triggerP;
        const preTremor = deltaP > -0.015 && deltaP < 0 ? Math.sin(deltaP * 650) * 0.28 : 0;
        const isUnlocked = deltaP >= 0.004;

        if (deltaP >= 0 && !stack.lastTriggered) {
          stack.lastTriggered = true;
          spawnImpactBurst(stack.x + 0.8, activeProfile.groundY, 16);
          if (stack.cardEl) {
            stack.cardEl.classList.remove("card-slam-anim");
            void stack.cardEl.offsetWidth;
            stack.cardEl.classList.add("card-slam-anim");
          }
        } else if (deltaP < -0.005) {
          stack.lastTriggered = false;
        }

        if (stack.cardEl) {
          stack.cardEl.classList.toggle("unlocked", isUnlocked);
          stack.cardEl.classList.toggle("locked", !isUnlocked);
        }

        // Crescent slash flash as samurai hits stack
        if (stack.slashEl) {
          const slashP = clamp01(deltaP / 0.032);
          const slashAlpha =
            deltaP > 0 && deltaP < 0.04 ? Math.sin(slashP * Math.PI) * 0.95 : 0;
          stack.slashEl.style.opacity = slashAlpha.toFixed(3);
          const dashOffset = 190 * (1 - clamp01(deltaP / 0.018));
          const paths = stack.slashEl.querySelectorAll("path");
          paths.forEach((p) => {
            p.style.strokeDashoffset = dashOffset.toFixed(1);
          });
        }

        for (const pot of stack.pots) {
          const localP = deltaP - pot.delay;

          if (localP <= 0) {
            const wobbleRot = preTremor * (pot.index + 1) * 1.4;
            const wobbleX = preTremor * (pot.index + 1) * 0.12;

            pot.el.style.left = `${pot.baseX + wobbleX}%`;
            pot.el.style.top = `${pot.baseY}%`;
            pot.el.style.transform = `translate(-50%, -50%) rotate(${wobbleRot.toFixed(2)}deg)`;

            pot.shadowEl.style.left = `${pot.baseX + wobbleX}%`;
            pot.shadowEl.style.top = `${activeProfile.groundY + 2.2}%`;
            pot.shadowEl.style.opacity = pot.index === 0 ? "0.9" : "0";
            pot.shadowEl.style.transform = "translate(-50%, -50%) scale(1)";
          } else {
            const fallP = clamp01(localP / pot.fallSpan);
            const impactPhase = 0.72;

            let curX;
            let curY;
            let curRot;
            let shadowScalePot = 0.7;

            if (fallP <= impactPhase) {
              const p = fallP / impactPhase;
              curX = pot.baseX + (pot.restX - pot.baseX) * easeOutCubic(p * 0.86);
              const arcOffset = -pot.peakRise * Math.sin(p * Math.PI * 0.62);
              curY = pot.baseY + (pot.restY - pot.baseY) * (p * p) + arcOffset;
              curRot = pot.targetRot * easeInOutQuad(p * 0.9);
              shadowScalePot = 0.55 + 0.45 * p;
            } else {
              const b = (fallP - impactPhase) / (1 - impactPhase);
              const bounce = Math.sin(b * Math.PI) * pot.bounceHeight * (1 - b * 0.25);
              curX = pot.baseX + (pot.restX - pot.baseX) * (0.86 + 0.14 * easeOutCubic(b));
              curY = pot.restY - bounce;
              curRot = pot.targetRot * (0.9 + 0.1 * easeOutCubic(b));
              shadowScalePot = 1.0 - bounce * 0.08;
            }

            pot.el.style.left = `${curX}%`;
            pot.el.style.top = `${curY}%`;
            pot.el.style.transform = `translate(-50%, -50%) rotate(${curRot.toFixed(2)}deg)`;

            pot.shadowEl.style.left = `${curX}%`;
            pot.shadowEl.style.top = `${activeProfile.groundY + 2.3}%`;
            pot.shadowEl.style.opacity = String(clamp01(0.45 + 0.45 * fallP));
            pot.shadowEl.style.transform = `translate(-50%, -50%) scale(${shadowScalePot.toFixed(3)})`;
          }
        }
      }
    }

    let smoothProgress = getTargetScrollProgress();
    let ambientClock = 0;
    let lastFrameTs = null;
    let rafId = 0;

    function tick(ts) {
      if (lastFrameTs === null) lastFrameTs = ts;
      const rawDt = (ts - lastFrameTs) / 1000;
      lastFrameTs = ts;
      const dt = Math.min(rawDt, 0.05);
      ambientClock += dt;

      const targetProgress = getTargetScrollProgress();
      const smoothing = 1 - Math.exp(-11 * dt);
      smoothProgress += (targetProgress - smoothProgress) * smoothing;
      if (Math.abs(targetProgress - smoothProgress) < 0.0002) {
        smoothProgress = targetProgress;
      }

      renderSceneAtProgress(smoothProgress, ambientClock);
      stepAndRenderFx(dt);
      rafId = requestAnimationFrame(tick);
    }

    layoutSceneStage();
    renderSceneAtProgress(smoothProgress, 0);
    window.addEventListener("resize", layoutSceneStage);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layoutSceneStage);
      potsLayer.innerHTML = "";
    };
  }, []);

  return (
    <section
      ref={scrollTrackRef}
      id="new-prizes"
      className={`nps-track ${outfit.variable} ${notoSerifJp.variable} ${shippori.variable} ${yuji.variable} ${ibmMono.variable}`}
      aria-label="New Prizes"
    >
      <div ref={stickyViewportRef} className="nps-sticky">
        <div ref={stageRef} className="nps-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/new-prize-section/courtyard-bg-16x9.jpg")}
            alt="Twilight temple courtyard"
            className="nps-bg"
            draggable={false}
          />

          <div className="nps-lantern nps-lantern--left" aria-hidden="true" />
          <div className="nps-lantern nps-lantern--right" aria-hidden="true" />

          <div className="nps-heading-wrap">
            <h2 className="nps-heading">{heading}</h2>
          </div>

          {/* Sealed -> Revealed Shrine Bounty Widgets */}
          <div className="nps-cards-layer">
            {prizes.map((item, idx) => (
              <div key={item.tier || item.rank || idx}>
                <article
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="nps-bounty-card locked"
                  data-tier={item.tier}
                  style={{ "--stack-x": `${DEVICE_PROFILES.desktop.stackXs[idx]}%` }}
                >
                  <div className="nps-card-cover">
                    <div className="nps-kamon-watermark" aria-hidden="true">❖</div>
                    <span className="nps-sealed-kanji">{item.sealedKanji}</span>
                    <span className="nps-sealed-sub">{item.sealedSub}</span>
                  </div>

                  <div className="nps-card-revealed">
                    <div className="nps-vertical-note" aria-hidden="true">
                      {item.verticalNote}
                    </div>
                    <div className="nps-revealed-top">
                      <span className="nps-kanji-hero">{item.kanjiHero}</span>
                      <span className="nps-hanko-mark">{item.hanko}</span>
                    </div>
                    <div className="nps-tier-label">{item.tierLabel}</div>
                    <div className="nps-sumi-divider" />
                    <div className="nps-bounty-row">
                      <span>BOUNTY</span>
                      <strong>{item.bounty}</strong>
                    </div>
                    <p className="nps-bounty-perk">{item.perk}</p>
                  </div>
                </article>

                <svg
                  ref={(el) => {
                    slashRefs.current[idx] = el;
                  }}
                  className="nps-slash-arc"
                  viewBox="0 0 180 100"
                  style={{ "--stack-x": `${DEVICE_PROFILES.desktop.stackXs[idx]}%` }}
                  aria-hidden="true"
                >
                  <path
                    d="M12,78 Q92,8 168,36"
                    fill="none"
                    stroke="#141210"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray="190"
                    strokeDashoffset="190"
                  />
                  <path
                    d="M14,76 Q92,10 166,36"
                    fill="none"
                    stroke="#fff7e8"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeDasharray="190"
                    strokeDashoffset="190"
                  />
                </svg>
              </div>
            ))}
          </div>

          {/* Ascending Pot Stacks (3 -> 4 -> 5) */}
          <div ref={potsLayerRef} className="nps-pots-layer" />

          {/* Ronin / Samurai */}
          <div className="nps-samurai-layer">
            <div ref={samuraiShadowRef} className="nps-samurai-shadow" />
            <div ref={samuraiWrapRef} className="nps-samurai-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("/images/new-prize-section/samurai.png")}
                alt="Wandering samurai walking past prize pots"
                className="nps-samurai-img"
                draggable={false}
              />
            </div>
          </div>

          <canvas ref={fxCanvasRef} className="nps-canvas" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
