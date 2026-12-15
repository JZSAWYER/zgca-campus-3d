import {joyPoint as point,joyVoid} from './joyPlan.js'

// Keep the district map's orientation. Only the KKV frontage belongs to
// the oblique wall of the main building instead of the skywalk's frame.
export const joyView=[298,141.85,5.75]
const mint='#baf4cc',cream='#ffcf91',edge='#79a9b6',dark='#122c3c'
const project=points=>points.map(([x,z])=>point(x,z))
const area=(x,z,w,d)=>project([[x,z],[x+w,z],[x+w,z+d],[x,z+d]])

export function joyDirectory({c,scale,X,Z,poly,line,room,tag,pick}){
 function disc(x,z,r,color){
  const [u,v]=point(x,z)
  c.beginPath();c.arc(X(u),Z(v),r*scale,0,Math.PI*2);c.fillStyle=color;c.fill()
 }
 // The door lines are only a few pixels wide. Include the immediate
 // approach on the pavement, especially where the deck passes overhead.
 function door(id,[x,z],[u,v]){
  const k=2/Math.hypot(u-x,v-z),dx=(u-x)*k,dz=(v-z)*k
  pick(id,[[x-dz,z+dx],[u-dz,v+dx],[u+dz,v-dx],[x+dz,z-dx]])
  line([[x,z],[u,v]],mint,6)
 }
 poly([[270.2,60],[337.4,113],[357.5,116.1],[359.1,132.2],[340.7,135.8],
       [293,200],[343,238],[379,190],[462.5,186.7],[453.5,51.4]],'#2e485c','#476073',1.6)

 // The two labels on the pavilion refer to different shopfronts. Mark
 // just the display bays, leaving the unobserved interior unassigned.
 poly(project([[38.29,.95],[50.21,-9.23],[53.1,-10.65],[56.19,-9.49],[68.05,-1],
  [70.38,1.58],[70.95,5],[70.37,16.45],[69.29,19.22],[66.39,19.92],[53.19,18.76],
  [49.78,17.65],[46.81,15.65],[37.99,6.2],[36.78,3.38]]),'#364f61',edge,2)
 room('stores',project([[38.29,.95],[50.21,-9.23],[53.1,-10.65],[56.19,-9.49],
                        [68.05,-1],[65.96,1.92],[53.11,-6.45],[40.63,3.69]]))
 door('stores',point(38.63,.66),point(41.97,-2.19))
 room('bikes',project([[70.95,5],[70.37,16.45],[69.29,19.22],[66.39,19.92],
                       [53.19,18.76],[53.37,16.68],[68.22,17.98],[68.87,4.9]]))
 door('bikes',point(70.75,8.82),point(70.57,12.64))
 const a=Math.atan2(64.2,-47.7)
 const wall=(u,v)=>[293+(u-11.55)*Math.cos(a)-v*Math.sin(a),200+(u-11.55)*Math.sin(a)+v*Math.cos(a)]
 room('kkv',[wall(-11.55,-2.58),wall(11.55,-2.58),wall(11.55,2.03),
             wall(-5.85,2.03),wall(-5.85,.68),wall(-11.55,.68)])
 door('kkv',wall(-1.4,2.17),wall(2.75,2.17))
 door('kkv',wall(-10.64,.68),wall(-6.5,.68))
 room('sushiro',area(29,-49.41,15,8.36))
 pick('sushiro',area(29,-41.05,15,2))

 // Reserve the flights before the full B1 footprint. The upper branch
 // passes directly over the first escalators and part of the broad stair.
 const stair=area(44,-36.66,14.7,15.64)
 pick('joystair',area(44,-40.14,14.7,19.12))
 const deck=project([[0,-3.75],[1.6,-3.75],[44.8,-38.31],[44.8,-51.7],
  [25,-51.7],[25,-58.47],[73,-58.47],[73,-56.53],[101.33,-56.53],[101.82,-56],
  [98.64,-52.39],[73,-52.39],[73,-51.7],[52.8,-51.7],[52.8,-37],[47.6,-31],
  [13.9,-3.75],[27.5,-3.75],[43.7,-17],[53,-19],[66,-17.6],[89.84,-17.6],
  [89.83,-9.6],[66,-9.6],[55,-12.2],[53,-11.7],[35.4,3.42],[35.4,3.75],[0,3.75]])
 pick('stores',area(0,-3.75,35.4,7.5))
 pick('joyupper',deck)
 room('joycourt',joyVoid)
 // Café terrace, two parasols and the curved bench around the trees.
 poly(area(59.09,-51.55,13.52,4.38),'#9c8368')
 for(const x of [62.43,69.24]){
  poly(area(x-1.74,-51.3,3.48,3.48),'#e6dfd5')
  line([point(x-2.18,-47.55),point(x+2.18,-47.55)],'#83a56b',4)
 }
 disc(74.23,-25.69,3.89,'#ba966e')
 disc(74.23,-25.69,3.34,'#49725c')
 for(const x of [72.39,76.06])disc(x,-25.69,1.24,'#9fc997')
 poly(deck,'#e5b7768f')
 line([...deck,deck[0]],cream,3,[8,6])
 line([point(0,.62),point(30.36,.62)],'#c4723e',2.36*scale)
 // Three runs of eleven treads, separated by the two planted landings.
 room('joystair',stair)
 for(let i=0;i<3;i++){
  const x=44+i*5.43
  poly(area(x,-36.66,3.84,15.64),dark)
  for(let k=1;k<11;k++){
   const u=x+3.84*k/11
   line([point(u,-36.66),point(u,-21.02)],'#9b8e76',1)
  }
  if(i<2)poly(area(x+4.07,i?-25.59:-36.09,1.13,3.77),'#9fc997')
 }
 for(const z of [-32.06,-26.35])line([point(44,z),point(58.7,z)],cream,2)

 // Lane offsets and travel directions follow the animated belts. Both
 // courtyard pairs start at B1, the exterior pair starts on the street.
 function escalators(x,z,L,across=false){
  const at=(s,t)=>across?point(x-s,z-t):point(x+t,z-s)
  const belt=[at(0,-1.66),at(L,-1.66),at(L,1.66),at(0,1.66)]
  poly(belt,dark,cream,2)
  line([at(0,0),at(L,0)],edge,1.5)
  for(const dir of [-1,1]){
   const t=-dir*.83
   for(const f of [.32,.68]){
    const s=L*f
    line([at(s-dir,t-.55),at(s,t),at(s-dir,t+.55)],cream,2.8)
   }
  }
  return belt
 }
 escalators(58.7,-38.48,14.7,true)
 escalators(77.6,-37,14.7)
 pick('joyupper',escalators(78.4,13.1,22.7))

 tag('sushiro','寿司郎',[239,94.2],point(36.5,-41.05),'1F')
 tag('joystair','宽梯休息台',[218,121.3],point(48.635,-29.34),'1F ↔ B1')
 tag('stores','华为店前',[228,145],point(40.23,-.84))
 tag('bikes','闪电单车店',[235,174],point(70.66,10.73))
 tag('joyupper','上层连廊',[366,93],point(82,-54.46),'接外街扶梯')
 tag('joycourt','下沉庭院',[375,158],point(68,-32.3),'B1 · 星巴克')
 tag('kkv','KKV 侧门',[351,186.5],wall(.675,2.17))
}
