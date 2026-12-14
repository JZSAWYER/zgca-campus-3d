import {a,start,teaDeck,cheek} from './teaDeck.js'
import {at,section,box,plane,poly,pole,span,face,beam,slab,block,label,text,PI,tau,path} from './geometry.js'
import {shade} from './garden.js'

const bronze='866343',gold='c29860',ink='393633',cedar='684330'
const porcelain='dadfd4',walnut='4d3329',lamp='ffe6b1'
const script='"STKaiti","Kaiti SC",KaiTi,"Songti SC",serif'

// Looking from the lift towards the open door, the red service wing
// continues underneath the stair on the left. See the photo log in CREDITS.
const frame='242629',rust='874a38'
function nameplate(w,h){
 label(0,6.43,.129,w,h,(c,W,H)=>{
  const paint='#eee9e3'
  c.shadowColor='#210f06';c.shadowBlur=5;c.shadowOffsetY=6
  c.strokeStyle=paint;c.lineWidth=6;c.beginPath()
  c.arc(.079*W,H*.47,H*.345,0,tau);c.stroke()
  text(c,'HH',.079*W,H*.47,H*.414,paint,undefined,500)
  for(const [i,ch] of Array.from('抱朴诚之茶舍').entries())text(c,ch,W*(.236+i*.127),H*.411,H*.727,paint,script,540)
  text(c,'Tea House',W*.809,H*.861,H*.211,paint,'Georgia,serif',500)
  text(c,'名',W*.96,H*.33,H*.26,paint,script)
  text(c,'茶',W*.96,H*.63,H*.26,paint,script)
 },1280,204)
}
function fascia(w){
 box(0,6.12,0,w,2.24,.18,rust)
 box(0,6.106,.069,w,.05,.102,frame)
 for(let i=1;i<w/1.6;i++)box(i*1.6-w/2,6.17,.091,.012,2.14,.007,'613a32')
}
function windowBay(w,curtain,words){
 box(0,.062,0,w,.112,.136,frame)
 for(let y of [1,3.085,3.456,4.785])box(0,y,0,w,.049,.117,frame)
 plane(0,.161,0,w,5.961,'526974','rail')
 box(-w*.5,.132,0,.057,6,.135,frame)
 box(0,3.12,.01,w,.331,.075,'75372c')
 if(words)label(0,3.137,.059,w*.85,.29,(c,W,H)=>text(c,words,W/2,H/2,H*.81,'#eee1d8',script,540),256,56)
 if(curtain){
  const n=Math.ceil(w/.123)
  for(let i=0;i<n;i++){
   const x=i*w/n-w/2
   const f=(j)=>-.238+.042*Math.cos(j*2.01)
   face([[x,.19,f(i)],[x+w/n,.19,f(i+1)],[x+w/n,6.12,f(i+1)],[x,6.12,f(i)]],
    i%3?'c1bab1':'a39991','solid',undefined,null,[.69,.69,1,1])
  }
 }
 block(0,0,w,.14,8.29,0,false)
}
function windows(w,n){
 const arr=['名茶','茶器','品茗','雅集','茗茶']
 for(let i=0;i<n;i++)at((i+.5-n/2)*w/n,0,0,()=>windowBay(w/n,i===0||i===n-1||i===1,arr[i%5]))
}
function entrance(){
 plane(0,2.99,0,2.42,3.13,'394851','glass')
 for(const y of [2.97,4.79])box(0,y,0,2.43,.059,.124,frame)
 box(0,3.09,.581,3.21,.139,1.47,'202024')
 for(const s of [-1,1]){
  box(s*1.21,.099,0,.092,6.025,.164,frame)
  box(s*1.318,.098,1.067,.07,3,.07,frame)
  slab(s*1.318,.102,1.067,.19,.19,'56534f')
  at(s*1.152,.007,s*1.425,()=>{
   const x=-.572*s
   for(let i of [0,2])box(i*x,.117,0,.052,2.844,.066,frame)
   for(let y of [.11,2.92])box(x,y,0,1.19,.076,.074,frame)
   plane(x,.19,0,1.09,2.732,'769fb0','rail')
   for(let z of [-.086,.086])pole(s*-.974,.827,z,.021,1.07,gold,7)
   for(let y of [.916,1.791])box(s*-.974,y,0,.033,.031,.19,gold)
   block(x,0,1.197,.115,2.97,.06,false)
  })
 }
 box(0,3.069,.62,1.63,.022,.045,lamp,'lit')
 slab(0,.102,1.206,2.337,2.375,'812829')
}
function storefront(){
 at(0,4,0,()=>{
  fascia(12.74);nameplate(10.12,1.566);entrance()
 })
 for(const side of [-1,1]){
  at(3.79*side,4,0,()=>windows(5.16,4))
  // Set out the curved corners as arcs tangent to the two return walls.
  const arc=t=>[side*(6.37+1.63*Math.sin(t)),2.37+1.63*Math.cos(t)]
  for(let i=0;i<8;i++)span(arc((i+(side<0?1:0))*PI/16),arc((i+(side<0?0:1))*PI/16),w=>{
   fascia(w+.015);windowBay(w+.005,true,'')
  })
  at(8*side,-.815,-side*PI/2,()=>{
   fascia(6.37);windows(6.37,5)
  })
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
 pole(x,y+.33,z,.012,drop+2.16,ink,5)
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
 box(0,.084,-4.025,11.42,4.12,.186,'ae8561')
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
 section('C4 · Tea house and glass lift')
 at(...start,a,()=>{
  slab(11.5,.067,-11,25,24,'e0dcd6','pave',4.48)
  path(11.5,-11,25,24,.067)
  for(let j=0;j<5;j++)slab(11.5,.072,-3.58-j*4.22,24.98,.39,'918e88','pave',4.3)
  teaDeck()
  // Continue the two stair-side windows to the curved shop corners.
  // There is no exposed blank wall between the shop and the rear door.
  const right=cheek(-5.85),left=cheek(5.85)
  const returns=[left,[0,-2],[0,-18],right]
  poly(returns,.084,'d0bda3','pave')
  for(const [a,b,n] of [[left,returns[1],1],[returns[2],right,5]]){
   span(a,b,w=>{
    fascia(w)
    for(let i=0;i<n;i++)at(w*((i+.5)/n-.5),0,0,()=>windowBay(w/n,true,'品茗'))
   })
  }
  for(let s of [-1,1])span(s===1?[0,-2]:[0,-18],s===1?[0,-4]:[0,-16],w=>block(0,0,w,.21,8,0,false))
  at(4,-10,-PI/2,()=>{
   box(0,.033,0,15.82,.05,7.97,'77746e')
   slab(0,.088,-.58,15.885,6.82,'ccba9e','pave',4.64)
   slab(0,.088,3.42,13.81,1.18,'ccba9e','pave',4.64)
   path(0,0,15.89,8,.088)
   storefront()
   for(const s of [-1,1]){
    box(6.77*s,.085,-3.92,2.43,6.05,.192,'815548')
    for(const z of [-1.411,1.684])setting(4.23*s,z)
    vase(s*6.49,2.235)
    box(s*7.53,5.91,0,.28,.055,5.26,'d4b382','lit')
   }
   box(0,6.11,-.78,15.85,.175,6.38,'bda484')
   box(0,6.11,3.22,13.09,.175,1.62,'bda484')
   box(0,4.161,-3.965,15.88,4.16,.184,cedar)
   for(let i=-23;i<=23;i++)box(i*.294,6.048,0,.055,.067,7.84,'8c6444')
   // Framed tea verse and an ink-red seal, inspired by the photo essay.
   for(const s of [-1,1])for(const i of [0,1]){
    const x=s*(5.99+i*.932)
    box(x,1.157,-3.765,.83,2.41,.068,walnut)
    label(x,1.224,-3.724,.735,2.277,(c,W,H)=>{
     c.fillStyle='#e8dbbf';c.fillRect(0,0,W,H)
     const lines=['茶香叶嫩芽','慕诗客爱僧家','碾雕白玉罗织红纱','铫煎黄蕊色碗转曲尘花']
     const phrase=lines[(s<0?2:0)+i]
     for(const [j,ch] of Array.from(phrase).entries())text(c,ch,W*.5,H*(.11+.758*j/(phrase.length-1)),Math.min(116,H*.71/phrase.length),'#382720',script,500)
     c.fillStyle='#a43229';c.fillRect(W*.18,H*.883,31,31)
    },256,768)
   }
   bar()
  })
 })
}
