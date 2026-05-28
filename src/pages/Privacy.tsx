import { Link } from "react-router-dom";
import { COMPANY, PRODUCTS } from "../lib/company";
import styles from "./Privacy.module.css";

export function Privacy() {
  return (
    <article className={styles.article}>
      <h1>Privacy Policy</h1>
      <p className={styles.updated}>Last updated: May 27, 2026</p>

      <p>
        {COMPANY.legalName} (“Beach Labs”, “we”) builds native macOS applications
        including {PRODUCTS.ghostMind.name} and {PRODUCTS.instaDemo.name}. This
        policy describes what information our apps handle and how, across products
        published under Beach Labs.
      </p>

      <h2>Information our apps collect or process</h2>
      <ul>
        <li>
          <strong>Local profile and workspace data.</strong> User profiles,
          projects, meeting sessions, transcript segments, suggestions, demo
          scripts, recordings metadata, whiteboard content, screenshots, notes,
          and memory you create are stored on your Mac (Application Support)
          unless you enable optional cloud sync.
        </li>
        <li>
          <strong>API keys you provide.</strong> OpenAI, Anthropic, ElevenLabs, or
          other keys entered in app settings or environment files are stored on
          your device and sent only to those providers when you use related
          features.
        </li>
        <li>
          <strong>Microphone and audio.</strong> Ghost Mind captures audio for live
          transcription. InstaDemo captures audio for voice cloning and narration.
          Audio is processed for those features; Beach Labs does not operate a
          central server that stores your raw audio by default.
        </li>
        <li>
          <strong>Screenshots and files.</strong> Content you add may be sent to AI
          providers (e.g. OpenAI vision) when you use those features.
        </li>
        <li>
          <strong>Optional cloud accounts.</strong> If you enable Supabase or
          similar sync in InstaDemo (or optional sync in Ghost Mind), account and
          sync data may be stored with that provider per your configuration.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To provide features you request (transcription, suggestions, demo scripts, recording)</li>
        <li>To save and resume work on your device</li>
        <li>To optionally sync when you turn on cloud features</li>
      </ul>

      <h2>Third-party services</h2>
      <p>Depending on how you use our apps, data may be processed by:</p>
      <ul>
        <li>
          <strong>OpenAI</strong> — Ghost Mind realtime transcription, chat,
          suggestions, and vision
        </li>
        <li>
          <strong>Anthropic</strong> — InstaDemo script generation
        </li>
        <li>
          <strong>ElevenLabs</strong> — InstaDemo voice clone and text-to-speech (optional)
        </li>
        <li>
          <strong>Supabase</strong> — optional authentication and cloud sync (InstaDemo)
        </li>
        <li>
          <strong>Git</strong> — optional local or remote repository access on your machine
        </li>
      </ul>
      <p>
        Each provider has its own privacy policy. Beach Labs does not sell your
        personal information.
      </p>

      <h2>Data retention</h2>
      <p>
        Local data remains on your Mac until you delete it or remove the app.
        Optional cloud data follows your sync settings with your chosen provider.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>You control which API keys and features are enabled</li>
        <li>You control microphone, screen recording, and file access in macOS Settings</li>
        <li>You may delete local data by removing app data or uninstalling</li>
      </ul>

      <h2>Recording others</h2>
      <p>
        You are responsible for obtaining consent before recording or transcribing
        conversations where required by law, employer policy, or platform rules.
      </p>

      <h2>Children</h2>
      <p>
        Our apps are not directed at children under 13, and we do not knowingly
        collect information from children.
      </p>

      <h2>Contact</h2>
      <p>
        {COMPANY.legalName} · {COMPANY.state}
        <br />
        Questions about this policy:{" "}
        <Link to="/support">Support</Link>
        {" · "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy from time to time. The “Last updated” date above
        will change when we do.
      </p>
    </article>
  );
}
