import{DoubleSide as k,Float32BufferAttribute as B,InstancedBufferAttribute as x,InstancedBufferGeometry as C,Mesh as F,ShaderMaterial as I,Vector2 as P}from"../../assets/vendor/three/three.module.min.js";function _(w,i,c,f,y){const r=typeof matchMedia<"u"&&matchMedia("(pointer:coarse)").matches?2:4,u=(f-c)*i,t=new C;t.instanceCount=u*r,t.setAttribute("position",new B([-1,0,0,1,0,0,-1,.5,0,1,.5,0,0,1,0],3)),t.setIndex([0,1,2,1,3,2,2,3,4]);const{position:h,normal:M,color:b,pad:S}=w.attributes;function l(e,o,n=c){const g=n*i*3,A=o.array.subarray(g,g+u*3);t.setAttribute(e,new x(A,3,!1,r))}l("start",h),l("finish",h,c+1),l("surface",M),l("shade",b);const s=new Float32Array(4*t.instanceCount);let m=1543493;const d=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;for(let e=0;e<t.instanceCount;e++){const o=c*i+Math.floor(e/r),n=Math.floor(o/i);s[4*e]=(e%r+d())/r,s[4*e+1]=d()-.5,s[4*e+2]=d(),s[4*e+3]=(1-S.getX(o))*Math.min(1,(f-n)/14)}t.setAttribute("seed",new x(s,4));const p={value:new P},v=new I({uniforms:{viewport:p,rest:y},transparent:!0,depthWrite:!1,side:k,toneMapped:!1,vertexShader:`
      attribute vec3 start,finish,surface,shade;
      attribute vec4 seed;
      uniform vec2 viewport;
      uniform float rest;
      varying vec4 tint;
      varying float across;
      void main(){
        float t=position.y;
        vec3 axis=finish-start;
        vec3 dir=axis/max(.0001,length(axis));
        vec3 lateral=cross(surface,dir);
        vec3 root=mix(start,finish,seed.x)+.024*seed.y*lateral;
        float height=(modelMatrix*vec4(root,1.)).y;
        float mask=seed.w*smoothstep(.003,.019,length(axis))*smoothstep(.009,.063,height);
        mask*=1.-.81*rest*(1.-smoothstep(.17,.57,1.36-root.y));
        float guard=seed.z*seed.z*seed.z;
        float reach=mask*(.065+.053*guard);
        vec3 sweep=dir+lateral*(.36*seed.y+.10*sin(7.*shade.r+6.*shade.g));
        vec3 lift=surface*(.019+.021*guard)*mask;
        // Shorten strands that would otherwise pass through the carpet.
        float drop=-(modelMatrix*vec4(reach*sweep+lift,0.)).y;
        float free=clamp((height-.006)/max(.001,drop),0.,1.);
        vec3 p=root+free*(t*reach*sweep+lift*(t*(1.75-.75*t)))-.001*surface;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 slope=mat3(modelViewMatrix)*(reach*sweep+lift*(1.75-1.5*t));
        vec2 edge=vec2(-slope.y,slope.x)/max(.0001,length(slope.xy));
        float px=.5*viewport.y*projectionMatrix[1][1];
        float width=(.0034+.0011*seed.x)*(1.-.78*t)*px;
        mv.xy+=position.x*edge*max(.87,width)/px;
        gl_Position=projectionMatrix*mv;
        vec3 n=normalMatrix*surface;
        float rim=1.-smoothstep(.13,.70,abs(n.z));
        float sun=smoothstep(-.6,.85,dot(n,vec3(-.5,.78,.38)));
        float along=dot(slope,vec3(-.35,.43,.832))/max(.001,length(slope));
        float shine=max(0.,1.-along*along);
        float value=(.53+.72*seed.z+.28*t+.34*rim*t+.32*t*sun*shine*shine)*(.77+.32*sun);
        tint=vec4(shade*value,free*mask*(.68+.32*rim)*min(1.,width/.87));
        across=position.x;
      }`,fragmentShader:`
      varying vec4 tint;
      varying float across;
      void main(){
        gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.25,1.,abs(across))));
        #include <colorspace_fragment>
      }`});v.forceSinglePass=!0;const a=new F(t,v);a.name="Pipi foreleg fur",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=-1,a.onBeforeRender=e=>e.getDrawingBufferSize(p.value);function z(){const{start:e,finish:o,surface:n}=t.attributes;e.needsUpdate=o.needsUpdate=n.needsUpdate=!0}return{fur:a,update:z}}export{_ as forelegFur};
