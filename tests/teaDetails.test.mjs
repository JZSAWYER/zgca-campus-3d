import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {onSite,a,axis,lift,teaLevel} from '../src/teaDeck.js'
import {hit,ground} from '../src/walking.js'

// Cast from a known point on the pavement into the actual rendered triangles.
// Both faces of a single pane can return a hit, so only count unique depths.
const tea=kind=>batches.get('C4 · Tea house and glass lift|'+kind)
function surfaces([x,z],y,dir,kinds){
 const ray=new Ray(new Vector3(x,y,z),new Vector3(-Math.sin(dir),0,Math.cos(dir)))
 const points=[new Vector3(),new Vector3(),new Vector3()],p=new Vector3(),found=new Set()
 for(const kind of kinds){
  const b=tea(kind)
  for(let i=0;i<b.i.length;i+=3){
   for(let j=0;j<3;j++)points[j].fromArray(b.p,b.i[i+j]*3)
   if(!ray.intersectTriangle(...points,false,p))continue
   const mm=Math.round(ray.origin.distanceTo(p)*1000)
   if(mm<1100)found.add(mm)
  }
 }
 return [...found].sort((a,b)=>a-b)
}

test('Only two lift-side sashes project, without a second pane behind them',()=>{
 for(let i=0;i<5;i++){
  const s=(4.5-i)*6.37/5,p=onSite(s,-19),kinds=['rail','glass']
  const depths=surfaces(p,1.7,a,kinds)
  assert.equal(depths.length,1)
  if(i===1||i===4){
   assert.ok(depths[0]>550&&depths[0]<620)
   assert.ok(hit(...onSite(s,-18.61),1.76))
  }else assert.deepEqual(depths,[1000])
  assert.deepEqual(surfaces(p,4.16,a,kinds),[1000])
 }
 for(let s=.6;s<=6;s+=.09){
  const p=onSite(s,-19.2)
  assert.ok(!hit(...p,ground(...p,0)+1.7))
 }
})

test('The lift plinth does not extend across the door panels',()=>{
 for(const side of [-.5,.5]){
  const p=onSite(lift[0]+side*Math.cos(axis)-3*Math.sin(axis),lift[1]+side*Math.sin(axis)+3*Math.cos(axis))
  assert.equal(surfaces(p,.22,a+axis+Math.PI,['solid'])[0],900)
 }
})

test('Soffit joints lie under the actual bridge, clear of the sky opening',()=>{
 const b=tea('solid')
 let count=0
 for(let i=0;i<b.i.length;i+=3){
  const v=b.i.slice(i,i+3).map(j=>new Vector3().fromArray(b.p,3*j))
  if(!v.every(p=>p.y>8.31&&p.y<8.315))continue
  const center=v[0].add(v[1]).add(v[2]).divideScalar(3)
  assert.ok(teaLevel(center.x,center.z))
  count++
 }
 assert.ok(count>100)
})
