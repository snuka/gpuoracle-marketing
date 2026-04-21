import Link from "next/link";
import { LogoMark } from "./LogoMark";
import styles from "./Nav.module.css";

type NavKey = "pricing" | "blog" | "home" | "docs" | null;

interface NavProps {
  current?: NavKey;
}

// Subdomain for the dashboard/app. Override via NEXT_PUBLIC_DASHBOARD_URL in
// local dev (e.g. http://localhost:3000 to point at the dashboard dev server).
const DASHBOARD_BASE =
  process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "https://dashboard.gpuoracle.io";
const DASHBOARD_PRICES = `${DASHBOARD_BASE}/prices`;

export function Nav({ current = null }: NavProps) {
  const isCurrent = (key: NavKey) => current === key;

  return (
    <nav className={styles.nav}>
      <div className={`wrap ${styles.row}`}>
        <Link href="/" className={styles.logo}>
          <LogoMark />
          GPU Oracle
        </Link>
        <div className={styles.links}>
          <Link href="/#prices">Live Indices</Link>
          <Link href="/#methodology">Methodology</Link>
          <Link href="/#onchain">On-chain</Link>
          <Link
            href="/docs"
            className={isCurrent("docs") ? styles.current : ""}
          >
            Docs
          </Link>
          <Link
            href="/pricing"
            className={isCurrent("pricing") ? styles.current : ""}
          >
            Pricing
          </Link>
          <Link
            href="/blog"
            className={isCurrent("blog") ? styles.current : ""}
          >
            Research
          </Link>
        </div>
        <div className={styles.cta}>
          <a
            href={DASHBOARD_PRICES}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.dark}`}
          >
            View Price Dashboard
          </a>
        </div>
      </div>
    </nav>
  );
}
