import { z } from "zod";

export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(2000),
});

export const chatRequestSchema = z.object({
  message: z.string().trim().min(1, "Message is required").max(1000),
  // Prior turns for conversational context (kept short on purpose).
  history: z.array(chatMessageSchema).max(20).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
