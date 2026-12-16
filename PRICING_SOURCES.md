# Pricing source register and verification status

**Audit date:** 2026-12-16  
**Currency:** USD per 1 million tokens unless stated otherwise.  
**Scope:** Public first-party documentation checked on the audit date. This is a point-in-time source audit, not a live feed or a guarantee of account-specific billing.

## Executive finding

The current application catalogue is **not accurate enough to call current pricing**. It contains legacy or generic model labels and simplified cache/batch assumptions. The examples below are taken from official rate cards, but they cannot safely be copied into the present calculator without changing its data model. Until exact model IDs, endpoints, regions, effective windows, cache writes/reads, long-context rates and batch eligibility are represented, app estimates must remain labelled illustrative.

## First-party rate-card observations checked 2026-12-16

| Provider / billing surface | Exact model | Input | Output | Cache / other rate | Scope and caveat |
|---|---|---:|---:|---:|---|
| OpenAI API | gpt-6.2-astra | $8.00 | $40.00 | Cached input $0.40; writes $10 / $20 by TTL | Standard flagship rate table; Fast/Ultrafast and Batch/Flex are separate. |
| OpenAI API | gpt-6.2-sol | $2.00 | $10.00 | Cached input $0.10; writes $2.50 / $5 | Standard flagship rate table; exact service tier matters. |
| OpenAI API | gpt-6-luna | $0.05 | $0.25 | Cached input $0.005; writes $0.0625 / $0.125 | Standard entry-level rate table; not the $0.10/$0.50 rate previously recorded. |
| Anthropic Claude API | Claude Fable 5.2 | $8.00 | $40.00 | Cache read $0.20; writes $10 (5m) / $16 (1h) | 5-minute/1-hour cache writes; Batch is separately priced. |
| Anthropic Claude API | Claude Opus 5.5 | $4.00 | $20.00 | Cache read $0.20; writes $5 / $8 | 5-minute/1-hour cache writes. |
| Anthropic Claude API | Claude Sonnet 5.5 | $2.00 | $10.00 | Cache read $0.10; writes $2.50 / $4 | 5-minute/1-hour cache writes. |
| Anthropic Claude API | Claude Haiku 5.5 | $0.10 (≤100K prompt) / $0.50 (>100K) | $0.50 / $2.50 | Cache read $0.01 / $0.05; writes $0.125 / $0.625 | Context-size bands; 5-minute cache pricing. |
| Google Vertex AI | Gemini 3.1 Pro Preview | $3.60 priority (≤200K); $7.20 (>200K) | $21.60 / $32.40 priority | Cached input $0.36 / $0.72 | These are the Priority prices displayed in the Vertex AI table, not a universal standard rate. |
| Google Vertex AI | Gemini 3.8 Flash | $1.35 priority through 2026-12-31; $2.70 from 2027-01-01 | $6.75 through 2026-12-31; $13.50 from 2027-01-01 | Cached input $0.135 / $0.27 | Global endpoint; Priority column. Non-global differs. Dated price change. |
| Google Vertex AI | Gemini 3.1 Flash-Lite | $0.45 priority | $2.70 priority | Cached input $0.045 | Global endpoint; Priority column. Non-global differs. |
| Mistral API | Mistral Large 4 | $0.70 | $2.10 | Cached input $0.07 | Official generalist model rate card. |
| Mistral API | Mistral Small 4 | $0.15 | $0.60 | Cached input $0.015 | Official generalist model rate card. |
| Mistral API | Ministral 3 3B | $0.10 | $0.10 | Cached input $0.01 | Official generalist model rate card. |
| DeepSeek API | deepseek-v4-pro | $1.32 peak / $0.66 off-peak | $3.96 / $1.98 | Cache hit $0.044 / $0.022 | Peak 01:00–04:00 and 06:00–10:00 UTC weekdays, excluding Chinese public holidays; otherwise off-peak. |
| DeepSeek API | deepseek-flash (V4.1-Flash-1214) | $0.30 peak / $0.15 off-peak | $1.20 / $0.60 | Cache hit $0.006 / $0.003 | Use exact API model name deepseek-flash. |
| GroqCloud | openai/gpt-oss-20b | $0.17 | $0.36 | Cached input $0.09 | Official model card; 131,072 context window. Verify account access and current rate before quoting. |
| GroqCloud | Llama 3.1 8B / Llama 3.3 70B | Not established in this audit | Not established | — | Do not assign a numeric rate without a matching official priced SKU or customer quote. |

**Correction to the initial same-day draft:** the OpenAI Luna row is $0.05 input / $0.25 output / $0.005 cached input, not $0.10 / $0.50 / $0.01. The GPT-6.2 Astra SKU is the one shown at $8 / $40 in the flagship Standard table; it is not “GPT-6.3 Astra”. Google Vertex figures above are explicitly the Priority column. Do not silently relabel them Standard.

## First-party sources

- OpenAI pricing: https://developers.openai.com/api/docs/pricing
- Anthropic pricing: https://claude.com/pricing and https://platform.claude.com/docs/en/about-claude/pricing
- Google Vertex AI / Model Garden pricing: https://cloud.google.com/model-garden/pricing
- Google Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing
- Mistral inference pricing: https://docs.mistral.ai/inference/pricing
- DeepSeek API pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq GPT-OSS 20B model card: https://console.groq.com/docs/model/openai/gpt-oss-20b
- Groq supported models: https://console.groq.com/docs/models

## Why these prices are not yet implemented in the app

1. **SKU identity:** app entries such as GPT-4.1, generic Claude/Gemini/Mistral labels, legacy DeepSeek aliases and an illustrative DeepSeek small placeholder do not map cleanly to the audited current SKUs.
2. **Endpoint separation:** Gemini Developer API and Vertex AI are distinct billing surfaces. The table above uses Vertex AI Priority rates only where labelled.
3. **Time-dependent rates:** DeepSeek peak/off-peak rates and Google's dated Flash price change cannot be represented by one static number.
4. **Cache writes:** the engine models a cached-input rate only. It omits cache creation fees, TTL, minimum prefix sizes and provider eligibility.
5. **Batch eligibility:** a blanket 50% discount is not valid for every provider/model.
6. **Context and tokenization:** long-context bands and provider tokenizer differences affect bills.
7. **Region and contract:** rates may change with endpoint, region, service tier or negotiated terms.

## Safe product rule and release gate

Do not replace the current static catalogue with these values as if they were universally comparable. A production schema needs provider, exact model ID/version, endpoint, region, service tier, currency, effective-from/to, input/output, cache-read, cache-write, batch rates, context thresholds, peak schedule, source URL, checked timestamp and availability status.

Before the UI says “current verified price”:
- every selectable SKU matches a first-party model ID;
- all relevant pricing dimensions are represented or explicitly excluded;
- hand-calculated tests cover standard, cached, batch, long-context and time-band cases;
- a scheduled source check and human review record catalogue diffs;
- the UI shows source, checked date and exclusions beside each estimate.

**Status:** First-party source audit completed; app catalogue migration and invoice-level validation remain outstanding.