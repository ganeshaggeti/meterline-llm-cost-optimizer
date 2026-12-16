# Architecture

## Overview
Meterline is a Next.js App Router application written in TypeScript. The browser collects workload lines and displays estimates. The cost engine is a pure deterministic module; it does not call an LLM. Optional intake calls the OpenAI API from the server only and validates returned JSON with Zod.

## Request flow
1. User enters workload details manually or submits a plain-English description.
2. Intake endpoint applies a request-size limit and a basic per-process IP throttle.
3. Optional AI extraction proposes structured lines. Zod validates provider, task, quality, token counts and shares.
4. User can edit fields before calculation.
5. lib/cost-engine.ts calculates estimates using lib/models.ts.

## Cost assumptions
- Token prices are USD per million tokens and are illustrative catalogue values, not live pricing.
- Tier compatibility is a heuristic, not a benchmark-backed quality guarantee.
- Batch and cache shares are disjoint to avoid double counting.
- Committed capacity is an illustrative 20% discount applied once to optimized spend; actual terms require a quote.
- Calculation order: model/routing estimate, batch/cache estimate, committed-capacity estimate.

## Persistence and privacy
Workload form state is stored in browser localStorage. Persistent lead capture, durable rate limiting and public report storage are not implemented in this initial version. Public reports must omit email and company data.

## Security
Keep provider and database secrets server-side. Never expose service-role keys in NEXT_PUBLIC variables. Production needs shared rate limiting, request validation, a CSP, deletion policy and a verified provider spend cap.

## Known limitations
No live price synchronization, benchmark-verified quality tiers, durable report persistence, transactional lead capture, production-grade shared rate limiting or verified $5/day provider spend cap.