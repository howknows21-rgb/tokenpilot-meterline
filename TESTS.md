# Automated tests

Run with `npm test`.

| File | Coverage |
|---|---|
| `src/lib/cost-engine.test.ts` | Baseline cost is positive |
| `src/lib/cost-engine.test.ts` | Optimized spend never negative |
| `src/lib/cost-engine.test.ts` | Annual savings equals 12x monthly |
| `src/lib/cost-engine.test.ts` | Frontier quality disables small-model routing |
| `src/lib/cost-engine.test.ts` | Zero repeated prefix means zero cache savings |
| `src/lib/cost-engine.test.ts` | Zero batch-eligible traffic means zero batch savings |
| `src/lib/cost-engine.test.ts` | Sequential levers do not double-count |
| `src/lib/cost-engine.test.ts` | Empty workload returns zero |
| `src/lib/schema.test.ts` | Valid LLM structured output accepted |
| `src/lib/schema.test.ts` | Unsupported provider rejected |
| `src/lib/schema.test.ts` | Invalid request count rejected |

These tests cover the cost engine and schema boundary. Add integration tests for API abuse limits, persistence, email and Open Graph before production.
