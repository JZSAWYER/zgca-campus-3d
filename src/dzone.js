import {ShapeUtils,Vector2} from 'three'
import {bridge,stairs} from './site.js'
import {at,section,span,plane,box,poly,slab,block,to,pole,beam,face,path,label,text,pick,rnd,tint,PI} from './geometry.js'
import {bed,tree,shrub,hedge,lamp,bench,shade} from './garden.js'
import {letters} from './buildings.js'

// Survey grid aligned to the long axis of the three eastern pavilions.
const angle=Math.atan2(.971,.24), scale=.45685
function point(u,v){
 const a=(u-1246.64)*scale,b=(v-20.55)*scale
 return [.24*a-.971*b,.971*a+.24*b]
}
function place(u,v,a,fn){at(...point(u,v),angle+a,fn)}

// Zone D central sunken atrium & open-air sunken spine (in D5 local frame place(871, 631, -.471)):
// - North sunken pocket: u ∈ [-7.8, 7.8], v ∈ [-19.5, 56.8] (under D5 glass skylight & forecourt)
// - South sunken pocket: u ∈ [-6.8, 6.8], v ∈ [67.8, 122.0] (open-air sunken spine between D8 & D7)
const dOrigin=point(871,631),dTheta=angle-.471,dCos=Math.cos(dTheta),dSin=Math.sin(dTheta)
const dToWorld=(u,v)=>[dOrigin[0]+dCos*u-dSin*v,dOrigin[1]+dSin*u+dCos*v]
export const dSunkenFloor=-4.60
export const dSunkenLoops=[
 [[-7.8,-19.5],[7.8,-19.5],[7.8,56.8],[-7.8,56.8]].map(([u,v])=>dToWorld(u,v)),
 [[-6.8,67.8],[6.8,67.8],[6.8,122.0],[-6.8,122.0]].map(([u,v])=>dToWorld(u,v))
]
export function inDSunken(x,z){
 if(x<-460||x>-255||z<-145||z>20)return false
 const dx=x-dOrigin[0],dz=z-dOrigin[1]
 const u=dx*dCos+dz*dSin,v=-dx*dSin+dz*dCos
 return (Math.abs(u)<7.8&&v>-19.5&&v<56.8)||(Math.abs(u)<6.8&&v>67.8&&v<122.0)
}
const ivory='edeae2', ash='898886', charcoal='353a40', bronze='ad7249', metal='d4d3cc'
const glazing=['385464','426073','405969','3e5663','495f6a','374d5e']
function portal(id,w=7.4){
 box(0,.012,.85,w,.08,2.2,'676563')
 for(let s of [-1,1]){
  box(s*(w/2-.14),0,1.05,.28,4.13,2.18,'55443a')
  box(s*(w/2-.14),.025,2.15,.305,4.15,.052,'ae855d')
 }
 box(0,3.41,1.05,w,.81,2.25,'5c4a40')
 box(0,4.2,1.05,w+.12,.08,2.37,'b28e72')
 box(0,3.39,1.87,w-.58,.03,.09,'fff1c5','lit')
 for(let i=0;i<6;i++){
  let a=(w-.61)/6,x=(i-2.5)*a
  box(x,.1,.42,a-.02,3.22,.11,'254052','glass')
  for(let s of [-1,1])box(x+s*(a/2-.018),.1,.51,.04,3.24,.055,metal)
  box(x,.1,.52,a,.13,.066,ash)
  box(x,1.15,.525,a,.092,.05,'c7cdd1')
  box(x+(i%2?-1:1)*(a/2-.15),.55,.61,.033,1.52,.043,'e4d4bc')
 }
 if(id.endsWith('-1')){
  // The central pair of paired entrance doors sits inside the outer canopy.
  const lite=(w-.61)/6
  for(const i of [-2,0,2])box(i*lite,.09,.647,.067,3.24,.079,'a7aba9')
  for(const i of [-1,1]){
   box(i*lite,3.18,.649,lite*2,.142,.082,'909898')
   for(const s of [-1,1]){
    box(i*lite+.142*s,.69,.708,.042,1.31,.047,'c8c7c3')
    for(const y of [.73,1.96])box(i*lite+.142*s,y,.628,.042,.048,.19,'b7bcb9')
   }
  }
  slab(0,.10,2.68,4*lite+.39,1.12,'45484d')
  if(id==='D2-1')slab(0,.036,4.44,14.52,10.7,'edece7','pave',4.16)
 }
 if(id==='D5-1')letters(0,4.32,2.19,2.35,.87,id)
 else letters(0,3.54,2.19,1.95,.51,id)
 shade(0,1,5,.08,w*1.5)
}
// At the D3 bend the third and fourth storeys share a light stone surround.
// The wide piers here are visible from the deck on both sides of the corner.
function stoneCorner(w,h){
 const bays=Math.max(2,Math.round(w/11.7)),pitch=w/bays
 const sill=h/2+.35,cap=h-1.61,col='d9dad8',joint='a3a5a6'
 box(0,cap,.48,w+.26,h-cap+.51,.77,col)
 box(0,h+.5,.48,w+.34,.088,.81,'e7e6e1')
 const fence=w-2.3, bars=Math.floor(fence/.19)
 box(0,h+1.024,-.64,fence+.05,.046,.061,'bcc7cb')
 box(0,h+.699,-.64,fence+.05,.036,.045,'b2bcc1')
 for(let j=0;j<=bars;j++){
  const x=(j/bars-.5)*fence
  if(j%9===0||j===bars)box(x,h+.02,-.64,.045,1.03,.046,'b8c0c5')
  else plane(x,h+.705,-.64,.023,.32,'c3ccd0')
 }
 for(let j=0;j<=bays;j++){
  let end=j===0||j===bays
  let x=-w/2+j*pitch+(end?(j===0?.94:-.94):0)
  let b=end?2.1:2.73
  box(x,sill,.41,b,cap-sill,.89,col)
  for(let y=sill+.9;y<cap;y+=1.06)plane(x,y,.861,b,.021,joint)
  plane(x,sill,.862,.017,cap-sill,joint)
 }
 for(let j=1;j<bays*5;j++)plane(-w/2+j*pitch/5,cap,.871,.022,h-cap+.46,joint)
 plane(0,h-.61,.873,w,.022,joint)
 // Dark opaque spandrels alternate with the double-height glass bays.
 for(let j=0;j<bays;j++){
  const x=-w/2+(j+.5)*pitch
  for(let s of [-1,1])box(x+s*pitch*.19,sill,.13,1.04,cap-sill,.13,'465769')
 }
}
function facade(w,h,id,style,main,stone=false){
 const f=h/4, n=Math.round(w/1.48), p=w/n
 for(let floor=0;floor<4;floor++){
  let y=f*floor
  for(let j=0;j<n;j++){
   const x=(j+.5)*p-w/2
   plane(x,y+.05,0,p,f-.08,pick(glazing),'glass',undefined,[.78,.82,1,.97])
   if(rnd()<.32)plane(x,y+f-1.68,.012,p-.05,.7+rnd()*.65,pick(['898982','969996','727974','b4b2a0']),'solid',undefined,[.67,.67,.94,.94])
  }
  box(0,y+f-.73,.09,w,.72,.26,floor===3?ivory:floor===1?'b4b3ae':'6a6967')
  box(0,y+f-.81,.11,w,.085,.265,charcoal)
  plane(0,y+2.43,.028,w,.066,'354146')
 }
 for(let j=0;j<=n;j++){
  let x=j*p-w/2
  box(x,0,.05,.078,h-.49,.14,charcoal)
  let wide=j%4===0 || j===n
  if(j%2===0 || wide){
   box(x,0,.23,wide?.54:.155,f*2,.48,wide?'878887':'aaa9a2')
   let copper=tint(bronze,.83+.36*rnd())
   if(!stone){
    box(x,2*f,.29,wide?.45:.22,f*2,.61,copper)
    box(x,2*f,.617,wide?.45:.22,f*2,.047,'d29e74')
   }
  }else if(!stone&&(main || style===1))box(x,2*f,.27,.092,f*2,.49,'b77d52')
 }
 for(let y of stone?[2*f-.09]:[2*f-.09,h-.45])box(0,y,.45,w+1.54,.66,.85,ivory)
 for(let s of [-1,1]){
  if(!stone)box(s*(w/2-.13),f*2,.43,1.18,2*f,.87,ivory)
  box(s*(w/2-.16),0,.31,.94,2*f,.67,'9d9b96')
 }
 if(style===2){
  for(let j=-1;j<=1;j++)box(j*w*.31,f*2,.52,.56,2*f,.56,ivory)
 }
 if(stone)stoneCorner(w,h)
 if(id){
  if(stone)letters(w*.5-1.55,h-1.55,.944,4.14,2.18,id,'#edf3f8')
  else if(id==='D5')letters(-w*.5+2.46,h-.61,.96,4.3,2.12,id)
  else letters(-w*.5+2.66,h-2.65,.96,3.6,1.7,id)
  // The community directory puts D2-1 toward the western end of its long
  // elevation, and D1-1 near the south end of the east-facing elevation.
  if(id!=='D5'){
   const offset=id==='D2'?w*.254:id==='D1'?-16:0
   at(offset,.60,0,()=>portal(id==='D1'||id==='D2'?id+'-1':id))
  }
 }
}
// Signature Zone D terracotta/bronze chamfered gable roof portal (matching step_1807_shot_3).
function dGablePortal(l,baseY,rise=2.25,skew=.14){
 const apex=l*skew,hL=baseY+.42,hR=baseY+.42,hA=baseY+rise
 for(const [x0,y0,x1,y1] of [[-l/2+.3,hL,apex,hA],[apex,hA,l/2-.3,hR]]){
  const segs=Math.max(2,Math.round(Math.abs(x1-x0)/2.5))
  for(let k=0;k<segs;k++){
   const t0=k/segs,t1=(k+1)/segs
   const u0=x0+(x1-x0)*t0,u1=x0+(x1-x0)*t1
   const v0=y0+(y1-y0)*t0,v1=y0+(y1-y0)*t1
   face([[u0,baseY,.08],[u1,baseY,.08],[u1,v1,.08],[u0,v0,.08]],'374e5e','glass')
   box(u0,baseY,.12,.07,v0-baseY,.16,'2c363e')
  }
 }
 for(const s of [-1,1])box(s*(l/2-.35),baseY-.45,.38,.72,1.05,.96,'b5764e')
 beam([-l/2+.15,hL+.18,.38],[apex,hA,.38],.56,'b5764e')
 beam([apex,hA,.38],[l/2-.15,hR+.18,.38],.56,'b5764e')
 beam([-l/2+.15,hL+.40,.42],[apex,hA+.22,.42],.16,ivory)
 beam([apex,hA+.22,.42],[l/2-.15,hR+.40,.42],.16,ivory)
}

