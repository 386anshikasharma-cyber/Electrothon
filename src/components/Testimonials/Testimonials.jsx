"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./Testimonials.css";

const TESTIMONIALS = [
  {
    name: "Aarav Sharma",
    role: "Participant, Electrothon 8.0",
    quote:
      "48 hours, zero sleep, and one of the best builds of my life. The mentors were always a message away and the energy never dropped.",
  },
  {
    name: "Priya Verma",
    role: "Winner, Electrothon 8.0",
    quote:
      "The problem statements were genuinely challenging. We broke things, fixed them, and walked away with a project we are still building.",
  },
  {
    name: "Rohan Mehta",
    role: "Mentor, Electrothon 7.0",
    quote:
      "Seeing first-years ship working products in two days is why I keep coming back. The organisation was incredibly smooth.",
  },
  {
    name: "Ananya Singh",
    role: "Participant, Electrothon 7.0",
    quote:
      "I came in knowing nobody and left with a team, a demo and a ton of confidence. The whole shrine theme made it feel special.",
  },
  {
    name: "Karan Thakur",
    role: "Sponsor Representative",
    quote:
      "Great talent, great hosting. The quality of projects at the finale was far beyond what we expected from a student-run event.",
  },
];

const PETAL_COUNT = 24;
const SPARK_COUNT = 14;
const AUTO_ADVANCE_MS = 6500;
const SWIPE_THRESHOLD_PX = 40;

/** Deterministic PRNG (Mulberry32) so SSR and client hydration match identically. */
function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildParticles() {
  const rand = createSeededRandom(20260901);

  const petals = Array.from({ length: PETAL_COUNT }, () => {
    const size = 7 + rand() * 9;
    return {
      "--petal-left": `${(rand() * 100).toFixed(2)}%`,
      "--petal-size": `${size.toFixed(2)}px`,
      "--petal-opacity": (0.38 + rand() * 0.46).toFixed(3),
      "--petal-duration": `${(11 + rand() * 13).toFixed(2)}s`,
      "--petal-delay": `${(-rand() * 24).toFixed(2)}s`,
      "--petal-drift": `${(-90 + rand() * 180).toFixed(2)}px`,
      "--petal-rotation": `${(rand() * 360).toFixed(2)}deg`,
    };
  });

  const sparks = Array.from({ length: SPARK_COUNT }, () => {
    const size = 3 + rand() * 4;
    return {
      "--spark-left": `${(rand() * 100).toFixed(2)}%`,
      "--spark-size": `${size.toFixed(2)}px`,
      "--spark-opacity": (0.35 + rand() * 0.45).toFixed(3),
      "--spark-duration": `${(9 + rand() * 10).toFixed(2)}s`,
      "--spark-delay": `${(-rand() * 18).toFixed(2)}s`,
      "--spark-drift": `${(-45 + rand() * 90).toFixed(2)}px`,
    };
  });

  return { petals, sparks };
}

const { petals: PETALS, sparks: SPARKS } = buildParticles();

function getCardPosition(index, activeIndex, total) {
  const offset = (index - activeIndex + total) % total;
  if (offset <= 2) return String(offset);
  if (total > 3 && offset === total - 1) return "out";
  return "far";
}

/**
 * Interactive stacked testimonial card deck for Electrothon 9.0.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const touchStartRef = useRef(null);
  const justSwipedRef = useRef(false);
  const swipeResetTimerRef = useRef(null);

  const total = TESTIMONIALS.length;

  const stepCard = useCallback(
    (delta) => {
      setActive((current) => (current + delta + total) % total);
      setResetTick((tick) => tick + 1);
    },
    [total]
  );

  useEffect(() => {
    if (paused || total <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(intervalId);
  }, [paused, resetTick, total]);

  useEffect(() => {
    return () => {
      if (swipeResetTimerRef.current !== null) {
        window.clearTimeout(swipeResetTimerRef.current);
      }
    };
  }, []);

  const handleCardClick = (pos) => {
    if (justSwipedRef.current) {
      justSwipedRef.current = false;
      return;
    }
    if (pos === "0") {
      stepCard(1);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepCard(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepCard(-1);
    }
  };

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    setPaused(true);
  };

  const handleTouchEnd = (event) => {
    setPaused(false);
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.15) {
      justSwipedRef.current = true;
      if (swipeResetTimerRef.current !== null) {
        window.clearTimeout(swipeResetTimerRef.current);
      }
      swipeResetTimerRef.current = window.setTimeout(() => {
        justSwipedRef.current = false;
      }, 350);
      stepCard(dx < 0 ? 1 : -1);
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
    setPaused(false);
  };

  return (
    <section
      className="tm-section"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="tm-petal-layer" aria-hidden="true">
        {PETALS.map((style, index) => (
          <span key={`petal-${index}`} className="tm-petal" style={style} />
        ))}
        {SPARKS.map((style, index) => (
          <span key={`spark-${index}`} className="tm-spark" style={style} />
        ))}
      </div>

      <div className="tm-wrap">
        <div className="tm-copy">
          <h2 className="tm-title" id="testimonials-heading">
            What they say <em>about us</em>
          </h2>
          <p className="tm-sub">
            Hear from the builders, winners and mentors who stepped through the
            shrine gates and turned their setbacks into something golden.
          </p>
        </div>

        <div
          className="tm-deck"
          id="deck"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setPaused(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setPaused(false);
          }}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
        >
          {TESTIMONIALS.map((item, index) => {
            const pos = getCardPosition(index, active, total);
            const isFront = pos === "0";
            return (
              <article
                key={item.name}
                className="tm-card"
                data-pos={pos}
                aria-hidden={!isFront}
                onClick={() => handleCardClick(pos)}
              >
                <div className="tm-card-body">
                  <p className="tm-text">{`\u201c${item.quote}\u201d`}</p>
                  <div className="tm-person">
                    <div className="tm-avatar">{item.name.charAt(0)}</div>
                    <div>
                      <span className="tm-name">{item.name}</span>
                      <span className="tm-role">{item.role}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
