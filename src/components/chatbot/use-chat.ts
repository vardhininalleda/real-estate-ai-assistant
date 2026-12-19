"use client";

import * as React from "react";
import type { ChatMessage, KbSource } from "@/types";

function decodeHeader<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(atob(value)) as T;
  } catch {
    return null;
  }
}

const WELCOME: ChatMessage = {
  role: "assistant",
  content:
    "Hello! I'm the virtual assistant for Vanabhoomi Estates. Ask me about plot sizes, pricing, location, amenities, loans or site visits.",
};

export function useChat() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = React.useState("");
  const [isStreaming, setIsStreaming] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const abortRef = React.useRef<AbortController | null>(null);

  const send = React.useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || isStreaming) return;

      setError(null);
      setInput("");

      const history = messages
        .filter((m) => m.role !== "system")
        .map((m) => ({ role: m.role, content: m.content }));

      const userMessage: ChatMessage = { role: "user", content };
      // Add the user's message and an empty assistant placeholder to stream into.
      setMessages((prev) => [...prev, userMessage, { role: "assistant", content: "" }]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content, history }),
          signal: controller.signal,
        });

        if (res.status === 429) {
          throw new Error(
            "We've hit the free usage limit for a moment. Please try again shortly.",
          );
        }
        if (!res.ok || !res.body) {
          throw new Error("Sorry, I couldn't get a response. Please try again.");
        }

        const sources = decodeHeader<KbSource[]>(res.headers.get("X-Chat-Sources"));

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { role: "assistant", content: acc };
            return next;
          });
        }

        // Attach sources once streaming completes.
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content: acc,
            sources: sources ?? undefined,
          };
          return next;
        });
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const msg =
          err instanceof Error ? err.message : "Something went wrong.";
        setError(msg);
        // Remove the empty assistant placeholder.
        setMessages((prev) => {
          const next = [...prev];
          if (next[next.length - 1]?.content === "") next.pop();
          return next;
        });
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [messages, isStreaming],
  );

  const reset = React.useCallback(() => {
    abortRef.current?.abort();
    setMessages([WELCOME]);
    setError(null);
    setInput("");
  }, []);

  return { messages, input, setInput, send, reset, isStreaming, error };
}
