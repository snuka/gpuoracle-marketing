import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav current="blog" />
      <section style={{ padding: "120px 0", textAlign: "center" }}>
        <div className="wrap">
          <p
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: 11,
              color: "var(--ink-3)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            404 · Article not found
          </p>
          <h1
            style={{
              fontSize: 48,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              marginBottom: 20,
              color: "var(--ink)",
            }}
          >
            That article hasn&apos;t been published here (yet).
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--ink-2)",
              maxWidth: 520,
              margin: "0 auto 36px",
              lineHeight: 1.55,
            }}
          >
            The archive is at /blog. If you followed a direct link, the slug
            may be a draft that hasn&apos;t moved to publish.
          </p>
          <Link
            href="/blog"
            style={{
              display: "inline-block",
              padding: "14px 22px",
              background: "var(--amber)",
              color: "#fff8ec",
              borderRadius: "var(--radius)",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Back to research →
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
