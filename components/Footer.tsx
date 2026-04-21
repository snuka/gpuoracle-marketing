import Link from "next/link";
import { LogoMark } from "./LogoMark";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Dashboard", href: "https://dashboard.gpuoracle.io" },
      { label: "API", href: "/#api" },
      { label: "On-chain feeds", href: "/#onchain" },
      { label: "Status", href: "https://status.gpuoracle.io" },
    ],
  },
  {
    title: "Methodology",
    links: [
      { label: "v3.0.0 spec", href: "/#methodology" },
      { label: "Comparability gate", href: "/#methodology" },
      { label: "Confidence model", href: "/#methodology" },
      { label: "Changelog", href: "/blog" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", href: "https://docs.gpuoracle.io" },
      { label: "SDKs", href: "https://docs.gpuoracle.io/sdks" },
      { label: "Contract addresses", href: "/#onchain" },
      { label: "Playground", href: "/#api" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Research", href: "/blog" },
      { label: "Contact", href: "mailto:hello@gpuoracle.io" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <LogoMark />
              GPU Oracle
            </div>
            <p className={styles.brandCopy}>
              The reference rate for GPU compute. Trustworthy, auditable,
              on-chain.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className={styles.col}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ||
                    link.href.startsWith("mailto") ? (
                      <a href={link.href}>{link.label}</a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bot}>
          <span>© 2026 GPU Oracle, Inc.</span>
          <span className={styles.ver}>
            methodology v3.0.0 · api v1 · built for builders
          </span>
        </div>
      </div>
    </footer>
  );
}
