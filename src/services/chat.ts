import {
  AiProviderError,
  getChatProvider,
  isAiConfigured,
  type ChatTurn,
} from "@/lib/ai";
import { retrieve, type KbMatch } from "@/lib/ai/retrieval";
import { buildSystemPrompt, composeFallbackAnswer } from "@/lib/ai/prompt";
import { siteConfig } from "@/config/site";
import type { KbSource } from "@/types";

export interface AnswerContext {
  sources: KbSource[];
  retrievalMode: "vector" | "lexical";
  providerUsed: string;
}

function toSources(matches: KbMatch[]): KbSource[] {
  return matches.slice(0, 3).map((m) => ({
    title: m.title,
    category: m.category,
    snippet:
      m.content.length > 160 ? `${m.content.slice(0, 157)}...` : m.content,
  }));
}

const RATE_LIMIT_MESSAGE = `We're getting a lot of questions right now and briefly hit our assistant's free usage limit. Please try again in a moment, or call our sales team at ${siteConfig.contact.phone}.`;

/**
 * Retrieve grounding context for a question. Returns the matches and the
 * sources to attach to the reply.
 */
export async function getContext(message: string) {
  // Retrieve a few extra chunks so multi-part questions (e.g. "price and loan?")
  // surface all relevant sections; only the top 3 are cited back.
  const { matches, mode } = await retrieve(message, 6);
  return { matches, sources: toSources(matches), mode };
}

/**
 * Stream an answer for a question. Yields text chunks. Falls back gracefully:
 * - no AI key configured -> a composed answer from retrieved context
 * - provider rate-limited -> a friendly notice
 * - provider error -> composed fallback
 */
export async function* streamAnswer(
  message: string,
  history: ChatTurn[],
  matches: KbMatch[],
): AsyncGenerator<string> {
  if (!isAiConfigured()) {
    yield composeFallbackAnswer(matches);
    return;
  }

  const provider = getChatProvider();
  const system = buildSystemPrompt(matches);
  const messages: ChatTurn[] = [
    ...history.slice(-8),
    { role: "user", content: message },
  ];

  try {
    let produced = false;
    for await (const chunk of provider.stream({
      system,
      messages,
      temperature: 0.3,
      maxTokens: 500,
    })) {
      produced = true;
      yield chunk;
    }
    if (!produced) yield composeFallbackAnswer(matches);
  } catch (err) {
    if (err instanceof AiProviderError && err.code === "RATE_LIMIT") {
      yield RATE_LIMIT_MESSAGE;
      return;
    }
    // Any other provider failure: degrade to the grounded fallback answer.
    yield composeFallbackAnswer(matches);
  }
}

/** Non-streaming convenience used by tests. */
export async function answer(
  message: string,
  history: ChatTurn[] = [],
): Promise<{ text: string; context: AnswerContext }> {
  const { matches, sources, mode } = await getContext(message);
  let text = "";
  for await (const chunk of streamAnswer(message, history, matches)) {
    text += chunk;
  }
  return {
    text,
    context: {
      sources,
      retrievalMode: mode,
      providerUsed: isAiConfigured() ? getChatProvider().name : "fallback",
    },
  };
}
