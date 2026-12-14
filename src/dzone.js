import {bridge,stairs} from './site.js'
import {at,section,span,plane,box,poly,slab,block,path,pole,label,text,pick,rnd,tint,PI} from './geometry.js'
import {bed,tree,shrub,hedge,lamp,bench,shade} from './garden.js'
import {letters} from './buildings.js'

// Survey grid aligned to the long axis of the three eastern pavilions.
const angle=Math.atan2(.971,.24), scale=.45685
function point(u,v){
 const a=(u-1246.64)*scale,b=(v-20.55)*scale
 return [.24*a-.971*b,.971*a+.24*b]
}
function place(u,v,a,fn){at(...point(u,v),angle+a,fn)}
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
 if(id.startsWith('D5-'))letters(0,4.32,2.19,2.35,.87,id)
 else letters(0,3.54,2.19,1.95,.51,id)
 shade(0,1,5,.08,w*1.5)
}
function facade(w,h,id,style,main){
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
   box(x,2*f,.29,wide?.45:.22,f*2,.61,tint(bronze,.83+.36*rnd()))
   box(x,2*f,.617,wide?.45:.22,f*2,.047,'d29e74')
  }else if(main || style===1)box(x,2*f,.27,.092,f*2,.49,'b77d52')
 }
 for(let y of [2*f-.09,h-.45])box(0,y,.45,w+1.54,.66,.85,ivory)
 for(let s of [-1,1]){
  box(s*(w/2-.13),f*2,.43,1.18,2*f,.87,ivory)
  box(s*(w/2-.16),0,.31,.94,2*f,.67,'9d9b96')
 }
 if(style===2){
  for(let j=-1;j<=1;j++)box(j*w*.31,f*2,.52,.56,2*f,.56,ivory)
 }
 if(id){
  letters(-w*.5+2.66,h-2.65,.96,3.6,1.7,id)
  if(id!=='D5')at(0,.6,0,()=>portal(id+'-1'))
 }
}
function pavilion(w,d,h,id,style,main=false){
 block(0,0,w+1.16,d+1.16,h+.3)
 box(0,-.06,0,w-.16,h+.05,d-.16,'434646')
 for(const [x,z,a,width] of [[0,d/2,0,w],[0,-d/2,PI,w],[w/2,0,-PI/2,d],[-w/2,0,PI/2,d]]){
  at(x,z,a,()=>{
   facade(width,h,a===0?id:'',style,main)
   box(0,h,0,width,.62,.28,'bcbcb9')
   box(0,h+.61,0,width+.09,.075,.37,metal)
  })
 }
 slab(0,h+.02,0,w,d,'dbd9d3','roof',5)
 box(0,h+.026,-d*.15,w*.5,2.68,d*.31,'c6c6c0')
 box(0,h+2.72,-d*.15,w*.5+.27,.13,d*.31+.27,ivory)
 for(let x of [-w*.22,w*.22]){
  for(let i=0;i<4;i++){
   let z=d*.13+i*1.95
   box(x,h+.04,z,2.3,1.18,1.68,'a4a6a2')
   pole(x,h+1.22,z,.66,.11,'444a4c',10)
   pole(x,h+1.33,z,.24,.046,'afaead',7)
   for(let j=-2;j<=2;j++)box(x+j*.21,h+1.375,z,.025,.03,1.19,metal)
  }
 }
 for(let s of [-1,1]){
  box(s*w*.38,h+.07,-d*.11,.67,.52,d*.53,'abaeae')
  box(s*w*.38,h+.59,-d*.11,.73,.056,d*.53,'cdcecb')
 }
}
function atrium(){
 const w=21.4,d=61,h=18.35
 block(0,0,w,d,h)
 for(let s of [-1,1])at(0,d*s/2,s===1?0:PI,()=>{
  for(let i=0;i<16;i++){
   let x=(i-7.5)*w/16
   for(let j=0;j<9;j++)plane(x,j*h/9,0,w/16,h/9,tint('427586',.75+.45*rnd()),'glass')
  }
  for(let j=0;j<=9;j++)box(0,j*h/9,.07,w,.076,.18,'64777d')
  for(let i=-8;i<=8;i++)box(i*w/16,0,.12,i%4?.082:.22,h,i%4?.18:.44,'9faba9')
  box(0,h-.14,.2,w+.46,.41,.54,metal)
  at(0,.36,0,()=>portal(s===1?'D5-1':'D5-2',9.2))
  if(s===1){
   const colors=['#a7448e','#ec4287','#694694','#f35a97','#7d4daf','#d5442b']
   label(0,5.39,.48,17.8,11.31,(c,W,H)=>{
    const pitch=W/6
    colors.forEach((col,i)=>{
     let x=(i+.5)*pitch
     const left=x-pitch*.482
     c.fillStyle=col;c.fillRect(left,0,pitch*.964,H)
     for(let k=0;k<34;k++){
      let wave=.05*Math.cos(k*.53+i*3)+.055
      c.fillStyle='rgba(29,17,27,'+wave+')';c.fillRect(left+pitch*k*.0283,0,pitch*.0284,H)
     }
     text(c,i===5?'2026':'ICAIS',x,H*.388,pitch*.231,'#fff7ed')
     text(c,'国际人工智能',x,H*.46,pitch*.115,'#fff7ed')
     text(c,'科学家大会',x,H*.501,pitch*.115,'#fff7ed')
     text(c,'BEIJING   2026',x,H*.638,pitch*.102,'#fffeee')
    })
   },1536,912)
   for(let y of [5.38,16.7])box(0,y,.5,18.4,.08,.08,metal)
  }
 })
 slab(0,h,0,w,d,'557881','glass')
 for(let i=-8;i<=8;i++)box(i*w/16,h+.025,0,.098,.135,d,'d6dcda')
 for(let j=-10;j<=10;j++)box(0,h+.026,j*d/20,w,.19,.136,'bcc7c7')
 for(let s of [-1,1])box(s*w/2,16.2,0,1,2.23,d,ivory)
}

