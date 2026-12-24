
"use client";

import {
    FaGithub,
    FaLinkedin,
    FaXTwitter,
    FaInstagram,
    FaEnvelope,
} from "react-icons/fa6";

const RESOURCES = [
    { label: "SPEC NITH", href: "https://spec.nith.ac.in/" },
    { label: "Code of Conduct", href: "#" },
    { label: "MLH Code of Conduct", href: "#" },
    { label: "Hacker Guide", href: "#" },
];

const SOCIALS = [
    { label: "GitHub", href: "https://github.com/spec-nith/spec-nith.github.io", Icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/s-p-e-c-nith/", Icon: FaLinkedin },
    { label: "X", href: "#", Icon: FaXTwitter },
    { label: "Instagram", href: "https://www.instagram.com/s.p.e.c_nith/?hl=en", Icon: FaInstagram },
    { label: "Email", href: "mailto:spec@nith.ac.in", Icon: FaEnvelope },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bungee&family=Cinzel:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.e9-footer,
.e9-footer * {
  box-sizing: border-box;
}

.e9-footer {
  --e9-ink: #351b2b;
  --e9-cream: #fff3e5;
  --e9-pink: #f6c6c4;
  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 50vh;
  overflow: hidden;
  color: var(--e9-cream);
  font-family: 'Plus Jakarta Sans', sans-serif;

  background:
    linear-gradient(
      180deg,
      rgba(243, 217, 196, .10) 0%,
      rgba(201, 140, 165, .16) 48%,
      rgba(33, 16, 32, .76) 100%
    ),
    url("/images/footer-sky.png") center 44% / cover no-repeat,
    linear-gradient(180deg, #f3d9c4 0%, #efc9bd 28%, #c98ca5 58%, #211020 100%);
}

.e9-footer::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
  opacity: .55;
  background:
    radial-gradient(ellipse 34% 7% at 12% 16%, rgba(255, 239, 221, .32), transparent 72%),
    radial-gradient(ellipse 42% 8% at 78% 24%, rgba(255, 218, 213, .24), transparent 74%),
    radial-gradient(ellipse 48% 9% at 48% 42%, rgba(255, 210, 208, .16), transparent 76%),
    radial-gradient(ellipse 52% 12% at 50% 68%, rgba(75, 35, 69, .18), transparent 76%);
}

.e9-footer .e9-sky-glow {
  position: absolute;
  z-index: 0;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(1px 1px at 12% 18%, rgba(255, 248, 239, .8) 50%, transparent 100%),
    radial-gradient(1.5px 1.5px at 35% 28%, rgba(255, 235, 225, .8) 50%, transparent 100%),
    radial-gradient(1px 1px at 68% 12%, rgba(255, 248, 239, .8) 50%, transparent 100%),
    radial-gradient(1.5px 1.5px at 88% 38%, rgba(255, 235, 225, .7) 50%, transparent 100%);
}

/* Dragon: smaller and positioned slightly lower */
.e9-footer .e9-dragon-stage {
  position: absolute;
  z-index: 1;
  top: 44%;
  left: 50%;
  width: min(68%, 1000px);
  transform: translate(-50%, -50%);
  pointer-events: none;
  opacity: .72;
  filter: drop-shadow(0 16px 34px rgba(50, 20, 42, .2));
}

.e9-footer .e9-dragon {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  animation: e9DragonFloat 7s ease-in-out infinite;
}

@keyframes e9DragonFloat {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(-8px, -11px, 0); }
}

/* Footer content */
.e9-footer .e9-footer-info {
  position: relative;
  z-index: 2;
  display: flex;
  min-height: 50vh;
  flex-direction: column;
  justify-content: flex-end;
  padding: 125px 24px 22px;
  background: transparent;
}

.e9-footer .e9-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 34px;
  align-items: start;
  width: min(1150px, 100%);
  margin: 0 auto;
  text-align: center;
  padding: 12px 12px;
  border: 0;
  border-radius: 0;
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: none;
}

.e9-footer .e9-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #fff5f0;
  text-decoration: none;
}

.e9-footer .e9-brand-mark {
  width: 54px;
  height: 54px;
  flex: none;
}

.e9-footer .e9-brand-word {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1;
  font-size: 25px;
  font-weight: 700;
  letter-spacing: .08em;
}

.e9-footer .e9-brand-word small {
  margin-top: 6px;
  color: rgba(255, 226, 224, .78);
  font-size: 10px;
  letter-spacing: .28em;
}

.e9-footer .e9-grid h3 {
  margin: 0 0 17px;
  color: #fff2e9;
  font-family: 'Bungee', sans-serif;
  font-size: 15px;
  font-weight: 400;
  letter-spacing: .07em;
  text-shadow: 0 2px 12px rgba(35, 10, 30, .3);
}

.e9-footer .e9-grid ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.e9-footer .e9-grid li {
  margin: 10px 0;
  color: rgba(255, 239, 233, .9);
  font-size: 13px;
  text-shadow: 0 2px 10px rgba(30, 9, 26, .38);
}

.e9-footer .e9-link {
  display: inline-block;
  color: rgba(255, 239, 233, .9);
  text-decoration: none;
  transition: color .2s, transform .2s, text-shadow .2s;
}

