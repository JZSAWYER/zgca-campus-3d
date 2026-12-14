import {footprints} from './geometry.js'
import {pole,path,beam,face,at,to,obstacles,section,box,plane,span,slab,poly,block,label,text,rnd,pick,PI} from './geometry.js'
import {tree,shade} from './garden.js'

const cladding=['e5e0d7','ddd7c9','e2ded6','e8e4de']
const clay=['a96f58','b57d66','a46650','ad7860']
const panes=['43535f','435463','4f6671','667981','364855','5b686e','747e82','546975']
const frame='535457',rim='e3ddd1',base='93897c'
function plant(x,z,y,w,d){
 box(x,y,z,w,1.35,d,'b6b5af')
 slab(x,y+1.36,z,w-.39,d-.42,'646564')
 for(let i=0;i<5;i++)slab(x,y+1.38,z+(i-2)*(d-.35)/5,w-.32,.095,'c0bdb6')
}
function roof(w,d,h,near,dark){
 slab(0,h+.012,0,w,d,dark?'65696a':'dedbd6','roof',6)
 for(const s of [-1,1]){
  box(0,h,s*d/2,w+.36,.64,.26,rim)
  box(s*w/2,h,0,.26,.64,d-.21,rim)
  box(s*w*.255,h,-1.52,5.2,2.96,4.42,dark?'a79b8b':'d3cdc0')
  box(s*w*.255,h+2.96,-1.52,5.51,.21,4.71,rim)
  if(near){
   plant(s*w*.255,2.35,h,4.14,1.96)
   plant(s*w*.094,-1.44,h,3.24,2.72)
   box(0,h+.31,s*3.93,w*.88,.32,.41,'aba8a3')
   box(s*w*.42,h,0,.28,1.79,.35,'aba9a7')
   box(s*w*.42,h+1.79,0,.072,3.8,.072,'616164')
  }else box(s*w*.095,h,1.42,3.8,1.24,2.8,'969590')
 }
}
function wall(w,n,near,side,dark){
 const count=side?3:Math.round(w/(near?3.25:3.92)),p=w/count
 const h=n*3.05
 for(let i=0;i<count;i++){
  const x=(i+.5)*p-w/2
  const bay=!side&&(i%5===1||i%5===2), u=bay?p*.88:side?1.18:p*.57
  const z=bay?.41:.06
  if(bay)box(x,.01,.16,p-.016,h-.14,.44,dark?'c59c88':'cec9c2')
  if(!side&&i%5===4)box(x+p*.43,0,.12,p*.134,h+.31,.48,dark?'814f43':'b8b1a6')
  for(let f=0;f<n;f++){
   const y=f*3.05+(bay?.49:.78)
   const v=bay?2.16:1.78
   const c=pick(panes)
   if(near)plane(x,y-.102,z,u+.22,v+.23,frame)
   plane(x,y,z+.035,u,v,c,'solid',undefined,[.69,.75,1.05,1.12])
   if(near||bay)plane(x-.16*u,y,z+.06,.084,v,'bbb9b3')
   if(near){
    plane(x,y-.11,z+.085,u+.28,.115,rim)
    if(rnd()<.17)plane(x+u*.22,y+.03,z+.076,u*.48,v-.09,pick(['bdb6ac','8e9291','abaaa7']))
    if(bay)plane(x,y+.61,z+.098,u,.087,'a5a6a4')
   }
  }
 }
 if(side)return
 for(let i=0;i<=n;i+=near?1:3){
  plane(0,i*3.05,.08,w,.105,dark?'946755':'bcb8ae')
 }
 if(near){
  for(let s of [-1,1]){
   let x=s*w*.24
   plane(x,.19,.59,2.83,2.66,'364653')
   box(x,2.99,1.23,4.64,.24,2.84,'7a7065')
   for(let t of [-1,1])box(x+2*t,.04,2.38,.15,3,.15,'544d45')
  }
 }
}
function residence(x,z,w,d,n,a,brown,near=false){
 at(x,z,a,()=>{
  const h=n*3.05,c=pick(brown?clay:cladding)
  block(0,0,w+.5,d+.86,h+1,0,false)
  slab(0,.025,0,w+6,d+6,'b6b3ab','pave',5)
  shade(0,0,d*1.54,.03,w*1.42)
  box(0,-.076,0,w,h+.076,d,c,'solid',.55)
  box(0,0,0,w+.075,3.18,d+.075,base)
  for(let s of [-1,1]){
   at(0,s*d/2,s>0?0:PI,()=>wall(w,n,near,false,brown))
   at(s*w/2,0,-s*PI/2,()=>wall(d,n,near,true,brown))
   if(near){
    for(let k=0;k<4;k++){
     let X=w*(k/4-.375)+rnd()*2
     tree(X,s*(d*.5+4.9+rnd()*1.3),5.8+rnd()*4,0,k===3?1:0,0)
    }
   }
  }
  box(0,h-.55,0,w+.93,.36,d+1.05,rim)
  roof(w,d,h,near,brown)
 })
}
function streetTree(x,z,h,y,type=0){
 const [u,v]=to(x,z)
 if(u>505&&v>93&&v<136)return
 for(const o of obstacles){
  const dx=u-o.x,dz=v-o.z
  if(Math.abs(dx*o.c+dz*o.s)<o.w+1.9&&Math.abs(dz*o.c-dx*o.s)<o.d+1.9)return
 }
 tree(x,z,h,y,type,0)
}
function drive(a,b,w,y,lined=false){
 span(a,b,L=>{
  slab(0,y-.008,0,L+.3,w+3.35,'d4d1ca','pave',5)
  slab(0,y,0,L+.46,w,'adaaad','road',8)
  if(lined){
   for(let s of [-1,1])slab(0,y+.005,s*(w/2-.36),L,.12,'e5e1d7')
   for(let x=3;x<L-2;x+=7)slab(x-L/2,y+.009,0,3,.15,'f1dfa9')
   for(let x=9;x<L-9;x+=13)for(let s of [-1,1])streetTree(x-L/2,s*(w*.5+3.4),6+rnd()*4.7,0)
  }
 })
}
function grove(x,z,w,d,a,n){
 at(x,z,a,()=>{
  const edge=[]
  for(let i=0;i<18;i++){
   const t=i*PI/9,r=.88+rnd()*.12
   edge.push([w*.5*r*Math.cos(t),d*.5*r*Math.sin(t)])
  }
  poly(edge,.23,'9ea87d','lawn',0,6)
  poly(edge,.22,'bdb7aa','solid',.21)
  for(let i=0;i<n;i++){
   const t=i*2.4,r=.4*Math.sqrt((i+.3)/n)
   streetTree(w*r*Math.cos(t),d*r*Math.sin(t),4.5+rnd()*5.5,.23,i%4===2?1:0)
  }
 })
}
function homes(){
 section('East · apartments')
 // Front row, narrower blocks around the residential courtyards.
 for(const [x,z,w,d,n,a,b] of [
  [-90,87,38,15,12,-.57,0],[-40,86,34,15,11,.59,1],[22,92,49,16,12,.67,1],
  [88,87,44,16,11,-.55,0],[-58,127,43,17,12,-.59,0],[-88,172,42,16,10,-.59,1],
  [2,155,51,15,11,.66,1],[-22,186,48,15,10,.66,0],[49,197,39,16,8,-.87,0],
  [155,177,64,16,9,1.03,1],[123,205,66,15,9,1.03,1],[99,237,66,15,9,1.03,1]
 ])residence(x,z,w,d,n,a,b,true)
 section('East · terraces')
 for(const [x,z,w,d,n,a,b] of [
  [188,163,53,18,16,1.03,0],[217,225,46,17,14,1.03,0],[238,270,36,18,14,1.03,0],
  [166,257,49,17,15,1.03,0],[132,305,44,18,14,1.03,0],[82,273,57,16,10,1.03,1],
  [28,282,75,17,14,1,0],[65,347,51,17,13,1,0],[-22,306,69,17,14,1,0],
  [-66,333,66,17,14,1,1],[-110,357,73,17,14,1,0],[-157,374,67,17,13,1,0],
  [-145,259,63,16,12,1,1],[-188,281,61,16,12,1,0],[-229,301,59,16,12,1,1],
  [198,334,59,19,12,1.04,0],[146,369,60,19,11,1.04,0],[96,401,59,19,12,1.04,0]
 ])residence(x,z,w,d,n,a,b)
 drive([-132,59],[-115,207],10,.044,true)
 drive([-115,207],[-248,243],12,.045,true)
 drive([-248,243],[-364,61],12,.046,true)
 const route=[[-115,207],[-76,227],[-28,228],[13,221],[36,158],[102,112],[144,60]]
 for(let i=1;i<route.length;i++)drive(route[i-1],route[i],9,.037+i*.001,true)
 drive([-124,138],[-96,110],6,.033)
 drive([-96,110],[-71,112],6,.034)
 section('South · apartments')
 for(let row=0;row<3;row++)for(let i=0;i<4;i++){
  residence(-572-row*42+i*3,-172+i*74+row*12,57,16,12+row,1.51,row===2)
 }
}
// Joy City's two gables face the park. The shopping streets open toward
// the campus, between two independent glazed pavilions.
const gold='c1965c', brass='8f6b44', lightGold='f1cd93', basalt='3a3533', joint='242f34'
const cinnabar='9f5142',ashlar='d1c3b2'
function joy(x,y,z,w){
 label(x,y,z,w,w*.365,(ctx,W,H)=>{
  const fold=(xy,c)=>{
   ctx.fillStyle=c;ctx.beginPath()
   xy.forEach(([u,v],i)=>i?ctx.lineTo(u*W,v*H):ctx.moveTo(u*W,v*H));ctx.closePath();ctx.fill()
  }
  ctx.shadowColor='#1d2124';ctx.shadowOffsetX=6;ctx.shadowOffsetY=7;ctx.shadowBlur=9
  fold([[.04,.68],[.173,.041],[.32,.882],[.179,.55],[.144,.926]],'#ffcb08')
  fold([[.02,.45],[.305,.035],[.322,.372]],'#ee204b')
  ctx.transform(1,0,-.18,1,33,0)
  text(ctx,'大悦城',W*.685,H*.44,H*.46,'#fffaf1','"PingFang SC",sans-serif',800,W*.59)
  text(ctx,'JOY CITY',W*.754,H*.765,H*.201,'#fffaf1','Arial',900,W*.44)
 },768,280)
}
function glazing(w,b,h,z,pitch=1.84,col='405869'){
 plane(0,b,z,w,h,col,'glass')
 const n=Math.ceil(w/pitch)
 for(let i=0;i<=n;i++)plane(w*(i/n-.5),b,z+.034,.083,h,joint)
 for(let y=b+3.15;y<b+h-.25;y+=3.15)plane(0,y,z+.035,w,.09,joint)
}
function shops(w){
 glazing(w,.08,6.44,.084,1.63)
 box(0,.02,.07,w,.18,.34,'65605b')
 box(0,6.21,.4,w,.53,1.48,basalt)
 plane(0,6.27,1.15,w,.053,'ffe4af','lit')
 for(let x=-w/2+5;x<w/2;x+=8.7){
  box(x,.02,.16,.26,6.18,.36,'5e5c58')
  plane(x-2.5,.27,.134,2.36,3.31,'3b5262','glass')
  plane(x-2.5,.18,.158,.095,3.38,'b9af9f')
  plane(x-2.5,3.54,.16,2.38,.09,basalt)
  for(let s of [-1,1])box(x-2.5+.155*s,.74,.24,.04,1.59,.053,'ddc49e')
 }
}
function vestibule(w){
 box(0,0,.46,w+.3,4.45,.85,'403938')
 for(let j=-2;j<=2;j++){
  let x=w*j*.2
  plane(x,.1,.91,w*.197,3.86,'345369','glass')
  for(const s of [-1,1]){
   box(x+s*w*.097,.1,.965,.063,4.12,.13,'a58869')
   box(x+s*.12,.81,1.102,.053,1.75,.069,'dfd0ba')
  }
  plane(x,2.97,.95,w*.197,.084,'eecc8f','lit')
  plane(x,.164,.951,.056,2.81,basalt)
  for(let k=0;k<3;k++)box(x,4.208,1.25+.62*k,.13,.059,.13,'ffdc9a','lit')
 }
 box(0,4.24,1.49,w+.91,.28,3.21,brass)
 plane(0,4.35,3.109,w+.83,.048,lightGold,'lit')
 slab(0,.056,2.71,w+.33,3.36,'4e4846')
}
function entrance(w){
 glazing(w,0,29.4,.11,2.35,'4f6778')
 for(const y of [11.85,18.34,23.1])box(0,y,.31,w,.38,.74,'5d6367')
 box(0,17.85,.21,w,3.8,.53,'282e31')
 for(const s of [-1,1])box(s*w*.27,17.8,.35,.61,3.92,.87,ashlar)
 box(0,11.58,1.05,w,.38,2.23,'8c8276')
 for(let i=-14;i<=14;i++)box(i*w/29,11.37,1.02,.094,.32,2.1,'787875')
 box(-w*.285,.04,.54,w*.348,11.54,.49,'774438')
 for(let i=-4;i<=4;i++)plane(-w*.285+i*w*.034,.09,.797,.041,11.44,'54332d')
 label(-w*.273,4.12,.846,10.5,1.34,(c,W,H)=>text(c,'URBAN  REVIVO',W/2,H/2,H*.65,'#fff2c7','Arial',500,W*.98),512,64)
 label(w*.317,4.7,.85,5.05,4.86,(c,W,H)=>{
  c.fillStyle='#bd252b';c.fillRect(0,0,W,H)
  for(let i=0;i<2;i++)text(c,['U N I','Q L O'][i],W/2,H*(.29+i*.454),H*.405,'#fff','Arial',800,W*.84)
 },256,256)
 vestibule(8.71)
 for(let i=-7;i<=7;i++)box(i*2.4,22.17,.16,.058,7.15,.13,'4d5a60')
 joy(0,23.12,.9,15.74)
}
function gable(w,open){
 const r=w/2-1.2,Y=28.2,peak=33.3
 glazing(w,6.71,Y-6.71,.2,2.21,'283b50')
 face([[-w/2,Y,.2],[w/2,Y,.2],[0,peak,.2]],'283c4e','glass')
 box(0,9.91,.68,w,1.06,3.62,brass)
 const rw=r-2.1
 for(let s of [-1,1]){
  box(s*rw,10.98,.94,1.07,17.45,2.94,basalt)
  beam([s*(rw+.53),28.14,1.7],[0,32.44,1.7],.77,basalt)
  beam([s*(rw+.27),27.63,2.24],[0,31.91,2.24],.085,lightGold,'lit')
 }
 for(let i=-9;i<=9;i++){
  const x=i*(rw-.7)/9,y=31.86-4.38*Math.abs(i/9)
  box(x,11.01,.42,.106,y-11.01,.34,'333637')
 }
 for(const y of [11,17.34,23.7]){
  if(open){
   box(0,y,.89,2*rw,.5,2.67,basalt)
   plane(0,y+.47,2.18,2*rw,1.21,'bdc9d4','rail')
   box(0,y+1.65,2.2,2*rw,.069,.12,'cfc8bb')
   for(let x=-rw;x<rw;x+=1.88)plane(x,y+.43,2.208,.065,1.22,frame)
  }
  plane(0,y+.12,.26,2*rw,.11,'f4bf76','lit')
  for(let k=-8;k<=8;k++){
   const x=k*2.08
   if(Math.sin(k*12+y)<.15)continue
   plane(x,y+1.17,.31,1.71,.16,'e8c59b','lit')
  }
 }
 // The roof ribs wrap back onto the outer sides as a deep brise-soleil.
 const length=51
 for(let j=0;j<=22;j++){
  const t=j/22,z=4.3-t*length
  for(const s of [-1,1]){
   const x=s*(r+1.62)
   const start=[x,29.4,z],end=[0,35,z]
   beam(start,end,.299,gold)
   beam([x,28.95,z],[0,34.55,z],.094,brass)
   box(x,10.95,z,.49,18.58,.38,gold)
   if(j===0){
    box(x,10.95,z+.21,.12,18.48,.08,lightGold,'lit')
    beam([x,29.37,z+.26],[0,34.97,z+.26],.057,'f3c470','lit')
   }
  }
 }
 for(let s of [-1,1]){
  for(let i=0;i<=12;i++)box(s*i*(r+1)/12,35.07-i*.467,4.3-length/2,.129,.129,length,'bd985b')
  const a=[0,34.13,1],b=[s*(r+1.2),28.61,1],c=[b[0],b[1],-46],d=[0,34.13,-46]
  face(s>0?[a,b,c,d]:[b,a,d,c],'705e49')
  box(s*(r+1.43),10.14,-21.22,.89,.83,51.6,brass)
 }
}
function sandstone(w,y,h,z){
 plane(0,y,z,w,h,ashlar)
 for(let i=1;i<h/1.29;i++)plane(0,y+i*1.29,z+.038,w,.036,'8d847b')
 for(let i=-w/2+2.6;i<w/2;i+=2.6)plane(i,y,z+.037,.025,h,'aca094')
}
function ribs(w,h,baseY,z){
 plane(0,baseY,z,w,h,'683933')
 const count=Math.floor(w/.413)
 for(let i=0;i<count;i++){
  const x=w*((i+.5)/count-.5)
  const c=[cinnabar,'a65e49','8b453a','ac6552','9a5343'][i%5]
  plane(x,baseY,z+.054,w/count-.053,h,c)
  if(i%3===1){
   box(x,baseY,z+.178,.096,h,.326,c)
   if(i%9===4)plane(x,baseY+((i*7.3)%1)*(h-2.8),z+.35,.109,2.77,'f1c385','lit')
  }
 }
}
function mediaWall(w){
 glazing(w,6.55,9.63,.11,2.54)
 box(w*.207,10.3,.65,w*.586,19.75,1.36,ashlar)
 at(w*.214,1.37,0,()=>sandstone(w*.57,10.41,19.51,.02))
 joy(w*.355,22.52,1.67,13.17)
 box(-w*.157,15.35,1.3,w*.687,15.24,3.02,basalt)
 at(0,2.86,0,()=>ribs(w*.367,13.15,17.42,0))
 box(-w*.157,15.69,2.76,w*.687,1.75,.63,cinnabar)
 plane(-w*.157,15.84,3.09,w*.687,.089,'fde3a8','lit')
 // An original abstract mountain panorama for the two outdoor displays.
 label(-w*.34,17.44,2.89,w*.321,13.116,(c,W,H)=>{
  const grad=c.createLinearGradient(0,0,W,H)
  grad.addColorStop(0,'#062046');grad.addColorStop(.58,'#345f93');grad.addColorStop(1,'#ff7c55')
  c.fillStyle=grad;c.fillRect(0,0,W,H)
  c.fillStyle='#fbc774';c.beginPath();c.arc(W*.7,H*.405,H*.21,0,2*PI);c.fill()
  for(let i=0;i<5;i++){
   c.beginPath();c.moveTo(0,H)
   for(let j=0;j<=100;j++){
    const t=j/100
    c.lineTo(W*t,H*(.42+i*.116+.135*Math.sin(5*t+i*.6)+.053*Math.sin(t*15+i)+.014*Math.sin(t*75+i)))
   }
   c.lineTo(W,H);c.closePath();c.fillStyle=['#efe3c4','#e88257','#ad4347','#591f40','#142847'][i];c.fill()
  }
  text(c,'海 淀 大 悦 城',W*.284,H*.216,H*.092,'#fff')
  text(c,'H A I D I A N   J O Y   C I T Y',W*.28,H*.316,H*.026,'#fff')
 },768,458)
 label(-w*.32,8.54,.19,10.4,2.34,(c,W,H)=>text(c,'M O N A',W/2,H/2,H*.7,'#fff'),512,112)
 box(0,9.8,1.84,12.43,.61,5.4,'a8906a')
 for(let k=-5;k<=5;k++)box(k*1.09,9.54,1.85,.118,.37,5.1,lightGold)
 vestibule(8.22)
 box(0,4.52,.66,10.04,2.78,.88,'574d44')
 joy(0,4.86,1.16,5.92)
 for(let s of [-1,1])box(s*5.22,.04,.31,.85,9.9,1.59,brass)
}
function mallWall(w,i){
 plane(0,-.09,0,w,28.89,'c0b9aa')
 block(0,-.25,w,.57,29.25,0,false)
 if(i===3){entrance(w);return}
 shops(w)
 if(i===2||i===4){gable(w,i===2);return}
 if(i===7||i===13){mediaWall(w);return}
 if(i===1||i===5){
  glazing(w,6.5,22.3,.13,2.1)
  const s=i===1?-1:1
  const a=[s*w/2,6.59,.32],b=[-s*w/2,6.59,.32],c=[s*(w/2-24),28.8,.32],d=[s*w/2,28.8,.32]
  face(s>0?[b,a,d,c]:[a,b,c,d],ashlar)
  for(let j=0;j<17;j++){
   let h=j*1.29,L=w-(w-24)*h/22.21
   plane(s*(w-L)/2,6.7+h,.36,L,.052,base)
  }
  return
 }
 if(i===0||i===6){
  sandstone(w,6.72,22.1,.12)
  for(let j=0;j<2;j++){
   const y=14.2+j*7.55
   plane(0,y,.19,w*.54,1.5,frame)
   for(let k=-4;k<5;k++)plane(w*.058*k,y,.215,.08,1.51,rim)
  }
 }else{
  glazing(w,6.62,10.23,.129)
  box(0,10.87,.37,w,.65,1.51,'50483e')
  ribs(w,12.9,16.71,.39)
  box(0,15.94,.92,w,.81,2.37,'834035')
  plane(0,15.97,2.116,w,.11,lightGold,'lit')
  if(w>50)joy((i===8?1:-1)*w*.32,21.1,.92,16.25)
 }
 box(0,28.68,.14,w,.53,.49,'b6afa5')
}
function pavilion(x,z,angle,cafe){
 at(x,z,angle,()=>{
  const w=23,d=22,r=3.42
  const pts=[]
  for(let i=0;i<4;i++)for(let j=0;j<=5;j++){
   const a=(i+j/5)*PI/2
   pts.push([(i===0||i===3?1:-1)*(w/2-r)+Math.cos(a)*r,(i<2?1:-1)*(d/2-r)+Math.sin(a)*r])
  }
  block(0,0,w,d,12.3,0,false)
  poly(pts,12.5,'d4d2c9','roof',0,5)
  const offset=m=>pts.map(([u,v])=>[u*m,v*m])
  for(const [h,scale] of [[5.71,1.114],[12.62,1.042]])poly(offset(scale),h,'d1cfc3','solid',.28)
  for(let i=0;i<pts.length;i++){
   span(pts[(i+1)%pts.length],pts[i],L=>{
    glazing(L,.01,12.34,.11,1.79,'364e50')
    plane(0,.16,.148,L,.22,joint)
    plane(0,5.02,.162,L,.38,'615b53')
    if(L>5){
     for(let s of [-1,1])box(s*6,.05,.18,.23,12,.39,'c5b7a0')
     if(cafe){
      for(const [X,Y,R] of [[-4.6,8.02,2.05],[4.3,9.75,1.53]]){
       for(let q=0;q<18;q++){
        const p=a=>[X+Math.cos(a*PI/9)*R,Y+Math.sin(a*PI/9)*R,.32]
        beam(p(q),p(q+1),.102,'e7be57')
       }
      }
     }
    }
   })
  }
  if(cafe){
   label(0,9.97,d/2+.53,3.64,3.41,(c,W,H)=>{
    c.lineWidth=W*.082;c.strokeStyle='#ffcd05';c.beginPath();c.moveTo(W*.09,H*.91)
    c.bezierCurveTo(W*.1,-H*.25,W*.47,-H*.25,W*.5,H*.81)
    c.bezierCurveTo(W*.53,-H*.25,W*.9,-H*.25,W*.91,H*.91);c.stroke()
   },256,256)
   label(0,3.82,d/2+.52,9.57,1.42,(c,W,H)=>text(c,'McDonald’s',W/2,H/2,H*.88,'#fff'),512,96)
  }
  plant(-2,0,12.52,7.1,4.2);box(4,12.52,-4,4.31,2.3,4.52,'bbbbaf')
 })
}
function terrace(a,b,access=[]){
 span(a,b,w=>{
  box(0,5.16,0,w+.18,.52,5.86,'c8b9a5')
  slab(0,5.691,0,w,5.82,'e9e4db','pave',4.5)
  path(0,0,w,5.87,5.69)
  for(let s of [-1,1]){
   box(0,5.27,s*2.94,w,.104,.1,lightGold,'lit')
   const gap=access.filter(v=>v[0]===s).map(v=>v[1]*w)
   const n=Math.ceil(w/1.68),d=w/n
   for(let i=0;i<n;i++){
    const x=(i+.5)*d
    if(gap.some(u=>Math.abs(u-x)<3.42))continue
    box(x-w*.5,5.68,s*2.81,d,1.18,.024,'a5bfcc','rail')
    box(x-w*.5,6.86,s*2.81,d,.078,.084,'98744d')
    box(i*d-w*.5,5.68,s*2.81,.063,1.19,.062,frame)
   }
  }
  if(w>12)for(let s of [-1,1]){
   pole(s*w*.273,.02,0,.33,5.16,'a59789',10)
   for(let j=0;j<6;j++){
    const t=j*PI/3
    beam([s*w*.273,2.65,0],[s*w*.273+2.52*Math.cos(t),5.16,2.52*Math.sin(t)],.18,brass)
   }
  }
 })
}
function plaza(){
 pavilion(275,97,1.79,true)
 pavilion(284,150,1.7,false)
 terrace([242,117],[312,111],[[-1,.596],[1,1]])
 terrace([312,111],[328,104])
 terrace([312,111],[302,144],[[1,0],[-1,1],[1,1]])
 terrace([302,144],[323,158])
 terrace([284,113],[284,108])
 terrace([302,144],[294,147])
 for(const [x,z] of [[249,138],[265,132],[277,122],[306,159],[317,151],[331,124]]){
  pole(x,.03,z,2.28,.39,'c4b9a5',18)
  pole(x,.419,z,2.19,.073,'935d3d',18)
  pole(x,.494,z,1.65,.032,'81a553',18)
  streetTree(x,z,5.46,.51)
 }
 for(let s of [-1,1])at(491,117+s*30,.06,()=>{
  for(let i=0;i<4;i++){
   const x=i*3.24
   box(x,.027,0,2.95,.26,1.1,'a99981')
   box(x,.29,0,2.94,.18,1.04,'b87c49')
   for(let k=-2;k<=2;k++)slab(x,.48,k*.187,2.92,.026,'835633')
  }
 })
 span([228,118.2],[242,117],L=>{
  path(0,0,L,5.8,.04,5.69)
  for(let i=0;i<35;i++)box(-L/2+(i+.5)*L/35,.03,0,L/35+.01,.162*(i+1),5.82,'cfcbc4')
  for(let s of [-1,1]){
   beam([-L/2,1.04,s*2.87],[L/2,6.81,s*2.87],.07,brass)
   for(let i=0;i<10;i++)pole(-L/2+i*L/10,.06+.566*i,s*2.87,.056,1.01,'837664',5)
  }
 })
 for(let [x,z,a] of [[291,31,2.174],[319,217,.64],[459,117,-1.633]]){
  at(x,z,a,()=>{
   for(let k=0;k<5;k++)slab(0,.036,9.3+k*4.2,42,.106,'a6a29b')
   for(let j=0;j<11;j++)slab(j*3.24-16.2,.035,17,.13,28.7,'b0aaa0')
   for(const r of [5.7,6.32,9.88])for(let k=0;k<56;k++){
    const arc=(i,d)=>[Math.cos(i*PI/28)*d,.041,18+Math.sin(i*PI/28)*d]
    face([arc(k,r),arc(k+1,r),arc(k+1,r+.134),arc(k,r+.134)],'877b68')
   }
   for(let s of [-1,1]){
    for(let i=0;i<4;i++)slab(s*(8+i*3.12),.034,17,.18,28,'aa9e8f')
    for(let j=0;j<2;j++){
     const X=s*(21.4+j*4.2),Z=13+j*14.5
     pole(X,.029,Z,3.54,.45,'b6a995',24)
     pole(X,.48,Z,3.21,.065,'699148',24)
     for(let k=0;k<26;k++){
      const t=k*PI/13
      if(Math.sin(t)*s>.5)continue
      at(X+3.49*Math.cos(t),Z+3.49*Math.sin(t),t-PI/2,()=>{
       box(0,.476,0,.79,.073,.57,'a36e47')
       box(0,.254,.057,.74,.046,.072,'ffe4a3','lit')
      })
     }
     tree(X,Z,6.22+j*1.47,.55,0,0)
     pole(X-s*4.1,.023,Z,.089,5.16,frame,7)
     pole(X-s*4.1,5.18,Z,.54,.16,'f9d7a9',12,.69,'lit')
     pole(X-s*4.1,5.34,Z,.72,.084,frame,12)
    }
    for(let i=1;i<=8;i++){
     pole(s*i*1.86,.029,9,.104,.74,'706b68',8)
     pole(s*i*1.86,.653,9,.107,.066,'d9cdb2',8)
    }
   }
  })
 }
}
function mall(){
 section('North · Joy City')
 const shape=[[309,3],[374,57],[453.5,51.4],[456.6,97.6],[459.2,137.1],[462.5,186.7],[379,190],[343,238],[293,200],[340.7,135.8],[359.1,132.2],[357.5,116.1],[337.4,113],[270.2,60]]
 poly([[281,-22],[474,15],[521,43],[525,202],[342,260],[230,144],[220,35]],.021,'e6dfd1','pave',0,6)
 footprints.push(shape)
 poly(shape,28.8,'dfdcd7','roof',0,8)
 for(let i=0;i<shape.length;i++)span(shape[(i+1)%shape.length],shape[i],w=>mallWall(w,i))
 plaza()
 for(const [x,z,a,L,D] of [[331,64,.68,75,34],[415,121,1.504,80,53],[341,180,-.95,57,35]]){
  at(x,z,a,()=>{
   box(0,28.82,0,L-6,1.73,D-7,'d0cbc2')
   box(0,30.55,0,L*.37,1.62,D*.43,'6e7e88','glass')
   for(let i=-5;i<=5;i++)box(i*L*.037,32.17,0,.19,.11,D*.43,'e6e4dd')
   for(const s of [-1,1]){
    for(let i=0;i<5;i++)plant((i-2)*L*.154,s*(D/2-5.7),30.55,5.7,3.03)
    box(s*L*.32,30.55,0,L*.14,3.82,D*.34,'bdbcb7')
    box(s*L*.32,34.37,0,L*.15,.27,D*.35,'e3e1de')
   }
  })
 }
 drive([271,-54],[528,-58],16,.045,true)
 drive([529,-57],[535,235],17,.043,true)
 drive([534,235],[354,273],15,.044,true)
 drive([354,273],[298,253],13,.045,true)
 drive([298,253],[220,159],13,.044,true)
 drive([220,159],[164,50],13,.045,true)
 for(const row of [[265,12,27,12,-.94,6],[247,68,30,12,1,6],[249,96,23,8,1,5],[312,129,18,8,-.6,5],
 [436,22,52,18,.07,7],[487,63,72,15,1.49,11],[496,179,66,18,1.51,8],[398,222,58,15,-.23,8]])grove(...row)
 section('East · gardens')
 for(const row of [[-118,86,24,13,1.55,7],[-79,141,18,9,-.64,5],[-51,152,20,8,.79,6],[-30,116,21,12,.71,6],
 [12,126,34,11,.66,8],[49,89,29,12,-1.43,8],[78,132,20,10,1.07,5],[107,148,59,16,1.03,10],
 [-167,145,72,22,1.44,10],[-284,102,68,22,1.02,9],[-230,191,53,18,-.29,7]])grove(...row)
}
export function surround(){
 homes()
 mall()
}
