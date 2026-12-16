# Build log

This log records work that actually happened. Do not backdate entries or invent separate workdays. The assignment asks for six dated entries across the work period and commits on at least five distinct calendar days; only the actual dates below are recorded. The remaining schedule requirement cannot be recreated honestly after the fact.

## 2026-12-16 — Initial implementation and application hardening

- Work completed: reviewed the assignment and Next.js scaffold; tightened cost-engine selection so strict quality constraints are not silently violated and more expensive models are not presented as savings; made public reports validate workload lines and recompute results server-side; replaced in-memory intake/lead throttles with Supabase-backed fixed-window limits and hashed client keys; added request-size limits; corrected the default workload model ID; aligned model-tier documentation with the catalogue; added provider/model consistency validation and a safe fallback for stale model IDs; bounded AI intake output; added description-length validation; fixed Next.js internal navigation and provider/model dropdown typing.
- Decisions: keep prices explicitly illustrative; do not claim a live price feed or quality equivalence. AI is limited to intake; calculations remain deterministic.
- Verification at this stage: GitHub commits were accepted. A local clone/test attempt could not proceed because the execution environment could not resolve github.com; CI was used for repeatable code verification later.

## 2026-12-16 — Backend integration and deployment verification

- Work completed by the project owner: created/configured the Supabase project, ran the schema and corrected SQL execution issues, configured server-side Supabase and OpenAI credentials in Vercel, configured a replacement Resend API key, and redeployed.
- Manual checks reported by the project owner: AI workload extraction returned structured values; public report creation succeeded and the resulting report URL displayed; lead capture succeeded and the Meterline confirmation email arrived in the inbox; latest Vercel deployment showed Ready.
- Automated verification: GitHub Actions run #75 completed successfully. The verify job passed dependency installation, TypeScript typecheck, Vitest tests and production build.
- Security decision: service-role and provider keys remain server-side. The $5/day AI control is an application-side reservation ceiling, not a provider billing cap.
- Additional automated verification: production Lighthouse mobile audit workflow completed successfully on all three runs. Scores: Performance 90/99/99 (average 96), Accessibility 95/95/95, Best Practices 96/96/96, SEO 100/100/100. GitHub Actions CI run #84 also completed successfully on the Lighthouse workflow commit.
- Remaining: three genuine customer interviews, real screenshots and demo recording, live price verification, quality benchmarks, provider-side spend controls and deeper rate-limit/budget concurrency tests. The assignment's six-day log and five-distinct-calendar-day commit cadence were not met; only actual work dates are recorded. Do not fabricate evidence or claim these checks passed.


## 2026-12-16 — Submission presentation materials

- Work completed: added a demo-video production pack with a narrated product walkthrough, architecture explainer prompt, synthetic-scenario prompt and production safeguards; added three explicitly fictional customer scenarios for use only in labelled dramatizations; linked both documents from the README.
- Evidence boundary: no rendered AI video or genuine customer interview is claimed by these documents. Existing Playwright artifacts are browser captures, not AI-generated testimonials.


## 2026-12-16 — Final production workflow verification

- Work completed: checked the latest GitHub Actions results associated with the final application commit and refreshed the README and test record to point to those runs.
- Verification: CI run #120 completed successfully; its verify job passed dependency installation, TypeScript typecheck, Vitest tests and Next.js production build. Lighthouse audit run #37 completed successfully against the production deployment. The project owner also confirmed the Vercel deployment check was successful.
- Evidence boundary: a successful Lighthouse workflow does not by itself establish a new score unless the report is inspected. The earlier documented three-run scores remain separately identified. Real customer interviews, scheduled price-alert email delivery, provider-price verification and the five-distinct-calendar-day commit requirement remain outstanding.


## 2026-12-16 — Rubric-focused improvements

- Work completed: expanded the go-to-market plan with a defined beachhead role/company stage, one primary no-paid distribution channel, a 30-day plan, a first-100-visitor funnel hypothesis and week-one decision thresholds. Expanded unit economics with explicit hypothetical CAC by channel, conversion assumptions, contribution/payback arithmetic and reverse-planned $1m ARR math. Expanded metrics with event names, funnel denominators and experiment thresholds. Refreshed README and TESTS links to the latest successful CI and Lighthouse runs.
- Product improvement: split cost-engine savings attribution into model-routing, cache and batch components; updated the results page to display those levers separately and show eligible 50/50 split-routing as a separate scenario rather than silently adding it to the main estimate. Added three tests for attribution completeness and isolated cache/batch attribution.
- Verification: prior commit `aac2b1c` had successful CI #154 and Lighthouse #71. The additional commits in this entry have triggered new workflows; their outcomes are pending and must be checked before claiming this exact revision is green.
- Remaining: genuine customer conversations, verified provider pricing and model tiers, complete end-to-end demo video, permanent inline screenshots, provider-side spend controls and the assignment's multi-day commit cadence remain outstanding. No historical dates or customer evidence were fabricated.


## 2026-12-16 — Assignment completeness and evidence review

- Work completed: expanded `PROMPTS.md` with the complete intake contract, schema limits, adversarial examples, ambiguity handling and manual fallback; expanded `RETRO.md` with the actual recent CI debugging examples and current limitations; refreshed `README.md` and `TESTS.md` to describe independent savings scenarios and the latest verified workflows; expanded `DEMO_VIDEO_SCRIPT.md` with a full 90-second capture plan, voiceover, screen-recording checklist, architecture-animation prompt and strict fictional-scenario disclosure.
- Evidence policy: the customer discovery file remains clearly labelled as three fictional scenarios, not interviews. No fake quotations, endorsements or interview dates were added. The video pack is a production script, not a claim that a rendered video exists.
- Verification: CI #173 and Lighthouse #90 completed successfully on commit `78e3539`. The subsequent documentation changes have triggered CI #174/#175 and Lighthouse #91/#92; those later runs must finish before the current documentation revision can be called green.
- Remaining: three genuine customer conversations, a rendered product walkthrough, permanent inline screenshots, provider-specific live price verification, benchmark-backed model tiers, provider-side spending controls, and the historical five-day commit cadence remain outstanding. No backdated work or fictional validation was recorded.
