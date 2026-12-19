"use client";

import { useEffect, useId, useState } from "react";
import { NAV_LINKS } from "@/config/event";
import styles from "./MainPage.module.css";

export default function Navbar({ ref, reducedMotion }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (event, href) => {
    setMenuOpen(false);
    if (!href.startsWith("#")) return;

    const behavior = reducedMotion ? "auto" : "smooth";
    if (href === "#home") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior, block: "start" });
    }
  };

  return (
    <nav ref={ref} aria-label="Primary" className={styles.nav}>
      <div className={styles.navDesktop}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.navLink}
            onClick={(event) => handleLinkClick(event, link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className={styles.navMobile}>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          MENU
        </button>
        {menuOpen && (
          <div id={menuId} className={styles.mobileDropdown}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={styles.mobileNavLink}
                onClick={(event) => handleLinkClick(event, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
