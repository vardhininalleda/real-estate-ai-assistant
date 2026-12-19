import {
  AiProviderError,
  type ChatProvider,
  type GenerateOptions,
} from "./types";

const apiKey = process.env.GROQ_API_KEY;
const model = process.env.GROQ_CHAT_MODEL || "llama-3.3-70b-versatile";
const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

function buildMessages(opts: GenerateOptions) {
  return [
    { role: "system", content: opts.system },
    ...opts.messages.filter((m) => m.role !== "system"),
  ];
}

async function request(opts: GenerateOptions, stream: boolean): Promise<Response> {
  if (!apiKey) throw new AiProviderError("UNAVAILABLE", "GROQ_API_KEY not set");
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: buildMessages(opts),
      temperature: opts.temperature ?? 0.3,
      max_tokens: opts.maxTokens ?? 800,
      stream,
    }),
    signal: opts.signal,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    if (res.status === 429)
      throw new AiProviderError("RATE_LIMIT", `Groq rate limit: ${body}`);
    throw new AiProviderError("UNKNOWN", `Groq error ${res.status}: ${body}`);
  }
  return res;
}

export const groqChat: ChatProvider = {
  name: "groq",
  isConfigured: Boolean(apiKey),
  async generate(opts) {
    const res = await request(opts, false);
    const json = await res.json();
    return json.choices?.[0]?.message?.content ?? "";
  },
  async *stream(opts) {
    const res = await request(opts, true);
    const reader = res.body?.getReader();
    if (!reader) return;
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (data === "[DONE]") return;
        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content;
          if (delta) yield delta as string;
        } catch {
          // ignore partial JSON lines
        }
      }
    }
  },
};
