import {test} from 'node:test'
import assert from 'node:assert/strict'
import {floorPlan} from '../src/directory.js'
import {places} from '../src/places.js'
import {onSite,lift} from '../src/teaDeck.js'

const canvas=new Proxy({
 measureText:label=>({width:[...label].length*41})
},{get:(obj,k)=>obj[k]??(()=>{})})
const plan=layer=>floorPlan(canvas,layer,{x:0,z:0,y:0},0,null)
test('The C4 and C6 map distinguishes the undercroft, light well, glass lift and Quanhui store',()=>{
 const pick=plan(3)
 const at=([x,z])=>pick(610+4.86*(x-82),360+4.86*(z+25.7))
 assert.equal(at(onSite(4,-10)),'tea')
 assert.equal(at(onSite(...lift)),'lift')
 assert.equal(at([61.8,-63.2]),'quanhui')
 assert.equal(pick(858,573),'teaplan')
 assert.equal(pick(817,452),'lift')
 assert.equal(pick(367,575),'tea')
})
test('The two lower floors route to West dining, East library, North police, under-bridge Tims and apartment shops',()=>{
 const college=plan(1),residences=plan(2)
 assert.equal(college(425,148),'dining')
 assert.equal(college(620,573),'library')
 assert.equal(college(1125,331),'police')
 assert.equal(college(620,367),'tims')
 assert.equal(residences(281,158),'pool')
 assert.equal(residences(629,163),'gym')
 assert.equal(residences(328,520),'salon')
 assert.equal(residences(469,609),'print')
 assert.equal(residences(751,651),'binghun')
 assert.equal(residences(1000,308),'billiards')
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
