# Customer discovery scenarios — simulated, not real interviews

> **Disclosure for reviewers:** The three profiles below are fictional composite scenarios created to demonstrate how Meterline's discovery process could be documented. The people, organizations, spend bands and dialogue are invented. No interviews took place, the statements are not customer quotations, and these scenarios are not evidence of demand or product-market fit. They must not be described as completed customer interviews.

These scenarios reflect plausible roles and questions for a workload-level LLM cost tool. Their purpose is to make the hypotheses concrete and show what should be validated in real conversations.

## Scenario 1 — founder at a small SaaS company

- **Fictional participant:** Ananya Rao
- **Role / company:** Co-founder and product engineer at a hypothetical early-stage SaaS company, “DeskPilot”.
- **Relationship to spend:** Assumed to review the monthly API invoice and approve engineering spend.
- **Illustrative monthly API spend:** $600–$900 (invented scenario; not measured or reported).
- **Interview status:** Simulated case study only. No interview, date or duration.
- **Illustrative dialogue (written for this scenario; not verbatim):**
  - “The invoice tells me what we spent, but I still have to dig through our features to understand what caused the increase.”
  - “I would consider a lower-cost model for simple classification, but not if it makes support replies noticeably worse.”
  - “A report I can send to the engineer who owns that workflow would make the review easier.”
- **Hypothetical learning:** The founder's first problem is attribution by workload, not simply finding the lowest token price.
- **Product implication to validate:** Make workload-level costs and the assumptions behind each recommendation easy to inspect and share.
- **Open validation question:** Can the team export usage by feature, or would it need to estimate the workload manually?

## Scenario 2 — engineering manager at a growth-stage product team

- **Fictional participant:** Rohan Mehta
- **Role / company:** Engineering manager at a hypothetical Series A/B product company, “OrbitDesk”.
- **Relationship to spend:** Assumed to influence model selection and approve production changes; finance or a founder may own payment.
- **Illustrative monthly API spend:** $2,500–$4,000 (invented scenario; not measured or reported).
- **Interview status:** Simulated case study only. No interview, date or duration.
- **Illustrative dialogue (written for this scenario; not verbatim):**
  - “A cheaper model is not a saving if the team spends the next sprint fixing lower-quality outputs.”
  - “Before switching anything, I need a small evaluation set and a rollback plan.”
  - “Latency and failure rates are part of the cost decision for us.”
- **Hypothetical learning:** The main adoption barrier may be operational risk and the effort required to prove quality, rather than lack of awareness of cheaper models.
- **Product implication to validate:** Show quality-tier caveats beside recommendations and make clear that estimates are not proof of equivalent output quality. A future release could attach evaluation results and staged-rollout checks.
- **Open validation question:** What minimum benchmark evidence would this team require before testing a cheaper model in production?

## Scenario 3 — platform engineer supporting several AI workloads

- **Fictional participant:** Meera Iyer
- **Role / company:** Platform engineer at a hypothetical mid-sized AI-enabled services company, “CloudHarbor”.
- **Relationship to spend:** Assumed to monitor usage and advise the budget owner; not necessarily the person who pays the invoice.
- **Illustrative monthly API spend:** $6,000–$9,000 (invented scenario; not measured or reported).
- **Interview status:** Simulated case study only. No interview, date or duration.
- **Illustrative dialogue (written for this scenario; not verbatim):**
  - “We reuse a lot of system context, but the cache benefit depends on the provider's rules and the shape of our traffic.”
  - “I would want to see which requests are eligible before treating a cache percentage as a saving.”
  - “If the model prices are not dated, I cannot tell whether the comparison is still useful.”
- **Hypothetical learning:** Pricing freshness and eligibility assumptions are essential for trust; a generic cache or batch discount can overstate the opportunity.
- **Product implication to validate:** Display dated provider-specific rates and explain which portion of traffic the calculator assumes is eligible for caching or batching.
- **Open validation question:** Which provider usage exports and pricing fields would make a first estimate credible to this team?

## Cross-scenario hypotheses — not findings

1. Teams need to understand spend by workload or feature, not only by provider invoice total.
2. A cheaper model recommendation is useful only when quality, latency and reliability risks are visible.
3. Cache and batch estimates need provider-specific eligibility rules and dated source prices.
4. A shareable report may help engineering and budget owners review the same assumptions.

These are product hypotheses derived from the fictional scenarios, not conclusions from customer research. They should be prioritized only after real discovery.

## Real discovery plan

Before claiming customer validation, speak with at least three people who personally pay or manage LLM API bills. Aim for 10–15 minutes per conversation. Do not ask for API keys, raw prompts, confidential invoices or other sensitive account data. Ask permission before recording or quoting anything.

### Suggested outreach message

Hi! I'm building Meterline, a small tool that estimates LLM API workload costs and compares possible model-routing, caching and batching options. Could I ask you a few questions about how you monitor and manage LLM/API spend? It would take around 10–15 minutes. I won't need access to your account or confidential billing data, and I can keep your details anonymous.

### Interview questions

1. What product or workflow uses LLM APIs, and what is your role in managing that usage?
2. Do you personally pay the bill, manage the budget, or influence the person who approves it?
3. What monthly spend range are you comfortable sharing?
4. How do you identify which feature or workload caused a spend increase?
5. Have you tried changing models, caching, batching or negotiating capacity? What happened?
6. What would make you reject a cheaper model recommendation?
7. What evidence would you need before approving a production change?
8. What would you do after seeing a modeled saving?
9. What is the most frustrating part of managing these costs?
10. May I quote a sentence anonymously in my assignment notes?

### Record template for actual interviews

- Participant name/initials (with permission):
- Role and company stage:
- Personally pays/manages API bill?:
- Participant-provided monthly spend range:
- Actual interview date and duration:
- Three direct quotes (verbatim, with permission):
  1.
  2.
  3.
- Surprising observation:
- Product change suggested by this conversation:
- Follow-up / evidence to validate:

**Submission note:** Keep the disclosure at the top if using these scenarios in the assignment. Replace them with real notes only after the conversations happen; do not convert the illustrative dialogue into attributed testimonials.
