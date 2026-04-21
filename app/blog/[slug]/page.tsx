import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ReadingProgress } from "@/components/ReadingProgress";
import { TableOfContents } from "@/components/TableOfContents";
import { CopyButton } from "@/components/CopyButton";
import {
  HeroChart,
  RegionalBarsChart,
  RelatedPueChart,
  RelatedSpreadChart,
  RelatedTwhChart,
  WaterfallChart,
} from "./charts";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: "watt-unit-of-compute" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== "watt-unit-of-compute") {
    return { title: "Article not found" };
  }
  return {
    title: "The watt has become the unit of compute",
    description:
      "Industrial electricity prices have risen 34% across OECD countries since 2019. For GPU clusters running at 8–12 kW per rack, every cent on the kWh ripples into the hourly rate.",
  };
}

const TOC = [
  { id: "s1", label: "The new unit economics", roman: "I" },
  { id: "s2", label: "How the watt travels", roman: "II" },
  { id: "s3", label: "Regional divergence", roman: "III" },
  { id: "s4", label: "Where the curve is going", roman: "IV" },
  { id: "s5", label: "What this means for buyers", roman: "V" },
  { id: "method", label: "Method & replay", roman: "★" },
  { id: "refs", label: "References", roman: "§" },
];

const REPLAY_CODE_RAW = `# Pull the weighted-median $/kWh series used in Fig 01
curl https://api.gpuoracle.com/v3/indices/power/kwh-weighted-median \\
     -H "X-Oracle-Key: $ORACLE_KEY" \\
     -d '{"window":"2019-01-01/2026-04-14","bucket":"annual"}'

# Verify against the signed on-chain feed
oracle-cli verify --chain solana \\
     --hash 0xa72f...3b8e \\
     --expected $0.141`;

