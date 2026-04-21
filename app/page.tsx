import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LiveTape } from "@/components/LiveTape";
import { fetchLivePrices } from "@/lib/prices";
import { SparklineChart } from "@/components/SparklineChart";
import { CodeSwitcher, type CodeTab } from "@/components/CodeSwitcher";
import { CopyButton } from "@/components/CopyButton";
import styles from "./page.module.css";

interface Sku {
  id: string;
  gpu: string;
  type: string;
  tag?: string;
  price: number;
  delta: number;
  sources: number;
  obs: number;
  conf: number;
  points: number[];
}

function generateSeries(base: number, n = 24, vol = 0.032): number[] {
  let seed = Math.floor(base * 1000);
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const arr: number[] = [base];
  for (let i = 1; i < n; i += 1) {
    const prev = arr[i - 1] ?? base;
    arr.push(prev * (1 + (rand() - 0.5) * vol));
  }
  arr[n - 1] = base;
  return arr;
}

const skus: Sku[] = [
  {
    id: "H100-SXM-OD",
    gpu: "H100 SXM",
    type: "On-Demand",
    tag: "FLAGSHIP",
    price: 2.84,
    delta: -2.31,
    sources: 19,
    obs: 874,
    conf: 0.94,
    points: generateSeries(2.84),
  },
  {
    id: "H200-SXM-OD",
    gpu: "H200 SXM",
    type: "On-Demand",
    tag: "NEW",
    price: 3.76,
    delta: 0.54,
    sources: 11,
    obs: 392,
    conf: 0.88,
    points: generateSeries(3.76),
  },
  {
    id: "B200-SXM-OD",
    gpu: "B200 SXM",
    type: "On-Demand",
    tag: "PREVIEW",
    price: 5.98,
    delta: 2.17,
    sources: 6,
    obs: 117,
    conf: 0.72,
    points: generateSeries(5.98),
  },
  {
    id: "A100-SXM-OD",
    gpu: "A100 SXM",
    type: "On-Demand",
    price: 1.62,
    delta: -1.12,
    sources: 21,
    obs: 1243,
    conf: 0.96,
    points: generateSeries(1.62),
  },
  {
    id: "H100-SXM-SPOT",
    gpu: "H100 SXM",
    type: "Spot",
    price: 1.42,
    delta: -4.08,
    sources: 8,
    obs: 288,
    conf: 0.81,
    points: generateSeries(1.42),
  },
  {
    id: "RTX4090-OD",
    gpu: "RTX 4090",
    type: "On-Demand",
    price: 0.39,
    delta: -0.78,
    sources: 14,
    obs: 2104,
    conf: 0.91,
    points: generateSeries(0.39),
  },
];

const heroSparkPoints = [
  2.91, 2.88, 2.92, 2.89, 2.95, 2.87, 2.84, 2.86, 2.83, 2.85, 2.82, 2.8, 2.83,
  2.81, 2.79, 2.82, 2.8, 2.83, 2.85, 2.81, 2.84, 2.86, 2.88, 2.85, 2.82, 2.84,
  2.86, 2.83, 2.81, 2.84,
];

const providers = [
  { name: "AWS", cls: "A" },
  { name: "GCP", cls: "A" },
  { name: "Azure", cls: "A" },
  { name: "CoreWeave", cls: "C" },
  { name: "Lambda", cls: "C" },
  { name: "RunPod", cls: "B" },
  { name: "Vast.ai", cls: "B" },
  { name: "TensorDock", cls: "B" },
  { name: "Together AI", cls: "C" },
  { name: "Hyperstack", cls: "C" },
  { name: "DataCrunch", cls: "C" },
  { name: "Genesis Cloud", cls: "C" },
  { name: "Nebius", cls: "C" },
  { name: "Crusoe", cls: "C" },
  { name: "Scaleway", cls: "C" },
  { name: "Vultr", cls: "C" },
  { name: "Latitude.sh", cls: "C" },
  { name: "OVHcloud", cls: "C" },
  { name: "Akash", cls: "B" },
  { name: "Nosana", cls: "B" },
  { name: "io.net", cls: "B" },
];

