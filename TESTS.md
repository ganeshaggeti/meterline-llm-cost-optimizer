# Test plan and verification record

## Commands

- Install: `npm install`
- Lint: `npm run lint`
- Type-check: `npm run typecheck`
- Automated tests: `npm run test`
- Production build: `npm run build`

## Automated test files

### `tests/cost-engine.test.ts` — 20 cost-engine cases

The suite covers positive baseline spend; non-negative savings when candidates cost more; request-volume scaling; multi-line aggregation; bounded and disjoint cache/batch shares; avoiding double-counting; up to three alternatives; annualization; task/quality filtering; missing eligible candidates; quality warnings; zero-token boundaries; request/token ceilings; separate committed-capacity savings; empty workloads; and explanations when the selected model remains selected. Refer to the test file for exact assertions.

### `tests/intake.test.ts` — 5 intake/schema cases

The suite covers valid workload data, unknown providers, provider/model mismatch, invalid cache/batch shares and zero requests. These are schema tests; they do not call the live OpenAI API.

## Latest previously verified CI

The latest previously inspected successful CI run was [run #140](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49775772809), on commit `78904d947d748d7f67881b7a8f98d208e762cb50`. It passed the workflow as it existed at that commit. The CI workflow is now being expanded to include lint; the new lint-enabled run must pass before claiming the updated pipeline is green.

The latest previously inspected successful production Lighthouse audit was [run #57](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49775772641). Earlier three-run mobile scores recorded Performance 90/99/99 (average 96), Accessibility 95/95/95, Best Practices 96/96/96 and SEO 100/100/100. These are prior results, not a claim that a new audit has run after current changes.

## Manual checks reported by the project owner

- AI intake returned structured workload fields for review.
- Supabase schema and required RPC functions were installed.
- Public report creation succeeded and its URL displayed the report.
- Lead capture succeeded and a confirmation email arrived.
- A price-alert subscription was saved successfully.
- The Vercel production deployment showed Ready.

These are owner-reported manual checks, not automated integration tests. Scheduled price-alert email delivery after a real catalogue change has not been verified.

## Remaining verification

- Confirm the lint-enabled CI workflow passes.
- Test intake failure, timeout and invalid-output fallback against deployed configuration.
- Test daily budget ceilings and per-IP limits at thresholds, including concurrent requests.
- Validate Open Graph/Twitter previews using a public report URL.
- Verify provider prices, cache/batch terms and model availability against official current sources.
- Run representative model-quality evaluations.
- Capture a complete user-journey demo video.
- Conduct and document three genuine 10–15 minute customer conversations with people who pay for or manage LLM API usage.

The $5/day intake control is an application-side reservation ceiling, not provider invoice reconciliation or a provider-enforced billing limit.
