import { NextRequest } from "next/server";
import { chatRequestSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { getContext, streamAnswer } from "@/services/chat";
import { activeProviderName } from "@/lib/ai";
import type { ChatTurn } from "@/lib/ai";

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || "local";
}

function encodeHeader(value: unknown): string {
  return Buffer.from(JSON.stringify(value)).toString("base64");
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const rate = checkRateLimit(clientKey(req));
  if (!rate.allowed) {
    return Response.json(
      { error: "rate_limited", retryAfterMs: rate.retryAfterMs },
      {
        status: 429,
        headers: { "Retry-After": String(Math.ceil(rate.retryAfterMs / 1000)) },
      },
    );
  }

  const { message, history } = parsed.data;
  const { matches, sources, mode } = await getContext(message);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of streamAnswer(
          message,
          (history ?? []) as ChatTurn[],
          matches,
        )) {
          controller.enqueue(encoder.encode(chunk));
        }
      } catch {
        controller.enqueue(
          encoder.encode(
            "Sorry, something went wrong. Please try again or call our sales team.",
          ),
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Chat-Sources": encodeHeader(sources),
      "X-Chat-Meta": encodeHeader({
        retrievalMode: mode,
        provider: activeProviderName(),
      }),
    },
  });
}