const codeTabs: CodeTab[] = [
  {
    key: "curl",
    label: "curl",
    raw: `# Current H100 SXM on-demand price
curl https://api.gpuoracle.io/v1/prices/current \\
  -H "Authorization: Bearer gpu_sk_live_..."

# → HTTP/1.1 200 OK
# → {"skus":[{"sku_id":"H100-SXM-OD",
# →  "price_usd":2.84,"confidence":0.94,
# →  "num_observations":874,"num_providers":19,
# →  "methodology_version":"3.0.0",
# →  "computed_at":"2026-04-18T13:00:00Z"}]}`,
    html: `<span class="c"># Current H100 SXM on-demand price</span>
<span class="k">curl</span> https://api.gpuoracle.io/v1/prices/current \\
  -H <span class="s">&quot;Authorization: Bearer gpu_sk_live_...&quot;</span>

<span class="c"># → HTTP/1.1 200 OK</span>
<span class="c"># → {&quot;skus&quot;:[{&quot;sku_id&quot;:&quot;H100-SXM-OD&quot;,</span>
<span class="c"># →  &quot;price_usd&quot;:2.84,&quot;confidence&quot;:0.94,</span>
<span class="c"># →  &quot;num_observations&quot;:874,&quot;num_providers&quot;:19,</span>
<span class="c"># →  &quot;methodology_version&quot;:&quot;3.0.0&quot;,</span>
<span class="c"># →  &quot;computed_at&quot;:&quot;2026-04-18T13:00:00Z&quot;}]}</span>`,
  },
  {
    key: "ts",
    label: "typescript",
    raw: `import { GPUOracle } from "@gpuoracle/sdk";

const oracle = new GPUOracle({
  apiKey: process.env.GPU_ORACLE_KEY
});

const { price_usd, confidence, num_sources } =
  await oracle.getIndex("H100-SXM-OD");

// → { price_usd: 2.84, confidence: 0.94, ... }`,
    html: `<span class="k">import</span> { GPUOracle } <span class="k">from</span> <span class="s">&quot;@gpuoracle/sdk&quot;</span>;

<span class="k">const</span> oracle = <span class="k">new</span> <span class="n">GPUOracle</span>({
  apiKey: process.env.<span class="p">GPU_ORACLE_KEY</span>
});

<span class="k">const</span> { price_usd, confidence, num_sources } =
  <span class="k">await</span> oracle.<span class="n">getIndex</span>(<span class="s">&quot;H100-SXM-OD&quot;</span>);

<span class="c">// → { price_usd: 2.84, confidence: 0.94, ... }</span>`,
  },
  {
    key: "py",
    label: "python",
    raw: `from gpuoracle import Client

client = Client(api_key=os.environ["GPU_ORACLE_KEY"])

index = client.get_index("H100-SXM-OD")
print(index.price_usd)   # 2.84
print(index.confidence)  # 0.94

# Pull the 874 underlying observations
obs = client.get_observations("H100-SXM-OD")`,
    html: `<span class="k">from</span> gpuoracle <span class="k">import</span> Client

client = <span class="n">Client</span>(api_key=os.environ[<span class="s">&quot;GPU_ORACLE_KEY&quot;</span>])

index = client.<span class="n">get_index</span>(<span class="s">&quot;H100-SXM-OD&quot;</span>)
<span class="n">print</span>(index.price_usd)   <span class="c"># 2.84</span>
<span class="n">print</span>(index.confidence)  <span class="c"># 0.94</span>

<span class="c"># Pull the 874 underlying observations</span>
obs = client.<span class="n">get_observations</span>(<span class="s">&quot;H100-SXM-OD&quot;</span>)`,
  },
  {
    key: "sol",
    label: "solidity",
    raw: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

interface IGPUOracle {
    function getLatestIndex(string calldata skuId)
        external view
        returns (uint256 price, uint256 ts);
}

contract Consumer {
    IGPUOracle oracle = IGPUOracle(0x9a7b…);
}`,
    html: `<span class="c">// SPDX-License-Identifier: MIT</span>
<span class="k">pragma</span> solidity ^<span class="n">0.8.26</span>;

<span class="k">interface</span> IGPUOracle {
    <span class="k">function</span> getLatestIndex(<span class="k">string</span> <span class="k">calldata</span> skuId)
        <span class="k">external</span> <span class="k">view</span>
        <span class="k">returns</span> (<span class="k">uint256</span> price, <span class="k">uint256</span> ts);
}

<span class="k">contract</span> Consumer {
    IGPUOracle oracle = <span class="n">IGPUOracle</span>(<span class="n">0x9a7b…</span>);
}`,
  },
];

export default async function LandingPage() {
  const { ticks, stale } = await fetchLivePrices();

  return (
    <>
      <Nav />
      <LiveTape ticks={ticks} stale={stale} />

      {/* HERO */}
      <header className={styles.hero}>
        <div className="wrap">
          <div className={styles.heroGrid}>
            <div>
              <div className={styles.eyebrow}>
                <span className={styles.dot} /> METHODOLOGY v3.0.0 · LIVE
              </div>
              <h1 className={styles.headline}>
                The reference <em>rate</em> for GPU&nbsp;compute.
              </h1>
              <p className={styles.lede}>
                Trustworthy, auditable price indices for H100, H200, B200, A100
                and RTX 4090 — computed from 21 providers, evidence-hashed to
                source, published hourly on Solana and Base.
              </p>
              <div className={styles.heroActions}>
                <Link
                  href="/pricing"
                  className={`${styles.btn} ${styles.primary}`}
                >
                  Get an API key{" "}
                  <span className={styles.arrow}>→</span>
                </Link>
                <a href="#prices" className={`${styles.btn} ${styles.ghost}`}>
                  Check live prices
                </a>
                <a
                  href="#methodology"
                  className={`${styles.btn} ${styles.ghostMinimal}`}
                >
                  Read methodology{" "}
                  <span className={styles.arrow}>→</span>
                </a>
              </div>
              <div className={styles.heroMeta}>
                <div className={styles.kv}>
                  <div className="k">Providers</div>
                  <div className="v num">21</div>
                </div>
                <div className={styles.kv}>
                  <div className="k">Publishable SKUs</div>
                  <div className="v num">6</div>
                </div>
                <div className={styles.kv}>
                  <div className="k">Observations / day</div>
                  <div className="v num">~42,800</div>
                </div>
                <div className={styles.kv}>
                  <div className="k">Chains</div>
                  <div className="v">Solana · Base</div>
                </div>
              </div>
            </div>

            {/* LIVE INDEX CARD */}
            <div className={styles.heroPanel}>
              <span className={styles.heroPanelSide}>
                H100-SXM-OD · usd/gpu/hr
              </span>
              <div className={styles.panelHead}>
                <div className={styles.panelTitle}>
                  <span className={styles.live} /> H100 SXM · On-Demand
                </div>
                <div className={styles.panelTs}>UPD 14:22:04Z</div>
              </div>
              <div className={styles.panelMain}>
                <div className={`${styles.panelPrice} num`}>$2.84</div>
                <div className={styles.panelUnit}>/gpu/hr</div>
              </div>
              <div className={styles.panelDelta}>
                <span style={{ color: "var(--amber)" }}>↓ 2.31%</span>
                <span style={{ color: "var(--ink-3)" }}>· 7d</span>
              </div>
              <div className={styles.panelSub}>
                Weighted median · IQR-trimmed · 7-component confidence
              </div>

              <div className={styles.spark}>
                <SparklineChart
                  points={heroSparkPoints}
                  viewBoxWidth={400}
                  viewBoxHeight={72}
                  stroke="var(--amber)"
                  fillOpacity={0.22}
                />
              </div>

              <div className={styles.panelGrid}>
                <div className={styles.panelTier}>
                  <div className={styles.tl}>Hyperscaler</div>
                  <div className={`${styles.tp} num`}>$4.12</div>
                  <div className={styles.tm}>6 sources</div>
                </div>
                <div className={styles.panelTier}>
                  <div className={styles.tl}>Neocloud</div>
                  <div className={`${styles.tp} num`}>$2.48</div>
                  <div className={styles.tm}>9 sources</div>
                </div>
                <div className={styles.panelTier}>
                  <div className={styles.tl}>Marketplace</div>
                  <div className={`${styles.tp} num`}>$1.94</div>
                  <div className={styles.tm}>4 sources</div>
                </div>
              </div>

              <div className={styles.panelFoot}>
                <span>
                  confidence <strong>0.94</strong>
                </span>
                <span>874 observations · 19 sources</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PRICE GRID */}
      <section
        id="prices"
        className={styles.sectionPad}
        style={{ paddingTop: 40 }}
      >
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div className={styles.sectionNum}>
              <span className="n">01</span>LIVE INDICES
            </div>
            <div>
              <h2 className={styles.sectionTitle}>
                Six publishable indices, <em>every one defensible.</em>
              </h2>
              <p className={styles.sectionSub}>
                Each price below is a weighted median of comparable offers from
                verified providers. Clicking through to any SKU reveals the raw
                contributing observations, evidence hashes, and methodology
                version used.
              </p>
            </div>
          </div>

          <div className={styles.priceGrid}>
            {skus.map((s) => {
              const up = s.delta >= 0;
              const stroke = up ? "var(--green)" : "var(--amber)";
              return (
                <div key={s.id} className={styles.sku}>
                  <div className={styles.skuHead}>
                    <div>
                      <div className={styles.skuName}>{s.gpu}</div>
                      <div className={styles.skuType}>{s.type}</div>
                    </div>
                    {s.tag ? (
                      <div className={styles.skuTag}>{s.tag}</div>
                    ) : null}
                  </div>
                  <div className={styles.skuPrice}>
                    <span className={`p num`}>${s.price.toFixed(2)}</span>
                    <span className="u">/gpu/hr</span>
                  </div>
                  <div
                    className={`${styles.skuDelta} ${up ? styles.up : styles.dn}`}
                  >
                    {up ? "▲" : "▼"} {Math.abs(s.delta).toFixed(2)}% · 7d
                  </div>
                  <SparklineChart
                    className={styles.skuSpark}
                    points={s.points}
                    viewBoxWidth={300}
                    viewBoxHeight={38}
                    stroke={stroke}
                  />
                  <div className={styles.skuSources}>
                    <span>{s.sources} sources</span>
                    <span className={styles.sourceDot}>·</span>
                    <span>{s.obs} obs</span>
                    <span className={styles.sourceDot}>·</span>
                    <span>conf {s.conf.toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className={styles.sectionPad} style={{ padding: "32px 0 112px" }}>
        <div className="wrap">
          <div className={styles.pillars}>
            <div className={styles.pillar}>
              <div className={styles.pillarNum}>[01]</div>
              <div className={`${styles.pillarMetric} num`}>
                21<span className="sm"> adapters</span>
              </div>
              <div className={styles.pillarLabel}>Collect broadly</div>
              <div className={styles.pillarDesc}>
                Hyperscalers, neoclouds, GPU marketplaces, and decentralized
                compute networks — all ingested under a single provider adapter
                contract.
              </div>
            </div>
            <div className={styles.pillar}>
              <div className={styles.pillarNum}>[02]</div>
              <div className={`${styles.pillarMetric} num`}>
                6<span className="sm"> SKUs</span>
              </div>
              <div className={styles.pillarLabel}>Publish narrowly</div>
              <div className={styles.pillarDesc}>
                Observations pass a 6-gate comparability check before entering
                any index. Non-equivalent products are stored, never mixed.
              </div>
            </div>
            <div className={styles.pillar}>
              <div className={styles.pillarNum}>[03]</div>
              <div className={`${styles.pillarMetric} num`}>
                100<span className="sm">%</span>
              </div>
              <div className={styles.pillarLabel}>Evidence-hashed</div>
              <div className={styles.pillarDesc}>
                Every observation links to its raw source payload, stored in
                cold storage and referenceable by cryptographic hash.
              </div>
            </div>
            <div className={styles.pillar}>
              <div className={styles.pillarNum}>[04]</div>
              <div className={`${styles.pillarMetric} num`}>
                2<span className="sm"> chains</span>
              </div>
              <div className={styles.pillarLabel}>On-chain publication</div>
              <div className={styles.pillarDesc}>
                Indices are pushed to Solana (Anchor program) and Base (Solidity
                contract) by a signed publisher wallet every hour.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section
        id="methodology"
        className={styles.sectionPad}
        style={{ paddingTop: 24 }}
      >
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div className={styles.sectionNum}>
              <span className="n">02</span>PIPELINE
            </div>
            <div>
              <h2 className={styles.sectionTitle}>
                From 21 sources to one number, <em>with receipts.</em>
              </h2>
              <p className={styles.sectionSub}>
                Every published index traces back through the same deterministic
                pipeline. Non-comparable observations are visibly dropped;
                survivors carry their evidence with them.
              </p>
            </div>
          </div>

          <div className={styles.pipeWrap}>
            <div className={styles.pipeSteps}>
              {/* STEP 01 · GATHER */}
              <div className={styles.pipeStep}>
                <div className={styles.psText}>
                  <div className={styles.psNum}>
                    <b>Step 01</b>
                    <span className={styles.ln}></span>
                    <span>Gather</span>
                  </div>
                  <h3 className={styles.psH}>
                    Every provider, <em>one unit.</em>
                  </h3>
                  <p className={styles.psDesc}>
                    Twenty-one adapters pull catalog and marketplace offers on
                    5m–6h schedules. Each offer is converted to a canonical{" "}
                    <span className="mono">USD / GPU / hour</span>. The original
                    unit and FX rate are preserved alongside for audit.
                  </p>
                  <div className={styles.psMeta}>
                    <span>
                      <b>21</b> adapters
                    </span>
                    <span>
                      <b>~1.8k</b> obs/hr
                    </span>
                  </div>
                </div>
                <div className={styles.psVis}>
                  <GatherIllustration />
                </div>
              </div>

              {/* STEP 02 · FILTER */}
              <div className={styles.pipeStep}>
                <div className={styles.psText}>
                  <div className={styles.psNum}>
                    <b>Step 02</b>
                    <span className={styles.ln}></span>
                    <span>Filter</span>
                  </div>
                  <h3 className={styles.psH}>
                    Six checks. <em>All or nothing.</em>
                  </h3>
                  <p className={styles.psDesc}>
                    An offer only joins the index if it passes every check: GPU
                    class, tier, workload class, topology, unit, and source
                    attestation. Failures are kept on the record — visible, but
                    never averaged in.
                  </p>
                  <div className={styles.psMeta}>
                    <span>
                      <b>6</b> checks
                    </span>
                    <span>deterministic</span>
                    <span>replayable</span>
                  </div>
                </div>
                <div className={styles.psVis}>
                  <FilterIllustration />
                </div>
              </div>

              {/* STEP 03 · INDEX & PUBLISH */}
              <div className={styles.pipeStep}>
                <div className={styles.psText}>
                  <div className={styles.psNum}>
                    <b>Step 03</b>
                    <span className={styles.ln}></span>
                    <span>Index &amp; publish</span>
                  </div>
                  <h3 className={styles.psH}>
                    Weighted median, <em>signed &amp; sent.</em>
                  </h3>
                  <p className={styles.psDesc}>
                    Survivors are weighted by confidence, trimmed at the IQR,
                    and reduced to a single price. The result is signed{" "}
                    <span className="mono">ed25519</span> and broadcast to REST,
                    Solana, and Base with matching hashes on every channel.
                  </p>
                  <div className={styles.psMeta}>
                    <span>
                      median <b>$2.84</b>
                    </span>
                    <span>
                      conf <b>0.94</b>
                    </span>
                    <span>
                      tick <b>18,429</b>
                    </span>
                  </div>
                </div>
                <div className={styles.psVis}>
                  <PublishIllustration />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METHODOLOGY EVIDENCE */}
      <section className={styles.sectionPad} style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div className={styles.sectionNum}>
              <span className="n">03</span>EVIDENCE
            </div>
            <div>
              <h2 className={styles.sectionTitle}>
                Every number carries <em>its source.</em>
              </h2>
            </div>
          </div>

          <div className={styles.method}>
            <div className={styles.methodSide}>
              <h3>The comparability gate</h3>
              <p>
                Observations may only enter a publishable SKU if all six rules
                pass. An offer that fails any rule is stored and hashed — it
                just doesn't contaminate the index.
              </p>
              <div className={styles.methodRule}>
                <span className="rk">Rule 01 — GPU_MODEL</span>
                Model is explicit and exact. No ambiguous "A-series" or
                unlabelled chips.
              </div>
              <div className={styles.methodRule}>
                <span className="rk">Rule 02 — UNIT</span>
                Price converts to USD / GPU / hour without guesswork. No
                per-credit, per-render, per-minute.
              </div>
              <div className={styles.methodRule}>
                <span className="rk">Rule 03 — COMMERCIAL_CLASS</span>
                On-demand, spot, or reserved — matches the target index exactly.
              </div>
              <div className={styles.methodRule}>
                <span className="rk">Rule 04 — WORKLOAD_CLASS</span>
                Rental VM, bare-metal, cluster, marketplace listing — never
                mixed.
              </div>
              <div className={`${styles.methodRule} ${styles.active}`}>
                <span className="rk">Rule 05 — TOPOLOGY</span>
                Single GPU, 4x, 8x HGX. NVLink / NVSwitch explicit.
              </div>
              <div className={styles.methodRule}>
                <span className="rk">Rule 06 — SOURCE</span>
                Public or verifiable through a stable authenticated API response.
              </div>
            </div>

            <div>
              <div className={styles.evidence}>
                <div className={styles.evidenceHead}>
                  <span>observation_42819274.json</span>
                  <span className="dots">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
                {[
                  {
                    k: "provider",
                    v: (
                      <span className="ev">
                        <span className="q">"runpod"</span>
                      </span>
                    ),
                  },
                  {
                    k: "observed_at",
                    v: <span className="ev">2026-04-18T13:04:17.213Z</span>,
                  },
                  {
                    k: "source_url",
                    v: (
                      <span className={`ev ${styles.evHash}`}>
                        <span className="s">
                          https://api.runpod.io/graphql
                        </span>
                      </span>
                    ),
                  },
                  {
                    k: "gpu_model",
                    v: (
                      <span className="ev">
                        <span className="q">"H100"</span>
                      </span>
                    ),
                  },
                  {
                    k: "gpu_variant",
                    v: (
                      <span className="ev">
                        <span className="q">"SXM5"</span>{" "}
                        <span className="s">· 80GB HBM3</span>
                      </span>
                    ),
                  },
                  {
                    k: "topology",
                    v: <span className="ev">8× · NVSwitch 900GB/s</span>,
                  },
                  {
                    k: "workload_class",
                    v: (
                      <span className="ev">
                        <span className="q">"rental_vm"</span>
                      </span>
                    ),
                  },
                  {
                    k: "price_original",
                    v: (
                      <span className="ev">
                        $2.790000 <span className="s">/gpu/hour</span>
                      </span>
                    ),
                  },
                  {
                    k: "price_usd_per_gpu_hour",
                    v: (
                      <span className={`ev ${styles.amberText}`}>2.79</span>
                    ),
                  },
                  {
                    k: "confidence_raw",
                    v: <span className="ev">0.96</span>,
                  },
                  {
                    k: "evidence_hash",
                    v: (
                      <span className={`ev ${styles.evHash} ${styles.amberText}`}>
                        0x7f3ebc91a2f04d6b…c8ae
                      </span>
                    ),
                  },
                  {
                    k: "gate",
                    v: (
                      <span className={`ev ${styles.passLine}`}>
                        ✓ PASS — enters H100-SXM-OD
                      </span>
                    ),
                  },
                ].map((row) => (
                  <div key={row.k} className={styles.evidenceRow}>
                    <span className="ek">{row.k}</span>
                    {row.v}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ON-CHAIN */}
      <section
        id="onchain"
        className={styles.sectionPad}
        style={{ paddingTop: 24 }}
      >
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div className={styles.sectionNum}>
              <span className="n">04</span>ON-CHAIN
            </div>
            <div>
              <h2 className={styles.sectionTitle}>
                Readable by <em>your contract,</em> not someone else's.
              </h2>
              <p className={styles.sectionSub}>
                We own the oracle brand. Protocols integrate with us directly —
                no middleware, no re-publishing through Pyth or Chainlink. A
                single publisher wallet signs every update; multi-publisher
                consensus is a future product.
              </p>
            </div>
          </div>

          <div className={styles.chainGrid}>
            {/* SOLANA */}
            <div className={styles.chain}>
              <div className={styles.chainHead}>
                <div className={styles.chainLogo}>
                  <svg viewBox="0 0 24 24" fill="none">
                    <defs>
                      <linearGradient id="solg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#9945FF" />
                        <stop offset="100%" stopColor="#14F195" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M5 7h13l-2 2H5l2-2zm0 4h13l-2 2H5l2-2zm0 4h13l-2 2H5l2-2z"
                      fill="url(#solg)"
                    />
                  </svg>
                  Solana · Mainnet
                </div>
                <div className={styles.chainStatus}>
                  <span className="d" /> Healthy · 14m ago
                </div>
              </div>
              <div className={styles.chainAddr}>
                <span className={styles.chainAddrValue}>
                  GPUo1racLe9eXvN4m2QZ5aH8pQW3kf7Tb6dZv1Rn9xKj
                </span>
                <CopyButton
                  value="GPUo1racLe9eXvN4m2QZ5aH8pQW3kf7Tb6dZv1Rn9xKj"
                  className={styles.chainCopy}
                />
              </div>
              <div className={styles.chainStats}>
                <div className={styles.chainStat}>
                  <div className="sl">Program</div>
                  <div className="sv">Anchor 0.32</div>
                </div>
                <div className={styles.chainStat}>
                  <div className="sl">Feeds</div>
                  <div className="sv num">6</div>
                </div>
                <div className={styles.chainStat}>
                  <div className="sl">Updates</div>
                  <div className="sv num">4,218</div>
                </div>
              </div>
              <pre
                className={styles.chainCalls}
                dangerouslySetInnerHTML={{
                  __html: `<span class="s">// read the latest H100-SXM-OD price</span>
<span class="k">let</span> feed = PriceFeed::<span class="n">load</span>(<span class="s">"H100-SXM-OD"</span>);
<span class="k">let</span> price = feed.price_usd;  <span class="s">// 2_840_000 (micros)</span>
<span class="k">let</span> ts    = feed.computed_at;`,
                }}
              />
            </div>

            {/* BASE */}
            <div className={styles.chain}>
              <div className={styles.chainHead}>
                <div className={styles.chainLogo}>
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#0052FF" />
                    <path
                      d="M12 4.5a7.5 7.5 0 1 0 0 15c.5 0 .98-.05 1.44-.14V4.64A7.6 7.6 0 0 0 12 4.5z"
                      fill="#fff"
                    />
                  </svg>
                  Base · L2
                </div>
                <div className={styles.chainStatus}>
                  <span className="d" /> Healthy · 11m ago
                </div>
              </div>
              <div className={styles.chainAddr}>
                <span className={styles.chainAddrValue}>
                  0x9a7b3eF2c8dD41b6e5C0aE8f9B3d7C4a0E2f5B1c
                </span>
                <CopyButton
                  value="0x9a7b3eF2c8dD41b6e5C0aE8f9B3d7C4a0E2f5B1c"
                  className={styles.chainCopy}
                />
              </div>
              <div className={styles.chainStats}>
                <div className={styles.chainStat}>
                  <div className="sl">Contract</div>
                  <div className="sv">GPUOracle.sol</div>
                </div>
                <div className={styles.chainStat}>
                  <div className="sl">Feeds</div>
                  <div className="sv num">6</div>
                </div>
                <div className={styles.chainStat}>
                  <div className="sl">Updates</div>
                  <div className="sv num">4,176</div>
                </div>
              </div>
              <pre
                className={styles.chainCalls}
                dangerouslySetInnerHTML={{
                  __html: `<span class="s">// solidity ^0.8.26</span>
IGPUOracle oracle = IGPUOracle(<span class="n">0x9a7b…</span>);
(<span class="k">uint256</span> price, <span class="k">uint256</span> ts) =
  oracle.getLatestIndex(<span class="s">"H100-SXM-OD"</span>);`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROVIDERS STRIP */}
      <section className={styles.sectionPad} style={{ padding: "64px 0" }}>
        <div className="wrap">
          <div className={styles.providersHead}>— Ingesting from —</div>
          <div className={styles.providers}>
            {providers.map((p) => (
              <div key={p.name} className={styles.prov}>
                {p.name}
                <span className="class">CLASS {p.cls}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API */}
      <section id="api" className={styles.sectionPad} style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <div className={styles.sectionNum}>
              <span className="n">05</span>API
            </div>
            <div>
              <h2 className={styles.sectionTitle}>
                One request. <em>Every index.</em>
              </h2>
            </div>
          </div>

          <div className={styles.apiGrid}>
            <div className={styles.apiBody}>
              <h3>Built for builders.</h3>
              <p>
                A REST API that mirrors the dashboard — same numbers, same
                methodology, same evidence. 60-second cache TTL. Tiered rate
                limits. Signed responses on the paid tier.
              </p>
              <ul className={styles.apiFeatures}>
                <li>
                  <span className="ff">GET</span>
                  <div>
                    <strong>/v1/prices/current</strong> — all 6 indices, blended
                    + per-tier
                  </div>
                </li>
                <li>
                  <span className="ff">GET</span>
                  <div>
                    <strong>/v1/prices/history</strong> — point-in-time lookup,
                    30d window
                  </div>
                </li>
                <li>
                  <span className="ff">GET</span>
                  <div>
                    <strong>/v1/prices/tiered/:sku</strong> — hyperscaler /
                    neocloud / marketplace split
                  </div>
                </li>
                <li>
                  <span className="ff">GET</span>
                  <div>
                    <strong>/v1/providers/:sku</strong> — per-provider breakdown
                  </div>
                </li>
                <li>
                  <span className="ff">GET</span>
                  <div>
                    <strong>/v1/observations/:hash</strong> — pull the raw
                    evidence behind any datum
                  </div>
                </li>
                <li>
                  <span className="ff">GET</span>
                  <div>
                    <strong>/v1/methodology</strong> — versioned, diff-able,
                    openly-specified
                  </div>
                </li>
              </ul>
            </div>

            <CodeSwitcher tabs={codeTabs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="wrap">
          <h2>
            Price GPU compute like it's <em>an asset class.</em>
          </h2>
          <p>
            Public dashboard, developer API, on-chain feed — one methodology,
            every surface.
          </p>
          <div className={styles.ctaActions}>
            <Link
              href="/pricing"
              className={`${styles.btn} ${styles.primary}`}
            >
              Get API key <span className={styles.arrow}>→</span>
            </Link>
            <a
              href="https://dashboard.gpuoracle.io"
              className={`${styles.btn} ${styles.ghost}`}
            >
              Open the dashboard
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ILLUSTRATIONS — static SVGs per the chat transcript's final direction */

function GatherIllustration() {
  return (
    <svg
      className={styles.illus}
      viewBox="0 0 460 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text className="tHd" x="0" y="14">
        21 PROVIDERS
      </text>
      {[
        { y: 30, name: "aws", unit: "$22.32/inst·hr", xUnit: 60 },
        { y: 56, name: "gcp", unit: "$11.06/inst·hr", xUnit: 60 },
        { y: 82, name: "coreweave", unit: "$2.08/gpu·hr", xUnit: 78 },
        { y: 108, name: "runpod", unit: "$2.79/gpu·hr", xUnit: 60 },
        { y: 134, name: "vast.ai", unit: "$3.30/gpu·hr", xUnit: 60 },
        { y: 160, name: "akash", unit: "0.84 AKT/hr", xUnit: 60 },
        { y: 186, name: "render", unit: "1.2 RNDR/cr", xUnit: 60 },
      ].map((row) => (
        <g key={row.name} transform={`translate(0,${row.y})`}>
          <rect className="plate" x="0" y="0" width="158" height="22" rx="3" />
          <circle cx="10" cy="11" r="2.2" className="dInk" />
          <text className="tNum" x="18" y="14">
            {row.name}
          </text>
          <text className="tLabel" x={row.xUnit} y="14">
            {row.unit}
          </text>
        </g>
      ))}
      <text className="tLabel" x="0" y="222">
        +14 more
      </text>

      <g>
        <path
          className="stroke2"
          d="M 158 41  C 230 41, 280 120, 340 120"
        />
        <path
          className="stroke2"
          d="M 158 67  C 230 67, 280 120, 340 120"
        />
        <path className="amber" d="M 158 93  C 230 93, 280 120, 340 120" />
        <path
          className="amber"
          d="M 158 119 C 230 119, 280 120, 340 120"
        />
        <path
          className="amber"
          d="M 158 145 C 230 145, 280 120, 340 120"
        />
        <path
          className="stroke2"
          d="M 158 171 C 230 171, 280 120, 340 120"
        />
        <path
          className="stroke2"
          d="M 158 197 C 230 197, 280 120, 340 120"
        />
      </g>

      <g>
        <text className="tHd" x="340" y="14">
          CANONICAL
        </text>
        <rect
          className="plate2"
          x="340"
          y="92"
          width="120"
          height="56"
          rx="4"
        />
        <text className="tLabel" x="352" y="111">
          USD / GPU / HR
        </text>
        <text
          x="352"
          y="136"
          style={{ fontSize: 16, fill: "var(--amber)", fontWeight: 500 }}
        >
          $2.84
        </text>
        <text className="tLabel" x="340" y="164">
          fx @ 14:22 UTC
        </text>
        <text className="tLabel" x="340" y="178">
          unit preserved
        </text>
      </g>
    </svg>
  );
}

function FilterIllustration() {
  return (
    <svg
      className={styles.illus}
      viewBox="0 0 460 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text className="tHd" x="0" y="14">
        OFFER
      </text>
      {[
        { x: 160, label: "GPU" },
        { x: 200, label: "TIER" },
        { x: 240, label: "WKLD" },
        { x: 280, label: "TOPO" },
        { x: 320, label: "UNIT" },
        { x: 360, label: "SRC" },
      ].map((h) => (
        <text
          key={h.label}
          className="tHd"
          x={h.x}
          y="14"
          textAnchor="middle"
        >
          {h.label}
        </text>
      ))}
      <text className="tHd" x="450" y="14" textAnchor="end">
        RESULT
      </text>
      <line className="stroke2" x1="0" y1="24" x2="460" y2="24" />

      {/* row 1 · runpod all-pass */}
      <g transform="translate(0,38)">
        <circle cx="4" cy="12" r="2.2" className="dPass" />
        <text className="tNum" x="12" y="15">
          runpod · H100 80GB
        </text>
        {[160, 200, 240, 280, 320, 360].map((cx) => (
          <circle key={cx} cx={cx} cy="12" r="3" className="dPass" />
        ))}
        <text
          className="tNum"
          x="450"
          y="15"
          textAnchor="end"
          style={{ fill: "var(--amber)" }}
        >
          ACCEPT
        </text>
      </g>

      {/* row 2 · akash */}
      <g transform="translate(0,72)">
        <circle cx="4" cy="12" r="2.2" className="dFail" />
        <text
          className="tNum"
          x="12"
          y="15"
          style={{ fill: "var(--ink-3)" }}
        >
          akash · akt-lease
        </text>
        {[160, 200, 240, 280].map((cx) => (
          <circle key={cx} cx={cx} cy="12" r="3" className="dPass" />
        ))}
        <g transform="translate(320,12)">
          <line className="fail" x1="-3" y1="-3" x2="3" y2="3" />
          <line className="fail" x1="3" y1="-3" x2="-3" y2="3" />
        </g>
        <circle cx="360" cy="12" r="3" className="dPass" />
        <text
          className="tNum"
          x="450"
          y="15"
          textAnchor="end"
          style={{ fill: "var(--ink-3)" }}
        >
          DROP
        </text>
      </g>

      {/* row 3 · render */}
      <g transform="translate(0,106)">
        <circle cx="4" cy="12" r="2.2" className="dFail" />
        <text
          className="tNum"
          x="12"
          y="15"
          style={{ fill: "var(--ink-3)" }}
        >
          render · rndr-credit
        </text>
        <circle cx="160" cy="12" r="3" className="dPass" />
        <circle cx="200" cy="12" r="3" className="dPass" />
        <g transform="translate(240,12)">
          <line className="fail" x1="-3" y1="-3" x2="3" y2="3" />
          <line className="fail" x1="3" y1="-3" x2="-3" y2="3" />
        </g>
        <circle cx="280" cy="12" r="3" className="dPass" />
        <g transform="translate(320,12)">
          <line className="fail" x1="-3" y1="-3" x2="3" y2="3" />
          <line className="fail" x1="3" y1="-3" x2="-3" y2="3" />
        </g>
        <g transform="translate(360,12)">
          <line className="fail" x1="-3" y1="-3" x2="3" y2="3" />
          <line className="fail" x1="3" y1="-3" x2="-3" y2="3" />
        </g>
        <text
          className="tNum"
          x="450"
          y="15"
          textAnchor="end"
          style={{ fill: "var(--ink-3)" }}
        >
          DROP
        </text>
      </g>

      {/* row 4 · vast.ai all-pass */}
      <g transform="translate(0,140)">
        <circle cx="4" cy="12" r="2.2" className="dPass" />
        <text className="tNum" x="12" y="15">
          vast.ai · H100_SXM
        </text>
        {[160, 200, 240, 280, 320, 360].map((cx) => (
          <circle key={cx} cx={cx} cy="12" r="3" className="dPass" />
        ))}
        <text
          className="tNum"
          x="450"
          y="15"
          textAnchor="end"
          style={{ fill: "var(--amber)" }}
        >
          ACCEPT
        </text>
      </g>

      <line className="stroke2" x1="0" y1="180" x2="460" y2="180" />
      <g transform="translate(0,196)">
        <text className="tLabel" x="0" y="14">
          OF 1,812 OBSERVATIONS THIS HOUR
        </text>
        <text
          className="tNum"
          x="220"
          y="14"
          style={{ fill: "var(--amber)" }}
        >
          874 ACCEPTED
        </text>
        <text className="tNum" x="330" y="14">
          · 938 DROPPED
        </text>
      </g>
    </svg>
  );
}

function PublishIllustration() {
  return (
    <svg
      className={styles.illus}
      viewBox="0 0 460 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <text className="tHd" x="0" y="14">
          874 SURVIVORS
        </text>
        <line className="stroke2" x1="0" y1="140" x2="180" y2="140" />
        <text className="tLabel" x="0" y="156">
          $1.80
        </text>
        <text className="tLabel" x="156" y="156">
          $4.20
        </text>

        {[
          { x: 6, y: 118, w: 12, h: 22, mutedFill: true },
          { x: 24, y: 98, w: 12, h: 42 },
          { x: 42, y: 76, w: 12, h: 64 },
          { x: 60, y: 52, w: 12, h: 88 },
          { x: 78, y: 40, w: 12, h: 100 },
          { x: 96, y: 48, w: 12, h: 92 },
          { x: 114, y: 68, w: 12, h: 72 },
          { x: 132, y: 92, w: 12, h: 48 },
          { x: 150, y: 110, w: 12, h: 30 },
          { x: 168, y: 122, w: 12, h: 18, mutedFill: true },
        ].map((bar) => (
          <rect
            key={bar.x}
            className={bar.mutedFill ? "inkFill" : "amberFill"}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={bar.h}
            opacity={bar.mutedFill ? 0.45 : 1}
          />
        ))}

        <line
          className="amber"
          x1="24"
          y1="30"
          x2="162"
          y2="30"
          strokeDasharray="2 2"
        />
        <line className="amber" x1="24" y1="27" x2="24" y2="33" />
        <line className="amber" x1="162" y1="27" x2="162" y2="33" />
        <text
          className="tLabel"
          x="78"
          y="24"
          textAnchor="middle"
          style={{ fill: "var(--amber)" }}
        >
          IQR
        </text>

        <line
          className="amber"
          x1="84"
          y1="34"
          x2="84"
          y2="140"
          strokeWidth="1.5"
        />
        <polygon className="amberFill" points="80,34 88,34 84,40" />
        <text
          className="tNum"
          x="84"
          y="176"
          textAnchor="middle"
          style={{ fill: "var(--amber)" }}
        >
          median
        </text>
      </g>

      <path className="amber" d="M 180 80 C 210 80, 220 80, 240 80" />

      <g>
        <rect
          className="plate2"
          x="240"
          y="52"
          width="90"
          height="56"
          rx="4"
        />
        <text className="tLabel" x="252" y="70">
          INDEX · H100
        </text>
        <text
          x="252"
          y="96"
          style={{ fontSize: 18, fill: "var(--amber)", fontWeight: 500 }}
        >
          $2.84
        </text>
        <text className="tLabel" x="240" y="124">
          conf 0.94
        </text>
        <text className="tLabel" x="240" y="138">
          ed25519 signed
        </text>
      </g>

      <path
        className="stroke2"
        d="M 330 66  C 360 66, 380 52, 400 52"
      />
      <path
        className="stroke2"
        d="M 330 80  C 360 80, 380 88, 400 88"
      />
      <path
        className="stroke2"
        d="M 330 94  C 360 94, 380 124, 400 124"
      />

      <g>
        <text className="tHd" x="400" y="14">
          CHANNELS
        </text>
        {[
          { y: 44, name: "rest.api" },
          { y: 80, name: "solana" },
          { y: 116, name: "base.l2" },
        ].map((ch) => (
          <g key={ch.name} transform={`translate(400,${ch.y})`}>
            <rect
              className="plate"
              x="0"
              y="0"
              width="60"
              height="18"
              rx="2"
            />
            <text className="tNum" x="6" y="12">
              {ch.name}
            </text>
          </g>
        ))}
        <text className="tLabel" x="400" y="156">
          same hash
        </text>
        <text className="tLabel" x="400" y="170">
          across all 3
        </text>
      </g>

      <line className="stroke2" x1="0" y1="200" x2="460" y2="200" />
      <g transform="translate(0,218)">
        <text className="tLabel" x="0" y="4">
          METHOD v3.0.0
        </text>
        <text className="tLabel" x="110" y="4">
          · DETERMINISTIC
        </text>
        <text className="tLabel" x="230" y="4">
          · REPLAYABLE FROM OBS
        </text>
      </g>
    </svg>
  );
}
