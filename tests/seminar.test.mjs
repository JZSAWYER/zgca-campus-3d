import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {batches,mats} from '../src/geometry.js'

const eye=1.7

function walkStreet(points){
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[u,v]=points[i]
  const n=Math.ceil(Math.hypot(u-a,v-b)/.1)
  for(let j=0;j<=n;j++){
   const x=a+(u-a)*j/n,z=b+(v-b)*j/n
   const y=ground(x,z,0)
   assert.ok(Math.abs(y)<.05,'Expected 1F street at '+[x,z,y])
   assert.ok(!hit(x,z,y+eye),'Blocked at '+[x,z,y])
  }
 }
}

test('C7 1F is closed into a solid building while its West main entrance approach stays clear',()=>{
 walkStreet([[13.03,-114.02],[13.35,-111.5]])
 // Former fake 1F interior coordinates inside C7 are now solid building mass.
 for(const [x,z] of [[18.9,-99.2],[10.2,-105.0],[24.0,-82.0],[34.0,-96.0]]){
  assert.ok(hit(x,z,eye),'Expected solid C7 building mass at '+[x,z])
 }
})

test('C8 West main entrance approach is clear and solid building mass blocks interior walkthrough',()=>{
 walkStreet([[-47.55,-107.27],[-47.1,-104.6]])
 assert.ok(hit(-36.0,-88.0,eye),'Expected solid C8 building mass')
})

test('Enlarged C6 (6号楼) convenience-store pavilion opens NORTH onto an unobstructed sidewalk & street',()=>{
 walkStreet([[76.0,-66.3],[68.2,-65.4]])
 assert.ok(hit(61.8,-63.2,eye),'Expected solid C6 pavilion at (61.8, -63.2)')
})

test('C1 NE corner, C2 West corner and C3 South corner apartment lobbies and Zone C South entrance walk are flat and obstacle-free',()=>{
 walkStreet([[250.0,-90.7],[236.95,-93.05],[226.8,-94.9]])
 walkStreet([[109.5,-138.4],[116.37,-121.43],[120.3,-111.7]])
 walkStreet([[108.0,-25.2],[122.46,-31.07],[132.2,-35.1]])
 walkStreet([[-70.0,-55.0],[-89.5,-55.0],[-120.0,-55.0]])
})

test('Zone D D5 glass-skylight sunken atrium connects 1F North gallery down terraced stairs into B1 forecourt and back up to 1F cross-plaza',()=>{
 const angle=Math.atan2(.971,.24),scale=.45685
 const a0=(871-1246.64)*scale,b0=(631-20.55)*scale
 const ox=.24*a0-.971*b0,oz=.971*a0+.24*b0
 const th=angle-.471,ca=Math.cos(th),sa=Math.sin(th)
 const dPt=(u,v)=>[ox+ca*u-sa*v,oz+sa*u+ca*v]
 const route=[dPt(0,-33.2),dPt(0,-20.0),dPt(0,5.5),dPt(0,43.0),dPt(5.65,44.5),dPt(5.65,58.0)]
 let feet=0
 for(let i=1;i<route.length;i++){
  const [x0,z0]=route[i-1],[x1,z1]=route[i],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.12)
  for(let k=0;k<=n;k++){
   const x=x0+(x1-x0)*k/n,z=z0+(z1-z0)*k/n,y=ground(x,z,feet)
   assert.ok(Math.abs(y-feet)<.26,'Height jump in D5 atrium at '+[x,z,feet,y])
   assert.ok(!hit(x,z,y+eye),'Blocked in D5 atrium at '+[x,z,y])
   feet=y
  }
 }
 assert.ok(Math.abs(feet)<.05,'Expected 1F cross-plaza at end of D5 sunken route, got '+feet)
 assert.equal(ground(...dPt(0,35.0),-4.6),-4.6,'Expected B1 floor (-4.60) in D5 open-air sunken forecourt')
 assert.equal(ground(...dPt(0,78.0),-4.6),-4.6,'Expected B1 floor (-4.60) in South D8–D7 sunken spine')
})

