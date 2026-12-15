import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'

const street=0,b1=-5.24,eye=1.7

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
 assert.ok(Math.abs(feet-end)<.02,'Wrong floor at '+points.at(-1)+': '+feet)
}

// Geometry of the diagonal SE escalator on the left of the θ crossbar bridge.
const A=[-13.6,-65.4],B=[-30.4,-52.2],L=Math.hypot(B[0]-A[0],B[1]-A[1])
const ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L,nx=-uz,nz=ux
const escPt=(s,off)=>[A[0]+ux*s+nx*off,A[1]+uz*s+nz*off]

const routes=[
 ['Top-right θ stair (朝下) into North Police Station, East Library and Under-Bridge Tims',street,b1,
  [[26.8,-46.5],[11.5,-46.5],[11.5,-51.2],[18.5,-51.2],[18.5,-57.2],[26.2,-57.2],[18.5,-57.2],
   [18.5,-51.2],[11.5,-51.2],[11.5,-45.2],[-3.0,-45.2],[-3.0,-40.5],[-3.0,-45.2],[-4.5,-54.5],[-11.0,-54.5]]],
 ['Bottom-right θ stair (朝上) into East Library South door, Under-Bridge Tims South door and West Dining Hall',street,b1,
  [[-48.8,-46.5],[-32.2,-46.5],[-19.0,-46.5],[-19.0,-40.5],[-19.0,-46.5],[-19.0,-54.5],[-11.0,-54.5],
   [-19.0,-54.5],[-19.0,-48.5],[-32.2,-48.5],[-32.2,-64.5],[-33.0,-64.5],[-33.0,-69.5],[-33.0,-64.5],[-23.0,-64.5],[-23.0,-69.5]]],
 ['North-to-South continuous B1 walk past West Dining North wing and East underpass of Tims',b1,b1,
  [[4.5,-69.5],[4.5,-64.2],[4.5,-45.0],[-11.0,-45.0],[-22.0,-45.0]]],
 ['West-to-East 1F walk across the θ middle crossbar bridge directly over Tims',street,street,
  [[-11.0,-71.5],[-11.0,-38.5]]],
 ['Diagonal SE escalator (left lane) from crossbar left side down to B1',street,b1,
  [escPt(-1.3,.78),escPt(.2,.78),escPt(L-.2,.78),escPt(L+1.3,.78)]],
 ['Diagonal SE escalator (right lane) from crossbar left side down to B1',street,b1,
  [escPt(-1.3,-.78),escPt(.2,-.78),escPt(L-.2,-.78),escPt(L+1.3,-.78)]]
]

for(const [name,start,end,points] of routes){
 test('θ sunken court round trip · '+name,()=>{
  walk(points,start,end)
  walk(points.slice().reverse(),end,start)
 })
}

test('θ crossbar bridge carries 1F walkers above Tims while B1 storefronts have separate floors',()=>{
 for(const [x,z] of [[-11.0,-54.5],[-11.0,-40.0],[-28.0,-70.0],[4.5,-70.0],[26.5,-57.2]]){
  assert.equal(ground(x,z,street),street,'Upper floor missing at '+[x,z])
  assert.equal(ground(x,z,b1),b1,'Lower floor missing at '+[x,z])
 }
 for(const x of [-14.4,-7.6]){
  assert.ok(hit(x,-54.5,eye),'Missing crossbar bridge rail at '+x)
  assert.ok(!hit(x,-45.0,b1+eye),'Bridge rail blocks East B1 underpass at '+x)
 }
 for(const [x,z] of [[-11.0,-61.8],[-11.0,-47.2]]){
  assert.ok(hit(x,z,b1+eye),'Missing bronze bridge column on B1 at '+[x,z])
  assert.ok(!hit(x,z,eye),'Bridge column blocks 1F deck at '+[x,z])
 }
})

test('θ loops open to B1 sky from grandStair foot down past mid-C9 while 1F rim stays guarded',()=>{
 assert.equal(ground(18.0,-55.0,street),b1)
 assert.equal(ground(-32.0,-48.0,street),b1)
 assert.equal(ground(-11.0,-54.5,street),street)
 assert.ok(hit(25.5,-55.0,eye),'Missing North θ top-bar guardrail near grandStair')
 assert.ok(hit(-47.5,-55.0,eye),'Missing South θ bottom-bar guardrail alongside C9')
})

test('B1 glazing stops walkers on both sides of West Dining, East Library, North Police and Under-Bridge Tims doors',()=>{
 for(const [x,z] of [[-33.0,-68.8],[-23.0,-68.8],[4.5,-68.8],[-19.0,-41.2],[-3.0,-41.2]]){
  for(const side of [-1,1]){
   assert.ok(!hit(x+side*.42,z,b1+eye),'Narrow doorway at '+[x,z])
   assert.ok(hit(x+side*1.85,z,b1+eye),'Missing glazing beside '+[x,z,side])
  }
 }
 // North Police door on x = 25.5, z = -57.2 and Under-Bridge Tims doors on x = -8.0/-14.0, z = -54.5.
 for(const [x,z] of [[25.5,-57.2],[-8.0,-54.5],[-14.0,-54.5]]){
  for(const side of [-1,1]){
   assert.ok(!hit(x,z+side*.42,b1+eye),'Narrow doorway at '+[x,z])
   assert.ok(hit(x,z+side*1.85,b1+eye),'Missing glazing beside '+[x,z,side])
  }
 }
})
