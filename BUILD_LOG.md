# Build log

Keep this log truthful. Add an entry only on a day work actually happens. Do not backdate entries or claim tests passed unless actually run. The assignment asks for six dated entries across the work period; future entries must be completed on the actual days worked.

## 2026-12-16 — Initial implementation, validation and deployment fixes

- Work completed: repository and Next.js scaffold reviewed; cost-engine selection now avoids silently violating strict quality constraints and avoids labeling more expensive model choices as savings; public reports now recompute results server-side from validated workload inputs; intake and lead endpoints now use a Supabase-backed fixed-window rate-limit RPC; request bodies are size-limited; corrected the initial workload model ID; aligned MODEL_TIERS.md with the catalogue; added model/provider consistency validation; added a valid model fallback for stale IDs; capped AI intake output tokens; added description-length validation; corrected Next.js internal navigation to use Link; fixed TypeScript model/provider dropdown types; clarified backend setup and limitations in README.
- Deployment: Vercel production build initially exposed a Next.js lint error and two TypeScript dropdown type errors. Those fixes were committed. The user subsequently confirmed the Vercel deployment status as Ready and the homepage loaded.
- Decisions: keep the pricing catalogue explicitly illustrative; do not claim a live price feed or quality equivalence. AI is limited to intake; calculations remain deterministic.
- Blockers: local dependency install, Vitest and typecheck have not been run in this working session (attempted clone blocked by network/DNS); verified $5/day AI spend cap, live pricing verification, inferred-field indicators, and price alerts remain incomplete. Supabase and Resend integrations require deployment credentials and end-to-end verification.
