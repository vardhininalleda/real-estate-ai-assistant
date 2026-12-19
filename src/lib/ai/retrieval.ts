import {
  buildKnowledgeDocuments,
  type KbDocument,
} from "@/config/knowledge-base";
import { getEmbeddingProvider } from "./index";

export interface KbMatch extends KbDocument {
  similarity: number;
}

const STOP = new Set([
  "the","a","an","is","are","do","does","of","for","to","in","on","and","or",
  "what","which","how","can","i","you","me","my","your","this","that","with",
  "at","it","be","will","please","would","there","their","about","have","has",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/**
 * Lexical fallback: score documents by query-term overlap with a title boost.
 * Deterministic and dependency-free, so retrieval works with no AI key.
 */
export function lexicalRetrieve(
  query: string,
  docs: KbDocument[],
  k: number,
): KbMatch[] {
  const qSet = new Set(tokenize(query));
  if (qSet.size === 0) return [];

  const scored = docs.map((doc) => {
    const dTokens = tokenize(`${doc.title} ${doc.content}`);
    const dSet = new Set(dTokens);
    let overlap = 0;
    for (const t of qSet) if (dSet.has(t)) overlap += 1;
    let tf = 0;
    for (const t of dTokens) if (qSet.has(t)) tf += 1;
    const titleBoost = tokenize(doc.title).some((t) => qSet.has(t)) ? 2 : 0;
    const score = overlap * 2 + tf * 0.3 + titleBoost;
    const similarity = score / (qSet.size * 2 + 2);
    return { ...doc, similarity };
  });

  return scored
    .filter((d) => d.similarity > 0)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, k);
}

// ---- In-memory vector index (no database) ------------------------------------

interface VectorIndex {
  docs: KbDocument[];
  vectors: number[][];
}

const globalForIndex = globalThis as unknown as {
  __kbIndex?: Promise<VectorIndex | null>;
};

function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Build (once) and cache an in-memory embedding index over the static KB.
 * Returns null when no embedding provider is configured.
 */
async function getVectorIndex(): Promise<VectorIndex | null> {
  const embedder = getEmbeddingProvider();
  if (!embedder) return null;
  globalForIndex.__kbIndex ??= (async () => {
    try {
      const docs = buildKnowledgeDocuments();
      const vectors = await embedder.embed(docs.map((d) => d.content));
      return { docs, vectors };
    } catch {
      return null;
    }
  })();
  return globalForIndex.__kbIndex;
}

/**
 * Vector search is opt-in. The knowledge base is small, so lexical retrieval is
 * accurate and — importantly on a free AI tier — spends no embedding quota,
 * leaving it all for chat. Enable embeddings with ENABLE_VECTOR_SEARCH=true.
 */
const vectorSearchEnabled = process.env.ENABLE_VECTOR_SEARCH === "true";

/**
 * Retrieve the most relevant KB chunks for a query. Uses the in-memory vector
 * index when enabled and embeddings are available, otherwise lexical scoring.
 */
export async function retrieve(
  query: string,
  k = 4,
): Promise<{ matches: KbMatch[]; mode: "vector" | "lexical" }> {
  const embedder = vectorSearchEnabled ? getEmbeddingProvider() : null;
  if (embedder) {
    try {
      const index = await getVectorIndex();
      if (index) {
        const [q] = await embedder.embed([query]);
        const matches = index.docs
          .map((doc, i) => ({ ...doc, similarity: cosine(q, index.vectors[i]) }))
          .sort((a, b) => b.similarity - a.similarity)
          .slice(0, k);
        return { matches, mode: "vector" };
      }
    } catch {
      // fall through to lexical
    }
  }
  return {
    matches: lexicalRetrieve(query, buildKnowledgeDocuments(), k),
    mode: "lexical",
  };
}
