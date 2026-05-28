import { Link } from "react-router-dom";
import { COMPANY, PRODUCTS } from "../lib/company";
import styles from "./ProductPage.module.css";

const SCREENSHOTS = [
  {
    name: "GhostMindMac_HomePage",
    alt: "Ghost Mind home screen — Start New Meeting with session memory and user picker",
    caption: "Home — start or resume a meeting in one click",
  },
  {
    name: "Ghostmind_Mac_Playground_Preview",
    alt: "Ghost Mind playground — live transcript, suggestions, whiteboard, and DSA panels",
    caption: "Playground — transcript, Suggest, Board, and DSA in one workspace",
  },
  {
    name: "Ghostmind_Mac_Config_Preview",
    alt: "Ghost Mind settings — OpenAI key, Realtime model, audio, and autopilot",
    caption: "Config — API key, mic setup, Realtime model, and autopilot",
  },
] as const;

export function GhostMind() {
  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Product · macOS</p>
      <h1 className={styles.title}>{PRODUCTS.ghostMind.name}</h1>
      <p className={styles.lead}>{PRODUCTS.ghostMind.description}</p>

      <ul className={styles.features}>
        <li>Live transcript via OpenAI Realtime (mic + optional room audio)</li>
        <li>Suggest &amp; DSA panels for interviews and deep technical calls</li>
        <li>Whiteboard, repo notes, screenshots, and Core Memory contexts</li>
        <li>Sessions you can save, favorite, and resume—data stays on device</li>
        <li>Native Swift app (Ghost Mac) and Electron build (Ghost Mind)</li>
      </ul>

      <p className={styles.requirements}>{PRODUCTS.ghostMind.requirements}</p>

      <div className={styles.actions}>
        <a
          className={styles.primary}
          href={PRODUCTS.ghostMind.website}
          rel="noopener noreferrer"
        >
          ghostmind.io
        </a>
        <a
          className={styles.secondary}
          href="https://apps.apple.com"
          rel="noopener noreferrer"
        >
          Mac App Store
        </a>
        <a
          className={styles.secondary}
          href={PRODUCTS.ghostMind.githubMac}
          rel="noopener noreferrer"
        >
          ghostmindiOS on GitHub
        </a>
        <a
          className={styles.secondary}
          href={PRODUCTS.ghostMind.github}
          rel="noopener noreferrer"
        >
          ghostmind on GitHub
        </a>
        <Link className={styles.secondary} to="/support">
          Support
        </Link>
      </div>

      <section className={styles.screenshots} aria-labelledby="gm-screenshots">
        <h2 id="gm-screenshots" className={styles.screenshotsTitle}>
          See it on your Mac
        </h2>
        <ul className={styles.screenshotList}>
          {SCREENSHOTS.map(({ name, alt, caption }) => (
            <li key={name} className={styles.screenshotCard}>
              <figure className={styles.screenshotFrame}>
                <div className={styles.screenshotMedia}>
                  <img
                    className={styles.screenshotImg}
                    src={`/app-store/2880x1800/${name}.png`}
                    srcSet={`
                      /app-store/1280x800/${name}.png 1280w,
                      /app-store/1440x900/${name}.png 1440w,
                      /app-store/2560x1600/${name}.png 2560w,
                      /app-store/2880x1800/${name}.png 2880w
                    `}
                    sizes="(max-width: 720px) 100vw, min(1100px, 92vw)"
                    width={2880}
                    height={1800}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className={styles.screenshotCaption}>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <p className={styles.footerNote}>
        Ghost Mind is a product of {COMPANY.legalName}. Support:{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
    </div>
  );
}
