# Test plan and verification record

## Commands

- Install: `npm install`
- Lint: `npm run lint`
- Type-check: `npm run typecheck`
- Automated tests: `npm run test`
- Production build: `npm run build`

## Automated test files

### `tests/cost-engine.test.ts` — 25 cost-engine cases

The suite covers positive baseline spend; zero-request and zero-token boundaries; non-negative savings; request-volume scaling; multi-line aggregation; disjoint cache/batch shares; non-double-counting of overlapping request shares; a maximum of three alternatives; provider/model mismatch; request and token ceilings; annualization; separation of committed-capacity savings; empty workloads; frontier-only filtering; provider/tier warnings; selected-model quality conflicts; cache savings when retaining the current model; split-routing eligibility and 50/50 assumptions; frontier-only split prevention; retaining the baseline when no eligible candidate is cheaper; and independent model-routing, cache and batch scenario attribution.

### `tests/intake.test.ts` — 5 intake/schema cases

The suite covers valid workload data, unknown providers, provider/model mismatch, invalid batch shares and zero requests. These are schema tests; they do not call the live OpenAI API.

**Recorded suite inventory: 30 automated unit/schema cases across two test files.** This is not a claim of 30 end-to-end tests or a formal code-coverage percentage. Re-run `npm run test` on the final submission commit before submission.

## Latest verified main-branch GitHub Actions

Both workflows completed successfully on commit `7feb4596fe1d130d555a36f07a608a3376d4e2bf`:

- [CI run #177 — success](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49813988693). The workflow runs dependency installation, lint, TypeScript type-check, Vitest and Next.js production build.
- [Lighthouse audit #94 — success](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49813988790). The audit workflow completed successfully against the production deployment. Consult its report artifact for exact current scores.

Earlier three-run production Lighthouse mobile scores recorded Performance 90/99/99 (average 96), Accessibility 95/95/95, Best Practices 96/96/96 and SEO 100/100/100. These are historical measurements, not a claim that audit #94 repeated the same scores.

## Manual checks reported by the project owner

- AI intake returned structured workload fields for review.
- Supabase schema and required RPC functions were installed.
- Public report creation succeeded and its URL displayed the report.
- Lead capture succeeded and a confirmation email arrived.
- A price-alert subscription was saved successfully.
- The Vercel production deployment showed Ready at an earlier point.

These are owner-reported manual checks, not automated integration tests. Scheduled price-alert email delivery after a real catalogue change has not been verified. The latest deployment attempt was reported as rate-limited by Vercel; check the deployment status before claiming the latest commit is live.

## Remaining verification

- Test intake failure, timeout and invalid-output fallback against deployed configuration.
- Test daily budget ceilings and per-IP limits at thresholds, including concurrent requests.
- Validate Open Graph/Twitter previews using a public report URL.
- Verify provider prices, cache/batch terms and model availability against official current sources.
- Run representative model-quality evaluations.
- Capture a complete user-journey demo video and publish permanent screenshots.
- Conduct and document three genuine 10–15 minute customer conversations with people who pay for or manage LLM API usage.

The $5/day intake control is an application-side reservation ceiling, not provider invoice reconciliation or a provider-enforced billing limit.
