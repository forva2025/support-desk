import {check,find,qty} from '../core/db.js'
function due(start,left,holidays){
 const d=new Date(start);d.setUTCSeconds(0,0)
 while(left){
  if(!holidays.some(x=>x.day===d.toISOString().slice(0,10))&&d.getUTCDay()%6&&d.getUTCHours()>=9&&d.getUTCHours()<17)left--
  d.setUTCMinutes(d.getUTCMinutes()+1)
 }
 return d.toISOString()
}
function audit(s,a,e,t){
 for(const r of s.clocks)if(r.status==='open'&&Date.parse(r.due)<t){r.status='missed';e('reporting','update',r)}
}
export default {seed:{clocks:[],holidays:[],policy:{priority:30,standard:240,revision:1}},actions:{
 holiday(s,a){
  check(/^\d{4}-\d\d-\d\d$/.test(a.day)&&Number.isFinite(Date.parse(a.day))&&new Date(a.day).toISOString().startsWith(a.day))
  check(!s.holidays.some(x=>x.day===a.day)&&s.holidays.length<100)
  s.holidays.push(a);s.policy.revision++
 },
 policy(s,a){
  check(qty(a.priority)<=480&&qty(a.standard)<=1440)
  s.policy={priority:+a.priority,standard:+a.standard,revision:s.policy.revision+1}
 },
 rebuild(s,a,e){e('reporting','replace',{facts:s.clocks})},
 start(s,a,e){const r={id:a.id,policy:s.policy.revision,due:due(a.opened,s.policy[a.tier],s.holidays),status:'open'};s.clocks.push(r);e('reporting','update',r)},
 stop(s,a,e){const r=find(s.clocks,a.id);if(!r.sent||Date.parse(a.sent)<Date.parse(r.sent)){r.sent=a.sent;r.status=Date.parse(a.sent)<=Date.parse(r.due)?'met':'missed';e('reporting','update',r)}},
 tick:audit,audit(s,a,e){audit(s,a,e,Date.parse(a.at))}
}}
