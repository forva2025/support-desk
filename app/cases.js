import {check,find,qty} from '../core/db.js'
export default {seed:{tickets:[],messages:[]},actions:{
 resolveCase(s,a,e,t){
  const ticket=find(s.tickets,a.id)
  check(!ticket.resolution&&s.messages.some(x=>x.id===a.id&&x.visibility==='public'),'A public answer is required before resolution')
  ticket.resolution=a.resolution;ticket.closedAt=new Date(t).toISOString();ticket.version++
 },
 open(s,a,e){check(Number.isFinite(Date.parse(a.opened)));const row={...a,id:String(s.tickets.length+1),version:1};s.tickets.push(row);e('deadlines','start',row)},
 claim(s,a){const r=find(s.tickets,a.id);check(!r.agent&&+a.version===r.version,'Already claimed');r.agent=a.agent;r.version++},
 reply(s,a,e){const r=find(s.tickets,a.id);check(!r.resolution,'Closed ticket');check(Date.parse(a.sent)>=Date.parse(r.opened));s.messages.push(a);if(a.visibility==='public')e('deadlines','stop',a)}
},view:s=>({...s,messages:s.messages.filter(m=>m.visibility==='public')})}
