import {at,to,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,path,PI} from './geometry.js'
import {hedge,shade} from './garden.js'

// Ground-truth C1–C2–C3 B1 sunken plaza layout (viewed entering from the South between C2 & C3):
// - Left (C2 B1 wall, edges 8 & 9): ONE unified YL 悦力游泳健身 club — first Swimming Pool (edge 8),
//   then Fitness Gym (edge 9), sharing the signature black & yellow lightning fascia (no "斑马").
// - Right (C3 -> East B1 wall, edges 4, 3, 2): first SWANS 理发店 (edge 4), then right-corner
//   天龙图文 · 文印店 (edge 3), then inner-right 北纬宇宙客厅 · 回灯酒馆 small bar (edge 2).
// - Straight Ahead (North pocket between C2 & C1, edge 0): 云尚响袋台球俱乐部 under cylindrical
//   columns and a complex semi-open-air (半镂空) walkable 1F crisscrossing bridge & light-well deck.
export const northVoid=[
 [180.5,-86.8], // 0 -> 1: 云尚响袋台球俱乐部 (straight ahead North pocket under 半镂空 deck)
 [188.6,-72.8], // 1 -> 2: East stepped flower amphitheater & stairs
 [174.5,-54.8], // 2 -> 3: 北纬宇宙客厅 · 回灯酒馆 (inner-right small bar)
 [155.0,-55.8], // 3 -> 4: 天龙图文 · 文印店 (right-hand corner print & copy shop)
 [145.0,-75.0], // 4 -> 5: SWANS 理发店 (immediately on the right when entering from South)
 [129.8,-70.8], // 5 -> 6: South entrance stair cheek wall
 [120.5,-68.2], // 6 -> 7: South grand stair & stepped terrace entrance (between C2 & C3)
 [115.7,-82.2], // 7 -> 8: North entrance stair cheek wall
 [125.0,-85.4], // 8 -> 9: YL 悦力游泳健身 · 游泳馆 (left side first bay: indoor pool)
 [145.5,-90.2], // 9 -> 10: YL 悦力游泳健身 · 健身区 (left side second bay: fitness gym)
 [165.5,-86.6]  // 10 -> 0: North pocket West wall under 半镂空 upper bridges
]

const floor=-4.65,steel='768081',frame='333b3f',oak='ba8760'

// Straight-ahead North pocket: 云尚响袋台球俱乐部 (matching step_560_shot_2_dp_conv_3.png).
function billiards(w){
 // Textured charcoal BILLIARDS WISDOM feature mural & glowing cue/balls artwork inside.
 box(0,floor+1.15,-4.62,w-.8,2.2,.14,'23292e')
 label(-3.3,floor+1.35,-4.52,5.0,1.55,(c,W,H)=>{
  c.fillStyle='#242b30';c.fillRect(0,0,W,H)
  text(c,'BILLIARDS  WISDOM',W*.46,H*.28,H*.2,'#b8c2c8','Arial',800)
  // Cue stick & 3D billiard balls motif.
  c.strokeStyle='#e8edf2';c.lineWidth=10
  c.beginPath();c.moveTo(W*.18,H*.88);c.lineTo(W*.72,H*.18);c.stroke()
  for(const [bx,by,col] of [[.34,.62,'#f4f6f8'],[.52,.44,'#d92929'],[.63,.54,'#e03131'],[.48,.72,'#f2f4f7']]){
   c.fillStyle=col;c.beginPath();c.arc(W*bx,H*by,H*.13,0,2*PI);c.fill()
  }
 },512,160)
 box(3.6,floor+1.45,-4.52,4.2,1.14,.16,'1c2a36')
 label(3.6,floor+1.52,-4.42,4.0,.98,(c,W,H)=>{
  c.fillStyle='#192632';c.fillRect(0,0,W,H)
  text(c,'∞',W*.14,H*.54,H*.46,'#ef3b36','Arial',900)
  text(c,'云尚响袋台球',W*.58,H*.54,H*.36,'#f3fbff',undefined,700,W*.74)
 },512,120)
 for(const s of [-1,1])at(s*3.2,-2.45,0,()=>{
  block(0,0,2.65,1.48,floor+.92,floor,false)
  box(0,floor+.68,0,2.62,.16,1.46,'543928')
  slab(0,floor+.845,0,2.38,1.22,'1f7a58')
  for(const u of [-1,1])for(const v of [-.5,.5])pole(u*1.05,floor,v,.07,.68,'382920',8)
  pole(0,floor+2.55,0,.22,.16,'3d554a',10,.08)
  pole(0,floor+2.52,0,.19,.04,'ffebc2',10,.19,'lit')
 })
}

