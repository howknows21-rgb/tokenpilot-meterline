export const PROVIDERS = ["OpenAI","Anthropic","Google","Mistral","DeepSeek","Groq"] as const;
export type Provider = typeof PROVIDERS[number];
export type Task = "chat"|"classification/extraction"|"summarisation"|"code generation"|"RAG/Q&A"|"agentic/multi-step";
export type Quality = "must stay frontier"|"good enough is fine"|"cheapest that works";
export type WorkloadLine = {
 id:string; name:string; provider:Provider; model:string; requests:number;
 inputTokens:number; outputTokens:number; task:Task; quality:Quality;
 repeatedPrefixPct:number; batchPct:number;
};
export type Report = {id:string; createdAt:string; lines:WorkloadLine[]; result:CostResult; publicTitle:string};
export type ModelPrice = {provider:Provider; model:string; input:number; output:number; tier:"frontier"|"strong"|"efficient"; cacheRead?:number; cacheWrite?:number; batchDiscount?:number; notes:string; url:string; checked:string};
export type ModelOption = {model:string; provider:Provider; monthly:number; tier:string; tradeoff:string};
export type LineResult = {line:WorkloadLine; currentMonthly:number; recommended:ModelPrice; recommendedMonthly:number; options:ModelOption[]; downgradeSaving:number; cacheSaving:number; batchSaving:number; routingSaving:number; committedSaving:number; optimizedMonthly:number; reason:string};
export type CostResult = {currentMonthly:number; optimizedMonthly:number; monthlySavings:number; annualSavings:number; savingsPct:number; lines:LineResult[]; levers:{downgrade:number; caching:number; batch:number; routing:number; committed:number};};
