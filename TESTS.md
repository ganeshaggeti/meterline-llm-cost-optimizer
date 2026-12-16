# Test plan

Automated cases are in `tests/` and run with `npm test`.

## Cost engine

1. Positive baseline spend.
2. Savings never negative.
3. Spend scales with request volume.
4. Multiple lines aggregate.
5. Cache and batch shares are finite and treated as disjoint request shares.
6. Savings are not added twice across lines.
7. Up to three alternatives are returned.
8. Annual savings equal monthly savings multiplied by twelve.

## Intake validation

9. Valid workload data is accepted.
10. Unknown providers are rejected.
11. Model/provider mismatch is rejected.
12. Invalid cache/batch shares are rejected.
13. Zero requests are rejected.

These are authored test cases, not evidence of a successful test run. Run `npm install`, `npm test`, `npm run typecheck` and `npm run build` before submission. Vercel's production build has passed after the latest deployment fixes; local Vitest and typecheck results remain unverified.
