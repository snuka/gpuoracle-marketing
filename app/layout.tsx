import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Instrument_Serif,
  Source_Serif_4,
} from "next/font/google";
import "@/styles/tokens.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "GPU Oracle — The reference rate for GPU compute",
    template: "%s · GPU Oracle",
  },
  description:
    "Trustworthy, auditable price indices for H100, H200, B200, A100 and RTX 4090 — computed from 21 providers, evidence-hashed to source, published hourly on Solana and Base.",
  openGraph: {
    title: "GPU Oracle",
    description: "The reference rate for GPU compute.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const fontClasses = [
    inter.variable,
    jetbrains.variable,
    instrument.variable,
    sourceSerif.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
