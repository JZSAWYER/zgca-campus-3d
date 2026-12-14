import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,path,PI} from './geometry.js'
import {bench,shrub,shade} from './garden.js'

// The six-sided opening between C1, C2 and C3. Two short returns square
// off the stair heads. Floor height and shop divisions are estimates.
export const northVoid=[[176.3,-87.4],[182.1,-71.5],[170.4,-57],[154.5,-58.8],[154.95,-62.78],[148.4,-74.6],[155.88,-81.44],[155.5,-85.4]]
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
 if(x<140||x>215||z< -101||z> -52)return false
 for(const room of shops){
  const dx=x-room.x,dz=z-room.z,d=dx*room.s-dz*room.c
  if(d>=-.025&&d<=room.depth&&Math.abs(dx*room.c+dz*room.s)<room.half)return true
 }
 return false
}

function guard(length){
 const n=Math.ceil(length/1.67),pitch=length/n
 box(0,.005,0,length+.08,.17,.25,stone)
 box(0,1.18,0,length+.055,.064,.087,'898680')
 block(0,0,length,.18,1.2,.01,false)
 for(let i=0;i<n;i++){
  const x=i*pitch-length/2
  box(x,.13,0,.055,1.065,.08,steel)
  plane(x+pitch/2,.195,0,pitch-.045,.987,'70b9c7','rail')
  for(let y of [.27,1.08])box(x,y,.008,.145,.053,.105,'a0a5a5')
 }
}

function stair(a,b,side){
 const run=4.95,landing=1.8,half=floor*.5
 at(...a,Math.atan2(b[1]-a[1],b[0]-a[0]),()=>{
  // The same segments drive tread meshes, rails and the walkable surface.
  const z=side*2
  for(const [x,w,top,base,n] of [[0,run,0,half,15],[run,landing,half,half,1],[run+landing,run,half,floor,15]]){
   path(x+w/2,z,w,3.95,top,base)
   for(let j=0;j<n;j++){
    const y=top+(base-top)*j/n,u=x+(j+.5)*w/n
    box(u,floor-.04,z,w/n+.003,y-floor+.04,3.99,'c6c3b9')
    slab(u+w/n/2-.04,y+.006,z,.054,3.96,'888a87')
    if(j%5===0)box(u,y+.055,z+1.92*side,.116,.068,.042,'fff4c3','lit')
   }
   for(const s of [-1,1]){
    const edge=z+1.91*s
    beam([x,top+1.02,edge],[x+w,base+1.02,edge],.044,steel)
    for(let j=0;j<n;j+=3)pole(x+j*w/n,top+j*(base-top)/n,edge,.028,1.035,steel,6)
    if(s===side)face([[x,top+.09,edge],[x+w,base+.09,edge],[x+w,base+.97,edge],[x,top+.97,edge]],'87bdc5','rail')
   }
   block(x+w/2,z+side*1.91,w,.09,top+1.04,floor-.15,false)
  }
  for(const s of [-1,1])pole(run*2+landing,floor,z+s*1.91,.032,1.05,steel,6)
  // Contrasting tactile bands at the inlet, intermediate rest and exit.
  for(const [x,y] of [[-.51,.043],[run+.91,half+.01],[run*2+landing+.51,floor+.012]]){
   slab(x,y,z,.52,3.48,'b8ad91')
   for(let i=-15;i<=15;i++)slab(x,y+.005,z+i*.11,.38,.055,'e3cf9f')
  }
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
 const width=w-2.6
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
  box(s*(w*.5-.19),floor+.74,-14,.17,.067,27,'669bc0')
  for(let j=0;j<5;j++)box(s*(w*.5-.38),floor+.07,-j*5-4,.47,3.88,.48,'dee5e1')
  for(let j=0;j<4;j++)plane(s*w*.247,floor+.88+j*.153,-27.94,w*.49,.088,'77abbe')
 }
}
function gym(w){
 for(let i=-10;i<=10;i++)plane(i*.424,floor+.26,-5.88,.17,3.57,i%3?'5e6b77':'657384')
 for(const s of [-1,1])box(s*(w/2-.27),floor+2.69,-3,.19,.11,5.8,'e8bc6e','lit')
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
 for(const s of [-1,1]){
  box(s*1.69,floor+1.04,-2.55,.51,.42,.19,'2e3437')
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

export function lowerNorth(){
 section('C1–3 · Sunken plaza')
 poly(northVoid,floor,'d5cfc5','pave',0,4.12)
 // Diagonal stone inlays follow the pattern visible in the aerial view.
 at(165.2,-72.2,.78,()=>{
  for(let i=-5;i<=5;i++){
   const w=22.5-Math.abs(i)*1.91
   slab(0,floor+.006,i*1.78,w,.46,'c3bdb2','pave',3.28)
   slab(0,floor+.006,i*1.78-.295,w,.071,'978e81')
  }
 })
 for(const [i,a] of northVoid.entries()){
  const b=northVoid[(i+1)%northVoid.length]
  span(a,b,w=>{
   if(i===3||i===6){
    box(0,floor,-.048,w,4.66,.096,'aaa69d')
    return
   }
   guard(w)
   box(0,-.54,-.04,w+.06,.546,.235,'d9d5ce')
   const shop=shops.find(s=>s.edge===i)
   if(!shop){
    block(0,-.061,w,.241,-.07,floor-.2,false)
    stoneWall(w)
   }else{
    frontage(w,shop)
    box(0,floor+.004,1.84,w-.28,.013,.12,'85807a')
    for(let x=.55-w/2;x<w*.5-.3;x+=.28)slab(x,floor+.019,1.84,.102,.079,'454440')
   }
  })
 }
 stair(northVoid[7],northVoid[0],1)
 stair(northVoid[3],northVoid[2],-1)
 for(const [x,z,a] of [[158,-79.78,-.095],[157,-64.31,.112]]){
  at(x,z,a,()=>{
   box(0,floor,0,3.65,.51,.97,'a6a29a')
   slab(0,floor+.518,0,3.52,.78,'5a4e42')
   block(0,0,3.62,.92,floor+1.02,floor-.1,false)
   for(let j=-1;j<=1;j++)shrub(j*1.09,0,.92,floor+.51,j===0?'879e56':'617a4e')
   shade(0,0,2.12,floor,4.97)
   bench(3.39,0,floor)
  })
 }
}
