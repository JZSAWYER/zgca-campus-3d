import {voids,columns,lawns,rooms,runs,lifts,liftRun,bridgeAxis,diagonal,frame} from './courtPlan.js'
import {opening,outer,lift,axis,onSite,stairFoot,stairHead,stairAngle} from './teaDeck.js'
import {northVoid} from './lowerNorth.js'
import {footprints} from './geometry.js'

// Views share the 1220 × 720 canvas and the orientation of the district map.
// Bounds, openings and landings are in model metres, labels in screen pixels.
const views=[null,[-9,-56,12.45],[176.5,-74.6,13.5],[82,-25.7,4.86]]
const rect=(x,z,w,d)=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d]]
const local=(x,z,a)=>([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)]
const mint='#baf4cc',cream='#ffcf91',edge='#79a9b6',dark='#122c3c'

function college({c,scale,X,Z,poly,line,room,tag}){
 // The two open courts communicate under the bridge at B1. Use the
 // same edge and threshold coordinates as the model so the pointer,
 // door highlights and dashed outline stay registered when rotated.
 poly([[-45,-70],[-24,-70],[-11,-76],[12,-79],[17,-69],[26,-51],[28,-44],
       [15,-36],[-4,-34.7],[-17,-39],[-44,-44]],'#304a5b','#82a4b3')
 for(const loop of voids){
  poly(loop,'#3a5567')
  line([...loop,loop[0]],'#b7ced6',2.5,[10,9])
 }
 for(const [x,z] of columns){
  c.beginPath();c.arc(X(x),Z(z),scale*.4,0,2*Math.PI)
  c.fillStyle='#d6d7cd';c.fill()
 }
 for(const [x,z,w,d] of lawns)poly(rect(x-w/2,z-d/2,w,d),'#466e5e','#668f71')
 for(const [f,L,w] of [...runs,[lifts,liftRun,3.32]]){
  const project=([a,b])=>f(a,b)
  poly(rect(-L,-w/2,L,w).map(project),dark,'#91b4c2',1)
  for(let a=-L+.3;a<-.1;a+=.65)line([f(a,-w/2),f(a,w/2)],'#546777',1.3)
  line([f(-1.8,-.69),f(-1,0),f(-1.8,.69)],cream,3.4)
  c.font='600 28px system-ui';c.fillStyle=cream
  const [x,z]=f(-L/2-.48,0)
  c.fillText(f===lifts?'扶梯':'楼梯',X(x),Z(z))
 }
 for(const [id,[f,a,b,depth,doors]] of Object.entries(rooms)){
  room(id,[f(a,0),f(a,-depth),f(b,-depth),f(b,0)])
  for(const x of doors)line([f(x-1.14,0),f(x+1.14,0)],mint,6)
 }
 tag('police','警务室',[24.6,-71.85],[22.48,-66.36])
 tag('harbor','AI 港湾',[28.33,-57.15])
 tag('library','图书馆',[-45.37,-62.41],null,'位置估测')
 tag('dining','学院餐厅',[-26.83,-36.47],[-26.6,-39.17])
 tag('tims','Tims',[-9.16,-54.95])
 tag('court','广场',[3.86,-45.55])
}
function residences({c,scale,X,Z,poly,line,room,stairs,tag,pick}){
 poly(northVoid,'#304a5b','#82a4b3')
 // Dashed edge of the upper landing. The arcade below it stays open.
 const [a,b,d]=northVoid
 const atEdge=(z,[x,u],[y,v])=>x+(z-u)*(y-x)/(v-u)
 line([[atEdge(-84.8,a,b),-84.8],[172.3,-84.8],[172.3,-65.2],
       [atEdge(-65.2,b,d),-65.2]],'#b4d2dc',2.5,[12,9])
 stairs(160.6,-84.8,11.7,4.2,1)
 stairs(160.6,-69.4,11.7,4.2,1)
 for(let i=0;i<10;i++){
  const x=160.6+1.17*i
  poly(rect(x,-80.6,1.17,11.2),'#9c8368','#685f55',1)
  const depth=i===4||i===8?11.2:3.31+i%3*.91
  poly(rect(x+.07,i%3===1?-80.6:-69.4-depth,1.03,depth),i%2?'#49725c':'#60805d')
 }
 c.fillStyle='#926f57'
 c.beginPath();c.ellipse(X(157.43),Z(-67.96),3.07*scale,7.14*scale,.071,0,2*Math.PI);c.fill()
 for(const [x,z] of [[157.1,-71.7],[157.48,-67.96],[157.6,-64.24]]){
  c.beginPath();c.arc(X(x),Z(z),.76*scale,0,2*Math.PI);c.fillStyle='#9fc997';c.fill()
 }
 for(const [id,label,side,depth,point] of [
  ['pool','卓悦泳馆',0,32,[200.3,-84.1]],
  ['binghun','BINGHUN',1,4.8,[193.9,-59.3]],
  ['salon','SWANS 理发店',4,4.8,[145.1,-58.9]],
  ['gym','悦力健身',5,6,[145.8,-86.22]]
 ]){
  const [x,z]=northVoid[side],[u,v]=northVoid[side+1]
  const w=Math.hypot(u-x,v-z)
  const project=local((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x))
  room(id,rect(-w/2,-depth,w,depth).map(project))
  if(id==='pool'){
   // Six 25 m lanes behind the reception desk and viewing rail.
   const width=Math.min(15,w-2.6)
   poly(rect(-width/2,-30.85,width,25.1).map(project),'#326886','#77b9d6')
   for(let k=-2;k<=2;k++){
    const x=width*k/6
    line([[x,-30.85],[x,-5.75]].map(project),'#90bfd1',2,[8,5])
   }
  }
  line([[-1.44,0],[1.44,0]].map(project),mint,7)
  tag(id,label,point,project([0,0]))
 }
 tag('shops','广场',[154.16,-78.1])
 tag('terrace','花阶',[166.45,-75])
 pick('terrace',rect(160.6,-80.6,11.7,11.2))
}
function connector({c,X,Z,scale,poly,line,room,tag,pick}){
 // C5, the two sports areas outside the apartments and the tea room
 // below the east spur share a different scale from the B1 floor plans.
 for(const points of footprints){
  if(points.every(([x,z])=>x< -49||x>213||z< -107||z>55))continue
  poly(points,'#364f61','#425e70',1.5)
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
 line([[82.5,-67],[103,-68],[143.2,-78.4],[151.7,-83.4]],'#58707a',5.46*scale)
 for(const region of voids)room('court',region)
 room('shops',northVoid)
 line([bridgeAxis(0,-19),bridgeAxis(0,19)],'#70a49c',5.32*scale)
 for(const [id,x,z,w,d] of [['pingpong',111.6,-79.7,16.7,9.4],['bars',131.3,-86.7,16.1,9.48]]){
  const project=local(x,z,-.38)
  room(id,rect(-w/2,-d/2,w,d).map(project))
  for(const side of [-1,1]){
   if(id==='pingpong'){
    poly(rect(3.62*side-1.15,-1.72,2.3,3.44).map(project),'#669bd4','#cadff1',1.6)
   }else for(const row of [-1,1]){
    line([[side*3.83-2.1,1.96*row],[side*3.83+2.1,1.96*row]].map(project),'#e1c363',4)
   }
  }
 }
 poly(outer.map(localEast),'#e3b678','#966c4f',2)
 deck(spine,7.5)
 line(spine,'#c4723e',2.4*scale)
 deck([[62.6,-79.6],[74.2,-81.8],[82,-78.1]],5.64)
 deck([[102.28,-68.48],[82,-78.1]],5.64,true)
 deck([[88.5,-23.4],[70.74,-21.06]],6.45)
 const flight=frame(30,-49,diagonal),lengthUp=Math.hypot(21,10.5)
 const mapFlight=([x,z])=>flight(x,z)
 deck([flight(lengthUp,0),flight(lengthUp+19,0)],13.2)
 deck([flight(0,0),flight(lengthUp,0)],13.2,true)
 for(const z of [3.985,5.645])line([flight(0,z),flight(lengthUp,z)],dark,4)
 pick('landing',rect(lengthUp,-6.6,19,13.2).map(mapFlight))
 pick('grand',rect(0,-6.6,lengthUp,9.8).map(mapFlight))
 pick('ride',rect(0,3.2,lengthUp,3.4).map(mapFlight))
 pick('threshold',[[70.32,-24.26],[88.08,-26.6],[88.92,-20.2],[71.16,-17.86]])
 deck([stairFoot,stairHead],12,true)
 const length=Math.hypot(stairFoot[0]-stairHead[0],stairFoot[1]-stairHead[1])
 const step=local(...stairHead,stairAngle)
 for(const t of [3.464,5.124])line([[-length,t],[0,t]].map(step),dark,4)
 deck([landing,fork],12)
 // The opening follows the local (s,t) frame of the east spur. Keep the
 // triangular light well clear and dash the room beneath the bridge.
 poly(opening.map(localEast),'#213747','#8dbac2',3)
 c.setLineDash([8,5])
 room('tea',rect(0,-18,8,16).map(localEast))
 c.setLineDash([])
 room('lift',rect(-2.1,-2.1,4.2,4.2).map(local(...lift,axis)).map(localEast))
 c.lineCap='round'
 tag('court','学院 B1',[-9,-55])
 tag('grand','大台阶',[21.1,-80.1],flight(10,-1))
 tag('landing','桥头平台',[65,-88.9],flight(30,0))
 tag('ride','双扶梯',[30,-27],flight(13,4.8))
 tag('threshold','C5 接驳口',[65,-8.9],[70.74,-21.06])
 tag('pingpong','乒乓球',[109,-57.1],[111.6,-79.7])
 tag('bars','单双杠',[163.4,-87.1],[131.3,-86.7])
 tag('shops','公寓 B1',[175,-49.9],[165.78,-73.4])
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
 // The name and the actual room polygon are both touch targets. Prioritize
 // a direct label hit over the neighbouring label's expanded hit padding.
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
