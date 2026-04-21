"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import styles from "@/app/pricing/page.module.css";

type BillCycle = "monthly" | "annual";
type CurrencyCode = "usd" | "eur" | "gbp";
type TierId = "free" | "basic" | "pro" | "enterprise";

interface CurrencyDef {
  sym: string;
  label: string;
  rate: number;
}

const CURRENCIES: Record<CurrencyCode, CurrencyDef> = {
  usd: { sym: "$", label: "Billed in USD", rate: 1 },
  eur: { sym: "€", label: "Billed in EUR", rate: 0.92 },
  gbp: { sym: "£", label: "Billed in GBP", rate: 0.79 },
};

interface TierDef {
  id: TierId;
  name: string;
  badge: string;
  tag: React.ReactNode;
  who: string;
  monthly: number | null;
  annual: number | null;
  ctaLabel: string;
  ctaHref: string;
  ctaVariant: "primary" | "outline";
  featsHd: string;
  feats: Array<{ mk: "on" | "off"; text: React.ReactNode }>;
}

const TIERS: TierDef[] = [
  {
    id: "free",
    name: "Free",
    badge: "No credit card",
    tag: (
      <>
        For <em>tinkerers & evaluators</em>
      </>
    ),
    who: "Build a small dashboard, poke at the API, check what a fair H100 price looks like today.",
    monthly: 0,
    annual: 0,
    ctaLabel: "Create account",
    ctaHref: "https://dashboard.gpuoracle.io/signup",
    ctaVariant: "outline",
    featsHd: "What you get",
    feats: [
      { mk: "on", text: <><b>10,000</b> API requests / month</> },
      { mk: "on", text: <>All <b>92 SKUs</b> — live spot & on-demand</> },
      { mk: "on", text: <><b>7 days</b> of history</> },
      { mk: "on", text: <>CSV export · up to <b>1 MB</b></> },
      { mk: "on", text: <>Personal API key · <em>rate-limited</em></> },
      { mk: "on", text: "Read-only access to public on-chain feed" },
      { mk: "off", text: "Webhook alerts" },
      { mk: "off", text: "SLA" },
    ],
  },
  {
    id: "basic",
    name: "Basic",
    badge: "Most teams",
    tag: (
      <>
        For <em>production integrations</em>
      </>
    ),
    who: "Real traffic, real pricing decisions. Alerting when the market moves. Enough history to backtest.",
    monthly: 49,
    annual: 39,
    ctaLabel: "Start 14-day trial",
    ctaHref: "https://dashboard.gpuoracle.io/signup?plan=basic",
    ctaVariant: "primary",
    featsHd: "Everything in Free, plus",
    feats: [
      { mk: "on", text: <><b>500,000</b> API requests / month</> },
      { mk: "on", text: <><b>90 days</b> of history</> },
      { mk: "on", text: "Unlimited CSV export" },
      { mk: "on", text: <><b>Webhook alerts</b> — price thresholds, outlier events</> },
      { mk: "on", text: "Commercial license" },
      { mk: "on", text: <><b>99.5%</b> uptime SLA</> },
      { mk: "on", text: <><em>30 days</em> audit-replay</> },
      { mk: "on", text: "Email support · 48h response" },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "For builders",
    tag: (
      <>
        For <em>serious throughput</em>
      </>
    ),
    who: "Quote engines, derivatives books, procurement tools. Full history, mission-grade reliability.",
    monthly: 499,
    annual: 399,
    ctaLabel: "Contact sales",
    ctaHref: "mailto:sales@gpuoracle.io?subject=Pro%20plan",
    ctaVariant: "outline",
    featsHd: "Everything in Basic, plus",
    feats: [
      { mk: "on", text: <><b>10,000,000</b> API requests / month</> },
      { mk: "on", text: <><b>Full</b> historical archive — <em>since 2024</em></> },
      { mk: "on", text: <><b>99.95%</b> uptime SLA</> },
      { mk: "on", text: <><b>Unlimited</b> audit-replay retention</> },
      { mk: "on", text: <>Priority webhooks · <em>&lt; 2s latency</em></> },
      { mk: "on", text: "Signed oracle reads on Solana + Base" },
      { mk: "on", text: "Priority Slack support · 4h response" },
      { mk: "on", text: "Quarterly methodology briefings" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Custom",
    tag: (
      <>
        For <em>regulated & bespoke</em>
      </>
    ),
    who: "Procurement desks, exchanges, research institutions. Legal, custom feeds, SOC 2 — the whole thing.",
    monthly: null,
    annual: null,
    ctaLabel: "Contact sales",
    ctaHref: "mailto:sales@gpuoracle.io?subject=Enterprise",
    ctaVariant: "outline",
    featsHd: "Everything in Pro, plus",
    feats: [
      { mk: "on", text: <><b>Unmetered</b> API access</> },
      { mk: "on", text: "Dedicated oracle address on-chain" },
      { mk: "on", text: "Private SKUs & custom benchmarks" },
      { mk: "on", text: <><b>99.99%</b> SLA · dedicated infra</> },
      { mk: "on", text: "SOC 2 · data processing agreement" },
      { mk: "on", text: "On-prem deployment available" },
      { mk: "on", text: "Named solutions engineer" },
      { mk: "on", text: "Legal & compliance review" },
    ],
  },
];

interface CompareRow {
  label: string;
  sub?: string;
  values: [React.ReactNode, React.ReactNode, React.ReactNode, React.ReactNode];
}

interface CompareGroup {
  title: string;
  rows: CompareRow[];
}

const check = <span className="check">✓</span>;
const dash = <span className="dash">—</span>;
const v = (txt: string) => <span className="v">{txt}</span>;

const COMPARE: CompareGroup[] = [
  {
    title: "Data access",
    rows: [
      {
        label: "Live spot & on-demand prices",
        sub: "All providers, updated continuously",
        values: [check, check, check, check],
      },
      {
        label: "SKUs covered",
        sub: "H100, H200, B200, A100, RTX 4090, MI300X…",
        values: [v("92"), v("92"), v("92 + custom"), v("Unlimited")],
      },
      {
        label: "Historical depth",
        sub: "Hourly indices with full provenance",
        values: [v("7 days"), v("90 days"), v("Full · 2024→"), v("Full · custom retention")],
      },
      {
        label: "CSV export",
        sub: "Bulk download of any index",
        values: [v("1 MB / day"), v("Unlimited"), v("Unlimited"), v("Unlimited")],
      },
    ],
  },
  {
    title: "API & integrations",
    rows: [
      {
        label: "API requests",
        sub: "REST + WebSocket",
        values: [v("10K / mo"), v("500K / mo"), v("10M / mo"), v("Unmetered")],
      },
      {
        label: "Rate limit",
        sub: "Peak requests per minute",
        values: [v("60 rpm"), v("600 rpm"), v("6,000 rpm"), v("Negotiated")],
      },
      {
        label: "Webhook alerts",
        sub: "Price thresholds, outliers, source drops",
        values: [dash, v("10 hooks"), v("100 hooks · <2s"), v("Unlimited")],
      },
      {
        label: "On-chain oracle reads",
        sub: "Signed on Solana and Base",
        values: [v("Public feed"), v("Public feed"), v("Priority feed"), v("Dedicated address")],
      },
    ],
  },
  {
    title: "Assurance",
    rows: [
      {
        label: "Uptime SLA",
        sub: "Measured across rolling 30 days",
        values: [dash, v("99.5%"), v("99.95%"), v("99.99%")],
      },
      {
        label: "Audit-replay retention",
        sub: "Rerun any published index from source",
        values: [v("7 days"), v("30 days"), v("Unlimited"), v("Unlimited")],
      },
      {
        label: "SOC 2 Type II",
        sub: "Available on request",
        values: [dash, dash, v("On request"), check],
      },
      {
        label: "Commercial license",
        sub: "Redistribute indices in your product",
        values: [dash, check, check, check],
      },
    ],
  },
  {
    title: "Support",
    rows: [
      {
        label: "Channels",
        values: [v("Community"), v("Email · 48h"), v("Slack · 4h"), v("Named SE · 1h")],
      },
      {
        label: "Onboarding",
        sub: "Get your integration live fast",
        values: [v("Docs"), v("Guided"), v("Guided · call"), v("Implementation team")],
      },
      {
        label: "Methodology briefings",
        sub: "Quarterly deep-dive with research team",
        values: [dash, dash, check, check],
      },
    ],
  },
];

const TIER_ORDER: TierId[] = ["free", "basic", "pro", "enterprise"];
const STORAGE_KEY = "gpu-oracle-pricing-v1";

export function PricingControls() {
  const [bill, setBill] = useState<BillCycle>("monthly");
  const [cur, setCur] = useState<CurrencyCode>("usd");
  const [rec, setRec] = useState<TierId>("basic");
  const [pillLeft, setPillLeft] = useState<number | null>(null);
  const [pillWidth, setPillWidth] = useState(0);

  const toggleRef = useRef<HTMLDivElement | null>(null);
  const monthlyRef = useRef<HTMLButtonElement | null>(null);
  const annualRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Partial<{
        bill: BillCycle;
        cur: CurrencyCode;
        rec: TierId;
      }>;
      if (parsed.bill === "monthly" || parsed.bill === "annual") setBill(parsed.bill);
      if (parsed.cur === "usd" || parsed.cur === "eur" || parsed.cur === "gbp")
        setCur(parsed.cur);
      if (
        parsed.rec === "free" ||
        parsed.rec === "basic" ||
        parsed.rec === "pro" ||
        parsed.rec === "enterprise"
      )
        setRec(parsed.rec);
    } catch {
      /* ignore parse errors */
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ bill, cur, rec }),
    );
  }, [bill, cur, rec]);

  useEffect(() => {
    const updatePill = () => {
      const active = bill === "monthly" ? monthlyRef.current : annualRef.current;
      const parent = toggleRef.current;
      if (!active || !parent) return;
      const rect = active.getBoundingClientRect();
      const parentRect = parent.getBoundingClientRect();
      setPillLeft(rect.left - parentRect.left);
      setPillWidth(rect.width);
    };
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [bill]);

  const currency = CURRENCIES[cur];

  const formatPrice = (
    monthly: number | null,
    annual: number | null,
  ): { price: string | null; secondary: React.ReactNode } => {
    if (monthly == null || annual == null) {
      return { price: null, secondary: "Custom contract · annual" };
    }
    const base = bill === "annual" ? annual : monthly;
    const priced = Math.round(base * currency.rate);
    if (bill === "annual" && monthly > 0) {
      return {
        price: priced.toString(),
        secondary: (
          <>
            <span className={styles.strike}>
              {currency.sym}
              {Math.round(monthly * currency.rate)}/mo
            </span>
            Billed annually · {currency.sym}
            {(Math.round(annual * 12 * currency.rate)).toLocaleString()}/yr
          </>
        ),
      };
    }
    if (monthly === 0) {
      return { price: priced.toString(), secondary: "Forever free" };
    }
    return { price: priced.toString(), secondary: "Billed monthly" };
  };

  const recIdx = TIER_ORDER.indexOf(rec);

  return (
    <>
      <div className={styles.toggleRow}>
        <span className={styles.currencyNote}>{currency.label}</span>

        <div className={styles.toggle} ref={toggleRef}>
          {pillLeft != null && (
            <div
              className={styles.pill}
              style={{ left: pillLeft, width: pillWidth }}
            />
          )}
          <button
            ref={monthlyRef}
            type="button"
            onClick={() => setBill("monthly")}
            className={bill === "monthly" ? "active" : undefined}
          >
            Monthly
          </button>
          <button
            ref={annualRef}
            type="button"
            onClick={() => setBill("annual")}
            className={bill === "annual" ? "active" : undefined}
          >
            Annual
          </button>
        </div>

        <span className={styles.saveTag}>Save 20% annual</span>

        <div className={styles.currencyPills}>
          {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
            <button
              key={code}
              type="button"
              className={cur === code ? "active" : undefined}
              onClick={() => setCur(code)}
              aria-pressed={cur === code}
            >
              {CURRENCIES[code].sym} {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <section className={styles.tiers}>
        <div className="wrap">
          <div className={styles.tierGrid}>
            {TIERS.map((tier) => {
              const { price, secondary } = formatPrice(tier.monthly, tier.annual);
              const isRec = rec === tier.id;
              return (
                <div
                  key={tier.id}
                  className={`${styles.tier} ${isRec ? styles.recommended : ""}`}
                  onClick={() => setRec(tier.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setRec(tier.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isRec}
                >
                  <div className={styles.tierHd}>
                    <span className={styles.tierName}>{tier.name}</span>
                    <span className={styles.tierBadge}>{tier.badge}</span>
                  </div>
                  <div className={styles.tierTag}>{tier.tag}</div>
                  <p className={styles.tierWho}>{tier.who}</p>

                  <div className={styles.priceRow}>
                    {price != null ? (
                      <>
                        <span className={styles.priceCur}>{currency.sym}</span>
                        <span className={styles.priceVal}>{price}</span>
                        <span className={styles.pricePer}>/mo</span>
                      </>
                    ) : (
                      <span className={styles.priceEnterprise}>Let's talk</span>
                    )}
                  </div>
                  <div className={styles.priceSecondary}>{secondary}</div>

                  <a
                    href={tier.ctaHref}
                    className={`${styles.tierCta} ${
                      tier.ctaVariant === "primary"
                        ? styles.ctaPrimary
                        : styles.ctaOutline
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {tier.ctaLabel} →
                  </a>
                  <div className={styles.tierFeatsHd}>{tier.featsHd}</div>
                  <ul className={styles.tierFeats}>
                    {tier.feats.map((feat, i) => (
                      <li key={i}>
                        <span
                          className={`${styles.mk} ${
                            feat.mk === "off" ? styles.mkOff : ""
                          }`}
                        >
                          {feat.mk === "on" ? "✓" : "—"}
                        </span>
                        <span
                          className={feat.mk === "off" ? styles.offText : ""}
                        >
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.compare}>
        <div className="wrap">
          <div className={styles.compareHd}>
            <h2>
              Compare, <em>line by line.</em>
            </h2>
            <p>Every limit and every guarantee — nothing hidden behind asterisks.</p>
          </div>
          <div className={styles.cmpWrap}>
            <table className={styles.cmp}>
              <thead>
                <tr>
                  <th />
                  {TIER_ORDER.map((id, i) => (
                    <th key={id} className={i === recIdx ? styles.cmpRec : undefined}>
                      {TIERS[i].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((group) => (
                  <Fragment key={group.title}>
                    <tr className={styles.cmpGroup}>
                      <td colSpan={5}>{group.title}</td>
                    </tr>
                    {group.rows.map((row, rowIdx) => (
                      <tr key={`${group.title}-${rowIdx}`}>
                        <td>
                          {row.label}
                          {row.sub ? <small>{row.sub}</small> : null}
                        </td>
                        {row.values.map((val, i) => (
                          <td
                            key={i}
                            className={i === recIdx ? styles.cmpRec : undefined}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
