import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,path,PI} from './geometry.js'
import {hedge,shade} from './garden.js'

// Edges 0/1 follow the return towards C1. Edge 4 is the C3 shopfront,
// and the long closing edge runs along C2's arcade. Dimensions are estimated.
export const northVoid=[[180.6,-88.3],[187.13,-68.7],[175.3,-54.1],[157.5,-51.6],[150.11,-54.23],[142.4,-72.4],[150.73,-83.64],[150.86,-90.02]]
const floor=-4.65,steel='768081',frame='333b3f',oak='ba8760',stone='d6d1c7'
const shops=[
 [0,'卓悦游泳培训基地','256b82',pool,32],
 [1,'BINGHUN','404448',counter,4.8],
 [4,'SWANS HAIR SALON','5b4636',salon,4.8],
 [5,'悦力游泳健身俱乐部','245476',gym,6]
].map(([edge,name,color,interior,depth])=>{
 const [x,z]=northVoid[edge],[u,v]=northVoid[edge+1],w=Math.hypot(u-x,v-z)
 return {edge,name,color,interior,depth,x:(x+u)/2,z:(z+v)/2,c:(u-x)/w,s:(v-z)/w,half:w/2}
})
export function inLowerShop(x,z){
 if(x<135||x>221||z< -102||z> -49)return false
 for(const room of shops){
  const dx=x-room.x,dz=z-room.z,d=dx*room.s-dz*room.c
  if(d>=-.025&&d<=room.depth&&Math.abs(dx*room.c+dz*room.s)<room.half)return true
 }
 return false
}

