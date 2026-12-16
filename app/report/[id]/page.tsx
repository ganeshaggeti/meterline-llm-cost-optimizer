import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {createClient} from '@supabase/supabase-js';
import type {WorkloadLine} from '@/lib/types';

export const dynamic='force-dynamic';
const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
type PublicReport={lines:WorkloadLine[];results:{current:number;optimized:number;withMeterline:number;annualSavings:number;lines:{id:string;currentModel:string;recommendedModel:string;current:number;optimized:number;reason:string}[]}};

async function getPublicReport(id:string):Promise<PublicReport|null>{
  if(!/^[0-9a-f-]{36}$/i.test(id)||!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)return null;
  const db=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
  const {data,error}=await db.from('public_reports').select('payload').eq('id',id).maybeSingle();
  if(error||!data?.payload)return null;
  return data.payload as PublicReport;
}

export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
  const {id}=await params;
  const report=await getPublicReport(id);
  if(!report)return {title:'Shared LLM cost report | Meterline'};
  const base=new URL(process.env.NEXT_PUBLIC_APP_URL||'https://meterline-llm-cost-optimizer-lilac.vercel.app');
  const title='LLM workload cost estimate | Meterline';
  const description=`Illustrative estimate: ${money(report.results.annualSavings)} potential annual savings across this LLM workload.`;
  const image=new URL(`/api/og?savings=${Math.max(0,Math.round(report.results.annualSavings))}`,base).toString();
  return {
    metadataBase:base,
    title,
    description,
    openGraph:{title,description,type:'website',url:new URL(`/report/${id}`,base).toString(),images:[{url:image,width:1200,height:630,alt:'Meterline annual LLM savings estimate'}]},
    twitter:{card:'summary_large_image',title,description,images:[image]}
  };
}

export default async function ReportPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  const p=await getPublicReport(id);
  if(!p)notFound();
  return <main className="shell" style={{paddingTop:48,paddingBottom:80}}>
    <div className="eyebrow">METERLINE / SHARED COST REPORT</div>
    <h1 style={{fontSize:48}}>LLM workload cost estimate</h1>
    <p>Public report. Personal information is not included.</p>
    <section className="panel" style={{padding:24,marginTop:24,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16}}>
      {([['Current monthly',p.results.current],['Optimized monthly',p.results.optimized],['With committed capacity',p.results.withMeterline],['Potential annual savings',p.results.annualSavings]] as [string,number][]).map(([k,v])=><div key={k}><div className="eyebrow">{k}</div><div className="mono" style={{fontSize:26,marginTop:8}}>{money(v)}</div></div>)}
    </section>
    <section className="panel" style={{padding:24,marginTop:20}}>
      <h2>Workload breakdown</h2>
      {p.results.lines.map((l,i)=><div key={l.id} style={{borderTop:'1px solid #e8ece9',padding:'16px 0'}}>
        <strong>Workload {i+1}: {l.currentModel} → {l.recommendedModel}</strong>
        <p>{l.reason}</p>
        <div className="mono">{money(l.current)} → {money(l.optimized)} / month</div>
      </div>)}
    </section>
    <p style={{fontSize:13,color:'#68766e',marginTop:20}}>Illustrative estimate, not a quote. Verify current provider pricing and model quality before making changes.</p>
  </main>;
}
