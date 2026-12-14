import {film} from './film.js'
// Two screen-space radii for contact darkening on steps, reveals and paving.
import * as T from 'three'
import {renderer,scene,cam} from './light.js'
const reversed=renderer.capabilities.reversedDepthBuffer
function depthTexture(){
 return new T.DepthTexture(32,32,reversed?T.FloatType:T.UnsignedIntType)
}
const rt=new T.WebGLRenderTarget(32,32,{samples:4,depthTexture:depthTexture(),colorSpace:T.SRGBColorSpace})
const uniforms={frameMap:{value:rt.texture},depthMap:{value:rt.depthTexture},frustum:{value:new T.Vector2()},px:{value:new T.Vector2()},k:{value:new T.Vector2(cam.near,cam.far)}}
// Keep the same film response on touch devices while moving. The fast pass
// resolves color only and skips screen-space occlusion.
const fast=new T.WebGLRenderTarget(32,32,{samples:2,depthTexture:reversed?depthTexture():null,resolveDepthBuffer:false,colorSpace:T.SRGBColorSpace})
uniforms.detailed={value:true}
const copy=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 depthWrite:false,depthTest:false,uniforms,
 vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 ${film}
 varying vec2 tex;uniform bool detailed;uniform sampler2D frameMap,depthMap;uniform vec2 frustum,px,k;
 // Reconstruct positive eye distance with the exact inverse of the depth pass.
 float depthAt(vec2 uv){
  float d=texture2D(depthMap,uv).r;
  #ifdef USE_REVERSED_DEPTH_BUFFER
   return k.x*k.y/(k.x+d*(k.y-k.x));
  #elif defined(USE_LOGARITHMIC_DEPTH_BUFFER)
   return exp2(d*log2(k.y+1.))-1.;
  #else
   return k.x*k.y/(k.y-d*(k.y-k.x));
  #endif
 }
 float horizon(vec2 du,float z,float r){
  float h=z-depthAt(tex+du);
  return clamp(h/sqrt(h*h+r*r),-.97,.97)*(1.-smoothstep(r*2.,r*6.,abs(h)));
 }
 // A four-tap cross catches unresolved rails and narrow mullions. Opposing
 // gradients cancel on ordinary edges, preserving the outlines and lettering.
 vec3 smoothDetails(vec3 c,float z){
  vec2 off=px*.84;
  vec3 l=texture2D(frameMap,tex-vec2(off.x,0.)).rgb;
  vec3 r=texture2D(frameMap,tex+vec2(off.x,0.)).rgb;
  vec3 t=texture2D(frameMap,tex-vec2(0.,off.y)).rgb;
  vec3 b=texture2D(frameMap,tex+vec2(0.,off.y)).rgb;
  const vec3 luma=vec3(.2126,.7152,.0722);
  vec2 line=abs(vec2(dot(l+r-2.*c,luma),dot(t+b-2.*c,luma)));
  vec2 edge=abs(vec2(dot(l-r,luma),dot(t-b,luma)));
  vec2 thin=smoothstep(vec2(.015),vec2(.12),line-.74*edge);
  float coverage=detailed?smoothstep(8.,135.,z):.3;
  vec2 weight=.085*coverage+thin*(.09+.13*coverage);
  return c+weight.x*(.5*(l+r)-c)+weight.y*(.5*(t+b)-c);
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

  rgb=smoothDetails(rgb,z);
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