function glassRail(x,y,X,Y,z,collide=true){
 const n=Math.ceil(Math.hypot(X-x,Y-y)/1.48),w=(X-x)/n,h=(Y-y)/n
 for(let j=0;j<n;j++){
  const u=x+w*j,v=y+h*j
  box(u,v+.06,z,.046,1.086,.052,'848885')
  face([[u+.015,v+.17,z],[u+w-.015,v+h+.17,z],[u+w-.015,v+h+1.108,z],[u+.015,v+1.108,z]],'9eafb0','rail')
  for(const a of [.234,1.013])box(u,v+a,z,.138,.033,.086,'b3b4ae')
 }
 beam([x,y+1.143,z],[X,Y+1.143,z],.052,'929894')
 beam([x,y+1.183,z],[X,Y+1.183,z],.023,'d4d4ca')
 beam([x,y+.082,z],[X,Y+.082,z],.112,'bdb3a4')
 if(collide)block((x+X)/2,z,X-x,.15,Math.max(y,Y)+1.19,Math.min(y,Y),false)
}
function guard(a,b){
 span(a,b,w=>glassRail(-w/2,0,w/2,0,0))
}
const foot=160.6,head=172.3,lo=-84.8,hi=-65.2
function stair(z,side){
 const end=z+2.045*side
 for(const [x,w,y,Y,n] of [[foot,4.95,floor,floor/2,15],[foot+4.95,1.8,floor/2,floor/2,1],[head-4.95,4.95,floor/2,0,15]]){
  path(x+w/2,z,w,4.22,y,Y)
  for(let j=0;j<n;j++){
   const v=y+(Y-y)*(j+1)/n,u=x+(j+.5)*w/n
   box(u,floor-.06,z,w/n+.004,v-floor+.06,4.21,j%3?'aaa8a4':'b0aca8')
   slab(u-w/n/2+.042,v+.005,z,.069,4.18,'dddcd5')
   slab(u-w/n/2+.103,v+.007,z,.018,4.18,'625e59')
   if(j%4===0)slab(u,v+.006,z+.66,w/n,.017,'84817e')
  }
  // Cladding below the two exposed ends of the stair.
  for(const s of [-1,1]){
   const p=end+s*.141
   face([[x,floor,p],[x+w,floor,p],[x+w,Y+.26,p],[x,y+.26,p]],'ad9e90')
   face([[x,floor,p],[x,y+.26,p],[x+w,Y+.26,p],[x+w,floor,p]],'ad9e90')
  }
  beam([x,y+.232,end],[x+w,Y+.232,end],.141,'d5c6b4')
  glassRail(x,y+.222,x+w,Y+.222,end,false)
  block(x+w/2,end,w,.18,Y+1.4,floor-.12,false)
 }
 for(let x of [foot,head]){
  let y=x===foot?floor:.019
  box(x,y,end,.23,1.37,.21,'b4aa9e')
  slab(x+(x===foot?-.52:.52),y+.013,z,.52,3.64,'ada69a')
  for(let i=-15;i<=15;i++)slab(x+(x===foot?-.52:.52),y+.018,z+i*.11,.38,.044,'dbccb0')
 }
}
function steppedGarden(){
 const n=10,depth=(head-foot)/n
 for(let j=0;j<n;j++){
  const x=foot+(j+.5)*depth,y=floor+(j+1)*-floor/n
  const left=lo+4.2-.66*[.65,0,1.1,.36,.92,0,.32,.93,0,.64][j]
  const right=hi-4.2+.66*[.29,.78,0,.67,1.15,0,.94,.45,1.04,.18][j]
  const length=right-left,center=(left+right)/2
  box(x,floor-.08,center,depth+.01,y-floor+.08,length,j%2?'aba69e':'b7b3ac')
  slab(x,y+.005,center,depth-.006,length,'d1ccc2','pave',2.9)
  block(x,center,depth-.01,length,y+1.13,floor-.12,false)
  for(let k=1;k<6;k++)box(x-depth/2,y-.459,left+length*k/6,.016,.451,.014,'797875')
  const side=j%3===1?-1:1,w=j===4||j===8?length-.23:3.31+(j%3)*.91
  const p=center+side*(length-w-.25)/2
  slab(x,y+.012,p,depth-.18,w,'655d49')
  at(x,p,PI/2,()=>hedge(0,0,w-.22,depth-.32,y+.013,.39,j===8?'9a5042':j%2?'7b8d4d':'687841'))
  if(length-w>1){
   const d=length-w-.29,a=center-side*(length-d-.22)/2
   box(x-.28,y-.025,a,.66,.103,d,'644333')
   for(let t=0;t<5;t++)box(x-.561+t*.14,y+.078,a,.13,.043,d,t%2?'83533d':'744530')
   box(x-.61,y-.05,a,.049,.164,d,'6e4230')
  }
 }
}
function upperLanding(){
 const [a,b,c]=northVoid
 const edge=z=>{
  const [p,q]=z<b[1]?[a,b]:[b,c]
  return p[0]+(z-p[1])*(q[0]-p[0])/(q[1]-p[1])
 }
 const u=[edge(lo),lo],v=[edge(hi),hi]
 // The landing projects over the lower arcade, leaving the entrances open.
 poly([[head,lo],u,b,v,[head,hi]],.024,'d9d4ca','pave',.56,4.12)
 for(const [p,q] of [[u,b],[b,v]]){
  face([[head,-.536,p[1]],[p[0],-.536,p[1]],[q[0],-.536,q[1]],[head,-.536,q[1]]],'bdbbb8')
  for(let z=p[1]+.52;z<q[1]-.45;z+=1.4){
   box((head+edge(z))/2,-.566,z,edge(z)-head-.26,.04,.028,'90918c')
  }
 }
 for(let x of [173.42,175.18])box(x,-.582,-74,.083,.05,16.7,'fff1d7','lit')
 for(let i=0;i<36;i++){
  const z=lo+(i+.5)*(hi-lo)/36,w=edge(z)-head
  path(head+w/2,z,w+.19,(hi-lo)/36,0)
 }
 for(const [p,q] of [[a,u],[u,[head,lo]],[[head,hi],v],[v,c]])guard(p,q)
 for(const [p,q] of [[u,b],[b,v]])span(p,q,w=>box(0,-.589,.88,w-.32,.064,.103,'ffefce','lit'))
 // Paired low tree beds at the back of the landing, between the two exits.
 for(let i=0;i<2;i++)at(180.81,-76.42+4.75*i,PI/2,()=>{
  box(0,.033,0,4.19,.357,1.48,'aea8a1')
  box(0,.39,0,4.28,.092,1.56,'dad5cd')
  slab(0,.483,0,4.01,1.29,'716053')
  hedge(0,0,3.93,1.19,.487,.398,'823e35')
  bareTree(.08,4.6+i*.73)
  block(0,0,4.24,1.53,1.058,0,false)
 })
}
function pool(w){
 // Polished ivory reception counter, backlit fascia and check-in area.
 at(-3.68,-2.49,0,()=>{
  block(0,0,4.54,1.05,floor+1.42,floor,false)
  box(0,floor+.035,0,4.37,1.067,.89,'e2ded4','lit')
  box(0,floor+1.119,0,4.54,.088,1.05,'eeeae1')
  box(0,floor+1.071,.466,4.36,.047,.04,'c8f4ff','lit')
  box(0,floor+.044,.457,4.36,.064,.034,'898780')
  for(const s of [-1,1]){
   box(s*.95,floor+1.207,0,.081,.34,.08,steel)
   box(s*.95,floor+1.403,.012,.71,.43,.058,'444747')
   box(s*.95,floor+1.209,.124,.24,.076,.235,'34383c')
  }
  for(let i=0;i<3;i++)box(-1.95+i*.11,floor+1.204,.16,.095,.264,.163,i===1?'87bfc9':'d6c1a4')
 })
 for(const x of [1.63,2.74,3.85]){
  block(x,-3,.27,1.25,floor+1.04,floor,false)
  box(x,floor+.041,-3,.26,.94,1.24,'a3b0b3')
  box(x,floor+.98,-3,.27,.061,1.25,'355263')
  box(x,floor+.992,-2.59,.19,.054,.23,'8be7ca','lit')
 }
 for(let x of [-4.47,4.47])box(x,floor,-4.07,.4,3.9,.43,'d6d9d0')
 for(let j=0;j<10;j++){
  const x=(j-4.5)*w/10
  if(Math.abs(x)>.85)plane(x,floor+.08,-4.06,w/10-.05,3.67,'66b2c2','rail')
 }
 for(const s of [-1,1])block(s*w*.3,-4.06,w*.4,.12,-.79,floor,false)
 // Glazed viewing barrier at the edge of the pool deck.
 block(0,-5.05,w,.12,floor+1.24,floor,false)
 box(0,floor+1.18,-5.05,w,.066,.085,steel)
 for(let j=0;j<12;j++){
  const x=w*(j/12-.5)
  box(x,floor+.033,-5.05,.046,1.16,.061,steel)
  plane(x+w/24,floor+.09,-5.05,w/12-.04,1.08,'76a8bc','rail')
 }
 at(0,-3.95,0,()=>lanes(w))
}
function lanes(w){
 // Keep the basin at the scale of six lanes and leave the balance as deck.
 const width=Math.min(15,w-2.6),apron=(w-width)/2
 plane(0,floor+1.52,-27.917,w-.62,1.24,'256b82')
 label(0,floor+1.72,-27.89,6.42,.81,(c,W,H)=>text(c,'卓悦游泳培训基地',W/2,H*.535,H*.8,'#f3fbff'),768,96)
 slab(0,floor+.081,-14.35,width,25.1,'328ead','poolWater')
 for(let i=-3;i<=3;i++){
  const x=width*i/6
  if(i!==3){
   const middle=x+width/12
   slab(middle,floor+.084,-14.3,.18,23.45,'31637a')
   slab(middle,floor+.084,-2.64,1.17,.15,'31637a')
   box(middle,floor+.04,-1.45,.43,.34,.49,'c5d4db')
   box(middle,floor+.38,-1.45,.58,.077,.61,'386ba7')
  }
  if(Math.abs(i)===3)box(x,floor,-14.35,.22,.16,25.18,'e3e4df')
  else for(let j=0;j<25;j++)box(x,floor+.091,-2.34-j,.125,.074,.94,j%2?'f4faf1':Math.abs(i)===2?'d74935':'1d59a2')
 }
 for(let s of [-1,1]){
  const curb=width/2
  slab(s*(curb+apron/2),floor+.078,-14.35,apron-.07,25.09,'dfddd2','pave',3.3)
  for(const t of [.27,.42])slab(s*(curb+t),floor+.083,-14.35,.052,25.11,'537d91')
  for(let i=0;i<51;i++)slab(s*(curb+apron/2),floor+.083,-1.85-i*.498,apron-.09,.012,'949994')
  box(s*(w*.5-.19),floor+.74,-14,.17,.067,27,'669bc0')
  for(let j=0;j<5;j++)box(s*(w*.5-.38),floor+.07,-j*5-4,.47,3.88,.48,'dee5e1')
  for(let j=0;j<4;j++)plane(s*w*.247,floor+.88+j*.153,-27.94,w*.49,.088,'77abbe')
 }
}
function gym(w){
 for(let i=-10;i<=10;i++)plane(i*.424,floor+.26,-5.88,.17,3.57,i%3?'5e6b77':'657384')
 for(const s of [-1,1])box(s*(w/2-.27),floor+2.69,-3,.19,.11,5.8,'e8bc6e','lit')
 for(const s of [-1,1])at(s*(w*.5-.28),-3,s*PI/2,()=>{
  box(0,floor+.083,0,5.69,2.61,.081,'5a6163')
  for(let j=-2;j<=2;j++)plane(j*1.106,floor+.225,.05,1.081,2.361,'869da7','glass')
  block(0,.51,3.52,.77,floor+1.069,floor,false)
  for(const dx of [-1.57,1.57])box(dx,floor+.066,.5,.094,.93,.512,'4a5056')
  for(let k=0;k<2;k++){
   const y=floor+.36+k*.464
   box(0,y,.493,3.49,.078,.551,'44474a')
   for(let t=-4;t<=4;t++){
    const x=t*.379,r=k?.103:.126
    beam([x,y+r+.075,.263],[x,y+r+.075,.719],.027,'939693')
    for(let j of [.294,.693])box(x,y+.078,j,r*2,r*2,.096,'282c32')
   }
  }
 })
 for(const j of [-2,-1,1,2])at(j*1.56,-2.3,.18,()=>{
  block(0,0,.87,1.95,floor+1.46,floor,false)
  box(0,floor+.065,0,.85,.19,1.92,'41464c')
  slab(0,floor+.26,0,.65,1.79,'26292b')
  for(const s of [-1,1]){
   beam([s*.39,floor+.21,.73],[s*.39,floor+1.24,.49],.062,'b0b3b3')
   beam([s*.39,floor+1.22,.48],[s*.39,floor+1.04,-.27],.053,frame)
   box(.39*s,floor+.258,0,.072,.036,1.8,'9ea7ac')
  }
  box(0,floor+1.14,.48,.84,.31,.14,frame)
  plane(0,floor+1.22,.553,.52,.19,'386872','lit')
  for(let i=0;i<4;i++)plane(-.13+i*.08,floor+1.25,.562,.034,.04+i*.025,'88ede3','lit')
 })
 for(const s of [-1,1]){
  block(s*1.52,-4.68,1.62,1.54,floor+2.51,floor,false)
  box(s*1.83,floor,-4.66,.088,2.58,.093,'bcb6ac')
  box(s*1.83,floor,-4.66,.44,.076,1.55,frame)
  box(s*1.48,floor+.65,-4.66,.84,.145,.62,'403d38')
  beam([s*.68,floor+1.5,-4.42],[s*2.35,floor+1.5,-4.42],.044,steel)
  for(let t of [-1,1])box(s*(1.54+t*.57),floor+1.29,-4.42,.13,.42,.42,'48505a')
 }
 box(0,floor+2.48,-4.66,3.89,.11,.11,frame)
}
function salon(w){
 block(0,-4.08,w,.82,floor+2.81,floor,false)
 for(let i=0;i<31;i++)box(w*(i/31-.485),floor+.058,-4.63,.072,3.89,.14,'b57e55')
 for(let side of [-1,1])at(side*(w*.5-.32),-2.42,side*PI/2,()=>{
  block(0,.111,3.26,.51,floor+2.71,floor,false)
  box(0,floor+.046,0,3.24,2.717,.27,'895f42')
  for(let j=0;j<4;j++){
   const y=floor+.61+j*.49
   box(0,y,.224,3.14,.081,.368,oak)
   plane(0,y-.022,.405,3.045,.024,'fad993','lit')
   for(let i=-5;i<=5;i++){
    const h=.223+.064*((j+i+5)%3)
    pole(i*.274,y+.081,.281,.083,h,['d8c1a2','9a774c','bfc2b6'][(i+6)%3],6,.067)
    pole(i*.274,y+.081+h,.281,.051,.043,'3a3430',6)
   }
  }
 })
 for(const i of [-1.5,-.5,.5,1.5]){
  const x=i*w*.224
  block(x,-2.83,.82,.79,floor+1.16,floor,false)
  box(x,floor+.63,-4.18,1.35,2.11,.16,oak)
  plane(x,floor+.75,-4.084,1.22,1.88,'849aa2','glass')
  box(x,floor+.82,-3.94,1.62,.11,.52,oak)
  pole(x,floor+.04,-2.83,.43,.06,steel,12)
  pole(x,floor+.07,-2.83,.089,.39,'bfc0bd',7)
  box(x,floor+.44,-2.83,.72,.152,.71,'634c42')
  box(x,floor+.51,-3.14,.74,.61,.137,'634c42')
  for(const s of [-1,1]){
   box(x+s*.55,floor+.92,-4.065,.037,1.61,.046,'ffe5ae','lit')
   box(x+s*.35,floor+.53,-2.83,.093,.24,.51,'835f4b')
   pole(x+s*.57,floor+.93,-3.88,.069,.17,s===1?'a99b83':'453e38',6)
  }
  pole(x,floor+2.96,-2.46,.178,.187,'a87e48',8,.104)
  pole(x,floor+2.93,-2.46,.136,.044,'ffedcb',8,.136,'lit')
  pole(x,floor+3.13,-2.46,.018,.68,frame,5)
 }
}
function counter(w){
 box(0,floor+1.28,-4.64,5.84,1.63,.21,'3e464a')
 label(0,floor+1.78,-4.515,3.81,.66,(c,W,H)=>text(c,'BINGHUN',W/2,H*.54,H*.89,'#faf7ef'),512,86)
 for(let s of [-1,1])box(0,floor+2+s*.86,-4.38,5.82,.04,.081,'efd6ae','lit')
 block(0,-2.5,w*.53+.16,.98,floor+1.43,floor,false)
 block(0,-4.25,w,.53,floor+2.7,floor,false)
 box(0,floor+.02,-2.5,w*.53,.93,.81,'785f48')
 box(0,floor+.95,-2.5,w*.53+.16,.085,.98,'dfd5bd')
 for(let i=-35;i<=35;i++)plane(i*.138,floor+.086,-2.089,.044,.84,'9e7853')
 plane(0,floor+.867,-2.083,w*.52,.031,'ecd7bc','lit')
 for(const s of [-1,1]){
  box(s*1.69,floor+1.04,-2.55,.51,.42,.19,'2e3437')
  plane(s*1.69,floor+1.13,-2.448,.435,.293,'45606b','lit')
  for(let i=0;i<4;i++)plane(s*1.69,floor+1.17+i*.059,-2.442,.27+i*.027,.014,'c2ccc8','lit')
  for(let j=0;j<4;j++){
   box(s*4.5,floor+.45+j*.65,-4.25,2.72,.089,.48,'b99979')
   for(let t=-2;t<=2;t++)box(s*4.5+t*.46,floor+.54+j*.65,-4.24,.27,.28+.06*(j%2),.22,['9da7aa','846357','e2ca91','385061'][j])
  }
 }
}

