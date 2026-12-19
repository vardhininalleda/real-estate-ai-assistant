import { geminiChat, geminiEmbeddings } from "./gemini";
import { groqChat } from "./groq";
import type { ChatProvider, EmbeddingProvider } from "./types";

export * from "./types";

/**
 * Resolve the active chat provider from AI_PROVIDER. Falls back to whichever
 * provider is actually configured so a single key is enough to get started.
 */
export function getChatProvider(): ChatProvider {
  const preferred = (process.env.AI_PROVIDER || "gemini").toLowerCase();
  const providers: Record<string, ChatProvider> = {
    gemini: geminiChat,
    groq: groqChat,
  };
  const chosen = providers[preferred];
  if (chosen?.isConfigured) return chosen;
  // Fall back to any configured provider.
  for (const p of Object.values(providers)) {
    if (p.isConfigured) return p;
  }
  // Return the preferred one anyway (callers handle UNAVAILABLE gracefully).
  return chosen ?? geminiChat;
}

/** Returns an embedding provider if one is configured, else null. */
export function getEmbeddingProvider(): EmbeddingProvider | null {
  // Only Gemini provides embeddings here; Groq has no embeddings endpoint.
  return geminiEmbeddings.isConfigured ? geminiEmbeddings : null;
}

export function isAiConfigured(): boolean {
  return geminiChat.isConfigured || groqChat.isConfigured;
}

export function activeProviderName(): string {
  return isAiConfigured() ? getChatProvider().name : "none";
}
