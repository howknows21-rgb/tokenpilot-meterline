# Architecture

```mermaid
flowchart TD
  U[Visitor] --> W[Next.js workload form]
  W -->|optional text| I[/api/intake]
  I --> L[LLM JSON extraction]
  L --> Z[Zod schema validation]
  Z --> W
  W --> C[/api/reports]
  C --> V[Zod validation]
  V --> E[Deterministic cost engine]
  E --> S[(Supabase reports)]
  E --> R[Public report page]
  R --> O[Dynamic Open Graph image]
  R --> F[Email capture]
  F --> D[(Supabase leads)]
  F --> M[Resend transactional email]
```

## Data flow
The visitor enters workload lines manually or describes them in plain English. The optional server-side intake endpoint sends a bounded prompt to an LLM and validates the JSON response with Zod. Invalid, timed-out or unavailable AI returns a clear error; the manual form remains usable. The user reviews the fields, then submits the lines to `/api/reports`. Zod validates input, the deterministic cost engine calculates estimates, and the report is saved. The public report page exposes workload, model and savings data only. Email/company information is collected separately after results are visible.

## Stack
Next.js + TypeScript was selected for server routes, metadata, report pages and a responsive React UI in one repo. Tailwind provides small composable styles. Supabase Postgres stores reports and leads. Resend delivers transactional email. Vitest tests deterministic math and schemas.

## Cost and latency bounds
AI intake has a 5,000-character maximum, 5 requests/IP/hour, a 12-second timeout, JSON-only response, a small output-token cap and a global in-memory cap of five calls/day. Configure provider-side project limits to enforce a hard $5/day ceiling; the application cap is a conservative request-count guard, not a durable distributed spend ledger. Manual entry and cost calculations do not call an LLM. Lead and report endpoints have per-IP limits.

## Scaling to 10,000 reports/day
Move rate limits to Upstash Redis or Cloudflare Durable Objects, enforce provider billing caps, add database indexes and retention policies, use a queue for email, cache catalog versions, instrument endpoint latency and error rates, and use Supabase connection pooling. Add idempotency keys, abuse scoring and a managed WAF. Replace the process-memory fallback with mandatory Postgres in production.
