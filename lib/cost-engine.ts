import { MODELS, modelById } from './models';
import type { WorkloadLine } from './types';
export type LineResult={id:string;currentModel:string;recommendedModel:string;current:number;optimized:number;savings:number;reason:string;qualityWarning:string|null;options:{name:string;monthly:number}[]};
const cost=(line:WorkloadLine,model:typeof MODELS[number],useBatch:boolean,useCache:boolean)=>{
 const input=line.requestsPerMonth*line.inputTokens/1_000_000;
 const output=line.requestsPerMonth*line.outputTokens/1_000_000;
 const cacheShare=useCache&&model.cacheSupported?line.repeatedPrefixShare:0;
 const batchShare=useBatch?line.batchableShare:0;
 // Batch and cache are disjoint request shares; cache applies only outside batch.
 const normalShare=1-batchShare;
 const regularInput=input*normalShare*(1-cacheShare)*model.input;
 const cachedInput=input*normalShare*cacheShare*model.cachedInput;
 const regularOutput=output*normalShare*model.output;
 const batchCost=(input*batchShare*model.input+output*batchShare*model.output)*(1-model.batchDiscount);
 return regularInput+cachedInput+regularOutput+batchCost;
};
function candidates(line:WorkloadLine){
 const current=modelById(line.modelId);
 const allowed=MODELS.filter(m=>m.tasks.includes(line.task));
 const eligible=allowed.filter(m=>line.quality==='must stay frontier'?m.tier==='frontier':line.quality==='good enough is fine'?m.tier!=='small':true);
 return {current,eligible};
}
export function calculate(lines:WorkloadLine[]){
 const results:LineResult[]=lines.map(line=>{
  const {current,eligible}=candidates(line);
  const currentCost=cost(line,current,false,false);
  const ranked=eligible.map(m=>({model:m,monthly:cost(line,m,true,true)})).sort((a,b)=>a.monthly-b.monthly);
  const cheapest=ranked[0];
  // Only label a scenario as optimized when it does not increase spend.
  // If no eligible alternative is cheaper, retain the baseline rather than
  // reporting a more expensive quality-tier upgrade as a saving.
  const best=cheapest&&cheapest.monthly<currentCost
   ? cheapest
   : {model:current,monthly:currentCost};
  const savings=Math.max(0,currentCost-best.monthly);
  const reason=!eligible.length
   ? 'No catalogue model matches this task and quality requirement. Keeping the selected model; review provider options manually.'
   : best.model.id===current.id
    ? 'No cheaper eligible model was found. Keep the selected model; no model-routing savings are assumed.'
    : `Route this workload to ${best.model.name}; it matches the selected task and quality tier in this heuristic catalogue.`;
  const currentMeetsSelection=eligible.some(m=>m.id===current.id);
  const crossesProvider=best.model.provider!==current.provider;
  const downgradesTier=best.model.tier==='small'&&current.tier!=='small'||best.model.tier==='mid'&&current.tier==='frontier';
  const qualityWarning=!currentMeetsSelection
   ? `The selected ${current.name} model does not match the chosen task/quality filter in this catalogue. Confirm the requirement and validate quality before relying on this estimate.`
   : best.model.id!==current.id&&(crossesProvider||downgradesTier)
    ? `This recommendation changes provider or model tier (${current.tier} → ${best.model.tier}). Similar quality is not verified; benchmark representative prompts and review latency, reliability and safety before switching.`
    : null;
  return {id:line.id,currentModel:current.name,recommendedModel:best.model.name,current:currentCost,optimized:best.monthly,savings,reason,qualityWarning,options:ranked.slice(0,3).map(x=>({name:x.model.name,monthly:x.monthly}))};
 });
 const current=results.reduce((s,r)=>s+r.current,0),optimized=results.reduce((s,r)=>s+r.optimized,0);
 const capacityEligible=optimized>0?optimized*.8:0;
 return {current,optimized,withMeterline:capacityEligible,savings:Math.max(0,current-capacityEligible),annualSavings:Math.max(0,current-capacityEligible)*12,lines:results,levers:{modelAndRouting:Math.max(0,current-optimized),committedCapacity:Math.max(0,optimized-capacityEligible)}};
}