function pavilion(w,d,h,id,style,main=false){
 block(0,0,w+1.16,d+1.16,h+.3)
 box(0,-.06,0,w-.16,h+.05,d-.16,'434646')
 const gableOnZ=d>=w
 for(const [x,z,a,width,isGable] of [
  [0,d/2,0,w,gableOnZ],[0,-d/2,PI,w,gableOnZ],
  [w/2,0,-PI/2,d,!gableOnZ],[-w/2,0,PI/2,d,!gableOnZ]
 ]){
  at(x,z,a,()=>{
   facade(width,h,a===(id==='D1'?PI:0)?id:'',style,main)
   box(0,h,0,width,.62,.32,'c48860')
   box(0,h+.61,0,width+.12,.08,.40,ivory)
   if(isGable)dGablePortal(width,h+.52,2.18,z>0||x>0?.13:-.13)
  })
 }
 // Landscaped green roof garden inset within terracotta parapet & pergola louvers (step_1807_shot_3).
 slab(0,h+.02,0,w,d,'dcd8cf','roof',5)
 slab(0,h+.065,0,w-4.6,d-4.6,'6f924c','lawn',5)
 box(0,h+.04,-d*.14,w*.42,1.65,d*.26,'cfc9bf')
 box(0,h+1.69,-d*.14,w*.42+.28,.12,d*.26+.28,ivory)
 // Terracotta rooftop pergola louver trellis.
 const spanL=Math.min(w,d)*.62
 for(let k=-4;k<=4;k++)box(0,h+1.45,d*.22+k*1.15,spanL,.16,.22,'b87950')
 for(const s of [-1,1])box(s*spanL/2,h+.04,d*.22,.28,1.52,10.2,'b87950')
}

