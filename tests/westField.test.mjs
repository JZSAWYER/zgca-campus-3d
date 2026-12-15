import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {hit} from '../src/walking.js'

const c=Math.cos(-.14),s=Math.sin(-.14)
const blocked=(x,z)=>hit(-57.5+c*x-s*z,-165.61+s*x+c*z,1.7)

test('Both garden gates give access to the west pitch',()=>{
 for(const x of [-8.03,8.03]){
  for(const dx of [-.38,0,.38]){
   for(let i=0;i<=165;i++)assert.ok(!blocked(x+dx,i*.1),'Obstructed at '+[x+dx,i*.1])
  }
 }
 for(let i=-156;i<=156;i++)assert.ok(!blocked(i*.1,0),'Midfield blocked at '+i*.1)
})

test('The two goals have open mouths, closed backs and solid side posts',()=>{
 for(const side of [-1,1]){
  assert.ok(!blocked(15.92*side,0))
  assert.ok(blocked(16.74*side,0))
  for(const z of [-1.54,1.54])assert.ok(blocked(15.46*side,z))
  assert.ok(blocked(17.4*side,6))
  assert.ok(blocked(0,11.85*side))
 }
})

test('The circular walk around the small grove stays clear of seats and trees',()=>{
 for(let i=0;i<144;i++){
  const a=i*Math.PI/72
  assert.ok(!hit(34.74+7.11*Math.cos(a),-139.61+7.11*Math.sin(a),1.7))
 }
})
