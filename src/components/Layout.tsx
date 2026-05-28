import { NavLink, Outlet } from "react-router-dom";
import { BeachLabsLogo } from "./BeachLabsLogo";
import { COMPANY } from "../lib/company";
import styles from "./Layout.module.css";

const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/ghost-mind", label: "Ghost Mind", end: false },
  { to: "/instademo", label: "InstaDemo", end: false },
  { to: "/support", label: "Support", end: false },
  { to: "/privacy", label: "Privacy", end: false },
] as const;

export function Layout() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden />
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>
          <span className={styles.logo} aria-hidden>
            <BeachLabsLogo size={20} />
          </span>
          {COMPANY.displayName}
        </NavLink>
        <nav className={styles.nav} aria-label="Main">
          {nav.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? styles.linkActive : styles.link
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>
          © {new Date().getFullYear()} {COMPANY.legalName} · macOS developer tools
        </p>
        <div className={styles.footerLinks}>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <NavLink to="/support">Support</NavLink>
          <NavLink to="/privacy">Privacy Policy</NavLink>
        </div>
      </footer>
    </div>
  );
}
