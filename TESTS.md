# Test plan and verification record

## Automated checks

The automated suite lives in `tests/` and runs with `npm test`.

[GitHub Actions CI run #120](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49772906405) completed successfully on 2026-12-16. The `verify` job passed all of these steps:

- `npm install`
- `npm run typecheck`
- `npm run test`
- `npm run build`

## Cost engine coverage (20 automated cases)

1. Positive baseline spend.
2. Savings never negative when a candidate costs more.
3. Spend scales with request volume.
4. Multiple lines aggregate.
5. Cache and batch shares are bounded and treated as disjoint request shares.
6. Savings are not double-counted across lines.
7. Up to three alternatives are returned.
8. Annual savings equal monthly savings multiplied by twelve.
9. Task and quality filters constrain candidate selection.
10. Missing eligible candidates preserve the current model and require review.
11. Cross-tier/provider recommendations surface a quality warning.

## Intake validation coverage (5 automated cases)

12. Valid workload data is accepted.
13. Unknown providers are rejected.
14. Model/provider mismatch is rejected.
15. Invalid cache/batch shares are rejected.
16. Zero requests are rejected.
17. Zero monthly requests and zero token volumes remain finite.
18. Workloads above documented request and token ceilings are rejected.
19. Committed-capacity scenario savings are reported separately from core savings.
20. Empty workload lists return zero, and cache/batch savings are explained even when the current model remains selected.

## Manual end-to-end checks confirmed by the project owner

- AI intake accepted a natural-language workload description and populated structured fields for review.
- Supabase schema and required RPC functions were installed.
- Public report creation succeeded and the generated report URL displayed the report.
- Lead capture succeeded and the Meterline confirmation email was received.
- The latest Vercel production deployment showed Ready.

These are manual checks, not automated integration tests. They do not prove all error paths or concurrency conditions.

## Remaining operational checks

- Verify intake rejects oversized/empty descriptions and fails closed when Supabase controls are absent.
- Verify the daily budget rejects a request that would exceed the UTC-day ceiling, including concurrent calls. The $5/day control is an application reservation ceiling, not a provider invoice limit.
- Verify per-IP rate limits at their thresholds and under concurrent requests.
- Check Open Graph/Twitter previews for a real public report URL.
- Production screenshot/video capture workflow completed successfully; [download the screenshot and recording artifact](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275). This validates page load and capture, not every interactive flow.
- Price-alert migration and `CRON_SECRET` were configured; a test subscription was saved. Scheduled notification delivery after a real catalogue change remains unverified.
- Completed production Lighthouse mobile audits: the latest audit workflow [run #37](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49772906465) completed successfully. The earlier three-run audit recorded Performance 90, 99, 99 (average 96); Accessibility 95 on all runs; Best Practices 96 on all runs; SEO 100 on all runs. Subsequent audit workflow runs also completed successfully. [Latest workflow and downloadable reports](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49763943416).
- Validate model rates, cache/batch eligibility and model availability against current official provider terms before using the calculator for real purchasing decisions.

Do not claim remaining operational checks have passed until they are actually executed.
