import * as T from 'three'
import {FrontSide,ShapeUtils,Vector2} from 'three'
import {at,section,box,plane,pole,span,face,beam,slab,block,label,text,PI,path,decals,mats,canvas} from './geometry.js'
import {hedge,lamp,tree} from './garden.js'
import {letters} from './buildings.js'
import {phase} from './grandStair.js'

// Full-scale θ-shaped Zone C sunken plaza (73.0 m N–S × 27.6 m W–E open aperture)
// matching ground-truth layout & campus photography:
// - West B1 (under C7/C8, z = -68.8): 食堂 / 学院餐厅 (cream stone fascia + 3D bronze-gold letters).
// - East B1 (under C5/C9, z = -41.2): 图书馆 (warm oak bookshelves, globe pendants, orange chairs).
// - North B1 (under North bar, x = +25.5): 永丰派出所 · 学院警务室.
// - Directly underneath the middle crossbar bridge (x = -11.0, z = -54.5): Tims 天好咖啡
//   curved dark-bronze glass pavilion flanked by cylindrical bronze bridge columns.
export const courtVoid=[[-52.0,-73.8],[28.4,-73.8],[28.4,-36.2],[-52.0,-36.2]]
export function inLowerCourt(x,z){
 return x>-52.0&&x<28.4&&z>-73.8&&z<-36.2
}

const F=-5.24
const ivory='e6e2d9',steel='a9aaa6',frame='374049',wood='ac744d',oak='d4aa78',orange='e26a2c',terracotta='c27143'
const wall=(x,z,w,d)=>block(x,z,w,d,-.63,F,false)
const fixture=(x,z,w,d,h=1.19)=>block(x,z,w,d,F+h,F,false)

function rounded(nodes){
 const pts=[]
 for(let i=0;i<nodes.length;i++){
  const [x,z,r]=nodes[i]
  if(!r){pts.push([x,z]);continue}
  const tangent=([a,b])=>{
   const k=r/Math.hypot(x-a,z-b)
   return [(a-x)*k,(b-z)*k]
  }
  const [dx,dz]=tangent(nodes[(i+nodes.length-1)%nodes.length])
  const [ex,ez]=tangent(nodes[(i+1)%nodes.length])
  const n=Math.max(5,Math.ceil(r*2.4))
  for(let j=0;j<=n;j++){
   const s=1-j/n,t=1-s
   pts.push([x+s*s*dx+t*t*ex,z+s*s*dz+t*t*ez])
  }
 }
 return pts
}

export function thetaLoops(){
 const northLoop=rounded([
  [-7.6,-68.8,2.2],
  [25.5,-68.8,12.8],
  [25.5,-48.4],
  [25.5,-42.0],
  [25.5,-41.2],
  [-7.6,-41.2,2.2]
 ])
 const southLoop=rounded([
  [-47.5,-68.8,12.8],
  [-14.4,-68.8,1.0],
  [-14.4,-67.6],
  [-14.4,-62.4],
  [-14.4,-41.2,2.2],
  [-47.5,-41.2],
  [-47.5,-42.0],
  [-47.5,-48.4]
 ])
 return [northLoop,southLoop]
}

function isApertureExit(x,z,u,v){
 if(Math.abs(x-25.5)<.02&&Math.abs(u-25.5)<.02&&Math.min(z,v)>=-48.45&&Math.max(z,v)<=-41.95)return true
 if(Math.abs(x+47.5)<.02&&Math.abs(u+47.5)<.02&&Math.min(z,v)>=-48.45&&Math.max(z,v)<=-41.95)return true
 if(Math.abs(x+14.4)<.02&&Math.abs(u+14.4)<.02&&Math.min(z,v)>=-67.65&&Math.max(z,v)<=-62.35)return true
 return false
}

