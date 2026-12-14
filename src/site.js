import {dzone} from './dzone.js'
import {marks} from './marks.js'
import * as T from 'three'
import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,rnd,tint,pick,PI,tau,path,mats,model,canvas} from './geometry.js'
import {bed,hedge,shrub,tree,shade,lamp,bench,planter} from './garden.js'
import {ang,c5,companion,letters} from './buildings.js'
const stone='d6d3cd',metal='a49c8c',ink='363b40'
import {flag,wind} from './flags.js'
import {north} from './north.js'
export {wind}
function gate(){
 section('Entrance garden')
 bed(0,-2.86,10.84,17.8)
 for(let s of [-1,1]){
  hedge(4.91*s,-2.94,.78,17.32,.15,.61)
  shrub(3.81*s,3.12,2.36,.16,'698933')
  shrub(4.43*s,1.33,1.8,.16)
  tree(3.39*s,-2.43,6.24,.14,0)
  tree(3.18*s,-8.32,7.5,.14,0)
  shrub(2.26*s,1.29,2.17,.16,'849f44')
  lamp(6.32*s,4.13,0,3.89)
  at(s*10.56,2.48,0,()=>{
   box(0,0,0,.98,3.48,.46,'333943')
   label(0,.22,.244,.9,3.19,(c,w,h)=>{
    let g=c.createLinearGradient(24,0,w,h);g.addColorStop(0,'#182561');g.addColorStop(.72,'#3c61c3');g.addColorStop(1,'#af8bb8')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.drawImage(marks.a,57,55,142,142)
    text(c,s===1?'C5-1':'C5-2',w/2,388,68,'#ffffff')
    c.drawImage(marks.academy,18,464,w-36,(w-36)*marks.academy.height/marks.academy.width)
    text(c,s===1?'→':'←',w/2,647,81,'#ffffff')
   },256,900)
  })
 }
 tree(.18,-2,6.46,.16,1)
 for(let x of [-4.6,4.6])shrub(x,2.42,2.56,.15,'527337')
 for(let i=-9;i<=9;i++)box(i*.576,.007,5.985,.567,.144,.104,i%2?'bab6b1':'b5b0af')
 for(let x of [-5.373,5.373])for(let i=0;i<29;i++)box(x,.006,5.68-i*.605,.11,.146,.598,'b8b5af')
 for(let i=0;i<3;i++){
  let x=(i-1)*3.03
  pole(x,.13,2.39,.104,i===1?14.88:14.15,'d6d2ca',14,.055)
  pole(x,.16,2.39,.2,.38,'85888c',12)
  pole(x,i===1?15:14.29,2.39,.093,.13,'e5cfad',10,.05)
  flag(i)
 }
 wind(.85)
 hedge(0,5.61,10.48,.59,.14,.4,'94a337')
 box(0,.16,4.73,8.43,1.54,.52,'fffefd','signStone')
 box(0,.13,4.74,8.6,.17,.62,'aaa8a0')
 block(0,4.72,8.4,.52,1.75,0,false)
 const ratio=marks.plaque.height/marks.plaque.width
 label(0,.685,5.011,6.34,6.34*ratio,(c,w,h)=>{
  c.drawImage(marks.plaque,0,0,w,h)
 },marks.plaque.width,marks.plaque.height)
}
function railing(x,z,w,y=0,art=false,red=false){
 const n=Math.max(1,Math.round(w/(red?1.55:2.07))),s=w/n
 box(x,y,z,w,.16,.23,red?'89634d':'dcd9cf')
 box(x,y+1.2,z,w,.061,.092,red?'995938':'b2b2a9')
 for(let i=0;i<=n;i++){
  let u=x-w/2+i*s
  box(u,y+.12,z,.055,1.1,.067,red?'91573c':'acaba2')
  if(i<n){
   if(red){for(let j=1;j<=8;j++)box(u+j*s/9,y+.15,z,.029,1.03,.039,'995b40')}
   else plane(u+s/2,y+.162,z,s-.06,1.02,'78c9d3','rail')
  }
 }
 if(art){
  label(x,y+.16,z+.023,w,1.01,(c,W,H)=>{
   const palette=['#163781','#177aca','#fcbb15','#1d9f55','#d7335d','#6b2981','#fa7826']
   for(let i=0;i<13;i++){
    let x=(i+.4)*W/13,r=52+Math.sin(i*17)*35
    for(let j=0;j<2;j++){
     c.lineWidth=22;c.strokeStyle=palette[(i*3+j)%7];c.beginPath();c.arc(x,H+2,r+j*22,PI,2*PI);c.stroke()
    }
   }
   let str='求真求实　敢为人先　立己达人　胸怀祖国　服务人民　脚踏实地　体魄强健　长成主义　予人为功　自强不息　厚德载物　'
   for(let i=0;i<str.length;i++){
    let x=(i+.45)*W/str.length
    text(c,str[i],x,101+Math.sin(x*.0053)*41,39,'white')
   }
  },4096,234)
 }
}
export function bridge(a,b,w=4.26,y=0,red=false,track=false){
 const artBridge=a[0]===-12
 span(a,b,L=>{
  box(0,y-.61,0,L,.6,w,'cdc6b9')
  slab(0,y,0,L,w,'f6f6f8','pave',5.6)
  path(0,0,L,w,y)
  for(let s of [-1,1]){let cut=red?Math.min(3.3,L*.48):.1; if(L>2*cut+.22 && !(artBridge&&s===1))railing(0,s*(w/2-.12),L-2*cut,y,false,red)}
  if(track){
   slab(0,y+.012,-.33,L,2.37,'d58a54')
   slab(0,y+.019,-.33,L,.046,'fff3dd')
   for(let i=0;i<L;i+=5.8)slab(i-L/2+.2,y+.02,-.33,.18,.12,'fcf5e8')
  }
  if(y>2)for(let x=9-L/2;x<L/2;x+=18)for(let s of [-1,1])pole(x,0,w*.27*s,.34,y-.61,'b6b1a7',10)
 })
}
export function stairs(a,b,w,low,high,red=false){
 span(a,b,L=>{
  let n=Math.ceil((high-low)/.162)
  path(0,0,L,w,low,high)
  for(let i=0;i<n;i++){
   let y=low+(i+1)*(high-low)/n,x=-L/2+(i+.5)*L/n
   box(x,low-.15,0,L/n+.003,y-low+.15,w,'c7c6c2')
   box(x-L/n/2+.025,y-.035,0,.052,.04,w,'e9e7e1')
  }
  for(let z of [-w/2+.05,0,w/2-.05]){
   beam([-L/2,low+1.05,z],[L/2,high+1.05,z],.055,'b6b5ad')
   for(let i=0;i<=n;i+=3)pole(-L/2+i*L/n,low+i*(high-low)/n,z,.036,1.05,metal,6)
   if(z){
    if(red){for(let i=0;i<=n;i++)box(-L/2+i*L/n,low+i*(high-low)/n,z,.043,1.04,.043,'8f5736')}
    else face([[-L/2,low+.03,z],[L/2,high+.03,z],[L/2,high+1.04,z],[-L/2,low+1.04,z]],'a1dbde','rail')
   }
  }
 })
}
function garden(){
 section('Sunken courtyard')
 const y=-5.24
 slab(-9,y,-55,60,32,'ffffff','pave',5.76)
 // The two east-west walks are at street level.
 bridge([-12,-71],[-12,-39],4.85)
 at(-14.46,-55,-PI/2,()=>railing(0,0,29,0,true))
 bridge([26,-71],[26,-39],4.51)
 for(let [x,z,w,a] of [[-39,-55,32,-PI/2],[21,-55,32,PI/2],[19,-71,4,PI],[19,-39,4,0]]){
  at(x,z,a,()=>{
   box(0,y,0,w,5.24,.43,stone)
   for(let i=0;i<w;i+=2.7){
    plane(i-w/2+1.34,y,.23,2.56,3.98,'384b59','glass')
    box(i-w/2,y,.28,.12,4.17,.19,ink)
   }
   railing(0,0,w)
  })
 }
 for(let [x,z,w,a] of [[-11,-39,52,PI],[-12,-71,53,0]]){
  at(x,z,a,()=>{
   box(0,y,-.09,w,5.25,.46,stone)
   for(let i=0;i<w/1.93-1;i++){
    let u=-w/2+1.12+i*1.93
    plane(u,y,.19,1.88,3.95,'39535f','glass')
    box(u-.93,y,.2,.079,4,.091,ink)
    if(i%4===0)box(u-.93,y,.44,.6,4.74,.64,'b4b2ae')
   }
   for(let [left,right] of [[-38.9,-34],[-33.8,-14.55],[-9.47,13.6]]){let X=(left+right)*.5-x;railing(Math.cos(a)*X,0,right-left,0)}
  })
 }
 for(let [X,Z,w,d] of [[-27,-57,12,12],[3,-55,16,11]]){
  bed(X,Z,w,d,y);hedge(X,Z+d/2-.58,w-.74,.6,y+.14,.58,'687d36')
  hedge(X,Z-d/2+.57,w-.74,.6,y+.14,.5,'74893d')
  for(let s of [-1,1]){tree(X+3*s,Z,9.35,y+.15,s>0?2:0);bench(X+3*s,Z+d/2+1,y)}
 }
 stairs([1,-44.12],[13.7,-44.12],5.82,y,0)
 stairs([-21.1,-66.14],[-33.8,-66.14],5.5,y,0)
 for(let [x,z,w,d] of [[17.35,-55,7.31,32],[-36.4,-55,5.2,32],[-.35,-39.9,28,1.8],[-4,-69.87,43,2.29]]){
  box(x,-.61,z,w,.6,d,stone);slab(x,0,z,w,d,'f4f5f6','pave',5.76);path(x,z,w,d,0)
 }
 at(-33.5,-50.9,PI/2,()=>railing(0,0,17,0))
 at(13.7,-57.14,-PI/2,()=>railing(0,0,19.35))
 for(let z of [-68,-42])for(let x of [16.8,-36.25])lamp(x,z)
 at(-38.65,-55,-PI/2,()=>letters(0,y+3.47,.34,6.18,.82,'AI 餐厅','#60c6f4'))
 at(-18.25,-36.91,PI,()=>{
  for(let x of [-2.45,2.45])box(x,0,0,.11,3,.12,ink)
  box(0,2.98,0,5.8,.11,.98,'515f66')
  box(0,.89,0,5.11,1.88,.16,ink)
  label(0,.96,.094,4.91,1.73,(c,w,h)=>{
   let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#141952');g.addColorStop(.5,'#415dc0');g.addColorStop(1,'#b16aab')
   c.fillStyle=g;c.fillRect(0,0,w,h);text(c,'星海共赴   无界启航',w/2,154,79,'white')
   text(c,'2 0 2 6    ·    北 京 中 关 村 学 院',w/2,247,25,'white')
  },1024,360)
 })
}
function streets(){
 section('Paving')
 for(let [x,z,w,h] of [[-101,-55,124,32],[127,-55,212,32],[35,11,396,100],[35,-118,396,94]])slab(x,0,z,w,h,'f7f6f5','pave',6.4)
 slab(21,-5.6,0,1800,1800,'b4c48d','lawn',12)
 for(let s of [1,-1]){
  at(12*s,0,-s*ang,()=>{
   let u=36.8*s
   slab(u,.016,10.22,81.3,7.45,'b1b1b7','road',6)
   for(let i=0;i<18;i++)slab(s*(i*4.26+.28),.018,10.18,1.73,.118,'e6af52','line')
   for(let j=0;j<13;j++)slab(s*6.47,.018,6.93+.54*j,.38,.29,'e4e4e0','line')
   for(let z of [6.17,14.32]){
    box(u,.014,z,76.36,.138,.27,'cdc9c0')
    slab(u,.019,z+(z<9?.26:-.26),76.36,.104,'eeeeee')
   }
   slab(u,.02,14.94,76.4,.49,'2e68a4')
   for(let j of [23,56]){
    pole(j*s,.023,8.24,.37,.023,'4a5056',24)
    for(let k=-3;k<=3;k++)slab(j*s,.047,8.24+.07*k,.45,.021,'80837e')
   }
   bed(36*s,20,46,6)
   for(let i=0;i<7;i++)tree((17+5.53*i)*s,19,5.7+rnd()*2,.16)
   for(let i=0;i<5;i++)lamp((14.5+i*10)*s,16.2)
   for(let i=0;i<4;i++)bench((18+10*i)*s,16.83)
  })
 }
 box(0,.014,14.29,24.29,.138,.27,'cdc9c0')
 slab(0,.02,14.94,24.8,.49,'2e68a4')
 for(let i=0;i<24;i++)box(i-11.5,.014,14.29,.015,.14,.28,'7e7b75')
 slab(0,.018,10.15,24.6,7.72,'b1b1b7','road',6)
 for(let i=-2;i<=2;i++)slab(i*4,.0193,10.12,2,.11,'e6af52','line')
 for(let s of [-1,1]){
  at(s*82,-46,-s*ang,()=>{
   slab(0,.017,0,7.67,113,'b1b1b7','road',6)
   for(let k=-10;k<11;k++)slab(0,.025,k*5,.13,2.26,'edae40')
   for(let j=0;j<8;j++)slab(-3.07+j*.87,.027,40,.43,2.92,'f3f0eb')
  })
 }
 for(let s of [-1,1])planter(s*21.8,15.35)
}
function arcade(){
 section('High line')
 // Elevated link from the north flight past the west side and on to the next block.
 stairs([61,14.6],[81.24,14.6],6.4,0,9.32,true)
 bridge([81,14.6],[98,14.6],6.63,9.32,true,true)
 bridge([94.7,14.6],[94.7,-53.3],6.63,9.32,true,true)
 bridge([95,-53.3],[53,-53.3],6.65,9.32,true,true)
 bridge([53,-53.3],[23,-70],6.65,9.32,true,true)
 bridge([23,-70],[-20,-66],6.65,9.32,true,true)
 bridge([-20,-66],[-89,-60],6.65,9.32,true,true)
 bridge([-89,-60],[-141,-68],6.65,9.32,true,true)
 bridge([-141,-68],[-183,-93],6.65,9.32,true,true)
 stairs([29,-44],[49,-44],4.43,0,9.32,true)
 bridge([49,-44],[55,-44],5.68,9.32,true)
 bridge([52,-44],[52,-53.3],5.68,9.32,true)
 for(let i=-3;i<4;i++){
  lamp(70,-22+i*5.5,0,3.14)
 }
}
export function campus(){
 streets();c5();gate();garden()
 section('West court')
 companion(-53,-78,.14,50,25,'C6')
 companion(8,-84,-.09,43,28,'C7')
 companion(44,-83,.94,25,24,'')
 section('North court')
 north()
 arcade()
 dzone()
}
