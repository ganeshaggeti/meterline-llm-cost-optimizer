import type { Model } from './types';
// USD per 1M tokens. Verify against provider pricing pages before production use; checked 2026-12-16.
export const MODELS: Model[] = [
{id:'gpt-4.1',name:'GPT-4.1',provider:'OpenAI',tier:'frontier',input:2,output:8,cachedInput:.5,batchDiscount:.5,cacheSupported:true,tasks:['chat','code generation','RAG/Q&A','agentic/multi-step'],note:'Frontier general-purpose model'},
{id:'gpt-4.1-mini',name:'GPT-4.1 mini',provider:'OpenAI',tier:'mid',input:.4,output:1.6,cachedInput:.1,batchDiscount:.5,cacheSupported:true,tasks:['chat','classification/extraction','summarisation','code generation','RAG/Q&A'],note:'Lower-cost general-purpose option'},
{id:'gpt-4.1-nano',name:'GPT-4.1 nano',provider:'OpenAI',tier:'small',input:.1,output:.4,cachedInput:.025,batchDiscount:.5,cacheSupported:true,tasks:['classification/extraction','summarisation'],note:'Best for simple high-volume tasks'},
{id:'claude-sonnet',name:'Claude Sonnet',provider:'Anthropic',tier:'frontier',input:3,output:15,cachedInput:.3,batchDiscount:.5,cacheSupported:true,tasks:['chat','code generation','RAG/Q&A','agentic/multi-step'],note:'Strong reasoning and coding'},
{id:'claude-haiku',name:'Claude Haiku',provider:'Anthropic',tier:'mid',input:.8,output:4,cachedInput:.08,batchDiscount:.5,cacheSupported:true,tasks:['chat','classification/extraction','summarisation'],note:'Fast lower-cost model'},
{id:'gemini-pro',name:'Gemini Pro',provider:'Google',tier:'frontier',input:1.25,output:5,cachedInput:.3125,batchDiscount:.5,cacheSupported:true,tasks:['chat','code generation','RAG/Q&A'],note:'Frontier multimodal family estimate'},
{id:'gemini-flash',name:'Gemini Flash',provider:'Google',tier:'mid',input:.3,output:2.5,cachedInput:.075,batchDiscount:.5,cacheSupported:true,tasks:['chat','classification/extraction','summarisation','RAG/Q&A'],note:'Fast economical model'},
{id:'mistral-large',name:'Mistral Large',provider:'Mistral',tier:'frontier',input:2,output:6,cachedInput:2,batchDiscount:0,cacheSupported:false,tasks:['chat','code generation','RAG/Q&A'],note:'Frontier-tier comparison estimate'},
{id:'mistral-small',name:'Mistral Small',provider:'Mistral',tier:'mid',input:.2,output:.6,cachedInput:.2,batchDiscount:0,cacheSupported:false,tasks:['chat','classification/extraction','summarisation'],note:'Small efficient model'},
{id:'deepseek-chat',name:'DeepSeek Chat',provider:'DeepSeek',tier:'mid',input:.27,output:1.1,cachedInput:.07,batchDiscount:0,cacheSupported:true,tasks:['chat','classification/extraction','summarisation','code generation','RAG/Q&A'],note:'Cost-focused general model'},
{id:'deepseek-reasoner',name:'DeepSeek Reasoner',provider:'DeepSeek',tier:'frontier',input:.55,output:2.19,cachedInput:.14,batchDiscount:0,cacheSupported:true,tasks:['chat','code generation','agentic/multi-step'],note:'Reasoning-oriented option'},
{id:'llama-hosted',name:'Llama 3.3 70B (hosted)',provider:'Groq',tier:'mid',input:.59,output:.79,cachedInput:.59,batchDiscount:0,cacheSupported:false,tasks:['chat','classification/extraction','summarisation','code generation'],note:'Hosted open-weight comparison'}
];
export const modelById=(id:string)=>MODELS.find(m=>m.id===id)??MODELS[0];