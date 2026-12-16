> **Status:** This is an instrumentation and experiment proposal. No traffic, conversion, retention, customer savings or performance results are asserted here.

# Product metrics

## North-star metric

The north-star metric is **invoice-verified monthly inference spend reduced for active customer workloads, while staying within agreed quality, latency and reliability guardrails**. A calculator estimate is a modeled opportunity, not an outcome. Verified savings requires a documented pre-change baseline, a production change, provider usage or invoice evidence, and comparable traffic. Show modeled and verified savings separately; never add them together.

## Activation and funnel

Activation requires a user to complete a meaningful workload (provider, model, request volume, input/output tokens and task) and see a baseline result. Track these events with a pseudonymous session/workload ID:

- `workload_started`: first workload line added or plain-English intake submitted.
- `workload_completed`: required workload fields pass validation.
- `estimate_viewed`: baseline and optimized estimate successfully render.
- `recommendation_opened`: user inspects an alternative or lever explanation.
- `assumption_edited`: user changes a model, token, quality, cache or batch assumption.
- `report_created`: a public report is successfully persisted.
- `review_requested`: a qualified user submits a review request.
- `return_workload_updated`: an existing user revisits and changes a workload within 30 days.

Report funnel rates with explicit denominators: completion/start, estimate/completion, recommendation/estimate, report/estimate and qualified review/recommendation. Segment only where sample sizes protect privacy and produce useful decisions: task, provider, workload-size band and quality requirement.

## Outcome and guardrails

Outcome metrics include modeled monthly savings, invoice-verified savings, recommendation evaluation rate, recommendation acceptance rate and time from report to a decision. For any accepted change, capture before/after spend plus task-quality score, p50/p95 latency, error rate and fallback frequency. A cheaper model that causes unacceptable quality or reliability regressions is not an optimization.

Guardrails include stale/unsupported price entries, failed intake rate, AI cost per successful intake, request-limit denials, database/API errors, report-link exposure, deletion requests, privacy incidents, spam and support hours. Cache and batch eligibility must remain disjoint in the model; committed-capacity savings must be reported as a separate scenario.

## Instrumentation and privacy

Do not send raw prompts, API keys, email addresses, company names or invoice content to analytics. Prefer aggregate events, coarse spend bands and random identifiers. Document retention and deletion behavior before adding analytics. Restrict access to lead data and avoid using public report URLs as an analytics identity. Version event definitions so historical funnel comparisons remain interpretable.

## Initial experiment thresholds

For the first 100 qualified visits, treat these as decision thresholds rather than claims: if fewer than 20% start a workload, revise the promise and entry point; if more than 50% of starters fail to reach an estimate, simplify required inputs and improve manual fallback; if fewer than 30% of estimate viewers inspect a recommendation, improve the explanation and relevance; if more than 20% of testers identify price freshness or model eligibility as a blocker, pause acquisition and improve source verification. Review qualitative feedback alongside the rates; small samples are directional, not statistically conclusive.

## Review cadence

Review activation and guardrails weekly during discovery. Review verified savings only after a customer has run an evaluated production change and supplied comparable provider evidence. Do not optimize for DAU, email capture or the largest modeled percentage saving: each can rise while customer value falls.
