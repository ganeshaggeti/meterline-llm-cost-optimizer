# Pricing source register and verification status

**Audit date:** 2026-12-16  
**Currency:** USD per 1 million tokens unless stated otherwise.  
**Scope:** Public first-party documentation checked during this audit. This is a point-in-time source audit, not a live feed or guarantee of transacted account pricing.

## Executive finding

The current application catalogue is **not accurate enough to call current pricing**. It contains legacy or generic model labels and simplified cache/batch assumptions. The observations below are exact first-party examples, but they cannot safely be copied into the present calculator without changing its data model. Until exact model IDs, endpoints, regions, effective windows, cache writes/reads, long-context rates and batch eligibility are represented, app estimates must remain labelled illustrative.

## First-party rate-card observations checked 2026-12-16

| Provider / surface | Exact model | Standard input | Standard output | Cache / other rate | Important caveat |
|---|---|---:|---:|---:|---|
| OpenAI API | GPT-6.3 Astra | $8.00 | $40.00 | Cached input $0.40; cache writes $10 / $20 by TTL | Separate Standard, Fast, Ultrafast and Batch/Flex tables. |
| OpenAI API | GPT-6.2 Sol | $2.00 | $10.00 | Cached input $0.10; cache writes $2.50 / $5 | Exact model and processing tier required. |
| OpenAI API | GPT-6 Luna | $0.10 | $0.50 | Cached input $0.01; cache writes $0.125 / $0.25 | Exact model and processing tier required. |
| Anthropic Claude API | Claude Fable 5.2 | $8.00 | $40.00 | Cache writes $10 (5m) / $16 (1h); cache hits $0.20 | Batch rows are separately priced. |
| Anthropic Claude API | Claude Opus 5.5 | $4.00 | $20.00 | Cache writes $5 / $8; cache hits $0.20 | Model version and processing scope matter. |
| Anthropic Claude API | Claude Sonnet 5.5 | $2.00 | $10.00 | Cache writes $2.50 / $4; cache hits $0.10 | Model version and processing scope matter. |
| Anthropic Claude API | Claude Haiku 5.5 | From $0.10 | From $0.50 | Exact variant must be confirmed | “From” is not one universal SKU. |
| Google Vertex AI | Gemini 3.1 Pro Preview | $2 up to 200K; $4 above | $12 up to 200K; $18 above | Cached input $0.20 / $0.40 | Vertex AI is not automatically Gemini Developer API pricing. |
| Google Vertex AI | Gemini 3.8 Flash | $0.75 through 2026-12-31; $1.50 from 2027-01-01 | $3.75 through 2026-12-31; $7.50 from 2027-01-01 | Cached input $0.075 / $0.15 | Dated price change; do not carry 2026 price into 2027. |
| Google Vertex AI | Gemini 3.1 Flash-Lite | $0.125 | $0.75 | Cached input $0.0125 | Region and endpoint may change rates. |
| Mistral API | Mistral Large 4 | $0.70 | $2.10 | Cached input $0.07 | Exact model SKU required. |
| Mistral API | Mistral Small 4 | $0.15 | $0.60 | Cached input $0.015 | Cited rate card does not list a generic batch discount. |
| Mistral API | Ministral 3 3B | $0.10 | $0.10 | Cached input $0.01 | Not interchangeable with older Ministral labels. |
| DeepSeek API | deepseek-v4-pro | $1.32 peak / $0.66 off-peak | $3.96 peak / $1.98 off-peak | Cache hit $0.044 / $0.022 | Peak 01:00–04:00 and 06:00–10:00 UTC weekdays; off-peak half price. |
| DeepSeek API | deepseek-flash (V4.1-Flash-1214) | $0.30 peak / $0.15 off-peak | $1.20 peak / $0.60 off-peak | Cache hit $0.006 / $0.003 | Legacy deepseek-chat and deepseek-reasoner aliases are retired. |
| GroqCloud | openai/gpt-oss-120b | $0.33 | $0.71 | Model page lists cached input $0.17 | Check current account plan and rate card. |
| GroqCloud | openai/gpt-oss-20b | $0.17 | $0.36 | Model page lists cached input $0.09 | Check current account plan and rate card. |
| GroqCloud | Llama 3.1 8B / Llama 3.3 70B | Not publicly priced | Not publicly priced | — | Supported-model table says Contact Sales; do not invent a rate. |

## First-party sources

- OpenAI pricing: https://developers.openai.com/api/docs/pricing
- Anthropic pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Anthropic model overview: https://platform.claude.com/docs/en/models/overview
- Google Vertex AI / Model Garden pricing: https://cloud.google.com/model-garden/pricing
- Google Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing
- Mistral inference pricing: https://docs.mistral.ai/inference/pricing
- DeepSeek API pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq supported models: https://console.groq.com/docs/models
- Groq GPT-OSS 20B: https://console.groq.com/docs/model/openai/gpt-oss-20b
- Groq GPT-OSS 120B: https://console.groq.com/docs/model/openai/gpt-oss-120b

## Why these prices are not yet implemented in the app

1. **SKU identity:** app entries such as GPT-4.1, generic Claude/Gemini/Mistral labels, retired DeepSeek aliases and an illustrative DeepSeek small placeholder do not map cleanly to the audited current SKUs.
2. **Endpoint separation:** Gemini Developer API and Vertex AI are distinct billing surfaces.
3. **Time-dependent rates:** DeepSeek peak/off-peak rates and Gemini's dated Flash price change cannot be represented by one static number.
4. **Cache writes:** the engine models a cached-input read rate only. It omits cache creation fees, TTL, minimum prefix sizes and eligibility.
5. **Batch eligibility:** a blanket 50% discount is not valid for every provider/model.
6. **Context and tokenization:** long-context bands and provider tokenizer differences affect bills.
7. **Region and contract:** rates may change with endpoint, region, service tier or negotiated terms.

## Safe product rule and release gate

Do not replace the current static catalogue with these values as if they were universally comparable. A production schema needs provider, exact model ID/version, endpoint, region, currency, effective-from/to, input/output, cache-read, cache-write, batch rates, context thresholds, peak schedule, source URL, checked timestamp and availability status.

Before the UI says “current verified price”:
- every selectable SKU matches a first-party model ID;
- all relevant pricing dimensions are represented or excluded explicitly;
- hand-calculated tests cover standard, cached, batch, long-context and time-band cases;
- a scheduled source check and human review record catalogue diffs;
- the UI shows source, checked date and exclusions beside each estimate.

**Status:** First-party source audit completed; app catalogue migration and invoice-level validation remain outstanding.