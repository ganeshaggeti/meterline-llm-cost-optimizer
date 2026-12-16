# Architecture

## System diagram

```mermaid
flowchart TD
  A[Browser workload form] --> B{Input method}
  B -->|Manual| E[Validated workload lines]
  B -->|Plain English| C[Next.js intake API]
  C --> D[Supabase IP limit and daily budget reservation]
  D --> F[OpenAI structured extraction]
  F --> G[Zod schema validation]
  G --> E
  E --> H[Deterministic TypeScript cost engine]
  H --> I[Results and savings explanations]
  I --> J[Supabase public report API]
  I --> K[Supabase lead API]
  K --> L[Resend confirmation]
  M[Vercel daily cron] --> N[Saved catalogue price alerts]
  N --> O[Compare local catalogue]
  O --> P[Resend alert if threshold crossed]
```

## Stack choice

Next.js App Router, React and TypeScript keep the interface and server API routes in one deployable application. Zod validates untrusted input at API boundaries. Vitest covers deterministic calculations and intake schemas. Supabase stores reports, leads, rate-limit counters and atomic daily budget reservations. Resend sends transactional email. Vercel hosts the application and scheduled price-alert endpoint.

## Data flow

1. The browser accepts manual workload fields or a plain-English description. Manual entry remains available when AI intake is unavailable.
2. The intake route bounds request size and description length, applies per-IP limits and reserves a fixed amount against the UTC-day application budget before calling a fixed low-cost model.
3. The model returns JSON. Zod validates provider/model consistency, numeric bounds and supported task/quality values. The user reviews and edits extracted values before calculation.
4. The pure cost engine reads the local catalogue. It does not call an LLM or trust client-supplied savings.
5. Report creation validates workload lines and recalculates results server-side. Public report data excludes contact details and raw intake descriptions.
6. Lead capture validates and rate-limits submissions, stores the lead and can send a confirmation email.
7. Price alerts compare a saved baseline with the catalogue deployed in the current application version.

## LLM cost and latency boundaries

The intake endpoint uses a fixed model, bounded output, an eight-second timeout and a 5,000-character description limit. The configured controls allow at most ten requests/day per hashed IP and reserve $0.50 per request against a shared $5/day UTC application ledger. This is an application-side reservation ceiling, not provider invoice reconciliation or a provider-enforced billing limit. Configure provider-side spend limits separately.

Cost calculations are deterministic. Current model rates and cache/batch terms are illustrative catalogue inputs, not live provider prices. Quality tiers are heuristics, not benchmark results. The 20% committed-capacity reduction is a hypothetical scenario, not a contracted offer. Cache and batch shares are modeled as disjoint to avoid double counting.

## Scaling plan for 10,000 reports/day

The prototype needs additional operational work before this load:
- Add database indexes, connection pooling and load tests for report creation and read traffic.
- Cache immutable public report reads at the edge and introduce report expiry/retention and deletion workflows.
- Add structured logs, tracing, latency/error dashboards and alerting without logging prompts, secrets or personal data.
- Move secondary work such as email and alert delivery to an idempotent queue with bounded retries and dead-letter handling.
- Load-test concurrent budget reservations and rate-limit writes; add back-pressure and circuit breakers.
- Add backups, restore drills, abuse monitoring and incident procedures.
- Reconcile application reservations with provider invoices and enforce provider-side budgets independently.

## Privacy and limitations

Workload drafts are kept in browser localStorage. Supabase stores public reports and lead records. Public reports omit contact details and raw descriptions. IPs are hashed before rate-limit storage. Service-role and provider keys are server-only.

Before real customer use, add a documented retention/deletion process, security review, provider-side spend controls, official price verification, benchmark-backed quality tiers and social-preview validation. Price alerts compare against the local catalogue only; they do not poll provider pricing APIs.
