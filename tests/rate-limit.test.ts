import { describe, it, expect, beforeEach } from "vitest";
import { checkRateLimit, __resetRateLimit } from "@/lib/ai/rate-limit";

describe("checkRateLimit", () => {
  beforeEach(() => __resetRateLimit());

  it("allows requests up to the limit, then blocks", () => {
    const key = "1.2.3.4";
    const limit = 5;
    for (let i = 0; i < limit; i++) {
      expect(checkRateLimit(key, limit).allowed).toBe(true);
    }
    const blocked = checkRateLimit(key, limit);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterMs).toBeGreaterThan(0);
  });

  it("tracks limits independently per key", () => {
    expect(checkRateLimit("a", 1).allowed).toBe(true);
    expect(checkRateLimit("a", 1).allowed).toBe(false);
    // Different key is unaffected.
    expect(checkRateLimit("b", 1).allowed).toBe(true);
  });

  it("reports decreasing remaining quota", () => {
    const r1 = checkRateLimit("c", 3);
    const r2 = checkRateLimit("c", 3);
    expect(r1.remaining).toBeGreaterThan(r2.remaining);
  });
});