function terrace(railing){
 const loops=thetaLoops(),cuts=new Set([-52.0,28.4]),edges=[]
 const outer=courtVoid
 // Strip 180° collinear split-points and orient holes opposite to outer so Earcut never bridges across northLoop.
 const cleanHoles=loops.map(loop=>loop.filter((p,i)=>{
  const a=loop[(i+loop.length-1)%loop.length],b=loop[(i+1)%loop.length]
  const ux=p[0]-a[0],uz=p[1]-a[1],vx=b[0]-p[0],vz=b[1]-p[1]
  const l1=Math.hypot(ux,uz),l2=Math.hypot(vx,vz)
  return l1>.005&&l2>.005&&Math.abs(ux*vz-uz*vx)/(l1*l2)>.002
 }).slice().reverse())
 const points=outer.concat(...cleanHoles)
 const contour=pts=>pts.map(([x,z])=>new Vector2(x,z))
 for(const tri of ShapeUtils.triangulateShape(contour(outer),cleanHoles.map(contour))){
  let [a,b,c]=tri.map(i=>points[i])
  if((b[0]-a[0])*(c[1]-a[1])>(c[0]-a[0])*(b[1]-a[1]))[b,c]=[c,b]
  const topTri=[a,b,c],botTri=[a,c,b]
  face(botTri.map(([x,z])=>[x,-.72,z]),'d9d4ca','solid',undefined,[0,-1,0])
  face(topTri.map(([x,z])=>[x,0,z]),'faf8f4','pave',topTri.flatMap(([x,z])=>[x/5.76,-z/5.76]),[0,1,0])
 }
 for(const loop of loops)for(let i=0;i<loop.length;i++){
  const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length]
  if(u!==x){
   edges.push([x,z,u,v])
   const n=Math.ceil(Math.abs(v-z)/.28)||1
   for(let k=1;k<n;k++)cuts.add(x+(u-x)*k/n)
  }
  cuts.add(x)
  span([x,z],[u,v],w=>{
   const bridgeSide=Math.abs(x-u)<.02&&(Math.abs(x+7.6)<.02||Math.abs(x+14.4)<.02)&&w>6
   const fasciaCol=bridgeSide?terracotta:ivory
   box(0,-.79,0,w,.785,.11,bridgeSide?'9d5530':'aba8a2')
   const n=Math.max(1,Math.ceil(w/1.38))
   for(let k=0;k<n;k++)box(((k+.5)/n-.5)*w,-.772,0,w/n-.012,.752,.135,fasciaCol)
   if(isApertureExit(x,z,u,v))return
   if(w>.95){
    railing(0,0,w,0,false,bridgeSide)
   }else{
    box(0,0,0,w+.016,.16,.23,'dcd9cf')
    box(0,1.2,0,w+.015,.061,.092,'b2b2a9')
    plane(0,.157,0,w,1.045,'88cbd2','rail')
    if(i%3===0)box(-w/2,.13,0,.042,1.08,.045,steel)
   }
   block(0,0,w,.105,1.265,-.12,false)
  })
 }
 const sorted=[...cuts].sort((a,b)=>a-b)
 for(let i=1;i<sorted.length;i++){
  const a=sorted[i-1],b=sorted[i],x=(a+b)*.5
  if(b-a<.0001)continue
  const zs=[-73.8,-36.2]
  for(const [l,z,r,v] of edges)if((x>l)!==(x>r))zs.push(z+(x-l)/(r-l)*(v-z))
  zs.sort((a,b)=>a-b)
  for(let j=1;j<zs.length;j+=2)path(x,(zs[j]+zs[j-1])/2,b-a,zs[j]-zs[j-1],0)
 }
 for(const [x,w] of [[-12.45,.18],[-11.0,.96],[-9.55,.18]]){
  slab(x,.008,-55,w,29.6,'c9c2b8','pave',5.76)
 }
 // Cylindrical bronze-clad bridge columns flanking the under-bridge Tims pavilion.
 for(const [x,z] of [[-11.0,-61.8],[-11.0,-47.2]]){
  pole(x,F,z,.41,4.52,'9d6d4c',28,.41)
  for(const [y,r,c] of [[F,.46,'5e4637'],[F+.1,.435,'b68562'],[-.84,.45,'6d503d']])pole(x,y,z,r,.1,c,24)
  fixture(x,z,.8,.8,4.52)
 }
 for(const x of [-9.4,-12.6])for(const z of [-65.2,-44.8]){
  box(x,-.75,z,.88,.07,.16,'f9ead5','lit')
 }
}

function eastStair(north){
 const zCenter=-45.2,w=6.2
 const a=north?[12.5,zCenter]:[-34.5,zCenter]
 const b=north?[25.5,zCenter]:[-47.5,zCenter]
 span(a,b,L=>{
  const run=(L-2.4)/3,rise=-F/3
  for(let j=0;j<3;j++){
   const x=-L*.5+j*(run+1.2),y=F+j*rise
   path(x+run/2,0,run,w,y,y+rise)
   for(let i=0;i<11;i++){
    const t=x+i*run/11,h=y+(i+1)*rise/11
    box(t+run/22,F-.02,0,run/11+.004,h-F+.02,w,'c8c7c2')
    box(t+.032,h-.036,0,.08,.042,w-.04,'e5e3dc')
    slab(t+.07,h+.012,0,.018,w-.16,'827f78')
   }
   const len=j<2?1.2:0
   if(len){
    box(x+run+.6,F-.025,0,1.2,y+rise-F+.025,w,'c8c7c2')
    path(x+run+.6,0,1.2,w,y+rise)
   }
   for(const v of [-.485,0,.485]){
    const z=w*v
    beam([x,y+1.04,z],[x+run,y+rise+1.04,z],.036,'7b7d7d')
    if(len)beam([x+run,y+rise+1.04,z],[x+run+len,y+rise+1.04,z],.036,'7b7d7d')
    for(let k=0;k<5;k++)pole(x+run*k/4,y+rise*k/4,z,.026,1.04,steel,7)
    if(v!==0)block(x+(run+len)*.5,z,run+len,.05,y+rise+1.08,F,false)
   }
   const sideSign=north?-1:1
   const zCheek=sideSign*(w*.5+.095)
   for(const s of [-1,1]){
    const Z=zCheek+s*.09
    const p=[[x,F-.02,Z],[x+run,F-.02,Z],[x+run,y+rise+.28,Z],[x,y+.28,Z]]
    face(s===1?p:p.reverse(),ivory)
   }
   beam([x,y+.265,zCheek],[x+run,y+rise+.265,zCheek],.15,ivory)
   if(len)box(x+run+len*.5,F,zCheek,len,y+rise-F+.36,.19,ivory)
  }
  const signZ=(north?-1:1)*(w*.5+.22)
  at(-L*.5-.12,signZ,north?PI/2:-PI/2,()=>{
   box(0,F,0,.48,1.94,.18,'264663')
   label(0,F+.82,.102,.42,1.02,(c,W,H)=>{
    text(c,'B1',W*.5,H*.22,W*.52,'white')
    text(c,'↑  1F',W*.5,H*.64,W*.26,'#f7f4eb')
   },128,320)
  })
 })
}

