# Meterline — LLM Cost Optimizer

Meterline is a Next.js and TypeScript prototype that estimates LLM workload spend and compares model-routing, caching, batching and committed-capacity scenarios. It includes structured AI-assisted intake with manual fallback, deterministic calculations, shareable reports and lead capture. It is an assignment prototype: catalogue prices are illustrative, model tiers are heuristic, and estimates are not guaranteed savings.

> **Live demo:** https://meterline-llm-cost-optimizer-lilac.vercel.app/

## Latest verification

The latest main-branch commit currently verified by GitHub Actions is `7feb4596fe1d130d555a36f07a608a3376d4e2bf`:

- [CI #177 — passed](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49813988693)
- [Lighthouse audit #94 — passed](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49813988790)

CI runs dependency installation, lint, TypeScript type-checking, Vitest and the Next.js production build. Lighthouse audit #94 completed successfully; consult its artifact for exact measured scores. These checks verify the recorded commit, not a later un-deployed revision.

**Deployment note:** the latest Vercel deployment attempt reported a deployment-rate limit with a retry window of 24 hours. The existing production URL remains the demo target, but do not assume the latest GitHub commit is deployed until Vercel reports Ready for that commit.

## Screenshots and video

- [Production browser evidence workflow/artifact](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275) — browser screenshots and a page-scroll recording. This is not a narrated end-to-end product demo.
- [Demo video production pack](DEMO_VIDEO_SCRIPT.md) — product walkthrough narration, shot list, architecture animation and three clearly disclosed fictional problem-dramatization storyboards.

The three synthetic-actor storyboards are fictional scenarios, not customer reviews, interviews, quotations or endorsements. Each must display the persistent label “AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL”. A finished narrated product video and permanently hosted inline screenshots remain outstanding. Do not describe the production pack or browser-scroll recording as a completed product demo.

## Implemented

- Multiple workload lines with provider, model, volume, token, task, quality, cache-share and batch-share inputs.
- Browser-local workload persistence.
- Deterministic cost calculator with eligible model alternatives, explanations and independent model-routing, cache and batch what-if comparisons.
- Separate 50/50 split-routing scenario for eligible cheapest-that-works workloads; it is not silently added to the main optimized estimate.
- Optional server-side AI intake with Zod validation, bounded requests and manual-entry fallback.
- Public reports persisted through Supabase; the server validates workload lines and recalculates results.
- Lead persistence and transactional confirmation email using Supabase and Resend.
- Supabase-backed per-IP limits and an atomic daily AI budget reservation.
- Supabase-backed catalogue price-alert subscriptions with an authenticated daily Vercel Cron check. Alerts compare local catalogue snapshots, not live provider feeds.
- Vitest tests, GitHub Actions CI, Lighthouse workflow and technical/business documentation.

## Deployment configuration

The deployed application uses these server-side environment variables:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; never use a `NEXT_PUBLIC_` prefix.
- `OPENAI_API_KEY` — required for AI workload extraction.
- `RESEND_API_KEY` — required for confirmation email.
- `LEAD_FROM_EMAIL` — optional sender override.
- `CRON_SECRET` — required to authorize the scheduled price-alert check.

To reproduce the setup, create a Supabase project, run `supabase/schema.sql` and then `supabase/price-alerts.sql` in its SQL Editor, configure the environment variables in Vercel, and redeploy. Vercel Cron runs `/api/cron/price-alerts` daily at 09:00 UTC. Never commit or paste secrets into source files, issues or chat.

## Budget and abuse controls

The intake endpoint reserves $0.50 from a UTC-day ledger before each AI call and allows at most ten intake calls/day per hashed client IP. The atomic database reservation caps application-authorized intake at $5/day across app instances; failed or abandoned calls consume their reservation until the next UTC day. This is an application-side reservation ceiling, not reconciliation against the provider invoice or a provider-enforced billing limit. Monitor actual provider usage and configure provider-side spending controls separately.

Lead capture is limited to five submissions/day per hashed client IP. Configure retention/deletion, backups, monitoring and abuse controls before collecting real customer data.

## Known limitations and evidence gaps

- Model prices are illustrative and have not been independently reconciled to every provider's current terms. See [PRICING_SOURCES.md](PRICING_SOURCES.md).
- Model quality tiers are task-tag heuristics; there is no benchmark/evaluation harness or quality guarantee. See [MODEL_TIERS.md](MODEL_TIERS.md).
- AI intake presents a general review reminder; it does not identify each inferred field individually.
- Price alerts compare the locally maintained catalogue snapshot when it changes in a later deployment. They do not poll official provider price feeds. Saving a test alert was reported; scheduled notification delivery after a real catalogue change has not been independently verified.
- Report-specific Open Graph and Twitter metadata are generated, but link-preview rendering has not been independently checked across social platforms.
- The customer interview requirement remains outstanding. [CUSTOMER_CONVERSATIONS.md](CUSTOMER_CONVERSATIONS.md) contains clearly labelled fictional scenarios and an interview plan, not real interviews.
- The assignment's five-distinct-calendar-day commit cadence was not met and cannot be recreated retroactively. [BUILD_LOG.md](BUILD_LOG.md) records actual dates only.

## Run locally

Requires Node.js 22 LTS recommended.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Useful verification commands:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Key decisions

1. Next.js App Router keeps UI and server-side intake in one TypeScript codebase.
2. Cost calculations are deterministic; the LLM only proposes structured intake fields.
3. Manual entry works without an AI key.
4. Cache and batch request shares are treated as disjoint; lever bars are independent what-if comparisons and must not be summed. Split routing and committed-capacity are separate scenarios.
5. Assumptions and limitations are disclosed instead of presenting estimates as guaranteed savings.

## Submission documents

- [Architecture and scale plan](ARCHITECTURE.md)
- [Build log](BUILD_LOG.md)
- [Retrospective](RETRO.md)
- [Test plan and verification record](TESTS.md)
- [Pricing source register](PRICING_SOURCES.md)
- [Model-tier assumptions](MODEL_TIERS.md)
- [Intake prompt](PROMPTS.md)
- [Customer discovery scenarios and interview template](CUSTOMER_CONVERSATIONS.md)
- [Landing-page copy](LANDING_COPY.md)
- [Go-to-market plan](GTM.md)
- [Unit economics](UNIT_ECONOMICS.md)
- [Product metrics](METRICS.md)
- [Demo video production pack](DEMO_VIDEO_SCRIPT.md)

## Assignment disclosure

ChatGPT was used to assist with code and documentation. AI-generated changes were reviewed against CI results, but the project owner should be prepared to explain the design, calculations, trade-offs and remaining limitations.