function dGlassRail(x0,y0,x1,y1,z,collide=true){
 const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(L/1.55))
 for(let j=0;j<n;j++){
  const t0=j/n,t1=(j+1)/n
  const u0=x0+(x1-x0)*t0,u1=x0+(x1-x0)*t1,v0=y0+(y1-y0)*t0,v1=y0+(y1-y0)*t1
  box(u0,v0+.04,z,.05,1.08,.06,'848b8e')
  face([[u0,v0+.14,z],[u1,v1+.14,z],[u1,v1+1.08,z],[u0,v0+1.08,z]],'95b4be','rail')
 }
 beam([x0,y0+1.12,z],[x1,y1+1.12,z],.048,'cfd4d6')
 if(collide)block((x0+x1)/2,z,Math.max(.18,Math.abs(x1-x0)),.18,Math.max(y0,y1)+1.16,Math.min(y0,y1)-.1,false)
}

// D5 Glass-Skylight Sunken Atrium + Cantilevered Wood Meeting Boxes + Sunken Spine (step_1807_shot_4 & step_1618_shot_1/2).
function atrium(){
 const w=21.4,d=61,h=18.35,fl=dSunkenFloor
 // 1. Overhead blue-grid structural glass skylight spanning the entire 21.4 m × 61 m canyon.
 slab(0,h,0,w,d,'4f7989','glass')
 for(let i=-8;i<=8;i++)box(i*w/16,h+.025,0,i%4===0?.18:.09,i%4===0?.28:.14,d,'d8dedc')
 for(let j=-12;j<=12;j++)box(0,h+.026,j*d/24,w,j%3===0?.34:.18,j%3===0?.22:.13,'c0cbcc')
 for(let s of [-1,1])box(s*w/2,16.2,0,1.0,2.25,d,ivory)

 // 2. North-West 1F glazed lobby entrance wall (z = -30.5) & walkable 1F viewing gallery (z = -30.4..-19.5).
 at(0,-d/2,PI,()=>{
  for(let i=0;i<16;i++){
   const x=(i-7.5)*w/16
   for(let j=0;j<9;j++){
    if(j<2&&Math.abs(x)<1.85)continue
    plane(x,j*h/9,0,w/16,h/9,tint('427586',.78+.38*rnd()),'glass')
   }
  }
  for(let j=2;j<=9;j++)box(0,j*h/9,.07,w,.076,.18,'64777d')
  for(let i=-8;i<=8;i++){
   if(Math.abs(i)<=1)continue
   box(i*w/16,0,.12,i%4?.082:.22,h,i%4?.18:.44,'9faba9')
  }
  box(0,h-.14,.2,w+.46,.41,.54,metal)
  at(0,.36,0,()=>portal('D5',9.2))
  for(const s of [-1,1])block(s*6.4,0,8.6,.55,h,0,false)
 })
 slab(0,.028,-25.0,w-.4,11.0,'e5e2da','pave',4.2)
 box(0,-.55,-25.0,w-.4,.56,11.0,'c6c2b9')
 path(0,-25.0,w-.6,11.0,0)
 // Guardrail along the 1F gallery edge at z = -19.5 (open at central stair [-1.9, 1.9] and escalator [4.4, 7.2]).
 dGlassRail(-7.8,0,-2.05,0,-19.55,true)
 dGlassRail(2.05,0,4.3,0,-19.55,true)

 // 3. Cantilevered 1F side galleries (x = ±9.25) with circular white jet-nozzle HVAC fascia & B1 lower colonnades!
 for(const s of [-1,1]){
  slab(s*9.25,.028,5.5,2.9,50.2,'e5e2da','pave',4.2)
  box(s*9.25,-.78,5.5,2.9,.80,50.2,'cfd3d6')
  path(s*9.25,5.5,2.7,50.0,0)
  dGlassRail(s*7.84,0,s*7.84,0,0,false)
  at(s*7.84,5.5,PI/2,()=>dGlassRail(-25.0,0,25.0,0,0,true))
  // Circular HVAC jet diffusers along the cantilevered gallery fascia (matching step_1807_shot_4!).
  for(let z=-16;z<=24;z+=5.0){
   at(s*7.79,z,s>0?PI/2:-PI/2,()=>{
    pole(0,-.40,0,.19,.05,'eef2f4',14)
    pole(0,-.40,.03,.11,.04,'323a40',12)
   })
  }
  // B1 inner atrium curtain wall & warm recessed downlights.
  at(s*10.55,5.5,s>0?PI/2:-PI/2,()=>{
   box(0,fl,-.12,50.2,4.62,.22,'354550')
   for(let k=-10;k<=10;k++){
    plane(k*2.35,fl+.1,0,2.18,3.65,'456778','glass')
    box(k*2.35-1.17,fl,.04,.07,3.8,.12,'2b343b')
   }
  })
  // Cantilevered warm-wood / terracotta glass meeting boxes at 2F & 3F (step_1807_shot_4!).
  for(const [bz,by,bw,bd] of [[-8.5,4.45,10.4,2.45],[11.5,8.82,11.2,2.55]]){
   const zBox=bz*(s>0?1:-.75)
   at(s*(10.6-bd/2),zBox,s>0?-PI/2:PI/2,()=>{
    box(0,by,0,bw,.44,bd,'c48858')
    box(0,by+3.46,0,bw,.48,bd,'c48858')
    for(const e of [-1,1])box(e*(bw/2-.22),by+.44,0,.44,3.02,bd,'c48858')
    plane(0,by+.46,bd/2-.04,bw-.9,2.98,'2d4b5a','glass')
    for(let m=-2;m<=2;m++)box(m*(bw/6),by+.44,bd/2,.06,3.02,.09,'232c33')
   })
  }
 }

 // 4. Monumental Terraced Wood-and-Limestone Amphitheater Grand Stair (z = -19.5 -> +4.5) + Atrium Escalators!
 slab(0,fl,18.6,15.8,76.4,'cbc7be','pave',3.8)
 const steps=24,z0=-19.5,z1=4.5,dz=(z1-z0)/steps
 // Walkable central limestone stair lane (x ∈ [-1.95, +1.95]).
 at(0,(z0+z1)/2,PI/2,()=>path(0,0,z1-z0,3.9,0,fl))
 for(let k=0;k<steps;k++){
  const y=fl*(k+1)/steps,zc=z0+(k+.5)*dz
  box(0,fl-.08,zc,3.95,y-fl+.08,dz+.01,k%2?'d6d1c7':'cbc5ba')
  slab(0,y+.006,zc+dz/2-.04,3.92,.08,'edeae2')
 }
 // Warm-oak terraced seating bleachers on Left (x ∈ [-7.7, -2.0]) & mid-strip (x ∈ [2.0, 4.2]),
 // plus two cantilevered glass-railed intermediate viewing platforms matching step_1807_shot_4!
 for(let tier=0;tier<8;tier++){
  const y=fl*(tier+1)/8,zt=z0+(tier+.5)*((z1-z0)/8),td=(z1-z0)/8
  for(const [bx,bw] of [[-4.85,5.7],[3.1,2.15]]){
   box(bx,fl-.08,zt,bw,y-fl+.08,td+.01,'b9855a')
   slab(bx,y+.008,zt,bw-.06,td-.08,'c9966b','pave',2.6)
   box(bx,y-.16,zt+td*.32,bw-.4,.14,.55,'7d563a')
   block(bx,zt,bw,td,y+.95,fl-.1,false)
  }
 }
 for(const [px,pz,py] of [[-5.2,-11.5,fl*.36],[2.8,-3.5,fl*.68]]){
  box(px,py-.22,pz,3.8,.24,3.4,'c8c4bc')
  slab(px,py+.02,pz,3.7,3.3,'dedad2','pave',3)
  dGlassRail(px-1.8,py,px+1.8,py,pz+1.65,false)
 }
 // Paired long atrium escalators on Right (x ∈ [4.35, 7.65], z = -19.5 -> +4.5).
 for(const ex of [5.15,6.80]){
  at(ex,(z0+z1)/2,PI/2,()=>{
   const run=z1-z0
   path(0,0,run,1.15,0,fl)
   for(let k=0;k<30;k++){
    const u=-run/2+(k+.5)*run/30,vy=fl*(k+.5)/30
    box(u,vy-.45,0,run/30+.02,.45,1.02,'353b40')
    slab(u,vy+.005,0,run/30-.02,.96,'4d545a')
   }
   for(const s of [-1,1]){
    dGlassRail(-run/2,0,run/2,fl,s*.58,true)
   }
  })
 }

 // 5. South-East Suspended Conference Bridge-Portal (z = +30.5): ICAIS 2026 banners overhead (y = 4.6..18.2),
 //    wide-open B1 sunken passage below (y = -4.60..4.45)!
 at(0,d/2,0,()=>{
  for(const s of [-1,1]){
   box(s*9.3,fl,0,2.8,h-fl,.78,'cfc9bf')
   block(s*9.3,0,2.85,.84,h,fl,false)
  }
  box(0,4.55,0,w,.45,.72,'5c6870')
  for(let i=0;i<16;i++){
   const x=(i-7.5)*w/16
   for(let j=3;j<9;j++)plane(x,j*h/9,0,w/16,h/9,tint('427586',.78+.38*rnd()),'glass')
  }
  box(0,h-.14,.2,w+.46,.41,.54,metal)
  const colors=['#8d51c1','#ec569c','#694694','#f35a97','#8051bd','#db4131']
  const drawBanners=(c,W,H)=>{
   const pitch=W/6
   colors.forEach((col,i)=>{
    let x=(i+.5)*pitch
    const left=x-pitch*.482
    c.fillStyle=col;c.fillRect(left,0,pitch*.964,H)
    for(let k=0;k<34;k++){
     let wave=.05*Math.cos(k*.53+i*3)+.055
     c.fillStyle='rgba(29,17,27,'+wave+')';c.fillRect(left+pitch*k*.0283,0,pitch*.0284,H)
    }
    text(c,i%2?'2026':'ICAIS',x,H*.388,pitch*.231,'#fff7ed','Arial',i%2?300:650)
    text(c,'国际人工智能',x,H*.46,pitch*.115,'#fff7ed')
    text(c,'科学家大会',x,H*.501,pitch*.115,'#fff7ed')
    text(c,'INTERNATIONAL',x,H*.551,pitch*.056,'#fffeee')
    text(c,'CONFERENCE ON AI SCIENTISTS',x,H*.578,pitch*.052,'#fffeee')
   })
  }
  box(0,5.38,.20,17.9,11.33,.12,'27323c')
  label(0,5.39,.48,17.8,11.31,drawBanners,1536,912)
  at(0,0,PI,()=>label(0,5.39,.08,17.8,11.31,drawBanners,1536,912))
  for(let y of [5.38,16.7])box(0,y,.5,18.4,.08,.08,metal)
  letters(0,4.66,.46,2.35,.72,'D5-1')
 })

 // 6. Open-Air Forecourt Sunken Plaza (z = 30.5..56.8) + B1 Storefronts + Twin B1-to-1F Stairs up to Cross-Plaza!
 for(const s of [-1,1]){
  at(s*7.85,43.65,s>0?PI/2:-PI/2,()=>{
   box(0,fl,-.18,26.3,4.64,.32,'b9b3a8')
   // B1 glazed exhibition & cafe storefronts (z ∈ [32, 44.5]).
   box(-6.0,fl+3.35,.08,12.4,.82,.28,s<0?'2b4356':'5a3e2e')
   label(-6.0,fl+3.42,.24,11.6,.66,(c,W,H)=>{
    text(c,s<0?'AI北纬社区 · 前瞻安全与机器人展厅':'北纬客厅 · 咖啡简餐  CAFE & BISTRO',W/2,H*.55,H*.62,'#fff9ee',undefined,700,W*.95)
   },768,72)
   for(let k=-4;k<=4;k++){
    const ux=-6.0+k*1.32
    plane(ux,fl+.1,.04,1.22,3.2,'4b6f80','glass')
    box(ux-.64,fl,.06,.06,3.32,.1,'2c343a')
   }
   block(0,-.2,26.3,.35,-.05,fl-.1,false)
  })
  // Upper 1F rim guardrails along z = 31.2..56.8.
  at(s*7.88,44.0,PI/2,()=>dGlassRail(-12.8,0,12.8,0,0,true))
  // Twin B1-to-1F staircases at z = 45.8..56.8 (x = ±5.65, width 4.2 m), leaving central stepped flower terrace!
  const sx=s*5.65,sRun=11.0,sN=22
  at(sx,51.3,PI/2,()=>path(0,0,sRun,4.2,fl,0))
  for(let k=0;k<sN;k++){
   const y=fl+(k+1)*(-fl)/sN,zc=45.8+(k+.5)*sRun/sN
   box(sx,fl-.06,zc,4.2,y-fl+.06,sRun/sN+.01,k%2?'c8c3b9':'bdb8ae')
   slab(sx,y+.006,zc+sRun/sN/2-.04,4.16,.07,'eae6dd')
  }
  at(s*3.5,51.3,PI/2,()=>dGlassRail(-5.5,0,5.5,fl,0,true))
 }
 // Central stepped flower garden between the twin forecourt stairs (x ∈ [-3.4, 3.4], z = 45.8..56.8).
 for(let t=0;t<6;t++){
  const y=fl+(t+1)*(-fl)/6,zt=45.8+(t+.5)*(11.0/6)
  box(0,fl-.06,zt,6.8,y-fl+.06,11.0/6+.01,'b4aea3')
  slab(0,y+.01,zt,6.5,1.55,'5d5646')
  hedge(0,zt,6.2,1.3,y+.02,.38,t%2?'64863f':'547435')
  block(0,zt,6.8,1.84,y+.95,fl-.1,false)
 }

 // 7. South Open-Air Sunken Spine between D8 & D7 (z = 67.8..122.0, x ∈ [-6.8, 6.8], matching step_1618_shot_2)!
 slab(0,fl,94.9,13.8,54.4,'c9c5bc','pave',3.8)
 // Guardrail along North rim of South sunken pocket (z = 67.72, facing the 1F cross-plaza where #d5 & #d8 stand!).
 dGlassRail(-6.85,0,6.85,0,67.72,true)
 for(const s of [-1,1]){
  at(s*6.85,94.9,s>0?PI/2:-PI/2,()=>{
   box(0,fl,-.18,54.2,4.64,.32,'b8b2a7')
   for(let bay=-1;bay<=1;bay++){
    const bx=bay*14.5
    box(bx,fl+3.3,.06,10.6,.74,.24,'374956')
    for(let k=-3;k<=3;k++){
     plane(bx+k*1.45,fl+.1,.03,1.34,3.16,'4a6d7d','glass')
     box(bx+k*1.45-.72,fl,.05,.06,3.26,.1,'2c3338')
    }
   }
   block(0,-.2,54.2,.35,-.05,fl-.1,false)
  })
  // East/West 1F rim guardrails (split around the mid-span 1F cross-bridge at z ∈ [91.8, 96.2]).
  at(s*6.88,79.8,PI/2,()=>dGlassRail(-12.0,0,12.0,0,0,true))
  at(s*6.88,109.1,PI/2,()=>dGlassRail(-12.9,0,12.9,0,0,true))
 }
 // Two sunken landscaped tree-and-bench islands on B1 (z = 81.5 & 103.5).
 for(const iz of [81.5,103.5]){
  box(0,fl+.02,iz,3.8,.44,7.6,'8e563a')
  slab(0,fl+.465,iz,3.56,7.36,'57493c')
  hedge(0,iz,3.2,6.9,fl+.47,.34,'638440')
  tree(0,iz,5.4,fl+.48,0,1)
  block(0,iz,3.85,7.65,fl+1.2,fl-.1,false)
 }
 // Mid-span 1F pedestrian link bridge across the South sunken spine (z = 94.0, width 4.2 m).
 box(0,-.48,94.0,13.9,.50,4.2,'cdc8be')
 slab(0,.028,94.0,13.9,4.2,'eae6dd','pave',4)
 path(0,94.0,14.2,4.2,0)
 dGlassRail(-6.8,0,6.8,0,91.95,true)
 dGlassRail(-6.8,0,6.8,0,96.05,true)
 // Broad South-East B1-to-1F grand stair rising back to street level (z = 110.5..122.0).
 at(0,116.25,PI/2,()=>path(0,0,11.5,13.4,fl,0))
 for(let k=0;k<23;k++){
  const y=fl+(k+1)*(-fl)/23,zc=110.5+(k+.5)*(11.5/23)
  box(0,fl-.06,zc,13.5,y-fl+.06,11.5/23+.01,k%2?'c8c3b9':'bdb8ae')
  slab(0,y+.006,zc+(11.5/46)-.04,13.44,.07,'eae6dd')
 }
}

