import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {northVoid} from '../src/lowerNorth.js'

const street=0,court=-4.65,eye=1.7

function walk(points,start,end,offset=0){
 let feet=start
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[u,v]=points[j]
  const dx=u-x,dz=v-z,length=Math.hypot(dx,dz),n=Math.ceil(length/.1)
  for(let k=0;k<=n;k++){
   const X=x+dx*k/n-dz*offset/length,Z=z+dz*k/n+dx*offset/length
   const y=ground(X,Z,feet)
   assert.ok(Math.abs(y-feet)<.15,'Height jump at '+[X,Z,feet,y])
   assert.ok(!hit(X,Z,y+eye),'Blocked at '+[X,Z,y])
   feet=y
  }
 }
 assert.ok(Math.abs(feet-end)<.035,'Expected floor '+end+', reached '+feet)
}
function roundTrip(points,start,end,offset=0){
 walk(points,start,end,offset)
 walk(points.slice().reverse(),end,start,-offset)
}

test('Both broad East stairs flank the C1–C3 planted terraces and reach the upper arcade',()=>{
 for(const z of [-72.1,-60.5]){
  for(const offset of [-.89,0,.89])roundTrip([[178.2,z],[164.0,z]],street,court,offset)
 }
})

test('The 1F street between C2 and C3 is flat and obstacle-free while South grand stairs descend smoothly into B1',()=>{
 roundTrip([[108.0,-82.0],[114.2,-75.2],[119.0,-67.2]],street,street)
 roundTrip([[98.0,-71.0],[114.2,-75.2]],street,street)
 const a=Math.atan2(-4.8,14.0),ca=Math.cos(a),sa=Math.sin(a)
 const swPt=(u,v)=>[118.1+ca*u-sa*v,-75.2+sa*u+ca*v]
 for(const s of [-1,1]){
  roundTrip([swPt(-1.1,s*5.4),swPt(10.8,s*5.4)],street,court)
 }
 roundTrip([swPt(-1.1,5.4),swPt(11.0,5.4),[143.0,-79.0],[149.0,-73.5],[156.5,-60.5],[164.0,-60.5],[178.2,-60.5]],street,street)
})

test('The 1F semi-open-air (半镂空) crisscrossing bridges over the North billiards pocket are walkable with open triangular light wells',()=>{
 // Walk across Fore-Bridge from C2 sidewalk to East upperLanding.
 roundTrip([[167.8,-87.4],[173.7,-80.65],[179.0,-74.0],[178.2,-60.5]],street,street)
 // Walk across Diagonal Link Bridge onto Rear Deck and out both ends (C2 North apron & East upperLanding).
 roundTrip([[173.7,-80.65],[181.2,-80.5],[184.5,-73.0],[178.2,-72.1]],street,street)
 roundTrip([[173.7,-80.65],[181.2,-80.5],[178.4,-85.8],[177.8,-88.0]],street,street)
 // Triangular open-air light wells drop through to B1 while their rims are guarded.
 assert.equal(ground(174.5,-84.2,street),court,'West triangular light well should be open-air to B1')
 assert.equal(ground(179.4,-77.8,street),court,'East triangular light well should be open-air to B1')
 assert.ok(hit(173.5,-86.68,eye),'Missing guardrail on West light-well North rim')
 assert.ok(hit(181.2,-74.2,eye),'Missing guardrail on East light-well South-East rim')
})

test('The 4-tree terracotta island and stepped garden leave B1 side passages and billiards undercroft open',()=>{
 for(const point of [[154.9,-72.8],[158.1,-72.5],[154.7,-66.5],[157.9,-66.2],[169,-66.3]]){
  assert.ok(hit(...point,court+eye),'Missing planter/tree well at '+point)
 }
 roundTrip([[150,-83],[161,-82],[164.0,-72.1]],court,court)
 roundTrip([[156.5,-60.5],[162,-60.5],[164.0,-60.5]],court,court)
 roundTrip([[161.5,-78.2],[175.5,-78.2],[182.0,-78.3]],court,court)
})

test('The landing over the East stepped terrace is walkable on both levels',()=>{
 for(const y of [street,court])roundTrip([[178.2,-72.1],[178.2,-60.5]],y,y)
 assert.ok(hit(177.05,-58.4,eye),'Missing upper South railing')
})

test('The relocated C2 sports courts leave clear paths past the tables and exercise bars',()=>{
 const ct=Math.cos(1.42),st=Math.sin(1.42)
 const c=Math.cos(.15),s=Math.sin(.15)
 const tables=(x,z)=>[190.5+ct*x-st*z,-99.0+st*x+ct*z]
 const bars=(x,z)=>[154.0+c*x-s*z,-112.0+s*x+c*z]
 roundTrip([tables(-6,2.7),tables(6,2.7)],street,street)
 roundTrip([bars(-6,0),bars(6,0)],street,street)
 for(const side of [-1,1]){
  assert.ok(hit(...tables(side*3.4,0),eye),'Missing table')
  assert.ok(hit(...bars(-3.65,side*1.85),eye),'Missing horizontal bar')
  assert.ok(hit(...bars(3.65,side*1.85+.36),eye),'Missing parallel bars')
 }
})

function doorway(edge){
 const [x,z]=northVoid[edge],[u,v]=northVoid[(edge+1)%northVoid.length],length=Math.hypot(u-x,v-z)
 const c=(u-x)/length,s=(v-z)/length
 return (across,depth)=>[(x+u)/2+across*c+depth*s,(z+v)/2+across*s-depth*c]
}
for(const [name,edge,depth] of [
 ['billiards club (Yunshang)',0,1.3],
 ['small craft bar (Huideng)',2,1.5],
 ['print & copy shop (Tianlong)',3,1.6],
 ['SWANS hair salon',4,2.2],
 ['YueLi swimming pool',8,4.1],
 ['YueLi fitness gym',9,2.0]
]){
 test('Enter and exit the '+name+' under the street without crossing its glazing',()=>{
  const point=doorway(edge)
  for(const x of [-.38,0,.38]){
   const inside=point(x,depth)
   roundTrip([point(x,-2.6),inside],court,court)
   assert.equal(ground(...inside,street),street,'Missing upper pavement')
  }
  for(const x of [-2.2,2.2])assert.ok(hit(...point(x,0),court+eye),'Missing shop window')
 })
}

test('YueLi swimming pool has a clear viewing area and a continuous pool barrier',()=>{
 const point=doorway(8)
 assert.ok(!hit(...point(0,4.1),court+eye))
 for(let k=-80;k<=80;k++)assert.ok(hit(...point(k/10,4.85),court+eye),'Pool barrier gap at '+k/10)
})
