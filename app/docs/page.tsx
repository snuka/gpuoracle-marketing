"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CodeSwitcher } from "@/components/CodeSwitcher";
import { CopyButton } from "@/components/CopyButton";
import styles from "./page.module.css";

// ─── Sidebar nav structure ───────────────────────────────────────────────────

type NavItem = { id: string; label: string; sub?: boolean };
type NavGroup = { label: string; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { id: "quickstart", label: "Quickstart" },
      { id: "authentication", label: "Authentication" },
      { id: "rate-limits", label: "Rate Limits" },
      { id: "errors", label: "Errors" },
    ],
  },
  {
    label: "Prices",
    items: [
      { id: "prices-current", label: "Current Prices", sub: true },
      { id: "prices-tiered", label: "Tiered Prices", sub: true },
      { id: "prices-history", label: "Price History", sub: true },
      { id: "prices-providers", label: "Provider Breakdown", sub: true },
      { id: "prices-matrix", label: "Price Matrix", sub: true },
    ],
  },
  {
    label: "Reference Data",
    items: [
      { id: "providers", label: "Provider Registry", sub: true },
      { id: "methodology", label: "Methodology", sub: true },
    ],
  },
  {
    label: "System",
    items: [{ id: "health", label: "Health", sub: true }],
  },
  {
    label: "API Keys",
    items: [
      { id: "keys-create", label: "Create Key", sub: true },
      { id: "keys-list", label: "List Keys", sub: true },
      { id: "keys-revoke", label: "Revoke Key", sub: true },
    ],
  },
  {
    label: "Usage",
    items: [
      { id: "usage-summary", label: "Usage Summary", sub: true },
      { id: "usage-daily", label: "Daily Usage", sub: true },
    ],
  },
];

// ─── Sidebar component (client, tracks active section) ────────────────────────

