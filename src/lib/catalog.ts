import { ModelPrice, Provider, Task } from "./types";
// Prices are USD per 1M tokens. Verify PRICING_SOURCES.md before production use.
export const CATALOG: ModelPrice[] = [
 {provider:"OpenAI",model:"gpt-4.1",input:2,output:8,tier:"frontier",cacheRead:0.5,batchDiscount:.5,notes:"Strong general-purpose frontier quality.",url:"https://openai.com/api/pricing/",checked:"2026-12-20"},
 {provider:"OpenAI",model:"gpt-4.1-mini",input:.4,output:1.6,tier:"strong",cacheRead:.1,batchDiscount:.5,notes:"Lower-cost model for many production tasks.",url:"https://openai.com/api/pricing/",checked:"2026-12-20"},
 {provider:"OpenAI",model:"gpt-4.1-nano",input:.1,output:.4,tier:"efficient",cacheRead:.025,batchDiscount:.5,notes:"Small model for simple extraction and classification.",url:"https://openai.com/api/pricing/",checked:"2026-12-20"},
 {provider:"Anthropic",model:"claude-sonnet-4",input:3,output:15,tier:"frontier",cacheRead:.3,cacheWrite:3.75,batchDiscount:.5,notes:"High capability across complex tasks.",url:"https://www.anthropic.com/pricing#api",checked:"2026-12-20"},
 {provider:"Anthropic",model:"claude-3-5-haiku-latest",input:.8,output:4,tier:"efficient",cacheRead:.08,cacheWrite:1,batchDiscount:.5,notes:"Fast, lower-cost option; verify current alias.",url:"https://www.anthropic.com/pricing#api",checked:"2026-12-20"},
 {provider:"Anthropic",model:"claude-3-7-sonnet-latest",input:3,output:15,tier:"strong",cacheRead:.3,cacheWrite:3.75,batchDiscount:.5,notes:"Reasoning-capable mid/high tier.",url:"https://www.anthropic.com/pricing#api",checked:"2026-12-20"},
 {provider:"Google",model:"gemini-2.5-pro",input:1.25,output:10,tier:"frontier",cacheRead:.125,batchDiscount:.5,notes:"Long-context reasoning model; tier depends on token band.",url:"https://ai.google.dev/gemini-api/docs/pricing",checked:"2026-12-20"},
 {provider:"Google",model:"gemini-2.5-flash",input:.3,output:2.5,tier:"strong",cacheRead:.03,batchDiscount:.5,notes:"Balanced speed and cost.",url:"https://ai.google.dev/gemini-api/docs/pricing",checked:"2026-12-20"},
 {provider:"Google",model:"gemini-2.5-flash-lite",input:.1,output:.4,tier:"efficient",cacheRead:.01,batchDiscount:.5,notes:"Low-cost high-throughput tasks.",url:"https://ai.google.dev/gemini-api/docs/pricing",checked:"2026-12-20"},
 {provider:"Mistral",model:"mistral-large-latest",input:2,output:6,tier:"frontier",batchDiscount:.5,notes:"Flagship Mistral model.",url:"https://mistral.ai/pricing",checked:"2026-12-20"},
 {provider:"Mistral",model:"mistral-medium-latest",input:2.7,output:8.1,tier:"strong",batchDiscount:.5,notes:"Mid-tier listing; verify model availability.",url:"https://mistral.ai/pricing",checked:"2026-12-20"},
 {provider:"Mistral",model:"ministral-8b-latest",input:.1,output:.1,tier:"efficient",batchDiscount:.5,notes:"Small efficient model.",url:"https://mistral.ai/pricing",checked:"2026-12-20"},
 {provider:"DeepSeek",model:"deepseek-reasoner",input:.55,output:2.19,tier:"frontier",cacheRead:.14,batchDiscount:.5,notes:"Reasoning model; pricing may vary by cache state.",url:"https://api-docs.deepseek.com/quick_start/pricing",checked:"2026-12-20"},
 {provider:"DeepSeek",model:"deepseek-chat",input:.27,output:1.1,tier:"strong",cacheRead:.07,batchDiscount:.5,notes:"General chat model.",url:"https://api-docs.deepseek.com/quick_start/pricing",checked:"2026-12-20"},
 {provider:"DeepSeek",model:"deepseek-chat",input:.27,output:1.1,tier:"efficient",cacheRead:.07,batchDiscount:.5,notes:"Efficient tier proxy uses same published model price; no distinct small model asserted.",url:"https://api-docs.deepseek.com/quick_start/pricing",checked:"2026-12-20"},
 {provider:"Groq",model:"llama-3.3-70b-versatile",input:.59,output:.79,tier:"frontier",notes:"Hosted open-weight Llama; task quality must be evaluated.",url:"https://groq.com/pricing/",checked:"2026-12-20"},
 {provider:"Groq",model:"llama-3.1-8b-instant",input:.05,output:.08,tier:"efficient",notes:"Hosted open-weight small model.",url:"https://groq.com/pricing/",checked:"2026-12-20"},
 {provider:"Groq",model:"qwen-qwq-32b",input:.29,output:.39,tier:"strong",notes:"Hosted open-weight reasoning model.",url:"https://groq.com/pricing/",checked:"2026-12-20"}
];
export const defaultModel = (provider:Provider) => CATALOG.find(x=>x.provider===provider && x.tier==="frontier")?.model ?? CATALOG[0].model;
export const getPrice = (provider:Provider,model:string) => CATALOG.find(x=>x.provider===provider && x.model===model) ?? CATALOG.find(x=>x.model===model) ?? CATALOG[0];
export const tierRank = (t:string) => t==="frontier"?3:t==="strong"?2:1;
export function allowedTier(task:Task, quality:string):number {
 if(quality==="must stay frontier") return 3;
 if(quality==="good enough is fine") return task==="agentic/multi-step"||task==="code generation"?2:1;
 return task==="agentic/multi-step"||task==="code generation"?2:1;
}
