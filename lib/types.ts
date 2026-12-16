import { z } from 'zod';
export const providers=['OpenAI','Anthropic','Google','Mistral','DeepSeek','Groq'] as const;
export const tasks=['chat','classification/extraction','summarisation','code generation','RAG/Q&A','agentic/multi-step'] as const;
export const qualities=['must stay frontier','good enough is fine','cheapest that works'] as const;
export const WorkloadLineSchema=z.object({id:z.string(),provider:z.enum(providers),modelId:z.string(),requestsPerMonth:z.number().int().positive().max(100_000_000),inputTokens:z.number().int().nonnegative().max(2_000_000),outputTokens:z.number().int().nonnegative().max(2_000_000),task:z.enum(tasks),quality:z.enum(qualities),repeatedPrefixShare:z.number().min(0).max(1),batchableShare:z.number().min(0).max(1)});
export const IntakeSchema=z.object({lines:z.array(WorkloadLineSchema).min(1).max(20)});
export type WorkloadLine=z.infer<typeof WorkloadLineSchema>;
export type Provider=typeof providers[number];
export type Model={id:string;name:string;provider:Provider;tier:'frontier'|'mid'|'small';input:number;output:number;cachedInput:number;batchDiscount:number;cacheSupported:boolean;tasks:readonly string[];note:string};