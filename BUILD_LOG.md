# Build log

This log records work that actually happened. The assignment asks for six dated daily entries and commits across at least five distinct calendar days in a six-day window. The recorded work available for this submission is dated 2026-12-16; the multi-day requirement was not met and cannot be recreated retroactively. Do not backdate entries or invent hours.

## Day 1 — 2026-12-16

**Hours worked:** Not reliably time-tracked; exact hours are unavailable.

**Shipped today:**
- Reviewed the assignment and hardened the Next.js/TypeScript application.
- Tightened cost-engine selection so strict quality constraints are not silently violated and more expensive models are not presented as savings.
- Made public reports validate workload lines and recompute results server-side.
- Replaced in-memory intake/lead throttles with Supabase-backed fixed-window limits and hashed client keys; added request-size limits.
- Added provider/model consistency validation, safe handling for stale model IDs, bounded AI intake output and description-length validation.
- Configured Supabase, server-side OpenAI and Resend credentials in Vercel; the owner reported successful structured intake, public report creation, lead capture and receipt of a confirmation email.
- Added separate model-routing, cache and batch what-if scenarios; split routing is presented as a separate scenario rather than silently included in the optimized total.
- Expanded technical, product, testing, pricing, model-tier, GTM, unit-economics, metrics and demo-production documentation.
- Verified GitHub CI #177 and Lighthouse audit #94 as successful on commit `7feb4596fe1d130d555a36f07a608a3376d4e2bf`.

**Learned:** Cost recommendations are only trustworthy when model eligibility, quality constraints, cache/batch overlap and price assumptions are explicit. An application-side budget reservation is not a provider-enforced billing cap.

**Stuck on:** The latest Vercel deployment attempt was rate-limited; live provider pricing and model availability have not been reconciled end-to-end; real customer discovery and a finished narrated demo are still outstanding.

**Tomorrow:** If the deployment limit clears, verify the latest deployment. Replace illustrative catalogue rates only after checking official provider rate cards. Conduct three real customer interviews, capture the actual end-to-end product journey, and update the report with evidence rather than assumptions.

## Historical work and evidence boundary

Earlier work entries in this project were all recorded on 2026-12-16. The project owner configured Supabase schema/RPCs, Vercel environment variables, Resend email and the deployed report flow. The owner reported that the confirmation email arrived and a test price alert was saved. The daily price-alert notification path after an actual catalogue change has not been independently verified.

The following requirements remain unmet: six distinct daily build-log entries, commits on five distinct calendar days, three genuine customer interviews, benchmark-backed model tiers, fully reconciled official provider pricing, permanent inline screenshots and a finished narrated end-to-end demo video. These gaps are disclosed rather than simulated.
