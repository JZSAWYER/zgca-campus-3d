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

test('Both C1–C3 stairs reach the plaza across their walking width',()=>{
 for(const [x,z,u,v] of [[155.691,-83.409,167.338,-84.529],[154.725,-60.787,166.351,-59.471]]){
  const at=t=>[x+t*(u-x),z+t*(v-z)]
  for(const offset of [-1.2,0,1.2])roundTrip([at(-.19),at(1.17)],street,court,offset)
 }
})

test('Walk from the C2 skyway landing through the plaza and back via the opposite stair',()=>{
 walk([[102.28,-68.48],[144,-78],[155.691,-83.409],[167.338,-84.529],
       [170,-84],[168,-73],[169,-59.3],[166.351,-59.471],[154.725,-60.787],
       [151,-60.9],[147.3,-70.4],[140,-76],[102.28,-68.48]],street,street)
})

// Metres along the shopfront from the door centre and metres into the shop.
function doorway(edge){
 const [x,z]=northVoid[edge],[u,v]=northVoid[edge+1],length=Math.hypot(u-x,v-z)
 const c=(u-x)/length,s=(v-z)/length
 return (across,depth)=>[(x+u)/2+across*c+depth*s,(z+v)/2+across*s-depth*c]
}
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

test('The tea house can be entered from the road through the open doors only',()=>{
 for(const x of [88.55,89,89.45])roundTrip([[x,-2],[x,15.3]],street,.088)
 for(const x of [85.8,92.2])assert.ok(hit(x,10.57,eye),'Missing tea house window')
})