// Left Bay 1 (先是游泳): YL 悦力游泳健身 indoor 3-lane pool (matching step_822 & step_824).
function yueliPool(w){
 at(-3.5,-2.35,0,()=>{
  block(0,0,4.2,1.0,floor+1.38,floor,false)
  box(0,floor+.035,0,4.1,1.04,.88,'e2ded4','lit')
  box(0,floor+1.09,0,4.24,.08,1.02,'eeeae1')
  for(const s of [-1,1]){
   box(s*.9,floor+1.18,0,.08,.32,.08,steel)
   box(s*.9,floor+1.36,.01,.66,.4,.055,'3b4042')
  }
 })
 for(const x of [1.6,2.7,3.8]){
  block(x,-2.8,.27,1.2,floor+1.02,floor,false)
  box(x,floor+.04,-2.8,.25,.92,1.18,'a3b0b3')
  box(x,floor+.96,-2.8,.27,.06,1.2,'355263')
 }
 // Viewing barrier rail at depth 4.85 m, overlooking the 3-lane blue-tiled indoor pool (step_824).
 block(0,-4.85,w,.12,floor+1.22,floor,false)
 box(0,floor+1.16,-4.85,w,.065,.085,steel)
 for(let j=0;j<12;j++){
  const x=w*(j/12-.5)
  box(x,floor+.033,-4.85,.046,1.14,.06,steel)
  plane(x+w/24,floor+.09,-4.85,w/12-.04,1.06,'76a8bc','rail')
 }
 at(0,-3.8,0,()=>{
  const width=Math.min(13.2,w-3.2)
  plane(0,floor+1.6,-21.6,width+1.4,1.3,'1f4f6e')
  label(0,floor+1.75,-21.55,6.8,.86,(c,W,H)=>text(c,'YL 悦力游泳健身 · 恒温泳池',W/2,H*.54,H*.68,'#f5fcff'),768,96)
  slab(0,floor+.08,-13.2,width,17.2,'2b93ba','poolWater')
  // Linear LED ceiling light strips above the 3 lanes (step_824).
  for(let lane=-1.5;lane<=1.5;lane+=1){
   box(lane*(width/3),floor+3.72,-13.2,.11,.05,16.8,'fffaf0','lit')
  }
  for(let i=-1;i<=2;i++){
   const lx=(i-.5)*width/3
   if(i===-1||i===2){
    box(lx,floor,-13.2,.22,.16,17.26,'e5e2da')
   }else{
    for(let j=0;j<17;j++)box(lx,floor+.092,-5.0-j,.12,.07,.92,j%3===0?'f2c830':'d93d30')
   }
   if(i<2){
    const mid=lx+width/6
    slab(mid,floor+.084,-13.2,.22,15.6,'1e4c63')
    slab(mid,floor+.084,-5.4,1.1,.2,'1e4c63')
   }
  }
 })
}

// Left Bay 2 (再是健身): YL 悦力游泳健身 fitness & cardio hall.
function yueliGym(w){
 for(let i=-10;i<=10;i++)plane(i*.46,floor+.26,-5.38,.18,3.55,i%3?'48525c':'556270')
 label(0,floor+1.95,-5.32,6.4,.84,(c,W,H)=>{
  c.fillStyle='#1f2328';c.fillRect(0,0,W,H)
  text(c,'YL  悦力游泳健身 · 器械训练区',W/2,H*.54,H*.58,'#f7cb38',undefined,700,W*.92)
 },768,96)
 for(const s of [-1,1])box(s*(w/2-.28),floor+2.72,-2.8,.18,.1,5.3,'ffe49c','lit')
 for(const j of [-2,-1,1,2])at(j*1.82,-2.45,.14,()=>{
  block(0,0,.87,1.95,floor+1.46,floor,false)
  box(0,floor+.065,0,.85,.19,1.92,'41464c')
  slab(0,floor+.26,0,.65,1.79,'26292b')
  for(const s of [-1,1]){
   beam([s*.39,floor+.21,.73],[s*.39,floor+1.24,.49],.062,'b0b3b3')
   beam([s*.39,floor+1.22,.48],[s*.39,floor+1.04,-.27],.053,frame)
  }
  box(0,floor+1.14,.48,.84,.31,.14,frame)
  plane(0,floor+1.22,.553,.52,.19,'386872','lit')
 })
}

// Right Bay 1 (右边直接就是): SWANS 理发店.
function salon(w){
 block(0,-4.08,w,.82,floor+2.81,floor,false)
 for(let i=0;i<25;i++)box(w*(i/25-.48),floor+.058,-4.63,.072,3.89,.14,'b57e55')
 for(const i of [-1.5,-.5,.5,1.5]){
  const x=i*w*.21
  if(Math.abs(x)<1.25)continue
  block(x,-2.83,.82,.79,floor+1.16,floor,false)
  box(x,floor+.63,-4.18,1.35,2.11,.16,oak)
  plane(x,floor+.75,-4.084,1.22,1.88,'849aa2','glass')
  box(x,floor+.82,-3.94,1.62,.11,.52,oak)
  pole(x,floor+.04,-2.83,.43,.06,steel,12)
  pole(x,floor+.07,-2.83,.089,.39,'bfc0bd',7)
  box(x,floor+.44,-2.83,.72,.152,.71,'634c42')
  box(x,floor+.51,-3.14,.74,.61,.137,'634c42')
 }
}

