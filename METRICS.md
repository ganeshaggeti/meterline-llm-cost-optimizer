> **Status:** This is an instrumentation proposal. No traffic, conversion, retention, customer savings or performance results are asserted here.

# Product metrics

## North-star metric

The north-star metric should be verified monthly inference spend reduced for active customers, not the savings number displayed by the calculator. A modeled estimate is a leading indicator. Verified savings requires a documented baseline, a production change, invoice or provider-usage evidence, and quality, latency and reliability guardrails. Report modeled and verified savings separately in every dashboard and customer-facing summary.

## Funnel and activation

- **Visitor to workload started:** share of visitors who add or describe at least one workload.
- **Workload completion:** share of started workloads with provider, model, request volume, input/output tokens and task type supplied.
- **Estimate viewed:** share of completed workloads for which a result is rendered.
- **Recommendation engagement:** share of users inspecting an alternative, changing an assumption or opening the explanation for a savings lever.
- **Report share:** share of completed estimates that generate a shareable report.
- **Qualified intent:** share of users requesting a review after seeing a material estimate and providing a valid contact address.
- **Return usage:** teams that revisit or update a workload within 30 days.

Activation should require a meaningful workload and a visible result, not simply a page view or email submission. Segment funnel performance by provider, task, workload size and quality requirement to find where the product is useful.

## Outcome and guardrail metrics

Outcome metrics include modeled monthly savings, invoice-verified savings, percentage of recommendations evaluated, and percentage of evaluated recommendations accepted. For accepted changes, record before/after spend alongside task-quality scores, latency percentiles, error rates and fallback frequency. A cheaper model that degrades customer outcomes is not a successful optimization.

Guardrails include stale or unsupported prices, failed intake requests, cost per AI-assisted intake, database/API errors, report-link exposure, privacy incidents, lead spam and support burden. Track cache and batch assumptions separately so the same request share is not counted twice. Track the committed-capacity scenario separately from ordinary routing savings.

## Instrumentation principles

Instrument only after explaining analytics and minimizing personal data. Do not send raw prompts, API keys, customer email addresses or sensitive payloads to analytics. Prefer aggregate events with a pseudonymous workload identifier and short retention. Provide a deletion path for stored leads and reports. Review event definitions before comparing cohorts; a change to the activation definition should be versioned rather than silently rewriting historical performance.

## Initial experiment targets

For the first discovery cohort, prioritize qualitative evidence over arbitrary conversion targets. Observe whether users understand the assumptions, trust the model alternatives and can identify a next action. After enough traffic exists, set measurable baselines for workload completion, report sharing and qualified review requests. Do not optimize the funnel by exaggerating savings or hiding quality warnings.
