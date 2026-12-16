# Architecture

## System diagram

```mermaid
flowchart TD
  A[Browser workload editor] --> B{Manual or plain English}
  B -->|Manual| H[Validated workload lines]
  B -->|Description| C[Next.js intake API]
  C --> D[Supabase IP limit and daily budget reservation]
  D --> E[OpenAI structured extraction]
  E --> F[Zod validation]
  F --> H
  H --> I[Deterministic cost engine]
  I --> J[Results and savings explanations]
  J --> K[Supabase public report API]
  J --> L[Supabase lead API]
  L --> M[Resend confirmation]
  N[Vercel daily cron] --> O[Supabase price-alert subscriptions]
  O --> P[Compare deployed local catalogue]
  P --> Q[Resend alert]
```

## Stack choice

Meterline uses Next.js App Router, React and TypeScript. Keeping the browser application and server API routes in one deployable project reduces operational overhead for a prototype. TypeScript and Zod validate data at API boundaries; Vitest covers pure calculations and schema behavior. Supabase persists reports, leads, rate-limit counters, budget reservations and alert subscriptions. Resend sends transactional email. Vercel hosts the application and scheduled catalogue check.

## Data flow

1. The browser collects workload lines and retains drafts in localStorage. A user can enter values manually or submit a plain-English description.
2. The intake route limits body and description size, applies a per-IP daily limit and reserves a fixed amount against the UTC-day application budget before making a provider call.
3. The server calls a fixed low-cost model with bounded output and timeout. Zod validates provider/model consistency and workload bounds. The UI asks the user to review and edit extracted fields.
4. The deterministic cost engine reads `lib/models.ts`; it does not call an LLM and does not trust browser-supplied savings.
5. Report creation validates workload lines and recalculates results server-side. Public report payloads exclude lead contact details and raw free-text intake descriptions.
6. Lead capture validates and rate-limits the request, stores lead details separately and optionally sends a confirmation email.
7. Price alerts compare saved subscriptions with the catalogue deployed in the current application version. This is not a live provider-price feed.

## Cost calculation and trust boundaries

Catalogue rates are USD per million tokens and are illustrative, not live-verified provider quotes. Task/quality compatibility is heuristic rather than benchmark-backed. The engine treats batchable and repeated-prefix shares as disjoint request shares, computes model/cache/batch scenarios, and shows a hypothetical 20% committed-capacity discount separately. That capacity assumption is not a supplier contract. Lower modeled cost does not establish quality parity; teams must evaluate representative prompts, latency, reliability and safety before switching.

The intake endpoint uses a fixed model, bounded output, an eight-second timeout, a 5,000-character description limit, up to ten intake calls per hashed IP per UTC day and a $0.50 application reservation per call. The shared database ledger caps application-authorized reservations at $5/day. This is not provider invoice reconciliation or a provider-enforced billing limit. Provider-side spending controls are still required.

## Scaling plan: 10,000 public reports/day

The current prototype is not load-tested for this volume. Before targeting 10,000 reports/day:
- Add database indexes for report IDs, lead lookup and alert due dates; use connection pooling and load-test database limits.
- Cache immutable public report reads at the edge and keep report creation payloads bounded.
- Add report expiry, retention/deletion workflows, backups and restore drills.
- Add structured logs, tracing, latency/error dashboards and alerting without logging prompts, secrets or personal data.
- Make scheduled email delivery idempotent, retry transient failures and isolate the alert worker from interactive requests.
- Load-test concurrent rate-limit and budget reservations; add queue back-pressure and circuit breakers.
- Add abuse detection and provider invoice reconciliation; retain provider-side spending caps.
- Review privacy, access controls, incident response and operational ownership.

## Privacy and limitations

Drafts are stored in browser localStorage. Supabase stores public reports and lead records; report payloads omit contact information and raw intake descriptions. IPs are hashed before rate-limit storage. Provider and service-role keys are server-only. Before real customer use, add retention/deletion controls, backups, monitoring and privacy review. Official prices, cache/batch terms, model availability and quality tiers still require verification.
