import {test} from 'node:test'
import assert from 'node:assert/strict'
import {floorPlan} from '../src/directory.js'
import {joyView} from '../src/joyDirectory.js'
import {joyPoint} from '../src/joyPlan.js'
import {places} from '../src/places.js'

const [ox,oz,scale]=joyView
const screen=([x,z])=>[610+(x-ox)*scale,360+(z-oz)*scale]
function directory(){
 const labels=[],anchors=[]
 const c=new Proxy({
  measureText:t=>({width:[...t].length*41}),
  roundRect(x,y,w,h){labels.push({x,y,w,h})},
  fillText(t){if(this.font.startsWith('bold'))labels.at(-1).name=t},
  arc(x,y,r){if(r===7)anchors.push([x,y])}
 },{get:(o,k)=>o[k]??(()=>{})})
 const pick=floorPlan(c,5,{x:0,y:0,z:0},0,null)
 const at=(x,z)=>pick(...screen(joyPoint(x,z)))
 return {labels,anchors,pick,at}
}

test('Joy City labels, touch padding and leader endpoints select seven distinct destinations',()=>{
 const {labels,anchors,pick}=directory()
 const destinations={
  寿司郎:'sushiro',宽梯休息台:'joystair',华为店前:'stores',闪电单车店:'bikes',
  上层连廊:'joyupper',下沉庭院:'joycourt','KKV 侧门':'kkv'
 }
 assert.deepEqual(labels.map(t=>t.name).sort(),Object.keys(destinations).sort())
 assert.equal(anchors.length,labels.length)
 for(const [i,{x,y,w,h,name}] of labels.entries()){
  const id=destinations[name]
  assert.ok(x>17&&y>17&&x+w<1220-17&&y+h<720-17,name)
  for(const b of labels.slice(i+1)){
   assert.ok(x+w+34<=b.x||b.x+b.w+34<=x||y+h+34<=b.y||b.y+b.h+34<=y,name+' / '+b.name)
  }
  for(const u of [-12,w/2,w+12])for(const v of [-12,h/2,h+12]){
   assert.equal(pick(x+u,y+v),id,name)
  }
  assert.equal(pick(...anchors[i]),id,name)
 }
 assert.equal(pick(7,705),undefined)
})

test('The three paired escalators and both stair landings remain accessible under the deck outline',()=>{
 const {at}=directory()
 for(const side of [-.83,.83])for(const f of [.05,.5,.95]){
  assert.equal(at(58.7-14.7*f,-38.48+side),'joystair')
  assert.equal(at(77.6+side,-37-14.7*f),'joycourt')
  assert.equal(at(78.4+side,13.1-22.7*f),'joyupper')
 }
 for(const x of [44.3,48.635,51.35,54.065,58.4])assert.equal(at(x,-29.34),'joystair')
 for(const [x,z] of [[48.8,-41.23],[48.8,-53.06],[88,-54.46],[64,-17]])assert.equal(at(x,z),'joyupper')
 for(const [x,z] of [[65.8,-50.2],[64,-42],[74.23,-25.69]])assert.equal(at(x,z),'joycourt')
})

test('Shop views use the visible frontage, courtyard and bridge views use the camera position',()=>{
 const {pick,at}=directory()
 for(const [,,id,eye,aim] of places){
  if(!['joycourt','joystair','joyupper','sushiro','bikes','kkv'].includes(id))continue
  const [x,,z]=id.startsWith('joy')?eye:aim
  assert.equal(pick(...screen([x,z])),id)
 }
 for(const [x,z] of [[.8,.62],[32.14,.62],[40.23,-.84]])assert.equal(at(x,z),'stores')
 assert.equal(at(36.5,-45.23),'sushiro')
 assert.equal(at(59.78,18.3),'bikes')
 assert.equal(at(89.49,17.90),'kkv')
})
