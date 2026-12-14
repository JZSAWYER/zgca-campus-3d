import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'

const street=0,b1=-5.24,eye=1.7

// Carry the previous foot height through every section so we can cross
// beneath the bridge and enter rooms with another walkable floor overhead.
function walk(points,start,end){
 let feet=start
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  const n=Math.ceil(Math.hypot(u-x,v-z)/.075)
  for(let k=0;k<=n;k++){
   const X=x+(u-x)*k/n,Z=z+(v-z)*k/n
   const next=ground(X,Z,feet)
   assert.ok(Math.abs(next-feet)<.15,'Step discontinuity at '+[X,Z,feet,next])
   assert.ok(!hit(X,Z,feet+eye)&&!hit(X,Z,next+eye),'Blocked at '+[X,Z,feet,next])
   if(start===end)assert.equal(next,start,'Changed floors at '+[X,Z])
   feet=next
  }
 }
 assert.equal(feet,end,'Wrong floor at '+points.at(-1))
}

// Each B1 interior route ends inside the room, beyond the door track.
const routes=[
 ['C5 stair through the dining hall to the Tims camera',street,b1,
  [[19,-46.4],[-4,-46.4],[-8.65,-46.36],[-8.65,-41.71],[-18.28,-41.71],
   [-18.28,-47.1],[-27,-47.1],[-27,-41.73],[-24.63,-43.68]]],
 ['Opposite stair around the planted bed into the reading room',street,b1,
  [[-36,-65.8],[-17,-65.8],[-16,-47.4],[-30,-47.4],[-30,-50.64],[-37,-50.64]]],
 ['Under the bridge to the reception and AI Harbor camera',b1,b1,
  [[-17,-65.8],[10.82,-65.8],[10.82,-62.46],[17,-62.46],[10.82,-62.46],
   [10.82,-53.97],[17,-53.97],[15.19,-53.97],[15.19,-51.26]]],
 ['Courtyard camera along the shopfront',b1,b1,
  [[-32,-48.6],[-16,-47.38]]],
 ['Street crossing over the courtyard',street,street,
  [[-12,-35],[-12,-75]]],
 ['Upper approach down to the AI Harbor forecourt',street,b1,
  [[23,-46.4],[2,-46.4],[-3,-46.4],[-3,-66.41],[4.72,-66.4]]]
]
for(const [name,start,end,points] of routes){
 test('C5 round trip · '+name,()=>{
  walk(points,start,end)
  walk(points.slice().reverse(),end,start)
 })
}

test('C5 bridge and shop roofs have separate upper and lower floors',()=>{
 for(const [x,z] of [[-12,-65.8],[-27,-41.73],[-37,-50.64],[17,-62.46],[17,-53.97]]){
  assert.equal(ground(x,z,street),street,'Upper floor missing at '+[x,z])
  assert.equal(ground(x,z,b1),b1,'Lower floor missing at '+[x,z])
 }
 for(const x of [-14.33,-9.67]){
  assert.ok(hit(x,-65.8,eye),'Missing bridge rail at '+x)
  assert.ok(!hit(x,-65.8,b1+eye),'Bridge rail blocks B1 at '+x)
 }
})

test('C5 glazing stops walkers on both sides of each entrance',()=>{
 for(const [x,z,dx,dz] of [[-8.65,-44.35,1,0],[-18.28,-44.35,1,0],[-27,-44.35,1,0],
                           [-32.56,-50.64,0,1],[14,-62.46,0,1],[14,-53.97,0,1]]){
  for(const side of [-1,1]){
   assert.ok(!hit(x+side*.43*dx,z+side*.43*dz,b1+eye),'Narrow entrance at '+[x,z])
   assert.ok(hit(x+side*1.85*dx,z+side*1.85*dz,b1+eye),'Missing window at '+[x,z,side])
  }
 }
})
