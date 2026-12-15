import {test} from 'node:test'
import assert from 'node:assert/strict'
import {avenues,atRoad,nodes,opening} from '../src/streetGrid.js'
import {batches,tint} from '../src/geometry.js'
import {streets} from '../src/streets.js'

const cars=[]
streets((x,z,a)=>cars.push([x,z,a]))
const eps=1e-6

// Read the emitted geometry, keeping quads intact and arrow triangles separate.
function faces(kind){
 const {p,u,c,i}=batches.get('District streets|'+kind)
 const out=[]
 for(let j=0;j<i.length;){
  const k=i[j],quad=i[j+3]===k,n=quad?4:3,tail=k+n-1
  const q=Array.from({length:n},(_,l)=>[p[3*(k+l)],p[3*(k+l)+2]])
  const x=q.map(v=>v[0]),z=q.map(v=>v[1])
  out.push({kind,q,y:p[3*k+1],uv:u.slice(2*k,2*(k+n)),color:c.slice(3*tail,3*tail+3).join(),
   x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...z),z1:Math.max(...z)})
  j+=quad?6:3
 }
 return out
}
const colors=(...hex)=>{
 const set=new Set(hex.map(c=>tint(c).toArray().join()))
 return f=>set.has(f.color)
}
const lines=faces('line'),solid=faces('solid'),grass=faces('lawn')
const paint=colors('eeeae1','dcb053'),stone=colors('b5b1ac','c3bfb9','87827d')
const stripes=lines.filter(colors('e5e4dd'))
const bars=lines.filter(colors('ebebe7'))
const arrows=lines.filter(colors('e9e7e0'))
const curbs=solid.filter(stone)
const center=({q})=>[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2]

test('Mitred kerbs, mortar, gutters, medians and paint share edges and texture phase through bends',()=>{
 const tracks=new Map()
 function track(f,height,scale=8){
  const run=avenues.find(r=>Math.abs(f.y-(.078+.004*r.id+height))<eps)
  const uv=f.uv.map(n=>n*scale)
  const name=[run.id,height,uv[1],uv[7]].join()
  const start=uv[0],end=uv[2]
  const row=run.rows.find(r=>start>=r.from-eps&&end<=r.from+r.l+eps)
  assert.ok(row&&end>start,'Strip crosses a bend or folds back at '+f.q[0])
  for(const [i,[x,z]] of f.q.entries()){
   const offset=(z-row.a[1])*row.c-(x-row.a[0])*row.s
   assert.ok(Math.abs(offset-uv[2*i+1])<eps,'Detached strip at '+[x,z])
  }
  if(!tracks.has(name))tracks.set(name,[])
  tracks.get(name).push({start,end,q:f.q,run,dashed:Math.abs(uv[1]-uv[7]-.114)<eps})
 }
 curbs.forEach(f=>track(f,.117))
 solid.filter(colors('767479')).forEach(f=>track(f,.004))
 solid.filter(colors('c3bdaf')).forEach(f=>track(f,.105))
 grass.forEach(f=>track(f,.078,3))
 lines.filter(paint).forEach(f=>track(f,.009))
 assert.ok(curbs.length>7000&&grass.length>100)
 let joins=0
 for(const pieces of tracks.values()){
  pieces.sort((a,b)=>a.start-b.start)
  for(let j=1;j<pieces.length;j++){
   const prev=pieces[j-1],{q,start,run,dashed}=pieces[j]
   const gap=start-prev.end
   // Lane dashes have an intentional 3.72 metre space. Longer breaks
   // are permitted only at driveways, crossings and road junctions.
   if(gap>eps){
    if(dashed&&Math.abs(gap-3.72)<eps)continue
    const [x,z]=atRoad(run,(start+prev.end)/2)
    assert.ok(gap>4&&opening(x,z,5),'Unexpected break at '+[x,z]+' of '+gap+' m')
    continue
   }
   assert.ok(Math.abs(gap)<eps,'Overlapping strip at '+q[0])
   assert.deepEqual(q[0],prev.q[1])
   assert.deepEqual(q[3],prev.q[2])
   joins++
  }
 }
 assert.ok(joins>8500)
})

test('Every exposed kerb end closes to the sidewalk and every internal joint has exactly two neighbours',()=>{
 const edges=new Map()
 function edge(a,b){
  const k=[a.join(),b.join()].sort().join('|')
  edges.set(k,(edges.get(k)||0)+1)
 }
 for(const {q} of curbs){
  edge(q[0],q[3])
  edge(q[1],q[2])
 }
 // The median walls rest on asphalt, the outside kerbs on the lower paving.
 for(const {q,y} of solid.filter(colors('a7a098'))){
  if(y<.07)edge(q[2],q[3])
 }
 for(const [key,n] of edges)assert.equal(n,2,'Open or doubled kerb end at '+key)
})

