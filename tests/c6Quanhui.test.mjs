import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {batches,mats} from '../src/geometry.js'

const eye=1.7

function batchCenter(b){
 let x=0,y=0,z=0,n=b.p.length/3
 for(let i=0;i<b.p.length;i+=3){x+=b.p[i];y+=b.p[i+1];z+=b.p[i+2]}
 return [x/n,y/n,z/n]
}

test('C6 (6号楼) Quanhui convenience store pavilion opens NORTH onto an unobstructed sidewalk',()=>{
 for(const [x,z] of [[76.0,-66.3],[72.0,-65.8],[68.2,-65.4]]){
  const y=ground(x,z,0)
  assert.ok(Math.abs(y)<.05,'Expected 1F street at '+[x,z,y])
  assert.ok(!hit(x,z,y+eye),'Blocked at '+[x,z,y])
 }
 assert.ok(hit(61.8,-63.2,eye),'Expected solid C6 pavilion at (61.8, -63.2)')
})

test('Skywalk "17号院 6" plaque North of C7 is mounted flush on the girder fascia below deck level',()=>{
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
 const skySolid=batches.get('Skywalk · main|solid')
 let minDist=Infinity
 for(let i=0;i<skySolid.p.length;i+=3){
  const d=Math.hypot(skySolid.p[i]-skywalkPlaque[0],skySolid.p[i+2]-skywalkPlaque[2])
  if(d<minDist)minDist=d
 }
 assert.ok(minDist<.9,'Skywalk C6 plaque is detached from the curved skywalk fascia: minDist='+minDist)
})
