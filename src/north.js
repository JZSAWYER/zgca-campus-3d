import {northVoid,lowerNorth} from './lowerNorth.js'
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
function canopy(){
 box(0,3.39,1.55,7.6,.23,3.65,'6a5346')
 box(0,3.57,1.57,7.7,.09,3.72,'c6bcac')
 for(const s of [-1,1]){
  box(s*3.5,.03,3.05,.14,3.37,.14,brass)
  box(s*1.78,.02,.04,.55,3.38,.48,brass)
  plane(s*.76,.12,.06,1.38,2.84,'405565','glass')
  box(s*.12,.89,.21,.045,1.32,.052,'dbc9af')
  box(s*1.56,3.365,1.64,2.69,.036,.108,'fff1d7','lit')
 }
 box(0,2.96,.09,3.12,.075,.07,frame)
 box(0,.11,.09,.074,2.85,.07,frame)
 slab(0,.052,1.43,3.54,2.23,'545354')
 shade(0,1.6,6,.035,10)
}
function roofPlant(w){
 const y=top-.29
 // Walkway, roof curb and the two parallel runs of condenser cabinets.
 // The units stand clear of the perimeter and the narrow courtyard slots.
 const long=w-14.6
 box(0,y-.016,-7,long,.066,6.53,'c0bfb9')
 for(const z of [-10.32,-3.68])box(0,y,z,long,.164,.126,'d5d4d0')
 for(let j=-1;j<=1;j++)slab(0,y+.058,-7+j*.44,long-.26,.41,j?'b1afab':'c7c5bc')
 box(0,y,-7,7.45,2.15,5.36,'dcd7ce')
 box(0,y+2.15,-7,7.65,.14,5.56,sill)
 for(let j=-2;j<=2;j++)slab(0,y+2.3,-7+j*.95,7.38,.913,j%2?'d7d3c9':'dcd8d2')
 for(const x of [-2.3,2.3]){
  plane(x,y+.6,-4.3,1.9,1.21,frame)
  for(let j=0;j<8;j++)plane(x,y+.65+j*.14,-4.275,1.86,.044,'858587')
 }
 for(const x of [-.21,.21])box(x,y,-4.1,.055,3.04,.05,frame)
 for(let i=0;i<10;i++)box(0,y+.2+.29*i,-4.09,.45,.039,.04,frame)
 for(let s of [-1,1]){
  const len=long/2-3.8
  if(len<=1.3)continue
  for(let i=0;i<3;i++)box(s*(3.8+len/2),y+.135,-8.44-i*.21,len,.193,.158,i===1?'8f9291':'b7b8b5')
  for(let i=5.36;i<long/2-1.04;i+=2.92){
   const x=s*i
   box(x,y+.06,-5.32,2.26,1.03,1.32,'b6b4ae')
   box(x,y+1.09,-5.32,2.33,.07,1.4,'d2cebf')
   for(const j of [-.513,.513]){
    pole(x+j,y+1.16,-5.32,.421,.049,'4e5657',8)
    pole(x+j,y+1.209,-5.32,.133,.025,'949790',6)
   }
   for(let j=0;j<3;j++)plane(x,y+.283+j*.21,-4.65,1.99,.089,'777c78')
  }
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
 C2:{2:[10,8,10,7,11]},
 C3:{0:[15,11,15,12,14]},
 C1:{9:[0,4,0,3,0],15:[13,9,13,7,12]}
}
function elevation(w,id,entry,badge,plant,returnWall,side){
 const n=Math.max(3,Math.round((w-.6)/2.73)),pitch=(w-.6)/n
 const feature=courtBays[id]?.[side]
 block(0,-.25,w,.57,top,0,false)
 plane(0,-.08,-.22,w,lobby+.09,'18242c')
 plane(0,.11,-.143,w,3.64,'344a56','glass')
 box(0,.005,-.05,w,.18,.45,'615c55')
 box(0,3.52,-.06,w,1.09,.37,'504f4d')
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*pitch
  if(i%3===0||i===n)box(x,.08,-.025,.46,4.56,.58,i%2?brass:'716962')
  else plane(x,.13,-.09,.09,3.46,frame)
  if(i>0)plane(x-pitch*.25,.14,-.114,.06,3.42,frame)
 }
 plane(0,2.84,-.087,w,.094,frame)
 if(entry)canopy()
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
    const color=f===2?'966950':id==='C2'?'448cac':id==='C3'?'bf8a42':'a6b66b'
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
 at(-8.62,.12,0,()=>{
  const w=5.62,d=3.28
  block(0,d/2,w+.43,d,top,0,false)
  box(0,0,.2,w,top,.27,'484748')
  for(const s of [-1,1]){
   box(s*2.88,0,d/2,.29,top,d+.18,'b1a9a0')
   box(s*2.88,0,d+.108,.29,top,.09,'926f5f')
   for(let j=0;j<6;j++)box(s*3.029,lobby-.04+storey*j,d/2,.021,.046,d+.18,'8a857e')
   box(s*3.041,.031,d-.075,.039,top-.02,.27,'88604e')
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
function complex(pts,id,doors,badge,plants){
 section(id+' · Apartments')
 footprints.push(pts)
 poly(pts,top-.31,'fbf7f0','roof',0,7.2)
 pts.forEach((p,i)=>{
  const next=(i+1)%pts.length
  span(pts[next],p,w=>{
   elevation(w,id,doors.includes(i),badge===i,plants.includes(i),badge===next,i)
   if(id==='C1'&&i===9){
    // The slim blank stair-end panel marks the return of the green wing.
    box(-w/2-.36,0,-.61,1.49,top-.08,2.57,'b8b3af')
    box(-w/2-1.14,0,-.61,.19,top-.22,2.48,'8c6754')
    block(-w/2-.36,-.61,1.49,2.57,top,0,false)
    for(let k=0;k<6;k++)plane(-w/2-.36,lobby-.12+storey*k,.682,1.5,.027,'958981')
   }
   box(0,top-.32,-.24,w,.215,.133,'bdb9af')
   for(const z of [-.54,-1.26])slab(0,top-.298,z,w-.095,.033,'adaa9f')
   for(let x=1.45-w/2;x<w/2-1;x+=2.72)slab(x,top-.297,-.893,.028,.72,'aaa89f')
   if(id==='C2'&&i===2)escapeStair()
  })
 })
}
function courtyardReturns(){
 // The narrow throats between the wings have a lower glazed return.
 // Above it the two roof edges stay separate around the planted courts.
 for(const [id,a,b] of [['C1',east[15],east[10]],['C2',west[3],west[7]]]){
  section(id+' · Apartments')
  span(a,b,w=>{
   const n=Math.max(2,Math.ceil(w/1.42))
   box(0,.016,0,w,lobby-.086,.243,frame)
   block(0,0,w,.31,lobby,0,false)
   for(let s of [-1,1])at(0,s*.145,s<0?PI:0,()=>{
    for(let i=0;i<n;i++){
     const x=(i+.5-n/2)*w/n
     plane(x,.18,.014,w/n-.082,3.81,sky[i%sky.length],'glass')
     box(x,1.56,.022,w/n,.056,.042,frame)
    }
   })
   box(0,lobby-.36,0,w+.11,.39,.93,sill)
   box(0,lobby+.03,0,w+.17,.104,.99,'dfded7')
  })
 }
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
 // A planted strip on the C3 side frames the pedestrian route to the courts.
 at(122.8,-68.11,-.36,()=>{
  bed(0,0,26.8,3.72,.035)
  hedge(0,-1.16,26.37,.79,.182,.48,'784736')
  for(let i=-3;i<=3;i++){
   const x=i*3.82
   if(i%2)autumnTree(x,.25,6.47+i*.21)
   else tree(x,.43,4.96+i*.16,.175,1)
   for(let s of [-1,1])shrub(x+s*.89,.34,1.52,.17,s<0?'70824a':'858c4e')
  }
  for(let x of [-8.2,4.7])bench(x,-2.36,.037)
 })
 at(111.6,-79.7,-.38,()=>{
  slab(0,.045,0,16.7,9.4,'ccc7bc','pave',3.51)
  for(let s of [-1,1]){
   at(s*3.62,0,0,tableTennis)
   at(s*8.08,0,PI/2,()=>hedge(0,0,8.92,.58,.04,.39,'664636'))
   bench(s*4.01,-3.56,.051)
   for(let j=0;j<4;j++)shrub(s*(1.42+j*1.88),-4.87,1.38,.04,'667443')
   autumnTree(s*1.92,-4.71,7.4+s*.44)
   autumnTree(s*6.75,-4.79,8.2-s*.26)
  }
 })
 at(131.3,-86.7,-.38,()=>{
  slab(0,.044,0,16.1,9.48,'dbd6cb','pave',3.62)
  for(const s of [-1,1]){
   const x=s*3.83
   slab(x,.051,0,6.4,8,'414a43')
   for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)slab(x+j*.91,.055,i*.886,.9,.873,i%2?'536554':'4a5d51')
   for(let k=0;k<2;k++){
    const z=(k-.5)*3.93
    if(s<0){
     for(let i=-1;i<=1;i++){
      const u=x+i*1.62,h=i===1?1.74:2.34
      pole(u,.054,z,.072,h,cobalt)
      pole(u,h+.054,z,.075,.044,'c64444',8,.044)
      if(i)beam([u,h,z],[x,h,z],.021,yellow)
     }
     block(x,z,3.34,.19,2.41,.034,false)
    }else{
     for(const t of [-1,1]){
      const v=z+t*.36
      for(const j of [-1,0,1]){
       pole(x+j*1.55,.054,v,.063,1.23,cobalt)
       pole(x+j*1.55,1.284,v,.027,.183,yellow)
      }
      beam([x-1.64,1.465,v],[x+1.64,1.465,v],.033,yellow)
      block(x,v,3.28,.11,1.46,.041,false)
     }
    }
   }
  }
  for(const s of [-1,1]){
   pole(s*.58,.046,4.13,.061,1.72,cobalt)
   pole(s*.58,1.758,4.13,.065,.037,'c54242')
  }
  box(0,.66,4.13,1.15,.994,.058,'d8d6cd')
  label(0,.693,4.171,1.092,.926,(c,w,h)=>{
   text(c,'健身器材安全使用须知',w/2,43,41,'#963c32')
   const lines=['请在使用前检查器材是否完好','运动前请充分热身','请保持安全距离，依次使用','请勿在器材上悬挂物品','爱护公共设施，保持场地整洁']
   lines.forEach((s,i)=>text(c,s,w/2,115+i*52,24,'#544f47'))
   c.fillStyle='#a84a42';c.fillRect(15,h-61,w-30,51)
   text(c,'文明锻炼　安全健身',w/2,h-35,26,'#fff1da')
  },512,434)
  block(0,4.13,1.23,.17,1.74,.043,false)
  hedge(0,-4.56,15.3,.56,.07,.48,'744f46')
  for(const s of [-1,1]){
   at(7.59,s*2,PI/2,()=>hedge(0,0,4.19,.9,.04,.59,'6e4c3a'))
   tree(7.46,s*2,5.27,.05,1)
   pole(7.46,.054,s*2,.119,.72,'e5e0cd',7,.105)
  }
 })
 at(121.7,-83.4,-.38,()=>{
  bed(0,0,3.3,8.68,.035)
  for(let s of [-1,1]){
   shrub(-.03,s*3.35,1.37,.181,'697e4f')
   tree(.02,s*1.78,4.73,.18,1)
  }
  hedge(0,3.9,3.06,.51,.18,.46,'6b4433')
 })
}
function walks(){
 // The diagonal pedestrian street connects the three residences and forks
 // towards the mall. The southwestern end meets the stair from the high line.
 const junction=[139.2,-79]
 for(const line of [[[82.5,-67],[103,-68],junction,[144.8,-86.63]],[[190.2,-74],[196,-82],[205,-137]],
                    [[157.5,-48.2],[161.3,-45.6],[165,-34],[179,-23],[202,-5]],
                    [[94,-66],[104,-26],[98,-2]],[[121,-155],[112,-178]]]){
  for(let i=1;i<line.length;i++)span(line[i-1],line[i],w=>{
   const y=.031+.0002*i
   slab(0,y,0,w+.11,5.46,'cbc8bf','pave',3.84)
   for(const s of [-1,1])slab(0,y+.001,s*2.47,w-.82,.18,'93918a')
  })
 }
 // Resin-bound drop-off apron and stainless bollards by C2.
 at(83.7,-94,-.128,()=>{
  slab(0,.038,0,7.4,16.1,'c8c3bb','pave',3.7)
  for(const s of [-1,1]){
   slab(s*2.99,.039,0,.12,15.7,'888781')
   for(let j=-1;j<2;j++){
    const x=s*2.38,z=5.68+j*1.34
    pole(x,.038,z,.082,.83,'49545b',8)
    pole(x,.736,z,.087,.058,'e9e6d2',8)
   }
  }
 })
}
function serviceLane(){
 const links=[[74.8,-102],[72,-124],[125,-158],[265,-139],[280,-139]]
 for(let i=1;i<links.length;i++)span(links[i-1],links[i],w=>{
  const y=.038+.002*i
  slab(0,y,0,w+.17,7.68,'babac0','road',6)
  if(i>1)pole(-w/2,.02,0,3.84,y-.021,'55545c',18)
  for(let x=2-w/2;x<w/2-1;x+=5)slab(x,y+.012,0,2.16,.122,'ecb24c')
  for(let s of [-1,1]){
   box(0,y,s*3.96,w-.39,.138,.23,'c5c3b7')
   if(i<2||i===2&&s===1||i===4)continue
   for(let x=7-w/2;x<w/2-5;x+=11){
    tree(x,s*6.5,6.2+random()*3.1,.04,0,0)
   }
  }
 })
 at(86,-73,-.128,()=>{
  bed(0,0,3.66,6.25,.02)
  hedge(0,2.48,3.1,.81,.18,.6,'6c8449')
  for(let j=0;j<5;j++)shrub(-1,-2+j,.89,.16,'839248')
 })
 at(82,-46,-.128,()=>{
  for(let k=0;k<9;k++)slab(0,.037,-24+k*.71,7.25,.34,'eeeae0')
  for(let s of [-1,1]){
   if(s===-1)box(-3.97,.023,-33,.22,.125,42,'c9c6be')
   else box(3.97,.023,-15.5,.22,.125,7,'c9c6be')
   for(let j=0;j<3;j++)lamp(s*4.4,-12-17*j,.03,5.3)
  }
 })
}
export function north(){
 seed=551
 section('North · Courts')
 const [a,b,c,d,e,f,g,h]=northVoid
 poly([[88,-36],[77,-124],[126,-151],[265,-133],b,a,h,g,f],.028,'e3dfd7','pave',0,5.76)
 poly([[265,-133],[261,-87],[215,-23],[164,40],[106,-6],[88,-36],f,e,d,c,b],.028,'e3dfd7','pave',0,5.76)
 complex(east,'C1',[0,7],8,[0,7,8,15])
 complex(west,'C2',[7,8],8,[0,1,2,7,8])
 complex(south,'C3',[8],0,[0,8,9,15])
 courtyardReturns()
 section('North · Courts')
 court(154,-112,.15,16,11)
 court(116.5,-120,.15,14,13)
 court(209.2,-63,.68,16,16)
 court(234.5,-94,.15,15,17)
 court(159,-8,.68,15,14)
 grove(125,-39,-.36,7.2,4.1)
 grove(173.85,-44.8,.72,12.5,4.32)
 grove(193,-100,-1.42,11,4)
 grove(198,-121,-1.42,21,4)
 grove(90,-135,-.36,25,4)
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
