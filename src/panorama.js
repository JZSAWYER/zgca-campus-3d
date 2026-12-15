import {film} from './film.js'
import * as T from 'three'
import {cam,renderer,small} from './light.js'
import {model} from './geometry.js'
const scenes=new T.Scene(),sun=new T.DirectionalLight(0xfff0de,2.91)
sun.position.set(-6,9,8)
scenes.add(sun,new T.HemisphereLight(0xfffaff,0xd6e8ff,1.51))
const sky=new T.Mesh(new T.SphereGeometry(1000,48,24),new T.ShaderMaterial({
 uniforms:{photo:{value:null}},side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 dir;varying vec4 clip;
 void main(){dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);clip=gl_Position;}`,
 fragmentShader:` ${film}
 varying vec4 clip;uniform sampler2D photo; varying vec3 dir;
 void main(){
  vec3 d=normalize(dir);
  vec2 uv=vec2(.5+atan(d.x,-d.z)*.15915494309,.5+asin(clamp(d.y,-1.,1.))*.31830988618);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  vec3 color=textureGrad(photo,uv,dx,dy).rgb;
  vec2 radius=max(abs(dx),abs(dy))*.84;
  vec3 nearPixels=textureGrad(photo,uv+radius,dx,dy).rgb+textureGrad(photo,uv-radius,dx,dy).rgb;
  radius.y*=-1.;
  nearPixels+=textureGrad(photo,uv+radius,dx,dy).rgb+textureGrad(photo,uv-radius,dx,dy).rgb;
  color+=clamp(color-.25*nearPixels,-.095,.095)*.26;
  gl_FragColor=vec4(photoGrade(color,clip.xy/clip.w*.5+.5,.12),1.);
  #include <colorspace_fragment>
 }`
}))
sky.renderOrder=-50;scenes.add(sky)
const flags=new T.Group(),mask=new T.Group()
scenes.add(mask)
const depthOnly=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
scenes.add(flags)
let current=null,request=0
const canShow=id=>Boolean(window.pictures[id])
export function showing(){return !!current}
export function liveCloth(){return !!current&&flags.visible}
export function clear(){
 request++
 current=null
 sky.material.uniforms.photo.value?.dispose()
 sky.material.uniforms.photo.value=null
}
export async function enter(id){
 clear()
 if(!canShow(id))return
 const n=request
 const image=new Image()
 image.src=window.pictures[id]
 try{await image.decode()}catch{if(n===request)throw Error('pano');return}
 if(n!==request)return
 let bitmap=image
 const max=Math.min(renderer.capabilities.maxTextureSize,small?4096:8192)
 if(image.width>max){
  const tmp=document.createElement('canvas')
  tmp.width=max;tmp.height=max/2
  const c=tmp.getContext('2d')
  c.imageSmoothingQuality='high';c.drawImage(image,0,0,max,max/2)
  bitmap=tmp
 }
 let tex=new T.Texture(bitmap)
 tex.wrapS=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace
 tex.anisotropy=small?2:4;tex.needsUpdate=true
 sky.material.uniforms.photo.value=tex
 current=id
 if(!flags.children.length)for(let m of model.children)if(m.name.startsWith('Flag '))flags.add(m.clone())
 // The right wing hides part of the distant flags from the courtyard.
 mask.visible=id==='bridge'
 if(mask.visible&&!mask.children.length)for(let m of model.children){
  if(['C5-1','C5-2','C9-1','C5 · pergola','C5-C9 · arched pergola'].includes(m.userData.group)&&['solid','glass'].includes(m.userData.kind)){
   const cutout=new T.Mesh(m.geometry,depthOnly)
   cutout.renderOrder=-20;mask.add(cutout)
  }
 }
 flags.visible=['entry','square','flags','bridge'].includes(id)
 return true
}
export function render(){
 sky.position.copy(cam.position)
 renderer.render(scenes,cam)
}
