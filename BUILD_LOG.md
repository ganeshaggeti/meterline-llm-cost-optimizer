# Build log

Keep this log truthful. Do not backdate entries or claim tests passed unless actually run. Add one entry on each day you work.

## YYYY-MM-DD — Setup
- Work completed: repository and initial Next.js scaffold.
- Decisions: TypeScript and deterministic cost engine.
- Blockers: local install/build not verified.

## YYYY-MM-DD — Cost engine
- Work completed: schema, catalogue and first-pass calculator added.
- Decisions: cache and batch shares are disjoint.
- Blockers: official pricing verification pending.

## YYYY-MM-DD — Intake
- Work completed: server-side intake and Zod validation scaffold.
- Decisions: manual entry remains available without API key.
- Blockers: inferred-field UI and daily spend cap need work.

## YYYY-MM-DD — Testing and docs
- Work completed: unit tests and technical docs authored.
- Decisions: document limitations instead of claiming incomplete integrations.
- Blockers: tests not yet run locally.

## YYYY-MM-DD — Deployment
- Record actual work, choices and blockers.

## YYYY-MM-DD — Final verification
- Record actual test results, deployed URL and unresolved issues.

## 2026-12-16 — Validation and catalogue consistency
- Work completed: corrected the initial workload model ID, aligned MODEL_TIERS.md with the current catalogue, added model/provider consistency validation, added a valid model fallback for stale IDs, and capped AI intake output tokens.
- Decisions: keep the pricing catalogue explicitly illustrative; do not claim a live price feed or quality equivalence.
- Blockers: local dependency install, typecheck, tests and production build have not yet been run; durable daily AI spend cap and production rate limiting remain incomplete.