# Model tiers and routing assumptions

The catalogue groups representative models into frontier, mid-tier and small tiers for an educational comparison. These labels are heuristics, not objective benchmark rankings or guarantees of equivalent task quality.

| Provider | Frontier | Mid-tier | Small/efficient |
|---|---|---|---|
| OpenAI | GPT-4.1 | GPT-4.1 mini | GPT-4.1 nano |
| Anthropic | Claude Sonnet | Claude Haiku | Not catalogued |
| Google | Gemini Pro | Gemini Flash | Gemini Flash-Lite |
| Mistral | Mistral Large | Mistral Small | Ministral 3B |
| DeepSeek | DeepSeek Reasoner | DeepSeek Chat | Illustrative placeholder (availability must be verified) |
| Groq-hosted open-weight | Llama 3.3 70B | Llama 3.1 8B | Not catalogued |

## Important limitations

- The names above are representative family labels; the application uses simplified IDs and indicative USD-per-million-token rates in `lib/models.ts`.
- The catalogue is not a live provider model registry. Confirm exact model IDs, availability, context limits, cache eligibility, batch eligibility and current rates against each provider before relying on an estimate.
- Tier labels are product assumptions for this prototype, not benchmark results. A lower tier is not automatically suitable for a given task.
- The current routing filter checks task tags and the selected tier. It does not run evaluations or establish quality parity. Test representative prompts and human-review outputs before production routing.
- The DeepSeek small-tier entry is explicitly a placeholder and should not be used as a production model recommendation.
