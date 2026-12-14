import {test} from 'node:test'
import assert from 'node:assert/strict'
import {floorPlan} from '../src/directory.js'
import {places} from '../src/places.js'
import {onSite,lift} from '../src/teaDeck.js'

// Use design pixels here. The pointer handler scales client coordinates
// into the same canvas for a phone and a desktop browser.
const canvas=new Proxy({
 measureText:label=>({width:[...label].length*41})
},{get:(obj,k)=>obj[k]??(()=>{})})
const plan=layer=>floorPlan(canvas,layer,{x:0,z:0,y:0},0,null)
test('The C4 map distinguishes the undercroft, light well and glass lift',()=>{
 const pick=plan(3)
 const at=([x,z])=>pick(610+4.86*(x-82),360+4.86*(z+25.7))
 assert.equal(at(onSite(4,-10)),'tea')
 assert.equal(at(onSite(...lift)),'lift')
 assert.equal(pick(858,573),'teaplan')
 assert.equal(pick(817,452),'lift')
 assert.equal(pick(367,575),'tea')
})
test('The two lower floors route to different named premises',()=>{
 const college=plan(1),residences=plan(2)
 assert.equal(college(388,603),'dining')
 assert.equal(college(608,373),'tims')
 assert.equal(college(1075,346),'harbor')
 assert.equal(college(1028,163),'police')
 assert.equal(college(157,280),'library')
 assert.equal(residences(871,213),'pool')
 for(const [,,id,[x,,z]] of places)if(['dining','library','harbor','tims'].includes(id)){
  assert.equal(college(610+(x+9)*12.45,360+(z+56)*12.45),id)
 }
})
test('The lift is in the right foreground when looking towards the sign',()=>{
 const [,,,,target]=places.find(p=>p[2]==='tea')
 const [x,,z]=places.find(p=>p[2]==='tea')[3]
 const [u,v]=onSite(...lift)
 const dx=target[0]-x,dz=target[2]-z
 const facing=(u-x)*dx+(v-z)*dz
 assert.ok(facing>0&&facing<dx*dx+dz*dz)
 assert.ok((u-x)*(-dz)+(v-z)*dx>0)
})
