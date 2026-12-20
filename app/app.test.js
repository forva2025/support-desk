import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
const ticket={tier:'priority',opened:'2027-01-08T16:45Z'}
test('weekend and delayed response correction',()=>{
 const {act,state}=lab(app);act('cases','open',ticket)
 assert.equal(state.deadlines.clocks[0].due,'2027-01-11T09:15:00.000Z')
 act('deadlines','audit',{at:'2027-01-11T10:00Z'})
 assert.equal(state.reporting.summary.missed,1)
 act('cases','reply',{id:'1',visibility:'public',sent:'2027-01-11T09:01Z'})
 assert.equal(state.reporting.summary.missed,0)
})
test('claim conflict and private note isolation',()=>{
 const {act,state}=lab(app);act('cases','open',ticket)
 const a={id:'1',version:'1',agent:'Sam'}
 act('cases','claim',a);assert.throws(()=>act('cases','claim',a))
 act('cases','reply',{id:'1',visibility:'internal',sent:ticket.opened})
 assert.equal(app.services.cases.view(state.cases).messages.length,0)
 assert.equal(state.deadlines.clocks[0].status,'open')
})

test('holiday and policy snapshot survive rebuild',()=>{
 const {act,state}=lab(app)
 act('deadlines','holiday',{day:'2027-01-11'})
 act('cases','open',ticket)
 act('deadlines','policy',{priority:60,standard:240})
 act('cases','open',ticket)
 act('deadlines','rebuild')
 assert.deepEqual(state.reporting.facts.map(x=>x.due),['2027-01-12T09:15:00.000Z','2027-01-12T09:45:00.000Z'])
})
