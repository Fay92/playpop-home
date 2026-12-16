import*as i from"../../assets/vendor/three/three.module.min.js";const{smoothstep:e,lerp:V}=i.MathUtils,Q={height:.294,slope:.36,sideDrop:.015};function ge(f,c){const g=f.getAttribute("position"),L=f.getAttribute("normal"),O=f.getAttribute("photoPosition"),u=f.getAttribute("uv"),d=f.getAttribute("tailPart"),F=f.getAttribute("lining"),a=f.index.array,s=new Float64Array(a.length/3),M=new i.Vector3,w=new i.Vector3,q=new i.Vector3;let I=0;for(let n=0;n<a.length;n+=3)M.fromBufferAttribute(g,a[n]),w.fromBufferAttribute(g,a[n+1]).sub(M),q.fromBufferAttribute(g,a[n+2]).sub(M),I+=w.cross(q).length(),s[n/3]=I;const Z=new Float32Array(c*3),ee=new Float32Array(c*3),_=new Float32Array(c*4),j=new Float32Array(c*3),Y=new Float32Array(c*2),E=new Float32Array(c),X=new i.Vector3,y=new i.Vector3,t=new i.Vector3;let te=3051239713,r=0,A=0;const p=()=>(te=Math.imul(te,1664525)+1013904223>>>0)/4294967296;for(let n=0;n<c;n++){const G=(n+p())*I/c;for(;A+1<s.length&&s[A]<G;)A++;const l=a[3*A],P=a[3*A+1],z=a[3*A+2],U=Math.sqrt(p()),oe=p(),R=1-U,N=U*(1-oe),T=U*oe,H=(x,he)=>he.fromBufferAttribute(x,l).multiplyScalar(R).addScaledVector(w.fromBufferAttribute(x,P),N).addScaledVector(q.fromBufferAttribute(x,z),T);H(O,X);const k=X.x+.035,o=X.y,b=X.z,m=Math.abs(k),be=Math.max(.162,Q.height-Q.slope*b-Q.sideDrop*e(m,.04,.18)),ae=e(Math.abs(o-be),.03,.07),fe=1-e(b,.18,.42)*(1-e(m,.4,.54))*e(o,-.46,-.28)*(1-e(o,.16,.26)),re=e(m,.2,.44),D=e(o,.19,.34)*(1-e(o,.56,.71))*re,h=e(o,.715,.84)*e(m,.16,.28),v=d.getX(l)>.5?1:0,K=(1-e(o,-.4,.04))*Math.max(.65*re,e(-b,.1,.48)),ne=e(-b,-.02,.33),C=e(b,.11,.32)*(1-e(o,-.38,-.22))*(1-e(m,.3,.51)),pe=e(o,.64,.72)*(1-h),W=e(b,.3,.51)*e(o,.16,.23)*(1-e(o,.32,.39))*(1-e(m,.24,.4));let B=Math.max(.66*ne,.87*K,.95*D,h,v,.34*pe,.86*C);const ie=(1-e(o,-.86,-.73))*e(b,.12,.36);if(v||(B*=e(o,-.932,-.87)*ae*fe*(1-.84*ie)),b>.33&&o>.26&&o<.66){const x=Math.hypot((m-.145)/.128,(o-.568)/.11);B*=e(x,1,1.27)*e(m,.17,.26)}if(B=Math.max(B,.88*W*ae),B<=p())continue;H(g,M),H(L,y).normalize();const se=Math.sign(k)||1,$=Math.sin(11*k+5*o+7*b)*.085+Math.sin(19*o-8*b)*.045;if(t.set(se*(.15+.68*D)+$,-1,-.46-.27*ne),t.x=V(t.x,1.12*k+$,C),t.z=V(t.z,-.15,C),h>.01&&(t.x=V(t.x,se*.45,h),t.y=V(t.y,1,h),t.z=V(t.z,-.22,h)),v){const x=d.getX(P)>d.getX(l)?l:z;t.fromBufferAttribute(g,P).sub(w.fromBufferAttribute(g,x)).normalize()}t.x+=(p()-.5)*.075,t.z+=(p()-.5)*.08,t.addScaledVector(y,-t.dot(y)),t.lengthSq()<1e-4&&t.crossVectors(y,Math.abs(y.y)<.85?w.set(0,1,0):w.set(1,0,0)),t.normalize(),M.toArray(Z,r*3),y.toArray(ee,r*3),t.toArray(_,r*4);const J=p()**6,le=.85+.49*J+$,ce=h*e(o,.825,.925);_[r*4+3]=(.064+.046*D+.035*v+.026*K+.026*W+.029*C-.031*h)*le*(1-.6*ie)*(1-.62*ce),j[r*3]=(.012+.017*D+.014*v+.006*h+.008*K+.011*W+.007*C)*le*(1-.66*ce),j[r*3+1]=(.00155+.0011*p())*(1+.14*v-.18*J),j[r*3+2]=.79+.49*p()+.19*J,Y[r*2]=u.getX(l)*R+u.getX(P)*N+u.getX(z)*T,Y[r*2+1]=u.getY(l)*R+u.getY(P)*N+u.getY(z)*T,E[r]=v?d.getX(l)*R+d.getX(P)*N+d.getX(z)*T:-F.getX(l),v&&(_[r*4+3]*=1-.6*e(E[r],1.84,2)),r++}const S=new i.InstancedBufferGeometry,de=[0,.33,.72,1].flatMap(n=>[-1,n,0,1,n,0]);S.setAttribute("position",new i.Float32BufferAttribute(de,3)),S.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6]);for(const[n,G,l]of[["bladeRoot",Z,3],["normal",ee,3],["bladeFlow",_,4],["bladeShape",j,3],["uv",Y,2],["tailPart",E,1]])S.setAttribute(n,new i.InstancedBufferAttribute(G.slice(0,r*l),l));return S.instanceCount=r,S}function ue(f,c,g,L){const O=typeof matchMedia<"u"&&matchMedia("(pointer:coarse)").matches,u=ge(f,O?42e3:79e3),d=new i.MeshStandardMaterial({map:c,roughness:.98,transparent:!0,depthWrite:!1,side:i.DoubleSide,toneMapped:!1});d.forceSinglePass=!0;const F={value:new i.Vector2(1,1)};d.onBeforeCompile=s=>{Object.assign(s.uniforms,g,{groomViewport:F}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 bladeRoot;
      attribute float tailPart;
      attribute vec4 bladeFlow;
      attribute vec3 bladeShape;
      uniform vec2 groomViewport;
      varying float bladeAcross,bladeCoverage,bladeTone,bladePart;
      varying vec4 bladeChest;
      ${L}`).replace("#include <beginnormal_vertex>",`
        bladePart=tailPart;
        vec3 n=normalize(normal);
        vec3 tangent=bladeFlow.xyz;
        mat3 basis=mat3(modelViewMatrix);
        vec3 root=bladeRoot;
        bladeChest=root.y<1.12 && tailPart<.5 ? vec4(bellyCoat(root),exposedChest(root)) : vec4(0.);
        catPose(root,n,tangent,tailPart);
        root+=chestRise(bladeRoot);
        vec3 objectNormal=normalize(n);
        vec3 slope,coatOffset,brush;
        vec2 response=coatResponse(bladeRoot,root,objectNormal,basis,slope,coatOffset,brush);
        float pressure=response.x,brushed=response.y;
        // Bend across the growth direction without flipping strands against the grain.
        vec3 bend=1.75*brushed*brush-.10*slope;
        tangent+=bend-tangent*dot(bend,tangent);
        tangent-=objectNormal*dot(tangent,objectNormal);
        tangent/=max(length(tangent),.01);
        root+=coatOffset;
        float t=position.y;
        // The nap lies down without inflating the width or length of a hair.
        float flattened=pressure+(1.-pressure)*.68*brushed;
        float lift=bladeShape.x*(1.-.96*flattened);
        // Keep the roots planted while the free tips slide along the stroke.
        float reach=bladeFlow.w;
        root+=t*t*(.024*brushed*brush-.0022*slope);
        vec3 path=tangent*reach*t+n*(lift*t*(1.7-.7*t)-.0010);
        vec3 transformed=root+path;`).replace("#include <begin_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
        vec3 pathSlope=basis*(tangent*reach+n*(lift*(1.7-1.4*t)));
        vec2 across=vec2(-pathSlope.y,pathSlope.x)/max(.0001,length(pathSlope.xy));
        float pixelScale=.5*groomViewport.y*projectionMatrix[1][1];
        if(isPerspectiveMatrix(projectionMatrix))pixelScale/=max(.001,-mvPosition.z);
        float widthPx=bladeShape.y*(1.-.96*t)*pixelScale;
        float supportPx=max(.95,widthPx);
        mvPosition.xy+=across*position.x*supportPx/pixelScale;
        gl_Position=projectionMatrix*mvPosition;
        vec3 viewDir=isPerspectiveMatrix(projectionMatrix) ? normalize(-mvPosition.xyz) : vec3(0.,0.,1.);
        vec3 coatNormal=normalize(transformedNormal);
        float rim=1.-smoothstep(.13,.68,abs(dot(coatNormal,viewDir)));
        // A grazing fibre catches the window across its shaft and at the tip.
        float along=dot(normalize(pathSlope),vec3(-.35,.43,.832));
        float shine=max(0.,1.-along*along);
        shine*=shine;
        float windowLight=smoothstep(-.26,.78,dot(coatNormal,vec3(-.54,.67,.51)));
        bladeAcross=position.x;
        bladeCoverage=mix(.62,1.,rim)*(.80+.20*t)*widthPx/supportPx;
        bladeCoverage*=1.+min(1.,brushed+.14*length(slope));
        bladeTone=bladeShape.z*(.86+.24*t+.28*rim*t*t+.34*t*windowLight*shine*shine)*pileLight(slope,basis);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float bladeAcross,bladeCoverage,bladeTone,bladePart;
      varying vec4 bladeChest;`).replace("#include <map_fragment>",`
        vec4 coat=textureLod(map,vMapUv,1.5);
        if(bladePart>.5){
          float u=bladePart-1.;
          float pale=.5+.5*cos(33.*u+.8*sin(12.*u));
          coat.rgb=mix(vec3(.32,.086,.021),vec3(.71,.259,.075),pale);
        }else if(bladePart<0.)coat.rgb=mix(coat.rgb,vec3(.42,.156,.043),-bladePart);
        coat.rgb=mix(coat.rgb,bladeChest.rgb,bladeChest.a);
        diffuseColor.rgb*=coat.rgb*bladeTone;
        diffuseColor.a*=bladeCoverage*(1.-smoothstep(.36,1.,abs(bladeAcross)));`).replace("#include <normal_fragment_begin>",i.ShaderChunk.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <opaque_fragment>",`
        outgoingLight=mix(diffuseColor.rgb,outgoingLight,.25);
        #include <opaque_fragment>`)};const a=new i.Mesh(u,d);return a.name="Pipi groom",a.frustumCulled=!1,a.renderOrder=-1,a.onBeforeRender=s=>s.getDrawingBufferSize(F.value),a.raycast=()=>{},a}export{ue as createTabbyGroom,Q as strapLine};
