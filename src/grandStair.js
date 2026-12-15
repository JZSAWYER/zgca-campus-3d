import * as T from 'three'
import {at,to,box,slab,pole,plane,face,block,path,section,canvas,mats,PI} from './geometry.js'

// The courtyard flight is the exception to the narrower steel staircases.
// In the C5 photographs the low landing faces the B1 stairs and the upper
// landing faces C3. Positive local z is the side with two escalators.
const limestone='d3c8b9',joint='92877c',steel='a5acb1',ink='252933',bronze='875c41'
const left=-2.85,right=2.85,deckHalf=6.6
const belts=[3.985,5.645],rails=[3.33,4.64,4.99,6.30]
const mix=(a,b,t)=>a+(b-a)*t

// Closed raking stringer or strip, rectangular in vertical cross-section.
export function ribbon(x,u,y,v,z,d,lo,hi,c,end=false){
 const q=(i,h,s)=>[i?u:x,(i?v:y)+h,z+s*d/2]
 for(const s of [-1,1]){
  const row=[q(0,lo,s),q(1,lo,s),q(1,hi,s),q(0,hi,s)]
  face(s===1?row:[row[1],row[0],row[3],row[2]],c,'solid',undefined,null,[.72,.72,1,1])
 }
 face([q(0,hi,1),q(1,hi,1),q(1,hi,-1),q(0,hi,-1)],c)
 face([q(0,lo,-1),q(1,lo,-1),q(1,lo,1),q(0,lo,1)],c)
 if(end){
  face([q(0,lo,-1),q(0,lo,1),q(0,hi,1),q(0,hi,-1)],c)
  face([q(1,lo,1),q(1,lo,-1),q(1,hi,-1),q(1,hi,1)],c)
 }
}
function obstacle(a,b,z,w,y,h){
 block((a+b)/2,z,b-a,w,h,y,false)
}
// Block the sloping soffit at ground level while preserving the passage
// beneath the taller half. The same volumes stay below walking eye height.
function soffit(a,b,y,v,z,d){
 const slices=Math.max(1,Math.ceil((v-y)/.25))
 for(let i=0;i<slices;i++){
  const t=i/slices,u=(i+1)/slices
  obstacle(mix(a,b,t),mix(a,b,u),z,d,mix(y,v,t)-.95,mix(y,v,u))
 }
}
function balustrade(x,u,y,v,z){
 const n=Math.ceil((u-x)/1.43)
 ribbon(x,u,y,v,z,.214,-.2,.143,limestone)
 ribbon(x,u,y,v,z,.084,1.195,1.253,steel)
 for(let i=0;i<n;i++){
  const a=mix(x,u,i/n),b=mix(x,u,(i+1)/n)
  const lo=mix(y,v,i/n),hi=mix(y,v,(i+1)/n)
  face([[a,lo+.144,z],[b,hi+.144,z],[b,hi+1.197,z],[a,lo+1.197,z]],'a6ccd0','rail')
  box(a,lo+.137,z,.049,1.068,.063,'8e9699')
  box(a,lo+.133,z,.097,.126,.104,'757679')
  for(const h of [.357,1.062])box(a,lo+h,z,.108,.038,.077,'b6bfc0')
  obstacle(a,b,z,.08,lo-.12,hi+1.26)
 }
}

