import {ShapeUtils,Vector2} from 'three'
import {northVoid,lowerNorth} from './lowerNorth.js'
import {outsideOpening} from './buildings.js'
import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,tint,PI,footprints} from './geometry.js'
import {bed,hedge,shrub,tree,shade,lamp,bench} from './garden.js'

// Approximate roof outlines in site metres. Each exterior runs clockwise in x,z.
// The opening between the wings of C2 narrows to a short passage.
const east=[[211.7,-129.8],[256.7,-123.1],[252.1,-96.3],[242.1,-97.6],[243.6,-107.6],[227.8,-109.6],[224.3,-90.6],[248.6,-70.2],[212,-25.2],[176.7,-52.7],[193.8,-73.9],[202,-67.2],[195.2,-58.7],[207.3,-48.9],[222.6,-68],[205,-82]]
const west=[[130.8,-142.3],[189,-133.4],[182.4,-90.3],[143.8,-97.5],[164.8,-105.6],[167,-119.3],[145,-122.7],[141,-98.5],[97.6,-81.1],[80.9,-124.1],[106,-133.1],[109.5,-123.4],[100.6,-119.5],[106.8,-104.1],[125.4,-111.6]]
const south=[[142.4,-72.4],[160.9,-28.8],[144.9,-9],[162.6,6.4],[172.9,-6.1],[163.9,-13.8],[170.7,-21.8],[192.3,-3.6],[163.6,32.5],[116.3,-7.4],[135.8,-31.5],[128.9,-48.2],[115.8,-43],[119.8,-33.4],[110.4,-29.7],[100.8,-56.8]]

