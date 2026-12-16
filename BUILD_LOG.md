# Build log

Keep this log truthful. Add an entry only on a day work actually happens. Do not backdate entries or claim tests passed unless actually run. The assignment asks for six dated entries across the work period; future entries must be completed on the actual days worked.

## 2026-12-16 — Initial implementation, validation and deployment fixes

- Work completed: repository and Next.js scaffold reviewed; cost-engine selection now avoids silently violating strict quality constraints and avoids labeling more expensive model choices as savings; public reports now recompute results server-side from validated workload inputs; intake and lead endpoints now use a Supabase-backed fixed-window rate-limit RPC; request bodies are size-limited; corrected the initial workload model ID; aligned MODEL_TIERS.md with the catalogue; added model/provider consistency validation; added a valid model fallback for stale IDs; capped AI intake output tokens; added description-length validation; corrected Next.js internal navigation to use Link; fixed TypeScript model/provider dropdown types; clarified backend setup and limitations in README.
- Deployment: Vercel production build initially exposed a Next.js lint error and two TypeScript dropdown type errors. Those fixes were committed. The user subsequently confirmed the Vercel deployment status as Ready and the homepage loaded.
- Decisions: keep the pricing catalogue explicitly illustrative; do not claim a live price feed or quality equivalence. AI is limited to intake; calculations remain deterministic.
- Blockers: local dependency install, Vitest and typecheck have not been run in this working session (attempted clone blocked by network/DNS); verified $5/day AI spend cap, live pricing verification, inferred-field indicators, and price alerts remain incomplete. Supabase and Resend integrations require deployment credentials and end-to-end verification.

## 2026-12-16 — Cost safety and backend hardening follow-up

- Work completed: tightened model recommendations so a more expensive eligible model is not presented as a saving; added a guard for strict quality-tier selection; changed public report creation to validate workload lines and recompute all results on the server; replaced in-memory intake/lead throttles with an atomic Supabase RPC and hashed client keys; added request-body size limits; added cost-engine tests for strict quality filtering and the no-savings fallback; updated backend setup documentation.
- Security decisions: report payloads contain workload inputs and calculated output only, not email or prompt text; service-role access stays server-side; API routes fail closed if the database rate-limit function is missing.
- Verification: GitHub commits were accepted. A local clone/test attempt could not proceed because the execution environment could not resolve github.com. The Vercel deployment that the user previously confirmed Ready predates these follow-up commits; the latest changes still require a successful Vercel build and end-to-end checks.
- Remaining: verified $5/day provider-spend cap, verified current provider pricing, quality benchmarks, screenshots/demo, and real customer interviews. Do not fabricate any of these.