// Recessed retail bays below the paving. The glazing is transparent so the
// interiors read from the stair and from the opposite side of the court.
function frontage(w,{name,color,interior,depth}){
 const n=2*Math.round(w/2.85),pitch=(w-.48)/n
 // The pavement remains walkable immediately above the underground shop.
 path(0,-depth/2,w,depth,0)
 block(0,-depth,w,.16,-.08,floor-.12,false)
 box(0,floor,-depth,w,4.28,.16,interior===salon?'856b55':'a4b3b4')
 slab(0,floor+.028,-depth/2,w,depth,interior===gym?'5e666c':'cec3b3','pave',4)
 box(0,-.78,-depth/2,w,.65,depth,'bbb9b2')
 for(const s of [-1,1]){
  block(s*(w-.166)/2,-depth/2,.18,depth,-.08,floor-.12,false)
  block(s*(w*.5+pitch)/2,.018,w*.5-pitch,.133,-.08,floor-.12,false)
  box(s*(w-.166)/2,floor,-depth/2,.17,4.29,depth,'bdb8aa')
  box(s*(w-.23)/2,floor,.043,.27,4.04,.42,frame)
  for(let j=1;j<depth;j+=2.3)box(s*w*.251,-.83,-j,w*.388,.056,.17,'fff4d0','lit')
 }
 box(0,floor+3.18,.08,w,.94,.37,color)
 box(0,floor+4.12,.34,w,.13,.9,'a6a095')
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
  }
  else{
   plane(center,floor+.09,.029,pitch-.05,3.08,'678d9b','rail')
   plane(center,floor+.98,.048,pitch-.05,.038,'ddd4b9')
   box(center,floor,.018,pitch,.154,.174,frame)
   plane(center,floor+1.069,.05,pitch-.05,.014,'e6e1da')
  }
 }
 const sw=Math.min(w-.94,name.length*.52+1.35)
 label(0,floor+3.31,.286,sw,.673,(c,W,H)=>text(c,name,W/2,H*.557,H*.775,'#fff8e7',undefined,600,W*.99),Math.round(sw*100),67)
 slab(0,floor+.021,.83,3.56,1.21,'464748')
 interior(w)
}
function stoneWall(w){
 box(0,floor,-.14,w,4.66,.3,'b8b2a7')
 for(let i=1;i<8;i++)plane(0,floor+i*.55,.02,w,.023,'95928b')
 for(let x=.79-w/2;x<w/2;x+=1.6)plane(x,floor,.021,.02,4.56,'95928b')
 box(0,-.55,.047,w,.46,.12,'797774')
 box(0,-.58,.125,w-.3,.049,.125,'fde3b6','lit')
}

