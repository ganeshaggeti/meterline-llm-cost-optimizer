import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { WorkloadLineSchema } from '@/lib/types';
import { calculate } from '@/lib/cost-engine';

const ReportRequestSchema=z.object({lines:z.array(WorkloadLineSchema).min(1).max(20)});
export async function POST(req:Request){
 if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return NextResponse.json({error:'Public report storage is not configured.'},{status:503});
 try{
  const raw=await req.text();
  if(raw.length>50_000)return NextResponse.json({error:'Report request is too large.'},{status:413});
  const parsed=ReportRequestSchema.parse(JSON.parse(raw));
  // Recompute on the server: never trust client-submitted savings or model recommendations.
  const results=calculate(parsed.lines);
  const payload={lines:parsed.lines,results};
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const id=crypto.randomUUID();
  const {error}=await db.from('public_reports').insert({id,payload});
  if(error)throw error;
  return NextResponse.json({url:`/report/${id}`},{headers:{'Cache-Control':'no-store'}});
 }catch(e){
  console.error('Public report creation failed:',e);
  const detail=e instanceof Error?e.message:
   e&&typeof e==='object'&&'message' in e&&typeof e.message==='string'?e.message:
   'Unexpected server error while creating the report.';
  const code=e&&typeof e==='object'&&'code' in e&&typeof e.code==='string'?e.code:undefined;
  return NextResponse.json({error:detail,...(code?{code}:{})},{status:400});
 }
}