// Right-Corner Bay 2 (再往里右边转角那边): 天龙图文 · 文印店 (Print & Copy Shop).
function printShop(w){
 // Service & binding counter on the side, commercial copiers & wide-format plotter visible inside.
 box(0,floor+1.52,-4.46,6.8,1.24,.14,'1f4e78')
 label(0,floor+1.62,-4.37,6.5,1.06,(c,W,H)=>{
  c.fillStyle='#1c4c78';c.fillRect(0,0,W,H)
  text(c,'数码快印 · 工程蓝图 · 论文装订 · 写真喷绘',W/2,H*.38,H*.26,'#ffffff',undefined,700,W*.92)
  text(c,'天龙图文广告  PRINT & COPY CENTER',W/2,H*.74,H*.2,'#cfe8ff',undefined,600,W*.88)
 },768,128)
 // Binding & reception desk on left side (leaving central doorway aisle clear).
 at(-3.4,-2.7,0,()=>{
  block(0,0,3.6,.86,floor+1.1,floor,false)
  box(0,floor+.03,0,3.54,.96,.78,'d8d4cb')
  box(0,floor+.99,0,3.66,.07,.86,'51687d')
  // Paper ream stacks.
  for(let k=-1;k<=1;k++)box(k*.75,floor+1.06,.1,.48,.22,.34,'faf9f5')
 })
 // Three commercial laser copier / plotter machines on right side.
 for(const u of [2.1,3.7,5.3]){
  at(u,-2.6,0,()=>{
   block(0,0,1.15,.95,floor+1.25,floor,false)
   box(0,floor+.04,0,1.08,.86,.86,'e5e4df')
   box(0,floor+.9,0,1.12,.18,.9,'39424a')
   box(0,floor+1.08,-.12,.92,.14,.58,'cfd2d4')
   plane(0,floor+.55,.44,.68,.24,'53616e')
  })
 }
}

// Inner-Right Bay 3 (再往里面是个小酒吧): 北纬宇宙客厅 · 回灯酒馆 (Small Craft Bar).
function smallBar(w){
 // Warm amber backlit bottle wall, dark walnut bar counter & barstools.
 box(0,floor+.1,-4.55,7.4,3.4,.28,'2b1f1a')
 for(let shelf=0;shelf<4;shelf++){
  const sy=floor+.85+shelf*.62
  box(0,sy,-4.34,6.8,.05,.26,'8c583a')
  box(0,sy+.05,-4.4,6.7,.04,.08,'ffbe6b','lit')
  for(let b=-11;b<=11;b++){
   if((b+shelf*3)%4===0)continue
   pole(b*.27,sy+.06,-4.32,.055,.36,['c96e2b','3e7a52','9e2f2c','d49b38','4d6a8a'][(b+shelf+15)%5],7,.035)
  }
 }
 label(0,floor+3.02,-4.36,5.2,.58,(c,W,H)=>{
  c.fillStyle='#241815';c.fillRect(0,0,W,H)
  text(c,'回灯酒馆  ·  CRAFT BEER & COCKTAIL',W/2,H*.54,H*.52,'#ffcf87',undefined,700,W*.94)
 },640,72)
 // L-set walnut bar counter & stools (leaving central entrance clear).
 at(3.2,-2.65,0,()=>{
  block(0,0,3.8,.88,floor+1.16,floor,false)
  box(0,floor+.03,0,3.72,1.04,.78,'4a2f22')
  box(0,floor+1.07,0,3.86,.08,.9,'8f5e3e')
  box(0,floor+.98,.41,3.7,.04,.05,'ffca7a','lit')
 })
 for(const x of [-3.6,-2.0]){
  pole(x,floor,-2.5,.36,.05,'382c26',14)
  pole(x,floor,-2.5,.05,.76,'382c26',8)
  pole(x,floor+.76,-2.5,.46,.06,'7a4e34',18)
  pole(x,floor+2.65,-2.5,.18,.18,'ffcb80',12,.12,'lit')
  block(x,-2.5,.92,.92,floor+1.05,floor,false)
 }
}

const shops=[
 [0,'云尚响袋台球俱乐部','1f3240',billiards,4.8,'billiards'],
 [2,'回灯酒馆 · 小酒吧','3b251e',smallBar,4.8,'bar'],
 [3,'天龙图文 · 文印店','1e4d78',printShop,4.6,'print'],
 [4,'SWANS 理发店','5b4636',salon,4.8,'salon'],
 [8,'YL 悦力游泳健身 · 游泳馆','1b1e23',yueliPool,23.5,'yueli'],
 [9,'YL 悦力游泳健身 · 健身区','1b1e23',yueliGym,5.6,'yueli']
].map(([edge,name,color,interior,depth,style])=>{
 const [x,z]=northVoid[edge],[u,v]=northVoid[(edge+1)%northVoid.length],w=Math.hypot(u-x,v-z)
 return {edge,name,color,interior,depth,style,x:(x+u)/2,z:(z+v)/2,c:(u-x)/w,s:(v-z)/w,half:w/2}
})

