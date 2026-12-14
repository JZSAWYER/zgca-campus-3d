import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {onSite} from '../src/teaDeck.js'

function walk(from,to,base){
 const steps=Math.ceil(Math.hypot(to[0]-from[0],to[1]-from[1])/.08)
 for(let j=0;j<=steps;j++){
  const p=onSite(...from.map((v,i)=>v+(to[i]-v)*j/steps))
  const feet=ground(...p,base)
  assert.ok(Math.abs(feet-base)<.11,'Unexpected level at '+p+' / '+feet)
  assert.ok(!hit(...p,feet+1.7),'Blocked at '+p+' / '+feet)
 }
}

test('The plaza entrance is open only between the tea-house door leaves',()=>{
 for(const t of [-10.37,-10,-9.63]){
  walk([21,t],[4,t],0)
  walk([4,t],[21,t],.088)
 }
 for(const t of [-14.6,-6.5])assert.ok(hit(...onSite(8,t),1.77))
})
test('The bridge is the roof of the tea house, with no intermediate rooftop',()=>{
 const p=onSite(4,-10)
 assert.equal(ground(...p,0),.088)
 assert.equal(ground(...p,5),.088)
 assert.equal(ground(...p),9.305)
 walk([4,0],[4,-20],9.3)
})
test('The same pavement connects the tea-house threshold and lift across an open light well',()=>{
 walk([10,-10],[12,-17.6],0)
 walk([12,-17.6],[13.38,-18.98],0)
 for(const p of [[12,-12],[15,-14],[21,-10]])assert.equal(ground(...onSite(...p)),.067)
 for(const y of [1.75,11])assert.ok(hit(...onSite(15.5,-21.35),y))
 assert.ok(hit(...onSite(8.5,-13),11))
 assert.ok(!hit(...onSite(8.5,-10),1.75))
})
