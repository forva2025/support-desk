import React,{useState} from 'react'
function Dashboard({s,submit}){
const [filter,choose]=useState('All')
return <><h2>First response · {s.reporting.summary.missed} missed</h2><select aria-label="Filter deadlines" value={filter} onChange={e=>choose(e.target.value)}>{['All','open','met','missed'].map(x=><option key={x}>{x}</option>)}</select>
<div className="grid">{s.cases.tickets.map(t=>{const c=s.deadlines.clocks.find(x=>x.id===t.id)
if(filter!=='All'&&filter!==c?.status)return null
return <article key={t.id}><small>{c?.status||'Pending'} · {t.tier}</small><h3>#{t.id} {t.subject}</h3>{t.agent||'Unclaimed'} · Due {c?.due}
{!t.agent&&<button onClick={()=>submit({to:'cases',op:'claim',args:{id:t.id,agent:'Morgan',version:String(t.version)}})}>Claim as Morgan</button>}</article>})}</div></>
}

export default function View({s,submit}){return <><article><h2>Policy {s.deadlines.policy.revision} · working minutes</h2><p>Priority {s.deadlines.policy.priority} · Standard {s.deadlines.policy.standard} · {s.deadlines.holidays.length} closures</p><progress max={Math.max(1,s.reporting.facts.length)} value={s.reporting.facts.filter(r=>r.status==='met').length}/> on time</article><Dashboard s={s} submit={submit}/></>}