export function inLowerShop(x,z){
 if(x<96||x>224||z<-126||z>-46)return false
 for(const room of shops){
  const dx=x-room.x,dz=z-room.z,d=dx*room.s-dz*room.c
  if(d>=-.025&&d<=room.depth&&Math.abs(dx*room.c+dz*room.s)<room.half)return true
 }
 return false
}

function glassRail(x,y,X,Y,z,collide=true){
 const n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/1.48)),w=(X-x)/n,h=(Y-y)/n
 for(let j=0;j<n;j++){
  const u=x+w*j,v=y+h*j
  box(u,v+.06,z,.046,1.086,.052,'848885')
  face([[u+.015,v+.17,z],[u+w-.015,v+h+.17,z],[u+w-.015,v+h+1.108,z],[u+.015,v+1.108,z]],'9eafb0','rail')
  for(const a of [.234,1.013])box(u,v+a,z,.138,.033,.086,'b3b4ae')
 }
 beam([x,y+1.143,z],[X,Y+1.143,z],.052,'929894')
 beam([x,y+1.183,z],[X,Y+1.183,z],.023,'d4d4ca')
 beam([x,y+.082,z],[X,Y+.082,z],.112,'bdb3a4')
 if(collide)block((x+X)/2,z,Math.abs(X-x),.15,Math.max(y,Y)+1.19,Math.min(y,Y),false)
}
function guard(a,b){
 span(a,b,w=>glassRail(-w/2,0,w/2,0,0))
}

// East stepped flower amphitheater & flanking stairs (along Edge 1: [188.6,-72.8] -> [174.5,-54.8]).
// North stair at z = -72.1 connects B1 directly up to the 半镂空 upper deck!
const foot=165.1,head=176.8,lo=-74.2,hi=-58.4
function stair(z,side){
 const end=z+2.045*side,seg=(head-foot-1.6)/2
 for(const [x,w,y,Y,n] of [[foot,seg,floor,floor/2,14],[foot+seg,1.6,floor/2,floor/2,1],[head-seg,seg,floor/2,0,14]]){
  path(x+w/2,z,w,4.22,y,Y)
  for(let j=0;j<n;j++){
   const v=y+(Y-y)*(j+1)/n,u=x+(j+.5)*w/n
   box(u,floor-.06,z,w/n+.004,v-floor+.06,4.21,j%3?'aaa8a4':'b0aca8')
   slab(u-w/n/2+.042,v+.005,z,.069,4.18,'dddcd5')
   slab(u-w/n/2+.103,v+.007,z,.018,4.18,'625e59')
  }
  for(const s of [-1,1]){
   const p=end+s*.141
   face([[x,floor,p],[x+w,floor,p],[x+w,Y+.26,p],[x,y+.26,p]],'ad9e90')
   face([[x,floor,p],[x,y+.26,p],[x+w,Y+.26,p],[x+w,floor,p]],'ad9e90')
  }
  beam([x,y+.232,end],[x+w,Y+.232,end],.141,'d5c6b4')
  glassRail(x,y+.222,x+w,Y+.222,end,false)
  block(x+w/2,end,w,.18,Y+1.4,floor-.12,false)
 }
 for(const x of [foot,head]){
  const y=x===foot?floor:.019
  box(x,y,end,.23,1.37,.21,'b4aa9e')
  slab(x+(x===foot?-.52:.52),y+.013,z,.52,3.64,'ada69a')
 }
}

function steppedGarden(){
 const n=9,depth=(head-foot)/n
 for(let j=0;j<n;j++){
  const x=foot+(j+.5)*depth,y=floor+(j+1)*-floor/n
  const left=(lo+4.2)-.45*[.6,0,1.0,.35,.85,0,.3,.85,0][j]
  const right=(hi-4.2)+.45*[.3,.75,0,.65,1.05,0,.85,.4,.95][j]
  const length=right-left,center=(left+right)/2
  box(x,floor-.08,center,depth+.01,y-floor+.08,length,j%2?'aba69e':'b7b3ac')
  slab(x,y+.005,center,depth-.006,length,'d1ccc2','pave',2.9)
  block(x,center,depth-.01,length,y+1.13,floor-.12,false)
  const side=j%3===1?-1:1,w=j===4||j===7?length-.24:2.4+(j%3)*.65
  const p=center+side*(length-w-.25)/2
  slab(x,y+.012,p,depth-.18,w,'655d49')
  at(x,p,PI/2,()=>hedge(0,0,w-.22,depth-.32,y+.013,.39,j%2?'627c41':'577038'))
  if(length-w>.9){
   const d=length-w-.29,a=center-side*(length-d-.22)/2
   box(x-.28,y-.025,a,.62,.1,d,'94623d')
  }
 }
}

