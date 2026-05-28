import { Link } from "react-router-dom";
import { COMPANY, PRODUCTS } from "../lib/company";
import styles from "./ProductPage.module.css";

const STEPS = [
  {
    title: "Setup",
    body: "Pick your repo, add Anthropic and optional ElevenLabs keys, set topics and max demo length.",
  },
  {
    title: "Voice",
    body: "Record 30 seconds for a voice clone, pick an existing ElevenLabs voice, or use macOS Siri.",
  },
  {
    title: "Script",
    body: "Claude reads the repo and generates timed segments—narration plus VS Code and browser actions.",
  },
  {
    title: "Run",
    body: "ScreenCaptureKit records while InstaDemo drives the editor, plays narration, and saves a .mov.",
  },
] as const;

export function InstaDemo() {
  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Product · macOS</p>
      <h1 className={styles.title}>{PRODUCTS.instaDemo.name}</h1>
      <p className={styles.lead}>{PRODUCTS.instaDemo.description}</p>

      <ul className={styles.features}>
        <li>AI-generated demo scripts from your actual codebase</li>
        <li>Automated VS Code: open files, scroll, terminal, browser steps</li>
        <li>ElevenLabs voice clone or free Siri narration</li>
        <li>Optional Supabase sync for projects, scripts, and recordings</li>
        <li>Hands-free narrated .mov output for READMEs, sales, and onboarding</li>
      </ul>

      <p className={styles.requirements}>{PRODUCTS.instaDemo.requirements}</p>

      <div className={styles.actions}>
        <a
          className={styles.primary}
          href={PRODUCTS.instaDemo.website}
          rel="noopener noreferrer"
        >
          instademo.io
        </a>
        <a
          className={styles.secondary}
          href={PRODUCTS.instaDemo.github}
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <Link className={styles.secondary} to="/support">
          Support
        </Link>
        <Link className={styles.secondary} to="/">
          All products
        </Link>
      </div>

      <section className={styles.stepsSection} aria-labelledby="id-steps">
        <h2 id="id-steps" className={styles.screenshotsTitle}>
          How it works
        </h2>
        <ol className={styles.steps}>
          {STEPS.map(({ title, body }, i) => (
            <li key={title} className={styles.stepCard}>
              <span className={styles.stepNum}>{i + 1}</span>
              <div>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepBody}>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.useCases} aria-labelledby="id-use">
        <h2 id="id-use" className={styles.screenshotsTitle}>
          Built for
        </h2>
        <ul className={styles.useList}>
          <li>Engineers documenting internal tools and APIs</li>
          <li>Founders recording investor or customer walkthroughs</li>
          <li>DevRel teams shipping repeatable repo demos without a film crew</li>
          <li>Smart-contract and full-stack repos (Hardhat, frontends, tests)</li>
        </ul>
      </section>

      <p className={styles.footerNote}>
        InstaDemo is a product of {COMPANY.legalName}. Support:{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
    </div>
  );
}