function lowerArcade(w,c2){
 // The C2 side has a projecting stair tower over a dark entrance level.
 // Use the wall of the basement itself for the glazing and stone piers.
 const n=Math.round(w/3.21),pitch=w/n
 box(0,floor,-.189,w,4.64,.25,'504b47')
 block(0,-.061,w,.241,-.07,floor-.2,false)
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*pitch
  if(c2&&i===1){
   box(x,floor,.018,pitch,4.6,.28,'aaa49a')
   box(x-pitch*.47,floor,.164,.123,4.65,.069,'8e5847')
   for(let j=1;j<7;j++)plane(x,floor+j*.66,.164,pitch-.17,.019,'89847c')
  }else{
   for(let j=-1;j<=1;j++)plane(x+pitch*j*.294,floor+.162,.019,pitch*.285,3.421,
    (i+j)%2?'384a53':'41515a','glass')
   box(x,floor+2.72,.057,pitch,.076,.078,frame)
   box(x,floor+.021,.057,pitch,.138,.078,frame)
   for(let k=0;k<6;k++)plane(x,floor+3.644+k*.081,.013,pitch-.43,.037,'7e7a75')
  }
  box(x-pitch/2,floor,.025,.334,4.28,.399,'ccc7bf')
 }
 box(w/2,floor,.025,.334,4.28,.399,'ccc7bf')
 box(0,-.622,.142,w,.62,.303,'c6c2b9')
 box(0,-.69,.235,w,.068,.266,'857d71')
}

