import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {promenade} from '../src/highline.js'

const deck=9.32,eye=1.7
const length=Math.hypot(21,10.5)
const point=(u,v=0)=>[30+(2*u+v)/Math.sqrt(5),-49+(2*v-u)/Math.sqrt(5)]
const onDeck=(u,v=0)=>point(length+u,v)
const junction=[67.99403,-67.997015]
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
function climb(offset){
 // Start at the top of the B1 flight. Change lanes on the ground and
 // again on the landing to join the shared promenade.
 const route=[[26,-47],point(-2),point(-2,offset),onDeck(2,offset),onDeck(2),junction,[76.5,-49.7]]
 trace(route,0,deck)
 trace([...route].reverse(),deck,0)
}

test('The C5 stone stair has three clear lanes and level intermediate landings',()=>{
 for(const offset of [-2.22,0,2.22])climb(offset)
 for(const [u,k] of [[6.68,1],[14.16,2],[22.14,3]]){
  const h=deck*k/3
  for(let i=-4;i<=4;i++)assert.ok(Math.abs(ground(...point(u+i*.1),h)-h)<.01)
 }
})

test('Each escalator connects the courtyard to the deck in both directions',()=>{
 for(const offset of [3.985,5.645])climb(offset)
})

test('C5 rear door can be approached without passing through a balustrade',()=>{
 trace([junction,onDeck(6.8),onDeck(6.8,7.25),onDeck(6.8),onDeck(2)],deck,deck)
 assert.ok(hit(...onDeck(6.8,8.11),deck+eye),'Missing glazing at the rear door')
 for(const u of [6,14,19]){
  assert.ok(hit(...point(u,8.75),eye),'The ground-floor glazing must reach the wing')
  assert.ok(hit(...point(u,8.15),deck+eye),'Missing upper storey')
 }
})

test('The outer rails and glass between the two belts stop cross traffic',()=>{
 for(const u of [2.4,5.4,9.4,14.4,18.4,20.4]){
  for(const [rail,lane] of [[-2.85,0],[3.018,0],[3.33,3.985],
                            [4.64,3.985],[4.99,5.645],[6.30,5.645]]){
   const y=ground(...point(u,lane))
   assert.ok(hit(...point(u,rail),y+eye),'Missing railing at '+[u,rail,y])
  }
 }
})

test('Low soffits and planting are solid but the high end remains open below',()=>{
 assert.ok(hit(...point(.9,-5.3),eye))
 assert.ok(hit(...point(4.8),eye))
 trace([point(16.8,-3.6),point(16.8),point(16.8,6.8)],0,0)
})

test('The timber landing stays separate from C2 up to the main route',()=>{
 const landing=promenade.find(line=>line.pts[0][0]===junction[0])
 const north=promenade.find(line=>line.pts[0][0]===62.6)
 assert.deepEqual(landing.pts.at(-1),[51,-59.5])
 assert.equal(landing.w,13.2)
 for(const row of north.rows){
  const dx=row.p[0]-51,dz=row.p[1]+59.5
  const u=(2*dx-dz)/Math.sqrt(5),v=(dx+2*dz)/Math.sqrt(5)
  const d=Math.hypot(Math.max(-u,u-landing.len,0),Math.max(Math.abs(v)-6.6,0))
  assert.ok(d>north.w/2,'North spur intersects the C5 landing')
 }
})
