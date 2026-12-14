import {northVoid} from './lowerNorth.js'

// Project model coordinates onto the same canvas as the district plan.
// The short leaders keep the labels clear of the opening and the stairs.
const floors=[
 null,
 {
  origin:[-9,-55],scale:17.6,y:-5.24,center:'court',
  outline:[[-39,-71],[21,-71],[21,-39],[-39,-39]],
  stairs:[[-32.56,-68.846,14.25,6.07],[-.51,-49.78,14.51,6.84]],
  rooms:[
   ['library','图书馆',[-38.83,-61.015,6.27,19.63],[-35.7,-51],[-34.9,-51]],
   ['dining','学院餐厅',[-23.83,-44.35,20.55,5.19],[-15,-41.75],[-13.55,-41.75]],
   ['tims','Tims',[-32.52,-44.35,8.69,5.19],[-28.18,-41.75],[-28.18,-41.75]],
   ['police','警务室',[14,-70.61,6.82,12.05],[17.4,-62.5],[17,-64.6]],
   ['harbor','AI 港湾',[14,-58.56,6.82,8.51],[17.4,-54],[16.6,-54.2]]
  ]
 },
 {
  origin:[165.4,-72.2],scale:18.7,y:-4.65,center:'shops',outline:northVoid,
  stairs:[[155.45,-85.4,11.7,4,-.096],[154.5,-62.8,11.7,4,.113]],
  rooms:[
   ['pool','卓悦泳馆',0,[179.2,-79.45],[189.5,-81.5]],
   ['binghun','BINGHUN',1,[176.25,-64.25],[188,-61.5]],
   ['salon','SWANS 理发店',4,[151.68,-68.69],[142.75,-63]],
   ['gym','悦力健身',5,[152.14,-78.02],[141.4,-81.1]]
  ]
 }
]

export function floorPlan(c,level,pos,yaw,selected){
 const {origin:[ox,oz],scale,y,outline,stairs,rooms,center}=floors[level]
 const X=x=>610+scale*(x-ox),Z=z=>360+scale*(z-oz)
 const path=(ps,fill,stroke)=>{
  c.beginPath()
  for(const [x,z] of ps)c.lineTo(X(x),Z(z))
  c.closePath();c.fillStyle=fill;c.fill()
  c.strokeStyle=stroke;c.lineWidth=3;c.stroke()
 }
 const rect=([x,z,w,d])=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d]]
 const targets=[]
 c.save()
 path(outline,'#304a5b','#82a4b3')
 c.textAlign='center';c.textBaseline='middle'
 c.font='500 34px system-ui'
 for(const [x,z,w,d,a=0] of stairs){
  c.save();c.translate(X(x),Z(z));c.rotate(a)
  c.fillStyle='#182e40';c.fillRect(0,0,w*scale,d*scale)
  for(let k=0;k<=18;k++){
   c.fillStyle='#f3c68d61';c.fillRect(k*w*scale/18,0,2,scale*d)
  }
  c.fillStyle='#ffdbab';c.fillText('楼梯',w*scale/2,d*scale/2)
  c.restore()
 }
 if(level===1){
  c.setLineDash([14,11])
  c.strokeStyle='#90afbf';c.lineWidth=3
  c.strokeRect(X(-14.425),Z(-68.96),scale*4.85,scale*24.61)
  c.setLineDash([])
 }
 for(const [id,name,bounds,[a,b],[x,z]] of rooms){
  let room
  if(level===1)room=rect(bounds)
  else{
   const A=northVoid[bounds],B=northVoid[bounds+1]
   const length=Math.hypot(A[0]-B[0],A[1]-B[1])
   const depth=(bounds===5?6:bounds===0?14:4.8)/length
   const back=([x,z])=>[x+(B[1]-A[1])*depth,z-(B[0]-A[0])*depth]
   room=[A,B,back(B),back(A)]
  }
  path(room,id===selected?'#487d74':'#366070','#79a9b6')
  if(level===2){
   c.beginPath();c.moveTo(X(x),Z(z));c.lineTo(X(a),Z(b))
   c.strokeStyle='#bdddcf';c.lineWidth=3;c.stroke()
   c.beginPath();c.arc(X(a),Z(b),7,0,Math.PI*2);c.fillStyle='#bef5d5';c.fill()
  }
  targets.push({id,name,x:X(x),z:Z(z)})
 }
 targets.push({id:center,name:'广场',x:X(level===1?-4.5:165.4),z:Z(level===1?-56:-72.2)})
 if(pos.y<y+4.8&&Math.abs(X(pos.x)-610)<591&&Math.abs(Z(pos.z)-360)<337){
  c.save();c.translate(X(pos.x),Z(pos.z));c.rotate(-yaw)
  c.fillStyle='#befdad61';c.beginPath();c.moveTo(0,0);c.lineTo(-43,-83);c.lineTo(43,-83);c.closePath();c.fill()
  c.fillStyle='#b6ffac';c.beginPath();c.arc(0,0,12,0,Math.PI*2);c.fill();c.restore()
 }
 c.font='bold 41px system-ui'
 for(const t of targets){
  const {x,z,name,id}=t
  t.w=c.measureText(name).width/2+17
  c.fillStyle=id===selected?'#baf4cc':'#122c3ce8'
  c.beginPath();c.roundRect(x-t.w,z-35,t.w*2,70,13);c.fill()
  c.fillStyle=id===selected?'#123444':'#eef7f8'
  c.fillText(name,x,z+1)
 }
 c.restore()
 return (x,z)=>targets.find(t=>Math.abs(t.x-x)<t.w+17&&Math.abs(t.z-z)<55)?.id
}