function overlap(a,b){
 if(a.x1<=b.x0||a.x0>=b.x1||a.z1<=b.z0||a.z0>=b.z1)return false
 // Each horizontal polygon is convex and wound with its normal up.
 function separated(p,q){
  return p.some(([x,z],i)=>{
   const [u,v]=p[(i+1)%p.length]
   return q.every(([s,t])=>(u-x)*(t-z)-(v-z)*(s-x)>=-eps)
  })
 }
 return !separated(a.q,b.q)&&!separated(b.q,a.q)
}

test('Paint clears medians, kerbs, grilles and other paint, including on the tightest bends',()=>{
 const objects=[...lines,...grass,...curbs,...solid.filter(colors('c3bdaf','767479','413e3c','777570'))]
 objects.sort((a,b)=>a.x0-b.x0)
 for(const [i,a] of objects.entries()){
  for(let j=i+1;j<objects.length&&objects[j].x0<a.x1;j++){
   const b=objects[j]
   if(a.kind!=='line'&&b.kind!=='line')continue
   if(overlap(a,b))assert.fail('Overlapping '+a.kind+' and '+b.kind+' near '+a.q[0]+' / '+b.q[0])
  }
 }
 const roads=faces('road')
 for(const stripe of stripes){
  assert.equal(roads.filter(r=>overlap(stripe,r)).length,1,'Crossing in another road at '+stripe.q[0])
  for(const p of stripe.q)assert.ok(!opening(...p,.25),'Crossing in gate at '+p)
 }
})

test('Each approach has one full crossing, a stop line on the incoming side and arrows for its real exits',()=>{
 let count=0
 for(const run of avenues)for(const row of run.rows)for(const dir of [-1,1]){
  const node=dir===1?row.a:row.b
  if(!nodes.includes(node))continue
  count++
  const h=run.width/2,lanes=h>=12?3:h>=8?2:1
  const u=-row.c*dir,v=-row.s*dir
  const distance=([x,z])=>(node[0]-x)*u+(node[1]-z)*v
  const side=([x,z])=>(z-node[1])*u-(x-node[0])*v
  const stops=bars.map(center).filter(p=>distance(p)>17&&distance(p)<35&&Math.abs(side(p))<h)
  assert.equal(stops.length,1,'Stop line count at '+node)
  assert.ok(Math.abs(side(stops[0])-h/2)<.25,'Wrong stop line side at '+node)
  const d=distance(stops[0])-3
  const crossing=stripes.map(center).filter(p=>Math.abs(distance(p)-d)<eps&&Math.abs(side(p))<h)
  assert.equal(crossing.length,Math.floor((run.width-.5)/.9),'Short crossing at '+node)
  const exits=new Set()
  for(const {route} of avenues){
   const k=route.indexOf(node)
   if(k<0)continue
   for(const p of [route[k-1],route[k+1]]){
    if(!p||p===row.a||p===row.b)continue
    const dx=p[0]-node[0],dz=p[1]-node[1]
    const angle=Math.atan2(u*dz-v*dx,u*dx+v*dz)
    exits.add(Math.abs(angle)<Math.PI/5?0:Math.sign(angle))
   }
  }
  const seen=new Set()
  for(let j=0;j<lanes;j++){
   const t=(dir>0?row.from:row.from+row.l)+dir*(d+8)
   const [x,z,a]=atRoad(run,t,-dir*h*(j+.5)/lanes)
   const c=-dir*Math.cos(a),s=-dir*Math.sin(a)
   const tips=arrows.flatMap(f=>f.q).map(([X,Z])=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s])
    .filter(([dx,dz])=>Math.abs(dx)<2.5&&Math.abs(dz)<1.5)
   assert.ok(tips.some(([dx,dz])=>dx<-2&&Math.abs(dz)<.15),'Missing incoming shaft at '+[x,z])
   const directions=tips.filter(([dx,dz])=>dx>2||Math.abs(dz)>1).map(([dx,dz])=>dx>2?0:Math.sign(dz))
   assert.ok(directions.length>0,'No arrowhead at '+[x,z])
   for(const turn of directions){
    if(lanes>1&&exits.size>1&&turn)assert.equal(j,turn<0?0:lanes-1)
    seen.add(turn)
   }
  }
  assert.deepEqual(seen,exits,'Arrow leads to a missing road at '+node)
 }
 assert.equal(count,37)
 assert.equal(bars.length,count)
})

test('Vehicles follow right-hand lanes and leave zebra crossings clear',()=>{
 assert.ok(cars.length>35)
 for(const [x,z,a] of cars){
  assert.ok(avenues.some(({rows,width})=>rows.some(({a:[u,v],c,s,l})=>{
   const d=(x-u)*c+(z-v)*s,r=(z-v)*c-(x-u)*s
   return d>=0&&d<=l&&Math.abs(r)<width/2-1&&r*(Math.cos(a)*c+Math.sin(a)*s)>1
  })))
  for(const f of stripes)assert.ok(Math.hypot(center(f)[0]-x,center(f)[1]-z)>5)
 }
})
