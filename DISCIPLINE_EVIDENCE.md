# Assignment discipline — evidence ledger and recovery plan

**Audit date:** 2026-12-16

## Requirement status

| Requirement | Evidence currently available | Status |
|---|---|---|
| Six daily build-log entries in a six-day window | Work history available for this project is concentrated on 2026-12-16. | Not met; cannot be backdated. |
| Commits on at least five distinct calendar days | Current history shows work concentrated on one calendar day. | Not met; later commits cannot repair the historical window. |
| Conventional commit messages | Recent work uses conventional docs commit messages. | Partially met; audit all historical commits. |
| CI on every push to main | GitHub Actions configured; merge-commit run was queued at audit time. | Pending post-merge result. |
| Lighthouse thresholds | Earlier audit passed; post-merge audit queued at audit time. | Pending artifact review. |
| AI-use disclosure | README and RETRO disclose ChatGPT assistance. | Documented. |
| Real customer conversations | 0/3 qualified conversations. | Not met. |
| Pricing/model evidence | First-party pricing audit recorded; app catalogue remains stale/simplified. | Audit documented; implementation not reconciled. |
| Demo video/screenshots | Browser evidence and production pack exist; finished narrated walkthrough missing. | Partially met. |

## Non-negotiable evidence rules

- Never create commits with fabricated author/committer dates or claim work occurred on a date it did not.
- Never invent hours, customer names, spend amounts, quotes, interview dates, recordings or endorsements.
- Never describe fictional AI scenes as interviews, customers or testimonials.
- Never mark prices verified unless exact model ID, API surface, region, effective date and billing dimensions are checked.
- Keep research notes permissioned; do not store API keys, prompts, customer records or unredacted invoices.

## Forward-looking operating cadence

For future work, not as a repair of the original assignment window:
1. At the start of each actual session, record date, start time and intended deliverable.
2. At the end, record actual elapsed time, shipped changes, tests, blockers and next step.
3. Commit each coherent change with a conventional message on the actual day.
4. Run lint, type-check, unit tests and production build before updating a PR.
5. After merge, verify the exact merge SHA in CI and deployment.
6. Maintain pricing records with source URL, exact model ID, endpoint, region, date, rate dimensions and reviewer.
7. Maintain customer research records with participant qualification, consent, actual date/duration and evidence status.

## Immediate next steps

- [ ] Wait for post-merge CI and Lighthouse; inspect logs and artifacts.
- [ ] Migrate pricing schema and cost engine to exact provider-specific rate cards before presenting numeric results as current.
- [ ] Complete three real 10–15 minute conversations with people who personally pay for or manage LLM API spend.
- [ ] Record a real product walkthrough and capture genuine application screenshots.
- [ ] On the next actual workday, create a dated build-log entry with time tracked prospectively.

**Conclusion:** The discipline gap is real. This ledger improves transparency and establishes a forward process; it does not satisfy or retroactively repair the original five-day commit requirement.