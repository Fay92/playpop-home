import{createStretch as Xe}from"./cat-stretch.js?v=cb2a0068d4db";import{createQuadruped as Ye}from"./quadruped.js?v=cb2a0068d4db";import{MathUtils as De,Vector2 as Je,Vector3 as vt,Vector4 as Mt}from"../../assets/vendor/three/three.module.min.js";import{createTailRig as Qe,tailShader as Ze}from"./tail-bind.js?v=cb2a0068d4db";import{clipDuration as Ut,createBellyRoll as _e,samplePose as xe}from"./belly-roll.js?v=cb2a0068d4db";const{clamp:G,lerp:l,smoothstep:k}=De,ye=["head","cheek","chin","ear","belly","tail","paw","body"],ts=[0,.18,.51,.78,1,1,1,1,1,1,1,.89,.69,.46,.15,0],es=[0,0,0,0,0,0,.34,1,1,1,.57,.03,0,0,0,0];function i(n,a,y,h,c){return k(n,a,y)*(1-k(n,h,c))}const st=2.44,O=1.31,I=O+1.5*st,me=1.55;function be(n,a){if(n<=.1||n>=I+a)return 0;const y=Math.max(0,n-O)*Math.PI*2/st;return i(n,.1,O,I-.57+a,I+a)*Math.cos(y)*(1-.59*k(n-a,O,I))}const ge=2.05,ke=.2,we=2.085,ve=2.48,Me=.36;function ze(n,a){return .88*n.x*(1-k(Math.abs(a),.08,.69))}function ss(n,a,y,h=1,c=0){const{x:s,y:f,z:H}=a,M=ze(a,c);return y.set(n.x+h**3*a.w,n.y+h*(-1.3*s-.52*f+H+.85*Math.abs(c)-.17*M),n.z+h*((1.04+.19*s)*s+.3*f+M))}function is(n,a){return .042-.218*n.x-.247*Math.abs(a)}function rs(n,a,y){const h=k(n.y+Me*n.z,we,ve),c=h*a.x,s=h*a.y,f=n.x,H=n.y-ge,M=n.z-ke,d=H*Math.cos(s)-M*Math.sin(s),z=h*(a.z??0),T=f*Math.cos(c)-d*Math.sin(c),u=H*Math.sin(s)+M*Math.cos(s);return y.set(T*Math.cos(z)+u*Math.sin(z),ge+f*Math.sin(c)+d*Math.cos(c),ke+u*Math.cos(z)-T*Math.sin(z)+.42*G(z,-.17,.17))}const hs=`
  uniform vec2 catEars;
  uniform mat4 catBones[5];
  uniform vec4 catMuscle,catRug;
  uniform vec3 catBladeR,catBladeL;
  uniform vec3 catGroom;
  uniform vec4 catRest;
  uniform float catRise,catRoll,catArch,catSpan,catPressure;
  uniform vec4 catPlay;
  ${Ze}
  mat2 catTurn(float angle){
    float c=cos(angle),s=sin(angle);
    return mat2(c,s,-s,c);
  }
  float neckWeight(vec3 p){
    return smoothstep(${we},${ve},p.y+${Me}*p.z);
  }
  // Expose the same coat at every height. Blend from the toes upward
  // before the moving pad uncovers the seated scan, then reverse on landing.
  float exposedChest(vec3 p){
    float right=max(catGroom.x,.22*catPlay.x);
    float left=max(0.,-.22*catPlay.x);
    float lift=mix(left,right,smoothstep(-.20,.18,p.x));
    float leg=1.-smoothstep(.19,.39,abs(abs(p.x)-.30));
    float low=leg*(1.-smoothstep(.21,.56,p.y));
    float reveal=smoothstep(.0,mix(.26,.08,low),lift);
    return max(reveal,smoothstep(.03,.46,abs(catRoll)))*smoothstep(.23,.52,p.z)*
      (1.-smoothstep(.56,.86,abs(p.x)))*(1.-smoothstep(.78,1.12,p.y));
  }
  // Both the scan and the individual hairs see the same exposed undercoat.
  vec3 bellyCoat(vec3 p){
    float side=smoothstep(.21,.75,abs(p.x)+.04*sin(13.*p.y));
    float shade=.53+.47*smoothstep(-.02,.44,p.y);
    shade=mix(shade,1.,smoothstep(.08,.68,abs(catRoll)));
    return mix(vec3(.77,.445,.212),vec3(.45,.152,.042),side)*shade;
  }
  float tuckedLeg(vec3 p){
    float x=abs(p.x)-.29-.14*smoothstep(.1,.76,p.y);
    float lift=p.x>0. ? max(catGroom.x,.22*catPlay.x) : -.22*catPlay.x;
    lift+=.32*abs(catRoll);
    // Keep the exposed coat edge moving at the speed of the wrist near
    // touchdown. A short smoothstep used to overtake the paw mid-descent.
    float reach=clamp(lift/.68,0.,1.);
    float bend=reach*(2.-reach);
    return (1.-smoothstep(.17,.31,abs(x)))*
      (1.-smoothstep(.03+.34*bend,.58+.27*bend,p.y))*smoothstep(.27,.53,p.z);
  }
  void catPose(inout vec3 p,inout vec3 n,inout vec3 dir,float tailPart){
    vec3 rest=p;
    // Round the flat patch where the cheek turns into the ruff.
    if(rest.y>1.72 && rest.y<2.89){
      float h=(rest.y-2.30)/.165;
      float cheek=smoothstep(.50,.76,abs(rest.x))*smoothstep(-.11,.31,rest.z)
        *(1.-smoothstep(.65,.92,rest.z))*.024*exp(-h*h);
      p.x+=sign(rest.x)*cheek;
      n.y+=abs(n.x)*2.*h*cheek/.165;
    }
    float weight=smoothstep(2.64,2.96,p.y)*smoothstep(.24,.43,abs(p.x));
    float angle=weight*(p.x<0. ? catEars.x : -catEars.y);
    if(abs(angle)>.0001){
      float c=cos(angle),s=sin(angle);
      mat2 rot=mat2(c,s,-s,c);
      vec2 root=vec2(sign(p.x)*.46,2.72);
      p.xy=root+rot*(p.xy-root);n.xy=rot*n.xy;dir.xy=rot*dir.xy;
    }
    if(rest.y<.85){
      float fold=tuckedLeg(rest)*(1.-.80*abs(catRoll));
      p.z-=max(0.,rest.z-.37)*.83*fold;
      p.y+=.095*smoothstep(.10,.38,rest.y)*fold;
    }
    if(rest.y<1.12 && tailPart<.5){
      float clear=exposedChest(rest);
      float height=smoothstep(-.18,1.08,rest.y);
      float chest=.61+.52*height-.54*rest.x*rest.x;
      chest+=.065*smoothstep(.18,.81,abs(catRoll))*(1.-height);
      // Round the underside into the rug instead of leaving a flat toe print.
      float edge=1.-smoothstep(0.,.36,rest.y);
      // Keep depth ordering where the front and underside of the seated
      // toes project onto the same patch of fur.
      p.z=mix(p.z,chest-.16*edge+.115*(rest.z-.88),clear);
      p.y=mix(p.y,rest.y,clear);
      // Roll the old toe tips under the belly as the pad leaves the rug.
      p.y+=.044*edge*clear*smoothstep(.36,.91,rest.z);
      n=normalize(mix(n,normalize(vec3(1.08*rest.x,-.61*(1.-height)-.70*edge,1.)),clear));
    }
    if(tailPart>.5)poseTail(p,n,dir,tailPart);
    else {
      float spine=clamp((rest.y-.10)/(1.99-.36*rest.z),0.,1.);
      float flank=4.*spine*(1.-spine);
      float curl=max(max(abs(catRoll),catRest.x*.27),catRise)*(1.-smoothstep(0.,.74,rest.y));
      if(curl>0.){
        // Round the haunch that was resting flat on the carpet and fold
        // the hind feet up toward the belly as the weight shifts sideways.
        float r2=dot(rest.xz,rest.xz);
        // Round the seat into the thigh on her side, retaining the
        // full cushion of the haunch as she rolls onto her back.
        float seat=max(0.,1.-rest.y/.42);
        float tuck=seat*seat*(1.-smoothstep(.43,.78,abs(catRoll)));
        p.y+=curl*(.48*r2-.065+.17*tuck);
        p.xz*=1.-(.12+.46*tuck)*curl;
        n=normalize(mix(n,normalize(vec3(rest.x,-.82,rest.z)),curl));
      }
      // Move the shoulders before the pelvis. The face and whiskers
      // retain the full shift, tapering to zero at the base of the spine.
      float k=1.-spine;
      mat4 skin=k*k*k*catBones[0]+3.*spine*k*k*catBones[1]
        +3.*spine*spine*k*catBones[2]+spine*spine*spine*catBones[3];
      float skull=neckWeight(rest);
      skin=skin*(1.-skull)+catBones[4]*skull;
      p=(skin*vec4(p,1.)).xyz;
      n=mat3(skin)*n;dir=mat3(skin)*dir;
      // Restore the volume lost at a loaded shoulder or folded thigh.
      vec2 tension=rest.x>0.?catMuscle.xz:catMuscle.yw;
      float fullness=dot(tension,vec2(3.*spine*spine*k,3.*spine*k*k))
        *smoothstep(.18,.65,abs(rest.x))*(1.-smoothstep(.58,.93,rest.z));
      p.x+=rest.x*fullness;
      // An oblique patch runs from the front of the shoulder up over
      // the ribs. The scan, groom, depth pass and touch pass all use it.
      vec3 blade=rest.x>0.?catBladeR:catBladeL;
      if(dot(blade,blade)>0. && rest.y<2.05){
        vec3 d=rest-vec3(sign(rest.x)*.81,1.36,.30);
        d.y+=.18*d.z;
        vec3 invR=vec3(1.91,1.86,1.13);
        vec3 q=d*invR;
        float w=max(0.,1.-dot(q,q));
        // Transform hair tangents by the local Jacobian and normals by
        // its inverse transpose, preserving the skin's lighting in a bend.
        vec3 grad=-4.*w*q*invR;
        grad.z+=.18*grad.y;
        p+=blade*w*w;
        dir+=blade*dot(grad,dir);
        n-=grad*dot(blade,n)/max(.35,1.+dot(blade,grad));
      }
      // As the shoulder blades move forward the ribs narrow. The skull
      // and tail base keep their dimensions throughout the stretch.
      float waist=.042-.218*catRest.x-.247*abs(catRoll);
      p.x+=rest.x*(waist*(1.-smoothstep(.55,1.,spine))+flank*catRest.z);
      // Hips stay round while the chest descends between the forelegs.
      p.y+=catArch*flank*(.76+.58*spine)*(1.-smoothstep(-.48,.54,rest.z));
      p.z+=flank*(.04*catRest.y-.24*catRest.x-.11*rest.z*abs(catRoll));
      // Round the back over the rib cage and let the underside sink into
      // the pile. Hold the sacrum in place as the shoulders slide forward.
      p.y-=.285*catSpan*flank*(1.-smoothstep(.53,.82,spine))*smoothstep(-.35,.61,rest.z);
      p.z-=.18*catSpan*flank*(1.-smoothstep(-.62,.32,rest.z));
      // Keep the soft lower belly hanging between the loaded hind legs
      // instead of pulling the whole seated underside up with the pelvis.
      p.y-=catRise*.66*(1.-smoothstep(.20,.57,spine))*(.32+.68*smoothstep(-.93,-.02,rest.z));
      if(catRise>0. && rest.y<1.95){
        // Blend the flat seated patch into a round underside above the rear paws.
        float z=p.z-.37*catRest.x-.40*catSpan-.34*catRest.y;
        float belly=.55*(1.-smoothstep(-1.06,.19,z))+.10*p.x*p.x;
        float diff=p.y+catRise-belly;
        float tuck=.5*(length(vec2(diff,.10))-diff)*(1.-smoothstep(.12,.22,diff));
        p.y+=tuck*(1.-smoothstep(.62,1.4,z))*smoothstep(.28,.66,catRise);
      }
      if(catRise>0.){
        float bow=smoothstep(.035,.635,catRise);
        // Let the lower edge of the bib ride over the loaded shoulders.
        float cloth=bow*smoothstep(.04,.82,rest.z)*smoothstep(.86,1.21,rest.y)
          *(1.-smoothstep(1.56,2.05,rest.y));
        float wing=rest.x*rest.x;
        // Turn the underside of the bib forward as the ribs tip down.
        float hem=rest.y-1.2;
        p.y=mix(p.y,.366+.56*hem+.20*wing-catRise,cloth);
        p.x=mix(p.x,rest.x*(1.25-.24*wing),cloth);
        float depth=1.99+.28*(rest.z-1.1)-.30*hem-.69*wing;
        p.z=mix(p.z,depth+.37*catRest.x+.40*catSpan+.34*catRest.y,cloth);
        float chest=bow*(1.-smoothstep(.69,1.37,rest.y))*smoothstep(-.57,.30,rest.z);
        p.y-=.12*chest;
        p.y-=.33*bow*smoothstep(.72,1.29,p.z)*(1.-smoothstep(1.06,1.30,rest.y));
        p.x+=rest.x*chest*.12;
      }
      // Follow the new incline along the back, leaving the muzzle untouched.
      float bend=flank*(.64*catRest.x+.29*catRest.y);
      n.yz=catTurn(bend)*n.yz;
      dir.yz=catTurn(bend)*dir.yz;
      // The rug supports a broad patch of soft tissue. Keep a rounded
      // transition from the compressed pile to the unloaded side.
      float gap=dot(catRug.xyz,p)+catRug.w;
      if(catPressure>0. && gap<catPressure){
        float edge=max(0.,gap+catPressure);
        p+=catRug.xyz*(edge*edge/(4.*catPressure)-gap);
        n=mix(n,-catRug.xyz,.62*(1.-smoothstep(-catPressure,catPressure,gap)));
      }
    }
  }`;function ps(n=Ye().skeleton){const a=new Mt(0,0,0,0),y=new Je,h=new vt,c=new Mt(0,0,0,0),s=new vt,f=new Mt(0,0,0,0),H=new vt,M=Qe(),d={tailBones:{value:M.bones},catFace:{value:a},catEars:{value:y},catPlay:{value:c},catHead:{value:h},catGroom:{value:s},catRest:{value:f},catShift:{value:new vt},catRise:{value:0},catRug:{value:new Mt(0,1,0,0)},catPressure:{value:0},catRoll:{value:0},catArch:{value:0},catSpan:{value:0}},z=Object.fromEntries(ye.map(t=>[t,0]));let T,u,K,zt=-1/0,W=-1/0,at=0,ot=!0,X=-1/0,Vt=1,Ot=0;const Re=_e(),Pe=Xe(n);let Wt=0,Xt=0,Rt=1,A=0,nt=0,Y=0,Yt=0,D=-1/0,C=null,ct=-1/0,$=0,J=-1/0,Dt=0,j=-1/0,lt=0,Q,Z=1,Jt=0,B=0,it=!1,L=-1/0,Pt=0,rt,F=-1/0,It=0,St=0;return{uniforms:d,placeTail:t=>M.update(c,t,d.catRoll.value,Jt,d.catSpan.value,Wt,Xt),update(t,R,Tt,o,m){(T===void 0||t-T>1)&&(at=0,ot=!0,W=X=-1/0,rt=Q=t+2.65,s.x>0&&(c.x=0,h.set(0,0,0)),F=-1/0,s.set(0,0,0),j=D=ct=J=-1/0,lt=0,C=null,$=0,u=t+2+Math.random()*2,K=t+4+Math.random()*2);const r=G(t-(T??t),0,.08);T=t;const ht=1-Math.exp(-r*5.4),{nap:Ie=0,gesture:Qt,trick:b,asleep:Se}=o.company??{},e=Re(m?null:b,t,r);Rt=e?0:Math.min(1,Rt+r/1.95);const p=Math.min(Ie,Rt),pt=!e&&(Se||p>.03),_=t-(b?.at??-1/0),ft=b?.kind==="knead"?i(_,0,.4,2.51,3.08):0,x=Pe(!m&&b?.kind==="stretch"?_:null,r);Wt=x?.tail??0,Xt=x?.sway??0;const dt=b?.kind==="nuzzle"?b.side*i(_,0,.54,.86,1.82):0,P=e?.roll??0;d.catRoll.value=P,Jt=e?.reverseTail??0;const At=!!(R||o.busy||o.landed||o.mouth||o.offer||o.hand||m||pt);Yt+=r*(2.04-.58*p);const Zt=m?0:Math.sin(Yt)*(.009+.011*p+.012*(x?.rise??0)),tt=x?.reach??0,Te=.52*(x?.dip??0),et=x?.rise??0;f.set(e?.down??Math.max(.855*p,Te),e?e.stretch:tt,Zt,e?.bend??0),ss(H,f,d.catShift.value,1,P),e?d.catShift.value.y+=e.chest:(d.catShift.value.y-=et+.085*tt,d.catShift.value.z+=.14*tt+.095*et),d.catRise.value=et,d.catSpan.value=ze(f,P),d.catArch.value=(e?.1*e.down*e.lower:.19*tt+.17*et)+.265*d.catSpan.value;const ut=!m&&(o.tension??0)<.25,_t=ut&&(R==="head"||R==="cheek"||R==="chin"||R==="body"&&o.touch?.region!=="rump");_t&&(t-j>1.92&&(Dt=t),j=t,Z=Tt||1),(At||!ut||s.x>0&&o.company&&b?.kind!=="wash")&&(Q=t+(ut&&(_t||o.offer||t-j<.5)?.62:2.65),s.x>0&&F===-1/0&&(F=t,It=s.x,St=s.y),rt=t+(t-j<.55?4.1:2.65));const w=o.company?b?.kind==="wash"?_:-1/0:t-rt,xt=w>=0&&w<Ut;if((e||x||w>=-.45&&w<Ut)&&(u=Math.max(u,t+.65)),xt&&(K=t+.34,W=X=-1/0),w>=Ut&&(rt=t+10),F!==-1/0){const g=t-F,ue=St>0?.1:0;s.y=St*(1-k(g,0,.1)),s.x=It*(1-k(g,ue,ue+.32+.37*It)),s.x===0&&(F=-1/0)}else s.x=xe(ts,w),s.y=i(w,.53,.66,.74,.88)+i(w,.9,1.02,1.12,1.28),s.z=i(w,.61,.76,.78,.92)+i(w,.95,1.12,1.17,1.3);(R||o.landed)&&(L=Math.max(L,t+.09),it=!0,u=Math.max(u,t+2.6)),(b||e)&&(Q=-1/0),At||b||e?(W=X=-1/0,K=Math.max(K,t+4)):t>=K&&t-zt>.35&&(ot?(W=t,u=Math.max(u,t+2.7)):(X=t,Vt=Math.random()<.5?-1:1,Ot=.003+Math.random()*.005,ut&&(Q=t,Z=Vt)),ot=!ot,K=t+4.8+Math.random()*2.5),x&&(u=Math.max(u,t+1.25)),t>=u&&(zt=t,u=t+3.1+Math.random()*4);for(const g of ye)z[g]=l(z[g],R===g?1:0,ht);const te=o.touch?.aim?.point.x;R&&Tt&&(A=l(A,Number.isFinite(te)?G(te/.32,-1,1):Math.sign(Tt),ht));const{head:E,cheek:N,chin:U,ear:Bt,belly:S,tail:Lt,paw:Et,body:qt}=z,Ae=G(o.tension??0,0,1),v=o.playCue,yt=t-(v?.at??-1/0),Gt=v?.kind==="paw"?i(yt,0,.27,.4,.86):0,Ht=v?.kind==="rump"?i(yt,0,.11,.42,.77):0,Be=v?.kind==="tuck"?i(yt,0,.22,.7,1.15):0,mt=v?.kind==="cheek"?i(yt,0,.19,.54,.89):0,q=m?.45:1,Kt=t-Q,Ct=e||b?0:Z*i(Kt,0,.32,1.03,1.8),ee=e||b?0:Z*i(Kt,.16,.79,1.12,2.12),Le=xt||b||e||pt?0:Z*i(Kt,.78,1.14,1.25,1.79);if(R!=="tail")C=null;else if(!C||o.hand&&Math.hypot(o.hand.x-C.x,o.hand.y-C.y)>.08){C=o.hand??{x:0,y:0};const g=t-D-$;g>=I+.21?m?ct=t:(D=t,$=0,J=-1/0):!m&&g>.3&&t-J>=me&&($+=st,J=t)}v?.kind==="rump"&&v.at-D>I+$+.21&&(ct=v.at);const bt=t-D,V=$-st*(1-k(t-J,0,me)),$t=g=>.32*q*i(g,0,.22,.25,.64),jt=t-ct,se=t-Dt,Ee=k(se,.1,1.26)*(1-k(t-j,.12,1.92));lt=Math.min(lt+r*1.1,Ee);const Ft=lt*(1-i(bt,0,.82,I+V,I+V+1.1)),ae=(se-1.18)*Math.PI*2/3.36,gt=1-Math.exp(-r*17),oe=ft?.67*ft*Math.sin(6.25*_)**3:0,qe=e?0:(oe||(Gt?Gt*v.side*q:.68*Le)||A*(.45*Et+.28*S)*q)*(1-p)*(1-k(tt,0,.18));s.x>0?c.x=s.x:c.x+=G((qe-c.x)*gt,-5.6*r,5.6*r);const Ge=be(bt,V)+$t(jt),He=be(bt-.21,V)+$t(jt-.075),Ke=i(bt,.12,O,O+st/2+V,I+V)+$t(jt)*.25,ne=o.company&&!m?(1-.74*p)*(.08+.18*qt+.13*S):0,ce=.12*(e?.shift??0);c.y=l(c.y,l(Ge,.75*Math.cos(ae),Ft)*(1-.91*p)+ne*Math.sin(t*1.33)+ce,gt),c.z=l(c.z,l(He,.78*Math.cos(ae-.42),Ft)*(1-.88*p)+ne*Math.sin(t*1.33-.56)+ce,gt),c.w=l(c.w,l(Ke,.55,Ft)*(1-.91*p),gt),!P&&!f.x&&!f.y&&M.update(c);const le=Qt==="hold"?.06*(E+U+N):0,Ce=Qt==="stroke"?Math.sin(t*5.4):0,$e=G(-A*(.07*E+.14*N+.042*U+.115*S+.075*Et+le)-.082*mt*(v?.side??0)-.095*ee-(o.offer?.052:0)-.15*dt+.038*oe,-.19,.19),Nt=k(s.x,.03,.93),ie=o.fingerLick??0,je=-.135*U-.03*N+.056*E-.023*Math.abs(ee)-.059*S+.054*Et+.085*(e?.bow??0)-.072*(e?.recover??0)+.14*Math.abs(e?.yaw??0)-.064*Math.abs(P)-.17*(e?.mew??0)+le*Math.sin(t*3)+(e?.16*f.y:x?.chin??0)+.05*ft+.04*Ce*(qt-U+E)-.08*Math.abs(dt)+(o.offer?.044:0)+.065*ie,Fe=(e?.tip??0)+.49*P-.2*(e?.shift??0)+.15*(e?.settle??0)+(e?.glance??0)-.36*(e?.yaw??0);if(h.x=l(h.x,l($e*q*(1-.68*p)+.112*p+Fe,.166+.048*s.y,Nt),1-Math.exp(-r*(e?16:8))),h.y=l(h.y,l(je*q*(1-.74*p)+.175*p,.195+.077*s.y-.024*s.z,Nt),1-Math.exp(-r*10)),h.z=l(h.z,(.14+.027*s.y)*Nt+.089*dt-.06*p+.16*(e?.shift??0)-.64*(e?.glance??0)-1.02*(e?.yaw??0),1-Math.exp(-r*(e?22:10))),(Be>.1||mt>.2||pt||ft>.15||Math.abs(dt)>.42)&&(L=Math.max(L,t+.08),it=!0),it||t<L){const g=B<1;B=Math.min(1,B+r/.13),B===1&&(g&&(L=Math.max(L,t+.16)),it=!1)}else B=Math.max(0,B-r/.24);s.x?xt&&(Pt=xe(es,w)):Pt=0;const re=(1-(1-Math.min(s.x/.94,1))**1.3)*Pt,kt=Math.max(k(B,0,1),re,e?.bliss??0,x?.eyes??0);a.x=a.y=kt;const Ne=i(t-W,0,.6,1.55,2.45);at=m?0:l(at,Ne,1-Math.exp(-r*(At?15:12)));const wt=at*(1-kt),Ue=i(t-X,0,.3,.86,1.36),Ve=.028*wt+.019*(xt?0:Ct)-.09*(e?.glance??0)-.012*P+A*(.032*Lt+.023*Bt+.01*N),Oe=.012*wt+Ot*Ue+.016*S+.005*U-.006*Lt-.018*Gt-(o.offer?.015:0);a.z=l(a.z,m?0:Ve,1-Math.exp(-r*9)),a.w=l(a.w,m?0:Oe,1-Math.exp(-r*9));const he=.07*Lt+.035*S+.04*Ae+.14*p-.09*f.y+.08*(e?.bow??0),pe=.2*Bt+.105*E+.14*p*(E+N+Bt),fe=v?.side??0;y.x=l(y.x,(he+.23*(x?.flick??0)+pe*(1-A)*.5-.1*mt*(1-fe)-.12*Ht+.045*Ct)*q,ht),y.y=l(y.y,(he-.06*(x?.flick??0)+pe*(1+A)*.5-.1*mt*(1+fe)-.1*Ht-.045*Ct)*q,ht);const de=.69*wt+kt*(.73+.2*re+.1*E+.17*N+.23*U+.06*qt);nt=l(nt,de,1-Math.exp(-r*(de>nt?4.7:3.7)));const We=G((o.mouth??0)*.79+.16*S+.56*f.y*(1-Math.abs(P))+1.24*(e?.mew??0)+.51*s.y+.37*ie,0,1)*(1-p);return Y=l(Y,We,1-Math.exp(-r*13)),Y<1e-4&&(Y=0),{blink:m||pt?0:Math.max(x?.blink??0,i(t-zt,0,.105,.135,.35)),squint:(a.x+a.y)*.5,breath:Zt,cheek:nt,mouth:Y,praise:wt,roll:P,turn:e,stretch:x,rise:et,surprise:(.4*S+.52*Ht+1.1*(e?.mew??0))*(1-.7*kt)}}}}export{hs as catPoseShader,ps as createCatMotion,rs as poseHeadPoint,ss as restPoint,ze as spineReach,is as waist};
