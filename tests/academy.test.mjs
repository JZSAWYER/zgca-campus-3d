import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Ray} from 'three'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {ground,hit} from '../src/walking.js'
import {c7Plan,c8Plan} from '../src/courtWings.js'

const frame=(x,z,a)=>(u,v)=>[x+Math.cos(a)*u-Math.sin(a)*v,z+Math.sin(a)*u+Math.cos(a)*v]
const deck=frame(51,-59.5,-Math.atan(.5)),c5=frame(12,0,-.128)
const c7=frame(8,-84,-.09),c8=frame(-36.05,-72.3,-Math.atan2(4.2,24.1))
function walk(points,from,to){
 let floor=from
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i],n=Math.ceil(Math.hypot(u-x,v-z)/.072)
  for(let j=0;j<=n;j++){
   const a=x+(u-x)*j/n,b=z+(v-z)*j/n,h=ground(a,b,floor)
   const where=[a,h,b].map(x=>x.toFixed(3))
   assert.ok(Math.abs(h-floor)<.13,'Floor discontinuity at '+where)
   assert.ok(!hit(a,b,h+1.7)&&!hit(a,b,floor+1.7),'Blocked at '+where)
   floor=h
  }
 }
 assert.ok(Math.abs(floor-to)<.03,'Unexpected destination level '+floor)
}
function both(points,from=0,to=from){
 walk(points,from,to)
 walk([...points].reverse(),to,from)
}
test('Step from the running deck into 5301 and return via either door',()=>{
 for(const z of [-25,-9]){
  both([deck(6.8,1),deck(7.29,13),deck(7.29,16.63),deck(2.712,16.63),deck(2.712,22.15),
   c5(56.25,-32.69),c5(54.69,z),c5(47.7,z),c5(47.7,-17),c5(31.685,-17)],9.32)
 }
 assert.ok(hit(...c5(50.6,-17),11.02))
 assert.ok(hit(...c5(38.44,-22.769),11.02))
})
test('5301 seat arms clear both sides of the display columns',()=>{
 const {p}=batches.get('C5 · 5301|C7-oak')
 for(const side of [-1,1]){
  const [x,z]=c5(38.44,-17-side*5.769)
  let nearest=Infinity
  for(let i=0;i<p.length;i+=3){
   const y=p[i+1]-9.32
   if(y<.15||y>.68)continue
   const dx=p[i]-x,dz=p[i+2]-z
   const u=dx*Math.cos(.128)-dz*Math.sin(.128)
   const v=dx*Math.sin(.128)+dz*Math.cos(.128)
   if(Math.abs(u)<.55)nearest=Math.min(nearest,Math.abs(v))
  }
  assert.ok(nearest>.57&&nearest<1,'Seat arm distance from column centre '+nearest)
 }
})
test('Reach the C7 assembly hall by the return stair through the study room',()=>{
 const points=[[0,7],[0,-3.64],[11.38,-3.64],[11.38,-9.92],[23.51,-9.92],
  [23.51,3.56],[26.91,3.56],[26.91,-9.53],[0,-9.53],[0,-2.42],[0,-17.3]]
 both(points.map(p=>c7(...p)),0,9.32)
 assert.ok(hit(...c7(25.22,1),6.1),'Stair divider is not solid')
 assert.ok(hit(...c7(23.513,-8.11),11.02),'Missing 3F stair guard')
})
test('C8 entrance, curved lounge, both exhibition lanes and the reception aisle connect',()=>{
 const entry=[[0,1.72],[0,-7],[.5,-7]]
 for(const tail of [[[4.861,-7]],[[0,-13.5],[-2.3,-13.5],[-22,-13.48],[-24.795,-12.94],[-39.81,-12.94]],
  [[.466,-21.63],[-19,-21.63],[-22,-21.63],[-22,-13.14]]])
  both([...entry,...tail].map(p=>c8(...p)))
 for(const p of [[-13.76,-17.09],[5.74,-10.46],[-27.658,-10.646],[-41.44,-11.93]])
  assert.ok(hit(...c8(...p),1.7),'Unprotected furniture '+p)
})
test('Both curved glass screens in C8 block approaches at the panel joints',()=>{
 for(const side of [-1,1]){
  const a=side*(.591+6*(1.874-.591)/13)
  const point=r=>c8(5.74-r*Math.cos(a),-7+r*Math.sin(a))
  assert.ok(hit(...point(3.842),1.7),'Missing glass collision on side '+side)
  assert.ok(!hit(...point(4.04),1.7),'Blocked outside glass on side '+side)
 }
})
test('The reception cross aisle leads to the stage and the rear screen view in both directions',()=>{
 const hall=(x,z)=>c8(-32.394-x,-12.941-z)
 both([c8(-21.72,-12.941),hall(0,0),hall(0,-8.563),hall(0,8.38)])
 assert.ok(Math.abs(ground(...hall(0,-10.1),0)-.447)<.01)
 assert.ok(hit(...hall(4.91,-9.72),2.14),'Keyboard is not solid')
})
test('Ceiling fittings face down and each display occupies a distinct plane',()=>{
 const screens=new Set(['convocation','education','assembly','assemblyColumn','assemblyRelay','assemblyWall','C7-screen','welcomeEvent'])
 const surfaces=new Set()
 for(const {p,n,k} of batches.values()){
  if(!screens.has(k)&&k!=='ceilingUnits')continue
  for(let i=0;i<p.length;i+=12){
   if(k==='ceilingUnits')assert.ok(n[i+1]<-.99,'Upturned ceiling fitting')
   const quad=p.slice(i,i+12).map(v=>v.toFixed(4)).join(',')
   assert.ok(!surfaces.has(quad),'Duplicate surface in '+k)
   surfaces.add(quad)
  }
 }
 assert.ok(surfaces.size>100)
})
test('All new C7 and C8 interior geometry fits within the surveyed shell',()=>{
 for(const [group,plan] of [['C7 · assembly',c7Plan],['C8 · exhibition',c8Plan]]){
  let count=0
  for(const {part,p} of batches.values()){
   if(part!==group)continue
   for(let k=0;k<p.length;k+=3){
    const x=p[k],z=p[k+2]
    let inside=false
    for(let i=0,j=plan.length-1;i<plan.length;j=i++){
     const [a,b]=plan[i],[u,v]=plan[j]
     if((b>z)!==(v>z)&&x<a+(u-a)*(z-b)/(v-b))inside=!inside
    }
    if(!inside)assert.fail(group+' projects beyond facade at '+p.slice(k,k+3))
    count++
   }
  }
  assert.ok(count>0)
 }
})
// Collision checks alone would miss intact glass or an invisible soffit
// covering a newly opened threshold. Shoot across the true triangle soup.
test('New entrances are also open in the rendered mesh',()=>{
 const v=new Vector3(),a=v.clone(),b=v.clone(),c=v.clone(),ray=new Ray()
 for(const [p,q,y] of [[deck(7.3,12.96),deck(7.3,16.73),11.02],[deck(2.71,18),c5(56.25,-31.89),11.02],
  [c7(19.681,-9.929),c7(23.51,-9.929),1.7],[c8(0,1.625),c8(0,-2.367),1.7]]){
  const length=Math.hypot(q[0]-p[0],q[1]-p[1])
  ray.origin.set(p[0],y,p[1]);ray.direction.set(q[0]-p[0],0,q[1]-p[1]).normalize()
  for(const {part,p:vertices,i} of batches.values()){
   if(!/^C[578]/.test(part))continue
   for(let j=0;j<i.length;j+=3){
    a.fromArray(vertices,i[j]*3);b.fromArray(vertices,i[j+1]*3);c.fromArray(vertices,i[j+2]*3)
    if(ray.intersectTriangle(a,b,c,false,v)&&ray.origin.distanceTo(v)<length)
     assert.fail(part+' closes an open door at '+v.toArray())
   }
  }
 }
})
