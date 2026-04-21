import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PricingControls } from "@/components/PricingControls";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for the GPU Oracle API — from free to enterprise. One methodology, every tier.",
};

interface Faq {
  num: string;
  q: string;
  body: React.ReactNode;
  open?: boolean;
}

const FAQS: Faq[] = [
  {
    num: "Q.01",
    q: "What exactly counts as an API request?",
    open: true,
    body: (
      <>
        A request is a single call to any endpoint under{" "}
        <span className="note">api.gpuoracle.com/v3/*</span>. WebSocket{" "}
        <em>subscriptions</em> count as one request to open, then zero per
        pushed message — so streaming is essentially free on your budget. Bulk
        endpoints (e.g. <span className="note">/indices/bulk</span>) count as
        one request regardless of the number of SKUs returned. If you ever get
        close to a cap, we email at 80% and soft-rate-limit at 100% —{" "}
        <b>we never surprise-bill</b>.
      </>
    ),
  },
  {
    num: "Q.02",
    q: "Can I switch plans or cancel anytime?",
    body: (
      <>
        Yes. Upgrade instantly — we prorate the difference to the end of your
        current cycle. Downgrade takes effect at the next renewal, and your
        data stays available read-only. Cancellation is one click in the
        dashboard; no calls, no emails, no retention team. If you're on annual
        and cancel mid-term, we refund unused full months.
      </>
    ),
  },
  {
    num: "Q.03",
    q: "How is the SLA measured and what's the credit?",
    body: (
      <>
        Uptime is measured on the <b>p99 of successful responses</b> from our
        public <span className="note">status.gpuoracle.com</span> probes,
        across a rolling 30-day window. If we miss the SLA, we automatically
        credit your next invoice:{" "}
        <em>10% for every 0.1% below target, up to 100%</em>. No tickets to
        file. You can see the current uptime at any time on the status page —
        and the raw probe data is available via API for Pro and Enterprise.
      </>
    ),
  },
  {
    num: "Q.04",
    q: "Which payment methods, and which currencies?",
    body: (
      <>
        <b>Monthly & annual plans:</b> major credit cards (Stripe), ACH in the
        US, SEPA in the EU. <b>Enterprise:</b> wire transfer, net-30
        invoicing, and on request: stablecoin settlement (USDC on Base or
        Solana). We bill in USD by default; EUR and GBP are available on
        request with 30-day price locks — use the currency toggle at the top
        of this page to preview pricing.
      </>
    ),
  },
  {
    num: "Q.05",
    q: "Is the data I get the same data the on-chain feed publishes?",
    body: (
      <>
        <b>Yes — byte-for-byte identical.</b> The same signed payload that
        gets written to Solana and Base is served via the API with the same
        signature you can verify independently. Every index has an{" "}
        <span className="note">audit_hash</span> that lets you replay the
        exact inputs that produced it (retention depends on plan). The{" "}
        <em>only</em> difference between tiers is volume, latency, retention,
        and assurance — never the underlying price.
      </>
    ),
  },
  {
    num: "Q.06",
    q: "What happens if I exceed my monthly request quota?",
    body: (
      <>
        We soft-rate-limit at 100% — requests still succeed, but at a lower
        rate (10% of your plan's rpm). You'll see the limit reset at the top
        of the next calendar month. If you consistently run over, we'll reach
        out about moving to the next tier. <b>We do not overage-bill.</b> For
        variable workloads, Pro's 10M/mo is usually the right choice;
        Enterprise customers go unmetered entirely.
      </>
    ),
  },
  {
    num: "Q.07",
    q: "Do I need a paid plan to use the on-chain feed?",
    body: (
      <>
        No. The on-chain feed is <b>publicly readable forever</b> on both
        Solana and Base — that's the whole point of publishing on-chain. Paid
        plans give you priority updates, lower-latency propagation, and (on
        Enterprise) a dedicated oracle address under your own program. For
        read-only consumption, the free plan covers it.
      </>
    ),
  },
];

export default function PricingPage() {
  return (
    <>
      <Nav current="pricing" />

      {/* MASTHEAD */}
      <section className={styles.mast}>
        <div className={styles.wrapNarrow}>
          <div className={styles.kicker}>
            <span className="rule" /> PRICING · PLANS
          </div>
          <h1 className={styles.mastTitle}>
            A price for <em>every stage</em> of your integration.
          </h1>
          <p className={styles.mastLede}>
            The same data, the same pipeline, the same guarantees — priced to
            match the volume and assurance you actually need. Start free.
            Upgrade when you're ready.
          </p>
        </div>
      </section>

      <PricingControls />

      {/* FAQ */}
      <section className={styles.faq}>
        <div className="wrap">
          <div className={styles.faqHead}>
            <h2>
              Common <em>questions.</em>
            </h2>
            <p>
              Everything that comes up in sales calls — answered here, so you
              don't have to ask. If something's missing, write to{" "}
              <a
                href="mailto:hello@gpuoracle.io"
                style={{
                  color: "var(--amber)",
                  borderBottom: "1px solid var(--amber)",
                }}
              >
                hello@gpuoracle.io
              </a>
              .
            </p>
          </div>
          <div className={styles.faqList}>
            {FAQS.map((faq) => (
              <details key={faq.num} open={faq.open}>
                <summary>
                  <span>
                    <span className={styles.faqNum}>{faq.num}</span>
                    {faq.q}
                  </span>
                </summary>
                <div className={styles.faqBody}>{faq.body}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FOOT */}
      <section className={styles.ctaFoot}>
        <div className={styles.wrapNarrow}>
          <h2>
            One methodology. <em>Every tier.</em>
          </h2>
          <p>
            Start with the free plan, see if the data fits your workflow,
            upgrade when you outgrow it. No sales calls required for anything
            below Enterprise.
          </p>
          <div className={styles.actions}>
            <a
              href="https://dashboard.gpuoracle.io/signup"
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              Create free account{" "}
              <span className={styles.btnArrow}>→</span>
            </a>
            <Link
              href="/#methodology"
              className={`${styles.btn} ${styles.btnGhost}`}
            >
              Read the methodology
            </Link>
            <a
              href="mailto:sales@gpuoracle.io"
              className={`${styles.btn} ${styles.btnGhost}`}
            >
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
