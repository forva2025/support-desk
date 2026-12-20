import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.cases.tickets
 const allowed=forms.some(f=>f[0]==="cases"&&f[1]==="resolveCase")
 return <article className="focus">
  <h2>Conversation history</h2>
  {!records.length&&<p>Open a ticket to begin a conversation.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.subject}</strong><div>{s.cases.messages.filter(m=>m.id===r.id).at(-1)?.body||"Awaiting a reply"}</div></div>
   {allowed&&(!r.resolution)&&<button onClick={()=>submit({to:'cases',op:'resolveCase',args:{id:r.id,resolution:"Resolved by operator"}})}>Resolve ticket</button>}
  </div>)}
 </article>
}