// Crooked edges follow the garden setbacks. The three stepped blocks are not rectangles.
function terrace(id,outline,body,entry,style=0){
 let pts=outline.map(p=>point(...p)), h=17.1
 // Clockwise in the plan, so reverse each edge for outward-facing walls.
 poly(pts,h,'dbdbd7','roof')
 pts.forEach((p,i)=>span(pts[(i+1)%pts.length],p,w=>{
  plane(0,-.1,-.065,w,h+.1,'393e40')
  facade(w,h,i===entry?id:'',style,false)
  box(0,h,0,w,.54,.27,'c7c8c3')
  box(0,h+.54,0,w,.073,.32,ivory)
 }))
 for(const [u,v,a,w,d] of body)place(u,v,a,()=>{
  block(0,0,w,d,h+.55)
  box(0,h+.03,0,w*.45,2.4,d*.7,'c0bcb6')
  box(0,h+2.43,0,w*.45+.38,.17,d*.7+.37,'dcdad1')
  for(let k of [-1,1]){
   box(k*w*.32,h+.05,0,.74,.55,d*.85,'a1a5a2')
   for(let j=0;j<3;j++){
    let z=(j-1)*1.8
    box(k*w*.32,h+.62,z,1.56,1.24,1.55,'c4c4bf')
    pole(k*w*.32,h+1.86,z,.63,.06,'555958',10)
   }
  }
 })
}
function pavilions(){
 section('D1')
 place(755,864,-.47,()=>pavilion(34.2,60.5,17.1,'D1',2))
 section('D2')
 place(686,713,0,()=>pavilion(34,46.5,17.1,'D2',0))
 section('D3')
 terrace('D3',[[648,535],[724,507],[752,556],[724,572],[724,633],[648,633]],[
  [686,584,0,34,45.5],[720,543,-.4,18,19]],1,1)
 section('D4')
 terrace('D4',[[816,444],[911,351],[950,391],[897,452],[914,491],[854,520]],[
  [883,418,-.776,58,25],[866,476,-.47,24,27]],4,2)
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
   text(c,'大牛坊',w*.36,h*.34,37,'white')
   text(c,'19 号院',w*.36,h*.71,36,'white')
   text(c,'5',w*.847,h*.52,89,'#ae382e')
  },286,128)
 })
 section('D6')
 terrace('D6',[[838,765],[904,732],[932,792],[904,878],[850,862],[836,844],[843,798]],[
  [878,777,-.465,30,27],[880,827,.28,30,35]],1,0)
 place(885,819,.28,()=>{
  box(0,19.65,0,15,.23,32.4,'6c6e6d')
  for(let i=-3;i<=3;i++)for(let j=-8;j<=8;j++){
   slab(i*2,19.92,j*1.87,1.92,1.81,pick(['35464f','3f515f','404f55']),'glass')
  }
 })
 for(let i=0;i<3;i++){
  section('D'+(7+i))
  place(1056,448+i*151,PI/2,()=>pavilion(55.5,34,17.1,'D'+(7+i),i%2?1:2))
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
 const end=point(1017,904),start=point(903,694)
 span(start,end,L=>{
  slab(0,.018,0,L,22.2,'edeceb','pave',5.7)
  for(let i=-6;i<=6;i++){
   slab(0,.028,i*1.56,L,i===0?1.95:.92,i%2?'c5baa6':'969593','pave',5.3)
  }
  for(let i=0;i<14;i++){
   let x=-L/2+i*9.24
   if(x>L/2-2)break
   slab(x,.037,0,.22,21,'c4c3c0')
   for(let side of [-1,1]){
    if(i%2===0)lamp(x,side*9.85,.04)
    else bench(x,side*9.85,.04)
   }
  }
  for(let s of [-1,1]){
   for(let i=0;i<9;i++){
    let x=-L/2+8+i*12.1,z=s*11.39
    if(x>L/2-4)break
    bed(x,z,7.91,1.84,.02)
    hedge(x,z,7.4,1.25,.165,.4,'7b9846')
    tree(x,z,5+rnd()*2,.18,i%4===0?1:0,0)
   }
  }
 })
}

