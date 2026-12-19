# Vanabhoomi Estates — Real Estate AI Assistant

A production-style marketing website for a residential-plots developer, with a
floating **AI FAQ chatbot** that answers visitor questions using a free LLM and
an in-repo knowledge base. Built as a portfolio showcase with Next.js 16.

> **Demonstration project.** "Vanabhoomi Estates" is fictional. Every price,
> approval, RERA number, distance and availability figure is placeholder data,
> clearly labelled in the UI, and must not be treated as a real offer. The bot
> answers only from the configured knowledge base and never invents prices or
> legal details.

**Live demo:** _add your Vercel URL here after deploying_

---

## What it does

- **Commercial landing page** — hero, project overview, developer, plot sizes &
  pricing, amenities, location with an embedded Google Map and connectivity,
  approvals/RERA, gallery and a contact/"schedule a visit" section.
- **Grounded FAQ chatbot** — a floating widget that answers natural-language
  questions about pricing, location, loans, amenities, approvals and site
  visits. It cites the knowledge-base sections it used, handles follow-ups, and
  refuses gracefully ("our sales team can confirm") when the answer isn't in the
  knowledge base.
- **Free + provider-independent AI** — works with Google Gemini or Groq via one
  env var. With no key at all, it still answers from the knowledge base using a
  built-in lexical retriever, so the demo is never "dead".

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Server Components) |
| Language | TypeScript |
| UI | Tailwind CSS v4, shadcn-style components, Lucide icons |
| AI (chat) | Provider-independent: Google Gemini (`gemini-3.5-flash-lite`) or Groq (`llama-3.3-70b`) |
| AI (retrieval) | Gemini embeddings (`text-embedding-004`) with an in-memory vector index; lexical fallback when no key |
| Validation | Zod |
| Tests | Vitest |
| Deployment | Vercel |

No database. The knowledge base is a typed file in the repo
(`src/config/knowledge-base.ts`), so it can be edited without touching app code.

## Architecture

```
Browser ──▶ Chat widget (client) ──▶ POST /api/chat (route handler)
                                         │
                                         ├─ Zod validation + per-IP rate limit
                                         ├─ retrieve(): vector (if key) or lexical
                                         │     over src/config/knowledge-base.ts
                                         ├─ buildSystemPrompt(): grounds the model,
                                         │     enforces "no invented facts" rules
                                         └─ provider.stream(): Gemini | Groq
                                               │ (on failure / no key)
                                               └─ composeFallbackAnswer(): grounded,
                                                  deterministic answer from the KB
```

Key folders:

```
src/
  app/
    page.tsx              # landing page composition
    api/chat/route.ts     # streaming chat endpoint (validation + rate limit)
  components/
    site/                 # landing-page sections
    chatbot/              # chat widget + useChat hook
    ui/                   # shadcn-style primitives
  lib/
    ai/                   # providers (gemini, groq), retrieval, prompt, rate-limit
    validation/           # Zod schemas
  config/
    site.ts               # brand + contact config (placeholder)
    knowledge-base.ts     # the single source of truth the bot is grounded on
tests/                    # Vitest: retrieval, rate limit, validation, fallback
```

## Running locally

```bash
npm install
cp .env.example .env.local   # optional: add a free AI key for live answers
npm run dev                  # http://localhost:3000
```

Without any key the site runs and the bot answers from the knowledge base
(lexical retrieval + a composed answer). To enable live LLM answers, add a free
key — see below.

### Get a free AI key (either one works)

- **Gemini** (also enables embeddings/vector search): create a key at
  https://aistudio.google.com/app/apikey and set `GEMINI_API_KEY`.
- **Groq**: create a key at https://console.groq.com/keys, set `GROQ_API_KEY`
  and `AI_PROVIDER=groq`.

### Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm start        # run the production build
npm test         # Vitest suite
npm run lint     # ESLint
```

## Environment variables

See [`.env.example`](./.env.example). All are optional for a basic run.

| Variable | Purpose |
|---|---|
| `AI_PROVIDER` | `gemini` (default) or `groq` |
| `GEMINI_API_KEY` | Gemini chat + embeddings (free tier) |
| `GROQ_API_KEY` | Groq chat (free tier) |
| `GEMINI_CHAT_MODEL` / `GROQ_CHAT_MODEL` | override default models |
| `CHAT_RATE_LIMIT_PER_MINUTE` | per-IP chat limit (default 15) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp contact number |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | optional; a keyless map embed is used otherwise |
| `NEXT_PUBLIC_SITE_URL` | public URL for metadata |

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project** and import the repo.
3. (Optional) add `GEMINI_API_KEY` or `GROQ_API_KEY` under
   **Settings → Environment Variables** to enable live LLM answers.
4. Deploy. Add the resulting URL to the top of this README.

The app uses only serverless-friendly features (no filesystem state, no
long-running processes). The in-memory rate limiter and vector index are
per-instance and reset on cold start, which is fine for a demo.

## Testing

```bash
npm test
```

Covers: lexical retrieval ranking, per-IP rate limiting, chat-request
validation, and the no-key grounded fallback (including graceful refusal for
unknown questions).

## Adapting to a real project

1. Replace the content in `src/config/site.ts` and
   `src/config/knowledge-base.ts` with real, verified information.
2. Remove the "demo" labels once content is real.
3. Add a real Google Maps location and, if applicable, a verified RERA number.

## Known limitations

- The knowledge base is static (no admin UI / database in this version).
- Rate limiting and the vector index are in-memory (per serverless instance).
- Project imagery is illustrative SVG placeholders, not photography.
- Site-visit scheduling is handed off to call/WhatsApp (no booking storage).

## Possible future improvements

- Persist conversations and leads (e.g. Supabase) and add an admin dashboard.
- Reinstate the site-visit booking flow with slot management.
- Streamed citations and answer-quality evaluation (e.g. Ragas).
```