function diagonalEscalator(){
 const A=[-13.6,-65.4],B=[-30.4,-52.2]
 const dxWorld=B[0]-A[0],dzWorld=B[1]-A[1]
 const L=Math.hypot(dxWorld,dzWorld),ang=Math.atan2(dzWorld,dxWorld)
 const start=2.3,end=L-2.1,n=48,stepX=(end-start)/n,stepY=F/n
 const lanes=[-.78,.78],rails=[-1.46,0,1.46]

 const baseMap=mats.comb?.map??canvas(512,128,(c,W,H)=>{
  c.fillStyle='#2e3239';c.fillRect(0,0,W,H)
  for(let k=0;k<128;k++){
   c.fillStyle='#737981';c.fillRect(k*4,0,2,H)
   c.fillStyle='#999fa4';c.fillRect(k*4,0,1,H)
  }
  c.fillStyle='#efc74f';c.fillRect(0,0,W,5);c.fillRect(1,0,5,H);c.fillRect(W-6,0,5,H)
 })
 baseMap.anisotropy=8
 mats.comb??=new T.MeshLambertMaterial({map:baseMap,vertexColors:true})
 const cs=dxWorld/L,sn=dzWorld/L
 for(const id of ['thetaSlope','thetaFlat']){
  const m=mats[id]=mats.comb.clone()
  m.customProgramCacheKey=()=>id+'-v2'
  m.onBeforeCompile=shader=>{
   shader.uniforms.treadPhase=phase
   const dy=id==='thetaSlope'?stepY:0
   shader.vertexShader='uniform float treadPhase;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n'+
    'float lane=dot(position.xz-vec2('+A[0].toFixed(6)+','+A[1].toFixed(6)+'),vec2('+(-sn).toFixed(8)+','+cs.toFixed(8)+'));\n'+
    'float progress=lane<0.0?treadPhase:1.0-treadPhase;\n'+
    'transformed+=vec3('+(cs*stepX).toFixed(8)+','+dy.toFixed(8)+','+(sn*stepX).toFixed(8)+')*progress;')
  }
 }

 at(A[0],A[1],ang,()=>{
  const mix=(p,q,t)=>p+(q-p)*t
  const truss=(x0,x1,y0,y1,z,d,lo,hi,col)=>{
   const q=(i,h,s)=>[i?x1:x0,(i?y1:y0)+h,z+s*d/2]
   for(const s of [-1,1]){
    const row=[q(0,lo,s),q(1,lo,s),q(1,hi,s),q(0,hi,s)]
    face(s===1?row:[row[1],row[0],row[3],row[2]],col,'solid',undefined,null,[.76,.76,1,1])
   }
   face([q(0,hi,1),q(1,hi,1),q(1,hi,-1),q(0,hi,-1)],col)
   face([q(0,lo,-1),q(1,lo,-1),q(1,lo,1),q(0,lo,1)],col)
  }

  for(const [a,b,y0,y1] of [[0,start,0,0],[start,end,0,F],[end,L,F,F]]){
   truss(a,b,y0,y1,0,3.06,-.88,-.02,'989da3')
   truss(a,b,y0,y1,0,3.14,-.92,-.86,'d6d4cc')
   for(const z of lanes){
    path((a+b)/2,z,b-a,1.34,y0,y1)
    for(const s of [-1,1])truss(a,b,y0,y1,z+s*.54,.06,-.03,.22,'333940')
   }
  }
  pole(6.8,F,0,.29,3.22,'8c9196',18)
  block(6.8,0,.64,.64,F+3.25,F,false)
  for(let k=0;k<10;k++){
   const t0=.46+k*.054,t1=t0+.054
   const x0=mix(start,L,t0),x1=mix(start,L,t1)
   const yTop=Math.max(F+.2,mix(0,F,Math.min(1,(x0-start)/(end-start))))
   block((x0+x1)/2,0,x1-x0+.05,3.12,yTop,F-.1,false)
  }
  for(let k=1;k<=6;k++){
   const s=3.0+k*2.3,y=mix(0,F,(s-start)/(end-start))-.93
   if(y>F+1.8)box(s,y,0,.74,.05,.24,'ffeed2','lit')
  }

  for(const z of lanes){
   for(let i=-2;i<n+2;i++){
    const x=start+i*stepX
    const y=Math.min(0,Math.max(F,(i+1)*stepY))+.012
    const yPrev=Math.min(0,Math.max(F,i*stepY))+.012
    const mat=i>=0&&i<n?'thetaSlope':'thetaFlat'
    face([[x,yPrev,z+.52],[x+stepX,yPrev,z+.52],[x+stepX,yPrev,z-.52],[x,yPrev,z-.52]],'cfd5da',mat,[0,0,0,1,1,1,1,0])
    if(Math.abs(y-yPrev)>.002){
     face([[x+stepX,y,z-.52],[x+stepX,y,z+.52],[x+stepX,yPrev,z+.52],[x+stepX,yPrev,z-.52]],'767d84',mat)
    }
   }
   box(1.0,-.03,z,2.0,.045,1.28,'9ea5ac')
   slab(2.02,.018,z,.06,1.1,'e6b949')
   box(L-1.0,F-.03,z,2.0,.045,1.28,'9ea5ac')
   slab(L-2.02,F+.018,z,.06,1.1,'e6b949')
  }

  const knots=[[0.45,0],[start,0],[end,F],[L-.45,F]]
  for(const z of rails){
   for(let j=0;j<knots.length-1;j++){
    const [a,y0]=knots[j],[b,y1]=knots[j+1]
    truss(a,b,y0,y1,z,.15,-.14,.22,'adb4ba')
    face([[a,y0+.22,z],[b,y1+.22,z],[b,y1+.98,z],[a,y0+.98,z]],'99c4ce','rail')
    truss(a,b,y0,y1,z,.09,.98,1.07,'1e232a')
    const segs=Math.max(1,Math.ceil((b-a)/1.2))
    for(let k=0;k<segs;k++){
     const u0=mix(a,b,k/segs),u1=mix(a,b,(k+1)/segs)
     const v0=mix(y0,y1,k/segs),v1=mix(y0,y1,(k+1)/segs)
     block((u0+u1)/2,z,u1-u0,.09,Math.max(v0,v1)+1.12,Math.min(v0,v1)-.2,false)
    }
   }
   for(const [xEnd,yEnd,dir] of [[.45,0,-1],[L-.45,F,1]]){
    const cy=yEnd+.56,r=.43
    for(let k=0;k<12;k++){
     const a0=k*PI/12,a1=(k+1)*PI/12
     const p0=[xEnd+dir*r*Math.sin(a0),cy+r*Math.cos(a0),z]
     const p1=[xEnd+dir*r*Math.sin(a1),cy+r*Math.cos(a1),z]
     beam(p0,p1,.048,'1e232a')
     face([p0,p1,[xEnd,cy,z]],'99c4ce','rail')
    }
    block(xEnd+dir*.2,z,.46,.1,yEnd+1.06,yEnd-.1,false)
   }
  }
 })
}