const wall='ebe8e2', sill='c1bbb1', joint='bab6b0', frame='313d44', brass='8b5e46'
const lobby=4.6, storey=3.66, top=lobby+5*storey+.48
const sky=['365263','446576','405968','344f61','3b5668','4a6773']
const bays={C1:[[3,10],[6],[2,7],[5,9],[1,8]],C2:[[4,12],[1,9],[4,10],[2,11],[5,10]],C3:[[3,9],[1],[6],[3,11],[5,10]]}
let seed
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function sign(x,id){
 at(x,0,0,()=>{
  const y=top-.28
  face([[-2,y,.35],[2.3,y,.35],[.45,y+2.18,.35],[-2,y+2.18,.35]],'6a534a')
  face([[-2,y,.29],[-2,y+2.18,.29],[.45,y+2.18,.29],[2.3,y,.29]],'695a52')
  beam([.45,y+2.18,.32],[2.3,y,.32],.052,'998070')
  box(-.77,y+2.15,.32,2.51,.049,.101,'998070')
  for(let i=0;i<17;i++)plane(-1.88+.24*i,y,.37,.037,Math.min(2.15,Math.max(.13,(4.03-.24*i)*1.14)),'977061')
  label(-.76,y+.54,.42,2.16,1.48,(c,w,h)=>text(c,id,w*.5,h*.56,h*.92,'#fffdfa'),256,168)
  for(const i of [-1.8,.4])beam([i,y+.05,-1.65],[i,y+1.93,.31],.053,'4c4744')
 })
}
// Authentic recessed corner apartment lobby portal (matching real photos step_1592_shot_1 & step_1915_shot_1):
// warm vertically-ribbed terracotta corner piers, cantilevered charcoal-metal L-marquee with lit timber soffit,
// recessed clear-glass vestibule & illuminated terrazzo/oak lobby interior, access-control pedestal, and twin-post lamp.
function cornerLobby(id,w,cornerSide){
 const terracotta='b97249',rib='985a37',charcoal='303840',plinth='474749',soffit='cfa074'
 const xCorner=cornerSide*w/2
 const entryX=cornerSide*(w/2-4.70)
 // 1. Flanking full-1F-height terracotta ribbed architectural piers (at the inner corner & outer jamb).
 for(const [cx,pw] of [[cornerSide*(w/2-.925),1.85],[cornerSide*(w/2-8.45),1.80]]){
  box(cx,.01,.04,pw,lobby-.04,.52,terracotta)
  box(cx,.005,.07,pw+.04,.24,.56,plinth)
  const ribs=Math.floor(pw/.26)
  for(let k=0;k<ribs;k++){
   const rx=cx+(k-(ribs-1)/2)*.26
   box(rx,.25,.31,.045,lobby-.34,.045,rib)
  }
 }
 // Municipal blue-and-white/red address plaque ("大牛房二环路 17号院 1/2/3") on the outer terracotta pier.
 const plaqueX=cornerSide*(w/2-8.45)
 box(plaqueX,2.18,.31,.98,.48,.04,'25345c')
 label(plaqueX,2.21,.34,.94,.44,(c,W,H)=>{
  c.fillStyle='#172c6e';c.fillRect(0,0,W,H);c.fillStyle='#ffffff';c.fillRect(W*.68,0,W*.32,H)
  text(c,'大牛房二环路',W*.34,H*.26,H*.18,'#ffffff');text(c,'17 号 院',W*.34,H*.7,H*.36,'#ffffff')
  text(c,id.slice(1),W*.84,H*.54,H*.68,'#c3392e')
 },256,120)

 // 2. Recessed 2.15 m illuminated apartment lobby interior behind clear floor-to-ceiling storefront glass.
 at(entryX,0,0,()=>{
  slab(0,.038,-1.04,5.72,2.22,'e6e0d5','pave',2.4)
  slab(0,3.88,-1.04,5.72,2.22,soffit)
  box(0,.02,-2.12,5.76,3.92,.14,'c8885e')
  for(const s of [-1,1])box(s*2.86,.02,-1.05,.12,3.92,2.2,'d8d2c7')
  // Vertical warm-oak feature slats & illuminated building badge on lobby back wall.
  for(let k=-9;k<=9;k++)box(k*.27,.04,-2.03,.055,3.82,.05,'a5663f')
  box(-cornerSide*.85,1.45,-1.99,2.35,1.12,.06,'2f373f')
  label(-cornerSide*.85,1.52,-1.95,2.2,.98,(c,W,H)=>{
   text(c,id,W*.26,H*.52,H*.66,'#f6d4a8',undefined,700)
   text(c,'人才公寓',W*.68,H*.40,H*.26,'#ffffff',undefined,600)
   text(c,'TALENT APARTMENT',W*.68,H*.70,H*.12,'#cbd5dc',undefined,600)
  },512,224)
  // Stone concierge desk & smart parcel locker bank.
  box(-cornerSide*1.18,.04,-1.35,1.95,.98,.58,'ded8ce')
  box(-cornerSide*1.18,1.02,-1.35,2.03,.06,.64,'6b5344')
  box(cornerSide*2.52,.04,-1.08,.48,2.18,1.48,'434c54')
  for(let r=0;r<4;r++)for(let col=0;col<3;col++){
   plane(cornerSide*2.27,.32+r*.46,-.62-col*.44,.38,.40,r===1&&col===1?'9fd8f5':'59646e',r===1&&col===1?'lit':'solid')
  }
  for(const lx of [-1.65,0,1.65])box(lx,3.85,-1.05,1.08,.03,.14,'fff3da','lit')

  // 3. Recessed black-anodized double glass doors + clear sidelights + clerestory transom at z = -0.18.
  box(0,3.90,-.06,5.74,.68,.38,'494b4d')
  box(0,2.86,-.16,5.72,.08,.11,charcoal)
  box(0,3.84,-.16,5.72,.08,.12,charcoal)
  // Clear transom glazing.
  for(const tx of [-1.96,0,1.96])plane(tx,2.92,-.17,1.82,.90,'4b6678','glass')
  // Left & right floor-to-ceiling sidelight bays.
  for(const s of [-1,1]){
   box(s*2.83,.03,-.16,.09,3.84,.12,charcoal)
   box(s*1.18,.03,-.16,.085,3.84,.12,charcoal)
   plane(s*2.01,.09,-.17,1.58,2.75,'445f71','glass')
   box(s*2.01,.03,-.16,1.62,.08,.10,'585b5e')
   // Double glass door leaves + brushed champagne vertical pull bars.
   plane(s*.57,.08,-.15,1.08,2.76,'395364','glass')
   box(s*.57,.03,-.14,1.10,.10,.07,charcoal)
   box(s*.57,2.78,-.14,1.10,.07,.07,charcoal)
   box(s*1.10,.03,-.14,.055,2.82,.07,charcoal)
   box(s*.03,.03,-.14,.045,2.82,.07,charcoal)
   box(s*.16,.86,-.06,.04,1.26,.06,'dfd0b8')
  }
  // Recessed lobby door collider at z = -0.26 so walkers can step onto the covered threshold without snagging.
  block(0,-.26,5.8,.28,lobby,0,false)

  // 4. Granite entrance threshold terrace, dark welcome mat, facial-recognition pedestal & twin-post black lamp.
  slab(0,.036,.95,9.2,2.15,'72706d','pave',3.2)
  slab(0,.042,.46,2.56,1.06,'37393c')
  // Facial-recognition / card-reader bollard beside right door jamb.
  box(1.48,.04,.82,.14,1.12,.14,'262d34')
  box(1.48,1.08,.88,.18,.24,.10,'1c2329')
  plane(1.48,1.11,.935,.13,.17,'bfeaff','lit')
  // Signature twin-post black courtyard lamp (seen in step_1592_shot_1_bd_c3_photo2_modal.png).
  for(const p of [-.14,.14])pole(-cornerSide*3.35,.04,1.65,p===.14?.038:.038,3.25,'23282d',8)
  for(const p of [-.14,.14])box(-cornerSide*3.35+p,.04,1.65,.065,3.22,.065,'23282d')
  box(-cornerSide*3.35,3.24,1.65,.46,.08,.18,'23282d')
  box(-cornerSide*3.35,3.19,1.65,.36,.035,.12,'fff1d0','lit')
 })

 // 5. Cantilevered dark-charcoal architectural metal corner canopy (no spindly street posts!).
 const canW=9.05,canX=xCorner-cornerSide*(.38+canW/2)
 box(canX,3.58,.96,canW,.24,1.92,charcoal)
 box(canX,3.82,.98,canW+.08,.055,1.96,'b9b4ab')
 slab(canX,3.575,.94,canW-.16,1.80,soffit)
 for(const s of [-1,1])box(canX+s*2.05,3.555,1.02,3.2,.03,.11,'fff3d8','lit')
 label(entryX,3.61,1.93,3.2,.20,(c,W,H)=>{
  text(c,id+'  公寓大堂',W/2,H*.54,H*.68,'#f7f4ee',undefined,700,W*.94)
 },512,64)
 shade(entryX,1.1,6.4,.033,3.2)
}

