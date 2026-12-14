import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'

// Metres in C7's local frame. The main door is at (0,0), facing +z.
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
   if(!stage||x>-17.1)assert.ok(Math.abs(next)<.01,'Unexpected floor at '+where)
   if(stage&&x< -17.6)assert.ok(Math.abs(next-.343)<.01,'Missing stage at '+where)
   floor=next
  }
 }
 assert.ok(Math.abs(floor)<.01,'The route should end on the ground floor')
}

test('C7 front door and central passage stay clear across the walking width',()=>{
 for(const x of [-1.52,0,1.52])walk([[x,2],[x,-21.71]])
})

test('Walk from outside C7 through the lecture hall, onto the stage and out the rear aisle',()=>{
 walk([[0,4],[0,-3.64],[-4.195,-3.64],[-4.195,-11.2],[-19.2,-11.2],
  [-4.195,-11.2],[-4.195,-18.5],[0,-18.5],[0,4]],{stage:true})
})

test('Walk into the study area and reach the meeting table and both internal doorways',()=>{
 walk([[0,4],[0,-3.64],[4.53,-3.64],[11.38,-3.64],[11.38,-10],
  [3.5,-10],[17,-10],[11.49,-10.77],[11.38,-19.48],[0,-19.48],[0,4]])
})

test('C7 glazing, room dividers and furniture still stop a pedestrian',()=>{
 for(const [x,z] of [[-5,0],[5,0],[-2.22,-10],[2.22,-10],[-14.95,-6.315],
  [6.85,-6.919],[6.85,-15.27],[0,-22.4]]){
  assert.ok(hit(...world(x,z),1.7),'Missing collision at C7 local '+[x,z])
 }
})
