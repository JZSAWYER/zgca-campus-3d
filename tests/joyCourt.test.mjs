import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {ground,hit} from '../src/walking.js'
import {joyBottom as B1,joyPoint as point,joyVoid} from '../src/joyPlan.js'

function walk(a,b){
 const [x,z,start]=a,[u,v,end]=b
 const count=Math.ceil(Math.hypot(x-u,z-v)/.12)
 let y=start
 for(let i=0;i<=count;i++){
  const p=point(x+(u-x)*i/count,z+(v-z)*i/count),next=ground(...p,y)
  assert.ok(Math.abs(y-next)<.109,'Discontinuous tread at '+p+' from '+y+' to '+next)
  assert.ok(!hit(...p,next+1.7),'Obstructed lane at '+p+' on '+next)
  y=next
 }
 assert.ok(Math.abs(y-end)<.002,'Incorrect landing at '+b+' got '+y)
}

test('Both lanes of each escalator meet their landings in either direction',()=>{
 for(const side of [-.83,.83]){
  for(const [top,bottom] of [
   [[43.26,-38.48+side,0],[59.61,-38.48+side,B1]],
   [[77.6+side,-52.72,0],[77.6+side,-36.35,B1]],
   [[78.4+side,-11,9.32],[78.4+side,14.12,0]]
  ]){
   walk(top,bottom)
   walk(bottom,top)
  }
 }
})

test('The retaining walls close the gaps under both upper combs',()=>{
 for(const p of [[44,-37.65],[78.43,-51.7]]){
  assert.ok(hit(...point(...p),B1+1.7))
  assert.ok(!hit(...point(...p),1.7))
 }
})

test('The central stair and the café terrace are accessible from the lower court',()=>{
 const top=[43,-29.34,0],foot=[60,-29.34,B1]
 walk(top,foot)
 walk(foot,top)
 walk(foot,[64,-42,B1])
 walk([65.8,-42,B1],[65.8,-50.2,B1+.066])
 assert.ok(hit(...point(62.43,-47.55),B1+1.7))
 assert.ok(hit(...point(48.63,-34.2),B1/3+1.7))
 assert.ok(hit(...point(74.23,-25.69),B1+1.7))
})

test('The upper approach leads past the screen and onto the terrace above Sushiro',()=>{
 const landing=[48.8,-53.06,9.32]
 walk([48.8,-39,9.32],landing)
 walk(landing,[71.8,-53.06,9.32])
 walk(landing,[36.5,-53.06,9.32])
 walk([36.5,-53.06,9.32],[36.5,-42.1,9.32])
 assert.equal(ground(...point(48.8,-41.23),B1),B1)
 assert.equal(ground(...point(48.8,-41.23),9.32),9.32)
 assert.ok(hit(...point(60,-51.7),1.7))
 assert.ok(hit(...point(60,-51.7),11.02))
 assert.ok(hit(...point(36.5,-40.75),11.02))
})

test('The paved plaza and the landscape both leave the full court open',()=>{
 // A horizontal triangle with a vertex strictly inside, or with an edge
 // crossing a convex opening, covers part of its interior.
 for(const name of ['North · Joy City|pave','Edges|lawn']){
  const {i,p}=batches.get(name)
  for(let j=0;j<i.length;j+=3){
   let tri=i.slice(j,j+3).map(k=>[p[3*k],p[3*k+2]])
   if(tri.every(([x])=>x<245))continue
   for(let t=0;t<joyVoid.length&&tri.length;t++){
    const [x,z]=joyVoid[t],[u,v]=joyVoid[(t+1)%joyVoid.length]
    const side=([a,b])=>(u-x)*(b-z)-(v-z)*(a-x)
    const out=[]
    for(let k=0;k<tri.length;k++){
     const a=tri[k],b=tri[(k+1)%tri.length],s=side(a),r=side(b)
     if(s>0)out.push(a)
     if((s>0)!==(r>0))out.push(a.map((q,k)=>q+(b[k]-q)*s/(s-r)))
    }
    tri=out
   }
   const area=tri.reduce((value,[x,z],k)=>{
    const [u,v]=tri[(k+1)%tri.length]
    return value+x*v-u*z
   },0)
   assert.ok(Math.abs(area)<1e-6,name+' crosses court, triangle '+j/3)
  }
 }
})

test('The shop approach and skywalk remain open while doors and planters stop the walker',()=>{
 walk([81.76,24.96,0],[75.22,19.41,0])
 walk([78.3,25,0],[86.4,26,0])
 for(const p of [[78.17,16.66],[81.83,16.96],[88.13,26.96],[70.67,10.5]])assert.ok(hit(...point(...p),1.7),p.join(','))
 walk([.8,.62,9.32],[32.14,.62,9.32])
})
