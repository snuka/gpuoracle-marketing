import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deliverSubscribe, subscribeRequestSchema } from "@/lib/subscribe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid JSON body" },
      { status: 400 },
    );
  }

  const parsed = subscribeRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "invalid input",
        issues: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  try {
    const result = await deliverSubscribe({
      ...parsed.data,
      submittedAt: new Date().toISOString(),
      userAgent: request.headers.get("user-agent"),
    });
    return NextResponse.json({ ok: true, delivered: result.delivered });
  } catch (error) {
    console.error("[subscribe] delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof z.ZodError ? "invalid input" : "delivery failed",
      },
      { status: 502 },
    );
  }
}
