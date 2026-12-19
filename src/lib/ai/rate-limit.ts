/**
 * Minimal in-memory sliding-window rate limiter keyed by client id (IP).
 *
 * Note: in-memory state is per serverless instance, so this is a best-effort
 * guard, not a strict global limit. For strict limits across instances use a
 * shared store (e.g. Upstash Redis). Kept dependency-free on purpose.
 */

const WINDOW_MS = 60_000;

const hits = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

export function checkRateLimit(
  key: string,
  limitPerMinute = Number(process.env.CHAT_RATE_LIMIT_PER_MINUTE) || 15,
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const timestamps = (hits.get(key) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= limitPerMinute) {
    const oldest = timestamps[0];
    return {
      allowed: false,
      remaining: 0,
      retryAfterMs: Math.max(0, oldest + WINDOW_MS - now),
    };
  }

  timestamps.push(now);
  hits.set(key, timestamps);

  // Opportunistic cleanup to bound memory.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      const kept = v.filter((t) => t > windowStart);
      if (kept.length === 0) hits.delete(k);
      else hits.set(k, kept);
    }
  }

  return {
    allowed: true,
    remaining: limitPerMinute - timestamps.length,
    retryAfterMs: 0,
  };
}

/** Test helper. */
export function __resetRateLimit() {
  hits.clear();
}
