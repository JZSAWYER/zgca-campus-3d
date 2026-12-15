import {groundPlate} from './geometry.js'
import {courtVoid} from './lowerCourt.js'
import {northVoid} from './lowerNorth.js'
import {dSunkenLoops} from './dzone.js'
import {greenbelt} from './greenbelt.js'
import {surround} from './surround.js'
import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,rnd,tint,pick,PI,tau,path,mats,model} from './geometry.js'
import {bed,hedge,shrub,tree,shade,lamp,bench} from './garden.js'
function avenue(a,b,w=22,y=.041,median=true){
 span(a,b,L=>{
  slab(0,y,0,L,w,'aeaeb0','road',8)
  for(let s of [-1,1]){
   slab(0,y+.008,s*(w/2-.44),L,.13,'fff9df')
   for(let j=0;j<L-4;j+=6)slab(j-L/2+2,y+.006,s*w*.256,2.5,.126,'fffbe5')
   for(let j=5;j<L-4;j+=12){
    let x=j-L/2
    const X=a[0]+(b[0]-a[0])*j/L
    if(j<15||j>L-15||(a[1]===-245&&[-501,-135,294].some(t=>Math.abs(X-t)<15))||(a[1]===51&&[-501,-462,-364,-175,-135,15,144].some(t=>Math.abs(X-t)<12)))continue
    tree(x,s*(w/2+3),6.3+rnd()*4.2,0,0,0)
    if(j%36===5)lamp(x+4.5,s*(w/2+1),0,7.68)
   }
  }
  slab(0,y+.011,0,L,.19,'e8c36f')
  if(median)slab(0,y+.016,0,L,1.45,'8b9a5d','lawn',4)
 })
}
function vehicle(x,z,theta,c){
 at(x,z,theta,()=>{
  shade(0,0,3.32,.05,6.21)
  box(0,.32,0,4.52,.63,1.82,c)
  box(-.13,.95,0,2.66,.53,1.64,'354451','glass')
  box(-.14,1.46,0,2.76,.08,1.72,c)
  for(let s of [-1,1]){
   box(-.27,.93,.84*s,.14,.57,.07,'45474a')
   for(let t of [-1,1]){
    box(2.269*t,.68,.63*s,.04,.18,.47,t===1?'fff5da':'b45247')
    box(1.53*t,.109,.846*s,.64,.52,.26,'303335')
    box(1.53*t,.21,.987*s,.38,.31,.02,'aeada6')
    box(-.14+1.3*t,.97,.83*s,.09,.54,.08,c)
   }
  }
 })
}
function skyline(){
 for(let j=0;j<3;j++){
  let D=903+j*123
  const point=i=>{
   let a=i*.008
   return [Math.cos(a)*D,5+(Math.cos(a+1.41)*.45+.6)*(34+11*j+11*Math.sin(a*14+j*41)+6*Math.cos(a*39+j)+rnd()*4.5+Math.sin(a*5)*15),Math.sin(a)*D]
  }
  let p=point(0)
  for(let i=1;i<788;i++){
   let q=point(i)
   face([[p[0],-12,p[2]],[q[0],-12,q[2]],q,p],['7495a2','7092a6','6483a1'][j],'hill',undefined,[0,.68,.4])
   p=q
  }
 }
}
export function district(){
 section('Edges')
 // Keep a continuous ground plane outside the lower courtyard.
 groundPlate(0,-7.5,1600,1453,-.012,'8ea86d','lawn',9,[
  courtVoid,northVoid,...dSunkenLoops
 ])
 // Zone C East, West & South lush park substrates seated cleanly below coreOuter (.004) with zero gaps.
 slab(15,-.003,-154,285,84,'8ea86d','lawn',8)
 slab(-38,-.002,28,116,26,'8fa96c','lawn',7)
 slab(198,-.002,-6,140,115,'8ca86b','lawn',8)
 slab(-114,-.004,-42,92,188,'8ea86d','lawn',8)

 // 1. Zone C South-East roadside layered greenbelt along 大牛房二环路 (in front of C9 & C5).
 for(const [gx,gw] of [[-48.5,59],[36,20]]){
  slab(gx,.021,27.5,gw,17.5,'7d9b58','lawn',6)
  slab(gx,.028,24.2,gw-2,2.4,'dcd8cf','pave',4.5)
  hedge(gx,19.4,gw-3,.85,.03,.48,'678842')
  hedge(gx,34.8,gw-3,.95,.03,.52,'5e7f3c')
 }
 for(let i=-5;i<=5;i++){
  for(let z of [21.5,31.5,58]){
   let x=i*16+2
   if(z<40&&(x>-15&&x<26))continue
   tree(x,z,6.8+rnd()*3.6,.025,i%3===0?1:0,0)
   tree(x-6,z+3.2,6.0+rnd()*3.4,.025,0,0)
  }
 }

 // 2. Zone C Central-East C4 (抱朴诚之茶舍) geometric chevron/striped park plaza (step_1629_shot_1).
 at(84,30,.248,()=>{
  slab(0,.017,0,66,24,'779652','lawn',6)
  for(let k=-6;k<=6;k++){
   const z=k*1.75
   slab(0,.021,z,62-Math.abs(k)*1.8,.86,k%2===0?'e5e1d8':'cac5ba','pave',4.2)
  }
  for(const x of [-24,-12,14,25])tree(x,8.6,5.8+rnd()*2.2,.025,0,1)
 })

 // 3. Zone C North-East Linear Greenbelt Park (East of C3 & C1 toward 海淀大悦城, step_1629_shot_2):
 //    Two circular stone-rimmed open lawn clearings + curving dark-granite footpaths + woodland trees
 //    placed cleanly East of C3 ([192.3,-3.6]->[163.6,32.5]) and C1 ([248.6,-70.2]->[212,-25.2]).
 for(const [cx,cz,r] of [[206,-9,8.4],[234,-39,7.8]]){
  at(cx,cz,0,()=>{
   pole(0,.02,0,r+1.65,.018,'6b6a66',48)
   pole(0,.024,0,r+.38,.018,'dcd7cd',48)
   pole(0,.028,0,r,.018,'7ea255',48,r,'lawn')
   for(let j=0;j<10;j++){
    const a=j*tau/10
    if(Math.sin(a)>.15&&Math.sin(a)<.88)continue
    const tr=r+2.8+(j%2)*1.5
    tree(Math.cos(a)*tr,Math.sin(a)*tr,6.0+rnd()*3.0,.025,j%4===0?1:0,0)
   }
   for(const a of [-.7,.9])at(Math.cos(a)*(r+.85),Math.sin(a)*(r+.85),a+PI/2,()=>bench(0,0,.03))
  })
 }
 const nePath1=[[166,38],[184,20],[194,8],[206,-9],[220,-24],[234,-39],[252,-60],[261,-96]]
 const nePath2=[[174,34],[198,14],[216,-4],[242,-32],[258,-52]]
 for(const pts of [nePath1,nePath2]){
  for(let i=1;i<pts.length;i++)span(pts[i-1],pts[i],w=>{
   slab(0,.032,0,w+.35,2.5,'6f6e6b','pave',3.8)
   for(const s of [-1,1])slab(0,.033,s*1.18,w+.2,.13,'b9b5ac')
  })
 }
 for(const [tx,tz] of [[176,30],[186,24],[198,2],[216,-18],[226,-28],[244,-48],[252,-72],[256,-84],[182,36],[204,10]]){
  tree(tx,tz,6.2+rnd()*3.4,.025,tx%2===0?1:0,0)
 }

 // 4. Zone C West Woodland Circular Garden Plaza immediately West of the C2–C7 T-junction (step_2092_shot_1 & step_2084_shot_1).
 at(62.5,-144.5,0,()=>{
  pole(0,.022,0,8.8,.018,'d4cfc6',48,8.8,'pave')
  pole(0,.026,0,5.2,.022,'9a968e',48)
  pole(0,.03,0,4.5,.14,'8e5236',40)
  pole(0,.035,0,4.25,.15,'678843',40,4.25,'lawn')
  tree(0,0,7.2,.18,1,0)
  for(let j=0;j<8;j++){
   const a=j*tau/8
   shrub(Math.cos(a)*2.7,Math.sin(a)*2.7,1.15,.18,j%2?'7fa046':'62823a')
  }
  block(0,0,5.2,5.2,1.2,0,false)
 })
 // Winding stone woodland paths through Zone C West park belt (connecting C8, C7, C2–C7 T-junction circular plaza & mini pitch).
 for(const pts of [
  [[13,-114],[26,-129],[45,-136],[62.5,-144.5],[59.5,-132.2]],
  [[62.5,-144.5],[40,-152],[4,-158],[-22,-156]],
  [[-47.5,-107.3],[-58,-124],[-64,-143],[-58,-168],[-42,-178]],
  [[62.5,-144.5],[74,-156],[94,-163],[115,-168]]
 ]){
  for(let i=1;i<pts.length;i++)span(pts[i-1],pts[i],w=>{
   slab(0,.031,0,w+.3,2.7,'cfc9be','pave',4.0)
  })
 }

 for(let i=0;i<12;i++){
  let x=-109+rnd()*6,z=-117+i*11
  if(Math.abs(z+55)<7)continue
  tree(x,z,7+rnd()*3,.02,0,0)
  tree(-101+rnd()*4,z+4,6+rnd()*3,.02,0,0)
 }
 // Symmetric non-overlapping beds flanking the z = -55 South entrance promenade between C8 and C9.
 for(let [x,z,w,d] of [[-39,-111,64,6],[-68,-64.5,15,6.2],[-68,-45.5,15,6.2],[54,-92,7.5,16],[-59,-33,5,8],[37,26,14,4],[51,-48,18,4]]){
  bed(x,z,w,d)
  for(let i=0;i<Math.max(2,Math.round(Math.max(w,d)/5.8));i++)tree(x+(rnd()-.5)*w*.93,z+(rnd()-.5)*d*.92,5.52+rnd()*3,.17)
 }
 for(let i=0;i<11;i++)if(i!==7)tree(-60+i*11,36+rnd()*7,6+rnd()*5,0,0,0)
 for(let j of [-1,1])for(let i=0;i<3;i++){
  at(j*11,-21-i*6,0,()=>{
   bench(-4*j,0);shrub(-4*j,1.58,1.36,0)
  })
 }
 for(let i=1;i<6;i++)if(i!==2)tree(88+i*1.4,-84+i*14,7.86,0,0,0)
 for(let x of [-67,65])for(let i=0;i<5;i++)lamp(x,-85+i*17)
 for(let x of [-16.1,16.1]){
  bed(x,20.4,1.35,6.1)
  hedge(x,20.4,1.12,5.77,.14,.44,'799949')
 }
 for(let [x,z,w,d] of [[42,-57,16,3],[.1,-76,12.2,3],[-29,-37,8,2],[-49,-42,10,2],[29,-38,8,2]]){
  bed(x,z,w,d)
  hedge(x,z,w-.46,d-.53,.14,.42)
  tree(x+.31*w,z,5.58,.17)
  tree(x-.31*w,z,4.42,.17)
 }
 // Dense woodland canopy across Zone C West park strip (between C8/C7/C2 and 宏丰渠东路).
 for(const [tx,tz] of [
  [-82,-136],[-74,-154],[-70,-172],[-24,-134],[-10,-136],[6,-138],[20,-140],
  [18,-164],[34,-166],[52,-162],[68,-152],[76,-164],[98,-156],[110,-154],
  [-14,-174],[-32,-176],[-54,-176],[64,-120],[32,-120]
 ]){
  tree(tx,tz,6.2+rnd()*3.8,.02,tx%3===0?1:0,0)
 }
 for(let i=0;i<12;i++)tree(-122+rnd()*40,-33+i*4.8,6+rnd()*6,0,0,0)
 section('District')
 avenue([-500,51],[166,52],21)
 avenue([166,52],[267,-49],21,.044)
 avenue([267,-49],[284,-158],21,.045)
 // 大牛房四巷 dividing road between Zone C and Zone D (T-intersecting 宏丰渠东路 at [-135, -204]).
 avenue([-135,-204],[-135,57],17,.047,false)
 // True NNE-angled 宏丰渠东路 hugging West of D3 -> C8/C7 park -> C2 West entrance!
 const westRoad=[[-512,-245],[-415,-242],[-310,-236],[-215,-218],[-135,-204],[-45,-190],[45,-182],[130,-176],[284,-158]]
 for(let i=1;i<westRoad.length;i++)avenue(westRoad[i-1],westRoad[i],21,.05,true)
 avenue([-501,-245],[-501,53],20,.046)
 for(let i=-5;i<6;i++)for(let j of [-1,1])slab(-119+i*.66,.078,51.6+j*7, .32,5.4,'f4f0df')
 for(let i=0;i<19;i++)vehicle(rnd()*357-210,51.6+pick([-7,7,3,-3]),pick([0,PI]),pick(['ffffff','808890','303442','e2e7eb','355771','a07b70']))
 for(let i=0;i<6;i++)vehicle(-135+pick([-4,4]),rnd()*190-150,PI*.5,'ececf2')
 surround()
 section('West field')
 // Fenced 5-a-side woodland Cage Soccer Pitch West of C8/C7 (step_1612_shot_1).
 at(-42,-153,.14,()=>{
  slab(0,.018,0,42.4,27.2,'5c6b63','pave',4)
  slab(0,.026,0,40,25,'3f6e55')
  for(let i=-5;i<=5;i++)slab(i*3.36,.039,0,3.34,21.53,i%2?'357c57':'3b8a61')
  for(let s of [-1,1]){
   slab(s*18,.05,0,.09,20,'f4f6e8');slab(0,.05,10*s,36,.086,'f4f6e8')
   slab(s*13,.05,0,.11,11,'f4f6e8')
   for(let j of [-1,1]){
    slab(s*15.47,.05,5.5*j,5.1,.09,'f4f6e8')
    pole(s*18,.04,2*j,.064,2.23,'f4f6e8')
    pole(s*19.8,.04,12.2*j,.07,4.2,'2e5446')
    lamp(s*20.5,j*12.5,0,8.2)
   }
   box(18*s,2.26,0,.11,.088,4,'f4f6e8')
   for(let j=-7;j<=7;j++)beam([18*s,2.24,j*.26],[19.26*s,.07,j*.26],.014,'dedede')
   // Perimeter cage fencing rails & posts along long and short sides.
   for(const h of [1.1,2.3,3.5]){
    box(0,h,s*12.2,39.6,.045,.045,'2e5446')
    box(s*19.8,h,0,.045,.045,24.4,'2e5446')
   }
   for(let k=-4;k<=4;k++)pole(k*4.4,.03,s*12.2,.045,3.55,'2e5446',6)
   for(let k=-2;k<=2;k++)pole(s*19.8,.03,k*4.8,.045,3.55,'2e5446',6)
   plane(0,.15,s*12.2,39.5,3.35,'3c6858','rail')
   at(s*19.8,0,PI/2,()=>plane(0,.15,0,24.3,3.35,'3c6858','rail'))
  }
  slab(0,.05,0,.107,20,'f4f6e8')
  for(let i=0;i<52;i++)at(3.89*Math.cos(tau*i/52),3.89*Math.sin(tau*i/52),tau*i/52,()=>slab(0,.05,0,.09,.502,'fafafa'))
 })
 section('Outer tree belt')
 for(let i=0;i<405;i++){
  let x=rnd()*837-414,z=rnd()*640-393
  if(z<183||x>210)continue
  tree(x,z,6+rnd()*13,0,0,0)
 }
 skyline()
 greenbelt()
}
