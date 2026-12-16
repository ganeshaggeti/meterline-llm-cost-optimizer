# Model tiers and routing assumptions

**Status:** heuristic catalogue for an assignment prototype, not a benchmark-backed ranking. The current application catalogue uses simplified family labels; several are legacy or placeholders. No tier placement below establishes equivalent quality.

## Current application catalogue audit

| Provider | Current app entry | Intended tier | Review status / action |
|---|---|---|---|
| OpenAI | GPT-4.1 | Frontier (legacy illustration) | Official pricing marks this family deprecated. Replace with a currently supported, pinned model ID before production use. |
| OpenAI | GPT-4.1 mini | Mid (legacy illustration) | Deprecated; replace with a supported exact model ID. |
| OpenAI | GPT-4.1 nano | Small (legacy illustration) | Verify status and availability; do not assume it remains a supported choice. |
| Anthropic | Claude Sonnet | Frontier family placeholder | Pin a versioned model ID; generic family label is not a model identifier. |
| Anthropic | Claude Haiku | Mid family placeholder | Pin a versioned model ID; model-version and cache/batch pricing vary. |
| Google | Gemini Pro | Frontier family placeholder | Pin exact model ID and API/Vertex endpoint. |
| Google | Gemini Flash | Mid family placeholder | Pin exact model ID and API/Vertex endpoint. |
| Google | Gemini Flash-Lite | Small family placeholder | Pin exact model ID and API/Vertex endpoint. |
| Mistral | Mistral Large | Frontier family placeholder | Migrate to an exact currently supported model ID. |
| Mistral | Mistral Small | Mid family placeholder | Migrate to an exact currently supported model ID. |
| Mistral | Ministral 3B | Small family placeholder | Verify exact current variant; do not infer from family name. |
| DeepSeek | DeepSeek Reasoner | Frontier legacy placeholder | Legacy alias; current API docs list `deepseek-v4-pro` for the higher-end model. |
| DeepSeek | DeepSeek Chat | Mid legacy placeholder | Legacy alias; current API docs list `deepseek-flash` for the current Flash model. |
| DeepSeek | DeepSeek small hosted variant | Small illustrative placeholder only | Not a verified API product; remove from selectable production catalogue. |
| Groq | Llama 3.3 70B hosted | Frontier-like hosted open-weight example | Exact ID is listed, but current production pricing is Contact Sales; do not calculate a fabricated price. |
| Groq | Llama 3.1 8B hosted | Mid/small hosted open-weight example | Exact ID is listed, but current production pricing is Contact Sales; do not calculate a fabricated price. |

## Official source references

- OpenAI: [models](https://developers.openai.com/api/docs/models) and [pricing](https://developers.openai.com/api/docs/pricing).
- Anthropic: [model overview](https://platform.claude.com/docs/en/about-claude/models/overview) and [pricing](https://platform.claude.com/docs/en/about-claude/pricing).
- Google: [Gemini models](https://ai.google.dev/gemini-api/docs/models), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), and [Vertex AI pricing](https://cloud.google.com/model-garden/pricing).
- Mistral: [model catalogue](https://docs.mistral.ai/getting-started/models/) and [inference pricing](https://docs.mistral.ai/inference/pricing).
- DeepSeek: [API docs](https://api-docs.deepseek.com/) and [official pricing](https://api-docs.deepseek.com/quick_start/pricing/).
- Groq: [supported models](https://console.groq.com/docs/models) and [pricing](https://console.groq.com/docs/pricing).

A source link is a verification starting point, not proof that the app's exact entry is currently available or correctly priced. See [PRICING_SOURCES.md](PRICING_SOURCES.md) for catalogue and rate-card caveats.

## Why the tiers are only hypotheses

The labels are coarse product heuristics based on family positioning and intended workload complexity, not a single benchmark score. The prototype treats frontier as the strictest quality preference, mid as a possible lower-cost option when the user accepts a trade-off, and small as a candidate for narrow, high-volume tasks such as classification or extraction. Task tags further limit which models can be suggested for a workload.

No benchmark has been run by this project. The catalogue provides no evidence that a small model matches a frontier model on the user's prompts, language, domain, safety requirements or output format. A provider's description is not proof of task-specific quality parity.

## Evaluation protocol required before production routing

1. Build a representative, permissioned evaluation set for each workload and language.
2. Define task-specific pass criteria and score correctness, completeness, refusal behavior and structured-output validity.
3. Measure p50/p95 latency, timeout rate and cost per successful task—not only token price.
4. Compare candidates on the same inputs and settings; record exact model IDs, dates and sample sizes.
5. Run shadow traffic, then a small canary with a rollback threshold before changing production routing.
6. Keep human review for high-impact decisions and sensitive workflows.

**No benchmark-backed model placement or quality equivalence is claimed in this assignment prototype.** The routing engine should be treated as a cost-scenario aid, not an automatic production migration decision.