function upperLanding(){
 const a=northVoid[0],b=northVoid[1],c=northVoid[2]
 const edge=z=>{
  const [p,q]=z<b[1]?[a,b]:[b,c]
  return p[0]+(z-p[1])*(q[0]-p[0])/(q[1]-p[1])
 }
 const u=[edge(lo),lo],v=[edge(hi),hi]
 poly([[head,lo],u,b,v,[head,hi]],.024,'d9d4ca','pave',.56,4.12)
 for(const [p,q] of [[u,b],[b,v]]){
  face([[head,-.536,p[1]],[p[0],-.536,p[1]],[q[0],-.536,q[1]],[head,-.536,q[1]]],'bdbbb8')
 }
 for(let x of [178.0,180.5])box(x,-.582,-66,.085,.05,14.2,'fff1d7','lit')
 for(let i=0;i<32;i++){
  const z=lo+(i+.5)*(hi-lo)/32,w=edge(z)-head
  path(head+w/2,z,w,(hi-lo)/32,0)
 }
 // Leave [head, lo] -> u open where it joins the 半镂空 North deck!
 for(const [p,q] of [[[head,hi],v],[v,c]])guard(p,q)
 for(const [p,q] of [[u,b],[b,v]])span(p,q,w=>box(0,-.589,.88,w-.32,.064,.103,'ffefce','lit'))
}

// Semi-Open-Air (半镂空) Walkable 1F Deck & Intersecting Sky-Bridges above the North Billiards Pocket!
// Matches satellite view (step_954_shot_5) & undercroft columns photo (step_560_shot_2_dp_conv_3.png).
function semiOpenBilliardsDeck(){
 section('C1–C2 · Semi-open-air billiards deck')
 // 1. Rear Undercroft Canopy Promenade directly above 云尚响袋台球俱乐部 (Edge 0: [180.5,-86.8]->[188.6,-72.8]).
 //    5.0 m wide walkable 1F deck with silver-metallic panel ceiling & 2 thick cylindrical columns on B1.
 const p0=northVoid[0],p1=northVoid[1]
 span(p0,p1,L=>{
  const d=5.0
  box(0,-.54,d/2,L+.2,.54,d,'c8c6c0')
  slab(0,.026,d/2,L+.2,d,'e4e0d7','pave',4.4)
  // Metallic panel undercroft soffit matching step_560_shot_2_dp_conv_3.png.
  slab(0,-.55,d/2,L-.2,d-.2,'b4b8bc')
  for(let k=-6;k<=6;k++)plane(k*(L/13),-.555,d/2,.03,d-.2,'7a7f84')
  path(0,d/2,L+.4,d,0)
  // Cylindrical structural columns supporting the undercroft deck in front of billiards entrance.
  for(const u of [-3.4,3.4]){
   pole(u,floor,d-.65,.38,-floor-.54,'b8b5ad',24)
   block(u,d-.65,.78,.78,-.54,floor,false)
  }
  for(const u of [-4.8,0,4.8])box(u,-.58,d*.55,.9,.05,.16,'fff0d4','lit')
  // Inner light-well guardrail split cleanly around Diagonal Bridge (u ∈ [-5.7, -1.9])
  // and ending at u = 3.55 where Rear Deck merges into upperLanding (z >= -74.2).
  glassRail(-L/2+.15,0,-5.7,0,d-.08,true)
  glassRail(-1.9,0,3.55,0,d-.08,true)
 })
 // Corner apron slab connecting Rear Deck smoothly to C2 North sidewalk at x = 176.1..180.5.
 poly([[176.1,-86.76],[180.5,-86.8],[176.17,-84.30]],.026,'e4e0d7','pave',.54,4.4)
 path(178.2,-85.7,4.2,2.4,0)
 guard([176.1,-86.76],[176.17,-84.30])

 // 2. Fore-Bridge (横跨前桥): walkable 1F bridge from C2 side [168.4,-86.7] across to [179.0,-74.6]
 //    (landing east of head = 176.8 so it never overhangs the sloping North B1 staircase!).
 const fA=[168.4,-86.7],fB=[179.0,-74.6],fw=3.8
 span(fA,fB,L=>{
  box(0,-.52,0,L+.3,.52,fw,'ccc7bd')
  slab(0,.027,0,L+.3,fw,'eae6dd','pave',4.5)
  slab(0,.033,0,L,.64,'bcb6ab','pave',4.5)
  path(0,0,L+.2,fw,0)
  // Outer SW railing meets [176.9, -74.2] cleanly at x = 6.95, keeping the North B1 stair landing wide open.
  glassRail(-(L-.6)/2,0,6.95,0,fw/2-.08,true)
  // Inner NE railing (split around the oblique Diagonal Link Bridge crossing at x ∈ [-0.65, +3.80]!).
  glassRail(-(L-.6)/2,0,-.65,0,-fw/2+.08,true)
  glassRail(3.80,0,(L-.2)/2,0,-fw/2+.08,true)
  // Cylindrical column near mid-span on B1.
  pole(-.8,floor,0,.35,-floor-.52,'aba79e',22)
  block(-.8,0,.72,.72,-.52,floor,false)
  for(const x of [-L*.3,0,L*.3])box(x,-.55,0,.85,.05,.16,'ffeed1','lit')
 })
 // Smooth East landing fillet joining Fore-Bridge to upperLanding (z = -74.2, x = 176.9..180.4).
 poly([[176.9,-74.2],[180.38,-75.82],[180.38,-74.2]],.027,'eae6dd','pave',.52,4.5)
 path(179.2,-74.7,2.3,1.4,0)
 guard([180.38,-75.82],[180.38,-74.2])
 guard([180.38,-74.2],[182.1,-74.2])

 // 3. Diagonal Link Bridge (斜交镂空连桥): connects mid-Fore-Bridge [173.7,-80.65] to Rear Deck [181.2,-80.5],
 //    dividing the roof into TWO crisp triangular open-air light wells!
 const dA=[173.7,-80.65],dB=[181.2,-80.5],dw=3.2
 span(dA,dB,L=>{
  box(0,-.50,0,L+.4,.50,dw,'d0cbc1')
  slab(0,.028,0,L+.4,dw,'ece8df','pave',4.2)
  path(0,0,L+.6,dw,0)
  // Oblique-trimmed side rails along the West (-1) and East (+1) triangular light wells.
  glassRail(-2.55,0,.35,0,-(dw/2-.08),true)
  glassRail(-.65,0,1.90,0,dw/2-.08,true)
 })

 // 4. Semi-open-air architectural bronze pergola louvers across the triangular light-wells (半镂空格栅).
 for(let k=1;k<=4;k++){
  const t=k/5
  const lx0=170.6+t*5.0,lz0=-86.72
  const lx1=173.6+t*4.4,lz1=-81.7
  if(Math.hypot(lx1-lx0,lz1-lz0)>1.1){
   beam([lx0,-.18,lz0],[lx1,-.18,lz1],.13,'a97854')
  }
 }
 for(let k=1;k<=4;k++){
  const t=k/5
  const rx0=174.6+t*4.6,rz0=-78.5+t*3.8
  const rx1=179.4+t*2.4,rz1=-78.8+t*3.8
  if(Math.hypot(rx1-rx0,rz1-rz0)>1.1){
   beam([rx0,-.18,rz0],[rx1,-.18,rz1],.13,'a97854')
  }
 }
}

