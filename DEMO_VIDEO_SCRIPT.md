# Meterline demo video production pack

**Status:** Production script and AI-video prompts only. No rendered AI video is claimed. The repository's Playwright evidence artifact is a real browser capture; it is not a narrated end-to-end product demo or a customer testimonial.

## Deliverables and evidence labels

1. **Product walkthrough (75–90 seconds):** record the actual deployed interface. Use screen capture for all product interactions; AI-generated UI footage must not be presented as the real application.
2. **Architecture explainer (45–60 seconds):** AI-generated motion graphics are suitable. Label it as an animated architecture explainer.
3. **Three fictional problem dramatizations (20–30 seconds each):** synthetic actors may portray hypothetical roles only. Keep a persistent on-screen label: **AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL**.
4. **Customer research evidence:** only actual 10–15 minute conversations with people who pay for or manage LLM API usage count. Do not use synthetic actors, generated voices or invented quotes as research.

## Product walkthrough — 90-second shot list

| Time | Capture | Voiceover |
|---|---|---|
| 0–8s | Title card: Meterline / LLM Cost Optimizer | “LLM usage grows across features, models and teams. Meterline helps turn token usage into a workload-level cost estimate.” |
| 8–20s | Actual deployed workload form; enter provider, model, requests, input/output tokens | “Start by describing each workload: provider, model, monthly requests, token volumes, task type and quality needs.” |
| 20–30s | Plain-English intake, then editable fields | “Describe usage in plain English. AI proposes structured fields, and you review or edit them before calculating.” |
| 30–45s | Actual results and per-line recommendation | “The deterministic cost engine compares baseline spend with candidate routing, caching and batch scenarios.” |
| 45–58s | Savings levers and alternatives | “These are independent estimates, not guaranteed or additive savings. Validate model changes against representative tasks, latency and reliability.” |
| 58–70s | Share-report flow and public report | “Create a shareable report. The server validates the workload and recalculates the figures.” |
| 70–80s | Lead request form and real confirmation state | “A team can request a cost review. Lead capture is rate-limited and can send a confirmation email when configured.” |
| 80–90s | Price-alert form and title card | “Price alerts currently compare Meterline's maintained catalogue snapshot; they do not poll live provider price feeds.” |

### Recording checklist

- Use the actual production URL and record at 1920×1080, 16:9, with browser zoom at 100%.
- Capture a clean desktop journey and a separate mobile viewport; keep the browser console/network panel out of the final footage unless explaining a technical detail.
- Use an explicitly illustrative test workload and show the input assumptions before the result.
- Record the whole journey: landing page → workload entry → calculation → public report → lead capture confirmation → price-alert subscription state.
- Hide email addresses, API keys, Supabase identifiers, browser profiles, personal notifications and other private data.
- Do not show a successful scheduled alert email unless a real catalogue change has triggered and verified delivery.
- Export captions and a transcript. Check every on-screen figure against the live UI before publishing.
- Publish the finished video to a stable, reviewer-accessible URL and replace the README production-pack link with that URL.

## AI-video prompts

### Opening motion graphic

“Create an 8-second clean enterprise SaaS motion graphic for a product called Meterline, an LLM workload cost estimator. Abstract token streams flow into three labelled categories: model routing, caching and batch processing, then resolve into a simple cost-comparison dashboard silhouette. Dark charcoal and restrained electric-lilac accents, crisp typography, no real company logos, no fabricated product UI, no numerical savings claims, 16:9, professional B2B software launch style.”

### Architecture explainer

“Create a 12-second animated architecture explainer. Show a user workload description entering a validation step, then a clearly separated AI intake box that outputs structured draft fields for human review. Route approved fields into a deterministic cost engine and manually maintained model catalogue. Show a separate Supabase persistence layer for public reports and leads, and Resend for email. Use arrows and readable labels. Emphasize that AI does not calculate costs. No unsupported claims, no invented provider logos, 16:9.”

### Fictional customer problem dramatization — mandatory disclosure

“Create a 20-second fictional educational dramatization with a synthetic actor portraying a hypothetical engineering manager discussing the challenge of understanding an LLM API bill. This is not a real interview, customer, endorsement or testimonial. Display a persistent lower-third for the entire clip: ‘AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL’. Do not name a real company, claim the actor uses Meterline, or invent verbatim research quotes. Close with: ‘A problem hypothesis to validate through real customer discovery.’”

### Voiceover-only closing disclaimer

“Meterline is an early prototype. Pricing inputs are illustrative and are not live provider quotes. Model-tier matching is heuristic, and savings are estimates rather than verified invoice reductions. Evaluate quality, latency and reliability before changing production traffic.”

## Current state

The video pack is ready for production, but a rendered video file is not included in this repository yet. The existing browser artifact is available from the [production evidence workflow](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275).