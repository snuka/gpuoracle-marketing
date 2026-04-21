import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  CarbonQuadrantChart,
  DatacenterDemandChart,
  FeaturedChart,
  FlopBubblesChart,
  HyperscalerMarkupChart,
  InferenceCurveChart,
  PueSankeyChart,
  RackDensityChart,
  RegionalKwhChart,
  SpotVsOnDemandChart,
  TcoStackChart,
} from "./charts";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Research",
  description:
    "GPU Oracle Research — data-driven essays on GPU economics. One chart, one finding, one link to the underlying data, every Thursday.",
};

const FEATURED = {
  slug: "watt-unit-of-compute",
  number: "#148",
  category: "POWER",
  kind: "Feature",
  date: "Apr 17 · 2026",
  readTime: "12 min read",
  title: (
    <>
      The watt has become the <em>unit of compute.</em>
    </>
  ),
  dek: "Industrial electricity prices have risen 34% across OECD countries since 2019, with a 62% YoY jump during the 2022 crisis. For GPU clusters running at 8–12 kW per rack, every cent on the kWh ripples into the hourly rate you see on this site. Here's what the last six years of power data tell us — and why the curve is about to get steeper.",
  author: "Elena Park",
  affiliation: "Oracle Research",
  meta: "41 sources · 18 countries",
};

interface Card {
  id: string;
  num: string;
  tag: string;
  date: string;
  title: React.ReactNode;
  dek: string;
  author: string;
  readTime: string;
  chart: React.ReactElement;
}