// Grand South entrance stairs & central stepped terrace descending from the flat 1F
// C2–C3 pedestrian street into the B1 sunken plaza (edge 6 -> 7: [120.5,-68.2] -> [115.7,-82.2]).
function southwestEntrance(){
 const p5=northVoid[6],p6=northVoid[7]
 const mx=(p5[0]+p6[0])/2,mz=(p5[1]+p6[1])/2
 const dx=p6[0]-p5[0],dz=p6[1]-p5[1],W=Math.hypot(dx,dz)
 const inAngle=Math.atan2(dx,-dz)
 at(mx,mz,inAngle,()=>{
  const run=9.6,stairW=3.9,gardenW=W-2*stairW-.3
  for(const s of [-1,1]){
   const z=s*(W/2-stairW/2-.05)
   const seg=(run-1.3)/2
   for(const [x0,len,y0,y1,n] of [[0,seg,0,floor/2,13],[seg,1.3,floor/2,floor/2,1],[seg+1.3,seg,floor/2,floor,13]]){
    path(x0+len/2,z,len,stairW,y0,y1)
    for(let k=0;k<n;k++){
     const u=x0+(k+.5)*len/n,v=y0+(y1-y0)*(k+1)/n
     box(u,floor-.05,z,len/n+.004,v-floor+.05,stairW,k%2?'b2afa9':'a8a59f')
     slab(u+len/n/2-.04,v+.006,z,.065,stairW-.06,'e2dfd8')
    }
    const innerZ=z-s*(stairW/2+.08)
    glassRail(x0,y0+.18,x0+len,y1+.18,innerZ,false)
    block(x0+len/2,innerZ,len,.14,Math.max(y0,y1)+1.35,floor-.1,false)
   }
  }
  const tiers=7,tDepth=run/tiers
  for(let j=0;j<tiers;j++){
   const x=(j+.5)*tDepth,y=(j+1)*floor/tiers
   box(x,floor-.06,0,tDepth+.01,y-floor+.06,gardenW,j%2?'b9b4ab':'ada89f')
   slab(x,y+.006,0,tDepth-.02,gardenW,'d3cec4','pave',3)
   block(x,0,tDepth,gardenW,y+1.05,floor-.1,false)
   slab(x,y+.014,0,tDepth-.22,gardenW-.4,'635b48')
   at(x,0,PI/2,()=>hedge(0,0,gardenW-.6,tDepth-.36,y+.016,.38,j%2?'658540':'557336'))
  }
 })
}

