import {test} from 'node:test'
import assert from 'node:assert/strict'
import {campus} from '../src/site.js'
import {district} from '../src/context.js'
import {marks} from '../src/marks.js'
import {promenade,deckView,flights} from '../src/highline.js'
import {ground,hit} from '../src/walking.js'

// Keep the normal geometry generation and collision data. No pixels are
// needed when checking connectivity, so omit the expensive canvas drawing.
globalThis.document={createElement(){
 const ctx=new Proxy({
  createImageData:()=>({data:new Uint8ClampedArray()}),
  getImageData:()=>({data:new Uint8ClampedArray()}),
  createLinearGradient:()=>({addColorStop(){}})
 },{get:(o,k)=>o[k]??(()=>{})})
 return {getContext:()=>ctx}
}}
for(const name of ['a','i','plaque','academy'])marks[name]={height:1,width:1}
campus()
district()
const main=promenade[0]

test('The track forms one spine from D1 past C5 to the upper plaza',()=>{
 assert.equal(promenade.filter(l=>l.track).length,1)
 assert.equal(promenade.length,7)
 assert.ok(main.pts[0][0] < -440)
 assert.ok(main.pts.some(([x,z])=>Math.hypot(x-88.5,z+23.4)<.1))
 assert.deepEqual(main.pts.at(-1),[244.2,114.9])
 for(const branch of promenade.slice(1)){
  const [a,b]=branch.pts[0]
  assert.ok(main.pts.some(([x,z])=>Math.hypot(a-x,b-z)<.01))
 }
})

test('The centre and three lateral offsets clear every bridge and spur',()=>{
 for(const {rows,y} of promenade){
  for(let j=1;j<rows.length;j++){
   const A=rows[j-1],B=rows[j],n=Math.ceil((B.s-A.s)/.14)
   for(const h of [0,-.7,1.2,-1.2])for(let k=0;k<=n;k++){
    const at=i=>A.p[i]+h*A.n[i]+k/n*(B.p[i]-A.p[i]+h*(B.n[i]-A.n[i]))
    const x=at(0),z=at(1),e=ground(x,z,y)
    assert.ok(Math.abs(e-y)<.07&&!hit(x,z,e+1.68),'Deck at '+[x,z,e])
   }
  }
 }
})

test('Walk all six staircases in both directions with no jump or obstruction',()=>{
 assert.equal(flights.length,6)
 for(const {a,b,y,h} of flights){
  const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),n=Math.ceil(L/.1)
  for(const up of [true,false]){
   let last=up?y:h
   for(let k=0;k<=n;k++){
    const u=up?k/n:1-k/n,x=a[0]+dx*u+dz/L,z=a[1]+dz*u-dx/L
    const e=ground(x,z,last)
    assert.ok(Math.abs(e-last)<.26&&!hit(x,z,e+1.68),'Stair at '+[x,z,e,last])
    last=e
   }
   assert.ok(Math.abs(last-(up?h:y))<.07)
  }
 }
})

test('The guided camera reaches the storefront on foot, without a cut or a sudden turn',()=>{
 let prev,dir
 for(let k=0;k<=10000;k++){
  const [p,target]=deckView(k/10000),[x,y,z]=p,v=target.map((c,i)=>c-p[i])
  assert.ok(Math.abs(ground(x,z,y-1.68)+1.68-y)<.05&&!hit(x,z,y),'Camera at '+p)
  if(prev){
   assert.ok(Math.hypot(...prev.map((c,i)=>c-p[i]))<.14)
   const cos=v.reduce((a,c,i)=>a+c*dir[i],0)/(Math.hypot(...v)*Math.hypot(...dir))
   assert.ok(cos>Math.cos(Math.PI/180),'Turn at '+p)
  }
  prev=p;dir=v
 }
 assert.ok(Math.hypot(prev[0]-263,prev[2]-128)<1)
})
