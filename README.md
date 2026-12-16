# Meterline — LLM Cost Optimizer

Meterline is a Next.js and TypeScript prototype that estimates LLM workload spend and compares model-routing, caching, batching and committed-capacity scenarios. It includes structured AI-assisted intake with manual fallback, deterministic calculations, shareable reports and lead capture. It is an assignment prototype: catalogue prices are illustrative, model tiers are heuristic, and estimates are not guaranteed savings.

> **Live demo:** https://meterline-llm-cost-optimizer-lilac.vercel.app/

## Latest verification

Submission-readiness changes were merged to main on 2026-12-16:
- Merge commit: 9f7fee26fadc3564aa5071f2b4cfbc08c8acec97
- [Merged PR #1](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/pull/1)
- [Post-merge CI](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49816471274)
- [Post-merge Lighthouse audit](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49816471489)

At the time this README was updated, both post-merge workflows were queued. Do not call the merge commit verified until the runs complete successfully. The preceding submission-branch CI passed on 5bb251af933192813d24c8fc649cb6239328bea9.

**Deployment note:** the latest Vercel deployment attempt reported a deployment-rate limit with a retry window of 24 hours. Do not assume the latest GitHub commit is deployed until Vercel reports Ready for that commit.

## Screenshots and video

- [Production browser evidence workflow/artifact](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275) — browser screenshots and a page-scroll recording; not a narrated end-to-end demo.
- [Demo video production pack](DEMO_VIDEO_SCRIPT.md) — walkthrough narration, shot list, architecture animation and fictional storyboards.
- [Generated scenario video asset manifest](public/demo-scenarios/ASSET_MANIFEST.md) — records three rendered 10-second, 720p animated fictional scenario clips (SaaS founder, engineering manager, platform engineer).

The three rendered clips are animated motion graphics with persistent fictional-scenario disclosures; they are not real customer reviews, interviews, quotations or endorsements. The MP4 binaries were delivered as conversation attachments and are not yet committed to the repository. A narrated end-to-end product walkthrough and permanent inline screenshots remain outstanding.

## Implemented

- Multiple workload lines with provider, model, volume, token, task, quality, cache-share and batch-share inputs.
- Browser-local workload persistence.
- Deterministic calculator with eligible alternatives and independent model-routing, cache and batch what-if comparisons.
- Separate 50/50 split-routing scenario for eligible cheapest-that-works workloads.
- Optional server-side AI intake with Zod validation and manual-entry fallback.
- Public reports persisted through Supabase; server validates inputs and recalculates results.
- Lead persistence and transactional confirmation email using Supabase and Resend.
- Supabase-backed per-IP limits and atomic daily AI budget reservation.
- Catalogue price-alert subscriptions with authenticated daily Vercel Cron check. Alerts compare local catalogue snapshots, not live provider feeds.
- Vitest, GitHub Actions CI, Lighthouse workflow and project documentation.

## Deployment configuration

Server-side environment variables:
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY (server-only)
- OPENAI_API_KEY
- RESEND_API_KEY
- LEAD_FROM_EMAIL (optional)
- CRON_SECRET

Run supabase/schema.sql and supabase/price-alerts.sql in Supabase, configure environment variables in Vercel and redeploy. Cron runs /api/cron/price-alerts daily at 09:00 UTC. Never commit or paste secrets into source files or chat.

## Budget and abuse controls

The intake endpoint reserves $0.50 from a UTC-day ledger before each AI call and allows at most ten calls/day per hashed client IP. The atomic database reservation caps application-authorized intake at $5/day across app instances. This is not provider invoice reconciliation or a provider-enforced billing limit. Configure provider-side spending controls separately.

Lead capture is limited to five submissions/day per hashed client IP. Configure retention, deletion, backups and monitoring before collecting real customer data.

## Known limitations and evidence gaps

- The static model catalogue is **not a complete live price list**. It includes dated public standard/batch/cache rates for selected SKUs and illustrative legacy rows for others. Cache writes, regional premiums, contract discounts and some context tiers are not modeled. See PRICING_SOURCES.md.
- Model tiers are task-tag heuristics; no benchmark/evaluation harness or quality guarantee exists. See MODEL_TIERS.md.
- AI intake does not identify each inferred field individually.
- Price alerts compare local catalogue snapshots; they do not poll provider price feeds.
- Customer interview requirement remains outstanding: **0 of 3 genuine qualified conversations completed**. CUSTOMER_CONVERSATIONS.md contains simulated examples and a real discovery protocol, not actual interviews.
- Five-distinct-calendar-day commit cadence was not met and cannot be recreated retroactively. BUILD_LOG.md records actual dates only.
- Finished narrated product walkthrough, permanent screenshots and post-merge workflow verification remain outstanding until evidence is recorded.

## Run locally

Requires Node.js 22 LTS recommended.

    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000.

    npm run lint
    npm run typecheck
    npm run test
    npm run build

## Key decisions

1. Next.js App Router keeps UI and server-side intake in one TypeScript codebase.
2. Cost calculations are deterministic; the LLM only proposes structured intake fields.
3. Manual entry works without an AI key.
4. Cache and batch shares are treated as disjoint; lever bars are independent what-if comparisons and must not be summed.
5. Assumptions and limitations are disclosed instead of presenting estimates as guaranteed savings.

## Submission documents

- ARCHITECTURE.md
- BUILD_LOG.md
- RETRO.md
- TESTS.md
- PRICING_SOURCES.md
- MODEL_TIERS.md
- PROMPTS.md
- CUSTOMER_CONVERSATIONS.md
- LANDING_COPY.md
- GTM.md
- UNIT_ECONOMICS.md
- METRICS.md
- DEMO_VIDEO_SCRIPT.md

## Assignment disclosure

ChatGPT was used to assist with code and documentation. The project owner should be prepared to explain design, calculations, trade-offs and remaining limitations.