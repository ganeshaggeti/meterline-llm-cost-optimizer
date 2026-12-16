# Retrospective

## 1. The hardest bug you hit, and how you found it

The most recent difficult CI issue was a split-routing test fixture that used a chat workload while the catalogue had no eligible small-tier chat model for that test. The implementation correctly returned a single-model route, but the test expected a split. I inspected the failed GitHub Actions job log, traced the fixture through the task tags in the model catalogue, and changed the test to use classification/extraction with GPT-4.1 mini, for which GPT-4.1 nano is an eligible small-tier candidate. The corrected test then passed in CI #154. An earlier iteration also exposed a duplicate `cheapest` declaration in the cost engine; the compiler annotation identified the exact redeclaration and it was removed.

The key lesson was to inspect the catalogue constraints and failed assertion before changing production logic to satisfy a test. The fixture must represent a workload the product actually supports. I then added explicit tests for separate model-routing, cache and batch attribution, including a check that the three components sum to the core savings without double counting. I would strengthen this further with property-based tests over request shares, zero-token boundaries and monotonicity.

## 2. A decision you reversed during the week, and what changed your mind

An important design correction was separating the 20% committed-capacity assumption from the ordinary optimization result. It is tempting to combine every lever into one large “savings” number because that looks compelling. However, committed capacity is a Meterline commercial scenario, not a model-routing improvement that the user can independently realize. Combining it with model changes, caching and batch discounts could overstate the benefit or obscure which assumption produced it.

I changed the calculation and result structure so the optimized estimate and core savings remain separate from the hypothetical committed-capacity case. The lever breakdown identifies that capacity effect independently. I also treated batchable and repeated-prefix request shares as disjoint in the current scenario model to avoid applying both discounts to the same requests. This remains simplified: actual provider cache semantics and batch eligibility must be verified per model and request. The reversal made the product less flashy but more explainable. A next version would expose the calculation sequence beside each result and validate the model against hand-calculated fixtures.

## 3. How your intake prompt evolved: show one input that broke an early version and how you fixed it

A useful stress case is: “We process about 40k support chats a month, each with roughly 900 input tokens and 250 output tokens, and separately tag 200k tickets overnight.” A weak extraction can merge the two workflows into one line, confuse requests with tokens, or invent a model the user did not name.

The current prompt asks for JSON with supported provider/model IDs, task and quality enums, numeric shares and a maximum of 20 lines. The server uses a fixed low-cost model, bounded output and timeout, then validates the result against a Zod schema. Invalid data fails to the manual workflow rather than being used for cost calculation. The UI asks the user to review extracted fields. One limitation remains: inferred values are not individually marked in the UI. A better next version would return provenance per field—explicitly stated, inferred or defaulted—and require confirmation of high-impact assumptions such as request volume, model identity and token counts.

## 4. How you used AI coding tools: which ones, for what, what you didn't trust them with, and one time they were wrong and you caught it

I used ChatGPT as a coding and documentation assistant to inspect the assignment, reason about TypeScript and API changes, draft tests and improve project documentation. I did not treat generated output as authoritative. Cost calculations remain in deterministic code rather than asking a language model to estimate prices or savings. I reviewed repository changes and used GitHub Actions as the repeatable source for type-checking, tests and production builds.

One correction involved a test that assumed a specific recommended model would be selected. It failed because the engine correctly ranked another eligible model more cheaply for that fixture. Rather than forcing the implementation to satisfy an incorrect assumption, I inspected the failing CI log and changed the fixture to isolate the cache-only behavior the test was intended to verify. I avoid trusting AI-generated customer interviews, provider prices, benchmark claims or historical work records. Customer scenarios are explicitly labelled fictional, and catalogue prices are disclosed as illustrative. The workflow still needs official price checks, genuine customer conversations and deeper operational tests.

## 5. Self-rating from 1 to 10

- **Discipline — 3/10:** I shipped a working application and documented actual work, but did not meet the five-distinct-day commit cadence or six-day build-log schedule.
- **Code quality — 7/10:** The project uses TypeScript, schema validation, a deterministic calculation module and automated tests; production hardening and broader integration coverage remain.
- **Design sense — 6/10:** The interface presents the calculator and results clearly, but screenshot/demo evidence and field-level inference clarity need improvement.
- **Problem-solving — 7/10:** I investigated CI failures, corrected test assumptions, separated commercial discount scenarios and added server-side validation rather than hiding limitations.
- **Product thinking — 5/10:** The product addresses a specific cost-management problem and has a lead/report flow, but the value proposition remains unvalidated because the required real customer conversations have not happened.

These ratings are candid self-assessments, not external evaluation scores. The next step is to validate the product with people who personally pay for or manage LLM API bills and change the product based on what they say.
