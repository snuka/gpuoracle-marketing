import styles from "./LiveTape.module.css";

export interface Tick {
  sku: string;
  price: string;
  delta?: number;
  stale?: boolean;
}

export const FALLBACK_TICKS: Tick[] = [
  { sku: "H100-SXM-OD", price: "2.84", delta: -2.31 },
  { sku: "H100-SXM-SPOT", price: "1.42", delta: -4.08 },
  { sku: "H200-SXM-OD", price: "3.76", delta: 0.54 },
  { sku: "A100-SXM-OD", price: "1.62", delta: -1.12 },
  { sku: "B200-SXM-OD", price: "5.98", delta: 2.17 },
  { sku: "RTX4090-OD", price: "0.39", delta: -0.78 },
  { sku: "L40S-OD", price: "1.08", delta: 0.22 },
  { sku: "A10-OD", price: "0.71", delta: -0.04 },
];

interface LiveTapeProps {
  ticks?: Tick[];
  stale?: boolean;
}

export function LiveTape({ ticks = FALLBACK_TICKS, stale = true }: LiveTapeProps) {
  const isStale = stale;
  const doubled = [...ticks, ...ticks];
  return (
    <div className={styles.tape} aria-hidden>
      <div className={styles.track}>
        <span
          className={`${styles.indicator} ${isStale ? styles.stale : styles.fresh}`}
          title={isStale ? "Fallback data -- API unreachable" : "Live data"}
        />
        {doubled.map((t, i) => {
          const up = t.delta !== undefined ? t.delta >= 0 : true;
          return (
            <span key={`${t.sku}-${i}`} className={styles.item}>
              <span className={styles.dot} />
              <span className={styles.sku}>{t.sku}</span>
              <span className={styles.price}>${t.price}</span>
              {t.delta !== undefined && (
                <span
                  className={`${styles.delta} ${up ? styles.up : styles.dn}`}
                >
                  {up ? "\u25B2" : "\u25BC"} {Math.abs(t.delta).toFixed(2)}%
                </span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
