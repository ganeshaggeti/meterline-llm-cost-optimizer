# Retrospective

## 1. What did you build and what would you change?

I built a Next.js and TypeScript prototype that lets a user define multiple monthly LLM workloads and compare estimated costs. The form captures provider, model, request volume, average input and output tokens, task type, quality preference, repeated-prefix share and batchable share. Workload data is retained in the browser. The cost engine is deterministic, so the same inputs produce the same estimate and the AI service is not allowed to decide prices or savings. The application also includes structured intake, model alternatives, explanatory warnings, public-report and lead API routes, and technical documentation.

If I continued, I would first validate the price catalogue against current provider documentation and store source dates with each rate. I would then add a repeatable benchmark harness so task-quality tiers are based on measured evaluations rather than tags. The prototype's estimates are illustrative and should not be used as production procurement advice. Supabase and email integrations also need real environment configuration and end-to-end verification before collecting customer data.

## 2. What was the hardest technical decision?

The hardest decision was separating deterministic financial calculations from AI-assisted workload extraction. Plain-English descriptions are useful because users may not know every token or task field, but a language model can misread numbers or infer a model that does not match the user's actual workload. I therefore treated extraction as a draft: validate the returned structure, reject invalid provider/model combinations, constrain request size and output length, and leave manual entry available. The user must review the extracted values before relying on them.

A second difficult area was avoiding misleading savings. A candidate model should not be called an optimization merely because its name appears in a cheaper tier. The engine filters candidates using task and quality assumptions and avoids recommending a more expensive option as a saving. It also warns when a recommendation crosses provider or quality tiers. These rules are still heuristics. A real system needs benchmark evidence, latency measurements and production rollback controls before automatically routing traffic.

## 3. How did you use AI coding tools, and what did you verify yourself?

I used ChatGPT as a coding and documentation assistant to help inspect the assignment, draft implementation changes, review TypeScript and API design, and prepare project documentation. AI assistance does not replace code review or evidence. I reviewed the repository changes and used the connected GitHub Actions workflow as the repeatable verification source. The latest inspected workflow run completed the TypeScript check, Vitest suite and Next.js production build successfully. Earlier deployment fixes addressed Next.js navigation linting and provider/model dropdown typing.

I have not independently performed a full local environment setup in this session. I have also not completed end-to-end tests against a configured Supabase project, verified actual OpenAI invoice spend, or run a formal quality benchmark. The budget ledger reserves a conservative amount before each intake request, but it is not provider-side billing reconciliation. These limitations must remain visible until the corresponding checks are completed.

## 4. What did customer conversations change?

I cannot claim that customer conversations changed the product because the three required interviews have not yet been conducted. The customer-conversations document intentionally contains placeholders rather than invented people, roles, monthly spend or quotations. Fabricating interviews would create false evidence and would make the product decisions less trustworthy.

The next step is to speak with three people who personally pay or manage LLM API bills. Each conversation should last approximately 10–15 minutes and cover their current spend-monitoring process, how they decide to change models, what quality or latency risks matter, and what evidence they need before approving an optimization. I would record direct quotes only with permission and note a surprising observation from each discussion. Afterward, I would update the product based on repeated problems, not on one person's preference. Until then, the go-to-market assumptions are hypotheses. I have kept the examples visibly fictional so reviewers can distinguish preparation from evidence. This is an important product lesson: discovery quality matters more than a polished-looking research document.

## 5. What would you build next and why?

I would prioritize trust and validation before adding more features. First, I would verify each model price against an authoritative provider source, add a visible last-checked date and remove any unsupported rate. Second, I would build an evaluation workflow that lets a team compare candidate models on representative, redacted tasks while recording quality, latency and failure rates. Third, I would complete the Supabase deployment configuration and test report creation, lead capture, rate limiting, daily budget reservations and deletion behavior with non-sensitive test data.

After these foundations, I would consider price alerts and team-level history because they create a reason to return. I would also add an export/import path for provider usage reports, with strict parsing and privacy controls. The most important product decision would remain human approval: a calculator can identify a hypothesis, but it should not silently move production traffic. The next release should prove that users trust and act on recommendations, not simply increase the number of features.
