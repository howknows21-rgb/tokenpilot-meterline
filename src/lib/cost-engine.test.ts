import {describe,it,expect} from "vitest";import {calculateCosts} from "./cost-engine";import {WorkloadLine} from "./types";
const base:WorkloadLine={id:"x",name:"test",provider:"OpenAI",model:"gpt-4.1",requests:100000,inputTokens:1000,outputTokens:200,task:"classification/extraction",quality:"cheapest that works",repeatedPrefixPct:50,batchPct:50};
describe("deterministic cost engine",()=>{
 it("calculates positive baseline spend",()=>expect(calculateCosts([base]).currentMonthly).toBeGreaterThan(0));
 it("never reports negative optimized spend",()=>expect(calculateCosts([{...base,requests:1}]).optimizedMonthly).toBeGreaterThanOrEqual(0));
 it("annual savings equals twelve months",()=>{const r=calculateCosts([base]);expect(r.annualSavings).toBeCloseTo(r.monthlySavings*12);});
 it("frontier requirement prevents small-model routing",()=>{const r=calculateCosts([{...base,quality:"must stay frontier"}]);expect(r.levers.routing).toBe(0);});
 it("caching is zero when no repeated prefix",()=>{const r=calculateCosts([{...base,repeatedPrefixPct:0}]);expect(r.levers.caching).toBe(0);});
 it("batch savings is zero when no traffic can wait",()=>{const r=calculateCosts([{...base,batchPct:0}]);expect(r.levers.batch).toBe(0);});
 it("levers are sequential and do not exceed baseline",()=>{const r=calculateCosts([base]);const total=Object.values(r.levers).reduce((a,b)=>a+b,0);expect(total).toBeLessThanOrEqual(r.currentMonthly+1e-8);expect(r.currentMonthly-total).toBeCloseTo(r.optimizedMonthly,6);});
 it("empty workload returns zero totals",()=>{const r=calculateCosts([]);expect(r.currentMonthly).toBe(0);expect(r.optimizedMonthly).toBe(0);});
});
