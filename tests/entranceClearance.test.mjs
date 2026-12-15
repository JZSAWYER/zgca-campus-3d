import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {ground,hit} from '../src/walking.js'
import {northVoid} from '../src/lowerNorth.js'
import {onSite} from '../src/teaDeck.js'

// The pool entrance and the viewing barrier are two separate glass lines.
// Use the first courtyard edge to measure depth into the swimming hall.
const [[x,z],[u,v]]=northVoid,width=Math.hypot(u-x,v-z),c=(u-x)/width,s=(v-z)/width
const pool=(offset,depth)=>[(x+u)/2+offset*c+depth*s,(z+v)/2+offset*s-depth*c]
const tea=(offset,depth)=>onSite(depth,-10+offset)
const poolPart='C1–3 · Sunken plaza',teaPart='C4 · Tea house and glass lift'

// Include both sides of a pane, even when its material is transparent.
function crosses(part,[x,z],[u,v],y){
 const origin=new Vector3(x,y,z),dir=new Vector3(u-x,0,v-z),limit=dir.length()
 const ray=new Ray(origin,dir.normalize()),point=new Vector3()
 const vertices=[new Vector3(),new Vector3(),new Vector3()]
 for(const {part:name,p,i} of batches.values()){
  if(name!==part)continue
  for(let j=0;j<i.length;j+=3){
   for(let k=0;k<3;k++)vertices[k].fromArray(p,3*i[j+k])
   if(ray.intersectTriangle(...vertices,false,point)&&point.distanceTo(origin)<limit)return true
  }
 }
 return false
}

function checkPassage(part,locate,from,to,level){
 for(const offset of [-.38,0,.38])for(const [a,b] of [[from,to],[to,from]]){
  const start=locate(offset,a),end=locate(offset,b)
  for(const h of [.24,1.04,1.7,2.28]){
   assert.ok(!crosses(part,start,end,level+h),part+' obstructed at '+[offset,h])
  }
  let floor=level
  const n=Math.ceil(Math.abs(b-a)/.055)
  for(let k=0;k<=n;k++){
   const p=locate(offset,a+(b-a)*k/n),next=ground(...p,floor)
   assert.ok(Math.abs(next-level)<.11,part+' floor at '+p)
   assert.ok(!hit(...p,floor+1.7)&&!hit(...p,next+1.7),part+' blocked at '+p)
   floor=next
  }
 }
}

test('Pool viewing passage clears both glass lines and stops at the poolside guard',()=>{
 checkPassage(poolPart,pool,-1.2,4.47,-4.65)
 for(const side of [-1,1]){
  const offset=side*(width/10+.55)
  assert.ok(crosses(poolPart,pool(offset,3.9),pool(offset,4.2),-2.95))
  assert.ok(hit(...pool(offset,4.06),-2.95))
 }
 assert.ok(crosses(poolPart,pool(.42,4.7),pool(.42,5.4),-3.82))
 assert.ok(hit(...pool(.42,5.05),-2.95))
})

test('Both tea-house canopy posts stop the walker but leave the doorway open',()=>{
 checkPassage(teaPart,tea,10.1,6.9,0)
 for(const offset of [-1.318,1.318]){
  assert.ok(crosses(teaPart,tea(offset,8.9),tea(offset,9.3),1.77))
  assert.ok(hit(...tea(offset,9.067),1.77))
  assert.ok(!hit(...tea(offset,9.69),1.77))
 }
})