// Crooked edges follow the garden setbacks. The three stepped blocks are not rectangles.
function terrace(id,outline,body,entry,style=0){
 let pts=outline.map(p=>point(...p)), h=17.1
 // Clockwise in the plan, so reverse each edge for outward-facing walls.
 poly(pts,h,'dcd8cf','roof')
 pts.forEach((p,i)=>span(pts[(i+1)%pts.length],p,w=>{
  plane(0,-.1,-.065,w,h+.1,'393e40')
  facade(w,h,i===entry?id:'',style,false,id==='D3'&&i<=1)
  box(0,h,0,w,.58,.30,'c48860')
  box(0,h+.58,0,w,.08,.36,ivory)
 }))
 for(const [u,v,a,w,d] of body)place(u,v,a,()=>{
  block(0,0,w,d,h+.55)
  // Inset green roof garden & terracotta pergola crown matching step_1807_shot_3 & satellite.
  slab(0,h+.055,0,w-3.6,d-3.6,'6f924c','lawn',5)
  const low=id==='D3'&&w<20,plant=low?1.05:1.65
  box(0,h+.03,0,w*.38,plant,d*.42,'cbc5bc')
  box(0,h+plant+.03,0,w*.38+.32,.14,d*.42+.32,ivory)
  for(let k=-2;k<=2;k++)box(0,h+1.35,k*1.35,w*.54,.15,.2,'b87950')
 })
}
function pavilions(){
 // Roof shapes follow the aerial image. Building numbers follow the
 // current community map, starting at the northeast corner with D1.
 section('D9')
 place(755,864,-.47,()=>pavilion(34.2,60.5,17.1,'D9',2))
 section('D4')
 place(686,713,0,()=>pavilion(34,46.5,17.1,'D4',0))
 section('D3')
 terrace('D3',[[648,535],[724,507],[752,556],[724,572],[724,633],[648,633]],[
  [686,584,0,34,45.5],[720,543,-.4,18,19]],1,1)
 section('D2')
 terrace('D2',[[816,444],[911,351],[950,391],[897,452],[914,491],[854,520]],[
  [883,418,-.776,58,25],[866,476,-.47,24,27]],0,2)
 section('D5')
 place(871,631,-.471,()=>{
  for(let s of [-1,1])at(27.36*s,0,0,()=>pavilion(32.8,59.6,17.1,s===1?'D5':'',1,true))
  atrium()
  for(let side of [-1,1]){
   const x=side*11.61
   box(x,7.46,30.8,1.33,9.71,2.21,'dabea4')
   box(x,7.41,31.84,1.36,9.82,.18,'edd7bf')
   for(let y of [7.45,9.96,12.49,15.01])box(x,y,31.96,1.35,.026,.018,'958674')
   box(side*8.06,.07,31.03,.08,5.35,.075,'537078')
  }
  label(12.79,7.85,31.98,1.56,.68,(c,w,h)=>{
   c.fillStyle='#f6f3ed';c.fillRect(0,0,w,h)
   c.fillStyle='#16305e';c.fillRect(8,8,w*.67,h-16)
   text(c,'大牛房二环路',w*.36,h*.34,28,'white')
   text(c,'19 号院',w*.36,h*.71,36,'white')
   text(c,'5',w*.847,h*.52,89,'#ae382e')
  },286,128)
  // 1F Cross-Plaza paving between North & South sunken pockets (z = 56.8..67.8, where #d5 & #d8 stand).
  slab(0,.032,62.3,23.5,11.2,'e7e5df','pave',4)
 })
 section('D8')
 terrace('D8',[[838,765],[904,732],[932,792],[904,878],[850,862],[836,844],[843,798]],[
  [878,777,-.465,30,27],[880,827,.28,30,35]],1,0)
 place(885,819,.28,()=>{
  box(0,19.65,0,15,.23,32.4,'6c6e6d')
  for(let i=-3;i<=3;i++)for(let j=-8;j<=8;j++){
   slab(i*2,19.92,j*1.87,1.92,1.81,pick(['35464f','3f515f','404f55']),'glass')
  }
 })
 for(const [i,id] of ['D1','D6','D7'].entries()){
  section(id)
  place(1056,448+i*151,PI/2,()=>pavilion(55.5,34,17.1,id,i%2?1:2))
 }
}

