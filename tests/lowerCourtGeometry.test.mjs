import {test} from 'node:test'
import assert from 'node:assert/strict'
import {BufferGeometry,DoubleSide,Float32BufferAttribute,Mesh,MeshBasicMaterial,Raycaster,Vector3} from 'three'
import './setup.mjs'
import {batches} from '../src/geometry.js'
import {rooms,floorY,hall,coffee} from '../src/courtPlan.js'
import {hit} from '../src/walking.js'

// Check the actual triangles, including transparent panes. A correct walk
// collider by itself does not rule out a sheet of glass across an opening.
const material=new MeshBasicMaterial({side:DoubleSide})
const meshes=[]
for(const batch of batches.values()){
 if(!batch.part.startsWith('Sunken courtyard'))continue
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(batch.p,3))
 geometry.setIndex(batch.i)
 const mesh=new Mesh(geometry,material)
 mesh.name=batch.part+' '+batch.k
 meshes.push(mesh)
}
const point=(front,u,v,h)=>{
 const [x,z]=front(u,v)
 return new Vector3(x,floorY+h,z)
}
function ray(a,b){
 const dir=b.clone().sub(a),range=dir.length()
 return new Raycaster(a,dir.normalize(),0,range).intersectObjects(meshes,false)[0]
}

test('B1 · every shop door has a clear opening and a continuous finished floor',()=>{
 for(const [room,[front,,,,entries]] of Object.entries(rooms))for(const door of entries){
  for(const offset of [-.52,0,.52]){
   const x=door+offset
   for(const h of [.25,1.06,1.7,2.24]){
    const obstruction=ray(point(front,x,1.21,h),point(front,x,-.76,h))
    assert.ok(!obstruction,room+' doorway intersects '+obstruction?.object.name)
   }
   for(const z of [-.56,-.11,-.07,-.03,0,.072,.118,.4,1.22]){
    const floor=ray(point(front,x,z,.21),point(front,x,z,-.07))
    assert.ok(floor,room+' has a floor gap at '+[x,z])
    const step=floor.point.y-floorY
    assert.ok(step>=-.001&&step<.03,room+' threshold height is '+step)
    if(z<=-.1)assert.ok(step>.019,room+' exposes outdoor paving inside the sill')
   }
  }
  for(const side of [-1,1]){
   const x=door+side*1.85
   assert.ok(ray(point(front,x,.27,1.7),point(front,x,-.27,1.7)),room+' has missing glazing')
  }
 }
})

test('B1 · open glass leaf and café furniture stay outside both entrances',()=>{
 for(const [front,door] of [[hall,rooms.harbor[4][0]],[coffee,rooms.tims[4][0]]]){
  for(const offset of [-.45,0,.45])for(const z of [-1.6,-.3,0,.4,.83,1.2,1.6]){
   assert.ok(!hit(...front(door+offset,z),floorY+1.7))
  }
 }
 assert.ok(hit(...hall(rooms.harbor[4][0]+1.085,1.04),floorY+1.7))
 for(const x of [-3.85,1.11,3.61])assert.ok(hit(...coffee(x,1.49),floorY+1.7))
})
