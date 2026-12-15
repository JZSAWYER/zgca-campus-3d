import {test} from 'node:test'
import assert from 'node:assert/strict'
import {dPoint} from '../src/dPlan.js'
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

test('D5 bridge, stalls and outdoor courtyard are distinct registered targets',()=>{
 const pick=plan(4)
 const target=([x,z])=>pick(610+(x+329)*6.45,360+(z+113)*6.45)
 const local=(x,z)=>target(dPoint(x,z))
 for(const id of ['d5hall','d5stage','d5gate','d5court','d5aisi']){
  const [x,,z]=places.find(place=>place[2]===id)[3]
  assert.equal(target([x,z]),id)
 }
 assert.equal(local(0,-4.8),'d5hall')
 assert.equal(local(0,-9),'d5stage')
 assert.equal(local(-3,10.2),'d5stage')
 assert.equal(local(-6.27,21.66),'d5gate')
 assert.equal(local(-58,1),'d5court')
 assert.equal(local(0,32),'d5')
 assert.equal(pick(187,633),'d5water')
 assert.equal(pick(736,655),'d5')
 assert.equal(pick(1191,19),undefined)
})
test('D5 floor labels fit the shared canvas and resolve to the intended destinations',()=>{
 const labels=[]
 const ctx=new Proxy({
  measureText:canvas.measureText,
  roundRect(x,y,w,h){labels.push([x,y,w,h])}
 },{get:(o,k)=>o[k]??(()=>{})})
 const pick=floorPlan(ctx,4,{x:-309.19,y:1.72,z:-102.12},.8,'d5hall')
 const ids=[]
 for(const [x,y,w,h] of labels){
  assert.ok(x>0&&y>0&&x+w<1220&&y+h<720)
  const id=pick(x+w*.5,y+h*.5)
  for(const sx of [.1,.9])for(const sy of [.1,.9])assert.equal(pick(x+w*sx,y+h*sy),id)
  ids.push(id)
 }
 assert.deepEqual(ids.sort(),['d5','d5aisi','d5court','d5gate','d5hall','d5stage','d5water'])
})
