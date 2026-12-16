# Meterline — LLM Cost Optimizer

A Next.js and TypeScript prototype for estimating LLM workload costs and comparing model routing, batch, cache and committed-capacity scenarios.

> This is an assignment prototype, not a production billing product. Prices are illustrative assumptions, not a live quote. Model-tier matching is heuristic, not a quality guarantee.

## Live demo

https://meterline-llm-cost-optimizer-lilac.vercel.app/

Production deployment was confirmed **Ready** on 2026-12-16; the latest commit also received a successful Vercel deployment check.

## Implemented

- Multiple workload lines with provider, model, volume, token, task, quality, cache-share and batch-share inputs.
- Browser-local workload persistence.
- Deterministic cost calculator with model alternatives and an explanatory savings-lever chart.
- Optional server-side AI intake with Zod schema validation and manual-entry fallback.
- Public reports persisted through Supabase; the server recalculates cost figures from validated workload lines.
- Lead persistence and transactional confirmation email using Supabase and Resend, with optional company, role and monthly-spend qualification fields.
- Supabase-backed per-IP request limits and an atomic daily AI budget reservation.
- Supabase-backed catalogue price-alert subscriptions with a daily authenticated Vercel Cron check (catalogue changes only, not live provider feeds).
- Playwright production screenshot/video capture workflow; downloadable evidence is attached to its GitHub Actions run.
- Vitest cases, GitHub Actions CI and technical/business documentation.

## Deployment configuration

The deployed application uses these server-side environment variables:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; never use a `NEXT_PUBLIC_` prefix.
- `OPENAI_API_KEY` — required for AI workload extraction.
- `RESEND_API_KEY` — required for confirmation email.
- `LEAD_FROM_EMAIL` — optional sender override. The current test deployment successfully sent using Resend's `onboarding@resend.dev` sender.
- `CRON_SECRET` — required to authorize Vercel's scheduled price-alert check; set it as a secret environment variable and redeploy.

To reproduce the setup, create a Supabase project, run `supabase/schema.sql` and then `supabase/price-alerts.sql` in its SQL Editor, configure the environment variables in Vercel, and redeploy. Vercel Cron runs `/api/cron/price-alerts` daily at 09:00 UTC. Never commit or paste secrets into source files, issues or chat.

## Verification status (2026-12-16)

Confirmed in the deployed application by the project owner:
- AI workload extraction returned structured, editable workload fields.
- Supabase schema and required RPC functions were installed; public report creation succeeded and a generated report URL opened.
- Lead capture succeeded and the Meterline confirmation email arrived in the inbox.
- Latest Vercel production deployment showed **Ready**.

Confirmed in GitHub Actions:
- [Latest CI run #120](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49772906405) completed successfully. Its `verify` job passed `npm install`, `npm run typecheck`, `npm run test` and `npm run build`.
- [Latest Lighthouse audit #37](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49772906465) completed successfully against production.

These checks do not establish invoice-level savings, provider-side spending limits, or concurrency behavior at the budget ceiling. The three-run production Lighthouse mobile audit recorded Performance 90/99/99 (average 96), Accessibility 95/95/95, Best Practices 96/96/96 and SEO 100/100/100. See [TESTS.md](TESTS.md).

## Budget and abuse controls

The intake endpoint reserves $0.50 from a UTC-day ledger before each AI call and allows at most ten intake calls/day per hashed client IP. The atomic database reservation caps application-authorized intake at $5/day across app instances; failed or abandoned calls consume their reservation until the next UTC day. This is a conservative application-side reservation ceiling, not reconciliation against the provider invoice or a hard provider billing limit. Monitor actual provider usage and configure provider-side spending controls as a second layer.

Lead capture is limited to five submissions/day per hashed client IP. Configure retention/deletion, backups, monitoring and abuse controls before collecting real customer data.

## Known limitations

- Model prices are illustrative and have not been independently live-verified against every provider's current terms.
- Model quality tiers are task-tag heuristics; there is no benchmark/evaluation harness or quality guarantee.
- AI intake currently presents a general review reminder; it does not identify each individual inferred field.
- Price alerts compare the locally maintained catalogue snapshot when it changes in a later deployment. They do not poll official provider price feeds; do not describe them as live market alerts. The project owner reported applying the migration, configuring `CRON_SECRET`, and successfully saving a test alert. Scheduled notification delivery after a catalogue change has not yet been independently verified.
- Report-specific Open Graph and Twitter metadata are generated, but link-preview rendering has not been independently checked across social platforms.
- Lighthouse mobile audit (three production runs): Performance 90/99/99 (average 96), Accessibility 95/95/95, Best Practices 96/96/96, SEO 100/100/100. See the [Lighthouse workflow](https://github.com/ganeshaggetti/meterline-llm-cost-optimizer/actions/runs/49772906465).
- Three production browser evidence files (desktop screenshot, mobile screenshot, and browser recording) were captured by the [production demo workflow](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275); download its `meterline-live-demo-evidence` artifact. The recording demonstrates page scrolling, not a complete end-to-end user journey.
- The customer interview requirement remains outstanding; no conversations have been represented as real. The assignment's five-distinct-calendar-day commit cadence was not met and cannot be recreated retroactively.

## Run locally

Requires Node.js 22 LTS recommended.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Key decisions

1. Next.js App Router keeps UI and server-side intake in one TypeScript codebase.
2. Cost calculations are deterministic; the LLM only proposes structured intake fields.
3. Manual entry works without an AI key.
4. Batch and cache shares are treated as disjoint to avoid double counting; recommendations do not claim an upgrade as savings when its modeled cost is higher than the current selection.
5. Assumptions and known limitations are disclosed instead of presenting estimates as guaranteed savings.

## Demo and presentation materials

- [Demo video production pack](DEMO_VIDEO_SCRIPT.md) contains a 90-second live-product walkthrough script, architecture explainer prompt, synthetic scenario prompt and production safeguards. It is a script pack, not a claim that a rendered AI video exists.
- [Simulated customer scenarios](SIMULATED_CUSTOMER_SCENARIOS.md) contains three fictional personas for clearly labelled dramatizations. These are not interviews, testimonials or validated customer evidence.
- [Production browser evidence](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275) contains a desktop screenshot, mobile screenshot and browser recording artifact. The recording demonstrates page scrolling, not a complete end-to-end customer journey.

## Assignment disclosures

ChatGPT was used to assist with code and documentation. The project owner should review the implementation and describe their own verification honestly in the retrospective.