const REPLAY_CODE_HTML = `<span class="cm"># Pull the weighted-median $/kWh series used in Fig 01</span>
<span class="kw">curl</span> https://api.gpuoracle.com/v3/indices/power/kwh-weighted-median \\
     -H <span class="str">&quot;X-Oracle-Key: $ORACLE_KEY&quot;</span> \\
     -d <span class="str">&apos;{&quot;window&quot;:&quot;2019-01-01/2026-04-14&quot;,&quot;bucket&quot;:&quot;annual&quot;}&apos;</span>

<span class="cm"># Verify against the signed on-chain feed</span>
<span class="kw">oracle-cli</span> verify --chain solana \\
     --hash <span class="num">0xa72f...3b8e</span> \\
     --expected <span class="num">$0.141</span>`;

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== "watt-unit-of-compute") {
    notFound();
  }

  return (
    <>
      <ReadingProgress />
      <Nav current="blog" />

      {/* BREADCRUMB + HEADER */}
      <section className={styles.wrap}>
        <div className={styles.crumb}>
          <Link href="/blog">Research</Link>
          <span className="sep">/</span>
          <Link href="/blog">Power</Link>
          <span className="sep">/</span>
          <span className="cur">Apr 17 · 2026</span>
        </div>

        <header className={styles.header}>
          <span className={styles.tag}>● Power · Analysis</span>
          <h1 className={styles.title}>
            The watt has become the <em>unit of compute.</em>
          </h1>
          <p className={styles.dek}>
            Industrial electricity prices have risen 34% across OECD countries
            since 2019. For GPU clusters running at 8–12 kW per rack, every
            cent on the kWh ripples into the hourly rate. Here&apos;s what the
            last six years of power data tell us — and why the curve is about
            to get steeper.
          </p>
          <div className={styles.meta}>
            <div className={styles.byline}>
              <div className={styles.avatar}>EP</div>
              <div className={styles.bylineText}>
                <span className={styles.bylineName}>Elena Park</span>
                <span className={styles.bylineAffil}>
                  Oracle Research · Editor-in-Chief
                </span>
              </div>
            </div>
            <div className={styles.metaSep} />
            <div className={styles.metaKv}>
              <span className={styles.metaK}>Published</span>
              <span className={styles.metaV}>Apr 17, 2026</span>
            </div>
            <div className={styles.metaSep} />
            <div className={styles.metaKv}>
              <span className={styles.metaK}>Read time</span>
              <span className={styles.metaV}>12 min · 2,840 words</span>
            </div>
            <div className={styles.metaSep} />
            <div className={styles.metaKv}>
              <span className={styles.metaK}>Series</span>
              <span className={styles.metaV}>Vol. III · №142</span>
            </div>
            <div className={styles.share}>
              <CopyButton
                value="https://gpuoracle.io/blog/watt-unit-of-compute"
                className={styles.shareBtn}
                label="↗"
                copiedLabel="✓"
              />
            </div>
          </div>
        </header>

        {/* HERO FIGURE */}
        <div className={styles.heroFig}>
          <div className={styles.heroFigInner}>
            <HeroChart />
            <div className={styles.figCap}>
              <div className={styles.figCapTitle}>
                Fig 01 · <em>Weighted-median industrial electricity prices, 2019–2026.</em> The band shows the interquartile range across 41 datacenter grids.
              </div>
              <div className={styles.figCapSrc}>
                SOURCES · IEA · EIA · ENTSO-E · ELECTRICITY MAPS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAYOUT */}
      <div className={styles.layout}>
        <aside className={styles.toc}>
          <TableOfContents items={TOC} />
        </aside>

        <article className={styles.body}>
          <p className={styles.dropcap}>
            <span className={styles.dateline}>Palo Alto —</span>
            For most of the last decade, the unit of compute was the transistor.
            Moore&apos;s Law made every two years cheaper by default. Engineers
            didn&apos;t think about the watt; the watt came free, amortized into
            the quiet margins of a processor roadmap. That era ended around the
            time the first H100 shipped. Compute is still getting cheaper per
            operation, but the <em className="emph">cost of the operation</em>{" "}
            is increasingly set by the grid, not the fab<sup>1</sup>.
          </p>

          <p>
            Every GPU-hour on this site passes through a cost stack of roughly
            five components: silicon depreciation, <strong>power</strong>,
            cooling, network and operations. Of those five, four are declining
            or flat. Power is not. Across the 41 industrial grids we track, the
            weighted-median price per kilowatt-hour has risen{" "}
            <strong>34%</strong> since 2019
            <a className="ref" href="#ref2"><sup>2</sup></a>. The variance is
            wider still — a 5.5× spread between the cheapest decile (Iceland,
            Norway) and the most expensive (UK, Japan).
          </p>

          <p>
            This is not a story of sticker shock. It is a story of a single line
            item quietly moving from a rounding error to the dominant term in a
            cost equation. Once that happens, the engineering discipline has to
            adapt — or the price has to go up.
          </p>

          <h2 id="s1" data-n="§ I">
            The new <em>unit economics.</em>
          </h2>

          <p>
            Consider the anatomy of an H100-SXM on-demand hour. Sticker price on
            this index: <span className="num">$2.84</span>. If you decompose
            that into the five underlying costs using a midpoint 8×H100 cluster
            assumption
            <a className="ref" href="#ref3"><sup>3</sup></a>, the picture looks
            like this:
          </p>

          <div className={styles.stat}>
            <div className={styles.statNum}>
              41<sup>%</sup>
            </div>
            <div className={styles.statCap}>
              <b>of an H100-hour is now electricity and cooling.</b> In 2019,
              the same fraction for an equivalent A100 configuration was 23%.
              The silicon depreciation line fell; the power line did not.
            </div>
          </div>

          <p>
            That share is not a fact — it is a choice. Operators can drive it
            down by colocating near cheap grids, by negotiating long-term PPAs,
            by running rear-door heat exchangers instead of CRACs. All of these
            compress the power share of the stack. None of them reverse the
            underlying trend:{" "}
            <em className="emph">
              that the unit of scarcity in AI compute has migrated from fabs to
              substations.
            </em>
          </p>

          <p>
            You can see this in the composition of capex announcements.
            Hyperscaler spending on{" "}
            <strong>datacenter real estate and power infrastructure</strong>{" "}
            now rivals spending on accelerators themselves<sup>4</sup>. In 2019
            the ratio was roughly 3:1 in favour of silicon. In 2025 it is closer
            to 1.2:1. Another way to say this: for every dollar spent on GPUs,
            nearly a dollar is spent on the physical plant they need to sit
            inside.
          </p>

          <div className={styles.sidenote}>
            <b>Note on scope.</b> This analysis is restricted to{" "}
            <em>industrial</em> electricity tariffs — the category under which
            most colocation facilities are billed. Residential rates move
            differently and are not covered here. For an explainer on how we
            weight grids by datacenter load, see the Method section below.
          </div>

          <h2 id="s2" data-n="§ II">
            How the watt <em>travels.</em>
          </h2>

          <p>
            To understand why the wholesale electricity price shows up so
            cleanly in the hourly rate of a GPU, it helps to walk the unit
            through the cost stack. Consider one kilowatt-hour of grid power
            entering a tier-III facility in Frankfurt.
          </p>

          <figure className={styles.fig} data-fig="FIG 02">
            <WaterfallChart />
            <figcaption className={styles.fc}>
              <div className={styles.fcTitle}>
                Fig 02 ·{" "}
                <em>From wholesale kWh to the published index,</em> Frankfurt
                tier-III colocation, 8×H100 cluster assumption.
              </div>
              <div className={styles.fcSrc}>
                SOURCE · ENTSO-E · UPTIME INSTITUTE · ORACLE METHOD v3.0.0
              </div>
            </figcaption>
          </figure>

          <p>
            The interesting thing about this walk is not any single step — it is
            that each step compounds. A wholesale price rising 10% doesn&apos;t
            translate to a 10% rise in GPU-hour; it translates to closer to 13%
            once PUE and margin stack up on top of it.
            <a className="ref" href="#ref5"><sup>5</sup></a> This is the{" "}
            <em className="emph">lever of the watt</em>, and it is why energy
            has become the cleanest single predictor of short-term GPU price
            movement we have found.
          </p>

          <div className={styles.pull}>
            <p>
              The watt no longer lives in the capex line. It has migrated,
              quietly, into the hourly rate — and with it, every geopolitical
              shock to the power grid becomes a direct input to the price of
              AI.
            </p>
            <cite>— Fig 02 · Frankfurt tier-III reconstruction</cite>
          </div>

          <h2 id="s3" data-n="§ III">
            Regional <em>divergence.</em>
          </h2>

          <p>
            The weighted median hides the distribution. Across the 41 grids we
            track, the <em className="emph">range</em> in 2026 is wider than at
            any point in the last decade. A H100-hour in Reykjavík costs, at the
            wholesale level, roughly one-fifth what it does in Tokyo. For large
            contiguous training runs, that multiple is impossible to ignore —
            and explains why the Nordics have become the fastest-growing
            destination for new hyperscale capacity<sup>6</sup>.
          </p>

          <figure className={styles.fig} data-fig="FIG 03">
            <RegionalBarsChart />
            <figcaption className={styles.fc}>
              <div className={styles.fcTitle}>
                Fig 03 ·{" "}
                <em>A 5.5× spread across the 41 grids we track.</em> Median
                shown dashed.
              </div>
              <div className={styles.fcSrc}>
                SOURCE · ELECTRICITY MAPS · EIA · EUROSTAT · APR 2026
              </div>
            </figcaption>
          </figure>

          <p>
            This is why &ldquo;the price of an H100-hour&rdquo; is a misleading
            phrase at a global level. The price of an H100-hour in a place where
            wholesale electricity is $0.042 is fundamentally a different good —
            a different cost structure, a different carbon profile, a different
            political risk — from the price in a jurisdiction where it is
            $0.229.{" "}
            <Link className="ref" href="/blog">
              Our regional study
            </Link>{" "}
            treats them as separate indices for exactly this reason.
          </p>

          <h2 id="s4" data-n="§ IV">
            Where the curve <em>is going.</em>
          </h2>

          <p>
            Three structural forces push industrial power prices upward from
            here. None of them are speculative.
          </p>

          <p>
            <strong>Demand.</strong> Global datacenter electricity consumption
            grew roughly 4% annually in the decade to 2023. The IEA&apos;s
            central-case projection for 2024–2030 is a <strong>22% CAGR</strong>
            , driven principally by training and inference workloads
            <sup>7</sup>. If that materializes, datacenter load will displace a
            measurable share of industrial demand worldwide, pulling industrial
            tariffs upward even in grids with abundant capacity.
          </p>

          <p>
            <strong>Supply.</strong> Most of the OECD&apos;s dispatchable thermal
            fleet is ageing. Retirements are outpacing new builds in nine of the
            eighteen countries in our dataset. New nuclear, where it is being
            built, is on decade-long timelines. Renewables are scaling fast but
            remain intermittent; grid-scale storage is filling the gap more
            slowly than forecast<sup>8</sup>.
          </p>

          <p>
            <strong>Transmission.</strong> Even where cheap generation exists,
            the wires to reach it are constrained. Interconnection queues in
            the US and EU are measured in years. This is why hyperscalers are
            increasingly co-locating with generation — behind-the-meter deals
            with nuclear plants, solar arrays, and in one widely-reported case,
            a retired coal facility being rebuilt as a dedicated AI campus.
          </p>

          <div className={styles.sidenote}>
            These three forces don&apos;t compound linearly. In grids where
            supply is especially constrained, a small demand surge can cause
            disproportionate price movement — the 2022 European episode being
            the obvious precedent. Our forward model runs 2,000 Monte Carlo
            scenarios weighted by grid-level capacity factors; the P50
            projection is a continued <b>3–5%</b> annual rise in the weighted
            median.
          </div>

          <h2 id="s5" data-n="§ V">
            What this <em>means for buyers.</em>
          </h2>

          <p>
            If you are procuring compute at any serious volume, the practical
            implication of all this is that your{" "}
            <strong>electricity-price exposure</strong> is no longer something
            your cloud provider manages on your behalf behind an opaque sticker.
            It is something the sticker itself now transmits to you — with a
            lag, but with increasing fidelity.
          </p>

          <p>
            Three concrete suggestions for teams budgeting beyond the current
            quarter:
          </p>

          <p>
            <strong>1. Budget in $/kWh, not just $/GPU-hr.</strong> The GPU-hour
            you contract for is a bundle. Decompose it. A 14% energy share in
            your cost model buys you a very different sensitivity than a 40%
            share. The{" "}
            <Link className="ref" href="/#api">
              Oracle API
            </Link>{" "}
            exposes the per-SKU decomposition as a first-class field for
            exactly this purpose.
          </p>

          <p>
            <strong>2. Track region-shift options.</strong> A 5.5× spread means
            moving a workload from London to Reykjavík can be economically
            rational even after adjusting for latency. The lead time is lower
            than most procurement teams assume — Nordic capacity has caught up.
            For inference with lax latency budgets, the case is near-automatic.
          </p>

          <p>
            <strong>3. Treat power-price volatility as a real risk.</strong> In
            our volatility analysis, the standard deviation of wholesale power
            across 12-month windows is now comparable to the standard deviation
            of spot GPU prices themselves. If you hedge the latter, you should
            be thinking about hedging the former too.
          </p>

          <p>
            The broader point is simple. The decade in which compute cost was a
            pure silicon story is over. The watt is back in the conversation,
            and for operators buying at scale, it is rapidly becoming{" "}
            <em className="emph">the</em> conversation.
          </p>

          <div className={styles.methodBox} id="method">
            <h4>Method &amp; replay</h4>
            <p>
              Prices are weighted-median industrial tariffs across 41
              datacenter-heavy grids in 18 countries. Weights are
              datacenter-load shares from the Uptime Institute 2025 survey,
              normalized to local currency using monthly ECB parity. PUE
              assumptions follow the method&apos;s published v3.0.0 distribution
              (P25 · P50 · P75 = 1.22 · 1.40 · 1.58).
            </p>
            <p>
              Every figure in this article is derived from indices that are
              signed on-chain and replayable via the Oracle API. The{" "}
              <code>audit_hash</code> below reproduces the exact data series
              used.
            </p>
            <div className={styles.methodGrid}>
              {[
                ["Method", "v3.0.0"],
                ["Window", "2019-01-01 → 2026-04-14"],
                ["N · grids", "41"],
                ["Observations", "3,528"],
                ["Audit hash", "0xa72f…3b8e"],
                ["Published", "Solana · Base"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="k">{k}</div>
                  <div className="v">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.replay}>
            <div className={styles.replayHd}>
              <span className={styles.replayTitle}>▸ Replay this analysis</span>
              <CopyButton
                value={REPLAY_CODE_RAW}
                className={styles.replayCopy}
                label="Copy"
                copiedLabel="Copied ✓"
              />
            </div>
            <pre
              dangerouslySetInnerHTML={{ __html: REPLAY_CODE_HTML }}
            />
          </div>

          <div className={styles.refs} id="refs">
            <h4>References</h4>
            <ol>
              <li>
                Oracle Research (2025).{" "}
                <em>Silicon, watts, and the shift of the cost equation.</em>{" "}
                Internal memo v2.1.
              </li>
              <li id="ref2">
                IEA (2026). <em>Electricity Market Report 2026.</em> Industrial
                tariffs, Annex B.
              </li>
              <li id="ref3">
                Uptime Institute (2025).{" "}
                <em>Cluster economics benchmark: 8×H100 reference.</em> Midpoint
                assumptions, Table 3.4.
              </li>
              <li>
                JPMorgan Global Research (2025).{" "}
                <em>Hyperscale capex: the power pivot.</em> Q4 update.
              </li>
              <li id="ref5">
                Oracle Research (2026).{" "}
                <em>The PUE multiplier: a 12-month decomposition.</em>
              </li>
              <li>
                Data Center Dynamics (2026).{" "}
                <em>Nordic hyperscale build-outs: a 2026 map.</em>
              </li>
              <li>
                IEA (2026). <em>World Energy Outlook 2026.</em> Section 4.2,
                datacenter scenarios.
              </li>
              <li>
                BloombergNEF (2025).{" "}
                <em>Thermal retirements vs new builds: OECD 2020–2030.</em>
              </li>
            </ol>
          </div>
        </article>
      </div>

      {/* AUTHOR BLOCK */}
      <section className={styles.wrap}>
        <div className={styles.authorBlock}>
          <div className={styles.authorInner}>
            <div className={styles.authorAvatar}>EP</div>
            <div>
              <div className={styles.authorRole}>Author · Vol. III editor</div>
              <h4 className={styles.authorName}>Elena Park</h4>
              <p className={styles.authorBio}>
                Elena leads research at GPU Oracle, where she edits the Vol. III
                series on the economics of AI infrastructure. Previously at
                Lawrence Berkeley National Lab, she has spent the last decade
                studying the intersection of electricity markets and compute
                pricing. She publishes roughly every two weeks.
              </p>
              <div className={styles.authorLinks}>
                <Link href="/blog">All articles →</Link>
                <a href="mailto:elena@gpuoracle.io">
                  elena@gpuoracle.io
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className={styles.wrap}>
        <div className={styles.related}>
          <div className={styles.relatedHead}>
            <h3>
              Continue <em>reading.</em>
            </h3>
            <Link href="/blog">All articles →</Link>
          </div>
          <div className={styles.relGrid}>
            {[
              {
                chart: <RelatedSpreadChart />,
                tag: "REGIONS",
                date: "Apr 03 · 2026",
                title: (
                  <>
                    A 5.5× spread: <em>where</em> your inference runs matters
                  </>
                ),
                author: "Sofia Keller",
                readTime: "8 min",
              },
              {
                chart: <RelatedPueChart />,
                tag: "COOLING",
                date: "Mar 08 · 2026",
                title: (
                  <>
                    PUE 1.15 or 1.55: the <em>silent 34%</em>
                  </>
                ),
                author: "Ines Havel",
                readTime: "9 min",
              },
              {
                chart: <RelatedTwhChart />,
                tag: "DATACENTERS",
                date: "Mar 27 · 2026",
                title: (
                  <>
                    Datacenter demand is set to <em>double</em> by 2030
                  </>
                ),
                author: "Jamal Ochieng",
                readTime: "13 min",
              },
            ].map((card, i) => (
              <Link href="/blog" key={i} className={styles.relCard}>
                <div className={styles.relArt}>{card.chart}</div>
                <div className={styles.relBody}>
                  <div className={styles.relMeta}>
                    <span className="tag">{card.tag}</span>
                    <span>·</span>
                    <span>{card.date}</span>
                  </div>
                  <h4 className={styles.relTitle}>{card.title}</h4>
                  <div className={styles.relFoot}>
                    <span>
                      <b>{card.author}</b> · {card.readTime}
                    </span>
                    <span>Read →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SUBSCRIBE */}
      <section className={styles.subCta}>
        <div className={styles.subInner}>
          <div>
            <h3>
              Two issues a month. <em>Zero filler.</em>
            </h3>
            <p>
              Join <b>11,400+</b> researchers, infra leads, and buyers who get
              our analysis in their inbox — alongside the underlying data
              tables, always linked.
            </p>
          </div>
          <div>
            <NewsletterForm
              source="article-watt"
              placeholder="you@company.com"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
