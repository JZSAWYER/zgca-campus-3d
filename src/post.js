import {film} from './film.js'
// Two screen-space radii for contact darkening on steps, reveals and paving.
import * as T from 'three'
import {renderer,scene,cam} from './light.js'
const rt=new T.WebGLRenderTarget(32,32,{samples:4,depthTexture:new T.DepthTexture(32,32),colorSpace:T.SRGBColorSpace})
const uniforms={frameMap:{value:rt.texture},depthMap:{value:rt.depthTexture},frustum:{value:new T.Vector2()},px:{value:new T.Vector2()},k:{value:new T.Vector2(cam.near,cam.far)}}
// Keep the same film response on touch devices while moving. The fast pass
// resolves color only, without multisampling or screen-space occlusion.
const fast=new T.WebGLRenderTarget(32,32,{samples:2,colorSpace:T.SRGBColorSpace})
uniforms.detailed={value:true}
const copy=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 depthWrite:false,depthTest:false,uniforms,
 vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 ${film}
 varying vec2 tex;uniform bool detailed;uniform sampler2D frameMap,depthMap;uniform vec2 frustum,px,k;
 float depthAt(vec2 uv){float d=texture2D(depthMap,uv).r;return k.x*k.y/(k.y-d*(k.y-k.x));}
 float horizon(vec2 du,float z,float r){
  float h=z-depthAt(tex+du);
  return clamp(h/sqrt(h*h+r*r),-.97,.97)*(1.-smoothstep(r*2.,r*6.,abs(h)));
 }
 void main(){
  vec3 rgb=texture2D(frameMap,tex).rgb;
  float z=detailed?depthAt(tex):1000.,ao=0.;
  if(z<315.){
   float phi=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*.628;vec2 v=vec2(cos(phi),sin(phi));
   float base=px.y*frustum.y*z;
   for(int i=0;i<10;i++){
    float r=(i<5?clamp(.42/base,2.,10.):clamp(1.98/base,5.,32.));
    vec2 p=v*r*px;
    float a=horizon(p,z,r*base),b=horizon(-p,z,r*base);
    ao+=max(0.,a+b-.12);
    v=mat2(.809,.5878,-.5878,.809)*v;
   }
  }

  rgb*=1.-min(.63,ao*.095)*(1.-smoothstep(160.,315.,z));
  rgb=photoGrade(rgb,tex,1.);
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
 }`
}))
const flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
export function draw(quality=true){
 const target=quality?rt:fast
 uniforms.detailed.value=quality
 uniforms.frameMap.value=target.texture
 uniforms.depthMap.value=quality?rt.depthTexture:null
 const {width:w,height:h}=renderer.domElement
 if(target.width!==w||target.height!==h)target.setSize(w,h)
 uniforms.k.value.set(cam.near,cam.far)
 uniforms.px.value.set(1/w,1/h)
 uniforms.frustum.value.set(2/cam.projectionMatrix.elements[0],2/cam.projectionMatrix.elements[5])
 renderer.setRenderTarget(target);renderer.render(scene,cam)
 renderer.setRenderTarget(null);renderer.render(copy,flat)
}
