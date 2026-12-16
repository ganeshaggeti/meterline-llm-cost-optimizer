# Meterline — LLM Cost Optimizer

A Next.js and TypeScript prototype for estimating LLM workload costs and comparing simple routing, batch, cache and committed-capacity scenarios.

> This is an assignment prototype, not a production billing product. Price assumptions are illustrative and need checking against provider terms. Model-tier matching is heuristic, not a quality guarantee.

## Current implementation status

- Workload editor with multiple workload lines.
- Browser-local workload persistence.
- Initial deterministic cost engine and model catalogue.
- Optional server-side AI intake with Zod validation and manual-entry fallback.
- Initial unit tests and documentation.

Not implemented yet: persistent public reports, transactional lead capture, Supabase integration, durable cross-instance rate limiting, verified $5/day LLM spend cap, production-ready pricing verification, and report sharing. Do not treat these as completed features.

## Run locally

Requires Node.js 22 LTS recommended.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Verification

```bash
npm run typecheck
npm test
npm run build
```

These commands must be run before claiming the project passes. No local build/test result is asserted by this README.

## Environment

See `.env.example`. AI intake is optional; without an OpenAI API key, use manual entry. Keep all secrets server-side and never commit real credentials.

## Key decisions

1. Next.js App Router keeps UI and server-side intake in one TypeScript codebase.
2. Cost calculations are deterministic; the LLM only proposes structured intake fields.
3. Manual entry works without an AI key.
4. Batch and cache shares are treated as disjoint to avoid double counting.
5. Assumptions and known limitations are documented instead of presenting estimates as guaranteed savings.

## Deployment

Deployment is not yet configured or verified. Before production, implement persistent lead/report storage, transactional email, shared rate limiting, spend cap enforcement, pricing verification, privacy controls and security headers.

## Screenshots and demo

Add three genuine screenshots and a short demo recording after running the app. Do not add mock screenshots or claim a live deployment that has not been tested.

## Assignment disclosures

ChatGPT was used to assist with code and documentation. Review the implementation, run the tests, and describe your own verification honestly in the retrospective.
