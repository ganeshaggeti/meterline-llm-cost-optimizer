# Meterline — LLM Cost Optimizer

A Next.js and TypeScript prototype for estimating LLM workload costs and comparing model routing, batch, cache and committed-capacity scenarios.

> This is an assignment prototype, not a production billing product. Prices are illustrative assumptions, not a live quote. Model-tier matching is heuristic, not a quality guarantee.

## Live demo

https://meterline-llm-cost-optimizer-lilac.vercel.app/

The user-visible Next.js app has been deployed to Vercel and the homepage was confirmed to load. The build was accepted by Vercel after resolving TypeScript and Next.js lint errors. This does not mean every optional backend integration has been configured or end-to-end tested.

## Implemented in the repository

- Multiple workload lines with provider, model, volume, token, task, quality, cache-share and batch-share inputs.
- Browser-local workload persistence.
- Deterministic cost calculator with model alternatives, an explanatory savings-lever chart, and illustrative routing/cache/batch/committed-capacity assumptions.
- Optional server-side AI intake with Zod schema validation and manual-entry fallback.
- Server API route for public report persistence using Supabase; server recalculates all cost figures from validated workload lines rather than trusting browser-supplied results.
- Server API route for lead persistence and optional transactional email using Supabase and Resend.
- Initial Vitest cases, CI workflow and technical/business documentation.

## Backend setup required

The app's optional integrations require server environment variables and database setup. Until these are configured, manual workload entry and local calculations remain usable, while AI intake, public report creation and lead capture may return a configuration message.

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel Project Settings → Environment Variables. Never expose the service-role key with a `NEXT_PUBLIC_` prefix.
3. For AI intake, add `OPENAI_API_KEY`; optionally set `OPENAI_INTAKE_MODEL`.
4. For confirmation email, add `RESEND_API_KEY` and a verified `LEAD_FROM_EMAIL` sender.
5. Redeploy after changing environment variables.

Never commit or paste secrets into GitHub issues, source files or chat.

## Known limitations — do not describe these as complete

- Model prices are illustrative and are not live-verified against every provider's current terms.
- Model quality tiers are task-tag heuristics; there is no benchmark/evaluation harness or quality guarantee.
- AI intake fields are not yet individually marked as inferred in the editor.
- Intake and lead routes now use a Supabase RPC for durable fixed-window limits (10 AI-intake calls/day and 5 lead submissions/day per hashed client IP); the routes fail closed until the schema is applied. These limits are not a hard provider-spend cap.
- A verified hard $5/day LLM provider-spend cap has not been implemented; the intake route's request limit is only a coarse abuse control.
- Lead capture and report sharing require Supabase configuration; email requires Resend configuration.
- No price-alert subscription workflow is implemented.
- Shared reports now generate report-specific Open Graph and Twitter summary-card metadata using the public savings estimate; verify previews with real shared report URLs after backend configuration.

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

The Vercel production build passed after the latest fixes. Local Vitest and typecheck results have not yet been independently run in this working session; do not claim they pass without running them.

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
