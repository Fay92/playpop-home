import*as e from"../../assets/vendor/three/three.module.min.js";import{createTabbyGroom as qe,strapLine as ie}from"./tabby-groom.js?v=ac0d892fdea8";import{bindTail as Ve}from"./tail-bind.js?v=ac0d892fdea8";import{addWhiskers as _e}from"./whiskers.js?v=ac0d892fdea8";import{createGroomingPaw as be,createHindPaw as ye,shoulderCoat as De}from"./grooming-paw.js?v=ac0d892fdea8";import{createQuadruped as je,spineWeights as we}from"./quadruped.js?v=ac0d892fdea8";import{createTabbyClasp as He}from"./tabby-clasp.js?v=ac0d892fdea8";import{catPoseShader as Pe,createCatMotion as Ie,waist as Ee}from"./cat-motion.js?v=ac0d892fdea8";import{avatarScale as D,faceSurfaceShader as We}from"./cat-surface.js?v=ac0d892fdea8";const st=new URL("./tabby-shortcoat.webp",import.meta.url).href,ke=.9521,Ye=.061,$e={back:1,chest:.88,belly:.8,ear:.23,paw:.28,tail:.38},it=x=>$e[x]??.64,Me=`max(.162,${ie.height}-${ie.slope}*p.z-${ie.sideDrop}*smoothstep(.04,.18,abs(p.x+.035)))`,Xe=`
  varying vec3 portraitPoint;
  uniform sampler2D faceMap, smileMap, fibreMap, praiseLips;
  uniform float blinkAmount, squintAmount, cheekAmount, voiceAmount, surpriseAmount, praiseAmount;
  uniform bool hasEyePortrait, hasPraiseLips;
  uniform vec4 catFace;

  // Hair parts at the spine and slopes down toward the flank.
  float hairAt(vec2 uv){
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    dx-=floor(dx+.5);dy-=floor(dy+.5);
    return textureGrad(fibreMap,uv,dx,dy).r-.502;
  }
  float coatGrain(vec3 p,vec3 tint){
    float orange=smoothstep(.035,.13,tint.r-tint.g);
    float axial=1.-smoothstep(.095,.23,p.y);
    float rearHead=(1.-smoothstep(-.03,.28,p.z))*(1.-smoothstep(.63,.76,p.y));
    float strap=smoothstep(.030,.065,abs(p.y-${Me}));
    float bib=smoothstep(.18,.42,p.z)*(1.-smoothstep(.39,.53,abs(p.x+.035)))
      *smoothstep(-.45,-.26,p.y)*(1.-smoothstep(.16,.25,p.y));
    float mask=orange*max(axial,.76*rearHead)*strap*(1.-bib)*smoothstep(-.95,-.90,p.y);
    float a=atan(p.x+.035,p.z),angle=a*.15915494,v=-p.y;
    vec2 uv=vec2(12.*angle-(.82*sin(a)+.38*sin(2.*a))*v+.06*sin(3.*a+4.*v),
                 4.15*v+.14*cos(2.*a));
    float strand=hairAt(uv);
    float fine=hairAt(uv*vec2(1.5,1.31)+vec2(.43,.24));
    float grain=.96*strand+.41*fine;
    // The centreline folds in between the planted forelegs. A cylindrical
    // projection crosses those folds and forms horizontal streaks on the toes.
    float front=smoothstep(.14,.45,p.z)*(1.-smoothstep(.36,.54,abs(p.x+.035)));
    vec2 chest=vec2((p.x+.035)*(3.25-.32*v),2.45*v);
    float chestDetail=mix(.10,.34,smoothstep(-.86,-.73,p.y))*hairAt(chest);
    // The whisker pads part towards the nape. Sample across that flow to
    // resolve the short hairs also visible in the profile photograph.
    float temple=smoothstep(.22,.37,abs(p.x+.035))*smoothstep(.24,.38,p.y)
      *(1.-smoothstep(.68,.80,p.y))*(1.-smoothstep(.37,.53,p.z));
    vec2 profile=vec2(3.6*(p.z-.72*p.y),3.4*(p.y+.72*p.z));
    return .85*mix(grain,chestDetail,front)*mask+.75*temple*orange*hairAt(profile);
  }

  vec2 portraitUV(vec2 p) {
    return (p + vec2(.00134,.00093)) / 2.14 + .5;
  }

  vec3 portrait(vec2 p) {
    return texture2D(faceMap,portraitUV(p)).rgb;
  }

  vec3 socketTone(vec3 colour, vec3 baseCoat, float radius, float closed) {
    // The portrait carries its own bright fill around the lids. Match that fur
    // to the cheek in linear light, retaining the green iris and its catchlight.
    float surround = 1.-smoothstep(1.35,2.12,radius);
    float fur = mix(smoothstep(.80,1.20,radius),1.,closed);
    float warm = smoothstep(-.012,.080,colour.r-colour.g);
    float highlight = smoothstep(.65,.88,min(colour.r,min(colour.g,colour.b)));
    // Outside the eye contour both portraits sample fur. Spare individual strands
    // that are already darker than the coat underneath, especially below the lid.
    float darker = dot(baseCoat-colour,vec3(.2126,.7152,.0722));
    float strand = smoothstep(1.22,1.48,radius)*smoothstep(.035,.14,darker);
    return colour*(1.-surround*warm*(1.-highlight)*(1.-.75*strand)*mix(.09,.26,fur));
  }

  vec3 eyelid(vec3 coat, vec2 p, float side, float wash) {
    float close = max(blinkAmount,side<0. ? catFace.x : catFace.y);
    vec2 centre=side<0. ? vec2(-.185,.576) : vec2(.107,.581);
    vec2 eye=p-centre;
    // Replace the whole socket with the registered close-up. The gaze warp
    // tapers inside the limbus, keeping the outer canthi and fur stationary.
    vec2 socketCentre=centre+vec2(side*.018,0.);
    float eyePatch=1.-smoothstep(.89,1.18,length((p-socketCentre)/vec2(.153,.112)));
    vec3 baseCoat=coat;
    if(hasEyePortrait && eyePatch>.001){
      float movable=1.-smoothstep(.52,1.10,length(eye/vec2(.087,.081)));
      vec2 samplePoint=p-movable*(catFace.zw+eye*surpriseAmount*.20);
      // Ease the upper rims down around the lifted gaze, as in the idle portrait.
      // Taper the warp into the fixed fur at the edges of each socket.
      float socket=1.-smoothstep(.76,1.20,length(eye/vec2(.126,.108)));
      samplePoint.y+=praiseAmount*socket*(eye.y*(side<0.?.29:.22)+.004);
      coat=mix(coat,portrait(samplePoint),eyePatch);
    }
    float radius=length((p-socketCentre)/vec2(.091,.084));
    coat=socketTone(coat,baseCoat,radius,0.);
    float distanceFromNose=(p.x+.035)*side;
    if (close < .002) return coat;
    // The sockets and the painted lids have different centres in the two portraits.
    // Track their corners as the margin sweeps over the stationary iris.
    float noseBorder = max(.028,mix(.087,.048,smoothstep(.500,.556,p.y))
      -.050*smoothstep(.28,.86,close));
    if (distanceFromNose<=noseBorder) return coat;
    float closedX = -.035 + side*.141;
    float centerX = mix(centre.x, closedX, close);
    float x = (p.x-centerX)/mix(.122,.116,close);
    float height = sqrt(max(0.,1.-x*x));
    float artX = closedX+x*.116;
    float seam = (side<0. ? .590 : .595)-.059*min(1.,x*x);
    float rest = .558+.012*clamp(x*side,-1.,1.);
    float top = mix(rest+height*(.087-.021*x*side),seam,close);
    // The lower lid joins the smile early. Both rims retain an arch as
    // the lids part, and the pupil stays behind that moving opening.
    float lowerTravel = close*(.85+.15*close+.45*wash*(1.-close));
    float bottom = mix(rest-height*.057,seam,lowerTravel);
    // Anchor the colour boundary to the socket while the lid moves inside it.
    vec2 socket = (p-vec2(socketCentre.x,.574))/vec2(.113,mix(.112,.097,smoothstep(.51,.60,p.y)));
    float coverage = 1.-smoothstep(.86,1.18,length(socket));
    coverage *= smoothstep(noseBorder,noseBorder+mix(.024,.048,close),distanceFromNose);
    coverage *= smoothstep(.423,.474,p.y);
    if (coverage < .001) return coat;

    // Reuse fine detail from the temples without copying their stripes.
    // Both the fine hairs and the underlying coat stay fixed as the lids slide.
    float grain=0.;
    float u=distanceFromNose-.145;
    float arc=.59-.055*min(1.,u*u/.0135);
    float furMask=smoothstep(.032,.085,distanceFromNose)*(1.-smoothstep(1.,1.72,radius));
    if(hasEyePortrait){
      vec2 hairUV=portraitUV(vec2(-.035+side*clamp(.319+.43*u,.266,.367),.590+.95*eye.y+.24*u));
      float tuft=texture2D(faceMap,hairUV).g;
      float mean=textureLod(faceMap,hairUV,2.).g;
      float strand=clamp((tuft-mean)/(.18+mean),-.28,.28);
      #ifdef PIPI_SHORTCOAT
      vec2 flow=vec2(eye.y+.32*u+1.14*u*u+.018*sin(13.*u+2.*eye.y),u-.34*eye.y);
      float nap=hairAt(6.7*flow+vec2(.24,.19)*side);
      grain=(.225*nap+.30*strand)*furMask;
      #else
      grain=.56*strand*furMask;
      #endif
    }
    float feather = max(.0020,1.25*fwidth(p.y));
    // A smiling squint rises at the centre while both corners stay low.
    float arch=wash*close*(1.-smoothstep(.10,.96,abs(x)));
    float lidY=p.y-.011*arch;
    float aperture = smoothstep(bottom-feather,bottom+feather,lidY)
       *(1.-smoothstep(top-feather,top+feather,lidY))*(1.-smoothstep(.98,1.,close));
    aperture *= 1.-smoothstep(mix(1.,.71,close),mix(1.14,.96,close),abs(x));
    // Close from the corners so a bright triangular sliver of iris
    // cannot outlast the centre of the crescent.
    aperture *= 1.-wash*smoothstep(.17,.80,close)*smoothstep(.26,.68,abs(x));
    coat*=1.-.69*wash*smoothstep(.54,.94,close)*aperture;
    float upper = smoothstep((top+bottom)*.5-feather,(top+bottom)*.5+feather,lidY);
    // Map each lid from its moving rim to stationary surrounding skin. The
    // lower lid samples only its own fur, even near the inner canthus.
    float lowerWeight=smoothstep(.479,max(.501,bottom),p.y);
    float upperWeight=1.-smoothstep(top,max(.676,top+.022),p.y);
    float lowerY=lidY+max(0.,seam-bottom-.014*(1.-close))*lowerWeight;
    float upperY=lidY-min(.082,top-seam)*upperWeight;
    vec2 skin = vec2(artX,mix(lowerY,upperY,upper));
    vec2 lidUv=(skin-vec2(-.48,.20))/vec2(.90,.56);
    vec3 lid=texture2D(smileMap,lidUv).rgb;
    // Keep the smile line distinct beneath the fine coat at close range.
    float edge=textureLod(smileMap,lidUv,2.).r;
    lid*=1.+.5*clamp(lid.r-edge,-.23,.15);
    // The smile portrait is warmer than the resting face. Match the fur in
    // linear light, preserving the dark lash and blending in the original brow.
    vec2 browUV=portraitUV(vec2(p.x,.677+.34*abs(p.y-.55)));
    vec3 brow=textureLod(faceMap,browUV,1.65).rgb;
    vec3 tint=vec3(.885*lid.r,.72*lid.g+.104*lid.r,.386*lid.b+.136*lid.g+.029*lid.r);
    float above=smoothstep(-.002,.063,p.y-arc);
    tint=mix(tint,brow,.20+.265*above);
    lid=socketTone(mix(lid,tint,smoothstep(.14,.82,lid.r)),baseCoat,radius,1.);
    // Feather the warm lower lid into the lighter fur above the whiskers.
    float under=1.-smoothstep(.442,.515,p.y);
    lid*=1.-.23*under*smoothstep(.085,.17,distanceFromNose);
    lid*=1.+grain*smoothstep(.085,.43,lid.r);
    float margin=1.-smoothstep(feather*.45,feather*2.2,abs(lidY-top));
    float sweep=smoothstep(.14,.36,close)*(1.-smoothstep(.76,.96,close));
    lid*=1.-.15*margin*sweep*height;
    return mix(coat,lid,coverage*(1.-aperture)*smoothstep(0.,.28,close));
  }

  vec3 muzzle(vec3 coat, vec2 p, float washSmile) {
    vec2 offset = p-vec2(-.038,.404);
    // The relaxed muzzle comes from the same smile portrait as the eyelids.
    // Fade at the nose and whisker roots, and part the lips with the voice below.
    float pads=1.-smoothstep(.50,1.,length((offset+vec2(0.,.015))/vec2(.207,.083)));
    float smile=smoothstep(.10,.94,cheekAmount)*pads*(1.-.67*voiceAmount);
    if(smile>.002){
      vec2 smilePoint=p;
      smilePoint.y-=praiseAmount*.012*smoothstep(.035,.125,abs(offset.x));
      vec3 relaxed=texture2D(smileMap,(smilePoint-vec2(-.48,.20))/vec2(.90,.56)).rgb;
      coat=mix(coat,relaxed,.76*smile);
    }
    float lipCurve=max(praiseAmount,.84*washSmile);
    if(hasPraiseLips && lipCurve>.001){
      // Feather the two lip corners from the selected portrait into the muzzle.
      vec2 uv=(p-vec2(-.215,.317))/vec2(.354,.141);
      if(all(greaterThan(uv,vec2(0.))) && all(lessThan(uv,vec2(1.)))){
        vec4 lips=texture2D(praiseLips,uv);
        coat=mix(coat,lips.rgb,lips.a*lipCurve*(1.-voiceAmount));
      }
    }
    float jaw = voiceAmount*(1.-.22*cheekAmount);
    float jawMask = 1.-smoothstep(.15,1.,length((offset+vec2(0.,.046))/vec2(.098,.089)));
    float lowerLip = smoothstep(-.001,.008,-offset.y);
    if (jawMask*jaw>.001) {
      vec2 lips=p+vec2(0.,.016*jaw*jawMask*lowerLip);
      vec3 lip=texture2D(smileMap,(lips-vec2(-.48,.20))/vec2(.90,.56)).rgb;
      coat=mix(coat,lip,jawMask*jaw);
      // A mew parts the lips where the two whisker pads meet.
      float halfWidth=.039*sqrt(jaw);
      float span=max(0.,1.-abs(offset.x)/max(.001,halfWidth));
      float rim=-.004-.005*(1.-span);
      float depth=.016*jaw*span;
      float gap=smoothstep(rim-depth-.0015,rim-depth+.0015,offset.y)
        *(1.-smoothstep(rim-.0015,rim+.0015,offset.y));
      coat=mix(coat,vec3(.16,.043,.035),gap*span*jaw);
      // An alert belly touch rounds the lower lip independently of a quick mew.
      vec2 open=(offset+vec2(0.,.007+.015*surpriseAmount))/vec2(.031,.030);
      float bowl=length(open),mouth=1.-smoothstep(.78,1.02,bowl);
      vec3 inner=mix(vec3(.095,.025,.022),vec3(.48,.16,.14),smoothstep(.04,.80,-open.y));
      coat=mix(coat,inner,mouth*surpriseAmount);

    }
    return coat;
  }
`,re=`
  uniform float chestBreath;
  ${Pe}
  uniform sampler2D palmSurface;
  uniform vec3 palmUV;
  uniform mat4 coatToHand;
  uniform float handLoad;
  uniform vec3 brushTravel;
  const float indentDepth=${Ye.toFixed(3)};
  // The window in the room stays on the upper left as the camera orbits.
  // Light the two slopes of a dent equally and oppositely, including the fibres.
  float pileLight(vec3 slope,mat3 basis){
    vec2 grade=indentDepth*(basis*slope).xy;
    return 1.+.54*dot(grade,vec2(-.67,.74))/sqrt(.035+dot(grade,grade));
  }

  // The portrait and fibre roots share this object space. Leave the bib weave,
  // eye sockets and nose in place as the longer coat around them is combed.
  float pileAt(vec3 point) {
    vec3 p=point/${D.toFixed(3)}-vec3(.035,${ke.toFixed(4)},0.);
    float x=abs(p.x+.035);
    float strap=1.-smoothstep(.025,.060,abs(p.y-${Me}));
    float bib=smoothstep(.18,.42,p.z)*(1.-smoothstep(.40,.54,x))*
      smoothstep(-.46,-.28,p.y)*(1.-smoothstep(.16,.26,p.y));
    float features=(1.-smoothstep(.18,.32,x))*smoothstep(.39,.50,p.z)*
      smoothstep(.27,.41,p.y)*(1.-smoothstep(.64,.70,p.y));
    return 1.-max(max(bib,strap),features);
  }

  // Weigh each sample against the palm-side depth, including the previous
  // part of the stroke. A finger crossing a fold cannot brush the far side.
  vec3 contactAt(vec3 local){
    vec2 uv=(local.xy+palmUV.xy)*palmUV.z;
    if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return vec3(0.);
    vec4 skin=texture2D(palmSurface,uv);
    if(skin.r<=0.)return vec3(0.);
    float gap=skin.a*.4-.1-local.z;
    float palm=1.-smoothstep(-.68,-.42,local.y);
    float contact=1.-smoothstep(.055,mix(.265,.36,palm),abs(gap));
    contact*=smoothstep(-1.10,-.88,local.y);
    return vec3(skin.r,(skin.gb*255.-128.)*.16)*contact;
  }

  vec3 chestRise(vec3 point){
    // Only the soft chest below the bib rises. The skin and its fur share this offset.
    vec3 chest=(point-vec3(0.,.86,1.015))/vec3(.36,.30,.24);
    return vec3(0.,.35,1.)*chestBreath*(1.-smoothstep(0.,1.,dot(chest,chest)));
  }

  // Keep masks on the resting coat, but sample the palm at the animated
  // surface before compression. The fragment pass interpolates this pose.
  vec2 coatResponse(vec3 point, vec3 posed, vec3 n, mat3 basis, out vec3 slope, out vec3 offset, out vec3 comb) {
    slope=vec3(0.); offset=vec3(0.); comb=vec3(0.);
    if(handLoad<=0.)return vec2(0.);
    vec3 local=(coatToHand*vec4(posed,1.)).xyz;
    vec3 pad=contactAt(local);
    // Only the tips of the pile linger behind a moving finger. Integrate a
    // short sweep, tapering continuously to zero when the hand stops.
    float speed=smoothstep(.0,.058,length(brushTravel.xy));
    vec3 sweep=vec3(0.);
    if(speed>.001)sweep=.58*contactAt(local+.48*brushTravel)+.42*contactAt(local+brushTravel);
    if(pad.x+sweep.x<=0.)return vec2(0.);
    float pile=pileAt(point);
    float load=handLoad*mix(.14,1.,pile);
    float pressure=load*pad.x;
    float nap=handLoad*pile*speed*min(1.,1.65*sweep.x);
    vec2 grade=pad.yz*load*.39+sweep.yz*(.19*handLoad*pile*speed*(1.-pad.x));
    slope=transpose(basis)*vec3(grade,0.);
    comb=transpose(basis)*vec3(brushTravel.xy/max(.018,length(brushTravel.xy)),0.);
    comb-=n*dot(n,comb);
    pressure+=(1.-pressure)*.32*nap;
    // The orthographic camera and the rigid hand share a depth axis. Compress
    // along it so the roots keep their projected spacing, including on the flanks.
    vec3 towardEye=transpose(basis)*vec3(0.,0.,1.);
    float facing=dot(n,towardEye);
    float exposed=smoothstep(.10,.45,facing);
    float yieldDepth=exposed/max(.66,facing);
    offset-=towardEye*indentDepth*yieldDepth*pressure;
    slope=(slope-n*dot(n,slope))*exposed;
    return vec2(pressure*exposed,nap*exposed);
  }
`;function Ge(x,p){const S=new e.MeshPhysicalMaterial({map:x,roughness:.94,sheen:.12,sheenRoughness:.93,sheenColor:15651241,side:e.DoubleSide,toneMapped:!1});return p.fibreMap.value&&(S.defines.PIPI_SHORTCOAT=1),S.addEventListener("dispose",()=>{const l=new Set([p.faceMap.value,p.smileMap.value,p.fibreMap.value,p.praiseLips.value]);for(const r of l)r&&r!==x&&r.dispose()}),S.onBeforeCompile=l=>{Object.assign(l.uniforms,p),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 photoPosition;
        attribute float tailPart,lining;
        varying float onTail,insideFold;
        varying vec3 portraitPoint;
        varying vec3 restingPoint;
        varying vec3 undisturbedNormal;
        varying vec3 posedPoint,posedNormal;
        ${We}
        ${re}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float lid=lidAt(photoPosition);
        // Ease the fixed eye sockets into the surrounding cheek as the lids close.
        vec3 cheekNormal = normalize(vec3((photoPosition.x+.034)*1.47,(photoPosition.y-.47)*.64,1.));
        objectNormal = mix(objectNormal,cheekNormal,lid*.87);

        mat3 viewBasis = mat3(modelViewMatrix);
        vec3 slope,coatOffset,comb;
        onTail=tailPart;
        insideFold=lining;
        undisturbedNormal=normalize(objectNormal);
        posedPoint=position+faceOffset(photoPosition,lid);
        vec3 poseTangent=vec3(0.);
        catPose(posedPoint,objectNormal,poseTangent,tailPart);
        posedPoint+=chestRise(position);
        posedNormal=normalize(objectNormal);
        coatResponse(position,posedPoint,posedNormal,viewBasis,slope,coatOffset,comb);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        portraitPoint=photoPosition;
        restingPoint=position;
        transformed=posedPoint+coatOffset;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        ${Xe}
        ${re}
        ${De}
        uniform vec4 rightRoot,leftRoot;
        uniform vec4 rightEnd,leftEnd;
        uniform float rightRest,leftRest;
        uniform mat4 modelViewMatrix;
        varying float onTail,insideFold;
        varying vec3 undisturbedNormal,restingPoint,posedPoint,posedNormal;`).replace("#include <opaque_fragment>",`
        // The iris already carries the window catchlight from the reference.
        float opened=1.-max(blinkAmount,portraitPoint.x<-.035 ? catFace.x : catFace.y);
        vec2 iris=(portraitPoint.xy-vec2(portraitPoint.x<-.035?-.185:.107,.577)-catFace.zw)/vec2(.074,.070);
        float pupil=(1.-smoothstep(.62,1.22,length(iris)))*opened*smoothstep(.45,.55,portraitPoint.z);
        outgoingLight=mix(diffuseColor.rgb,outgoingLight,(onTail>.5?.61:.25)*(1.-.93*pupil));
        #ifdef PIPI_SHORTCOAT
        if(restingPoint.y<1.86 && onTail<.5){
          bool right=restingPoint.x>0.;
          vec4 root=right?rightRoot:leftRoot;
          root.w*=1.-smoothstep(.48,.68,diffuseColor.g/max(.001,diffuseColor.r));
          outgoingLight=shoulderFur(outgoingLight,posedPoint,root,right?rightEnd:leftEnd,right?rightRest:leftRest,fibreMap);
        }
        #endif
        #include <opaque_fragment>`).replace("#include <color_fragment>",`#include <color_fragment>
        if(onTail<.5 && restingPoint.y<.51 && abs(catRoll)>.001){
          vec2 uv=restingPoint.xz;
          float inner=smoothstep(-.44,.45,uv.y)*(1.-smoothstep(.13,.72,abs(uv.x)));
          float tabby=.5+.5*sin(22.*uv.y+5.*abs(uv.x)+sin(9.*uv.x));
          vec3 coat=mix(vec3(.41,.13,.033)*(.84+.31*tabby),vec3(.81,.52,.28),inner);
          #ifdef PIPI_SHORTCOAT
          coat*=1.+hairAt(uv*2.+.20*sin(uv.yx*3.))*.48;
          #endif
          float amount=(1.-smoothstep(.26,.51,restingPoint.y))*smoothstep(0.,.32,abs(catRoll));
          diffuseColor.rgb=mix(diffuseColor.rgb,coat,amount);
        }
        float forward = smoothstep(.38,.53,portraitPoint.z);
        if (forward > .001) {
          vec2 p = portraitPoint.xy;
          vec3 base=diffuseColor.rgb;
          if(hasEyePortrait){
            // Compensate the depth of the nose for the close-up's slightly elevated view.
            float side=abs(p.x+.035);
            float faceWeight=(1.-smoothstep(.30,.45,side))*smoothstep(.17,.28,p.y)
              *(1.-smoothstep(.74,.84,p.y))*smoothstep(.33,.54,portraitPoint.z);
            vec2 registered=p-vec2(0.,.123*(portraitPoint.z-.605));
            // Raise the resting lip line into the smile before the animated mouth takes over.
            float lip=1.-smoothstep(.62,1.06,length((p-vec2(-.038,.387))/vec2(.25,.13)));
            registered.y-=.019*cheekAmount*lip;
            faceWeight*=1.-lip*smoothstep(.04,.40,max(cheekAmount,voiceAmount));
            base=mix(base,portrait(registered),faceWeight);
          }
          float wash=smoothstep(0.,.32,catGroom.x);
          vec3 coat = eyelid(base,p,-1.,wash);
          coat = eyelid(coat,p,1.,wash);
          coat = muzzle(coat,p,wash*squintAmount*(1.-catGroom.y));
          diffuseColor.rgb = mix(diffuseColor.rgb,coat,forward);
        }
        // Register the ear bowls in the portrait plane. Across the brow,
        // follow the arc in depth so the markings turn over the skull.
        if(hasEyePortrait && portraitPoint.y>.635){
          vec3 q=portraitPoint;
          float brow=smoothstep(.641,.740,q.y)*smoothstep(.30,.45,q.z)
            *(1.-smoothstep(.156,.284,abs(q.x+.035)));
          vec2 upper=vec2(277.46,989.76)+313.33*vec2(restingPoint.x,-dot(restingPoint.yz,vec2(.99255,-.12187)));
          float across=(q.x+.035)*(1.+1.05*(q.z-.49));
          vec2 arch=vec2(273.+520.*across,126.+149.*(q.z-.486)-180.*(q.y-.759));
          #ifdef PIPI_SHORTCOAT
          float fibre=hairAt(vec2(6.2*across,3.7*(q.z-.7*q.y)));
          arch.x+=3.5*fibre;
          #endif
          upper=mix(upper,arch,brow);
          if(all(greaterThan(upper,vec2(1.))) && all(lessThan(upper,vec2(533.,197.)))){
            vec4 crest=texture2D(faceMap,vec2(upper.x,230.-upper.y)/768.);
            float front=dot(normalize(undisturbedNormal),vec3(0.,.12187,.99255));
            float weight=smoothstep(.05,.50,front)*smoothstep(.18,.44,restingPoint.z)
              *smoothstep(1.,12.,min(upper.x,534.-upper.x));
            weight=max(weight,brow)*(1.-smoothstep(172.,195.,upper.y))*smoothstep(.635,.685,q.y);
            diffuseColor.rgb=mix(diffuseColor.rgb,crest.rgb,.90*weight*crest.a);
            #ifdef PIPI_SHORTCOAT
            diffuseColor.rgb*=1.+.20*brow*fibre;
            #endif
          }
        }
        vec3 restingNormal=normalize(undisturbedNormal);
        // Keep markings and coat grain fixed to the spine, including the
        // underside that becomes visible when it swings behind the cat.
        float grain=0.;
        #ifdef PIPI_SHORTCOAT
        vec2 swirl=restingPoint.zy+vec2(.3,-.44)*restingPoint.x;
        grain=.105*hairAt(.68*swirl)+.13*hairAt(1.43*swirl+.3);
        #endif
        if(onTail>.5){
          float u=onTail-1.;
          float ring=u+.024*restingNormal.y+.015*restingNormal.z+.009*sin(24.*u+4.*restingNormal.y)+.08*grain;
          float pale=.5+.5*cos(33.*ring+.8*sin(12.*ring));
          vec3 ginger=mix(vec3(.30,.081,.016),vec3(.674,.252,.052),pale);
          ginger=mix(ginger,vec3(.58,.202,.036),smoothstep(.87,.99,u));
          float shade=(.87+.35*restingNormal.y)*(1.-.35*(1.-smoothstep(.1,.33,u)));
          diffuseColor.rgb=ginger*shade*(1.+1.8*grain);
        }else if(insideFold>0.){
          float flank=smoothstep(-.8,.4,restingPoint.z);
          float stripe=restingPoint.y+.22*restingPoint.z+.11*restingPoint.x+.07*sin(4.1*restingPoint.z)+.11*grain;
          float pale=.5+.5*sin(23.*stripe);
          vec3 haunch=mix(vec3(.32,.098,.022),vec3(.61,.250,.07),flank);
          haunch*=.62+.38*smoothstep(.06,.43,restingPoint.y);
          haunch*=.91+.17*pale+1.52*grain;
          diffuseColor.rgb=mix(diffuseColor.rgb,haunch,insideFold);
        }
        if(restingPoint.y<.85){
          float fold=tuckedLeg(restingPoint);
          vec3 chest=mix(vec3(.69,.40,.18),vec3(.37,.126,.033),smoothstep(.04,.50,abs(restingPoint.x)));
          diffuseColor.rgb=mix(diffuseColor.rgb,chest*(.59+.4*restingPoint.y+grain),fold*(1.-smoothstep(.08,.74,abs(catRoll))));
        }
        if(restingPoint.y<1.12 && onTail<.5){
          float clear=exposedChest(restingPoint);
          diffuseColor.rgb=mix(diffuseColor.rgb,bellyCoat(restingPoint)*(1.+grain),clear);
        }
        vec3 pressSlope,unusedOffset,comb;
        mat3 viewBasis=mat3(modelViewMatrix);
        vec2 touch=coatResponse(restingPoint,posedPoint,normalize(posedNormal),viewBasis,pressSlope,unusedOffset,comb);
        #ifdef PIPI_SHORTCOAT
        // Bend only the fine hair layer. The tabby markings and the face
        // stay fixed on the scan as a lock parts and springs back.
        vec3 brushed=portraitPoint+.0016*pressSlope-.018*touch.y*comb;
        float fibre=coatGrain(brushed,diffuseColor.rgb);
        if(onTail>.5){
          vec2 flow=vec2(2.8*(restingNormal.y+.5*restingNormal.z),4.*onTail);
          fibre=1.2*hairAt(flow)+.55*hairAt(flow*1.53+.23);
        }
        diffuseColor.rgb*=1.+.70*fibre;
        diffuseColor.rgb+=vec3(.033,.021,.009)*max(0.,fibre);
        vec2 strands=(viewBasis*(restingPoint-.019*touch.y*comb)).xy;
        strands.x+=.075*sin(4.*strands.y+strands.x*2.);
        strands*=vec2(1.75,.97);
        float tips=hairAt(strands);
        float parted=min(1.,.18*length(pressSlope)+1.45*touch.y);
        diffuseColor.rgb*=1.+parted*(1.05*tips+.045);
        #endif
        // Resolve the light across each fingertip per pixel. The scan's triangles
        // may span several fur clumps and cannot interpolate such a narrow crease.
        vec3 tilt=-indentDepth*pressSlope;
        tilt/=1.+.65*length(tilt);
        // Brushed tips catch the window briefly as the hand uncovers them.
        float sheen=dot((viewBasis*comb).xy,vec2(.67,-.74));
        diffuseColor.rgb*=pileLight(pressSlope,viewBasis)*(1.+.23*touch.y*sheen);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(normal-viewBasis*tilt);`)},S}function rt(x,p=x.material.map,S=p,l=null){const r=x.geometry,B=r.getAttribute("position").clone(),j=r.getAttribute("_portrait_offset");if(j){for(let t=0;t<B.count;t++)B.setXYZ(t,B.getX(t)+j.getX(t),B.getY(t)+j.getY(t),B.getZ(t)+j.getZ(t));r.deleteAttribute("_portrait_offset")}r.setAttribute("photoPosition",B),r.translate(.035,ke,0),r.scale(D,D,D);const H=x.material.map;H.anisotropy=4,l&&(l.wrapS=l.wrapT=e.RepeatWrapping,l.anisotropy=4),p.colorSpace=S.colorSpace=e.SRGBColorSpace,x.material.dispose();const c=je(),w=Ie(c.skeleton);w.uniforms.catBones={value:c.palette},w.uniforms.catMuscle={value:c.muscle},w.uniforms.catBladeR={value:null},w.uniforms.catBladeL={value:null};const o={...w.uniforms,faceMap:{value:p},smileMap:{value:S},hasEyePortrait:{value:p!==H},fibreMap:{value:l},blinkAmount:{value:0},squintAmount:{value:0},cheekAmount:{value:0},voiceAmount:{value:0},surpriseAmount:{value:0},praiseAmount:{value:0},praiseLips:{value:null},hasPraiseLips:{value:!1},chestBreath:{value:0},palmSurface:{value:null},palmUV:{value:null},coatToHand:{value:new e.Matrix4},handLoad:{value:0},brushTravel:{value:new e.Vector3}},a=new e.Mesh(r,Ge(H,o));a.castShadow=!0,a.customDepthMaterial=new e.MeshDepthMaterial({depthPacking:e.RGBADepthPacking}),a.customDepthMaterial.onBeforeCompile=t=>{Object.assign(t.uniforms,w.uniforms),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float tailPart;
`+Pe).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 pn=normal, pt=vec3(0.); catPose(transformed,pn,pt,tailPart);`)},Ve(r);const G=[],Z=[],P=r.attributes.position,f=new e.Vector3,K=new e.Matrix4,Q=new e.Vector3,I=new e.Vector3;for(let t=0;t<P.count;t+=19){if(r.attributes.tailPart.getX(t))continue;if(P.getY(t)>2.08){P.getY(t)+.36*P.getZ(t)>2.4&&Z.push(new e.Vector3().fromBufferAttribute(P,t));continue}const b=P.getX(t),R=P.getY(t),h=P.getZ(t),n=e.MathUtils.clamp((R-.1)/(1.99-.36*h),0,1),T=4*n*(1-n);G.push({x:b,y:R,z:h,weights:we(n,new e.Vector4),bulge:e.MathUtils.smoothstep(Math.abs(b),.18,.65)*(1-e.MathUtils.smoothstep(h,.58,.93)),flank:T,ribs:1-e.MathUtils.smoothstep(n,.55,1),round:1-e.MathUtils.smoothstep(R,0,.74),seat:Math.max(0,1-R/.42)**2,belly:.66*(1-e.MathUtils.smoothstep(n,.2,.57))*(.32+.68*e.MathUtils.smoothstep(h,-.93,-.02)),underside:.285*T*(1-e.MathUtils.smoothstep(n,.53,.82))*e.MathUtils.smoothstep(h,-.35,.61),haunch:.18*T*(1-e.MathUtils.smoothstep(h,-.62,.32)),arch:T*(.76+.58*n)*(1-e.MathUtils.smoothstep(h,-.48,.54))})}a.add(qe(r,H,o,re)),a.add(_e(a,o));const k=be(l,p,1,c.front[0]),M=be(l,p,-1,c.front[1]);o.catBladeR.value=k.blade,o.catBladeL.value=M.blade,a.add(k.mesh,M.mesh),Object.assign(o,{rightRoot:{value:k.root},leftRoot:{value:M.root},rightEnd:{value:k.seam},leftEnd:{value:M.seam},rightRest:k.rest,leftRest:M.rest});const E=[ye(k,1,c.hind[0]),ye(M,-1,c.hind[1])];a.add(...E.map(t=>t.mesh));const d=He(D,r);a.add(d);const A=d.position.clone(),N=e.MathUtils.clamp((A.y-.1)/(1.99-.36*A.z),0,1),Ae=we(N,new e.Vector4),q=4*N*(1-N),z=new e.Vector3,F=new e.Matrix4;let ne,W=!1,le=0;function ze(t,b,R,h){const n=e.MathUtils.clamp(t-(ne??t-.016),.001,.08);ne=t;const{coatToHand:T,palmSurface:u,handLoad:v,brushTravel:J}=o;u.value=b.imprint.map,o.palmUV.value=b.imprint.uv;const i=Math.max(...R),s=J.value;if(s.multiplyScalar(Math.exp(-n*(h?24:8))),i>0){b.model.updateWorldMatrix(!0,!1),z.setFromMatrixPosition(b.model.matrixWorld).applyMatrix4(F);const C=F.elements[14];F.copy(b.model.matrixWorld).invert();const g=F.elements[14];W?z.x*z.x+z.y*z.y>1e-9&&(z.z=e.MathUtils.clamp(le-g,-.02,.02),s.add(z).clampLength(0,h?.035:.082)):z.lengthSq()>.36&&(v.value=0,s.set(0,0,0)),le=g,W&&(F.elements[14]=e.MathUtils.lerp(C,g,1-Math.exp(-24*n))),T.value.multiplyMatrices(F,a.matrixWorld)}W=i>0,v.value+=(i-v.value)*(1-Math.exp(-(h?28:W?19:5.7)*n)),v.value<.003&&(v.value=0)}return{model:a,rig:c,hull:G,motionUniforms:o,rigidContact:d.children,groom:ze,paw:k,otherPaw:M,hindPaws:E,cheeks:Z,pose(t,b,R,h,n={}){const T=n.petZone??null,u=w.update(t,T,n.petSide,n,h),v=o.catGroom.value,J=v.x||.22*Math.max(0,o.catPlay.value.x),i=o.catRest.value,{turn:s,roll:C,stretch:g,rise:O}=u,U=Math.abs(C),ce=Ee(i,C),L=o.catSpan.value,Te=o.catShift.value;if(c.pose(Te,o.catHead.value,s,O,g?.bib),C||a.rotation.z||i.x||i.y||a.position.z){const V=Math.sin(Math.PI*U),ee=s?.yaw??0;a.rotation.set(-.62*U+.22*V+.05*(s?.settle??0),ee+.18*Math.sign(C)*V,-1.75*C);const Se=e.MathUtils.lerp(.66,1.5,e.MathUtils.smoothstep(U,0,.9));a.position.set(0,-Se,0).applyQuaternion(a.quaternion),a.position.x+=(s?.balance??0)-.72*Math.sin(ee),a.position.z+=(s?.rock??0)-.37*i.x-.4*L+.72*(1-Math.cos(ee)),g&&(a.position.z-=.34*g.reach);const te=K.makeRotationFromQuaternion(a.quaternion).elements;f.set(te[1],te[5],te[9]);let oe=1/0;const Re=1-e.MathUtils.smoothstep(U,.43,.78);for(const m of G){const{x:y,y:se,z:$,weights:_,bulge:Le,flank:he,ribs:Be,round:Ne,arch:Fe}=m,me=Math.max(U,i.x*.27,O)*Ne,fe=m.seat*Re,de=1-(.12+.46*fe)*me;Q.set(y*de,se+me*(.48*(y*y+$*$)-.065+.17*fe),$*de),c.skin(Q,_,I);const X=c.muscle,Oe=y>0?X.x*_.z+X.z*_.y:X.y*_.z+X.w*_.y,ue=I.x+y*(ce*Be+he*i.z+Le*Oe),ve=I.y+o.catArch.value*Fe-L*m.underside-O*m.belly,ge=I.z+he*(.04*i.y-.24*i.x-.11*$*U)-L*m.haunch,xe=f.x*ue+f.y*ve+f.z*ge;m.px=ue,m.py=ve,m.pz=ge,m.height=xe,oe=Math.min(oe,xe)}const ae=s?e.MathUtils.smoothstep(s.lower,.04,.87):.46*i.x,Ue=ae*(.16+.075*Math.abs(s?.shift??0));if(a.position.y=g?O:-Ue-oe,o.catRug.value.set(f.x,f.y,f.z,a.position.y),o.catPressure.value=.09*ae,ae){let m=1/0;for(const se of Z)m=Math.min(m,Q.copy(se).applyMatrix4(c.transforms[4]).dot(f));const y=m+a.position.y;y<.04&&c.supportHead(f,(.04-y)**2/(.08+Math.max(0,-y)))}a.updateMatrix(),w.placeTail(a.matrix),(s||i.x||i.y)&&K.copy(a.matrix).invert()}const pe=Math.max(i.x,i.y),Y=C||i.x||i.y?K:null,Ce=.22*Math.max(0,-o.catPlay.value.x);if(k.pose(J+(s?.right.lift??0),v.y,v.z,s?.right.plant??pe,s?.right,Y,L,g),M.pose(Ce+(s?.left.lift??0),0,0,s?.left.plant??pe,s?.left,Y,L,g),E[0].pose(s?.right,Y,O),E[1].pose(s?.left,Y,O),c.skeleton.update(),c.skin(A,Ae,d.position),d.position.y+=o.catArch.value*q*(.76+.58*N)*(1-e.MathUtils.smoothstep(A.z,-.48,.54)),d.position.x+=A.x*(ce*(1-e.MathUtils.smoothstep(N,.55,1))+q*i.z),d.position.z+=q*(.04*i.y-.24*i.x-.11*A.z*U),d.position.y-=.285*L*q*(1-e.MathUtils.smoothstep(N,.53,.82))*e.MathUtils.smoothstep(A.z,-.35,.61),d.position.z-=.18*L*q*(1-e.MathUtils.smoothstep(A.z,-.62,.32)),s){const V=f.dot(d.position)+a.position.y;V<.09&&d.position.addScaledVector(f,.09-V)}return o.blinkAmount.value=Math.max(n.blink??0,u.blink),o.squintAmount.value=u.squint,o.cheekAmount.value=u.cheek,o.praiseAmount.value=u.praise,u.praise<.001&&!v.x&&(o.hasPraiseLips.value=!!o.praiseLips.value),o.voiceAmount.value=u.mouth,o.surpriseAmount.value=u.surprise,o.chestBreath.value=u.breath,s?.lower??0}}}export{Ye as coatIndent,it as coatSoftness,rt as createPipiAvatar,st as shortcoatURL};
