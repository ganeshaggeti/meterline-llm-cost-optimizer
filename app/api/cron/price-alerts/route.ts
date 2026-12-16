import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { MODELS } from '@/lib/models';

export const runtime='nodejs';
export async function GET(req:Request){
 if(!process.env.CRON_SECRET||req.headers.get('authorization')!==`Bearer ${process.env.CRON_SECRET}`)return NextResponse.json({error:'Unauthorized'},{status:401});
 if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return NextResponse.json({error:'Database not configured'},{status:503});
 const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
 const {data:alerts,error}=await db.from('price_alerts').select('*').eq('active',true);
 if(error)return NextResponse.json({error:'Could not load alerts'},{status:500});
 let sent=0;
 for(const alert of alerts||[]){
  const model=MODELS.find(m=>m.id===alert.model_id);if(!model)continue;
  const inputChange=Math.abs(model.input-alert.baseline_input)/Math.max(alert.baseline_input,0.000001)*100;
  const outputChange=Math.abs(model.output-alert.baseline_output)/Math.max(alert.baseline_output,0.000001)*100;
  if(Math.max(inputChange,outputChange)<alert.change_percent)continue;
  if(!process.env.RESEND_API_KEY)continue;
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.LEAD_FROM_EMAIL||'Meterline <onboarding@resend.dev>',to:[alert.email],subject:`Meterline catalogue price change: ${model.name}`,text:`The Meterline catalogue rate for ${model.name} changed by at least ${alert.change_percent}% since your subscription. Current illustrative rates: input $${model.input} and output $${model.output} per 1M tokens. These are catalogue assumptions, not live provider quotes.`})});
  if(response.ok){await db.from('price_alerts').update({active:false,notified_at:new Date().toISOString()}).eq('id',alert.id);sent++;}
 }
 return NextResponse.json({checked:alerts?.length||0,notified:sent,note:'Compares the local Meterline catalogue only; does not query provider price feeds.'});
}