function paving(){
 poly(northVoid,floor,'8a8680','solid')
 // Running-bond light grey strips, clipped to the court rather than painted
 // across the lower shop entrances.
 for(let row=0;row<127;row++){
  const z=-90.02+row*.304,pts=[]
  for(let i=0;i<northVoid.length;i++){
   const [x,a]=northVoid[i],[u,b]=northVoid[(i+1)%northVoid.length]
   if((z>a)!==(z>b))pts.push(x+(u-x)*(z-a)/(b-a))
  }
  if(pts.length!==2)continue
  const a=Math.min(...pts),b=Math.max(...pts)
  for(let x=a-(row%3)*.45,j=0;x<b;x+=1.37,j++){
   const l=Math.max(a,x),r=Math.min(b,x+1.37)
   if(r-l<.02)continue
   const k=(row*37+j*19+row*j*3)%29
   slab((l+r)/2,floor+.006,z,r-l-.009,.296,k<3?'96918b':k<6?'b1aea7':k<18?'d4d2cc':'e1dfda','pave',3.6)
  }
 }
}
function treeWell(x,z,h){
 at(x,z,0,()=>{
  const y=floor+.103
  pole(0,y,0,.764,.387,'746e62',26)
  pole(0,y+.385,0,.784,.043,'b9b1a0',26)
  pole(0,y+.428,0,.713,.007,'625849',26)
  block(0,0,1.26,1.26,y+1.1,y-.14,false)
  shade(0,0,2.9,y)
  bareTree(y,h)
 })
}
function bareTree(y,h){
  pole(0,y+.437,0,.104,1.19,'e6e0cf',7,.088)
  pole(0,y+1.627,0,.088,h*.67-1.627,'665448',7,.027)
  for(let j=0;j<13;j++){
   const t=j*2.4,q=(.94+(j%4)*.1)*(1.19-j*.038),u=Math.sin(t)*q,v=Math.cos(t)*q
   const Y=y+1.65+(h*.67-1.65)*j/12,L=(h+y-Y)*(.57+.09*(j%3))
   const fork=[u,Y+L*.63,v],p=[u*.54,Y+L*.41,v*.46]
   beam([0,Y,0],p,.032,'54463d','solid',.021)
   beam(p,fork,.022,'54463d','solid',.014)
   for(let s of [-1,1]){
    const e=[u*1.16+s*v*.23,Y+L,v*1.08-s*u*.28]
    beam(fork,e,.015,'655344','solid',.008)
    beam(p,[u*.87+s*v*.33,Y+L*.86,v*.86-s*u*.3],.011,'564a42','solid',.004)
    for(let a of [-1,1])beam(e,[e[0]-v*.19*a,e[1]+.3+.087*s+a*.12,e[2]+u*.22*a],.008,'62564c','solid',.002)
   }
  }
}
function timberIsland(){
 at(157.43,-67.96,.071,()=>{
  const width=3.07,d=7.14
  for(let j=-18;j<=18;j++){
   const x=j*.166,v=d*Math.sqrt(1-(x/width)**2)
   box(x,floor+.016,0,.16,.086,v*2,['86634c','906a50','795a49','8b6a54'][(j+18)%4])
  }
  for(let i=0;i<40;i++){
   const t=i*PI/20,u=t+PI/20
   span([width*Math.cos(t),d*Math.sin(t)],[width*Math.cos(u),d*Math.sin(u)],w=>box(0,floor+.012,0,w+.028,.101,.084,'605146'))
  }
  for(const s of [-1,1])for(const z of [-1.71,1.47])at(.9*s,z,s*PI/2,()=>{
   for(let i of [-1,1])for(let j of [-1,1])beam([i*.24,floor+.1,j*.22],[i*.181,floor+.5,j*.18],.026,'413733')
   box(0,floor+.48,0,.52,.077,.48,'6b5540')
   for(let j=-2;j<=2;j++)box(j*.104,floor+.54,-.2,.078,.399,.041,'634e3d')
   box(0,floor+.925,-.2,.57,.047,.058,'49352b')
   block(0,0,.5,.45,floor+1.09,floor,false)
  })
 })
 treeWell(157.1,-71.7,5.55)
 treeWell(157.48,-67.96,6.09)
 treeWell(157.6,-64.24,5.24)
}
function board(){
 at(160.24,-71.12,PI/2,()=>{
  for(let s of [-1,1]){
   box(s*.403,floor,0,.78,1.88,.207,'454748')
   plane(s*.403,floor+.36,.106,.745,1.44,s===-1?'455d62':'314364')
   plane(s*.403,floor+.058,.11,.72,.295,'303334')
  }
  label(-.4,floor+.44,.12,.72,1.28,(c,w,h)=>{
   c.strokeStyle='#e6e9dd';c.lineWidth=4
   c.beginPath()
  for(let [x,z] of northVoid)c.lineTo((x-139)*4.65,(z+94)*4.65+37)
   c.closePath();c.stroke()
   text(c,'C1 · C2 · C3',w/2,260,29,'#f5efe6')
  },240,426)
  label(.4,floor+.39,.119,.707,1.34,(c,w,h)=>{
   text(c,'B1',w/2,69,72,'#e3ebec')
   for(let j=0;j<5;j++){c.fillStyle=['#9c5b44','#38607b','#719caa','#799297','#62877e'][j];c.fillRect(0,145+j*40,w,28)}
  },228,432)
  block(0,0,1.59,.22,floor+1.85,floor,false)
 })
}
export function lowerNorth(){
 section('C1–3 · Sunken plaza')
 paving()
 for(const [i,a] of northVoid.entries()){
  const b=northVoid[(i+1)%northVoid.length]
  if(i>1&&i!==4)guard(a,b)
  span(a,b,w=>{
   box(0,-.54,-.04,w+.06,.546,.235,'d9d5ce')
   const shop=shops.find(s=>s.edge===i)
   if(i===2||i===7)lowerArcade(w,i===7)
   else if(!shop){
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
 timberIsland()
 board()
}
