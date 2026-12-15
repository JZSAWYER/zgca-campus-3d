import {opening,outer,lift,axis,onSite,stairFoot,stairHead,stairAngle} from './teaDeck.js'
import {courtVoid,thetaLoops} from './lowerCourt.js'
import {northVoid} from './lowerNorth.js'
import {footprints} from './geometry.js'

// Views share the 1220 × 720 canvas and the orientation of the district map.
// Bounds, openings and landings are in model metres, labels in screen pixels.
const views=[null,[-11.8,-55,13.0],[155,-78.5,9.4],[82,-25.7,4.86]]
const rect=(x,z,w,d)=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d]]
const local=(x,z,a)=>([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)]
const mint='#baf4cc',cream='#ffcf91',edge='#79a9b6',dark='#122c3c'

function college({c,scale,X,Z,poly,line,room,stairs,tag}){
 poly(courtVoid,'#263c4b','#688a9a')
 for(const loop of thetaLoops())poly(loop,'#304a5b','#8bb2c2')
 // Dashed outline of the middle crossbar bridge of θ and its two bronze columns.
 line([[-14.4,-68.8],[-14.4,-41.2]],'#e0a27c',3,[13,10])
 line([[-7.6,-68.8],[-7.6,-41.2]],'#e0a27c',3,[13,10])
 for(const [x,z] of [[-11.0,-61.8],[-11.0,-47.2]]){
  c.beginPath();c.arc(X(x),Z(z),scale*.42,0,2*Math.PI)
  c.fillStyle='#cfa37e';c.fill()
 }
 // Courtyard green planters.
 poly(rect(-47.5,-68.2,2.8,19.2),'#466e5e','#668f71')
 poly(rect(7.4,-57.2,7.2,3.4),'#466e5e','#84ab78')
 poly(rect(-39.7,-60.1,6.4,3.2),'#466e5e','#84ab78')
 // Two East stone staircases (top-right descending South, bottom-right ascending North).
 stairs(12.5,-48.3,13.0,6.2,1)
 stairs(-47.5,-48.3,13.0,6.2,-1)
 // Diagonal escalator slanting SE (↘) from the Left side of the middle crossbar.
 line([[-13.6,-65.4],[-30.4,-52.2]],'#88694e',scale*3.1+4)
 line([[-13.6,-65.4],[-30.4,-52.2]],'#e0b477',scale*2.7)
 line([[-13.6,-65.4],[-30.4,-52.2]],'#1d3546',3,[8,7])
 // West: 食堂 / 学院餐厅; East: 图书馆; North: 警务室; Under Crossbar Bridge: Tims 天好咖啡.
 room('dining',rect(-39.0,-73.8,22.0,5.0))
 room('dining',rect(-4.5,-73.8,18.0,5.0))
 room('library',rect(-27.0,-41.2,32.0,5.2))
 room('police',rect(25.5,-63.7,4.6,13.0))
 room('tims',rect(-14.0,-60.2,6.0,11.4))
 for(const x of [-33.0,-23.0,4.5])line([[x-1.14,-68.8],[x+1.14,-68.8]],mint,7)
 for(const x of [-19.0,-3.0])line([[x-1.14,-41.2],[x+1.14,-41.2]],mint,7)
 line([[25.5,-58.34],[25.5,-56.06]],mint,7)
 for(const x of [-14.0,-8.0])line([[x,-55.64],[x,-53.36]],mint,7)
 tag('dining','学院餐厅',[-26.0,-71.3])
 tag('library','学院图书馆',[-11.0,-38.6])
 tag('police','警务室',[27.8,-57.2])
 tag('tims','Tims 天好咖啡',[-11.0,-54.5])
 tag('court','θ 下沉广场',[18.0,-51.0])
 // Subtle surrounding building-number watermarks for orientation.
 c.font='700 32px system-ui';c.fillStyle='#9ec3d690'
 for(const [b,bx,bz] of [['C5  (5号楼)',18,-31.5],['C9  (9号楼)',-33,-31.5],['C7  (7号楼)',14,-79.5],['C8  (8号楼)',-36,-79.5]]){
  c.fillText(b,X(bx),Z(bz))
 }
}
function residences({c,scale,X,Z,poly,line,room,stairs,tag,pick}){
 poly(northVoid,'#304a5b','#82a4b3')
 // East broad stairs & 9-tier stepped flower terrace (lo = -74.2, hi = -58.4).
 stairs(165.1,-74.2,11.7,4.2,1)
 stairs(165.1,-62.6,11.7,4.2,1)
 for(let i=0;i<9;i++){
  const x=165.1+1.3*i
  poly(rect(x,-70.0,1.3,7.4),'#9c8368','#685f55',1)
  const d=i===4||i===7?7.4:2.6+i%3*.65
  poly(rect(x+.07,i%3===1?-70.0:-62.6-d,1.16,d),i%2?'#49725c':'#60805d')
 }
 // South entrance stepped terrace & stairs between C2 and C3 (edge 6 -> 7: [120.5,-68.2] -> [115.7,-82.2]).
 const sw=local(118.1,-75.2,Math.atan2(-4.8,14.0))
 poly(rect(0,-3.35,9.6,6.7).map(sw),'#51785e','#809e78',1.5)
 for(const s of [-1,1]){
  poly(rect(0,s*5.4-1.95,9.6,3.9).map(sw),'#1b3344','#79a9b6',1.5)
  line([[1.2,s*5.4],[8.4,s*5.4]].map(sw),cream,2.5)
 }
 // Terracotta-red courtyard island & 4 deciduous tree wells.
 const isl=local(156.5,-69.5,.06)
 poly(rect(-3.3,-5.4,6.6,10.8).map(isl),'#a86d5b','#c88c78',1.5)
 for(const [x,z] of [[154.9,-72.8],[158.1,-72.5],[154.7,-66.5],[157.9,-66.2]]){
  c.beginPath();c.arc(X(x),Z(z),.76*scale,0,2*Math.PI);c.fillStyle='#9fc997';c.fill()
 }
 // Dashed outlines of the 1F semi-open-air (半镂空) crisscrossing bridges over the North billiards pocket.
 line([[168.4,-86.7],[179.0,-74.6]],'#e0a27c',3,[12,9])
 line([[173.7,-80.65],[181.2,-80.5]],'#e0a27c',3,[12,9])
 line([[176.17,-84.30],[184.27,-70.30]],'#e0a27c',3,[12,9])
 for(const [id,label,side,depth,point] of [
  ['billiards','云尚台球',0,4.8,[196.5,-84.0]],
  ['binghun','回灯酒馆',2,4.8,[170.0,-47.5]],
  ['print','天龙文印',3,4.6,[140.0,-52.0]],
  ['salon','SWANS 理发店',4,4.8,[125.0,-61.5]],
  ['pool','悦力泳池',8,23.5,[120.0,-100.0]],
  ['gym','悦力健身',9,5.6,[157.0,-99.5]]
 ]){
  const [x,z]=northVoid[side],[u,v]=northVoid[(side+1)%northVoid.length]
  const w=Math.hypot(u-x,v-z)
  const project=local((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x))
  room(id,rect(-w/2,-depth,w,depth).map(project))
  if(id==='pool'){
   const width=Math.min(13.2,w-3.2)
   poly(rect(-width/2,-22.4,width,17.2).map(project),'#326886','#77b9d6')
   for(let k=-1;k<=1;k+=2){
    const lx=width*k/6
    line([[lx,-22.4],[lx,-5.2]].map(project),'#90bfd1',2,[8,5])
   }
  }
  line([[-1.44,0],[1.44,0]].map(project),mint,7)
  tag(id,label,point,project([0,0]))
 }
 tag('shops','广场',[146.5,-79.5])
 tag('terrace','花阶',[171.0,-66.3])
 pick('terrace',rect(165.1,-70.0,11.7,7.4))
 c.font='700 34px system-ui';c.fillStyle='#9ec3d696'
 for(const [b,bx,bz] of [['C1 公寓',201,-67],['C2 公寓',146,-113],['C3 公寓',150,-43]]){
  c.fillText(b,X(bx),Z(bz))
 }
}
function connector({c,X,Z,scale,poly,line,room,tag,pick}){
 for(const points of footprints){
  if(points.every(([x,z])=>x< -49||x>213||z< -116||z>55))continue
  poly(points,'#364f61','#425e70',1.5)
 }
 c.font='700 28px system-ui';c.fillStyle='#b8d9e8b8'
 for(const [b,bx,bz] of [['C1',205,-86],['C2',139,-106],['C3',146,-24],['C4',84,15],['C5',40,-21],['C6',61,-64.2],['C7',25,-92],['C8',-42,-88],['C9',-36,-21]]){
  c.fillText(b,X(bx),Z(bz))
 }
 const spine=[[46.42,-111.5],[62.6,-79.6],[76.5,-49.7],[88.5,-23.4],[117.1,33.9],
              [147.5,44.9],[157.7,48.7],[167.9,56.62]]
 const landing=onSite(0,0),fork=spine[4]
 const localEast=([s,t])=>onSite(s,t)
 function deck(points,w,stair=false){
  line(points,'#966c4f',w*scale+3)
  line(points,stair?'#9f8265':'#e3b678',w*scale)
  if(!stair)return
  const [[x,z],[u,v]]=points,length=Math.hypot(u-x,v-z)
  const project=local(x,z,Math.atan2(v-z,u-x))
  for(let s=.25;s<length;s+=1.21)line([[s,-w*.47],[s,w*.47]].map(project),'#ffdbab',2.5)
 }
 c.lineCap='butt'
 line([[82.5,-67],[101,-70],[116.5,-76.0]],'#58707a',4.6*scale)
 room('court',courtVoid)
 room('shops',northVoid)
 room('quanhui',rect(-7.4,-4.9,14.8,9.8).map(local(61.8,-63.2,1.1356-Math.PI)))
 line([[-11,-68.8],[-11,-41.2]],'#c27143',6.8*scale)
 for(const [id,x,z,w,d,ang] of [['pingpong',190.5,-99.0,13.6,8.8,1.42],['bars',154.0,-112.0,15.2,9.2,.15]]){
  const project=local(x,z,ang)
  room(id,rect(-w/2,-d/2,w,d).map(project))
  for(const side of [-1,1]){
   if(id==='pingpong'){
    poly(rect(3.4*side-1.15,-1.72,2.3,3.44).map(project),'#669bd4','#cadff1',1.6)
   }else for(const row of [-1,1]){
    line([[side*3.65-1.6,1.85*row],[side*3.65+1.6,1.85*row]].map(project),'#e1c363',4)
   }
  }
 }
 poly(outer.map(localEast),'#e3b678','#966c4f',2)
 deck(spine,7.5)
 line(spine,'#c4723e',2.4*scale)
 deck([[51.4,-49.7],[76.5,-49.7]],13.2)
 deck([[29.1,-49.7],[51.4,-49.7]],13.2,true)
 for(const z of [-45.715,-44.055])line([[29.1,z],[51.4,z]],dark,4)
 pick('landing',rect(51.14,-56.3,25.36,13.2))
 pick('grand',rect(29.1,-56.3,22.3,9.8))
 pick('ride',rect(29.1,-46.5,22.3,3.4))
 pick('threshold',rect(84.5,-27.4,8.0,8.0))
 deck([stairFoot,stairHead],12,true)
 const length=Math.hypot(stairFoot[0]-stairHead[0],stairFoot[1]-stairHead[1])
 const step=local(...stairHead,stairAngle)
 for(const t of [3.464,5.124])line([[-length,t],[0,t]].map(step),dark,4)
 deck([landing,fork],12)
 poly(opening.map(localEast),'#213747','#8dbac2',3)
 c.setLineDash([8,5])
 room('tea',rect(0,-18,8,16).map(localEast))
 c.setLineDash([])
 room('lift',rect(-2.1,-2.1,4.2,4.2).map(local(...lift,axis)).map(localEast))
 c.lineCap='round'
 tag('court','学院 B1',[-11,-55])
 tag('grand','大台阶',[18.5,-80.1],[38.5,-49.7])
 tag('landing','桥头平台',[82,-52],[60,-49.7])
 tag('quanhui','C6 全惠便利店',[56,-95],[61.8,-63.2])
 tag('ride','双扶梯',[30,-27],[40.4,-44.85])
 tag('threshold','C5 北侧连廊',[65,-8.9],[88.5,-23.4])
 tag('pingpong','乒乓球',[184,-86],[190.5,-99.0])
 tag('bars','单双杠',[154,-96],[154.0,-112.0])
 tag('shops','公寓 B1',[175,-45],[162,-73])
 tag('tea','桥下茶舍',[32,18.5],localEast([4,-10]))
 tag('teaplan','天井俯视',[133.1,18.2],localEast([16,-12]))
 tag('lift','电梯',[124.6,-6.8],localEast(lift))
 c.font='600 30px system-ui';c.fillStyle='#ecce9b'
 c.fillText('往大悦城  ↘',X(159.4),Z(28.9))
}
export function floorPlan(c,level,pos,yaw,selected){
 const [ox,oz,scale]=views[level]
 const X=x=>610+scale*(x-ox),Z=z=>360+scale*(z-oz)
 const tags=[],areas=[]
 function trace(points){
  c.beginPath()
  for(const [x,z] of points)c.lineTo(X(x),Z(z))
 }
 function poly(points,fill,stroke,width=3){
  trace(points);c.closePath();c.fillStyle=fill;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function line(points,color,width,dash){
  trace(points)
  if(dash)c.setLineDash(dash)
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
  if(dash)c.setLineDash([])
 }
 function pick(id,points){
  areas.push({id,points})
 }
 function room(id,points){
  poly(points,id===selected?'#487d74':'#366070',id===selected?mint:edge)
  pick(id,points)
 }
 function stairs(x,z,w,d,dir){
  c.save();c.translate(X(x),Z(z));c.scale(scale,scale)
  c.fillStyle='#1b3344'
  c.beginPath();c.roundRect(0,0,w,d,dir ? .17 : .96);c.fill();c.clip()
  c.fillStyle='#edca973d'
  for(let i=0;i<18;i++)c.fillRect(w*i/18,0,.112,d)
  c.strokeStyle=cream;c.lineWidth=3.5/scale
  c.beginPath()
  if(dir){
   const a=dir===1?w-1.22:1.22
   c.moveTo(a-dir*.82,d*.5-.71);c.lineTo(a,d*.5);c.lineTo(a-dir*.82,d*.5+.71)
  }else{
   c.moveTo(w,d*.25);c.lineTo(1.3,d*.25);c.lineTo(1.3,d*.75);c.lineTo(w-.39,d*.75)
   c.moveTo(w-1.18,d*.75-.56);c.lineTo(w-.39,d*.75);c.lineTo(w-1.18,d*.75+.56)
  }
  c.stroke();c.restore()
  if(dir){
   c.font='600 32px system-ui';c.fillStyle='#ffdbab'
   c.fillText('楼梯',X(x+w*.5-dir*.54),Z(z+d*.5))
  }
 }
 function tag(id,name,[x,z],anchor,note){
  tags.push({id,name,x:X(x),z:Z(z),anchor,note})
 }
 c.save()
 c.lineJoin='round';c.lineCap='round'
 c.textAlign='center';c.textBaseline='middle'
 const draw=level===1?college:level===2?residences:connector
 draw({c,scale,X,Z,poly,line,room,stairs,tag,pick})
 for(const {anchor,x,z} of tags){
  if(!anchor)continue
  const u=X(anchor[0]),v=Z(anchor[1])
  c.beginPath();c.moveTo(u,v);c.lineTo(x,z)
  c.strokeStyle='#163241';c.lineWidth=7;c.stroke()
  c.strokeStyle='#c1e3d9';c.lineWidth=3;c.stroke()
  c.beginPath();c.arc(u,v,7,0,Math.PI*2);c.fillStyle=mint;c.fill()
 }
 const px=X(pos.x),pz=Z(pos.z)
 const here=(level===3?pos.y>=-.1&&pos.y<14:pos.y<-.1)&&px>10&&px<1210&&pz>10&&pz<710
 if(here){
  c.save();c.translate(px,pz);c.rotate(-yaw)
  c.fillStyle='#b5ffa962';c.beginPath();c.moveTo(0,0);c.lineTo(-43,-83);c.lineTo(43,-83);c.closePath();c.fill()
  c.restore()
 }
 for(const t of tags){
  const {x,z,name,id,note}=t,active=id===selected
  c.font='bold 41px system-ui'
  t.w=c.measureText(name).width/2+17
  t.h=note?56:35
  c.fillStyle=active?mint:'#122c3cf2'
  c.beginPath();c.roundRect(x-t.w,z-t.h,t.w*2,t.h*2,13);c.fill()
  c.fillStyle=active?'#123444':'#eef7f8'
  c.fillText(name,x,z+(note?-18:1))
  if(note){
   c.font='600 30px system-ui'
   c.fillStyle=active?'#274a4a':cream;c.fillText(note,x,z+25)
  }
 }
 if(here){
  c.beginPath();c.arc(px,pz,10,0,Math.PI*2)
  c.fillStyle='#b6ffac';c.fill();c.strokeStyle=dark;c.lineWidth=4;c.stroke()
 }
 c.restore()
 return (x,z)=>{
  for(const margin of [0,17]){
   const tag=tags.find(t=>Math.abs(t.x-x)<t.w+margin&&Math.abs(t.z-z)<t.h+margin)
   if(tag)return tag.id
  }
  const u=(x-610)/scale+ox,v=(z-360)/scale+oz
  for(const {id,points} of areas){
   let inside=false
   for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[p,q]=points[j]
    if((b>v)!==(q>v)&&u<(p-a)*(v-b)/(q-b)+a)inside=!inside
   }
   if(inside)return id
  }
 }
}
