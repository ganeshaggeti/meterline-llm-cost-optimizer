# Pricing source register and verification status

**Review date:** 2026-12-16  
**Application data status:** illustrative, not a live quote and not a verified current price catalogue.

The application values in `lib/models.ts` are static USD-per-million-token scenario inputs. The links below are the official provider documentation pages to use for verification; listing a source does not mean every value in the app has been reconciled to it. Model IDs, availability, price tiers, cache rates, batch eligibility, regions, context-length surcharges and effective dates must be checked before a production estimate is relied on.

## Official provider references

| Provider | Official source | What must be verified |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing and https://developers.openai.com/api/docs/models | Exact model ID, standard/cached input/output rates, batch rates, model status and deprecation. The current official catalogue marks GPT-4.1 family entries as deprecated/shut down; the app's GPT-4.1 family should therefore be treated as a legacy illustration, not a production recommendation. |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | Exact Claude model version, input/output, cache read/write, batch discount, long-context and regional pricing. |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing | Exact Gemini model version, prompt/cached input, output, batch and context-size pricing. |
| Mistral | https://docs.mistral.ai/inference/pricing | Exact model/version, standard and cached rates, availability, and any batch support. Current catalogue names may differ from the simplified legacy names in this prototype. |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ | Exact current model alias, cache-hit/miss rates, output rates and time-dependent pricing windows. Do not assume legacy aliases remain available. |
| Groq | https://console.groq.com/docs/models and https://console.groq.com/docs/pricing | Exact hosted model ID, production/deprecation status, and account-specific price. The current model catalogue may show “Contact Sales” rather than a public per-token price for some hosted models. |

## Catalogue audit notes

- OpenAI: the app currently contains GPT-4.1, GPT-4.1 mini and GPT-4.1 nano with historical list-price assumptions. The current official model pages mark this family deprecated or shut down. These entries are not suitable to present as current production choices without replacement and a code/data migration.
- Anthropic: the app uses generic Sonnet and Haiku labels. These are not pinned model-version IDs; do not infer current availability or exact price from the generic family names.
- Google: the app uses simplified Pro, Flash and Flash-Lite labels. Pin the exact current model IDs and verify the current rate card before use.
- Mistral: the app uses simplified Large, Small and Ministral labels. Verify the precise current model version; provider catalogue naming and available rates can change.
- DeepSeek: the app uses legacy-style Reasoner/Chat labels plus an explicitly illustrative small placeholder. The small placeholder is not a verified API product and must not be recommended as available.
- Groq: the app uses Llama 3.3 70B and Llama 3.1 8B. Verify that the exact IDs are production-supported and that a public per-token rate exists for the user's account; otherwise mark the rate unavailable rather than inventing one.

## Calculation assumptions that are not provider quotes

The calculator currently uses a simplified 50% batch discount where a model's static `batchDiscount` is 0.5, and a static cached-input rate where `cacheSupported` is true. These are prototype assumptions. Provider batch discounts and prompt-cache economics are not interchangeable across providers or models. The app does not model cache-write fees, cache TTL, minimum prefix length, cache hit rates, request-level batch eligibility, long-context surcharges, peak/off-peak pricing or regional premiums.

The 20% committed-capacity reduction is a hypothetical Meterline scenario. It is not a provider price, negotiated agreement, guaranteed discount or realized saving.

## Required release gate

Before describing a catalogue revision as verified:

1. Pin an exact provider model ID and version for every selectable model.
2. Record standard input, output, cache-read/cache-write and batch rates separately where applicable.
3. Record the source URL, currency, region, date/time checked and any eligibility conditions beside each model entry.
4. Remove retired or unavailable model IDs; do not replace a missing price with an estimate.
5. Add tests for rate-card changes and calculate sample invoices by hand.
6. Update the UI's price-source timestamp and disclose any model with an unavailable rate.

Until this gate is met, the application is an educational cost-scenario prototype. Its results must not be used as an invoice forecast or production migration approval.
