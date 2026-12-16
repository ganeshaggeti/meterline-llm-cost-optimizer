import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { createHash } from 'node:crypto';
import { modelById } from '@/lib/models';
import { modelIds } from '@/lib/types';

const Schema=z.object({email:z.string().email().max(254),modelId:z.enum(modelIds),changePercent:z.number().min(1).max(90)});
export async function POST(req:Request){
 try{
  const raw=await req.text();if(raw.length>2000)return NextResponse.json({error:'Request too large.'},{status:413});
  const input=Schema.parse(JSON.parse(raw));
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return NextResponse.json({error:'Price alerts are not configured on this deployment.'},{status:503});
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
  const key=createHash('sha256').update('price-alert:'+ip).digest('hex');
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const {data:allowed,error:limitError}=await db.rpc('consume_api_limit',{p_key:key,p_limit:5,p_window_seconds:86_400});
  if(limitError)return NextResponse.json({error:'Price alert rate limiting is not configured.'},{status:503});
  if(!allowed)return NextResponse.json({error:'Daily price alert limit reached.'},{status:429});
  const model=modelById(input.modelId);
  const {error}=await db.from('price_alerts').insert({email:input.email,model_id:model.id,baseline_input:model.input,baseline_output:model.output,change_percent:input.changePercent});
  if(error)throw error;
  return NextResponse.json({ok:true,message:'Alert saved. Checks run daily against Meterline catalogue updates; provider prices are not fetched live.'});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Unable to save alert.'},{status:400});}
}