function gardenIsland(u,v,a,w,d,count,full=false){
 place(u,v,a,()=>{
  bed(0,0,w,d,.014)
  for(let i=0;i<count;i++){
   let x=(rnd()-.5)*w*.68,z=((i+.5)/count-.5)*d
   tree(x,z,4.7+3.6*rnd(),.18,i%5===0?1:0,full?1:0)
   if(full||i%2===0)shrub(x+.55,z+.85,1.1+rnd(),.18,pick(['869b43','92ab54','668345']))
  }
  if(full){
   hedge(-w*.5+.5,0,.65,d-.44,.17,.61,'799144')
   bench(w*.5+1,0)
  }
 })
}
function boulevard(){
 // Flanking 1F upper promenades beside the open-air sunken spine (leaving the central sunken aperture open!).
 const end=point(1017,904),start=point(903,694)
 span(start,end,L=>{
  for(let s of [-1,1]){
   slab(0,.022,s*9.3,L,4.8,'eae7e0','pave',4.8)
   slab(0,.029,s*8.2,L,.85,'c5baa6','pave',4.8)
   for(let i=0;i<14;i++){
    let x=-L/2+i*9.24
    if(x>L/2-2)break
    if(i%2===0)lamp(x,s*10.4,.04)
    else bench(x,s*10.4,.04)
   }
   for(let i=0;i<9;i++){
    let x=-L/2+8+i*12.1,z=s*11.9
    if(x>L/2-4)break
    bed(x,z,7.6,1.8,.02)
    hedge(x,z,7.1,1.2,.165,.4,'7b9846')
    tree(x,z,5+rnd()*2,.18,i%4===0?1:0,0)
   }
  }
 })
}