function retaining(w){
 box(0,F-.08,-.076,w,5.32,.152,'aca9a1')
 wall(0,0,w,.16)
 const count=Math.max(1,Math.ceil(w/1.58))
 for(let i=0;i<count;i++){
  const x=((i+.5)/count-.5)*w
  for(let j=0;j<5;j++)plane(x,F+j*1.045,.026,w/count-.018,1.024,j%2?ivory:'e1ddd6')
  if(i%3===1){
   box(x,F+2.42,.137,.18,.18,.207,'777777')
   plane(x,F+2.443,.244,.166,.086,'fff1c0','lit')
  }
 }
}

function panel(x,y,z,w,h,title,sub,col='#073674'){
 label(x,y,z,w,h,(c,W,H)=>{
  const g=c.createLinearGradient(0,0,0,H)
  g.addColorStop(0,col);g.addColorStop(.78,col);g.addColorStop(1,'#367cb3')
  c.fillStyle=g;c.fillRect(0,0,W,H)
  text(c,title,W/2,H*.39,H*.47,'#fff',undefined,600,W*.924)
  text(c,sub,W/2,H*.786,H*.183,'#e6f3ff',undefined,500,W*.936)
 },768,Math.ceil(768*h/w))
}

function windows(a,b,safetyStripe=false){
 if(b-a<.03)return
 const n=Math.max(1,Math.round((b-a)/1.44)),u=(b-a)/n
 for(let j=0;j<n;j++){
  const x=a+(j+.5)*u
  plane(x,F+.122,0,u-.053,2.794,'4b6d80','rail')
  box(x-u*.5,F,.021,.061,3.066,.126,frame)
  plane(x,F+.962,.028,u-.056,.036,safetyStripe?'c9463b':'c2cfcd')
  box(x,F,.006,u,.121,.115,'666b6f')
 }
 box(b,F,.021,.067,3.066,.127,frame)
 wall((a+b)/2,0,b-a,.09)
}

function frontage(w,depth,doors,creamFascia=false){
 box(0,F,-depth,w,4.74,.126,'dbd4c9')
 wall(0,-depth,w,.126)
 for(const s of [-1,1]){
  box(s*(w*.5-.055),F,-depth*.5,.11,4.73,depth,'e2ded4')
  wall(s*(w*.5-.055),-depth*.5,.11,depth)
 }
 if(creamFascia){
  // Smooth cream-stone jointed fascia band matching real photo of 学院餐厅 / 图书馆.
  box(0,F+2.95,.05,w,2.27,.38,'ebe6dc')
  const joints=Math.max(2,Math.round(w/1.8))
  for(let j=1;j<joints;j++)plane(w*(j/joints-.5),F+2.96,.25,.018,2.24,'c5bfb4')
  plane(0,F+4.12,.252,w,.018,'c5bfb4')
 }else{
  box(0,F+2.939,-.071,w,1.03,.217,'33373b')
  for(let j=0;j<14;j++)plane(0,F+2.98+j*.068,.084,w,.026,'71716c')
  box(0,F+3.943,.044,w,1.285,.54,ivory)
 }
 let end=-w*.5
 for(const x of [...doors].sort((a,b)=>a-b)){
  windows(end,x-1.14,creamFascia)
  end=x+1.14
  for(const s of [-1,1]){
   const u=x+1.12*s
   box(u,F,0,.115,2.993,.194,'757874')
   box(u,F+.687,.156,.051,1.434,.063,'dddacc')
  }
  box(x,F+2.81,.066,2.35,.153,.231,'585b59')
  slab(x,F+.039,.31,2.37,.984,'45484a')
 }
 windows(end,w*.5,creamFascia)
 for(let dx=1.25-w/2;dx<w*.5;dx+=2.15){
  box(dx,-.749,-depth*.52,.114,.138,depth*.82,'f5e5d4','lit')
 }
 slab(0,F+.021,-depth*.5,w-.2,depth-.23,'d6d0c0','pave',4.6)
}

