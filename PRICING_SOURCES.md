# Pricing source register and verification status

**Audit date:** 2026-12-16  
**Currency:** USD unless the provider states otherwise.  
**Evidence standard:** first-party provider documentation only.

## Executive finding

The current application catalogue is **not accurate enough to call current pricing**. Its static entries use legacy or generic model labels and simplified cache/batch assumptions. This document deliberately does not copy unverified numeric prices into the app or this register: provider price tables are dynamic, sometimes rendered by region/service tier, and must be captured against an exact SKU and endpoint at the time the implementation is updated.

The current app remains an illustrative calculator. A source URL is not itself proof that a particular app row matches that provider's current SKU, rate, endpoint, region or contract.

## First-party source register

| Provider | Official pricing source | Official model/availability source | Required checks before importing a rate |
|---|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing | https://developers.openai.com/api/docs/models | Exact model ID, service tier, standard vs batch, cached input, cache-write TTL and effective date. |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | https://platform.claude.com/docs/en/about-claude/models/overview | Exact version, input/output, 5-minute and 1-hour cache writes, cache reads, batch, long-context thresholds. |
| Google Gemini Developer API | https://ai.google.dev/gemini-api/docs/pricing | https://ai.google.dev/gemini-api/docs/models | Exact model, free/paid tier, standard/batch, cached input, context thresholds and effective date. |
| Google Vertex AI | https://cloud.google.com/vertex-ai/generative-ai/pricing | https://cloud.google.com/vertex-ai/generative-ai/docs/learn/models | Keep separate from Gemini Developer API. Record region/global endpoint, service tier (Standard/Priority/Flex/Batch), context band and effective date. |
| Mistral | https://docs.mistral.ai/inference/pricing | https://docs.mistral.ai/getting-started/models/ | Exact model ID, input/output, cached input, batch eligibility and endpoint. |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ | https://api-docs.deepseek.com/ | Exact current API model ID, cache-hit pricing, peak/off-peak schedule and time zone, effective date. Do not retain retired aliases. |
| Groq | https://groq.com/pricing/ and https://console.groq.com/docs/models | https://console.groq.com/docs/models | Exact hosted model ID, public vs Contact Sales status, cache rates, context and account-plan availability. |

## Findings that affect the current implementation

1. **Model identity is not pinned.** Current app rows such as GPT-4.1, generic Claude/Gemini/Mistral family names, legacy DeepSeek aliases and the illustrative DeepSeek small entry are not sufficient evidence of a currently supported SKU. Remove or replace them only after matching exact first-party model IDs.
2. **Google billing surfaces must not be mixed.** Gemini Developer API pricing and Vertex AI pricing are separate. Vertex rates can vary by region/endpoint and service tier.
3. **Rates can be time-dependent.** Some provider tables contain effective-date changes, time-of-day schedules or context thresholds. One static input/output pair cannot represent those conditions.
4. **Cache writes are a separate cost.** The app models a simplified cached-input rate but does not model cache creation/write fees, TTL, minimum prefix size or provider-specific eligibility.
5. **Batch pricing is not universal.** The current catalogue models a 50% discount only for the two OpenAI SKUs with published Batch API rates; it is not a provider-wide guarantee. Import only a documented rate for a specific SKU and eligible workload.
6. **Context and tokenization matter.** Long-context bands, modality and provider tokenization can change the bill.
7. **Contract and region matter.** Account-specific discounts, negotiated commitments, region and service tier may make public list prices differ from invoices.
8. **Quote-only models must not receive invented prices.** If the provider does not publish a rate, show “price unavailable / contact sales” and exclude it from numeric recommendations.

## Required pricing data schema

Before a numeric estimate can be called current, each price record must include:

- provider and exact model ID/version;
- API surface (for example Gemini Developer API vs Vertex AI);
- region/endpoint and service tier;
- currency and billing unit;
- effective-from and effective-to timestamps;
- standard input and output rates;
- cache-read and cache-write rates, including TTL where relevant;
- batch rates and eligibility;
- context thresholds and modality-specific pricing;
- time-of-day schedule and timezone where relevant;
- first-party source URL and checked timestamp;
- availability status and reviewer.

