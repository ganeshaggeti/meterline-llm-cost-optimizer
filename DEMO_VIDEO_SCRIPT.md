# Meterline demo video production pack

**Status:** Three original 10-second, 1280×720 animated fictional scenario clips have been rendered outside the repository and are available as conversation attachments. They are motion-graphics explainers, not photorealistic footage, real customer testimonials, or research evidence. Their filenames and disclosure are documented in [public/demo-scenarios/ASSET_MANIFEST.md](public/demo-scenarios/ASSET_MANIFEST.md). The MP4 binaries have not yet been committed to this repository. The repository's Playwright evidence artifact is a real browser capture; it is not a narrated end-to-end product demo.

## Deliverables and evidence labels

1. **Product walkthrough (75–90 seconds):** record the actual deployed interface. Use screen capture for all product interactions; AI-generated UI footage must not be presented as the real application.
2. **Architecture explainer (45–60 seconds):** AI-generated motion graphics are suitable. Label it as an animated architecture explainer.
3. **Three fictional problem dramatizations (20–30 seconds each):** synthetic actors may portray hypothetical roles only. Keep a persistent on-screen label: **AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL**.
4. **Customer research evidence:** only actual 10–15 minute conversations with people who pay for or manage LLM API usage count. Synthetic actors, generated voices and invented quotes are not research.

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

## Three fictional AI-video storyboards

These are problem-hypothesis dramatizations, not customer reviews. Use fictional actors and invented company names only. The mandatory disclosure must remain legible on screen for the full duration, including during transitions. Do not use real company logos, claim product usage, fabricate savings, or present dialogue as research quotations.

### Video 1 — Fictional SaaS founder: workload attribution (25 seconds)

**Persistent lower-third:** “AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL”

**Scene 1 (0–7s):** A fictional startup founder reviews a generic monthly cloud invoice. The screen shows blurred, non-numeric line items; no real vendor branding.

**Dialogue (scripted, fictional):** “Our AI bill went up this month. The invoice gives me a total, but I still need to understand which feature is driving it.”

**Scene 2 (7–17s):** Cut to a clean abstract diagram: support assistant, document summarizer and ticket classifier each feed separate workload meters.

**Voiceover:** “A provider total does not always explain which product workflow creates the spend.”

**Scene 3 (17–25s):** Show the actual Meterline interface as a separately recorded screen capture, not AI-generated UI.

**Voiceover:** “Meterline helps model costs by workload. This is a product concept to validate with real users.”

### Video 2 — Fictional engineering manager: quality versus cost (25 seconds)

**Persistent lower-third:** “AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL”

**Scene 1 (0–8s):** A fictional engineering manager reviews a generic model evaluation checklist beside a cost estimate.

**Dialogue (scripted, fictional):** “A lower token price is not a saving if the new model creates more incorrect answers or retries.”

**Scene 2 (8–17s):** Abstract split screen: cost meter on one side; correctness, latency and reliability indicators on the other. Do not display fabricated benchmark scores.

**Voiceover:** “A responsible model change needs task-specific evaluation, latency checks and a rollback plan.”

**Scene 3 (17–25s):** Show the actual Meterline quality-warning copy in a separately recorded screen capture.

**Voiceover:** “Meterline estimates scenarios; your team decides whether a candidate is safe to test.”

### Video 3 — Fictional platform engineer: pricing freshness (25 seconds)

**Persistent lower-third:** “AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL”

**Scene 1 (0–8s):** A fictional platform engineer compares two generic pricing documents with different revision dates.

**Dialogue (scripted, fictional):** “If I cannot see the source and date behind a price, I cannot trust the comparison.”

**Scene 2 (8–17s):** Abstract animation shows a model catalogue, source URL and checked-date field. Do not invent official rate numbers or claim a live feed.

**Voiceover:** “Provider prices, cache rules and batch eligibility change. Estimates need traceable assumptions.”

**Scene 3 (17–25s):** Show the actual pricing caveat in the Meterline app or documentation.

**Voiceover:** “The current prototype uses a maintained illustrative catalogue, not live provider pricing.”

## Recording checklist

- Use the actual production URL and record at 1920×1080, 16:9, with browser zoom at 100%.
- Capture a clean desktop journey and a separate mobile viewport; keep the browser console/network panel out of the final footage unless explaining a technical detail.
- Use an explicitly illustrative test workload and show the input assumptions before the result.
- Record the whole journey: landing page → workload entry → calculation → public report → lead capture confirmation → price-alert subscription state.
- Hide email addresses, API keys, Supabase identifiers, browser profiles, personal notifications and other private data.
- Do not show a successful scheduled alert email unless a real catalogue change has triggered and verified delivery.
- Export captions and a transcript. Check every on-screen figure against the live UI before publishing.
- Publish the finished video to a stable, reviewer-accessible URL and replace the README production-pack link with that URL.

## AI-video generation prompts

### Opening motion graphic

“Create an 8-second clean enterprise SaaS motion graphic for a product called Meterline, an LLM workload cost estimator. Abstract token streams flow into three labelled categories: model routing, caching and batch processing, then resolve into a simple cost-comparison dashboard silhouette. Dark charcoal and restrained electric-lilac accents, crisp typography, no real company logos, no fabricated product UI, no numerical savings claims, 16:9, professional B2B software launch style.”

### Architecture explainer

“Create a 12-second animated architecture explainer. Show a user workload description entering a validation step, then a clearly separated AI intake box that outputs structured draft fields for human review. Route approved fields into a deterministic cost engine and manually maintained model catalogue. Show a separate Supabase persistence layer for public reports and leads, and Resend for email. Use arrows and readable labels. Emphasize that AI does not calculate costs. No unsupported claims, no invented provider logos, 16:9.”

### Fictional persona videos

Generate the three storyboards above as separate clips. Use consistent fictional actors within each clip, realistic but generic office environments, neutral professional wardrobe, natural conversational pacing and clean subtitles. Keep the disclosure visible at all times: “AI-GENERATED FICTIONAL SCENARIO — NOT A REAL CUSTOMER OR TESTIMONIAL”. Do not synthesize a real person's likeness or voice without their explicit consent.

### Voiceover-only closing disclaimer

“Meterline is an early prototype. Pricing inputs are illustrative and are not live provider quotes. Model-tier matching is heuristic, and savings are estimates rather than verified invoice reductions. Evaluate quality, latency and reliability before changing production traffic.”

## Current state

Three fictional scenario motion-graphics clips have been rendered and delivered as conversation attachments. The MP4 files are not yet stored in the repository; see [the asset manifest](public/demo-scenarios/ASSET_MANIFEST.md). The narrated product walkthrough and actual customer-research evidence remain separate outstanding deliverables. The existing browser artifact is available from the [production evidence workflow](https://github.com/ganeshaggeti/meterline-llm-cost-optimizer/actions/runs/49764758275).