import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {flights} from '../src/highline.js'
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

function c2Stair(){
 const {a,b,w,h}=flights.find(f=>f.a[0]===102.28&&f.a[1]===-68.48)
 const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
 const c=dx/length,s=dz/length
 const point=(along,across)=>[a[0]+along*c-across*s,a[1]+along*s+across*c]
 return {point,length,w,h,divider:w*.052}
}

test('Walk through the plaza using both lanes of the C2 skyway stair and both terrace stairs',()=>{
 const {point,length,w,h,divider}=c2Stair()
 // Turn on the open top landing and clear the foot before heading to the plaza.
 const lane=side=>{
  const offset=(divider+side*w/2)/2
  return [point(length,0),point(length,offset),point(-2,offset)]
 }
 const approach=[[139,-79],[145,-87],[149,-91.73],[160.2,-90.47],
                 [174,-90],[182,-89.45],[186.9,-83],[187.7,-78]]
 roundTrip([...lane(-1),...approach,[174,-82.7],[159.48,-82.7],[159.48,-67.3],[174,-67.3],
            [182,-68],[186.2,-72],...approach.reverse(),...lane(1).reverse()],h,h)
})

test('The C2 centre rail separates both lanes across all three flights and intermediate landings',()=>{
 const {point,length,divider}=c2Stair()
 // The rail extends 0.62 m onto the 2.28 m top landing.
 let feet=street
 for(let u=0;u<length-2.28+.62;u+=.1){
  const p=point(u,divider)
  feet=ground(...p,feet)
  assert.ok(hit(...p,feet+eye),'Missing C2 centre rail at '+p)
 }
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

test('Walk from the terrace past the print shop and the curved salon wall',()=>{
 const sign=doorway(4),print=doorway(3)
 assert.ok(hit(...sign(-6.15,-1.25),court+eye),'Missing curved facade')
 assert.ok(hit(...print(0,0),court+eye),'Missing print shop glazing')
 roundTrip([[174,-67.3],[159.48,-67.3],[159.48,-61.2],print(0,-3.4),
            sign(-6.15,-2.57),sign(0,-2.57),sign(0,1.4)],street,court)
})

test('Each exposed stair stringer guards both flights and the half landing',()=>{
 for(const edge of [-84.745,-65.255]){
  for(const x of [161.7,166.45,171.6]){
   const y=ground(x,edge+(edge< -75?1:-1),court)
   assert.ok(hit(x,edge,y+eye),'Missing outer rail at '+[x,edge])
  }
 }
})

test('The C2 sports courts leave clear paths past the tables and exercise bars',()=>{
 const c=Math.cos(.38),s=Math.sin(.38)
 const tables=(x,z)=>[111.6+c*x+s*z,-79.7-s*x+c*z]
 const a=Math.cos(1.438),b=Math.sin(1.438)
 const bars=(x,z)=>[83.02+a*x-b*z,-98.3+b*x+a*z]
 roundTrip([tables(-6,2.7),tables(6,2.7)],street,street)
 roundTrip([bars(0,4.4),bars(0,-2.15)],street,street)
 roundTrip([bars(-7,-4.18),bars(7,-4.18)],street,street)
 for(const side of [-1,1]){
  assert.ok(hit(...tables(side*3.62,0),eye),'Missing table')
  assert.ok(hit(...bars(-3.83,side*1.42),eye),'Missing horizontal bar')
  for(let i=-1;i<=1;i++){
   assert.ok(hit(...bars(3.83+1.87*i+.31*side,0),eye),'Missing parallel bar')
  }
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

test('The last C2 exterior stair lands on level six and stays below the roof',()=>{
 const points=batches.get('C2 · Apartments|solid').p
 const angle=Math.atan2(7.2,38.6),c=Math.cos(angle),s=Math.sin(angle)
 let highest=-Infinity
 for(let i=0;i<points.length;i+=3){
  const dx=points[i]-163.1,dz=points[i+2]+93.9
  const x=dx*c+dz*s+8.62,z=dz*c-dx*s-.12
  if(Math.abs(x)<2.8&&z>.35&&z<3.2)highest=Math.max(highest,points[i+1])
 }
 assert.ok(highest>20&&highest<=23.4,'Top rail at '+highest)
})

test('The paired directory sits beside the stair, clear of both walking routes',()=>{
 assert.ok(hit(160.71,-64.29,court+eye))
 assert.ok(!hit(160.04,-71.12,court+eye))
 roundTrip([[159.48,-71.1],[159.48,-61.2]],court,court)
})

test('Paved paths run from the C1 and C3 doorways to the street edge',()=>{
 const {p}=batches.get('North · Courts|pave')
 for(const [x,z,c,s,d] of [[230.3,-47.7,45,36.6,24.18],[139.95,12.55,-39.9,47.3,7.69]]){
  const w=Math.hypot(c,s)
  const offset=m=>[x+c*m/w,z+s*m/w]
  roundTrip([offset(.88),offset(d-.35)],street,street)
  const [u,v]=offset(d)
  for(const side of [-1,1]){
   const a=u+side*2.91*s/w,b=v-side*2.91*c/w
   assert.ok(p.some((n,i)=>i%3===0&&Math.hypot(n-a,p[i+2]-b)<.05&&p[i+1]>.045),
    'Missing paving at '+[a,b])
  }
 }
})

test('C2 exercise court has one ungated path between the two mats',()=>{
 const c=Math.cos(1.438),s=Math.sin(1.438)
 const local=(x,z)=>[83.02+c*x-s*z,-98.3+s*x+c*z]
 for(const x of [-4.3,4.3])assert.ok(hit(...local(x,3.02),1.7))
 for(const x of [-7.52,7.52])assert.ok(hit(...local(x,0),1.7))
 assert.ok(hit(...local(0,-3.05),1.7))
 roundTrip([local(0,4.43),local(0,-2.14)],street,street)
})
