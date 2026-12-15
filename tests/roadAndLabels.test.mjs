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

function coversAtY(batchKey,px,pz,yMin,yMax){
 const b=batches.get(batchKey)
 if(!b)return false
 const P=b.p,I=b.i
 for(let t=0;t<I.length;t+=3){
  const i0=I[t]*3,i1=I[t+1]*3,i2=I[t+2]*3
  const y=(P[i0+1]+P[i1+1]+P[i2+1])/3
  if(y<yMin||y>yMax)continue
  const ax=P[i0],az=P[i0+2],bx=P[i1],bz=P[i1+2],cx=P[i2],cz=P[i2+2]
  const d1=(px-bx)*(az-bz)-(ax-bx)*(pz-bz)
  const d2=(px-cx)*(bz-cz)-(bx-cx)*(pz-cz)
  const d3=(px-ax)*(cz-az)-(cx-ax)*(pz-az)
  if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))return true
 }
 return false
}

test('C5 (North wing) and C9 (South wing) facade & gable decals never swap 5 and 9',()=>{
 let c5Count=0,c9Count=0
 for(const [,b] of batches){
  if(!b.k.startsWith('decal'))continue
  const texts=mats[b.k]?.map?.image?.texts??[]
  if(b.part==='C5-1'){
   assert.ok(!texts.includes('C9')&&!texts.includes('C9-1')&&!texts.includes('9'),'Found C9 decal on C5-1: '+texts)
   if(texts.includes('C5')||texts.includes('C5-1')||texts.includes('5'))c5Count++
  }else if(b.part==='C9-1'){
   assert.ok(!texts.includes('C5')&&!texts.includes('C5-1')&&!texts.includes('C5-2')&&!texts.includes('5'),'Found C5 decal on C9-1: '+texts)
   if(texts.includes('C9')||texts.includes('C9-1')||texts.includes('9'))c9Count++
  }
 }
 assert.ok(c5Count>=3,'Expected C5 decals on C5-1, found '+c5Count)
 assert.ok(c9Count>=3,'Expected C9 decals on C9-1, found '+c9Count)
})

test('Zone C South-East bend and South entrance have zero jigsaw paving wedges or protruding kerbs',()=>{
 for(const [px,pz] of [[-95.0,-5.0],[-94.0,6.0],[-87.0,8.0],[-96.0,-116.0],[-91.5,-125.0],[-84.0,-126.0]]){
  assert.ok(!coversAtY('Paving|pave',px,pz,-.01,.02),'Jigsaw white paving wedge protruding at '+[px,pz])
 }
 assert.ok(coversAtY('Paving|pave',-65.0,-55.0,-.01,.02),'Expected campus plaza paving between C8 and C9')
 const curbBatch=batches.get('Paving|solid')
 for(let i=0;i<curbBatch.p.length;i+=3){
  const x=curbBatch.p[i],y=curbBatch.p[i+1],z=curbBatch.p[i+2]
  if(y>.01&&y<.17&&z>-10&&z<15){
   assert.ok(x>-79.5,'Straight curb bar juts into C9 SE curved road bend at '+[x,z])
  }
 }
})

test('C2–C7 rounded T-junction, E–W dark-asphalt street, 3-band granite crossing & NW lawn match ground truth',()=>{
 for(const [rx,rz] of [[48.0,-126.1],[64.5,-128.0],[78.0,-132.4],[64.3,-116.0],[68.7,-80.4],[73.2,-70.6],[60.2,-121.2],[68.6,-121.8]]){
  assert.ok(coversAtY('C · Streets and forecourt|road',rx,rz,.03,.04),'Missing asphalt roadbed at T-junction / E–W street '+[rx,rz])
 }
 assert.ok(coversAtY('C · Streets and forecourt|pave',78.8,-56.4,.036,.042),'Missing 3-band stone pedestrian crossing across E–W street')
 assert.ok(!coversAtY('Paving|pave',50.0,-102.0,-.01,.02),'Campus stone plaza protrudes into C7 NW green lawn')
 const streetSolids=batches.get('C · Streets and forecourt|solid')
 for(let i=0;i<streetSolids.p.length;i+=3){
  const x=streetSolids.p[i],y=streetSolids.p[i+1],z=streetSolids.p[i+2]
  if(y>.10&&y<.17&&x>61.2&&x<67.2&&z>-127.5&&z<-119.0){
   assert.fail('Curbstone blocks C2–C7 T-junction throat at '+[x,y,z])
  }
 }
 walkStreet([[48.0,-126.0],[64.5,-128.0],[84.0,-135.0]])
 walkStreet([[64.5,-128.0],[64.2,-111.0],[68.7,-80.4],[77.55,-61.3],[78.8,-56.4],[88.0,-59.0]])
})
