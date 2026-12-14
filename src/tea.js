import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,PI,tau,path} from './geometry.js'
import {shade} from './garden.js'

// C4 beside the junction at C5. The public listing shows the glazed elevation,
// dark fascia and paired red door papers. The room layout is illustrative.
const bronze='866343',gold='c29860',ink='393633',red='9f2520',cedar='684330'
const porcelain='dadfd4',walnut='4d3329',ivory='e7dfd0',lamp='ffe6b1'
const script='"STKaiti","Kaiti SC",KaiTi,"Songti SC",serif'

function cornice(){
 const lip=[]
 // A shallow bow over the entrance, returning straight down the sides.
 for(let i=0;i<=16;i++){
  const u=i/8-1
  lip.push([5.96*u,4.92-.48*u*u])
 }
 lip.push([5.96,-4.4],[-5.96,-4.4])
 poly(lip,4.71,'d4d0c8','pave',0,3.8)
 box(0,4.19,0,11.73,.5,8.67,'d0cdc5')
 block(0,0,11.7,8.6,4.71,4.18,false)
 path(0,0,11.86,8.78,4.71)
 for(let i=0;i<lip.length;i++){
  const a=lip[i],b=lip[(i+1)%lip.length]
  span(a,b,w=>{
   box(0,4.19,-.087,w+.028,.47,.22,'d9d6d0')
   box(0,4.65,-.058,w+.028,.072,.196,'edece9')
   box(0,4.174,-.014,w+.015,.051,.1,'9e9c96')
   box(0,4.714,-.117,w+.01,.107,.112,'858583')
   box(0,5.77,-.117,w+.026,.053,.068,'a19f93')
   const n=Math.ceil(w/1.52)
   for(let j=0;j<n;j++){
    const x=(j/n-.5)*w
    box(x,4.813,-.117,.043,.965,.059,'95948d')
    plane(x+w/(2*n),4.812,-.12,w/n-.04,.955,'94babe','rail')
   }
   block(0,-.117,w,.09,5.82,4.71,false)
  })
  if(i<16){
   const [x,z]=a,[X,Z]=b
   face([[x,4.2,4.19],[X,4.2,4.19],[X,4.2,Z],[x,4.2,z]],'b5aca2')
  }
 }
 for(const s of [-1,1]){
  box(s*5.28,4.719,0,.87,.39,7.24,'bdbab1')
  slab(s*5.28,5.12,0,.75,7.06,'766b56')
  for(let j=-4;j<=4;j++)plant(s*5.28,5.1,j*.76,.51)
 }
}

function marquee(){
 box(0,3.13,4.106,11.49,1.057,.153,'542e26')
 for(let j=0;j<53;j++){
  const x=(j-26)*.213
  plane(x,3.165,4.188,.21,.997,['673a2c','683b2e','613628','683c2e'][j%4])
 }
 for(const y of [3.16,4.144])box(0,y,4.207,11.57,.049,.057,bronze)
 label(0,3.233,4.239,6.18,.825,(c,w,h)=>{
  c.shadowColor='#210f06';c.shadowBlur=4;c.shadowOffsetY=3
  for(const [i,v] of Array.from('抱朴诚之茶舍').entries())text(c,v,w*(.145+i*.143),h*.545,h*.806,'#f9e2b8',script,650)
  c.fillStyle='#ae3827';c.fillRect(0,h*.179,h*.46,h*.641)
  text(c,'茶',h*.23,h*.524,h*.388,'#fff2cf',script)
 },1024,137)
 for(const s of [-1,1]){
  box(s*1.41,.105,4.062,.372,3.04,.343,walnut)
  box(s*1.41,.31,4.241,.313,2.55,.03,red)
  label(s*1.41,.36,4.262,.292,2.45,(c,w,h)=>{
   const verse=s>0?'一盏清茶留远客':'半窗明月伴知音'
   c.strokeStyle='#dfaf63';c.lineWidth=2;c.strokeRect(2,2,w-4,h-4)
   for(const [j,v] of Array.from(verse).entries())text(c,v,w*.5,h*(.093+j*.137),w*.814,'#ffdf99',script)
  },96,800)
  // Twin open leaves and clear threshold. The latch rails are part of the leaf.
  at(s*1.193,4.015,s*1.39,()=>{
   const x=-.588*s
   for(let i of [0,2])box(i*x,.117,0,.052,2.606,.066,ink)
   for(let y of [.11,2.655])box(x,y,0,1.225,.076,.074,ink)
   plane(x,.19,0,1.129,2.47,'769fb0','rail')
   for(let z of [-.086,.086])pole(s*-.995,.827,z,.021,1.07,gold,7)
   for(let y of [.916,1.791])box(s*-.995,y,0,.033,.031,.19,gold)
   block(x,0,1.228,.115,2.73,.06,false)
  })
 }
 box(0,2.72,4.02,2.57,.42,.071,'443934')
 plane(0,2.756,4.061,2.34,.332,'32434b','glass')
 box(0,2.689,4.185,1.95,.036,.075,lamp,'lit')
 slab(0,.101,4.47,2.57,.9,'564940')
}
function glazing(w,side=false){
 const n=side?6:3,pitch=w/n
 block(0,0,w,.162,4.21,.001,false)
 box(0,.054,0,w,.152,.193,ink)
 box(0,2.62,0,w,.075,.128,ink)
 box(0,3.08,0,w,1.112,.162,side?cedar:walnut)
 for(let i=0;i<=n;i++){
  let x=(i/n-.5)*w
  box(x,.18,0,.073,2.94,.128,ink)
  if(i===n)continue
  x+=pitch/2
  plane(x,.19,0,pitch-.063,2.43,'516e7c','rail')
  plane(x,2.685,.003,pitch-.062,.414,'323e44','glass')
  box(x,1.01,0,pitch,.024,.029,'b3a184')
  if(side){
   const y=i%3===0?1.58:2.08
   box(x,y,-.118,pitch-.079,1.077,.024,'b79a70')
   box(x,y,-.12,pitch-.056,.05,.049,cedar)
   for(let k=1;k<9;k++)box(x,y+.061*k,-.124,pitch-.07,.013,.033,'947951')
  }
 }
}

