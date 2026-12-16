# Architecture

## Overview
Meterline is a Next.js App Router application written in TypeScript. The browser collects workload lines, persists draft inputs in localStorage and displays estimates. The cost engine is a pure deterministic module: it does not call an LLM. Optional plain-English intake calls OpenAI from the server only and validates returned JSON with Zod.

## Request flow
1. A user enters workload details manually or submits a plain-English description.
2. The intake endpoint enforces an 8 KB body limit and a 5,000-character description limit.
3. Supabase RPCs apply a durable per-IP daily request limit and reserve a fixed amount against the UTC-day application AI budget before the provider call. The endpoint fails closed if required RPCs are unavailable.
4. The server calls the fixed gpt-4o-mini model with bounded output and an eight-second timeout. The returned JSON is validated against the workload schema.
5. The user reviews and edits the proposed values before calculation.
6. lib/cost-engine.ts calculates costs deterministically from the manually maintained lib/models.ts catalogue.
7. Public report creation validates workload lines and recalculates results on the server. It does not trust browser-supplied savings. Public reports contain workload inputs and calculated results, not lead email or raw intake descriptions.
8. Lead capture validates and size-limits input, applies a durable per-IP limit, stores the lead in Supabase and optionally sends a confirmation email through Resend.
9. Price-alert subscriptions are stored server-side in Supabase and rate-limited by hashed IP. A Vercel Cron endpoint checks the current local model catalogue daily and sends a one-time email when a configured threshold is crossed.

## Cost assumptions and calculation order
- Token prices are USD per million tokens and are illustrative catalogue values, not live pricing.
- Tier compatibility is a heuristic, not a benchmark-backed quality guarantee.
- Model/task/quality compatibility is checked before a candidate can be recommended. If no suitable candidate exists, the current selection is retained for manual review.
- Batchable and repeated-prefix shares are treated as disjoint request shares to avoid double counting.
- The engine estimates model/routing cost, then applies eligible batch/cache assumptions, then shows the committed-capacity scenario separately. The 20% committed-capacity discount is illustrative and applied once to optimized spend.
- A lower estimated cost is not evidence of quality parity. Cross-provider or tier changes require evaluation of representative prompts, latency, reliability, safety and fallback behavior.

## Persistence and privacy
Workload drafts are stored in browser localStorage. Supabase stores public reports and lead records. Public report IDs are random UUIDs; report payloads omit lead contact information and raw prompts. IP addresses are hashed before being used as rate-limit keys. The service-role key is server-only. A production deployment still needs documented retention/deletion, backups, monitoring and privacy review.

## Security and abuse controls
- Never expose provider or database secrets in NEXT_PUBLIC_ variables.
- Intake request body and description are size-limited; model output is bounded and the request has a timeout.
- Supabase RPCs provide atomic daily intake reservations and fixed-window per-IP limits across instances.
- The $5/day control is an application-side reservation ceiling ($0.50 per call, ten calls per UTC day), not invoice reconciliation or a substitute for provider-side spending limits.
- Lead capture has a five-per-day per-IP limit. Routes fail closed when required Supabase functions are missing.
- Before production, add operational alerting, retention/deletion workflows, abuse monitoring, CSP/security headers and provider-side budget controls.

## Known limitations
Price alerts observe changes to the committed local catalogue only; there is no official provider price feed integration. The daily $5 AI budget is an application-side reservation ceiling, not a verified invoice-level/provider-side spend cap. Model quality tiers are heuristic and are not benchmark-verified. Supabase and Resend integrations require credentials and end-to-end deployment verification. Public report previews need validation against real shared report URLs.