export function stoneStairs(L,H,wingWidth=null){
 const pad=1.59,top=2.64,rise=H/3,run=(L-2*pad-top)/3,n=20
 const pitch=run/n,dh=rise/n
 for(let j=0;j<3;j++){
  const a=j*(run+pad),b=a+run,c=b+(j===2?top:pad)
  const low=j*rise,high=(j+1)*rise
  ribbon(a,b,low,high,0,5.7,-.883,.008,'a9a49c')
  path((a+b)/2,0,run,5.7,low,high)
  path((b+c)/2,0,c-b,5.7,high)
  soffit(a,b,low,high,0,5.7)
  soffit(b,c,high,high,0,5.7)
  for(let k=0;k<n;k++){
   const x=a+pitch*k,y=low+dh*(k+1)
   box(x+pitch/2,y-dh-.006,0,pitch,dh+.006,5.7,k%3?'abaeaf':'b6b7b5')
   // Fine joints split each tread into individual stone flags.
   for(let t=-2;t<=2;t++)slab(x+pitch/2,y+.003,t*1.036+(k%2?.24:-.24),.252,.009,'74777b')
   box(x+.012,y-.028,0,.037,.03,5.692,'d9d8d3')
   for(const f of [.058,.078])slab(x+f,y+.004,0,.01,5.68,'777a7b')
  }
  box((b+c)/2,high-.883,0,c-b,.878,5.7,'c2bbb1')
  slab((b+c)/2,high,0,c-b,5.7,'cccecf','pave',3.1)
  if(wingWidth===null&&j<2){
   box((b+c)/2,.01,-1.68,.834,high-.887,.91,'b3aaa0')
   block((b+c)/2,-1.68,.834,.91,high-.88,0,false)
  }
  for(const [x,u,y,v] of [[a,b,low,high],[b,c,high,high]]){
   // The glass side follows all three landings. The opposite stone wall
   // screens the differences between the escalator slope and stair profile.
   const wing=wingWidth??(j===0?0:j===1?1.51:3.645)
   const edge=left-wing
   if(wing){
    ribbon(x,u,y,v,(left+edge)/2,wing,-.875,.065,'bcafa4')
    soffit(x,u,y,v,(left+edge)/2,wing)
    ribbon(x,u,y,v,left,.159,.061,.105,'e0d8d0')
    if(wingWidth===null&&x===a){
     const gap=j===1?wing:wing-1.51
     at(x,edge+gap/2,PI/2,()=>balustrade(-gap/2,gap/2,y,y,0))
     box(x,y-.87,edge+gap/2,.034,.934,gap,'b5a89e')
    }
    const sections=Math.ceil((u-x)/1.325)
    for(let k=0;k<sections;k++)box(mix(x,u,k/sections),mix(y,v,k/sections)-.857,edge-.151,.014,.874,.095,joint)
   }
   balustrade(x,u,y,v,edge)
   ribbon(x,u,y,v,edge-.022,.36,-.874,.061,'bcafa4')
   ribbon(x,u,y,v,edge-.022,.379,-.888,-.825,joint)
   // The inner glass keeps the low coping and planters clear of the steps.
   if(wing&&x===a){
    balustrade(x,u,y,v,left)
    balustrade(u,c,v,v,left)
   }
   ribbon(x,u,y,v,right+.168,.334,-.86,1.086,'c3b9ae',true)
   ribbon(x,u,y,v,right+.168,.358,1.086,1.146,'e0d9cf')
   ribbon(x,u,y,v,right+.168,.348,1.062,1.086,joint)
   const m=Math.ceil((u-x)/1.39)
   for(let i=0;i<m;i++){
    const r=mix(x,u,i/m),Y=mix(y,v,i/m)
    box(r,Y-.837,right+.168,.011,1.90,.336,joint)
    obstacle(r,mix(x,u,(i+1)/m),right+.168,.334,Y-.893,mix(y,v,(i+1)/m)+1.16)
   }
  }
  if(j===0){
   box(0,.058,left,.048,1.169,.066,steel)
   box(0,.011,right+.168,.045,1.135,.362,limestone)
  }
 }
}

