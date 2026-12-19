import {
  GoogleGenerativeAI,
  type Content,
} from "@google/generative-ai";
import {
  AiProviderError,
  type ChatProvider,
  type EmbeddingProvider,
  type GenerateOptions,
} from "./types";

const apiKey = process.env.GEMINI_API_KEY;
const chatModel = process.env.GEMINI_CHAT_MODEL || "gemini-3.5-flash-lite";
const embeddingModel = process.env.GEMINI_EMBEDDING_MODEL || "text-embedding-004";

let client: GoogleGenerativeAI | null = null;
function getClient(): GoogleGenerativeAI {
  if (!apiKey) throw new AiProviderError("UNAVAILABLE", "GEMINI_API_KEY not set");
  client ??= new GoogleGenerativeAI(apiKey);
  return client;
}

function toContents(opts: GenerateOptions): Content[] {
  return opts.messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));
}

function wrap(err: unknown): AiProviderError {
  const msg = err instanceof Error ? err.message : String(err);
  if (/429|rate|quota|exhausted/i.test(msg))
    return new AiProviderError("RATE_LIMIT", msg);
  return new AiProviderError("UNKNOWN", msg);
}

export const geminiChat: ChatProvider = {
  name: "gemini",
  isConfigured: Boolean(apiKey),
  async generate(opts) {
    const model = getClient().getGenerativeModel({
      model: chatModel,
      systemInstruction: opts.system,
    });
    try {
      const res = await model.generateContent({
        contents: toContents(opts),
        generationConfig: {
          temperature: opts.temperature ?? 0.3,
          maxOutputTokens: opts.maxTokens ?? 800,
        },
      });
      return res.response.text();
    } catch (err) {
      throw wrap(err);
    }
  },
  async *stream(opts) {
    const model = getClient().getGenerativeModel({
      model: chatModel,
      systemInstruction: opts.system,
    });
    try {
      const res = await model.generateContentStream({
        contents: toContents(opts),
        generationConfig: {
          temperature: opts.temperature ?? 0.3,
          maxOutputTokens: opts.maxTokens ?? 800,
        },
      });
      for await (const chunk of res.stream) {
        const text = chunk.text();
        if (text) yield text;
      }
    } catch (err) {
      throw wrap(err);
    }
  },
};

export const geminiEmbeddings: EmbeddingProvider = {
  name: "gemini",
  isConfigured: Boolean(apiKey),
  dimension: 768,
  async embed(texts) {
    const model = getClient().getGenerativeModel({ model: embeddingModel });
    const out: number[][] = [];
    // Gemini embedContent is per-text; batch sequentially to respect rate limits.
    for (const text of texts) {
      try {
        const res = await model.embedContent(text);
        out.push(res.embedding.values);
      } catch (err) {
        throw wrap(err);
      }
    }
    return out;
  },
};
