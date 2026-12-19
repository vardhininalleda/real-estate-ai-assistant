import { describe, it, expect } from "vitest";
import { chatRequestSchema } from "@/lib/validation/schemas";

describe("chatRequestSchema", () => {
  it("accepts a valid message", () => {
    const res = chatRequestSchema.safeParse({ message: "Hello" });
    expect(res.success).toBe(true);
  });

  it("rejects an empty message", () => {
    expect(chatRequestSchema.safeParse({ message: "" }).success).toBe(false);
    expect(chatRequestSchema.safeParse({ message: "   " }).success).toBe(false);
  });

  it("rejects an over-long message", () => {
    const res = chatRequestSchema.safeParse({ message: "x".repeat(1001) });
    expect(res.success).toBe(false);
  });

  it("accepts optional history but caps its length", () => {
    const ok = chatRequestSchema.safeParse({
      message: "hi",
      history: [{ role: "user", content: "earlier" }],
    });
    expect(ok.success).toBe(true);

    const tooLong = chatRequestSchema.safeParse({
      message: "hi",
      history: Array.from({ length: 21 }, () => ({
        role: "user" as const,
        content: "x",
      })),
    });
    expect(tooLong.success).toBe(false);
  });

  it("rejects an invalid role in history", () => {
    const res = chatRequestSchema.safeParse({
      message: "hi",
      history: [{ role: "robot", content: "x" }],
    });
    expect(res.success).toBe(false);
  });
});