const CARDS: Card[] = [
  {
    id: "card-1",
    num: "#147",
    tag: "INFERENCE",
    date: "Apr 14 · 2026",
    title: (
      <>
        Why inference cost is falling <em>faster than Moore&apos;s Law</em>
      </>
    ),
    dek: "Per-million-token pricing has compressed 87% in five years — a rate no hardware cycle alone can explain. We trace the drop to three overlapping effects: kernel efficiency, speculative decoding, and the glut of mid-tier silicon.",
    author: "Ravi Menon",
    readTime: "9 min",
    chart: <InferenceCurveChart />,
  },
  {
    id: "card-2",
    num: "#146",
    tag: "TCO",
    date: "Apr 10 · 2026",
    title: (
      <>
        The five costs inside a single <em>GPU-hour</em>
      </>
    ),
    dek: "Sticker price is a third of the story. We decompose a 36-month 8×H100 lease into silicon, power, cooling, network, and operations — then reconstruct the effective $/hour you'd need to charge to break even.",
    author: "Marcus Weld",
    readTime: "11 min",
    chart: <TcoStackChart />,
  },
  {
    id: "card-3",
    num: "#145",
    tag: "REGIONS",
    date: "Apr 03 · 2026",
    title: (
      <>
        A 5.5× spread: <em>where</em> your inference runs matters
      </>
    ),
    dek: "From Reykjavik's $0.042 to London's $0.229, industrial electricity varies by a factor of five across the regions operators actually choose. We map 41 datacenter grids — and find that latency constraints can cost you more than silicon does.",
    author: "Sofia Keller",
    readTime: "8 min",
    chart: <RegionalKwhChart />,
  },
  {
    id: "card-4",
    num: "#144",
    tag: "DATACENTERS",
    date: "Mar 27 · 2026",
    title: (
      <>
        Datacenter demand is set to <em>double</em> by 2030
      </>
    ),
    dek: "Global data-center electricity consumption has grown 4% annually for a decade. The 2024–2030 projection: 22% CAGR, reaching nearly 1,000 TWh. We cross-reference IEA, BloombergNEF, and local utility filings to pressure-test the claim.",
    author: "Jamal Ochieng",
    readTime: "13 min",
    chart: <DatacenterDemandChart />,
  },
  {
    id: "card-5",
    num: "#143",
    tag: "MARKETS",
    date: "Mar 21 · 2026",
    title: (
      <>
        Spot is cheaper. <em>And riskier</em> than you think.
      </>
    ),
    dek: "Spot H100 prices average 48% below on-demand, but the headline number hides the tail. We measured 30 days of preemption events across six providers — and found the true effective cost varies 3× depending on your checkpoint cadence.",
    author: "Yuna Cho",
    readTime: "10 min",
    chart: <SpotVsOnDemandChart />,
  },
  {
    id: "card-6",
    num: "#142",
    tag: "MARKETS",
    date: "Mar 14 · 2026",
    title: (
      <>
        The hyperscaler premium, <em>measured</em>
      </>
    ),
    dek: "Same silicon, same watts, different invoice. We reconstructed bare-metal cost for an H100 hour across six cloud providers — and found markups ranging from 78% to 347% above the underlying hardware economics.",
    author: "Marcus Weld",
    readTime: "7 min",
    chart: <HyperscalerMarkupChart />,
  },
  {
    id: "card-7",
    num: "#141",
    tag: "COOLING",
    date: "Mar 08 · 2026",
    title: (
      <>
        PUE 1.15 or 1.55: the <em>silent 34%</em>
      </>
    ),
    dek: "Power Usage Effectiveness looks like a facilities metric — until you realize it's a direct multiplier on the hourly price you pay. We compare 28 colocation facilities and explain why cooling is quietly the second-biggest line item on your bill.",
    author: "Ines Havel",
    readTime: "9 min",
    chart: <PueSankeyChart />,
  },
  {
    id: "card-8",
    num: "#140",
    tag: "SILICON",
    date: "Feb 28 · 2026",
    title: (
      <>
        Why $/FLOP keeps falling <em>generation over generation</em>
      </>
    ),
    dek: "A100 to B200 is four years of Nvidia and a 62% drop in cost-per-petaflop. We plot four generations by $/hour and FP8 throughput to show where the curve bends — and whether the 2027 cohort is likely to keep it going.",
    author: "Ravi Menon",
    readTime: "8 min",
    chart: <FlopBubblesChart />,
  },
  {
    id: "card-9",
    num: "#139",
    tag: "REGIONS",
    date: "Feb 19 · 2026",
    title: (
      <>
        The green quadrant: <em>where both</em> price and carbon are low
      </>
    ),
    dek: "Plotting 41 grids on $/kWh against gCO₂/kWh reveals a surprisingly empty top-left quadrant — and a clear bottom-left cluster: Iceland, Norway, Finland, Sweden. We look at what it takes to schedule there without frying your latency budget.",
    author: "Sofia Keller",
    readTime: "6 min",
    chart: <CarbonQuadrantChart />,
  },
  {
    id: "card-10",
    num: "#138",
    tag: "POWER",
    date: "Feb 12 · 2026",
    title: (
      <>
        The 800V shift: why <em>rack density</em> is outrunning the grid
      </>
    ),
    dek: "Eight kW racks became fourteen, then thirty, then sixty. The next generation targets 120. We examine what it takes to get 800V DC bus-bars and liquid cooling into the facilities that were never designed for them — and what that means for $/gpu·hr in 2027.",
    author: "Ines Havel",
    readTime: "11 min",
    chart: <RackDensityChart />,
  },
];

const CATEGORIES = [
  { slug: "all", label: "All", active: true },
  { slug: "power", label: "Power" },
  { slug: "silicon", label: "Silicon" },
  { slug: "markets", label: "Markets" },
  { slug: "tco", label: "TCO" },
  { slug: "regions", label: "Regions" },
  { slug: "cooling", label: "Cooling" },
  { slug: "inference", label: "Inference" },
  { slug: "datacenters", label: "Datacenters" },
];

const UPCOMING = [
  {
    n: "#148",
    text: (
      <>
        The 800V shift: why <em>rack density</em> is outrunning the grid.
      </>
    ),
  },
  {
    n: "#149",
    text: (
      <>
        Inference <em>burstiness</em>: measuring queue depth vs real provider
        prices.
      </>
    ),
  },
  {
    n: "#150",
    text: (
      <>
        Multi-region <em>arbitrage</em>: when latency economics beat proximity.
      </>
    ),
  },
  {
    n: "#151",
    text: (
      <>
        B200 vs MI300X: a <em>seven-workload</em> head-to-head.
      </>
    ),
  },
];

