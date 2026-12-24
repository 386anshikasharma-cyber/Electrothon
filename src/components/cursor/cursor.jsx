
"use client";

import { useEffect } from "react";

export default function FireflyCursor() {
    useEffect(() => {
        const media = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        if (!media.matches) return;

        const cursor = document.createElement("div");
        cursor.className = "firefly-cursor";

        const img = document.createElement("img");
        img.src = "/images/firefly.png";
        img.alt = "";
        img.draggable = false;

        cursor.appendChild(img);
        document.body.appendChild(cursor);

        document.body.classList.add("firefly-cursor-active");

        let mouseX = 0;
        let mouseY = 0;
        let animationFrame;

        const moveCursor = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (!animationFrame) {
                animationFrame = requestAnimationFrame(() => {
                    cursor.style.left = `${mouseX}px`;
                    cursor.style.top = `${mouseY}px`;
                    animationFrame = null;
                });
            }
        };

        const createBurst = (e) => {
            const burst = document.createElement("div");
            burst.className = "firefly-burst";

            burst.style.left = `${e.clientX}px`;
            burst.style.top = `${e.clientY}px`;

            const particleCount = 14;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement("span");
                particle.className = "firefly-particle";

                const angle = (Math.PI * 2 * i) / particleCount +
                    Math.random() * 0.35;

                const distance = 25 + Math.random() * 45;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                const size = 2 + Math.random() * 4;

                particle.style.setProperty("--x", `${x}px`);
                particle.style.setProperty("--y", `${y}px`);
                particle.style.setProperty("--size", `${size}px`);
                particle.style.animationDelay = `${Math.random() * 100}ms`;

                burst.appendChild(particle);
            }

            document.body.appendChild(burst);

            setTimeout(() => {
                burst.remove();
            }, 850);
        };

        const handlePointerLeave = () => {
            cursor.style.opacity = "0";
        };

        const handlePointerEnter = () => {
            cursor.style.opacity = "1";
        };

        window.addEventListener("pointermove", moveCursor);
        window.addEventListener("pointerdown", createBurst);
        document.addEventListener("pointerleave", handlePointerLeave);
        document.addEventListener("pointerenter", handlePointerEnter);

        return () => {
            window.removeEventListener("pointermove", moveCursor);
            window.removeEventListener("pointerdown", createBurst);
            document.removeEventListener("pointerleave", handlePointerLeave);
            document.removeEventListener("pointerenter", handlePointerEnter);

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            cursor.remove();
            document.body.classList.remove("firefly-cursor-active");
        };
    }, []);

    return (
        <style jsx global>{`
      @media (hover: hover) and (pointer: fine) {
        body.firefly-cursor-active,
        body.firefly-cursor-active * {
          cursor: none !important;
        }

        .firefly-cursor {
          position: fixed;
          z-index: 999999;
          width: 60px;
          height: 60px;
          pointer-events: none;
          transform: translate(-50%, -50%);
          opacity: 0;
          transition: opacity 0.2s ease;
          will-change: left, top;
          filter: drop-shadow(0 0 9px rgba(255, 220, 120, 0.8));
        }

        .firefly-cursor img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          user-select: none;
          animation: fireflyFloat 2s ease-in-out infinite;
        }

        @keyframes fireflyFloat {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }
          50% {
            transform: translateY(-4px) rotate(5deg);
          }
        }

        .firefly-burst {
          position: fixed;
          z-index: 999998;
          width: 1px;
          height: 1px;
          pointer-events: none;
        }

        .firefly-particle {
          position: absolute;
          left: 0;
          top: 0;
          width: var(--size);
          height: var(--size);
          border-radius: 50%;
          background: #fff2b0;
          box-shadow:
            0 0 5px #fff0a0,
            0 0 12px rgba(255, 205, 100, 0.9);
          animation: fireflyPoof 650ms ease-out forwards;
        }

        @keyframes fireflyPoof {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }

          65% {
            opacity: 0.9;
          }

          100% {
            opacity: 0;
            transform: translate(var(--x), var(--y)) scale(0);
          }
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .firefly-cursor img {
          animation: none;
        }
      }
    `}</style>
    );
}
