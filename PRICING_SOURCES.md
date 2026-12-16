# Pricing source register and verification status

**Review date:** 2026-12-16  
**Application data status:** illustrative, not a live quote and not a verified current price catalogue.

The application values in `lib/models.ts` are static USD-per-million-token scenario inputs. I checked the official provider documentation linked below on the review date. The check identified material catalogue drift; it does **not** mean the app's stored prices have been reconciled. Keep the app's estimates visibly labelled illustrative until the code catalogue is migrated and tested against exact provider SKUs.

## Official provider references and audit result

| Provider | Official source | Review finding and required action |
|---|---|---|
| OpenAI | [API pricing](https://developers.openai.com/api/docs/pricing) · [Models](https://developers.openai.com/api/docs/models) | The published pricing page lists current GPT-5.x model entries and marks GPT-4.1 family entries deprecated. The app's GPT-4.1, mini and nano rows are legacy examples; replace them with pinned currently supported model IDs before calling estimates current. |
| Anthropic | [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) · [Model overview](https://platform.claude.com/docs/en/about-claude/models/overview) | The rate card distinguishes model-version input/output, cache writes and reads, batch rates and long-context conditions. Generic “Sonnet” and “Haiku” labels are insufficient. Pin exact version IDs and model-specific cache/batch rules. |
| Google Gemini | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) · [Models](https://ai.google.dev/gemini-api/docs/models) · [Vertex AI pricing](https://cloud.google.com/model-garden/pricing) | The app's generic Pro/Flash/Flash-Lite names do not pin exact SKUs. Gemini API and Vertex AI are separate billing surfaces; do not mix their rate cards. Verify the chosen endpoint, region, context thresholds, cached input, batch and effective dates. |
| Mistral | [Inference pricing](https://docs.mistral.ai/inference/pricing) · [Models](https://docs.mistral.ai/getting-started/models/) | Current rate card uses versioned names (including newer Large/Small/Ministral families) and exposes model-specific cached rates. The app's generic/older labels need migration to exact supported IDs and rates. |
| DeepSeek | [Official API pricing](https://api-docs.deepseek.com/quick_start/pricing/) · [API docs](https://api-docs.deepseek.com/) | Current docs list `deepseek-flash` and `deepseek-v4-pro`, with peak/off-peak input, cache-hit and output prices. Legacy `deepseek-chat` and `deepseek-reasoner` are no longer current model names. The app's old rows and small placeholder must not be presented as current API products. |
| Groq | [Supported models](https://console.groq.com/docs/models) · [Pricing](https://console.groq.com/docs/pricing) | The current production list shows Llama 3.1 8B and Llama 3.3 70B with “Contact Sales” pricing, while other hosted models have public rates. Do not invent per-token prices for sales-led entries; use a currently priced model ID or mark the rate unavailable. |

## Material model/catalogue findings

- **OpenAI:** the current official page marks GPT-4.1, GPT-4.1 mini and GPT-4o family entries deprecated. The app's GPT-4.1 rows are historical examples, not a current production recommendation.
- **Anthropic:** cache economics are not just a single discounted input rate. Cache writes have separate multipliers and durations; batch pricing and long-context rules also vary by model.
- **Google:** Vertex AI rate cards can differ by endpoint, region, input size and processing mode. A Vertex price cannot be copied into a Gemini Developer API estimate without confirming the billing surface.
- **Mistral:** current exact model names and cache rates differ from the app's simplified family labels.
- **DeepSeek:** current official model names are `deepseek-flash` and `deepseek-v4-pro`; the API pricing table includes time-of-day price bands and cache hits. Legacy app labels should be removed or clearly marked retired.
- **Groq:** model availability does not imply a public price. The current production catalogue marks some older Llama hosted models as Contact Sales.

## Calculation assumptions that are not provider quotes

The calculator currently uses a simplified 50% batch discount where a model's static `batchDiscount` is 0.5, and a static cached-input rate where `cacheSupported` is true. These are prototype assumptions, not a provider-by-provider implementation. The app does not model all cache-write fees, cache TTLs, minimum prefix lengths, request-level batch eligibility, long-context surcharges, peak/off-peak pricing, region premiums or endpoint differences.

The 20% committed-capacity reduction is a hypothetical Meterline scenario. It is not a provider price, negotiated agreement, guaranteed discount or realized saving.

## Required release gate

Before describing a catalogue revision as verified:

1. Pin an exact provider model ID and version for every selectable model.
2. Record standard input, output, cache-read/cache-write and batch rates separately where applicable.
3. Record endpoint, region, currency, effective date/time, source URL and eligibility conditions beside each model entry.
4. Remove retired or unavailable model IDs; do not replace a missing price with an estimate.
5. Add tests for rate-card changes, peak/off-peak boundaries and sample invoices calculated by hand.
6. Update the UI's price-source timestamp and disclose any model with an unavailable rate.

Until this gate is met, the application is an educational cost-scenario prototype. Its results must not be used as an invoice forecast or production migration approval.
