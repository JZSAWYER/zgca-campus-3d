import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'

const eye=1.7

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
 assert.equal(ground(...dPt(0,78.0),-4.6),-4.6,'Expected B1 floor (-4.60) in South D8–D7 sunken gallery')
})