// Matching terracotta pier & cantilevered L-canopy return wrapping onto the adjacent corner wing wall.
function cornerReturn(w,returnSide){
 const terracotta='b97249',rib='985a37',charcoal='303840',plinth='474749',soffit='cfa074'
 const xCorner=returnSide*w/2
 const pierX=xCorner-returnSide*1.05
 box(pierX,.01,.04,2.10,lobby-.04,.52,terracotta)
 box(pierX,.005,.07,2.14,.24,.56,plinth)
 for(let k=-3;k<=3;k++)box(pierX+k*.27,.25,.31,.045,lobby-.34,.045,rib)
 const canW=4.15,canX=xCorner-returnSide*(1.38+canW/2)
 box(canX,3.58,.78,canW,.24,1.56,charcoal)
 box(canX,3.82,.80,canW+.06,.055,1.60,'b9b4ab')
 slab(canX,3.575,.76,canW-.14,1.46,soffit)
 box(canX,3.555,.82,2.6,.03,.10,'fff3d8','lit')
}
function roofPlant(w){
 const y=top-.29
 box(0,y,-7,7.45,2.15,5.36,'dcd7ce')
 box(0,y+2.15,-7,7.65,.14,5.56,sill)
 for(const x of [-2.3,2.3]){
  plane(x,y+.6,-4.3,1.9,1.21,frame)
  for(let j=0;j<8;j++)plane(x,y+.65+j*.14,-4.275,1.86,.044,'858587')
 }
 for(const x of [-.21,.21])box(x,y,-4.1,.055,3.04,.05,frame)
 for(let i=0;i<10;i++)box(0,y+.2+.29*i,-4.09,.45,.039,.04,frame)
 for(let i=5.4;i<w/2-7;i+=3.1){
  box(i,y,-6.3,2.29,1.11,1.38,'aaa8a0')
  for(const j of [-.49,.49])pole(i+j,y+1.1,-6.3,.46,.09,'4e5557',8)
  box(i,y,-9.1,3.13,.49,.68,'b4b5b4')
 }
}
// A folded metal reveal has a visible underside, a drip cap and recessed jambs.
function surround(x,y,w,c){
 const l=x-w/2,r=x+w/2,h=2.83,d=.54
 plane(x,y,.028,w,h,c)
 for(const s of [-1,1]){
  const a=x+s*w/2
  box(a,y+.02,d/2,.087,h,d,c)
 }
 box(x,y+h-.06,.32,w+.12,.1,.69,c)
 box(x,y-.05,.32,w+.23,.12,.71,sill)
 plane(x,y+.08,.031,r-l-.15,.048,tint(c,.65))
 if(w>4.2&&Math.cos(x*.4+y)>.49){
  plane(x,y+.084,.627,w-.1,.946,'80acb4','rail')
  box(x,y+1.033,.626,w-.1,.042,.051,'797b76')
  for(let j=-1;j<=1;j++)box(x+j*(w/2-.674),y+.077,.625,.032,.96,.05,'888783')
 }
}
function windowBay(x,y,width,accent,vent){
 const w=width*(vent?.668:.81),h=1.98,z=accent?.07:-.15
 if(vent){
  plane(x+width*.335,y,accent?.064:-.11,width*.15,h,wall)
  x-=width*.067
 }
 if(!accent){
  const a=x-w/2,b=x+w/2
  face([[a,y,0],[a,y,z],[a,y+h,z],[a,y+h,0]],'d3cfc8')
  face([[b,y,z],[b,y,0],[b,y+h,0],[b,y+h,z]],'d3cfc8')
 }
 const glass=sky[Math.floor(random()*sky.length)]
 plane(x,y,z,w,h,frame)
 plane(x,y+.063,z+.01,w-.15,h-.134,glass,'glass')
 const split=x+(random()<.5?-.14:.14)*w
 plane(split,y,z+.029,.058,h,frame)
 plane(split+(split>x?1:-1)*.176*w,y+.98,z+.033,.35*w,.058,frame)
 if(random()<.21)plane(x,y+1.83,z+.023,w-.17,.08,'8e9698')
 if(vent){
  const vx=x+width*.51
  plane(vx,y,.088,width*.247,h,'363436')
  for(let j=0;j<15;j++)plane(vx,y+.052+j*.13,.098,width*.236,.052,'746f69')
 }
}
// Pairs of projecting windows visible from the top of the court.
const courtBays={
 C2:{2:[10,9,10,9,11]},
 C1:{9:[0,4,0,3,0],15:[13,9,13,7,12]}
}
function elevation(w,id,entryCorner,lReturnSide,badge,plant,returnWall,side){
 const n=Math.max(3,Math.round((w-.6)/2.73)),pitch=(w-.6)/n
 const feature=courtBays[id]?.[side]
 const openGap=entryCorner?[Math.min(entryCorner*w/2,entryCorner*(w/2-9.35)),Math.max(entryCorner*w/2,entryCorner*(w/2-9.35))]:null
 for(const [l,r] of outsideOpening(-w/2,w/2,openGap)){
  const segW=r-l,segX=(l+r)/2
  block(segX,-.25,segW,.57,top,0,false)
  plane(segX,-.08,-.22,segW,lobby+.09,'18242c')
  plane(segX,.11,-.143,segW,3.64,'344a56','glass')
  box(segX,.005,-.05,segW,.18,.45,'615c55')
  box(segX,3.52,-.06,segW,1.09,.37,'504f4d')
  plane(segX,2.84,-.087,segW,.094,frame)
 }
 if(openGap)block(0,-.25,w,.57,top,lobby,false)
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*pitch
  const inGap=openGap&&x>openGap[0]-.25&&x<openGap[1]+.25
  if(!inGap){
   if(i%3===0||i===n)box(x,.08,-.025,.46,4.56,.58,i%2?brass:'716962')
   else plane(x,.13,-.09,.09,3.46,frame)
  }
  const xm=x-pitch*.25
  if(i>0&&!(openGap&&xm>openGap[0]-.15&&xm<openGap[1]+.15))plane(xm,.14,-.114,.06,3.42,frame)
 }
 if(entryCorner)cornerLobby(id,w,entryCorner)
 if(lReturnSide)cornerReturn(w,lReturnSide)
 plane(0,lobby,-.26,w,top-lobby,'283238')
 // Bands, jambs and sills make continuous wall returns around the inset glass.
 plane(0,lobby,0,w,.84,wall)
 for(let j=0;j<=n;j+=2)plane((j-n/2)*pitch,lobby,.007,.025,top-lobby,joint)
 for(let f=0;f<5;f++){
  const y=lobby+f*storey
  plane(0,y+2.82,0,w,f===4?top-y-2.82:storey-1.98,wall)
  slab(0,y+.84,-.059,w,.2,'ccc9c3')
  face([[-w/2,y+2.82,-.16],[w/2,y+2.82,-.16],[w/2,y+2.82,0],[-w/2,y+2.82,0]],'b8b1a8')
  for(let j=0;j<=n;j++){
   const edge=j===0?-.15:j===n?.15:0
   plane((j-n/2)*pitch+edge,y+.84,0,pitch*.19+2*Math.abs(edge),1.98,wall)
  }
  plane(0,y+.06,.009,w,.029,joint)
  plane(0,y+.53,.009,w,.023,'cdc8c2')
  const corner=(badge||returnWall)&&f%2===0
  let remaining=0
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*pitch
   const turn=corner&&(badge?j===n-1:j===0)
   if(turn){
    const side=badge?1:-1
    const c=f===2?'956b54':id==='C3'?'c48c44':id==='C1'?'adb76c':'468aa9'
    remaining=1
    surround(x+side*.406,y+.48,pitch+.812,c)
   }else if(feature&&j===feature[f]){
    remaining=2
    const color=f===2?'966950':id==='C2'?'448cac':side===9?'bf8a42':'a6b66b'
    surround(x+pitch*.5,y+.48,pitch*2-.06,color)
   }else if(!feature&&!remaining&&(j<n-2||!corner)&&(badge?bays[id][f].includes(j):random()<.092)){
    remaining=j<n-1&&(badge||random()<.76)?2:1
    const c=random()<.68?(id==='C3'?'c68d46':id==='C1'?'afbb6c':'438da8'):'986d54'
    surround(x+(remaining-1)*pitch*.5,y+.48,pitch*remaining-.06,c)
   }
   windowBay(x,y+.84,pitch,remaining>0,j<n-1&&(j%3===1||remaining===2))
   if(remaining)remaining--
  }
 }
 box(0,top-.36,-.12,w,.36,.24,'dedad1')
 box(0,top,-.11,w+.035,.049,.33,'aaa79f')
 if(badge)sign((id==='C2'?-1:1)*(w/2-2.1),id)
 if(plant)roofPlant(w)
}
function escapeStair(){
 at(.42,.12,0,()=>{
  const w=5.62,d=3.28
  block(0,d/2,w+.43,d,top,0,false)
  box(0,0,.2,w,top,.27,'484748')
  for(const s of [-1,1]){
   box(s*2.88,0,d/2,.29,top,d+.18,'b1a9a0')
   box(s*2.88,0,d+.108,.29,top,.09,'926f5f')
  }
  box(0,top-.37,d/2,w+.12,.38,d+.24,'c6c1bd')
  for(let k=0;k<6;k++){
   const a=k===0?0:lobby+(k-1)*storey,dy=(k===0?lobby:storey)/2
   box(-2.16,a-.192,1.8,1.33,.191,2.81,'adaba4')
   box(2.16,a+dy-.192,1.8,1.33,.191,2.81,'aaa7a0')
   for(const s of [1,-1]){
    const z=s===1?1.03:2.49,y=s===1?a:a+dy
    for(let j=0;j<11;j++)box(s*((j+.5)*3.07/11-1.535),y+dy*(j+1)/11-.204,z,.281,.213,1.3,'d0ccc5')
    for(const t of [-1,1]){
     const edge=z+.63*t
     beam([-1.535*s,y-.23,edge],[1.535*s,y+dy-.23,edge],.118,'bcb8b1')
     beam([-1.535*s,y+.97,edge],[1.535*s,y+dy+.97,edge],.033,'989792')
     for(let j=0;j<8;j++)box(s*(j*3.07/8-1.535),y+dy*j/8,edge,.032,.98,.032,'71716f')
    }
   }
  }
  for(let k=-9;k<=9;k++)box(k*.285,.055,d,.052,top-.29,.157,'797875')
  box(3.83,0,d/2,1.8,top,d+.18,'c4c0bc')
  block(3.83,d/2,1.8,d+.18,top,0,false)
  box(3.34,0,d+.098,.25,top,.137,'936650')
  label(4.06,1.66,d+.107,1.13,1.27,(c,W,H)=>{
   text(c,'C2',W/2,H*.48,121,'#643e34')
   text(c,'公寓',W/2,H*.84,50,'#684e45')
  },231,266)
 })
}
function complex(pts,id,doorSpec,badge,plants){
 section(id+' · Apartments')
 footprints.push(pts)
 poly(pts,top-.31,'fbf7f0','roof',0,7.2)
 pts.forEach((p,i)=>{
  const next=(i+1)%pts.length
  const entryCorner=doorSpec.edge===i?doorSpec.corner:0
  const lReturnSide=doorSpec.returnEdge===i?doorSpec.returnSide:0
  span(pts[next],p,w=>{
   elevation(w,id,entryCorner,lReturnSide,badge===i,plants.includes(i),badge===next,i)
   if(id==='C2'&&i===2)escapeStair()
  })
 })
}
function grove(x,z,angle,w,d){
 at(x,z,angle,()=>{
  bed(0,0,w,d,.034)
  hedge(0,-d*.5+.68,w-.7,.85,.19,.68,'79904d')
  for(let i=-w/2+1.5;i<w/2-.48;i+=4.75){
   tree(i,random()-.6,5.2+random()*3.6,.19,random()<.23?1:0,w<16?1:0)
   shrub(i+.35,d/2-.85,1.09,.19,'819b42')
  }
  if(w>8)bench(0,d/2+.58,.041)
 })
}
function court(x,z,a,w,d){
 at(x,z,a,()=>{
  slab(0,.033,0,w,d,'d1cbc4','pave',4.8)
  for(let s of [-1,1]){
   slab(0,.037,s*(d*.5-.28),w,.29,'857f78')
   slab(s*(w*.5-.28),.038,0,.29,d,'857f78')
   grove(s*w*.281,0,PI/2,d-4,3.42)
   lamp(s*w*.25,s*(d/2-1.24),.04,3.63)
  }
 })
}
function tableTennis(){
 const legs='a42932'
 block(0,0,1.54,2.74,.94,.03,false)
 shade(0,0,3.64,.046,2.54)
 box(0,.729,0,1.53,.078,2.74,'24468a')
 slab(0,.81,0,1.517,2.736,'405b9f')
 face([[-.856,.814,0],[.856,.814,0],[.856,.968,0],[-.856,.968,0]],'b14d52','rail')
 for(let s of [-1,1]){
  slab(s*.748,.812,0,.018,2.712,'ddd8cd')
  slab(0,.812,s*1.35,1.496,.021,'ddd8cd')
  pole(s*.862,.76,0,.017,.212,legs,7)
  box(s*.71,.677,0,.05,.051,2.37,'333a4b')
  const point=t=>[s*.567,.058+.526*(1-t*t),t*1.006]
  for(let j=0;j<12;j++)beam(point(j/6-1),point((j+1)/6-1),.033,legs)
  for(let t of [-1,1]){
   beam(point(t*.58),[s*.567,.731,t*.857],.028,legs)
   box(s*.567,.046,t*1.011,.129,.018,.139,'434448')
  }
  beam([-.567,.365,s*.64],[.567,.365,s*.64],.026,legs)
 }
 slab(0,.813,0,.012,2.69,'dedcd6')
 box(0,.964,0,1.73,.012,.021,'ca4147')
 for(let i=-39;i<=39;i++)plane(i*.0216,.816,.004,.008,.152,'ad333b')
}
// Sparsely foliated trees behind the tables, with whitewashed trunks.
function autumnTree(x,z,h){
 const y=.052
 pole(x,y,z,.142,.83,'d8d3c7',7,.118)
 pole(x,y+.83,z,.118,h*.82-.83,'5e5246',7,.034)
 block(x,z,.25,.25,h,y,false)
 shade(x,z,3.1,y)
 for(let j=0;j<18;j++){
  const u=j/18,a=j*2.4,r=1.58-.86*u,c=Math.cos(a),s=Math.sin(a)
  const p=[x+c*r*.74,h*(.44+u*.42),z+s*r*.5]
  const q=[x+c*r,h*(.53+u*.5),z+s*r*.65]
  beam([x,h*(.27+u*.54),z],p,.047,'574b40','solid',.025)
  beam(p,q,.028,'584b41','solid',.012)
  for(let t of [-1,1]){
   const tip=[q[0]+s*.61*t,q[1]-.32,q[2]-c*.47*t]
   beam(p,tip,.014,'514135','solid',.005)
   const [X,Y,Z]=t===1?q:tip
   for(let k=0;k<3;k++){
    const w=.36+(j%3)*.079,u=a+t*.71+k*1.92
    const dx=w*Math.sin(u),dz=w*.67*Math.cos(u)
    const px=X+dz,py=Y+.36*(k-1),pz=Z-dx
    face([[px-dx,py-w,pz-dz],[px+dx,py-w,pz+dz],[px+dx,py+w,pz+dz],[px-dx,py+w,pz-dz]],
     j%3===1?'ae5c3e':t===1?'a95a44':'ac7451','leaf',undefined,[-dz,.52,dx])
   }
  }
 }
}
function exercise(){
 const cobalt='1a48a0',yellow='eba939'
 // Relocated into the C1–C2 residential courtyard garden so C2's West recessed corner
 // entrance plaza (edges 13–14) and C2–C3 commercial court remain 100% unobstructed.
 at(190.5,-99.0,1.42,()=>{
  slab(0,.045,0,13.6,8.8,'ccc7bc','pave',3.51)
  for(let s of [-1,1]){
   at(s*3.4,0,0,tableTennis)
   bench(s*3.6,-3.4,.051)
  }
 })
 at(154.0,-112.0,.15,()=>{
  slab(0,.044,0,15.2,9.2,'dbd6cb','pave',3.62)
  for(const s of [-1,1]){
   const x=s*3.65
   slab(x,.051,0,6.1,7.6,'414a43')
   for(let k=0;k<2;k++){
    const z=(k-.5)*3.7
    if(s<0){
     for(let i=-1;i<=1;i++){
      const u=x+i*1.55,h=i===1?1.74:2.34
      pole(u,.054,z,.072,h,cobalt)
      pole(u,h+.054,z,.075,.044,'c64444',8,.044)
      if(i)beam([u,h,z],[x,h,z],.021,yellow)
     }
     block(x,z,3.2,.19,2.41,.034,false)
    }else{
     for(const t of [-1,1]){
      const v=z+t*.36
      for(const j of [-1,0,1]){
       pole(x+j*1.5,.054,v,.063,1.23,cobalt)
       pole(x+j*1.5,1.284,v,.027,.183,yellow)
      }
      beam([x-1.58,1.465,v],[x+1.58,1.465,v],.033,yellow)
      block(x,v,3.16,.11,1.46,.041,false)
     }
    }
   }
  }
 })
}
function walks(){
 // Wide, flat 1F pedestrian street & plaza between C2 and C3 (x ∈ [96, 116]), perimeter walks,
 // and dedicated arrival walks straight into C1 NE corner, C2 West corner, and C3 South corner lobbies.
 for(const line of [[[83.8,-56.4],[101,-68],[114.5,-75.4]],
                    [[108,-82],[117.5,-67.2]],
                    [[114.5,-75.4],[119.5,-66.5],[146.0,-73.8]],
                    [[114.5,-75.4],[113.5,-84.2],[145.5,-92.4],[168.4,-88.2]],
                    [[188.8,-72.2],[196,-82],[205,-137]],
                    [[155.0,-53],[162,-51],[165,-34],[179,-23],[202,-5]],
                    [[87.2,-55.8],[104,-43.2],[104,-26],[98,-2]],
                    [[133.0,-35.4],[122.5,-31.1],[104.0,-24.5]],
                    [[226.2,-95.0],[238.0,-92.9],[255.0,-89.8],[262.0,-135.0]],
                    [[120.6,-110.9],[115.5,-123.6],[108.0,-145.6],[112,-178]]]){
  for(let i=1;i<line.length;i++)span(line[i-1],line[i],w=>{
   const y=.031+.0002*i
   slab(0,y,0,w+.11,4.6,'cbc8bf','pave',3.84)
   for(const s of [-1,1])slab(0,y+.001,s*2.1,w-.82,.18,'93918a')
   if(i>1)pole(-w*.5,.022,0,2.3,.01,'c4bfb8',20)
  })
 }
}
function serviceLane(){
 // Roadside tree colonnade along the North perimeter segment of roads[2] (roadbed & curbs are unified in approach.js).
 span([135,-156.5],[265,-139],w=>{
  for(const s of [-1,1]){
   for(let x=7-w/2;x<w/2-5;x+=11)tree(x,s*6.5,6.2+random()*3.1,.04,0,0)
  }
 })
 // Streetlights along the North side of the C2–C7–C6 E–W internal street.
 for(const [lx,lz] of [[71.6,-110.0],[73.0,-92.0],[77.8,-75.0],[85.6,-48.0]])lamp(lx,lz,.03,5.2)
}
export function north(){
 seed=551
 section('North · Courts')
 // Trim northOuter strictly North/East of the C2–C7 T-junction & E–W internal street so zero paving triangles
 // cross the dark-asphalt street or the NE green buffer around C2's SW wing (step_2092_shot_1).
 const northOuter=[[89,-36],[82,-64],[96,-81],[81,-123],[107,-134],[132,-151],[262,-133],[254,-88],[225,-56],[196,-4],[164,34],[116,-8]]
 const northVerts=northOuter.concat(northVoid)
 const loop=pts=>pts.map(([x,z])=>new Vector2(x,z))
 for(const ids of ShapeUtils.triangulateShape(loop(northOuter),[loop(northVoid)])){
  let [a,b,d]=ids.map(i=>northVerts[i])
  if((b[0]-a[0])*(d[1]-a[1])>(d[0]-a[0])*(b[1]-a[1]))[b,d]=[d,b]
  const tri=[a,b,d]
  face(tri.map(([x,z])=>[x,.028,z]),'e3dfd7','pave',tri.flatMap(([x,z])=>[x/5.76,-z/5.76]),[0,1,0])
 }
 // True recessed corner apartment entrances (Baidu 21z & real photos step_1592_shot_1 / step_1915_shot_1):
 // - C1: North-East recessed corner pocket (edge 5 wrapping onto edge 6 at vertex 6 [224.3,-90.6])
 // - C2: West recessed corner pocket (edge 13 wrapping onto edge 14 at vertex 14 [125.4,-111.6])
 // - C3: South recessed corner pocket (edge 10 wrapping onto edge 9 at vertex 10 [135.8,-31.5])
 complex(east,'C1',{edge:5,corner:-1,returnEdge:6,returnSide:1},1,[0,7,15])
 complex(west,'C2',{edge:13,corner:-1,returnEdge:14,returnSide:1},9,[0,2,8])
 complex(south,'C3',{edge:10,corner:1,returnEdge:9,returnSide:-1},14,[0,8,15])
 section('North · Courts')
 court(209.2,-63,.68,16,16)
 court(159,-8,.68,15,14)
 // Paved granite arrival forecourts & flanking low boxwood planters in C1 NE, C2 West, and C3 South corner pockets.
 for(const [fx,fz,fa,fw,fd] of [[235.5,-94.0,.18,18.0,11.6],[116.2,-119.5,-1.19,16.8,11.6],[123.5,-31.8,-1.18,16.4,11.2]]){
  at(fx,fz,fa,()=>{
   slab(0,.032,0,fw,fd,'d6d1c8','pave',4.4)
   for(const s of [-1,1])slab(0,.034,s*(fd/2-.22),fw-.4,.22,'8d8982')
  })
 }
 grove(236.5,-104.4,.18,8.4,2.8)
 grove(105.2,-116.8,.38,6.2,2.8)
 grove(121.5,-42.6,.39,5.8,2.8)
 grove(172,-48,.86,16,5)
 grove(190.5,-86.5,.15,7.5,3.4)
 grove(198,-121,-1.42,21,4)
 grove(84.5,-129.0,-.36,7.8,2.8)
 grove(101.5,-136.8,-.38,8.8,2.8)
 grove(142,-146,.15,21,3.7)
 grove(225,-131,.15,33,4)
 grove(254,-80,-1.1,12,4)
 grove(229,-34,-.89,23,3.6)
 grove(196,-16,.66,18,3.8)
 grove(116,-2,.72,14,3.2)
 grove(96,-33,1.24,18,4)
 grove(111,8,.68,19,5)
 grove(138,21,.68,20,4)
 grove(180,-38,-.88,12,4)
 walks()
 serviceLane()
 exercise()
 lowerNorth()
}
