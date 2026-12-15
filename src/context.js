import {basement} from "./courtPlan.js"
import {groundPlate} from './geometry.js'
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
 groundPlate(0,-7.5,1600,1453,-.078,'b4c396','lawn',9,[
  basement,northVoid,...dSunkenLoops
 ])
 // Zone C North-East linear greenbelt park (circular lawn clearings & curving granite footpaths).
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
 for(const pts of [
  [[166,38],[184,20],[194,8],[206,-9],[220,-24],[234,-39],[252,-60],[261,-96]],
  [[174,34],[198,14],[216,-4],[242,-32],[258,-52]]
 ]){
  for(let i=1;i<pts.length;i++)span(pts[i-1],pts[i],w=>{
   slab(0,.032,0,w+.35,2.5,'6f6e6b','pave',3.8)
   for(const s of [-1,1])slab(0,.033,s*1.18,w+.2,.13,'b9b5ac')
  })
 }
 // Zone C West woodland circular garden plaza & winding stone paths.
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
 slab(23,.013,-140,479,51,'bfd29e','lawn',8)
 slab(12,.012,45,407,35,'c3cc9f','lawn',8)
 slab(-128,.01,-41,62,151,'c0ce9a','lawn',8)
 for(let i=-5;i<=5;i++){
  for(let z of [-126,32,58]){
   let x=i*17+3
   const gate=i===1&&z!==-126
   tree(gate?x+9:x,z+(Math.abs(x)<25&&z===32?3:0),7+rnd()*4,.02,0,0)
   tree(gate?x-12:x-6,z+2,6+rnd()*4,.02,0,0)
  }
 }
 for(let i=0;i<12;i++){
  let x=-109+rnd()*6,z=-117+i*11
  tree(x,z,7+rnd()*3,.02,0,0)
  tree(-101+rnd()*4,z+4,6+rnd()*3,.02,0,0)
 }
 for(let [x,z,w,d] of [[-39,-111,91,6],[-66,-49.6,14,3.78],[63,-87,13,46],[37,26,14,4],[18,-26,3,6]]){
  if(x===18)continue
  bed(x,z,w,d)
  for(let i=0;i<Math.max(2,Math.round(Math.max(w,d)/5.8));i++)tree(x+(rnd()-.5)*w*.93,z+(rnd()-.5)*d*.92,5.52+rnd()*3,.17)
 }
 for(let i=0;i<11;i++)if(i!==7)tree(-60+i*11,36+rnd()*7,6+rnd()*5,0,0,0)
 for(let j of [-1,1])for(let i=0;i<3;i++){
  at(j*11,-21-i*6,0,()=>{
   bench(-4*j,0);shrub(-4*j,1.58,1.36,0)
  })
 }
 for(let i=1;i<6;i++)tree(85+i*1.4,-87+i*14,7.86,0,0,0)
 for(const [x,z] of [[-71,-46],[-52,-46.9],[66,-75],[61,-109],[-19,-75]])lamp(x,z)
 for(let x of [-16.1,16.1]){
  bed(x,20.4,1.35,6.1)
  hedge(x,20.4,1.12,5.77,.14,.44,'799949')
 }
 for(let [x,z,w,d] of [[-53.6,-50.6,6,2],[-46.45,-59,1.93,8],[-.67,-74.91,8,1.52],[-34.6,-40.23,4.25,1.11]]){
  bed(x,z,w,d)
  hedge(x,z,w-.46,d-.53,.14,.42)
  tree(x+.31*w,z,5.58,.17)
  tree(x-.31*w,z,4.42,.17)
 }
 for(let i=0;i<6;i++){
  let x=-86+i*16
  tree(x,-185+rnd()*5,5.5+rnd()*4,0,0,0)
  if(i===0||i===5)tree(x,-152,7.64,0,0,0)
 }
 for(let i=0;i<22;i++)tree(-91+rnd()*5,-165+rnd()*24,5.5+rnd()*4,0,0,0)
 for(let i=0;i<12;i++)tree(-122+rnd()*40,-33+i*4.8,6+rnd()*6,0,0,0)
 section('District')
 avenue([-500,51],[166,52],21)
 avenue([166,52],[267,-49],21,.044)
 avenue([267,-49],[280,-119],21,.045)
 avenue([-135,-255],[-135,57],17,.047,false)
 avenue([-512,-245],[312,-245],24,.05)
 avenue([-501,-245],[-501,53],20,.046)
 avenue([-95,-124],[72,-124],8,.036,false)
 for(let i=-5;i<6;i++)for(let j of [-1,1])slab(-119+i*.66,.078,51.6+j*7, .32,5.4,'f4f0df')
 for(let i=0;i<19;i++)vehicle(rnd()*357-210,51.6+pick([-7,7,3,-3]),pick([0,PI]),pick(['ffffff','808890','303442','e2e7eb','355771','a07b70']))
 for(let i=0;i<6;i++)vehicle(-135+pick([-4,4]),rnd()*218-172,PI*.5,'ececf2')
 surround()
 section('West field')
 at(-44,-157,.14,()=>{
  slab(0,.015,0,40,25,'44725b')
  for(let i=-5;i<=5;i++)slab(i*3.36,.039,0,3.34,21.53,i%2?'377d59':'388560')
  for(let s of [-1,1]){
   slab(s*18,.05,0,.09,20,'f4f6e8');slab(0,.05,10*s,36,.086,'f4f6e8')
   slab(s*13,.05,0,.11,11,'f4f6e8')
   for(let j of [-1,1]){
    slab(s*15.47,.05,5.5*j,5.1,.09,'f4f6e8')
    pole(s*18,.04,2*j,.064,2.23,'f4f6e8')
    pole(s*19.8,.04,12*j,.058,4.28,'366157')
    lamp(s*20.45,j*12,0,8)
   }
   box(18*s,2.26,0,.11,.088,4,'f4f6e8')
   for(let j=-7;j<=7;j++)beam([18*s,2.24,j*.26],[19.26*s,.07,j*.26],.014,'dedede')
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