.e9-footer .e9-link:hover {
  color: #fff;
  transform: translateY(-1px);
  text-shadow: 0 0 12px rgba(255, 220, 224, .8);
}

.e9-footer .e9-socials {
  display: flex;
  justify-content: center;
  gap: 17px;
  margin: 0 0 23px;
}

.e9-footer .e9-socials a {
  color: #fff5f0;
  font-size: 19px;
  transition: color .2s, transform .2s;
}

.e9-footer .e9-socials a:hover {
  color: #ffd0d4;
  transform: translateY(-3px);
}

.e9-footer .e9-cta {
  display: inline-flex;
  padding: 11px 23px;
  border: 1px solid rgba(255, 222, 193, .62);
  border-radius: 8px;
  color: #fff7ef;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .08em;
  background: linear-gradient(135deg, #74354e, #9b536b);
  box-shadow: 0 8px 24px rgba(35, 10, 30, .22);
  transition: transform .2s, box-shadow .2s;
}

.e9-footer .e9-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(35, 10, 30, .34);
}

.e9-footer .e9-copy {
  position: relative;
  z-index: 2;
  margin: 22px 0 0;
  text-align: center;
}

.e9-footer .e9-copy span {
  display: inline-block;
  padding: 7px 16px;
  border: 1px solid rgba(255, 226, 224, .18);
  border-radius: 999px;
  color: rgba(255, 235, 229, .84);
  background: rgba(18, 7, 20, .3);
  font-size: 11px;
  letter-spacing: .04em;
  backdrop-filter: blur(8px);
}

/* Tablet */
@media (max-width: 900px) {
  .e9-footer .e9-dragon-stage {
    top: 40%;
    width: 82%;
    opacity: .55;
  }

  .e9-footer {
    min-height: 70vh;
  }

  .e9-footer .e9-footer-info {
    min-height: 70vh;
    padding: 190px 18px 26px;
  }

  .e9-footer .e9-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 34px 20px;
  }
}

/* Mobile */
@media (max-width: 560px) {
  .e9-footer {
    min-height: 760px;
  }

  .e9-footer .e9-dragon-stage {
    top: 32%;
    width: 110%;
    left: 54%;
    opacity: .42;
  }

  .e9-footer .e9-footer-info {
    min-height: 760px;
    padding: 330px 15px 26px;
  }

  .e9-footer .e9-grid {
    grid-template-columns: 1fr;
    gap: 27px;
    padding: 25px 15px;
  }

  .e9-footer .e9-brand {
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .e9-footer .e9-dragon {
    animation: none;
  }
}
`;

export default function Footer() {
    return (
        <footer className="e9-footer" id="site-footer">
            <style>{CSS}</style>

            <div className="e9-sky-glow" aria-hidden="true" />

            <div className="e9-dragon-stage" aria-hidden="true">
                <img className="e9-dragon" src="/dragon-rider.webp" alt="" />
            </div>

            <section
                className="e9-footer-info"
                aria-label="SPEC NITH footer information"
            >
                <div className="e9-grid">
                    <div>
                        <a className="e9-brand" href="#top" aria-label="SPEC NITH">
                            <svg
                                className="e9-brand-mark"
                                viewBox="0 0 64 64"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M49.5 14.5A24 24 0 1 0 51.5 47.5"
                                    stroke="currentColor"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M12 25H26L31 20H44M10 32H36L41 27H50M13 39H28L33 44H46M21 16L25 20M20 47L25 42"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <circle cx="46" cy="20" r="2.6" fill="currentColor" />
                                <circle cx="52" cy="27" r="2.6" fill="currentColor" />
                                <circle cx="48" cy="44" r="2.6" fill="currentColor" />
                                <circle cx="20" cy="15" r="2.2" fill="currentColor" />
                                <circle cx="19" cy="48" r="2.2" fill="currentColor" />
                                <circle cx="29" cy="32" r="2.3" fill="currentColor" />
                            </svg>

                            <span className="e9-brand-word">
                                Spec
                                <small>NITH</small>
                            </span>
                        </a>
                    </div>

                    <nav aria-label="Resources">
                        <h3>RESOURCES</h3>
                        <ul>
                            {RESOURCES.map((item) => (
                                <li key={item.label}>
                                    <a className="e9-link" href={item.href}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h3>ADDRESS</h3>
                        <ul>
                            <li>NIT Hamirpur</li>
                            <li>Hamirpur, Himachal Pradesh</li>
                            <li>India - 177005</li>
                            <li>
                                <a className="e9-link" href="#">
                                    Venue Guide
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3>CONNECT</h3>
                        <div className="e9-socials">
                            {SOCIALS.map(({ label, href, Icon }) => (
                                <a key={label} href={href} aria-label={label} title={label}>
                                    <Icon />
                                </a>
                            ))}
                        </div>
                        <a className="e9-cta" href="#">
                            ELECTROTHON 9.0
                        </a>
                    </div>
                </div>

                <p className="e9-copy">
                    <span>© 2026, SPEC NITH. All rights reserved.</span>
                </p>
            </section>
        </footer>
    );
}