function chair(x,z,s,c){
 box(x,F+.428,z,.457,.067,.46,c)
 box(x,F+.467,z+s*.211,.445,.345,.055,c)
 for(const t of [-1,1])box(x+t*.17,F,z,.034,.444,.292,frame)
}
function table(x,z,w=1.61,c='a97954'){
 box(x,F+.735,z,w,.073,.821,oak,'signStone')
 for(const s of [-1,1]){
  box(x+w*.32*s,F,z,.078,.75,.584,frame)
  for(const t of [-1,1])chair(x+t*.415,z+s*.612,s,c)
 }
 fixture(x,z,w,1.624)
}
function pendant(x,z){
 pole(x,F+2.79,z,.014,1.83,frame,4)
 pole(x,F+2.57,z,.241,.223,'88614a',12,.078)
 pole(x,F+2.533,z,.21,.047,'ffdda8',12,.21,'lit')
}
function globePendant(x,z){
 pole(x,F+2.95,z,.012,1.62,'3b3e42',6)
 pole(x,F+2.72,z,.19,.24,'fff9ec',14,.16,'lit')
}
function serviceDesk(x,z,w,tone){
 box(x,F,z,w,.992,.731,tone)
 box(x,F+.992,z,w+.13,.077,.812,'e8ded0')
 box(x,F+.081,z+.37,w,.086,.049,'71695e')
 for(let i=.12;i<w;i+=.181)plane(x+i-w*.5,F+.217,z+.377,.021,.757,'756254')
 fixture(x,z,w,.741)
}
function screen(x,z){
 box(x,F+1.067,z,.061,.184,.168,frame)
 box(x,F+1.21,z,.497,.326,.053,frame)
 plane(x,F+1.237,z+.032,.451,.277,'5b8fab','lit')
}

// 1. WEST SIDE (z = -68.8): 食堂 / 学院餐厅 (matching step_508_shot_5_zC_canteen_plaza.png).
function diningWest(){
 section('Sunken courtyard · 学院餐厅')
 // South-West Main Dining Hall (22 m wide, doors at x = -33.0 and -23.0).
 at(-28.0,-68.8,0,()=>{
  frontage(22.0,5.0,[-5.0,5.0],true)
  letters(0,F+3.36,.28,5.8,.84,'学  院  餐  厅','#8c633b',false)
  const names=['风味面食','精品热菜','特色主食','营养汤粥']
  for(let j=0;j<4;j++){
   const u=(j-1.5)*4.9
   serviceDesk(u,-3.95,4.2,'b9855d')
   panel(u,F+2.12,-4.85,3.8,.74,names[j],'学院餐厅','#22554f')
   screen(u+1.4,-3.9)
   plane(u,F+1.18,-3.62,3.9,.46,'a4c2ca','rail')
   box(u,F+1.64,-3.8,3.98,.07,.4,'686965')
   plane(u,F+1.63,-3.6,3.9,.03,'ffdda0','lit')
  }
  for(const x of [-8.4,-1.8,1.8,8.4]){
   table(x,-1.65,1.52,'68898a')
   pendant(x,-1.65)
  }
 })
 // North-West Dining Wing (18 m wide, door at x = +4.5).
 at(4.5,-68.8,0,()=>{
  frontage(18.0,5.0,[0],true)
  letters(0,F+3.36,.28,5.2,.78,'学 院 餐 厅 · 北 厅','#8c633b',false)
  for(let j=0;j<3;j++){
   const u=(j-1)*5.2
   serviceDesk(u,-3.95,4.3,'a8764f')
   panel(u,F+2.1,-4.85,3.9,.72,['自选餐线','轻食沙拉','鲜榨饮品'][j],'DINING HALL','#285751')
  }
  for(const x of [-6.2,-3.2,3.2,6.2]){
   table(x,-1.65,1.48,'748d86')
   pendant(x,-1.65)
  }
 })
}

// 2. EAST SIDE (z = -41.2): 图书馆 (matching step_569_shot_3_bd_lib_gips.png).
function bookcase(x,z,w,index){
 box(x,F+.04,z,w,2.68,.4,wood)
 const leaves=['a3483c','34727c','d5cbb8','374563','8c5746','d4b16a','697868','5778a4','d8d5c8']
 for(let shelf=0;shelf<7;shelf++){
  const y=F+.12+shelf*.365
  plane(x,y,z+.21,w-.09,.335,'493928')
  for(let i=0;i<16;i++){
   const k=index*47+shelf*7+i
   if((k*13)%21<3)continue
   plane(x+(i-7.5)*(w-.12)/16,y+.011,z+.23,(w-.12)/16-.012,.23+((k*17)%9)*.008,leaves[(k*13)%leaves.length])
  }
  box(x,y,z+.225,w,.04,.1,oak)
 }
}
function libraryEast(){
 section('Sunken courtyard · 图书馆')
 // 32 m wide East B1 library between the two East staircases; doors at x = -19.0 and -3.0.
 at(-11.0,-41.2,PI,()=>{
  frontage(32.0,5.2,[-8.0,8.0],true)
  slab(0,F+.026,-2.6,31.6,4.9,'c5986b','pave',3.8)
  letters(-8.0,F+3.36,.28,4.6,.82,'图  书  馆','#385249',false)
  panel(8.0,F+3.32,.27,6.4,.86,'图 书 馆 · 阅读空间','ACADEMY LIBRARY','#2b4b43')
  for(let j=0;j<13;j++)bookcase((j-6)*2.32,-4.82,2.2,j)
  fixture(0,-4.82,30.8,.46)
  // Warm wood-clad columns & study tables with signature orange accent chairs.
  for(const x of [-12.5,-4.0,4.0,12.5]){
   table(x,-2.05,1.62,'df6d32')
   globePendant(x,-2.05)
  }
  for(const cx of [-2.0,2.0]){
   pole(cx,F,-2.6,.34,4.5,'c79f72',20)
   fixture(cx,-2.6,.7,.7,4.5)
  }
 })
}

