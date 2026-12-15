import {at,section,span,slab,face,box,poly,pole,beam,tau,tint,obstacles,to} from './geometry.js'
import {tree,bench,shade} from './garden.js'

// Exterior planting is reproducible even when the offline exporter replaces trees.
let seed
const walks=[]
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const choose=a=>a[Math.floor(rand()*a.length)]
const grass=['9ba976','adbb84','a3b778','8caa6c','a6b477']
const leaves=['65854d','759651','67865d','87a44e','658c49','83a267','90a956']

// Keep parallel banks and pavement markings continuous through the bends.
function ribbon(points,left,right,y,color,kind='solid',tile=8){
 let distance=0,prev
 const tangent=i=>{
  const a=points[i],b=points[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
  return [-dz/l,dx/l,l]
 }
 points.forEach(([x,z],i)=>{
  const [ax,az,len]=tangent(Math.max(0,i-1)),[bx,bz]=tangent(Math.min(points.length-2,i))
  const d=1+ax*bx+az*bz,nx=(ax+bx)/d,nz=(az+bz)/d
  const a=[x+nx*left,y,z+nz*left],b=[x+nx*right,y,z+nz*right]
  if(i){
   const l=distance/tile,r=(distance+len)/tile,h=(right-left)/tile
   face([prev.b,b,a,prev.a],color,kind,[l,0,r,0,r,h,l,h],[0,1,0])
   distance+=len
  }
  prev={a,b}
 })
}
function trail(points,width,y=.065,c='d9d2c2'){
 ribbon(points,-width*.5,width*.5,y,c,'pave',6.6)
 if(points.some(p=>p[1]>-260))points.slice(1).forEach(([X,Z],i)=>{
  const [x,z]=points[i]
  walks.push([x,z,X-x,Z-z,width/2])
 })
}
function onPath(x,z){
 return walks.some(([a,b,dx,dz,w])=>{
  const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  return (x-a-dx*t)**2+(z-b-dz*t)**2 < (w+1.72)**2
 })
}
function avenue(points,w,y){
 const a=w/2
 ribbon(points,-a-1.73,a+1.73,y-.018,'b9b4a7','pave')
 ribbon(points,-a,a,y,'aeaeb0','road')
 ribbon(points,-.11,.11,y+.009,'e7c56e')
 if(w>19)ribbon(points,-.67,.67,y+.014,'96a764','lawn')
 for(const s of [-1,1]){
  const side=s*(a-.43)
  ribbon(points,side-.065,side+.065,y+.012,'f1ebd6')
 }
 points.slice(1).forEach((q,i)=>span(points[i],q,L=>{
  for(let x=3-L/2;x<L/2-1.6;x+=6){
   for(let s of [-1,1])slab(x,y+.014,s*w*.256,2.47,.122,'f6f1df')
  }
 }))
}
function crossing(x,z,angle,w){
 at(x,z,angle,()=>{
  slab(0,.092,0,4.8,w,'b3b0b0','road',8)
  const count=Math.floor(w/.93)
  for(let i=0;i<count;i++)slab(0,.106,(i-(count-1)/2)*.93,3.7,.42,'e4e3de')
  for(const side of [-1,1])slab(-side*2.81,.101,side*w/4,.21,w/2-.39,'f9f4e0')
 })
}
function traffic(){
 section('West · streets')
 avenue([[-512,-245],[-696,-245],[-823,-225],[-1180,-160]],24,.053)
 avenue([[284,-158],[529,-160],[740,-166],[1170,-152]],22,.054)
 avenue([[-501,53],[-501,254],[-475,518],[-468,844]],20,.051)
 avenue([[-501,52],[-536,52]],12,.056)
 avenue([[-535,121],[-536,52],[-539,-89],[-542,-245]],12,.055)
 avenue([[-697,-245],[-690,106],[-682,121],[-535,121],[-501,121]],10,.058)
 avenue([[529,-57],[529,-160]],16,.052)
 for(let [x,z,w,d] of [[-501,-245,21,23],[-135,-204,19,22],[284,-158,22,22],[-500,52,20,20],[529,-160,18,22]]){
  slab(x,.08,z,w,d,'adaeb0','road',8)
 }
 crossing(-501,-226,Math.PI/2,19)
 crossing(-135,-190,Math.PI/2,16.5)
 crossing(-118,-202,-.14,20.5)
 // Pedestrian crosswalk across 宏丰渠东路 West of C2 leading onto the canal footbridge (step_1612_shot_2).
 crossing(116,-177,-.10,20.5)
 crossing(-501,34,Math.PI/2,19.7)
 crossing(-462,51.3,Math.PI/2,20.8)
 crossing(-175,51.5,Math.PI/2,20.8)
}

// Distant shelterbelts use crossed, inclined leaf clusters with a shared atlas.
// Only the trees nearest to the grounds use full botanical assets in Blender.
function copse(x,z,h,y=0){
 const c=choose(leaves),a=rand()*tau
 for(let j=0;j<5;j++){
  const ang=a+j*1.97,dx=Math.cos(ang),dz=Math.sin(ang),r=(.33+.13*rand())*h
  const X=x+dz*r*.32,Z=z-dx*r*.32
  const lo=y+h*(.13+.23*rand()),hi=y+h*(.77+.26*rand())
  const u=r*dx,v=r*dz,tx=dz*r*.33,tz=-dx*r*.33
  face([[X-u-tx,lo,Z-v-tz],[X+u-tx,lo,Z+v-tz],[X+u+tx,hi,Z+v+tz],[X-u+tx,hi,Z-v+tz]],
   tint(c,.83+.34*rand()),'leaf',undefined,[-dx,.45,-dz,dx,.45,dz,dx,.9,dz,-dx,.9,-dz],[.51,.52,1,1])
 }
 for(const a of [0,Math.PI*.5])at(x,z,a,()=>{
  let w=h*.021
  face([[-w,y,0],[w,y,0],[.42*w,y+h*.62,0],[-.42*w,y+h*.62,0]],'574d37')
 })
}
function plant(x,z,h,base=.04,evergreen=false){
 const [u,v]=to(x,z)
 for(const b of obstacles){
  const dx=u-b.x,dz=v-b.z
  if(Math.abs(dx*b.c+dz*b.s)<b.w+2.5&&Math.abs(dz*b.c-dx*b.s)<b.d+2.5)return
 }
 tree(x,z,h,base,evergreen?1:0,0)
 shade(x,z,h*.96,base+.002)
}
function horizon(){
 section('West · distant meadows')
 // Frame the high aerial view beyond the original square ground plane.
 for(let [x,z,w,d] of [[0,-1540,4400,1540],[0,1480,4400,1540],[-1465,0,1430,1600],[1465,0,1430,1600]]){
  slab(x,-.19,z,w,d,'9aaa7f','lawn',16)
 }
 // Gentle relief beyond the cultivated ground, fading into the distant hills.
 let previous
 for(let band=0;band<7;band++){
  const next=[]
  for(let i=0;i<=102;i++){
   const x=(i-51)*41.5,z=-790-218*band
   const height=band===0?-.21:band*(8+4*Math.cos(x*.009+band)+2*Math.sin(x*.007)+rand()*3.4)
   const p=[x,height,z]
   if(i&&previous){
    face([previous[i-1],previous[i],p,next[i-1]],tint(['a0b082','899d78','899e80','839981','829a8d','8ba2a0','8299a2'][band],.94+rand()*.12),
     'solid',undefined,[0,.97,.23])
   }
   next.push(p)
  }
  previous=next
 }
}
function satelliteStation(){
 section('West · open meadow and dish array')
 // 1. Vast, clean, open emerald meadow of 三元农业科技园 West of 宏丰渠 (x = 24..310, z = -232..-455, step_1612_shot_2).
 slab(168,.024,-342,288,216,'7b9956','lawn',14)
 for(let band=-3;band<=3;band++){
  slab(168,.029,-342+band*28,284,13.5,band%2===0?'83a35d':'749250','lawn',12)
 }
 // Prominent E–W woodland hedgerow bisecting the open meadow West of C2 (step_1612_shot_2).
 for(let z=-236;z>-388;z-=7.5){
  copse(96+(rand()-.5)*3.5,z,7.2+rand()*3.8,.03)
  if(z%15===0)copse(101+(rand()-.5)*3,z-3.5,6.4+rand()*3,.03)
 }

 // 2. Fenced Satellite Earth-Station Parabolic Dish Array & Long Agricultural Greenhouse
 //    directly West of C7/C8 across 宏丰渠 (x = -182..+18, z = -262..-435, step_1612_shot_1).
 slab(-82,.022,-348,198,172,'7e9760','lawn',12)
 // Internal asphalt grid lanes serving the dish pedestals.
 for(const z of [-285,-335,-388])slab(-46,.042,z,118,4.6,'65686e','road',6)
 for(const x of [-98,-46,4])slab(x,.044,-340,4.6,124,'65686e','road',6)
 // Red-roofed technical control hall & gray auxiliary building (top-left of step_1612_shot_1/2).
 at(2,-352,0,()=>{
  box(0,.04,0,22,7.2,11.5,'d8d4cb')
  slab(0,7.26,0,22.6,12.1,'b8332a')
  box(-18,.04,-26,15,5.8,14,'585e66')
 })
 // Parabolic white satellite antennas tilted skyward toward geostationary arc.
 for(const [dx,dz,rad,yawA] of [
  [-82,-298,4.4,.35],[-32,-298,4.8,.22],[-82,-348,5.6,.28],[-32,-348,5.2,.18],
  [-82,-402,6.4,.32],[-32,-402,4.2,.25],[10,-302,3.8,.20],[-58,-322,3.6,.40]
 ]){
  at(dx,dz,yawA,()=>{
   slab(0,.045,0,rad*2.2,rad*2.2,'c6c3ba','pave',4)
   pole(0,.05,0,rad*.28,2.6,'d8d6cf',12,rad*.22)
   box(0,2.55,0,rad*.56,.65,rad*.56,'8e949a')
   // Stepped shallow paraboloid reflector bowl + feed horn tripod.
   pole(0,3.15,0,rad*.32,.55,'eeede8',20,rad*.72)
   pole(0,3.70,0,rad*.72,.62,'f7f7f4',24,rad)
   pole(0,4.30,0,rad,.08,'ffffff',24,rad*.96)
   for(let k=0;k<3;k++){
    const a=k*tau/3
    beam([Math.cos(a)*rad*.78,4.22,Math.sin(a)*rad*.78],[0,4.3+rad*.68,0],.06,'cfd4d8')
   }
   box(0,4.3+rad*.66,0,.46,.38,.46,'5c646c')
  })
 }
 // Long dark-glass modern agricultural greenhouse SW of the dish compound (step_1612_shot_1).
 at(-128,-282,.08,()=>{
  box(0,.04,0,76,4.4,19.5,'3b464e')
  for(let k=-8;k<=8;k++)slab(k*4.3,4.44,0,3.95,19.2,k%2?'2f3b44':'394852')
  for(let g=-2;g<=2;g++)slab(0,4.47,g*3.8,75.6,.18,'aeb6bc')
 })
}
function farms(){
 section('West · field parcels')
 // Outer agricultural strips beyond z = -450 (keeping the near west belt clean and faithful to satellite).
 const lines=[-455,-525,-615,-710,-795]
 for(let j=0;j<lines.length-1;j++){
  let a=-1040+rand()*31
  while(a<1030){
   const b=a+48+rand()*115
   const z0=lines[j],z1=lines[j+1]
   const c=choose(['9faa73','b5bd88','b0b579','9eac75','acb986','bbc090','9aa874'])
   at((a+b)*.5,(z0+z1)*.5,0,()=>{
    let w=b-a-2.3,d=z0-z1-3
    slab(0,.012,0,w,d,tint(c,.78))
   })
   a=b
  }
  const z=lines[j+1]
  trail([[-1020,z],[-210,z],[1020,z]],3.9,.08,'b8b599')
  for(let x=-865;x<875;x+=18+rand()*11)if(rand()>.32){
   copse(x,z+6+rand()*3,7+rand()*8,.08)
  }
 }
 satelliteStation()
}
function canal(){
 section('West · canal')
 // True NNE-angled 宏丰渠 running directly alongside 宏丰渠东路!
 const axis=[[-1130,-385],[-788,-355],[-520,-282],[-310,-268],[-135,-236],[-45,-222],[45,-214],[130,-208],[295,-190],[580,-196],[1160,-215]]
 ribbon(axis,-18.5,18.5,.036,'8ca06e','lawn')
 ribbon(axis,-10.8,10.8,.089,'687c55','lawn')
 ribbon(axis,-7.6,7.6,.118,'475d4d')
 ribbon(axis,-6.6,6.6,.136,'3f6c72')
 ribbon(axis,-3.5,4.9,.143,'4b787d')
 for(const s of [-1,1]){
  ribbon(axis,s*14.4-1.5,s*14.4+1.5,.107,s===1?'c4beb0':'b4ae9c','pave')
  ribbon(axis,s*7.6-.42,s*7.6+.42,.15,'7c8552','lawn')
 }
 axis.slice(1).forEach((b,i)=>span(axis[i],b,L=>{
  for(let x=-L*.5+3;x<L*.5-4;x+=2+rand()*4){
   slab(x,.173,rand()*9-4.5,1.2+rand()*4,.11+rand()*.38,choose(['71928a','517878','739592','426b6b']))
  }
  for(const s of [-1,1]){
   for(let x=-L*.5+3;x<L*.5-2;x+=4.8+rand()*4.7){
    let h=6+rand()*9,z=s*(9.4+rand()*3.0)
    const [u,v]=to(x,z)
    if(Math.abs(u-116)<6)continue
    if(s===1&&Math.abs(u)<520&&rand()<.38)plant(x,z,h,.15)
    else copse(x,z,h,.15)
   }
  }
 }))
 // Pedestrian landscape footbridge spanning 宏丰渠 West of C2 (step_1612_shot_2).
 span([115,-188],[117,-228],L=>{
  box(0,.22,0,L,.38,4.6,'c8c3b8')
  slab(0,.61,0,L,4.4,'b88b62','pave',3.2)
  for(const s of [-1,1]){
   box(0,1.58,s*2.12,L,.06,.07,'7d8386')
   for(let x=-L/2+.8;x<=L/2-.6;x+=2.2)box(x,.58,s*2.12,.06,1.0,.06,'6c7275')
  }
 })
 // Winding West-bank public greenway trail seen in step_1612_shot_1 & step_1612_shot_2.
 trail([[-520,-302],[-310,-288],[-135,-256],[-45,-242],[45,-233],[130,-226],[295,-208],[580,-214]],3.4,.065)
}

function planting(x,z,w,d,a,count,close=false){
 at(x,z,a,()=>{
  const edge=[]
  for(let j=0;j<18;j++){
   const r=.43+rand()*.09
   edge.push([w*r*Math.cos(tau*j/18),d*r*Math.sin(tau*j/18)])
  }
  poly(edge,.019,choose(grass),'lawn',.1,5.8)
  for(let i=0;i<count;i++){
   const r=.39*Math.sqrt((i+.5)/count),t=2.4*i
   const u=w*r*Math.cos(t),v=d*r*Math.sin(t),h=5.1+rand()*5.9
   if(onPath(...to(u,v)))continue
   if(close)plant(u,v,h,.02,i%6===2)
   else copse(u,v,h,.02)
  }
 })
}
function basketball(x,z,a){
 at(x,z,a,()=>{
  const chalk='e5e8e0'
  slab(0,.03,0,18.4,17.8,'63859a')
  slab(0,.052,-.32,15,14.4,'79a5b7')
  const arc=[]
  for(let j=0;j<=44;j++)arc.push([Math.cos(j*Math.PI/44)*6.74,Math.sin(j*Math.PI/44)*6.74-5.9])
  poly(arc,.064,'486688')
  ribbon(arc,-.048,.048,.082,chalk)
  for(let s of [-1,1]){
   slab(s*7.5,.077,-.32,.09,14.4,chalk)
   slab(0,.077,-.32+s*7.2,15,.09,chalk)
   slab(s*2.45,.074,-4.56,.09,5.86,chalk)
  }
  slab(0,.077,-1.61,4.92,.1,chalk)
  pole(0,.08,-1.61,1.83,.014,chalk,28)
  pole(0,.094,-1.61,1.73,.012,'88b3bd',28)
  box(0,.026,-8.17,.17,3.27,.17,'43676c')
  beam([0,2.38,-8.17],[0,3.4,-6.5],.093,'43676c')
  box(0,2.89,-6.45,1.84,1.09,.065,'dadfe0')
  box(0,3.08,-6.39,.64,.49,.049,'96462c')
  box(0,3.14,-6.35,.54,.37,.031,'f2f2eb')
  for(let j=0;j<14;j++){
   const u=tau*j/14,v=tau*(j+1)/14
   beam([.23*Math.sin(u),3.05,-6.12+.23*Math.cos(u)],[.23*Math.sin(v),3.05,-6.12+.23*Math.cos(v)],.023,'ca5b38')
  }
 })
}
function westGarden(){
 section('West · recreation')
 // 人民群众篮球场: Two side-by-side outdoor basketball half-courts on the NW woodland lawn of Zone D (step_1612_shot_3).
 basketball(-170.42,-174.21,1.33)
 basketball(-191.1,-176.2,1.33+Math.PI)
 trail([[-143,-176],[-157,-166],[-162,-159],[-188,-160],[-218,-172],[-246,-202],[-276,-218]],3.38,.052)
 trail([[-184,-161],[-183,-142],[-171,-123],[-163,-107]],3.74,.053)
 trail([[-185,-189],[-195,-196],[-248,-208],[-278,-218]],2.9,.052)
 for(let i=0;i<3;i++)bench(-165-i*9,-157,.01)
 for(let args of [
  [-179,-194,46,12,.14,9],[-209,-192,11,23,-.52,5],[-232,-184,32,12,.79,4],
  [-202,-156,24,8,.32,4],[-162,-145,12,26,-.21,4],[-386,-222,58,13,.08,9],
  [-450,-196,58,26,.65,12],[-471,-161,21,49,-.2,7],
  [-76,-168,44,15,.16,9],[-4,-166,42,14,-.18,8],[62,-162,48,14,-.12,9],
  [158,-154,52,13,.14,9],[226,-146,54,14,.16,9]
 ])planting(...args,args[0]>-235&&args[0]<-146)
}
function dGarden(){
 section('D · approach')
 // Continue the striped walk to the foot crossing and line the plaza with trees.
 const gate=[[-416,-6],[-453,27],[-462,42]]
 trail(gate,17.6,.079,'ddd9cd')
 for(let t=-4;t<=4;t++)ribbon(gate,t*1.65-.41,t*1.65+.41,.091,t%2?'c0bcae':'9d9b96','pave',5.5)
 for(let i=0;i<6;i++){
  const x=-424-i*6,z=.5+i*5.36
  for(let s of [-1,1])plant(x+s*7.35,z+s*8.05,6.5+rand()*2.8)
 }
 const promenade=[[-370,28],[-323,32],[-261,21],[-221,18],[-176,19],[-175,42]]
 trail(promenade,5.2,.068)
 trail([[-364,28],[-397,21],[-422,20],[-442,18]],3.4,.057)
 trail([[-470,-110],[-482,-73],[-475,-31],[-452,27]],3.64,.06)
 trail([[-212,18],[-211,-4]],4.19,.065)
 trail([[-176,19],[-161,19],[-161,42]],4.2,.067)
 trail([[-321,32],[-321,42]],4.19,.065)
 for(const p of [
  [-183,3,45,26,-.03,8],[-234,3,43,20,-.17,7],[-272,12,27,9,-.16,4],
  [-205,31,42,10,.02,6],[-259,32,53,8,-.07,7],[-405,8,19,12,-.04,4],
  [-400,31,38,10,.04,5],[-470,1,28,11,.77,5],[-461,-43,45,22,.82,8],
  [-480,-85,11,49,-.11,6]
 ])planting(...p,true)
 for(let i=0;i<6;i++)bench(-197-18*i,21.61+Math.max(0,i-3)*1.83,.045)
 // Tree belts in the open strip across the road. Leave the residential drives clear.
 trail([[-462,61],[-453,92],[-412,117],[-401,154],[-373,209],[-358,263],[-365,323]],4.35,.074)
 trail([[-493,162],[-438,168],[-401,154],[-371,148],[-331,128]],3.64,.071)
 trail([[-494,230],[-419,228],[-373,209],[-297,203],[-247,237]],3.4,.071)
 trail([[-284,61],[-245,124],[-214,162],[-177,160],[-124,186]],4.2,.061)
 trail([[-245,124],[-218,99],[-204,63]],3.4,.064)
 for(const p of [
  [-424,84,61,20,.24,11],[-473,125,17,67,.12,10],[-430,143,28,21,.74,7],
  [-366,109,31,73,-.45,15],[-342,175,58,29,.19,10],[-413,196,56,27,-.45,11],
  [-453,210,58,21,.16,10],[-300,228,31,12,.32,8],[-279,160,34,73,-.58,17],
  [-211,134,38,21,.34,9],[-193,85,12,30,.48,6],[-309,80,48,20,.25,10],
  [-165,189,49,15,.06,6],[-477,70,20,8,-.1,4]
 ])planting(...p,false)
}
function outerOrchards(){
 section('West · groves')
 trail([[305,-138],[352,-142],[412,-136],[479,-118],[521,-118]],3.7,.075)
 trail([[487,-67],[474,-98],[479,-118],[495,-138],[494,-148]],3.7,.069)
 trail([[312,-66],[353,-94],[410,-98],[474,-98]],3.7,.068)
 for(const spec of [
  [355,-122,52,16,-.1,9],[428,-122,54,16,.08,10],[503,-126,14,34,.01,4],
  [419,-82,64,14,.03,11],[337,-76,22,13,.01,4],
  [387,0,56,12,.12,9],[488,-31,53,12,.04,10],[496,10,31,21,-.2,8],
  [-626,-217,88,16,.03,10],[-519,308,49,91,-.13,12],[-389,314,58,110,-.13,14],
  [-307,346,47,82,1,13],[-295,454,126,83,1,18],[-427,432,54,84,.1,12],
  [-170,460,87,104,.6,21],[-40,521,122,38,.12,14],[141,530,225,65,.12,23]
 ])planting(...spec)
 // A narrow verge beyond the perimeter road. Access to the residential rows remains open.
 for(let i=0;i<40;i++){
  const z=i*7.5-224
  if(Math.abs(z-52)>11)copse(-521+1.6*rand(),z,6+rand()*4)
 }
 for(let j=0;j<14;j++){
  const z=-148+j*6.7
  for(const s of [-1,1])copse(529+s*12.5,z,7+rand()*5)
 }
}
export function greenbelt(){
 seed=2603
 walks.length=0
 horizon()
 farms()
 canal()
 traffic()
 westGarden()
 dGarden()
 outerOrchards()
}