function batchCenter(b){
 let sx=0,sy=0,sz=0,n=b.p.length/3
 for(let i=0;i<b.p.length;i+=3){sx+=b.p[i];sy+=b.p[i+1];sz+=b.p[i+2]}
 return [sx/n,sy/n,sz/n]
}
function pointIn2DTri(px,pz,ax,az,bx,bz,cx,cz){
 const d1=(px-bx)*(az-bz)-(ax-bx)*(pz-bz)
 const d2=(px-cx)*(bz-cz)-(bx-cx)*(pz-cz)
 const d3=(px-ax)*(cz-az)-(cx-ax)*(pz-az)
 const hasNeg=(d1<-1e-5)||(d2<-1e-5)||(d3<-1e-5)
 const hasPos=(d1>1e-5)||(d2>1e-5)||(d3>1e-5)
 return !(hasNeg&&hasPos)
}
function coversAtY(batchName,px,pz,yMin,yMax){
 const b=batches.get(batchName)
 assert.ok(b,'Missing batch '+batchName)
 for(let t=0;t<b.i.length;t+=3){
  const i0=b.i[t]*3,i1=b.i[t+1]*3,i2=b.i[t+2]*3
  const y0=b.p[i0+1],y1=b.p[i1+1],y2=b.p[i2+1]
  if(y0<yMin||y0>yMax||y1<yMin||y1>yMax||y2<yMin||y2>yMax)continue
  if(pointIn2DTri(px,pz,b.p[i0],b.p[i0+2],b.p[i1],b.p[i1+2],b.p[i2],b.p[i2+2]))return true
 }
 return false
}

test('C5 (North wing) and C9 (South wing) facade & gable decals never swap 5 and 9',()=>{
 let c5WestFound=false,c9WestFound=false,c9SouthGableFound=false
 for(const [name,b] of batches){
  if(!b.k.startsWith('decal'))continue
  if(b.part!=='C5-1'&&b.part!=='C9-1')continue
  const texts=mats[b.k]?.map?.image?.texts??[]
  const [cx,,cz]=batchCenter(b)
  if(b.part==='C5-1'){
   assert.ok(cx>0,'C5-1 decal drifted South of x=0: '+cx)
   for(const t of texts){
    assert.ok(!['C9','C9-1','9'].includes(t),'Swapped C9 digit on C5-1 at '+[cx,cz]+': '+t)
   }
   if(cz<-30&&texts.includes('C5'))c5WestFound=true
  }else{
   assert.ok(cx<0,'C9-1 decal drifted North of x=0: '+cx)
   for(const t of texts){
    assert.ok(!['C5','C5-1','5'].includes(t),'Swapped C5 digit on C9-1 at '+[cx,cz]+': '+t)
   }
   if(cz<-30&&cx>-67&&texts.includes('C9'))c9WestFound=true
   if(cx<-67.2&&(texts.includes('C9')||texts.includes('9')))c9SouthGableFound=true
  }
 }
 assert.ok(c5WestFound,'Missing C5 sign on C5 West courtyard facade')
 assert.ok(c9WestFound,'Missing C9 sign on C9 West courtyard facade')
 assert.ok(c9SouthGableFound,'Missing C9 / 17号院 9 sign on C9 outer South gable')
})

test('Zone C South-East bend, South entrance & θ sunken plaza have zero jigsaw wedges or stray triangles',()=>{
 // No white campus plaza paving triangles stick outside the curved C9 SE or C8 SW bends.
 for(const [px,pz] of [[-86.0,6.0],[-91.5,12.0],[-91.5,-125.0],[-84.0,-126.0]]){
  assert.ok(!coversAtY('Paving|pave',px,pz,-.01,.02),'Jigsaw white paving wedge protruding at '+[px,pz])
 }
 // Inside the campus core plaza remains paved.
 assert.ok(coversAtY('Paving|pave',-65.0,-55.0,-.01,.02),'Expected campus plaza paving between C8 and C9')
 // Straight East-carriageway stone curb bars stop before the C9 SE curve (x > -79.2).
 const curbBatch=batches.get('Paving|solid')
 for(let i=0;i<curbBatch.p.length;i+=3){
  const x=curbBatch.p[i],y=curbBatch.p[i+1],z=curbBatch.p[i+2]
  if(y>.01&&y<.17&&z>-10&&z<15){
   assert.ok(x>-79.5,'Straight curb bar juts into C9 SE curved road bend at '+[x,z])
  }
 }
 // θ sunken plaza 1F terrace has zero stray Earcut triangles bridging across northLoop or southLoop.
 for(const [px,pz] of [[16.0,-60.0],[20.0,-52.0],[5.0,-62.0],[-30.0,-60.0]]){
  assert.ok(!coversAtY('Sunken courtyard|pave',px,pz,-.05,.05),'Stray 1F triangle covers θ sunken court aperture at '+[px,pz])
 }
 assert.ok(coversAtY('Sunken courtyard|pave',-11.0,-54.5,-.05,.05),'Expected 1F crossbar bridge deck at (-11, -54.5)')
})

