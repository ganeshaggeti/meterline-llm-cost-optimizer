# Meterline demo video production pack

**Status:** Production script and AI-video prompts. This file is not evidence that an AI video has already been rendered. The repository's Playwright evidence artifact is a real browser capture; it is not a narrated AI-generated customer testimonial.

## Recommended deliverables

1. Product walkthrough (75–90 seconds): use actual screen recordings from the deployed app for product claims.
2. Architecture explainer (45–60 seconds): use motion graphics or diagrams; label it as an animated explainer.
3. Simulated customer scenarios (three separate 20–30 second clips): use synthetic actors and a persistent on-screen label: **AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL**.

Do not use synthetic actors to imply real customers endorsed Meterline. Do not use fictional quotes as evidence in the customer interview requirement.

## Video 1 — Product walkthrough (90 seconds)

### Visual and narration timeline

| Time | Visual | Narration / on-screen copy |
|---|---|---|
| 0–8s | Title card: Meterline / LLM Cost Optimizer | “LLM usage grows across features, models and teams. Meterline helps turn token usage into a workload-level cost estimate.” |
| 8–20s | Actual deployed workload form; enter provider, model, requests, input/output tokens | “Start by describing each workload: provider, model, monthly requests, token volumes, task type and quality needs.” |
| 20–30s | Show plain-English intake and editable fields | “You can describe usage in plain English. AI proposes structured fields, and you review or edit them before calculating.” |
| 30–45s | Actual results and per-line recommendation view | “The deterministic cost engine compares the baseline with candidate routing, caching and batch scenarios. The assumptions remain visible.” |
| 45–58s | Show savings levers and alternatives | “Recommendations are estimates, not quality guarantees. Validate model changes with representative tasks, latency and reliability checks.” |
| 58–70s | Actual share-report flow and public report | “Create a shareable report. The server validates the workload and recalculates the figures instead of trusting browser-submitted savings.” |
| 70–80s | Lead request form and confirmation status | “A team can request a cost review. Lead capture is rate-limited and can send a confirmation email when configured.” |
| 80–90s | Price-alert form and final title card | “Price alerts currently compare Meterline's maintained catalogue snapshot; they do not poll live provider price feeds. Meterline: make the assumptions visible before making a change.” |

### Production notes

- Capture the live website at the supplied production URL. Do not recreate product screens in a generative video model; generated UI can misrepresent the working product.
- Use screen recording for the actual UI, then add captions, voiceover and transitions in an editor.
- Blur or avoid displaying real email addresses, API keys, Supabase project secrets, browser profiles and personal notifications.
- Show a test workload only. Label sample workloads and model rates as illustrative.
- If the price-alert cron has not been verified, do not show a successful scheduled email delivery.

## AI video prompts

### Opening motion graphic

“Create an 8-second clean enterprise SaaS motion graphic for a product called Meterline, an LLM workload cost estimator. Abstract token streams flow into three labelled categories: model routing, caching and batch processing, then resolve into a simple cost comparison dashboard silhouette. Dark charcoal and restrained electric-lilac accents, crisp typography, no real company logos, no fabricated product UI, no numerical savings claims, 16:9, professional B2B software launch style.”

### Architecture explainer

“Create a 12-second animated architecture explainer. Show a user workload description entering a validation step, then a clearly separated AI intake box that outputs structured draft fields for human review. Route approved fields into a deterministic cost engine and manually maintained model catalogue. Show a separate Supabase persistence layer for public reports and leads, and Resend for email. Use arrows and readable labels. Emphasize that AI does not calculate costs. No unsupported claims, no invented provider logos, 16:9.”

### Simulated customer scenario — mandatory disclosure

“Create a 20-second fictional scenario with a synthetic actor portraying a hypothetical engineering manager discussing an illustrative LLM budget challenge. This is an educational dramatization, not a real interview, customer, endorsement or testimonial. Display a persistent lower-third for the entire clip: ‘AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL’. Do not name a real company. Do not claim the actor uses Meterline. Use no quotation marks implying verbatim research. Close with ‘Scenario illustrates a problem to validate through real customer discovery.’”

## Voiceover-only closing disclaimer

“Meterline is an early prototype. Pricing inputs are illustrative and are not live provider quotes. Model-tier matching is heuristic, and savings are estimates rather than verified invoice reductions. Evaluate quality, latency and reliability before changing production traffic.”
