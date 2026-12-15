import {stairHead,stairAngle} from './teaDeck.js'
import {at,box,face,plane,pole,poly,slab,span,PI,tau,section,block,label,text} from './geometry.js'
import {lamp,shrub} from './garden.js'

// The internal street turns by the tea house. Endpoints line up with the
// front wing, the back service lane and the eastern access on the city road.
const island=[99.05,-4.31]
export const roads=[
 // roads[0]: East–West internal street branching from the C2–C7 T-junction past C7 & C6 (全惠便利店) to C4.
 [[64.3,-120.0],[64.2,-111.0],[65.4,-94.0],[68.7,-80.4],[73.2,-70.6],[77.55,-61.3],[81.0,-47.0],[83.5,-36.0],
  [84.57,-31.46],[87.61,-27.45],[93.19,-24.37],[96.35,-21.47],[98.12,-17.6],island],
 // roads[1]: C5 NE carriageway curving around C4 roundabout out to the NE perimeter.
 [[68.84,2.99],[70.33,2.79],[72.33,2.18],[74.42,.97],[76.46,-.74],[79.63,-3.11],
  [82.69,-4.85],[86.3,-5.93],[90.3,-6.46],[94.36,-6.03],island,[107.98,1.81],[116,9],[144,30],[162,46]],
 // roads[2]: Continuous South -> West -> C2–C7 T-junction -> C2 West -> North perimeter loop road.
 [[-77.77,1.84],[-80.6,1.38],[-83.8,.25],[-86.5,-1.85],[-88.4,-4.85],[-89.3,-7.8],[-89.5,-10.8],
  [-89.5,-28],[-89.5,-55],[-89.5,-80],[-89.5,-102],[-88.9,-107.4],[-87.1,-112.4],[-84.2,-116.6],
  [-80.1,-119.8],[-75.0,-121.6],[-68.0,-122.4],[-45,-123],[10,-124],[42,-125.6],[55.5,-126.9],
  [64.5,-128.0],[73.5,-130.6],[86.0,-135.8],[108.0,-145.6],[124.5,-154.2],[135.0,-156.5],[265.0,-139.0],[280.0,-139.0]],
 // roads[3]: Main East vehicular entrance throat from 大牛房二环路.
 [[27.3,8.28],[23.6,18],[20.8,29],[15.05,43],[12.5,51.6]]
]
const asphalt='72757c',gutterCol='c7c3ba'
function roadTri(a,b,d,y,col=asphalt,kind='road',tile=6){
 if((b[0]-a[0])*(d[1]-a[1])>(d[0]-a[0])*(b[1]-a[1]))[b,d]=[d,b]
 const tri=[a,b,d]
 face(tri.map(([x,z])=>[x,y,z]),col,kind,tri.flatMap(([x,z])=>[x/tile,-z/tile]),[0,1,0])
}
function curbRun(pts,y=.016){
 for(let i=1;i<pts.length;i++)span(pts[i-1],pts[i],length=>{
  const n=Math.max(1,Math.ceil(length/1.12))
  for(let j=0;j<n;j++)box((j+.5)*length/n-length/2,y,0,length/n-.008,.136,.26,j%2?'bcb8b1':'c7c3bb')
 })
}
function lane(points,y,width){
 let prev=null,s=0
 const isEW=points===roads[0],isLoop=points===roads[2],isGate=points===roads[3]
 const normal=(a,b)=>{
  const d=Math.hypot(...[a[0]-b[0],a[1]-b[1]])
  return [(a[1]-b[1])/d,(b[0]-a[0])/d]
 }
 for(let i=0;i<points.length;i++){
  const p=points[i]
  const a=i?normal(points[i-1],p):normal(p,points[1])
  const b=i+1<points.length?normal(p,points[i+1]):a
  const k=1+a[0]*b[0]+a[1]*b[1]
  const edge=(offset,h)=>[p[0]+(a[0]+b[0])*offset/k,y+h,p[1]+(a[1]+b[1])*offset/k]
  if(prev){
   const q0=points[i-1],mx=(q0[0]+p[0])/2,mz=(q0[1]+p[1])/2
   const L=Math.hypot(p[0]-q0[0],p[1]-q0[1])
   // World-space planar UVs eliminate texture stretching/seams where T-junction fillets meet road ribbons.
   const worldQuad=(l,r,h,c,kind='solid',tile=6)=>{
    const v0=prev(l,h),v1=prev(r,h),v2=edge(r,h),v3=edge(l,h)
    face([v0,v1,v2,v3],c,kind,[v0[0]/tile,-v0[2]/tile,v1[0]/tile,-v1[2]/tile,v2[0]/tile,-v2[2]/tile,v3[0]/tile,-v3[2]/tile],[0,1,0])
   }
   worldQuad(-width/2,width/2,0,asphalt,'road',6)

   // Authentic granite drainage gutter bands (step_2144_shot_5) along internal streets; white edge lines only at outer gates.
   for(const side of [1,-1]){
    // Keep East gutter/curb of roads[2] (side === 1) open across the C2–C7 T-junction throat (x ∈ [55.5, 73.5]).
    const inTThroat=isLoop&&side===1&&mx>55.0&&mx<74.0&&mz<-122&&mz>-134
    if(inTThroat)continue
    if(isGate||points===roads[1]&&i>10){
     const e=side*(width/2-.19)
     worldQuad(e-.052,e+.052,.004,'dddcd4','solid',4)
    }else{
     const gIn=side*(width/2-.34),gOut=side*width/2
     const lo=Math.min(gIn,gOut),hi=Math.max(gIn,gOut)
     worldQuad(lo,hi,.002,gutterCol,'pave',3.2)
     // Slotted cast-iron storm-drain grates set flush in the granite gutter every ~11 m.
     if(L>5){
      const [gx,,gz]=edge(side*(width/2-.17),0)
      at(gx,gz,Math.atan2(p[1]-q0[1],p[0]-q0[0]),()=>slab(-.9,y+.004,0,.62,.24,'3a4046'))
     }
    }
   }

   // Continuous raised granite curbstones with clean pedestrian/junction openings.
   if((points===roads[1]&&i<=8)||isLoop||isEW){
    for(const side of [-1,1]){
     // Leave T-junction throat & bellmouth fillet range open on both roads[2] East side (side === 1) and roads[0] West end.
     if(isLoop&&side===1&&mx>55.0&&mx<74.0&&mz<-122&&mz>-134)continue
     if(isEW&&i===1)continue
     // Leave crosswalk & stone-plaza openings clear.
     if(isLoop&&Math.abs(mz+55)<4.5&&mx<-80)continue
     if(isLoop&&mx>59&&mx<68&&side===-1&&mz<-122)continue
     if(isLoop&&mx>102&&mx<114&&mz<-140)continue
     if(isEW&&mz>-61.5&&mz<-51.5)continue
     const dist=side*4.02
     const [x,,z]=prev(dist,0),[u,,v]=edge(dist,0)
     curbRun([[x,z],[u,v]],y-.018)
    }
   }

   // Per real photos (step_2144_shot_5 & step_2084_shot_1), the internal C2–C7–C6 courtyard street & T-junction
   // have clean dark asphalt without highway yellow centerlines; dashed yellow centerlines appear only on outer approaches.
   const showYellowDash=isGate||(points===roads[1]&&i>9)||(isLoop&&(mx<-74||mx>136))
   if(showYellowDash){
    for(let j=Math.floor(s/4)*4+.64;j<s+L;j+=4){
     const a0=Math.max(s,j),b0=Math.min(s+L,j+1.74)
     if(b0>a0)span(q0,p,len=>slab((a0+b0-len)/2-s,y+.005,0,b0-a0,.102,'e8b653'))
    }
   }
   s+=L
  }
  prev=edge
 }
}
function stairApron(){
 // Aligned with the stair, leaving both long sides open as footpaths.
 // The shop apron and moving comb plates are separate, higher surfaces.
 at(76.9,23.614,Math.atan2(10.286,40.2),()=>{
  poly([[-27.17,-7.6],[-11.4,-13.95],[-7.34,-16.08],[-5,-18.31],[-3.32,-20.69],
   [-.98,-23.47],[-.98,.97],[8.45,.97],[8.45,10.16],[-27.17,10.16]],
   .029,'dad7d1','pave',0,4.3)
 })
 at(...stairHead,stairAngle,()=>{
  // Granite setts laid in staggered courses at the foot of the stairs.
  const colors=['cac7c1','d2cfc9','d7d4ce','c4c2be','c9c8c4']
  function course(start,end,z,row){
   for(let x=start-.41*(row%2),j=0;x<end;x+=.82,j++){
    const a=Math.max(start,x),b=Math.min(end,x+.82)
    if(b-a>.023)slab((a+b)/2,.035,z,b-a-.012,.393,colors[(row*17+j*13+j*row)%5])
   }
  }
  for(let r=0;r<39;r++){
   const z=r*.404-7.21
   if(Math.abs(z)<5.88)course(-27.17,-23.5,z,r)
   else course(-27.17,-.04,z,r)
  }
  slab(-13.5,.038,8.44,26.91,.231,'8e8c87')
  for(let t of [-1,1]){
   const end=-.05,len=end+26.83
   slab(end-len/2,.037,t*7.26,len,.129,'878580')
   slab(end-len/2,.039,t*7.26,len,.032,'4e5050')
   for(let j=1;j<len;j+=1.05)slab(end-j,.041,t*7.26,.028,.128,'b1b0aa')
  }
 })
 // Grates sit flush with the stone around the existing trees along the lawn.
 for(const [x,z] of [[71,32],[82,34]])at(x,z,Math.atan2(10.286,40.2),()=>{
  slab(0,.042,0,1.13,1.13,'494641')
  for(let side of [-1,1]){
   slab(side*.545,.044,0,.04,1.13,'939089')
   slab(0,.044,side*.545,1.05,.04,'939089')
   for(let j=-9;j<=9;j++){
    let length=Math.abs(j)<=4?.29:.514
    slab(j*.054,.048,side*(.52-length/2),.029,length,'827f76')
   }
  }
 })
}
function crossing(x,z,a){
 at(x,z,a,()=>{
  for(let j=-5;j<=5;j++)slab(0,.08,j*.64,2.96,.31,'e7e5de')
  for(let side of [-1,1])slab(side*2.32,.079,side*1.65,.25,3.16,'e9e8e2')
 })
}
function trafficCircle(){
 at(...island,0,()=>{
  const layers=[[8.91,.06,'6b6965'],[4.17,.082,'dfd8cd'],[3.92,.19,'8c9082'],[3.74,.212,'66794e']]
  for(const [r,h,c] of layers)pole(0,.03,0,r,h-.03,c,56)
  block(0,0,5.78,5.78,1.1,0,false)
  for(let j=0;j<36;j++){
   const angle=j*tau/36
   at(4.38*Math.cos(angle),4.38*Math.sin(angle),angle,()=>slab(0,.073,0,.11,.79,'e6cb90'))
   if(j%2===0)shrub(2.9*Math.cos(angle),2.9*Math.sin(angle),1.07,.21)
  }
  for(let j=0;j<7;j++)shrub(1.27*Math.cos(tau*j/7),1.27*Math.sin(tau*j/7),1.36,.22)
 })
}
function eastGate(){
 // The two sides of the entrance remain separated by a pedestrian passage.
 at(19.5,32.3,.344,()=>{
  for(const side of [-1,1]){
   const x=side*5.23
   box(x,.026,0,.84,1.14,5.6,'918a81')
   box(x,1.16,0,.9,.08,5.72,'d9cfbd')
   box(x,.032,3.02,.83,2.63,.56,'4b4b4c')
   plane(x,2.28,3.31,.69,.087,'e5ca99','lit')
   label(x,1.14,3.323,.67,.94,(c,w,h)=>text(c,'C',w/2,h/2,h*.7,'white'),128,184)
   block(x,0,.92,6.33,2.65,0,false)
  }
  for(let i=-3;i<=3;i++){
   if(i===0)continue
   pole(i*1.28,.063,2.69,.066,.72,'787c7d',12)
   pole(i*1.28,.641,2.69,.067,.054,'d9dbd2',12)
  }
  for(let i=0;i<2;i++)lamp((i?1:-1)*7.76,4,.08)
 })
}
function southGate(){
 // Zone C South entrance promenade & gate piers between C8 and C9 connecting the θ plaza spine
 // across the South perimeter loop road out to 大牛房四巷 (matching Baidu 21z step_2006_shot_1).
 slab(-109.8,.031,-55,32.6,6.8,'d8d4cc','pave',4.2)
 for(const s of [-1,1]){
  slab(-109.8,.033,-55+s*3.26,32.4,.18,'96938c')
  lamp(-101,-55+s*4.2,0,4.2)
  lamp(-117,-55+s*4.2,0,4.2)
 }
 at(-121.5,-55,PI/2,()=>{
  for(const side of [-1,1]){
   const x=side*4.4
   box(x,.026,0,.78,1.08,3.8,'918a81')
   box(x,1.10,0,.86,.07,3.92,'d9cfbd')
   box(x,.032,1.62,.76,2.38,.52,'4b4b4c')
   plane(x,2.08,1.89,.62,.075,'e5ca99','lit')
   label(x,1.06,1.90,.6,.84,(c,w,h)=>text(c,'C',w/2,h/2,h*.7,'white'),128,184)
   block(x,0,.86,4.0,2.42,0,false)
  }
  for(let i=-2;i<=2;i++){
   if(i===0)continue
   pole(i*1.25,.04,1.45,.064,.72,'787c7d',12)
   pole(i*1.25,.63,1.45,.065,.052,'d9dbd2',12)
  }
 })
}
// Authentic C2–C7 T-junction (T字路口) & E–W internal street paving (matching Tencent clean satellite
// step_2092_shot_1, Baidu Earth leaf-off step_2084_shot_1, Baidu 21z step_2072_shot_2 & Quanhui street photo step_2144_shot_5):
// - Rounded NE & SE bellmouth asphalt fillets with world-matched UVs, curved granite drainage gutters & curbs;
// - Two-tone patterned granite sidewalks along both sides of the C2–C7–C6 E–W street;
// - Signature 3-band flush light-grey granite pedestrian plaza crossing spanning curb-to-curb near C6 / C2–C3 entrance.
function quadBezier(p0,p1,p2,n=10){
 const out=[]
 for(let k=0;k<=n;k++){
  const t=k/n,u=1-t
  out.push([u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]])
 }
 return out
}
function tJunctionC2C7(){
 const y=.0355
 const hub=[64.4,-121.2]
 // SE bellmouth curve (from South-coming East road edge [55.9,-123.1] curving East into E–W street South edge [60.37,-111.0]).
 const seRoad=quadBezier([55.9,-123.1],[60.4,-123.6],[60.37,-111.0],10)
 const seGutter=quadBezier([55.9,-123.44],[60.06,-123.94],[60.71,-111.0],10)
 const seCurb=quadBezier([55.9,-122.92],[60.58,-123.42],[60.19,-111.0],10)
 // NE bellmouth curve (from E–W street North edge [68.03,-111.0] curving NW into North-going East road edge [74.6,-126.9]).
 const neRoad=quadBezier([68.03,-111.0],[68.4,-124.8],[74.6,-126.9],10)
 const neGutter=quadBezier([67.69,-111.0],[68.06,-125.14],[74.48,-127.22],10)
 const neCurb=quadBezier([68.21,-111.0],[68.58,-124.62],[74.68,-126.72],10)

 for(let k=0;k<seRoad.length-1;k++){
  roadTri(hub,seRoad[k],seRoad[k+1],y,asphalt,'road',6)
  roadTri(seRoad[k],seGutter[k],seGutter[k+1],y+.0022,gutterCol,'pave',3.2)
  roadTri(seRoad[k],seGutter[k+1],seRoad[k+1],y+.0022,gutterCol,'pave',3.2)
 }
 for(let k=0;k<neRoad.length-1;k++){
  roadTri(hub,neRoad[k],neRoad[k+1],y,asphalt,'road',6)
  roadTri(neRoad[k],neGutter[k],neGutter[k+1],y+.0022,gutterCol,'pave',3.2)
  roadTri(neRoad[k],neGutter[k+1],neRoad[k+1],y+.0022,gutterCol,'pave',3.2)
 }
 // Fill central throat triangle between the two bellmouth anchors on roads[2].
 roadTri(hub,[55.9,-123.1],[74.6,-126.9],y,asphalt,'road',6)
 curbRun(seCurb,y-.018)
 curbRun(neCurb,y-.018)

 // Flush granite threshold band across the E–W street throat & crosswalk to the West circular plaza (62.5,-144.5).
 at(64.25,-118.4,.02,()=>{
  slab(0,y+.003,0,7.0,.48,'d5d1c8','pave',2.8)
  slab(0,y+.0035,0,7.0,.10,'8e8b84')
 })
 crossing(63.2,-127.8,-.14)
 crossing(108.0,-145.6,-.40)

 // Continuous two-tone patterned granite sidewalks along North & South flanks of the C2–C7–C6 E–W street.
 const southWalk=[[42,-120.0],[55.5,-120.8],[58.5,-118.5],[58.3,-110.5],[59.5,-94.0],[62.8,-80.4],[67.2,-70.6],[71.6,-61.3],[75.4,-47.0],[78.2,-36.0]]
 const northWalk=[[86.5,-128.8],[74.8,-124.5],[70.4,-121.5],[70.2,-110.5],[71.4,-94.0],[74.6,-80.4],[79.1,-70.6],[83.5,-61.3],[86.8,-47.0],[89.0,-36.0]]
 for(const pts of [southWalk,northWalk]){
  for(let i=1;i<pts.length;i++)span(pts[i-1],pts[i],w=>{
   slab(0,.029,0,w+.45,4.2,'d6d2c9','pave',3.8)
   // Subtle two-tone stone accent band matching step_2144_shot_5 & step_2174_shot_1.
   slab(0,.0302,-.85,w+.2,.42,'bcb8af','pave',2.4)
   slab(0,.0302,.95,w+.2,.28,'c5c1b8','pave',2.4)
  })
 }

 // Signature 3-band flush light-grey granite pedestrian plaza crossing (step_2084_shot_1 & step_2092_shot_1)
 // spanning curb-to-curb across the dark asphalt E–W street between C6/C5 and C2–C3's South plaza entrance.
 at(78.8,-56.4,Math.atan2(14.3,3.45),()=>{
  // Base dark-granite frame flush with the asphalt crown.
  slab(0,.0372,0,9.4,7.66,'63656a','pave',3.4)
  for(const x of [-3.1,0,3.1]){
   slab(x,.0384,0,2.35,7.62,'DFDCD4'.toLowerCase(),'pave',2.6)
   for(let r=-3;r<=3;r++){
    if((r+Math.round(x))%2===0)slab(x+(r%2)*.42,.0392,r*.98,.68,.46,'c6c2b9')
   }
   for(const s of [-1,1])slab(x+s*1.19,.0388,0,.09,7.62,'8f8c85')
  }
  // Pedestrian plaza bollards at North & South sidewalk thresholds (leaving wide barrier-free passages).
  for(const s of [-1,1])for(const x of [-3.8,3.8]){
   pole(x,.034,s*4.25,.076,.82,'353c43',10)
   pole(x,.74,s*4.25,.08,.055,'e8e4d5',10)
  }
 })
}

export function approach(){
 section('C · Streets and forecourt')
 for(const [i,road] of roads.entries())lane(road,[.0355,.044,.035,.054][i],i===3?9.4:7.67)
 tJunctionC2C7();trafficCircle();eastGate();southGate();stairApron()
 crossing(109.03,2.75,.702)
 crossing(90.78,-25.7,.504)
 crossing(-89.5,-55,PI/2)
 crossing(24,17,PI/2+.31)
}
