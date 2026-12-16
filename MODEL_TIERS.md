# Model tiers and routing assumptions

**Status:** No model-quality tier in this prototype is benchmark-validated. The app's frontier, mid and small values are heuristic labels used to demonstrate filtering; they are not an independent quality ranking or proof of equivalent performance.

## Catalogue integrity audit — 2026-12-16

| Provider | Current app entry | First-party catalogue finding | Decision |
|---|---|---|---|
| OpenAI | GPT-4.1 / mini | Official pricing page marks GPT-4.1 family deprecated. | Legacy example only; not current. |
| OpenAI | GPT-4.1 nano | Current supported exact SKU needs verification. | Do not recommend until pinned and checked. |
| Anthropic | Claude Sonnet / Haiku | Current lineup uses versioned IDs including Sonnet 5.5 and Haiku 5.5. | Family placeholder; pin exact SKU. |
| Google | Gemini Pro / Flash / Flash-Lite | Versioned models have context, endpoint, region and effective-date bands. | Generic labels insufficient. |
| Mistral | Mistral Large / Small / Ministral 3B | Current rate card includes Large 4, Small 4 and Ministral 3 3B. | Pin exact SKU. |
| DeepSeek | Reasoner / Chat | Current API lists deepseek-v4-pro and deepseek-flash; legacy aliases retired. | Remove legacy aliases. |
| DeepSeek | Small hosted variant | No first-party API SKU evidenced by this audit. | Placeholder; not a real selectable product. |
| Groq | Llama 3.3 70B / 3.1 8B | Current production table marks pricing Contact Sales. | No numeric estimate without a quote. |

## Evidence hierarchy

1. **First-party model documentation** establishes identity, supported capabilities, context and availability. It does not prove performance on a customer's task.
2. **Independent public benchmarks** inform candidate selection only when exact model/version, date, dataset, method and score are recorded. A leaderboard rank is not a quality guarantee.
3. **Customer-specific evaluation** is required before production migration. Use representative, permissioned inputs and pre-agreed task-specific pass criteria.
4. **Vendor marketing** is context, not benchmark evidence.

No source currently proves that two models produce equivalent results for a particular customer's workflow. Therefore no tier placement in this project is benchmark-backed.

## Heuristic semantics

- **Frontier:** strictest user preference; a filter label only.
- **Mid:** possible lower-cost candidate when the user accepts a trade-off; not a parity claim.
- **Small:** candidate only for narrow tasks such as classification/extraction or summarisation; must be evaluated before production use.

Task tags are hand-authored metadata, not proof of task competence. Model availability, tokenizer, context limits, latency, safety and quality require validation.

## Evaluation protocol before production routing

1. Define task, language, domain, input distribution, output format, safety constraints and failure cost.
2. Build a permissioned representative set with ordinary, edge and adversarial cases. Record sample count and sampling method.
3. Pre-register pass criteria for correctness, completeness, grounding, structured output, refusal/safety and human review.
4. Pin exact model ID, API surface, region, prompt, decoding parameters, tool configuration and date.
5. Measure quality, severe-error rate, p50/p95 latency, timeout/retry rate, tokens per successful task and cost per successful task.
6. Run paired comparisons on the same examples; report uncertainty, not only averages.
7. Require a quality non-inferiority threshold, then shadow traffic, canary rollout and rollback thresholds.
8. Re-test after model, prompt, tokenizer, endpoint or workload changes.

## Required evidence record

For each model/workload pairing, store exact model/version, API surface and region, evaluation date and dataset version, sample count, rubric and review process, quality/safety/latency/cost results, evaluator, known limitations, approval, canary and rollback thresholds.

**No benchmark-backed placement or quality equivalence is claimed.** The calculator is a cost-scenario aid, not an automatic production routing decision.