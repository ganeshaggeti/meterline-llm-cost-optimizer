> **Status:** This document describes business-model hypotheses and cost categories. It contains no actual customer revenue, supplier discount, measured margin or validated willingness-to-pay data.

# Unit economics

## Revenue model hypotheses

Meterline could monetize through a monthly subscription, a share of verified savings, or a managed optimization engagement. These are hypotheses to test, not established revenue streams. A subscription is easier to forecast and can support recurring value such as price-change alerts, workload history, approval workflows and audit trails. A savings share aligns incentives but introduces disagreements about the baseline, traffic seasonality, provider credits and whether quality or latency changed. A managed engagement can validate willingness to pay early, but requires expert time and is less scalable.

The fictional committed-capacity offer in the prototype assumes a 20% reduction against list pricing. This is only a scenario in the calculator. It is not a supplier agreement, a guaranteed discount, a realized margin or a commitment available to customers. A real offer would require negotiated provider rates, minimum spend, eligible model families, term length, usage forecasts, payment terms, credit risk and an explicit allocation of savings.

## Customer-level unit

The working unit is one customer workload for one month. Baseline API spend is estimated from monthly requests, average input/output tokens and model rates. Optimized spend is estimated after candidate model routing and eligible cache/batch assumptions. The difference is a modeled opportunity, not revenue and not verified savings. Verification requires a documented baseline, production traffic after a change, invoice or provider-usage evidence, and guardrails for task quality, latency, errors and reliability.

A useful qualification threshold should consider both absolute spend and the amount of work required to implement a change. A team spending a few dollars per month may not justify a managed engagement even if the percentage saving looks large. Conversely, a larger workload may justify deeper evaluation even when the percentage saving is modest.

## Cost structure

Direct operating costs include hosting, database storage and reads, observability, transactional email, payment processing and any paid LLM calls used for workload intake. The current design keeps the cost engine deterministic and confines the LLM to converting plain-English descriptions into a structured draft. Manual entry remains available. Request limits and an application-side daily reservation ledger reduce abuse exposure, but they do not replace provider-side spending limits or invoice monitoring.

Other costs include engineering, customer support, security reviews, sales time and acquisition. A managed service has higher labor cost per account; a self-serve subscription needs stronger onboarding, documentation and support automation.

## Validation plan

Before selecting a price, interview people who personally pay or manage inference bills. Ask what budget they control, how often they revisit model choices, what evidence they trust and what a failed model migration would cost. Test willingness to pay with a concrete paid pilot rather than asking whether the idea sounds useful. Compare subscription, fixed-fee audit and verified-savings proposals.

Track gross margin after hosting, database, email, AI intake and support costs. Track acquisition cost only after a repeatable channel exists. Do not forecast lifetime value from unvalidated retention assumptions. The first economic milestone is evidence that customers will share a redacted workload, act on a recommendation and pay for continued monitoring or implementation support.