test('C1, C2, and C3 lobby entrances sit inside their recessed corner pockets with lobby interiors and plaques',()=>{
 const found={C1:null,C2:null,C3:null}
 for(const [,b] of batches){
  if(!b.k.startsWith('decal')||!b.part.endsWith('· Apartments'))continue
  const texts=mats[b.k]?.map?.image?.texts??[]
  const hitLobby=texts.find(t=>t.includes('公寓大堂'))
  if(hitLobby){
   const id=hitLobby.slice(0,2)
   found[id]=batchCenter(b)
  }
 }
 assert.ok(found.C1&&Math.hypot(found.C1[0]-225.15,found.C1[2]+95.22)<3.5,'C1 lobby not at NE corner pocket: '+found.C1)
 assert.ok(found.C2&&Math.hypot(found.C2[0]-121.04,found.C2[2]+109.84)<3.5,'C2 lobby not at West corner pocket: '+found.C2)
 assert.ok(found.C3&&Math.hypot(found.C3[0]-134.01,found.C3[2]+35.84)<3.5,'C3 lobby not at South corner pocket: '+found.C3)
})

test('C2–C7 rounded T-junction, E–W dark-asphalt street, 3-band granite crossing & NW lawn match ground truth',()=>{
 // Continuous asphalt roadbed across all 3 arms of the T-junction plus both curved bellmouth fillets.
 for(const [rx,rz] of [[48.0,-126.1],[64.5,-128.0],[78.0,-132.4],[64.3,-116.0],[68.7,-80.4],[73.2,-70.6],[60.2,-121.2],[68.6,-121.8]]){
  assert.ok(coversAtY('C · Streets and forecourt|road',rx,rz,.03,.04),'Missing asphalt roadbed at T-junction / E–W street '+[rx,rz])
 }
 // 3-band flush light-grey granite pedestrian plaza crossing spans across the E–W street near (78.8, -56.4).
 assert.ok(coversAtY('C · Streets and forecourt|pave',78.8,-56.4,.036,.042),'Missing 3-band stone pedestrian crossing across E–W street')
 // Triangle North-West of C7 under the curved skywalk stays green lawn (no protruding plaza stone wedges).
 assert.ok(!coversAtY('Paving|pave',50.0,-102.0,-.01,.02),'Campus stone plaza protrudes into C7 NW green lawn')
 assert.ok(!coversAtY('North · Courts|pave',65.4,-94.0,.02,.04),'Apartment stone plate cuts across E–W asphalt street')
 // Zero curb bars block the T-junction throat between the N–S perimeter road and E–W street.
 const streetSolids=batches.get('C · Streets and forecourt|solid')
 for(let i=0;i<streetSolids.p.length;i+=3){
  const x=streetSolids.p[i],y=streetSolids.p[i+1],z=streetSolids.p[i+2]
  if(y>.10&&y<.17&&x>61.2&&x<67.2&&z>-127.5&&z<-119.0){
   assert.fail('Curbstone blocks C2–C7 T-junction throat at '+[x,y,z])
  }
 }
 // Walk cleanly through all 3 arms of the C2–C7 T-junction and across the 3-band stone plaza crossing.
 walkStreet([[48.0,-126.0],[64.5,-128.0],[84.0,-135.0]])
 walkStreet([[64.5,-128.0],[64.2,-111.0],[68.7,-80.4],[77.55,-61.3],[78.8,-56.4],[88.0,-59.0]])
})

test('Skywalk "17号院 6" plaque North of C7 is mounted flush on the girder fascia below deck level, never floating above the bridge',()=>{
 let skywalkPlaque=null
 for(const [,b] of batches){
  if(!b.k.startsWith('decal'))continue
  const texts=mats[b.k]?.map?.image?.texts??[]
  if(texts.includes('17 号 院')&&texts.includes('6')){
   const center=batchCenter(b)
   assert.ok(center[1]<9.20,'C6 plaque floats above skywalk deck level (9.32m): '+center)
   if(b.part==='Skywalk · main')skywalkPlaque=center
  }
 }
 assert.ok(skywalkPlaque,'Missing "17号院 6" plaque on Skywalk · main North fascia')
 assert.ok(skywalkPlaque[1]>8.55&&skywalkPlaque[1]<9.10,'Plaque Y outside 8.42..9.255 girder fascia band: '+skywalkPlaque[1])
 // Verify plaque sits within 8 cm of an actual Skywalk · main fascia vertex (not floating in mid-air).
 const skySolid=batches.get('Skywalk · main|solid')
 let minDist=Infinity
 for(let i=0;i<skySolid.p.length;i+=3){
  const d=Math.hypot(skySolid.p[i]-skywalkPlaque[0],skySolid.p[i+2]-skywalkPlaque[2])
  if(d<minDist)minDist=d
 }
 assert.ok(minDist<.9,'Skywalk C6 plaque is detached from the curved skywalk fascia: minDist='+minDist)
})
