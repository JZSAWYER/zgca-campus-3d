import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {batches} from '../src/geometry.js'

const a=Math.atan2(.971,.24)+Math.PI,c=Math.cos(a),s=Math.sin(a)
const point=(x,z)=>[-311.4179928175+x*c-z*s,-186.921749064+x*s+z*c]
function walk(waypoints){
 let y=waypoints[0][2]??0
 for(let i=1;i<waypoints.length;i++){
  const [u,v]=waypoints[i-1],[x,z,elevation]=waypoints[i]
  const n=Math.ceil(Math.hypot(x-u,z-v)/.08)
  for(let k=0;k<=n;k++){
   const p=point(u+(x-u)*k/n,v+(z-v)*k/n)
   const next=ground(...p,y)
   const where=' at '+p.map(n=>n.toFixed(3))+' on segment '+i
   assert.ok(Math.abs(next-y)<.24,'Unexpected step '+y+' to '+next+where)
   assert.ok(!hit(...p,y+1.7)&&!hit(...p,next+1.7),'Blocked'+where)
   y=next
  }
  if(elevation!==undefined)assert.ok(Math.abs(y-elevation)<.01,'Unexpected floor '+y+' at '+waypoints[i])
 }
}
// Check geometry too. A glazed panel, a pier or a hidden facade backing
// across the open pair of doors would not show up in the collision test.
function lineOfSight([x,z],[u,v],y){
 const [ax,az]=point(x,z),[bx,bz]=point(u,v)
 const A=new Vector3(ax,y,az),B=new Vector3(bx,y,bz)
 const ray=new Ray(A,B.clone().sub(A).normalize()),distance=A.distanceTo(B)
 const tri=[new Vector3(),new Vector3(),new Vector3()],contact=new Vector3()
 for(const {part,k,i,p} of batches.values()){
  if(part!=='D3')continue
  for(let j=0;j<i.length;j+=3){
   for(let q=0;q<3;q++)tri[q].fromArray(p,3*i[j+q])
   if(ray.intersectTriangle(...tri,false,contact)&&contact.distanceTo(A)<distance)
    assert.fail(k+' crosses opening at '+contact.toArray())
  }
 }
}
test('D3 plaza, doorway, angled lobby and rear aisle connect in both directions',()=>{
 const route=[[-46.15,12.335,0],[-31.79,28.54],[-23.76,23.99],[-16.56,19.86],[0,19.86,.047],[0,-14,.047]]
 walk(route);walk(route.reverse())
 for(const y of [.26,1.7,2.85])lineOfSight([-31.79,28.54],[-15.94,19.51],y)
})
test('Both transverse aisles lead to the four longitudinal side aisles',()=>{
 for(const sign of [-1,1]){
  for(const x of [7.06,9.33,15.93])walk([[x*sign,19.86],[x*sign,-10.98,.047]])
  for(const z of [-1.52,9.10])walk([[0,z],[15.93*sign,z,.047]])
  assert.ok(hit(...point(8.2*sign,-3.96),1.7))
  assert.ok(hit(...point(3.75*sign,-9.95),1.7))
 }
})
test('A running step clears both column faces and the outer walls at 20 fps',()=>{
 // main.move tries world X and then Z independently. Each projected step
 // sweeps a little beyond the straight centreline of the rotated aisles.
 const stride=4.1*3*.05
 for(const sign of [-1,1])for(const lane of [7.06,9.33,15.93]){
  for(let z=-10.98;z+stride<=19.86;z+=stride){
   const [x1,z1]=point(sign*lane,z),[x2,z2]=point(sign*lane,z+stride)
   assert.ok(!hit(x2,z1,1.747)&&!hit(x1,z2,1.747),'Tight turn at '+[sign*lane,z])
  }
 }
})
test('Each stage stair works in both directions and the apron stops a ground-level visitor',()=>{
 const route=[[0,-14,.047],[15.41,-14],[15.41,-16.61],[13,-16.61,.752],[0,-16.61],
  [-13,-16.61,.752],[-15.41,-16.61,.047],[-15.41,-14],[0,-14,.047]]
 walk(route);walk(route.reverse())
 assert.ok(hit(...point(0,-15.60),1.747))
 assert.ok(!hit(...point(0,-15.60),2.452))
 assert.ok(hit(...point(-7.61,-17.51),2.452))
 assert.ok(hit(...point(0,-21.33),2.452))
})
test('The observed wide LED aspect and unobstructed centre sightline are preserved',()=>{
 const {p}=batches.get('D3|D3-wall')
 const width=Math.hypot(p[0]-p[3],p[2]-p[5])
 assert.ok(Math.abs(width/(p[7]-p[1])-4.5)<.05)
 lineOfSight([0,13.55],[0,-21.30],1.75)
})
