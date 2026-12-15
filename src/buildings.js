import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,rnd,tint,pick,PI,tau,path,mats} from './geometry.js'
import {bed,hedge,shrub,tree,shade,lamp,bench} from './garden.js'
const ivory='eee6da',limestone='dfddda',bronze='b77851',copper='cb8a5f',steel='4b4946',black='2c343a'
const panes=['375262','405864','426176','354953','4b6172','3b5969']
const brass=['c38b68','cf9469','b87951','d19e78','c48c63']
export const ang=.128
export function letters(x,y,z,w,h,str,color='#ffffff',shadow=true){
 label(x,y,z,w,h,(c,W,H)=>{
  if(shadow){c.shadowColor='#172131';c.shadowBlur=5;c.shadowOffsetY=5}
  text(c,str,W/2,H*.54,H*.88,color,undefined,650,W*.95)
 },512,Math.round(512*h/w))
}
function doors(x,side){
 at(x,0,0,()=>{
  for(let a of [-1,1]){
   box(a*2.24,.04,.63,.15,4.04,1.42,'965934')
   box(a*2.24,.02,1.35,.045,4.1,.042,'f1c397')
   // Transom and sidelights belong to this doorway, not the curtain wall.
   plane(a*1.893,.034,.118,.571,3.234,'304756','glass')
   for(let y of [1.13,1.74]){
    box(a*1.897,y,.166,.542,.578,.054,'c7a771')
    label(a*1.897,y+.093,.196,.51,.374,(c,W,H)=>{
     c.fillStyle='#efe0b7';c.fillRect(0,0,W,H)
     text(c,y<1.7?'北京中关村学院':'中关村人工智能研究院',W/2,H*.51,H*.162,'#4e4237',undefined,550,W*.93)
    },384,256)
   }
   box(a*1.87,2.93,.17,.56,.025,.21,'fdf2be','lit')
  }
  for(let i=-1;i<=1;i++)plane(i*1.439,3.335,.135,1.429,.63,'324b57','glass')
  for(let k of [-.72,.72])box(k,3.335,.143,.032,.63,.054,steel)
  plane(0,4.113,.133,4.61,.519,'384f61','glass')
  box(0,3.97,.65,4.64,.15,1.46,'915737')
  box(0,4.07,1.39,4.65,.047,.048,'fcd5a8')
  box(0,3.91,.72,3.46,.036,.079,'fff7dd','lit')
  for(let i=0;i<4;i++){
   let u=(i-1.5)*.79
   box(u,.04,.155,.78,3.18,.1,'243741','glass')
   for(let j of [-1,1])box(u+j*.38,.04,.225,.041,3.24,.054,'9c9a91')
   box(u,.05,.22,.78,.14,.045,'696c6e')
   box(u,.98,.23,.77,.055,.06,'b0b7b9')
   let v=u+((i%2)?-.27:.27)
   box(v,.55,.309,.042,1.85,.054,'d8d4c7')
   for(let b of [.61,2.34])box(v,b,.27,.04,.035,.085,'b6b2ae')
  }
  box(0,3.27,.22,3.27,.14,.09,'afb1ac')
  slab(0,.023,.88,3.21,1.24,'373c40')
  for(let i=0;i<15;i++)slab(0,.027,.34+i*.076,3.15,.026,'525454')
  letters(0,4.134,1.316,2.56,.757,side===1?'C5-1':'C9-1')
 })
}
// Split the actual glass, frame and spandrel geometry around openings.
// A tilted sash projects beyond the glazing, so it must fit an uncut bay.
export function outsideOpening(left,right,gap){
 if(!gap||right<=gap[0]||left>=gap[1])return [[left,right]]
 return [[left,gap[0]],[gap[1],right]].filter(([lo,hi])=>hi-lo>.016)
}
function windows(w,h,y,module,deep,style,edge=true,gap=null){
 const n=Math.max(2,Math.round(w/module)),s=w/n
 for(let j=0;j<n;j++){
  const start=j*s-w/2,end=start+s,p=pick(panes)
  const vent=deep&&rnd()<.047
  for(const [a,b] of outsideOpening(start,end,gap)){
   const x=(a+b)*.5,width=b-a
   plane(x,y,.014,width,h,p,'glass',undefined,[.67,.67,1,1])
   box(a+.026,y,.074,.052,h,.145,style===0?'6b6159':black)
   if(!deep)continue
   box(x,y+h*.64,.073,width,.051,.085,'514f4d')
   if(vent&&y>=4&&Math.abs(width-s)<.001){
    const l=x-s*.45,r=x+s*.45,T=y+h*.64,B=T-1.13
    face([[l,B,.42],[r,B,.42],[r,T,.119],[l,T,.119]],'426581','glass')
    for(let u of [l,r])beam([u,B,.42],[u,T,.12],.037,'292f35')
    box(x,B,.42,s*.93,.048,.041,'20282b')
   }
  }
 }
 if(edge)box(w/2,y,.077,.06,h,.154,black)
}
function crosspiece(w,y,z,h,d,color,gap){
 for(const [l,r] of outsideOpening(-w/2,w/2,gap))box((l+r)*.5,y,z,r-l,h,d,color)
}
function mainFront(w,side,rear=false,short=false,num=side===1?'5':'9',outerGable=false){
 // Four storeys set between a continuous sill and a coping line.
 const h=18.9
 box(0,0,-.35,w,h,.655,'bdb8ae')
 const entry=side*(-w/2+5.35)
 const threshold=!short&&!rear?[entry-2.3,entry+2.3]:null
 const landing=short&&side===1?[-6.64,-.54]:null
 windows(w,4.61,0,1.62,true,1,true,threshold)
 windows(w,4.61,4.62,1.62,true,1)
 windows(w,4.43,9.36,1.54,true,0,true,landing)
 windows(w,4.43,13.8,1.54,true,0)
 for(let y of [4.05,8.59,13.09])crosspiece(w,y,.072,.55,.092,'374650',y===4.05?threshold:null)
 for(let y of [0,4.61,9.25,13.76])crosspiece(w,y,.123,.085,.16,'726b62',y===0?threshold:null)
 const mid=short?0:(rear?2.1*side:-.3*side),sw=short?w*.56:w*.47
 at(mid,0,0,()=>{
  if(!short)for(let y of [0,3.64,8.14])box(0,y,.155,sw,y===0?.57:1.41,.25,limestone)
  const n=Math.round(sw/3.46)
  if(!short)for(let j=0;j<=n;j++)box(-sw/2+j*sw/n,0,.147,j%3===0?1.04:.62,9.22,.267,limestone)
  for(let i of [-1,1])box(i*(sw*.5+.84),0,.15,1.25,9.24,.27,'b77450')
 })
 if(threshold)doors(entry,num==='5'?1:-1)
 const n=Math.round((w-2.4)/1.53)
 for(let j=0;j<n;j++){
  let u=-w/2+1.2+(j+.5)*(w-2.4)/n
  let idx=side===1?j:n-1-j
  let a=!short&&[1,4,7,11,14,17,20,22,25,28,31,35,38,41].includes(idx)
  if(a||!short&&idx%8===6){
   let width=a?1.08:.54,shift=pick([-.32,0,.32])
   box(u+shift,9.37,.16,width,4.39,.19,pick(brass))
   box(u-shift,13.76,.16,width,4.42,.19,pick(brass))
   if(a&&idx%3===1)box(u,13.73,.27,1.83,.024,.03,'73472c')
  }
  let dep=short?.185:idx%4===1?.73:.48
  box(u-.724,9.3,.1+dep*.5,.084,8.97,dep,'ab7150')
  box(u-.724,9.31,.106+dep,short?.055:.098,8.9,.043,short?'654632':'dfac84')
  if(!short&&idx%3!==0)box(u-.697,9.41,.548,.078,pick([3.47,4.18,5.12,6.19]),.34,'966247')
 }
 for(let i of [-1,1]){
  box(i*(w/2-.76),9.24,.205,1.52,9.61,.73,ivory)
  for(let y of [12.29,15.44,18.14])box(i*(w/2-.76),y,.571,1.52,.023,.009,'aa9987')
 }
 box(0,8.92,.23,w+.38,.7,1.6,'decebb')
 box(0,8.9,.963,w+.42,.044,.11,'c4a581')
 box(0,18.13,.27,w+.42,.91,1.74,'efdfcc')
 box(0,19.04,.24,w+.45,.073,1.81,'e6d9ca')
 for(let i=1;i<w/2.55;i++){
  let u=i*2.55-w*.5
  box(u,18.16,1.145,.017,.87,.014,'b6a491')
  box(u,8.93,1.036,.019,.67,.014,'ab9583')
 }
 if(short&&outerGable){
  letters(side*(w/2-2.2),17.0,.62,2.45,1.52,'C'+num)
  label(side*(w/2-1.9),9.98,.58,1.26,.58,(c,W,H)=>{
   c.fillStyle='#172c6e';c.fillRect(0,0,W,H);c.fillStyle='white';c.fillRect(W*.69,0,W*.31,H)
   text(c,'大牛房二环路',W*.34,55,43,'white');text(c,'17 号 院',W*.34,159,92,'white');text(c,num,W*.84,H*.51,170,'#c3392e')
  },512,232)
 }
 if(!short){
  letters(side*(w/2-1.62),17.0,.93,2.57,1.6,'C'+num)
  if(!rear){
   label(side*(w/2-.8),9.98,.68,1.26,.58,(c,W,H)=>{
    c.fillStyle='#172c6e';c.fillRect(0,0,W,H);c.fillStyle='white';c.fillRect(W*.69,0,W*.31,H)
    text(c,'大牛房二环路',W*.34,55,43,'white');text(c,'17 号 院',W*.34,159,92,'white');text(c,num,W*.84,H*.51,170,'#c3392e')
   },512,232)
  }
 }
}
function roof(w,d,Y){
 slab(0,Y,-d/2,w-.36,d-.36,'fafafa','roof',9.6)
 for(let s of [-1,1]){
  box(s*(w/2-.21),Y,-d/2,.35,.66,d,'c1bcb1')
  box(0,Y,-d/2+s*(d/2-.22),w,.66,.35,'d9d2c4')
  box(0,Y+.65,-d/2+s*(d/2-.22),w,.08,.47,'f1ece7')
 }
 box(0,Y,-d*.48,w*.49,2.24,d*.26,'cfcac4')
 box(0,Y+2.24,-d*.48,w*.49+.42,.19,d*.26+.38,'f3ece0')
 for(let i=-3;i<=3;i++){
  box(i*2.87,Y,-d*.73,2.4,1.43,2.34,'a9aba7')
  pole(i*2.87,Y+1.43,-d*.73,.85,.08,'455157',16)
  for(let j=0;j<4;j++)at(i*2.87,-d*.73,j*PI*.25,()=>box(0,Y+1.51,0,1.6,.04,.06,'9fa6a3'))
 }
 for(let s of [-1,1])for(let j=0;j<3;j++)box(0,Y+.16+j*.53,-d*.48+s*(d*.13+.004),w*.45,.16,.15,'737a79')
 for(let x of [-.38,.36]){
  box(w*x,Y,-d/2,w*.095,1.38,d*.49,'d8d8d2')
  for(let i=0;i<8;i++)box(w*x,Y+1.39,-d*.7+i*1.7,w*.09,.04,1.49,'a4b2b2')
 }
}
export function c5(){
 for(let s of [1,-1]){
  section(s===1?'C5-1':'C9-1')
  let w=60,d=34
  at(s*12,0,-ang*s,()=>at(s*w/2,0,0,()=>{
   box(0,.01,-d/2,w-.34,18.24,d-.34,'433f40')
   block(0,-d/2,w+.26,d+.26,19.39)
   const num=s===1?'5':'9'
   mainFront(w,s,false,false,num)
   at(0,-d,PI,()=>mainFront(w,-s,true,false,num))
   for(let j of [-1,1])at(j*w/2,-d/2,-j*PI/2,()=>mainFront(d,j,true,true,num,j===s))
   roof(w,d,18.37)
   at(-s*w/2,-d*.5,s*PI/2,()=>{
    for(let j=0;j<7;j++)box(-12+j*4,0,.31,.51,9,.51,'b88459')
   })
   for(let j=0;j<2;j++){
    let x=s*(1+j*17.3)
    bed(x,2.27,16.75,3.59)
    hedge(x,3.78,16.3,.55,.14,.47)
    for(let i=0;i<4;i++){
     let X=x-6.22+i*4.06
     if(i%2===0)shrub(X,2.47,1.8,.16,pick(['8aaf4c','799048']))
     else tree(X,2.37,4.63+rnd(),.16)
    }
   }
   for(let x of [-20,0,22])lamp(x,4.22,0,3.96)
  }))
 }
 section('C5 · pergola')
 for(let j=0;j<20;j++){
  let z=.3-j*1.79,w=24+z*Math.tan(ang)*2+.13
  box(0,18.29,z,w,.71,j===0||j===19?1.6:.52,j%3?'dfc7af':'e5d2ba')
  if(j===0||j===19)box(0,19,z,w,.112,1.72,'eedece')
 }
 for(let s of [-1,1])at(s*12,0,-s*ang,()=>{
  box(.03,18.19,-17,1.48,.9,34,'efe4d5')
  box(0,8.92,-17,1.39,.7,34,'e3d5be')
 })
}
export function companion(x,z,a,w,d,style=0){
 at(x,z,a,()=>{
  const h=18.6
  const hall=style==='C7'
  if(hall){
   // C7's ground floor is a walkable interior study. Keep only the
   // upper storeys solid and preserve the clear opening between jambs.
   box(0,4.46,-d/2,w-.32,h-4.74,d-.32,'505563')
   block(0,-d/2,w,d,h+.7,4.46)
   for(let sign of [-1,1]){
    block(sign*(w/4+1),0,w/2-2,.18,4.46,0,false)
    block(sign*(w/2-.2),-d/2,.22,d,4.46,0,false)
    box(sign*2.12,.02,.18,.24,3.58,.68,'8e6848')
    box(sign*2.032,.04,.532,.041,3.53,.042,'dfc89b')
   }
   block(0,-d,w,.16,4.46,0,false)
   box(0,3.58,.63,4.74,.27,1.66,'79573f')
   box(0,3.52,.9,3.45,.059,.09,'fff0dc','lit')
   letters(0,3.88,1.41,2.91,.56,'C7')
  }else{
   box(0,0,-d/2,w-.32,h-.28,d-.32,'505563')
   block(0,-d/2,w,d,h+.7)
  }
  for(let j=0;j<4;j++){
   let l=j%2?d:w
   at(j===1?w/2:j===3?-w/2:0,j%2?-d/2:j===2?-d:0,-PI/2*j,()=>{
    for(let f=0;f<4;f++){
     let y=f*4.5
     windows(l,4.5,y,1.86,false,0,true,hall&&j===0&&f===0?[-2.08,2.08]:null)
     box(0,y+3.81,.09,l,.7,.19,f===1?bronze:'566678')
    }
    for(let s of [-1,1])box(s*(l/2-.55),0,.27,1.24,h,1.09,'eaded0')
    box(0,17.78,.29,l+.33,.95,1.41,ivory);box(0,8.14,.25,l+.31,1.24,1.2,bronze)
    for(let j=1;j<l/4.63;j++){
     let px=j*4.63-l/2
     if(!hall||Math.abs(px)>2.48)box(px,0,.2,.52,8.14,.48,limestone)
     box(px,9.25,.27,1.02,8.58,.62,j%3===1?'dbac84':limestone)
    }
    if(j===0)letters(-l*.36,16.84,.94,2.7,1.31,style)
   })
  }
  roof(w,d,18.35)
 })
}
