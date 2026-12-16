# Test plan

Automated cases are in tests/ and run with npm test. GitHub Actions run #65 completed the typecheck, Vitest suite and production build successfully. The later documentation-only commits triggered another run; check Actions for its final status.

## Cost engine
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

## Intake validation
12. Valid workload data is accepted.
13. Unknown providers are rejected.
14. Model/provider mismatch is rejected.
15. Invalid cache/batch shares are rejected.
16. Zero requests are rejected.

## Operational checks still required
- Apply supabase/schema.sql to a non-production Supabase project and verify report, lead, rate-limit and budget RPC behavior.
- Verify intake rejects oversized/empty descriptions and fails closed when Supabase controls are absent.
- Verify the daily budget rejects the request that would exceed the UTC-day ceiling, including concurrent calls.
- Verify Resend only after configuring a verified sender.
- Verify report links and OG/Twitter previews using a real report created from test workload data.
- Run Lighthouse on the deployed production URL and record actual scores.

Do not claim the operational checks above have passed until they are executed against configured services.
