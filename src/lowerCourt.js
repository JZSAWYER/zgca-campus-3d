import {at,section,box,plane,pole,span,face,beam,slab,block,label,text,PI,path} from './geometry.js'
import {hedge,tree,lamp,bench} from './garden.js'
import {letters} from './buildings.js'

// Keep all the lower-level rooms inside the B1 walkable footprint. The
// stairs, the community police office, AI 港湾 and the blue Dining Hall
// arrows are traced from campus photographs. The reading room, café and
// interior layouts are approximations and marked on the visitor directory.
const F=-5.24
const ivory='e6e2d9',steel='a9aaa6',frame='374049',wood='ac744d',oak='d4aa78'
const wall=(x,z,w,d)=>block(x,z,w,d,-.63,F,false)
const fixture=(x,z,w,d)=>block(x,z,w,d,F+1.19,F,false)
function deck(x,z,w,d){
 box(x,-.61,z,w,.592,d,'d8d3cc')
 slab(x,0,z,w,d,'f5f5f5','pave',5.76)
 path(x,z,w,d,0)
}
function balustrade(a,b,railing,art=false){
 span(a,b,w=>{
  railing(0,0,w,0,art)
  block(0,0,w,.1,1.26,-.12,false)
  for(let i=1;i<w/2;i++)box(i*2.02-w/2,.07,.126,.022,.092,.022,'817f78')
 })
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
function commons(){
 // B1 upper-right corner. The two adjacent signs occupy the same fascia.
 section('Sunken courtyard · AI 港湾')
 at(14,-60.33,PI/2,()=>{
  frontage(20.56,6.82,[-2.13,6.36])
  box(1.77,F,-3.37,.16,4.724,6.732,'d8d3cd')
  wall(1.77,-3.37,.16,6.732)
  box(-3.14,F+4.012,.412,5.39,1.092,.138,'242468')
  label(-3.14,F+4.021,.496,5.36,1.072,(c,W,H)=>{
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
  letters(5.78,F+4.215,.425,4.16,.868,'Ai港湾','#48b9f0')
  letters(6.73,F+4.076,.43,1.72,.211,'AI HARBOR','#1175a1',false)
  box(7.997,F+4.098,.386,.297,.969,.141,'459ac1')
  for(let i=0;i<5;i++)plane(7.997,F+4.842-.164*i,.474,.137,.092,ivory)
  // Public-facing reception and seating only.
  serviceDesk(-3.41,-4.773,4.923,'57718e')
  screen(-4.56,-4.66)
  panel(-3.2,F+1.29,-6.725,6.38,1.29,'学 院 警 务 室','永丰派出所')
  for(let i=0;i<4;i++)chair(-8.88+i*.567,-4.968,-1,'577493')
  for(let i=0;i<2;i++){
   const x=3.49+i*5.34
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
 at(-32.56,-51.2,-PI/2,()=>{
  frontage(19.63,6.27,[-.56])
  panel(-.59,F+4.06,.367,5.51,.995,'图 书 馆','临时导览 · 位置估测','#405849')
  for(let j=0;j<8;j++)bookcase((j-3.5)*2.29,-5.94,2.21,j)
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
  fixture(0,-5.94,18.53,.41)
 })
}
function dining(){
 section('Sunken courtyard · 学院餐厅')
 at(-17.9,-44.35,PI,()=>{
  frontage(29.24,5.19,[-9.25,.38,9.1])
  wall(5.93,-2.54,.171,5.08)
  box(5.93,F,-2.54,.171,4.639,5.08,'eee8df')
  panel(.665,F+4.03,.405,6.78,1.051,'学 院 餐 厅','DINING HALL','#234166')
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
  // The café and dining hall are adjacent map pins. Floor unconfirmed.
  box(10.26,F+4.027,.366,6.17,1.101,.112,'98192a')
  letters(10.26,F+4.198,.44,5.37,.709,'Tims 天好咖啡')
  panel(9.16,F+3.189,.176,2.87,.566,'楼层估测','临时导览','#821a2b')
  serviceDesk(10.34,-4.061,6.86,'985638')
  screen(8.73,-4.03)
  for(let j=0;j<2;j++){
   const u=10.27+j*1.48
   box(u,F+1.075,-4.171,1.117,.491,.496,'4e5252')
   box(u,F+1.431,-4.077,1.19,.202,.789,'bcc1c1')
   for(let k of [-1,1]){
    pole(u+k*.266,F+1.274,-3.835,.033,.178,'946b52',6)
    pole(u+k*.266,F+1.109,-3.835,.075,.141,'fff2d7',9,.085)
   }
  }
  for(let k=0;k<3;k++)panel(8.03+k*2.245,F+1.869,-5.103,2.09,1.062,['Coffee','Bagels','Tea'][k],'Tims','#60272a')
  table(12.49,-1.348,1.51,wood);pendant(12.49,-1.348)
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
   for(let [i,s] of ['学院餐厅','永丰派出所学院警务室','Ai 港湾','Tims 天好咖啡 · 楼层估测','图书馆 · 位置估测'].entries()){
    const y=(.292+i*.132)*H
    c.fillStyle='#90aec8';c.fillRect(.076*W,y-.056*H,.848*W,1.17)
    text(c,s,W*.5,y,W*.067,i>2?'#f9cd84':'#fff',undefined,500,W*.854)
   }
   text(c,'室内陈设为示意',W*.5,H*.933,W*.049,'#d4eafb')
  },384,536)
  fixture(0,0,1.43,.33)
 })
}
function island(x,z,w,d,willow){
 box(x,F+.003,z,w,.182,d,'c8c5ba')
 slab(x,F+.196,z,w-.2,d-.2,'aebc69','lawn',4.7)
 for(let s of [-1,1]){
  hedge(x,z+s*(d/2-.56),w-.64,.78,F+.192,.59,s===1?'7e9c4c':'637f35')
  if(!willow)tree(x+s*w*.278,z+.71*s,7.61,F+.194,0)
  else if(s<0)tree(x-w*.365,z+2.1,8.41,F+.194,2)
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
 for(const [x,z,a] of [[-16.92,-44.57,0],[10.81,-42.68,PI],[13.92,-51.24,-PI/2]]){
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
export function lowerCourt(railing,bridge){
 section('Sunken courtyard')
 slab(-9,F,-55,60,32,'f2f3f6','pave',4.89)
 for(let z of [-69.2,-62.11,-49.83,-45.03])slab(-8.84,F+.009,z,45.72,.127,'756f69')
 for(let x of [-30.52,-15.02,-9.04,11.66])slab(x,F+.014,-57, .097,25.9,'76726a')
 deck(17.5,-55,7,32)
 deck(-35.78,-55,6.44,32)
 deck(-17.9,-41.675,29.32,5.35)
 deck(5.38,-40.9,17.24,3.8)
 deck(-9.28,-69.98,46.56,2.04)
 deck(-12,-56.655,4.85,24.61)
 const rail=(a,b,art=false)=>balustrade(a,b,railing,art)
 rail([-14.33,-68.96],[-14.33,-44.35],true)
 rail([-9.67,-44.35],[-9.67,-68.96],true)
 rail([-32.45,-62.65],[-32.45,-44.35])
 rail([-32.45,-44.35],[-14.35,-44.35])
 rail([-9.65,-44.35],[-3.26,-44.35])
 rail([-3.26,-44.35],[-3.26,-42.73])
 rail([-3.26,-42.73],[14,-42.73])
 rail([14.11,-49.91],[14.11,-68.97],true)
 rail([-32.56,-69.07],[-14.4,-69.07])
 rail([-9.62,-69.07],[14,-69.07])
 at(-9,-71,0,()=>retaining(60))
 at(-9,-39,PI,()=>retaining(60))
 at(-39,-55,-PI/2,()=>retaining(32))
 at(21,-55,PI/2,()=>retaining(32))
 stair([-.51,-46.36],[14,-46.36],6.84,true)
 stair([-18.31,-65.811],[-32.56,-65.811],6.07,false)
 island(-23.47,-55.87,9.66,8.33,false)
 island(3.57,-56.3,10.12,8.95,true)
 for(let z of [-67,-43])for(let x of [17.3,-36.25])lamp(x,z)
 // Keep the old east-side walk aligned with the new street landing.
 bridge([26,-71],[26,-39],4.51)
 directory(-5.63,-68.59,0)
 posters()
 landingSigns()
 stairDisplay()
 commons()
 dining()
 readingRoom()
}