function frontage(w,{name,color,interior,depth,style}){
 const n=2*Math.max(2,Math.round(w/2.85)),pitch=(w-.48)/n
 path(0,-depth/2,w,depth,0)
 block(0,-depth,w,.16,-.08,floor-.12,false)
 box(0,floor,-depth,w,4.28,.16,style==='salon'?'856b55':style==='bar'?'2c1f1a':'a4b3b4')
 slab(0,floor+.028,-depth/2,w,depth,style==='yueli'?'5e666c':style==='bar'?'4a382d':'cec3b3','pave',4)
 box(0,-.78,-depth/2,w,.65,depth,'bbb9b2')
 for(const s of [-1,1]){
  block(s*(w-.166)/2,-depth/2,.18,depth,-.08,floor-.12,false)
  block(s*(w*.5+pitch)/2,.018,w*.5-pitch,.133,-.08,floor-.12,false)
  box(s*(w-.166)/2,floor,-depth/2,.17,4.29,depth,'bdb8aa')
  box(s*(w-.23)/2,floor,.043,.27,4.04,.42,frame)
  for(let j=1;j<depth;j+=2.3)box(s*w*.251,-.83,-j,w*.388,.056,.17,'fff4d0','lit')
 }
 box(0,floor+3.18,.08,w,.94,.37,color)
 // Flat overhanging concrete canopy with warm downlights on YL 悦力游泳健身 (matching step_822.png).
 box(0,floor+4.12,style==='yueli'?.62:.34,w,.14,style==='yueli'?1.45:.9,'a6a095')
 if(style==='yueli'){
  for(let lx=-w*.4;lx<=w*.4;lx+=2.6)box(lx,floor+4.04,.95,.18,.03,.18,'fff3cc','lit')
 }
 box(0,floor+2.802,.051,pitch*2.08,.34,.166,frame)
 box(0,floor+2.797,.147,pitch*1.94,.032,.041,'ffefce','lit')
 slab(0,floor+.035,.024,pitch*2,.268,steel)
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*pitch
  if(i!==n/2)box(x,floor+.035,.032,.063,3.19,.121,frame)
  if(i===n)break
  const center=x+pitch*.5,door=Math.abs(center)<pitch
  if(door){
   const s=Math.sign(center),u=s*(1.5*pitch-.075)
   plane(u,floor+.09,.134,pitch-.074,2.698,'678d9b','rail')
   box(s*(pitch-.078),floor+.053,.128,.045,2.735,.049,frame)
   box(u,floor+.058,.129,pitch,.079,.064,frame)
   box(s*(pitch+.072),floor+.77,.186,.031,.86,.041,'d9bb87')
  }else{
   plane(center,floor+.09,.029,pitch-.05,3.08,'678d9b','rail')
   if(style==='yueli'){
    // Signature ocean-blue wave & dolphin lower-window strip seen in step_822.png!
    plane(center,floor+.15,.046,pitch-.07,.88,'78bedb')
    plane(center,floor+.15,.05,pitch-.07,.34,'3f8fb8')
   }else{
    plane(center,floor+.98,.048,pitch-.05,.038,'ddd4b9')
    plane(center,floor+1.069,.05,pitch-.05,.014,'e6e1da')
   }
   box(center,floor,.018,pitch,.154,.174,frame)
  }
 }
 if(style==='yueli'){
  // Signature black-and-yellow lightning-bolt YL 悦力游泳健身 fascia matching step_822.png!
  const sw=Math.min(w-.8,11.6)
  label(0,floor+3.24,.288,sw,.84,(c,W,H)=>{
   c.fillStyle='#191c20';c.fillRect(0,0,W,H)
   c.fillStyle='#f3be26'
   c.beginPath();c.moveTo(0,0);c.lineTo(W*.11,0);c.lineTo(W*.06,H*.5);c.lineTo(W*.12,H*.5);c.lineTo(W*.04,H);c.lineTo(0,H);c.closePath();c.fill()
   c.beginPath();c.moveTo(W,0);c.lineTo(W*.89,0);c.lineTo(W*.94,H*.5);c.lineTo(W*.88,H*.5);c.lineTo(W*.96,H);c.lineTo(W,H);c.closePath();c.fill()
   text(c,'YL',W*.23,H*.48,H*.56,'#ffffff','Arial',900)
   text(c,name.replace('YL ',''),W*.58,H*.44,H*.42,'#ffffff',undefined,800,W*.58)
   text(c,'YueLi  Swimming  &  Fitness  Club',W*.56,H*.82,H*.18,'#f3be26','Arial',700)
  },768,96)
 }else{
  const sw=Math.min(w-.94,name.length*.56+1.6)
  label(0,floor+3.31,.286,sw,.68,(c,W,H)=>text(c,name,W/2,H*.557,H*.76,'#fff8e7',undefined,650,W*.98),Math.round(sw*100),68)
 }
 slab(0,floor+.021,.83,3.56,1.21,'464748')
 interior(w)
}
function stoneWall(w){
 box(0,floor,-.14,w,4.66,.3,'b8b2a7')
 for(let i=1;i<8;i++)plane(0,floor+i*.55,.02,w,.023,'95928b')
 for(let x=.79-w/2;x<w/2;x+=1.6)plane(x,floor,.021,.02,4.56,'95928b')
 box(0,-.55,.047,w,.46,.12,'797774')
 box(0,-.58,.125,Math.max(.3,w-.3),.049,.125,'fde3b6','lit')
}

