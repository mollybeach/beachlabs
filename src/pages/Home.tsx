import { Link } from "react-router-dom";
import { COMPANY, PRODUCTS } from "../lib/company";
import styles from "./Home.module.css";

export function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>
          <span className={styles.liveDot} aria-hidden />
          {COMPANY.legalName} · Professional &amp; technical software
        </p>
        <h1 className={styles.title}>
          AI tools for developers who
          <span className={styles.gradient}> perform under pressure</span>
        </h1>
        <p className={styles.lead}>
          Beach Labs builds native macOS apps that help you show up prepared—in
          the meeting room and on camera. We focus on local-first workflows,
          thoughtful automation, and products you own with your own API keys.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${COMPANY.email}`}>
            Contact us
          </a>
          <Link className={styles.secondary} to="/support">
            Support
          </Link>
          <Link className={styles.secondary} to="/privacy">
            Privacy Policy
          </Link>
        </div>
      </section>

      <section className={styles.products} aria-labelledby="products-heading">
        <h2 id="products-heading" className={styles.sectionTitle}>
          Products
        </h2>
        <p className={styles.sectionLead}>
          Two apps, one mission: make high-stakes technical moments easier.
        </p>
        <ul className={styles.productGrid}>
          <li>
            <article className={styles.productCard}>
              <p className={styles.productEyebrow}>{PRODUCTS.ghostMind.tagline}</p>
              <h3 className={styles.productName}>{PRODUCTS.ghostMind.name}</h3>
              <p className={styles.productDesc}>{PRODUCTS.ghostMind.description}</p>
              <ul className={styles.productBullets}>
                <li>Live transcript via OpenAI Realtime</li>
                <li>Suggest, DSA, whiteboard, and Core Memory</li>
                <li>Electron + native Mac builds</li>
              </ul>
              <p className={styles.productReq}>{PRODUCTS.ghostMind.requirements}</p>
              <div className={styles.productActions}>
                <a
                  className={styles.productPrimary}
                  href={PRODUCTS.ghostMind.website}
                  rel="noopener noreferrer"
                >
                  ghostmind.io
                </a>
                <Link className={styles.productSecondary} to={PRODUCTS.ghostMind.path}>
                  Details
                </Link>
              </div>
            </article>
          </li>
          <li>
            <article className={`${styles.productCard} ${styles.productCardAlt}`}>
              <p className={styles.productEyebrow}>{PRODUCTS.instaDemo.tagline}</p>
              <h3 className={styles.productName}>{PRODUCTS.instaDemo.name}</h3>
              <p className={styles.productDesc}>{PRODUCTS.instaDemo.description}</p>
              <ul className={styles.productBullets}>
                <li>Claude-generated demo scripts from your repo</li>
                <li>ScreenCaptureKit + VS Code / Chrome automation</li>
                <li>Your voice clone or macOS Siri narration</li>
              </ul>
              <p className={styles.productReq}>{PRODUCTS.instaDemo.requirements}</p>
              <div className={styles.productActions}>
                <a
                  className={styles.productPrimary}
                  href={PRODUCTS.instaDemo.website}
                  rel="noopener noreferrer"
                >
                  instademo.io
                </a>
                <Link className={styles.productSecondary} to={PRODUCTS.instaDemo.path}>
                  Details
                </Link>
              </div>
            </article>
          </li>
        </ul>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <h2 id="about-heading" className={styles.sectionTitle}>
          About Beach Labs
        </h2>
        <p className={styles.aboutText}>
          {COMPANY.legalName} is a Washington limited liability company building
          professional, scientific, and technical software for developers and
          technical teams. Founded by Molly Beach, we ship focused Mac apps—not
          bloated platforms—and keep your meeting and demo data on your machine
          unless you opt into cloud sync.
        </p>
        <p className={styles.aboutContact}>
          Questions, partnerships, or support:{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </section>
    </div>
  );
}
