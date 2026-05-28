import { Link } from "react-router-dom";
import { COMPANY, PRODUCTS } from "../lib/company";
import styles from "./Support.module.css";

const FAQ = [
  {
    q: "Which product should I use?",
    a: "Ghost Mind is for live meetings and interviews—real-time transcript and AI suggestions while you talk. InstaDemo is for recording narrated walkthroughs of a codebase after the fact—scripts, automation, and .mov export.",
  },
  {
    q: "Where do I get help for Ghost Mind?",
    a: "See the Ghost Mind product page for requirements and screenshots. Email us with your macOS version, whether you use the native Mac app or Electron build, and what went wrong. GitHub Issues on ghostmindiOS or ghostmind are welcome for bugs.",
  },
  {
    q: "Where do I get help for InstaDemo?",
    a: "InstaDemo needs repo access via Browse…, an Anthropic API key, and macOS permissions for microphone, screen recording, and automation (VS Code / Chrome). See the InstaDemo README on GitHub for ElevenLabs and Supabase setup.",
  },
  {
    q: "Do your apps require a Beach Labs account?",
    a: "No. Ghost Mind runs local-first with your OpenAI key. InstaDemo works offline with local JSON; optional Supabase sign-in is for cloud sync only.",
  },
  {
    q: "Where is my data stored?",
    a: "On your Mac under Application Support (Ghost Mind / InstaDemo). Optional cloud sync uses providers you configure (e.g. Supabase for InstaDemo). We do not operate a Beach Labs server that stores your meetings or demos by default.",
  },
  {
    q: "Is it okay to record meetings or calls?",
    a: "You are responsible for obtaining consent before recording or transcribing conversations where required by law, employer policy, or platform rules.",
  },
] as const;

export function Support() {
  return (
    <article className={styles.article}>
      <h1>Support</h1>
      <p className={styles.lead}>
        Help for {PRODUCTS.ghostMind.name} and {PRODUCTS.instaDemo.name}—setup,
        troubleshooting, and how to reach {COMPANY.displayName}.
      </p>

      <section className={styles.cards}>
        <a className={styles.card} href={`mailto:${COMPANY.email}`}>
          <span className={styles.cardLabel}>Email</span>
          <span className={styles.cardValue}>{COMPANY.email}</span>
          <span className={styles.cardHint}>
            Best for support, billing, partnerships, and App Store questions
          </span>
        </a>
        <Link className={styles.card} to="/ghost-mind">
          <span className={styles.cardLabel}>Product</span>
          <span className={styles.cardValue}>{PRODUCTS.ghostMind.name}</span>
          <span className={styles.cardHint}>Meeting copilot · docs &amp; screenshots</span>
        </Link>
        <Link className={styles.card} to="/instademo">
          <span className={styles.cardLabel}>Product</span>
          <span className={styles.cardValue}>{PRODUCTS.instaDemo.name}</span>
          <span className={styles.cardHint}>Demo recorder · how it works</span>
        </Link>
      </section>

      <h2>Ghost Mind — quick start</h2>
      <ol className={styles.steps}>
        <li>Install from the Mac App Store or build from GitHub.</li>
        <li>Allow microphone access in System Settings → Privacy &amp; Security.</li>
        <li>Add your OpenAI API key in Settings.</li>
        <li>Choose a profile and tap <strong>Start New Meeting</strong>.</li>
        <li>
          Open Playground—confirm live transcript and Suggest cards update as you speak.
        </li>
      </ol>

      <h2>InstaDemo — quick start</h2>
      <ol className={styles.steps}>
        <li>Build from GitHub; grant microphone, screen recording, and automation permissions.</li>
        <li>On Setup, <strong>Browse…</strong> to your repo root and add your Anthropic API key.</li>
        <li>Add demo topics, then set up voice (ElevenLabs clone or Siri).</li>
        <li>Generate and review the script, then run the demo to record a .mov.</li>
      </ol>

      <h2>FAQ</h2>
      <dl className={styles.faq}>
        {FAQ.map(({ q, a }) => (
          <div key={q} className={styles.faqItem}>
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>

      <h2>Privacy</h2>
      <p>
        See our <Link to="/privacy">Privacy Policy</Link> for how Beach Labs products
        handle audio, API keys, and local storage.
      </p>

      <p className={styles.response}>
        We aim to respond to {COMPANY.email} within a few business days. For bugs,
        include product name, macOS version, and steps to reproduce.
      </p>
    </article>
  );
}
