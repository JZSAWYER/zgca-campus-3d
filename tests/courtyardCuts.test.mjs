import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {basement,openToSky,voids} from '../src/courtPlan.js'
import {northVoid} from '../src/lowerNorth.js'

// The paving mesh, the landscape below it and the public walking surface
// have all had different cut-outs in the past. Inspect the actual triangles.
function layer(id,level){
 const {i:indices,p}=batches.get(id),out=[]
 for(let i=0;i<indices.length;i+=3){
  const k=indices[i]*3,l=indices[i+1]*3,m=indices[i+2]*3
  if(p[k+1]===level&&p[l+1]===level&&p[m+1]===level)
   out.push([[p[k],p[k+2]],[p[l],p[l+2]],[p[m],p[m+2]]])
 }
 assert.ok(out.length)
 return out
}
function area(loop){
 let sum=0
 for(let i=0;i<loop.length;i++){
  const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length]
  sum+=x*v-z*u
 }
 return Math.abs(sum)*.5
}
function contains(loop,x,z){
 let inside=false
 for(let i=0;i<loop.length;i++){
  const [a,b]=loop[i],[c,d]=loop[(i+1)%loop.length]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
 }
 return inside
}
const landscape=layer('Edges|lawn',-.078),paving=layer('Paving|pave',0)
const terrace=layer('Sunken courtyard|pave',0)
test('The C5 deck excludes the full areas of both gardens and the small light well',()=>{
 const expected=area(basement)-voids.reduce((sum,loop)=>sum+area(loop),0)
 const actual=terrace.reduce((sum,triangle)=>sum+area(triangle),0)
 assert.ok(Math.abs(actual-expected)<.0001,[actual,expected].join(' vs '))
})
test('Neither paving nor the buried landscape caps the open courts',()=>{
 const cover=[...paving,...landscape]
 for(const region of [basement,northVoid]){
  const xs=region.map(p=>p[0]),zs=region.map(p=>p[1])
  for(let x=Math.min(...xs)+.127;x<Math.max(...xs);x+=.61){
   for(let z=Math.min(...zs)+.18;z<Math.max(...zs);z+=.73){
    if(!contains(region,x,z))continue
    assert.ok(!cover.some(tri=>contains(tri,x,z)),'Uncut surface at '+[x,z])
    if(region===basement){
     const count=terrace.filter(tri=>contains(tri,x,z)).length
     assert.equal(count,openToSky(x,z)?0:1,'Incorrect deck layers at '+[x,z])
    }
   }
  }
 }
})