// 3. NORTH SIDE (x = +25.5): 永丰派出所 · 学院警务室.
function policeNorth(){
 section('Sunken courtyard · 学院警务室')
 at(25.5,-57.2,PI/2,()=>{
  frontage(13.0,4.6,[0],false)
  box(0,F+4.02,.38,7.4,1.04,.14,'1e2466')
  label(0,F+4.03,.46,7.3,1.02,(c,W,H)=>{
   const g=c.createLinearGradient(0,0,0,H)
   g.addColorStop(0,'#171c61');g.addColorStop(1,'#31378f')
   c.fillStyle=g;c.fillRect(0,0,W,H)
   text(c,'★',W*.1,H*.5,H*.34,'#f7d086')
   text(c,'永丰派出所 · 学院警务室',W*.54,H*.4,H*.34,'#ffffff',undefined,700,W*.8)
   text(c,'YONGFENG  POLICE  STATION',W*.54,H*.76,H*.15,'#dce9ff')
  },1024,180)
  serviceDesk(-2.4,-3.4,4.6,'536e8c')
  screen(-3.1,-3.32)
  panel(0,F+1.35,-4.45,6.4,1.22,'学 院 警 务 室','永丰派出所驻校工作站')
  for(const x of [2.8,4.6]){
   chair(x,-3.1,1,'4e6782')
   fixture(x,-3.1,.6,.6)
  }
 })
}

// 4. DIRECTLY UNDERNEATH THE MIDDLE CROSSBAR BRIDGE (x ∈ [-14.0, -8.0], z ∈ [-60.2, -48.8]):
//    Tims 天好咖啡 curved dark-bronze-framed floor-to-ceiling glass island pavilion!
function timsUnderBridge(){
 section('Sunken courtyard · Tims under bridge')
 at(-11.0,-54.5,0,()=>{
  // Local frame: +x = North (-8.0 is +3.0, -14.0 is -3.0), +z = East (-48.8 is +5.7, -60.2 is -5.7).
  const halfX=3.0,straightZ=2.7,r=3.0,H=4.48
  slab(0,F+.024,0,halfX*2-.1,straightZ*2+r*1.8,'cbb59b','pave',3.2)
  slab(0,F+H-.08,0,halfX*1.8,straightZ*2+r*1.5,'fff2db','lit')
  // Straight North (+x = +3.0) and South (-x = -3.0) glass walls, each with a centered 2.28 m open doorway!
  for(const sx of [-1,1]){
   const xw=sx*halfX
   at(xw,0,sx>0?-PI/2:PI/2,()=>{
    for(const sz of [-1,1]){
     const u=sz*(1.14+straightZ)/2,uw=straightZ-1.14
     plane(u,F+.12,0,uw-.06,3.36,'395362','rail')
     box(u,F,0,uw,.12,.14,'2b2f34')
     wall(u,0,uw,.14)
     box(sz*1.14,F,.02,.12,3.48,.18,'2b2f34')
     box(sz*1.04,F+.85,.12,.04,1.25,.05,'e0c49a')
    }
    // Deep warm-crimson & dark-bronze Tims header directly under the crossbar bridge soffit.
    box(0,F+3.48,-.04,straightZ*2,.98,.2,'2b2726')
    box(0,F+3.56,.12,4.4,.82,.14,'8c1628')
    label(0,F+3.6,.2,4.24,.74,(c,W,Hh)=>{
     c.fillStyle='#a8192b';c.fillRect(0,0,W,Hh)
     text(c,'Tims  天好咖啡',W*.5,Hh*.52,Hh*.48,'#fff8ee','Georgia',800,W*.92)
    },512,96)
    slab(0,F+.032,.25,2.24,.82,'464341')
   })
  }
  // Curved semicircular dark-bronze glass ends facing East (+z) and West (-z).
  for(const sz of [-1,1]){
   const oz=sz*straightZ,segs=10
   for(let k=0;k<segs;k++){
    const a0=(sz>0?-PI/2:PI/2)+k*PI/segs,a1=a0+PI/segs,am=(a0+a1)/2
    const x0=r*Math.sin(a0),z0=oz+r*Math.cos(a0)
    const x1=r*Math.sin(a1),z1=oz+r*Math.cos(a1)
    const chord=Math.hypot(x1-x0,z1-z0)
    at((x0+x1)/2,(z0+z1)/2,am,()=>{
     box(0,0+F,-.03,chord+.02,.12,.13,'2b2f34')
     plane(0,F+.12,0,chord-.02,3.36,'395362','rail')
     box(-chord/2,F,.01,.055,H,.12,'2b2f34')
     box(0,F+3.48,-.03,chord+.02,.98,.15,'2b2726')
     wall(0,0,chord,.14)
    })
   }
  }
  // Projecting glowing red Tims cube sign on the East underpass column side.
  box(2.1,F+2.92,straightZ+r+.36,.78,.78,.78,'9e1729')
  for(const a of [0,PI/2,-PI/2,PI])at(2.1,straightZ+r+.36,a,()=>{
   label(0,F+2.95,.4,.74,.74,(c,W,Hh)=>{
    c.fillStyle='#b51b2e';c.fillRect(0,0,W,Hh)
    text(c,'Tims',W*.5,Hh*.43,Hh*.36,'#fff5e8','Georgia',900)
    text(c,'天好咖啡',W*.5,Hh*.76,Hh*.15,'#ffffff')
   },256,256)
  })
  // Interior espresso counter along the West curve (-z, facing East +z) & café seating along the East curve (+z),
  // leaving a wide 2.4 m straight walkable aisle from North door to South door at z = 0!
  at(0,-3.45,0,()=>{
   serviceDesk(0,0,3.5,'8f4e33')
   screen(-.85,.05)
   box(0,F+2.03,-1.02,3.28,.84,.08,'2b2220')
   panel(0,F+2.05,-.96,3.2,.78,'Coffee · Bagels · Latte','TIMS COFFEE','#5e1f24')
  })
  for(const x of [-1.15,1.15]){
   pole(x,F,3.1,.38,.05,'b38158',18)
   pole(x,F,3.1,.05,.73,frame,8)
   pole(x,F+.73,3.1,.42,.055,'c9976c',18)
   pendant(x,3.1)
   chair(x,3.68,1,'8c362c')
   chair(x,2.52,-1,'8c362c')
   fixture(x,3.1,.88,1.58)
  }
 })
}