// A single uniform drives both flights. In still renders the neutral phase
// keeps the same geometry and the walking surfaces stay independent of time.
export const phase={value:0}
export function escalator(time){
 phase.value=(time*1.24)%1
}
function treadMaterial(dx,dy,tag){
 // Closely spaced high-contrast ribs are filtered together at a distance.
 const map=mats.comb?.map??canvas(512,128,(c,W,H)=>{
  c.fillStyle='#2e3239';c.fillRect(0,0,W,H)
  for(let k=0;k<128;k++){
   c.fillStyle='#737981';c.fillRect(k*4,0,2,H)
   c.fillStyle='#999fa4';c.fillRect(k*4,0,1,H)
  }
  c.fillStyle='#efc74f';c.fillRect(0,0,W,5)
  c.fillRect(1,0,5,H);c.fillRect(W-6,0,5,H)
 })
 map.anisotropy=8
 mats.comb??=new T.MeshLambertMaterial({map,vertexColors:true})
 // Batches store world positions. Project onto the normal of the current
 // pair to select the opposite lane, then advance along the same axis.
 const [x,z]=to(0,(belts[0]+belts[1])/2),[X,Z]=to(1,(belts[0]+belts[1])/2)
 const c=X-x,s=Z-z
 for(const id of ['beltSlope','beltFlat']){
  const m=mats[tag+id]=mats.comb.clone()
  m.customProgramCacheKey=()=>tag+id
  m.onBeforeCompile=shader=>{
   shader.uniforms.treadPhase=phase
   const slope=id==='beltSlope'?dy:0
   shader.vertexShader='uniform float treadPhase;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n'+
    'float lane=dot(position.xz-vec2('+x.toFixed(6)+','+z.toFixed(6)+'),vec2('+(-s).toFixed(8)+','+c.toFixed(8)+'));\n'+
    'float progress=lane<0.0?treadPhase:1.0-treadPhase;\n'+
    'transformed+=vec3('+(c*dx).toFixed(8)+','+slope.toFixed(8)+','+(s*dx).toFixed(8)+')*progress;')
  }
 }
}
function tread(a,b,h,z,w,c,m='comb'){
 face([[a,h,z+w/2],[b,h,z+w/2],[b,h,z-w/2],[a,h,z-w/2]],c,m,[0,0,0,1,1,1,1,0])
}
function turn(x,y,z,s){
 const centre=y+.587,r=.485
 for(let j=0;j<16;j++){
  const p=t=>[x+s*r*Math.sin(t),centre+r*Math.cos(t),z]
  const a=p(j*PI/16),b=p((j+1)*PI/16)
  face([a,b,[x,centre,z]],'9fbac2','rail')
  const q=(i,u,v)=>{
   const t=(i+j)*PI/16
   return [x+s*(r+u*.044)*Math.sin(t),centre+(r+u*.044)*Math.cos(t),z+v*.052]
  }
  for(const t of [-1,1]){
   const side=[q(0,-1,t),q(0,1,t),q(1,1,t),q(1,-1,t)]
   face(s*t<0?side:side.reverse(),'1d2129')
   const edge=[q(0,t,-1),q(1,t,-1),q(1,t,1),q(0,t,1)]
   face(s*t<0?edge:edge.reverse(),t<0?'13171c':'343840')
  }
 }
 block(x+s*.244,z,.513,.108,y+1.12,y-.06,false)
}
function beltSide(z,L,H,start,end){
 const bottom=.85,top=L-1.41
 const A=t=>mix(start,end,t),B=t=>H*t
 const knots=[[bottom,0],[start,0],...[...Array(11)].map((_,i)=>[A((i+1)/12),B((i+1)/12)]),[end,H],[top,H]]
 for(let j=0;j<knots.length-1;j++){
  const [a,y]=knots[j],[b,v]=knots[j+1]
  ribbon(a,b,y,v,z,.235,-.214,.217,steel)
  ribbon(a,b,y,v,z,.201,.217,.245,'292f36')
  face([[a,y+.243,z],[b,v+.243,z],[b,v+1.023,z],[a,y+1.023,z]],'9cbfc7','rail')
  box(a,y+.241,z,.013,.776,.019,'84959b')
  ribbon(a,b,y,v,z,.088,.988,1.026,'8a949e')
  ribbon(a,b,y,v,z,.103,1.026,1.114,'1b1f25')
  ribbon(a,b,y,v,z,.061,1.114,1.122,'363b40')
  obstacle(a,b,z,.136,y-.28,v+1.15)
 }
 turn(bottom,0,z,-1)
 turn(top,H,z,1)
}
export function escalators(L,H,tag=''){
 const start=2.77,end=L-3.4,n=47,dx=(end-start)/n,dy=H/n
 treadMaterial(dx,dy,tag)
 for(const z of belts){
  for(const [a,b,y,v] of [[0,start,0,0],[start,end,0,H],[end,L,H,H]]){
   ribbon(a,b,y,v,z,1.594,-.986,-.011,'898c8f',true)
   path((a+b)/2,z,b-a,1.438,y,v)
   soffit(a,b,y,v,z,1.56)
   for(let s of [-1,1]){
    ribbon(a,b,y,v,z+s*.552,.055,-.052,.239,'343a40')
    ribbon(a,b,y,v,z+s*.77,.069,-.88,-.795,'c3c6c6')
   }
  }
  for(let i=-4;i<n+3;i++){
   const x=start+i*dx,y=Math.max(0,Math.min(H,(i+1)*dy))+.014
   const m=tag+(i>=-1&&i<n-1?'beltSlope':'beltFlat')
   tread(x,x+dx,y,z,1.079,'d3d8dc',m)
   face([[x,y-dy-.018,z-.54],[x,y-dy-.018,z+.54],[x,y,z+.54],[x,y,z-.54]],'747a80',m,[0,0,1,0,1,1,0,1])
  }
  for(const s of [-1,1]){
   const x=s<0?start:end,h=s<0?.031:H+.031
   const outside=s<0?0:L,r=x+s*dx*3
   box((outside+r)/2,h-.061,z,Math.abs(r-outside),.06,1.637,'90979e')
   tread(Math.min(r,outside),Math.max(r,outside),h+.002,z,1.399,'ffffff')
   slab(r+s*.024,h+.005,z,.047,1.12,'d6a93f')
   for(const side of [-1,1]){
    const head=s<0?.85:L-1.41
    box(head-s*.108,h+.007,z+side*.653,.581,.224,.234,'464c52')
    box(head+s*.123,h+.037,z+side*.653,.119,.108,.246,'1d2024')
    box(head-s*.104,h+.229,z+side*.653,.542,.019,.235,'b5bec5')
   }
  }
 }
 for(const z of rails)beltSide(z,L,H,start,end)
}

