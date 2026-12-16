import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createHash } from 'node:crypto';
import { parseIntake } from '@/lib/intake';
export const runtime='nodejs';

// Reserve at most $0.50 for one bounded gpt-4o-mini intake request.
// Ten reservations per UTC day cap application-authorized intake at $5/day.
const REQUEST_RESERVATION_MICROS=500_000;
const DAILY_BUDGET_MICROS=5_000_000;

export async function POST(req:Request){
 try{
  const raw=await req.text();
  if(raw.length>8_000)return NextResponse.json({error:'Request is too large.'},{status:413});
  const body=JSON.parse(raw);
  if(typeof body.description!=='string'||body.description.trim().length===0||body.description.length>5000)return NextResponse.json({error:'Description must contain 1–5,000 characters.'},{status:400});
  if(!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return NextResponse.json({error:'AI intake budget controls are not configured. Use manual entry.'},{status:503});
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
  const key=createHash('sha256').update('intake:'+ip).digest('hex');
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const {data:allowed,error}=await db.rpc('consume_api_limit',{p_key:key,p_limit:10,p_window_seconds:86_400});
  if(error)return NextResponse.json({error:'AI intake rate limiting is not configured. Use manual entry.'},{status:503});
  if(!allowed)return NextResponse.json({error:'Daily AI intake limit reached. Please use manual entry.'},{status:429});
  const {data:budgetReserved,error:budgetError}=await db.rpc('reserve_ai_daily_budget',{
   p_reservation_micros:REQUEST_RESERVATION_MICROS,
   p_daily_limit_micros:DAILY_BUDGET_MICROS
  });
  if(budgetError)return NextResponse.json({error:'AI intake budget protection is not configured. Use manual entry.'},{status:503});
  if(!budgetReserved)return NextResponse.json({error:'Daily AI budget reached. Please use manual entry.'},{status:429});
  return NextResponse.json(await parseIntake(body.description));
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Unable to parse workload. Use the manual form.'},{status:400});}
}
