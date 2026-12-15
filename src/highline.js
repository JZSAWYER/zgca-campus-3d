import {teaCut,clearCourt} from './teaDeck.js'
import {isTeaStair,teaStair} from './teaStair.js'
import {isGardenStair,atRearDoor,grandStair} from './grandStair.js'
import * as T from 'three'
import {at,box,beam,pole,slab,face,block,path,section,canvas,label,text,mats,obstacles} from './geometry.js'
// Survey control points from the site modules. Assemble the entire trunk
// before sweeping the deck, so crossing a district boundary has no seam.
const edges=[]
export const promenade=[],flights=[]
export const collectDeck=(a,b,w,y,track)=>edges.push({a,b,w,y,track})
export const collectFlight=(a,b,w,y,h)=>flights.push({a,b,w,y,h})
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const lerp=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]
const unit=(a,b)=>[(b[0]-a[0])/dist(a,b),(b[1]-a[1])/dist(a,b)]
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
function chains(list){
 const result=[]
 while(list.length){
  const {a,b,w,y,track}=list.shift(),pts=[a,b]
  for(let end of [0,1]){
   pts.reverse()
   while(true){
    let p=pts.at(-1),j=list.findIndex(e=>Math.min(dist(e.a,p),dist(e.b,p))<.025)
    if(j===-1)break
    const e=list.splice(j,1)[0]
    pts.push(dist(p,e.a)<.025?e.b:e.a)
   }
  }
  if(track&&pts[0][0]>pts.at(-1)[0])pts.reverse()
  result.push({pts,w,y,track})
 }
 return result
}
// Tangential quadratic fillets replace the polyline corners. Both edges of
// each section are offset along the same normal, including through a bend.
function sample(line){
 const {pts,track}=line,out=[]
 let length=0
 function point(p,t){
  if(out.length){
   let d=dist(p,out.at(-1).p)
   if(d<.0001)return
   length+=d
  }
  out.push({p,t,n:[-t[1],t[0]],s:length})
 }
 let last=pts[0]
 function straight(to){
  let d=dist(last,to),n=Math.ceil(d/3.2)
  if(d<.0001)return
  const u=unit(last,to)
  if(!out.length)point(last,u)
  for(let k=1;k<=n;k++)point(lerp(last,to,k/n),u)
  last=to
 }
 for(let j=1;j<pts.length-1;j++){
  const a=pts[j-1],p=pts[j],b=pts[j+1],u=unit(a,p),v=unit(p,b)
  const angle=Math.acos(clamp(u[0]*v[0]+u[1]*v[1],-1,1))
  if(angle<.001){straight(p);continue}
  const r=track?31:12
  const d=Math.min(r*Math.tan(angle/2),dist(a,p)*.487,dist(p,b)*.487)
  const left=lerp(p,a,d/dist(a,p)),right=lerp(p,b,d/dist(p,b))
  straight(left)
  const n=Math.max(4,Math.ceil(angle/.048),Math.ceil(2*d/.98))
  for(let i=1;i<=n;i++){
   const f=i/n,A=lerp(left,p,f),B=lerp(p,right,f)
   point(lerp(A,B,f),unit(A,B))
  }
  last=right
 }
 straight(pts.at(-1))
 line.len=length;line.rows=out
}
function pos(row,h,off=0){
 return [row.p[0]+off*row.n[0],h,row.p[1]+off*row.n[1]]
}
function query(line,s){
 s=clamp(s,0,line.len)
 const rows=line.rows
 let a=0,b=rows.length-1
 while(b-a>1){let k=(a+b)>>1;if(rows[k].s<s)a=k;else b=k}
 const A=rows[a],B=rows[b],f=(s-A.s)/(B.s-A.s)
 const v=lerp(A.t,B.t,f),t=unit([0,0],v)
 return {p:lerp(A.p,B.p,f),s,t,n:[-t[1],t[0]]}
}
export function deckView(f){
 if(!promenade.length)return
 const line=promenade[0],d=clamp(f,0,1)*(line.len+23)
 if(d>=line.len-5){
  const r=line.rows.at(-1)
  const q=pos(r,line.y+1.68,-.7),k=d-line.len
  const p=[q[0]+k*r.t[0],q[1],q[2]+k*r.t[1]]
  return [p,[p[0]+r.t[0]*11,10.8+Math.max(0,k+5)*.057,p[2]+r.t[1]*11]]
 }
 const A=query(line,d),B=query(line,d+11),C=query(line,d+4)
 const p=pos(A,line.y+1.68,-.7),b=pos(B,line.y+1.48,-.7)
 if(line.len-d<11){b[0]+=C.t[0]*(d+11-line.len);b[2]+=C.t[1]*(d+11-line.len)}
 return [p,b]
}
function customMaterials(){
 let state=31825
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const texture=(w,h,fn)=>canvas(w,h,(c,W,H)=>{
  fn(c,W,H)
  const im=c.getImageData(0,0,W,H),v=im.data
  for(let k=0;k<v.length;k+=4){
   const b=(rand()+rand()+rand()-1.5)*24
   for(let j=0;j<3;j++)v[k+j]+=b
  }
  c.putImageData(im,0,0)
 },true)
 const track=texture(1024,512,(c,w,h)=>{
  c.fillStyle='#e18b46';c.fillRect(0,0,w,h)
  for(let i of [0,251,502]){c.fillStyle='#fff9e5';c.fillRect(0,i,w,10)}
 })
 const boards=texture(1024,1024,(c,w,h)=>{
  for(let j=0;j<32;j++){
   const a=Math.floor(114+rand()*17)
   c.fillStyle='rgb('+a+','+(a-31)+','+(a-38)+')';c.fillRect(0,j*32,1024,32)
   c.fillStyle='#37262a';c.fillRect(0,j*32,1024,1.8)
   c.fillStyle='#ffffff3b';c.fillRect(0,j*32+2,1024,1)
   for(let i=0;i<5;i++){c.fillStyle='#42221e25';c.fillRect(0,j*32+6+i*5,w,1)}
  }
 })
 // One repeating steel screen per pair of uprights. Subpixel coverage
 // comes from mipmaps instead of sub-centimetre overlapping triangles.
 const pickets=canvas(1024,512,(c,w,h)=>{
  for(let k=0;k<9;k++){
   const m=57+1024/9*k
   c.lineWidth=10;c.strokeStyle='#a35d35';c.lineCap='round';c.beginPath()
   c.moveTo(m-47,0);c.lineTo(m-21,479);c.bezierCurveTo(m-19,509,m+19,509,m+21,479);c.lineTo(m+47,0);c.stroke()
   c.translate(-3,0);c.lineWidth=2.5;c.strokeStyle='#e4a675';c.stroke();c.translate(3,0)
  }
 },true)
 for(const [id,map] of Object.entries({rubber:track,planks:boards,pickets})){
  const grate=id==='pickets'
  map.anisotropy=8
  const material=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:grate?.005:0})
  if(grate){
   material.forceSinglePass=true
   // Retain the true area of the fine wires at oblique viewing angles.
   // A constant copper tint avoids black borders in transparent mip levels.
   material.transparent=true
   material.depthWrite=false
   material.customProgramCacheKey=()=>"copper-screen"
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', `
     vec4 wire=texture2D(map,vMapUv);
     diffuseColor.a*=wire.a;
     diffuseColor.rgb*=mix(vec3(.39,.128,.046),wire.rgb,smoothstep(.75,1.,wire.a));
    `)
   }
  }
  mats[id]=material
 }
}
function insideLine(x,z,l,pad=0){
 for(let end of [l.rows[0],l.rows.at(-1)]){
  const dx=x-end.p[0],dz=z-end.p[1]
  if(Math.hypot(dx,dz)<l.w+.6&&(dx*end.t[0]+dz*end.t[1])*(end.s>0?1:-1)>.05)return false
 }
 for(let j=1;j<l.rows.length;j++){
  const a=l.rows[j-1].p,b=l.rows[j].p,dx=b[0]-a[0],dz=b[1]-a[1]
  const k=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1)
  if(Math.hypot(x-a[0]-k*dx,z-a[1]-k*dz)<l.w/2+pad)return true
 }
 return false
}
function nearJunction(line,row,s){
 const [x,,z]=pos(row,0,s*(line.w/2-.11))
 if(teaCut(x,z))return true
 if(!line.track&&atRearDoor(x,z))return true
 for(let l of promenade){
  if(l===line)continue
  if(insideLine(x,z,l,-.105))return true
 }
 return false
}
// Every deck section shares its actual endpoints with the next one.
// The lines are part of the rubber texture, not extra geometry over it.
function deck(line){
 const {rows,w,track}=line,y=line.y-(track?0:.026),half=w/2
 for(let k=1;k<rows.length;k++){
  let A=rows[k-1],B=rows[k],d=B.s-A.s
  const band=(l,r,h,c,m='solid',scale=5)=>{
   face([pos(A,y+h,r),pos(B,y+h,r),pos(B,y+h,l),pos(A,y+h,l)],c,m,
    [A.s/scale,0,B.s/scale,0,B.s/scale,(r-l)/scale,A.s/scale,(r-l)/scale],[0,1,0])
  }
  const side=(a,b,lo,hi,c,m='solid',tex)=>{
   const p=[pos(A,y+lo,a),pos(B,y+lo,a),pos(B,y+hi,b),pos(A,y+hi,b)]
   if(a<0)p.reverse()
   face(p,c,m,tex)
  }
  const timber=!track||promenade.slice(1).some(l=>dist(l.pts[0],A.p)<5||dist(l.pts.at(-1),A.p)<5)
  if(track){
   band(-half,-.56,0,'f3f4f6',timber?'planks':'pave')
   band(-.56,1.8,0,'ffffff','rubber',2.36)
   band(1.8,half,0,'f3f4f6',timber?'planks':'pave')
  }else band(-half,half,0,'f0f1f1','planks')
  const chord=dist(A.p,B.p),u=unit(A.p,B.p),mid=lerp(A.p,B.p,.5)
  at(...mid,Math.atan2(u[1],u[0]),()=>path(0,0,chord+.032,w,y))
  face([pos(A,y-.95,-half),pos(B,y-.95,-half),pos(B,y-.95,half),pos(A,y-.95,half)],track?'746353':'a69d8f')
  for(let s of [-1,1]){
   const e=half*s
   side(e,e,-.95,-.9,'cdbda7')
   side(e,e,-.90,-.065,track?'c16a3c':'ac9e8e')
   side(e,e,-.065,0,'e0d6c8')
  }
 }
 for(const s of [-1,1])parapet(line,s,y)
 piers(line,y)
}
function parapet(line,s,y){
 const {len,w}=line,e=s*(w*.5-.105)
 // Locate both ends of each opening precisely at the adjoining parapet.
 const cuts=[0]
 const gap=d=>nearJunction(line,query(line,d),s)
 let open=gap(0)
 for(let i=1;i<=Math.ceil(len);i++){
  let lo=i-1,hi=Math.min(len,i),state=gap(hi)
  if(state!==open){
   for(let k=0;k<13;k++){
    let mid=(lo+hi)*.5
    if(gap(mid)===open)lo=mid
    else hi=mid
   }
   cuts.push((lo+hi)*.5);open=state
  }
 }
 cuts.push(len)
 for(let i=1;i<cuts.length;i++){
  const a=cuts[i-1],b=cuts[i]
  if(b-a<.075||gap((a+b)*.5))continue
  const n=Math.ceil((b-a)/2.12),step=(b-a)/n
  for(let j=0;j<n;j++){
   const A=query(line,a+j*step),B=query(line,a+(j+1)*step),mid=query(line,a+(j+.5)*step)
   const post=r=>{
    const [x,,z]=pos(r,y,e)
    at(x,z,Math.atan2(r.t[1],r.t[0]),()=>{
     box(0,y+.157,0,.123,.048,.112,'69452f')
     box(0,y+.205,0,.074,1.094,.076,'965435')
    })
   }
   if(!j)post(A)
   post(B)
   const steps=[A,...line.rows.filter(r=>r.s>A.s+.001&&r.s<B.s-.001),B]
   for(let m=1;m<steps.length;m++){
    const a=steps[m-1],b=steps[m]
    function strip(l,r,low,hi,c){
     const h=(t,v,o)=>pos(t,y+v,e+o)
     face([h(a,hi,r),h(b,hi,r),h(b,hi,l),h(a,hi,l)],c)
     face([h(a,low,l),h(b,low,l),h(b,low,r),h(a,low,r)],c)
     const p=[h(a,low,r),h(b,low,r),h(b,hi,r),h(a,hi,r)]
     face(p,c,'solid',undefined,null,[.69,.69,1,1])
     face([h(b,low,l),h(a,low,l),h(a,hi,l),h(b,hi,l)],c,'solid',undefined,null,[.69,.69,1,1])
    }
    strip(-.096,.096,0,.158,'e6ddd4')
    strip(-.052,.052,1.259,1.327,'a96641')
    const u=(a.s-A.s)/step,v=(b.s-A.s)/step
    face([pos(a,y+.207,e),pos(b,y+.207,e),pos(b,y+1.259,e),pos(a,y+1.259,e)],'ffffff','pickets',[u,0,v,0,v,1,u,1])
   }
   const [x,,z]=pos(mid,y,e)
   at(x,z,Math.atan2(mid.t[1],mid.t[0]),()=>{
    block(0,0,step,.08,y+1.31,y-.09,false)
    if(j%2===1)box(.52,y+.16,-s*.042,.123,.049,.091,'ddd5c5','lit')
   })
  }
 }
}
function pierAllowed(p){
 if(clearCourt(...p))return false
 let [x,z]=p
 if(Math.abs(x+135)<13||Math.abs(z-52)<13&&x<166||Math.abs(x+501)<12||x>146&&x<280&&Math.abs(x+z-218)<21||Math.abs(z+125)<6.5&&x>-90&&x<76||(x>58&&x<86&&z>-132&&z<-32)||(x>-95&&x<-74&&z>-124&&z<-94)||(z<-95&&(Math.abs(x-13.5)<4.8||Math.abs(x+47)<4.8)))return false
 for(let b of obstacles)if(b.base<1&&b.top>2){
  const X=x-b.x,Z=z-b.z
  if(Math.abs(X*b.c+Z*b.s)<b.w+.83&&Math.abs(Z*b.c-X*b.s)<b.d+.83)return false
 }
 return true
}
function piers(line,y){
 // A tapered stem with paired inclined arms under the edge girders.
 const n=Math.ceil(line.len/22.4)
 for(let j=0;j<n;j++){
  const s=(j+.5)*line.len/n
  let R
  for(let shift of [0,2,-2,4,-4,6,-6,8,-8,10,-10]){
   const p=query(line,s+shift)
   if(pierAllowed(p.p)){R=p;break}
  }
  if(!R)continue
  at(...R.p,Math.atan2(R.t[1],R.t[0]),()=>{
   const y0=R.p[0]>-39&&R.p[0]<21&&R.p[1]<-39&&R.p[1]>-71?-5.24:0
   box(0,y0,0,1.13,.31,1.16,'ac9f8f')
   box(0,y0+.31,0,.812,y-3.65-y0,.86,'96785a')
   for(let t of [-1,1]){
    beam([0,y-3.73,0],[0,y-1.085,t*line.w*.31],.58,'ac8c68','solid',.41)
    box(0,y-1.17,t*line.w*.31,1.1,.22,.96,'726250')
   }
   block(0,0,.84,.84,y-3.5,y0,false)
  })
 }
}
// Split the climb into flights with level rests. The visible steps and the
// walking surface share the same rises, with a continuous eye-height ramp.
function flight({a,b,w,y,h}){
 const L=dist(a,b),u=unit(a,b),rise=h-y,nFlights=3,steps=20
 const pad=1.55,top=2.28,run=(L-2*pad-top)/nFlights,step=run/steps
 const large=w>4.3,split=large?w*.052:0
 const theta=Math.atan2(u[1],u[0])
 at(a[0],a[1],theta,()=>{
  const tread=(x,width,z,d,Y)=>{
   box(x,Y-.159,z,width,.159,d,'aba9a5')
   box(x-width*.5+.028,Y-.043,z,.056,.047,d-.012,'d1d0ca')
  }
  for(let j=0;j<nFlights;j++){
   const start=j*(run+pad),base=y+j*rise/nFlights,delta=rise/nFlights
   const x=start+run/2,m=.985
   path(x,0,run,w,base,base+delta)

   // Continuous boxed soffit below the treads, closed on the underside.
   for(const s of [-1,1]){
    const e=s*w*.5
    const corners=[[start,base+.115,e],[start,base-m,e],[start+run,base+delta-m,e],[start+run,base+delta+.115,e]]
    face(s>0?corners:corners.reverse(),'cfc6bb')
    const lo=start,hi=start+run
    beam([lo,base+.164,e],[hi,base+delta+.164,e],.078,'e7e1d9')
   }
   face([[start,base-m,-w/2],[start+run,base+delta-m,-w/2],[start+run,base+delta-m,w/2],[start,base-m,w/2]],'b5aea4')
   for(let k=0;k<steps;k++){
    const t=base+(k+1)*delta/steps
    tread(start+(k+.5)*step,step,(-w/2+split)/2,w/2+split,t)
    const group=large?4:1
    if(k%group===0){
     const H=base+(k+group)*delta/steps
     box(start+(k+group*.5)*step,H-delta*group/steps-.041,(w/2+split)/2,step*group,delta*group/steps+.041,w/2-split,'b9b8b5')
    }
   }
   const stop=start+run,flat=j===nFlights-1?top:pad,X=stop+flat/2,level=base+delta
   box(X,level-m,0,flat,m,w,'c6c2bb')
   path(X,0,flat,w,level)
   if(j!==nFlights-1)box(X,0,0,.58,level-m,.76,'ab8e72')
   for(let s of [-1,0,1]){
    const z=s?s*(w/2-.084):split
    const color=s?'955a3e':'b9bdbe',H=s?1.27:1.12
    beam([start,base+H,z],[stop,level+H,z],s?.058:.036,color)
    beam([stop,level+H,z],[stop+flat,level+H,z],s?.058:.036,color)
    for(let k=0;k<=steps;k+=s?1:5){
     const low=base+delta*k/steps
     box(start+k*step,low-.015,z,.052,H+.015,.053,color)
     if(s&&k<steps)box(start+(k+.5)*step,low+.07,z,.021,H,.024,'b1744d')
    }
    if(s)for(let i=.14;i<flat-.08;i+=.14)box(stop+i,level,z,.025,H,.03,'a66543')
    if(s){
     block(x,z,run,.06,level+H,base,false)
     block(X,z,flat,.06,level+H,level,false)
    }
   }
  }
  const near=promenade.find(l=>l.pts.some(p=>dist(b,p)<.03))
  // An upstand around the return at right-angle stair heads.
  if(near){
   const other=dist(near.pts[0],b)<.03?near.pts[1]:near.pts.at(-2)
   const v=unit(b,other),cross=u[0]*v[1]-u[1]*v[0]
   if(Math.abs(cross)<=.56){
    for(let s of [-1,1]){
     const from=w/2-.084,to=near.w/2-.105,d=to-from
     if(d<.06)continue
     const z=s*(from+to)*.5
     box(L,h-1.004,z,.122,1.14,d+.14,'c4baaa')
     box(L,h+1.24,z,.095,.089,d+.14,'a76540')
     for(let i=0;i<Math.ceil(d/.126);i++)
      box(L,h+.136,s*(from+i*d/Math.ceil(d/.126)),.036,1.104,.031,'945937')
    }
   }else{
    const q=near.w/2
    box(L+q/2,h-.981,0,q,.931,w,'c1b5a5')
    path(L+q/2,0,q,w,h-.05)
    const side=-Math.sign(cross)
    for(let j=0;j<=2;j++){
     const z=side*(w/2-.12)
     if(j===0)box(L+q*.5,h+1.223,z,q,.079,.084,'905338')
     if(j===1)box(L+q-.1,h+1.223,0,.084,.079,w-.18,'905338')
     if(j===2){
      for(let i=.08;i<q;i+=.145)box(L+i,h-.05,z,.029,1.31,.034,'945938')
      for(let i=.08;i<w;i+=.145)box(L+q-.1,h-.05,i-w/2,.029,1.31,.034,'945938')
     }
    }
   }
  }
 })
}
export function buildSkyway(){
 customMaterials()
 promenade.length=0
 promenade.push(...chains(edges.filter(e=>e.track)),...chains(edges.filter(e=>!e.track)))
 for(const line of promenade)sample(line)
 for(const [i,line] of promenade.entries()){
  section(i?'Skywalk · spur '+i:'Skywalk · main')
  deck(line)
  if(!i){
   // Mount the municipal "大牛房二环路 17号院 6" plaque flush on the curved North terracotta
   // girder fascia (y = 8.42..9.255) of the main skywalk between C6 & C7 (step_2144_shot_5).
   const row=line.rows.find(r=>r.p[0]>55&&r.p[1]>-71.5)
   if(row){
    const [fx,,fz]=pos(row,0,-line.w*.5)
    at(fx,fz,Math.atan2(-row.t[1],-row.t[0]),()=>{
     box(0,line.y-.74,.018,1.16,.52,.036,'172c6e')
     label(0,line.y-.72,.042,1.12,.48,(c,W,H)=>{
      c.fillStyle='#172c6e';c.fillRect(0,0,W,H);c.fillStyle='#ffffff';c.fillRect(W*.68,0,W*.32,H)
      text(c,'大牛房二环路',W*.34,55,43,'#ffffff');text(c,'17 号 院',W*.34,159,92,'#ffffff')
      text(c,'6',W*.84,H*.51,170,'#c3392e')
     },512,232)
    })
   }
  }
 }
 section('Skywalk · stairs')
 for(let f of flights){
  if(isGardenStair(f))grandStair(f)
  else if(isTeaStair(f))teaStair(f)
  else flight(f)
 }
}
