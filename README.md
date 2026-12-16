# Meterline — LLM Cost Optimizer

A free workload cost calculator for engineering teams using hosted large language models. It compares current spend with deterministic model and pricing optimizations, then produces a shareable report.

> Assignment project. Pricing and benchmark assumptions must be checked against the official sources listed in `PRICING_SOURCES.md` before production use. This calculator is an estimate, not a quality guarantee.

## Status

Initial project scaffold is being uploaded. The MVP includes workload inputs, deterministic cost calculations, model comparisons, AI-assisted intake with manual fallback, lead capture endpoints, and public report routes. Configure the environment and complete the deployment checklist before treating it as production-ready.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Environment

See `.env.example`. Never commit real credentials. AI intake is optional; without its server-side key, manual entry remains available.

## Decisions

1. Next.js App Router keeps UI, server routes, and Open Graph generation in one TypeScript codebase.
2. Cost math is deterministic code; the LLM only extracts a proposed workload structure.
3. The form is usable without an AI key, preventing a third-party outage from blocking the product.
4. Pricing records carry source metadata and checked dates so estimates can be audited.
5. Email is requested only after results, reducing friction and respecting the no-login requirement.

## Deployment

Deploy to Vercel or another Next.js host. Configure the environment variables, database schema, and transactional email provider before enabling persistent lead capture. See `ARCHITECTURE.md`.

## Screenshots and demo

Add three genuine screenshots and a short demo recording after running the application locally. Do not use mock screenshots as evidence of a deployed build.
