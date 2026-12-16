> **Status:** This is a testable go-to-market hypothesis, not a validated strategy. No customer interviews, conversion tests, signed customers or acquisition experiments are claimed as completed.

# Go-to-market plan

## Beachhead customer

Target a **Staff/Lead Platform Engineer or Engineering Manager responsible for AI infrastructure** at a **seed-to-Series-B B2B SaaS company** with production LLM features and recurring API spend. The buyer/champion must be able to inspect provider usage and influence model-routing changes. This is narrower than “any AI startup”: teams with only prototypes or negligible traffic are unlikely to justify a dedicated cost review.

The triggering moment is a monthly invoice jump, a new AI feature moving from pilot to production, a budget review, or an engineering task to reduce inference cost without degrading output quality. The likely search language is “LLM API cost optimization”, “OpenAI token cost calculator”, “reduce Claude API costs”, “LLM model routing” and “prompt caching cost”. These are proposed search themes, not measured keyword volumes.

## Positioning

Meterline turns workload assumptions into a transparent estimate. Users describe or enter request volume, token mix, task, quality requirement, cache share and batchability; then inspect a baseline and modeled alternatives. The product explains its assumptions and makes a report shareable with the engineer or budget owner. It does not execute migrations, guarantee equivalent quality, fetch live provider prices or prove invoice savings.

## One primary distribution channel: founder-led technical communities

For the first 30 days, use one primary channel: helpful, non-promotional participation in communities where platform engineers and technical founders discuss production LLM systems (for example, relevant Hacker News discussions and LLM engineering communities). Do not spam links or present hypothetical savings as customer results. Publish one reproducible workload teardown with dated assumptions, show the calculator methodology, answer follow-up questions, and invite interested engineers to test a redacted workload. Track the source using a simple campaign code or privacy-respecting referral field. Technical articles and direct outreach can support learning, but should not be counted as separate acquisition channels in the initial experiment.

## First 100 users: a measurable, no-paid plan

The goal is 100 relevant product visits, not 100 customers. In week one, prepare one reproducible demo workload, a short walkthrough, a privacy note, and a clear explanation of illustrative prices. Identify 30 relevant community discussions or posts and contribute useful answers before sharing the tool where allowed. In week two, publish two technical breakdowns: one about separating cache and batch eligibility, and one about routing only tasks that meet a stated quality constraint. In week three, ask early testers to share a sanitized report with a teammate and observe whether the assumptions are understood. In week four, summarize objections and decide whether to improve price trust, workload input, or report sharing. No paid ads are planned.

A working funnel hypothesis for 100 qualified visits is: 40 start a workload, 20 complete it, 12 inspect a recommendation, 5 create a report, and 1–2 request a review. These are planning assumptions, not actual conversion rates or promises. Record actual counts before changing the funnel.

## Activation and qualification

Activation means a visitor completes a workload with provider, model, request volume, input/output token estimates and task, then sees a baseline result. Recommendation engagement means opening an alternative or editing an assumption. A qualified lead is someone who manages or influences recurring API spend and requests a review after seeing the estimate. Email capture alone is not activation.

## Week-one metrics and decision rules

Track qualified visits, workload-start rate, completion rate, estimate-view rate, recommendation engagement, report creation, qualified review requests, and user-reported confusion about assumptions. Also record errors and intake cost. Do not collect raw prompts or API keys. If fewer than 20% of qualified visitors start a workload, revisit the landing-page promise and first input step. If more than half of starters abandon before results, simplify the workload form. If users reach results but cannot explain why an option is cheaper, improve the explanation before seeking more traffic. If users distrust prices, prioritize source freshness over another optimization lever.

## Trust and risks

Pricing freshness, model availability, quality regressions, latency, data retention and provider-specific cache/batch rules are adoption risks. Publish source URLs and checked dates; keep the calculator deterministic; label estimates as modeled; require a task-specific evaluation and rollback before production routing. Public reports should omit email, company identity and raw prompts. The 20% committed-capacity scenario is hypothetical, not a supplier offer. Only claim customer value after a real workload has been checked against provider usage or invoice evidence.
