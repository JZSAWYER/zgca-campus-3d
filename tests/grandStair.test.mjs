import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {promenade} from '../src/highline.js'
import {batches} from '../src/geometry.js'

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
 for(const center of [3.763,5.671]){
  for(const dx of [-.22,0,.22])climb(center+dx)
 }
})

test('The L-shaped C5 foyer has two glazed walls and a clear timber apron',()=>{
 const route=[junction,onDeck(6.8),onDeck(6.8,8.11),onDeck(6.8,13.25),
  onDeck(2.55,12.61),onDeck(2.55,6.1),onDeck(2.55)]
 trace(route,deck,deck)
 trace([...route].reverse(),deck,deck)
 assert.ok(hit(...onDeck(5.2,14.06),deck+eye),'Missing glazing beside the rear door')
 assert.ok(!hit(...onDeck(7.3,14.06),deck+eye),'Blocked passage to 5301')
 assert.ok(hit(...onDeck(1.33,11.45),deck+eye),'Missing perpendicular return')
 assert.ok(hit(...onDeck(13.13,10.5),deck+eye),'Missing apron rail')
 for(const u of [6,14,19]){
  assert.ok(hit(...point(u,8.75),eye),'The ground-floor glazing must reach the wing')
  assert.ok(hit(...point(u,8.15),deck+eye),'Missing upper storey')
 }
})

test('The outer rails and glass between the two belts stop cross traffic',()=>{
 for(const u of [2.4,5.4,9.4,14.4,18.4,20.4]){
  for(const [rail,lane] of [[-2.85,0],[2.8,0],[2.954,3.763],
                            [4.572,3.763],[4.862,5.671],[6.48,5.671]]){
   const y=ground(...point(u,lane))
   assert.ok(hit(...point(u,rail),y+eye),'Missing railing at '+[u,rail,y])
  }
 }
})

test('Low soffits and planting are solid but the high end remains open below',()=>{
 assert.ok(hit(...point(.9,-5.3),eye))
 assert.ok(hit(...point(4.8),eye))
 for(const [u,v] of [[9.1,-3.85],[18.6,-5.46],[22.45,-4.97]]){
  assert.ok(hit(...point(u,v),eye),'Missing stepped stone backing')
 }
 for(const [u,v] of [[-.58,-2.9],[.02,-5.79],[6.4,-6.35]]){
  assert.ok(hit(...onDeck(u,v),eye),'Missing curved return')
  assert.ok(!hit(...onDeck(u,0),eye),'Glazing blocks the lower passage')
 }
 trace([point(16.8,-3.6),point(16.8),point(16.8,6.8)],0,0)
 trace([point(2.7,-9),onDeck(8,-9)],0,0)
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

test('Quan Hui follows the curved return but leaves the footway and underpass open',()=>{
 const route=[onDeck(-6.48,-11),onDeck(-3,-8),onDeck(2.5,-7.25),onDeck(8,-7.25)]
 trace(route,0,0)
 trace([...route].reverse(),0,0)
 for(const u of [2,4,6,8,10]){
  assert.ok(hit(...onDeck(u,-6.355),eye))
  assert.ok(!hit(...onDeck(u,-7.15),eye))
  assert.ok(!hit(...onDeck(u,0),eye))
 }
 for(let i=0;i<=8;i++){
  const a=i*Math.PI/16
  assert.ok(hit(...onDeck(1.36-1.94*Math.cos(a),-4.415-1.94*Math.sin(a)),eye))
 }
})

test('Both adjoining fascia panels meet at every interior joint of the curved gold band',()=>{
 const {p}=batches.get('C5 · garden stair|solid')
 const joints=[]
 for(let n=0;n<p.length;n+=3)if(Math.abs(p[n+1]-4.283)<1e-5)joints.push([p[n],p[n+2]])
 const r=1.94+.24/Math.cos(Math.PI/72)
 for(let i=1;i<18;i++){
  const a=i*Math.PI/36
  const [x,z]=onDeck(1.36-r*Math.cos(a),-4.415-r*Math.sin(a))
  // Each mitre is shared by two vertical faces and both bottom returns.
  assert.equal(joints.filter(([X,Z])=>Math.hypot(x-X,z-Z)<.001).length,4)
 }
})

test('The small metal enclosure beside the C5 pier leaves the rear threshold open',()=>{
 assert.ok(hit(...onDeck(.85,6.1),deck+eye))
 const route=[onDeck(2.38,5.72),onDeck(7.3,9.65),onDeck(7.3,15.3)]
 trace(route,deck,deck)
 trace([...route].reverse(),deck,deck)
})
