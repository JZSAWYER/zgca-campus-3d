import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {batches,obstacles} from '../src/geometry.js'
import {avenues,atRoad,nodes,onRoad,opening} from '../src/streetGrid.js'
import {promenade,flights} from '../src/highline.js'
import {ground,hit} from '../src/walking.js'

function quads(name){
 const {p}=batches.get(name)
 assert.ok(p.length>0&&p.length%12===0,name)
 return Array.from({length:p.length/12},(_,i)=>
  [0,3,6,9].map(j=>[p[12*i+j],p[12*i+j+2]]))
}

test('Every avenue meets its neighbours at a shared open junction',()=>{
 const connected=new Set([avenues[0]])
 for(const node of nodes){
  assert.ok(opening(...node)&&onRoad(...node),String(node))
 }
 for(const current of connected){
  for(const p of [current.route[0],current.route.at(-1)]){
   if(!onRoad(...p,0,current.id))continue
   assert.ok(opening(...p)&&avenues.some(r=>r!==current&&r.route.includes(p)),
    'Unconnected road end at '+p)
  }
  for(const other of avenues){
   if(nodes.some(p=>current.route.includes(p)&&other.route.includes(p)))connected.add(other)
  }
 }
 assert.equal(connected.size,avenues.length)
})

function continuous(q,previous){
 if(previous){
  assert.deepEqual(q[0],previous[1])
  assert.deepEqual(q[3],previous[2])
 }
 for(let i=0;i<4;i++){
  const [x,z]=q[i],[u,v]=q[(i+1)%4],[r,s]=q[(i+2)%4]
  assert.ok((u-x)*(s-z)<(v-z)*(r-x),'Folded strip at '+[x,z])
 }
}

test('Roads and sidewalks join edge to edge without folding over on bends',()=>{
 for(const surface of ['road','pave']){
  const strips=quads('District streets|'+surface)
  let index=0
  for(const run of avenues){
   let previous
   for(const {a,b,from,l} of run.rows){
    const q=strips[index++]
    continuous(q,previous)
    const [x,z]=atRoad(run,from+l/2)
    assert.ok(Math.hypot(x-(a[0]+b[0])/2,z-(a[1]+b[1])/2)<1e-8)
    assert.ok(onRoad(x,z),'Missing carriageway at '+[x,z])
    previous=q
   }
  }
  assert.equal(index,strips.length)
 }
})

// Separating axes catch crossings even if no corner falls inside either
// polygon. Use the actual mitered road mesh and the rotated collision boxes.
function overlaps(q,{x,z,c,s,w,d}){
 const points=q.map(([u,v])=>[(u-x)*c+(v-z)*s,(v-z)*c-(u-x)*s])
 function separated(a,b){
  const extent=w*Math.abs(a)+d*Math.abs(b)
  return points.every(([u,v])=>u*a+v*b>=extent)||
         points.every(([u,v])=>u*a+v*b<=-extent)
 }
 return !separated(1,0)&&!separated(0,1)&&!points.some(([u,v],i)=>{
  const [r,t]=points[(i+1)%4]
  return separated(v-t,r-u)
 })
}

test('Buildings and bridge piers stay clear of streets, sidewalks and the estate lane',()=>{
 const ground=obstacles.filter(o=>o.base<.2&&o.top>1.6)
 for(const name of ['District streets|road','District streets|pave','East · terraces|road']){
  for(const q of quads(name)){
   const hit=ground.find(o=>overlaps(q,o))
   if(hit)assert.fail(name+' intersects obstacle at '+[hit.x,hit.z]+' near '+q[0])
  }
 }
})

test('Each apartment roof covers its own ground footprint and no adjoining building',()=>{
 const ground=obstacles.filter(o=>o.base<.2&&o.top>1.6)
 for(const [part,count] of [['East · apartments',14],['East · terraces',10],['Feicui · north court',14]]){
  const roofs=quads(part+'|roof')
  assert.equal(roofs.length,count,part)
  const buildings=new Set()
  for(const q of roofs){
   const matches=ground.filter(o=>overlaps(q,o))
   assert.equal(matches.length,1,'Unexpected footprint count near '+q[0])
   buildings.add(matches[0])
  }
  assert.equal(buildings.size,count,part)
 }
})

// Clip each bridge triangle in plan, retaining the 3D intersections.
// This catches a sloping arm over a lane even if its stem clears the kerb.
function clip(vertices,[x,,z],[u,,v]){
 const side=([a,,b])=>(a-x)*(v-z)-(b-z)*(u-x)
 const result=[]
 for(let i=0;i<vertices.length;i++){
  const a=vertices[i],b=vertices[(i+1)%vertices.length],s=side(a),t=side(b)
  if(s>=0)result.push(a)
  if((s<0)!==(t<0))result.push(a.map((k,j)=>k+(b[j]-k)*s/(s-t)))
 }
 return result
}

