import{B as e}from"./i18n-CyvQeGyW.js";import{Dr as t,Et as n,Jn as r,Or as i,Tt as a,Ut as o,Vn as s,Wt as c,X as l,Y as u,Zn as d,_r as f,f as p,g as m,jr as h,q as g,rr as _,x as v}from"./BufferGeometryUtils-DIYIkSuM.js";var y=null;function b(){if(y)return y;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,256,256),t.lineWidth=2.2;for(let e=0;e<46;e++){let n=(Math.sin(e*12.9898)*43758.5453%1+1)%1*256,r=(Math.sin(e*78.233)*12345.678%1+1)%1*256,i=14+e%5*7;t.strokeStyle=`rgba(210,236,246,${.35+e%3*.12})`;for(let a of[-256,0,256])for(let o of[-256,0,256])t.beginPath(),t.arc(n+a,r+o,i,e,e+2.2),t.stroke()}return y=new m(e),y.wrapS=y.wrapT=s,y.colorSpace=r,y}var x=[],S=new g,C=new a,w=new _;function T(e,t=2){let n=e.material,r=b(),i=r.clone();i.repeat.set(t,t*1.6),i.needsUpdate=!0;let a=r.clone();a.repeat.set(t*.7,t*1.1),a.needsUpdate=!0,n.map=i,n.emissiveMap=a,n.needsUpdate=!0,e.geometry.computeBoundingSphere(),x.push({mesh:e,map:i,glow:a,mat:n,t:0})}function E(e,t){if(!x.length)return;let n=!1;for(let r of x){let i=r.mesh,a=!0;for(;i;){if(!i.visible){a=!1;break}i=i.parent}a&&(n||=(C.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),S.setFromProjectionMatrix(C),!0),w.copy(r.mesh.geometry.boundingSphere).applyMatrix4(r.mesh.matrixWorld),S.intersectsSphere(w)&&(r.t+=e,r.map.offset.set(r.t*.018,r.t*.031),r.glow.offset.set(-r.t*.024,r.t*.012+Math.sin(r.t*.6)*.02),r.mat.emissiveIntensity=.1+Math.sin(r.t*1.3)*.025))}}var D=class e extends n{constructor(n,r={}){super(n),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let s=this,c=r.color===void 0?new v(8355711):new v(r.color),u=r.textureWidth||512,p=r.textureHeight||512,m=r.clipBias||0,g=r.shader||e.ReflectorShader,_=r.multisample===void 0?4:r.multisample,y=new o,b=new t,x=new t,S=new t,C=new a,w=new t(0,0,-1),T=new i,E=new t,D=new t,O=new i,k=new a,A=new h(u,p,{samples:_,type:l}),j=new d({name:g.name===void 0?`unspecified`:g.name,uniforms:f.clone(g.uniforms),fragmentShader:g.fragmentShader,vertexShader:g.vertexShader});j.uniforms.tDiffuse.value=A.texture,j.uniforms.color.value=c,j.uniforms.textureMatrix.value=k,this.material=j,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(x.setFromMatrixPosition(s.matrixWorld),S.setFromMatrixPosition(n.matrixWorld),C.extractRotation(s.matrixWorld),b.set(0,0,1),b.applyMatrix4(C),E.subVectors(x,S),E.dot(b)>0&&this.forceUpdate===!1)return;E.reflect(b).negate(),E.add(x),C.extractRotation(n.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(S),D.subVectors(x,w),D.reflect(b).negate(),D.add(x),r.position.copy(E),r.up.set(0,1,0),r.up.applyMatrix4(C),r.up.reflect(b),r.lookAt(D),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(r.projectionMatrix),k.multiply(r.matrixWorldInverse),k.multiply(s.matrixWorld),y.setFromNormalAndCoplanarPoint(b,x),y.applyMatrix4(r.matrixWorldInverse),T.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let i=r.projectionMatrix;r.isOrthographicCamera?(O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-n.far,O.w=1):(O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-1,O.w=(1+i.elements[10])/i.elements[14]),T.multiplyScalar(2/T.dot(O)),i.elements[2]=T.x,i.elements[6]=T.y,r.isOrthographicCamera?(i.elements[10]=T.z-m,i.elements[14]=T.w-1):(i.elements[10]=T.z+1-m,i.elements[14]=T.w),s.visible=!1;let a=e.getRenderTarget(),o=e.xr.enabled,c=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=o,e.shadowMap.autoUpdate=c,e.setRenderTarget(a);let l=n.viewport;l!==void 0&&e.state.viewport(l),s.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),s.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};D.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var O=()=>typeof window<`u`&&window.matchMedia(`(pointer: coarse)`).matches;function k(){let t=Math.min(O()?2:2.5,window.devicePixelRatio||1),n=e().graphics,r=n===`low`?.6:n===`medium`?.85:1;return[Math.round(Math.min(2048,window.innerWidth*t*r)),Math.round(Math.min(2048,window.innerHeight*t*r))]}function A(e,n,r={}){let[i,a]=k(),o=new D(new c(e,n),{textureWidth:i,textureHeight:a,color:r.tint??15659764,clipBias:.002,multisample:O()?0:4});o.name=`mirror`,o.userData.ghost=!0,o.raycast=()=>void 0;let s=o.onBeforeRender,l=new t,u=new t,d=new t,f=r.near??7.5;o.onBeforeRender=function(e,t,n,r,i,a){o.getWorldPosition(l),u.set(0,0,1).transformDirection(o.matrixWorld),d.copy(n.position).sub(l),d.lengthSq()>f*f||d.dot(u)<=0||s.call(this,e,t,n,r,i,a)};let p=()=>{let e=o;for(;e;){if(e.isScene)return!0;e=e.parent}return!1},m=()=>{if(!p()){window.removeEventListener(`resize`,m),o.dispose();return}let[e,t]=k();o.getRenderTarget().setSize(e,t)};return window.addEventListener(`resize`,m),o}function j(e,t=.9,r=1.85){let i=new u;i.name=`wall-mirror`;let a=.045;for(let[o,s,c,l]of[[0,.12+r+a/2,t+a*2,a],[0,.12-a/2,t+a*2,a],[-(t+a)/2,.12+r/2,a,r],[(t+a)/2,.12+r/2,a,r]]){let t=new n(new p(c,l,.04),e);t.position.set(o,s,.02),t.castShadow=!1,i.add(t)}let o=new n(new p(t,r,.02),e);o.position.set(0,.12+r/2,.005),i.add(o);let s=A(t,r);return s.position.set(0,.12+r/2,.022),i.add(s),i}export{E as i,j as n,T as r,A as t};