function clippedBed(x,z,w,d,H,index){
 box(x,-.018,z,w,H,d,'b6b2ac')
 box(x,H-.098,z,w+.04,.107,d+.04,'d3cfca')
 slab(x,H+.011,z,w-.18,d-.18,'57453c')
 block(x,z,w,d,Math.max(.86,H+.42),0,false)
 for(let j=0;j<Math.ceil(d/.32);j++){
  const u=z-d/2+.153+j*.32
  for(let k=0;k<Math.ceil(w/.355);k++){
   const v=x-w/2+.16+k*.355,c=['5b873a','6d9943','7ea84b','4e7933'][(j+3*k+index)%4]
   for(let i=0;i<3;i++){
    const t=i*PI/3+.47*Math.sin(j+k),a=.344*Math.cos(t),b=.344*Math.sin(t)
    const lo=H-.024,high=H+.389+.058*Math.sin(k+1.71*j)
    face([[v-a,lo,u-b],[v+a,lo,u+b],[v+a*.58,high,u+b*.58],[v-a*.58,high,u-b*.58]],c,'leaf',undefined,
     [-b,.36,a,-b,.36,a,-b,.78,a,-b,.78,a],[.38,.41,1,.94])
   }
  }
 }
}
function potted(x,y,z){
 pole(x,y,z,.227,.517,'bb6e3d',18,.289)
 pole(x,y+.489,z,.298,.068,'db8757',18)
 pole(x,y+.555,z,.26,.018,'54423a',16)
 pole(x,y+.548,z,.036,.233,'59533b',7)
 // Dark tied covers on the winter planters.
 const n=16,rows=[[.646,.146],[.782,.301],[1.079,.349],[1.329,.261],[1.467,.047]]
 function P(j,i){
  const [h,r]=rows[j],a=i*2*PI/n
  const d=r*(1+.089*Math.sin(i*2.7489+j*.52))
  return [x+Math.cos(a)*d,y+h+.023*Math.sin(i*2.356),z+Math.sin(a)*d]
 }
 for(let i=0;i<n;i++){
  for(let j=0;j<rows.length-1;j++){
   face([P(j,i),P(j+1,i),P(j+1,i+1),P(j,i+1)],i%3?'294842':'203f39')
  }
  face([P(4,i),[x,y+1.518,z],P(4,i+1)],'2d4d44')
 }
}
function hubSign(L,H){
 const x=L-1.15,z=-5.92
 box(x,H+.12,z,4.86,.92,.14,'1f2d3d')
 box(x,H+.02,z,5.02,.12,.26,'aeb4b8')
 const k='decal-hub'
 mats[k]??=new T.MeshLambertMaterial({
  map:canvas(1024,200,(c,W,Hh)=>{
   c.fillStyle='#1b2938';c.fillRect(0,0,W,Hh)
   c.strokeStyle='#ffffff';c.lineWidth=6
   c.beginPath();c.arc(96,100,66,0,2*PI);c.stroke()
   c.font='800 58px Arial,sans-serif';c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle'
   c.fillText('AI',96,102)
   c.font='800 76px "PingFang SC",Arial,sans-serif';c.fillText('中关村AI北纬社区',585,76)
   c.font='700 30px Arial,sans-serif';c.fillStyle='#dceeff';c.fillText('ZGCA  AI  NORTH  LATITUDE  HUB',585,152)
  }),
  emissive:new T.Color(0x3a4858)
 })
 plane(x,H+.14,z-.08,4.76,.86,'ffffff',k)
 at(x,z+.08,PI,()=>plane(0,H+.14,0,4.76,.86,'ffffff',k))
}
function sideGarden(L,H){
 // Multi-tiered lush green boxwood hedge terraces with orange cube & wood bench accents (SXX7609.JPG).
 for(let j=0;j<5;j++){
  const depth=2.95+.82*j
  clippedBed(.78+j*1.32,-3.17-depth/2,1.29,depth,.32+j*.56,j)
 }
 // Slatted wood bench with signature bright-orange cube block at the base terrace.
 box(2.1,.02,-7.65,2.45,.44,.58,'9c643b')
 slab(2.1,.465,-7.65,2.48,.61,'b97a49')
 box(3.72,.02,-7.65,.68,.64,.66,'e36b2c')
 block(2.55,-7.65,3.45,.68,.72,0,false)
 const top=L-2.64
 // Back the upper planters with a recessed support core and jointed cladding.
 const w=1.79
 box(top+1.42,.003,-4.745,w,H-.863,2.16,'c8c4bc')
 for(let i=0;i<4;i++){
  box(top+.491,i*2.11,-4.745,.103,2.097,2.19,'d7d3cb')
  box(top+1.42,i*2.11,-5.86,w+.107,2.097,.083,'d2cec6')
 }
 block(top+1.42,-4.745,w+.125,2.28,H-.87,0,false)
 box(top+.435,H+.07,-4.745,.852,.108,3.42,'ded3c3')
 obstacle(top,top+.71,-4.744,3.7,H-.17,H+1.44)
 for(let j=0;j<3;j++){
  box(top+.43,H+.18,-3.55-j*1.12,.62,.54,.62,'30373f')
  slab(top+.43,H+.73,-3.55-j*1.12,.54,.54,'689642','lawn',2)
 }
 hubSign(L,H)
 box(L,H+.1,-deckHalf+.102,.063,1.13,.072,steel)
}