Missing dimensions must be represented as unknown/not modeled, not silently assumed to be zero or universally discounted.

## Release gate

Before the UI says “current verified price”:
- every selectable SKU matches a first-party model ID;
- every imported rate has an exact source row, date, endpoint, region and service tier;
- all relevant cache/batch/context/time dimensions are modeled or visibly excluded;
- hand-calculated fixtures cover standard, cached, batch, long-context and time-band cases;
- sample calculations are compared with provider invoices or official usage exports where available;
- a scheduled source check and human review record catalogue diffs;
- the UI shows source, checked date and exclusions beside each estimate.

**Status:** First-party source register and implementation gap audit completed. Exact current rate transcription, catalogue migration, cost-engine support and invoice-level validation remain outstanding. No numeric price in the app should currently be represented as a verified live quote.

## Code catalogue migration — 2026-12-16

The calculator now fails closed for unsupported optimization levers. Unverified legacy OpenAI, Anthropic and Google catalogue rows have cache and batch discounts disabled; their model prices remain illustrative and must not be described as current verified quotes. Batch discounts are enabled only for GPT-5.4 mini and GPT-5.2, at the documented Batch API rate; no other provider/model receives a batch discount.

The following dated public rates are pinned as explicit scenario inputs (USD per 1M tokens):

| Internal compatibility ID | Display/API model | Input (peak where applicable) | Cached input | Output | Source |
|---|---|---:|---:|---:|---|
| `mistral-large` | Mistral Large 4 | 0.70 | 0.07 | 2.10 | [Mistral official pricing](https://docs.mistral.ai/inference/pricing), reviewed 2026-12-16 |
| `mistral-small` | Mistral Small 4 | 0.15 | not published | 0.60 | [Mistral official pricing](https://docs.mistral.ai/inference/pricing), reviewed 2026-12-16 |
| `ministral-3b` | Ministral 3 3B | 0.10 | not published | 0.10 | [Mistral official pricing](https://docs.mistral.ai/inference/pricing), reviewed 2026-12-16; caching disabled |
| `deepseek-reasoner` | `deepseek-v4-pro` / DeepSeek-V4-Pro-0813 | 1.32 | 0.044 | 3.96 | [DeepSeek official pricing](https://api-docs.deepseek.com/quick_start/pricing/), peak rate, reviewed 2026-12-16 |
| `deepseek-chat` | `deepseek-flash` / DeepSeek-V4.1-Flash-1214 | 0.30 | 0.006 | 1.20 | [DeepSeek official pricing](https://api-docs.deepseek.com/quick_start/pricing/), peak rate, reviewed 2026-12-16 |

DeepSeek's published off-peak rates are half of the peak rates. The current UI has no time-of-use distribution input, so the catalogue uses peak rates conservatively; it does not claim the user's actual bill will be at peak rates. The cached-input fields above represent the peak cache-hit prices, not cache-write prices. DeepSeek describes automatic prefix caching. The cost engine models the repeated-prefix share as cache hits only when the user supplies that share; this is an estimate, not a guarantee.

Mistral's current rate card lists cached-input pricing for Mistral Large 4 ($0.07/1M) but shows no cached-input price for Mistral Small 4. The calculator enables cached-input savings for Large 4 only; Small 4 cache is disabled. The current form does not model region-specific endpoint premiums or batch tiers, so no regional or batch discount is assumed.

**Important limitation:** internal IDs such as `deepseek-chat` and `deepseek-reasoner` are retained only to avoid breaking persisted workload data. They are compatibility keys, not API model names. Display labels and notes identify the current model mapping. The legacy `deepseek-small` entry is disabled as a recommendation because it duplicates Flash and is not a separate small model.

This is a dated manual snapshot, not a live feed. Re-check provider pages before each release and retain an explicit unavailable/illustrative status for every row that has not been reconciled.
