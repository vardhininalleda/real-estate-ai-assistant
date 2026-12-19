import { describe, it, expect } from "vitest";
import { answer } from "@/services/chat";

// These tests run with no AI provider key configured, exercising the graceful
// fallback path: grounded answers come from lexical retrieval over the KB.

describe("chat answer (no-key fallback)", () => {
  it("answers a price question from the knowledge base", async () => {
    const { text, context } = await answer(
      "What is the price of a 200 sq yard plot?",
    );
    expect(text).toMatch(/64,00,000/);
    expect(context.providerUsed).toBe("fallback");
    expect(context.sources.length).toBeGreaterThan(0);
  });

  it("refuses gracefully for an unknown question", async () => {
    const { text } = await answer(
      "Is there a helipad and a private golf course?",
    );
    expect(text.toLowerCase()).toContain("sales team");
  });

  it("answers the loan FAQ", async () => {
    const { text } = await answer("Can I get a bank loan?");
    expect(text.toLowerCase()).toContain("loan");
  });

  it("attaches at most three sources", async () => {
    const { context } = await answer("Tell me about amenities");
    expect(context.sources.length).toBeLessThanOrEqual(3);
  });
});
