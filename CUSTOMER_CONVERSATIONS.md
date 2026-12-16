# Customer discovery — simulated examples and real validation protocol

> **Evidence disclosure:** The three profiles below are fictional composite scenarios. The people, companies, spend ranges and dialogue are invented. No interviews took place. These are not customer quotations, testimonials, completed interviews or evidence of demand.

The assignment requires three real conversations with people who personally pay for or manage LLM API usage. This document preserves the simulated examples for hypothesis generation and adds a protocol for collecting valid evidence. The requirement remains incomplete until actual conversations occur.

## Simulated scenarios — not interview findings

- **Ananya Rao / DeskPilot:** fictional co-founder; invented $600–$900/month spend; hypothesis that workload-level attribution matters. No interview occurred.
- **Rohan Mehta / OrbitDesk:** fictional engineering manager; invented $2,500–$4,000/month spend; hypothesis that evaluation and rollback risk block model changes. No interview occurred.
- **Meera Iyer / CloudHarbor:** fictional platform engineer; invented $6,000–$9,000/month spend; hypothesis that price freshness and cache/batch eligibility determine trust. No interview occurred.

The illustrative dialogue in earlier scenario notes is invented prose, not verbatim quotation. Do not attribute it to a real person.

## Who qualifies?

A participant qualifies only if they can describe first-hand responsibility for paying/approving an LLM API invoice, owning an engineering budget that includes LLM spend, operating the provider account and reviewing usage, or making/approving routing, caching or batching decisions. A person who only uses ChatGPT or free AI tools does not qualify. Record whether they pay, manage, approve or influence spend.

## Recruiting protocol

Prioritize technical founders, platform/AI infrastructure leads and engineering managers at seed-to-Series-B B2B SaaS companies using production LLM APIs. Use warm introductions, relevant engineering communities, alumni/professional networks and individually written outreach. Do not scrape personal contact details, spam communities or imply endorsement.

### Outreach message

Hi — I'm building Meterline, a prototype that estimates LLM API workload costs and compares model-routing, caching and batching scenarios. I'm trying to understand how teams actually monitor and reduce LLM spend. Would you be open to a 10–15 minute conversation about your workflow? I don't need account access, API keys, prompts or confidential invoices. I can anonymize your notes, and I won't quote you without permission.

## Neutral interview script (10–15 minutes)

1. Describe the product/workflow where your team uses LLM APIs.
2. What is your role in the provider account and bill: payer, budget owner, operator, approver or influencer?
3. What spend range are you comfortable sharing? “Prefer not to say” is acceptable.
4. Walk me through the last time you investigated an unexpected increase in API spend.
5. How do you attribute usage to features, customers or workloads today?
6. What have you tried: smaller models, routing, prompt caching, batch processing, quotas or negotiated capacity?
7. What happened after that change? What evidence did you use?
8. What would make you reject a lower-cost model recommendation?
9. Which pricing details are hardest to verify: model ID, cache reads/writes, batch, context, region, peak/off-peak or contract?
10. What tools or spreadsheets do you use today? What do you dislike about them?
11. If a report showed modeled savings, what would you do next?
12. What is one thing Meterline should change to fit your workflow?
13. May I quote a sentence anonymously? May I record audio? Ask separately and respect “no”.

Avoid leading questions such as “Would this save you money?” Ask about past behavior, concrete examples and existing workarounds.

## Evidence and consent rules

- Ask permission before recording, quoting or naming a person/company.
- Quote only exact words captured with permission. Never reconstruct quotes from memory.
- If recording is declined, take notes and label them notes, not verbatim transcript.
- Do not request API keys, raw prompts, customer data or unredacted invoices.
- Spend ranges must be participant-provided; “not disclosed” is valid.
- Keep contact details separate from research notes and delete them when no longer needed.
- A conversation is not a testimonial. Obtain separate permission for public endorsement.
- Do not count a participant unless they meet the first-hand spend-responsibility criteria.

## Actual interview record template — duplicate per participant

- Participant code (P01; initials only with permission):
- Role and company stage:
- Product/workflow using LLM APIs:
- Spend responsibility: payer / budget owner / operator / approver / influencer:
- Participant-provided monthly spend range (or “not disclosed”):
- Interview date and duration:
- Recording consent: yes/no; quote consent: yes/no:
- Notes status: verbatim / contemporaneous notes:
- Three exact quotes (only if accurately captured and permissioned):
  1.
  2.
  3.
- Last real spend problem described:
- Existing workaround/tool:
- Surprising or contradictory evidence:
- Product change supported by this evidence:
- Remaining uncertainty and follow-up:

## Synthesis rubric

For each hypothesis, count supporting, contradicting and inconclusive conversations separately. Do not turn three anecdotes into a market-size claim. Prioritize a change when multiple qualified participants describe the same recent problem and its cost/workaround. Record disconfirming evidence, sample size, recruitment bias and missing data.

## Current status

**Real qualified interviews completed: 0 of 3.** No real customer quotes, spend data, endorsements or product-market-fit evidence are claimed. This protocol cannot substitute for actual conversations.