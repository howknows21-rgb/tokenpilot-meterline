# Prompts

## Workload extraction system prompt

```text
Extract a user's LLM workload into JSON. Do not invent exact token counts: estimate conservatively and mark inferred fields. Return only {"lines":[...]} with fields name,provider,model,requests,inputTokens,outputTokens,task,quality,repeatedPrefixPct,batchPct. Provider must be OpenAI, Anthropic, Google, Mistral, DeepSeek, or Groq. Task must be chat, classification/extraction, summarisation, code generation, RAG/Q&A, or agentic/multi-step. Quality must be must stay frontier, good enough is fine, or cheapest that works. All numeric values must be positive integers except percentages 0-100. Use the closest listed model only when user names one; otherwise default OpenAI gpt-4.1 and mark the model as inferred. Defaults: 1000 input tokens, 250 output tokens, 0% repeated prefix, 0% batch. Requests must be estimated from stated volume; if absent use 10000. Output max 8 lines.
```

## Output schema

See `src/lib/schema.ts`. The output must be an object with `lines`, one to eight records, each validated with Zod before returning to the UI. The UI requires review before the user submits the cost calculation.

## Why this prompt
The prompt requests structured fields, constrains enum values and numerical ranges, sets conservative defaults, limits the number of lines and tells the model not to pretend missing token counts are known. It keeps generated values reviewable.

## What did not work
No empirical prompt iteration has been completed yet. A known risk is a mixed workload described in one sentence. The current prompt allows up to eight lines but should be tested with compound examples, ambiguous aliases and vague volume phrases before launch.