function* triangles({i,p}){
 for(let j=0;j<i.length;j+=3){
  const q=i.slice(j,j+3).map(k=>p.slice(3*k,3*k+3))
  const x=q.map(v=>v[0]),z=q.map(v=>v[2])
  yield {q,x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...z),z1:Math.max(...z)}
 }
}

test('The rendered piers, braces, deck and stairs clear every carriageway by at least 5 m',()=>{
 const lanes=[]
 for(const b of batches.values())if(b.k==='road')lanes.push(...triangles(b))
 for(const name of ['main','spur 1','spur 2','spur 3','spur 4','spur 5','spur 6','stairs']){
  const mesh=batches.get('Skywalk · '+name+'|solid')
  let clearance=Infinity
  for(const face of triangles(mesh)){
   if(face.q.every(p=>p[1]>8.4))continue
   for(const lane of lanes){
    if(face.x1<lane.x0||face.x0>lane.x1||face.z1<lane.z0||face.z0>lane.z1)continue
    let cut=face.q
    for(let i=0;i<3;i++)cut=clip(cut,lane.q[i],lane.q[(i+1)%3])
    for(const [x,y,z] of cut){
     clearance=Math.min(clearance,y-lane.q[0][1])
     assert.ok(clearance>=5,name+' clearance '+clearance+' m at '+[x,z])
    }
   }
  }
  if(name==='main')assert.ok(Number.isFinite(clearance),'No crossing detected')
 }
})

test('Main and spur soffits have continuous outside edges and clear the buildings',()=>{
 const walls=obstacles.filter(o=>o.base<8&&o.top>8.34)
 for(const [i,line] of promenade.entries()){
  const name='Skywalk · '+(i?'spur '+i:'main')+'|solid'
  const {p,n}=batches.get(name),bottom=line.y-.95-(line.track?0:.026)
  let previous,count=0
  for(let j=0;j<p.length;j+=12){
   if(n[j+1]>-.99||Math.abs(p[j+1]-bottom)>1e-6)continue
   const q=[9,6,3,0].map(k=>[p[j+k],p[j+k+2]])
   continuous(q,previous)
   const wall=walls.find(o=>overlaps(q,o))
   if(wall)assert.fail(name+' enters building at '+[wall.x,wall.z])
   previous=q
   count++
  }
  assert.equal(count,line.rows.length-1,name)
 }
})

test('Stair landings align across both lanes and the wider D9 shoulders have guards',()=>{
 let count=0
 for(const {a,b,h,w} of flights){
  const end=promenade.flatMap(l=>[l.rows[0],l.rows.at(-1)])
   .find(r=>Math.hypot(r.p[0]-b[0],r.p[1]-b[1])<1e-6)
  if(!end)continue // The tea-house stairs connect through their own landing.
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L
  assert.ok(Math.abs(c*end.t[1]-s*end.t[0])<1e-6,'Skew stair head at '+b)
  const point=(u,v)=>[b[0]+c*u-s*v,b[1]+s*u+c*v]
  for(const side of [-1,1]){
   for(let i=-20;i<=20;i++){
    const p=point(i*.05,side*Math.min(2.22,w/2-.8))
    assert.ok(Math.abs(ground(...p,h)-h)<.07&&!hit(...p,h+1.68),'Stair seam at '+p)
   }
   if(end===promenade[0].rows[0])assert.ok(hit(...point(0,side*3.1),h+1.68))
  }
  count++
 }
 assert.equal(count,5)
})

test('Both sides of every ordinary stair have the same 60 risers',()=>{
 const {p,n}=batches.get('Skywalk · stairs|solid')
 for(const {a,b,w,h,y} of flights.filter(f=>f.w<6)){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L
  const steps=[]
  for(let j=0;j<p.length;j+=12){
   if(n[j+1]<.99)continue
   const x=p[j]-a[0],z=p[j+2]-a[1],u=x*c+z*s,v=z*c-x*s
   if(u<-.001||u>L||Math.abs(v-w/2)>.001)continue
   const depth=Math.hypot(p[j]-p[j+3],p[j+2]-p[j+5])
   const width=Math.hypot(p[j]-p[j+9],p[j+2]-p[j+11])
   if(Math.abs(width-w)<.001&&depth>.2&&depth<.4)steps.push(p[j+1])
  }
  assert.equal(steps.length,60,'Full-width steps at '+a)
  steps.forEach((level,i)=>assert.ok(Math.abs(level-y-(h-y)*(i+1)/60)<1e-6))
 }
})
