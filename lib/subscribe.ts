import { z } from "zod";

export const subscribeRequestSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  source: z.string().trim().min(1).max(64).optional(),
});

export type SubscribeRequest = z.infer<typeof subscribeRequestSchema>;

interface DeliverArgs extends SubscribeRequest {
  submittedAt: string;
  userAgent: string | null;
}

export async function deliverSubscribe(args: DeliverArgs) {
  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  const token = process.env.NEWSLETTER_WEBHOOK_BEARER_TOKEN;

  if (!webhookUrl) {
    console.info(
      "[subscribe] NEWSLETTER_WEBHOOK_URL is not set — skipping delivery",
      { email: args.email, source: args.source },
    );
    return { delivered: false as const };
  }

  const headers: Record<string, string> = {
    "content-type": "application/json",
  };
  if (token) headers.authorization = `Bearer ${token}`;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(args),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`webhook responded ${res.status}`);
  }

  return { delivered: true as const };
}
