import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {northVoid} from '../src/lowerNorth.js'

const street=0,court=-4.65,eye=1.7

// Pass the last foot height through to ground(), as in the walking camera.
// A query from above would select the roof or the pavement over a shop.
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

test('Both broad stairs flank the C1–C3 planted terraces and reach the upper arcade',()=>{
 for(const z of [-83.05,-66.95]){
  for(const offset of [-.89,0,.89])roundTrip([[174,z],[159.48,z]],street,court,offset)
 }
})

test('Walk from the C2 skyway landing through the plaza and back via the opposite stair',()=>{
 const approach=[[102.28,-68.48],[139,-79],[145,-87],[149,-91.73],[160.2,-90.47],
                 [174,-90],[182,-89.45],[186.9,-83],[187.7,-78]]
 walk([...approach,[174,-82.7],[159.48,-82.7],[159.48,-67.3],[174,-67.3],
       [182,-68],[186.2,-72],...approach.reverse()],street,street)
})

test('The tree wells and benches leave the B1 side passages open',()=>{
 for(const point of [[157.1,-71.7],[157.48,-67.96],[157.6,-64.24],[164,-74],[169,-73]]){
  assert.ok(hit(...point,court+eye),'Missing planter at '+point)
 }
 roundTrip([[157,-83],[160,-86.5],[174,-86.5],[176,-80]],court,court)
 roundTrip([[160,-62],[170,-62],[174,-64]],court,court)
})

test('The landing over the shops is walkable on both levels',()=>{
 for(const y of [street,court])roundTrip([[175,-82.7],[175,-67.3]],y,y)
 for(const z of [-84.8,-65.2])assert.ok(hit(174,z,eye),'Missing upper railing')
})

test('The C3 return sits directly above the salon, with no gap in the B1 floor',()=>{
 const wall=doorway(4)
 for(const dx of [-6,0,6]){
  assert.ok(hit(...wall(dx,0),eye),'Missing C3 ground-level wall')
  assert.equal(ground(...wall(dx,-1),court),court)
 }
 roundTrip([[155.8,-60.8],[163,-58.5],[173,-58.5]],court,court)
})

test('The C2 sports courts leave clear paths past the tables and exercise bars',()=>{
 const c=Math.cos(.38),s=Math.sin(.38)
 const tables=(x,z)=>[111.6+c*x+s*z,-79.7-s*x+c*z]
 const bars=(x,z)=>[131.3+c*x+s*z,-86.7-s*x+c*z]
 roundTrip([tables(-6,2.7),tables(6,2.7)],street,street)
 roundTrip([bars(-6,0),bars(6,0)],street,street)
 for(const side of [-1,1]){
  assert.ok(hit(...tables(side*3.62,0),eye),'Missing table')
  assert.ok(hit(...bars(-3.83,side*1.965),eye),'Missing horizontal bar')
  assert.ok(hit(...bars(3.83,side*1.965+.36),eye),'Missing parallel bars')
 }
})

// Metres along the shopfront from the door centre and metres into the shop.
function doorway(edge){
 const [x,z]=northVoid[edge],[u,v]=northVoid[edge+1],length=Math.hypot(u-x,v-z)
 const c=(u-x)/length,s=(v-z)/length
 return (across,depth)=>[(x+u)/2+across*c+depth*s,(z+v)/2+across*s-depth*c]
}

test('All four B1 front doors connect to the stair feet around the terrace',()=>{
 for(const [edge,points] of [
  [0,[[159.48,-82.7],[159.48,-86.5],[176,-86.5],[178.5,-80]]],
  [1,[[159.48,-67.3],[160,-62],[174,-62],[176.65,-64.2]]],
  [4,[[159.48,-67.3],[159.48,-60],[153,-60]]],
  [5,[[159.48,-82.7],[153,-80]]]
 ]){
  const point=doorway(edge)
  roundTrip([...points,point(0,-3.6),point(0,1.4)],court,court)
 }
})

for(const [name,edge,depth] of [['swimming hall',0,4.47],['BINGHUN',1,1.4],['salon',4,2.9],['gym',5,3.6]]){
 test('Enter and exit the '+name+' under the street without crossing its glazing',()=>{
  const point=doorway(edge)
  for(const x of [-.38,0,.38]){
   const inside=point(x,depth)
   roundTrip([point(x,-3.6),inside],court,court)
   assert.equal(ground(...inside,street),street,'Missing upper pavement')
  }
  for(const x of [-2.2,2.2])assert.ok(hit(...point(x,0),court+eye),'Missing shop window')
 })
}

test('The swimming hall has a clear viewing area and a continuous pool barrier',()=>{
 const point=doorway(0)
 assert.ok(!hit(...point(0,4.47),court+eye))
 for(let k=-80;k<=80;k++)assert.ok(hit(...point(k/10,5.05),court+eye),'Pool barrier gap at '+k/10)
})
