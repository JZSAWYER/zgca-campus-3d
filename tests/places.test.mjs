import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {places} from '../src/places.js'
import {ground,hit} from '../src/walking.js'
import {outsideOpening} from '../src/buildings.js'

test('The curtain wall is cut around the whole door, including partial bays',()=>{
 assert.deepEqual(outsideOpening(-2,2,[-1,1]),[[-2,-1],[1,2]])
 assert.deepEqual(outsideOpening(-.8,.9,[-1,1]),[])
 assert.deepEqual(outsideOpening(-1,.9,[-1,1]),[])
 assert.deepEqual(outsideOpening(-2,.8,[-1,1]),[[-2,-1]])
 assert.deepEqual(outsideOpening(.2,2,[-1,1]),[[1,2]])
 assert.deepEqual(outsideOpening(1,2,[-1,1]),[[1,2]])
 assert.deepEqual(outsideOpening(-1,1,null),[[-1,1]])
})

test('All street and interior bookmarks start on a walkable surface',()=>{
 assert.equal(new Set(places.map(p=>p[2])).size,places.length)
 const errors=[]
 for(const [label,kind,id,[x,y,z]] of places){
  if(kind==='air')continue
  const dy=y-ground(x,z,y-1.69)
  if(hit(x,z,y)||dy<1.47||dy>2.11)errors.push({label,id,x,y,z,dy,blocked:hit(x,z,y)})
 }
 assert.deepEqual(errors,[])
})
