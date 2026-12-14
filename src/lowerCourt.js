import {FrontSide,ShapeUtils,Vector2} from 'three'
import {at,section,box,plane,pole,span,face,beam,slab,block,label,text,PI,path,decals,mats,canvas} from './geometry.js'
import {hedge,shade,lamp,bench} from './garden.js'
import {letters} from './buildings.js'

// Keep all the lower-level rooms inside the B1 walkable footprint. The
// stairs, the community police office, AI 港湾 and the blue Dining Hall
// arrows are traced from campus photographs. The reading room and
// interior layouts are approximations and marked on the visitor directory.
const F=-5.24
const ivory='e6e2d9',steel='a9aaa6',frame='374049',wood='ac744d',oak='d4aa78'
const wall=(x,z,w,d)=>block(x,z,w,d,-.63,F,false)
const fixture=(x,z,w,d)=>block(x,z,w,d,F+1.19,F,false)
// Radii are tangent distances. Keep both the paving and the walking
// rectangles tied to these same openings, including the stair mouths.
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
  const n=Math.max(3,Math.ceil(r*2.7))
  for(let j=0;j<=n;j++){
   const s=1-j/n,t=1-s
   pts.push([x+s*s*dx+t*t*ex,z+s*s*dz+t*t*ez])
  }
 }
 return pts
}
function openings(){
 const west=rounded([
  [-32.1,-67.32],[-19.29,-67.32,.98],[-19.29,-59.14,2.52],[-12.17,-53.28,1.88],
  [-12.17,-44.72,1.98],[-32.1,-44.72,1.18],[-32.1,-58.39],
  ...Array.from({length:8},(_,i)=>{
   const a=(i+1)*PI/16
   return [-30.4-1.7*Math.cos(a),-58.39-1.7*Math.sin(a)]
  }),[-32.1,-60.09]
 ])
 const east=rounded([
  [-6.19,-68.95,2.14],[14,-68.95,1.96],[14,-51.61],
  ...Array.from({length:8},(_,i)=>{
   const a=(i+1)*PI/16
   return [12.3+1.7*Math.cos(a),-51.61+1.7*Math.sin(a)]
  }),[14,-49.91],[14,-42.73],[-6.19,-42.73,2.03]
 ])
 const stairwell=rounded([[-17.84,-67.19,1.28],[-10.33,-67.19,1.19],
  [-10.33,-64.78],[-10.33,-62.37,.65],[-17.84,-62.37,1.28]])
 return [west,east,stairwell]
}
function terrace(railing){
 const loops=openings(),cuts=new Set([-39,21]),edges=[]
 const outer=[[-39,-71],[21,-71],[21,-39],[-39,-39]]
 const points=outer.concat(...loops)
 const contour=pts=>pts.map(([x,z])=>new Vector2(x,z))
 for(const tri of ShapeUtils.triangulateShape(contour(outer),loops.map(contour))){
  // Earcut returns triangles in counterclockwise plan order.
  const pts=tri.map(i=>points[i])
  face(pts.map(([x,z])=>[x,-.71,z]),'dbd6cc')
  pts.reverse()
  face(pts.map(([x,z])=>[x,0,z]),'fcfaf7','pave',pts.flatMap(([x,z])=>[x/5.76,-z/5.76]))
 }
 for(const [j,loop] of loops.entries())for(let i=0;i<loop.length;i++){
  const [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length]
  if(u!==x){
   edges.push([x,z,u,v])
   // Keep the step approximation on diagonals within the guardrail
   // collision margin. Straight edges need no extra subdivisions.
   const n=Math.ceil(Math.abs(v-z)/.28)||1
   for(let k=1;k<n;k++)cuts.add(x+(u-x)*k/n)
  }
  cuts.add(x)
  span([x,z],[u,v],w=>{
   box(0,-.788,0,w,.783,.103,'aba8a3')
   const n=Math.ceil(w/1.38)
   for(let k=0;k<n;k++)box(((k+.5)/n-.5)*w,-.771,0,w/n-.012,.75,.121,ivory)
   const exit=x===u&&((x===-32.1&&Math.max(z,v)<=-60.09)||(x===14&&Math.min(z,v)>=-49.91)||(x===-10.33&&Math.min(z,v)>=-64.78))
   if(exit)return
   if(w>.92){
    const art=j!==2&&w>5.8&&x===u&&(x===14||x===-32.1||x===-6.19)
    railing(0,0,w,0,art)
    if(art){
     // The lettering is readable from both the bridge and the lower lawn.
     const key=decals.at(-1)
     mats[key].side=FrontSide
     at(0,0,PI,()=>plane(0,.16,.023,w,1.01,'ffffff',key))
    }
   }else{
    box(0,0,0,w+.016,.16,.23,'dcd9cf')
    box(0,1.2,0,w+.015,.061,.092,'b2b2a9')
    plane(0,.157,0,w,1.045,'88cbd2','rail')
    if(i%3===0)box(-w/2,.13,0,.042,1.08,.045,steel)
   }
   block(0,0,w,.103,1.265,-.12,false)
  })
 }
 const sorted=[...cuts].sort((a,b)=>a-b)
 for(let i=1;i<sorted.length;i++){
  const a=sorted[i-1],b=sorted[i],x=(a+b)*.5
  if(b-a<.0001)continue
  const zs=[-71,-39]
  for(const [l,z,r,v] of edges)if((x>l)!==(x>r))zs.push(z+(x-l)/(r-l)*(v-z))
  zs.sort((a,b)=>a-b)
  for(let j=1;j<zs.length;j+=2)path(x,(zs[j]+zs[j-1])/2,b-a,zs[j]-zs[j-1],0)
 }
 // Narrow bands of darker granite, aligned with the long axis of the bridge.
 for(const [x,w] of [[-9.96,.16],[-9.41,.7],[-8.89,.106],[-8.62,.24],[-6.75,.086]]){
  slab(x,.008,-55,w,31.99,'cac9c6','pave',5.76)
 }
 for(const [x,z] of [[-7.83,-49.16],[-15.57,-59.73],[-7.83,-63.72]]){
  pole(x,F,z,.381,4.53,'999586',32,.381,'signStone')
  for(const [y,r,c] of [[F,.422,'6e6b65'],[F+.096,.4,'b3ae9c'],[-.96,.4,'726f68'],[-.82,.454,'a5a193']])pole(x,y,z,r,.105,c,28)
  fixture(x,z,.72,.72)
 }
 for(const x of [-8.36,-10.06])for(const z of [-46.09,-50.43,-63.67,-68.12]){
  box(x,-.769,z,.739,.077,.133,'f9ead5','lit')
 }
}
function switchback(){
 // Two flights of 16 risers with a continuous half-landing below the
 // curved glass. The low flight returns towards the café service lane.
 const mid=F/2,back=-16.06,front=-10.33,L=front-back
 box(-16.928,F,-64.78,1.766,-mid,4.81,'b9b8b4')
 path(-16.93,-64.78,1.78,4.817,mid)
 for(const upper of [true,false]){
  const z=upper?-63.606:-65.954
  const y=upper?mid:F
  at((back+front)*.5,z,upper?0:PI,()=>{
   path(0,0,L,2.346,y,y-mid)
   for(let k=0;k<16;k++){
    const x=-L/2+L*k/16,h=y-mid*(k+1)/16
    box(x+L/32,F-.014,0,L/16,h-F+.014,2.344,'bdbbb7')
    box(x+.03,h-.028,0,.06,.032,2.34,'ece7db')
    slab(x+.076,h+.007,0,.021,2.26,'827e76')
   }
   for(const v of [-1.118,1.118]){
    beam([-L/2,y+.985,v],[L/2,y-mid+.985,v],.045,steel)
    for(let k=0;k<=4;k++)pole((k/4-.5)*L,y-k*mid/4,v,.028,.988,'848277',8)
    block(0,v,L,.053,y-mid+1.04,F,false)
   }
  })
 }
 // Side panels close the undersides of the stair without cutting across
 // either landing. The approach at x=-10.33 on B1 stays open.
 for(const z of [-67.22,-62.34])wall((front-17.84)/2,z,7.51,.094)
 wall(-17.88,-64.78,.094,4.82)
 wall(-10.34,-63.6,.09,2.29)
 for(const z of [-67.16,-62.4])box(-14.1,F,z,7.48,4.53,.133,ivory)
 box(-17.874,F,-64.78,.126,4.53,4.79,ivory)
}
function stair(a,b,w,north){
 // Three eleven-riser flights and two level landings. Each ramp has
 // its own ground segment, so the eye height also pauses at landings.
 span(a,b,L=>{
  const run=(L-2.6)/3,rise=-F/3
  for(let j=0;j<3;j++){
   const x=-L*.5+j*(run+1.3),y=F+j*rise
   path(x+run/2,0,run,w,y,y+rise)
   for(let i=0;i<11;i++){
    const t=x+i*run/11,h=y+(i+1)*rise/11
    box(t+run/22,F-.02,0,run/11,h-F+.02,w,'c7c6c2')
    box(t+.035,h-.036,0,.085,.042,w-.04,'e1dfd7')
    for(let k=0;k<2;k++)slab(t+.071+.031*k,h+.013,0,.017,w-.17,'848078')
   }
   const len=j<2?1.3:0
   if(len){
    box(x+run+.65,F-.026,0,1.3,y+rise-F+.026,w,'c7c6c2')
    path(x+run+.65,0,1.3,w,y+rise)
   }
   for(let v of [-.485,-.166,.166,.485]){
    const z=w*v
    beam([x,y+1.044,z],[x+run,y+rise+1.044,z],.035,'797b7b')
    if(len)beam([x+run,y+rise+1.044,z],[x+run+len,y+rise+1.044,z],.035,'797b7b')
    for(let k=0;k<5;k++)pole(x+run*k/4,y+rise*k/4,z,.026,1.045,steel,7)
    block(x+run*.5+len*.5,z,run+len,.045,y+rise+1.04,y-.21,false)
   }
   // Limestone cheek facing the court, with a sloping coping.
   const z=-w*.5-.092
   for(let s of [-1,1]){
    const Z=z+s*.096
    const p=[[x,F-.03,Z],[x+run,F-.03,Z],[x+run,y+rise+.28,Z],[x,y+.28,Z]]
    face(s===1?p:p.reverse(),ivory)
   }
   beam([x,y+.265,z],[x+run,y+rise+.265,z],.154,ivory)
   if(len)box(x+run+len*.5,F,z,len,y+rise-F+.376,.202,ivory)
  }
  if(north){
   at(-L*.5-.095,-w*.5-.168,PI/2,()=>{
    box(0,F,0,.49,1.98,.185,'485961')
    label(0,F+.83,.108,.431,1.05,(c,W,H)=>{
     text(c,'B1',W*.5,H*.2,W*.55,'white')
     text(c,'↑   1F',W*.5,H*.61,W*.255,'#f7f4eb')
    },128,320)
   })
  }
 })
}
function retaining(w){
 box(0,F-.08,-.076,w,5.32,.152,'aca9a1')
 wall(0,0,w,.16)
 const count=Math.ceil(w/1.58)
 for(let i=0;i<count;i++){
  const x=((i+.5)/count-.5)*w
  for(let j=0;j<5;j++)plane(x,F+j*1.045,.026,w/count-.018,1.024,j%2?ivory:'e1ddd6')
  if(i%4===2){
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
function windows(a,b){
 if(b-a<.03)return
 const n=Math.max(1,Math.round((b-a)/1.44)),u=(b-a)/n
 for(let j=0;j<n;j++){
  const x=a+(j+.5)*u
  plane(x,F+.122,0,u-.053,2.794,'5d859a','rail')
  box(x-u*.5,F,.021,.061,3.066,.126,frame)
  plane(x,F+.962,.028,u-.056,.032,'c2cfcd')
  box(x,F,.006,u,.121,.115,'666b6f')
 }
 box(b,F,.021,.067,3.066,.127,frame)
 wall((a+b)/2,0,b-a,.09)
}
function frontage(w,depth,doors){
 box(0,F,-depth,w,4.74,.126,'dbd4c9')
 wall(0,-depth,w,.126)
 for(const s of [-1,1]){
  box(s*(w*.5-.055),F,-depth*.5,.11,4.73,depth,'e2ded4')
  wall(s*(w*.5-.055),-depth*.5,.11,depth)
 }
 box(0,F+2.939,-.071,w,1.03,.217,'33373b')
 for(let j=0;j<14;j++)plane(0,F+2.98+j*.068,.084,w,.026,'71716c')
 box(0,F+3.943,.044,w,1.285,.54,ivory)
 const n=Math.ceil(w/1.62)
 for(let j=0;j<n;j++){
  box(w*(j/n-.5),F+2.94,.08,.058,1,.113,'8c8e8b')
  plane(w*(j/n-.5),F+3.973,.331,.016,1.26,'adaba4')
  if(j%2===1){
   box(w*(j/n-.5),F+2.956,.28,.177,.125,.39,'64696c')
   plane(w*(j/n-.5),F+2.97,.488,.133,.066,'ffefcf','lit')
  }
 }
 let end=-w*.5
 for(const x of doors){
  windows(end,x-1.14)
  end=x+1.14
  for(const s of [-1,1]){
   const u=x+1.12*s
   box(u,F,0,.115,2.993,.194,'929590')
   box(u,F+.687,.156,.051,1.434,.063,'dddacc')
  }
  box(x,F+2.81,.066,2.35,.153,.231,'737371')
  slab(x,F+.039,.31,2.37,.984,'45484a')
 }
 windows(end,w*.5)
 for(let dx=1.25-w/2;dx<w*.5;dx+=2.08){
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
// Quadrant of honed stone between the shop front and the stair cheek.
// Work in the local frame of the shop, with +Z pointing out into B1.
function returnWall(){
 box(9.42,F,-3.384,1.97,4.56,6.787,'cfcac2')
 wall(9.42,-3.384,1.97,6.787)
 let prev=[8.72,0]
 for(let k=1;k<=8;k++){
  const a=k*PI/16,p=[8.72+1.7*Math.sin(a),1.7*(1-Math.cos(a))]
  span(prev,p,w=>{
   box(0,F,-.095,w+.06,4.78,.199,'a6a298')
   for(let j=0;j<3;j++)box(0,F+j*1.316,.008,w-.006,1.306,.076,j===1?'e2dfd7':ivory)
   box(0,F+3.944,.053,w-.006,1.278,.172,ivory)
   wall(0,0,w,.126)
  })
  prev=p
 }
 for(let k=0;k<2;k++){
  const x=8.78+k*.26
  box(x,F+2.614,.137,.18,.137,.175,'d4d3cd')
  plane(x,F+2.64,.228,.087,.089,'545450')
 }
}
function harborSign(){
 // Extrude the outlines of the actual glyphs. Using the same canvas as
 // the cap keeps the blue side returns attached even on substitute fonts.
 const draw=(c,w,h,col)=>{
  text(c,'A',.131*w,.526*h,h*1.015,col,'Arial',950,w*.261)
  text(c,'港湾',.675*w,.502*h,h*.966,col,undefined,900,w*.632)
  c.fillStyle=col;c.fillRect(.285*w,.383*h,w*.059,h*.496)
  c.beginPath();c.arc(.3145*w,h*.236,h*.143,0,PI*2);c.fill()
  c.fillRect(.266*w,.195*h,.096*w,.092*h)
 }
 const W=246,H=56,im=document.createElement('canvas')
 im.width=W;im.height=H
 const c=im.getContext('2d')
 draw(c,W,H,'#ffffff')
 const mask=c.getImageData(0,0,W,H).data
 const w=4.01,h=.995,x=3.526,y=F+4.116,z=.487
 const solid=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&mask[4*(j*W+i)+3]>127
 const edge=(i,j,k,l)=>{
  const A=x+i*w/W,B=y+(H-j)*h/H,C=x+k*w/W,D=y+(H-l)*h/H
  face([[A,B,z],[C,D,z],[C,D,.311],[A,B,.311]],'166b98')
 }
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  if(!solid(i,j))continue
  if(!solid(i,j-1))edge(i,j,i+1,j)
  if(!solid(i+1,j))edge(i+1,j,i+1,j+1)
  if(!solid(i,j+1))edge(i+1,j+1,i,j+1)
  if(!solid(i-1,j))edge(i,j+1,i,j)
 }
 label(x+w/2,y,z+.002,w,h,(c,W,H)=>{
  draw(c,W,H,'#129cde')
  c.fillStyle='#003e65'
  for(const s of [-1,1])c.fillRect((.3145+s*.012)*W,H*.224,.009*W,H*.047)
 },984,224)
 box(x+1.451,F+4.092,.387,2.86,.057,.187,'187eac')
 letters(x+3.459,F+4.041,.496,1.194,.19,'AI HARBOR','#14658c',false)
 box(7.77,F+4.105,.391,.277,.946,.152,'1288c7')
 label(7.77,F+4.128,.481,.241,.895,(c,W,H)=>{
  for(const [i,t] of [...'社区服务站'].entries())text(c,t,W*.497,H*(.104+i*.198),H*.17,'#ffffff')
 },80,288)
}
function commons(){
 // The main reception and AI Harbor face the courtyard from the D end.
 section('Sunken courtyard · AI 港湾')
 at(-32.1,-49.67,-PI/2,()=>{
  at(-.84,0,0,()=>frontage(18.88,6.82,[-1.29,7.2]))
  returnWall()
  box(1.77,F,-3.37,.16,4.724,6.732,'d8d3cd')
  wall(1.77,-3.37,.16,6.732)
  box(-2.17,F+4.012,.412,5.39,1.092,.138,'242468')
  label(-2.17,F+4.021,.496,5.36,1.072,(c,W,H)=>{
   const g=c.createLinearGradient(0,0,0,H)
   g.addColorStop(0,'#17175c');g.addColorStop(1,'#35318d')
   c.fillStyle=g;c.fillRect(0,0,W,H)
   c.fillStyle='#dee7ee';for(let k of [.071,.92])c.fillRect(.024*W,k*H,W*.952,.018*H)
   for(const [r,col] of [[.277,'#d6c491'],[.241,'#285577'],[.176,'#a6252d']]){
    c.beginPath();c.arc(W*.114,H*.475,H*r,0,2*PI);c.fillStyle=col;c.fill()
   }
   text(c,'★',W*.114,H*.48,H*.236,'#f7d086')
   text(c,'永丰派出所',W*.497,H*.392,H*.423,'#f9faff',undefined,650,W*.568)
   text(c,'POLICE STATION',W*.497,H*.756,H*.138,'#fff')
   text(c,'学 院',W*.866,H*.361,H*.203,'white')
   text(c,'警务室',W*.866,H*.658,H*.203,'white')
  },1024,205)
  harborSign()
  // Public-facing reception and seating only.
  serviceDesk(-3.41,-4.773,4.923,'57718e')
  screen(-4.56,-4.66)
  panel(-3.2,F+1.29,-6.725,6.38,1.29,'学 院 警 务 室','永丰派出所')
  for(let i=0;i<4;i++)chair(-8.88+i*.567,-4.968,-1,'577493')
  for(let i=0;i<2;i++){
   const x=3.49+i*3.88
   box(x,F+.09,-4.271,2.191,.34,.82,'96a9a9')
   box(x,F+.363,-4.651,2.19,.514,.145,'809798')
   for(let s of [-1,1])box(x+s*.991,F+.318,-4.27,.19,.317,.773,'7c9196')
   pole(x,F,-3.04,.069,.432,wood,7)
   pole(x,F+.421,-3.04,.469,.082,oak,18)
   pendant(x,-3.04)
   fixture(x,-4.08,2.19,1.95)
  }
  letters(6,F+1.78,-6.737,4.72,.79,'Ai港湾','#286a91')
 })
}
function bookcase(x,z,w,index){
 box(x,F+.04,z,w,2.345,.387,wood)
 const leaves=['a3483c','34727c','d5cbb8','374563','8c5746','d4b16a','697868','5778a4','d8d5c8']
 for(let shelf=0;shelf<6;shelf++){
  const y=F+.12+shelf*.368
  plane(x,y,z+.204,w-.09,.34,'493928')
  for(let i=0;i<19;i++){
   const k=index*47+shelf*7+i
   if((k*13)%21<3)continue
   plane(x+(i-9)*(w-.125)/19,y+.011,z+.223,(w-.125)/19-.012,.234+((k*17)%9)*.009,leaves[(k*13)%leaves.length])
  }
  box(x,y,z+.22,w,.042,.1,oak)
 }
}
function readingRoom(){
 section('Sunken courtyard · 图书馆（位置估测）')
 at(14,-60.33,PI/2,()=>{
  at(-.84,0,0,()=>frontage(18.88,6.82,[.28]))
  returnWall()
  // The C3-facing stair also carries blue service-station lettering.
  harborSign()
  panel(-2.34,F+4.06,.367,5.51,.995,'图 书 馆','临时导览 · 位置估测','#405849')
  for(let j=0;j<8;j++)bookcase((j-3.5)*2.24-.84,-6.43,2.19,j)
  for(let j=0;j<6;j++){
   const x=[-7.96,-5.53,-3.06,2.4,4.91,7.51][j]
   table(x,-2.715,1.81,'809992')
   pendant(x,-2.715)
   for(let s of [-1,1]){
    const u=x+s*.461
    box(u,F+.814,-2.666,.387,.036,.271,'f4efe0')
    box(u,F+.852,-2.666,.011,.004,.272,'836045')
    pole(u,F+.809,-2.44,.018,.343,'976b36',6)
    box(u,F+1.144,-2.44,.453,.059,.11,'387475')
   }
  }
  fixture(-.84,-6.43,18.53,.41)
 })
}
function dining(){
 section('Sunken courtyard · 学院餐厅')
 at(-24.76,-44.35,PI,()=>{
  at(-4.31,0,0,()=>frontage(20.46,5.19,[-4.94,4.69]))
  panel(-4.18,F+4.03,.405,6.78,1.051,'学 院 餐 厅','DINING HALL','#234166')
  for(let j=0;j<4;j++){
   const u=-11.88+4.862*j
   serviceDesk(u,-4.116,4.78,'b9855d')
   const names=['面 食','热 菜','主 食','汤 粥']
   panel(u,F+2.113,-5.076,4.22,.776,names[j],'学院餐厅','#22554f')
   for(let k=0;k<5;k++){
    const X=u+(k-2)*.766
    box(X,F+1.073,-4.031,.612,.084,.442,'b4b6b4')
    const color=['dfb867','a96f44','c7a771','778846','c45f3c'][k]
    slab(X,F+1.162,-4.031,.548,.362,color,'signStone')
    for(let r=0;r<4;r++)pole(X+(r%2-.5)*.232,F+1.166,-4.031+(r<2?.066:-.076),.097,.017+.013*((k+r)%3),color,6,.064,'signStone')
   }
   screen(u+1.931,-4.06)
   plane(u,F+1.176,-3.796,4.384,.473,'a4c2ca','rail')
   box(u,F+1.641,-4,4.45,.076,.432,'686965')
   plane(u,F+1.637,-3.771,4.39,.031,'ffdda0','lit')
   for(let s of [-1,1])box(u+s*2.196,F+1.063,-3.803,.043,.61,.054,'737571')
  }
  for(let i=0;i<5;i++){
   const x=[-12.23,-6.6,-3.61,2.634,4.729][i]
   table(x,-1.23,1.52,i%2?'68898a':'b17b50')
   pendant(x,-1.23)
  }
 })
}
function cafe(){
 section('Sunken courtyard · Tims')
 at(-6.36,-57.28,-PI/2,()=>{
  frontage(8.56,5.19,[-1.11])
  // Projecting box sign and a round window mark below the span.
  box(-3.67,F+2.846,.626,.107,.142,1.317,frame)
  box(-3.67,F+2.882,1.112,.883,.883,.883,'801328')
  for(const a of [PI/2,-PI/2,0])at(-3.67,1.112,a,()=>{
   label(0,F+2.903,.452,.851,.851,(c,W,H)=>{
    c.fillStyle='#b21c2c';c.fillRect(0,0,W,H)
    c.transform(1,0,-.24,1,.119*W,0)
    text(c,'Tims',W*.5,H*.436,H*.379,'#fff5e9','Georgia',900,W*.953)
    text(c,'天好咖啡',W*.5,H*.761,H*.123,'#ffffff')
   },256,256)
  })
  label(-3.012,F+1.154,.051,.932,.932,(c,W,H)=>{
   c.strokeStyle='#e9cda2';c.lineWidth=6
   for(const r of [.453,.392]){c.beginPath();c.arc(W/2,H/2,H*r,0,PI*2);c.stroke()}
   text(c,'Tims',W/2,H*.43,H*.253,'#f1e1be','Georgia',900,W*.7)
   text(c,'COFFEE',W/2,H*.64,H*.092,'#f5dec1')
  },256,256)
  letters(0,F+3.146,.151,4.47,.641,'Tims 天好咖啡')
  serviceDesk(.13,-4.061,6.86,'985638')
  screen(-1.48,-4.03)
  for(let j=0;j<2;j++){
   const u=.06+j*1.48
   box(u,F+1.075,-4.171,1.117,.491,.496,'4e5252')
   box(u,F+1.431,-4.077,1.19,.202,.789,'bcc1c1')
   for(let k of [-1,1]){
    pole(u+k*.266,F+1.274,-3.835,.033,.178,'946b52',6)
    pole(u+k*.266,F+1.109,-3.835,.075,.141,'fff2d7',9,.085)
   }
  }
  for(let k=0;k<3;k++)panel(-2.18+k*2.245,F+1.869,-5.103,2.09,1.062,['Coffee','Bagels','Tea'][k],'Tims','#60272a')
  table(2.28,-1.348,1.51,wood);pendant(2.28,-1.348)
 })
}
function directory(x,z,a){
 at(x,z,a,()=>{
  box(0,F,0,1.45,2.12,.183,'485460')
  box(0,F+.027,0,1.62,.104,.448,'898783')
  label(0,F+.198,.104,1.312,1.832,(c,W,H)=>{
   c.fillStyle='#173152';c.fillRect(0,0,W,H)
   text(c,'B1',W*.202,H*.119,W*.17,'#ffffff')
   text(c,'下沉庭院',W*.681,H*.11,W*.098,'#ffffff')
   text(c,'临 时 导 览',W*.678,H*.186,W*.042,'#b5d2e4')
   for(let [i,s] of ['学院餐厅','永丰派出所学院警务室','Ai 港湾','Tims 天好咖啡','图书馆 · 位置估测'].entries()){
    const y=(.292+i*.132)*H
    c.fillStyle='#90aec8';c.fillRect(.076*W,y-.056*H,.848*W,1.17)
    text(c,s,W*.5,y,W*.067,i>3?'#f9cd84':'#fff',undefined,500,W*.854)
   }
   text(c,'室内陈设为示意',W*.5,H*.933,W*.049,'#d4eafb')
  },384,536)
  fixture(0,0,1.43,.33)
 })
}
function willow(x,z,h,seed){
 // Fork above eye level, arch outwards, then let individual sprays hang
 // vertically. Keep the understory open for sight lines to the shops.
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
 const bark='675948',y=F+.2
 pole(x,y,z,.143,h*.418,bark,9,.085)
 shade(x,z,3.38,y)
 for(let i=0;i<13;i++){
  const a=i*2.4+.4*sample(),u=i/13,r=(.33-.23*u)*h
  const p=[x,y+h*(.286+.128*u),z],q=[x+.42*r*Math.cos(a),y+h*(.566+.312*u),z+.42*r*Math.sin(a)]
  beam(p,q,.064,bark,'solid',.031)
  for(let k=0;k<5;k++){
   const angle=a+(k-2)*.193,R=(.727+.387*sample())*r
   const X=x+R*Math.cos(angle),Z=z+R*Math.sin(angle),Y=q[1]+h*(sample()*.143-.065)
   beam(q,[X,Y,Z],.027,bark,'solid',.009)
   for(let j=0;j<4;j++){
    const v=angle+j*1.47,c=Math.cos(v),s=Math.sin(v),size=.214+.243*sample()
    const top=Y+h*(sample()-.45)*.115,bottom=top-h*(.127+.26*sample())
    const l=X+.23*c,m=Z+.23*s,t=.346*c,u=.346*s
    const color=['c1c567','b3bf62','a0ae57','95af5f','84a450','87974e'][(sample()*6)|0]
    face([[l+t-size*s,bottom,m+u+size*c],[l+t+size*s,bottom,m+u-size*c],
          [l+size*s,top,m-size*c],[l-size*s,top,m+size*c]],color,mats.willow?'willow':'leaf',undefined,[c,.29,s],[.76,.69,1,.96])
   }
  }
 }
}
function island(x,z,w,d){
 box(x,F+.003,z,w,.182,d,'c8c5ba')
 slab(x,F+.196,z,w-.2,d-.2,'aebc69','lawn',4.7)
 for(let s of [-1,1]){
  hedge(x,z+s*(d/2-.56),w-.64,.78,F+.192,.59,s===1?'7e9c4c':'637f35')
  for(let k of [-1,1]){
   const u=x+k*(w/2+.24),v=z+s*(d/2-.23)
   pole(u,F,v,.087,.482,'474a49',7,.065)
   pole(u,F+.427,v,.088,.073,'fcdda4',8,.086,'lit')
  }
 }
 fixture(x,z,w,d)
 bench(x,z+d*.5+.686,F)
 fixture(x,z+d*.5+.686,2.17,.53)
}
function posters(){
 // The freestanding pair of notice boards at the edge of the C5 courtyard.
 at(-18.44,-37.15,PI,()=>{
  for(const x of [-2.93,0,2.93])box(x,.014,0,.14,3.012,.144,frame)
  box(0,2.971,0,6.115,.129,.893,'555a5b')
  for(let s of [-1,1]){
   box(s*1.47,.761,0,2.834,1.849,.14,'505a5c')
   label(s*1.47,.827,.082,2.713,1.73,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H)
    g.addColorStop(0,s<0?'#111855':'#186660')
    g.addColorStop(.61,s<0?'#3944c7':'#71ad79')
    g.addColorStop(1,s<0?'#ad4274':'#fbc65e')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    for(let i=0;i<9;i++){
     c.strokeStyle='#e3f1fc50';c.lineWidth=4
     c.beginPath();c.arc(W*.88,H*1.2,(.38+.04*i)*H,0,PI*2);c.stroke()
    }
    text(c,s<0?'星海共赴  无界启航':'北京中关村学院',W*.5,H*.452,W*.083,'white')
    text(c,s<0?'2026 级新生季':'ZHONGGUANCUN  ACADEMY',W*.5,H*.618,W*.032,'white')
   },512,326)
  }
  block(0,0,6.07,.16,3.03,0,false)
 })
}
function landingSigns(){
 for(const [x,z,a] of [[-17.02,-44.72,0],[-10.33,-65.26,PI/2],[-15.98,-62.37,PI]]){
  at(x,z,a,()=>{
   box(0,.166,0,.824,1.036,.025,'20507d')
   for(const turn of [0,PI])at(0,0,turn,()=>label(0,.178,.023,.817,1.014,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,0,H)
    g.addColorStop(0,'#164176');g.addColorStop(.49,'#063c8a');g.addColorStop(1,'#80c4eb')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    text(c,'餐 厅',W*.5,H*.188,W*.203,'#fff')
    text(c,'DINING HALL',W*.5,H*.369,W*.099,'#fff')
    text(c,'↘',W*.68,H*.696,W*.402,'#fff')
   },192,240))
  })
 }
}
function stairDisplay(){
 at(11.892,-50.15,PI,()=>{
  box(0,F+.022,0,3.827,2.394,.142,'34314f')
  label(0,F+.066,.093,3.713,2.315,(c,W,H)=>{
   const g=c.createLinearGradient(0,0,W,H)
   g.addColorStop(0,'#4072d2');g.addColorStop(.41,'#4729b0')
   g.addColorStop(.77,'#ae4288');g.addColorStop(1,'#5616ac')
   c.fillStyle=g;c.fillRect(0,0,W,H)
   for(let j=0;j<17;j++){
    c.strokeStyle='#efa1fa76';c.lineWidth=5
    c.beginPath();c.arc(.622*W,-.79*H,H*(.75+.018*j),0,PI);c.stroke()
   }
   text(c,'2026 迎新交流晚会',W*.5,H*.416,W*.088,'#fff')
   text(c,'星海共赴  无界启航',W*.5,H*.568,W*.042,'#fff')
  },544,340)
  box(0,F,.872,2.816,.79,.69,'ebe9e4')
  for(let j=0;j<34;j++)plane((j-16.5)*.081,F+.013,1.228,.014,.715,'cfcac9')
  for(let j=0;j<4;j++)box((j-1.5)*.637,F+.48,.36,.461,.462,.106,'353c44')
  fixture(0,.47,3.77,1.423)
 })
 // Four individually mounted cut-out letters along the stair cheek.
 // The reverse faces are plain white, the faces towards the lawn coloured.
 const strokes=[
  [[-.43,.31,.43,.31,.21],[.43,-.31,-.43,-.31,.21],[-.29,-.26,.29,.26,.249]],
  [[-.317,-.31,-.317,.31,.209],[-.41,.31,.414,.31,.213],[-.41,-.31,.413,-.31,.211],
   [.311,-.311,.311,.053,.204],[.01,.047,.412,.047,.181]],
  [[-.318,-.31,-.318,.31,.209],[-.41,.31,.414,.31,.213],[-.41,-.31,.414,-.31,.211]],
  [[-.333,-.359,-.087,.374,.225],[.333,-.359,.087,.374,.225],[-.218,-.093,.218,-.093,.153],[-.19,.312,.19,.312,.19]]
 ]
 at(4.6,-50.46,PI,()=>{
  for(let i=0;i<4;i++){
   const x=(i-1.5)*1.301
   box(x,F+.019,0,1.136,.245,.62,'f1f1ef')
   for(const [j,[a,b,c,d,w]] of strokes[i].entries()){
    const L=Math.hypot(c-a,d-b),u=-(d-b)*w/(2*L),v=(c-a)*w/(2*L)
    const outline=[[a-u,b-v],[c-u,d-v],[c+u,d+v],[a+u,b+v]]
    const edge=z=>outline.map(([X,Y])=>[x+X,F+.677+Y,z])
    const front=edge(.142+j*.004),back=edge(-.142-j*.004)
    face(front,['8abe4f','227ac8','8547bb','f1ba38'][i],'solid',undefined,null,[1,.96,.91,.98])
    for(let k=0;k<4;k++)face([front[k],back[k],back[(k+1)%4],front[(k+1)%4]],'eeeeea')
    face(back.reverse(),'f6f6f3')
   }
  }
  fixture(0,0,5.12,.64)
 })
}
function bands(){
 const shades=['ede8df','fffbf0','eee8da','cec6b8','fcf7ec','f7f4ec','9c9a95','dededb','bcb9b4','f2efe7','d4d0c9','ebdfcc']
 const nx=200,nz=40
 // Map one offset paving sample onto each aligned, long granite strip.
 // Vary the tone in a deterministic sequence independent of garden RNG.
 let seed=7329
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const a=-39+i*.3,b=-71+j*.8,X=a+.3,Z=b+.8
  const v=(seed>>>14)%16,u=((seed>>>6)%8-(v%2)*.5)/8
  const t=v/16
  face([[a,F,Z],[X,F,Z],[X,F,b],[a,F,b]],shades[(seed>>>20)%shades.length],'pave',[u,t,u,t+.0625,u+.125,t+.0625,u+.125,t])
 }
 for(const z of [-68.29,-51.35,-45.57])slab(-9.04,F+.007,z,44.36,.051,'797773')
 for(const x of [-29.88,-13.02,-5.05,11.71])slab(x,F+.008,-57,.056,23.16,'817f79')
}
function patio(){
 for(const z of [-54.07,-58.32,-60.92]){
  const x=-4.54
  pole(x,F,z,.226,.069,frame,12)
  pole(x,F,z,.044,.73,frame,8)
  pole(x,F+.735,z,.404,.05,'a97750',20)
  for(const s of [-1,1])chair(x,z+.62*s,s,'786352')
  fixture(x,z,.79,1.78)
 }
}
export function lowerCourt(railing){
 section('Sunken courtyard')
 bands()
 terrace(railing)
 at(-9,-71,0,()=>retaining(60))
 at(-9,-39,PI,()=>retaining(60))
 at(-39,-55,-PI/2,()=>retaining(32))
 at(21,-55,PI/2,()=>retaining(32))
 stair([-.51,-46.36],[14,-46.36],6.84,true)
 stair([-20.05,-63.7],[-32.1,-63.7],6.84,false)
 switchback()
 island(-23.26,-53.08,9.16,7.71)
 island(3.14,-59.22,11.39,10.57)
 willow(-20.09,-50.42,8.57,439)
 willow(-1.03,-58.33,8.63,72)
 willow(5.74,-62.96,7.58,37)
 for(const z of [-68.05,-41.8])for(const x of [17.3,-36.25])lamp(x,z)
 directory(-3.86,-68.59,0)
 posters()
 landingSigns()
 stairDisplay()
 commons()
 dining()
 cafe()
 patio()
 readingRoom()
}
