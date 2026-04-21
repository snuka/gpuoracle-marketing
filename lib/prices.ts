import { FALLBACK_TICKS, type Tick } from "@/components/LiveTape";

const ORACLE_API_URL =
  process.env.ORACLE_API_URL ?? "https://api.gpuoracle.io";

const TARGET_SKUS = new Set([
  "H100-SXM-OD-1x",
  "H200-SXM-OD-1x",
  "B200-SXM-OD-1x",
  "A100-SXM-OD-1x",
  "RTX4090-OD-1x",
  "H100-SXM-SPOT-1x",
  "A100-SXM-SPOT-1x",
  "H200-SXM-SPOT-1x",
]);

interface FetchResult {
  ticks: Tick[];
  stale: boolean;
}

export async function fetchLivePrices(): Promise<FetchResult> {
  try {
    // Two parallel fetches: OD and SPOT commitment types
    // (SPOT SKUs are filtered by commitment param on the API side)
    const [odRes, spotRes] = await Promise.all([
      fetch(
        `${ORACLE_API_URL}/v1/prices/current?tier=NEOCLOUD&commitment=OD`,
        {
          next: { revalidate: 90 },
          signal: AbortSignal.timeout(5000),
        }
      ),
      fetch(
        `${ORACLE_API_URL}/v1/prices/current?tier=NEOCLOUD&commitment=SPOT`,
        {
          next: { revalidate: 90 },
          signal: AbortSignal.timeout(5000),
        }
      ),
    ]);

    const allSkus: Array<{ sku_id: string; price_usd: number }> = [];

    if (odRes.ok) {
      const odData = await odRes.json();
      allSkus.push(...(odData.skus ?? []));
    } else {
      console.warn(`[LiveTape] OD API returned ${odRes.status}`);
    }

    if (spotRes.ok) {
      const spotData = await spotRes.json();
      allSkus.push(...(spotData.skus ?? []));
    } else {
      console.warn(`[LiveTape] SPOT API returned ${spotRes.status}`);
    }

    const ticks: Tick[] = allSkus
      .filter((s) => TARGET_SKUS.has(s.sku_id))
      .map((s) => ({
        sku: s.sku_id,
        price: s.price_usd.toFixed(2),
      }));

    if (ticks.length === 0) {
      console.warn(
        "[LiveTape] No matching SKUs in API response, using fallback"
      );
      return { ticks: FALLBACK_TICKS, stale: true };
    }

    return { ticks, stale: false };
  } catch (err) {
    console.warn("[LiveTape] API unreachable, using fallback ticks", err);
    return { ticks: FALLBACK_TICKS, stale: true };
  }
}
