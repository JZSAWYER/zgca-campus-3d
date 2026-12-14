import {test} from 'node:test'
import assert from 'node:assert/strict'
import './setup.mjs'
import {ground,hit} from '../src/walking.js'
import {books,bridgeAxis as bridge,coffee,columns,floorY as b1,food,hall,liftRun,lifts,
 openToSky,rooms,runs,voids} from '../src/courtPlan.js'

const street=0,eye=1.7
const [east,west]=runs
const doors=id=>rooms[id][4]

// Carry the current foot height through every sample. Approaching a deck
// from below must keep the walker on B1 even when 1F is directly overhead.
function walk(points,start,end){
 let feet=start
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/.075))
  for(let k=0;k<=n;k++){
   const X=x+(u-x)*k/n,Z=z+(v-z)*k/n
   const next=ground(X,Z,feet)
   assert.ok(Math.abs(next-feet)<.15,'Step discontinuity at '+[X,Z,feet,next])
   assert.ok(!hit(X,Z,feet+eye)&&!hit(X,Z,next+eye),'Blocked at '+[X,Z,feet,next])
   if(start===end)assert.equal(next,start,'Changed floors at '+[X,Z])
   feet=next
  }
 }
 assert.equal(feet,end,'Wrong floor at '+points.at(-1))
}
function roundTrip(points,start=b1,end=start){
 walk(points,start,end)
 walk(points.slice().reverse(),end,start)
}

for(const [id,count] of Object.entries({police:1,harbor:1,dining:2,library:1,tims:1})){
 test('C5 B1 · '+id+' has clear entrances with glazing on both sides',()=>{
  const front=rooms[id][0]
  assert.equal(doors(id).length,count)
  for(const door of doors(id)){
   // Include the apron and the interior aisle to catch furniture that
   // leaves a nominally open threshold inaccessible from the plaza.
   for(const dx of [-.34,0,.34]){
    roundTrip([front(door+dx,1.64),front(door+dx,-2.1)])
   }
   for(const side of [-1,1]){
    assert.ok(!hit(...front(door+side*.43,0),b1+eye),'Narrow entrance at '+door)
    assert.ok(hit(...front(door+side*1.85,0),b1+eye),'Missing glazing at '+door)
   }
   assert.equal(ground(...front(door,-1.7),street),street)
   assert.equal(ground(...front(door,-1.7),b1),b1)
  }
 })
}

test('C5 · both stone stairs have three through lanes, two level rests and handrails',()=>{
 assert.equal(runs.length,2)
 for(const [f,L,w] of runs){
  for(const offset of [-w/3,0,w/3])roundTrip([f(1.4,offset),f(-L-.89,offset)],street,b1)
  const run=(L-2.6)/3
  for(const j of [1,2])for(const dx of [-.48,0,.48]){
   const p=f(-L+j*(run+1.3)-.65+dx,0)
   assert.ok(Math.abs(ground(...p,street)-b1*(1-j/3))<.01,'Missing rest at '+p)
  }
  for(const side of [-1,1]){
   assert.ok(hit(...f(-L/2,side*w/6),b1/2+eye),'Missing middle stair rail')
  }
 }
})

test('C5 · from the east stair around the lawn to both community doors',()=>{
 const [f,L]=east,[police]=doors('police'),[harbor]=doors('harbor')
 roundTrip([f(1.43,0),f(-L-1.17,0),[10.63,-40.51],[10.63,-62.7],
  hall(police,1.39),hall(police,-2.1),hall(police,1.39),
  hall(harbor,1.39),hall(harbor,-2.1)],street,b1)
})

test('C5 · from the west stair through the dining hall and out the other door',()=>{
 const [f,L]=west,[a,b]=doors('dining')
 roundTrip([f(1.4,0),f(-L-.89,0),[-29.32,-44.12],food(a,2.11),food(a,-2.7),
  food(b,-2.7),food(b,-1.68),[-30.65,-40.36],food(b,-1.68),food(b,1.64)],street,b1)
})

test('C5 · both escalators link the upper bridge to the B1 reading room',()=>{
 const mid=-liftRun/2,[library]=doors('library')
 for(const lane of [-.83,.83]){
  roundTrip([bridge(.15,-4),[-13.5,-56.65],lifts(1.2,lane),lifts(-liftRun-1.7,lane),
   [-36.5,-56.65],[-36.5,-60.71],books(library,1.35),books(library,-2.11)],street,b1)
  const h=ground(...lifts(mid,lane),street)
  assert.ok(Math.abs(h-b1/2)<.22,'Incorrect escalator slope')
  for(const rail of [-.655,.655]){
   assert.ok(hit(...lifts(mid,lane+rail),h+eye),'Missing escalator handrail')
  }
 }
})

test('C5 · the painted bridge, two passages underneath and the café forecourt connect',()=>{
 const [police]=doors('police'),[tims]=doors('tims')
 for(const offset of [0,.65,1.24])roundTrip([bridge(offset,-21.15),bridge(offset,19.82)],street)
 roundTrip([[-38,-63.8],[14,-63.8],hall(police,1.35),hall(police,-2.1)])
 roundTrip([[-19,-47.4],[14,-47.4]])
 roundTrip([[-38,-63.8],[-3.46,-63.8],[-3.46,-55.65],coffee(tims,2.82),coffee(tims,-2.1)])
 for(const p of [[-11,-63.8],[-6,-47.4]]){
  assert.equal(ground(...p,street),street)
  assert.equal(ground(...p,b1),b1)
 }
})

test('C5 · bridge rails and metal columns obstruct only their own level',()=>{
 for(const p of [bridge(2.54,.91),bridge(-7.55,3.62),bridge(-3.3,12.72)]){
  assert.ok(hit(...p,eye),'Missing glass rail at '+p)
  assert.ok(!hit(...p,b1+eye),'Rail obstructs B1 at '+p)
 }
 assert.equal(columns.length,3)
 for(const p of columns){
  assert.ok(hit(...p,b1+eye),'Missing support at '+p)
  assert.ok(!hit(...p,eye),'Support protrudes through the deck at '+p)
  assert.equal(ground(...p,street),street)
 }
})

test('C5 · the glazed light well has a continuous guard and no stair or intermediate floor',()=>{
 const well=voids[2]
 for(const [x,z] of well){
  assert.ok(hit(x,z,eye),'Missing upper guard at '+[x,z])
  assert.ok(!hit(x,z,b1+eye),'Light well edge obstructs B1 at '+[x,z])
 }
 let samples=0
 for(let x=-19;x<-11.8;x+=.32)for(let z=-65.6;z<-59.4;z+=.32){
  if(!openToSky(x,z))continue
  samples++
  assert.equal(ground(x,z,street),b1,'Unexpected stair or landing at '+[x,z])
 }
 assert.ok(samples>150,'Missing opening')
 roundTrip([[-17.4,-63.22],[-15.46,-63.54],[-14.31,-62.4],[-15.61,-60.97]])
})