function paving(){
 poly(northVoid,floor,'8a8680','solid')
 for(let row=0;row<116;row++){
  const z=-90.3+row*.31,pts=[]
  for(let i=0;i<northVoid.length;i++){
   const [x,a]=northVoid[i],[u,b]=northVoid[(i+1)%northVoid.length]
   if((z>a)!==(z>b))pts.push(x+(u-x)*(z-a)/(b-a))
  }
  pts.sort((a,b)=>a-b)
  for(let p=0;p+1<pts.length;p+=2){
   const a=pts[p],b=pts[p+1]
   for(let x=a-(row%3)*.45,j=0;x<b;x+=1.37,j++){
    const l=Math.max(a,x),r=Math.min(b,x+1.37)
    if(r-l<.02)continue
    const k=(row*37+j*19+row*j*3)%29
    slab((l+r)/2,floor+.006,z,r-l-.009,.302,k<3?'96918b':k<6?'b1aea7':k<18?'d4d2cc':'e1dfda','pave',3.6)
   }
  }
 }
}
function treeWell(x,z,h){
 at(x,z,0,()=>{
  const y=floor+.103
  pole(0,y,0,.764,.387,'746e62',26)
  pole(0,y+.385,0,.784,.043,'b9b1a0',26)
  pole(0,y+.437,0,.104,1.19,'e6e0cf',7,.088)
  pole(0,y+1.627,0,.088,h*.67-1.627,'665448',7,.027)
  block(0,0,1.26,1.26,y+1.1,y-.14,false)
  shade(0,0,2.9,y)
  for(let j=0;j<12;j++){
   const t=j*2.4,q=(.94+(j%4)*.1)*(1.19-j*.038),u=Math.sin(t)*q,v=Math.cos(t)*q
   const Y=y+1.65+(h*.67-1.65)*j/11,L=(h+y-Y)*(.57+.09*(j%3))
   const fork=[u,Y+L*.63,v],p=[u*.54,Y+L*.41,v*.46]
   beam([0,Y,0],p,.032,'54463d','solid',.021)
   beam(p,fork,.022,'54463d','solid',.014)
   for(let s of [-1,1])beam(fork,[u*1.16+s*v*.23,Y+L,v*1.08-s*u*.28],.015,'655344','solid',.008)
  }
 })
}

// Terracotta-red paved courtyard island with 4 deciduous trees in stone pits
// (matching ground-level photo step_797_shot_5_c1c2c3_apt_plaza_full.png!).
function timberIsland(){
 at(156.5,-69.5,.06,()=>{
  slab(0,floor+.028,0,6.6,10.8,'a86d5b','pave',3.2)
  slab(0,floor+.034,0,6.1,10.3,'b67865','pave',3.2)
 })
 for(const [x,z,h] of [[154.9,-72.8,5.6],[158.1,-72.5,5.9],[154.7,-66.5,5.5],[157.9,-66.2,6.0]]){
  treeWell(x,z,h)
 }
}
function board(){
 at(162.8,-66.2,PI/2,()=>{
  for(let s of [-1,1]){
   box(s*.403,floor,0,.78,1.88,.207,'454748')
   plane(s*.403,floor+.36,.106,.745,1.44,s===-1?'455d62':'314364')
  }
  label(-.4,floor+.44,.12,.72,1.28,(c,w,h)=>{
   text(c,'C1 · C2 · C3',w/2,190,29,'#f5efe6')
   text(c,'公寓下沉商业广场',w/2,248,22,'#cfe6ec')
  },240,426)
  label(.4,floor+.39,.119,.707,1.34,(c,w,h)=>{
   text(c,'B1',w/2,69,72,'#e3ebec')
   for(let j=0;j<5;j++){c.fillStyle=['#eab825','#719caa','#2b6294','#9c5b44','#28596e'][j];c.fillRect(0,140+j*42,w,28)}
  },228,432)
  block(0,0,1.59,.22,floor+1.85,floor,false)
 })
}

export function lowerNorth(){
 section('C1–3 · Sunken plaza')
 paving()
 for(const [i,a] of northVoid.entries()){
  const b=northVoid[(i+1)%northVoid.length]
  // Edge 0 has semiOpenBilliardsDeck overhead; Edge 1 has upperLanding overhead;
  // Edge 6 is the open South grand stair entrance; Edge 10 leaves gaps where Fore-Bridge
  // ([168.4,-86.7], ±2.1 m) and Diagonal Bridge ([174.4,-86.75]) join the 1F C2 sidewalk!
  if(i===10){
   const pt=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]
   guard(pt(.36),pt(.70))
  }else if(i>=2&&i!==6){
   guard(a,b)
  }
  if(i===6)continue
  span(a,b,w=>{
   box(0,-.54,-.04,w+.06,.546,.235,'d9d5ce')
   const shop=shops.find(s=>s.edge===i)
   if(!shop){
    block(0,-.061,w,.241,-.07,floor-.2,false)
    stoneWall(w)
   }else{
    frontage(w,shop)
    box(0,floor+.006,1.84,w-.28,.013,.12,'85807a')
    for(let x=.55-w/2;x<w*.5-.3;x+=.28)slab(x,floor+.021,1.84,.102,.079,'454440')
   }
  })
 }
 upperLanding()
 stair(lo+2.1,-1)
 stair(hi-2.1,1)
 steppedGarden()
 semiOpenBilliardsDeck()
 southwestEntrance()
 timberIsland()
 board()
}
