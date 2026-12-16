# Test plan

Automated cases are in tests/ and run with npm test.

1. Positive baseline spend.
2. Savings never negative.
3. Spend scales with request volume.
4. Multiple lines aggregate.
5. Batch/cache shares are disjoint.
6. Savings are not added twice across lines.
7. Up to three alternatives returned.
8. Annual savings equal monthly savings multiplied by twelve.
9. Valid intake schema accepted.
10. Invalid provider rejected.
11. Invalid share rejected.
12. Zero requests rejected.

These are authored test cases, not evidence of a successful run. Run npm install, npm test, npm run typecheck and npm run build before submission.