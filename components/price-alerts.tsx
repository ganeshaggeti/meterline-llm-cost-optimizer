'use client';
import { useState } from 'react';
import { MODELS } from '@/lib/models';

export function PriceAlerts(){
 const [email,setEmail]=useState('');
 const [modelId,setModelId]=useState('gpt-4.1-mini');
 const [changePercent,setChangePercent]=useState(10);
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setMessage('');
  try{
   const response=await fetch('/api/price-alerts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,modelId,changePercent})});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||'Could not save alert');
   setMessage(data.message||'Alert saved.');
  }catch(error){setMessage(error instanceof Error?error.message:'Could not save alert.');}
  finally{setBusy(false);}
 }
 return <section className="panel" style={{padding:24,marginTop:22}}>
  <div className="eyebrow">04 / PRICE ALERTS</div><h2>Watch catalogue rate changes</h2>
  <p style={{color:'#65736c'}}>Receive an email when a Meterline catalogue rate changes by your selected threshold. This checks Meterline&apos;s published assumptions, not live provider price feeds.</p>
  <form onSubmit={submit}>
   <label>Email<input className="field" type="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
   <label>Model<select className="field" value={modelId} onChange={e=>setModelId(e.target.value)}>{MODELS.map(m=><option key={m.id} value={m.id}>{m.provider} — {m.name}</option>)}</select></label>
   <label>Notify on rate change<select className="field" value={changePercent} onChange={e=>setChangePercent(Number(e.target.value))}><option value={5}>5% or more</option><option value={10}>10% or more</option><option value={20}>20% or more</option><option value={30}>30% or more</option></select></label>
   <button className="btn" style={{marginTop:12}} disabled={busy}>{busy?'Saving…':'Create price alert'}</button>
  </form>
  {message&&<p role="status">{message}</p>}
 </section>;
}
