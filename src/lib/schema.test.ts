import {describe,it,expect} from "vitest";import {intakeSchema} from "./schema";
const good={lines:[{name:"support",provider:"OpenAI",model:"gpt-4.1",requests:1000,inputTokens:500,outputTokens:100,task:"chat",quality:"good enough is fine",repeatedPrefixPct:20,batchPct:10}]};
describe("AI output validation",()=>{
 it("accepts schema-valid structured output",()=>expect(intakeSchema.safeParse(good).success).toBe(true));
 it("rejects unsupported provider",()=>expect(intakeSchema.safeParse({...good,lines:[{...good.lines[0],provider:"Unknown"}]}).success).toBe(false));
 it("rejects malformed numeric values",()=>expect(intakeSchema.safeParse({...good,lines:[{...good.lines[0],requests:-4}]}).success).toBe(false));
});