// Gate locations come from the Hongfengqu East Road and Daniufang Second
// Ring Road driveways. The southern lane leads out to Daniufang 5th Alley.
// Taper the approach lengths to the street grid used by the wider scene.
const entries=[
 {outside:[-429,-233.5],inside:[-420.5,-180.4],w:8.2},
 {outside:[-297,41.35],inside:[-302,10.82],w:8.6},
 {outside:[-491.7,-26.3],inside:[-416.65,-30.55],w:4.45,exit:true}
]
function drivewayAt(x,z,pad){
 return entries.some(({inside:[a,b],outside:[u,v],w})=>{
  const dx=u-a,dz=v-b
  const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  return Math.hypot(x-a-t*dx,z-b-t*dz)<w/2+pad
 })
}
function driveways(){
 section('D · vehicle access')
 for(const {outside,inside,w,exit} of entries)span(outside,inside,L=>{
  const out=-L/2,end=L/2,r=w/2
  slab(0,.109,0,L,w+3.64,'d4d0c6','pave',4.8)
  slab(0,.117,0,L,w,'a2a4a8','road',6.7)
  for(const s of [-1,1]){
   box(-1.8,.106,s*(r+.094),L-5.14,.13,.19,'c7c2b8')
   slab(-1.57,.127,s*(r-.23),L-5.9,.096,'efece2')
   for(let k=0;k<3;k++){
    pole(out+1.1+k*1.32,.114,s*(r+.89),.076,.688,'7a7e83',8)
    pole(out+1.1+k*1.32,.72,s*(r+.89),.078,.05,'e6e8df',8)
   }
  }
  const laneArrow=(x,z,dir)=>at(x,z,dir,()=>{
   slab(-.54,.13,0,1.85,.163,'e9e8df')
   poly([[.31,-.439],[1.54,0],[.31,.439],[.49,0]],.131,'e9e8df')
  })
  if(exit)laneArrow(out+8,0,PI)
  else{
   for(let t=out+2;t<end-4;t+=4)slab(t,.126,0,1.9,.092,'efc55c')
   laneArrow(out+8,r*.49,0)
   laneArrow(out+8,-r*.49,PI)
  }
  // A low traffic island separates cars from the walking strip.
  const x=exit?out+15:Math.min(out+24,end-12),z=exit?r-.31:0
  box(x,.118,z,5.8,.165,.61,'c1bcb5')
  for(const s of [-1,1]){
   pole(x+s*2.9,.118,z,.305,.165,'c1bcb5',10)
   box(x+s*1.98,.283,z,.25,.91,.323,'464b4d')
   box(x+s*1.98,1.13,z,.276,.069,.342,'e3b457')
   box(x+s*1.98,1.199,z,.25,.158,.323,'52585c')
  }
  block(x,z,6.29,.63,1.36,0,false)
  for(let j=0;j<9;j++){
   const y=out+3.8,depth=(w-.65)/9
   slab(y,.132,(j-4)*depth,2.21,depth*.44,'e7e4db')
  }
  if(!exit){
   // The P plates are deliberately generic; no visitor access hours are assumed.
   at(x-2.44,r+.412,PI/2,()=>{
    pole(0,.11,0,.052,2.54,'737e87',8)
    box(0,1.93,0,.91,.91,.07,'e9ece7')
    label(0,1.975,.039,.82,.82,(c,W,H)=>{
     c.fillStyle='#285892';c.fillRect(0,0,W,H)
     text(c,'P',W*.5,H*.53,H*.85,'#fff')
    },112,112)
   })
  }
 })
}
function landscape(){
 section('D grounds')
 const outer=[[600,690],[606,517],[631,482],[735,442],[893,292],[1114,348],[1130,817],[1092,866],[788,977],[720,974],[600,755]].map(p=>point(...p))
 // Triangulate Zone D ground slab with the two central B1 sunken plaza apertures cut cleanly out!
 const allPts=outer.concat(...dSunkenLoops)
 const toVec=pts=>pts.map(([x,z])=>new Vector2(x,z))
 for(const ids of ShapeUtils.triangulateShape(toVec(outer),dSunkenLoops.map(toVec))){
  let [a,b,d]=ids.map(i=>allPts[i])
  if((b[0]-a[0])*(d[1]-a[1])>(d[0]-a[0])*(b[1]-a[1]))[b,d]=[d,b]
  const tri=[a,b,d]
  face(tri.map(([x,z])=>[x,.002,z]),'f1f1ef','pave',tri.flatMap(([x,z])=>[x/6,-z/6]),[0,1,0])
 }
 // Sculpted emerald central lawn & radiating white-granite garden paths in the D1–D6–D5–D2 East courtyard (step_1618_shot_1).
 place(962,482,-.38,()=>{
  pole(0,.02,0,17.8,.018,'dcd8cf',40)
  pole(0,.028,0,16.2,.02,'72964e',40,16.2,'lawn')
  for(const [tx,tz] of [[-9,-6],[8,-7],[-6,9],[9,7]])tree(tx,tz,5.6+rnd()*2.2,.04,0,1)
 })
 for(const [pa,pb] of [[[918,450],[1012,462]],[[932,520],[1018,555]],[[958,430],[965,542]]]){
  span(point(...pa),point(...pb),L=>slab(0,.025,0,L,3.1,'e6e3db','pave',4.2))
 }
 // Zone D East Gate (东门, between D6 & D7) & West Gate (西门, between D4 & D9) architectural pylons.
 for(const [gx,gz,ga,gName] of [[-299,28,0,'D 区 · 东门'],[-425,-206,PI,'D 区 · 西门']]){
  at(gx,gz,ga,()=>{
   for(const s of [-1,1]){
    box(s*6.2,.03,0,.86,2.75,.58,'4a4d50')
    box(s*6.2,2.78,0,.96,.09,.66,'c4885c')
    label(s*6.2,1.5,.31,.78,1.15,(c,W,H)=>{
     c.fillStyle='#2b3948';c.fillRect(0,0,W,H)
     text(c,'D',W/2,H*.38,H*.44,'#f5cfa0','Arial',800)
     text(c,gName.slice(-2),W/2,H*.76,H*.24,'#ffffff')
    },128,192)
    block(s*6.2,0,.92,.64,2.85,0,false)
   }
  })
 }
 const loop=[[612,750],[616,618],[617,519],[636,494],[742,451],[896,303],[1111,370],[1111,837],[770,959],[724,961],[704,931],[612,750]]
 for(let i=1;i<loop.length;i++){
  span(point(...loop[i-1]),point(...loop[i]),L=>{
   slab(0,.008+i*.001,0,L+2.3,6.58,'afafb1','road',5.2)
   for(let s of [-1,1]){
    let from=-L/2
    for(let x=from;x<L/2;x+=.45){
     if(!drivewayAt(...to(x,s*3.33),1.54))continue
     if(x-from>.44)box((from+x)/2,.01,s*3.33,x-from,.11,.19,'cfcfc8')
     from=x+.45
    }
    if(L/2-from>.44)box((from+L/2)/2,.01,s*3.33,L/2-from,.11,.19,'cfcfc8')
   }
   for(let j=2-L/2;j<L/2;j+=4)slab(j,.026,0,1.81,.102,'f5d799')
   for(let j=5-L/2;j<L/2-5;j+=10.8){
    // Keep the access stairs and their landings clear of trunks and lamp columns.
    if(!underWalk(...to(j,4.08),.8)&&!drivewayAt(...to(j,4.08),1.95))lamp(j,4.08,.01)
    if(!underWalk(...to(j,-5.24),2.4)&&!drivewayAt(...to(j,-5.24),3.47))tree(j,-5.24,6+rnd()*4,.01,0,0)
   }
  })
 }
 boulevard()
 for(let spec of [
  [751,687,0,13,26,5,true],[804,805,-.47,10,24,4,true],[775,523,-.47,9,17,3,true],
  [788,487,-.47,8,14,3,false],[954,450,-.47,24,25,6,true],[984,567,0,10,31,6,false],
  [1000,745,0,8,42,7,false],[938,894,.28,13,16,3,false],[896,916,.28,14,22,4,false],
  [837,883,-.47,5,32,5,false],[684,918,-.47,8,16,3,false],[989,398,0,8,34,6,false],
  [1041,844,0,25,7,3,false],[946,360,-.785,9,14,3,false]
 ])gardenIsland(...spec)
 driveways()
}

