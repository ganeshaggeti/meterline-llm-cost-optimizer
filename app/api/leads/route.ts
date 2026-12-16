import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createHash } from 'node:crypto';
import { z } from 'zod';
const Schema=z.object({email:z.string().email().max(254),company:z.string().max(120).optional(),role:z.string().max(120).optional(),spendBand:z.enum(['under-1k','1k-5k','5k-20k','20k-plus','prefer-not-to-say']).optional()});
const MAX_BODY=4_000;
const LIMIT=5;
const WINDOW_SECONDS=86_400;
export async function POST(req:Request){
 if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return NextResponse.json({error:'Lead capture is not configured.'},{status:503});
 try{
  const raw=await req.text();
  if(raw.length>MAX_BODY)return NextResponse.json({error:'Request is too large.'},{status:413});
  const b=Schema.parse(JSON.parse(raw));
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
  const key=createHash('sha256').update(ip).digest('hex');
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const {data:allowed,error:limitError}=await db.rpc('consume_api_limit',{p_key:key,p_limit:LIMIT,p_window_seconds:WINDOW_SECONDS});
  if(limitError)return NextResponse.json({error:'Lead capture rate limiting is not configured.'},{status:503});
  if(!allowed)return NextResponse.json({error:'Please try later.'},{status:429});
  const {error}=await db.from('leads').insert({email:b.email,company:b.company||null,role:b.role||null,spend_band:b.spendBand||null});
  if(error)throw error;
  let emailStatus:'sent'|'not_configured'|'failed'='not_configured';
  let emailError:string|undefined;
  if(process.env.RESEND_API_KEY){
   try{
    const mail=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.LEAD_FROM_EMAIL||'Meterline <onboarding@resend.dev>',to:[b.email],subject:'Meterline cost review request received',text:'Thanks for your interest. We received your request.'})});
    const responseData=await mail.json().catch(()=>({}));
    emailStatus=mail.ok?'sent':'failed';
    if(!mail.ok)emailError=typeof responseData.message==='string'?responseData.message:`Resend returned HTTP ${mail.status}.`;
   }catch(e){emailStatus='failed';emailError=e instanceof Error?e.message:'Email delivery request failed.';}
  }
  return NextResponse.json({ok:true,emailStatus,...(emailError?{emailError}:{})});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Unable to submit request.'},{status:400});}
}