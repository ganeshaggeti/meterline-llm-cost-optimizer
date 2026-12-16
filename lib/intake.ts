import { IntakeSchema } from './types';
export const INTAKE_SYSTEM_PROMPT=`You convert a user's description of LLM API usage into structured workload lines. Return JSON only with shape {"lines":[{"id":"line-1","provider":"OpenAI|Anthropic|Google|Mistral|DeepSeek|Groq","modelId":"catalogue id","requestsPerMonth":number,"inputTokens":number,"outputTokens":number,"task":"chat|classification/extraction|summarisation|code generation|RAG/Q&A|agentic/multi-step","quality":"must stay frontier|good enough is fine|cheapest that works","repeatedPrefixShare":number 0..1,"batchableShare":number 0..1}]}. Infer cautiously. Never invent certainty: use conservative estimates and use conservative defaults for missing values. The UI user must review every extracted field before relying on the estimate. If a value is missing, use a reasonable explicit estimate. Max 20 lines.`;
export async function parseIntake(description:string){
 if(description.length>5000)throw new Error('Description must be 5,000 characters or fewer.');
 if(!process.env.OPENAI_API_KEY)throw new Error('AI intake is unavailable; use the manual workload form.');
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),8000);
 try{
  const res=await fetch('https://api.openai.com/v1/chat/completions',{
   method:'POST',signal:controller.signal,
   headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
   // Fixed low-cost model; output is bounded. The database reserves $0.50 per
   // request before this call, with at most ten reservations per UTC day.
   body:JSON.stringify({model:'gpt-4o-mini',temperature:0,max_tokens:1200,response_format:{type:'json_object'},messages:[{role:'system',content:INTAKE_SYSTEM_PROMPT},{role:'user',content:description}]})
  });
  if(!res.ok)throw new Error('AI intake request failed. Please use the manual form.');
  const data=await res.json();
  const parsed=JSON.parse(data.choices?.[0]?.message?.content||'{}');
  return IntakeSchema.parse(parsed);
 }finally{clearTimeout(timer);}
}
