import { describe, it, expect } from "vitest";
import { lexicalRetrieve } from "@/lib/ai/retrieval";
import { buildKnowledgeDocuments } from "@/config/knowledge-base";

const docs = buildKnowledgeDocuments();

describe("lexicalRetrieve", () => {
  it("ranks the 200 sq. yd. plot doc highly for a price question", () => {
    const matches = lexicalRetrieve(
      "What is the price of a 200 square yard plot?",
      docs,
      4,
    );
    expect(matches.length).toBeGreaterThan(0);
    const top = matches[0];
    expect(top.content).toContain("200 sq. yd");
    expect(top.content).toMatch(/64,00,000/);
  });

  it("finds the location document for a location question", () => {
    const matches = lexicalRetrieve("Where is the project located?", docs, 4);
    const titles = matches.map((m) => m.title.toLowerCase());
    expect(titles.some((t) => t.includes("location"))).toBe(true);
  });

  it("finds the loan FAQ for a financing question", () => {
    const matches = lexicalRetrieve("Is a bank loan available?", docs, 4);
    expect(matches[0].content.toLowerCase()).toContain("loan");
  });

  it("returns low or no matches for an unrelated question", () => {
    const matches = lexicalRetrieve(
      "Do you sell spaceship parts and quantum reactors?",
      docs,
      4,
    );
    // Either nothing matched, or the best match is weak.
    if (matches.length > 0) {
      expect(matches[0].similarity).toBeLessThan(0.2);
    }
  });

  it("returns an empty list for an empty query", () => {
    expect(lexicalRetrieve("", docs, 4)).toEqual([]);
  });
});
