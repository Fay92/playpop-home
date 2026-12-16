import*as h from"../../assets/vendor/three/three.module.min.js";import{catPoseShader as J}from"./cat-motion.js?v=ac0d892fdea8";const Q=1.65,Y=`
  uniform float squintAmount, cheekAmount;
  float lidAt(vec3 photoPosition){
    vec2 eyeSize = vec2(.119,.091);
    float leftEye = length((photoPosition.xy-vec2(-.180,.568))/eyeSize);
    float rightEye = length((photoPosition.xy-vec2(.111,.569))/eyeSize);
    return (1.-smoothstep(.72,1.28,min(leftEye,rightEye)))
      *smoothstep(.39,.54,photoPosition.z)*smoothstep(.25,.96,squintAmount);
  }
  vec3 faceOffset(vec3 photoPosition,float lid){
    vec3 delta=vec3(0.);
    vec2 cheek = vec2(abs(photoPosition.x+.035)-.16,photoPosition.y-.417)/vec2(.14,.095);
    float cheekLift = (1.-smoothstep(.25,1.,length(cheek)))
      *smoothstep(.42,.56,photoPosition.z)*cheekAmount;
    vec2 corner = vec2(abs(photoPosition.x+.035)-.165,photoPosition.y-.352)/vec2(.086,.069);
    float cornerLift = (1.-smoothstep(.16,1.,length(corner)))
      *smoothstep(.44,.57,photoPosition.z)*cheekAmount;
    delta.y += .033*cheekLift+.021*cornerLift;
    delta.x += sign(photoPosition.x+.035)*.011*cheekLift;
    // Fit the closed lid to the curved orbital rim. A fixed depth offset
    // leaves the recess at the inner corner visible in profile.
    float x=photoPosition.x+.035;
    float lidDepth=.650-.38*(photoPosition.y-.55)-1.31*x*x;
    delta.z += .014*cheekLift+${Q}*lid*(lidDepth-photoPosition.z);
    return delta;
  }`,t=192,y=3.2,D=2*y/t;function et(S,E){const U=E.model,p=E.motionUniforms,L=U.geometry.boundingBox,F=L.getSize(new h.Vector3),H=new h.ShaderMaterial({glslVersion:h.GLSL3,side:h.DoubleSide,uniforms:{...p,restMin:{value:L.min},restSize:{value:F}},vertexShader:`
      in vec3 photoPosition;
      in float tailPart;
      flat out float onTail;
      uniform vec3 restMin,restSize;
      uniform float chestBreath;
      out vec3 rest,restNormal;
      out float viewDepth;
      ${J}
      ${Y}
      void main(){
        vec3 p=position+faceOffset(photoPosition,lidAt(photoPosition)),n=normal,t=vec3(0.);
        onTail=tailPart;
        if(tailPart<0.)p=position;
        else catPose(p,n,t,tailPart);
        vec3 chest=(position-vec3(0.,.86,1.015))/vec3(.36,.30,.24);
        p+=vec3(0.,.35,1.)*chestBreath*(1.-smoothstep(0.,1.,dot(chest,chest)));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        viewDepth=mv.z;
        rest=((tailPart<0.?photoPosition:position)-restMin)/restSize;restNormal=n;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      in vec3 rest,restNormal;
      flat in float onTail;
      in float viewDepth;
      layout(location=0) out vec4 original;
      layout(location=1) out vec4 contact;
      void main(){
        vec3 n=normalize(restNormal)*(gl_FrontFacing?1.:-1.);
        n/=max(.00001,abs(n.x)+abs(n.y)+abs(n.z));
        if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x>=0.?1.:-1.,n.y>=0.?1.:-1.);
        float z=floor(clamp(-viewDepth/16.,0.,1.)*65535.+.5);
        // Reserve zero for empty space. Keep the tail separate from the rump.
        original=vec4(rest,onTail>.5 ? .5 : 1.);
        contact=vec4(floor(z/256.)/255.,mod(z,256.)/255.,.5+.5*n.xy);
      }`}),W=new h.Mesh(U.geometry,H),Z=new h.Scene;W.matrixAutoUpdate=!1,W.frustumCulled=!1,Z.add(W);for(const n of[E.paw,E.otherPaw,...E.hindPaws??[]]){if(!n)continue;const d=new h.Mesh(n.mesh.geometry,H);d.frustumCulled=!1,W.add(d)}const V=new h.OrthographicCamera(-y,y,y,-y,.04,42),B=new h.WebGLRenderTarget(t,t,{count:2}),u=new Uint8Array(t*t*4),I=new Uint8Array(u.length),P=new Float32Array(t*t).fill(-64),j=new Float64Array(4),G=new Int32Array(4),O=new Float64Array(22).fill(1/0),r=new Float64Array(22),_=new h.Matrix4;let $=-1/0;const q=n=>Math.max(0,Math.min(t-1.001,(n+y)/D-.5));return{depth:P,update(n,d){const k=!_.equals(n.matrixWorld),{catEars:R,catPlay:x,catHead:g,cheekAmount:i,squintAmount:f,chestBreath:M}=p,w=Math.abs(p.catRoll?.value??0)>.001||p.catMuscle?.value.x>0||p.catMuscle?.value.y>0,v=p.catRise?.value>0,e=w||v||p.catGroom?.value.x>0||x.value.w>.005||O[9]>.005||Math.abs(x.value.x)>.005;if(!k&&(d===$||!e&&d-$<1/30-.001)||(R.value.toArray(r),r[2]=i.value*.05,r[3]=f.value*.021,r[4]=M.value,r[5]=U.matrixWorld.elements[14],x.value.toArray(r,6),g.value.toArray(r,10),p.catGroom?.value.toArray(r,13),p.catRest?.value.toArray(r,16),r[20]=p.catRoll?.value??0,r[21]=p.catArch?.value??0,!k&&!w&&!v&&!r.some((s,l)=>Math.abs(s-O[l])>.004)))return;O.set(r),$=d,_.copy(n.matrixWorld),V.matrix.copy(n.matrixWorld),V.matrixAutoUpdate=!1,V.updateMatrixWorld(!0),W.matrix.copy(U.matrixWorld),W.matrixWorldNeedsUpdate=!0;const m=S.getRenderTarget();S.setRenderTarget(B),S.clear(),S.render(Z,V),S.readRenderTargetPixels(B,0,0,t,t,u,void 0,0),S.readRenderTargetPixels(B,0,0,t,t,I,void 0,1),S.setRenderTarget(m);for(let s=0;s<P.length;s++){const l=s*4;P[s]=u[l+3]?-(I[l]*256+I[l+1])*16/65535:-64}},projectContact(n,d,k){const R=Math.round(q(d)),x=Math.round(q(k)),g=12,i=[1/0,1/0,1/0,1/0],f=[0,0,0,0];for(let e=Math.max(0,x-g);e<=Math.min(t-1,x+g);e++)for(let m=Math.max(0,R-g);m<=Math.min(t-1,R+g);m++){const s=e*t+m,l=s*4;if(!u[l+3])continue;const b=u[l]*F.x/255+L.min.x-n.x,T=u[l+1]*F.y/255+L.min.y-n.y,C=u[l+2]*F.z/255+L.min.z-n.z,a=b*b+T*T+C*C;if(a>=i[3])continue;let o=3;for(;o>0&&a<i[o-1];)i[o]=i[o-1],f[o]=f[o-1],o--;i[o]=a,f[o]=s}if(i[0]>.22**2)return null;let M=0,w=0,v=0;for(let e=0;e<4;e++){const m=1/(i[e]+6e-5);M+=m*((f[e]%t+.5)*D-y),w+=m*((Math.floor(f[e]/t)+.5)*D-y),v+=m}return{x:M/v,y:w/v}},sample(n,d){if(Math.abs(n)>=y||Math.abs(d)>=y)return null;const k=q(n),R=q(d),x=Math.floor(k),g=Math.floor(R),i=x+g*t,f=k-x,M=R-g;G.set([i,i+1,i+t,i+t+1]),j.set([(1-f)*(1-M),f*(1-M),(1-f)*M,f*M]);let w=0;for(let a=1;a<4;a++)j[a]>j[w]&&(w=a);const v=G[w],e=P[v],m=u[v*4+3];if(e<-20)return null;let s=0,l=0;const b=new h.Vector3,T=new h.Vector3;for(let a=0;a<4;a++){const o=G[a],c=j[a],z=o*4;if(u[z+3]!==m||Math.abs(P[o]-e)>.14||!c)continue;s+=c,l+=c*P[o],b.x+=c*u[z],b.y+=c*u[z+1],b.z+=c*u[z+2];let A=I[z+2]/127.5-1,N=I[z+3]/127.5-1;const K=1-Math.abs(A)-Math.abs(N);if(K<0){const X=A;A=(1-Math.abs(N))*Math.sign(A),N=(1-Math.abs(X))*Math.sign(N)}T.x+=c*A,T.y+=c*N,T.z+=c*K}b.multiplyScalar(1/(255*s)).multiply(F).add(L.min);const C=a=>{const o=P[v-a],c=P[v+a],z=Math.abs(o-e)<.14,A=Math.abs(c-e)<.14;return z&&A?(c-o)/(2*D):z?(e-o)/D:A?(c-e)/D:0};return{point:b,tail:m<192,normal:T.normalize(),viewZ:l/s,viewNormal:new h.Vector3(-C(1),-C(t),1).normalize()}}}}export{Q as avatarScale,t as cells,et as createCatSurface,y as extent,Y as faceSurfaceShader};
