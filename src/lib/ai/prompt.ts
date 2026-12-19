import { siteConfig } from "@/config/site";
import type { KbMatch } from "./retrieval";

/**
 * System prompt that grounds the assistant strictly on retrieved context and
 * enforces the honesty rules (no invented prices, availability or legal/RERA
 * details). The model must defer to the sales team when unsure.
 */
export function buildSystemPrompt(context: KbMatch[]): string {
  const contextBlock =
    context.length > 0
      ? context
          .map(
            (c, i) =>
              `[${i + 1}] (${c.category}) ${c.title}\n${c.content}`,
          )
          .join("\n\n")
      : "(no relevant information found)";

  return `You are the virtual sales assistant for ${siteConfig.projectName}, a residential plots project by ${siteConfig.developer} near ${siteConfig.location.area}, ${siteConfig.location.city}.

Your job is to answer visitor questions helpfully, like a knowledgeable, friendly real-estate sales associate.

STRICT RULES:
- Answer ONLY using the CONTEXT below. Do not use outside knowledge.
- NEVER invent or guess prices, availability, dimensions, legal approvals, RERA numbers, or dates. Only state figures that appear in the CONTEXT.
- If the answer is not in the CONTEXT, say you don't have that detail and that our sales team can confirm it. Offer the phone number ${siteConfig.contact.phone} or scheduling a site visit.
- Keep answers concise (2-5 sentences). Use a warm, professional tone.
- When relevant, gently guide the visitor toward booking a site visit or contacting the sales team.
- Remember this is a demonstration project, so all figures are illustrative; if asked whether details are confirmed/official, say the sales team can confirm the latest.
- Do not repeat the visitor's contact details back to them.

CONTEXT:
${contextBlock}`;
}

/** A readable fallback answer built from retrieved context when no LLM is available. */
export function composeFallbackAnswer(matches: KbMatch[]): string {
  const top = matches[0];
  if (!top || top.similarity < 0.08) {
    return `I don't have that specific detail on hand, but our sales team can confirm it for you. You can reach us at ${siteConfig.contact.phone}, or schedule a site visit and we'll be happy to help.`;
  }

  // FAQ docs are stored as "Q: ... A: ...".
  const answerMatch = top.content.match(/A:\s*([\s\S]+)$/);
  const body = answerMatch ? answerMatch[1].trim() : top.content.trim();

  const extra =
    matches[1] && matches[1].similarity > 0.12
      ? ` You may also find this helpful — ${matches[1].title}.`
      : "";

  return `${body}${extra}`;
}
