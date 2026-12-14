import {onSite} from '../src/teaDeck.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {flights,promenade} from '../src/highline.js'
import {ground,hit} from '../src/walking.js'
import {isTeaStair} from '../src/teaStair.js'

const f=flights.find(isTeaStair)
const deck=f.h,eye=1.7
const angle=Math.atan2(f.b[1]-f.a[1],f.b[0]-f.a[0])
const c=Math.cos(angle),s=Math.sin(angle)
function world(u,t){
 return [f.b[0]+u*c-t*s,f.b[1]+u*s+t*c]
}

function walk(points,level,end){
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[X,Z]=points[i]
  const n=Math.ceil(Math.hypot(x-X,z-Z)/.075)
  for(let j=0;j<=n;j++){
   const p=world(x+(X-x)*j/n,z+(Z-z)*j/n)
   const y=ground(...p,level)
   assert.ok(Math.abs(y-level)<.14,'Discontinuous C4 climb at '+p)
   assert.ok(!hit(...p,level+eye)&&!hit(...p,y+eye),'Blocked C4 route at '+p)
   level=y
  }
 }
 assert.ok(Math.abs(level-end)<.035,'Unexpected landing height '+level)
}

test('C4 stair and its full-width landing share the same attachment',()=>{
 const line=promenade.find(l=>l.pts.some(([x,z])=>Math.hypot(x-76.9,z-23.614)<.01))
 assert.equal(line.w,12)
 assert.equal(f.w,line.w)
})

test('All three walking lanes and the two moving belts reach the main deck and return',()=>{
 for(const t of [-2.65,-.521,1.68,3.464,5.124]){
  const route=[[-25.8,t],[1.332,t],[1.332,0]]
  for(const [x,z] of [[4,-8.5],[4,0],[41.46,0]]){
   const [u,v]=onSite(x,z),dx=u-f.b[0],dz=v-f.b[1]
   route.push([dx*c+dz*s,dz*c-dx*s])
  }
  walk(route,0,deck)
  walk([...route].reverse(),deck,0)
 }
})

test('The tea house wedge is solid at street level and both kerbs remain clear',()=>{
 for(const t of [-5.83,0,5.83]){
  assert.ok(hit(...world(-9.73,t),eye),'Gap under C4 stairs at '+t)
 }
 for(const t of [-6.71,6.71])walk([[-23.4,t],[-1.3,t]],0,0)
})

test('C4 glass rails separate each moving lane from its neighbour',()=>{
 for(const u of [-21.66,-16,-9,-4.15,-1.35]){
  for(const [t,lane] of [[-3.371,-.521],[2.49,-.521],[2.809,3.464],
                         [4.119,3.464],[4.469,5.124],[5.779,5.124]]){
   const y=ground(...world(u,lane))
   assert.ok(hit(...world(u,t),y+eye),'Missing C4 guard at '+[u,t])
  }
 }
})
