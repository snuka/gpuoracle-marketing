"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import styles from "./CodeSwitcher.module.css";

export interface CodeTab {
  key: string;
  label: string;
  html: string; // already-highlighted markup using .c/.k/.s/.n/.p classes
  raw: string; // plain text copy
}

export function CodeSwitcher({ tabs }: { tabs: CodeTab[] }) {
  const [active, setActive] = useState(tabs[0]?.key ?? "");
  const current = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <div className={styles.code}>
      <div className={styles.tabs} role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active === tab.key}
            onClick={() => setActive(tab.key)}
            className={`${styles.tab} ${active === tab.key ? styles.active : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        <CopyButton value={current?.raw ?? ""} className={styles.copyBtn} />
        <pre
          className={styles.body}
          dangerouslySetInnerHTML={{ __html: current?.html ?? "" }}
        />
      </div>
    </div>
  );
}
