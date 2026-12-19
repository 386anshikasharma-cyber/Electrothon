import "./about-us.css";

const PILLARS = [
  {
    kanji: "精神",
    label: "(Spirit):",
    text: "Forged in the spirit of ancient Japan, Electrothon 9.0 is where innovation meets the way of the warrior. Inspired by samurai honour and timeless traditions, we unite brilliant minds to challenge boundaries.",
  },
  {
    kanji: "技",
    label: "(Craft):",
    text: "More than just a hackathon, Electrothon is a battlefield of ideas where creativity becomes the sword, code becomes the craft, and technology shapes the future.",
  },
  {
    kanji: "伝説",
    label: "(Legacy):",
    text: "Every innovator has a chance to rise as a legend. Step into the realm, embrace the challenge, and forge your legacy.",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-us-heading">
      <div className="about-live-bg" aria-hidden="true" />
      <div className="about-clouds" aria-hidden="true">
        <div className="cloud-band cloud-band-1" />
        <div className="cloud-band cloud-band-2" />
      </div>
      <div className="about-live-glow" aria-hidden="true" />

      <div className="about-content">
        <h2 id="about-us-heading" className="about-heading">
          ABOUT US:
        </h2>

        <div className="about-banners">
          {PILLARS.map((p) => (
            <article key={p.label} className="washi-banner">
              <span className="banner-kanji" aria-hidden="true">{p.kanji}</span>
              <h3 className="banner-label">{p.label}</h3>
              <p className="banner-copy">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
