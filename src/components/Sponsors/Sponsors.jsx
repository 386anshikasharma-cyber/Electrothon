"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Sponsors.module.css";

const BG_IMAGE = "/images/Sponsors/bg3.jpeg";
const PLANK_IMAGE = "/images/Sponsors/wooden.png";

// Each sponsor is one box: name, logo, url, alt, scale.
// Sponsors inside /* ... */ are hidden. To show one, delete its /* and */
const SPONSORS = [
  {
    name: "Devfolio",
    logo: "/images/Sponsors/Devfolio_Logo-White.png",
    url: "https://devfolio.co",
    alt: "Devfolio Logo",
    scale: 1,
  },
  {
    name: "Interview Cake",
    logo: "/images/Sponsors/interviewcake.png",
    url: "https://www.interviewcake.com",
    alt: "Interview Cake Logo",
    scale: 1.25,
  },
  {
    name: ".XYZ",
    logo: "/images/Sponsors/xyz-logo-white.png",
    url: "https://gen.xyz",
    alt: ".XYZ Logo",
    scale: 0.6,
  },

  /*
  {
    name: "Deepmind",
    logo: "/images/Sponsors/deepmind.png",
    url: "https://deepmind.com/",
    alt: "Deepmind Logo",
    scale: 1,
  },
  {
    name: "MLH",
    logo: "/images/Sponsors/mlh.png",
    url: "https://mlh.io/",
    alt: "MLH Logo",
    scale: 1,
  },
  {
    name: "IQAI",
    logo: "/images/Sponsors/iqai.png",
    url: "https://iqai.com/",
    alt: "IQAI Logo",
    scale: 1,
  },
  {
    name: "Github",
    logo: "/images/Sponsors/github.png",
    url: "https://github.com/",
    alt: "Github Logo",
    scale: 1,
  },
  {
    name: "ETHIndia",
    logo: "/images/Sponsors/ethindia.png",
    url: "#",
    alt: "ETHIndia Logo",
    scale: 1,
  },
  {
    name: "NHPC",
    logo: "/images/Sponsors/nhpc.png",
    url: "#",
    alt: "NHPC Logo",
    scale: 1,
  },
  {
    name: "nullshot",
    logo: "/images/Sponsors/nullshot.png",
    url: "#",
    alt: "nullshot Logo",
    scale: 1,
  },
  {
    name: "Requestly",
    logo: "/images/Sponsors/requestly.png",
    url: "#",
    alt: "Requestly Logo",
    scale: 1,
  },
  {
    name: "Balsamiq",
    logo: "/images/Sponsors/balsamiq.png",
    url: "#",
    alt: "Balsamiq Logo",
    scale: 1,
  },
  {
    name: "InsForge",
    logo: "/images/Sponsors/insforge.png",
    url: "#",
    alt: "InsForge Logo",
    scale: 1,
  },
  {
    name: "CodeCrafters",
    logo: "/images/Sponsors/codecrafters.png",
    url: "#",
    alt: "CodeCrafters Logo",
    scale: 1,
  },
  {
    name: "neosapien",
    logo: "/images/Sponsors/neosapien.png",
    url: "#",
    alt: "neosapien Logo",
    scale: 1,
  },
  {
    name: "mastra",
    logo: "/images/Sponsors/mastra.png",
    url: "#",
    alt: "mastra Logo",
    scale: 1,
  },
  {
    name: "n8n",
    logo: "/images/Sponsors/n8n.png",
    url: "#",
    alt: "n8n Logo",
    scale: 1,
  },
  {
    name: "StockEdge",
    logo: "/images/Sponsors/stockedge.png",
    url: "#",
    alt: "StockEdge Logo",
    scale: 1,
  },
  {
    name: "Eventopia",
    logo: "/images/Sponsors/eventopia.png",
    url: "#",
    alt: "Eventopia Logo",
    scale: 1,
  },
  */
];

// One plank. It drops in when you scroll to it.
function Plank({ s }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle"); // idle -> hidden -> shown
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <a
      ref={ref}
      className={`${styles.plank} ${state === "hidden" ? styles.hidden : ""} ${
        state === "shown" ? styles.shown : ""
      }`}
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${s.name} (opens their website)`}
    >
      <img className={styles.plankImg} src={PLANK_IMAGE} alt="" />
      <div className={styles.logoBox}>
        {failed ? (
          <span className={styles.nameText}>{s.name}</span>
        ) : (
          <img
            src={s.logo}
            alt={s.alt}
            onError={() => setFailed(true)}
            style={{ transform: `scale(${s.scale || 1})` }}
          />
        )}
      </div>
    </a>
  );
}

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className={styles.section}
      style={{
        backgroundImage: `linear-gradient(rgba(10,6,8,0.3), rgba(10,6,8,0.55)), url(${BG_IMAGE})`,
      }}
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 className={styles.title}>OUR SPONSORS</h2>
        </div>

        <div className={styles.row}>
          {SPONSORS.map((s) => (
            <Plank key={s.name} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}