// Faceted light-grey stone planters with warm wood bench caps & sunken green turf lawns
// matching real B1 courtyard photographs (step_637_shot_1 & step_508_shot_5).
function courtyardLandscaping(){
 // South end stepped hedge terrace (x = -47.5).
 const baseX=-47.5,zMid=-58.6,width=19.2
 for(let tier=0;tier<2;tier++){
  const depth=1.35,x=baseX+(.7+tier*1.35),h=.54+tier*.56
  box(x,F,zMid,depth,h,width-tier*2.0,'cdc9c0')
  slab(x,F+h+.01,zMid,depth-.16,width-tier*2.0-.2,'6d9844','lawn',3)
  at(x,zMid,PI/2,()=>hedge(0,0,width-tier*2.0-.4,depth-.28,F+h+.01,.44,tier?'7da949':'5d883b'))
 }
 fixture(baseX+1.35,zMid,2.75,width,1.38)
 const bx=baseX+3.12
 for(const dz of [-5.8,0,5.8]){
  box(bx,F+.02,zMid+dz,.6,.42,3.1,'9c643b')
  slab(bx,F+.45,zMid+dz,.64,3.16,'ba7b4a')
  fixture(bx,zMid+dz,.66,3.16,.55)
 }
 for(const dz of [-2.9,2.9]){
  box(bx,F+.02,zMid+dz,.68,.64,.68,orange)
  fixture(bx,zMid+dz,.7,.7,.66)
 }
 // Faceted grey-stone + wood-cap tree planters in the North bay & South bay (clear of all paths).
 for(const [px,pz,pw,pd] of [[11.0,-55.5,7.2,3.4],[-36.5,-58.5,6.4,3.2]]){
  box(px,F+.02,pz,pw,.46,pd,'c5c3be')
  slab(px,F+.49,pz,pw-.7,pd-.7,'5c863a','lawn',3)
  at(px,pz,0,()=>hedge(0,0,pw-.95,pd-.95,F+.5,.34,'6a9442'))
  for(const s of [-1,1]){
   slab(px,F+.495,pz+s*(pd/2-.2),pw,.42,'b07648')
   slab(px+s*(pw/2-.2),F+.495,pz,.42,pd-.84,'b07648')
  }
  tree(px,pz,5.8,F+.5,0,1)
  fixture(px,pz,pw+.08,pd+.08,.95)
 }
}

function willow(x,z,h,seed){
 let state=seed
 const sample=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 if(!mats.willow&&mats.leaf){
  const mat=mats.willow=mats.leaf.clone()
  mat.onBeforeCompile=mats.leaf.onBeforeCompile
  mat.customProgramCacheKey=mats.leaf.customProgramCacheKey
  mat.map=canvas(256,768,(c,W,H)=>{
   c.lineCap='round'
   for(let s=0;s<5;s++){
    const dx=38*(s-2),len=H*(.615+.33*sample()),tilt=sample()*19-9
    for(let i=0;i<62;i++){
     const t=i/61,u=1-Math.exp(-6*t)
     const X=W/2+u*dx+tilt*Math.sin(t*6.73),Y=len*t
     if(i===0){c.beginPath();c.moveTo(X,Y)}
     c.lineTo(X,Y);c.strokeStyle='#908453';c.lineWidth=2.25-.98*t;c.stroke()
     const a=(i%2?-1:1)*(.20+.74*sample())
     const size=(13+sample()*15)*(1-.25*t)
     const v=157+Math.floor(84*sample())
     c.fillStyle='rgb('+v+','+(v+7)+','+(v-19)+')'
     c.beginPath();c.ellipse(X-size*Math.sin(a),Y+size*Math.cos(a),2.4+2.06*sample(),size,a,0,2*PI);c.fill()
     c.beginPath();c.moveTo(X,Y)
    }
   }
  })
  state=seed
 }
 const bark='675948',y=F+.95
 pole(x,y,z,.14,h*.42,bark,9,.085)
 for(let i=0;i<12;i++){
  const a=i*2.4+.4*sample(),u=i/12,r=(.32-.22*u)*h
  const p=[x,y+h*(.28+.13*u),z],q=[x+.42*r*Math.cos(a),y+h*(.56+.31*u),z+.42*r*Math.sin(a)]
  beam(p,q,.06,bark,'solid',.03)
  for(let k=0;k<4;k++){
   const angle=a+(k-1.5)*.2,R=(.72+.36*sample())*r
   const X=x+R*Math.cos(angle),Z=z+R*Math.sin(angle),Y=q[1]+h*(sample()*.14-.06)
   beam(q,[X,Y,Z],.026,bark,'solid',.009)
   for(let j=0;j<4;j++){
    const v=angle+j*1.47,c=Math.cos(v),s=Math.sin(v),size=.21+.23*sample()
    const top=Y+h*(sample()-.45)*.11,bottom=top-h*(.13+.25*sample())
    const l=X+.22*c,m=Z+.22*s,t=.34*c,u2=.34*s
    const color=['c1c567','b3bf62','a0ae57','95af5f','84a450','87974e'][(sample()*6)|0]
    face([[l+t-size*s,bottom,m+u2+size*c],[l+t+size*s,bottom,m+u2-size*c],
          [l+size*s,top,m-size*c],[l-size*s,top,m+size*c]],color,mats.willow?'willow':'leaf',undefined,[c,.29,s],[.76,.69,1,.96])
   }
  }
 }
}