function landscape(){
 section('D grounds')
 const outer=[[615,690],[623,519],[692,475],[758,442],[899,306],[1114,348],[1130,817],[1092,866],[785,980],[727,956],[622,753]]
 poly(outer.map(p=>point(...p)),.002,'f1f1ef','pave',.12,6)
 const loop=[[632,733],[634,514],[747,470],[900,323],[1111,370],[1111,837],[770,959],[632,733]]
 for(let i=1;i<loop.length;i++){
  span(point(...loop[i-1]),point(...loop[i]),L=>{
   slab(0,.008+i*.001,0,L+2.3,6.58,'afafb1','road',5.2)
   for(let s of [-1,1])box(0,.01,s*3.33,L,.11,.19,'cfcfc8')
   for(let j=2-L/2;j<L/2;j+=4)slab(j,.026,0,1.81,.102,'f5d799')
   for(let j=5-L/2;j<L/2-5;j+=10.8){
    lamp(j,4.08,.01)
    tree(j,-5.24,6+rnd()*4,.01,0,0)
   }
  })
 }
 boulevard()
 for(let spec of [
  [751,687,0,13,26,5,true],[804,805,-.47,10,24,4,true],[775,523,-.47,9,17,3,true],
  [793,487,-.47,10,19,3,false],[954,450,-.47,24,25,6,true],[984,567,0,10,31,6,false],
  [1000,745,0,8,42,7,false],[938,894,.28,13,16,3,false],[896,916,.28,14,22,4,false],
  [837,883,-.47,5,32,5,false],[729,948,-.47,9,17,3,false],[989,398,0,8,34,6,false],
  [1041,844,0,25,7,3,false],[859,383,-.785,9,14,3,false]
 ])gardenIsland(...spec)
}

function highline(){
 section('D high line')
 const route=[[-183,-93],...[ [918,323],[899,325],[765,454],[687,481],[652,491] ].map(p=>point(...p))]
 for(let i=1;i<route.length;i++){
  bridge(route[i-1],route[i],6.65,9.32,true,true)
  const [x,z]=route[i]
  pole(x,8.72,z,3.32,.56,'bdb8b1',20)
  pole(x,9.28,z,3.32,.032,'d9d9d6',20)
  path(x,z,5.55,5.55,9.32)
 }
 stairs(point(636,537),route.at(-1),6.4,0,9.32,true)
 // Covered pedestrian galleries from the glass hall to the two flanking wings.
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
    box(0,h-.31,s*w*.5,L,.51,.23,ivory)
    if(w<20)for(let x=-L/2+3;x<L/2;x+=6.7){
     box(x,.01,s*(w/2-.21),.21,h,.21,'a8a39c')
    }
   }
   for(let x=-L/2;x<L/2;x+=1.65)box(x,h+.025,0,.15,.23,w,w>20?'c79d80':'aeb5b4')
   if(w<20)for(let z=-w/2;z<w/2;z+=3.1)box(0,h+.05,z,L,.13,.096,'afb5b4')
  })
 }
}
export function dzone(){
 landscape()
 pavilions()
 highline()
}
