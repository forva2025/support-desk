import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "cases.open": "operator",
 "cases.claim": "operator",
 "cases.reply": "operator",
 "deadlines.audit": "admin",
 "cases.resolveCase": "operator",
 "deadlines.holiday": "admin",
 "deadlines.policy": "admin",
 "deadlines.rebuild": "admin"
}
const cols={
 "cases": [
  "tickets",
  "messages"
 ],
 "deadlines": [
  "clocks",
  "holidays",
  "policy"
 ],
 "reporting": [
  "facts",
  "summary"
 ]
}
import {requireValue} from '../core/access.js'
const owners={reply:['tickets','createdBy'],resolveCase:['tickets','createdBy']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
 if(["open"].includes(cmd.op))cmd.args.createdBy=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 if(cmd.op==='claim'){
  const ticket=state.tickets?.find(t=>t.id===cmd.args.id)
  requireValue(ticket?.createdBy&&(!ticket.agent||ticket.agent===user.name),403,'Not claimable')
 }
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=!!owner&&record?.agent===user.name
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='cases'){data.tickets=data.tickets.filter(t=>t.createdBy===user.name||t.agent===user.name||!t.agent).map(t=>t.createdBy===user.name||t.agent===user.name?t:{id:t.id,version:t.version,tier:t.tier,subject:'Unclaimed ticket'});data.messages=data.messages.filter(m=>data.tickets.some(t=>t.id===m.id&&(t.agent===user.name||t.createdBy===user.name)))}
 return data
}

const sharedOperations=new Set([
 "cases.open",
 "cases.claim"
])
