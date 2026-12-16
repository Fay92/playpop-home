var ym=Object.defineProperty;var Mm=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var Sm=(r,e)=>{for(var t in e)ym(r,t,{get:e[t],enumerable:!0})};var em={};Sm(em,{gunzipSync:()=>Z0});function Z0(r,e){var t=q0(r);return t+8>r.length&&yn(6,"invalid gzip data"),X0(r.subarray(t,-8),{i:2},e&&e.out||new Kt(Y0(r)),e&&e.dictionary)}var Kt,ts,F0,qp,Yp,O0,Zp,Kp,Jp,B0,$p,z0,$1,Rh,ri,Ze,ua,da,Ze,Ze,Ze,Ze,Qp,Ze,k0,H0,Eh,xn,Ah,G0,V0,W0,yn,X0,j0,q0,Y0,K0,J0,tm=Mm(()=>{Kt=Uint8Array,ts=Uint16Array,F0=Int32Array,qp=new Kt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yp=new Kt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),O0=new Kt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zp=function(r,e){for(var t=new ts(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new F0(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Kp=Zp(qp,2),Jp=Kp.b,B0=Kp.r;Jp[28]=258,B0[258]=28;$p=Zp(Yp,0),z0=$p.b,$1=$p.r,Rh=new ts(32768);for(Ze=0;Ze<32768;++Ze)ri=(Ze&43690)>>1|(Ze&21845)<<1,ri=(ri&52428)>>2|(ri&13107)<<2,ri=(ri&61680)>>4|(ri&3855)<<4,Rh[Ze]=((ri&65280)>>8|(ri&255)<<8)>>1;ua=(function(r,e,t){for(var n=r.length,i=0,s=new ts(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new ts(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(t){o=new ts(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var l=i<<4|r[i],h=e-r[i],u=a[r[i]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Rh[u]>>c]=l}else for(o=new ts(n),i=0;i<n;++i)r[i]&&(o[i]=Rh[a[r[i]-1]++]>>15-r[i]);return o}),da=new Kt(288);for(Ze=0;Ze<144;++Ze)da[Ze]=8;for(Ze=144;Ze<256;++Ze)da[Ze]=9;for(Ze=256;Ze<280;++Ze)da[Ze]=7;for(Ze=280;Ze<288;++Ze)da[Ze]=8;Qp=new Kt(32);for(Ze=0;Ze<32;++Ze)Qp[Ze]=5;k0=ua(da,9,1),H0=ua(Qp,5,1),Eh=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},xn=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},Ah=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},G0=function(r){return(r+7)/8|0},V0=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new Kt(r.subarray(e,t))},W0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],yn=function(r,e,t){var n=new Error(e||W0[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,yn),!t)throw n;return n},X0=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new Kt(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Kt(i*3));var l=function(B){var S=t.length;if(B>S){var C=new Kt(Math.max(S*2,B));C.set(t),t=C}},h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,g=e.d,f=e.m,m=e.n,v=i*8;do{if(!p){h=xn(r,u,1);var _=xn(r,u+1,3);if(u+=3,_)if(_==1)p=k0,g=H0,f=9,m=5;else if(_==2){var x=xn(r,u,31)+257,y=xn(r,u+10,15)+4,M=x+xn(r,u+5,31)+1;u+=14;for(var b=new Kt(M),T=new Kt(19),R=0;R<y;++R)T[O0[R]]=xn(r,u+R*3,7);u+=y*3;for(var P=Eh(T),L=(1<<P)-1,N=ua(T,P,1),R=0;R<M;){var U=N[xn(r,u,L)];u+=U&15;var k=U>>4;if(k<16)b[R++]=k;else{var F=0,z=0;for(k==16?(z=3+xn(r,u,3),u+=2,F=b[R-1]):k==17?(z=3+xn(r,u,7),u+=3):k==18&&(z=11+xn(r,u,127),u+=7);z--;)b[R++]=F}}var H=b.subarray(0,x),j=b.subarray(x);f=Eh(H),m=Eh(j),p=ua(H,f,1),g=ua(j,m,1)}else yn(1);else{var k=G0(u)+4,q=r[k-4]|r[k-3]<<8,ie=k+q;if(ie>i){c&&yn(0);break}o&&l(d+q),t.set(r.subarray(k,ie),d),e.b=d+=q,e.p=u=ie*8,e.f=h;continue}if(u>v){c&&yn(0);break}}o&&l(d+131072);for(var he=(1<<f)-1,ae=(1<<m)-1,te=u;;te=u){var F=p[Ah(r,u)&he],Z=F>>4;if(u+=F&15,u>v){c&&yn(0);break}if(F||yn(2),Z<256)t[d++]=Z;else if(Z==256){te=u,p=null;break}else{var J=Z-254;if(Z>264){var R=Z-257,ne=qp[R];J=xn(r,u,(1<<ne)-1)+Jp[R],u+=ne}var de=g[Ah(r,u)&ae],xe=de>>4;de||yn(3),u+=de&15;var j=z0[xe];if(xe>3){var ne=Yp[xe];j+=Ah(r,u)&(1<<ne)-1,u+=ne}if(u>v){c&&yn(0);break}o&&l(d+131072);var A=d+J;if(d<j){var E=s-j,V=Math.min(j,A);for(E+d<0&&yn(3);d<V;++d)t[d]=n[E+d]}for(;d<A;++d)t[d]=t[d-j]}}e.l=p,e.p=te,e.b=d,e.f=h,p&&(h=1,e.m=f,e.d=g,e.n=m)}while(!h);return d!=t.length&&a?V0(t,0,d):t.subarray(0,d)},j0=new Kt(0),q0=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&yn(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!r[t++]);return t+(e&2)},Y0=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};K0=typeof TextDecoder<"u"&&new TextDecoder,J0=0;try{K0.decode(j0,{stream:!0}),J0=1}catch{}});function bm(r,e,t=document.baseURI){let n={"meet-pipi":["Meet Pipi","I got Pipi purring at 100% happiness! Can you find her favorite spot?"],"puddle-squeak":["Wash the Pig","I washed every muddy spot off this little pig! Give it a bath on PlayPop."],"comet-courier":["Comet Courier",`I rolled ${e} m in Comet Courier! Can you beat my distance?`]},[i,s]=n[r];return{title:i,text:s,url:new URL("./",t).href}}async function Tm(r,e=navigator){if(e.share)try{return await e.share(r),"shared"}catch(n){if(n.name==="AbortError")return"cancelled"}let t=r.text+`
`+r.url;try{return await e.clipboard.writeText(t),"copied"}catch{return"manual"}}function qh(r,e,t,n){let i=y=>r.querySelector(y),s=i(".next-lobby"),a=i(".next-close"),o=i("h2");r.insertAdjacentHTML("beforeend",`
    <div class="next-actions" hidden>
      <button type="button" data-replay>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>
        Play again
      </button>
      <button type="button" data-share>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2"/></svg>
        Share
      </button>
    </div>
    <div class="next-status" role="status"></div>
    <textarea aria-label="Message and game link" rows="3" readonly hidden></textarea>`);let c=i(".next-timer"),l=i(".next-actions"),h=i("[data-replay]"),u=i("[data-share]"),d=i(".next-status"),p=i("textarea"),g,f;function m(){clearInterval(g),r.hidden=!0,f=null}function v(){clearInterval(g);let y=document.activeElement===s;s.hidden=!0,a&&(a.hidden=!1),l.hidden=!1,(y||!n)&&h.focus({preventScroll:!0})}function _({offerLobby:y=!0,score:M,heading:b}={}){if(m(),f=bm(e,M),b&&(o.textContent=b),p.hidden=!0,d.textContent=p.value="",u.disabled=!1,r.hidden=!1,!y){v();return}l.hidden=!0,a&&(a.hidden=!0),s.hidden=!1;let T=5;c.textContent=T+"s",n||s.focus({preventScroll:!0}),g=setInterval(()=>{--T===0?v():c.textContent=T+"s"},1e3)}function x(){m(),n()}return a?.addEventListener("click",x),document.addEventListener("keydown",y=>{y.key!=="Escape"||r.hidden||(s.hidden?n&&x():v())}),h.addEventListener("click",()=>{m(),t()}),u.addEventListener("click",async()=>{let y=f;u.disabled=!0,d.textContent="",p.hidden=!0;let M=await Tm(y);f===y&&(u.disabled=!1,M==="copied"&&(d.textContent="Message and game link copied!"),M==="manual"&&(d.textContent="Select and copy the message and link below.",p.value=y.text+`
`+y.url,p.hidden=!1,p.focus(),p.select()))}),{show:_}}function fl(r){let[e,t]=r.values();return e&&t&&{x:(e.x+t.x)/2,y:(e.y+t.y)/2,distance:Math.max(12,Math.hypot(e.x-t.x,e.y-t.y))}}function Yh(r,{canUse:e=()=>!0,touchOrbit:t=()=>!1,aim:n,actionStart:i,actionEnd:s,orbit:a,zoom:o,orbitMode:c,touchActionEnd:l}){let h=new Map,u=null,d=!1,p,g,f;function m(){clearTimeout(f),f=void 0}function v(){m(),!(!u||!e())&&(u.mode="action",i(u.event))}function _(M){m();let b=u;return u=null,b?.mode==="action"&&s(M),b}function x(M){r.hasPointerCapture(M)&&r.releasePointerCapture(M)}function y(){g!==void 0&&cancelAnimationFrame(g),g=void 0;let M=fl(h);M&&p&&(a(M.x-p.x,M.y-p.y),o(M.distance/p.distance)),p=M}r.addEventListener("contextmenu",M=>M.preventDefault()),r.addEventListener("pointerdown",M=>{if(!e()||M.button!==0&&M.button!==2)return;let{pointerId:b,pointerType:T,clientX:R,clientY:P}=M,L=T==="touch";if(!L&&(u||h.size)||L&&u?.type!=="touch"&&u||(M.preventDefault(),r.focus({preventScroll:!0}),r.setPointerCapture(b),L&&(h.set(b,{x:R,y:P}),h.size>1&&(_("gesture"),h.size===2&&(p=fl(h)),d=!0,c(!0)),d)))return;let N=M.button===2||L&&t();u={id:b,type:T,x:R,y:P,event:M,mode:N?"orbit":"pending"},N?c(!0):L?f=setTimeout(v,85):v()}),r.addEventListener("pointermove",M=>{let{pointerId:b,clientX:T,clientY:R}=M;if(h.has(b)&&(h.set(b,{x:T,y:R}),d)){h.size>1&&g===void 0&&(g=requestAnimationFrame(y));return}if(u?.id===b){let P=T-u.x,L=R-u.y;u.event=M,u.mode==="orbit"?a(P,L):u.mode==="action"&&n(M),u.x=T,u.y=R}else!u&&!h.size&&M.pointerType!=="touch"&&n(M)});for(let M of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(M,b=>{let{pointerId:T}=b;d&&h.has(T)&&g!==void 0&&y();let R=h.delete(T);if(R&&d){p=fl(h),h.size||(d=!1,c(!1)),x(T);return}if(u?.id!==T)return;let P=M==="pointerup"&&u.mode==="pending";P&&(u.event=b,v()),R&&M==="pointerup"&&u?.mode==="action"&&l?.(),_(P?"tap":M==="pointerup"?"release":"cancel"),c(!1),x(T)});return r.addEventListener("wheel",M=>{if(!e())return;M.preventDefault();let b=M.deltaMode===1?16:M.deltaMode===2?r.clientHeight:1;o(Math.exp(-M.deltaY*b*.0014))},{passive:!1}),{cancel(){let M=_("cancel"),b=[...h.keys()];h.clear(),d=!1,y(),c(!1),M&&x(M.id),b.forEach(x)}}}var wm={head:{rate:1.11,length:.81},chin:{rate:1.06,length:.91},belly:{rate:1.12,length:.61},ear:{rate:1.14,length:.5},tail:{rate:1.02,length:.72},paw:{rate:1.13,length:.54}},Zh=[{rate:1.08,length:.85},{rate:1.13,length:.65},{rate:1.05,length:.76}];function Jh(r,e){return{name:"mew",...wm[r]??Zh[e%Zh.length]}}var Kh={mew:{gain:1.55,offset:.14},hiss:{gain:.55,offset:1.3},purr:{}};function $h(r=()=>{}){let e=window.AudioContext||window.webkitAudioContext,t=window.OfflineAudioContext||window.webkitOfflineAudioContext,n=new Map,i=new Set,s=[],a=new Set,o=!!e,c,l,h,u,d=-1/0,p,g,f=0,m;function v(){clearTimeout(m),p&&(p.stop(),p.disconnect(),g.disconnect(),p=g=null)}function _(){!o||l?.state!=="running"||(!p&&f>.01&&n.has("purr")&&(g=l.createGain(),g.gain.value=0,p=l.createBufferSource(),p.buffer=n.get("purr"),p.loop=!0,p.connect(g).connect(h),p.start()),g&&g.gain.setTargetAtTime(f*(u?.04:.19),l.currentTime,.11))}function x(){s.length=0;for(let T of a)T.stop();a.clear(),v(),f=0,u=null,d=-1/0}function y(){if(!(!o||l?.state!=="running"))for(_();s.length;){let{name:T,rate:R=1,length:P}=s[0];if(i.has(T)&&!n.has(T))return;if(s.shift(),!n.has(T))continue;let L=l.createBufferSource(),N=l.createGain(),{gain:U,offset:k=0}=Kh[T];L.buffer=n.get(T),L.playbackRate.value=T==="hiss"?1:R*(.98+Math.random()*.04),L.connect(N).connect(h),L.onended=()=>{L.disconnect(),N.disconnect(),a.delete(L),u?.source===L&&(u=null,_())};let F=Math.max(l.currentTime,d+.12),z=Math.min(L.buffer.duration-k,P??1/0),H=F+z/L.playbackRate.value,j=.025;u&&(u.gain.gain.cancelScheduledValues(F),u.gain.gain.setValueAtTime(u.level,F),u.gain.gain.linearRampToValueAtTime(0,F+j),u.source.stop(F+j)),N.gain.setValueAtTime(0,F);let q=Math.min(u?j:.017,(H-F)*.22);N.gain.linearRampToValueAtTime(U,F+q),N.gain.setValueAtTime(U,Math.max(F+q,H-.105)),N.gain.linearRampToValueAtTime(0,H),a.add(L),u={source:L,gain:N,level:U},_(),d=F,L.start(F,k,z),r(performance.now()/1e3+F-l.currentTime,Math.min(.86,H-F),T)}}function M(){let T=l||c;if(T)for(let R of Object.keys(Kh)){if(n.has(R)||i.has(R))continue;i.add(R);let P=new AbortController,L=setTimeout(()=>P.abort(),6500);fetch(new URL(R+".mp3",import.meta.url),{signal:P.signal}).then(N=>{if(!N.ok)throw new Error("Sound unavailable");return N.arrayBuffer()}).then(N=>T.decodeAudioData(N)).then(N=>n.set(R,N)).catch(()=>{}).finally(()=>{clearTimeout(L),i.delete(R),y()})}}function b(){if(o){try{l?.state==="closed"&&x(),(!l||l.state==="closed")&&(l=new e,h=l.createGain(),h.gain.value=.8,h.connect(l.destination),l.onstatechange=y),l.state!=="running"&&l.resume().then(y).catch(()=>{}),M()}catch{return}y()}}if(o&&t)try{c=new t(1,1,44100),M()}catch{}return{supported:!!e,get enabled(){return o},unlock:b,stop:x,purr(T){Math.abs(f-T)<.015||(f=T,clearTimeout(m),_(),T===0&&p&&(m=setTimeout(v,550)))},play(T){o&&(s.push(typeof T=="string"?{name:T==="nip"?"hiss":T}:T),y())},toggle(){o=!o,o?b():x()}}}var Vu=0,cc=1,Wu=2;var Ks=1,Xu=2,Ln=3,yi=0,Zt=1,vt=2,Mi=0,Js=1,hc=2,uc=3,dc=4,ju=5,Gr=100,qu=101,Yu=102,Zu=103,Ku=104,Ju=200,$u=201,Qu=202,ed=203,td=204,nd=205,id=206,rd=207,sd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,Do=0,Uo=1,No=2,$s=3,Fo=4,Oo=5,Bo=6,zo=7,dd=0,pd=1,md=2,ii=0,fd=1,gd=2,vd=3,ko=4,_d=5,xd=6,yd=7,Yl="attached",Md="detached",pc=300,Vr=301,Xi=302,Wr=303,Ho=304,Qs=306,Vt=1e3,Rn=1001,wr=1002,qt=1003,Go=1004;var ji=1005;var ht=1006,Xr=1007;var vn=1008;var Dn=1009,mc=1010,fc=1011,jr=1012,Vo=1013,qi=1014,Ut=1015,_n=1016,Wo=1017,Xo=1018,qr=1020,gc=35902,vc=35899,Sd=1021,bd=1022,rn=1023,ea=1026,ta=1027,jo=1028,qo=1029,Td=1030,_c=1031;var xc=1033,Yo=33776,Zo=33777,Ko=33778,Jo=33779,yc=35840,Mc=35841,Sc=35842,bc=35843,Tc=36196,wc=37492,Ec=37496,Ac=37808,Rc=37809,Cc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Hc=36492,Gc=36494,Vc=36495,Wc=36283,Xc=36284,jc=36285,qc=36286;var Di=2300,Ui=2301,Za=2302,Zl=2400,Kl=2401,Jl=2402;var Yc=0,na=1,Yr=2;var wd=3201;var Ed=0,Ad=1,Yi="",Ke="srgb",xt="srgb-linear",gs="linear",$e="srgb";var Li=7680;var Rd=512,Cd=513,Id=514,Zc=515,Pd=516,Ld=517,Dd=518,Ud=519,Ka=35044;var ia="300 es",Zn=2e3,vs=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,br=Math.PI/180,Ni=180/Math.PI;function tn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(It[255&r]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&n]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Oe(r,e,t){return Math.max(e,Math.min(t,r))}function $l(r,e){return(r%e+e)%e}function ps(r,e,t){return(1-t)*r+t*e}function dn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Je(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var lt={DEG2RAD:br,RAD2DEG:Ni,generateUUID:tn,clamp:Oe,euclideanModulo:$l,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:ps,damp:function(r,e,t,n){return ps(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs($l(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Qh=r);let e=Qh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*br},radToDeg:function(r){return r*Ni},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Je,denormalize:dn},le=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],g=s[a+2],f=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=g,void(e[t+3]=f);if(u!==f||c!==d||l!==p||h!==g){let m=1-o,v=c*d+l*p+h*g+u*f,_=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let M=Math.sqrt(x),b=Math.atan2(M,v*_);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let y=o*_;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+f*y,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new w,eu=new Lt,Ue=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],f=i[0],m=i[3],v=i[6],_=i[1],x=i[4],y=i[7],M=i[2],b=i[5],T=i[8];return s[0]=a*f+o*_+c*M,s[3]=a*m+o*x+c*b,s[6]=a*v+o*y+c*T,s[1]=l*f+h*_+u*M,s[4]=l*m+h*x+u*b,s[7]=l*v+h*y+u*T,s[2]=d*f+p*_+g*M,s[5]=d*m+p*x+g*b,s[8]=d*v+p*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/g;return e[0]=u*f,e[1]=(i*l-h*n)*f,e[2]=(o*n-i*a)*f,e[3]=d*f,e[4]=(h*t-i*c)*f,e[5]=(i*s-o*t)*f,e[6]=p*f,e[7]=(n*c-l*t)*f,e[8]=(a*t-n*s)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new Ue;function Kc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Nd(){let r=Er("canvas");return r.style.display="block",r}var tu={};function Ar(r){r in tu||(tu[r]=!0,console.warn(r))}function Fd(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var nu=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){let r={enabled:!0,workingColorSpace:xt,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===$e&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?gs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xt]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),r}var Xe=Em();function Yn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Tr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var hr,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=Er("canvas")),hr.width=e.width,hr.height=e.height;let i=hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Yn(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Yn(t[n]/255)):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,Rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(_l(i[a].image)):s.push(_l(i[a]))}else s=_l(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function _l(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rm=0,xl=new w,_t=class r extends Kn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=tn(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vt:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Vt:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_t.DEFAULT_IMAGE=null,_t.DEFAULT_MAPPING=pc,_t.DEFAULT_ANISOTROPY=1;var je=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],f=c[2],m=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-f)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+f)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,M=(v+1)/2,b=(h+d)/4,T=(u+f)/4,R=(g+m)/4;return x>y&&x>M?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=b/n,s=T/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=R/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=T/s,i=R/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-f)*(u-f)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-f)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new _t(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends $a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends _t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends _t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),ya.subVectors(this.max,rs),ur.subVectors(e.a,rs),dr.subVectors(e.b,rs),pr.subVectors(e.c,rs),li.subVectors(dr,ur),ci.subVectors(pr,dr),Ri.subVectors(ur,pr);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];return!!yl(t,ur,dr,pr,ya)&&(t=[1,0,0,0,1,0,0,0,1],!!yl(t,ur,dr,pr,ya)&&(Ma.crossVectors(li,ci),t=[Ma.x,Ma.y,Ma.z],yl(t,ur,dr,pr,ya)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(cn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new w,new w,new w,new w,new w,new w,new w,new w],cn=new w,xa=new Bt,ur=new w,dr=new w,pr=new w,li=new w,ci=new w,Ri=new w,rs=new w,ya=new w,Ma=new w,Ci=new w;function yl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ci.fromArray(r,s);let o=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Cm=new Bt,ss=new w,Ml=new w,zt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(ss,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(Ml)),this.expandByPoint(ss.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kn=new w,Sl=new w,Sa=new w,hi=new w,bl=new w,ba=new w,Tl=new w,mi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Sl);let s=.5*e.distanceTo(t),a=-this.direction.dot(Sa),o=hi.dot(this.direction),c=-hi.dot(Sa),l=hi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let f=1/h;u*=f,d*=f,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sl).addScaledVector(Sa,d),p}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),i=kn.dot(kn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,s){bl.subVectors(t,e),ba.subVectors(n,e),Tl.crossVectors(bl,ba);let a,o=this.direction.dot(Tl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}hi.subVectors(this.origin,e);let c=a*this.direction.dot(ba.crossVectors(hi,ba));if(c<0)return null;let l=a*this.direction.dot(bl.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(Tl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,g,f,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,g,f,m)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,g,f,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=g,v[11]=f,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/mr.setFromMatrixColumn(e,0).length(),s=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,f=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-f*l,t[9]=-o*c,t[2]=f-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,f=l*u;t[0]=d+f*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=f+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,f=l*u;t[0]=d-f*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=f-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,f=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+f,t[1]=c*u,t[5]=f*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,f=o*l;t[0]=c*h,t[4]=f-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-f*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,f=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+f,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=f*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Pm)}lookAt(e,t,n){let i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),ui.crossVectors(n,Xt),ui.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),ui.crossVectors(n,Xt)),ui.normalize(),Ta.crossVectors(Xt,ui),i[0]=ui.x,i[4]=Ta.x,i[8]=Xt.x,i[1]=ui.y,i[5]=Ta.y,i[9]=Xt.y,i[2]=ui.z,i[6]=Ta.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],f=n[6],m=n[10],v=n[14],_=n[3],x=n[7],y=n[11],M=n[15],b=i[0],T=i[4],R=i[8],P=i[12],L=i[1],N=i[5],U=i[9],k=i[13],F=i[2],z=i[6],H=i[10],j=i[14],q=i[3],ie=i[7],he=i[11],ae=i[15];return s[0]=a*b+o*L+c*F+l*q,s[4]=a*T+o*N+c*z+l*ie,s[8]=a*R+o*U+c*H+l*he,s[12]=a*P+o*k+c*j+l*ae,s[1]=h*b+u*L+d*F+p*q,s[5]=h*T+u*N+d*z+p*ie,s[9]=h*R+u*U+d*H+p*he,s[13]=h*P+u*k+d*j+p*ae,s[2]=g*b+f*L+m*F+v*q,s[6]=g*T+f*N+m*z+v*ie,s[10]=g*R+f*U+m*H+v*he,s[14]=g*P+f*k+m*j+v*ae,s[3]=_*b+x*L+y*F+M*q,s[7]=_*T+x*N+y*z+M*ie,s[11]=_*R+x*U+y*H+M*he,s[15]=_*P+x*k+y*j+M*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],f=e[13],m=e[14],v=e[15],_=u*m*l-f*d*l+f*c*p-o*m*p-u*c*v+o*d*v,x=g*d*l-h*m*l-g*c*p+a*m*p+h*c*v-a*d*v,y=h*f*l-g*u*l+g*o*p-a*f*p-h*o*v+a*u*v,M=g*u*c-h*f*c-g*o*d+a*f*d+h*o*m-a*u*m,b=t*_+n*x+i*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=_*T,e[1]=(f*d*s-u*m*s-f*i*p+n*m*p+u*i*v-n*d*v)*T,e[2]=(o*m*s-f*c*s+f*i*l-n*m*l-o*i*v+n*c*v)*T,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*T,e[4]=x*T,e[5]=(h*m*s-g*d*s+g*i*p-t*m*p-h*i*v+t*d*v)*T,e[6]=(g*c*s-a*m*s-g*i*l+t*m*l+a*i*v-t*c*v)*T,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*T,e[8]=y*T,e[9]=(g*u*s-h*f*s-g*n*p+t*f*p+h*n*v-t*u*v)*T,e[10]=(a*f*s-g*o*s+g*n*l-t*f*l-a*n*v+t*o*v)*T,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*T,e[12]=M*T,e[13]=(h*f*i-g*u*i+g*n*d-t*f*d-h*n*m+t*u*m)*T,e[14]=(g*o*i-a*f*i-g*n*c+t*f*c+a*n*m-t*o*m)*T,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,g=s*u,f=a*h,m=a*u,v=o*u,_=c*l,x=c*h,y=c*u,M=n.x,b=n.y,T=n.z;return i[0]=(1-(f+v))*M,i[1]=(p+y)*M,i[2]=(g-x)*M,i[3]=0,i[4]=(p-y)*b,i[5]=(1-(d+v))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(g+x)*T,i[9]=(m-_)*T,i[10]=(1-(d+f))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=mr.set(i[0],i[1],i[2]).length(),a=mr.set(i[4],i[5],i[6]).length(),o=mr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);let c=1/s,l=1/a,h=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=l,hn.elements[5]*=l,hn.elements[6]*=l,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),g,f;if(c)g=s/(a-s),f=a*s/(a-s);else if(o===Zn)g=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==vs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),f=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),g,f;if(c)g=1/(a-s),f=a/(a-s);else if(o===Zn)g=-2/(a-s),f=-(a+s)/(a-s);else{if(o!==vs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),f=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new w,hn=new Me,Im=new w(0,0,0),Pm=new w(1,1,1),ui=new w,Ta=new w,Xt=new w,ru=new Me,su=new Lt,mn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Lm=0,au=new w,fr=new Lt,Hn=new Me,wa=new w,as=new w,Dm=new w,Um=new Lt,ou=new w(1,0,0),lu=new w(0,1,0),cu=new w(0,0,1),hu={type:"added"},Nm={type:"removed"},gr={type:"childadded",child:null},wl={type:"childremoved",child:null},st=class r extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new w,t=new mn,n=new Lt,i=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ue}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(as,wa,this.up):Hn.lookAt(wa,as,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Hn),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};st.DEFAULT_UP=new w(0,1,0),st.DEFAULT_MATRIX_AUTO_UPDATE=!0,st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new w,Gn=new w,El=new w,Vn=new w,vr=new w,_r=new w,uu=new w,Al=new w,Rl=new w,Cl=new w,Il=new je,Pl=new je,Ll=new je,pn=class r{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){un.subVectors(i,t),Gn.subVectors(n,t),El.subVectors(e,t);let a=un.dot(un),o=un.dot(Gn),c=un.dot(El),l=Gn.dot(Gn),h=Gn.dot(El),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Il,s.x),a.addScaledVector(Pl,s.y),a.addScaledVector(Ll,s.z),a}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Gn.subVectors(e,t),un.cross(Gn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),.5*un.cross(Gn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;vr.subVectors(i,n),_r.subVectors(s,n),Al.subVectors(e,n);let c=vr.dot(Al),l=_r.dot(Al);if(c<=0&&l<=0)return t.copy(n);Rl.subVectors(e,i);let h=vr.dot(Rl),u=_r.dot(Rl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(vr,a);Cl.subVectors(e,s);let p=vr.dot(Cl),g=_r.dot(Cl);if(g>=0&&p<=g)return t.copy(s);let f=p*l-c*g;if(f<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(_r,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return uu.subVectors(s,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(uu,o);let v=1/(m+f+d);return a=f*v,o=d*v,t.copy(n).addScaledVector(vr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Dl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=$l(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Dl(a,s,e+1/3),this.g=Dl(a,s,e),this.b=Dl(a,s,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=Ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return Xe.workingToColorSpace(Pt.copy(this),e),65536*Math.round(Oe(255*Pt.r,0,255))+256*Math.round(Oe(255*Pt.g,0,255))+Math.round(Oe(255*Pt.b,0,255))}getHexString(e=Ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,i=Pt.g,s=Pt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Ke){Xe.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,i=Pt.b;return e!==Ke?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Ea);let n=ps(di.h,Ea.h,t),i=ps(di.s,Ea.s,t),s=ps(di.l,Ea.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Ee;Ee.NAMES=Od;var Fm=0,Wt=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Wt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xn=Om();function Om(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Bm(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Oe(r,-65504,65504),Xn.floatView[0]=r;let e=Xn.uint32View[0],t=e>>23&511;return Xn.baseTable[t]+((8388607&e)>>Xn.shiftTable[t])}function zm(r){let e=r>>10;return Xn.uint32View[0]=Xn.mantissaTable[Xn.offsetTable[e]+(1023&r)]+Xn.exponentTable[e],Xn.floatView[0]}var fi=class{static toHalfFloat(e){return Bm(e)}static fromHalfFloat(e){return zm(e)}},gt=new w,Aa=new le,km=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=Ut,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ka&&(e.usage=this.usage),e}};var xs=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ys=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ve=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=0,en=new Me,Ul=new st,xr=new w,jt=new Bt,os=new Bt,wt=new w,qe=class r extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kc(e)?ys:xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];jt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];os.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(jt.min,os.min),jt.expandByPoint(wt),wt.addVectors(jt.max,os.max),jt.expandByPoint(wt)):(jt.expandByPoint(os.min),jt.expandByPoint(os.max))}jt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)wt.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(e,l),wt.add(xr)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new w,c[R]=new w;let l=new w,h=new w,u=new w,d=new le,p=new le,g=new le,f=new w,m=new w;function v(R,P,L){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,L),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(f.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(N),o[R].add(f),o[P].add(f),o[L].add(f),c[R].add(m),c[P].add(m),c[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,P=_.length;R<P;++R){let L=_[R],N=L.start;for(let U=N,k=N+L.count;U<k;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new w,y=new w,M=new w,b=new w;function T(R){M.fromBufferAttribute(i,R),b.copy(M);let P=o[R];x.copy(P),x.sub(M.multiplyScalar(M.dot(P))).normalize(),y.crossVectors(b,P);let L=y.dot(c[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,P=_.length;R<P;++R){let L=_[R],N=L.start;for(let U=N,k=N+L.count;U<k;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new w,s=new w,a=new w,o=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),f=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let f=0,m=c.length;f<m;f++){p=o.isInterleavedBufferAttribute?c[f]*o.data.stride+o.offset:c[f]*h;for(let v=0;v<h;v++)d[g++]=l[p++]}return new dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new Me,Ii=new mi,Ra=new zt,pu=new w,Ca=new w,Ia=new w,Pa=new w,Nl=new w,La=new w,mu=new w,Da=new w,He=class extends st{constructor(e=new qe,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){La.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Nl.fromBufferAttribute(u,e),a?La.addScaledVector(Nl,h):La.addScaledVector(Nl.sub(t),h))}t.add(La)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ii.copy(e.ray).recast(e.near),Ra.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Ra,pu)===null||Ii.origin.distanceToSquared(pu)>(e.far-e.near)**2))return;du.copy(s).invert(),Ii.copy(e.ray).applyMatrix4(du),n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ii)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,f=d.length;g<f;g++){let m=d[g],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)i=Ua(this,v,e,n,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);g<f;g+=3)i=Ua(this,a,e,n,l,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let g=0,f=d.length;g<f;g++){let m=d[g],v=a[m.materialIndex];for(let _=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));_<x;_+=3)i=Ua(this,v,e,n,l,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),f=Math.min(c.count,p.start+p.count);g<f;g+=3)i=Ua(this,a,e,n,l,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}};function Ua(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Ca),r.getVertexPosition(c,Ia),r.getVertexPosition(l,Pa);let h=(function(u,d,p,g,f,m,v,_){let x;if(x=d.side===1?g.intersectTriangle(v,m,f,!0,_):g.intersectTriangle(f,m,v,d.side===0,_),x===null)return null;Da.copy(_),Da.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Da);return y<p.near||y>p.far?null:{distance:y,point:Da.clone(),object:u}})(r,e,t,n,Ca,Ia,Pa,mu);if(h){let u=new w;pn.getBarycoord(mu,Ca,Ia,Pa,u),i&&(h.uv=pn.getInterpolatedAttribute(i,o,c,l,u,new le)),s&&(h.uv1=pn.getInterpolatedAttribute(s,o,c,l,u,new le)),a&&(h.normal=pn.getInterpolatedAttribute(a,o,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new w,materialIndex:0};pn.getNormal(Ca,Ia,Pa,d.normal),h.face=d,h.barycoord=u}return h}var Fi=class r extends qe{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function g(f,m,v,_,x,y,M,b,T,R,P){let L=y/T,N=M/R,U=y/2,k=M/2,F=b/2,z=T+1,H=R+1,j=0,q=0,ie=new w;for(let he=0;he<H;he++){let ae=he*N-k;for(let te=0;te<z;te++){let Z=te*L-U;ie[f]=Z*_,ie[m]=ae*x,ie[v]=F,l.push(ie.x,ie.y,ie.z),ie[f]=0,ie[m]=0,ie[v]=b>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(te/T),u.push(1-he/R),j+=1}}for(let he=0;he<R;he++)for(let ae=0;ae<T;ae++){let te=d+ae+z*he,Z=d+ae+z*(he+1),J=d+(ae+1)+z*(he+1),ne=d+(ae+1)+z*he;c.push(te,Z,ne),c.push(Z,J,ne),q+=6}o.addGroup(p,q,P),p+=q,d+=j}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nt(r){let e={};for(let t=0;t<r.length;t++){let n=Zi(r[t]);for(let i in n)e[i]=n[i]}return e}function Jc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Bd={clone:Zi,merge:Nt},Ht=class extends Wt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ir=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new w,fu=new le,gu=new le,Et=class extends Ir{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ni*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*br*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ni*Math.atan(Math.tan(.5*br*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,fu,gu),t.subVectors(gu,fu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*br*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,eo=class extends st{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(yr,1,e,t);i.layers=this.layers,this.add(i);let s=new Et(yr,1,e,t);s.layers=this.layers,this.add(s);let a=new Et(yr,1,e,t);a.layers=this.layers,this.add(a);let o=new Et(yr,1,e,t);o.layers=this.layers,this.add(o);let c=new Et(yr,1,e,t);c.layers=this.layers,this.add(c);let l=new Et(yr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==vs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=f,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ms=class extends _t{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ms(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Fi(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new He(i,s),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=ht),new eo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ot=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let f of e.hand.values()){let m=t.getJointPose(f,n),v=this._getHandJoint(l,f);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var gi=class extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ft=new w,bs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xv=new w,yv=new w,Mv=new w,Sv=new le,bv=new le,Tv=new Me,wv=new w,Ev=new w,Av=new w,Rv=new le,Cv=new le,Iv=new le;var Pv=new w,Lv=new w;var vu=new w,_u=new je,xu=new je,Vm=new w,yu=new Me,Na=new w,Fl=new zt,Mu=new Me,Ol=new mi,Ts=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yl,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)!==!1&&(Mu.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(Mu),this.boundingBox!==null&&Ol.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Ol)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Md?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;_u.fromBufferAttribute(i.attributes.skinIndex,e),xu.fromBufferAttribute(i.attributes.skinWeight,e),vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=xu.getComponent(s);if(a!==0){let o=_u.getComponent(s);yu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vm.copy(vu).applyMatrix4(yu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends _t{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new Me,Wm=new Me,ws=class r{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Wm;Su.multiplyMatrices(o,t[s]),Su.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vi(t,e,e,rn,Ut);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Lr),this.bones.push(a),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Jn=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new Me,bu=new Me,Fa=[],Tu=new Bt,Xm=new Me,ls=new He,cs=new zt,Oi=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Tu.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),cs.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Mr),bu.multiplyMatrices(n,Mr),ls.matrixWorld=bu,ls.raycast(e,Fa);for(let a=0,o=Fa.length;a<o;a++){let c=Fa[a];c.instanceId=s,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(i*this.count),i,this.count,jo,Ut));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bl=new w,jm=new w,qm=new Ue,wn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bl.subVectors(n,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qm.getNormalMatrix(e),i=this.coplanarPoint(Bl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new zt,Ym=new le(.5,.5),Oa=new w,_i=class{constructor(e=new wn,t=new wn,n=new wn,i=new wn,s=new wn,a=new wn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],f=s[9],m=s[10],v=s[11],_=s[12],x=s[13],y=s[14],M=s[15];if(i[0].setComponents(l-a,p-h,v-g,M-_).normalize(),i[1].setComponents(l+a,p+h,v+g,M+_).normalize(),i[2].setComponents(l+o,p+u,v+f,M+x).normalize(),i[3].setComponents(l-o,p-u,v-f,M-x).normalize(),n)i[4].setComponents(c,d,m,y).normalize(),i[5].setComponents(l-c,p-d,v-m,M-y).normalize();else if(i[4].setComponents(l-c,p-d,v-m,M-y).normalize(),t===Zn)i[5].setComponents(l+c,p+d,v+m,M+y).normalize();else{if(t!==vs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,m,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let t=Ym.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oa.x=i.normal.x>0?e.max.x:e.min.x,Oa.y=i.normal.y>0?e.max.y:e.min.y,Oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bn=new Me,Tn=new _i,no=class r{constructor(){this.coordinateSystem=Zn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Tn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Tn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Tn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Tn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Tn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Tn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Tn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Tn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Tn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Tn.containsPoint(e))return!0}return!1}clone(){return new r}};var Ql=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Dv=new Me,Uv=new Ee(1,1,1),Nv=new _i,Fv=new no,Ov=new Bt,Bv=new zt,zv=new w,kv=new w,Hv=new w,Gv=new Ql,Vv=new He;var Dr=class extends Wt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},io=new w,ro=new w,wu=new Me,hs=new mi,Ba=new zt,zl=new w,Eu=new w,Bi=class extends st{constructor(e=new qe,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)io.fromBufferAttribute(t,i-1),ro.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=io.distanceTo(ro);e.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(i),Ba.radius+=s,e.ray.intersectsSphere(Ba)===!1)return;wu.copy(i).invert(),hs.copy(e.ray).applyMatrix4(wu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,f=p-1;g<f;g+=l){let m=h.getX(g),v=h.getX(g+1),_=za(this,e,hs,c,m,v,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(p-1),f=h.getX(d),m=za(this,e,hs,c,g,f,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,f=p-1;g<f;g+=l){let m=za(this,e,hs,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=za(this,e,hs,c,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function za(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(io.fromBufferAttribute(o,i),ro.fromBufferAttribute(o,s),t.distanceSqToSegment(io,ro,zl,Eu)>n)return;zl.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(zl);return c<e.near||c>e.far?void 0:{distance:c,point:Eu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Au=new w,Ru=new w,Es=class extends Bi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Au.fromBufferAttribute(t,i),Ru.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Au.distanceTo(Ru);e.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},As=class extends Bi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ur=class extends Wt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new Me,ec=new mi,ka=new zt,Ha=new w,Rs=class extends st{constructor(e=new qe,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;Cu.copy(i).invert(),ec.copy(e.ray).applyMatrix4(Cu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Ha.fromBufferAttribute(h,p),Iu(Ha,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Ha.fromBufferAttribute(h,u),Iu(Ha,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Iu(r,e,t,n,i,s,a){let o=ec.distanceSqToPoint(r);if(o<t){let c=new w;ec.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var zi=class extends _t{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cs=class extends _t{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==ea&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Is=class extends _t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},so=class r extends qe{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,g=2*n+s,f=i+1,m=new w,v=new w;for(let _=0;_<=g;_++){let x=0,y=0,M=0,b=0;if(_<=n){let P=_/n,L=P*Math.PI/2;y=-h-e*Math.cos(L),M=e*Math.sin(L),b=-e*Math.cos(L),x=P*u}else if(_<=n+s){let P=(_-n)/s;y=P*t-h,M=e,b=0,x=u+P*d}else{let P=(_-n-s)/n,L=P*Math.PI/2;y=h+e*Math.sin(L),M=e*Math.cos(L),b=e*Math.sin(L),x=u+d+P*u}let T=Math.max(0,Math.min(1,x/p)),R=0;_===0?R=.5/i:_===g&&(R=-.5/i);for(let P=0;P<=i;P++){let L=P/i,N=L*Math.PI*2,U=Math.sin(N),k=Math.cos(N);v.x=-M*k,v.y=y,v.z=M*U,o.push(v.x,v.y,v.z),m.set(-M*k,b,M*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(L+R,T)}if(_>0){let P=(_-1)*f;for(let L=0;L<i;L++){let N=P+L,U=P+L+1,k=_*f+L,F=_*f+L+1;a.push(N,U,k),a.push(U,F,k)}}}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ao=class r extends qe{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new w,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ps=class r extends qe{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,f=[],m=n/2,v=0;function _(x){let y=g,M=new le,b=new w,T=0,R=x===!0?e:t,P=x===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),g++;let L=g;for(let N=0;N<=i;N++){let U=N/i*c+o,k=Math.cos(U),F=Math.sin(U);b.x=R*F,b.y=m*P,b.z=R*k,u.push(b.x,b.y,b.z),d.push(0,P,0),M.x=.5*k+.5,M.y=.5*F*P+.5,p.push(M.x,M.y),g++}for(let N=0;N<i;N++){let U=y+N,k=L+N;x===!0?h.push(k,k+1,U):h.push(k+1,k,U),T+=3}l.addGroup(v,T,x===!0?1:2),v+=T}(function(){let x=new w,y=new w,M=0,b=(t-e)/n;for(let T=0;T<=s;T++){let R=[],P=T/s,L=P*(t-e)+e;for(let N=0;N<=i;N++){let U=N/i,k=U*c+o,F=Math.sin(k),z=Math.cos(k);y.x=L*F,y.y=-P*n+m,y.z=L*z,u.push(y.x,y.y,y.z),x.set(F,b,z).normalize(),d.push(x.x,x.y,x.z),p.push(U,1-P),R.push(g++)}f.push(R)}for(let T=0;T<i;T++)for(let R=0;R<s;R++){let P=f[R][T],L=f[R+1][T],N=f[R+1][T+1],U=f[R][T+1];(e>0||R!==0)&&(h.push(P,L,U),M+=3),(t>0||R!==s-1)&&(h.push(L,N,U),M+=3)}l.addGroup(v,M,0),v+=M})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oo=class r extends Ps{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xi=class r extends qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,g,f,m){let v=m+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let y=p.clone().lerp(f,x/v),M=g.clone().lerp(f,x/v),b=v-x;for(let T=0;T<=b;T++)_[x][T]=T===0&&x===v?y:y.clone().lerp(M,T/b)}for(let x=0;x<v;x++)for(let y=0;y<2*(v-x)-1;y++){let M=Math.floor(y/2);y%2==0?(c(_[x][M+1]),c(_[x+1][M]),c(_[x][M])):(c(_[x][M+1]),c(_[x+1][M+1]),c(_[x+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,g){let f=3*p;g.x=e[f+0],g.y=e[f+1],g.z=e[f+2]}function h(p,g,f,m){m<0&&p.x===1&&(a[g]=p.x-1),f.x===0&&f.z===0&&(a[g]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new w,f=new w,m=new w;for(let v=0;v<t.length;v+=3)l(t[v+0],g),l(t[v+1],f),l(t[v+2],m),o(g,f,m,p)})(i),(function(p){let g=new w;for(let f=0;f<s.length;f+=3)g.x=s[f+0],g.y=s[f+1],g.z=s[f+2],g.normalize().multiplyScalar(p),s[f+0]=g.x,s[f+1]=g.y,s[f+2]=g.z})(n),(function(){let p=new w;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];let f=u(p)/2/Math.PI+.5,m=d(p)/Math.PI+.5;a.push(f,1-m)}(function(){let g=new w,f=new w,m=new w,v=new w,_=new le,x=new le,y=new le;for(let M=0,b=0;M<s.length;M+=9,b+=6){g.set(s[M+0],s[M+1],s[M+2]),f.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),_.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),v.copy(g).add(f).add(m).divideScalar(3);let T=u(v);h(_,b+0,g,T),h(x,b+2,f,T),h(y,b+4,m,T)}})(),(function(){for(let g=0;g<a.length;g+=6){let f=a[g+0],m=a[g+2],v=a[g+4],_=Math.max(f,m,v),x=Math.min(f,m,v);_>.9&&x<.1&&(f<.2&&(a[g+0]+=1),m<.2&&(a[g+2]+=1),v<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},lo=class r extends xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ga=new w,Va=new w,kl=new w,Wa=new pn,co=class extends qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(br*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:f,b:m,c:v}=Wa;if(f.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Wa.getNormal(kl),u[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let x=(_+1)%3,y=u[_],M=u[x],b=Wa[h[_]],T=Wa[h[x]],R=`${y}_${M}`,P=`${M}_${y}`;P in d&&d[P]?(kl.dot(d[P].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(T.x,T.y,T.z)),d[P]=null):R in d||(d[R]={index0:l[_],index1:l[x],normal:kl.clone()})}}for(let g in d)if(d[g]){let{index0:f,index1:m}=d[g];Ga.fromBufferAttribute(o,f),Va.fromBufferAttribute(o,m),p.push(Ga.x,Ga.y,Ga.z),p.push(Va.x,Va.y,Va.z)}this.setAttribute("position",new ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new le:new w);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,i=[],s=[],a=[],o=new w,c=new Me;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new w)}s[0]=new w,a[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Oe(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Oe(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends Yt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends Nr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Xa=new w,Hl=new $c,Gl=new $c,Vl=new $c,Fr=class extends Yt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(Xa.subVectors(i[0],i[1]).add(i[0]),o=Xa);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(Xa.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);f<1e-4&&(f=1),g<1e-4&&(g=f),m<1e-4&&(m=f),Hl.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,g,f,m),Gl.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,g,f,m),Vl.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,g,f,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Gl.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Vl.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(Hl.calc(h),Gl.calc(h),Vl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pu(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function ms(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function fs(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ls=class extends Yt{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fs(e,i.x,s.x,a.x,o.x),fs(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends Yt{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fs(e,i.x,s.x,a.x,o.x),fs(e,i.y,s.y,a.y,o.y),fs(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ds=class extends Yt{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Yt{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends Yt{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ms(e,i.x,s.x,a.x),ms(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends Yt{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ms(e,i.x,s.x,a.x),ms(e,i.y,s.y,a.y),ms(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends Yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Pu(o,c.x,l.x,h.x,u.x),Pu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},po=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:Fr,CubicBezierCurve:Ls,CubicBezierCurve3:Or,EllipseCurve:Nr,LineCurve:Ds,LineCurve3:uo,QuadraticBezierCurve:Us,QuadraticBezierCurve3:Ns,SplineCurve:Fs}),mo=class extends Yt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new po[i.type]().fromJSON(i))}return this}},ki=class extends mo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ds(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Us(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ls(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Nr(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hi=class extends ki{constructor(e){super(e),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ki().fromJSON(i))}return this}};function Zm(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Lu(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let g=[];for(let f=0,m=u.length;f<m;f++){let v=Lu(h,u[f]*p,f<m-1?u[f+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),g.push(rf(v))}g.sort(ef);for(let f=0;f<g.length;f++)d=tf(g[f],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],g=r[d+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Os(s,a,t,o,c,l,0),a}function Lu(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Du(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Du(a/n|0,r[a],r[a+1],s);return s&&Br(s,s.next)&&(zs(s),s=s.next),s}function Gi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Br(n,n.next)&&ot(n.prev,n,n.next)!==0)n=n.next;else{if(zs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Os(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=tc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let g,f=1;do{let m,v=p;p=null;let _=null;for(g=0;v;){g++;let x=v,y=0;for(let b=0;b<f&&(y++,x=x.nextZ,x);b++);let M=f;for(;y>0||M>0&&x;)y!==0&&(M===0||!x||v.z<=x.z)?(m=v,v=v.nextZ,y--):(m=x,x=x.nextZ,M--),_?_.nextZ=m:p=m,m.prevZ=_,_=m;v=x}_.nextZ=null,f*=2}while(g>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Jm(r,n,i,s):Km(r))e.push(c.i,r.i,l.i),zs(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Os(r=$m(Gi(r),e),e,t,n,i,s,2):a===2&&Qm(r,e,t,n,i,s):Os(Gi(r),e,t,n,i,s,1);break}}}function Km(r){let e=r.prev,t=r,n=r.next;if(ot(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&ds(i,o,s,c,a,l,g.x,g.y)&&ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jm(r,e,t,n){let i=r.prev,s=r,a=r.next;if(ot(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),g=Math.min(h,u,d),f=Math.max(o,c,l),m=Math.max(h,u,d),v=tc(p,g,e,t,n),_=tc(f,m,e,t,n),x=r.prevZ,y=r.nextZ;for(;x&&x.z>=v&&y&&y.z<=_;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&ds(o,h,c,u,l,d,x.x,x.y)&&ot(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=f&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&ds(o,h,c,u,l,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=f&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&ds(o,h,c,u,l,d,x.x,x.y)&&ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=f&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&ds(o,h,c,u,l,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $m(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Br(n,i)&&kd(n,t,t.next,i)&&Bs(n,i)&&Bs(i,n)&&(e.push(n.i,t.i,i.i),zs(t),zs(t.next),t=r=i),t=t.next}while(t!==r);return Gi(t)}function Qm(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let c=Hd(a,o);return a=Gi(a,a.next),c=Gi(c,c.next),Os(a,e,t,n,i,s,0),void Os(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function ef(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function tf(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Br(i,a))return a;do{if(Br(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let f=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(f<=o&&f>h&&(h=f,l=a.x<a.next.x?a:a.next,f===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,g=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&zd(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let f=Math.abs(c-a.y)/(o-a.x);Bs(a,i)&&(f<g||f===g&&(a.x>l.x||a.x===l.x&&nf(l,a)))&&(l=a,g=f)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=Hd(t,r);return Gi(n,n.next),Gi(t,t.next)}function nf(r,e){return ot(r.prev,r,e.prev)<0&&ot(e.next,r,r.next)<0}function tc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function rf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function zd(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function ds(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&zd(r,e,t,n,i,s,a,o)}function sf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&kd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Bs(r,e)&&Bs(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(ot(r.prev,r,e.prev)||ot(r,e.prev,e))||Br(r,e)&&ot(r.prev,r,r.next)>0&&ot(e.prev,e,e.next)>0)}function ot(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Br(r,e){return r.x===e.x&&r.y===e.y}function kd(r,e,t,n){let i=qa(ot(r,e,t)),s=qa(ot(r,e,n)),a=qa(ot(t,n,r)),o=qa(ot(t,n,e));return i!==s&&a!==o||!(i!==0||!ja(r,t,e))||!(s!==0||!ja(r,n,e))||!(a!==0||!ja(t,r,n))||!(o!==0||!ja(t,e,n))}function ja(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function qa(r){return r>0?1:r<0?-1:0}function Bs(r,e){return ot(r.prev,r,r.next)<0?ot(r,e,r.next)>=0&&ot(r,r.prev,e)>=0:ot(r,e,r.prev)<0||ot(r,r.next,e)<0}function Hd(r,e){let t=nc(r.i,r.x,r.y),n=nc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Du(r,e,t,n){let i=nc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function nc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ic=class{static triangulate(e,t,n=2){return Zm(e,t,n)}},En=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Uu(e),Nu(n,e);let a=e.length;t.forEach(Uu);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Nu(n,t[c]);let o=ic.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Uu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Nu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var zr=class r extends qe{constructor(e=new Hi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:af,x,y,M,b,T,R=!1;v&&(x=v.getSpacedPoints(h),R=!0,d=!1,y=v.computeFrenetFrames(h,!1),M=new w,b=new w,T=new w),d||(m=0,p=0,g=0,f=0);let P=o.extractPoints(l),L=P.shape,N=P.holes;if(!En.isClockWise(L)){L=L.reverse();for(let B=0,S=N.length;B<S;B++){let C=N[B];En.isClockWise(C)&&(N[B]=C.reverse())}}function U(B){let S=10000000000000001e-36,C=B[0];for(let O=1;O<=B.length;O++){let D=O%B.length,Y=B[D],W=Y.x-C.x,X=Y.y-C.y,oe=W*W+X*X,pe=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(C.x),Math.abs(C.y));oe<=S*pe*pe?(B.splice(D,1),O--):C=Y}}U(L),N.forEach(U);let k=N.length,F=L;for(let B=0;B<k;B++){let S=N[B];L=L.concat(S)}function z(B,S,C){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(S,C)}let H=L.length;function j(B,S,C){let O,D,Y,W=B.x-S.x,X=B.y-S.y,oe=C.x-B.x,pe=C.y-B.y,ce=W*W+X*X,ge=W*pe-X*oe;if(Math.abs(ge)>Number.EPSILON){let Q=Math.sqrt(ce),se=Math.sqrt(oe*oe+pe*pe),Te=S.x-X/Q,Ae=S.y+W/Q,Fe=((C.x-pe/se-Te)*pe-(C.y+oe/se-Ae)*oe)/(W*pe-X*oe);O=Te+W*Fe-B.x,D=Ae+X*Fe-B.y;let fe=O*O+D*D;if(fe<=2)return new le(O,D);Y=Math.sqrt(fe/2)}else{let Q=!1;W>Number.EPSILON?oe>Number.EPSILON&&(Q=!0):W<-Number.EPSILON?oe<-Number.EPSILON&&(Q=!0):Math.sign(X)===Math.sign(pe)&&(Q=!0),Q?(O=-X,D=W,Y=Math.sqrt(ce)):(O=W,D=X,Y=Math.sqrt(ce/2))}return new le(O/Y,D/Y)}let q=[];for(let B=0,S=F.length,C=S-1,O=B+1;B<S;B++,C++,O++)C===S&&(C=0),O===S&&(O=0),q[B]=j(F[B],F[C],F[O]);let ie=[],he,ae,te=q.concat();for(let B=0,S=k;B<S;B++){let C=N[B];he=[];for(let O=0,D=C.length,Y=D-1,W=O+1;O<D;O++,Y++,W++)Y===D&&(Y=0),W===D&&(W=0),he[O]=j(C[O],C[Y],C[W]);ie.push(he),te=te.concat(he)}if(m===0)ae=En.triangulateShape(F,N);else{let B=[],S=[];for(let C=0;C<m;C++){let O=C/m,D=p*Math.cos(O*Math.PI/2),Y=g*Math.sin(O*Math.PI/2)+f;for(let W=0,X=F.length;W<X;W++){let oe=z(F[W],q[W],Y);de(oe.x,oe.y,-D),O===0&&B.push(oe)}for(let W=0,X=k;W<X;W++){let oe=N[W];he=ie[W];let pe=[];for(let ce=0,ge=oe.length;ce<ge;ce++){let Q=z(oe[ce],he[ce],Y);de(Q.x,Q.y,-D),O===0&&pe.push(Q)}O===0&&S.push(pe)}}ae=En.triangulateShape(B,S)}let Z=ae.length,J=g+f;for(let B=0;B<H;B++){let S=d?z(L[B],te[B],J):L[B];R?(b.copy(y.normals[0]).multiplyScalar(S.x),M.copy(y.binormals[0]).multiplyScalar(S.y),T.copy(x[0]).add(b).add(M),de(T.x,T.y,T.z)):de(S.x,S.y,0)}for(let B=1;B<=h;B++)for(let S=0;S<H;S++){let C=d?z(L[S],te[S],J):L[S];R?(b.copy(y.normals[B]).multiplyScalar(C.x),M.copy(y.binormals[B]).multiplyScalar(C.y),T.copy(x[B]).add(b).add(M),de(T.x,T.y,T.z)):de(C.x,C.y,u/h*B)}for(let B=m-1;B>=0;B--){let S=B/m,C=p*Math.cos(S*Math.PI/2),O=g*Math.sin(S*Math.PI/2)+f;for(let D=0,Y=F.length;D<Y;D++){let W=z(F[D],q[D],O);de(W.x,W.y,u+C)}for(let D=0,Y=N.length;D<Y;D++){let W=N[D];he=ie[D];for(let X=0,oe=W.length;X<oe;X++){let pe=z(W[X],he[X],O);R?de(pe.x,pe.y+x[h-1].y,x[h-1].x+C):de(pe.x,pe.y,u+C)}}}function ne(B,S){let C=B.length;for(;--C>=0;){let O=C,D=C-1;D<0&&(D=B.length-1);for(let Y=0,W=h+2*m;Y<W;Y++){let X=H*Y,oe=H*(Y+1);A(S+O+X,S+D+X,S+D+oe,S+O+oe)}}}function de(B,S,C){c.push(B),c.push(S),c.push(C)}function xe(B,S,C){E(B),E(S),E(C);let O=i.length/3,D=_.generateTopUV(n,i,O-3,O-2,O-1);V(D[0]),V(D[1]),V(D[2])}function A(B,S,C,O){E(B),E(S),E(O),E(S),E(C),E(O);let D=i.length/3,Y=_.generateSideWallUV(n,i,D-6,D-3,D-2,D-1);V(Y[0]),V(Y[1]),V(Y[3]),V(Y[1]),V(Y[2]),V(Y[3])}function E(B){i.push(c[3*B+0]),i.push(c[3*B+1]),i.push(c[3*B+2])}function V(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(d){let S=0,C=H*S;for(let O=0;O<Z;O++){let D=ae[O];xe(D[2]+C,D[1]+C,D[0]+C)}S=h+2*m,C=H*S;for(let O=0;O<Z;O++){let D=ae[O];xe(D[0]+C,D[1]+C,D[2]+C)}}else{for(let S=0;S<Z;S++){let C=ae[S];xe(C[2],C[1],C[0])}for(let S=0;S<Z;S++){let C=ae[S];xe(C[0]+H*h,C[1]+H*h,C[2]+H*h)}}n.addGroup(B,i.length/3-B,0)})(),(function(){let B=i.length/3,S=0;ne(F,S),S+=F.length;for(let C=0,O=N.length;C<O;C++){let D=N[C];ne(D,S),S+=D.length}n.addGroup(B,i.length/3-B,1)})()}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new po[i.type]().fromJSON(i)),new r(n,e.options)}},af={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new le(s,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],g=e[3*i+2],f=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(d,1-g),new le(f,1-v)]:[new le(o,1-c),new le(h,1-u),new le(p,1-g),new le(m,1-v)]}},fo=class r extends xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},go=class r extends qe{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Oe(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new w,d=new le,p=new w,g=new w,f=new w,m=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(f.x,f.y,f.z);break;default:m=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.x+=f.x,p.y+=f.y,p.z+=f.z,p.normalize(),c.push(p.x,p.y,p.z),f.copy(g)}for(let _=0;_<=t;_++){let x=n+_*h*i,y=Math.sin(x),M=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),o.push(d.x,d.y);let T=c[3*b+0]*y,R=c[3*b+1],P=c[3*b+0]*M;l.push(T,R,P)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,M=y,b=y+e.length,T=y+e.length+1,R=y+1;s.push(M,b,R),s.push(T,R,b)}this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},vo=class r extends xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$n=class r extends qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],f=[],m=[];for(let v=0;v<h;v++){let _=v*d-a;for(let x=0;x<l;x++){let y=x*u-s;g.push(y,-_,0),f.push(0,0,1),m.push(x/o),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let x=_+l*v,y=_+l*(v+1),M=_+1+l*(v+1),b=_+1+l*v;p.push(x,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},_o=class r extends qe{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new w,g=new le;for(let f=0;f<=i;f++){for(let m=0;m<=n;m++){let v=s+m/n*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let f=0;f<i;f++){let m=f*(n+1);for(let v=0;v<n;v++){let _=v+m,x=_,y=_+n+1,M=_+n+2,b=_+1;o.push(x,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xo=class r extends qe{constructor(e=new Hi([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;En.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=g.length;m<v;m++){let _=g[m];En.isClockWise(_)===!0&&(g[m]=_.reverse())}let f=En.triangulateShape(p,g);for(let m=0,v=g.length;m<v;m++){let _=g[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=f.length;m<v;m++){let _=f[m],x=_[0]+u,y=_[1]+u,M=_[2]+u;n.push(x,y,M),c+=3}}this.setIndex(n),this.setAttribute("position",new ve(i,3)),this.setAttribute("normal",new ve(s,3)),this.setAttribute("uv",new ve(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},yo=class r extends qe{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new w,d=new w,p=[],g=[],f=[],m=[];for(let v=0;v<=n;v++){let _=[],x=v/n,y=0;v===0&&a===0?y=.5/t:v===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),f.push(d.x,d.y,d.z),m.push(b+y,1-x),_.push(l++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let x=h[v][_+1],y=h[v][_],M=h[v+1][_],b=h[v+1][_+1];(v!==0||a>0)&&p.push(x,y,b),(v!==n-1||c<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mo=class r extends xi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},kr=class r extends qe{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let f=g/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(f),u.y=(e+t*Math.cos(m))*Math.sin(f),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(f),h.y=e*Math.sin(f),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let f=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,v=(i+1)*(p-1)+g,_=(i+1)*p+g;a.push(f,m,_),a.push(m,v,_)}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},So=class r extends qe{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new w,d=new w,p=new w,g=new w,f=new w,m=new w,v=new w;for(let x=0;x<=n;++x){let y=x/n*s*Math.PI*2;_(y,s,a,e,p),_(y+.01,s,a,e,g),m.subVectors(g,p),v.addVectors(g,p),f.crossVectors(m,v),v.crossVectors(f,m),f.normalize(),v.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,T=-t*Math.cos(b),R=t*Math.sin(b);u.x=p.x+(T*v.x+R*f.x),u.y=p.y+(T*v.y+R*f.y),u.z=p.z+(T*v.z+R*f.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(x/n),h.push(M/i)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let M=(i+1)*(x-1)+(y-1),b=(i+1)*x+(y-1),T=(i+1)*x+y,R=(i+1)*(x-1)+y;o.push(M,b,R),o.push(b,T,R)}function _(x,y,M,b,T){let R=Math.cos(x),P=Math.sin(x),L=M/y*x,N=Math.cos(L);T.x=b*(2+N)*.5*R,T.y=b*(2+N)*P*.5,T.z=b*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Hr=class r extends qe{constructor(e=new Ns(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,c=new w,l=new le,h=new w,u=[],d=[],p=[],g=[];function f(m){h=e.getPointAt(m/t,h);let v=a.normals[m],_=a.binormals[m];for(let x=0;x<=i;x++){let y=x/i*Math.PI*2,M=Math.sin(y),b=-Math.cos(y);c.x=b*v.x+M*_.x,c.y=b*v.y+M*_.y,c.z=b*v.z+M*_.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)f(m);f(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=i;v++)l.x=m/t,l.y=v/i,p.push(l.x,l.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=i;v++){let _=(i+1)*(m-1)+(v-1),x=(i+1)*m+(v-1),y=(i+1)*m+v,M=(i+1)*(m-1)+v;g.push(_,x,M),g.push(x,y,M)}})()})(),this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new po[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},bo=class extends qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new w,s=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,g=d+u.count;p<g;p+=3)for(let f=0;f<3;f++){let m=o.getX(p+f),v=o.getX(p+(f+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Fu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Fu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Fu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Wv=Object.freeze({__proto__:null,BoxGeometry:Fi,CapsuleGeometry:so,CircleGeometry:ao,ConeGeometry:oo,CylinderGeometry:Ps,DodecahedronGeometry:lo,EdgesGeometry:co,ExtrudeGeometry:zr,IcosahedronGeometry:fo,LatheGeometry:go,OctahedronGeometry:vo,PlaneGeometry:$n,PolyhedronGeometry:xi,RingGeometry:_o,ShapeGeometry:xo,SphereGeometry:yo,TetrahedronGeometry:Mo,TorusGeometry:kr,TorusKnotGeometry:So,TubeGeometry:Hr,WireframeGeometry:bo});var At=class extends Wt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dt=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var To=class extends Wt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends Wt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function of(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function lf(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function Ou(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Gd(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Qn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:s=e,o=2*t-n;break;case Jl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,c=2*n-t;break;case Jl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),f=g*g,m=f*g,v=-d*m+2*d*f-d*g,_=(1+d)*m+(-1.5-2*d)*f+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*f+.5*g,y=p*m-p*f;for(let M=0;M!==o;++M)s[M]=v*a[h+M]+_*a[l+M]+x*a[c+M]+y*a[u+M];return s}},Ao=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Ro=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Di:t=this.InterpolantFactoryMethodDiscrete;break;case Ui:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Di;case this.InterpolantFactoryMethodLinear:return Ui;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&of(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Za,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[u+p]||g!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Gt.prototype.ValueTypeName="",Gt.prototype.TimeBufferType=Float32Array,Gt.prototype.ValueBufferType=Float32Array,Gt.prototype.DefaultInterpolation=Ui;var jn=class extends Gt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="bool",jn.prototype.ValueBufferType=Array,jn.prototype.DefaultInterpolation=Di,jn.prototype.InterpolantFactoryMethodLinear=void 0,jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}};ks.prototype.ValueTypeName="color";var Cn=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}};Cn.prototype.ValueTypeName="number";var Co=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Lt.slerpFlat(s,0,a,l-o,a,l,c);return s}},In=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}};In.prototype.ValueTypeName="quaternion",In.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Gt{constructor(e,t,n){super(e,t,n)}};qn.prototype.ValueTypeName="string",qn.prototype.ValueBufferType=Array,qn.prototype.DefaultInterpolation=Di,qn.prototype.InterpolantFactoryMethodLinear=void 0,qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}};Pn.prototype.ValueTypeName="vector";var Hs=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(cf(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Gt.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=lf(c);c=Ou(c,1,h),l=Ou(l,1,h),i||c[0]!==0||(c.push(s),l.push(l[0])),a.push(new Cn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,g){if(d.length!==0){let f=[],m=[];Gd(d,f,m,p),f.length!==0&&g.push(new h(u,f,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let g=0;g<u[p].morphTargets.length;g++)d[u[p].morphTargets[g]]=-1;for(let g in d){let f=[],m=[];for(let v=0;v!==u[p].morphTargets.length;++v){let _=u[p];f.push(_.time),m.push(_.morphTarget===g?1:0)}i.push(new Cn(".morphTargetInfluence["+g+"]",f,m))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Pn,d+".position",u,"pos",i),n(In,d+".quaternion",u,"rot",i),n(Pn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cn;case"vector":case"vector2":case"vector3":case"vector4":return Pn;case"color":return ks;case"quaternion":return In;case"bool":case"boolean":return jn;case"string":return qn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];Gd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var An={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Io=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vd=new Io,fn=class{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wn={},rc=class extends Error{constructor(e,t){super(e),this.response=t}},Vi=class extends fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=An.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Wn[e]!==void 0)return void Wn[e].push({onLoad:t,onProgress:n,onError:i});Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Wn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,f=0,m=new ReadableStream({start(v){(function _(){u.read().then(({done:x,value:y})=>{if(x)v.close();else{f+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:f,total:p});for(let b=0,T=h.length;b<T;b++){let R=h[b];R.onProgress&&R.onProgress(M)}v.enqueue(y),_()}},x=>{v.error(x)})})()}});return new Response(m)}throw new rc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{An.add(`file:${e}`,l);let h=Wn[e];delete Wn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Wn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Wn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,Po=class extends fn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=An.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Sr.get(a);u===void 0&&(u=[],Sr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Er("img");function c(){h(),t&&t(this);let u=Sr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Sr.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),An.remove(`image:${e}`);let d=Sr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),An.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Gs=class extends fn{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new vi,o=new Vi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(i===void 0)return void console.error(h);i(h)}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:Rn,a.wrapT=l.wrapT!==void 0?l.wrapT:Rn,a.magFilter=l.magFilter!==void 0?l.magFilter:ht,a.minFilter=l.minFilter!==void 0?l.minFilter:ht,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=vn),l.mipmapCount===1&&(a.minFilter=ht),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,i),a}},ei=class extends fn{constructor(e){super(e)}load(e,t,n,i){let s=new _t,a=new Po(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Wi=class extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vs=class extends Wi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wl=new Me,Bu=new w,zu=new w,Ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=class extends Ws{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Ni*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xs=class extends Wi{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ku=new Me,us=new w,Xl=new w,ac=class extends Ws{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),us.setFromMatrixPosition(e.matrixWorld),n.position.copy(us),Xl.copy(n.position),Xl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xl),n.updateMatrixWorld(),i.makeTranslation(-us.x,-us.y,-us.z),ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,n.coordinateSystem,n.reversedDepth)}},js=class extends Wi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ac}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gn=class extends Ir{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=class extends Ws{constructor(){super(new gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends Wi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qs=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var jl=new WeakMap,Ys=class extends fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=An.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(l=>{if(jl.has(a)!==!0)return t&&t(l),s.manager.itemEnd(e),l;i&&i(jl.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return An.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),jl.set(c,l),An.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});An.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xv=new Me,jv=new Me,qv=new Me;var Lo=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yv=new w,Zv=new Lt,Kv=new w,Jv=new w,$v=new w;var Qv=new w,e_=new Lt,t_=new w,n_=new w;var Qc="\\[\\]\\.:\\/",hf=new RegExp("["+Qc+"]","g"),ql="[^"+Qc+"]",uf="[^"+Qc.replace("\\.","")+"]",df=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ql)+/(WCOD+)?/.source.replace("WCOD",uf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql)+"$"),pf=["material","materials","bones","map"],et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hf,"")}static parseTrackName(e){let t=df.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);pf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=class{constructor(r,e,t){let n=t||et.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray],et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);var Hu=new Me,Zs=class{constructor(e,t,n=0,i=1/0){this.ray=new mi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(Gu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)lc(e[i],this,n,t);return n.sort(Gu),n}};function Gu(r,e){return r.distance-e.distance}function lc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)lc(s[a],e,t,!0)}}var r_=new le;var s_=new w,a_=new w,o_=new w,l_=new w,c_=new w,h_=new w,u_=new w;var d_=new w;var p_=new w,m_=new Me,f_=new Me;var g_=new w,v_=new Ee,__=new Ee;var x_=new w,y_=new w,M_=new w;var S_=new w,b_=new Ir;var T_=new Bt;var w_=new w;function eh(r,e,t,n){let i=(function(s){switch(s){case Dn:case mc:return{byteLength:1,components:1};case jr:case fc:case _n:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case qi:case Vo:case Ut:return{byteLength:4,components:1};case gc:case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case jo:case qo:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case rn:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ff(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ne={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Un={basic:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Nt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Nt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Nt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Nt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Nt([me.points,me.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Nt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Nt([me.common,me.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Nt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Nt([me.sprite,me.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:Nt([me.common,me.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:Nt([me.lights,me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Un.physical={uniforms:Nt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var $o={r:0,b:0,g:0},Ki=new mn,gf=new Me;function vf(r,e,t,n,i,s,a){let o=new Ee(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function g(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function f(m,v){m.getRGB($o,Jc(r)),n.buffers.color.setClear($o.r,$o.g,$o.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,f(o,h)},render:function(m){let v=!1,_=g(m);_===null?f(o,h):_&&_.isColor&&(f(_,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Qs)?(l===void 0&&(l=new He(new Fi(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Zi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Ki.copy(v.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(Ki)),l.material.toneMapped=Xe.getTransfer(_.colorSpace)!==$e,u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new He(new $n(2,2),new Ht({name:"BackgroundMaterial",uniforms:Zi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(_.colorSpace)!==$e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function _f(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function l(v){let _=[],x=[],y=[];for(let M=0;M<t;M++)_[M]=0,x[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:x,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,x=v.length;_<x;_++)v[_]=0}function u(v){d(v,0)}function d(v,_){let x=s.newAttributes,y=s.enabledAttributes,M=s.attributeDivisors;x[v]=1,y[v]===0&&(r.enableVertexAttribArray(v),y[v]=1),M[v]!==_&&(r.vertexAttribDivisor(v,_),M[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let x=0,y=_.length;x<y;x++)_[x]!==v[x]&&(r.disableVertexAttribArray(x),_[x]=0)}function g(v,_,x,y,M,b,T){T===!0?r.vertexAttribIPointer(v,_,x,M,b):r.vertexAttribPointer(v,_,x,y,M,b)}function f(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,_,x,y,M){let b=!1,T=(function(R,P,L){let N=L.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let k=U[P.id];k===void 0&&(k={},U[P.id]=k);let F=k[N];return F===void 0&&(F=l(r.createVertexArray()),k[N]=F),F})(y,x,_);s!==T&&(s=T,o(s.object)),b=(function(R,P,L,N){let U=s.attributes,k=P.attributes,F=0,z=L.getAttributes();for(let H in z)if(z[H].location>=0){let j=U[H],q=k[H];if(q===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),j===void 0||j.attribute!==q||q&&j.data!==q.data)return!0;F++}return s.attributesNum!==F||s.index!==N})(v,y,x,M),b&&(function(R,P,L,N){let U={},k=P.attributes,F=0,z=L.getAttributes();for(let H in z)if(z[H].location>=0){let j=k[H];j===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let q={};q.attribute=j,j&&j.data&&(q.data=j.data),U[H]=q,F++}s.attributes=U,s.attributesNum=F,s.index=N})(v,y,x,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(R,P,L,N){h();let U=N.attributes,k=L.getAttributes(),F=P.defaultAttributeValues;for(let z in k){let H=k[z];if(H.location>=0){let j=U[z];if(j===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),j!==void 0){let q=j.normalized,ie=j.itemSize,he=e.get(j);if(he===void 0)continue;let ae=he.buffer,te=he.type,Z=he.bytesPerElement,J=te===r.INT||te===r.UNSIGNED_INT||j.gpuType===Vo;if(j.isInterleavedBufferAttribute){let ne=j.data,de=ne.stride,xe=j.offset;if(ne.isInstancedInterleavedBuffer){for(let A=0;A<H.locationSize;A++)d(H.location+A,ne.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let A=0;A<H.locationSize;A++)u(H.location+A);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let A=0;A<H.locationSize;A++)g(H.location+A,ie/H.locationSize,te,q,de*Z,(xe+ie/H.locationSize*A)*Z,J)}else{if(j.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)d(H.location+ne,j.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ne=0;ne<H.locationSize;ne++)u(H.location+ne);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let ne=0;ne<H.locationSize;ne++)g(H.location+ne,ie/H.locationSize,te,q,ie*Z,ie/H.locationSize*ne*Z,J)}}else if(F!==void 0){let q=F[z];if(q!==void 0)switch(q.length){case 2:r.vertexAttrib2fv(H.location,q);break;case 3:r.vertexAttrib3fv(H.location,q);break;case 4:r.vertexAttrib4fv(H.location,q);break;default:r.vertexAttrib1fv(H.location,q)}}}}p()})(v,_,x,y),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:f,resetDefaultState:m,dispose:function(){f();for(let v in n){let _=n[v];for(let x in _){let y=_[x];for(let M in y)c(y[M].object),delete y[M];delete _[x]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let _=n[v.id];for(let x in _){let y=_[x];for(let M in y)c(y[M].object),delete y[M];delete _[x]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let _ in n){let x=n[_];if(x[v.id]===void 0)continue;let y=x[v.id];for(let M in y)c(y[M].object),delete y[M];delete x[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function xf(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function yf(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===rn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Dn&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Ut&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Mf(r){let e=this,t=null,n=0,i=!1,s=!1,a=new wn,o=new Ue,c={value:null,needsUpdate:!1};function l(h,u,d,p){let g=h!==null?h.length:0,f=null;if(g!==0){if(f=c.value,p!==!0||f===null){let m=d+4*g,v=u.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,x=d;_!==g;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(f,x),f[x+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,f=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!f)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,_=4*v,x=m.clippingState||null;c.value=x,x=l(p,u,_,d);for(let y=0;y!==_;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}}}function Sf(r){let e=new WeakMap;function t(i,s){return s===Wr?i.mapping=Vr:s===Ho&&(i.mapping=Xi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Wr||s===Ho){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new to(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Wd=[.125,.215,.35,.446,.526,.582],ra=20,th=new gn,Xd=new Ee,nh=null,ih=0,rh=0,sh=!1,$i=(1+Math.sqrt(5))/2,Zr=1/$i,jd=[new w(-$i,Zr,0),new w($i,Zr,0),new w(-Zr,0,$i),new w(Zr,0,$i),new w(0,$i,-Zr),new w(0,$i,Zr),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],bf=new w,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=bf}=s;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nh,ih,rh),this._renderer.xr.enabled=sh,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:_n,format:rn,colorSpace:xt,depthBuffer:!1},i=qd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Wd.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let g=1/p;d>a-4?g=Wd[d-a+4-1]:d===0&&(g=0),l.push(g);let f=1/(p-2),m=-f,v=1+f,_=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,y=6,M=3,b=2,T=1,R=new Float32Array(M*y*x),P=new Float32Array(b*y*x),L=new Float32Array(T*y*x);for(let U=0;U<x;U++){let k=U%3*2/3-1,F=U>2?0:-1,z=[k,F,0,k+2/3,F,0,k+2/3,F+1,0,k,F,0,k+2/3,F+1,0,k,F+1,0];R.set(z,M*y*U),P.set(_,b*y*U);let H=[U,U,U,U,U,U];L.set(H,T*y*U)}let N=new qe;N.setAttribute("position",new dt(R,M)),N.setAttribute("uv",new dt(P,b)),N.setAttribute("faceIndex",new dt(L,T)),o.push(N),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ra),h=new w(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:ra,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,th)}_sceneToCubeUV(e,t,n,i,s){let a=new Et(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Xd),l.toneMapping=ii,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new kt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),p=new He(new Fi,d),g=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,g=!0):(d.color.copy(Xd),g=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[m],s.y,s.z)):v===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[m]));let _=this._cubeSize;Qo(i,v*_,m>2?_:0,_,_),l.setRenderTarget(i),g&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Vr||e.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Qo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,th)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jd[(i-s-1)%jd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new He(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/p,f=isFinite(s)?1+Math.floor(3*g):ra;f>ra&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<ra;++y){let M=y/g,b=Math.exp(-M*M/2);m.push(b),y===0?v+=b:y<f&&(v+=2*b)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;u.envMap.value=e.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let x=this._sizeLods[i];Qo(t,3*x*(i>_-4?i-_+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(h,th)}};function qd(r,e,t){let n=new nn(r,e,t);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Yd(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Zd(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function fh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tf(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Wr||s===Ho,o=s===Vr||s===Xi;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new tl(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new tl(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function wf(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ef(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let f=h.array;d=h.version;for(let m=0,v=f.length;m<v;m+=3){let _=f[m+0],x=f[m+1],y=f[m+2];l.push(_,x,x,y,y,_)}}else{if(u===void 0)return;{let f=u.array;d=u.version;for(let m=0,v=f.length/3-1;m<v;m+=3){let _=m+0,x=m+1,y=m+2;l.push(_,x,x,y,y,_)}}}let p=new(Kc(l)?ys:xs)(l,1);p.version=d;let g=s.get(c);g&&e.remove(g),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Af(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function Rf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Cf(r,e,t){let n=new WeakMap,i=new je;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let R=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*y*4*h),b=new _s(M,x,y,h);b.type=Ut,b.needsUpdate=!0;let T=4*_;for(let P=0;P<h;P++){let L=f[P],N=m[P],U=v[P],k=x*y*4*P;for(let F=0;F<L.count;F++){let z=F*T;d===!0&&(i.fromBufferAttribute(L,F),M[k+z+0]=i.x,M[k+z+1]=i.y,M[k+z+2]=i.z,M[k+z+3]=0),p===!0&&(i.fromBufferAttribute(N,F),M[k+z+4]=i.x,M[k+z+5]=i.y,M[k+z+6]=i.z,M[k+z+7]=0),g===!0&&(i.fromBufferAttribute(U,F),M[k+z+8]=i.x,M[k+z+9]=i.y,M[k+z+10]=i.z,M[k+z+11]=U.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new le(x,y)},n.set(a,u),a.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function If(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var mp=new _t,Kd=new Cs(1,1),fp=new _s,gp=new Qa,vp=new Ms,Jd=[],$d=[],Qd=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Jr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Jd[i];if(s===void 0&&(s=new Float32Array(i),Jd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function yt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function il(r,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Pf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Lf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function Df(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function Uf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function Nf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;tp.set(n),r.uniformMatrix2fv(this.addr,!1,tp),Mt(t,n)}}function Ff(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;ep.set(n),r.uniformMatrix3fv(this.addr,!1,ep),Mt(t,n)}}function Of(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Qd.set(n),r.uniformMatrix4fv(this.addr,!1,Qd),Mt(t,n)}}function Bf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function zf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function kf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function Hf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function Gf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Vf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function Wf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function Xf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function jf(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Kd.compareFunction=Zc,s=Kd):s=mp,t.setTexture2D(e||s,i)}function qf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gp,i)}function Yf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vp,i)}function Zf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fp,i)}function Kf(r,e){r.uniform1fv(this.addr,e)}function Jf(r,e){let t=Jr(e,this.size,2);r.uniform2fv(this.addr,t)}function $f(r,e){let t=Jr(e,this.size,3);r.uniform3fv(this.addr,t)}function Qf(r,e){let t=Jr(e,this.size,4);r.uniform4fv(this.addr,t)}function eg(r,e){let t=Jr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function tg(r,e){let t=Jr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ng(r,e){let t=Jr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ig(r,e){r.uniform1iv(this.addr,e)}function rg(r,e){r.uniform2iv(this.addr,e)}function sg(r,e){r.uniform3iv(this.addr,e)}function ag(r,e){r.uniform4iv(this.addr,e)}function og(r,e){r.uniform1uiv(this.addr,e)}function lg(r,e){r.uniform2uiv(this.addr,e)}function cg(r,e){r.uniform3uiv(this.addr,e)}function hg(r,e){r.uniform4uiv(this.addr,e)}function ug(r,e,t){let n=this.cache,i=e.length,s=il(t,i);yt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||mp,s[a])}function dg(r,e,t){let n=this.cache,i=e.length,s=il(t,i);yt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||gp,s[a])}function pg(r,e,t){let n=this.cache,i=e.length,s=il(t,i);yt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||vp,s[a])}function mg(r,e,t){let n=this.cache,i=e.length,s=il(t,i);yt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||fp,s[a])}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Pf;case 35664:return Lf;case 35665:return Df;case 35666:return Uf;case 35674:return Nf;case 35675:return Ff;case 35676:return Of;case 5124:case 35670:return Bf;case 35667:case 35671:return zf;case 35668:case 35672:return kf;case 35669:case 35673:return Hf;case 5125:return Gf;case 36294:return Vf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return Zf}})(t.type)}},lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Kf;case 35664:return Jf;case 35665:return $f;case 35666:return Qf;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return rg;case 35668:case 35672:return sg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}})(t.type)}},ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function np(r,e){r.seq.push(e),r.map[e.id]=e}function fg(r,e,t){let n=r.name,i=n.length;for(ah.lastIndex=0;;){let s=ah.exec(n),a=ah.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){np(t,l===void 0?new oh(o,r,e):new lh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ch(o),np(t,h)),t=h}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);fg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ip(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var gg=0,rp=new Ue;function sp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let g=p+1;h.push(`${g===c?">":" "} ${g}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function vg(r,e){let t=(function(n){Xe._getMatrix(rp,Xe.workingColorSpace,n);let i=`mat3( ${rp.elements.map(s=>s.toFixed(4))} )`;switch(Xe.getTransfer(n)){case gs:return[i,"LinearTransferOETF"];case $e:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _g(r,e){let t;switch(e){case fd:t="Linear";break;case gd:t="Reinhard";break;case vd:t="Cineon";break;case ko:t="ACESFilmic";break;case xd:t="AgX";break;case yd:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new w;function xg(){return Xe.getLuminanceCoefficients(el),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${el.x.toFixed(4)}, ${el.y.toFixed(4)}, ${el.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sa(r){return r!==""}function ap(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function op(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(r){return r.replace(yg,Sg)}var Mg=new Map;function Sg(r,e){let t=Ne[e];if(t===void 0){let n=Mg.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return hh(t)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(r){return r.replace(bg,Tg)}function Tg(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function cp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wg(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(N){let U="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===Ks?U="SHADOWMAP_TYPE_PCF":N.shadowMapType===Xu?U="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===Ln&&(U="SHADOWMAP_TYPE_VSM"),U})(t),l=(function(N){let U="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case Vr:case Xi:U="ENVMAP_TYPE_CUBE";break;case Qs:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),h=(function(N){let U="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===Xi&&(U="ENVMAP_MODE_REFRACTION"),U})(t),u=(function(N){let U="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case dd:U="ENVMAP_BLENDING_MULTIPLY";break;case pd:U="ENVMAP_BLENDING_MIX";break;case md:U="ENVMAP_BLENDING_ADD"}return U})(t),d=(function(N){let U=N.envMapCubeUVHeight;if(U===null)return null;let k=Math.log2(U)-2,F=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,k),112)),texelHeight:F,maxMip:k}})(t),p=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)})(t),g=(function(N){let U=[];for(let k in N){let F=N[k];F!==!1&&U.push("#define "+k+" "+F)}return U.join(`
`)})(s),f=i.createProgram(),m,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),v.length>0&&(v+=`
`)):(m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),v=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?Ne.tonemapping_pars_fragment:"",t.toneMapping!==ii?_g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,vg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=hh(a),a=ap(a,t),a=op(a,t),o=hh(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+a,y=_+v+o,M=ip(i,i.VERTEX_SHADER,x),b=ip(i,i.FRAGMENT_SHADER,y);function T(N){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(f)||"",k=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(b)||"",z=U.trim(),H=k.trim(),j=F.trim(),q=!0,ie=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,M,b);else{let he=sp(i,M,"vertex"),ae=sp(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+he+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):H!==""&&j!==""||(ie=!1);ie&&(N.diagnostics={runnable:q,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:v}})}i.deleteShader(M),i.deleteShader(b),R=new Kr(i,f),P=(function(U,k){let F={},z=U.getProgramParameter(k,U.ACTIVE_ATTRIBUTES);for(let H=0;H<z;H++){let j=U.getActiveAttrib(k,H),q=j.name,ie=1;j.type===U.FLOAT_MAT2&&(ie=2),j.type===U.FLOAT_MAT3&&(ie=3),j.type===U.FLOAT_MAT4&&(ie=4),F[q]={type:j.type,location:U.getAttribLocation(k,q),locationSize:ie}}return F})(i,f)}let R,P;i.attachShader(f,M),i.attachShader(f,b),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return R===void 0&&T(this),R},this.getAttributes=function(){return P===void 0&&T(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(f,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=b,this}var Eg=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}};function Ag(r,e,t,n,i,s,a){let o=new Cr,c=new uh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,_,x,y){let M=x.fog,b=y.geometry,T=m.isMeshStandardMaterial?x.environment:null,R=(m.isMeshStandardMaterial?t:e).get(m.envMap||T),P=R&&R.mapping===Qs?R.image.height:null,L=g[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let N=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,U=N!==void 0?N.length:0,k,F,z,H,j=0;if(b.morphAttributes.position!==void 0&&(j=1),b.morphAttributes.normal!==void 0&&(j=2),b.morphAttributes.color!==void 0&&(j=3),L){let Tt=Un[L];k=Tt.vertexShader,F=Tt.fragmentShader}else k=m.vertexShader,F=m.fragmentShader,c.update(m),z=c.getVertexShaderID(m),H=c.getFragmentShaderID(m);let q=r.getRenderTarget(),ie=r.state.buffers.depth.getReversed(),he=y.isInstancedMesh===!0,ae=y.isBatchedMesh===!0,te=!!m.map,Z=!!m.matcap,J=!!R,ne=!!m.aoMap,de=!!m.lightMap,xe=!!m.bumpMap,A=!!m.normalMap,E=!!m.displacementMap,V=!!m.emissiveMap,B=!!m.metalnessMap,S=!!m.roughnessMap,C=m.anisotropy>0,O=m.clearcoat>0,D=m.dispersion>0,Y=m.iridescence>0,W=m.sheen>0,X=m.transmission>0,oe=C&&!!m.anisotropyMap,pe=O&&!!m.clearcoatMap,ce=O&&!!m.clearcoatNormalMap,ge=O&&!!m.clearcoatRoughnessMap,Q=Y&&!!m.iridescenceMap,se=Y&&!!m.iridescenceThicknessMap,Te=W&&!!m.sheenColorMap,Ae=W&&!!m.sheenRoughnessMap,Fe=!!m.specularMap,fe=!!m.specularColorMap,be=!!m.specularIntensityMap,Re=X&&!!m.transmissionMap,ut=X&&!!m.thicknessMap,ye=!!m.gradientMap,Ye=!!m.alphaMap,Be=m.alphaTest>0,bt=!!m.alphaHash,Jt=!!m.extensions,G=ii;m.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(G=r.toneMapping));let pt={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:k,fragmentShader:F,defines:m.defines,customVertexShaderID:z,customFragmentShaderID:H,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ae,batchingColor:ae&&y._colorsTexture!==null,instancing:he,instancingColor:he&&y.instanceColor!==null,instancingMorph:he&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:xt,alphaToCoverage:!!m.alphaToCoverage,map:te,matcap:Z,envMap:J,envMapMode:J&&R.mapping,envMapCubeUVHeight:P,aoMap:ne,lightMap:de,bumpMap:xe,normalMap:A,displacementMap:d&&E,emissiveMap:V,normalMapObjectSpace:A&&m.normalMapType===Ad,normalMapTangentSpace:A&&m.normalMapType===Ed,metalnessMap:B,roughnessMap:S,anisotropy:C,anisotropyMap:oe,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:ce,clearcoatRoughnessMap:ge,dispersion:D,iridescence:Y,iridescenceMap:Q,iridescenceThicknessMap:se,sheen:W,sheenColorMap:Te,sheenRoughnessMap:Ae,specularMap:Fe,specularColorMap:fe,specularIntensityMap:be,transmission:X,transmissionMap:Re,thicknessMap:ut,gradientMap:ye,opaque:m.transparent===!1&&m.blending===Js&&m.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Be,alphaHash:bt,combine:m.combine,mapUv:te&&f(m.map.channel),aoMapUv:ne&&f(m.aoMap.channel),lightMapUv:de&&f(m.lightMap.channel),bumpMapUv:xe&&f(m.bumpMap.channel),normalMapUv:A&&f(m.normalMap.channel),displacementMapUv:E&&f(m.displacementMap.channel),emissiveMapUv:V&&f(m.emissiveMap.channel),metalnessMapUv:B&&f(m.metalnessMap.channel),roughnessMapUv:S&&f(m.roughnessMap.channel),anisotropyMapUv:oe&&f(m.anisotropyMap.channel),clearcoatMapUv:pe&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:ce&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&f(m.sheenRoughnessMap.channel),specularMapUv:Fe&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:be&&f(m.specularIntensityMap.channel),transmissionMapUv:Re&&f(m.transmissionMap.channel),thicknessMapUv:ut&&f(m.thicknessMap.channel),alphaMapUv:Ye&&f(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(A||C),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!b.attributes.uv&&(te||Ye),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:y.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:G,decodeVideoTexture:te&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===$e,decodeVideoTextureEmissive:V&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===$e,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===vt,flipSided:m.side===Zt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Jt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&m.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)v.push(_),v.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(v,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=g[m.type],_;if(v){let x=Un[v];_=Bd.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,v){let _;for(let x=0,y=h.length;x<y;x++){let M=h[x];if(M.cacheKey===v){_=M,++_.usedTimes;break}}return _===void 0&&(_=new wg(r,v,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes===0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){c.remove(m)},programs:h,dispose:function(){c.dispose()}}}function Rg(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Cg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function hp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function up(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Cg),n.length>1&&n.sort(o||hp),i.length>1&&i.sort(o||hp)}}}function Ig(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new up,r.set(e,[i])):t>=n.length?(i=new up,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Pg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ee};break;case"SpotLight":t={position:new w,direction:new w,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new w,halfWidth:new w,halfHeight:new w}}return r[e.id]=t,t}}}var Lg=0;function Dg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ug(r){let e=new Pg,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let i=new w,s=new Me,a=new Me;return{setup:function(o){let c=0,l=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let u=0,d=0,p=0,g=0,f=0,m=0,v=0,_=0,x=0,y=0,M=0;o.sort(Dg);for(let T=0,R=o.length;T<R;T++){let P=o[T],L=P.color,N=P.intensity,U=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=L.r*N,l+=L.g*N,h+=L.b*N;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],N);M++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,H=t.get(P);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=P.shadow.matrix,m++}n.directional[u]=F,u++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(L).multiplyScalar(N),F.distance=U,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[p]=F;let z=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,z.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[p]=z.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.spotShadow[p]=H,n.spotShadowMap[p]=k,_++}p++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(L).multiplyScalar(N),F.halfWidth.set(.5*P.width,0,0),F.halfHeight.set(0,.5*P.height,0),n.rectArea[g]=F,g++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let z=P.shadow,H=t.get(P);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,n.pointShadow[d]=H,n.pointShadowMap[d]=k,n.pointShadowMatrix[d]=P.shadow.matrix,v++}n.point[d]=F,d++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(N),F.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[f]=F,f++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===g&&b.hemiLength===f&&b.numDirectionalShadows===m&&b.numPointShadows===v&&b.numSpotShadows===_&&b.numSpotMaps===x&&b.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=g,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+x-y,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=m,b.numPointShadows=v,b.numSpotShadows=_,b.numSpotMaps=x,b.numLightProbes=M,n.version=Lg++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,g=c.matrixWorldInverse;for(let f=0,m=o.length;f<m;f++){let v=o[f];if(v.isDirectionalLight){let _=n.directional[l];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),l++}else if(v.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),p++}}},state:n}}function dp(r){let e=new Ug(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Ng(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new dp(r),e.set(t,[s])):n>=i.length?(s=new dp(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function Fg(r,e,t){let n=new _i,i=new le,s=new le,a=new je,o=new To({depthPacking:wd}),c=new wo,l={},h=t.maxTextureSize,u={[yi]:Zt,[Zt]:yi,[vt]:vt},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new He(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let v=this.type;function _(b,T){let R=e.update(f);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new nn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,R,d,f,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,R,p,f,null)}function x(b,T,R,P){let L=null,N=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)L=N;else if(L=R.isPointLight===!0?c:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=L.uuid,k=T.uuid,F=l[U];F===void 0&&(F={},l[U]=F);let z=F[k];z===void 0&&(z=L.clone(),F[k]=z,T.addEventListener("dispose",M)),L=z}return L.visible=T.visible,L.wireframe=T.wireframe,L.side=P===Ln?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],L.alphaMap=T.alphaMap,L.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,L.map=T.map,L.clipShadows=T.clipShadows,L.clippingPlanes=T.clippingPlanes,L.clipIntersection=T.clipIntersection,L.displacementMap=T.displacementMap,L.displacementScale=T.displacementScale,L.displacementBias=T.displacementBias,L.wireframeLinewidth=T.wireframeLinewidth,L.linewidth=T.linewidth,R.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(r.properties.get(L).light=R),L}function y(b,T,R,P,L){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ln)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let U=e.update(b),k=b.material;if(Array.isArray(k)){let F=U.groups;for(let z=0,H=F.length;z<H;z++){let j=F[z],q=k[j.materialIndex];if(q&&q.visible){let ie=x(b,q,P,L);b.onBeforeShadow(r,b,T,R,U,ie,j),r.renderBufferDirect(R,null,U,ie,b,j),b.onAfterShadow(r,b,T,R,U,ie,j)}}}else if(k.visible){let F=x(b,k,P,L);b.onBeforeShadow(r,b,T,R,U,F,null),r.renderBufferDirect(R,null,U,F,b,null),b.onAfterShadow(r,b,T,R,U,F,null)}}let N=b.children;for(let U=0,k=N.length;U<k;U++)y(N[U],T,R,P,L)}function M(b){b.target.removeEventListener("dispose",M);for(let T in l){let R=l[T],P=b.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let P=r.getRenderTarget(),L=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=v!==Ln&&this.type===Ln,F=v===Ln&&this.type!==Ln;for(let z=0,H=b.length;z<H;z++){let j=b[z],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let ie=q.getFrameExtents();if(i.multiply(ie),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,q.mapSize.y=s.y)),q.map===null||k===!0||F===!0){let ae=this.type!==Ln?{minFilter:qt,magFilter:qt}:{};q.map!==null&&q.map.dispose(),q.map=new nn(i.x,i.y,ae),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();let he=q.getViewportCount();for(let ae=0;ae<he;ae++){let te=q.getViewport(ae);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),U.viewport(a),q.updateMatrices(j,ae),n=q.getFrustum(),y(T,R,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Ln&&_(q,R),q.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(P,L,N)}}var Og={[Do]:Uo,[No]:Bo,[Fo]:zo,[$s]:Oo,[Uo]:Do,[Bo]:No,[zo]:Fo,[Oo]:$s};function Bg(r,e){let t=new function(){let S=!1,C=new je,O=null,D=new je(0,0,0,0);return{setMask:function(Y){O===Y||S||(r.colorMask(Y,Y,Y,Y),O=Y)},setLocked:function(Y){S=Y},setClear:function(Y,W,X,oe,pe){pe===!0&&(Y*=oe,W*=oe,X*=oe),C.set(Y,W,X,oe),D.equals(C)===!1&&(r.clearColor(Y,W,X,oe),D.copy(C))},reset:function(){S=!1,O=null,D.set(-1,0,0,0)}}},n=new function(){let S=!1,C=!1,O=null,D=null,Y=null;return{setReversed:function(W){if(C!==W){let X=e.get("EXT_clip_control");W?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),C=W;let oe=Y;Y=null,this.setClear(oe)}},getReversed:function(){return C},setTest:function(W){W?J(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(W){O===W||S||(r.depthMask(W),O=W)},setFunc:function(W){if(C&&(W=Og[W]),D!==W){switch(W){case Do:r.depthFunc(r.NEVER);break;case Uo:r.depthFunc(r.ALWAYS);break;case No:r.depthFunc(r.LESS);break;case $s:r.depthFunc(r.LEQUAL);break;case Fo:r.depthFunc(r.EQUAL);break;case Oo:r.depthFunc(r.GEQUAL);break;case Bo:r.depthFunc(r.GREATER);break;case zo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}D=W}},setLocked:function(W){S=W},setClear:function(W){Y!==W&&(C&&(W=1-W),r.clearDepth(W),Y=W)},reset:function(){S=!1,O=null,D=null,Y=null,C=!1}}},i=new function(){let S=!1,C=null,O=null,D=null,Y=null,W=null,X=null,oe=null,pe=null;return{setTest:function(ce){S||(ce?J(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(ce){C===ce||S||(r.stencilMask(ce),C=ce)},setFunc:function(ce,ge,Q){O===ce&&D===ge&&Y===Q||(r.stencilFunc(ce,ge,Q),O=ce,D=ge,Y=Q)},setOp:function(ce,ge,Q){W===ce&&X===ge&&oe===Q||(r.stencilOp(ce,ge,Q),W=ce,X=ge,oe=Q)},setLocked:function(ce){S=ce},setClear:function(ce){pe!==ce&&(r.clearStencil(ce),pe=ce)},reset:function(){S=!1,C=null,O=null,D=null,Y=null,W=null,X=null,oe=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,g=null,f=null,m=null,v=null,_=null,x=null,y=new Ee(0,0,0),M=0,b=!1,T=null,R=null,P=null,L=null,N=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,F=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=F>=2);let H=null,j={},q=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),he=new je().fromArray(q),ae=new je().fromArray(ie);function te(S,C,O,D){let Y=new Uint8Array(4),W=r.createTexture();r.bindTexture(S,W),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let X=0;X<O;X++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(C,0,r.RGBA,1,1,D,0,r.RGBA,r.UNSIGNED_BYTE,Y):r.texImage2D(C+X,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Y);return W}let Z={};function J(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function ne(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}Z[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),J(r.DEPTH_TEST),n.setFunc($s),E(!1),V(cc),J(r.CULL_FACE),A(Mi);let de={[Gr]:r.FUNC_ADD,[qu]:r.FUNC_SUBTRACT,[Yu]:r.FUNC_REVERSE_SUBTRACT};de[Zu]=r.MIN,de[Ku]=r.MAX;let xe={[Ju]:r.ZERO,[$u]:r.ONE,[Qu]:r.SRC_COLOR,[td]:r.SRC_ALPHA,[od]:r.SRC_ALPHA_SATURATE,[sd]:r.DST_COLOR,[id]:r.DST_ALPHA,[ed]:r.ONE_MINUS_SRC_COLOR,[nd]:r.ONE_MINUS_SRC_ALPHA,[ad]:r.ONE_MINUS_DST_COLOR,[rd]:r.ONE_MINUS_DST_ALPHA,[ld]:r.CONSTANT_COLOR,[cd]:r.ONE_MINUS_CONSTANT_COLOR,[hd]:r.CONSTANT_ALPHA,[ud]:r.ONE_MINUS_CONSTANT_ALPHA};function A(S,C,O,D,Y,W,X,oe,pe,ce){if(S!==Mi){if(d===!1&&(J(r.BLEND),d=!0),S===ju)Y=Y||C,W=W||O,X=X||D,C===g&&Y===v||(r.blendEquationSeparate(de[C],de[Y]),g=C,v=Y),O===f&&D===m&&W===_&&X===x||(r.blendFuncSeparate(xe[O],xe[D],xe[W],xe[X]),f=O,m=D,_=W,x=X),oe.equals(y)!==!1&&pe===M||(r.blendColor(oe.r,oe.g,oe.b,pe),y.copy(oe),M=pe),p=S,b=!1;else if(S!==p||ce!==b){if(g===Gr&&v===Gr||(r.blendEquation(r.FUNC_ADD),g=Gr,v=Gr),ce)switch(S){case Js:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hc:r.blendFunc(r.ONE,r.ONE);break;case uc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case Js:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}f=null,m=null,_=null,x=null,y.set(0,0,0),M=0,p=S,b=ce}}else d===!0&&(ne(r.BLEND),d=!1)}function E(S){T!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),T=S)}function V(S){S!==Vu?(J(r.CULL_FACE),S!==R&&(S===cc?r.cullFace(r.BACK):S===Wu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),R=S}function B(S,C,O){S?(J(r.POLYGON_OFFSET_FILL),L===C&&N===O||(r.polygonOffset(C,O),L=C,N=O)):ne(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:J,disable:ne,bindFramebuffer:function(S,C){return c[S]!==C&&(r.bindFramebuffer(S,C),c[S]=C,S===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=C),S===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(S,C){let O=h,D=!1;if(S){O=l.get(C),O===void 0&&(O=[],l.set(C,O));let Y=S.textures;if(O.length!==Y.length||O[0]!==r.COLOR_ATTACHMENT0){for(let W=0,X=Y.length;W<X;W++)O[W]=r.COLOR_ATTACHMENT0+W;O.length=Y.length,D=!0}}else O[0]!==r.BACK&&(O[0]=r.BACK,D=!0);D&&r.drawBuffers(O)},useProgram:function(S){return u!==S&&(r.useProgram(S),u=S,!0)},setBlending:A,setMaterial:function(S,C){S.side===vt?ne(r.CULL_FACE):J(r.CULL_FACE);let O=S.side===Zt;C&&(O=!O),E(O),S.blending===Js&&S.transparent===!1?A(Mi):A(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let D=S.stencilWrite;i.setTest(D),D&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),B(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:E,setCullFace:V,setLineWidth:function(S){S!==P&&(k&&r.lineWidth(S),P=S)},setPolygonOffset:B,setScissorTest:function(S){S?J(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+U-1),H!==S&&(r.activeTexture(S),H=S)},bindTexture:function(S,C,O){O===void 0&&(O=H===null?r.TEXTURE0+U-1:H);let D=j[O];D===void 0&&(D={type:void 0,texture:void 0},j[O]=D),D.type===S&&D.texture===C||(H!==O&&(r.activeTexture(O),H=O),r.bindTexture(S,C||Z[S]),D.type=S,D.texture=C)},unbindTexture:function(){let S=j[H];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,C){let O=a.get(C);O===void 0&&(O=new WeakMap,a.set(C,O));let D=O.get(S);D===void 0&&(D=r.getUniformBlockIndex(C,S.name),O.set(S,D))},uniformBlockBinding:function(S,C){let O=a.get(C).get(S);s.get(C)!==O&&(r.uniformBlockBinding(C,O,S.__bindingPointIndex),s.set(C,O))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){he.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),he.copy(S))},viewport:function(S){ae.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),ae.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},H=null,j={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,g=null,f=null,m=null,v=null,_=null,x=null,y=new Ee(0,0,0),M=0,b=!1,T=null,R=null,P=null,L=null,N=null,he.set(0,0,r.canvas.width,r.canvas.height),ae.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function zg(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,E){return p?new OffscreenCanvas(A,E):Er("canvas")}function f(A,E,V){let B=1,S=xe(A);if((S.width>V||S.height>V)&&(B=V/Math.max(S.width,S.height)),B<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let C=Math.floor(B*S.width),O=Math.floor(B*S.height);u===void 0&&(u=g(C,O));let D=E?g(C,O):u;return D.width=C,D.height=O,D.getContext("2d").drawImage(A,0,0,C,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+C+"x"+O+")."),D}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),A}return A}function m(A){return A.generateMipmaps}function v(A){r.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(A,E,V,B,S=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let C=E;if(E===r.RED&&(V===r.FLOAT&&(C=r.R32F),V===r.HALF_FLOAT&&(C=r.R16F),V===r.UNSIGNED_BYTE&&(C=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(C=r.R8UI),V===r.UNSIGNED_SHORT&&(C=r.R16UI),V===r.UNSIGNED_INT&&(C=r.R32UI),V===r.BYTE&&(C=r.R8I),V===r.SHORT&&(C=r.R16I),V===r.INT&&(C=r.R32I)),E===r.RG&&(V===r.FLOAT&&(C=r.RG32F),V===r.HALF_FLOAT&&(C=r.RG16F),V===r.UNSIGNED_BYTE&&(C=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(C=r.RG8UI),V===r.UNSIGNED_SHORT&&(C=r.RG16UI),V===r.UNSIGNED_INT&&(C=r.RG32UI),V===r.BYTE&&(C=r.RG8I),V===r.SHORT&&(C=r.RG16I),V===r.INT&&(C=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(C=r.RGB8UI),V===r.UNSIGNED_SHORT&&(C=r.RGB16UI),V===r.UNSIGNED_INT&&(C=r.RGB32UI),V===r.BYTE&&(C=r.RGB8I),V===r.SHORT&&(C=r.RGB16I),V===r.INT&&(C=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(C=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(C=r.RGBA16UI),V===r.UNSIGNED_INT&&(C=r.RGBA32UI),V===r.BYTE&&(C=r.RGBA8I),V===r.SHORT&&(C=r.RGBA16I),V===r.INT&&(C=r.RGBA32I)),E===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(C=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(C=r.R11F_G11F_B10F)),E===r.RGBA){let O=S?gs:Xe.getTransfer(B);V===r.FLOAT&&(C=r.RGBA32F),V===r.HALF_FLOAT&&(C=r.RGBA16F),V===r.UNSIGNED_BYTE&&(C=O===$e?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(C=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(C=r.RGB5_A1)}return C!==r.R16F&&C!==r.R32F&&C!==r.RG16F&&C!==r.RG32F&&C!==r.RGBA16F&&C!==r.RGBA32F||e.get("EXT_color_buffer_float"),C}function y(A,E){let V;return A?E===null||E===qi||E===qr?V=r.DEPTH24_STENCIL8:E===Ut?V=r.DEPTH32F_STENCIL8:E===jr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qi||E===qr?V=r.DEPTH_COMPONENT24:E===Ut?V=r.DEPTH_COMPONENT32F:E===jr&&(V=r.DEPTH_COMPONENT16),V}function M(A,E){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==qt&&A.minFilter!==ht?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function b(A){let E=A.target;E.removeEventListener("dispose",b),(function(V){let B=n.get(V);if(B.__webglInit===void 0)return;let S=V.source,C=d.get(S);if(C){let O=C[B.__cacheKey];O.usedTimes--,O.usedTimes===0&&R(V),Object.keys(C).length===0&&d.delete(S)}n.remove(V)})(E),E.isVideoTexture&&h.delete(E)}function T(A){let E=A.target;E.removeEventListener("dispose",T),(function(V){let B=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(B.__webglFramebuffer[C]))for(let O=0;O<B.__webglFramebuffer[C].length;O++)r.deleteFramebuffer(B.__webglFramebuffer[C][O]);else r.deleteFramebuffer(B.__webglFramebuffer[C]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[C])}else{if(Array.isArray(B.__webglFramebuffer))for(let C=0;C<B.__webglFramebuffer.length;C++)r.deleteFramebuffer(B.__webglFramebuffer[C]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let C=0;C<B.__webglColorRenderbuffer.length;C++)B.__webglColorRenderbuffer[C]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[C]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let S=V.textures;for(let C=0,O=S.length;C<O;C++){let D=n.get(S[C]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(S[C])}n.remove(V)})(E)}function R(A){let E=n.get(A);r.deleteTexture(E.__webglTexture);let V=A.source;delete d.get(V)[E.__cacheKey],a.memory.textures--}let P=0;function L(A,E){let V=n.get(A);if(A.isVideoTexture&&(function(B){let S=a.render.frame;h.get(B)!==S&&(h.set(B,S),B.update())})(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let B=A.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void j(V,A,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}let N={[Vt]:r.REPEAT,[Rn]:r.CLAMP_TO_EDGE,[wr]:r.MIRRORED_REPEAT},U={[qt]:r.NEAREST,[Go]:r.NEAREST_MIPMAP_NEAREST,[ji]:r.NEAREST_MIPMAP_LINEAR,[ht]:r.LINEAR,[Xr]:r.LINEAR_MIPMAP_NEAREST,[vn]:r.LINEAR_MIPMAP_LINEAR},k={[Rd]:r.NEVER,[Ud]:r.ALWAYS,[Cd]:r.LESS,[Zc]:r.LEQUAL,[Id]:r.EQUAL,[Dd]:r.GEQUAL,[Pd]:r.GREATER,[Ld]:r.NOTEQUAL};function F(A,E){if(E.type!==Ut||e.has("OES_texture_float_linear")!==!1||E.magFilter!==ht&&E.magFilter!==Xr&&E.magFilter!==ji&&E.magFilter!==vn&&E.minFilter!==ht&&E.minFilter!==Xr&&E.minFilter!==ji&&E.minFilter!==vn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,N[E.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,N[E.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,N[E.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,U[E.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,U[E.minFilter]),E.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,k[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qt||E.minFilter!==ji&&E.minFilter!==vn||E.type===Ut&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function z(A,E){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",b));let B=E.source,S=d.get(B);S===void 0&&(S={},d.set(B,S));let C=(function(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()})(E);if(C!==A.__cacheKey){S[C]===void 0&&(S[C]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),S[C].usedTimes++;let O=S[A.__cacheKey];O!==void 0&&(S[A.__cacheKey].usedTimes--,O.usedTimes===0&&R(E)),A.__cacheKey=C,A.__webglTexture=S[C].texture}return V}function H(A,E,V){return Math.floor(Math.floor(A/V)/E)}function j(A,E,V){let B=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(B=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(B=r.TEXTURE_3D);let S=z(A,E),C=E.source;t.bindTexture(B,A.__webglTexture,r.TEXTURE0+V);let O=n.get(C);if(C.version!==O.__version||S===!0){t.activeTexture(r.TEXTURE0+V);let D=Xe.getPrimaries(Xe.workingColorSpace),Y=E.colorSpace===Yi?null:Xe.getPrimaries(E.colorSpace),W=E.colorSpace===Yi||D===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let X=f(E.image,!1,i.maxTextureSize);X=de(E,X);let oe=s.convert(E.format,E.colorSpace),pe=s.convert(E.type),ce,ge=x(E.internalFormat,oe,pe,E.colorSpace,E.isVideoTexture);F(B,E);let Q=E.mipmaps,se=E.isVideoTexture!==!0,Te=O.__version===void 0||S===!0,Ae=C.dataReady,Fe=M(E,X);if(E.isDepthTexture)ge=y(E.format===ta,E.type),Te&&(se?t.texStorage2D(r.TEXTURE_2D,1,ge,X.width,X.height):t.texImage2D(r.TEXTURE_2D,0,ge,X.width,X.height,0,oe,pe,null));else if(E.isDataTexture)if(Q.length>0){se&&Te&&t.texStorage2D(r.TEXTURE_2D,Fe,ge,Q[0].width,Q[0].height);for(let fe=0,be=Q.length;fe<be;fe++)ce=Q[fe],se?Ae&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,ce.width,ce.height,oe,pe,ce.data):t.texImage2D(r.TEXTURE_2D,fe,ge,ce.width,ce.height,0,oe,pe,ce.data);E.generateMipmaps=!1}else se?(Te&&t.texStorage2D(r.TEXTURE_2D,Fe,ge,X.width,X.height),Ae&&(function(fe,be,Re,ut){let ye=fe.updateRanges;if(ye.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,be.width,be.height,Re,ut,be.data);else{ye.sort((G,pt)=>G.start-pt.start);let Ye=0;for(let G=1;G<ye.length;G++){let pt=ye[Ye],Tt=ye[G],tt=pt.start+pt.count,$t=H(Tt.start,be.width,4),On=H(pt.start,be.width,4);Tt.start<=tt+1&&$t===On&&H(Tt.start+Tt.count-1,be.width,4)===$t?pt.count=Math.max(pt.count,Tt.start+Tt.count-pt.start):(++Ye,ye[Ye]=Tt)}ye.length=Ye+1;let Be=r.getParameter(r.UNPACK_ROW_LENGTH),bt=r.getParameter(r.UNPACK_SKIP_PIXELS),Jt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,be.width);for(let G=0,pt=ye.length;G<pt;G++){let Tt=ye[G],tt=Math.floor(Tt.start/4),$t=Math.ceil(Tt.count/4),On=tt%be.width,Ti=Math.floor(tt/be.width),or=$t;r.pixelStorei(r.UNPACK_SKIP_PIXELS,On),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ti),t.texSubImage2D(r.TEXTURE_2D,0,On,Ti,or,1,Re,ut,be.data)}fe.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Be),r.pixelStorei(r.UNPACK_SKIP_PIXELS,bt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Jt)}})(E,X,oe,pe)):t.texImage2D(r.TEXTURE_2D,0,ge,X.width,X.height,0,oe,pe,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){se&&Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,ge,Q[0].width,Q[0].height,X.depth);for(let fe=0,be=Q.length;fe<be;fe++)if(ce=Q[fe],E.format!==rn)if(oe!==null)if(se){if(Ae)if(E.layerUpdates.size>0){let Re=eh(ce.width,ce.height,E.format,E.type);for(let ut of E.layerUpdates){let ye=ce.data.subarray(ut*Re/ce.data.BYTES_PER_ELEMENT,(ut+1)*Re/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,ut,ce.width,ce.height,1,oe,ye)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,ce.width,ce.height,X.depth,oe,ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,fe,ge,ce.width,ce.height,X.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Ae&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,ce.width,ce.height,X.depth,oe,pe,ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,fe,ge,ce.width,ce.height,X.depth,0,oe,pe,ce.data)}else{se&&Te&&t.texStorage2D(r.TEXTURE_2D,Fe,ge,Q[0].width,Q[0].height);for(let fe=0,be=Q.length;fe<be;fe++)ce=Q[fe],E.format!==rn?oe!==null?se?Ae&&t.compressedTexSubImage2D(r.TEXTURE_2D,fe,0,0,ce.width,ce.height,oe,ce.data):t.compressedTexImage2D(r.TEXTURE_2D,fe,ge,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Ae&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,ce.width,ce.height,oe,pe,ce.data):t.texImage2D(r.TEXTURE_2D,fe,ge,ce.width,ce.height,0,oe,pe,ce.data)}else if(E.isDataArrayTexture)if(se){if(Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Fe,ge,X.width,X.height,X.depth),Ae)if(E.layerUpdates.size>0){let fe=eh(X.width,X.height,E.format,E.type);for(let be of E.layerUpdates){let Re=X.data.subarray(be*fe/X.data.BYTES_PER_ELEMENT,(be+1)*fe/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,be,X.width,X.height,1,oe,pe,Re)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,oe,pe,X.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ge,X.width,X.height,X.depth,0,oe,pe,X.data);else if(E.isData3DTexture)se?(Te&&t.texStorage3D(r.TEXTURE_3D,Fe,ge,X.width,X.height,X.depth),Ae&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,oe,pe,X.data)):t.texImage3D(r.TEXTURE_3D,0,ge,X.width,X.height,X.depth,0,oe,pe,X.data);else if(E.isFramebufferTexture){if(Te)if(se)t.texStorage2D(r.TEXTURE_2D,Fe,ge,X.width,X.height);else{let fe=X.width,be=X.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(r.TEXTURE_2D,Re,ge,fe,be,0,oe,pe,null),fe>>=1,be>>=1}}else if(Q.length>0){if(se&&Te){let fe=xe(Q[0]);t.texStorage2D(r.TEXTURE_2D,Fe,ge,fe.width,fe.height)}for(let fe=0,be=Q.length;fe<be;fe++)ce=Q[fe],se?Ae&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,oe,pe,ce):t.texImage2D(r.TEXTURE_2D,fe,ge,oe,pe,ce);E.generateMipmaps=!1}else if(se){if(Te){let fe=xe(X);t.texStorage2D(r.TEXTURE_2D,Fe,ge,fe.width,fe.height)}Ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe,pe,X)}else t.texImage2D(r.TEXTURE_2D,0,ge,oe,pe,X);m(E)&&v(B),O.__version=C.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function q(A,E,V,B,S,C){let O=s.convert(V.format,V.colorSpace),D=s.convert(V.type),Y=x(V.internalFormat,O,D,V.colorSpace),W=n.get(E),X=n.get(V);if(X.__renderTarget=E,!W.__hasExternalTextures){let oe=Math.max(1,E.width>>C),pe=Math.max(1,E.height>>C);S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?t.texImage3D(S,C,Y,oe,pe,E.depth,0,O,D,null):t.texImage2D(S,C,Y,oe,pe,0,O,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),ne(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,S,X.__webglTexture,0,J(E)):(S===r.TEXTURE_2D||S>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,B,S,X.__webglTexture,C),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(A,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,A),E.depthBuffer){let B=E.depthTexture,S=B&&B.isDepthTexture?B.type:null,C=y(E.stencilBuffer,S),O=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=J(E);ne(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,D,C,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,D,C,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,C,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,O,r.RENDERBUFFER,A)}else{let B=E.textures;for(let S=0;S<B.length;S++){let C=B[S],O=s.convert(C.format,C.colorSpace),D=s.convert(C.type),Y=x(C.internalFormat,O,D,C.colorSpace),W=J(E);V&&ne(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,W,Y,E.width,E.height):ne(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,W,Y,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Y,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function he(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,A),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(E.depthTexture);V.__renderTarget=E,V.__webglTexture&&E.depthTexture.image.width===E.width&&E.depthTexture.image.height===E.height||(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),L(E.depthTexture,0);let B=V.__webglTexture,S=J(E);if(E.depthTexture.format===ea)ne(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,B,0,S):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,B,0);else{if(E.depthTexture.format!==ta)throw new Error("Unknown depthTexture format");ne(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,B,0,S):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,B,0)}}function ae(A){let E=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let B=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),B){let S=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,B.removeEventListener("dispose",S)};B.addEventListener("dispose",S),E.__depthDisposeCallback=S}E.__boundDepthTexture=B}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let B=A.texture.mipmaps;B&&B.length>0?he(E.__webglFramebuffer[0],A):he(E.__webglFramebuffer,A)}else if(V){E.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[B]),E.__webglDepthbuffer[B]===void 0)E.__webglDepthbuffer[B]=r.createRenderbuffer(),ie(E.__webglDepthbuffer[B],A,!1);else{let S=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=E.__webglDepthbuffer[B];r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,C)}}else{let B=A.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ie(E.__webglDepthbuffer,A,!1);else{let S=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,C)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let te=[],Z=[];function J(A){return Math.min(i.maxSamples,A.samples)}function ne(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(A,E){let V=A.colorSpace,B=A.format,S=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==xt&&V!==Yi&&(Xe.getTransfer(V)===$e?B===rn&&S===Dn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=function(){let A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A},this.resetTextureUnits=function(){P=0},this.setTexture2D=L,this.setTexture2DArray=function(A,E){let V=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version?j(V,A,E):t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(A,E){let V=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version?j(V,A,E):t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(A,E){let V=n.get(A);A.version>0&&V.__version!==A.version?(function(B,S,C){if(S.image.length!==6)return;let O=z(B,S),D=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+C);let Y=n.get(D);if(D.version!==Y.__version||O===!0){t.activeTexture(r.TEXTURE0+C);let W=Xe.getPrimaries(Xe.workingColorSpace),X=S.colorSpace===Yi?null:Xe.getPrimaries(S.colorSpace),oe=S.colorSpace===Yi||W===X?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let pe=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let ye=0;ye<6;ye++)ge[ye]=pe||ce?ce?S.image[ye].image:S.image[ye]:f(S.image[ye],!0,i.maxCubemapSize),ge[ye]=de(S,ge[ye]);let Q=ge[0],se=s.convert(S.format,S.colorSpace),Te=s.convert(S.type),Ae=x(S.internalFormat,se,Te,S.colorSpace),Fe=S.isVideoTexture!==!0,fe=Y.__version===void 0||O===!0,be=D.dataReady,Re,ut=M(S,Q);if(F(r.TEXTURE_CUBE_MAP,S),pe){Fe&&fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Ae,Q.width,Q.height);for(let ye=0;ye<6;ye++){Re=ge[ye].mipmaps;for(let Ye=0;Ye<Re.length;Ye++){let Be=Re[Ye];S.format!==rn?se!==null?Fe?be&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,0,0,Be.width,Be.height,se,Be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,Ae,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,0,0,Be.width,Be.height,se,Te,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye,Ae,Be.width,Be.height,0,se,Te,Be.data)}}}else{if(Re=S.mipmaps,Fe&&fe){Re.length>0&&ut++;let ye=xe(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Ae,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(ce){Fe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ge[ye].width,ge[ye].height,se,Te,ge[ye].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ae,ge[ye].width,ge[ye].height,0,se,Te,ge[ye].data);for(let Ye=0;Ye<Re.length;Ye++){let Be=Re[Ye].image[ye].image;Fe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,0,0,Be.width,Be.height,se,Te,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,Ae,Be.width,Be.height,0,se,Te,Be.data)}}else{Fe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,Te,ge[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ae,se,Te,ge[ye]);for(let Ye=0;Ye<Re.length;Ye++){let Be=Re[Ye];Fe?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,0,0,se,Te,Be.image[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ye+1,Ae,se,Te,Be.image[ye])}}}m(S)&&v(r.TEXTURE_CUBE_MAP),Y.__version=D.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version})(V,A,E):t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(A,E,V){let B=n.get(A);E!==void 0&&q(B.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&ae(A)},this.setupRenderTarget=function(A){let E=A.texture,V=n.get(A),B=n.get(E);A.addEventListener("dispose",T);let S=A.textures,C=A.isWebGLCubeRenderTarget===!0,O=S.length>1;if(O||(B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture()),B.__version=E.version,a.memory.textures++),C){V.__webglFramebuffer=[];for(let D=0;D<6;D++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[D]=[];for(let Y=0;Y<E.mipmaps.length;Y++)V.__webglFramebuffer[D][Y]=r.createFramebuffer()}else V.__webglFramebuffer[D]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let D=0;D<E.mipmaps.length;D++)V.__webglFramebuffer[D]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(O)for(let D=0,Y=S.length;D<Y;D++){let W=n.get(S[D]);W.__webglTexture===void 0&&(W.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&ne(A)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let D=0;D<S.length;D++){let Y=S[D];V.__webglColorRenderbuffer[D]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[D]);let W=s.convert(Y.format,Y.colorSpace),X=s.convert(Y.type),oe=x(Y.internalFormat,W,X,Y.colorSpace,A.isXRRenderTarget===!0),pe=J(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,oe,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,V.__webglColorRenderbuffer[D])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(C){t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture),F(r.TEXTURE_CUBE_MAP,E);for(let D=0;D<6;D++)if(E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)q(V.__webglFramebuffer[D][Y],A,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Y);else q(V.__webglFramebuffer[D],A,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(E)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let D=0,Y=S.length;D<Y;D++){let W=S[D],X=n.get(W),oe=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,X.__webglTexture),F(oe,W),q(V.__webglFramebuffer,A,W,r.COLOR_ATTACHMENT0+D,oe,0),m(W)&&v(oe)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(D,B.__webglTexture),F(D,E),E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)q(V.__webglFramebuffer[Y],A,E,r.COLOR_ATTACHMENT0,D,Y);else q(V.__webglFramebuffer,A,E,r.COLOR_ATTACHMENT0,D,0);m(E)&&v(D),t.unbindTexture()}A.depthBuffer&&ae(A)},this.updateRenderTargetMipmap=function(A){let E=A.textures;for(let V=0,B=E.length;V<B;V++){let S=E[V];if(m(S)){let C=_(A),O=n.get(S).__webglTexture;t.bindTexture(C,O),v(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(ne(A)===!1){let E=A.textures,V=A.width,B=A.height,S=r.COLOR_BUFFER_BIT,C=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,O=n.get(A),D=E.length>1;if(D)for(let W=0;W<E.length;W++)t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,O.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let Y=A.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let W=0;W<E.length;W++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(S|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(S|=r.STENCIL_BUFFER_BIT)),D){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,O.__webglColorRenderbuffer[W]);let X=n.get(E[W]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,X,0)}r.blitFramebuffer(0,0,V,B,0,0,V,B,S,r.NEAREST),c===!0&&(te.length=0,Z.length=0,te.push(r.COLOR_ATTACHMENT0+W),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push(C),Z.push(C),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),D)for(let W=0;W<E.length;W++){t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,O.__webglColorRenderbuffer[W]);let X=n.get(E[W]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,O.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.TEXTURE_2D,X,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let E=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ne}function kg(r,e){return{convert:function(t,n=Yi){let i,s=Xe.getTransfer(n);if(t===Dn)return r.UNSIGNED_BYTE;if(t===Wo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Xo)return r.UNSIGNED_SHORT_5_5_5_1;if(t===gc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===vc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===mc)return r.BYTE;if(t===fc)return r.SHORT;if(t===jr)return r.UNSIGNED_SHORT;if(t===Vo)return r.INT;if(t===qi)return r.UNSIGNED_INT;if(t===Ut)return r.FLOAT;if(t===_n)return r.HALF_FLOAT;if(t===Sd)return r.ALPHA;if(t===bd)return r.RGB;if(t===rn)return r.RGBA;if(t===ea)return r.DEPTH_COMPONENT;if(t===ta)return r.DEPTH_STENCIL;if(t===jo)return r.RED;if(t===qo)return r.RED_INTEGER;if(t===Td)return r.RG;if(t===_c)return r.RG_INTEGER;if(t===xc)return r.RGBA_INTEGER;if(t===Yo||t===Zo||t===Ko||t===Jo)if(s===$e){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Yo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Zo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ko)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Jo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Yo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Zo)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ko)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Jo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===yc||t===Mc||t===Sc||t===bc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===yc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Mc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Sc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===bc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Tc||t===wc||t===Ec){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Tc||t===wc)return s===$e?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Ec)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ac||t===Rc||t===Cc||t===Ic||t===Pc||t===Lc||t===Dc||t===Uc||t===Nc||t===Fc||t===Oc||t===Bc||t===zc||t===kc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Ac)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Rc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Cc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ic)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Pc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Lc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Dc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Uc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Nc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Fc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Oc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Bc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===zc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===kc)return s===$e?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Hc||t===Gc||t===Vc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Hc)return s===$e?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Gc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Vc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Wc||t===Xc||t===jc||t===qc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Wc)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Xc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===jc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===qc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===qr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Is(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Kn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,f=typeof XRWebGLBinding<"u",m=new ph,v={},_=t.getContextAttributes(),x=null,y=null,M=[],b=[],T=new le,R=null,P=new Et;P.viewport=new je;let L=new Et;L.viewport=new je;let N=[P,L],U=new Lo,k=null,F=null;function z(Z){let J=b.indexOf(Z.inputSource);if(J===-1)return;let ne=M[J];ne!==void 0&&(ne.update(Z.inputSource,Z.frame,l||a),ne.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let Z=0;Z<M.length;Z++){let J=b[Z];J!==null&&(b[Z]=null,M[Z].disconnect(J))}k=null,F=null,m.reset();for(let Z in v)delete v[Z];e.setRenderTarget(x),p=null,d=null,u=null,i=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function j(Z){for(let J=0;J<Z.removed.length;J++){let ne=Z.removed[J],de=b.indexOf(ne);de>=0&&(b[de]=null,M[de].disconnect(ne))}for(let J=0;J<Z.added.length;J++){let ne=Z.added[J],de=b.indexOf(ne);if(de===-1){for(let A=0;A<M.length;A++){if(A>=b.length){b.push(ne),de=A;break}if(b[A]===null){b[A]=ne,de=A;break}}if(de===-1)break}let xe=M[de];xe&&xe.connect(ne)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=M[Z];return J===void 0&&(J=new Pr,M[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=M[Z];return J===void 0&&(J=new Pr,M[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=M[Z];return J===void 0&&(J=new Pr,M[Z]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&f&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ne=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=_.stencil?ta:ea,ne=_.stencil?qr:qi);let xe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:rn,type:Dn,depthTexture:new Cs(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new nn(p.framebufferWidth,p.framebufferHeight,{format:rn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};let q=new w,ie=new w;function he(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let J=Z.near,ne=Z.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),U.near=L.near=P.near=J,U.far=L.far=P.far=ne,k===U.near&&F===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,F=U.far),U.layers.mask=6|Z.layers.mask,P.layers.mask=3&U.layers.mask,L.layers.mask=5&U.layers.mask;let de=Z.parent,xe=U.cameras;he(U,de);for(let A=0;A<xe.length;A++)he(xe[A],de);xe.length===2?(function(A,E,V){q.setFromMatrixPosition(E.matrixWorld),ie.setFromMatrixPosition(V.matrixWorld);let B=q.distanceTo(ie),S=E.projectionMatrix.elements,C=V.projectionMatrix.elements,O=S[14]/(S[10]-1),D=S[14]/(S[10]+1),Y=(S[9]+1)/S[5],W=(S[9]-1)/S[5],X=(S[8]-1)/S[0],oe=(C[8]+1)/C[0],pe=O*X,ce=O*oe,ge=B/(-X+oe),Q=ge*-X;if(E.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Q),A.translateZ(ge),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),S[10]===-1)A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let se=O+ge,Te=D+ge,Ae=pe-Q,Fe=ce+(B-Q),fe=Y*D/Te*se,be=W*D/Te*se;A.projectionMatrix.makePerspective(Ae,Fe,fe,be,se,Te),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(U,P,L):U.projectionMatrix.copy(P.projectionMatrix),(function(A,E,V){V===null?A.matrix.copy(E.matrixWorld):(A.matrix.copy(V.matrixWorld),A.matrix.invert(),A.matrix.multiply(E.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Ni*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(Z,U,de)},this.getCamera=function(){return U},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return v[Z]};let ae=null,te=new pp;te.setAnimationLoop(function(Z,J){if(h=J.getViewerPose(l||a),g=J,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let de=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,de=!0);for(let A=0;A<ne.length;A++){let E=ne[A],V=null;if(p!==null)V=p.getViewport(E);else{let S=u.getViewSubImage(d,E);V=S.viewport,A===0&&(e.setRenderTargetTextures(y,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(y))}let B=N[A];B===void 0&&(B=new Et,B.layers.enable(A),B.viewport=new je,N[A]=B),B.matrix.fromArray(E.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(E.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(V.x,V.y,V.width,V.height),A===0&&(U.matrix.copy(B.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),de===!0&&U.cameras.push(B)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){u=n.getBinding();let A=u.getDepthInformation(ne[0]);A&&A.isValid&&A.texture&&m.init(A,i.renderState)}if(xe&&xe.includes("camera-access")&&f){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<ne.length;A++){let E=ne[A].camera;if(E){let V=v[E];V||(V=new Is,v[E]=V);let B=u.getCameraImage(E);V.sourceTexture=B}}}}for(let ne=0;ne<M.length;ne++){let de=b[ne],xe=M[ne];de!==null&&xe!==void 0&&xe.update(de,J,l||a)}ae&&ae(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}},Ji=new mn,Hg=new Me;function Gg(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Zt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Zt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,Ji.copy(c),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),i.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Ji)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Jc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Vg(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,g){let f=u.value,m=d+"_"+p;if(g[m]===void 0)return g[m]=typeof f=="number"||typeof f=="boolean"?f:f.clone(),!0;{let v=g[m];if(typeof f=="number"||typeof f=="boolean"){if(v!==f)return g[m]=f,!0}else if(v.equals(f)===!1)return v.copy(f),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let v=m.uniforms,_=0,x=16;for(let M=0,b=v.length;M<b;M++){let T=Array.isArray(v[M])?v[M]:[v[M]];for(let R=0,P=T.length;R<P;R++){let L=T[R],N=Array.isArray(L.value)?L.value:[L.value];for(let U=0,k=N.length;U<k;U++){let F=l(N[U]),z=_%x,H=z%F.boundary,j=z+H;_+=H,j!==0&&x-j<F.storage&&(_+=x-j),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=F.storage}}}let y=_%x;y>0&&(_+=x-y),m.__size=_,m.__cache={}})(u),p=(function(m){let v=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let _=r.createBuffer(),x=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(u),i[u.id]=p,u.addEventListener("dispose",h));let g=d.program;n.updateUBOMapping(u,g);let f=e.render.frame;s[u.id]!==f&&((function(m){let v=i[m.id],_=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let y=0,M=_.length;y<M;y++){let b=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,R=b.length;T<R;T++){let P=b[T];if(c(P,y,T,x)===!0){let L=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],U=0;for(let k=0;k<N.length;k++){let F=N[k],z=l(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,L+U,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=f)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var nl=class{constructor(e={}){let{canvas:t=Nd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),f=new Int32Array(4),m=null,v=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Ke;let b=0,T=0,R=null,P=-1,L=null,N=new je,U=new je,k=null,F=new Ee(0),z=0,H=t.width,j=t.height,q=1,ie=null,he=null,ae=new je(0,0,H,j),te=new je(0,0,H,j),Z=!1,J=new _i,ne=!1,de=!1,xe=new Me,A=new w,E=new je,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function S(){return R===null?q:1}let C,O,D,Y,W,X,oe,pe,ce,ge,Q,se,Te,Ae,Fe,fe,be,Re,ut,ye,Ye,Be,bt,Jt,G=n;function pt(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",$t,!1),t.addEventListener("webglcontextrestored",On,!1),t.addEventListener("webglcontextcreationerror",Ti,!1),G===null){let K="webgl2";if(G=pt(K,I),G===null)throw pt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Tt(){C=new wf(G),C.init(),Be=new kg(G,C),O=new yf(G,C,e,Be),D=new Bg(G,C),O.reversedDepthBuffer&&d&&D.buffers.depth.setReversed(!0),Y=new Rf(G),W=new Rg,X=new zg(G,C,D,W,O,Be,Y),oe=new Sf(y),pe=new Tf(y),ce=new ff(G),bt=new _f(G,ce),ge=new Ef(G,ce,Y,bt),Q=new If(G,ge,ce,Y),ut=new Cf(G,O,X),fe=new Mf(W),se=new Ag(y,oe,pe,C,O,bt,fe),Te=new Gg(y,W),Ae=new Ig,Fe=new Ng(C),Re=new vf(y,oe,pe,D,Q,p,c),be=new Fg(y,Q,O),Jt=new Vg(G,Y,O,D),ye=new xf(G,C,Y),Ye=new Af(G,C,Y),Y.programs=se.programs,y.capabilities=O,y.extensions=C,y.properties=W,y.renderLists=Ae,y.shadowMap=be,y.state=D,y.info=Y}Tt();let tt=new mh(y,G);function $t(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function On(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=Y.autoReset,K=be.enabled,ee=be.autoUpdate,re=be.needsUpdate,$=be.type;Tt(),Y.autoReset=I,be.enabled=K,be.autoUpdate=ee,be.needsUpdate=re,be.type=$}function Ti(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function or(I){let K=I.target;K.removeEventListener("dispose",or),(function(ee){(function(re){let $=W.get(re).programs;$!==void 0&&($.forEach(function(ue){se.releaseProgram(ue)}),re.isShaderMaterial&&se.releaseShaderCache(re))})(ee),W.remove(ee)})(K)}function wi(I,K,ee){I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=Zt,I.needsUpdate=!0,va(I,K,ee),I.side=yi,I.needsUpdate=!0,va(I,K,ee),I.side=vt):va(I,K,ee)}this.xr=tt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=C.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=C.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(H,j,!1))},this.getSize=function(I){return I.set(H,j)},this.setSize=function(I,K,ee=!0){tt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(H=I,j=K,t.width=Math.floor(I*q),t.height=Math.floor(K*q),ee===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K))},this.getDrawingBufferSize=function(I){return I.set(H*q,j*q).floor()},this.setDrawingBufferSize=function(I,K,ee){H=I,j=K,q=ee,t.width=Math.floor(I*ee),t.height=Math.floor(K*ee),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(ae)},this.setViewport=function(I,K,ee,re){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,K,ee,re),D.viewport(N.copy(ae).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(te)},this.setScissor=function(I,K,ee,re){I.isVector4?te.set(I.x,I.y,I.z,I.w):te.set(I,K,ee,re),D.scissor(U.copy(te).multiplyScalar(q).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(I){D.setScissorTest(Z=I)},this.setOpaqueSort=function(I){ie=I},this.setTransparentSort=function(I){he=I},this.getClearColor=function(I){return I.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ee=!0){let re=0;if(I){let $=!1;if(R!==null){let ue=R.texture.format;$=ue===xc||ue===_c||ue===qo}if($){let ue=R.texture.type,_e=ue===Dn||ue===qi||ue===jr||ue===qr||ue===Wo||ue===Xo,Se=Re.getClearColor(),we=Re.getClearAlpha(),Ce=Se.r,Pe=Se.g,Ie=Se.b;_e?(g[0]=Ce,g[1]=Pe,g[2]=Ie,g[3]=we,G.clearBufferuiv(G.COLOR,0,g)):(f[0]=Ce,f[1]=Pe,f[2]=Ie,f[3]=we,G.clearBufferiv(G.COLOR,0,f))}else re|=G.COLOR_BUFFER_BIT}K&&(re|=G.DEPTH_BUFFER_BIT),ee&&(re|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$t,!1),t.removeEventListener("webglcontextrestored",On,!1),t.removeEventListener("webglcontextcreationerror",Ti,!1),Re.dispose(),Ae.dispose(),Fe.dispose(),W.dispose(),oe.dispose(),pe.dispose(),Q.dispose(),bt.dispose(),Jt.dispose(),se.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Fh),tt.removeEventListener("sessionend",Oh),Ei.stop()},this.renderBufferDirect=function(I,K,ee,re,$,ue){K===null&&(K=V);let _e=$.isMesh&&$.matrixWorld.determinant()<0,Se=(function(Ve,at,Ct,ke,Le){at.isScene!==!0&&(at=V),X.resetTextureUnits();let an=at.fog,hl=ke.isMeshStandardMaterial?at.environment:null,_a=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xt,ai=(ke.isMeshStandardMaterial?pe:oe).get(ke.envMap||hl),Mn=ke.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,lr=!!Ct.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),Bn=!!Ct.morphAttributes.position,ul=!!Ct.morphAttributes.normal,cr=!!Ct.morphAttributes.color,Vh=ii;ke.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Vh=y.toneMapping));let Wh=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,vm=Wh!==void 0?Wh.length:0,We=W.get(ke),_m=v.state.lights;if(ne===!0&&(de===!0||Ve!==L)){let Qt=Ve===L&&ke.id===P;fe.setState(ke,Ve,Qt)}let on=!1;ke.version===We.__version?We.needsLights&&We.lightsStateVersion!==_m.state.version||We.outputColorSpace!==_a||Le.isBatchedMesh&&We.batching===!1?on=!0:Le.isBatchedMesh||We.batching!==!0?Le.isBatchedMesh&&We.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&We.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&We.instancing===!1?on=!0:Le.isInstancedMesh||We.instancing!==!0?Le.isSkinnedMesh&&We.skinning===!1?on=!0:Le.isSkinnedMesh||We.skinning!==!0?Le.isInstancedMesh&&We.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&We.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&We.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&We.instancingMorph===!1&&Le.morphTexture!==null||We.envMap!==ai||ke.fog===!0&&We.fog!==an?on=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===fe.numPlanes&&We.numIntersection===fe.numIntersection?(We.vertexAlphas!==Mn||We.vertexTangents!==lr||We.morphTargets!==Bn||We.morphNormals!==ul||We.morphColors!==cr||We.toneMapping!==Vh||We.morphTargetsCount!==vm)&&(on=!0):on=!0:on=!0:on=!0:on=!0:(on=!0,We.__version=ke.version);let Ai=We.currentProgram;on===!0&&(Ai=va(ke,at,Le));let Xh=!1,is=!1,dl=!1,ft=Ai.getUniforms(),oi=We.uniforms;if(D.useProgram(Ai.program)&&(Xh=!0,is=!0,dl=!0),ke.id!==P&&(P=ke.id,is=!0),Xh||L!==Ve){D.buffers.depth.getReversed()&&Ve.reversedDepth!==!0&&(Ve._reversedDepth=!0,Ve.updateProjectionMatrix()),ft.setValue(G,"projectionMatrix",Ve.projectionMatrix),ft.setValue(G,"viewMatrix",Ve.matrixWorldInverse);let Qt=ft.map.cameraPosition;Qt!==void 0&&Qt.setValue(G,A.setFromMatrixPosition(Ve.matrixWorld)),O.logarithmicDepthBuffer&&ft.setValue(G,"logDepthBufFC",2/(Math.log(Ve.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&ft.setValue(G,"isOrthographic",Ve.isOrthographicCamera===!0),L!==Ve&&(L=Ve,is=!0,dl=!0)}if(Le.isSkinnedMesh){ft.setOptional(G,Le,"bindMatrix"),ft.setOptional(G,Le,"bindMatrixInverse");let Qt=Le.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),ft.setValue(G,"boneTexture",Qt.boneTexture,X))}Le.isBatchedMesh&&(ft.setOptional(G,Le,"batchingTexture"),ft.setValue(G,"batchingTexture",Le._matricesTexture,X),ft.setOptional(G,Le,"batchingIdTexture"),ft.setValue(G,"batchingIdTexture",Le._indirectTexture,X),ft.setOptional(G,Le,"batchingColorTexture"),Le._colorsTexture!==null&&ft.setValue(G,"batchingColorTexture",Le._colorsTexture,X));let pl=Ct.morphAttributes;pl.position===void 0&&pl.normal===void 0&&pl.color===void 0||ut.update(Le,Ct,Ai),(is||We.receiveShadow!==Le.receiveShadow)&&(We.receiveShadow=Le.receiveShadow,ft.setValue(G,"receiveShadow",Le.receiveShadow)),ke.isMeshGouraudMaterial&&ke.envMap!==null&&(oi.envMap.value=ai,oi.flipEnvMap.value=ai.isCubeTexture&&ai.isRenderTargetTexture===!1?-1:1),ke.isMeshStandardMaterial&&ke.envMap===null&&at.environment!==null&&(oi.envMapIntensity.value=at.environmentIntensity),is&&(ft.setValue(G,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&(ln=dl,(Sn=oi).ambientLightColor.needsUpdate=ln,Sn.lightProbe.needsUpdate=ln,Sn.directionalLights.needsUpdate=ln,Sn.directionalLightShadows.needsUpdate=ln,Sn.pointLights.needsUpdate=ln,Sn.pointLightShadows.needsUpdate=ln,Sn.spotLights.needsUpdate=ln,Sn.spotLightShadows.needsUpdate=ln,Sn.rectAreaLights.needsUpdate=ln,Sn.hemisphereLights.needsUpdate=ln),an&&ke.fog===!0&&Te.refreshFogUniforms(oi,an),Te.refreshMaterialUniforms(oi,ke,q,j,v.state.transmissionRenderTarget[Ve.id]),Kr.upload(G,Hh(We),oi,X));var Sn,ln;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(Kr.upload(G,Hh(We),oi,X),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&ft.setValue(G,"center",Le.center),ft.setValue(G,"modelViewMatrix",Le.modelViewMatrix),ft.setValue(G,"normalMatrix",Le.normalMatrix),ft.setValue(G,"modelMatrix",Le.matrixWorld),ke.isShaderMaterial||ke.isRawShaderMaterial){let Qt=ke.uniformsGroups;for(let ml=0,xm=Qt.length;ml<xm;ml++){let jh=Qt[ml];Jt.update(jh,Ai),Jt.bind(jh,Ai)}}return Ai})(I,K,ee,re,$);D.setMaterial(re,_e);let we=ee.index,Ce=1;if(re.wireframe===!0){if(we=ge.getWireframeAttribute(ee),we===void 0)return;Ce=2}let Pe=ee.drawRange,Ie=ee.attributes.position,ze=Pe.start*Ce,it=(Pe.start+Pe.count)*Ce;ue!==null&&(ze=Math.max(ze,ue.start*Ce),it=Math.min(it,(ue.start+ue.count)*Ce)),we!==null?(ze=Math.max(ze,0),it=Math.min(it,we.count)):Ie!=null&&(ze=Math.max(ze,0),it=Math.min(it,Ie.count));let ct=it-ze;if(ct<0||ct===1/0)return;let mt;bt.setup($,re,Se,ee,we);let rt=ye;if(we!==null&&(mt=ce.get(we),rt=Ye,rt.setIndex(mt)),$.isMesh)re.wireframe===!0?(D.setLineWidth(re.wireframeLinewidth*S()),rt.setMode(G.LINES)):rt.setMode(G.TRIANGLES);else if($.isLine){let Ve=re.linewidth;Ve===void 0&&(Ve=1),D.setLineWidth(Ve*S()),$.isLineSegments?rt.setMode(G.LINES):$.isLineLoop?rt.setMode(G.LINE_LOOP):rt.setMode(G.LINE_STRIP)}else $.isPoints?rt.setMode(G.POINTS):$.isSprite&&rt.setMode(G.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ve=$._multiDrawStarts,at=$._multiDrawCounts,Ct=$._multiDrawCount,ke=we?ce.get(we).bytesPerElement:1,Le=W.get(re).currentProgram.getUniforms();for(let an=0;an<Ct;an++)Le.setValue(G,"_gl_DrawID",an),rt.render(Ve[an]/ke,at[an])}else if($.isInstancedMesh)rt.renderInstances(ze,ct,$.count);else if(ee.isInstancedBufferGeometry){let Ve=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,at=Math.min(ee.instanceCount,Ve);rt.renderInstances(ze,ct,at)}else rt.render(ze,ct)},this.compile=function(I,K,ee=null){ee===null&&(ee=I),v=Fe.get(ee),v.init(K),x.push(v),ee.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),I!==ee&&I.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights();let re=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ue=$.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){let Se=ue[_e];wi(Se,ee,$),re.add(Se)}else wi(ue,ee,$),re.add(ue)}),v=x.pop(),re},this.compileAsync=function(I,K,ee=null){let re=this.compile(I,K,ee);return new Promise($=>{function ue(){re.forEach(function(_e){W.get(_e).currentProgram.isReady()&&re.delete(_e)}),re.size!==0?setTimeout(ue,10):$(I)}C.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ll=null;function Fh(){Ei.stop()}function Oh(){Ei.start()}let Ei=new pp;function cl(I,K,ee,re){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){re&&E.setFromMatrixPosition(I.matrixWorld).applyMatrix4(xe);let ue=Q.update(I),_e=I.material;_e.visible&&m.push(I,ue,_e,ee,E.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let ue=Q.update(I),_e=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),E.copy(I.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),E.copy(ue.boundingSphere.center)),E.applyMatrix4(I.matrixWorld).applyMatrix4(xe)),Array.isArray(_e)){let Se=ue.groups;for(let we=0,Ce=Se.length;we<Ce;we++){let Pe=Se[we],Ie=_e[Pe.materialIndex];Ie&&Ie.visible&&m.push(I,ue,Ie,ee,E.z,Pe)}}else _e.visible&&m.push(I,ue,_e,ee,E.z,null)}}let $=I.children;for(let ue=0,_e=$.length;ue<_e;ue++)cl($[ue],K,ee,re)}function Bh(I,K,ee,re){let $=I.opaque,ue=I.transmissive,_e=I.transparent;v.setupLightsView(ee),ne===!0&&fe.setGlobalState(y.clippingPlanes,ee),re&&D.viewport(N.copy(re)),$.length>0&&ga($,K,ee),ue.length>0&&ga(ue,K,ee),_e.length>0&&ga(_e,K,ee),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function zh(I,K,ee,re){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[re.id]===void 0&&(v.state.transmissionRenderTarget[re.id]=new nn(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?_n:Dn,minFilter:vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let $=v.state.transmissionRenderTarget[re.id],ue=re.viewport||N;$.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let _e=y.getRenderTarget(),Se=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget($),y.getClearColor(F),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),B&&Re.render(ee);let Ce=y.toneMapping;y.toneMapping=ii;let Pe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),v.setupLightsView(re),ne===!0&&fe.setGlobalState(y.clippingPlanes,re),ga(I,ee,re),X.updateMultisampleRenderTarget($),X.updateRenderTargetMipmap($),C.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ze=0,it=K.length;ze<it;ze++){let ct=K[ze],mt=ct.object,rt=ct.geometry,Ve=ct.material,at=ct.group;if(Ve.side===vt&&mt.layers.test(re.layers)){let Ct=Ve.side;Ve.side=Zt,Ve.needsUpdate=!0,kh(mt,ee,re,rt,Ve,at),Ve.side=Ct,Ve.needsUpdate=!0,Ie=!0}}Ie===!0&&(X.updateMultisampleRenderTarget($),X.updateRenderTargetMipmap($))}y.setRenderTarget(_e,Se,we),y.setClearColor(F,z),Pe!==void 0&&(re.viewport=Pe),y.toneMapping=Ce}function ga(I,K,ee){let re=K.isScene===!0?K.overrideMaterial:null;for(let $=0,ue=I.length;$<ue;$++){let _e=I[$],Se=_e.object,we=_e.geometry,Ce=_e.group,Pe=_e.material;Pe.allowOverride===!0&&re!==null&&(Pe=re),Se.layers.test(ee.layers)&&kh(Se,K,ee,we,Pe,Ce)}}function kh(I,K,ee,re,$,ue){I.onBeforeRender(y,K,ee,re,$,ue),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(y,K,ee,re,I,ue),$.transparent===!0&&$.side===vt&&$.forceSinglePass===!1?($.side=Zt,$.needsUpdate=!0,y.renderBufferDirect(ee,K,re,$,I,ue),$.side=yi,$.needsUpdate=!0,y.renderBufferDirect(ee,K,re,$,I,ue),$.side=vt):y.renderBufferDirect(ee,K,re,$,I,ue),I.onAfterRender(y,K,ee,re,$,ue)}function va(I,K,ee){K.isScene!==!0&&(K=V);let re=W.get(I),$=v.state.lights,ue=v.state.shadowsArray,_e=$.state.version,Se=se.getParameters(I,$.state,ue,K,ee),we=se.getProgramCacheKey(Se),Ce=re.programs;re.environment=I.isMeshStandardMaterial?K.environment:null,re.fog=K.fog,re.envMap=(I.isMeshStandardMaterial?pe:oe).get(I.envMap||re.environment),re.envMapRotation=re.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Ce===void 0&&(I.addEventListener("dispose",or),Ce=new Map,re.programs=Ce);let Pe=Ce.get(we);if(Pe!==void 0){if(re.currentProgram===Pe&&re.lightsStateVersion===_e)return Gh(I,Se),Pe}else Se.uniforms=se.getUniforms(I),I.onBeforeCompile(Se,y),Pe=se.acquireProgram(Se,we),Ce.set(we,Pe),re.uniforms=Se.uniforms;let Ie=re.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Ie.clippingPlanes=fe.uniform),Gh(I,Se),re.needsLights=(function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0})(I),re.lightsStateVersion=_e,re.needsLights&&(Ie.ambientLightColor.value=$.state.ambient,Ie.lightProbe.value=$.state.probe,Ie.directionalLights.value=$.state.directional,Ie.directionalLightShadows.value=$.state.directionalShadow,Ie.spotLights.value=$.state.spot,Ie.spotLightShadows.value=$.state.spotShadow,Ie.rectAreaLights.value=$.state.rectArea,Ie.ltc_1.value=$.state.rectAreaLTC1,Ie.ltc_2.value=$.state.rectAreaLTC2,Ie.pointLights.value=$.state.point,Ie.pointLightShadows.value=$.state.pointShadow,Ie.hemisphereLights.value=$.state.hemi,Ie.directionalShadowMap.value=$.state.directionalShadowMap,Ie.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ie.spotShadowMap.value=$.state.spotShadowMap,Ie.spotLightMatrix.value=$.state.spotLightMatrix,Ie.spotLightMap.value=$.state.spotLightMap,Ie.pointShadowMap.value=$.state.pointShadowMap,Ie.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=Pe,re.uniformsList=null,Pe}function Hh(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Kr.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Gh(I,K){let ee=W.get(I);ee.outputColorSpace=K.outputColorSpace,ee.batching=K.batching,ee.batchingColor=K.batchingColor,ee.instancing=K.instancing,ee.instancingColor=K.instancingColor,ee.instancingMorph=K.instancingMorph,ee.skinning=K.skinning,ee.morphTargets=K.morphTargets,ee.morphNormals=K.morphNormals,ee.morphColors=K.morphColors,ee.morphTargetsCount=K.morphTargetsCount,ee.numClippingPlanes=K.numClippingPlanes,ee.numIntersection=K.numClipIntersection,ee.vertexAlphas=K.vertexAlphas,ee.vertexTangents=K.vertexTangents,ee.toneMapping=K.toneMapping}Ei.setAnimationLoop(function(I){ll&&ll(I)}),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(I){ll=I,tt.setAnimationLoop(I),I===null?Ei.stop():Ei.start()},tt.addEventListener("sessionstart",Fh),tt.addEventListener("sessionend",Oh),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(K),K=tt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,K,R),v=Fe.get(I,x.length),v.init(K),x.push(v),xe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),J.setFromProjectionMatrix(xe,Zn,K.reversedDepth),de=this.localClippingEnabled,ne=fe.init(this.clippingPlanes,de),m=Ae.get(I,_.length),m.init(),_.push(m),tt.enabled===!0&&tt.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&cl(ue,K,-1/0,y.sortObjects)}cl(I,K,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,he),B=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,B&&Re.addToRenderList(m,I),this.info.render.frame++,ne===!0&&fe.beginShadows();let ee=v.state.shadowsArray;be.render(ee,I,K),ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,$=m.transmissive;if(v.setupLights(),K.isArrayCamera){let ue=K.cameras;if($.length>0)for(let _e=0,Se=ue.length;_e<Se;_e++)zh(re,$,I,ue[_e]);B&&Re.render(I);for(let _e=0,Se=ue.length;_e<Se;_e++){let we=ue[_e];Bh(m,I,we,we.viewport)}}else $.length>0&&zh(re,$,I,K),B&&Re.render(I),Bh(m,I,K);R!==null&&T===0&&(X.updateMultisampleRenderTarget(R),X.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,K),bt.resetDefaultState(),P=-1,L=null,x.pop(),x.length>0?(v=x[x.length-1],ne===!0&&fe.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,K,ee){let re=W.get(I);re.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),W.get(I.texture).__webglTexture=K,W.get(I.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ee,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ee=W.get(I);ee.__webglFramebuffer=K,ee.__useDefaultFramebuffer=K===void 0};let mm=G.createFramebuffer();this.setRenderTarget=function(I,K=0,ee=0){R=I,b=K,T=ee;let re=!0,$=null,ue=!1,_e=!1;if(I){let Se=W.get(I);if(Se.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(G.FRAMEBUFFER,null),re=!1;else if(Se.__webglFramebuffer===void 0)X.setupRenderTarget(I);else if(Se.__hasExternalTextures)X.rebindTextures(I,W.get(I.texture).__webglTexture,W.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Pe=I.depthTexture;if(Se.__boundDepthTexture!==Pe){if(Pe!==null&&W.has(Pe)&&(I.width!==Pe.image.width||I.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(I)}}let we=I.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let Ce=W.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?($=Array.isArray(Ce[K])?Ce[K][ee]:Ce[K],ue=!0):$=I.samples>0&&X.useMultisampledRTT(I)===!1?W.get(I).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[ee]:Ce,N.copy(I.viewport),U.copy(I.scissor),k=I.scissorTest}else N.copy(ae).multiplyScalar(q).floor(),U.copy(te).multiplyScalar(q).floor(),k=Z;if(ee!==0&&($=mm),D.bindFramebuffer(G.FRAMEBUFFER,$)&&re&&D.drawBuffers(I,$),D.viewport(N),D.scissor(U),D.setScissorTest(k),ue){let Se=W.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se.__webglTexture,ee)}else if(_e){let Se=K;for(let we=0;we<I.textures.length;we++){let Ce=W.get(I.textures[we]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+we,Ce.__webglTexture,ee,Se)}}else if(I!==null&&ee!==0){let Se=W.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,ee)}P=-1},this.readRenderTargetPixels=function(I,K,ee,re,$,ue,_e,Se=0){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=W.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){D.bindFramebuffer(G.FRAMEBUFFER,we);try{let Ce=I.textures[Se],Pe=Ce.format,Ie=Ce.type;if(!O.textureFormatReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=I.width-re&&ee>=0&&ee<=I.height-$&&(I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se),G.readPixels(K,ee,re,$,Be.convert(Pe),Be.convert(Ie),ue))}finally{let Ce=R!==null?W.get(R).__webglFramebuffer:null;D.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(I,K,ee,re,$,ue,_e,Se=0){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=W.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){if(K>=0&&K<=I.width-re&&ee>=0&&ee<=I.height-$){D.bindFramebuffer(G.FRAMEBUFFER,we);let Ce=I.textures[Se],Pe=Ce.format,Ie=Ce.type;if(!O.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ze),G.bufferData(G.PIXEL_PACK_BUFFER,ue.byteLength,G.STREAM_READ),I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se),G.readPixels(K,ee,re,$,Be.convert(Pe),Be.convert(Ie),0);let it=R!==null?W.get(R).__webglFramebuffer:null;D.bindFramebuffer(G.FRAMEBUFFER,it);let ct=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Fd(G,ct,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ze),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ue),G.deleteBuffer(ze),G.deleteSync(ct),ue}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,K=null,ee=0){let re=Math.pow(2,-ee),$=Math.floor(I.image.width*re),ue=Math.floor(I.image.height*re),_e=K!==null?K.x:0,Se=K!==null?K.y:0;X.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,ee,0,0,_e,Se,$,ue),D.unbindTexture()};let fm=G.createFramebuffer(),gm=G.createFramebuffer();this.copyTextureToTexture=function(I,K,ee=null,re=null,$=0,ue=null){let _e,Se,we,Ce,Pe,Ie,ze,it,ct;ue===null&&($!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=$,$=0):ue=0);let mt=I.isCompressedTexture?I.mipmaps[ue]:I.image;if(ee!==null)_e=ee.max.x-ee.min.x,Se=ee.max.y-ee.min.y,we=ee.isBox3?ee.max.z-ee.min.z:1,Ce=ee.min.x,Pe=ee.min.y,Ie=ee.isBox3?ee.min.z:0;else{let Mn=Math.pow(2,-$);_e=Math.floor(mt.width*Mn),Se=Math.floor(mt.height*Mn),we=I.isDataArrayTexture?mt.depth:I.isData3DTexture?Math.floor(mt.depth*Mn):1,Ce=0,Pe=0,Ie=0}re!==null?(ze=re.x,it=re.y,ct=re.z):(ze=0,it=0,ct=0);let rt=Be.convert(K.format),Ve=Be.convert(K.type),at;K.isData3DTexture?(X.setTexture3D(K,0),at=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(X.setTexture2DArray(K,0),at=G.TEXTURE_2D_ARRAY):(X.setTexture2D(K,0),at=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let Ct=G.getParameter(G.UNPACK_ROW_LENGTH),ke=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Le=G.getParameter(G.UNPACK_SKIP_PIXELS),an=G.getParameter(G.UNPACK_SKIP_ROWS),hl=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,mt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,mt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ie);let _a=I.isDataArrayTexture||I.isData3DTexture,ai=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Mn=W.get(I),lr=W.get(K),Bn=W.get(Mn.__renderTarget),ul=W.get(lr.__renderTarget);D.bindFramebuffer(G.READ_FRAMEBUFFER,Bn.__webglFramebuffer),D.bindFramebuffer(G.DRAW_FRAMEBUFFER,ul.__webglFramebuffer);for(let cr=0;cr<we;cr++)_a&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,W.get(I).__webglTexture,$,Ie+cr),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,W.get(K).__webglTexture,ue,ct+cr)),G.blitFramebuffer(Ce,Pe,_e,Se,ze,it,_e,Se,G.DEPTH_BUFFER_BIT,G.NEAREST);D.bindFramebuffer(G.READ_FRAMEBUFFER,null),D.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||W.has(I)){let Mn=W.get(I),lr=W.get(K);D.bindFramebuffer(G.READ_FRAMEBUFFER,fm),D.bindFramebuffer(G.DRAW_FRAMEBUFFER,gm);for(let Bn=0;Bn<we;Bn++)_a?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mn.__webglTexture,$,Ie+Bn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mn.__webglTexture,$),ai?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lr.__webglTexture,ue,ct+Bn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lr.__webglTexture,ue),$!==0?G.blitFramebuffer(Ce,Pe,_e,Se,ze,it,_e,Se,G.COLOR_BUFFER_BIT,G.NEAREST):ai?G.copyTexSubImage3D(at,ue,ze,it,ct+Bn,Ce,Pe,_e,Se):G.copyTexSubImage2D(at,ue,ze,it,Ce,Pe,_e,Se);D.bindFramebuffer(G.READ_FRAMEBUFFER,null),D.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ai?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(at,ue,ze,it,ct,_e,Se,we,rt,Ve,mt.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(at,ue,ze,it,ct,_e,Se,we,rt,mt.data):G.texSubImage3D(at,ue,ze,it,ct,_e,Se,we,rt,Ve,mt):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ue,ze,it,_e,Se,rt,Ve,mt.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ue,ze,it,mt.width,mt.height,rt,mt.data):G.texSubImage2D(G.TEXTURE_2D,ue,ze,it,_e,Se,rt,Ve,mt);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ct),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ke),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Le),G.pixelStorei(G.UNPACK_SKIP_ROWS,an),G.pixelStorei(G.UNPACK_SKIP_IMAGES,hl),ue===0&&K.generateMipmaps&&G.generateMipmap(at),D.unbindTexture()},this.initRenderTarget=function(I){W.get(I).__webglFramebuffer===void 0&&X.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?X.setTextureCube(I,0):I.isData3DTexture?X.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?X.setTexture2DArray(I,0):X.setTexture2D(I,0),D.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,D.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function _p(r,e){if(e===Yc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Yr||e===na){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Yr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var bp=class extends fn{constructor(r){super(r),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Yg(e)}),this.register(function(e){return new Zg(e)}),this.register(function(e){return new r0(e)}),this.register(function(e){return new s0(e)}),this.register(function(e){return new a0(e)}),this.register(function(e){return new Jg(e)}),this.register(function(e){return new $g(e)}),this.register(function(e){return new Qg(e)}),this.register(function(e){return new e0(e)}),this.register(function(e){return new qg(e)}),this.register(function(e){return new t0(e)}),this.register(function(e){return new Kg(e)}),this.register(function(e){return new i0(e)}),this.register(function(e){return new n0(e)}),this.register(function(e){return new Xg(e)}),this.register(function(e){return new o0(e)}),this.register(function(e){return new l0(e)})}load(r,e,t,n){let i=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=ni.extractUrlBase(r);s=ni.resolveURL(c,this.path)}else s=ni.extractUrlBase(r);this.manager.itemStart(r);let a=function(c){n?n(c):console.error(c),i.manager.itemError(r),i.manager.itemEnd(r)},o=new Vi(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(r,function(c){try{i.parse(c,s,function(l){e(l),i.manager.itemEnd(r)},a)}catch(l){a(l)}},t,a)}setDRACOLoader(r){return this.dracoLoader=r,this}setKTX2Loader(r){return this.ktx2Loader=r,this}setMeshoptDecoder(r){return this.meshoptDecoder=r,this}register(r){return this.pluginCallbacks.indexOf(r)===-1&&this.pluginCallbacks.push(r),this}unregister(r){return this.pluginCallbacks.indexOf(r)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(r),1),this}parse(r,e,t,n){let i,s={},a={},o=new TextDecoder;if(typeof r=="string")i=JSON.parse(r);else if(r instanceof ArrayBuffer)if(o.decode(new Uint8Array(r,0,4))===Tp){try{s[Ge.KHR_BINARY_GLTF]=new c0(r)}catch(l){n&&n(l);return}i=JSON.parse(s[Ge.KHR_BINARY_GLTF].content)}else i=JSON.parse(o.decode(r));else i=r;if(i.asset===void 0||i.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new S0(i,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,s[h.name]=!0}if(i.extensionsUsed)for(let l=0;l<i.extensionsUsed.length;++l){let h=i.extensionsUsed[l],u=i.extensionsRequired||[];switch(h){case Ge.KHR_MATERIALS_UNLIT:s[h]=new jg;break;case Ge.KHR_DRACO_MESH_COMPRESSION:s[h]=new h0(i,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:s[h]=new u0;break;case Ge.KHR_MESH_QUANTIZATION:s[h]=new d0;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(a),c.parse(t,n)}parseAsync(r,e){let t=this;return new Promise(function(n,i){t.parse(r,e,n,i)})}};function Wg(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xg=class{constructor(r){this.parser=r,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let r=this.parser,e=this.parser.json.nodes||[];for(let t=0,n=e.length;t<n;t++){let i=e[t];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&r._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(r){let e=this.parser,t="light:"+r,n=e.cache.get(t);if(n)return n;let i=e.json,s=((i.extensions&&i.extensions[this.name]||{}).lights||[])[r],a,o=new Ee(16777215);s.color!==void 0&&o.setRGB(s.color[0],s.color[1],s.color[2],xt);let c=s.range!==void 0?s.range:0;switch(s.type){case"directional":a=new ti(o),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new js(o),a.distance=c;break;case"spot":a=new Xs(o),a.distance=c,s.spot=s.spot||{},s.spot.innerConeAngle=s.spot.innerConeAngle!==void 0?s.spot.innerConeAngle:0,s.spot.outerConeAngle=s.spot.outerConeAngle!==void 0?s.spot.outerConeAngle:Math.PI/4,a.angle=s.spot.outerConeAngle,a.penumbra=1-s.spot.innerConeAngle/s.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+s.type)}return a.position.set(0,0,0),Nn(a,s),s.intensity!==void 0&&(a.intensity=s.intensity),a.name=e.createUniqueName(s.name||"light_"+r),n=Promise.resolve(a),e.cache.add(t,n),n}getDependency(r,e){if(r==="light")return this._loadLight(e)}createNodeAttachment(r){let e=this,t=this.parser,n=t.json.nodes[r],i=(n.extensions&&n.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(s){return t._getNodeRef(e.cache,i,s)})}},jg=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(r,e,t){let n=[];r.color=new Ee(1,1,1),r.opacity=1;let i=e.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let s=i.baseColorFactor;r.color.setRGB(s[0],s[1],s[2],xt),r.opacity=s[3]}i.baseColorTexture!==void 0&&n.push(t.assignTexture(r,"map",i.baseColorTexture,Ke))}return Promise.all(n)}},qg=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(r,e){let t=this.parser.json.materials[r];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let n=t.extensions[this.name].emissiveStrength;return n!==void 0&&(e.emissiveIntensity=n),Promise.resolve()}},Yg=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];if(s.clearcoatFactor!==void 0&&(e.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&i.push(t.assignTexture(e,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&i.push(t.assignTexture(e,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(i.push(t.assignTexture(e,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let a=s.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new le(a,a)}return Promise.all(i)}},Zg=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser.json.materials[r];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let n=t.extensions[this.name];return e.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}},Kg=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return s.iridescenceFactor!==void 0&&(e.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&i.push(t.assignTexture(e,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(e.iridescenceIOR=s.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&i.push(t.assignTexture(e,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(i)}},Jg=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[];e.sheenColor=new Ee(0,0,0),e.sheenRoughness=0,e.sheen=1;let s=n.extensions[this.name];if(s.sheenColorFactor!==void 0){let a=s.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],xt)}return s.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&i.push(t.assignTexture(e,"sheenColorMap",s.sheenColorTexture,Ke)),s.sheenRoughnessTexture!==void 0&&i.push(t.assignTexture(e,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(i)}},$g=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return s.transmissionFactor!==void 0&&(e.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&i.push(t.assignTexture(e,"transmissionMap",s.transmissionTexture)),Promise.all(i)}},Qg=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];e.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&i.push(t.assignTexture(e,"thicknessMap",s.thicknessTexture)),e.attenuationDistance=s.attenuationDistance||1/0;let a=s.attenuationColor||[1,1,1];return e.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],xt),Promise.all(i)}},e0=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser.json.materials[r];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let n=t.extensions[this.name];return e.ior=n.ior!==void 0?n.ior:1.5,Promise.resolve()}},t0=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];e.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&i.push(t.assignTexture(e,"specularIntensityMap",s.specularTexture));let a=s.specularColorFactor||[1,1,1];return e.specularColor=new Ee().setRGB(a[0],a[1],a[2],xt),s.specularColorTexture!==void 0&&i.push(t.assignTexture(e,"specularColorMap",s.specularColorTexture,Ke)),Promise.all(i)}},n0=class{constructor(r){this.parser=r,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return e.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&i.push(t.assignTexture(e,"bumpMap",s.bumpTexture)),Promise.all(i)}},i0=class{constructor(r){this.parser=r,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(r,e){let t=this.parser,n=t.json.materials[r];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let i=[],s=n.extensions[this.name];return s.anisotropyStrength!==void 0&&(e.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(e.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&i.push(t.assignTexture(e,"anisotropyMap",s.anisotropyTexture)),Promise.all(i)}},r0=class{constructor(r){this.parser=r,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(r){let e=this.parser,t=e.json,n=t.textures[r];if(!n.extensions||!n.extensions[this.name])return null;let i=n.extensions[this.name],s=e.options.ktx2Loader;if(!s){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(r,i.source,s)}},s0=class{constructor(r){this.parser=r,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(r){let e=this.name,t=this.parser,n=t.json,i=n.textures[r];if(!i.extensions||!i.extensions[e])return null;let s=i.extensions[e],a=n.images[s.source],o=t.textureLoader;if(a.uri){let c=t.options.manager.getHandler(a.uri);c!==null&&(o=c)}return t.loadTextureImage(r,s.source,o)}},a0=class{constructor(r){this.parser=r,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(r){let e=this.name,t=this.parser,n=t.json,i=n.textures[r];if(!i.extensions||!i.extensions[e])return null;let s=i.extensions[e],a=n.images[s.source],o=t.textureLoader;if(a.uri){let c=t.options.manager.getHandler(a.uri);c!==null&&(o=c)}return t.loadTextureImage(r,s.source,o)}},o0=class{constructor(r){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=r}loadBufferView(r){let e=this.parser.json,t=e.bufferViews[r];if(t.extensions&&t.extensions[this.name]){let n=t.extensions[this.name],i=this.parser.getDependency("buffer",n.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(a){let o=n.byteOffset||0,c=n.byteLength||0,l=n.count,h=n.byteStride,u=new Uint8Array(a,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(l,h,u,n.mode,n.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(l*h);return s.decodeGltfBuffer(new Uint8Array(d),l,h,u,n.mode,n.filter),d})})}else return null}},l0=class{constructor(r){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=r}createNodeMesh(r){let e=this.parser.json,t=e.nodes[r];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let n=e.meshes[t.mesh];for(let o of n.primitives)if(o.mode!==sn.TRIANGLES&&o.mode!==sn.TRIANGLE_STRIP&&o.mode!==sn.TRIANGLE_FAN&&o.mode!==void 0)return null;let i=t.extensions[this.name].attributes,s=[],a={};for(let o in i)s.push(this.parser.getDependency("accessor",i[o]).then(c=>(a[o]=c,a[o])));return s.length<1?null:(s.push(this.parser.createNodeMesh(r)),Promise.all(s).then(o=>{let c=o.pop(),l=c.isGroup?c.children:[c],h=o[0].count,u=[];for(let d of l){let p=new Me,g=new w,f=new Lt,m=new w(1,1,1),v=new Oi(d.geometry,d.material,h);for(let _=0;_<h;_++)a.TRANSLATION&&g.fromBufferAttribute(a.TRANSLATION,_),a.ROTATION&&f.fromBufferAttribute(a.ROTATION,_),a.SCALE&&m.fromBufferAttribute(a.SCALE,_),v.setMatrixAt(_,p.compose(g,f,m));for(let _ in a)if(_==="_COLOR_0"){let x=a[_];v.instanceColor=new Jn(x.array,x.itemSize,x.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&d.geometry.setAttribute(_,a[_]);st.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),u.push(v)}return c.isGroup?(c.clear(),c.add(...u),c):u[0]}))}},Tp="glTF",aa=12,xp={JSON:1313821514,BIN:5130562},c0=class{constructor(r){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(r,0,aa),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(r.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-aa,i=new DataView(r,aa),s=0;for(;s<n;){let a=i.getUint32(s,!0);s+=4;let o=i.getUint32(s,!0);if(s+=4,o===xp.JSON){let c=new Uint8Array(r,aa+s,a);this.content=t.decode(c)}else if(o===xp.BIN){let c=aa+s;this.body=r.slice(c,c+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},h0=class{constructor(r,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=r,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(r,e){let t=this.json,n=this.dracoLoader,i=r.extensions[this.name].bufferView,s=r.extensions[this.name].attributes,a={},o={},c={};for(let l in s){let h=xh[l]||l.toLowerCase();a[h]=s[l]}for(let l in r.attributes){let h=xh[l]||l.toLowerCase();if(s[l]!==void 0){let u=t.accessors[r.attributes[l]],d=$r[u.componentType];c[h]=d.name,o[h]=u.normalized===!0}}return e.getDependency("bufferView",i).then(function(l){return new Promise(function(h,u){n.decodeDracoFile(l,function(d){for(let p in d.attributes){let g=d.attributes[p],f=o[p];f!==void 0&&(g.normalized=f)}h(d)},a,c,xt,u)})})}},u0=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(r,e){return(e.texCoord===void 0||e.texCoord===r.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(r=r.clone(),e.texCoord!==void 0&&(r.channel=e.texCoord),e.offset!==void 0&&r.offset.fromArray(e.offset),e.rotation!==void 0&&(r.rotation=e.rotation),e.scale!==void 0&&r.repeat.fromArray(e.scale),r.needsUpdate=!0),r}},d0=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},wp=class extends Qn{constructor(r,e,t,n){super(r,e,t,n)}copySampleValue_(r){let e=this.resultBuffer,t=this.sampleValues,n=this.valueSize,i=r*n*3+n;for(let s=0;s!==n;s++)e[s]=t[i+s];return e}interpolate_(r,e,t,n){let i=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=a*2,c=a*3,l=n-e,h=(t-e)/l,u=h*h,d=u*h,p=r*c,g=p-c,f=-2*d+3*u,m=d-u,v=1-f,_=m-u+h;for(let x=0;x!==a;x++){let y=s[g+x+a],M=s[g+x+o]*l,b=s[p+x+a],T=s[p+x]*l;i[x]=v*y+_*M+f*b+m*T}return i}},p0=new Lt,m0=class extends wp{interpolate_(r,e,t,n){let i=super.interpolate_(r,e,t,n);return p0.fromArray(i).normalize().toArray(i),i}},sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yp={9728:qt,9729:ht,9984:Go,9985:Xr,9986:ji,9987:vn},Mp={33071:Rn,33648:wr,10497:Vt},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},f0={CUBICSPLINE:void 0,LINEAR:Ui,STEP:Di},vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),r.DefaultMaterial}function Qi(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v0(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function _0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x0(r){let e,t=r.extensions&&r.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_h(t.attributes):e=r.indices+":"+_h(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+_h(r.targets[n]);return e}function _h(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function yh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function y0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var M0=new Me,S0=class{constructor(r={},e={}){this.json=r,this.extensions={},this.plugins={},this.options=e,this.cache=new Wg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,n=-1,i=!1,s=-1;if(typeof navigator<"u"){let a=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);n=t&&o?parseInt(o[1],10):-1,i=a.indexOf("Firefox")>-1,s=i?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&n<17||i&&s<98?this.textureLoader=new ei(this.options.manager):this.textureLoader=new Ys(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(r){this.extensions=r}setPlugins(r){this.plugins=r}parse(r,e){let t=this,n=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(s){let a={scene:s[0][n.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:n.asset,parser:t,userData:{}};return Qi(i,a,n),Nn(a,n),Promise.all(t._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();r(a)})}).catch(e)}_markDefs(){let r=this.json.nodes||[],e=this.json.skins||[],t=this.json.meshes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n].joints;for(let a=0,o=s.length;a<o;a++)r[s[a]].isBone=!0}for(let n=0,i=r.length;n<i;n++){let s=r[n];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(t[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(r,e){e!==void 0&&(r.refs[e]===void 0&&(r.refs[e]=r.uses[e]=0),r.refs[e]++)}_getNodeRef(r,e,t){if(r.refs[e]<=1)return t;let n=t.clone(),i=(s,a)=>{let o=this.associations.get(s);o!=null&&this.associations.set(a,o);for(let[c,l]of s.children.entries())i(l,a.children[c])};return i(t,n),n.name+="_instance_"+r.uses[e]++,n}_invokeOne(r){let e=Object.values(this.plugins);e.push(this);for(let t=0;t<e.length;t++){let n=r(e[t]);if(n)return n}return null}_invokeAll(r){let e=Object.values(this.plugins);e.unshift(this);let t=[];for(let n=0;n<e.length;n++){let i=r(e[n]);i&&t.push(i)}return t}getDependency(r,e){let t=r+":"+e,n=this.cache.get(t);if(!n){switch(r){case"scene":n=this.loadScene(e);break;case"node":n=this._invokeOne(function(i){return i.loadNode&&i.loadNode(e)});break;case"mesh":n=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(e)});break;case"accessor":n=this.loadAccessor(e);break;case"bufferView":n=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(e)});break;case"buffer":n=this.loadBuffer(e);break;case"material":n=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(e)});break;case"texture":n=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(e)});break;case"skin":n=this.loadSkin(e);break;case"animation":n=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(e)});break;case"camera":n=this.loadCamera(e);break;default:if(n=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(r,e)}),!n)throw new Error("Unknown type: "+r);break}this.cache.add(t,n)}return n}getDependencies(r){let e=this.cache.get(r);if(!e){let t=this,n=this.json[r+(r==="mesh"?"es":"s")]||[];e=Promise.all(n.map(function(i,s){return t.getDependency(r,s)})),this.cache.add(r,e)}return e}loadBuffer(r){let e=this.json.buffers[r],t=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&r===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(i,s){t.load(ni.resolveURL(e.uri,n.path),i,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(r){let e=this.json.bufferViews[r];return this.getDependency("buffer",e.buffer).then(function(t){let n=e.byteLength||0,i=e.byteOffset||0;return t.slice(i,i+n)})}loadAccessor(r){let e=this,t=this.json,n=this.json.accessors[r];if(n.bufferView===void 0&&n.sparse===void 0){let s=gh[n.type],a=$r[n.componentType],o=n.normalized===!0,c=new a(n.count*s);return Promise.resolve(new dt(c,s,o))}let i=[];return n.bufferView!==void 0?i.push(this.getDependency("bufferView",n.bufferView)):i.push(null),n.sparse!==void 0&&(i.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(i).then(function(s){let a=s[0],o=gh[n.type],c=$r[n.componentType],l=c.BYTES_PER_ELEMENT,h=l*o,u=n.byteOffset||0,d=n.bufferView!==void 0?t.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,g,f;if(d&&d!==h){let m=Math.floor(u/d),v="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,_=e.cache.get(v);_||(g=new c(a,m*d,n.count*d/l),_=new Ss(g,d/l),e.cache.add(v,_)),f=new bs(_,o,u%d/l,p)}else a===null?g=new c(n.count*o):g=new c(a,u,n.count*o),f=new dt(g,o,p);if(n.sparse!==void 0){let m=gh.SCALAR,v=$r[n.sparse.indices.componentType],_=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,y=new v(s[1],_,n.sparse.count*m),M=new c(s[2],x,n.sparse.count*o);a!==null&&(f=new dt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let b=0,T=y.length;b<T;b++){let R=y[b];if(f.setX(R,M[b*o]),o>=2&&f.setY(R,M[b*o+1]),o>=3&&f.setZ(R,M[b*o+2]),o>=4&&f.setW(R,M[b*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=p}return f})}loadTexture(r){let e=this.json,t=this.options,n=e.textures[r].source,i=e.images[n],s=this.textureLoader;if(i.uri){let a=t.manager.getHandler(i.uri);a!==null&&(s=a)}return this.loadTextureImage(r,n,s)}loadTextureImage(r,e,t){let n=this,i=this.json,s=i.textures[r],a=i.images[e],o=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(e,t).then(function(l){l.flipY=!1,l.name=s.name||a.name||"",l.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(l.name=a.uri);let h=(i.samplers||{})[s.sampler]||{};return l.magFilter=yp[h.magFilter]||ht,l.minFilter=yp[h.minFilter]||vn,l.wrapS=Mp[h.wrapS]||Vt,l.wrapT=Mp[h.wrapT]||Vt,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==qt&&l.minFilter!==ht,n.associations.set(l,{textures:r}),l}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(r,e){let t=this,n=this.json,i=this.options;if(this.sourceCache[r]!==void 0)return this.sourceCache[r].then(h=>h.clone());let s=n.images[r],a=self.URL||self.webkitURL,o=s.uri||"",c=!1;if(s.bufferView!==void 0)o=t.getDependency("bufferView",s.bufferView).then(function(h){c=!0;let u=new Blob([h],{type:s.mimeType});return o=a.createObjectURL(u),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+r+" is missing URI and bufferView");let l=Promise.resolve(o).then(function(h){return new Promise(function(u,d){let p=u;e.isImageBitmapLoader===!0&&(p=function(g){let f=new _t(g);f.needsUpdate=!0,u(f)}),e.load(ni.resolveURL(h,i.path),p,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(o),Nn(h,s),h.userData.mimeType=s.mimeType||y0(s.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[r]=l,l}assignTexture(r,e,t,n){let i=this;return this.getDependency("texture",t.index).then(function(s){if(!s)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(s=s.clone(),s.channel=t.texCoord),i.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let a=t.extensions!==void 0?t.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=i.associations.get(s);s=i.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),i.associations.set(s,o)}}return n!==void 0&&(s.colorSpace=n),r[e]=s,s})}assignFinalMaterial(r){let e=r.geometry,t=r.material,n=e.attributes.tangent===void 0,i=e.attributes.color!==void 0,s=e.attributes.normal===void 0;if(r.isPoints){let a="PointsMaterial:"+t.uuid,o=this.cache.get(a);o||(o=new Ur,Wt.prototype.copy.call(o,t),o.color.copy(t.color),o.map=t.map,o.sizeAttenuation=!1,this.cache.add(a,o)),t=o}else if(r.isLine){let a="LineBasicMaterial:"+t.uuid,o=this.cache.get(a);o||(o=new Dr,Wt.prototype.copy.call(o,t),o.color.copy(t.color),o.map=t.map,this.cache.add(a,o)),t=o}if(n||i||s){let a="ClonedMaterial:"+t.uuid+":";n&&(a+="derivative-tangents:"),i&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let o=this.cache.get(a);o||(o=t.clone(),i&&(o.vertexColors=!0),s&&(o.flatShading=!0),n&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(a,o),this.associations.set(o,this.associations.get(t))),t=o}r.material=t}getMaterialType(){return At}loadMaterial(r){let e=this,t=this.json,n=this.extensions,i=t.materials[r],s,a={},o=i.extensions||{},c=[];if(o[Ge.KHR_MATERIALS_UNLIT]){let h=n[Ge.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(a,i,e))}else{let h=i.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],xt),a.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",h.baseColorTexture,Ke)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(r)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(r,a)})))}i.doubleSided===!0&&(a.side=vt);let l=i.alphaMode||vh.OPAQUE;if(l===vh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,l===vh.MASK&&(a.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&s!==kt&&(c.push(e.assignTexture(a,"normalMap",i.normalTexture)),a.normalScale=new le(1,1),i.normalTexture.scale!==void 0)){let h=i.normalTexture.scale;a.normalScale.set(h,h)}if(i.occlusionTexture!==void 0&&s!==kt&&(c.push(e.assignTexture(a,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&s!==kt){let h=i.emissiveFactor;a.emissive=new Ee().setRGB(h[0],h[1],h[2],xt)}return i.emissiveTexture!==void 0&&s!==kt&&c.push(e.assignTexture(a,"emissiveMap",i.emissiveTexture,Ke)),Promise.all(c).then(function(){let h=new s(a);return i.name&&(h.name=i.name),Nn(h,i),e.associations.set(h,{materials:r}),i.extensions&&Qi(n,h,i),h})}createUniqueName(r){let e=et.sanitizeNodeName(r||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(r){let e=this,t=this.extensions,n=this.primitiveCache;function i(a){return t[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(o){return Sp(o,a,e)})}let s=[];for(let a=0,o=r.length;a<o;a++){let c=r[a],l=x0(c),h=n[l];if(h)s.push(h.promise);else{let u;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?u=i(c):u=Sp(new qe,c,e),n[l]={primitive:c,promise:u},s.push(u)}}return Promise.all(s)}loadMesh(r){let e=this,t=this.json,n=this.extensions,i=t.meshes[r],s=i.primitives,a=[];for(let o=0,c=s.length;o<c;o++){let l=s[o].material===void 0?g0(this.cache):this.getDependency("material",s[o].material);a.push(l)}return a.push(e.loadGeometries(s)),Promise.all(a).then(function(o){let c=o.slice(0,o.length-1),l=o[o.length-1],h=[];for(let d=0,p=l.length;d<p;d++){let g=l[d],f=s[d],m,v=c[d];if(f.mode===sn.TRIANGLES||f.mode===sn.TRIANGLE_STRIP||f.mode===sn.TRIANGLE_FAN||f.mode===void 0)m=i.isSkinnedMesh===!0?new Ts(g,v):new He(g,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===sn.TRIANGLE_STRIP?m.geometry=_p(m.geometry,na):f.mode===sn.TRIANGLE_FAN&&(m.geometry=_p(m.geometry,Yr));else if(f.mode===sn.LINES)m=new Es(g,v);else if(f.mode===sn.LINE_STRIP)m=new Bi(g,v);else if(f.mode===sn.LINE_LOOP)m=new As(g,v);else if(f.mode===sn.POINTS)m=new Rs(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&_0(m,i),m.name=e.createUniqueName(i.name||"mesh_"+r),Nn(m,i),f.extensions&&Qi(n,m,f),e.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)e.associations.set(h[d],{meshes:r,primitives:d});if(h.length===1)return i.extensions&&Qi(n,h[0],i),h[0];let u=new Ot;i.extensions&&Qi(n,u,i),e.associations.set(u,{meshes:r});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}loadCamera(r){let e,t=this.json.cameras[r],n=t[t.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?e=new Et(lt.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):t.type==="orthographic"&&(e=new gn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),t.name&&(e.name=this.createUniqueName(t.name)),Nn(e,t),Promise.resolve(e)}loadSkin(r){let e=this.json.skins[r],t=[];for(let n=0,i=e.joints.length;n<i;n++)t.push(this._loadNodeShallow(e.joints[n]));return e.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",e.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(n){let i=n.pop(),s=n,a=[],o=[];for(let c=0,l=s.length;c<l;c++){let h=s[c];if(h){a.push(h);let u=new Me;i!==null&&u.fromArray(i.array,c*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ws(a,o)})}loadAnimation(r){let e=this.json,t=this,n=e.animations[r],i=n.name?n.name:"animation_"+r,s=[],a=[],o=[],c=[],l=[];for(let h=0,u=n.channels.length;h<u;h++){let d=n.channels[h],p=n.samplers[d.sampler],g=d.target,f=g.node,m=n.parameters!==void 0?n.parameters[p.input]:p.input,v=n.parameters!==void 0?n.parameters[p.output]:p.output;g.node!==void 0&&(s.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",v)),c.push(p),l.push(g))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l)]).then(function(h){let u=h[0],d=h[1],p=h[2],g=h[3],f=h[4],m=[];for(let _=0,x=u.length;_<x;_++){let y=u[_],M=d[_],b=p[_],T=g[_],R=f[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let P=t._createAnimationTracks(y,M,b,T,R);if(P)for(let L=0;L<P.length;L++)m.push(P[L])}let v=new Hs(i,void 0,m);return Nn(v,n),v})}createNodeMesh(r){let e=this.json,t=this,n=e.nodes[r];return n.mesh===void 0?null:t.getDependency("mesh",n.mesh).then(function(i){let s=t._getNodeRef(t.meshCache,n.mesh,i);return n.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let o=0,c=n.weights.length;o<c;o++)a.morphTargetInfluences[o]=n.weights[o]}),s})}loadNode(r){let e=this.json,t=this,n=e.nodes[r],i=t._loadNodeShallow(r),s=[],a=n.children||[];for(let c=0,l=a.length;c<l;c++)s.push(t.getDependency("node",a[c]));let o=n.skin===void 0?Promise.resolve(null):t.getDependency("skin",n.skin);return Promise.all([i,Promise.all(s),o]).then(function(c){let l=c[0],h=c[1],u=c[2];u!==null&&l.traverse(function(d){d.isSkinnedMesh&&d.bind(u,M0)});for(let d=0,p=h.length;d<p;d++)l.add(h[d]);return l})}_loadNodeShallow(r){let e=this.json,t=this.extensions,n=this;if(this.nodeCache[r]!==void 0)return this.nodeCache[r];let i=e.nodes[r],s=i.name?n.createUniqueName(i.name):"",a=[],o=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(r)});return o&&a.push(o),i.camera!==void 0&&a.push(n.getDependency("camera",i.camera).then(function(c){return n._getNodeRef(n.cameraCache,i.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(r)}).forEach(function(c){a.push(c)}),this.nodeCache[r]=Promise.all(a).then(function(c){let l;if(i.isBone===!0?l=new Lr:c.length>1?l=new Ot:c.length===1?l=c[0]:l=new st,l!==c[0])for(let h=0,u=c.length;h<u;h++)l.add(c[h]);if(i.name&&(l.userData.name=i.name,l.name=s),Nn(l,i),i.extensions&&Qi(t,l,i),i.matrix!==void 0){let h=new Me;h.fromArray(i.matrix),l.applyMatrix4(h)}else i.translation!==void 0&&l.position.fromArray(i.translation),i.rotation!==void 0&&l.quaternion.fromArray(i.rotation),i.scale!==void 0&&l.scale.fromArray(i.scale);if(!n.associations.has(l))n.associations.set(l,{});else if(i.mesh!==void 0&&n.meshCache.refs[i.mesh]>1){let h=n.associations.get(l);n.associations.set(l,{...h})}return n.associations.get(l).nodes=r,l}),this.nodeCache[r]}loadScene(r){let e=this.extensions,t=this.json.scenes[r],n=this,i=new Ot;t.name&&(i.name=n.createUniqueName(t.name)),Nn(i,t),t.extensions&&Qi(e,i,t);let s=t.nodes||[],a=[];for(let o=0,c=s.length;o<c;o++)a.push(n.getDependency("node",s[o]));return Promise.all(a).then(function(o){for(let l=0,h=o.length;l<h;l++)i.add(o[l]);let c=l=>{let h=new Map;for(let[u,d]of n.associations)(u instanceof Wt||u instanceof _t)&&h.set(u,d);return l.traverse(u=>{let d=n.associations.get(u);d!=null&&h.set(u,d)}),h};return n.associations=c(i),i})}_createAnimationTracks(r,e,t,n,i){let s=[],a=r.name?r.name:r.uuid,o=[];bi[i.path]===bi.weights?r.traverse(function(u){u.morphTargetInfluences&&o.push(u.name?u.name:u.uuid)}):o.push(a);let c;switch(bi[i.path]){case bi.weights:c=Cn;break;case bi.rotation:c=In;break;case bi.translation:case bi.scale:c=Pn;break;default:t.itemSize===1?c=Cn:c=Pn;break}let l=n.interpolation!==void 0?f0[n.interpolation]:Ui,h=this._getArrayFromAccessor(t);for(let u=0,d=o.length;u<d;u++){let p=new c(o[u]+"."+bi[i.path],e.array,h,l);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),s.push(p)}return s}_getArrayFromAccessor(r){let e=r.array;if(r.normalized){let t=yh(e.constructor),n=new Float32Array(e.length);for(let i=0,s=e.length;i<s;i++)n[i]=e[i]*t;e=n}return e}_createCubicSplineTrackInterpolant(r){r.createInterpolant=function(e){let t=this instanceof In?m0:wp;return new t(this.times,this.values,this.getValueSize()/3,e)},r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b0(r,e,t){let n=e.attributes,i=new Bt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),o.normalized){let h=yh($r[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new w,c=new w;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let f=yh($r[d.componentType]);c.multiplyScalar(f)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new zt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Sp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=xh[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Xe.workingColorSpace!==xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Nn(r,e),b0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?v0(r,e.targets,t):r})}var Ep=class extends Gs{constructor(r){super(r),this.type=_n}parse(r){let e=function(f,m){switch(f){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(m||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(m||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(m||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(m||""))}},t=function(f,m,v){m=m||1024;let _=f.pos,x=-1,y=0,M="",b=String.fromCharCode.apply(null,new Uint16Array(f.subarray(_,_+128)));for(;0>(x=b.indexOf(`
`))&&y<m&&_<f.byteLength;)M+=b,y+=b.length,_+=128,b+=String.fromCharCode.apply(null,new Uint16Array(f.subarray(_,_+128)));return-1<x?(v!==!1&&(f.pos+=y+x+1),M+b.slice(0,x)):!1},n=function(f){let m=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,x=/^\s*FORMAT=(\S+)\s*$/,y=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,M={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},b,T;for((f.pos>=f.byteLength||!(b=t(f)))&&e(1,"no header found"),(T=b.match(m))||e(3,"bad initial token"),M.valid|=1,M.programtype=T[1],M.string+=b+`
`;b=t(f),b!==!1;){if(M.string+=b+`
`,b.charAt(0)==="#"){M.comments+=b+`
`;continue}if((T=b.match(v))&&(M.gamma=parseFloat(T[1])),(T=b.match(_))&&(M.exposure=parseFloat(T[1])),(T=b.match(x))&&(M.valid|=2,M.format=T[1]),(T=b.match(y))&&(M.valid|=4,M.height=parseInt(T[1],10),M.width=parseInt(T[2],10)),M.valid&2&&M.valid&4)break}return M.valid&2||e(3,"missing format specifier"),M.valid&4||e(3,"missing image size specifier"),M},i=function(f,m,v){let _=m;if(_<8||_>32767||f[0]!==2||f[1]!==2||f[2]&128)return new Uint8Array(f);_!==(f[2]<<8|f[3])&&e(3,"wrong scanline width");let x=new Uint8Array(4*m*v);x.length||e(4,"unable to allocate buffer space");let y=0,M=0,b=4*_,T=new Uint8Array(4),R=new Uint8Array(b),P=v;for(;P>0&&M<f.byteLength;){M+4>f.byteLength&&e(1),T[0]=f[M++],T[1]=f[M++],T[2]=f[M++],T[3]=f[M++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=_)&&e(3,"bad rgbe scanline format");let L=0,N;for(;L<b&&M<f.byteLength;){N=f[M++];let k=N>128;if(k&&(N-=128),(N===0||L+N>b)&&e(3,"bad scanline data"),k){let F=f[M++];for(let z=0;z<N;z++)R[L++]=F}else R.set(f.subarray(M,M+N),L),L+=N,M+=N}let U=_;for(let k=0;k<U;k++){let F=0;x[y]=R[k+F],F+=_,x[y+1]=R[k+F],F+=_,x[y+2]=R[k+F],F+=_,x[y+3]=R[k+F],y+=4}P--}return x},s=function(f,m,v,_){let x=f[m+3],y=Math.pow(2,x-128)/255;v[_+0]=f[m+0]*y,v[_+1]=f[m+1]*y,v[_+2]=f[m+2]*y,v[_+3]=1},a=function(f,m,v,_){let x=f[m+3],y=Math.pow(2,x-128)/255;v[_+0]=fi.toHalfFloat(Math.min(f[m+0]*y,65504)),v[_+1]=fi.toHalfFloat(Math.min(f[m+1]*y,65504)),v[_+2]=fi.toHalfFloat(Math.min(f[m+2]*y,65504)),v[_+3]=fi.toHalfFloat(1)},o=new Uint8Array(r);o.pos=0;let c=n(o),l=c.width,h=c.height,u=i(o.subarray(o.pos),l,h),d,p,g;switch(this.type){case Ut:g=u.length/4;let f=new Float32Array(g*4);for(let v=0;v<g;v++)s(u,v*4,f,v*4);d=f,p=Ut;break;case _n:g=u.length/4;let m=new Uint16Array(g*4);for(let v=0;v<g;v++)a(u,v*4,m,v*4);d=m,p=_n;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:l,height:h,data:d,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p}}setDataType(r){return this.type=r,this}load(r,e,t,n){function i(s,a){switch(s.type){case Ut:case _n:s.colorSpace=xt,s.minFilter=ht,s.magFilter=ht,s.generateMipmaps=!1,s.flipY=!0;break}e&&e(s,a)}return super.load(r,i,t,n)}};var{clamp:Mh,lerp:er,smoothstep:bh}=lt,Ap=["head","cheek","chin","ear","belly","tail","paw","body"];function Sh(r,e,t,n,i){return bh(r,e,t)*(1-bh(r,n,i))}var rl=`
  uniform vec2 catEars;
  void catPose(inout vec3 p,inout vec3 n,inout vec3 dir){
    float weight=smoothstep(2.64,2.96,p.y)*smoothstep(.24,.43,abs(p.x));
    float angle=weight*(p.x<0. ? catEars.x : -catEars.y);
    if(abs(angle)>.0001){
      float c=cos(angle),s=sin(angle);
      mat2 rot=mat2(c,s,-s,c);
      vec2 root=vec2(sign(p.x)*.46,2.72);
      p.xy=root+rot*(p.xy-root);n.xy=rot*n.xy;dir.xy=rot*dir.xy;
    }
  }`;function Rp(){let r=new je(0,0,0,0),e=new le,t={catFace:{value:r},catEars:{value:e}},n=Object.fromEntries(Ap.map(y=>[y,0])),i,s,a,o=-1/0,c=-1/0,l=0,h=!0,u=-1/0,d=1,p=0,g=0,f=0,m=0,v=0,_=!1,x=-1/0;return{uniforms:t,update(y,M,b,T,R){(i===void 0||y-i>1)&&(l=0,h=!0,c=u=-1/0,s=y+2+Math.random()*2,a=y+4+Math.random()*2);let P=Mh(y-(i??y),0,.08);i=y;let L=1-Math.exp(-P*5.4),N=!!(M||T.busy||T.landed||T.mouth||R);(M||T.landed)&&(x=Math.max(x,y+.09),_=!0,s=Math.max(s,y+2.6)),N?(c=u=-1/0,a=Math.max(a,y+4)):y>=a&&y-o>.35&&(h?(c=y,s=Math.max(s,y+2.7)):(u=y,d=Math.random()<.5?-1:1,p=.003+Math.random()*.005),h=!h,a=y+4.8+Math.random()*2.5),y>=s&&(o=y,s=y+3.1+Math.random()*4);for(let S of Ap)n[S]=er(n[S],M===S?1:0,L);M&&b&&(g=er(g,Math.sign(b),L));let{head:U,cheek:k,chin:F,ear:z,belly:H,tail:j,paw:q,body:ie}=n,he=Mh(T.tension??0,0,1);if(_||y<x){let S=v<1;v=Math.min(1,v+P/.13),v===1&&(S&&(x=Math.max(x,y+.16)),_=!1)}else v=Math.max(0,v-P/.24);let ae=bh(v,0,1);r.x=r.y=ae;let te=Sh(y-c,0,.6,1.55,2.45);l=R?0:er(l,te,1-Math.exp(-P*(N?15:12)));let Z=l*(1-ae),J=Sh(y-u,0,.3,.86,1.36),ne=.028*Z+.017*d*J+g*(.032*j+.023*z+.01*k),de=.012*Z+p*J+.016*H+.005*F-.006*j;r.z=er(r.z,R?0:ne,1-Math.exp(-P*9)),r.w=er(r.w,R?0:de,1-Math.exp(-P*9));let xe=.07*j+.035*H+.04*he,A=.2*z,E=R?.45:1;e.set((xe+A*(1-g)*.5)*E,(xe+A*(1+g)*.5)*E);let V=.69*Z+ae*(.73+.1*U+.17*k+.23*F+.06*ie);f=er(f,V,1-Math.exp(-P*(V>f?4.7:3.7)));let B=Mh((T.mouth??0)*.79+.16*H,0,1);return m=er(m,B,1-Math.exp(-P*13)),{blink:R?0:Sh(y-o,0,.105,.135,.35),squint:(r.x+r.y)*.5,cheek:f,mouth:m,praise:Z,surprise:.4*H*(1-.7*ae)}}}}var tr=1.65,oa=`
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
    delta.z += .014*cheekLift+${tr}*lid*(lidDepth-photoPosition.z);
    return delta;
  }`,De=192,St=3.2,Qr=2*St/De;function Cp(r,e){let t=e.model,n=e.motionUniforms,i=t.geometry.boundingBox,s=i.getSize(new w),a=new Ht({glslVersion:ia,side:vt,uniforms:{...n,restMin:{value:i.min},restSize:{value:s}},vertexShader:`
      in vec3 photoPosition;
      uniform vec3 restMin,restSize;
      uniform float chestBreath;
      out vec3 rest,restNormal;
      out float viewDepth;
      ${rl}
      ${oa}
      void main(){
        vec3 p=position,n=normal,t=vec3(0.);
        catPose(p,n,t);
        p+=faceOffset(photoPosition,lidAt(photoPosition));
        vec3 chest=(position-vec3(0.,.86,1.015))/vec3(.36,.30,.24);
        p+=vec3(0.,.35,1.)*chestBreath*(1.-smoothstep(0.,1.,dot(chest,chest)));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        viewDepth=mv.z;
        rest=(position-restMin)/restSize;restNormal=normal;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      in vec3 rest,restNormal;
      in float viewDepth;
      layout(location=0) out vec4 original;
      layout(location=1) out vec4 contact;
      void main(){
        vec3 n=normalize(restNormal)*(gl_FrontFacing?1.:-1.);
        n/=max(.00001,abs(n.x)+abs(n.y)+abs(n.z));
        if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x>=0.?1.:-1.,n.y>=0.?1.:-1.);
        float z=floor(clamp(-viewDepth/16.,0.,1.)*65535.+.5);
        original=vec4(rest,1.);
        contact=vec4(floor(z/256.)/255.,mod(z,256.)/255.,.5+.5*n.xy);
      }`}),o=new He(t.geometry,a),c=new gi;o.matrixAutoUpdate=!1,o.frustumCulled=!1,c.add(o);let l=new gn(-St,St,St,-St,.04,42),h=new nn(De,De,{count:2}),u=new Uint8Array(De*De*4),d=new Uint8Array(u.length),p=new Float32Array(De*De).fill(-64),g=new Float64Array(4),f=new Int32Array(4),m=new Float64Array(6).fill(1/0),v=new Float64Array(6),_=new Me,x=-1/0,y=M=>Math.max(0,Math.min(De-1.001,(M+St)/Qr-.5));return{depth:p,update(M,b){let T=!_.equals(M.matrixWorld);if(!T&&b-x<1/30-.001)return;let{catEars:R,cheekAmount:P,squintAmount:L,chestBreath:N}=n;if(R.value.toArray(v),v[2]=P.value*.05,v[3]=L.value*.021,v[4]=N.value,v[5]=t.matrixWorld.elements[14],!T&&!v.some((k,F)=>Math.abs(k-m[F])>.004))return;m.set(v),x=b,_.copy(M.matrixWorld),l.matrix.copy(M.matrixWorld),l.matrixAutoUpdate=!1,l.updateMatrixWorld(!0),o.matrix.copy(t.matrixWorld),o.matrixWorldNeedsUpdate=!0;let U=r.getRenderTarget();r.setRenderTarget(h),r.clear(),r.render(c,l),r.readRenderTargetPixels(h,0,0,De,De,u,void 0,0),r.readRenderTargetPixels(h,0,0,De,De,d,void 0,1),r.setRenderTarget(U);for(let k=0;k<p.length;k++){let F=k*4;p[k]=u[F+3]?-(d[F]*256+d[F+1])*16/65535:-64}},projectContact(M,b,T){let R=Math.round(y(b)),P=Math.round(y(T)),L=12,N=[1/0,1/0,1/0,1/0],U=[0,0,0,0];for(let H=Math.max(0,P-L);H<=Math.min(De-1,P+L);H++)for(let j=Math.max(0,R-L);j<=Math.min(De-1,R+L);j++){let q=H*De+j,ie=q*4;if(!u[ie+3])continue;let he=u[ie]*s.x/255+i.min.x-M.x,ae=u[ie+1]*s.y/255+i.min.y-M.y,te=u[ie+2]*s.z/255+i.min.z-M.z,Z=he*he+ae*ae+te*te;if(Z>=N[3])continue;let J=3;for(;J>0&&Z<N[J-1];)N[J]=N[J-1],U[J]=U[J-1],J--;N[J]=Z,U[J]=q}if(N[0]>.22**2)return null;let k=0,F=0,z=0;for(let H=0;H<4;H++){let j=1/(N[H]+6e-5);k+=j*((U[H]%De+.5)*Qr-St),F+=j*((Math.floor(U[H]/De)+.5)*Qr-St),z+=j}return{x:k/z,y:F/z}},sample(M,b){if(Math.abs(M)>=St||Math.abs(b)>=St)return null;let T=y(M),R=y(b),P=Math.floor(T),L=Math.floor(R),N=P+L*De,U=T-P,k=R-L;f.set([N,N+1,N+De,N+De+1]),g.set([(1-U)*(1-k),U*(1-k),(1-U)*k,U*k]);let F=0;for(let te=1;te<4;te++)g[te]>g[F]&&(F=te);let z=f[F],H=p[z];if(H<-20)return null;let j=0,q=0,ie=new w,he=new w;for(let te=0;te<4;te++){let Z=f[te],J=g[te],ne=Z*4;if(Math.abs(p[Z]-H)>.14||!J)continue;j+=J,q+=J*p[Z],ie.x+=J*u[ne],ie.y+=J*u[ne+1],ie.z+=J*u[ne+2];let de=d[ne+2]/127.5-1,xe=d[ne+3]/127.5-1,A=1-Math.abs(de)-Math.abs(xe);if(A<0){let E=de;de=(1-Math.abs(xe))*Math.sign(de),xe=(1-Math.abs(E))*Math.sign(xe)}he.x+=J*de,he.y+=J*xe,he.z+=J*A}ie.multiplyScalar(1/(255*j)).multiply(s).add(i.min);let ae=te=>{let Z=p[z-te],J=p[z+te],ne=Math.abs(Z-H)<.14,de=Math.abs(J-H)<.14;return ne&&de?(J-Z)/(2*Qr):ne?(H-Z)/Qr:de?(J-H)/Qr:0};return{point:ie,normal:he.normalize(),viewZ:q/j,viewNormal:new w(-ae(1),-ae(De),1).normalize()}}}}var la=De/(St*2),Ip=r=>Math.floor((r+St)*la);function Pp(r,e,t){let n=r.depth,i=new Float32Array(De*De),s=new Float32Array(De*De),a=new Me,o=[...e,t].flatMap(h=>{let u=h.geometry.getAttribute("position");return Array.from({length:h.isInstancedMesh?h.count:1},(d,p)=>({mesh:h,position:u,indices:h.geometry.index?.array,instance:h.isInstancedMesh?new Me().fromArray(h.instanceMatrix.array,p*16):null,xs:new Float32Array(u.count),ys:new Float32Array(u.count),zs:new Float32Array(u.count)}))}),c=new Me,l=!0;return{seatDepth(h,u){let d=Ip(h),p=Ip(u);return d>=0&&d<De&&p>=0&&p<De?s[p*De+d]:-64},depthAt(h,u,d=0,p=!1){let g=Math.max(0,Math.min(De-1.001,(h+St)*la-.5)),f=Math.max(0,Math.min(De-1.001,(u+St)*la-.5)),m=Math.floor(g),v=Math.floor(f),_=m+v*De,x=g-m,y=f-v,M=n[_],b=n[_+1],T=n[_+De],R=n[_+De+1],P=_+ +(x>=.5)+De*+(y>=.5),L=s[P];if(p){let k=n[P];return k<-20||L>k?-64:k-d}let N=Math.max(M,b,T,R)-.12,U=(1-y)*((1-x)*Math.max(M,N)+x*Math.max(b,N))+y*((1-x)*Math.max(T,N)+x*Math.max(R,N));return Math.max(U-d,i[_],i[_+1],i[_+De],i[_+De+1])},invalidate(){l=!0},update(h,u){r.update(h,u);let d=e[0]?.matrixWorld;if(!(!l&&(!d||c.equals(d)))){l=!1,d&&c.copy(d),i.fill(-64),s.fill(-64);for(let{mesh:p,position:g,indices:f,xs:m,ys:v,zs:_,instance:x}of o){p.updateWorldMatrix(!0,!1),a.multiplyMatrices(h.matrixWorldInverse,p.matrixWorld),x&&a.multiply(x);let y=a.elements;for(let M=0;M<g.count;M++){let b=g.getX(M),T=g.getY(M),R=g.getZ(M);m[M]=(y[0]*b+y[4]*T+y[8]*R+y[12]+St)*la-.5,v[M]=(y[1]*b+y[5]*T+y[9]*R+y[13]+St)*la-.5,_[M]=y[2]*b+y[6]*T+y[10]*R+y[14]}for(let M=0,b=f?.length??g.count;M<b;M+=3){let T=f?.[M]??M,R=f?.[M+1]??M+1,P=f?.[M+2]??M+2,L=m[T],N=v[T],U=m[R],k=v[R],F=m[P],z=v[P],H=Math.max(0,Math.floor(Math.min(L,U,F)+.5)),j=Math.min(De-1,Math.floor(Math.max(L,U,F)+.5)),q=Math.max(0,Math.floor(Math.min(N,k,z)+.5)),ie=Math.min(De-1,Math.floor(Math.max(N,k,z)+.5)),he=Math.max(_[T],_[R],_[P]),ae=(U-L)*(z-N)-(F-L)*(k-N);if(!(p===t&&Math.abs(ae)<1e-8))for(let te=q;te<=ie;te++)for(let Z=H;Z<=j;Z++){let J=te*De+Z;if(p===t){let ne=((Z-L)*(z-N)-(F-L)*(te-N))/ae,de=((U-L)*(te-N)-(Z-L)*(k-N))/ae;ne>=0&&de>=0&&ne+de<=1&&(s[J]=Math.max(s[J],_[T]+ne*(_[R]-_[T])+de*(_[P]-_[T])))}else i[J]=Math.max(i[J],he)}}}}}}}var Lp=[["thumb",500,885,.09,.1,.86],["index",455,701,.062,.11,.98],["middle",359,633,.079,.113,1],["ring",285,639,.073,.107,.87],["little",216,669,.064,.095,.76],["palm",333,872,.16,.191,.93],["heel",235,940,.151,.16,.78],["ulnar",243,866,.141,.173,.83],["indexMid",412,745,.064,.118,.72],["middleMid",339,690,.083,.118,.74],["ringMid",276,698,.075,.112,.67],["littleMid",216,721,.065,.107,.57]],ca=Lp.length;function Dp(r){let e=r.getAttribute("position"),t=r.getAttribute("handClosed"),n=r.getAttribute("normal"),i=r.getAttribute("handClosedNormal"),s=Lp.map(([c,l,h,u,d,p])=>{let g=(l-432)/350,f=(718-h)/350,m=1/0,v=0;for(let _=0;_<e.count;_++){if(n.getZ(_)>-.58||i.getZ(_)>-.25)continue;let x=(e.getX(_)-g)**2+(e.getY(_)-f)**2;x<m&&(m=x,v=_)}return{id:c,rx:u,ry:d,weight:p,vertex:v,ox:e.getX(v),oy:e.getY(v),oz:e.getZ(v),cx:t.getX(v),cy:t.getY(v),cz:t.getZ(v),x:0,y:0,z:0,gap:1/0,force:0,viewZ:NaN,surfaceZ:NaN}}),a=new Float32Array(e.count*3),o=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){let l=e.getX(c),h=e.getY(c),u=c*3;for(let p=0;p<ca;p++){let g=s[p],f=(l-g.ox)/(2.05*g.rx),m=(h-g.oy)/(2.15*g.ry),v=f*f+m*m;if(v>=1)continue;let _=(1-v)**3/(v+1e-4);for(let x=0;x<3;x++)if(_>o[u+x]){for(let y=2;y>x;y--)o[u+y]=o[u+y-1],a[u+y]=a[u+y-1];o[u+x]=_,a[u+x]=p;break}}let d=.07+o[u]+o[u+1]+o[u+2];for(let p=0;p<3;p++)o[u+p]/=d}for(let c=0;c<ca;c++){let l=3*s[c].vertex;o.set([1,0,0],l),a[l]=c}return r.setAttribute("handPadIndex",new ve(a,3)),r.setAttribute("handPadWeight",new ve(o,3)),s}var T0=new w(.193,-.23,0),Up=new w(-.193,.23,.025);function Np(r){return r==="head"||r==="forehead"||r==="cheek"||r==="chin"||r==="ear"}var w0=new w(0,0,1),Fn=new w(-.4,-Math.sqrt(.84),0),E0=new Lt().setFromAxisAngle(w0,Math.asin(-Fn.x));function Fp(r,e){let t=r.attributes.position,n=r.attributes.normal,i=E0.clone(),s=Up.clone().add(T0).sub(Up.clone().applyQuaternion(i)),a=new w;function o(f,m=a){return m.fromBufferAttribute(t,f).applyQuaternion(i).add(s)}let c=e.map(f=>[o(f.vertex,new w)]),l=new Map;for(let f=0;f<t.count;f++){if(n.getZ(f)>.2)continue;let m=t.getX(f),v=t.getY(f);if((m+.629)*Fn.x+(v+.737)*Fn.y>-.025)continue;let _=Math.floor(m/.042)+96*Math.floor(v/.042),x=l.get(_);(x===void 0||t.getZ(f)<t.getZ(x))&&l.set(_,f)}let h=[];for(let f of l.values()){let m=o(f,new w),v=0,_=1/0;for(let[x,y]of e.entries()){let M=((t.getX(f)-y.ox)/y.rx)**2+((t.getY(f)-y.oy)/y.ry)**2;M<_&&(v=x,_=M)}h.push({point:m,nearest:v}),_<2.25&&c[v].push(m)}function u(f,m){let v=e[f];v.x=m.x,v.y=m.y,v.z=m.z}c.forEach((f,m)=>u(m,f[0]));let d=0,p=0,g=-6;return{vertex:o,palm:i,offset:s,originX:0,originY:0,fit(f,m,v,_,x,y,M,b,T,R=f,P=m,L){if(L){let k=c[2][0];f=L.x-k.x*v,m=L.y-k.y*v}if(!T){let k=this.originX+R-d,F=this.originY+P-p,z=f-k,H=m-F,j=Math.min(1,1.65*v*y/Math.max(1e-4,Math.hypot(z,H)));f=k+j*z,m=F+j*H}this.originX=f,this.originY=m,d=R,p=P;let N=-1/0,U=(k,F,z)=>_.depthAt(f+k.x*v,m+k.y*v,M[F],z)-k.z*v;for(let{point:k,nearest:F}of h)N=Math.max(N,U(k,F,!1));for(let[k,F]of c.entries()){let z=F[0],H=-1/0;if(x)for(let j of F){let q=U(j,k,!0);q>H&&(z=j,H=q)}u(k,z),N=Math.max(N,H)}return Number.isFinite(N)&&N>-20&&(g=N+b),g}}}var{clamp:sl,lerp:ha,smoothstep:nr}=lt;var Op=3.4;function A0(r){let e=new DataView(r),t=e.getUint32(4,!0),n=e.getUint32(8,!0),i=12+12*t;if(e.getUint32(0)!==1347438642||!t||n%3||i+n*2+t*3!==r.byteLength)throw new Error("Invalid two-pose hand");let s=new qe,a=d=>new ve(Float32Array.from(new Int16Array(r,d,t*3),p=>p/16e3),3),o=a(12),c=a(12+6*t);s.setIndex(new dt(new Uint16Array(r,i,n),1)),s.setAttribute("position",c),s.computeVertexNormals(),s.setAttribute("handClosedNormal",s.getAttribute("normal").clone()),s.setAttribute("handClosed",c),s.setAttribute("position",o),s.computeVertexNormals();let l=new Uint8Array(r,i+n*2,t*3),h=new Float32Array(t*3),u=new Ee;for(let d=0;d<h.length;d+=3)u.setRGB(l[d]/255,l[d+1]/255,l[d+2]/255,Ke).toArray(h,d);return s.setAttribute("color",new ve(h,3)),s}function R0(r,e){let i=new w(.64,1.28,.625),s=256*i.z,a=Array.from({length:r.attributes.position.count},(p,g)=>{let f=e.vertex(g,new w);return f.set((f.x+i.x)*s-.5,(f.y+i.y)*s-.5,f.z)}),o=new Float32Array(65536).fill(1/0),c=r.index.array;for(let p=0;p<c.length;p+=3){let g=a[c[p]],f=a[c[p+1]],m=a[c[p+2]],v=f.x-g.x,_=f.y-g.y,x=m.x-g.x,y=m.y-g.y,M=v*y-_*x;if(M>=0)continue;let b=Math.max(0,Math.ceil(Math.min(g.x,f.x,m.x))),T=Math.min(255,Math.max(g.x,f.x,m.x)),R=Math.max(0,Math.ceil(Math.min(g.y,f.y,m.y))),P=Math.min(255,Math.max(g.y,f.y,m.y));for(let L=R;L<=P;L++)for(let N=b;N<=T;N++){let U=((N-g.x)*y-(L-g.y)*x)/M,k=((L-g.y)*v-(N-g.x)*_)/M;if(U<0||k<0||U+k>1)continue;let F=L*256+N;o[F]=Math.min(o[F],g.z+U*(f.z-g.z)+k*(m.z-g.z))}}let l=Float32Array.from(o,p=>Number.isFinite(p)?1:0);for(let p=0;p<65536;p++)l[p]||(o[p]=0);let h=new Float32Array(65536);for(let p of[l,o])for(let g=0;g<3;g++)for(let f of[1,256]){for(let m=4*256;m<65536-4*256;m++){let v=0;for(let _=-4;_<=4;_++)v+=p[m+_*f];h[m]=v/9}p.set(h)}let u=new Uint8ClampedArray(65536*4);for(let p=256;p<65280;p++)u[4*p]=255*l[p],u[4*p+1]=128+500*(l[p+1]-l[p-1]),u[4*p+2]=128+500*(l[p+256]-l[p-256]),u[4*p+3]=255*(o[p]/Math.max(l[p],.001)+.1)/.4;let d=new vi(new Uint8Array(u.buffer),256,256);return d.minFilter=d.magFilter=ht,d.needsUpdate=!0,{map:d,uv:i}}function C0(){let r=[[.07,.209,.103,.002],[.006,.218,.108,.002],[-.018,.236,.123,.003],[-.015,.253,.139,.005],[.008,.262,.146,.007],[.044,.261,.143,.009],[.15,.267,.145,.009],[.26,.274,.152,.009],[.31,.272,.154,.008],[.335,.273,.153,.01],[.36,.268,.147,.007],[.376,.258,.14,.003],[.39,.275,.155,.003],[.41,.29,.17,.003],[.55,.295,.181,.003],[.82,.302,.185,.003],[1.12,.308,.188,.003],[2.1,.33,.204,.003],[Op,.357,.23,.003]],e=[r[0]];for(let o=1;o<r.length;o++){let c=r[o-1],l=r[o],h=Math.ceil(Math.abs(l[0]-c[0])/.13);for(let u=1;u<=h;u++)e.push(c.map((d,p)=>ha(d,l[p],u/h)))}let t=224,n=[],i=[],s=[];for(let[o,c,l,h]of e)for(let u=0;u<=t;u++){let d=u/t*2*Math.PI,p=h*1.28*Math.cos(d*32),g=1-nr(o,.16,.52),f=(c+p+.025*g)*Math.cos(d),m=o-.095*Math.sin(d)*(1-nr(o,0,.5));n.push(-.629+m*Fn.x-f*Fn.y,-.737+m*Fn.y+f*Fn.x,.095+(l+p+.038*g)*Math.sin(d)),s.push(u/t,o)}for(let o=1;o<e.length;o++)for(let c=0;c<t;c++){let l=(o-1)*(t+1)+c,h=l+1,u=l+t+1;i.push(l,h,u,h,u+1,u)}let a=new qe;return a.setAttribute("position",new ve(n,3)),a.setAttribute("uv",new ve(s,2)),a.setIndex(i),a.computeVertexNormals(),a}function I0(r){r.customProgramCacheKey=()=>"pipi-open-hand",r.onBeforeCompile=e=>{e.vertexShader=`varying float handRound; varying float underHem;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float d=dot(position.xy-vec2(-.629,-.737),vec2(${Fn.x},${Fn.y}));
        underHem=d+.095*clamp((position.z-.095)/.18,-1.,1.);
        transformed.z-=.12*smoothstep(-.15,-.025,d);
        handRound=clamp(.68+.32*transformedNormal.z+.20*(transformedNormal.y-transformedNormal.x),.46,1.15);`),e.fragmentShader=`varying float handRound; varying float underHem;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(underHem>.025)discard;
        vec3 openTone=vec3(.942,.456,.244)*handRound;
        diffuseColor.rgb=mix(openTone,diffuseColor.rgb*mix(1.,handRound,.55),.15);`).replace("#include <opaque_fragment>",`outgoingLight=mix(diffuseColor.rgb,outgoingLight,.34);
        #include <opaque_fragment>`)}}function P0(r,e){r.customProgramCacheKey=()=>"pipi-rigid-cuff",r.onBeforeCompile=t=>{t.uniforms.fadeEnd=e,t.vertexShader=`varying vec2 weaveUv;
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 weaveUv=uv;`),t.fragmentShader=`varying vec2 weaveUv; uniform float fadeEnd;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 stitch=weaveUv*vec2(96.,53.);
      float phase=stitch.y+abs(fract(stitch.x)-.5)*1.45;
      float thread=smoothstep(.03,.42,abs(fract(phase)-.5));
      float aa=1.-smoothstep(.32,.85,max(fwidth(stitch.x),fwidth(phase)));
      diffuseColor.rgb*=1.-aa*.12*(1.-thread);
      float channel=.5-.5*cos(weaveUv.x*201.06193);
      float band=1.-smoothstep(.335,.392,weaveUv.y);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.83,.73,.64),channel*band);
      diffuseColor.a*=1.-smoothstep(fadeEnd-.78,fadeEnd,weaveUv.y);
      float knit=.5+.5*cos(weaveUv.x*703.72);
      float micro=1.-smoothstep(.16,.70,fwidth(weaveUv.x*112.));
      diffuseColor.rgb*=1.-.15*micro*knit*(1.-band);
      diffuseColor.rgb*=mix(vec3(1.,.94,.86),vec3(1.01,.75,.54),smoothstep(.30,1.05,weaveUv.y));
    `)}}async function Bp(r){let e=await fetch(new URL("./soft-hand.mesh",import.meta.url));if(!e.ok)throw new Error("Petting hand unavailable");let t=new Ot,n=A0(await e.arrayBuffer());t.name="petting-hand",t.scale.setScalar(r);let i=new At({vertexColors:!0,roughness:.84,metalness:0,toneMapped:!1}),s=new At({color:16769726,roughness:.97,metalness:0,transparent:!0,depthWrite:!1}),a=Dp(n),o=Fp(n,a),c=a.map(({x:y,y:M,weight:b})=>({x:y,y:M,weight:b})),l=R0(n,o);i.addEventListener("dispose",()=>l.map.dispose());let h={value:0},u=new Float32Array(ca),d=new Float32Array(ca);I0(i),P0(s,h);let p=new He(n,i),g=new He(C0(),s);for(let y of[p,g])y.quaternion.copy(o.palm),y.position.copy(o.offset);p.frustumCulled=g.frustumCulled=!1,t.add(p,g),t.visible=!1;let f=new w(-.629,-.737,.095).applyQuaternion(o.palm).add(o.offset),m=0,v=0,_=0,x=0;return{model:t,imprint:l,get contact(){return u.some(y=>y>.1)},padLayout(){return a},pose(y,M,b,T,R,P,L,N,U){let k=sl(y-m,.001,.08),F=!t.visible;if(m=y,!b){t.visible=!1,v=0,_=0,d.fill(0),u.fill(0);for(let O of a)O.force=0,O.gap=1/0,O.viewZ=O.surfaceZ=NaN;return u}t.visible=!0;let z=b.x*M.right,H=b.y*M.top,j=L?.point,q=j?1-nr(j.y,1.85,2.17):0,ie=j?1-nr(j.y,.25,.55):0,he=O=>{let D=0,Y=.68*r;for(let W=0;W<6;W++){let X=(D+Y)*.5;P.depthAt(z+O*X,H+ha(-.2,.14,ie)*r,0,!0)>-20?D=X:Y=X}return D},ae=q>0?q*.46*(he(1)-he(-1)):0;_=F?ae:_+sl((ae-_)*(1-Math.exp(-16*k)),-1.25*r*k,1.25*r*k);let te=z+_,Z=0;if(U==="ear")Z=c[2].y*r;else if(U==="forehead"||U==="head"){let O=H+(c[2].y+.085)*r;for(let D=0;D<=16;D++){let Y=D*.036*r;if(P.depthAt(te,O-Y,0,!0)>-20){Z=Y;break}}}else if(!Np(U)&&q>0&&P.depthAt(te,H,0,!0)>-20){let O=r*ha(1.03,.12,ie),D=H-O;if(P.depthAt(te,D,0,!0)<-20){let Y=0,W=O;for(let X=0;X<6;X++){let oe=(Y+W)*.5;P.depthAt(te,D+oe,0,!0)>-20?W=oe:Y=oe}Z=-q*Math.min(O,W+.03*r)}}let J=(Z-v)*(1-Math.exp(-20*k));v=F?Z:v+sl(J,-2.4*r*k,2.4*r*k);let ne=H-v;F&&(x=y);let de=nr(y-x,0,R?.06:.13),xe=T&&de>.99,A=xe?N(c,v/r,_/r):null;for(let O=0;O<d.length;O++){let D=A?.[O]?.indent??0;d[O]=Math.min(D,ha(d[O],D,1-Math.exp(-17*k)))}let E=L&&(U==="paw"||U==="tail")?{x:z+(L.edgeX??0),y:H+(L.edgeY??0)}:null,V=o.fit(te,ne,r,P,T,k,d,T?.002:.048,F,z,H,E);te=o.originX,ne=o.originY;for(let O of a)O.x+=(te-z)/r,O.y+=(ne-H)/r;let B=xe?N(a):null,S=0;for(let O=0;O<a.length;O++){let D=a[O],Y=B?.[O];D.viewZ=V+r*D.z,D.surfaceZ=Y?Y.depth-d[O]:NaN,D.gap=Y?D.viewZ-D.surfaceZ:1/0,D.force=Y?1-nr(Math.abs(D.gap)/r,.015,.102):0,S=Math.max(S,D.force)}for(let O=0;O<a.length;O++){let D=a[O],Y=O>=5&&O<=7?.36:.235,W=1-nr(Math.abs(D.gap)/r,.045,Y);D.force=Math.max(D.force,.82*S*W),u[O]=D.force}h.value=sl((ne+M.top)/r+f.y,1.6,Op);let C=-M.top-r*(Math.max(...a.slice(0,5).map(O=>O.y))+v/r+.035);return t.position.set(te,ha(C,ne,de),V+(1-de)*.6).applyMatrix4(M.matrixWorld),t.quaternion.copy(M.quaternion),u}}}var{smoothstep:Qe,lerp:es}=lt,ir={height:.294,slope:.36,sideDrop:.015};function L0(r,e){let t=r.getAttribute("position"),n=r.getAttribute("normal"),i=r.getAttribute("photoPosition"),s=r.getAttribute("uv"),a=r.index.array,o=new Float64Array(a.length/3),c=new w,l=new w,h=new w,u=0;for(let L=0;L<a.length;L+=3)c.fromBufferAttribute(t,a[L]),l.fromBufferAttribute(t,a[L+1]).sub(c),h.fromBufferAttribute(t,a[L+2]).sub(c),u+=l.cross(h).length(),o[L/3]=u;let d=new Float32Array(e*3),p=new Float32Array(e*3),g=new Float32Array(e*4),f=new Float32Array(e*3),m=new Float32Array(e*2),v=new w,_=new w,x=new w,y=3051239713,M=0,b=0,T=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;for(let L=0;L<e;L++){let N=(L+T())*u/e;for(;b+1<o.length&&o[b]<N;)b++;let U=a[3*b],k=a[3*b+1],F=a[3*b+2],z=Math.sqrt(T()),H=T(),j=1-z,q=z*(1-H),ie=z*H,he=(ge,Q)=>Q.fromBufferAttribute(ge,U).multiplyScalar(j).addScaledVector(l.fromBufferAttribute(ge,k),q).addScaledVector(h.fromBufferAttribute(ge,F),ie);he(i,v);let ae=v.x+.035,te=v.y,Z=v.z,J=Math.abs(ae),ne=Math.max(.162,ir.height-ir.slope*Z-ir.sideDrop*Qe(J,.04,.18)),de=Qe(Math.abs(te-ne),.03,.07),xe=1-Qe(Z,.18,.42)*(1-Qe(J,.4,.54))*Qe(te,-.46,-.28)*(1-Qe(te,.16,.26)),A=Qe(J,.2,.44),E=Qe(te,.19,.34)*(1-Qe(te,.56,.71))*A,V=Qe(te,.715,.84)*Qe(J,.16,.28),B=(1-Qe(te,-.78,-.6))*Math.max(Qe(ae,.45,.62),Qe(-Z,.42,.62)*Qe(ae,.015,.15)),S=(1-Qe(te,-.4,.04))*Math.max(.65*A,Qe(-Z,.1,.48)),C=Qe(-Z,-.02,.33),O=Qe(te,.64,.72)*(1-V),D=Qe(Z,.3,.51)*Qe(te,.16,.23)*(1-Qe(te,.32,.39))*(1-Qe(J,.24,.4)),Y=Math.max(.66*C,.87*S,.95*E,V,B,.34*O),W=(1-Qe(te,-.86,-.73))*Qe(Z,.12,.36);if(Y*=Qe(te,-.932,-.87)*de*xe*(1-.84*W),Z>.33&&te>.26&&te<.66){let ge=Math.hypot((J-.145)/.128,(te-.568)/.11);Y*=Qe(ge,1,1.27)*Qe(J,.17,.26)}if(Y=Math.max(Y,.88*D*de),Y<=T())continue;he(t,c),he(n,_).normalize();let X=Math.sign(ae)||1,oe=Math.sin(11*ae+5*te+7*Z)*.07+Math.sin(19*te-8*Z)*.025;x.set(X*(.15+.68*E)+oe*.65,-1,-.46-.27*C),V>.01&&(x.x=es(x.x,X*.45,V),x.y=es(x.y,1,V),x.z=es(x.z,-.22,V)),B>.01&&(x.x=es(x.x,-Z*1.6,B),x.y=es(x.y,-.2,B),x.z=es(x.z,ae*1.6+.2,B)),x.x+=(T()-.5)*.075,x.z+=(T()-.5)*.08,x.addScaledVector(_,-x.dot(_)),x.lengthSq()<1e-4&&x.crossVectors(_,Math.abs(_.y)<.85?l.set(0,1,0):l.set(1,0,0)),x.normalize(),c.toArray(d,M*3),_.toArray(p,M*3),x.toArray(g,M*4);let pe=.82+.4*T(),ce=V*Qe(te,.825,.925);g[M*4+3]=(.058+.046*E+.035*B+.026*S+.026*D-.025*V)*pe*(1-.6*W)*(1-.62*ce),f[M*3]=(.008+.018*E+.013*B+.008*V+.004*S+.011*D)*pe*(1-.66*ce),f[M*3+1]=(.00135+.0012*T())*(1+.14*B),f[M*3+2]=.94+.32*T()**2,m[M*2]=s.getX(U)*j+s.getX(k)*q+s.getX(F)*ie,m[M*2+1]=s.getY(U)*j+s.getY(k)*q+s.getY(F)*ie,M++}let R=new qs,P=[0,.33,.72,1].flatMap(L=>[-1,L,0,1,L,0]);R.setAttribute("position",new ve(P,3)),R.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6]);for(let[L,N,U]of[["bladeRoot",d,3],["normal",p,3],["bladeFlow",g,4],["bladeShape",f,3],["uv",m,2]])R.setAttribute(L,new Jn(N.slice(0,M*U),U));return R.instanceCount=M,R}function zp(r,e,t,n){let i=typeof matchMedia<"u"&&matchMedia("(pointer:coarse)").matches,s=L0(r,i?42e3:79e3),a=new At({map:e,roughness:.98,transparent:!0,depthWrite:!1,side:vt,toneMapped:!1});a.forceSinglePass=!0;let o={value:new le(1,1)};a.onBeforeCompile=l=>{Object.assign(l.uniforms,t,{groomViewport:o}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 bladeRoot;
      attribute vec4 bladeFlow;
      attribute vec3 bladeShape;
      uniform vec2 groomViewport;
      varying float bladeAcross,bladeCoverage,bladeTone;
      ${n}`).replace("#include <begin_vertex>",`
        vec3 n=normalize(normal);
        vec3 tangent=bladeFlow.xyz;
        mat3 basis=mat3(modelViewMatrix);
        vec3 root=bladeRoot;
        vec3 slope,coatOffset,brush;
        vec2 response=coatResponse(root,n,basis,slope,coatOffset,brush);
        float pressure=response.x,brushed=response.y;
        root+=coatOffset;
        // Bend across the growth direction without flipping strands against the grain.
        vec3 bend=1.75*brushed*brush-.10*slope;
        tangent+=bend-tangent*dot(bend,tangent);
        tangent/=max(length(tangent),.01);
        catPose(root,n,tangent);
        float t=position.y;
        // The nap lies down without inflating the width or length of a hair.
        float flattened=pressure+(1.-pressure)*.68*brushed;
        float lift=bladeShape.x*(1.-.96*flattened);
        // Keep the roots planted while the free tips slide along the stroke.
        float reach=bladeFlow.w;
        root+=t*t*(.024*brushed*brush-.0022*slope);
        vec3 path=tangent*reach*t+n*(lift*t*(1.7-.7*t)-.0010);
        vec3 transformed=root+path;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec3 pathSlope=basis*(tangent*reach+n*(lift*(1.7-1.4*t)));
        vec2 across=vec2(-pathSlope.y,pathSlope.x)/max(.0001,length(pathSlope.xy));
        float pixelScale=.5*groomViewport.y*projectionMatrix[1][1];
        if(isPerspectiveMatrix(projectionMatrix))pixelScale/=max(.001,-mvPosition.z);
        float widthPx=bladeShape.y*(1.-.96*t)*pixelScale;
        float supportPx=max(.95,widthPx);
        mvPosition.xy+=across*position.x*supportPx/pixelScale;
        gl_Position=projectionMatrix*mvPosition;
        vec3 viewDir=isPerspectiveMatrix(projectionMatrix) ? normalize(-mvPosition.xyz) : vec3(0.,0.,1.);
        float rim=1.-smoothstep(.13,.68,abs(dot(normalize(normalMatrix*n),viewDir)));
        bladeAcross=position.x;
        bladeCoverage=mix(.46,.89,rim)*(.80+.20*t)*widthPx/supportPx;
        bladeCoverage*=1.+min(1.,brushed+.14*length(slope));
        bladeTone=bladeShape.z*(.95+.16*t+.19*rim*t*t)*pileLight(slope,basis);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      varying float bladeAcross,bladeCoverage,bladeTone;`).replace("#include <map_fragment>",`
        vec4 coat=textureLod(map,vMapUv,1.5);
        diffuseColor.rgb*=coat.rgb*bladeTone;
        diffuseColor.a*=bladeCoverage*(1.-smoothstep(.36,1.,abs(bladeAcross)));`).replace("#include <normal_fragment_begin>",Ne.normal_fragment_begin.replace("normal *= faceDirection;","")).replace("#include <opaque_fragment>",`
        outgoingLight=mix(diffuseColor.rgb,outgoingLight,.25);
        #include <opaque_fragment>`)};let c=new He(s,a);return c.name="Pipi groom",c.frustumCulled=!1,c.renderOrder=-1,c.onBeforeRender=l=>l.getDrawingBufferSize(o.value),c.raycast=()=>{},c}function kp(r,e){let t=[],n=[],i=[],s=[],a=new Zs,o=new w(0,0,-1),c=r.geometry.getAttribute("photoPosition"),l=new w,h=[[.143,.457,.73,.051],[.112,.444,.79,-.024],[.164,.441,.7,-.103],[.106,.428,.75,-.154],[.143,.42,.69,-.228],[.122,.405,.63,-.322]],u=12,d=4,p=new w,g=new w,f=new w;for(let x of[-1,1])for(let[y,M,b,T]of h){a.set(new w(x*y*1.65,(M+.9521)*1.65,3),o);let R=a.intersectObject(r,!1)[0];if(!R)continue;let P=t.length/3,L=R.point,{a:N,b:U,c:k}=R.face;pn.getInterpolatedAttribute(c,N,U,k,R.barycoord,l);let F=new Or(L,L.clone().add(new w(x*b*.32,.022+.11*T,.027)),L.clone().add(new w(x*b*.77,.045+.58*T,-.056)),L.clone().add(new w(x*b,T,-.18-.12*T)));for(let z=0;z<=u;z++){let H=z/u,j=F.getPoint(H);F.getTangent(H,p),g.crossVectors(p,o).normalize(),f.crossVectors(p,g).normalize();let q=.0031*(1-.9*H),ie=lt.smoothstep(H,0,.19)*(1-.64*lt.smoothstep(H,.69,1));for(let he=0;he<d;he++){let ae=he*Math.PI*2/d,te=j.clone().addScaledVector(g,Math.cos(ae)*q).addScaledVector(f,Math.sin(ae)*q);if(t.push(te.x,te.y,te.z),s.push(l.x,l.y,l.z),i.push(.69+.18*H,.55+.22*H,.39+.25*H,ie),z===u)continue;let Z=P+z*d+he,J=P+z*d+(he+1)%d;n.push(Z,J,Z+d,J,J+d,Z+d)}}}let m=new qe;m.setAttribute("position",new ve(t,3)),m.setAttribute("color",new ve(i,4)),m.setAttribute("follicle",new ve(s,3)),m.setIndex(n);let v=new kt({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,side:vt});v.onBeforeCompile=x=>{x.uniforms.cheekAmount=e.cheekAmount,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 follicle;
`+oa).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=faceOffset(follicle,0.);`)};let _=new He(m,v);return _.name="Pipi whiskers",_.raycast=()=>{},_}function Hp(r,e){let n=new Hi;n.absarc(0,0,.049,0,Math.PI*2,!1);for(let f of[-.011,.011])for(let m of[-.011,.011]){let v=new ki;v.absarc(f,m,.0067,0,Math.PI*2,!0),n.holes.push(v)}let i=new zr(n,{depth:.01,bevelEnabled:!0,bevelSize:.0016,bevelThickness:.002,bevelSegments:3,curveSegments:12,steps:1}),s=new At({color:15783085,roughness:.78}),a=new At({color:12624255,roughness:.85}),o=new He(i,[s,a]);o.position.z=.016;let c=new He(new kr(.042,.0032,10,72),s);c.position.z=.027;let l=new At({color:14072209,roughness:.99}),h=new Fr([new w(-.011,0,.012),new w(-.01,0,.0285),new w(0,0,.03),new w(.01,0,.0285),new w(.011,0,.012)]),u=new Hr(h,12,.0013,5,!1),d=new Oi(u,l,2);d.setMatrixAt(0,new Me().makeTranslation(0,-.011,0)),d.setMatrixAt(1,new Me().makeTranslation(0,.011,0));let p=new Ot;p.name="Pipi bib button",p.add(o,c,d),p.scale.setScalar(.78*r);let g=new w;for(let[f,m]of[[11974,.3129],[11863,.3687],[11290,.3184]])p.position.addScaledVector(g.fromBufferAttribute(e.attributes.position,f),m);return p.quaternion.setFromUnitVectors(new w(0,0,1),new w(-1,.12,.07).normalize()),p.rotateZ(.25),p}var Gp=new URL("./tabby-shortcoat.webp",import.meta.url).href,Vp=.9521,wh=.061,D0={back:1,chest:.88,belly:.8,ear:.23,paw:.28,tail:.38},Wp=r=>D0[r]??.64,Xp=`max(.162,${ir.height}-${ir.slope}*p.z-${ir.sideDrop}*smoothstep(.04,.18,abs(p.x+.035)))`,U0=`
  varying vec3 portraitPoint;
  uniform sampler2D faceMap, smileMap, fibreMap, praiseLips;
  uniform float blinkAmount, squintAmount, cheekAmount, voiceAmount, surpriseAmount, praiseAmount;
  uniform bool hasEyePortrait, hasPraiseLips;
  uniform vec4 catFace;

  // The curled tail grows around the haunch. Body hair instead parts at the
  // spine and slopes down toward the flank. Its colour detail stays subpixel
  // filtered at play distance and resolves into separate hairs in close views.
  float hairAt(vec2 uv){
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    dx-=floor(dx+.5);dy-=floor(dy+.5);
    return textureGrad(fibreMap,uv,dx,dy).r-.502;
  }
  float coatGrain(vec3 p,vec3 tint){
    float orange=smoothstep(.035,.13,tint.r-tint.g);
    float axial=1.-smoothstep(.095,.23,p.y);
    float rearHead=(1.-smoothstep(-.03,.28,p.z))*(1.-smoothstep(.63,.76,p.y));
    float strap=smoothstep(.030,.065,abs(p.y-${Xp}));
    float bib=smoothstep(.18,.42,p.z)*(1.-smoothstep(.39,.53,abs(p.x+.035)))
      *smoothstep(-.45,-.26,p.y)*(1.-smoothstep(.16,.25,p.y));
    float mask=orange*max(axial,.76*rearHead)*strap*(1.-bib)*smoothstep(-.95,-.90,p.y);
    float a=atan(p.x+.035,p.z),angle=a*.15915494,v=-p.y;
    vec2 uv=vec2(12.*angle-(.82*sin(a)+.38*sin(2.*a))*v+.06*sin(3.*a+4.*v),
                 4.15*v+.14*cos(2.*a));
    vec2 tail=vec2(3.95*v+.13*sin(3.*a),10.*angle+.19*v);
    float tailWeight=(1.-smoothstep(-.79,-.63,p.y))*max(smoothstep(.39,.56,p.x),
      smoothstep(.38,.57,-p.z)*smoothstep(.015,.15,p.x+.035));
    float strand=hairAt(uv);
    float fine=hairAt(uv*vec2(1.5,1.31)+vec2(.43,.24));
    float grain=mix(.96*strand+.41*fine,hairAt(tail),tailWeight);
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

  vec3 eyelid(vec3 coat, vec2 p, float side) {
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
    float lowerTravel = close*(.85+.15*close);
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
    float aperture = smoothstep(bottom-feather,bottom+feather,p.y)
       *(1.-smoothstep(top-feather,top+feather,p.y))*(1.-smoothstep(.98,1.,close));
    aperture *= 1.-smoothstep(mix(1.,.71,close),mix(1.14,.96,close),abs(x));
    float upper = smoothstep((top+bottom)*.5-feather,(top+bottom)*.5+feather,p.y);
    // Map each lid from its moving rim to stationary surrounding skin. The
    // lower lid samples only its own fur, even near the inner canthus.
    float lowerWeight=smoothstep(.479,max(.501,bottom),p.y);
    float upperWeight=1.-smoothstep(top,max(.676,top+.022),p.y);
    float lowerY=p.y+max(0.,seam-bottom-.014*(1.-close))*lowerWeight;
    float upperY=p.y-min(.082,top-seam)*upperWeight;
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
    float margin=1.-smoothstep(feather*.45,feather*2.2,abs(p.y-top));
    float sweep=smoothstep(.14,.36,close)*(1.-smoothstep(.76,.96,close));
    lid*=1.-.15*margin*sweep*height;
    return mix(coat,lid,coverage*(1.-aperture)*smoothstep(0.,.28,close));
  }

  vec3 muzzle(vec3 coat, vec2 p) {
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
    if(hasPraiseLips && praiseAmount>.001){
      // Feather the two lip corners from the selected portrait into the muzzle.
      vec2 uv=(p-vec2(-.215,.317))/vec2(.354,.141);
      if(all(greaterThan(uv,vec2(0.))) && all(lessThan(uv,vec2(1.)))){
        vec4 lips=texture2D(praiseLips,uv);
        coat=mix(coat,lips.rgb,lips.a*praiseAmount*(1.-voiceAmount));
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
`,Th=`
  uniform float chestBreath;
  ${rl}
  uniform sampler2D palmSurface;
  uniform vec3 palmUV;
  uniform mat4 coatToHand;
  uniform float handLoad;
  uniform vec3 brushTravel;
  const float indentDepth=${wh.toFixed(3)};
  // The window in the room stays on the upper left as the camera orbits.
  // Light the two slopes of a dent equally and oppositely, including the fibres.
  float pileLight(vec3 slope,mat3 basis){
    vec2 grade=indentDepth*(basis*slope).xy;
    return 1.+.54*dot(grade,vec2(-.67,.74))/sqrt(.035+dot(grade,grade));
  }

  // The portrait and fibre roots share this object space. Leave the bib weave,
  // eye sockets and nose in place as the longer coat around them is combed.
  float pileAt(vec3 point) {
    vec3 p=point/${tr.toFixed(3)}-vec3(.035,${Vp.toFixed(4)},0.);
    float x=abs(p.x+.035);
    float strap=1.-smoothstep(.025,.060,abs(p.y-${Xp}));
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

  vec2 coatResponse(vec3 point, vec3 n, mat3 basis, out vec3 slope, out vec3 offset, out vec3 comb) {
    // Only the soft chest below the bib rises. The skin and its fur share this offset.
    vec3 chest=(point-vec3(0.,.86,1.015))/vec3(.36,.30,.24);
    offset=vec3(0.,.35,1.)*chestBreath*(1.-smoothstep(0.,1.,dot(chest,chest)));
    slope=vec3(0.); comb=vec3(0.);
    if(handLoad<=0.)return vec2(0.);
    vec3 posed=point+offset,normal=n,tangent=vec3(0.);
    catPose(posed,normal,tangent);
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
`;function N0(r,e){let t=new Dt({map:r,roughness:.94,sheen:.12,sheenRoughness:.93,sheenColor:15651241,side:vt,toneMapped:!1});return e.fibreMap.value&&(t.defines.PIPI_SHORTCOAT=1),t.addEventListener("dispose",()=>{let n=new Set([e.faceMap.value,e.smileMap.value,e.fibreMap.value,e.praiseLips.value]);for(let i of n)i&&i!==r&&i.dispose()}),t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 photoPosition;
        varying vec3 portraitPoint;
        varying vec3 restingPoint;
        varying vec3 undisturbedNormal;
        ${oa}
        ${Th}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float lid=lidAt(photoPosition);
        // Ease the fixed eye sockets into the surrounding cheek as the lids close.
        vec3 cheekNormal = normalize(vec3((photoPosition.x+.034)*1.47,(photoPosition.y-.47)*.64,1.));
        objectNormal = mix(objectNormal,cheekNormal,lid*.87);

        mat3 viewBasis = mat3(modelViewMatrix);
        vec3 slope,coatOffset,comb;
        coatResponse(position,normalize(objectNormal),viewBasis,slope,coatOffset,comb);
        undisturbedNormal=normalize(objectNormal);
        vec3 posedPoint=position,poseTangent=vec3(0.);
        catPose(posedPoint,objectNormal,poseTangent);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        portraitPoint=photoPosition;
        restingPoint=position;
        transformed=posedPoint+coatOffset;
        transformed+=faceOffset(photoPosition,lid);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+U0+Th+`
varying vec3 undisturbedNormal,restingPoint;`).replace("#include <opaque_fragment>",`
        // The iris already carries the window catchlight from the reference.
        float opened=1.-max(blinkAmount,portraitPoint.x<-.035 ? catFace.x : catFace.y);
        vec2 iris=(portraitPoint.xy-vec2(portraitPoint.x<-.035?-.185:.107,.577)-catFace.zw)/vec2(.074,.070);
        float pupil=(1.-smoothstep(.62,1.22,length(iris)))*opened*smoothstep(.45,.55,portraitPoint.z);
        outgoingLight=mix(diffuseColor.rgb,outgoingLight,.25*(1.-.93*pupil));
        #include <opaque_fragment>`).replace("#include <color_fragment>",`#include <color_fragment>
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
          vec3 coat = eyelid(base,p,-1.);
          coat = eyelid(coat,p,1.);
          coat = muzzle(coat,p);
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
        vec3 pressSlope,unusedOffset,comb;
        vec2 touch=coatResponse(restingPoint,restingNormal,mat3(viewMatrix),pressSlope,unusedOffset,comb);
        #ifdef PIPI_SHORTCOAT
        // Bend only the fine hair layer. The tabby markings and the face
        // stay fixed on the scan as a lock parts and springs back.
        vec3 brushed=portraitPoint+.0016*pressSlope-.018*touch.y*comb;
        float fibre=coatGrain(brushed,diffuseColor.rgb);
        diffuseColor.rgb*=1.+.70*fibre;
        diffuseColor.rgb+=vec3(.033,.021,.009)*max(0.,fibre);
        vec2 strands=(mat3(viewMatrix)*(restingPoint-.019*touch.y*comb)).xy;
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
        float sheen=dot((mat3(viewMatrix)*comb).xy,vec2(.67,-.74));
        diffuseColor.rgb*=pileLight(pressSlope,mat3(viewMatrix))*(1.+.23*touch.y*sheen);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(normal-mat3(viewMatrix)*tilt);`)},t}function jp(r,e=r.material.map,t=e,n=null){let i=r.geometry,s=i.getAttribute("position").clone(),a=i.getAttribute("_portrait_offset");if(a){for(let v=0;v<s.count;v++)s.setXYZ(v,s.getX(v)+a.getX(v),s.getY(v)+a.getY(v),s.getZ(v)+a.getZ(v));i.deleteAttribute("_portrait_offset")}i.setAttribute("photoPosition",s),i.translate(.035,Vp,0),i.scale(tr,tr,tr);let o=r.material.map;o.anisotropy=4,n&&(n.wrapS=n.wrapT=Vt,n.anisotropy=4),e.colorSpace=t.colorSpace=Ke,r.material.dispose();let c=Rp(),l={...c.uniforms,faceMap:{value:e},smileMap:{value:t},hasEyePortrait:{value:e!==o},fibreMap:{value:n},blinkAmount:{value:0},squintAmount:{value:0},cheekAmount:{value:0},voiceAmount:{value:0},surpriseAmount:{value:0},praiseAmount:{value:0},praiseLips:{value:null},hasPraiseLips:{value:!1},chestBreath:{value:0},palmSurface:{value:null},palmUV:{value:null},coatToHand:{value:new Me},handLoad:{value:0},brushTravel:{value:new w}},h=new He(i,N0(o,l));h.castShadow=!0,h.add(zp(i,o,l,Th)),h.add(kp(h,l));let u=Hp(tr,i);h.add(u);let d=new w,p,g=!1,f=0;function m(v,_,x,y){let M=lt.clamp(v-(p??v-.016),.001,.08);p=v;let{coatToHand:b,palmSurface:T,handLoad:R,brushTravel:P}=l;T.value=_.imprint.map,l.palmUV.value=_.imprint.uv;let L=Math.max(...x),N=P.value;if(N.multiplyScalar(Math.exp(-M*(y?24:8))),L>0){let U=b.value;d.copy(_.model.position).applyMatrix4(U),_.model.updateMatrix();let k=U.elements[14];U.copy(_.model.matrix).invert();let F=U.elements[14];g?d.x*d.x+d.y*d.y>1e-9&&(d.z=lt.clamp(f-F,-.02,.02),N.add(d).clampLength(0,y?.035:.082)):d.lengthSq()>.36&&(R.value=0,N.set(0,0,0)),f=F,g&&(U.elements[14]=lt.lerp(k,F,1-Math.exp(-24*M)))}g=L>0,R.value+=(L-R.value)*(1-Math.exp(-(y?28:g?19:5.7)*M)),R.value<.003&&(R.value=0)}return{model:h,motionUniforms:l,rigidContact:u.children,groom:m,pose(v,_,x,y,M={}){let b=M.petZone??null,T=c.update(v,b,M.petSide,M,y);l.blinkAmount.value=Math.max(M.blink??0,T.blink),l.squintAmount.value=T.squint,l.cheekAmount.value=T.cheek,l.praiseAmount.value=T.praise,T.praise<.001&&(l.hasPraiseLips.value=!!l.praiseLips.value),l.voiceAmount.value=T.mouth,l.surpriseAmount.value=T.surprise,l.chestBreath.value=y?0:.0035*Math.sin(v*2.04)}}}async function $0(){let r=new bp,e;try{let t=await fetch(new URL("./pipi-tabby.glb.gz",import.meta.url));if(!t.ok)throw new Error("Compressed model unavailable");e=await t.arrayBuffer();let n=new Uint8Array(e,0,2);if(n[0]===31&&n[1]===139)if(typeof DecompressionStream=="function"){let i=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));e=await new Response(i).arrayBuffer()}else{let{gunzipSync:i}=await Promise.resolve().then(()=>(tm(),em));e=i(new Uint8Array(e)).buffer}}catch{return r.loadAsync(new URL("./pipi-tabby.glb",import.meta.url).href)}return r.parseAsync(e,"")}async function nm(r){let e=new ei,t=[$0(),e.loadAsync(new URL("./tabby-expression.webp",import.meta.url).href),e.loadAsync(new URL("./tabby-smile.webp",import.meta.url).href),e.loadAsync(Gp).catch(()=>null)],[n,i,s,a]=await Promise.all(t.map(l=>l.then(r))),o=n.scene.getObjectByName("Pipi");if(!o?.isMesh||!o.material.map)throw new Error("Pipi model unavailable");let c=jp(o,i,s,a);return e.load(new URL("./praise-lips.webp",import.meta.url).href,l=>{l.colorSpace=Ke,c.motionUniforms.praiseLips.value=l}),c}var Q0=1.39,ev=1.35,tv=.06,nv=-.025,pa=-.25,im=[[0,.055],[.17,.055],[.35,.056],[.53,.06],[.67,.076],[.78,.101],[.85,.118],[.9,.105],[.94,.079],[.97,.042],[.988,-.014],[.995,-.046],[1,-.054],[1.002,-.063],[.997,-.07],[.99,-.079],[.982,-.133],[.95,-.183],[.9,-.221],[.81,pa],[0,pa]];function iv(){let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d"),t=e.createImageData(128,128),n=812;for(let s=0;s<128;s++)for(let a=0;a<128;a++){n=Math.imul(n,1664525)+1013904223>>>0;let o=((a>>2)+(s>>2))%2,c=(o?a:s)%4,h=208+32*Math.sin((c+.45)*Math.PI/4)+12*(n/4294967296-.5),u=(s*128+a)*4;t.data[u]=h,t.data[u+1]=h,t.data[u+2]=h,t.data[u+3]=255}e.putImageData(t,0,0);let i=new zi(r);return i.wrapS=i.wrapT=Vt,i.colorSpace=Ke,i}function rm(){let r=[],e=[],t=[],n=[];for(let[u,[d,p]]of im.entries()){let g=lt.smoothstep(d,.72,.99);for(let f=0;f<=96;f++){let m=f/96*Math.PI*2,v=Math.cos(m),_=Math.sin(m),x=(.5+.5*Math.cos(13*m+.7*Math.sin(3*m)))**5,y=d*(1+g*(.009*Math.sin(3*m+.7)+.007*Math.cos(5*m)-.018*x)),M=tv+Q0*y*v,b=nv+ev*y*_,T=Math.exp(-Math.pow((d-.87)/.12,2))*x;r.push(M,p+g*(.012*Math.cos(4*m)-.018*x)-.025*T,b),e.push(M*2.1,(b+.74*p)*2.1);let P=(.8+.2*lt.smoothstep(d,.52,.91))*(u===11||u===15?.83:1)*(1-.13*T);if(t.push(P,P,P),u&&f){let L=u*97+f;n.push(L-97-1,L-97,L-1,L-97,L,L-1)}}}let a=new qe;a.setIndex(n),a.setAttribute("position",new ve(r,3)),a.setAttribute("color",new ve(t,3)),a.setAttribute("uv",new ve(e,2)),a.computeVertexNormals();let o=a.attributes.normal,c=new w,l=new w;for(let u=0;u<im.length;u++){let d=u*97,p=d+96;c.fromBufferAttribute(o,d).add(l.fromBufferAttribute(o,p)).normalize(),o.setXYZ(d,c.x,c.y,c.z),o.setXYZ(p,c.x,c.y,c.z)}let h=new He(a,new At({color:13872273,map:iv(),roughness:1,metalness:0,vertexColors:!0}));return h.name="Pipi linen cushion",h.receiveShadow=!0,h}var Ch=.98,al=.12;function rv(r){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,14,64,64,62);n.addColorStop(0,"#543323bd"),n.addColorStop(.54,"#54332380"),n.addColorStop(1,"#54332300"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new zi(e);i.colorSpace=Ke;let s=new He(new $n(4.28,3.94),new kt({map:i,transparent:!0,depthWrite:!1,opacity:.82,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.set(.13,pa+.004,.06),r.add(s)}function sm({x:r,y:e,z:t}){return e<.41&&(r>.72||r>.14&&t<-.65)?"tail":e<.3&&t>.02?"paw":e>2.77&&Math.abs(r)>.41?"ear":e>2.42&&t>.38?"forehead":e>1.91&&t>.42?e<2.2?"chin":"cheek":e>2.21?"head":e<1.09&&t>.38&&Math.abs(r)<.39?"belly":t>.37?"chest":"back"}async function am(r,e){let t=z=>(e?.(),z),[n,i]=await Promise.all([nm(t),Bp(Ch).then(t)]);n.model.geometry.computeBoundingBox(),n.model.receiveShadow=!0;let s=new nl({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.autoClear=!1,s.setPixelRatio(Math.min(devicePixelRatio||1,1.55)),s.toneMapping=ko,s.toneMappingExposure=1.03,s.shadowMap.enabled=matchMedia("(pointer: fine)").matches,s.shadowMap.type=Ks,s.shadowMap.autoUpdate=!1;let a=new gi;a.add(new Vs(16774635,13149577,1.66));let o=new ti(16771534,1.46);o.position.set(-3.8,5,4),o.castShadow=s.shadowMap.enabled,o.shadow.mapSize.set(1024,1024),o.shadow.camera.left=o.shadow.camera.bottom=-3.8,o.shadow.camera.right=o.shadow.camera.top=3.8,o.shadow.normalBias=.025,o.shadow.bias=-3e-4,o.shadow.radius=2.5,a.add(o);let c=new ti(16774637,.59);c.position.set(2.1,1.74,4),a.add(c);let l=new ti(16767915,1.08);l.position.set(4,4,-3),a.add(l),new Ep().load(new URL("./lebombo.hdr",import.meta.url).href,z=>{z.mapping=Wr,a.environment=z,a.environmentIntensity=.3},void 0,()=>{});let h={value:!1},u=new ei().load(new URL("./rug.webp",import.meta.url).href,()=>{h.value=!0});u.colorSpace=Ke,u.wrapS=u.wrapT=Vt;let d=.15,p=new He(new $n(2,2),new Ht({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{carpet:{value:u},rugReady:h,coverage:{value:0}},vertexShader:`
      uniform float coverage;
      varying vec2 texCoord;
      varying vec2 screen;
      void main() {
        screen=vec2(position.x,2.*uv.y*coverage-1.);
        gl_Position=vec4(screen,0.,1.);
        vec2 offset=screen/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        vec3 start=cameraPosition+vec3(offset,0.)*mat3(viewMatrix);
        vec3 ray=vec3(0.,0.,-1.)*mat3(viewMatrix);
        vec3 ground=start+ray*((${pa}-start.y)/ray.y);
        texCoord=vec2(ground.x,-ground.z)*.42;
      }`,fragmentShader:`
      uniform sampler2D carpet;
      uniform bool rugReady;
      uniform float coverage;
      varying vec2 texCoord;
      varying vec2 screen;
      void main() {
        vec3 fibres=rugReady ? texture2D(carpet,texCoord).rgb : vec3(.82,.69,.55);
        float sun=1.-smoothstep(-1.1,.0,screen.x+.40*screen.y);
        float rim=smoothstep(0.,${d},coverage-(screen.y+1.)*.5);
        gl_FragColor=vec4(fibres*vec3(1.,.87,.79)*(.96+.23*sun),rim);
        #include <colorspace_fragment>
      }`}));p.frustumCulled=!1,p.renderOrder=-2;let g=new gi;g.add(p),rv(g);let f=rm(),m=1;i.model.traverse(z=>z.layers.set(m)),a.children.forEach(z=>{z.isLight&&z.layers.enable(m)}),a.add(f,n.model,i.model);let v=Cp(s,n),_=Pp(v,n.rigidContact,f),x=new gn(-1,1,1,-1,.04,42),y=new w(.02,1.48,.03),M=1,b=-1/0,T,R,P=0,L=null,N=new w,U=2*St/De;function k(z,H){if(Math.abs(z)>1||Math.abs(H)>1)return null;let j=v.sample(z*x.right,H*x.top);if(!j||_.seatDepth(z*x.right,H*x.top)>j.viewZ||(j.region=sm(j.point),j.region==="back"&&N.z>.72))return null;let q=j.region==="ear"||j.region==="paw"||j.region==="tail";return j.normal.dot(N)<(q?.2:.42)?null:j}function F(z,H,j,q=0,ie=0){return k(z+(j.x+ie)*Ch/x.right,H+(j.y-q)*Ch/x.top)}return{get handContact(){return i.contact},resize(z,H){s.setSize(z,H,!1),M!==z/H&&_.invalidate(),M=z/H},orbit(z,H,j){H=lt.clamp(H,al,Math.PI/2-.018),(z!==T||H!==R)&&(_.invalidate(),L=null),T=z,R=H;let q=M<=.75?2/3:1.5,ie=.5+.23*Math.max(1,M/q),he=lt.lerp(Math.max(1,ie),-d,lt.smoothstep(H,al,.77)),ae=Math.max(0,ie-he);p.visible=he<1,p.material.uniforms.coverage.value=1-he,r.parentElement.style.backgroundPositionY=`calc(50% - ${r.clientHeight*ae}px)`;let te=Math.max(5.15,3.38/M),Z=te/j;y.y=1.47+.13*(te-5.15),x.top=Z/2,x.bottom=-x.top,x.right=x.top*M,x.left=-x.right,x.updateProjectionMatrix();let J=6.2,ne=Math.cos(H)*J;x.position.set(y.x+Math.sin(z)*ne,y.y+Math.sin(H)*J,y.z+Math.cos(z)*ne),x.lookAt(y),x.updateMatrixWorld(),N.setFromMatrixColumn(x.matrixWorld,2).applyQuaternion(n.model.quaternion.clone().invert())},hit(z,H){_.update(x,P);let j=k(z,H);if(!j){let q=v.sample(z*x.right,H*x.top),ie=q&&sm(q.point);if(ie==="paw"||ie==="tail")for(let[he,ae]of[[0,1],[-1,0],[1,0]]){let te=k(z+he*U/x.right,H+ae*U/x.top);if(te?.region===ie){j=te,j.edgeX=he*U,j.edgeY=ae*U;break}}}if(j?.region!=="ear"&&L&&Math.hypot((z-L.x)*x.right,(H-L.y)*x.top)<.09){let q=v.projectContact(L.hit.point,z*x.right,H*x.top);q&&k(q.x/x.right,q.y/x.top)?.region==="ear"&&(j=L.hit)}return j?{aim:j,region:j.region}:null},render(z,H,j,q,ie){n.pose(z,H,j,q,ie),n.model.updateMatrixWorld(),P=z,ie.hand&&_.update(x,z);let he=ie.hand,ae=ie.support?.aim;!ie.touch||ae?.region!=="ear"?L=null:L?.hit!==ae&&(L={hit:ae,x:he.x,y:he.y});let te=(ne,de=0,xe=0)=>{let{x:A,y:E}=he;return ne.map(V=>{let B=F(A,E,V,de,xe);return B?(B.depth=B.viewZ,B.normalViewZ=B.viewNormal.z,B.indent=wh*V.weight*Wp(B.region)/Math.max(.3,B.normalViewZ),B):null})},Z=ie.support?.aim,J=i.pose(z,x,he,!!ie.touch,q,_,Z,te,ie.support?.region);n.groom(z,i,J,q),s.shadowMap.enabled&&z-b>(i.model.visible||H!=="idle"?.075:.18)&&(s.shadowMap.needsUpdate=!0,b=z),s.clear(),s.render(g,x),s.render(a,x),i.model.visible&&(s.clearDepth(),x.layers.set(m),s.render(a,x),x.layers.set(0))}}}var om=new Map([["ear",11],["paw",13],["belly",17],["tail",21]]),ma=new Set(["chin","cheek","forehead","head"]),sv=(r,e,t)=>Math.max(e,Math.min(t,r));function Ih(r){return r?r==="chin"?"chin":ma.has(r)?"head":om.has(r)?r:"body":null}var av=new Set([...ma,"chest","body","belly","back"]);function Ph(r=Math.random){let e=0,t=-1/0;return(n,i)=>!av.has(n)||e===100||i-t<1?null:(t=i,e=Math.min(100,e+5+Math.floor(r()*6)),e)}function Lh(){let r=12,e=-1/0,t=-1/0,n=0,i="meow";return{get comfort(){return Math.round(100-r)},relax(s){r=Math.max(0,r-s*18),r<28&&(t=-1/0)},stroke(s,a){if(!s||a<n)return null;let o=om.get(s);if(o)return r=sv(r+o,0,100),r>=67&&Number.isFinite(t)&&a-t>=.34?(r=78,n=a+2.2,t=-1/0,e=a+1,"nip"):r>=38&&!Number.isFinite(t)?(t=a,e=a+.52,"hiss"):r<38?"flick":null;if(r=Math.max(0,r-(ma.has(s)?11:6)),r<28&&(t=-1/0),a<e)return null;if(e=a+(ma.has(s)?2.05:1.25),ma.has(s))return"purr";let c=i;return i=i==="meow"?"mew":"meow",c}}}var nt=document.querySelector("#pipi-board"),si=document.querySelector(".cat-stage"),ov=document.querySelector("#scene-error"),fa=document.querySelector("#sound"),ar=document.querySelector("#settings"),ol=document.querySelector("#language"),lm=document.querySelector("#reaction"),ns=document.querySelector("#pet-hearts"),lv=document.querySelector("#reticle"),Dh=document.querySelector("#comfort"),Nh=document.querySelector("#satisfaction"),cv=Nh.querySelector(".percent"),hv=document.querySelector("#next-game"),cm=matchMedia("(prefers-reduced-motion: reduce)"),Rt=new Set,uv=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter","KeyQ","KeyE","Equal","Minus"]),dv={idle:["Say hello to Pipi.","\u8DDF\u76AE\u76AE\u6253\u4E2A\u62DB\u547C\u5427\u3002"],purr:["Pipi squints happily.","\u76AE\u76AE\u8212\u670D\u5730\u772F\u8D77\u773C\u775B\u3002"],meow:["Pipi gives a chatty meow.","\u76AE\u76AE\u55B5\u4E86\u4E00\u58F0\uFF0C\u50CF\u5728\u8DDF\u4F60\u804A\u5929\u3002"],mew:["Pipi answers with a little mew.","\u76AE\u76AE\u53D1\u51FA\u4E00\u58F0\u77ED\u77ED\u7684\u55B5\u53EB\u3002"],flick:["Pipi flicks her ears. Try a gentler spot.","\u76AE\u76AE\u6296\u4E86\u6296\u8033\u6735\uFF0C\u6362\u4E2A\u5730\u65B9\u8F7B\u8F7B\u6478\u5427\u3002"],hiss:["Pipi hisses. Give her a moment.","\u76AE\u76AE\u54C8\u6C14\u4E86\uFF0C\u8BA9\u5B83\u4F11\u606F\u4E00\u4E0B\u5427\u3002"],nip:["Pipi draws her ears back. Give her a moment.","\u76AE\u76AE\u6536\u8D77\u8033\u6735\uFF0C\u8BA9\u5B83\u7F13\u4E00\u7F13\u3002"]},pv=Array.from(document.querySelectorAll("[data-zh],[data-zh-label]"),r=>{let e=r.hasAttribute("data-zh-label");return{element:r,aria:e,en:e?r.getAttribute("aria-label"):r.textContent,zh:r.dataset.zhLabel??r.dataset.zh}}),rr=(r,e,t)=>Math.min(t,Math.max(e,r)),Uh=new Set(["ear","paw","belly","tail"]),hm=new Set(["forehead","chin","cheek","head"]),sr="idle";function um(){lm.textContent=dv[sr][ol.value==="zh-CN"?1:0],lm.dataset.reaction=sr}function dm(){let r=ol.value==="zh-CN";document.documentElement.lang=ol.value;for(let e of pv){let t=r?e.zh:e.en;e.aria?e.element.setAttribute("aria-label",t):e.element.textContent=t}document.title=(r?"\u6478\u6478\u76AE\u76AE":"Meet Pipi")+" \u2014 PlayPop",um()}ol.addEventListener("change",dm);document.addEventListener("pointerdown",r=>{ar.open&&!ar.contains(r.target)&&(ar.open=!1)});ar.addEventListener("keydown",r=>{r.key==="Escape"&&ar.open&&(ar.open=!1,r.stopPropagation(),ar.querySelector("summary").focus())});dm();async function mv(){let r=[],e=$h((Q,se,Te)=>r.push({start:Q,duration:se,kind:Te})),t=document.querySelector(".loading-meter"),n=document.querySelector(".entry-cover"),i=0,s=0,a=()=>{s++,t.setAttribute("aria-valuenow",String(s)),t.style.setProperty("--filled",s/6*100+"%")},o=await am(nt,a),c=Lh(),l=Ph(),h=null,u=qh(hv,"meet-pipi",g,()=>nt.focus({preventScroll:!0}));function d(Q){Nh.setAttribute("aria-valuenow",String(Q)),Nh.style.setProperty("--filled",Q+"%"),cv.textContent=Q+"%"}let playedPipi=false;function p(Q,se){if(!n.hidden)return;if(!playedPipi){playedPipi=true;window.dispatchEvent(new CustomEvent("playpop-round",{detail:"start"}))}let Te=l(Q,se);Te!==null&&(d(Te),Te===100&&(window.dispatchEvent(new CustomEvent("playpop-round",{detail:"complete"})),u.show()))}function g(){playedPipi=false;window.dispatchEvent(new CustomEvent("playpop-round",{detail:"reset"}));pe(),h=null,l=Ph(),c=Lh(),d(0),Dh.value=c.comfort,U=j=q=-1/0,ne=0,x=0,y=.12,M=1,P=!0,B(0,.24),E("idle",performance.now()/1e3),nt.focus({preventScroll:!0})}let f={x:0,y:.24},m,v,_=null,x=0,y=.12,M=1,b=!1,T=!1,R=!1,P=!0,L=0,N=0,U=-1/0,k=-1/0,F=null,z=null,H=-1/0,j=-1/0,q=-1/0,ie=-1/0,he=-1/0,ae=-1/0,te=-1/0,Z=!1,J=!1,ne=0,de=!1,xe=!1,A=!1;function E(Q,se){sr=Q,k=se,um()}function V(Q){if(!ns||Q-j<2.8||ns.childElementCount)return;j=Q;let se=document.createElement("span");se.className="heart-pair",se.style.left=`clamp(20px,${(1+f.x)*50+(f.x>0?-6:6)}%,calc(100% - 30px))`,se.style.top=`clamp(64px,${(1-f.y)*50-4}%,calc(100% - 26px))`,se.innerHTML="<i>\u2665</i><i>\u2665</i>",se.addEventListener("animationend",Te=>{Te.target===se&&se.remove()}),ns.append(se)}function B(Q,se){f={x:rr(Q,-1,1),y:rr(se,-1,1)},si.style.setProperty("--aim-x",`${(f.x+1)*50}%`),si.style.setProperty("--aim-y",`${(1-f.y)*50}%`)}function S(Q){let se=nt.getBoundingClientRect(),Te=(Q.clientX-se.left)/se.width*2-1,Ae=1-(Q.clientY-se.top)/se.height*2;R=Q.pointerType==="mouse"&&Math.abs(Te)<=1&&Math.abs(Ae)<=1,R&&(ie=performance.now()/1e3+1.8),B(Te,Ae)}function C(){return m!==f&&(m=f,_=o.hit(f.x,f.y)),_}function O(Q,se){if(!se)return F=null,z=f,!1;let Te=z?Math.hypot(f.x-z.x,f.y-z.y):0;if(J&&(Q-U<.19||Te<.018&&(!Uh.has(F)||Q-U<.52))||Q-he<.065)return!1;he=Q;let Ae=!J;Ae&&(J=!0,Z=!0,H=Q),z=f,F=se,U=Q,Ae&&b?h=se:(Ae||Te>=.018)&&(h=null,p(se,Q));let Fe=c.stroke(se,Q);if(Fe&&E(Fe,Q),Fe==="hiss"||Fe==="nip")e.play(Fe);else if(Ae){let fe=Jh(Ih(se),ne++);e.enabled?e.play(fe):r.push({start:Q+.09,duration:fe.length??.52,kind:fe.name})}return Uh.has(se)&&ns?.replaceChildren(),!0}function D(Q,se){q=performance.now()/1e3,x=(x-Q)%(Math.PI*2),y=rr(y+se,al,Math.PI/2-.018),P=!0}function Y(Q){q=performance.now()/1e3,M=rr(M*Q,.76,1.9),P=!0}function W(){!b&&!Rt.has("Space")&&!Rt.has("Enter")&&(J=!1,z=null,F=null,he=-1/0)}let X=Yh(nt,{canUse:()=>!A,aim:S,actionStart(Q){b=!0,de=Q.pointerType==="touch",xe=!1,ae=te=-1/0,S(Q),O(performance.now()/1e3,C()?.region)},actionEnd(Q){h&&(Q==="tap"||Q==="release")&&p(h,performance.now()/1e3),h=null,J&&(Q==="tap"||Q==="release"&&!xe)?ae=1/0:Q==="release"&&de&&J&&(te=performance.now()/1e3+.34),b=!1,W(),(Q==="gesture"||Q==="cancel")&&(ns?.replaceChildren(),ae=te=-1/0,Z=!1,e.stop(),r.length=0)},orbit:(Q,se)=>D(Q*.0095,se*.008),zoom:Y,orbitMode(Q){T=Q,Q&&(ae=te=-1/0,Z=!1),si.toggleAttribute("data-orbit",Q)},touchActionEnd:e.unlock});nt.addEventListener("pointerenter",Q=>{Q.pointerType==="mouse"&&S(Q)}),nt.addEventListener("pointerdown",Q=>{si.setAttribute("data-pointer-focus",""),Q.button===0&&e.unlock()},!0),nt.addEventListener("pointerup",Q=>{Q.pointerType==="mouse"&&S(Q)}),nt.addEventListener("pointerleave",()=>{R=!1});function oe(Q,se=!1){si.toggleAttribute("data-hand-visible",Q),si.toggleAttribute("data-hand-contact",Q&&se)}function pe(){Rt.clear(),X.cancel(),e.stop(),r.length=0,ns?.replaceChildren(),R=!1,v=null,ae=te=-1/0,Z=!1,oe(!1),W()}function ce(Q){let se=Q/1e3,Te=L?Math.min(1,se-L):.016,Ae=Math.min(.06,Te);L=se,Rt.has("KeyQ")&&D(-Ae*1.75,0),Rt.has("KeyE")&&D(Ae*1.75,0);let Fe=Number(Rt.has("ArrowRight"))-Number(Rt.has("ArrowLeft")),fe=Number(Rt.has("ArrowUp"))-Number(Rt.has("ArrowDown"));(Fe||fe)&&B(f.x+Fe*Ae*1.35,f.y+fe*Ae*1.35),P&&(o.orbit(x,y,M),m=null,P=!1);let be=T||Rt.has("KeyQ")||Rt.has("KeyE"),Re=!be&&(b||Rt.has("Space")||Rt.has("Enter")),ut=!be&&se<ae;ut&&ae===1/0&&(ae=se+.21,de&&(te=ae+.34));let ye=!be&&(R&&se<ie||Re||ut||se<te)?C():null;!R||be||se>=ie?v=null:ye&&(v=f);let Ye=v&&Math.hypot((f.x-v.x)*nt.clientWidth,(f.y-v.y)*nt.clientHeight)<.24*Math.min(nt.clientWidth,nt.clientHeight),Be=!!(ye||Ye||Re&&J),bt=Re||ut?ye:null;Re?!O(se,bt?.region)&&se-U>.34&&c.relax(Te):c.relax(Te);let Jt=se-k;for(sr!=="idle"&&Jt>2.55&&E("idle",se),Dh.value!==c.comfort&&(Dh.value=c.comfort),oe(Be,!!bt),lv.hidden=Be||be||document.activeElement!==nt||!Rt.size;r.length&&se-r[0].start>r[0].duration;)r.shift();let G=r.findLast(wi=>se>=wi.start),pt=G?(se-G.start)/G.duration:0,Tt=G?Math.sin(Math.PI*rr(pt,0,1))**.72*(G.kind==="hiss"?1:.79):0,tt=rr((82-c.comfort)/59,0,1),$t=bt?.region,On=Uh.has($t)||sr==="hiss"||sr==="nip",Ti=Re&&J&&se-H>.44&&hm.has(F)&&tt<.25;e.purr(Ti?F==="chin"?1:.82:0);let or=bt?.aim;if(o.render(se,sr,Jt,cm.matches,{landed:Z,mouth:Tt,touch:bt,hand:Be?f:null,support:ye,petZone:$t==="cheek"?"cheek":Ih($t),petSide:(or?.point.x??0)<0?-1:1,tension:tt,busy:Re||ut||be||se-q<.35||document.hidden}),!n.hidden){i=cm.matches?1:Math.min(1,i+rr(Te,0,1/30)/.7);let wi=i*i*(3-2*i);n.style.maskPosition="0 "+wi*100+"%",n.hidden=i===1}Z=!1,Re&&bt&&o.handContact&&(xe=!0),o.handContact&&hm.has($t)&&c.comfort>=82&&!On&&V(se),N=requestAnimationFrame(ce)}function ge(){!nt.clientWidth||!nt.clientHeight||(o.resize(nt.clientWidth,nt.clientHeight),P=!0)}nt.addEventListener("keydown",Q=>{!uv.has(Q.code)||Q.metaKey||Q.ctrlKey||Q.altKey||(Q.preventDefault(),(Q.code==="Space"||Q.code==="Enter")&&(e.unlock(),!Q.repeat&&!T&&!Rt.has("KeyQ")&&!Rt.has("KeyE")&&O(performance.now()/1e3,C()?.region)),Rt.add(Q.code),(Q.code==="Equal"||Q.code==="Minus")&&Y(Q.code==="Equal"?1.12:1/1.12))}),nt.addEventListener("keyup",Q=>{Rt.delete(Q.code),W()}),nt.addEventListener("blur",()=>{si.removeAttribute("data-pointer-focus"),pe()}),window.addEventListener("blur",pe),document.addEventListener("visibilitychange",()=>{document.hidden&&pe()}),nt.addEventListener("webglcontextlost",()=>{A=!0,cancelAnimationFrame(N),pe(),pm()}),fa.addEventListener("click",()=>{e.toggle(),e.enabled||(r.length=0),fa.setAttribute("aria-pressed",String(e.enabled))}),ge(),new ResizeObserver(ge).observe(nt),ce(performance.now()),a(),nt.tabIndex=0,fa.disabled=!e.supported,fa.setAttribute("aria-pressed",String(e.enabled)),si.setAttribute("aria-busy","false")}function pm(){ov.hidden=!1,si.setAttribute("aria-busy","true"),fa.disabled=!0,nt.tabIndex=-1}mv().catch(r=>{console.error(r),pm()});
/*! fflate, MIT | see LICENSE-fflate.txt */
/*! Bundled license information:

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*! Three.js r180 loaders | MIT | see LICENSE-Three.txt */
