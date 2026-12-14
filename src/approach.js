import {at,box,face,plane,pole,slab,span,PI,tau,section,block,label,text} from './geometry.js'
import {lamp,shrub} from './garden.js'

// The internal street turns by the tea house. Endpoints line up with the
// front wing, the back service lane and the eastern access on the city road.
const island=[98.4,-2.3]
export const roads=[
 [[74.8,-102],[79.45,-66],[83.3,-36],[85.5,-20],[87.3,-13.4],[91.5,-7.4],[98.4,-2.3]],
 [[84.8,.95],island,[106,3],[116,9],[144,30],[162,46]],
 [[-87,1.14],[-90,-7],[-92.5,-27],[-91,-72],[-93.6,-111],[-95,-124]],
 [[27.3,8.28],[23.6,18],[20.8,29],[15.05,43],[12.5,51.6]]
]
function lane(points,y,width){
 let prev=null,s=0
 const normal=(a,b)=>{
  const d=Math.hypot(...[a[0]-b[0],a[1]-b[1]])
  return [(a[1]-b[1])/d,(b[0]-a[0])/d]
 }
 for(let i=0;i<points.length;i++){
  const p=points[i]
  const a=i?normal(points[i-1],p):normal(p,points[1])
  const b=i+1<points.length?normal(p,points[i+1]):a
  const k=1+a[0]*b[0]+a[1]*b[1]
  const edge=(offset,h)=>[p[0]+(a[0]+b[0])*offset/k,y+h,p[1]+(a[1]+b[1])*offset/k]
  if(prev){
   const L=Math.hypot(p[0]-points[i-1][0],p[1]-points[i-1][1])
   const band=(l,r,h,c,kind='solid')=>{
    face([prev(l,h),prev(r,h),edge(r,h),edge(l,h)],c,kind,
     [s/6,l/6,s/6,r/6,(s+L)/6,r/6,(s+L)/6,l/6],[0,1,0])
   }
   band(-width/2,width/2,0,'b0b0b4','road')
   for(const side of [1,-1]){
    const e=side*(width/2-.19)
    band(e-.052,e+.052,.004,'dddcd4')
   }
   span(points[i-1],p,len=>{
    for(let u=1.6;u<len-.6;u+=4)slab(u-len*.5,y+.005,0,1.74,.102,'e8b653')
   })
   s+=L
  }
  prev=edge
 }
}
function crossing(x,z,a){
 at(x,z,a,()=>{
  for(let j=-5;j<=5;j++)slab(0,.08,j*.64,2.96,.31,'e7e5de')
  for(let side of [-1,1])slab(side*2.32,.079,side*1.65,.25,3.16,'e9e8e2')
 })
}
function trafficCircle(){
 at(...island,0,()=>{
  const layers=[[8.91,.06,'6b6965'],[4.17,.082,'dfd8cd'],[3.92,.19,'8c9082'],[3.74,.212,'66794e']]
  for(const [r,h,c] of layers)pole(0,.03,0,r,h-.03,c,56)
  block(0,0,5.78,5.78,1.1,0,false)
  for(let j=0;j<36;j++){
   const angle=j*tau/36
   at(4.38*Math.cos(angle),4.38*Math.sin(angle),angle,()=>slab(0,.073,0,.11,.79,'e6cb90'))
   if(j%2===0)shrub(2.9*Math.cos(angle),2.9*Math.sin(angle),1.07,.21)
  }
  for(let j=0;j<7;j++)shrub(1.27*Math.cos(tau*j/7),1.27*Math.sin(tau*j/7),1.36,.22)
 })
}
function eastGate(){
 // The two sides of the entrance remain separated by a pedestrian passage.
 at(19.5,32.3,.344,()=>{
  for(const side of [-1,1]){
   const x=side*5.23
   box(x,.026,0,.84,1.14,5.6,'918a81')
   box(x,1.16,0,.9,.08,5.72,'d9cfbd')
   box(x,.032,3.02,.83,2.63,.56,'4b4b4c')
   plane(x,2.28,3.31,.69,.087,'e5ca99','lit')
   label(x,1.14,3.323,.67,.94,(c,w,h)=>text(c,'C',w/2,h/2,h*.7,'white'),128,184)
   block(x,0,.92,6.33,2.65,0,false)
  }
  for(let i=-3;i<=3;i++){
   if(i===0)continue
   pole(i*1.28,.063,2.69,.066,.72,'787c7d',12)
   pole(i*1.28,.641,2.69,.067,.054,'d9dbd2',12)
  }
  for(let i=0;i<2;i++)lamp((i?1:-1)*7.76,4,.08)
 })
}
export function approach(){
 section('C · Streets and forecourt')
 for(const [i,road] of roads.entries())lane(road,[.033,.044,.035,.054][i],i===3?9.4:7.67)
 trafficCircle();eastGate()
 crossing(104.7,2.3,.61)
 crossing(86,-17,PI/2-.128)
 crossing(-92,-35,PI/2)
 crossing(24,17,PI/2+.31)
}
