import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {batches} from '../src/geometry.js'
import {c7Plan,c8Plan} from '../src/courtWings.js'
import {places} from '../src/places.js'

// Metres in C7's local frame. The vestibule starts at (0,0) and
// reaches the inclined curtain wall at z ≈ 4.77.
const c=Math.cos(-.09),s=Math.sin(-.09)
const world=(x,z)=>[8+c*x-s*z,-84+s*x+c*z]

function walk(points,{stage=false}={}){
 let floor=0
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[u,v]=points[i]
  const n=Math.ceil(Math.hypot(u-a,v-b)/.08)
  for(let j=0;j<=n;j++){
   const x=a+(u-a)*j/n,z=b+(v-b)*j/n
   const [X,Z]=world(x,z)
   const next=ground(X,Z,floor+.01)
   const where='C7 local ('+x.toFixed(2)+', '+z.toFixed(2)+')'
   assert.ok(!hit(X,Z,floor+1.7)&&!hit(X,Z,next+1.7),'Blocked at '+where)
   assert.ok(Math.abs(next-floor)<.36,'Sudden floor change at '+where)
   // The only raised walking surface is the stage at the far wall.
   if(!stage||x>-16.4)assert.ok(Math.abs(next)<.01,'Unexpected floor at '+where)
   if(stage&&x< -16.9)assert.ok(Math.abs(next-.343)<.01,'Missing stage at '+where)
   floor=next
  }
 }
 assert.ok(Math.abs(floor)<.01,'The route should end on the ground floor')
}

test('C7 front door and central passage stay clear across the walking width',()=>{
 for(const x of [-1.52,0,1.52])walk([[x,7.65],[x,-20.15]])
})

test('Walk from outside C7 through the lecture hall, onto the stage and out the rear aisle',()=>{
 walk([[0,7.65],[0,-3.64],[-4.195,-3.64],[-4.195,-11.2],[-17.85,-11.2],
  [-4.195,-11.2],[-4.195,-18.5],[0,-18.5],[0,7.65]],{stage:true})
})

test('Walk into the study area and reach the meeting table and both internal doorways',()=>{
 walk([[0,7.65],[0,-3.64],[4.53,-3.64],[11.38,-3.64],[11.38,-10],
  [3.5,-10],[17,-10],[11.49,-10.77],[11.38,-19.064],[0,-19.064],[0,7.65]])
})

test('C7 glazing, room dividers and furniture still stop a pedestrian',()=>{
 for(const [x,z] of [[-5,0],[5,0],[-2.22,-10],[2.22,-10],[-14.95,-6.315],
  [6.85,-6.919],[6.85,-15.27],[0,-20.8]]){
  assert.ok(hit(...world(x,z),1.7),'Missing collision at C7 local '+[x,z])
 }
})

function contains(plan,x,z){
 let inside=false
 for(let i=0;i<plan.length;i++){
  const [a,b]=plan[i],[u,v]=plan[(i+1)%plan.length]
  if((b>z)!==(v>z)&&x<a+(u-a)*(z-b)/(v-b))inside=!inside
 }
 return inside
}

test('C7 furnishings, stage and rear walls fit the angled shell',()=>{
 let count=0
 for(const {part,p} of batches.values()){
  if(part!=='C7 · seminar')continue
  for(let i=0;i<p.length;i+=3){
   if(!contains(c7Plan,p[i],p[i+2]))assert.fail('C7 interior extends beyond facade at '+p.slice(i,i+3))
   count++
  }
 }
 assert.ok(count>0,'C7 interior geometry was not generated')
})

test('C7 and C8 entrance views are on unobstructed outdoor paving',()=>{
 for(const [id,plan] of [['c7',c7Plan],['c8',c8Plan]]){
  const [x,y,z]=places.find(place=>place[2]===id)[3]
  assert.ok(!contains(plan,x,z),id+' view is inside the building')
  assert.ok(!hit(x,z,y),id+' view is obstructed')
  assert.equal(ground(x,z,.01),0,id+' view is above a cutout')
 }
})

// Shoot from the fixed glass line to the middle of each tilted sash.
// A projecting aluminium fin or a stone panel in this swept space makes
// the opening impossible, even though no pedestrian collision is involved.
test('Top-hung windows clear the cladding and the copper fins',()=>{
 const ray=new Ray(),a=new Vector3(),b=new Vector3(),c=new Vector3(),point=new Vector3()
 for(const id of ['C5-1','C9','C7 · court','C8 · court']){
  const glass=batches.get(id+'|glass'),solid=batches.get(id+'|solid')
  let tested=0
  for(let i=0;i<glass.i.length;i+=6){
   const offset=glass.i[i]*3
   if(Math.abs(glass.n[offset+1])<.1||Math.abs(glass.n[offset+1])>.4)continue
   const corner=j=>new Vector3().fromArray(glass.p,3*glass.i[i+j])
   const centre=corner(0).lerp(corner(2),.5)
   const across=corner(1).sub(corner(0))
   const normal=new Vector3().fromArray(glass.n,offset)
   normal.y=0
   normal.normalize()
   for(const t of [-.45,0,.45]){
    ray.set(centre.clone().addScaledVector(across,t).addScaledVector(normal,-.207),normal)
    for(let j=0;j<solid.i.length;j+=3){
     a.fromArray(solid.p,3*solid.i[j])
     b.fromArray(solid.p,3*solid.i[j+1])
     c.fromArray(solid.p,3*solid.i[j+2])
     if(Math.max(a.y,b.y,c.y)<centre.y||Math.min(a.y,b.y,c.y)>centre.y)continue
     if(ray.intersectTriangle(a,b,c,false,point)&&point.distanceTo(ray.origin)<.216)
      assert.fail(id+' obstructed sash at '+centre.toArray().join(', '))
    }
   }
   tested++
  }
  assert.ok(tested>0,id+' is missing its opening sashes')
 }
})
