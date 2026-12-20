import { z } from "zod";
export const lineSchema=z.object({
 name:z.string().min(1).max(80),provider:z.enum(["OpenAI","Anthropic","Google","Mistral","DeepSeek","Groq"]),
 model:z.string().min(1).max(100),requests:z.number().int().min(1).max(100_000_000),
 inputTokens:z.number().int().min(1).max(2_000_000),outputTokens:z.number().int().min(1).max(2_000_000),
 task:z.enum(["chat","classification/extraction","summarisation","code generation","RAG/Q&A","agentic/multi-step"]),
 quality:z.enum(["must stay frontier","good enough is fine","cheapest that works"]),
 repeatedPrefixPct:z.number().min(0).max(100),batchPct:z.number().min(0).max(100)
});
export const intakeSchema=z.object({lines:z.array(lineSchema).min(1).max(8)});
export type IntakeOutput=z.infer<typeof intakeSchema>;
export const leadSchema=z.object({email:z.string().email().max(254),company:z.string().max(120).optional().default(""),role:z.string().max(100).optional().default(""),spendBand:z.string().max(50).optional().default(""),reportId:z.string().min(8).max(80)});
