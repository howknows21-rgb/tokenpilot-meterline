# Model quality tiers

Tiers are task-specific heuristics, not guarantees of equivalence. Validate on a representative evaluation set before migrating. Public sources establish model capabilities and benchmark context, but they do not prove that a model is suitable for a particular application.

| Task type | Frontier candidates | Strong candidates | Efficient candidates | Evidence / judgment |
|---|---|---|---|---|
| Chat | GPT-4.1, Claude Sonnet 4, Gemini 2.5 Pro | GPT-4.1 mini, Gemini 2.5 Flash, DeepSeek Chat | GPT-4.1 nano, Gemini Flash-Lite, Llama 8B | Provider model cards and public benchmark suites such as LMSYS Chatbot Arena; conversational quality is subjective. |
| Classification / extraction | GPT-4.1, Claude Sonnet 4 | GPT-4.1 mini, Gemini Flash, DeepSeek Chat | GPT-4.1 nano, Gemini Flash-Lite, Llama 8B | Structured output docs and model cards; exact schema accuracy requires task-specific evaluation. |
| Summarisation | GPT-4.1, Claude Sonnet 4, Gemini Pro | GPT-4.1 mini, Gemini Flash, Mistral Large | Gemini Flash-Lite, Ministral 8B, Llama 8B | Long-context documentation and public summarisation benchmarks; factuality trade-offs require review. |
| Code generation | GPT-4.1, Claude Sonnet 4, DeepSeek Reasoner | GPT-4.1 mini, Qwen QwQ 32B | No automatic efficient-tier recommendation | SWE-bench and HumanEval are useful but not substitutes for the user's test suite. |
| RAG / Q&A | GPT-4.1, Claude Sonnet 4, Gemini Pro | Gemini Flash, GPT-4.1 mini, DeepSeek Chat | Gemini Flash-Lite, Llama 8B | RAGAS and public model benchmarks; retrieval quality is separate from generation quality. |
| Agentic / multi-step | GPT-4.1, Claude Sonnet 4, DeepSeek Reasoner | Gemini Flash, GPT-4.1 mini, Qwen QwQ 32B | No automatic efficient-tier recommendation | Tool-use benchmarks such as BFCL and provider tool-calling docs; reliability is workload-specific. |

## Sources
- OpenAI model documentation: https://platform.openai.com/docs/models
- Anthropic models: https://docs.anthropic.com/en/docs/about-claude/models/overview
- Gemini models: https://ai.google.dev/gemini-api/docs/models
- Mistral models: https://docs.mistral.ai/getting-started/models/
- DeepSeek API docs: https://api-docs.deepseek.com/
- Groq model docs: https://console.groq.com/docs/models
- LMSYS Chatbot Arena: https://lmarena.ai/
- SWE-bench: https://www.swebench.com/
- Berkeley Function Calling Leaderboard: https://gorilla.cs.berkeley.edu/leaderboard.html

Judgment notes: quality tiers compress diverse models into a simple comparison. This is intentionally a discovery aid, not a promise that all models in one tier are interchangeable. Model routing is disabled for frontier-required requests.