export default function BlogPage() {
  return (
    <>
      <Nav current="blog" />

      {/* MASTHEAD */}
      <section className={styles.mast}>
        <div className="wrap">
          <div className={styles.kicker}>
            <span className="rule" /> VOL. III · RESEARCH LOG
          </div>
          <h1 className={styles.mastTitle}>
            The cost of a <em>watt, a wafer,</em> and everything between.
          </h1>
          <p className={styles.mastLede}>
            Data-driven essays on GPU economics — how electricity, supply,
            topology, and cooling shape the real price of compute. Every
            figure traces back to the same pipeline that powers the Oracle
            index.
          </p>
          <div className={styles.mastMeta}>
            {[
              { k: "Published", v: "Weekly · Thursdays" },
              { k: "Editors", v: "Oracle Research" },
              { k: "Archive", v: "148 entries · since 2024" },
              { k: "Source data", v: "oracle-api v3.2" },
            ].map((kv) => (
              <div key={kv.k}>
                <div className="k">{kv.k}</div>
                <div className="v">{kv.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY BAR */}
      <div className={styles.cats}>
        <div className={`wrap ${styles.catsRow}`}>
          <span className="lbl">Sections</span>
          {CATEGORIES.map((c, i) => (
            <span key={c.slug} style={{ display: "contents" }}>
              <a href={`#${c.slug}`} className={c.active ? "active" : ""}>
                {c.label}
              </a>
              {i === 0 ? <span className="sep">·</span> : null}
            </span>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section className={styles.featured}>
        <div className="wrap">
          <div className={styles.featGrid}>
            <div className={styles.featArt}>
              <FeaturedChart />
            </div>
            <div>
              <div className={styles.featMeta}>
                <span className="tag">{FEATURED.category}</span>
                <span>{FEATURED.kind}</span>
                <span className="sep">·</span>
                <span>{FEATURED.date}</span>
                <span className="sep">·</span>
                <span>{FEATURED.readTime}</span>
              </div>
              <h2 className={styles.featTitle}>{FEATURED.title}</h2>
              <p className={styles.featDek}>{FEATURED.dek}</p>
              <div className={styles.featByline}>
                <span>
                  <b>{FEATURED.author}</b>
                </span>
                <span className="sep">·</span>
                <span>{FEATURED.affiliation}</span>
                <span className="sep">·</span>
                <span>{FEATURED.meta}</span>
              </div>
              <Link
                href={`/blog/${FEATURED.slug}`}
                className={styles.featCta}
              >
                Read the full analysis →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className={styles.articles}>
        <div className="wrap">
          <div className={styles.articlesHd}>
            <h2>
              The <em>archive.</em>
            </h2>
            <div className="count">10 OF 147 · SORTED BY DATE</div>
          </div>

          <div className={styles.grid}>
            {CARDS.map((card) => (
              <Link
                key={card.id}
                href={`/blog/${FEATURED.slug}`}
                className={styles.card}
              >
                <div className={styles.cardNum}>{card.num}</div>
                <div className={styles.cardArt}>{card.chart}</div>
                <div className={styles.cardMeta}>
                  <span className="tag">{card.tag}</span>
                  <span className="sep">·</span>
                  <span>{card.date}</span>
                </div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDek}>{card.dek}</p>
                <div className={styles.cardFoot}>
                  <span>
                    <b>{card.author}</b> · {card.readTime}
                  </span>
                  <span className={styles.cardRead}>Read →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.loadMore}>
            <button type="button" className={styles.btn}>
              Load older entries{" "}
              <span className={styles.btnArrow}>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* SUBSCRIBE */}
      <section className={styles.sub}>
        <div className="wrap">
          <div className={styles.subGrid}>
            <div>
              <h3>
                A letter, <em>every Thursday.</em>
              </h3>
              <p className={styles.subLede}>
                One chart, one finding, one link to the underlying data. No
                summaries of other people&apos;s research. No launch
                announcements. Just the week&apos;s most defensible number
                from the Oracle pipeline.
              </p>
              <NewsletterForm source="blog-index" cta="Subscribe" />
              <div className={styles.subMeta}>
                <span>14,208 READERS</span>
                <span>·</span>
                <span>43 ISSUES · 2026</span>
                <span>·</span>
                <span>OPT-OUT IN ONE CLICK</span>
              </div>
            </div>
            <div className={styles.subSide}>
              <div className={styles.subSideHd}>
                WHAT&apos;S COMING · APR–MAY
              </div>
              <div className={styles.subSideList}>
                {UPCOMING.map((u) => (
                  <div key={u.n} className={styles.subSideItem}>
                    <span className="n">{u.n}</span>
                    <span className="t">{u.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
