import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {batches} from '../src/geometry.js'
import {dPoint,dAngle,dOrigin,dBasement as F} from '../src/dPlan.js'
import {dLevels} from '../src/dAtrium.js'
function walk(points){
 let y=0
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[c,d,level]=points[i]
  const n=Math.ceil(Math.hypot(c-a,d-b)/.087)
  for(let j=0;j<=n;j++){
   const x=a+(c-a)*j/n,z=b+(d-b)*j/n,p=dPoint(x,z)
   const next=ground(...p,y)
   const where='at local '+[x,z].map(v=>v.toFixed(3)).join(', ')+' from '+y+' to '+next
   assert.ok(Math.abs(next-y)<.28,'Unexpected floor change '+where)
   assert.ok(!hit(...p,y+1.7)&&!hit(...p,next+1.7),'Blocked '+where)
   y=next
  }
  if(level!==undefined)assert.ok(Math.abs(level-y)<.08,'Unexpected elevation '+y+' at '+points[i])
 }
}
test('D5 south and north portals connect to the conference floor and its central aisle',()=>{
 const route=[[0,38],[0,25.12,0],[0,13.66,F],[7.41,13.66],[7.41,7.15],[0,7.15],[0,-14.61,F],[0,-25.1,0],[0,-34.21,0]]
 walk(route);walk(route.reverse())
})
test('Three street approaches connect to D5-1 without crossing the pond or traffic islands',()=>{
 for(const approach of [
  [[-151.41,20.5],[-133.2,31.23],[0,34]],
  [[117.57,78.78],[91.37,62.72],[0,42]],
  [[-26.78,144.91],[-16.51,124.24],[-6.5,118],[-6.5,98],[0,88]]
 ])walk([...approach,[0,26,0]])
})
test('The hall and its entry wing show the same five glazed storeys',()=>{
 const c=Math.cos(dAngle),s=Math.sin(dAngle)
 assert.equal(dLevels.length,6)
 for(const [key,l,r,z1,z2] of [
  ['D5|glass',14,41,29.78,29.88],
  ['D5|D5-interior',10.25,10.39,-22,22]
 ]){
  const {p}=batches.get(key)
  const ranges=[]
  for(let i=0;i<p.length;i+=3){
   const a=p[i]-dOrigin[0],b=p[i+2]-dOrigin[1]
   const x=a*c+b*s,z=b*c-a*s
   if(x>l&&x<r&&z>z1&&z<z2)ranges.push(p[i+1])
  }
  for(let k=0;k<5;k++){
   const floor=dLevels[k],ceiling=dLevels[k+1]
   assert.ok(ranges.some(y=>y>=floor&&y<floor+.55),key+' base of storey '+(k+1))
   assert.ok(ranges.some(y=>y<=ceiling&&y>ceiling-.76),key+' top of storey '+(k+1))
  }
 }
})
test('B1 aisles pass underneath the gallery, both escalators end at the south landing',()=>{
 for(const x of [-7.39,-5.915])walk([[x,25.6],[x,14.18,F],[x,26.1,0]])
 walk([[0,-35],[0,-13.12,F],[-7.11,-13.12],[-7.11,5.87,F]])
})
test('Two upper flights and both levels of the cross gallery remain walkable',()=>{
 walk([[0,-35],[0,-26.04],[-7.17,-26.04],[-7.17,-15.69,4.3],[-7.17,-4.8,8.6],
  [7.17,-4.8,8.6],[7.17,-15.69,4.3],[7.17,-25.94,0],[9.38,-25.94],[9.38,-4.8],[0,-4.8,0]])
})
test('West gallery passes the projecting ground-floor window',()=>{
 walk([[-9.03,-4.8],[-9.03,10,0],[-9.03,-4.8,0]])
 assert.ok(hit(...dPoint(-9.74,5),1.7))
})
test('The full stage backdrop blocks passage, leaving both side aisles clear',()=>{
 for(const s of [-1,1]){
  for(const feet of [F,F+.466])assert.ok(hit(...dPoint(s*4.75,12.27),feet+1.7))
  walk([[0,26],[0,13.66,F],[s*7.41,13.66],[s*7.41,7.15,F]])
 }
})
test('The exterior lawn court has an independent stair, rail and basement',()=>{
 walk([[-62,19.8],[-62,6,F],[-61,-5,F],[-62,6],[-62,19.72,0]])
 assert.ok(hit(...dPoint(-56,17),1.7))
 assert.ok(hit(...dPoint(2.11,113.76),1.7))
})
test('The lawn substrate and D paving leave real holes in all three voids',()=>{
 for(const [x,z] of [[2.1,113.5],[4.81,3.63],[-57,4.67]]){
  const [a,b]=dPoint(x,z)
  for(const name of ['D grounds|pave','Edges|lawn']){
   const {p,i}=batches.get(name)
   for(let j=0;j<i.length;j+=3){
    const crossing=[0,1,2].map(k=>{
     const u=3*i[j+k],v=3*i[j+(k+1)%3]
     return (a-p[u])*(p[v+2]-p[u+2])-(b-p[u+2])*(p[v]-p[u])
    })
    assert.ok(crossing.some(g=>g<0)&&crossing.some(g=>g>0),name+' seals '+[x,z])
   }
  }
 }
})
test('The D5 roof number clears the projecting atrium pier from both south viewpoints',()=>{
 const c=Math.cos(dAngle),s=Math.sin(dAngle)
 function local(x,y,z){
  const u=x-dOrigin[0],v=z-dOrigin[1]
  return [u*c+v*s,y,v*c-u*s]
 }
 const signs=[]
 for(const [key,{p}] of batches){
  if(!key.startsWith('D5|decal'))continue
  const pts=[]
  for(let i=0;i<p.length;i+=3)pts.push(local(p[i],p[i+1],p[i+2]))
  if(pts.length&&pts.every(([x,y,z])=>x>9&&x<20&&y>16&&Math.abs(z-31.025)<.03))signs.push(pts)
 }
 assert.equal(signs.length,1)
 // Project the whole sign, including transparent padding, to the front of the pier.
 for(const eye of [[-359.52,1.72,-59.89],[-401.372,1.66,-19.127]]){
  const [u,,v]=local(...eye)
  for(const [x,,z] of signs[0]){
   const atPier=x+(u-x)*(31.97-z)/(v-z)
   assert.ok(atPier>11.61+1.36/2,'D5 lettering overlaps the pier at x='+atPier)
  }
 }
})
