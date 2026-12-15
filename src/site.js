import {courtWings} from "./courtWings.js"
import {tea} from './tea.js'
import {seminar} from './seminar.js'
import {approach} from './approach.js'
import {retail} from './retail.js'
import {groundPlate} from './geometry.js'
import {northVoid} from './lowerNorth.js'
import {cwalk} from './cwalk.js'
import {collectDeck,collectFlight,buildSkyway} from './highline.js'
import {dzone} from './dzone.js'
import {marks} from './marks.js'
import * as T from 'three'
import {at,section,box,plane,pole,span,face,beam,slab,poly,block,label,text,rnd,tint,pick,PI,tau,path,mats,model,canvas} from './geometry.js'
import {bed,hedge,shrub,tree,shade,lamp,bench,planter} from './garden.js'
import {ang,c5,letters} from './buildings.js'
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
    text(c,s===1?'C5-1':'C9-1',w/2,388,68,'#ffffff')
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
 if(red)return collectDeck(a,b,w,y,track)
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
 if(red)return collectFlight(a,b,w,low,high)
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
import {basement} from './courtPlan.js'
import {lowerCourt} from './lowerCourt.js'
function garden(){
 lowerCourt(railing)
}
function streets(){
 section('Paving')
 const pavePlate=(outer,hole)=>{
  const rev=hole.slice().reverse(),verts=outer.concat(rev)
  const contour=pts=>pts.map(([x,z])=>new T.Vector2(x,z))
  for(const ids of T.ShapeUtils.triangulateShape(contour(outer),[contour(rev)])){
   let [a,b,d]=ids.map(i=>verts[i])
   if((b[0]-a[0])*(d[1]-a[1])>(d[0]-a[0])*(b[1]-a[1]))[b,d]=[d,b]
   const tri=[a,b,d]
   face(tri.map(([x,z])=>[x,0,z]),'f7f6f5','pave',tri.flatMap(([x,z])=>[x/6.4,-z/6.4]),[0,1,0])
  }
 }
 // Shape campus core paving strictly inside the Zone C perimeter loop road so no white
 // wedges protrude past the C9 SE curved bend or into the C7 NW green lawn triangle.
 pavePlate([
  [-89.5,-102],[-87.1,-112.4],[-80.1,-119.8],[-68.0,-122.4],[-45.0,-123.0],[10.0,-124.0],[37.5,-113.0],
  [43.0,-109.2],[59.8,-76.0],[73.2,-70.6],[77.55,-61.3],[83.5,-36.0],[99.0,-4.3],[79.6,-3.1],[69.48,8.00],
  [15.92,14.82],[12.0,15.2],[-12.0,15.2],[-15.92,14.82],[-78.41,6.78],
  [-78.5,2.0],[-83.8,.25],[-88.4,-4.85],[-89.5,-10.8],[-89.5,-55.0]
 ],basement)
 // Keep the C1–C3 apartment precinct paved around northVoid while staying East of the E–W street.
 pavePlate([
  [85.5,-128.0],[233.0,-165.0],[233.0,61.0],[101.0,61.0],[99.0,-4.3],[83.5,-36.0],[77.55,-61.3],[73.2,-70.6],[71.0,-94.0]
 ],northVoid)
 slab(21,-5.6,0,1800,1800,'b4c48d','lawn',12)
 for(let s of [1,-1]){
  at(12*s,0,-s*ang,()=>{
   // approach.js continues the North carriageway around the tea house and curves the South carriageway around C9 SE.
   const end=s===1?56:65.0
   slab((end-1)*s/2,.033,10.22,end+1,7.67,'72757c','road',6)
   for(let i=.28;i<end-.86;i+=4.26)slab(i*s,.037,10.18,1.73,.118,'e6af52','line')
   for(let j=0;j<13;j++)slab(s*6.47,.037,6.93+.54*j,.38,.29,'e4e4e0','line')
   for(let z of [6.16,14.28]){
    // Stop South kerbs & blue strip cleanly at -end (-65.0) where roads[2] begins its rounded 90° bend.
    const pieces=s<0?[[-end,1.38]]:z>9?[[-1.38,4.52],[16.53,end]]:[[-1.38,end]]
    for(const [a,b] of pieces){
     box((a+b)/2,.014,z,b-a,.138,.27,'cdc9c0')
     slab((a+b)/2,.036,z+(z<9?.26:-.26),b-a,.104,'dddcd4')
     if(z>9)slab((a+b)/2,.02,14.94,b-a,.49,'2e68a4')
    }
   }
   for(let j of [23,s===1?53:56]){
    pole(j*s,.038,8.24,.37,.02,'4a5056',24)
    for(let k=-3;k<=3;k++)slab(j*s,.059,8.24+.07*k,.45,.021,'80837e')
   }
   // The next bay is the full width of the stone steps and escalators.
   // Keep both service doors and the apron beside the C4 stair clear.
   if(s===1)bed(24.2,20,15.6,6)
   else bed(-34,20,42,6)
   for(let i=0;i<(s===1?3:6);i++)tree((17+5.53*i)*s,19,5.7+rnd()*2,.16)
   for(const x of s===1?[16.9,24.5,26.8]:[-14.5,-24.5,-34.5,-44.5,-54.5])lamp(x,16.2)
   for(let i=0;i<(s===1?2:4);i++)bench((18+10*i)*s,16.83)
  })
 }
 box(0,.014,14.28,24.29,.138,.27,'cdc9c0')
 slab(0,.02,14.94,24.8,.49,'2e68a4')
 for(let i=0;i<24;i++)box(i-11.5,.014,14.28,.015,.14,.28,'7e7b75')
 slab(0,.033,10.22,24.6,7.67,'72757c','road',6)
 for(let i=-2;i<=2;i++)slab(i*4,.037,10.18,1.73,.118,'e6af52','line')
 approach()
 for(let s of [-1,1])planter(s===1?17.8:-21.8,15.35)
}
export function campus(){
 streets();c5();gate();garden();retail();tea()
 section('West court')
 courtWings()
 seminar()
 section('North court')
 north()
 cwalk()
 dzone()
 buildSkyway()
}
