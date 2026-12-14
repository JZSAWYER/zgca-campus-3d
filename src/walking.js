import {paths,obstacles} from './geometry.js'

const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
function local(o,x,z){
 const a=x-o.x,b=z-o.z
 return [a*o.c+b*o.s,b*o.c-a*o.s]
}
export function hit(x,z,height){
 for(const b of obstacles){
  if(height>b.top+1.05||height<b.base)continue
  if(Math.abs(x-b.x)>b.w+b.d+1||Math.abs(z-b.z)>b.w+b.d+1)continue
  let [a,c]=local(b,x,z)
  // Use a circular footprint at turns, especially where two rails meet.
  const radius=b.d<=.05&&b.base>0?.32:.45
  const dx=Math.max(0,Math.abs(a)-b.w),dz=Math.max(0,Math.abs(c)-b.d)
  if(dx*dx+dz*dz<radius*radius)return true
 }
 return false
}
export function ground(x,z,feet=100){
 let floor=x>-39&&x<21&&z<-39&&z>-71?-5.24:0
 for(const p of paths){
  let [a,b]=local(p,x,z)
  if(Math.abs(a)>p.w+.14||Math.abs(b)>p.d+.13)continue
  let y=p.y+(p.end-p.y)*clamp(.5+a/(2*p.w),0,1)
  if(y<=feet+.6&&floor<=y)floor=y
 }
 return floor
}
