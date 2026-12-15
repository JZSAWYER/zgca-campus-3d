import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'

const deck=9.32,eye=1.7
function trace(points,feet,end){
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[u,v]=points[j]
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/.07))
  for(let k=0;k<=n;k++){
   const X=x+(u-x)*k/n,Z=z+(v-z)*k/n
   const y=ground(X,Z,feet)
   assert.ok(Math.abs(y-feet)<.14,'Uneven walking surface at '+[X,Z,y,feet])
   assert.ok(!hit(X,Z,feet+eye)&&!hit(X,Z,y+eye),'Blocked at '+[X,Z,y])
   feet=y
  }
 }
 assert.ok(Math.abs(feet-end)<.03,'Wrong level at '+points.at(-1))
}
function climb(z){
 // Start at the top of the B1 flight. Change lanes on the ground and
 // again on the landing to join the shared promenade.
 const route=[[25.9,-46.36],[26.6,-46.36],[26.6,z],[53.4,z],[53.4,-49.7],[76.5,-49.7]]
 trace(route,0,deck)
 trace([...route].reverse(),deck,0)
}

test('The C5 stone stair has three clear lanes and level intermediate landings',()=>{
 for(const offset of [-2.22,0,2.22])climb(-49.7+offset)
 for(const [x,k] of [[35.4,1],[42.5,2],[49.9,3]]){
  const h=deck*k/3
  for(let i=-4;i<=4;i++)assert.ok(Math.abs(ground(x+i*.1,-49.7,h)-h)<.01)
 }
})

test('Each escalator connects the courtyard to the deck in both directions',()=>{
 for(const z of [-45.715,-44.055])climb(z)
})

test('The upper landing stays on the skywalk with a continuous guardrail instead of entering C5',()=>{
 trace([[76.5,-49.7],[60,-49.7],[52.5,-49.7]],deck,deck)
 assert.ok(hit(60,-43.2,deck+eye),'Missing East guardrail along grandStair upper landing')
})

test('The outer rails and glass between the two belts stop cross traffic',()=>{
 for(const x of [31.5,34.5,38.5,43.5,47.5,49.5]){
  for(const [rail,lane] of [[-52.55,-49.7],[-46.69,-49.7],[-46.37,-45.715],
                            [-45.06,-45.715],[-44.71,-44.055],[-43.4,-44.055]]){
   const y=ground(x,lane)
   assert.ok(hit(x,rail,y+eye),'Missing railing at '+[x,rail,y])
  }
 }
})

test('Low soffits and planting are solid but the high end remains open below',()=>{
 assert.ok(hit(30,-55,eye))
 assert.ok(hit(34.2,-49.7,eye))
 trace([[44,-52],[44,-49.7],[44,-43.5]],0,0)
})
