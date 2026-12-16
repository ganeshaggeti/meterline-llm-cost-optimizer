# Meterline — LLM Cost Optimizer

A Next.js and TypeScript prototype for estimating LLM workload costs and comparing model routing, batch, cache and committed-capacity scenarios.

> This is an assignment prototype, not a production billing product. Prices are illustrative assumptions, not a live quote. Model-tier matching is heuristic, not a quality guarantee.

## Live demo

https://meterline-llm-cost-optimizer-lilac.vercel.app/

The app is deployed to Vercel. Homepage availability and the CI workflow have been checked, but optional backend integrations still need deployment configuration and end-to-end verification.

## Implemented in the repository

- Multiple workload lines with provider, model, volume, token, task, quality, cache-share and batch-share inputs.
- Browser-local workload persistence.
- Deterministic cost calculator with model alternatives and an explanatory savings-lever chart.
- Optional server-side AI intake with Zod schema validation and manual-entry fallback.
- Public reports persisted through Supabase; server recalculates cost figures from validated workload lines.
- Lead persistence and optional transactional email using Supabase and Resend.
- Supabase-backed per-IP request limits and an atomic daily AI budget reservation.
- Vitest cases, GitHub Actions CI and technical/business documentation.

## Backend setup required

1. Create a Supabase project and run the complete `supabase/schema.sql` in its SQL Editor. This installs the report/lead tables, request limiter and daily AI budget RPC.
2. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel Project Settings → Environment Variables. Never expose the service-role key with a `NEXT_PUBLIC_` prefix.
3. For AI intake, add `OPENAI_API_KEY`. Intake is pinned to `gpt-4o-mini`, limited to 1,200 output tokens and 5,000 input characters.
4. For confirmation email, add `RESEND_API_KEY` and a verified `LEAD_FROM_EMAIL` sender.
5. Redeploy after changing environment variables or applying the SQL schema.

Never commit or paste secrets into GitHub issues, source files or chat.

## Budget and abuse controls

The intake endpoint reserves $0.50 from a UTC-day ledger before each AI call and allows at most ten intake calls/day per hashed client IP. The atomic database reservation caps application-authorized intake at $5/day across app instances; failed or abandoned calls consume their reservation until the next UTC day. This is a conservative reservation ceiling, not reconciliation against the provider invoice: monitor actual OpenAI usage and retain provider-side spend limits as a second control. Routes fail closed if Supabase budget/rate-limit functions are missing.

Lead capture is limited to five submissions/day per hashed client IP. Configure retention/deletion, backups, monitoring and abuse controls before collecting real data.

## Known limitations

- Model prices are illustrative and are not live-verified against every provider's current terms.
- Model quality tiers are task-tag heuristics; there is no benchmark/evaluation harness or quality guarantee.
- AI intake fields are not yet individually marked as inferred in the editor.
- Lead capture and report sharing require Supabase configuration; email requires Resend configuration.
- No price-alert subscription workflow is implemented.
- Shared reports generate report-specific Open Graph and Twitter summary-card metadata; verify previews with real shared report URLs after backend configuration.

## Run locally

Requires Node.js 22 LTS recommended.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Verification

```bash
npm run typecheck
npm test
npm run build
```

GitHub Actions has completed typecheck, tests and production build successfully on the previously inspected run. The workflow has since been updated to current action versions; check the latest Actions run for that revision.

## Key decisions

1. Next.js App Router keeps UI and server-side intake in one TypeScript codebase.
2. Cost calculations are deterministic; the LLM only proposes structured intake fields.
3. Manual entry works without an AI key.
4. Batch and cache shares are treated as disjoint to avoid double counting; recommendations do not claim an upgrade as savings when its modeled cost is higher than the current selection.
5. Assumptions and known limitations are disclosed instead of presenting estimates as guaranteed savings.

## Screenshots and demo

Add three genuine screenshots and a short demo recording after testing the live app's main flows. Do not add mock screenshots or claim untested flows work.

## Assignment disclosures

ChatGPT was used to assist with code and documentation. Review the implementation, run the tests, and describe your own verification honestly in the retrospective.
