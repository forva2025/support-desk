import {check,find,qty} from '../core/db.js'
export default {seed:{facts:[],summary:{missed:0}},actions:{
 replace(s,a){s.facts=a.facts;s.summary.missed=s.facts.filter(x=>x.status==='missed').length},
 update(s,a){s.facts=s.facts.filter(r=>r.id!==a.id).concat(a);s.summary.missed=s.facts.filter(r=>r.status==='missed').length}
}}
