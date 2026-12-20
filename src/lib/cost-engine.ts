import { WorkloadLine, CostResult, LineResult, ModelOption, ModelPrice } from "./types";
import { CATALOG, getPrice, allowedTier, tierRank } from "./catalog";
const money=(n:number)=>Math.max(0,n);
function rawCost(p:ModelPrice, input:number, output:number, requests:number) {
 return requests*(input*p.input+output*p.output)/1_000_000;
}
function calculateLine(line:WorkloadLine):LineResult {
 const current=getPrice(line.provider,line.model);
 const input=line.inputTokens, output=line.outputTokens, req=line.requests;
 const currentMonthly=rawCost(current,input,output,req);
 const minTier=allowedTier(line.task,line.quality);
 const candidates=CATALOG.filter(p=>tierRank(p.tier)>=minTier && p.model!==current.model)
   .sort((a,b)=>rawCost(a,input,output,req)-rawCost(b,input,output,req));
 const recommended=candidates[0] && rawCost(candidates[0],input,output,req)<currentMonthly?candidates[0]:current;
 const base=rawCost(recommended,input,output,req);
 // Apply levers only to the chosen model. Cache only repeated input prefix; batch only remaining uncached traffic.
 const cacheRate=recommended.cacheRead!==undefined?recommended.cacheRead:recommended.input;
 const prefixTokens=input*line.repeatedPrefixPct/100;
 const cacheSaving=recommended.cacheRead!==undefined ? req*prefixTokens*(recommended.input-cacheRate)/1_000_000 : 0;
 const afterCache=money(base-cacheSaving);
 const batchRate=recommended.batchDiscount??0;
 const batchSaving=afterCache*(line.batchPct/100)*batchRate;
 const afterBatch=money(afterCache-batchSaving);
 // Route 30% of easy traffic to a cheapest efficient model. Exclude frontier-required workloads.
 const easy= line.quality==="must stay frontier" ? 0 : (line.task==="classification/extraction"||line.task==="summarisation"?0.30:0.15);
 const small=CATALOG.filter(p=>p.tier==="efficient").sort((a,b)=>rawCost(a,input,output,req)-rawCost(b,input,output,req))[0];
 const routingSaving=small && base>0 ? afterBatch*easy*Math.max(0,1-rawCost(small,input,output,req)/Math.max(base,.000001)) : 0;
 const afterRouting=money(afterBatch-routingSaving);
 const committedSaving=afterRouting*.20;
 const optimizedMonthly=money(afterRouting-committedSaving);
 const options:ModelOption[]=[current,...candidates].slice(0,3).map(p=>({model:p.model,provider:p.provider,monthly:rawCost(p,input,output,req),tier:p.tier,tradeoff:p.model===current.model?"No migration; baseline quality.":p.tier==="efficient"?"Lowest cost; validate edge cases and regressions.":"Lower cost with a capability trade-off; evaluate on your test set."}));
 const downgradeSaving=Math.max(0,currentMonthly-base);
 const reason=recommended.model===current.model?"No cheaper candidate in the current tier policy beats this model.":`${recommended.model} is the lowest estimated-cost candidate in the allowed quality tier; validate it on representative examples before switching.`;
 return {line,currentMonthly,recommended,recommendedMonthly:base,options,downgradeSaving,cacheSaving,batchSaving,routingSaving,committedSaving,optimizedMonthly,reason};
}
export function calculateCosts(lines:WorkloadLine[]):CostResult {
 const results=lines.map(calculateLine);
 const sum=(k:keyof Pick<LineResult,"currentMonthly"|"optimizedMonthly"|"downgradeSaving"|"cacheSaving"|"batchSaving"|"routingSaving"|"committedSaving">)=>results.reduce((s,x)=>s+x[k],0);
 const currentMonthly=sum("currentMonthly"),optimizedMonthly=sum("optimizedMonthly");
 const levers={downgrade:sum("downgradeSaving"),caching:sum("cacheSaving"),batch:sum("batchSaving"),routing:sum("routingSaving"),committed:sum("committedSaving")};
 return {currentMonthly,optimizedMonthly,monthlySavings:Math.max(0,currentMonthly-optimizedMonthly),annualSavings:Math.max(0,currentMonthly-optimizedMonthly)*12,savingsPct:currentMonthly?Math.max(0,(currentMonthly-optimizedMonthly)/currentMonthly*100):0,lines:results,levers};
}
