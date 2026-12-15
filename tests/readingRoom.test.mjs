import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {books,floorY,rooms} from '../src/courtPlan.js'
import {ground,hit} from '../src/walking.js'

const [,,,depth,[entry]]=rooms.library
const blocked=(x,z)=>hit(...books(x,z),floorY+1.7)

test('B1 reading room · the door leads past the tables to both ends of the book wall',()=>{
 const aisle=1.84-depth
 const route=[[entry,1],[entry,aisle],[-9.4,aisle],[7.8,aisle],[entry,aisle],[entry,1]]
 for(let i=1;i<route.length;i++){
  const [x,z]=route[i-1],[u,v]=route[i]
  const n=Math.ceil(Math.hypot(u-x,v-z)/.1)
  for(let k=0;k<=n;k++){
   const X=x+(u-x)*k/n,Z=z+(v-z)*k/n
   assert.equal(ground(...books(X,Z),floorY),floorY)
   assert.ok(!blocked(X,Z),'Blocked aisle at '+[X,Z])
  }
 }
})

test('B1 reading room · glazing, furniture and shelves stop pedestrians on their own floor',()=>{
 for(const [x,z] of [[-7,0],[6,0],[-7.78,-2.98],[-5.68,-2.98],[-6.73,-1.85],
  [-3.06,-2.72],[2.4,-2.72],[4.91,-2.72],[7.51,-2.72],[-6.73,-6.34],[7,-6.22]]){
  assert.ok(blocked(x,z),'Missing obstruction at '+[x,z])
  // A separate guard runs along the edge directly over the glazing.
  assert.equal(hit(...books(x,z),1.7),z===0,'Wrong upper deck clearance at '+[x,z])
 }
})
