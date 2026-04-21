"use client";

import { useEffect, useState } from "react";

const BAR_STYLE: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  height: 2,
  zIndex: 60,
  pointerEvents: "none",
  background: "transparent",
};

const FILL_STYLE = (pct: number): React.CSSProperties => ({
  width: `${pct}%`,
  height: "100%",
  background: "var(--amber)",
  transition: "width 80ms linear",
});

export function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setPct(0);
        return;
      }
      const next = Math.max(0, Math.min(100, (window.scrollY / total) * 100));
      setPct(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div style={BAR_STYLE} aria-hidden>
      <div style={FILL_STYLE(pct)} />
    </div>
  );
}