function plant(x,y,z,h){
 for(let i=0;i<4;i++){
  const t=i*2.31+z*.78,w=h*.91,dx=Math.cos(t)*w,dz=Math.sin(t)*w
  face([[x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz]],
   i%2?'697e3d':'869e5c','leaf',undefined,[0,.91,.25],[.55,.55,1,1])
 }
}
function vase(x,z){
 const c='3f5650'
 pole(x,.072,z,.198,.45,c,14,.328)
 pole(x,.522,z,.328,.118,c,14,.29)
 pole(x,.64,z,.307,.044,'566c62',14)
 pole(x,.682,z,.257,.014,'605140',12)
 for(let i=-2;i<=2;i++){
  const a=i*2.68,dx=Math.cos(a)*.293,dz=Math.sin(a)*.293,h=1.05+i*.176
  beam([x,.671,z],[x+dx,h+.23,z+dz],.018,'6a6337','solid',.012)
  plant(x+dx,h,z+dz,.562)
 }
 block(x,z,.655,.655,1.53,.001,false)
 shade(x,z,1.55,.052)
}

function pendant(x,z,drop){
 const y=3.62-drop
 pole(x,y+.33,z,.012,drop-.32,ink,5)
 pole(x,y-.277,z,.114,.046,bronze,10)
 pole(x,y-.232,z,.136,.105,lamp,12,.235,'lit')
 pole(x,y-.127,z,.235,.316,lamp,12,.245,'lit')
 pole(x,y+.189,z,.245,.112,lamp,12,.122,'lit')
 pole(x,y+.297,z,.108,.071,bronze,10)
 for(let j=0;j<4;j++)pole(x,y-.092+.078*j,z,.24+j*.002,.008,'c19b65',12)
}
function teaSet(x,y,z){
 at(x,z,.09,()=>{
  box(0,y,0,.64,.037,.32,'46332a')
  for(let j=-4;j<=4;j++)slab(j*.062,y+.038,0,.033,.274,'a37c53')
  for(const s of [-1,1]){
   pole(s*.224,y+.041,.055,.032,.039,porcelain,9,.048)
   pole(s*.224,y+.081,.055,.043,.002,'985c28',9)
  }
  const clay='955137'
  pole(0,y+.042,-.04,.063,.051,clay,10,.094)
  pole(0,y+.093,-.04,.094,.067,clay,10,.062)
  pole(0,y+.16,-.04,.072,.018,'b26940',10,.024)
  pole(0,y+.178,-.04,.015,.022,clay,7)
  beam([-.065,y+.09,-.04],[-.139,y+.161,-.04],.032,clay,'solid',.013)
  beam([.065,y+.137,-.04],[.126,y+.157,-.04],.012,clay)
  beam([.126,y+.157,-.04],[.139,y+.103,-.04],.012,clay)
  beam([.139,y+.103,-.04],[.069,y+.08,-.04],.012,clay)
 })
}
function chair(){
 for(let s of [-1,1]){
  for(let t of [-1,1])beam([s*.216,.09,t*.214],[s*.197,.514,t*.192],.032,walnut)
  box(s*.197,.238,0,.031,.021,.39,cedar)
  beam([s*.197,.477,-.192],[s*.225,.963,-.262],.026,cedar)
 }
 box(0,.462,0,.514,.065,.492,cedar)
 box(0,.531,.008,.461,.057,.44,'97825f')
 box(0,.739,-.23,.372,.095,.045,walnut)
 box(0,.908,-.27,.582,.083,.079,cedar)
}
function setting(x,z){
 at(x,z,0,()=>{
  box(0,.77,0,1.52,.093,.86,cedar)
  for(let j=-2;j<=2;j++)slab(0,.865,j*.165,1.49,.159,j%2?'95643f':'845338')
  box(0,.663,0,1.394,.111,.73,walnut)
  for(let s of [-1,1]){
   for(let t of [-1,1])box(s*.608,.092,t*.298,.079,.679,.078,walnut)
   at(s*1.105,0,s*PI/2,chair)
  }
  shade(0,0,1.55,.09,3.36)
  block(0,0,2.72,.84,1.03,.04,false)
  teaSet(0,.866,0)
  pendant(0,0,1.095)
 })
}
function landscape(){
 label(0,.84,-3.872,2.62,2.62,(c,w,h)=>{
  c.beginPath();c.arc(w*.5,h*.5,w*.49,0,tau);c.clip()
  const paper=c.createLinearGradient(0,0,0,h)
  paper.addColorStop(0,'#f8dfb3');paper.addColorStop(1,'#efe6d2')
  c.fillStyle=paper;c.fillRect(0,0,w,h)
  c.fillStyle='#bd6444';c.beginPath();c.arc(363,167,39,0,tau);c.fill()
  for(let i=0;i<5;i++){
   const y=209+i*47,g=c.createLinearGradient(0,y-60,0,y+65)
   g.addColorStop(0,['#aea892','#8e998b','#668076','#4b6661','#2c4f4c'][i])
   g.addColorStop(1,'#dfdac6')
   c.fillStyle=g;c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=w;x+=2)c.lineTo(x,y+37*Math.sin(x*.013+i*1.54)+15*Math.cos(x*.034+i*2.36)+5*Math.sin(x*.082-i)+2*Math.cos(x*6.73))
   c.lineTo(w,h);c.fill()
  }
  c.strokeStyle='#8c633d';c.lineWidth=17;c.beginPath();c.arc(w*.5,h*.5,w*.49,0,tau);c.stroke()
 },512,512)
}
function bar(){
 box(0,.084,-4.057,11.42,4.12,.25,'ae8561')
 block(0,-4.057,11.46,.26,4.21,.02,false)
 for(let i=-9;i<=9;i++)box(.167*i,.114,-3.907,.087,3.544,.053,'82573e')
 landscape()
 for(let s of [-1,1]){
  at(s*3.512,-3.68,0,()=>{
   box(0,.15,0,3.43,.81,.58,cedar)
   for(let j=-2;j<=2;j++)box(j*.667,.22,.303,.656,.693,.034,'936545')
   for(let j=-1;j<=1;j++)box(j*1.66,.978,0,.044,2.58,.49,walnut)
   for(let i=0;i<4;i++){
    const y=.955+.657*i
    box(0,y,0,3.44,.051,.538,walnut)
    box(0,y-.014,.189,3.22,.018,.031,lamp,'lit')
    for(let j=0;j<8;j++){
     const x=(j-3.5)*.386,h=.253+.036*(j%3)
     const c=['859580','6d4440','c39858','506263'][((j>>1)+i)%4]
     pole(x,y+.052,0,.098,h,c,8)
     pole(x,y+.052+h,0,.103,.037,gold,8)
     plane(x,y+.142,.098,.088,.122,'e6d2a5')
    }
   }
  })
  pendant(s*1.383,-2.34,.874)
 }
 box(0,.084,-2.25,4.49,.976,.816,'65452f')
 for(let i=-23;i<=23;i++)box(i*.092,.157,-1.821,.061,.868,.074,'a0734f')
 box(0,.161,-1.794,4.43,.038,.037,'ecd093','lit')
 box(0,1.062,-2.25,4.61,.082,.95,'d5c6ac')
 block(0,-2.25,4.62,.96,1.18,0,false)
 teaSet(-.846,1.144,-2.18)
 pole(1.68,1.144,-2.23,.105,.24,'446356',12,.145)
 pole(1.68,1.384,-2.23,.145,.124,'446356',12,.051)
 for(let i=-1;i<=1;i++){
  beam([1.68,1.5,-2.23],[1.68+i*.217,1.944-i*.108,-2.23],.009,'655235')
  plant(1.68+i*.217,1.82-i*.112,-2.23,.24)
 }
}
export function tea(){
 section('C4 · Tea house')
 at(89,14.6,PI,()=>{
  slab(0,.052,.77,13.28,10.98,'dad6cf','pave',4.48)
  slab(0,.055,7.66,10.92,3.01,'e0dcd6','pave',4.48)
  for(let s of [-1,1])slab(s*4.74,.057,6.82,.165,4.65,'9d9891')
  box(0,.031,0,11.58,.056,8.27,'77746e')
  slab(0,.088,0,11.49,8.138,'ccba9e','pave',4.64)
  path(0,0,11.5,8.26,.088)
  for(let s of [-1,1]){
   at(s*3.656,4.027,0,()=>glazing(4.19))
   at(s*5.718,0,-s*PI*.5,()=>glazing(8.055,true))
   vase(s*1.976,4.763)
   for(let z of [-1.411,1.684])setting(3.62*s,z)
   box(s*5.46,3.52,0,.38,.115,7.92,'d4b382','lit')
  }
  marquee()
  box(0,3.6,0,11.44,.61,8.084,'bda484')
  for(let i=-18;i<=18;i++)box(i*.294,3.551,0,.053,.063,8.01,'8c6444')
  bar()
  cornice()
 })
}
