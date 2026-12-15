import {at,to,footprints,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,rnd,tint,pick,PI,tau,path,mats} from './geometry.js'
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
 const landing=null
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
 section('C5-C9 · arched pergola')
 const segs=18
 for(let j=0;j<21;j++){
  const z=.35-j*1.69,halfW=12+z*Math.tan(ang)+.12
  const rise=3.28-Math.min(1.05,Math.max(0,-z)*.028)
  const edge=j===0||j===20
  const r=edge?.44:.22
  const col=edge?'d7be9e':(j%2?'c89d72':'d4ad84')
  for(let k=0;k<segs;k++){
   const u0=-1+2*k/segs,u1=-1+2*(k+1)/segs
   const y0=18.36+rise*(1-u0*u0),y1=18.36+rise*(1-u1*u1)
   beam([u0*halfW,y0,z],[u1*halfW,y1,z],r,col)
   if(edge)beam([u0*halfW,y0+.34,z],[u1*halfW,y1+.34,z],.14,'eee1cf')
  }
 }
 for(let s of [-1,1])at(s*12,0,-s*ang,()=>{
  box(.03,18.19,-17,1.48,.9,34,'efe4d5')
  box(0,8.92,-17,1.39,.7,34,'e3d5be')
 })
}
function c7Upper(l,sideIdx,isMain){
 const lobby=4.46,storey=3.56,top=lobby+5*storey+.42
 const n=Math.max(3,Math.round((l-.6)/2.68)),pitch=(l-.6)/n
 box(0,lobby,-.06,l,top-lobby,.18,'ebe7df')
 for(let f=0;f<5;f++){
  const y=lobby+f*storey
  box(0,y,.04,l,.62,.14,'ded9cf')
  box(0,y+2.72,.04,l,storey-2.72,.14,'ebe7df')
  for(let k=0;k<=n;k++){
   const mx=(k-n/2)*pitch
   box(mx,y+.62,.03,k===0||k===n?.34:.22,2.1,.16,'e5e0d7')
  }
  let skip=0
  for(let k=0;k<n;k++){
   const x=(k+.5-n/2)*pitch
   plane(x,y+.66,-.01,pitch-.28,2.02,panes[(k+f*2+sideIdx)%panes.length],'glass')
   plane(x,y+1.68,.015,pitch-.28,.055,'2e3a42')
   if(skip){skip--;continue}
   const pattern=(k+f*3+sideIdx*2)%7
   if(k<n-1&&(pattern===1||pattern===4)){
    const spanBays=k<n-2&&pattern===1?2:1
    const bw=pitch*spanBays-.08,bx=x+(spanBays-1)*pitch*.5
    const accent=(f+k+sideIdx)%2===0?'37839b':'9d684c'
    box(bx,y+2.68,.26,bw+.12,.1,.52,accent)
    box(bx,y+.56,.26,bw+.16,.11,.54,'c6c0b6')
    for(const s of [-1,1])box(bx+s*bw/2,y+.58,.26,.09,2.18,.52,accent)
    skip=spanBays-1
   }
  }
 }
 box(0,top-.36,.08,l+.22,.36,.38,'dedad0')
 box(0,top,.09,l+.28,.07,.44,'aaa69e')
 if(isMain&&sideIdx===0){
  at(-l/2+2.4,0,0,()=>{
   box(0,top+.02,.22,2.9,1.58,.24,'7a5846')
   letters(0,top+.22,.36,2.3,1.18,'C7','#fffdf9')
  })
 }
}
function pitchedPortal(l,baseY,peakRise,skew,frameCol,innerCol='375262'){
 const apexX=l*skew,hLeft=baseY+.45,hRight=baseY+.45,hApex=baseY+peakRise
 // Pitched glazed clerestory infill under the asymmetric gable frame.
 for(const [x0,y0,x1,y1] of [[-l/2+.5,hLeft,apexX,hApex-.42],[apexX,hApex-.42,l/2-.5,hRight]]){
  const segs=5
  for(let k=0;k<segs;k++){
   const t0=k/segs,t1=(k+1)/segs
   const u0=x0+(x1-x0)*t0,u1=x0+(x1-x0)*t1
   const v0=y0+(y1-y0)*t0,v1=y0+(y1-y0)*t1
   face([[u0,baseY,.06],[u1,baseY,.06],[u1,v1,.06],[u0,v0,.06]],innerCol,'glass')
   box(u0,baseY,.1,.07,v0-baseY,.18,'2e3840')
  }
 }
 // Deep sculpted asymmetric gable portal beams & vertical end piers.
 for(const s of [-1,1])box(s*(l/2-.38),baseY-.6,.42,.76,1.25,1.08,frameCol)
 beam([-l/2+.15,hLeft+.22,.42],[apexX,hApex,.42],.62,frameCol)
 beam([apexX,hApex,.42],[l/2-.15,hRight+.22,.42],.62,frameCol)
 beam([-l/2+.15,hLeft+.46,.46],[apexX,hApex+.24,.46],.18,'f0e9df')
 beam([apexX,hApex+.24,.46],[l/2-.15,hRight+.46,.46],.18,'f0e9df')
}
function westCortenWalk(len){
 slab(0,.024,3.1,len+4,6.2,'d6d2c9','pave',4.4)
 for(let u=-len*.42;u<=len*.42;u+=9.4){
  if(Math.abs(u)<5.2)continue
  box(u,.03,2.35,2.2,.62,1.15,'8e4b2e')
  slab(u,.655,2.35,2.04,.99,'534538')
  hedge(u,2.35,1.88,.84,.66,.38,'63823d')
  block(u,2.35,2.24,1.18,1.06,0,false)
 }
}
export function c7Building(){
 section('C7')
 const h=22.68,roofY=22.35
 // Skewed-L footprint hugging BOTH the West skybridge and the turning diagonal NW skybridge.
 const pts=[
  [-10.0,-107.2], // 0 -> 1: West facade (sole C7 main entrance at midpoint [13.5, -109.85])
  [37.0,-112.5],  // 1 -> 2: NW chamfer around skybridge curve
  [42.6,-109.4],  // 2 -> 3: Tilted NW wing hugging diagonal skybridge [46.42,-111.5]->[62.6,-79.6]
  [59.4,-76.3],   // 3 -> 4: NE gable facing C6 Quanhui convenience store
  [45.2,-68.8],   // 4 -> 5: SE return of skewed L-wing
  [36.5,-83.25],  // 5 -> 6: Inner East courtyard wall (NO door on East side)
  [-6.75,-78.38]  // 6 -> 0: South courtyard gable facing C8 & θ crossbar
 ]
 footprints.push(pts)
 const doorAng=Math.atan2(5.3,-47.0)
 // Closed solid 6-storey main stem (no inaccurate fake 1F interior) + sole West main entrance.
 at(13.5,-109.85,doorAng,()=>{
  box(0,.02,-14.4,46.8,roofY-.04,28.4,'4c525e')
  block(0,-14.4,47.0,28.6,h+.7,0,false)
  // West main entrance canopy, glazed lobby doors & portal jambs (sole entrance of C7).
  for(const sign of [-1,1]){
   box(sign*2.12,.02,.22,.26,3.68,.78,'8e6848')
   box(sign*2.03,.04,.62,.045,3.62,.045,'dfc89b')
  }
  for(const u of [-1.12,-.37,.37,1.12]){
   plane(u,.06,.12,.7,3.52,'293d4a','glass')
   box(u+(u<0?.25:-.25),.85,.2,.04,1.46,.05,'dcd5c7')
  }
  slab(0,.026,.78,4.1,1.34,'3d4145')
  box(0,3.68,.72,4.84,.28,1.76,'79573f')
  box(0,3.62,1.02,3.52,.06,.095,'fff0dc','lit')
  letters(0,3.99,1.52,2.92,.58,'C7')
  westCortenWalk(46)
 })
 // Solid core for the skewed North-East L-wing.
 span([39.5,-96.3],[52.3,-72.55],L=>{
  box(0,.02,0,L+1.2,roofY-.04,15.6,'4c525e')
  block(0,0,L+1.4,15.8,h+.7,0,false)
 })
 // Continuous 6-storey elevation around all 7 edges; ONLY edge 0 (West) has an entrance opening.
 pts.forEach((p,i)=>{
  const next=(i+1)%pts.length
  span(pts[next],p,l=>{
   const gap=i===0?[-2.25,2.25]:null
   block(0,-.12,l,.28,4.5,0,false)
   windows(l,4.46,0,2.1,false,1,true,gap)
   crosspiece(l,3.82,.12,.64,.32,'4b4a48',i===0?gap:null)
   c7Upper(l,i,i===0||i===2)
   box(0,roofY,-.18,l,.58,.36,'c8c3b8')
   box(0,roofY+.57,-.18,l+.06,.08,.46,'f1ece4')
   if(i===6||i===3)pitchedPortal(l,roofY+.55,2.55,-.12,'b56d49')
  })
 })
 poly(pts,roofY,'fafafa','roof',0,9.6)
 at(13.5,-109.85,doorAng,()=>{
  box(0,roofY,-14.5,21,2.1,6.6,'cfcac4')
  box(0,roofY+2.1,-14.5,21.4,.18,7.0,'f3ece0')
  for(let k=-2;k<=2;k++){
   box(k*3.2,roofY,-21.5,2.2,1.35,2.1,'a9aba7')
   pole(k*3.2,roofY+1.35,-21.5,.78,.08,'455157',14)
  }
 })
}
export function c8Building(){
 section('C8')
 const w=57.5,d=28.0,h=18.9,roofY=18.55
 // Aligned parallel to and tightly hugging the West skybridge; sole main entrance on West face.
 at(-47.0,-102.9,Math.atan2(6.45,-51.4),()=>{
  footprints.push([[-w/2,0],[w/2,0],[w/2,-d],[-w/2,-d]].map(p=>to(...p)))
  box(0,0,-d/2,w-.32,h-.24,d-.32,'4c5360')
  block(0,-d/2,w,d,h+.9)
  westCortenWalk(w-2)
  for(let j=0;j<4;j++){
   const l=j%2?d:w
   at(j===1?w/2:j===3?-w/2:0,j%2?-d/2:j===2?-d:0,-PI/2*j,()=>{
    const westMain=j===0
    const gap=westMain?[-2.45,2.45]:null
    for(let f=0;f<4;f++){
     const y=f*4.58
     windows(l,4.58,y,1.88,false,0,true,f===0?gap:null)
     crosspiece(l,y+3.88,.09,.7,.2,f===1?bronze:'566678',f===0?gap:null)
    }
    for(const s of [-1,1])box(s*(l/2-.62),0,.28,1.32,h,1.12,'ebe1d3')
    box(0,18.02,.3,l+.34,.92,1.42,ivory)
    box(0,8.46,.26,l+.32,1.18,1.18,bronze)
    for(let k=1;k<l/4.65;k++){
     const px=k*4.65-l/2
     if(westMain&&Math.abs(px)<3.1)continue
     box(px,0,.2,.54,8.46,.48,limestone)
     box(px,9.52,.27,.98,8.52,.62,k%3===1?'d9a479':limestone)
    }
    // Signature cantilevered terracotta-orange box frames on upper storeys.
    for(let b=-1;b<=1;b+=2){
     if(l<25&&b>0)continue
     const bx=b*(l*.26)
     box(bx,13.68,.52,5.4,.14,.86,'c57447')
     box(bx,9.48,.52,5.4,.14,.86,'c57447')
     for(const s of [-1,1])box(bx+s*2.63,9.55,.52,.14,4.2,.86,'c57447')
    }
    if(westMain){
     // Sole West main entrance of C8 + Weilaishiguang restaurant sign.
     for(const s of [-1,1]){
      box(s*2.32,.02,.32,.26,3.86,1.16,'8d5839')
      box(s*2.24,.04,.88,.045,3.8,.045,'f0c59a')
     }
     box(0,3.86,.74,5.12,.26,1.68,'8d5839')
     box(0,3.8,.98,3.8,.05,.09,'fff2db','lit')
     for(const u of [-1.15,-.38,.38,1.15]){
      plane(u,.06,.14,.72,3.62,'293d4a','glass')
      box(u+(u<0?.26:-.26),.85,.22,.04,1.5,.05,'dcd5c7')
     }
     slab(0,.026,.85,4.2,1.4,'3d4145')
     letters(0,4.22,1.48,2.6,.68,'C8')
     letters(-l*.36,17.05,.96,2.85,1.42,'C8')
     box(9.6,3.68,.46,7.4,.88,.5,'6b4430')
     label(9.6,3.74,.73,6.9,.74,(c,W,H)=>{
      c.fillStyle='#7c482e';c.fillRect(0,0,W,H)
      text(c,'味来食光餐厅',W/2,H*.53,H*.64,'#fff8eb')
     },512,64)
    }
    if(j===1||j===3)pitchedPortal(l,roofY+.42,2.45,j===1?.14:-.14,'dfd5c6')
   })
  }
  roof(w,d,roofY)
 })
}
export function c6Quanhui(){
 section('C6 · Convenience Store')
 // Full-size 14.8 m × 9.8 m × 5.28 m C6 (6号楼 / 全惠便利店) rounded-corner pavilion
 // between C5 and C7 under the elevated skywalk. Oriented with a = 1.1356 - PI so local +z
 // faces TRUE GEOGRAPHIC NORTH ([+0.907, -0.422], toward C2 & the internal E–W street),
 // with its sole double-glass main entrance opening NORTH under the "全惠" sunburst sign (step_820.png).
 at(61.8,-63.2,1.1356-PI,()=>{
  const w=14.8,d=9.8,r=2.0,h=5.28,glassH=3.72
  footprints.push([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(p=>to(...p)))
  block(0,0,w-.1,d-.1,h+.2,0,false)
  // Wide North granite sidewalk apron + row of square corten tree planters & dual black trash bin
  // aligned behind roads[0]'s continuous granite curb & drainage gutter (matching step_2144_shot_5).
  slab(0,.026,1.9,28.0,15.6,'d6d3cb','pave',4.2)
  for(const x of [-6.4,3.8,9.2,14.6]){
   box(x,.03,8.15,2.15,.76,2.15,'8c4a2d')
   box(x,.79,8.15,2.24,.05,2.24,'6e3922')
   slab(x,.795,8.15,1.98,1.98,'524237')
   hedge(x,8.15,1.76,1.76,.80,.32,'5c7e3a')
   if(x>=3.8)tree(x,8.15,4.3,.82,0,1)
   block(x,8.15,2.22,2.22,1.25,0,false)
  }
  // Dual-compartment black street recycling bin beside the left North planter (step_820.png).
  at(-4.1,7.95,0,()=>{
   box(0,.03,0,.92,.96,.48,'24272b')
   box(0,1.06,0,1.04,.07,.56,'2d3136')
   for(const s of [-1,1])box(s*.24,.99,0,.06,.1,.36,'3b4046')
   block(0,0,.96,.52,1.15,0,false)
  })
  // Bright interior floor, glowing ceiling grid & stocked supermarket aisles visible through North glass door.
  slab(0,.04,0,w-.3,d-.3,'ebe4d7','pave',3.4)
  slab(0,glassH-.06,0,w-.4,d-.4,'fff7e5','lit')
  for(const z of [-2.4,-.3,1.6]){
   for(const s of [-1,1]){
    if(z>1&&s<0)continue
    box(s*3.2,.05,z,4.1,1.92,.56,'dfd9ce')
    for(let lv=0;lv<4;lv++){
     const sy=.38+lv*.45
     box(s*3.2,sy,z,4.02,.04,.6,'8c7a6b')
     for(let k=-5;k<=5;k++)box(s*3.2+k*.33,sy+.04,z,.25,.26,.44,['d94e34','2f7bbd','e5a93b','4c9a5a','8e5ea2'][(k+lv+7)%5])
    }
   }
  }
  // Checkout counter near North entrance & illuminated rear beverage fridge bank.
  box(-3.3,.05,2.3,3.1,1.04,.76,'594035')
  box(-3.3,1.09,2.3,3.2,.06,.82,'efe8dc')
  box(0,.05,-4.1,9.6,2.6,.65,'d83b32')
  for(let k=-4;k<=4;k++)plane(k*1.02,.22,-3.76,.9,2.22,'9ad0e6','lit')

  const cw=w-2*r,cd=d-2*r
  // SOLE entrance door opens NORTH ([0, d/2, 0] = True Geographic North, hasDoor = true)!
  // East, West, and South glass curtain walls are closed (hasDoor = false).
  for(const [cx,cz,angF,len,hasDoor,signMode] of [
   [0,d/2,0,cw,true,'north'],       // NORTH main front: sole double-glass door + "全惠" sunburst logo!
   [-w/2,0,-PI/2,cd,false,'east'],  // EAST side facing C5 & grandStair
   [w/2,0,PI/2,cd,false,'none'],    // WEST side facing C7 alley
   [0,-d/2,PI,cw,false,'none']      // SOUTH rear facing C5–C7 court
  ]){
   at(cx,cz,angF,()=>{
    box(0,0,-.06,len,.16,.18,'2c3238')
    const cols=Math.max(2,Math.round(len/1.45)),step=len/cols
    for(let k=0;k<cols;k++){
     const u=-len/2+(k+.5)*step
     const isDoor=hasDoor&&Math.abs(u)<1.15
     plane(u,.16,0,step-.07,isDoor?2.72:glassH-.18,'4a6c7e','rail')
     box(u-step/2,.02,.02,.068,glassH,.12,'2a3036')
     if(isDoor){
      plane(u,2.92,0,step-.07,glassH-2.94,'4a6c7e','rail')
      box(u,2.80,.05,step,.12,.14,'262c32')
      box(u,.24,.03,step-.09,.055,.06,'d8d4ca')
      box(u+(u<0?.34:-.34),1.02,.07,.038,.92,.05,'e8dec8')
     }
    }
    box(len/2,.02,.02,.068,glassH,.12,'2a3036')
    box(0,glassH,-.05,len,h-glassH,.2,'4b3128')
    plane(0,glassH+.2,.055,len,.11,'f3c12c','lit')
    plane(0,glassH+.36,.055,len,.095,'faf8f2','lit')
    if(signMode==='north'){
     // Authentic "全惠" + red arc + 7 yellow sun-rays sign centered directly over the North door (step_820.png).
     slab(0,.028,.62,2.5,1.05,'3d4044')
     label(0,glassH+.42,.075,4.2,1.12,(c,W,H)=>{
      const cx0=W*.63,cy0=H*.58,rad=H*.25
      c.strokeStyle='#ffe44d';c.lineWidth=12;c.lineCap='round'
      for(let i=0;i<7;i++){
       const a=-PI*.90+i*PI*.80/6
       c.beginPath();c.moveTo(cx0+Math.cos(a)*(rad+10),cy0+Math.sin(a)*(rad+10))
       c.lineTo(cx0+Math.cos(a)*(rad+34),cy0+Math.sin(a)*(rad+34));c.stroke()
      }
      c.strokeStyle='#ef473a';c.lineWidth=13
      c.beginPath();c.arc(cx0,cy0,rad,-PI*.72,PI*.68);c.stroke()
      text(c,'全 惠',W*.40,H*.58,H*.50,'#ffffff',undefined,900,W*.54)
     },512,140)
    }else if(signMode==='east'){
     label(0,glassH+.46,.07,4.8,.96,(c,W,H)=>{
      text(c,'全惠便利店',W*.5,H*.56,H*.46,'#ffffff',undefined,800,W*.88)
     },512,112)
    }
   })
  }
  // Four curved corner glass & fascia quadrants (radius r = 2.0 m) with continuous double band.
  for(const [sx,sz,aBase] of [[1,1,0],[-1,1,PI/2],[-1,-1,PI],[1,-1,1.5*PI]]){
   const ox=sx*cw/2,oz=sz*cd/2,segs=8
   for(let k=0;k<segs;k++){
    const a0=aBase+k*PI/2/segs,a1=aBase+(k+1)*PI/2/segs,am=(a0+a1)/2
    const x0=ox+r*Math.sin(a0),z0=oz+r*Math.cos(a0)
    const x1=ox+r*Math.sin(a1),z1=oz+r*Math.cos(a1)
    const chord=Math.hypot(x1-x0,z1-z0)
    at((x0+x1)/2,(z0+z1)/2,am,()=>{
     box(0,0,-.05,chord+.02,.16,.14,'2c3238')
     plane(0,.16,0,chord-.02,glassH-.18,'4a6c7e','rail')
     if(k%2===0)box(-chord/2,.02,.01,.05,glassH,.1,'2a3036')
     box(0,glassH,-.04,chord+.02,h-glassH,.18,'4b3128')
     plane(0,glassH+.2,.05,chord+.01,.11,'f3c12c','lit')
     plane(0,glassH+.36,.05,chord+.01,.095,'faf8f2','lit')
    })
   }
  }
  // Roof slab, parapet coping & North-East stone C6 badge pier + municipal 17号院 6 plaques.
  slab(0,h,0,w-.2,d-.2,'d9d4ca','roof',5)
  box(0,h-.07,0,cw,.14,d+.08,'6c5044')
  box(0,h-.07,0,w+.08,.14,cd,'6c5044')
  at(-cw/2-.2,d/2-.3,0,()=>{
   box(0,0,0,2.15,h+1.32,.76,'e8e1d5')
   box(0,h+1.32,0,2.28,.1,.86,'b5805a')
   letters(0,h+.2,.41,1.68,.94,'C6','#5b3d2e',false)
   at(0,0,-PI/2,()=>letters(0,h+.2,.41,1.68,.94,'C6','#5b3d2e',false))
   label(0,2.5,.4,1.3,.6,(c,W,H)=>{
    c.fillStyle='#172c6e';c.fillRect(0,0,W,H);c.fillStyle='#ffffff';c.fillRect(W*.68,0,W*.32,H)
    text(c,'大牛房二环路',W*.34,55,43,'#ffffff');text(c,'17 号 院',W*.34,159,92,'#ffffff')
    text(c,'6',W*.84,H*.51,170,'#c3392e')
   },512,232)
  })
 })
}
export function companion(x,z,a,w,d,style=0){
 at(x,z,a,()=>{
  const h=18.6
  box(0,0,-d/2,w-.32,h-.28,d-.32,'505563')
  block(0,-d/2,w,d,h+.7)
  for(let j=0;j<4;j++){
   let l=j%2?d:w
   at(j===1?w/2:j===3?-w/2:0,j%2?-d/2:j===2?-d:0,-PI/2*j,()=>{
    for(let f=0;f<4;f++){
     let y=f*4.5
     windows(l,4.5,y,1.86,false,0,true,null)
     box(0,y+3.81,.09,l,.7,.19,f===1?bronze:'566678')
    }
    for(let s of [-1,1])box(s*(l/2-.55),0,.27,1.24,h,1.09,'eaded0')
    box(0,17.78,.29,l+.33,.95,1.41,ivory);box(0,8.14,.25,l+.31,1.24,1.2,bronze)
    for(let k=1;k<l/4.63;k++){
     let px=k*4.63-l/2
     box(px,0,.2,.52,8.14,.48,limestone)
     box(px,9.25,.27,1.02,8.58,.62,k%3===1?'dbac84':limestone)
    }
    if(j===0&&style){
     letters(-l*.36,16.84,.94,2.7,1.31,style)
     if(style==='C8'){
      box(6.5,3.55,.45,7.2,.86,.52,'6b4430')
      label(6.5,3.61,.73,6.7,.72,(c,W,H)=>{
       c.fillStyle='#7c482e';c.fillRect(0,0,W,H)
       text(c,'味来食光餐厅',W/2,H*.53,H*.64,'#fff8eb')
      },512,64)
     }
    }
   })
  }
  roof(w,d,18.35)
 })
}
