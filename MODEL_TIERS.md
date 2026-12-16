# Model tiers and routing assumptions

**Status:** heuristic catalogue for an assignment prototype, not a benchmark-backed ranking. The application model IDs are simplified labels and some are legacy or illustrative. No tier placement below establishes equivalent quality.

## Catalogue mapping and source references

| Provider | Current app entry | Intended tier | Official source to verify model status and capabilities |
|---|---|---|---|
| OpenAI | GPT-4.1 | Frontier (legacy illustration) | https://developers.openai.com/api/docs/models and https://developers.openai.com/api/docs/models/all |
| OpenAI | GPT-4.1 mini | Mid (legacy illustration) | https://developers.openai.com/api/docs/models and https://developers.openai.com/api/docs/models/all |
| OpenAI | GPT-4.1 nano | Small (legacy illustration) | https://developers.openai.com/api/docs/models and https://developers.openai.com/api/docs/models/all |
| Anthropic | Claude Sonnet | Frontier family placeholder | https://platform.claude.com/docs/en/about-claude/models/overview |
| Anthropic | Claude Haiku | Mid family placeholder | https://platform.claude.com/docs/en/about-claude/models/overview |
| Google | Gemini Pro | Frontier family placeholder | https://ai.google.dev/gemini-api/docs/models |
| Google | Gemini Flash | Mid family placeholder | https://ai.google.dev/gemini-api/docs/models |
| Google | Gemini Flash-Lite | Small family placeholder | https://ai.google.dev/gemini-api/docs/models |
| Mistral | Mistral Large | Frontier family placeholder | https://docs.mistral.ai/getting-started/models/ |
| Mistral | Mistral Small | Mid family placeholder | https://docs.mistral.ai/getting-started/models/ |
| Mistral | Ministral 3B | Small family placeholder | https://docs.mistral.ai/getting-started/models/ |
| DeepSeek | DeepSeek Reasoner | Frontier legacy placeholder | https://api-docs.deepseek.com/ |
| DeepSeek | DeepSeek Chat | Mid legacy placeholder | https://api-docs.deepseek.com/ |
| DeepSeek | DeepSeek small hosted variant | Small illustrative placeholder only | https://api-docs.deepseek.com/ |
| Groq | Llama 3.3 70B hosted | Frontier-like hosted open-weight example | https://console.groq.com/docs/models |
| Groq | Llama 3.1 8B hosted | Mid/small hosted open-weight example | https://console.groq.com/docs/models |

## Why these tiers were chosen

The labels are coarse product heuristics based on model family positioning and intended workload complexity, not a single benchmark score. The prototype treats frontier as the strictest quality preference, mid as a possible lower-cost option when the user accepts a quality trade-off, and small as a candidate for narrowly scoped, high-volume tasks such as classification or extraction. The app's task tags further limit which models can be suggested for a workload.

No public benchmark has been run by this project. The model catalogue does not provide evidence that a small model matches a frontier model on the user's prompts, language, domain, safety requirements or output format. A provider's description of a model is not proof of task-specific quality parity. Before a model is selected for production, build a representative evaluation set, compare quality and refusal/error behavior, measure p50/p95 latency and cost, run a shadow or canary rollout, and preserve a rollback path.

## Important availability and version caveats

- OpenAI's current official model catalogue marks GPT-4.1 family entries as deprecated or shut down. The app's GPT-4.1 entries are retained as historical examples only and should not be used as current production recommendations.
- Anthropic and Google app entries use generic family names rather than pinned current API IDs.
- Mistral family names in the app may not match the latest API model IDs.
- The DeepSeek small-tier row is a placeholder and is not a verified available API model.
- Groq model availability and pricing depend on the exact hosted model and current production catalogue; some entries may have account-specific or sales-led pricing.

A source link in this file is a verification starting point, not a claim that the exact app entry is currently available or benchmark-qualified. For pricing status, see [PRICING_SOURCES.md](PRICING_SOURCES.md).
