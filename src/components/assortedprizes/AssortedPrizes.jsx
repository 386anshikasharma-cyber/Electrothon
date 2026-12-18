"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IBM_Plex_Mono, Noto_Serif_JP, Shippori_Mincho, Yuji_Syuku } from "next/font/google";
import { bindKatanaAudioUnlock, playKatanaSlash } from "./katanaAudio";
import "./assorted-prizes.css";

const notoSerifJp = Noto_Serif_JP({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-noto-serif-jp", display: "swap" });
const shippori = Shippori_Mincho({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-shippori", display: "swap" });
const yuji = Yuji_Syuku({ subsets: ["latin"], weight: "400", variable: "--font-yuji", display: "swap" });
const ibmMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-ibm-mono", display: "swap" });

const PRIZE_STACKS = [
  {
    stackClass: "stack-1",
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
    stackClass: "stack-2",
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
    stackClass: "stack-3",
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

const SCATTER = [
  { x: -38, yPad: 10, rotation: -68 },
  { x: 42, yPad: 6, rotation: 82 },
  { x: -24, yPad: 4, rotation: -112 },
  { x: 56, yPad: 0, rotation: 96 },
];

export default function AssortedPrizes() {
  const sceneRef = useRef(null);
  const courtyardWorldRef = useRef(null);
  const courtyardBgRef = useRef(null);
  const prizesTitleRef = useRef(null);
  const doorLeftRef = useRef(null);
  const doorRightRef = useRef(null);
  const shrineGlowRef = useRef(null);
  const portalFlashRef = useRef(null);
  const templeInteriorRef = useRef(null);
  const sanctuaryHeaderRef = useRef(null);
  const trackBannerRef = useRef(null);
  const samuraiRigRef = useRef(null);
  const samuraiShadowRef = useRef(null);
  const samuraiRef = useRef(null);
  const samuraiUpperRef = useRef(null);
  const samuraiLegsRef = useRef(null);
  const leavesLayerRef = useRef(null);
  const fxCanvasRef = useRef(null);

  useEffect(() => {
    bindKatanaAudioUnlock();

    const scene = sceneRef.current;
    const courtyardWorld = courtyardWorldRef.current;
    const courtyardBg = courtyardBgRef.current;
    const prizesTitle = prizesTitleRef.current;
    const doorLeft = doorLeftRef.current;
    const doorRight = doorRightRef.current;
    const shrineGlow = shrineGlowRef.current;
    const portalFlash = portalFlashRef.current;
    const templeInterior = templeInteriorRef.current;
    const sanctuaryHeader = sanctuaryHeaderRef.current;
    const trackBanner = trackBannerRef.current;
    const samuraiRig = samuraiRigRef.current;
    const samuraiShadow = samuraiShadowRef.current;
    const samurai = samuraiRef.current;
    const samuraiUpper = samuraiUpperRef.current;
    const samuraiLegs = samuraiLegsRef.current;
    const leavesLayer = leavesLayerRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!scene || !courtyardWorld || !courtyardBg || !templeInterior) return;

    const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
    const particles = [];
    let fxRaf = null;

    function resizeFxCanvas() {
      if (!fxCanvas || !courtyardWorld) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = Math.round(courtyardWorld.clientWidth * dpr);
      fxCanvas.height = Math.round(courtyardWorld.clientHeight * dpr);
      if (fxCtx) fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeFxCanvas();
    window.addEventListener("resize", resizeFxCanvas, { passive: true });

    function tickParticles(now) {
      if (!fxCtx || !courtyardWorld) return;
      fxCtx.clearRect(0, 0, courtyardWorld.clientWidth, courtyardWorld.clientHeight);
      let alive = false;
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        const age = now - pt.born;
        if (age >= pt.life) {
          particles.splice(i, 1);
          continue;
        }
        alive = true;
        const dt = 0.016;
        pt.vy += pt.g * dt;
        pt.vx *= pt.drag;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.rot += pt.vrot * dt;
        const alpha = (1 - age / pt.life) * pt.alpha;

        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, alpha);
        fxCtx.translate(pt.x, pt.y);
        fxCtx.rotate(pt.rot);
        fxCtx.fillStyle = pt.color;
        if (pt.kind === "dust") {
          const r = pt.size * (1 + (age / pt.life) * 0.9);
          fxCtx.beginPath();
          fxCtx.arc(0, 0, r, 0, Math.PI * 2);
          fxCtx.fill();
        } else {
          fxCtx.fillRect(-pt.w * 0.5, -pt.h * 0.5, pt.w, pt.h);
        }
        fxCtx.restore();
      }
      fxRaf = alive ? requestAnimationFrame(tickParticles) : null;
    }

    function ensureFxLoop() {
      if (!fxRaf && fxCtx) fxRaf = requestAnimationFrame(tickParticles);
    }

    function spawnDustAndPetals(x, y) {
      if (!fxCtx) return;
      const now = performance.now();
      for (let i = 0; i < 4; i++) {
        particles.push({
          kind: "dust",
          x: x + (Math.random() - 0.5) * 14,
          y: y - Math.random() * 6,
          vx: -28 - Math.random() * 34,
          vy: -10 - Math.random() * 18,
          g: 18,
          drag: 0.94,
          size: 3 + Math.random() * 4,
          rot: 0,
          vrot: 0,
          alpha: 0.28,
          color: "rgba(224, 204, 178, 0.9)",
          born: now,
          life: 360 + Math.random() * 140,
        });
      }
      for (let i = 0; i < 2; i++) {
        particles.push({
          kind: "flake",
          x: x + (Math.random() - 0.5) * 18,
          y: y - 2,
          vx: -35 - Math.random() * 40,
          vy: -42 - Math.random() * 35,
          g: 140,
          drag: 0.97,
          w: 7,
          h: 4.5,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 9,
          alpha: 0.85,
          color: i % 2 === 0 ? "#c83824" : "#d95d2b",
          born: now,
          life: 440 + Math.random() * 140,
        });
      }
      ensureFxLoop();
    }

    function spawnSlashBurst(x, y) {
      if (!fxCtx) return;
      const now = performance.now();
      for (let i = 0; i < 12; i++) {
        const isSeal = i % 3 === 0;
        const angle = (Math.random() - 0.5) * 2.2 - 0.3;
        const speed = 95 + Math.random() * 165;
        particles.push({
          kind: "flake",
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 28,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 55,
          g: isSeal ? 220 : 420,
          drag: isSeal ? 0.95 : 0.98,
          w: isSeal ? 7 : 10 + Math.random() * 6,
          h: isSeal ? 5 : 2.2,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 14,
          alpha: 0.95,
          color: isSeal ? (i % 2 === 0 ? "#f2ece1" : "#c83824") : "#d6b372",
          born: now,
          life: 420 + Math.random() * 180,
        });
      }
      ensureFxLoop();
    }

    function revealCard(card, forceReplay = false) {
      const isChamp = card.dataset.tier === "CHAMPION";
      if (!forceReplay && card.classList.contains("unlocked")) return;
      playKatanaSlash(isChamp);
      const stack = card.closest(".stack");
      if (stack) {
        spawnSlashBurst(stack.offsetLeft, scene.clientHeight * 0.82);
      }
      card.classList.remove("locked", "card-slam-anim");
      card.classList.add("unlocked");
      void card.offsetWidth;
      card.classList.add("card-slam-anim");
    }

    function sealCard(card) {
      card.classList.remove("unlocked", "card-slam-anim");
      card.classList.add("locked");
    }

    const cards = Array.from(scene.querySelectorAll(".bounty-card"));
    const cardHandlers = cards.map((card) => {
      const handler = () => revealCard(card, true);
      card.addEventListener("pointerdown", handler);
      return { card, handler };
    });
    const bannerHandler = () => playKatanaSlash(false);
    trackBanner?.addEventListener("pointerdown", bannerHandler);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      cards.forEach((c) => revealCard(c, false));
      templeInterior.style.opacity = "1";
      templeInterior.style.pointerEvents = "auto";
      return () => {
        window.removeEventListener("resize", resizeFxCanvas);
        if (fxRaf) cancelAnimationFrame(fxRaf);
        cardHandlers.forEach(({ card, handler }) => card.removeEventListener("pointerdown", handler));
        trackBanner?.removeEventListener("pointerdown", bannerHandler);
      };
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (leavesLayer) {
        leavesLayer.innerHTML = "";
        for (let i = 0; i < 16; i++) {
          const leaf = document.createElement("div");
          leaf.className = "leaf";
          leavesLayer.appendChild(leaf);
          gsap.set(leaf, { left: `${Math.random() * 100}%`, scale: 0.6 + Math.random() * 0.9 });
          gsap.to(leaf, {
            y: () => window.innerHeight + 40,
            x: (Math.random() - 0.5) * 220,
            rotation: 360 * (Math.random() > 0.5 ? 1 : -1),
            duration: 6 + Math.random() * 6,
            delay: Math.random() * 6,
            repeat: -1,
            ease: "none",
          });
        }
      }

      const doorOriginY = scene.clientHeight - courtyardBg.clientHeight * 0.389;
      gsap.set(courtyardWorld, { transformOrigin: `50% ${doorOriginY}px` });

      const START_OFFSET = 240;
      const totalDistance = scene.clientWidth + START_OFFSET + 80;
      const samuraiW = samurai.offsetWidth || samurai.offsetHeight * 0.75;
      // Align the samurai's extended blade tip (front ~92% of sprite width) to slice the stack center.
      const bladeReach = samuraiW * 0.92;
      const LUNGE_DIST = Math.round(samuraiW * 0.28);
      const stackHits = [];
      const stepMarkers = [];
      let prevProgress = 0;

      const idleBreath = gsap.to(samurai, {
        scaleY: 1.008,
        y: -1.2,
        duration: 1.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });
      let endWalkProgress = 0.85;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 4.4)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.1,
          onUpdate: () => {
            const p = tl.progress();
            stackHits.forEach(({ card, hitProgress }) => {
              if (p >= hitProgress) revealCard(card, false);
              else if (p < hitProgress - 0.03) sealCard(card);
            });
            if (p > prevProgress) {
              stepMarkers.forEach((m) => {
                if (prevProgress < m.progress && p >= m.progress) {
                  spawnDustAndPetals(m.footX, scene.clientHeight * 0.945);
                }
              });
            }
            prevProgress = p;
            if (p >= endWalkProgress) {
              if (idleBreath.paused()) idleBreath.play();
            } else if (!idleBreath.paused()) {
              idleBreath.pause(0);
            }
            const inside = Number(gsap.getProperty(templeInterior, "opacity")) > 0.5;
            templeInterior.style.pointerEvents = inside ? "auto" : "none";
          },
        },
      });

      function addWalkSegment(fromX, toX, startTime) {
        const dist = Math.max(40, toX - fromX);
        const strideLen = Math.max(64, samuraiW * 0.42);
        const steps = Math.max(2, Math.round(dist / strideLen));
        const stepDur = 0.36;
        const stepDx = dist / steps;
        const dur = steps * stepDur;

        for (let s = 0; s < steps; s++) {
          const st = startTime + s * stepDur;
          const isLast = s === steps - 1;
          const stepTargetX = fromX + (s + 1) * stepDx;
          const swingDir = s % 2 === 0 ? 1 : -1;
          const pushDur = stepDur * 0.62;
          const plantDur = stepDur * 0.38;

          stepMarkers.push({ time: st + pushDur * 0.3, footX: fromX + s * stepDx - START_OFFSET + samuraiW * 0.32 });

          tl.to(samuraiRig, { x: stepTargetX, duration: pushDur, ease: "power2.out" }, st);
          tl.to(samuraiLegs, { skewX: -7 * swingDir, rotation: 3.5 * swingDir, scaleY: 1.02, y: -2, duration: pushDur, ease: "power2.out" }, st);
          tl.to(samuraiUpper, { y: -2, rotation: 1.2, skewX: 1.6, duration: pushDur, ease: "sine.out" }, st);
          tl.to(samuraiShadow, { scaleX: 0.9, opacity: 0.72, duration: pushDur, ease: "power2.out" }, st);

          tl.to(samuraiLegs, { skewX: 0, rotation: 0, scaleY: isLast ? 1 : 0.96, y: isLast ? 0 : 1.5, duration: plantDur, ease: "power2.in" }, st + pushDur);
          tl.to(samuraiUpper, { y: isLast ? 0 : 1, rotation: 0, skewX: 0, duration: plantDur, ease: "power2.in" }, st + pushDur);
          tl.to(samuraiShadow, { scaleX: isLast ? 1 : 1.08, opacity: isLast ? 0.88 : 0.96, duration: plantDur, ease: "power2.in" }, st + pushDur);
        }

        return startTime + dur;
      }

      let curX = 0;
      let t = 0;

      scene.querySelectorAll(".stack").forEach((stack) => {
        const rolls = stack.querySelectorAll(".roll");
        const card = stack.querySelector(".bounty-card");
        const slashArc = stack.querySelector(".slash-arc");
        const slashSumi = slashArc?.querySelector(".slash-sumi");
        const slashWhite = slashArc?.querySelector(".slash-white");
        const scaleX = stack.clientWidth / 84;
        const stackHeight = stack.clientHeight;
        const lungeX = Math.max(curX + LUNGE_DIST, stack.offsetLeft - bladeReach + START_OFFSET);
        const targetX = lungeX - LUNGE_DIST;

        t = addWalkSegment(curX, targetX, t);

        // Brief kamae settle before coiling back for the slash
        t += 0.06;

        // Anticipation: lower stance and coil back
        tl.to(samurai, { y: 6, rotation: -12, skewX: -4, x: -8, duration: 0.16, ease: "power2.in" }, t);
        tl.to(samuraiShadow, { scaleX: 1.1, opacity: 0.96, duration: 0.16, ease: "power2.in" }, t);
        t += 0.16;

        // Snap lunge forward into the mats + crescent slash arc
        tl.to(samuraiRig, { x: lungeX, duration: 0.16, ease: "expo.out" }, t);
        tl.to(samurai, { y: 2, rotation: 12, skewX: 4, x: 6, duration: 0.16, ease: "expo.out" }, t);

        const contactTime = t + 0.1;
        if (slashArc && slashSumi && slashWhite) {
          tl.set(slashArc, { xPercent: -50, yPercent: -50, opacity: 1, rotation: -8 }, t + 0.02);
          tl.fromTo([slashSumi, slashWhite], { strokeDashoffset: 190 }, { strokeDashoffset: 0, duration: 0.14, ease: "expo.out" }, t + 0.02);
          tl.to(slashArc, { opacity: 0, duration: 0.16, ease: "power2.in" }, contactTime + 0.08);
        }

        tl.to(courtyardWorld, { x: 2.5, y: -1.8, duration: 0.03, ease: "none" }, contactTime);
        tl.to(courtyardWorld, { x: -2.5, y: 1.8, duration: 0.03, ease: "none" }, contactTime + 0.03);
        tl.to(courtyardWorld, { x: 0, y: 0, duration: 0.03, ease: "none" }, contactTime + 0.06);

        rolls.forEach((roll, i) => {
          const cfg = SCATTER[i];
          tl.to(roll, {
            x: cfg.x * scaleX,
            y: i * 0.22 * stackHeight + cfg.yPad,
            rotation: cfg.rotation,
            duration: 0.65,
            ease: "bounce.out",
          }, contactTime + i * 0.025);
        });

        stackHits.push({ card, hitTime: contactTime });

        // Hitstop hold then zanshin recovery before resuming walk
        t = contactTime + 0.12;
        tl.to(samurai, { y: 0, rotation: 0, skewX: 0, x: 0, duration: 0.26, ease: "power2.out" }, t);
        tl.to(samuraiShadow, { scaleX: 1, opacity: 0.88, duration: 0.26, ease: "power2.out" }, t);
        curX = lungeX;
        t += 0.32;
      });

      t = addWalkSegment(curX, totalDistance, t);
      const walkEndTime = t;

      const gateTime = t - 0.1;
      tl.to(doorLeft, { rotationY: -112, duration: 0.95, ease: "power2.inOut" }, gateTime);
      tl.to(doorRight, { rotationY: 112, duration: 0.95, ease: "power2.inOut" }, gateTime);
      tl.to(shrineGlow, { opacity: 0.55, scale: 1.2, duration: 0.85, ease: "power2.out" }, gateTime + 0.15);

      const enterTime = gateTime + 0.45;
      tl.to([prizesTitle, ...cards], { y: -12, opacity: 0, duration: 0.65, ease: "power1.inOut" }, enterTime);
      tl.to(courtyardWorld, { scale: 9.6, duration: 2.1, ease: "power2.inOut" }, enterTime + 0.1);
      tl.to(portalFlash, { opacity: 0.24, duration: 0.7, ease: "power1.inOut" }, enterTime + 0.85);
      tl.fromTo(
        templeInterior,
        { opacity: 0, scale: 1.24 },
        { opacity: 1, scale: 1, duration: 1.25, ease: "power2.out" },
        enterTime + 1.0
      );
      tl.to(courtyardWorld, { opacity: 0, duration: 0.85, ease: "power1.inOut" }, enterTime + 1.25);
      tl.to(portalFlash, { opacity: 0, duration: 0.8, ease: "power2.out" }, enterTime + 1.45);
      tl.from([sanctuaryHeader, trackBanner], { y: 22, opacity: 0, stagger: 0.16, duration: 0.75, ease: "power2.out" }, enterTime + 1.55);

      const totalDur = tl.duration();
      endWalkProgress = Math.min(0.99, walkEndTime / totalDur);
      stackHits.forEach((hit) => {
        hit.hitProgress = Math.min(0.97, hit.hitTime / totalDur);
      });
      stepMarkers.forEach((m) => {
        m.progress = m.time / totalDur;
      });
    }, sceneRef);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", resizeFxCanvas);
      if (fxRaf) cancelAnimationFrame(fxRaf);
      cardHandlers.forEach(({ card, handler }) => card.removeEventListener("pointerdown", handler));
      trackBanner?.removeEventListener("pointerdown", bannerHandler);
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      className={`prizes-scene ${notoSerifJp.variable} ${shippori.variable} ${yuji.variable} ${ibmMono.variable}`}
      id="assorted-prizes"
      aria-label="Hackathon Prizes"
    >
      <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }} aria-hidden="true">
        <defs>
          <filter id="sumi-brush-roughness" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="4" seed="8" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="courtyard-world" ref={courtyardWorldRef}>
        <div className="courtyard-bg" ref={courtyardBgRef}>
          <div className="shrine-gates" aria-hidden="true">
            <div className="shrine-portal" />
            <div className="shrine-glow" ref={shrineGlowRef} />
            <div className="shrine-door left" ref={doorLeftRef} />
            <div className="shrine-door right" ref={doorRightRef} />
          </div>
        </div>

        <div className="asanoha-overlay" aria-hidden="true" />
        <div className="grain-overlay" aria-hidden="true" />
        <h2 className="title" ref={prizesTitleRef}>PRIZES</h2>
        <div className="leaves-layer" ref={leavesLayerRef} aria-hidden="true" />
        <canvas className="fx-canvas" ref={fxCanvasRef} aria-hidden="true" />

        {PRIZE_STACKS.map((item) => (
          <div key={item.tier} className={`stack ${item.stackClass}`}>
            {[0, 1, 2, 3].map((i) => (
              <img key={i} src="/images/assorted-prizes/roll.png" className="roll" alt="" />
            ))}
            <article className="bounty-card locked" data-tier={item.tier}>
              <div className="card-monochrome-cover">
                <div className="kamon-watermark" aria-hidden="true">❖</div>
                <span className="sealed-kanji">{item.sealedKanji}</span>
                <span className="sealed-sub">{item.sealedSub}</span>
              </div>
              <div className="card-revealed-content">
                <div className="vertical-side-note" aria-hidden="true">{item.verticalNote}</div>
                <div className="revealed-top">
                  <span className="kanji-hero">{item.kanjiHero}</span>
                  <span className="hanko-mark">{item.hanko}</span>
                </div>
                <div className="tier-label">{item.tierLabel}</div>
                <div className="sumi-divider" />
                <div className="cash-bounty-row">
                  <span>BOUNTY</span>
                  <strong>{item.bounty}</strong>
                </div>
                <p className="bounty-perk">{item.perk}</p>
              </div>
            </article>
            <svg className="slash-arc" viewBox="0 0 180 100" aria-hidden="true">
              <path className="slash-sumi" d="M12,78 Q92,8 168,36" fill="none" stroke="#141210" strokeWidth="11" strokeLinecap="round" strokeDasharray="190" strokeDashoffset="190" />
              <path className="slash-white" d="M14,76 Q92,10 166,36" fill="none" stroke="#fff7e8" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="190" strokeDashoffset="190" />
            </svg>
          </div>
        ))}

        <div className="samurai-rig" ref={samuraiRigRef}>
          <div className="samurai-shadow" ref={samuraiShadowRef} aria-hidden="true" />
          <div className="samurai" ref={samuraiRef}>
            <img src="/images/assorted-prizes/samurai.png" className="samurai-part samurai-legs" ref={samuraiLegsRef} alt="" aria-hidden="true" />
            <img src="/images/assorted-prizes/samurai.png" className="samurai-part samurai-upper" ref={samuraiUpperRef} alt="Samurai walking past prize stacks" />
          </div>
        </div>
      </div>

      <div className="portal-flash" ref={portalFlashRef} aria-hidden="true" />

      <div className="temple-interior" ref={templeInteriorRef} aria-label="Inside the Temple Sanctuary">
        <div className="sanctuary-header" ref={sanctuaryHeaderRef}>
          <div className="sanctuary-sub">INSIDE THE SHRINE SANCTUARY</div>
          <h2 className="sanctuary-title">SPECIAL BOUNTIES</h2>
        </div>
        <div className="track-banner" ref={trackBannerRef} role="button" tabIndex={0}>
          <div className="track-left">
            <span className="kanji-hero">特別賞</span>
            <div>
              <div className="tier-label">TRACK BOUNTY · CATEGORY SPECIALISTS</div>
              <p className="track-perks">Best Design, Best AI &amp; Best Craftsmanship Seals · Swag Box &amp; Keycap Set</p>
            </div>
            <span className="hanko-mark">特別</span>
          </div>
          <strong className="track-cash">₹15,000 × 3 TRACKS</strong>
        </div>
      </div>
    </section>
  );
}
