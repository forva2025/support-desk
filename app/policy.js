import {requireValue} from '../core/access.js'
const owners={reply:['tickets','createdBy'],resolveCase:['tickets','createdBy']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
 if(["open"].includes(cmd.op))cmd.args.createdBy=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 if(!user||user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule)return
 const [collection,field]=rule
 const record=state[collection].find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=record?.agent===user.name
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='cases'){data.tickets=data.tickets.filter(t=>t.createdBy===user.name||t.agent===user.name||!t.agent).map(t=>t.createdBy===user.name||t.agent===user.name?t:{id:t.id,version:t.version,tier:t.tier,subject:'Unclaimed ticket'});data.messages=data.messages.filter(m=>data.tickets.some(t=>t.id===m.id&&(t.agent===user.name||t.createdBy===user.name)))}
 return data
}