function bands(){
 const palette=['ece8df','f5f2ea','dedad1','989a9e','cbc8c0','f2efe8','828589','e4e0d7']
 let seed=7329
 const x0=-52.0,z0=-73.8,nx=160,nz=48,dx=80.4/nx,dz=37.6/nz
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const a=x0+i*dx,b=z0+j*dz,X=a+dx,Z=b+dz
  const stripe=(j%7===0||j%7===3)?(j%7===0?6:3):((seed>>>20)%6)
  face([[a,F,Z],[X,F,Z],[X,F,b],[a,F,b]],palette[stripe],'pave',[0,0,0,.125,.125,.125,.125,0])
 }
 for(const z of [-65.6,-55.0,-44.4])slab(-11,F+.007,z,72.8,.085,'74767a')
 for(const x of [-33.0,-11.0,11.0])slab(x,F+.008,-55,.085,27.4,'7a7c80')
}

function directory(x,z,a){
 at(x,z,a,()=>{
  box(0,F,0,1.45,2.12,.18,'2d3d4e')
  box(0,F+.027,0,1.62,.1,.44,'898783')
  label(0,F+.2,.102,1.31,1.83,(c,W,H)=>{
   c.fillStyle='#173152';c.fillRect(0,0,W,H)
   text(c,'B1',W*.2,H*.12,W*.17,'#ffffff')
   text(c,'C 区下沉广场',W*.66,H*.11,W*.088,'#ffffff')
   text(c,'θ 庭院导览',W*.66,H*.185,W*.044,'#b5d2e4')
   for(const [i,s] of ['学院餐厅  (西侧)','图书馆 · 阅读空间  (东侧)','永丰派出所警务室  (北侧)','Tims 天好咖啡  (跨庭桥正下方)'].entries()){
    const y=(.31+i*.15)*H
    c.fillStyle='#90aec8';c.fillRect(.076*W,y-.06*H,.848*W,1.2)
    text(c,s,W*.5,y,W*.058,'#ffffff',undefined,500,W*.86)
   }
   text(c,'扶梯通往跨庭天桥 · 东侧双梯通往 1F',W*.5,H*.93,W*.044,'#d4eafb')
  },384,536)
  fixture(0,0,1.44,.34)
 })
}

function posters(){
 at(-18.44,-34.9,PI,()=>{
  for(const x of [-2.93,0,2.93])box(x,.014,0,.14,3.012,.144,frame)
  box(0,2.971,0,6.115,.129,.893,'555a5b')
  for(const s of [-1,1]){
   box(s*1.47,.761,0,2.834,1.849,.14,'505a5c')
   label(s*1.47,.827,.082,2.713,1.73,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H)
    g.addColorStop(0,s<0?'#111855':'#186660')
    g.addColorStop(.61,s<0?'#3944c7':'#71ad79')
    g.addColorStop(1,s<0?'#ad4274':'#fbc65e')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    text(c,s<0?'星海共赴  无界启航':'北京中关村学院',W*.5,H*.452,W*.083,'white')
    text(c,s<0?'2026 级新生季':'ZHONGGUANCUN  ACADEMY',W*.5,H*.618,W*.032,'white')
   },512,326)
  }
  block(0,0,6.07,.16,3.03,0,false)
 })
}

export function lowerCourt(railing){
 section('Sunken courtyard')
 bands()
 terrace(railing)
 // Water-tight B1 perimeter retaining walls around x ∈ [-47.5, +25.5], z ∈ [-68.8, -41.2].
 // North wall (x = +25.5): Police Station centered at z = -57.2 (z ∈ [-63.7, -50.7]).
 at(25.5,-66.25,PI/2,()=>retaining(5.1))
 at(25.5,-49.55,PI/2,()=>retaining(2.3))
 at(25.5,-41.6,PI/2,()=>retaining(.8))
 // South wall (x = -47.5).
 at(-47.5,-58.6,-PI/2,()=>retaining(20.4))
 at(-47.5,-41.6,-PI/2,()=>retaining(.8))
 // West wall (z = -68.8): South-West Dining (-39.0..-17.0) & North-West Dining (-4.5..+13.5).
 at(-43.25,-68.8,0,()=>retaining(8.5))
 at(-10.75,-68.8,0,()=>retaining(12.5))
 at(19.5,-68.8,0,()=>retaining(12.0))
 // East wall (z = -41.2): Library (-27.0..+5.0) between the two East staircases.
 at(-37.25,-41.2,PI,()=>retaining(20.5))
 at(15.25,-41.2,PI,()=>retaining(20.5))

 eastStair(true)
 eastStair(false)
 diagonalEscalator()

 courtyardLandscaping()
 willow(23.2,-66.0,7.2,439)
 willow(-46.0,-65.2,7.4,72)

 for(const z of [-70.6,-38.8])for(const x of [26.8,-49.2])lamp(x,z)
 directory(-10.8,-68.45,0)
 posters()
 policeNorth()
 diningWest()
 libraryEast()
 timsUnderBridge()
}