// Raised sheet-metal C5 on the light stone corner pier. Build the strokes
// with their returns so the letters also read from a grazing angle.
function metalLetters(y){
 const strip=(points,d)=>{
  for(let i=0;i<points.length-1;i++){
   const [x,h]=points[i],[X,H]=points[i+1],r=Math.hypot(X-x,H-h)
   const a=(x+X)/2,b=(h+H)/2,dx=(X-x)/r,dy=(H-h)/r
   const p=(s,t,z)=>[.864*(a+s*dx*(r/2+.016)-dy*t*d),y+.864*(b+s*dy*(r/2+.016)+dx*t*d),z]
   const outer=.174,inner=.055
   face([p(-1,-1,outer),p(1,-1,outer),p(1,1,outer),p(-1,1,outer)],'f2eee8')
   for(const s of [-1,1]){
    const row=[p(-1,s,inner),p(1,s,inner),p(1,s,outer),p(-1,s,outer)]
    face(s===-1?row:row.reverse(),'9fa2a3')
   }
   if(i===0||i===points.length-2){
    const s=i===0?-1:1
    const row=[p(s,-1,inner),p(s,1,inner),p(s,1,outer),p(s,-1,outer)]
    face(s>0?row:row.reverse(),'858b8d')
   }
  }
 }
 const arc=(x,h,r,t,u)=>Array.from({length:25},(_,j)=>{
  const a=mix(t,u,j/24)
  return [x+r*Math.cos(a),h+r*Math.sin(a)]
 })
 strip(arc(-.793,0,.65,.53,2*PI-.53),.085)
 strip([[1.251,.653],[.426,.653],[.377,.049],...arc(.788,-.164,.477,2.53,-2.536)],.084)
}
function portal(H){
 // The upper rear door is adjacent to the escalator head, distinct from
 // the short bridge on the east face of C5.
 const centre=8.805
 box(centre,H-.95,7.749,14.462,.928,2.395,'ae9c89')
 slab(centre,H+.004,7.749,14.462,2.395,'c5bab1','planks',4)
 path(centre,7.749,14.462,2.395,H)
 box(10.01,H+.011,8.72,10.106,9.388,1.226,'493e36')
 block(10.01,8.72,10.106,1.28,H+9.36,H-.13,false)
 at(8.652,8.09,PI,()=>{
  for(let i=0;i<7;i++){
   const x=(i-3)*.826
   for(const [a,b] of [[.036,3.219],[3.307,4.137],[4.287,8.539]]){
    plane(x,H+a,.017,.816,b-a,i%2?'39576c':'496577','glass')
    box(x-.412,H+a,.064,.046,b-a,.117,bronze)
   }
   box(x,H+3.221,.061,.826,.084,.111,bronze)
   if(i===2||i===3)box(x+(i===2?.329:-.329),H+.831,.151,.031,1.273,.047,'cbc4b5')
  }
  box(0,H+4.141,.089,5.85,.153,.162,bronze)
  box(0,H+8.545,.312,6.35,.953,.86,limestone)
 })
 // Fold the light bronze panels around both sides of the recessed glass.
 for(const [x,w] of [[12.973,3.75],[5.254,1.627]]){
  box(x,H-.01,7.502,w,9.524,2.231,joint)
  const n=w>2?3:2
  for(let i=0;i<n;i++)for(let j=0;j<5;j++){
   box(x+(i-(n-1)/2)*w/n,H+j*1.9,6.325,w/n-.022,1.883,.118,j%2?'e3dcd3':'e5dfd6')
  }
  block(x,7.46,w,2.364,H+9.54,H-.15,false)
 }
 at(12.973,6.257,PI,()=>metalLetters(H+7.867))
 // The copper fins continue along the upper return beside the stair.
 box(-1.785,H-.048,9.375,12.492,9.378,2.863,'3d444d')
 for(let i=0;i<5;i++)box(-8.067,H+i*1.9,9.298,.211,1.888,3.371,'d2c7ba')
 box(-7.713,H+.002,7.617,.748,9.414,.375,'d2c7ba')
 box(-1.785,H-.459,7.925,12.492,.613,.676,'b6a99e')
 box(-1.785,H+8.548,7.912,12.492,.967,.707,limestone)
 for(let i=0;i<19;i++){
  const x=4.155-i*.658
  at(x,7.933,PI,()=>{
   plane(0,H+.17,.038,.655,8.373,'385260','glass')
   const u=i%4===1?1.114:.43,d=i%3===0?.374:.575
   box(.074,H+u,.136+d*.5,.103,8.529-u,d,'895e46')
   box(.074,H+u,.14+d,.117,8.527-u,.024,'b08365')
   if(i%3===0)box(-.152,H+.172,.11,.307,8.37,.117,'785038')
  })
 }
 // The equipment cabinet is set off from the doorway on the right.
 box(6.396,H,7.504,.555,1.306,.43,'826e58')
 box(6.396,H+.026,7.272,.495,1.241,.042,'98846d')
 box(6.396,H,7.484,.639,.126,.584,'c6c4ba')
 box(6.235,H+.631,7.232,.041,.243,.043,'565555')
 block(6.396,7.504,.62,.55,H+1.359,H-.06,false)
}

export function isGardenStair({a,b}){
 return Math.abs(a[0]-29.1)<.01&&Math.abs(a[1]+49.7)<.01&&Math.abs(b[0]-51.4)<.01
}
export function atRearDoor(){
 return false
}
export function grandStair({a,b,h}){
 const L=b[0]-a[0]
 section('C5 · garden stair')
 at(a[0],a[1],0,()=>{
  stoneStairs(L,h)
  escalators(L,h)
  sideGarden(L,h)
 })
 at(b[0],b[1],0,()=>{
  for(let i=0;i<21;i++){
   const x=.143+i*.285
   let z=-6.454,k=0
   while(z<6.447){
    const next=Math.min(6.454,z+(k===0?.455+(i%4)*.177:1.185))
    const c=['b9bcc1','bcbfc3','a9acb2','b8b8ba','d2d2d1','a3a6aa'][(i*5+k*7+(i*k)%7)%6]
    slab(x,h-.013,(next+z)*.5,.282,next-z-.004,c,'pave',3.5)
    z=next;k++
   }
  }
  slab(5.995,h-.009,0,.054,13.04,'646367')
 })
 section('Skywalk · stairs')
}
