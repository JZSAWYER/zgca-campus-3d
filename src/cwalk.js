import {stairFoot,stairHead} from './teaDeck.js'
import {bridge,stairs} from './site.js'
import {section,at,PI,plane,box,slab,label,text} from './geometry.js'
import {lamp} from './garden.js'

// Crossings and alignment follow the municipal greenway diagram (p. 191)
// and roof outlines. Heights and individual landing dimensions are estimates.
// The two ends also occur in D's walk and in the Joy City forecourt.
const deck=9.32, width=7.5
const districtLine=[-173.7494432675,-111.74616786400003]
const mall=[244.2,114.9]
const southGate=[-91.4,-98.25]
const c2=[62.6,-79.6]
const court=[76.5,-49.7]
const c5=[88.5,-23.4]
const fork=[117.1,33.9]

// Keep the running line on the outside of the C8 / C7 group. Crossing the
// inner court would put an elevated deck directly above its glass bridges.
const spine=[
 districtLine,[-146.2,-94.4],[-137.2,-88.85],[-130.6,-87.92],[-120.5,-90.13],
 southGate,[-77.5,-103.55],[-26.1,-110],[23.5,-115.4],
 [36.6,-117.3],[42,-116.1],[46.42,-111.5],
 c2,court,c5,fork,[147.5,44.9],[157.7,48.7],[167.9,56.62],mall
]
const gardenLanding=[51.4,-49.7]
const eastLanding=[76.9,23.614]
const approaches=[
 {points:[court,gardenLanding],w:13.2,foot:[29.1,-49.7]},
 {points:[fork,eastLanding],w:12,foot:stairFoot,head:stairHead}
]
const corridors=[]
function reserve([x,z],[u,v],w,stair=false){
 const dx=u-x,dz=v-z
 corridors.push({x,z,dx,dz,half:w/2,stair,inv:1/(dx*dx+dz*dz)})
}
for(const {points,w,foot,head,stair} of [{points:spine,w:width},...approaches]){
 for(let i=1;i<points.length;i++)reserve(points[i-1],points[i],w)
 if(foot)reserve(foot,head||points.at(-1),stair||w,true)
}
export function underCWalk(x,z,h){
 if(x<-190||x>260||z<-136||z>131)return false
 const crown=h*.44+.38
 for(const s of corridors){
  if(!s.stair&&h*1.32<deck-1.5)continue
  const a=x-s.x,b=z-s.z
  const t=Math.min(1,Math.max(0,(a*s.dx+b*s.dz)*s.inv))
  const r=s.half+crown+.7
  if((a-t*s.dx)**2+(b-t*s.dz)**2>=r*r)continue
  const low=s.stair?deck*Math.max(0,t-crown*Math.sqrt(s.inv)):deck
  if(h*1.32>=low-1.5)return true
 }
 return false
}
function link(pts,w=5.2,track=false){
 for(let i=1;i<pts.length;i++)bridge(pts[i-1],pts[i],w,deck,true,track)
}
export function cwalk(){
 section('C · High line')
 link(spine,width,true)

 for(const {points,w,foot,head,stair} of approaches){
  link(points,w)
  if(foot)stairs(foot,head||points.at(-1),stair||w,0,deck,true)
 }
 for(let i=-3;i<4;i++)lamp(73.62+i*.7,-22+i*5.5,0,3.14)
}
