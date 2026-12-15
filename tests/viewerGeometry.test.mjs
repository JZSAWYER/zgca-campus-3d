import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {prepareViewer} from '../src/viewerGeometry.js'

function mesh(kind,z=-8,map=null){
 const g=new T.BoxGeometry(1,1,1)
 g.translate(0,0,z)
 const rgb=new Float32Array(g.attributes.position.count*3).fill(.216)
 g.setAttribute('color',new T.BufferAttribute(rgb,3))
 const m=new T.Mesh(g,new T.MeshBasicMaterial({map}))
 m.userData.kind=kind
 return m
}
test('Packing preserves position, HDR color, mapped UVs and cloth simulation',()=>{
 const wall=mesh('solid'),water=mesh('poolWater'),leaf=mesh('leaf',-8,new T.Texture()),flag=mesh(null)
 flag.name='Flag 1'
 const attr=wall.geometry.attributes, xyz=attr.position.array
 water.geometry.attributes.color.setX(0,1.4)
 prepareViewer({children:[wall,water,leaf,flag]})
 assert.equal(attr.position.array,xyz)
 assert.equal(attr.uv,undefined)
 assert.equal(attr.color.array.constructor,Uint16Array)
 assert.ok(Math.abs(attr.color.getX(0)-.216)<.00001)
 assert.equal(attr.normal.array.constructor,Int16Array)
 assert.equal(attr.normal.getX(0),1)
 assert.equal(water.geometry.attributes.color.array.constructor,Float32Array)
 assert.equal(flag.geometry.attributes.normal.array.constructor,Float32Array)
 for(const m of [water,leaf,flag])assert.ok(m.geometry.attributes.uv)
})
test('Motion only wakes the viewer for nearby visible flights or live cloth',()=>{
 const cam=new T.PerspectiveCamera(60,1,.1,1000),flag=mesh(null)
 flag.name='Flag 3'
 const motion=prepareViewer({children:[flag,mesh('joyRearbeltFlat'),mesh('beltSlope',90)]})
 assert.deepEqual(motion(cam,false,false),{cloth:true,treads:true})
 assert.deepEqual(motion(cam,true,true),{cloth:true,treads:false})
 assert.deepEqual(motion(cam,true,false),{cloth:false,treads:false})
 cam.rotation.y=Math.PI
 assert.deepEqual(motion(cam,false,false),{cloth:false,treads:false})
 cam.position.z=75
 assert.equal(motion(cam,false,false).treads,true)
})
test('Occluded escalators sleep without blocking on the GPU and wake on a new view',()=>{
 const m=mesh('beltSlope'),cam=new T.PerspectiveCamera(60,1,.1,1000)
 let ready=false,visible=false,queries=0
 const gl={ANY_SAMPLES_PASSED:1,QUERY_RESULT_AVAILABLE:2,QUERY_RESULT:3,
  createQuery(){return {}},beginQuery(){queries++},endQuery(){},deleteQuery(){queries--},
  getQueryParameter(q,k){if(k===2)return ready;assert.equal(ready,true);return visible}}
 const motion=prepareViewer({children:[m]},gl)
 const frame=idle=>{
  const {treads}=motion(cam,false,false,idle)
  m.onBeforeRender(null,null,cam);m.onAfterRender()
  return treads
 }
 assert.equal(frame(false),true)
 assert.equal(queries,0)
 assert.equal(frame(true),true)
 assert.equal(frame(true),true)
 assert.equal(queries,1)
 ready=true
 assert.equal(frame(true),false)
 assert.equal(queries,0)
 visible=true
 assert.ok(frame(false)&&frame(true)&&frame(true))
 assert.equal(queries,0)
})
