export interface ChatTurn {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface GenerateOptions {
  system: string;
  messages: ChatTurn[];
  temperature?: number;
  maxTokens?: number;
  signal?: AbortSignal;
}

/** A text-generation provider (Gemini, Groq, ...). */
export interface ChatProvider {
  readonly name: string;
  readonly isConfigured: boolean;
  generate(opts: GenerateOptions): Promise<string>;
  stream(opts: GenerateOptions): AsyncIterable<string>;
}

/** An embeddings provider. May be unavailable (then retrieval is lexical). */
export interface EmbeddingProvider {
  readonly name: string;
  readonly isConfigured: boolean;
  readonly dimension: number;
  embed(texts: string[]): Promise<number[][]>;
}

export class AiProviderError extends Error {
  code: "RATE_LIMIT" | "UNAVAILABLE" | "UNKNOWN";
  constructor(code: AiProviderError["code"], message: string) {
    super(message);
    this.name = "AiProviderError";
    this.code = code;
  }
}