function DocsSidebar() {
  const [active, setActive] = useState("quickstart");

  useEffect(() => {
    const allIds = NAV_GROUPS.flatMap((g) => g.items.map((i) => i.id));
    const observers: IntersectionObserver[] = [];

    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside className={styles.sidebar}>
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className={styles.sideGroup}>
          <div className={styles.sideGroupLabel}>{group.label}</div>
          <ul className={styles.sideNav}>
            {group.items.map((item) => (
              <li key={item.id} className={item.sub ? styles.sub : ""}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? styles.active : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(item.id)
                      ?.scrollIntoView({ behavior: "smooth" });
                    setActive(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
}

// ─── Method badge ─────────────────────────────────────────────────────────────

function Method({ m }: { m: "GET" | "POST" | "DELETE" }) {
  const cls =
    m === "GET"
      ? styles.methodGet
      : m === "POST"
      ? styles.methodPost
      : styles.methodDelete;
  return <span className={`${styles.methodBadge} ${cls}`}>{m}</span>;
}

// ─── Response block (dark code panel) ────────────────────────────────────────

function ResponseBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className={styles.responseBlock}>
      <div className={styles.responseBlockHead}>
        <span className={styles.responseBlockLabel}>{label}</span>
        <CopyButton value={code} />
      </div>
      <pre
        className={styles.responseBlockBody}
        dangerouslySetInnerHTML={{ __html: code }}
      />
    </div>
  );
}

// ─── Param table ──────────────────────────────────────────────────────────────

type Param = {
  name: string;
  type: string;
  required?: boolean;
  description: string;
};

function ParamTable({ params }: { params: Param[] }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {params.map((p) => (
            <tr key={p.name}>
              <td>
                {p.name}
                {p.required ? (
                  <span className={styles.required}>required</span>
                ) : (
                  <span className={styles.optional}>optional</span>
                )}
              </td>
              <td>
                <span className={styles.typeTag}>{p.type}</span>
              </td>
              <td>{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Code examples ────────────────────────────────────────────────────────────

const BASE = "https://api.gpuoracle.io";

function makeTabs(
  curl: string,
  python: string,
  typescript: string
) {
  return [
    { key: "curl", label: "curl", html: curl, raw: curl.replace(/<[^>]+>/g, "") },
    { key: "python", label: "Python", html: python, raw: python.replace(/<[^>]+>/g, "") },
    { key: "typescript", label: "TypeScript", html: typescript, raw: typescript.replace(/<[^>]+>/g, "") },
  ];
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DocsPage() {
  return (
    <>
      <Nav current="docs" />

      {/* MASTHEAD */}
      <div className="wrap">
        <div className={styles.masthead}>
          <div className={styles.eyebrow}>
            <span className={styles.rule} />
            DOCS · v1
          </div>
          <h1 className={styles.mastTitle}>
            GPU Oracle API <em>Reference</em>
          </h1>
          <p className={styles.mastLede}>
            Real-time and historical GPU compute prices from 21+ providers,
            normalized to USD/GPU/hour and published as auditable, methodology-backed indices.
          </p>
          <div className={styles.baseUrl}>
            <span className={styles.baseUrlLabel}>Base URL</span>
            <span className={styles.baseUrlVal}>{BASE}</span>
            <CopyButton value={BASE} />
          </div>
          <div className={styles.pills}>
            <span className={styles.pill}>13 endpoints</span>
            <span className={styles.pill}>REST + JSON</span>
            <span className={styles.pill}>Free tier available</span>
            <span className={styles.pill}>60s cache TTL</span>
          </div>
        </div>
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div className={styles.layout}>
        <DocsSidebar />

        <main className={styles.main}>

          {/* ── QUICKSTART ─────────────────────────────────────── */}
          <section id="quickstart" className={styles.section}>
            <h2 className={styles.sectionTitle}>Quickstart</h2>
            <p className={styles.sectionLede}>
              No API key required for public endpoints. Make your first call in under 30 seconds.
            </p>

            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepNum}>01</div>
                <div className={styles.stepBody}>
                  <h4>Choose a tier</h4>
                  <p>
                    Every price index is scoped to a workload tier: <code>HYPERSCALER</code> (AWS, GCP, Azure),{" "}
                    <code>NEOCLOUD</code> (CoreWeave, Lambda, Crusoe…), or <code>MARKETPLACE</code> (Vast.ai, RunPod, TensorDock…).
                    Pick the tier that matches your workload context.
                  </p>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNum}>02</div>
                <div className={styles.stepBody}>
                  <h4>Fetch current prices</h4>
                  <p>Call <code>GET /v1/prices/current?tier=NEOCLOUD</code> to get the latest index for all tracked SKUs.</p>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNum}>03</div>
                <div className={styles.stepBody}>
                  <h4>Add an API key for higher limits</h4>
                  <p>
                    Anonymous calls are capped at 60 req/min. Get a free API key at{" "}
                    <Link href="/pricing" style={{ color: "var(--amber)", borderBottom: "1px solid var(--amber)" }}>gpuoracle.io/pricing</Link>{" "}
                    and pass it as <code>X-API-Key: gpo_...</code> for 600 req/min + daily quota.
                  </p>
                </div>
              </div>
            </div>

            <CodeSwitcher
              tabs={makeTabs(
                `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/current?tier=NEOCLOUD"</span>`,
                `<span class="k">import</span> httpx\n\nresp <span class="p">=</span> httpx.<span class="p">get</span>(\n    <span class="s">"${BASE}/v1/prices/current"</span>,\n    params<span class="p">=</span>{<span class="s">"tier"</span>: <span class="s">"NEOCLOUD"</span>},\n)\ndata <span class="p">=</span> resp.<span class="p">json</span>()\n<span class="k">print</span>(data[<span class="s">"skus"</span>])`,
                `<span class="k">const</span> res <span class="p">=</span> <span class="k">await</span> fetch(\n  <span class="s">"${BASE}/v1/prices/current?tier=NEOCLOUD"</span>\n);\n<span class="k">const</span> data <span class="p">=</span> <span class="k">await</span> res.<span class="p">json</span>();\nconsole.<span class="p">log</span>(data.skus);`
              )}
            />
          </section>

          {/* ── AUTHENTICATION ─────────────────────────────────── */}
          <section id="authentication" className={styles.section}>
            <h2 className={styles.sectionTitle}>Authentication</h2>
            <p className={styles.sectionLede}>
              Public price endpoints are open — no key required. Authenticated endpoints
              (API key management, usage) require a Supabase JWT. Higher rate limits unlock with an API key.
            </p>

            <div className={styles.authModes}>
              <div className={styles.authMode}>
                <div className={styles.authModeLabel}>Anonymous</div>
                <div className={styles.authModeTitle}>No credentials</div>
                <div className={styles.authModeDesc}>
                  IP-based rate limiting. 60 req/min. Works for all public
                  price, provider, and methodology endpoints.
                </div>
              </div>
              <div className={styles.authMode}>
                <div className={styles.authModeLabel}>API Key</div>
                <div className={styles.authModeTitle}>X-API-Key header</div>
                <div className={styles.authModeDesc}>
                  600 req/min burst limit + plan daily quota.
                  Format: <code>gpo_&#123;32 hex bytes&#125;</code>.
                  Pass as <code>X-API-Key</code> header.
                </div>
              </div>
            </div>

            <CodeSwitcher
              tabs={makeTabs(
                `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/current?tier=NEOCLOUD"</span> \\\n  -H <span class="s">"X-API-Key: gpo_your_key_here"</span>`,
                `<span class="k">import</span> httpx\n\nresp <span class="p">=</span> httpx.<span class="p">get</span>(\n    <span class="s">"${BASE}/v1/prices/current"</span>,\n    params<span class="p">=</span>{<span class="s">"tier"</span>: <span class="s">"NEOCLOUD"</span>},\n    headers<span class="p">=</span>{<span class="s">"X-API-Key"</span>: <span class="s">"gpo_your_key_here"</span>},\n)`,
                `<span class="k">const</span> res <span class="p">=</span> <span class="k">await</span> fetch(\n  <span class="s">"${BASE}/v1/prices/current?tier=NEOCLOUD"</span>,\n  { headers: { <span class="s">"X-API-Key"</span>: <span class="s">"gpo_your_key_here"</span> } }\n);`
              )}
            />
          </section>

          {/* ── RATE LIMITS ────────────────────────────────────── */}
          <section id="rate-limits" className={styles.section}>
            <h2 className={styles.sectionTitle}>Rate Limits</h2>
            <p className={styles.sectionLede}>
              Limits are enforced per IP (anonymous) or per API key (authenticated).
              Daily quotas reset at UTC midnight.
            </p>

            <div className={styles.tableWrap} style={{ marginBottom: 20 }}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Req / min (burst)</th>
                    <th>Daily limit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Anonymous (IP)</td><td>60</td><td>—</td></tr>
                  <tr><td>Free</td><td>600</td><td>10,000</td></tr>
                  <tr><td>Pro</td><td>600</td><td>100,000</td></tr>
                  <tr><td>Enterprise</td><td>Custom</td><td>Custom</td></tr>
                </tbody>
              </table>
            </div>

            <p className={styles.sectionLede} style={{ marginBottom: 12 }}>
              Every authenticated response includes quota headers:
            </p>
            <div className={styles.headerPills}>
              <span className={styles.headerPill}>X-RateLimit-Limit</span>
              <span className={styles.headerPill}>X-RateLimit-Remaining</span>
              <span className={styles.headerPill}>X-RateLimit-Reset</span>
            </div>
          </section>

          {/* ── PRICES: CURRENT ────────────────────────────────── */}
          <section id="prices-current" className={styles.section}>
            <h2 className={styles.sectionTitle}>Prices</h2>

            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/prices/current</span>
                <span className={styles.endpointDesc}>Latest index for all tracked SKUs in a tier</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <ParamTable params={[
                    { name: "tier", type: "string", required: true, description: "Workload tier: HYPERSCALER | NEOCLOUD | MARKETPLACE" },
                    { name: "commitment", type: "string", description: "Commitment type: OD | SPOT | 1YR  (default: OD)" },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"skus"</span>: [
    {
      <span class="rk">"sku_id"</span>:           <span class="rs">"H100-SXM-OD-1x"</span>,
      <span class="rk">"tier"</span>:             <span class="rs">"NEOCLOUD"</span>,
      <span class="rk">"price_usd"</span>:        <span class="rn">2.89</span>,
      <span class="rk">"confidence"</span>:       <span class="rn">0.94</span>,
      <span class="rk">"num_observations"</span>: <span class="rn">34</span>,
      <span class="rk">"num_providers"</span>:    <span class="rn">7</span>,
      <span class="rk">"confidence_class"</span>: <span class="rs">"robust"</span>,   <span class="rc">// single_source | thin | robust</span>
      <span class="rk">"computed_at"</span>:      <span class="rs">"2026-04-19T12:00:00Z"</span>,
      <span class="rk">"methodology_version"</span>: <span class="rs">"4.0.0"</span>,
      <span class="rk">"change_24h"</span>:       <span class="rn">-1.2</span>          <span class="rc">// % change, null if no prior data</span>
    }
  ],
  <span class="rk">"generated_at"</span>: <span class="rs">"2026-04-19T12:00:05Z"</span>
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/current?tier=NEOCLOUD&commitment=OD"</span>`,
                      `resp <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/prices/current"</span>, params<span class="p">=</span>{\n    <span class="s">"tier"</span>: <span class="s">"NEOCLOUD"</span>, <span class="s">"commitment"</span>: <span class="s">"OD"</span>\n})`,
                      `<span class="k">const</span> r <span class="p">=</span> <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/prices/current?tier=NEOCLOUD"</span>);\n<span class="k">const</span> { skus } <span class="p">=</span> <span class="k">await</span> r.<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── PRICES: TIERED ─────────────────────────────────── */}
          <section id="prices-tiered" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/prices/tiered/&#123;sku_id&#125;</span>
                <span className={styles.endpointDesc}>All tiers side-by-side for one SKU</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Path Parameters</div>
                  <ParamTable params={[
                    { name: "sku_id", type: "string", required: true, description: "e.g. H100-SXM-OD-1x" },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"sku_id"</span>: <span class="rs">"H100-SXM-OD-1x"</span>,
  <span class="rk">"tiers"</span>: {
    <span class="rk">"HYPERSCALER"</span>: { <span class="rc">/* SKUPriceResponse */</span> },
    <span class="rk">"NEOCLOUD"</span>:    { <span class="rc">/* SKUPriceResponse */</span> },
    <span class="rk">"MARKETPLACE"</span>: { <span class="rc">/* SKUPriceResponse */</span> }
  },
  <span class="rk">"generated_at"</span>: <span class="rs">"2026-04-19T12:00:05Z"</span>
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/tiered/H100-SXM-OD-1x"</span>`,
                      `resp <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/prices/tiered/H100-SXM-OD-1x"</span>)\ndata <span class="p">=</span> resp.<span class="p">json</span>()`,
                      `<span class="k">const</span> r <span class="p">=</span> <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/prices/tiered/H100-SXM-OD-1x"</span>);\n<span class="k">const</span> { tiers } <span class="p">=</span> <span class="k">await</span> r.<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── PRICES: HISTORY ────────────────────────────────── */}
          <section id="prices-history" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/prices/history</span>
                <span className={styles.endpointDesc}>Time-series price data for a SKU</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <ParamTable params={[
                    { name: "sku_id", type: "string", required: true, description: "e.g. H100-SXM-OD-1x" },
                    { name: "tier", type: "string", required: true, description: "HYPERSCALER | NEOCLOUD | MARKETPLACE" },
                    { name: "lookback_days", type: "integer", description: "1–90 (default: 7)" },
                    { name: "resolution", type: "string", description: "raw | 1h | 4h | 1d (default: raw). Auto-upgraded to 1h for lookback > 7 days." },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"sku_id"</span>:        <span class="rs">"H100-SXM-OD-1x"</span>,
  <span class="rk">"lookback_days"</span>: <span class="rn">7</span>,
  <span class="rk">"resolution"</span>:    <span class="rs">"raw"</span>,
  <span class="rk">"points"</span>: [
    {
      <span class="rk">"timestamp"</span>:        <span class="rs">"2026-04-19T11:00:00Z"</span>,
      <span class="rk">"price_usd"</span>:        <span class="rn">2.89</span>,
      <span class="rk">"confidence"</span>:       <span class="rn">0.94</span>,
      <span class="rk">"num_observations"</span>: <span class="rn">34</span>
    }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/history?sku_id=H100-SXM-OD-1x&tier=NEOCLOUD&lookback_days=30&resolution=1d"</span>`,
                      `resp <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/prices/history"</span>, params<span class="p">=</span>{\n    <span class="s">"sku_id"</span>: <span class="s">"H100-SXM-OD-1x"</span>,\n    <span class="s">"tier"</span>: <span class="s">"NEOCLOUD"</span>,\n    <span class="s">"lookback_days"</span>: <span class="n">30</span>,\n    <span class="s">"resolution"</span>: <span class="s">"1d"</span>,\n})`,
                      `<span class="k">const</span> r <span class="p">=</span> <span class="k">await</span> fetch(\n  <span class="s">"${BASE}/v1/prices/history?sku_id=H100-SXM-OD-1x&tier=NEOCLOUD&lookback_days=30&resolution=1d"</span>\n);\n<span class="k">const</span> { points } <span class="p">=</span> <span class="k">await</span> r.<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── PRICES: PROVIDERS ──────────────────────────────── */}
          <section id="prices-providers" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/prices/providers</span>
                <span className={styles.endpointDesc}>Per-provider price contributions for a SKU</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <ParamTable params={[
                    { name: "sku_id", type: "string", required: true, description: "e.g. H100-SXM-OD-1x" },
                    { name: "tier", type: "string", required: true, description: "HYPERSCALER | NEOCLOUD | MARKETPLACE" },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"sku_id"</span>:      <span class="rs">"H100-SXM-OD-1x"</span>,
  <span class="rk">"computed_at"</span>: <span class="rs">"2026-04-19T12:00:00Z"</span>,
  <span class="rk">"contributions"</span>: [
    {
      <span class="rk">"provider_id"</span>:       <span class="rs">"coreweave"</span>,
      <span class="rk">"weighted_price"</span>:    <span class="rn">2.85</span>,
      <span class="rk">"min_price"</span>:         <span class="rn">2.79</span>,
      <span class="rk">"max_price"</span>:         <span class="rn">2.93</span>,
      <span class="rk">"count"</span>:             <span class="rn">6</span>,
      <span class="rk">"observation_count"</span>: <span class="rn">12</span>,
      <span class="rk">"offers"</span>: [
        { <span class="rk">"gpu_count"</span>: <span class="rn">1</span>, <span class="rk">"region"</span>: <span class="rs">"us-east1"</span>, <span class="rk">"price_usd"</span>: <span class="rn">2.85</span> }
      ]
    }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/providers?sku_id=H100-SXM-OD-1x&tier=NEOCLOUD"</span>`,
                      `resp <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/prices/providers"</span>,\n    params<span class="p">=</span>{<span class="s">"sku_id"</span>: <span class="s">"H100-SXM-OD-1x"</span>, <span class="s">"tier"</span>: <span class="s">"NEOCLOUD"</span>})`,
                      `<span class="k">const</span> r <span class="p">=</span> <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/prices/providers?sku_id=H100-SXM-OD-1x&tier=NEOCLOUD"</span>);\n<span class="k">const</span> { contributions } <span class="p">=</span> <span class="k">await</span> r.<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── PRICES: MATRIX ─────────────────────────────────── */}
          <section id="prices-matrix" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/prices/matrix/&#123;gpu_model&#125;</span>
                <span className={styles.endpointDesc}>Full 36-cell commitment × tier × subshape matrix</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Path Parameters</div>
                  <ParamTable params={[
                    { name: "gpu_model", type: "string", required: true, description: "H100-SXM | A100-SXM | H200-SXM | B200-SXM | RTX4090-PCIe" },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"gpu_model"</span>:           <span class="rs">"H100-SXM"</span>,
  <span class="rk">"methodology_version"</span>: <span class="rs">"4.0.0"</span>,
  <span class="rk">"generated_at"</span>:        <span class="rs">"2026-04-19T12:00:05Z"</span>,
  <span class="rk">"commitments"</span>: {
    <span class="rk">"OD"</span>: {
      <span class="rk">"NEOCLOUD"</span>: {
        <span class="rk">"1x"</span>: { <span class="rk">"price_usd"</span>: <span class="rn">2.89</span>, <span class="rk">"status"</span>: <span class="rs">"ok"</span>, <span class="rk">"num_providers"</span>: <span class="rn">7</span>, <span class="rc">/* … */</span> },
        <span class="rk">"8x"</span>: { <span class="rk">"price_usd"</span>: <span class="rn">22.40</span>, <span class="rk">"status"</span>: <span class="rs">"ok"</span>, <span class="rk">"num_providers"</span>: <span class="rn">5</span>, <span class="rc">/* … */</span> }
      }
    }
  }
  <span class="rc">// 3 commitments × 3 tiers × 4 subshapes = 36 cells max</span>
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/prices/matrix/H100-SXM"</span>`,
                      `resp <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/prices/matrix/H100-SXM"</span>)\nmatrix <span class="p">=</span> resp.<span class="p">json</span>()[<span class="s">"commitments"</span>]`,
                      `<span class="k">const</span> r <span class="p">=</span> <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/prices/matrix/H100-SXM"</span>);\n<span class="k">const</span> { commitments } <span class="p">=</span> <span class="k">await</span> r.<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── PROVIDERS ──────────────────────────────────────── */}
          <section id="providers" className={styles.section}>
            <h2 className={styles.sectionTitle}>Reference Data</h2>

            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/providers</span>
                <span className={styles.endpointDesc}>Registry of all 21 tracked providers</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <p style={{ fontSize: 13, color: "var(--ink-3)", fontStyle: "italic" }}>No parameters.</p>
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"count"</span>: <span class="rn">21</span>,
  <span class="rk">"providers"</span>: [
    {
      <span class="rk">"provider_id"</span>:  <span class="rs">"coreweave"</span>,
      <span class="rk">"name"</span>:          <span class="rs">"CoreWeave"</span>,
      <span class="rk">"category"</span>:      <span class="rs">"retail"</span>,    <span class="rc">// retail | marketplace | depin</span>
      <span class="rk">"access_class"</span>:  <span class="rs">"C"</span>,         <span class="rc">// A | B | C | D</span>
      <span class="rk">"auth_mode"</span>:     <span class="rs">"none"</span>,
      <span class="rk">"refresh_tier"</span>:  <span class="rs">"6h"</span>,
      <span class="rk">"is_active"</span>:     <span class="rb">true</span>,
      <span class="rk">"last_seen"</span>:     <span class="rs">"2026-04-19T11:58:22Z"</span>
    }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/providers"</span>`,
                      `providers <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/providers"</span>).<span class="p">json</span>()[<span class="s">"providers"</span>]`,
                      `<span class="k">const</span> { providers } <span class="p">=</span> <span class="k">await</span> (<span class="k">await</span> fetch(<span class="s">"${BASE}/v1/providers"</span>)).<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── METHODOLOGY ────────────────────────────────────── */}
          <section id="methodology" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/methodology</span>
                <span className={styles.endpointDesc}>Full 13-component index methodology specification</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <p style={{ fontSize: 13, color: "var(--ink-3)", fontStyle: "italic" }}>No parameters. Response is cached for 1 hour at CDN level.</p>
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"methodology_version"</span>: <span class="rs">"4.0.0"</span>,
  <span class="rk">"last_updated"</span>:        <span class="rs">"2026-04-18"</span>,
  <span class="rk">"components"</span>: [
    { <span class="rk">"title"</span>: <span class="rs">"Provider Inclusion Criteria"</span>, <span class="rk">"content"</span>: <span class="rs">"…"</span> },
    { <span class="rk">"title"</span>: <span class="rs">"Unit Normalization"</span>,           <span class="rk">"content"</span>: <span class="rs">"…"</span> },
    <span class="rc">// 13 components total</span>
  ],
  <span class="rk">"adr_references"</span>: [<span class="rs">"ADR-001"</span>, <span class="rs">"ADR-004"</span>]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/methodology"</span>`,
                      `spec <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/methodology"</span>).<span class="p">json</span>()`,
                      `<span class="k">const</span> spec <span class="p">=</span> <span class="k">await</span> (<span class="k">await</span> fetch(<span class="s">"${BASE}/v1/methodology"</span>)).<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── HEALTH ─────────────────────────────────────────── */}
          <section id="health" className={styles.section}>
            <h2 className={styles.sectionTitle}>System</h2>

            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/health</span>
                <span className={styles.endpointDesc}>Live system health and per-provider status</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <p style={{ fontSize: 13, color: "var(--ink-3)", fontStyle: "italic" }}>No parameters. Always returns fresh data — not cached.</p>
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"status"</span>:                  <span class="rs">"healthy"</span>,   <span class="rc">// healthy | degraded | unhealthy</span>
  <span class="rk">"uptime_seconds"</span>:          <span class="rn">86400</span>,
  <span class="rk">"last_index_computation"</span>: <span class="rs">"2026-04-19T11:59:02Z"</span>,
  <span class="rk">"providers"</span>: [
    {
      <span class="rk">"provider_id"</span>:          <span class="rs">"coreweave"</span>,
      <span class="rk">"last_run_at"</span>:          <span class="rs">"2026-04-19T11:58:22Z"</span>,
      <span class="rk">"last_status"</span>:          <span class="rs">"success"</span>,
      <span class="rk">"observations_last_run"</span>: <span class="rn">34</span>
    }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/health"</span>`,
                      `health <span class="p">=</span> httpx.<span class="p">get</span>(<span class="s">"${BASE}/v1/health"</span>).<span class="p">json</span>()`,
                      `<span class="k">const</span> health <span class="p">=</span> <span class="k">await</span> (<span class="k">await</span> fetch(<span class="s">"${BASE}/v1/health"</span>)).<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── API KEYS ───────────────────────────────────────── */}
          <section id="keys-create" className={styles.section}>
            <h2 className={styles.sectionTitle}>API Keys</h2>
            <p className={styles.sectionLede}>
              Key management endpoints require a valid Supabase JWT in the <code>Authorization: Bearer &#123;token&#125;</code> header.
              Keys are returned in full only once at creation — store them securely.
            </p>

            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="POST" />
                <span className={styles.endpointPath}>/v1/keys</span>
                <span className={styles.endpointDesc}>Create a new API key</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Request Headers</div>
                  <ParamTable params={[
                    { name: "Authorization", type: "string", required: true, description: "Bearer {supabase_jwt}" },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="201 · application/json"
                    code={`{
  <span class="rk">"id"</span>:         <span class="rn">42</span>,
  <span class="rk">"key"</span>:        <span class="rs">"gpo_a1b2c3d4e5f6..."</span>,  <span class="rc">// full key — returned ONCE</span>
  <span class="rk">"key_prefix"</span>: <span class="rs">"gpo_a1b2c3d4..."</span>,
  <span class="rk">"plan"</span>:       <span class="rs">"free"</span>,
  <span class="rk">"created_at"</span>: <span class="rs">"2026-04-19T12:00:00Z"</span>
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> -X POST <span class="s">"${BASE}/v1/keys"</span> \\\n  -H <span class="s">"Authorization: Bearer $JWT"</span>`,
                      `resp <span class="p">=</span> httpx.<span class="p">post</span>(\n    <span class="s">"${BASE}/v1/keys"</span>,\n    headers<span class="p">=</span>{<span class="s">"Authorization"</span>: <span class="s">f"Bearer {jwt}"</span>},\n)\nkey <span class="p">=</span> resp.<span class="p">json</span>()[<span class="s">"key"</span>]`,
                      `<span class="k">const</span> r <span class="p">=</span> <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/keys"</span>, {\n  method: <span class="s">"POST"</span>,\n  headers: { Authorization: <span class="s">\`Bearer \${jwt}\`</span> },\n});\n<span class="k">const</span> { key } <span class="p">=</span> <span class="k">await</span> r.<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          <section id="keys-list" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/keys</span>
                <span className={styles.endpointDesc}>List your API keys (prefix only, never full key)</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"plan"</span>:     <span class="rs">"free"</span>,
  <span class="rk">"max_keys"</span>: <span class="rn">3</span>,
  <span class="rk">"keys"</span>: [
    {
      <span class="rk">"id"</span>:           <span class="rn">42</span>,
      <span class="rk">"key_prefix"</span>:  <span class="rs">"gpo_a1b2c3d4..."</span>,
      <span class="rk">"plan"</span>:         <span class="rs">"free"</span>,
      <span class="rk">"name"</span>:         <span class="rb">null</span>,
      <span class="rk">"created_at"</span>:  <span class="rs">"2026-04-19T12:00:00Z"</span>,
      <span class="rk">"revoked_at"</span>:  <span class="rb">null</span>,
      <span class="rk">"last_used_at"</span>: <span class="rs">"2026-04-19T11:55:10Z"</span>
    }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/keys"</span> -H <span class="s">"Authorization: Bearer $JWT"</span>`,
                      `keys <span class="p">=</span> httpx.<span class="p">get</span>(\n    <span class="s">"${BASE}/v1/keys"</span>,\n    headers<span class="p">=</span>{<span class="s">"Authorization"</span>: <span class="s">f"Bearer {jwt}"</span>},\n).<span class="p">json</span>()`,
                      `<span class="k">const</span> { keys } <span class="p">=</span> <span class="k">await</span> (<span class="k">await</span> fetch(<span class="s">"${BASE}/v1/keys"</span>, {\n  headers: { Authorization: <span class="s">\`Bearer \${jwt}\`</span> }\n})).<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          <section id="keys-revoke" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="DELETE" />
                <span className={styles.endpointPath}>/v1/keys/&#123;key_id&#125;</span>
                <span className={styles.endpointDesc}>Revoke an API key (soft-delete)</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Path Parameters</div>
                  <ParamTable params={[
                    { name: "key_id", type: "integer", required: true, description: "Numeric ID from the keys list" },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{ <span class="rk">"detail"</span>: <span class="rs">"Key revoked successfully"</span> }`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> -X DELETE <span class="s">"${BASE}/v1/keys/42"</span> \\\n  -H <span class="s">"Authorization: Bearer $JWT"</span>`,
                      `httpx.<span class="p">delete</span>(\n    <span class="s">"${BASE}/v1/keys/42"</span>,\n    headers<span class="p">=</span>{<span class="s">"Authorization"</span>: <span class="s">f"Bearer {jwt}"</span>},\n)`,
                      `<span class="k">await</span> fetch(<span class="s">"${BASE}/v1/keys/42"</span>, {\n  method: <span class="s">"DELETE"</span>,\n  headers: { Authorization: <span class="s">\`Bearer \${jwt}\`</span> },\n});`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── USAGE ──────────────────────────────────────────── */}
          <section id="usage-summary" className={styles.section}>
            <h2 className={styles.sectionTitle}>Usage</h2>
            <p className={styles.sectionLede}>
              Track your API consumption. All usage endpoints require a valid Supabase JWT.
            </p>

            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/usage/summary</span>
                <span className={styles.endpointDesc}>Today's usage against your plan quota</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"today_count"</span>: <span class="rn">847</span>,
  <span class="rk">"daily_limit"</span>: <span class="rn">10000</span>,
  <span class="rk">"plan"</span>:        <span class="rs">"free"</span>,
  <span class="rk">"reset_at"</span>:    <span class="rs">"2026-04-20T00:00:00Z"</span>,
  <span class="rk">"per_key"</span>: [
    {
      <span class="rk">"key_id"</span>:      <span class="rn">42</span>,
      <span class="rk">"key_prefix"</span>: <span class="rs">"gpo_a1b2c3d4..."</span>,
      <span class="rk">"today_count"</span>: <span class="rn">847</span>,
      <span class="rk">"total_count"</span>: <span class="rn">12843</span>
    }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/usage/summary"</span> -H <span class="s">"Authorization: Bearer $JWT"</span>`,
                      `summary <span class="p">=</span> httpx.<span class="p">get</span>(\n    <span class="s">"${BASE}/v1/usage/summary"</span>,\n    headers<span class="p">=</span>{<span class="s">"Authorization"</span>: <span class="s">f"Bearer {jwt}"</span>},\n).<span class="p">json</span>()`,
                      `<span class="k">const</span> summary <span class="p">=</span> <span class="k">await</span> (\n  <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/usage/summary"</span>, {\n    headers: { Authorization: <span class="s">\`Bearer \${jwt}\`</span> }\n  })\n).<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          <section id="usage-daily" className={styles.section}>
            <div className={styles.endpointCard}>
              <div className={styles.endpointHead}>
                <Method m="GET" />
                <span className={styles.endpointPath}>/v1/usage/daily</span>
                <span className={styles.endpointDesc}>Daily request counts for charting (gap-free)</span>
              </div>
              <div className={styles.endpointBody}>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Parameters</div>
                  <ParamTable params={[
                    { name: "days", type: "integer", description: "1–90 (default: 30). Zero-filled for days with no requests." },
                  ]} />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Response</div>
                  <ResponseBlock
                    label="200 · application/json"
                    code={`{
  <span class="rk">"days"</span>:   <span class="rn">30</span>,
  <span class="rk">"points"</span>: [
    { <span class="rk">"date"</span>: <span class="rs">"2026-04-19"</span>, <span class="rk">"count"</span>: <span class="rn">847</span> },
    { <span class="rk">"date"</span>: <span class="rs">"2026-04-18"</span>, <span class="rk">"count"</span>: <span class="rn">1203</span> }
  ]
}`}
                  />
                </div>
                <div className={styles.endpointSection}>
                  <div className={styles.endpointSectionLabel}>Example</div>
                  <CodeSwitcher
                    tabs={makeTabs(
                      `<span class="k">curl</span> <span class="s">"${BASE}/v1/usage/daily?days=30"</span> -H <span class="s">"Authorization: Bearer $JWT"</span>`,
                      `daily <span class="p">=</span> httpx.<span class="p">get</span>(\n    <span class="s">"${BASE}/v1/usage/daily"</span>,\n    params<span class="p">=</span>{<span class="s">"days"</span>: <span class="n">30</span>},\n    headers<span class="p">=</span>{<span class="s">"Authorization"</span>: <span class="s">f"Bearer {jwt}"</span>},\n).<span class="p">json</span>()`,
                      `<span class="k">const</span> { points } <span class="p">=</span> <span class="k">await</span> (\n  <span class="k">await</span> fetch(<span class="s">"${BASE}/v1/usage/daily?days=30"</span>, {\n    headers: { Authorization: <span class="s">\`Bearer \${jwt}\`</span> }\n  })\n).<span class="p">json</span>();`
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── ERRORS ─────────────────────────────────────────── */}
          <section id="errors" className={styles.section}>
            <h2 className={styles.sectionTitle}>Errors</h2>
            <p className={styles.sectionLede}>
              All errors return a JSON body with a <code>detail</code> field.
              HTTP status codes follow standard semantics.
            </p>

            <div className={styles.tableWrap} style={{ marginBottom: 20 }}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Meaning</th>
                    <th>Common cause</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status2xx}`}>200</span></td>
                    <td>OK</td>
                    <td>Success</td>
                  </tr>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status2xx}`}>201</span></td>
                    <td>Created</td>
                    <td>Resource created (e.g. new API key)</td>
                  </tr>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status4xx}`}>400</span></td>
                    <td>Bad Request</td>
                    <td>Invalid parameter value (e.g. unknown tier)</td>
                  </tr>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status4xx}`}>401</span></td>
                    <td>Unauthorized</td>
                    <td>Missing or invalid JWT / API key</td>
                  </tr>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status4xx}`}>403</span></td>
                    <td>Forbidden</td>
                    <td>Key revoked or plan limit exceeded</td>
                  </tr>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status4xx}`}>429</span></td>
                    <td>Too Many Requests</td>
                    <td>Rate limit hit — check <code>X-RateLimit-Reset</code> header</td>
                  </tr>
                  <tr>
                    <td><span className={`${styles.statusCode} ${styles.status5xx}`}>500</span></td>
                    <td>Internal Error</td>
                    <td>Transient — retry with exponential backoff</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ResponseBlock
              label="Error shape"
              code={`{ <span class="rk">"detail"</span>: <span class="rs">"Invalid tier. Must be one of: HYPERSCALER, NEOCLOUD, MARKETPLACE"</span> }`}
            />
          </section>

          {/* ── FOOTER CTA ─────────────────────────────────────── */}
          <div className={styles.ctaFoot}>
            <h3>Ready to build? <em>Get your key.</em></h3>
            <p>Free tier includes 10,000 requests/day. No credit card required.</p>
            <div className={styles.ctaActions}>
              <Link href="/pricing" className={`${styles.btn} ${styles.btnPrimary}`}>
                Get API key <span className={styles.arrow}>→</span>
              </Link>
              <a href="https://dashboard.gpuoracle.io" className={`${styles.btn} ${styles.btnGhost}`}>
                Open Dashboard
              </a>
            </div>
          </div>

        </main>
      </div>

      <Footer />
    </>
  );
}
