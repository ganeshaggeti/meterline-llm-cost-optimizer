import { MODELS, modelById } from './models';
import type { WorkloadLine } from './types';

export type LineResult = {
  id: string;
  currentModel: string;
  recommendedModel: string;
  current: number;
  optimized: number;
  savings: number;
  reason: string;
  qualityWarning: string | null;
  options: { name: string; monthly: number }[];
  routing: { strategy: 'single-model' | 'split'; smallModel: string | null; smallShare: number; monthly: number };
};

const cost = (line: WorkloadLine, model: typeof MODELS[number], useBatch: boolean, useCache: boolean) => {
  const input = line.requestsPerMonth * line.inputTokens / 1_000_000;
  const output = line.requestsPerMonth * line.outputTokens / 1_000_000;
  const cacheShare = useCache && model.cacheSupported ? line.repeatedPrefixShare : 0;
  const batchShare = useBatch ? line.batchableShare : 0;
  // Batch and cache are disjoint request shares; cache applies only outside batch.
  const normalShare = 1 - batchShare;
  const regularInput = input * normalShare * (1 - cacheShare) * model.input;
  const cachedInput = input * normalShare * cacheShare * model.cachedInput;
  const regularOutput = output * normalShare * model.output;
  const batchCost = (input * batchShare * model.input + output * batchShare * model.output) * (1 - model.batchDiscount);
  return regularInput + cachedInput + regularOutput + batchCost;
};

function candidates(line: WorkloadLine) {
  const current = modelById(line.modelId);
  const allowed = MODELS.filter(model => model.tasks.includes(line.task));
  const eligible = allowed.filter(model =>
    line.quality === 'must stay frontier'
      ? model.tier === 'frontier'
      : line.quality === 'good enough is fine'
        ? model.tier !== 'small'
        : true
  );
  return { current, eligible };
}

export function calculate(lines: WorkloadLine[]) {
  let modelRoutingSavings = 0;
  let cacheSavings = 0;
  let batchSavings = 0;
  const results: LineResult[] = lines.map(line => {
    const { current, eligible } = candidates(line);
    // Baseline deliberately excludes cache and batch so the levers are measured
    // against a consistent no-optimization reference scenario.
    const currentCost = cost(line, current, false, false);
    const ranked = eligible
      .map(model => ({ model, monthly: cost(line, model, true, true) }))
      .sort((a, b) => a.monthly - b.monthly);
    // Keep the single-model recommendation separate from a comparable split
    // scenario. The split estimate is shown as an alternative, not silently
    // substituted for the selected recommendation.
    const cheapest = ranked[0];
    const best = cheapest && cheapest.monthly < currentCost
      ? cheapest
      : { model: current, monthly: currentCost };
    const splitCandidate = line.quality === 'cheapest that works'
      ? eligible.filter(model => model.tier === 'small' && model.id !== current.id)
          .map(model => ({ model, monthly:
            cost({ ...line, requestsPerMonth: Math.floor(line.requestsPerMonth / 2) }, model, true, true) +
            cost({ ...line, requestsPerMonth: line.requestsPerMonth - Math.floor(line.requestsPerMonth / 2) }, current, true, true)
          }))
          .sort((a, b) => a.monthly - b.monthly)[0]
      : undefined;
    const routing = splitCandidate
      ? { strategy: 'split' as const, smallModel: splitCandidate.model.name, smallShare: 0.5, monthly: splitCandidate.monthly }
      : { strategy: 'single-model' as const, smallModel: null, smallShare: 0, monthly: best.monthly };
    const savings = Math.max(0, currentCost - best.monthly);
    // Each chart bar is an independent what-if against the current baseline,
    // not an additive allocation of the combined recommendation's savings.
    const bestModelWithoutLevers = cost(line, best.model, false, false);
    const currentWithCache = cost(line, current, false, true);
    const currentWithBatch = cost(line, current, true, false);
    const modelSaving = Math.max(0, currentCost - bestModelWithoutLevers);
    const cacheSaving = Math.max(0, currentCost - currentWithCache);
    const batchSaving = Math.max(0, currentCost - currentWithBatch);
    modelRoutingSavings += modelSaving;
    cacheSavings += cacheSaving;
    batchSavings += batchSaving;
    const reason = !eligible.length
      ? 'No catalogue model matches this task and quality requirement. Keeping the selected model; review provider options manually.'
      : best.model.id === current.id && savings > 0
        ? 'Keep the selected model. The modeled reduction comes from the cache or batch opportunity shares, not from switching models.'
        : best.model.id === current.id
          ? 'No cheaper eligible model or cache/batch reduction was found. Keep the selected model; no savings are assumed.'
          : `Route this workload to ${best.model.name}; it matches the selected task and quality tier in this heuristic catalogue.`;
    const currentMeetsSelection = eligible.some(model => model.id === current.id);
    const crossesProvider = best.model.provider !== current.provider;
    const downgradesTier =
      (best.model.tier === 'small' && current.tier !== 'small') ||
      (best.model.tier === 'mid' && current.tier === 'frontier');
    const qualityWarning = !currentMeetsSelection
      ? `The selected ${current.name} model does not match the chosen task/quality filter in this catalogue. Confirm the requirement and validate quality before relying on this estimate.`
      : best.model.id !== current.id && (crossesProvider || downgradesTier)
        ? `This recommendation changes provider or model tier (${current.tier} → ${best.model.tier}). Similar quality is not verified; benchmark representative prompts and review latency, reliability and safety before switching.`
        : null;
    return {
      id: line.id,
      currentModel: current.name,
      recommendedModel: best.model.name,
      current: currentCost,
      optimized: best.monthly,
      savings,
      reason,
      qualityWarning,
      options: ranked.slice(0, 3).map(item => ({ name: item.model.name, monthly: item.monthly })),
      routing
    };
  });

  const current = results.reduce((sum, result) => sum + result.current, 0);
  const optimized = results.reduce((sum, result) => sum + result.optimized, 0);
  // The 20% committed-capacity figure is a separate what-if scenario, not
  // guaranteed savings. It must not inflate the core optimization result.
  const withMeterline = optimized > 0 ? optimized * 0.8 : 0;
  const savings = Math.max(0, current - optimized);
  const savingsWithMeterline = Math.max(0, current - withMeterline);
  return {
    current,
    optimized,
    withMeterline,
    savings,
    annualSavings: savings * 12,
    savingsWithMeterline,
    annualSavingsWithMeterline: savingsWithMeterline * 12,
    lines: results,
    levers: {
      modelRouting: modelRoutingSavings,
      cache: cacheSavings,
      batch: batchSavings,
      committedCapacity: Math.max(0, optimized - withMeterline)
    }
  };
}
