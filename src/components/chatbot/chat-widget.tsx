"use client";

import * as React from "react";
import {
  MessageSquare,
  X,
  Send,
  RefreshCw,
  Sparkles,
  BotMessageSquare,
  Code2,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useChat } from "./use-chat";
import type { ChatMessage } from "@/types";

const SUGGESTIONS = [
  "What is the price of a 200 sq. yd. plot?",
  "Where is the project located?",
  "Is a bank loan available?",
  "Can I visit this Sunday?",
];

export function ChatWidget() {
  const [open, setOpen] = React.useState(false);
  const { messages, input, setInput, send, reset, isStreaming, error } =
    useChat();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Open the assistant automatically on first load, shortly after paint so the
  // page renders first and the panel animates in. Deferred to avoid a
  // synchronous setState in the effect body.
  React.useEffect(() => {
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [open]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isStreaming]);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [open]);

  const onlyWelcome = messages.length <= 1;

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        aria-expanded={open}
        className={cn(
          "fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          open && "scale-0 opacity-0",
        )}
      >
        <MessageSquare className="size-6" />
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-accent" />
        </span>
      </button>

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Vanabhoomi Estates assistant"
        aria-modal="false"
        className={cn(
          "fixed z-50 flex flex-col overflow-hidden border bg-card shadow-2xl transition-all duration-200",
          // Mobile: bottom sheet. Desktop: floating card.
          "inset-x-0 bottom-0 h-[82dvh] rounded-t-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[560px] sm:w-[400px] sm:rounded-2xl",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        {/* Header */}
        <header className="flex items-center justify-between gap-2 border-b bg-primary px-4 py-3 text-primary-foreground">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary-foreground/15">
              <BotMessageSquare className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">Vanabhoomi Assistant</p>
              <p className="flex items-center gap-1 text-xs text-primary-foreground/70">
                <span className="inline-block size-1.5 rounded-full bg-emerald-300" />
                Online now
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={reset}
              aria-label="Start a new chat"
              className="rounded-md p-1.5 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/50"
            >
              <RefreshCw className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-md p-1.5 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/15 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/50"
            >
              <X className="size-4" />
            </button>
          </div>
        </header>

        {/* Built-by credit */}
        <a
          href={siteConfig.author.portfolio}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 border-b bg-secondary/60 px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Code2 className="size-3" />
          Portfolio demo built by
          <span className="font-semibold text-foreground">
            {siteConfig.author.name}
          </span>
          <ExternalLink className="size-3" />
        </a>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto bg-background px-4 py-4"
        >
          {messages.map((m, i) => (
            <Bubble
              key={i}
              message={m}
              streaming={
                isStreaming && i === messages.length - 1 && m.role === "assistant"
              }
            />
          ))}

          {onlyWelcome && (
            <div className="space-y-2 pt-2">
              <p className="px-1 text-xs font-medium text-muted-foreground">
                Try asking
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-left text-xs text-foreground transition-colors hover:border-accent hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            >
              {error}
            </p>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="border-t bg-card p-3"
        >
          <div className="flex items-end gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your question"
              disabled={isStreaming}
              className="h-11 flex-1 rounded-full border border-input bg-background px-4 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
            />
            <Button
              type="submit"
              size="icon"
              aria-label="Send message"
              disabled={isStreaming || !input.trim()}
              className="h-11 w-11 shrink-0 rounded-full"
            >
              <Send className="size-4" />
            </Button>
          </div>
          <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
            <Sparkles className="size-3" />
            AI assistant · demo data · confirm details with the sales team
          </p>
        </form>
      </div>
    </>
  );
}

function Bubble({
  message,
  streaming,
}: {
  message: ChatMessage;
  streaming: boolean;
}) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm bg-secondary text-secondary-foreground",
        )}
      >
        {message.content ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : streaming ? (
          <TypingDots />
        ) : null}

        {message.sources && message.sources.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5 border-t border-border/60 pt-2">
            {message.sources.map((s, i) => (
              <span
                key={i}
                title={s.snippet}
                className="rounded-full bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
              >
                {s.title}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1" aria-label="Assistant is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-2 animate-bounce rounded-full bg-muted-foreground/60"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </span>
  );
}
