# Retrospective

> This is a truthful initial retrospective for a generated implementation, not a claim that a six-day build or user research sprint has been completed. Replace with actual observations after running the project.

## 1. Hardest bug
No verified debugging session has yet been completed. The most consequential risk identified during implementation is the difference between a public report URL and persistence across serverless instances. The local fallback uses process memory, which is convenient for development but not reliable in a deployed environment. The correct production fix is to configure Supabase, apply the SQL schema, and test a report creation/read cycle across separate requests and instances. This is explicitly documented rather than pretending the fallback is production storage.

## 2. Decision reversed
The initial product concept could have made AI responsible for recommendations. That would make the system opaque and could hallucinate savings. The implementation instead confines AI to parsing plain-English workload descriptions. Zod validates the result, the visitor reviews inferred values, and the cost engine uses deterministic TypeScript. This is a deliberate boundary: language understanding is probabilistic, arithmetic and pricing rules should be inspectable.

## 3. Intake prompt evolution
No live prompt experiments have been run. The current prompt addresses a common failure mode: users describe workloads without token counts or percentages. It asks for defaults and bounded estimates, and the UI labels them as inferred. A future prompt test should include mixed workloads such as “40k support chats plus 200k nightly ticket tags,” which can break simplistic one-line extraction. The schema limits output to eight lines and constrains provider, task, quality and numeric ranges.

## 4. AI coding tools
This initial project was assembled with ChatGPT assistance. No claim is made that an AI tool ran the code or verified the deployment. Generated code should not be trusted for current provider prices, model quality, authentication boundaries or production rate limits without human review. In particular, price values and model tiers are provisional snapshots and require verification against official provider pages before launch.

## 5. Self-rating
- Discipline: 5/10 — the scaffold exists, but the six-day evidence and validation are incomplete.
- Code quality: 6/10 — typed boundaries and tests are present, but integration testing and production hardening remain.
- Design sense: 7/10 — responsive landing and report layouts prioritize clear savings numbers.
- Problem-solving: 6/10 — core architecture separates AI parsing from deterministic math.
- Product thinking: 6/10 — the user flow and low-savings honesty are represented, but real interviews and funnel validation are missing.
