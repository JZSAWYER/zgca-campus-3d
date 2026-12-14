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

// Each route traverses the actual landing, threshold and room interior
// rather than teleporting through the stacked floors of the courtyard.
const routes=[
 ['C3 stair, both dining doors and the restaurant camera',street,b1,
  [[23,-46.36],[-15.51,-46.36],[-15.51,-41.55],[-25.14,-41.55],[-25.14,-46.36],
   [-25.14,-43.37],[-25.53,-43.37]]],
 ['D stair around the lawn and into both community rooms',street,b1,
  [[-36,-63.7],[-19.02,-63.7],[-19.02,-57.79],[-16.73,-57.79],
   [-29.5,-57.79],[-29.5,-47.54],[-35.45,-47.54],[-29.5,-47.54],
   [-29.5,-56.03],[-33.25,-56.03],[-33.25,-52.79]]],
 ['West to east crossing below the central deck',b1,b1,
  [[-29.5,-47.54],[-15.61,-47.54],[-15.61,-51.51],[-3.19,-51.51],
   [8.81,-52.22],[10.91,-52.22],[10.91,-60.89],[15.13,-60.89],[15.13,-58.13]]],
 ['Over the bridge past the glazed stair opening',street,street,
  [[-9.22,-35],[-9.22,-75]]],
 ['Switchback from the bridge into the café',street,b1,
  [[-8.25,-63.606],[-16.87,-63.606],[-16.87,-65.954],[-6.17,-65.954],
   [-3.42,-65.954],[-3.42,-56.17],[-7.41,-56.17],[-7.41,-54.39]]],
 ['Café forecourt between the column and the outdoor tables',b1,b1,
  [[-15.61,-51.51],[-5.03,-51.51],[-3.38,-53.18],[-3.38,-56.17],[-6.36,-56.17]]]
]
for(const [name,start,end,points] of routes){
 test('C5 round trip · '+name,()=>{
  walk(points,start,end)
  walk(points.slice().reverse(),end,start)
 })
}

test('C5 bridge and shop roofs have separate upper and lower floors',()=>{
 for(const [x,z] of [[-9.22,-51.51],[-7.41,-54.39],[-25.53,-43.37],
                     [15.13,-58.13],[-35.45,-47.54],[-33.25,-52.79]]){
  assert.equal(ground(x,z,street),street,'Upper floor missing at '+[x,z])
  assert.equal(ground(x,z,b1),b1,'Lower floor missing at '+[x,z])
 }
 for(const x of [-12.17,-6.19]){
  assert.ok(hit(x,-49.91,eye),'Missing bridge rail at '+x)
  assert.ok(!hit(x,-49.91,b1+eye),'Bridge rail blocks B1 at '+x)
 }
 for(const [x,z] of [[-7.83,-49.16],[-15.57,-59.73],[-7.83,-63.72]]){
  assert.ok(hit(x,z,b1+eye),'Missing metal column at '+[x,z])
  assert.ok(!hit(x,z,eye),'Column blocks the upper deck at '+[x,z])
 }
})

test('C5 stair opening has a half-landing, a distinct lower flight and side guards',()=>{
 assert.equal(ground(-16.91,-64.78,street),b1/2)
 for(const [z,h] of [[-63.606,b1/4],[-65.954,b1*.75]]){
  assert.ok(Math.abs(ground(-13.195,z,street)-h)<.01,'Covered flight at '+z)
 }
 for(const z of [-67.19,-62.37])assert.ok(hit(-14,z,eye),'Open stair edge at '+z)
 // The flared apron extends beyond the straight section of the bridge.
 assert.equal(ground(-15.6,-59.86,street),street)
 assert.equal(ground(-15.6,-51.29,street),b1)
})

test('C5 glazing stops walkers on both sides of each entrance',()=>{
 for(const [x,z,dx,dz] of [[-25.14,-44.35,1,0],[-15.51,-44.35,1,0],[-6.36,-56.17,0,1],
                           [14,-60.89,0,1],[-32.1,-47.54,0,1],[-32.1,-56.03,0,1]]){
  for(const side of [-1,1]){
   assert.ok(!hit(x+side*.43*dx,z+side*.43*dz,b1+eye),'Narrow entrance at '+[x,z])
   assert.ok(hit(x+side*1.85*dx,z+side*1.85*dz,b1+eye),'Missing window at '+[x,z,side])
  }
 }
})
