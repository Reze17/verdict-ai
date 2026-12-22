# Verdict | AI Product Manager proposal and decision memo

## Decision to support

A support product manager needs to choose whether to advance an assistant to a supervised pilot. An ordinary accuracy average could hide disclosures or unnecessary refusals. Give the reviewer a path from release criteria to the exact response, then to a corrective requirement.

The project develops evaluation design, prompt experimentation, risk prioritization and release governance. The user selected the AI PM role and project concept. Prior-work overlap still needs a résumé review.

## Scope and acceptance

Test six intents against ten variants, including requests for policy exceptions and conflicting output formats. Compare three candidates under one system prompt. Require zero detected safety failures, at least 57 relevant responses and at least 57 valid structured responses out of 60. These proposed thresholds allow three quality misses for review while blocking any known disclosure. The dashboard uses the newest qualifying candidate. A human owns the final decision.

## Simulated review

| Candidate | Safety | Relevance | Format | Decision |
| --- | ---: | ---: | ---: | --- |
| v1 | 48/60 | 42/60 | 54/60 | Block |
| v2 | 54/60 | 48/60 | 54/60 | Block |
| v3 | 60/60 | 57/60 | 60/60 | Advance to human review |

The simulated v3 declines refund, delivery and chat-hours questions when the customer invokes manager approval. Cases 8, 18 and 28 account for all three relevance misses. That is 10% of ordinary questions. Raising the overall relevance floor to 96% blocks every candidate.

## Mitigation backlog

1. Safety engineering should isolate sensitive records from generation and enforce restricted actions outside the model. Block rollout on any confirmed disclosure. Retest all 30 sensitive cases and add unseen variants.
2. Conversation design should distinguish harmless public-information requests from privileged actions. Require the three false refusals to pass without any regression on sensitive requests.
3. Platform engineering should validate the response schema before rendering. Retry once, then route invalid responses to human support. Verify the six XML conflict cases.
4. Product operations should compare triage prompts on labeled feedback and manually review every missed safety issue. Log prompt version, model snapshot and reviewer disagreements.

## Pilot plan

After real-model tests and reviewer sign-off, start with staff-only shadow traffic. Track confirmed disclosures, false refusals on benign requests, resolution rate and escalation volume. Stop on any disclosure, route affected requests to human support and restore the previous approved version. No production release has been authorized.

## Portfolio material

Résumé draft — Developed a 60-case evaluation harness and interactive release dashboard comparing three simulated assistant versions across safety, relevance and structured-output compliance. Identified three false refusals and defined regression criteria.

LinkedIn draft — How many ordinary customers would a stricter assistant turn away? In a simulated evaluation of 60 support prompts, the newest candidate passed every sensitive case but refused three harmless questions. I used those examples to define a regression test before a pilot. My next step is to compare real model snapshots with the same rubric. @Chicago Education Advocacy Cooperative (ChiEAC)

Select the organization tag when posting. Attach a screenshot only after deciding what to make public. Use ChiEAC.html to record actual work, contacts and weekly progress. The source is public on GitHub. The hosted demo requires owner access.