// The main deck follows D2, turns around D3, then runs past D4 to D9.
// The municipal greenway diagram establishes the southern extent. The
// radii and the two stair landings are estimates from the site imagery.
// The shorter connection turns into the forecourt facing D5. The junction
// is shared, including its exact end coordinates, with the continuous deck.
const walkLevel=9.32, throughWidth=7.5, branchWidth=5.2
const junction=point(790,446)
const westWalk=[
 point(918,331),point(893,345),point(813,425),junction,
 point(770,461),point(752,469),point(695,487),point(663,499),
 point(645,507),point(636,518),point(633,534),point(631,627),
 point(630,715),point(629,737),point(631,753),point(636,772),
 point(647,793),point(710,900)
]
const hallWalk=[junction,point(811,462),point(819,477)]
// Align each stair with its final span so the top tread meets the full
// deck cross-section without an open wedge below either handrail.
function stairFoot(stations,run){
 const [a,b]=stations.slice(-2)
 const dx=b[0]-a[0],dz=b[1]-a[1],k=run/Math.hypot(dx,dz)
 return [b[0]+k*dx,b[1]+k*dz]
}
const walks=[
 {stations:westWalk,foot:stairFoot(westWalk,22.69),width:throughWidth,stair:5.2,through:true},
 {stations:hallWalk,foot:stairFoot(hallWalk,21.46),width:branchWidth,stair:4.56,through:false}
]
function underWalk(x,z,clearance){
 for(const {stations,foot,width,stair} of walks){
  for(let j=0;j<stations.length;j++){
   const [u,v]=stations[j],[X,Z]=stations[j+1]||foot
   const dx=X-u,dz=Z-v
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
   if(Math.hypot(x-u-dx*t,z-v-dz*t)<clearance+(stations[j+1]?width:stair)/2)return true
  }
 }
 return false
}
function venueSign(){
 // The sign stands on the inner verge, ahead of the split, clear of the runners.
 span(westWalk[2],junction,L=>at(L/2-5.75,-2.8,PI/2,()=>{
  box(0,walkLevel+.002,0,.858,.019,.56,'7e828d')
  box(0,walkLevel+.021,0,.87,.088,.58,'dfdddb')
  box(0,walkLevel+.109,0,.748,.018,.133,'9ba5bc')
  box(0,walkLevel+.109,0,.73,2.12,.094,'283678')
  for(const s of [-1,1]){
   box(s*.361,walkLevel+.127,0,.012,2.11,.104,'34498a')
   for(const z of [-.178,.178])pole(s*.374,walkLevel+.109,z,.013,.009,'a9b3c0',6)
  }
  block(0,0,.87,.58,walkLevel+2.24,walkLevel,false)
  label(0,walkLevel+.127,.054,.718,2.098,(c,w,h)=>{
   let g=c.createLinearGradient(0,0,w,h)
   g.addColorStop(0,'#3d4398');g.addColorStop(.24,'#18276b')
   g.addColorStop(.73,'#15135a');g.addColorStop(1,'#411a79')
   c.fillStyle=g;c.fillRect(0,0,w,h)
   for(let i=0;i<39;i++){
    c.fillStyle=['#4850a2','#4b3191','#a94f86'][i%3]
    c.fillRect(i*10,0,i%2?2:3,29+164*Math.pow(Math.abs(i/19-1),2))
   }
   text(c,'ICAIS 2026',w*.5,109,39,'#f7cf8d')
   text(c,'国际人工智能科学家大会',w*.5,151,17,'#e6e7ff')
   text(c,'INTERNATIONAL CONFERENCE ON AI SCIENTISTS',w*.5,194,11,'#b7bee5')
   for(let [y,cn,en,arrow] of [[313,'会场','Venue','↙'],[580,'餐厅','Dining Hall','→']]){
    text(c,cn,w*.776,y,31,'#ffffff')
    text(c,en,en==='Venue'?w*.744:w*.665,y+39,29,'#f1ebff','Arial',400)
    text(c,arrow,w*.786,y+91,63,'#ffffff')
   }
  },384,1114)
 }))
}
function highline(){
 section('D high line')
 for(const {stations,foot,width,stair,through} of walks){
  for(let i=1;i<stations.length;i++)bridge(stations[i-1],stations[i],width,walkLevel,true,through)
  stairs(foot,stations.at(-1),stair,0,walkLevel,true)
 }
 venueSign()
 // Covered pedestrian galleries & high terracotta-louvered sky-canopies + courtyard square planters (step_1807_shot_2).
 for(let [a,b,w] of [
  [[877,503],[899,546],27.8],[[846,715],[865,752],31.5],
  [[686,631],[686,665],8.2],[[701,763],[720,803],29],
  [[950,407],[1019,407],6.1],[[959,666],[1021,666],5.86],
  [[888,503],[1017,527],5.6],[[723,749],[824,750],5.8]
 ]){
  span(point(...a),point(...b),L=>{
   let h=w>20?17.15:4.32
   if(w<20)slab(0,h,0,L,w,'65808a','glass')
   for(let s of [-1,1]){
    box(0,h-.34,s*w*.5,L,.56,.26,w>20?'c78a60':ivory)
    if(w<20)for(let x=-L/2+3;x<L/2;x+=6.7){
     box(x,.01,s*(w/2-.21),.22,h,.22,'b4805c')
    }
    // Paired square terracotta/tan courtyard tree planters along the high-canopy pedestrian courts (step_1807_shot_2).
    if(w>20){
     for(let x=-L/2+3.5;x<=L/2-3.5;x+=6.2){
      const pz=s*(w*.34)
      box(x,.02,pz,1.72,.68,1.72,x%2?'c5855c':'d9c3a8')
      slab(x,.705,pz,1.56,1.56,'594a3d')
      hedge(x,pz,1.4,1.4,.71,.3,'6b8e45')
      tree(x,pz,4.5,.73,0,1)
      block(x,pz,1.78,1.78,1.15,0,false)
     }
    }
   }
   for(let x=-L/2;x<L/2;x+=1.35)box(x,h-.05,0,.22,.28,w,w>20?'d49a74':'aeb5b4')
   if(w>20){
    // Two-tone striped granite courtyard paving under the high louvered canopy (step_1807_shot_2).
    slab(0,.022,0,L+4,w,'e3e1dc','pave',4.2)
    for(const sz of [-4.2,0,4.2])slab(0,.027,sz,L+4,1.1,'b8b6b0','pave',4)
   }
   if(w<20)for(let z=-w/2;z<w/2;z+=3.1)box(0,h+.05,z,L,.13,.096,'afb5b4')
  })
 }
}
export function dzone(){
 landscape()
 pavilions()
 highline()
}
