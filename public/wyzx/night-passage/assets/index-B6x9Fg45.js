import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,a as C,b,c as _,d as v,f as y,g,h,i as S,j,k,l as ee,m as T,n as E,o as D,p as O,r as w,s as A,t as te,u as ne,v as re,w as ie,x,y as ae}from"./three-DenC0Uh7.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var oe=[[0,`霁川路`],[72,`临港医院`],[144,`南浦支线`],[190,`海门大桥`],[312,`越江隧道`],[390,`霁川路`]],M=e=>e-400*Math.floor(e/400),N=e=>-M(e+50)+50;function P(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function se(){let e=new AudioContext,t=P(318),n=e.createGain(),r=e.createAnalyser();n.gain.value=0,n.connect(r).connect(e.destination);let i=e.createDelay(.5),a=e.createGain(),o=e.createGain();i.delayTime.value=.146,a.gain.value=.28,i.connect(a).connect(i),i.connect(o).connect(n);let s=e.createBuffer(1,e.sampleRate*13,e.sampleRate),c=s.getChannelData(0);for(let e=0;e<c.length;e++)c[e]=t()*2-1;function l(r,a,o,c,l){let u=e.createBufferSource(),d=e.createBiquadFilter(),f=e.createGain(),p=e.createPanner();return u.buffer=s,u.loop=!0,u.playbackRate.value=.85+t()*.3,d.frequency.value=r,d.type=a,d.Q.value=.62,f.gain.value=0,p.panningModel=`HRTF`,p.refDistance=2,p.setPosition(o,c,l),u.connect(d).connect(f).connect(p),p.connect(n),p.connect(i),u.start(0,t()*12),{point:p,gain:f.gain,frequency:d.frequency}}let u=l(150,`lowpass`,0,-1.25,.2),d=l(730,`bandpass`,-1.4,-1.2,-1.1),f=l(810,`bandpass`,1.4,-1.2,1.2),p=l(360,`lowpass`,-2.5,1.6,-1.3),m=l(250,`bandpass`,3,0,-9),C=e.listener,b=-1;function _(t,n,r=.18){t.setTargetAtTime(n,e.currentTime,r)}return{ctx:e,scope:r,mute:function(e){_(n.gain,e?0:.72,.055)},update:function(t,n,r){if(e.currentTime-b<.035)return;b=e.currentTime;let i=n.matrixWorld.elements;C.forwardX?[`forwardX`,`forwardY`,`forwardZ`,`upX`,`upY`,`upZ`].forEach((e,t)=>C[e].value=t<3?-i[t+8]:i[t+1]):C.setOrientation(-i[8],-i[9],-i[10],i[4],i[5],i[6]),C.setPosition(i[12],i[13]-1.36,i[14]-N(t.distance));let a=M(t.distance),s=t.time,c=t.speed/5,l=(e,t)=>x.smoothstep(a,e-5,e+4)*(1-x.smoothstep(a,t-4,t+5)),v=l(312,390),y=l(190,310),g=l(47,57)+l(153,163);_(o.gain,.035+.37*v+.15*g),_(u.gain,(.18+.68*c)*(1+.16*v+.07*Math.sin(s*1.51))),_(u.frequency,98+c*63),_(p.gain,(.21+y*.36+.044*Math.sin(s*.72))*(1-.88*v)),_(d.gain,c*(.082+.014*Math.sin(s*.41))),_(f.gain,c*(.077+.011*Math.sin(s*.61))),_(m.gain,.33*(1-v*.6)),m.point.setPosition(r.x,-.7,r.z)}}}function F(){let t=P(815),n=new Uint8Array(65536);for(let e=0;e<n.length;e++)n[e]=t()*256;let r=new v(n,256,256,e);return r.wrapT=r.wrapS=j,r.generateMipmaps=!0,r.magFilter=ae,r.minFilter=b,r.needsUpdate=!0,r}var I=2*Math.PI,L=(e,t)=>Math.sign(e)*Math.abs(e)**t,R=(e,t,n)=>e+(t-e)*n,z=(e,t,n)=>new d(e,t,n),ce={shell:[2438971,.46,.17,0],rubber:[1054232,.87,0,0],pad:[3359303,.62,0,1],saddle:[0x9b5533,.52,0,1],suede:[6701876,.81,0,2],cloth:[6055526,.86,0,2],carpet:[2567212,.93,0,2],hide:[9920320,.68,0,3],chrome:[0xd4c3a9,.31,.78,4],alloy:[8689307,.32,.72,4],bronze:[0xad8560,.4,.57,4],lacquer:[1254181,.22,.18,0],light:[0xffc384,.64,0,5],led:[0xa6d5cd,.58,0,5],thread:[0xf8c99a,.7,0,6],piped:[6502694,.55,0,1],grille:[3359300,.54,.4,3],amber:[0xad6339,.72,0,5]};function B(e,t,n,r=!1){let i=new D,a=[],o=[],s=[];for(let r=0;r<=t;r++)for(let i=0;i<=e;i++){let c=n(i/e,r/t,i,r);if(a.push(c.x,c.y,c.z),o.push(i/e,r/t),i&&r){let t=r*(e+1)+i;s.push(t-e-2,t-e-1,t,t-e-2,t,t-1)}}if(i.setIndex(s),i.setAttribute(`position`,new O(a,3)),i.setAttribute(`uv`,new O(o,2)),i.computeVertexNormals(),r){let n=i.attributes.normal;for(let r=0;r<=t;r++){let t=r*(e+1),i=t+e,a=z().fromBufferAttribute(n,t).add(z().fromBufferAttribute(n,i)).normalize();for(let e of[t,i])n.setXYZ(e,...a)}}return i}function le({cushion:e,pad:t,bead:n}){let r=e=>.761+.403*Math.log(1+Math.exp(10*(e+.56)))/10+.062*Math.exp(-((e+.978)**2)/.021)-.118/(1+Math.exp((e+1.267)*16)),i=e=>.313+.028*Math.sin((e+1.59)*1.63)-.034*Math.max(0,e+.22),a=e=>R(-1.669,.449,e);for(let e of[-1.13,-.277])t(`shell`,0,.502,e,.583,.185,.294,.074),t(`alloy`,0,.516,e,.594,.025,.301,.012);e(`shell`,(e,t,n)=>{let o=a(e);return z(t*(i(o)+.054),r(o)-.107+n*.095,o)},48,.47);let o=[-1.627,-1.072,-.767,-.443,-.196,.09,.406];for(let t=0;t<o.length-1;t++){let n=o[t],a=o[t+1];e(t===0?`suede`:`hide`,(e,t,o)=>{let s=R(n-.018,a+.018,e);return z(t*(i(s)-.029),r(s)+.014+o*.084+.012*t*t+.009*Math.sin(Math.PI*e),s)},21,.48)}for(let o of[-1,1]){let s=(e,t,n)=>{let a=.038*Math.exp(-((e-.062)**2)/.082);return z(o*(i(e)+t*.074),r(e)+.033+a+n*(.113+a*.42),e)};e(`saddle`,(e,t,n)=>s(a(e),t,n),54,.71);let c=(e,t,n)=>s(R(-1.552,.343,e),t,n);n(`piped`,e=>c(e,-.688,.859),.0048,76),n(`thread`,e=>c(e,-.569,.925),.00142,76),n(`thread`,e=>c(e,.585,.92),.0012,76),n(`bronze`,e=>c(e,.73,-.944),.0065,43);let l=(e,t,n,r)=>{let i=R(-1.079,.025,e);return z(o*(.423-.018*Math.sin(e*Math.PI)+.082*t),.853+.124*(i+.72)**2+r+n*.052,i)};for(let[t,n]of[[`shell`,-.086],[`bronze`,-.044],[`pad`,-.032],[`saddle`,.044]])e(t,(e,t,r)=>l(e,t,r,n),30,.54);for(let e of[-1,1])n(`thread`,t=>l(.091+.817*t,e*.77,.86,.044),.00128,39);if(t(`rubber`,o*.411,.706,-.585,.107,.23,.447,.039),t(`bronze`,o*.408,.944,-.848,.123,.022,.253,.011,-.033),t(`lacquer`,o*.408,.951,-.848,.117,.022,.243,.011,-.033),o===1){for(let[t,n,r]of[[.043,.965,`bronze`],[.037,.972,`rubber`],[.032,.978,`alloy`]])e(r,(e,r,i)=>z(.408+t*r,n+.011*e,-.88+t*i),12,1);n(`bronze`,e=>z(.408+.026*Math.sin(I*e),.986,-.88+.026*Math.cos(I*e)),.0018,26,1,!0),t(`led`,.409,.991,-.903,.003,.002,.012,.001);for(let e=0;e<3;e++)t(e===0?`led`:`alloy`,.396+.012*e,.966,-.787,.006,.002,.006,.001)}else t(`suede`,-.408,.964,-.848,.089,.008,.191,.004),t(`bronze`,-.408,.97,-.754,.084,.012,.011,.004)}e(`suede`,(e,t,n)=>{let r=R(-.114,.366,e);return z(t*.258,1.076+.227*r+.032*t*t+.075*n,r)},28,.59);for(let t of[-1,1])e(`saddle`,(e,n,r)=>{let i=R(-.066,.412,e);return z(t*(.263+.008*Math.sin(e*I)+n*.064),1.12+.206*i+.084*r,i)},23,.67),n(`thread`,e=>z(t*(.233+.008*Math.sin(e*I)),1.196+.206*R(0,.343,e),R(0,.343,e)),.0013,25)}function V(e,t,n=0,r=0){var i=Math.cos(I*e),a=Math.sin(I*e),o=(Math.abs(i)**4.8+Math.abs(a)**4.8)**(-1/4.8);let[s,c]=[i*o,a*o],l=1.073+.132*c-.091*c*c,u=2.121-.094*c*c,d=Math.sin(Math.PI*t);return z(s*(R(1.015,.887,t)+.031*d+n),R(l,u,t)+r,R(-.425,-.285,t)+c*(R(1.89,1.389,t)+.075*d+n))}function H(e,t){let n=V(e,1);return z(t*n.x,R(2.31,n.y,t*t),-.285+t*(n.z+.285))}function U(e){return(1-Math.abs((e+.425)/1.89)**4.8)**(1/4.8)*1.015}function ue({add:e,pad:t,bead:n}){let r=[[.023,.395,`shell`],[.051,.51,`shell`],[.056,.76,`shell`],[.055,-.095,`shell`],[.041,-.034,`shell`],[.027,-.017,`rubber`],[.013,-.009,`rubber`],[-.012,-.01,`rubber`],[-.026,-.029,`rubber`],[-.053,-.025,`pad`],[-.082,-.034,`pad`],[-.099,-.052,`pad`],[-.11,-.084,`pad`],[-.11,-.113,`pad`],[-.112,-.12,`alloy`],[-.113,-.133,`rubber`],[-.094,-.15,`shell`],[-.074,.744,`shell`],[-.068,.638,`shell`],[-.071,.53,`carpet`],[-.093,.469,`carpet`],[-.121,.412,`rubber`],[-.14,.369,`rubber`]];function i(e,t){let[n,i]=r[t],a=V(e,0,n);return a.y=i>0?i:a.y+i,a}for(let t=1;t<r.length;t++)e(r[t][2],B(96,1,(e,n)=>i(e,t-1+n),!0),t===16?.55:1);e(`carpet`,B(96,1,(e,t)=>{let n=V(e,0,-.052);return z(n.x*t,.398,(n.z+.425)*t-.425)},!0)),t(`shell`,0,.289,-.42,1.8,.21,3.5,.1);for(let e of[-1,1])t(`rubber`,e*.253,.412,-.55,.079,.027,2.21,.012),t(`alloy`,e*.253,.427,-.55,.041,.012,2.12,.006),t(`alloy`,e*.847,.427,-.235,.099,.036,1.3,.016),t(`rubber`,e*.846,.447,-.235,.043,.008,1.09,.004);let a=[[.024,.012],[.019,.035],[-.013,.044],[-.05,.029],[-.071,.004],[-.076,-.021],[-.061,-.045],[-.023,-.057],[.008,-.045],[.024,.012]];for(let t=1;t<a.length;t++)e([``,`shell`,`rubber`,`rubber`,`cloth`,`pad`,`alloy`,`pad`,`rubber`,`shell`][t],B(96,1,(e,n)=>V(e,1,...a[t-1+n]),!0));for(let t of[43,137,222,318,29,151]){let r=t/360,i=t===29||t===151,a=i?.0043:.0103,o=(e,t,n=0)=>{let i=a*(1+.48*(2*t-1)**4);return V(r+e*i,t,n)};e(`pad`,B(16,18,(e,t)=>o(Math.cos(I*e),t,-.033+(i?.039:.057)*Math.sin(I*e)),!0));for(let e of[-1,1])n(`rubber`,t=>o(e,t,-.018),.012,16);i||n(`alloy`,e=>o(.75,.01+.98*e,-.073),.0045,16)}}function de({pad:e,add:t,bead:n,cushion:r}){for(let i of[-1,1]){for(let e of[-1.38,.51])n(`rubber`,t=>{let n=e+.063*Math.sin(Math.PI*t);return z(i*(U(n)-.094),.446+t*.48,n)},.007,16);let a=e=>R(-1.39,.5,e),o=e=>.822+.065*e-.08*Math.sin(e*Math.PI);r(`cloth`,(e,t,n)=>{let r=a(e);return z(i*(U(r)-.094+t*.037),o(e)-.06+n*.131,r)},32,.35),r(`pad`,(e,t,n)=>{let r=a(e);return z(i*(U(r)-.139+t*.074),o(e)+.034+n*.047,r)},40,.52),n(`thread`,e=>{let t=.066+.869*e,n=a(t);return z(i*(U(n)-.206),o(t)+.056,n)},.0015,48),n(`bronze`,e=>{let t=.043+.912*e,n=a(t);return z(i*(U(n)-.175),o(t)-.013,n)},.0054,38),r(`rubber`,(e,t,n)=>z(i*(.896+.026*t),.547+.061*n,-.82+1.16*e),22,.41),r(`pad`,(e,t,n)=>z(i*(.866+.026*t),.5+.064*n,-.83+1.18*e),22,.47),n(`alloy`,e=>z(i*.846,.545,-.743+.978*e),.003,16),e(`rubber`,i*.87,.751,-.62,.055,.123,.42,.033),r(`bronze`,(e,t,n)=>z(i*(.875-.102*Math.sin(e*Math.PI)**.54+t*.017),.776+n*.018,-.812+.378*e),22,.65),e(`lacquer`,i*.822,.826,-.64,.089,.02,.16,.009,-.08),e(`alloy`,i*.818,.837,-.638,.054,.014,.082,.005,-.08),e(`rubber`,i*.819,.845,-.633,.03,.001,.022,5e-4),e(`led`,i*.82,.845,-.648,.024,.003,.004,.001);let s=z(i*.883,.655,-1.024);for(let[e,n,r]of[[.085,0,`rubber`],[.078,.009,`alloy`],[.074,.013,`grille`]]){let a=new ne(e,e,.015,44);a.rotateZ(Math.PI/2),a.translate(s.x-i*n,s.y,s.z),t(r,a)}n(`bronze`,e=>z(i*.861,.655+.071*Math.sin(I*e),-1.024+.071*Math.cos(I*e)),.0028,36,1,!0);for(let t of[-1,1])e(`chrome`,i*.86,.642,-1.024+t*.064,.004,.005,.005,.002)}}function et(e,{add:r,pad:i,bead:a,cushion:o}){for(let e of[!1,!0]){let t=e?1.245:-2.066,n=e?1.062:.839,r=e?-1:1,s=e=>t+r*.202*e*e;o(`pad`,(e,t,r)=>{let i=(e-.5)*1.82;return z(i,n+r*.083+.042*i*i,s(i)+t*.186)},34,.42),a(`thread`,e=>{let t=1.59*(e-.5);return z(t,n+.071+.042*t*t,s(t)+r*.145)},.0018,48),a(`alloy`,e=>{let t=1.62*(e-.5);return z(t,n-.025+.042*t*t,s(t)+r*.186)},.008,32);for(let e of[-1,1]){let t=.558*e;i(`rubber`,t,n-.128,s(t),.356,.117,.22,.04);for(let e=0;e<4;e++)i(`alloy`,t,n-.162+e*.021,s(t)+r*.11,.302,.005,.043,.002,-r*.19,0,.61);i(`chrome`,t-.048*e,n-.125,s(t)+r*.14,.044,.018,.018,.006)}}i(`shell`,0,.746,-1.911,.774,.209,.208,.063,-.19),i(`alloy`,0,.762,-1.815,.643,.157,.042,.021,-.19),i(`lacquer`,0,.762,-1.808,.635,.151,.051,.024,-.19);let c=document.createElement(`canvas`);c.width=1280,c.height=256;let l=c.getContext(`2d`);l.fillStyle=`#0b191d`,l.fillRect(0,0,1280,256),l.fillStyle=`#dfc4a5`,l.font=`300 109px Helvetica`,l.fillText(`03:17`,65,158),l.fillStyle=`#aec9c8`,l.font=`36px sans-serif`,l.fillText(`夜 间 接 驳    /    N  0 7`,464,107),l.fillStyle=`#96b9bf`,l.fillRect(466,149,674,2);for(let e=0;e<5;e++)l.beginPath(),l.arc(468+168*e,150,e===0?9:5,0,I),l.fill();let u=new A(c);u.colorSpace=s,u.anisotropy=4;let d=new t(new n(.589,.118),new ie({map:u}));d.rotation.x=-.19,d.position.set(0,.767,-1.781),d.name=`车次牌`,e.add(d)}function W(e){let r=new m().copy(new n(1,1));r.setAttribute(`center`,new g(new Float32Array(e.flat()),4)),r.instanceCount=e.length;let i=new t(r,new u({vertexShader:`
  attribute vec4 center;
  varying vec2 v;
  varying float power;
  void main(){
   vec4 mv=modelViewMatrix*vec4(center.xyz,1.);
   power=sign(center.w)*(1.-smoothstep(23.,68.,length(mv.xyz)));
   v=position.xy*2.;
   mv.xy+=position.xy*abs(center.w);
   gl_Position=projectionMatrix*mv;
  }`,fragmentShader:`
   varying vec2 v;
   varying float power;
   void main(){
    float r=length(v);
    float a=.16*exp(-r*4.)+.36*exp(-r*13.)+.11*exp(-abs(v.y)*46.-abs(v.x)*4.);
    vec3 c=power<0.?vec3(1.,.6,.28):vec3(.38,.88,1.);
    gl_FragColor=vec4(c,a*abs(power)*(1.-smoothstep(.65,1.,r)));
   }`,transparent:!0,blending:2,depthWrite:!1}));return i.frustumCulled=!1,i}var G=4675164,K=2373445;function q(e,r,i,a,o,c,l,u,d,f=!1){let p=document.createElement(`canvas`),m=p.getContext(`2d`);p.width=Math.round(a*90),p.height=Math.round(o*90),m.scale(90,90),m.fillStyle=i,m.fillRect(0,0,a,o),m.font=`500 `+(f?a*.59:o*.55)+`px "PingFang SC",sans-serif`,m.textAlign=`center`,m.textBaseline=`middle`,m.fillStyle=r,f?[...e].forEach((t,n)=>m.fillText(t,a/2,o*(n+.5)/e.length)):m.fillText(e,a/2,o*.54,a*.92);let C=new A(p);C.colorSpace=s,C.anisotropy=4;let b=new t(new n(a,o),new ie({map:C}));return b.position.set(c,l,-u),b.rotation.y=d,b}function J(e){let t=[];return{box:function(e,n,r,i,a,o,s,c=0,l=0,u=0,p=0,m=0){t.push([new f().compose(new d(e,n,-r),new k().setFromEuler(new y(p,m,u)),new d(i,a,o)),s,c,l])},build:function(){let n=new S,r=new re(n,e,t.length),i=[],a=[];return t.forEach(([e,t,n,o],s)=>{r.setMatrixAt(s,e),i.push((t>>16)/255,(t>>8&255)/255,(t&255)/255),a.push(n,o,0,0)}),n.setAttribute(`tint`,new g(new Float32Array(i),3)),n.setAttribute(`style`,new g(new Float32Array(a),4)),r}}}var Y=2373186,X=4674136;function Z(e,t,n,r,i,a,o,s){let c=14+t()*13,l=n*(r+c*.5),u=Math.floor(t()*887),d=[Y,2373705,5396058,3426132][s];e(l,o/2,i,c,o,a,d,s,u),e(l,o,i,c+.65,.56,a+.68,Y),e(l,o+1.8,i-1,c*.55,3,a*.68,Y);for(let f of[-1,1])e(l,o*.5,i+f*a*.5,c+.32,o,.32,d,s,u+17),e(n*r,o*.5,i+f*(a*.5-.6),.55,o,.43,d),t()>.5&&e(n*(r-.32),o*.72,i+f*(a*.5-.6),.075,o*.54,.095,s===2?0xffb06d:6867164,4);let f=s===3?4.2:3.54;for(let t=f*2;t<o;t+=f*(s===2?1:4))e(l,t,i,c+.65,.24,a+.67,Y);if(s!==2)for(let t=-a/2;t<a/2;t+=s===3?2.45:4.92)e(n*r,o*.5,i+t,.44,o,.13,d);if(s===2)for(let t=10.62;t<o-2;t+=7.08){e(n*(r-.83),t,i,a*.001+1.69,.2,a*.75,X),e(n*(r-1.58),t+.8,i,.083,.11,a*.75,Y);for(let o of[-.36,-.12,.12,.36])e(n*(r-1.58),t+.4,i+o*a,.09,.79,.12,Y)}else for(let t=0;t<4;t++)e(n*(r+1.5),o+1.26,i+t*.46-1,.7,2.38,.25,Y),e(n*(r-.19),o-.9-t*.19,i,.08,.063,a*.84,7317165,4);s===3&&e(l,o-.6,i,c+.21,.13,a+.21,8120047,4),e(l,o+4,i,.19,6,.19,Y),e(l,o+7,i,.23,.24,.23,0xff654e,4)}function tt(){let e=new c,n=new T,r=new T;n.add(r),e.add(n),r.position.y=1.36;let s=new d(-3.5,0,0),m={vehicle:{value:new d},noiseMap:{value:F()},clockTime:{value:0}},b=function(e){return new u({uniforms:e,vertexShader:`
 attribute vec4 style;
 attribute vec3 tint;
 varying vec4 vStyle;
 varying vec3 p,N,col,local;
 void main(){
  col=tint; vStyle=style;
  mat4 M=modelMatrix*instanceMatrix;
  local=(instanceMatrix*vec4(position,1.)).xyz;
  p=(M*vec4(position,1.)).xyz;
  N=normalize(mat3(M)*normal);
  vec4 view=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*view;
  // Keep distant silhouettes, even if the runtime supplies a short projection.
  float f=projectionMatrix[3][2]/(projectionMatrix[2][2]+1.);
  if(f>0. && f<195. && -view.z>f*.48){
    float span=f*.51;
    float depth=f*.48+span*(1.-span/(span-view.z-f*.48));
    gl_Position.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/depth)*gl_Position.w;
  }
 }`,fragmentShader:`
 varying vec4 vStyle;
 varying vec3 p,N,col,local;
 uniform sampler2D noiseMap;
 uniform float clockTime;
 uniform vec3 vehicle;
 float hash(vec2 p){
  vec3 t=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);
 }
 float n(vec2 uv){return texture2D(noiseMap,uv/256.).r;}
 float box(float x,float b,float a){return 1.-smoothstep(b-a,b+a,x);}
 vec3 windows(vec2 uv,float id,float type,vec3 base,vec3 V){
  vec2 grid=uv/vec2(type<1.5?1.64:2.45,type>2.5?4.2:3.54);
  grid.x+=id;
  vec2 cell=floor(grid);
  vec2 f=fract(grid);
  vec2 border=min(f,1.-f);
  vec2 aa=min(vec2(.15),fwidth(grid)*.65+.001);
  float office=hash(vec2(floor(cell.x/4.),cell.y+id));
  float h=hash(cell+id);
  float level=hash(vec2(id,cell.y));
  float event=hash(cell*2.3+id);
  float change=sin(clockTime*(.018+event*.068)+event*136.);
  float light=smoothstep(.697,.722,.53*office+.21*h+.26*level+.06*change);
  float blind=step(f.y,.35+.65*hash(cell-id));
  float pane=smoothstep(.023-aa.x,.023+aa.x,border.x)*smoothstep(.06-aa.y,.06+aa.y,border.y);
  if(type>1.5&&type<2.5)pane*=smoothstep(.11-aa.x,.11+aa.x,border.x)*smoothstep(.15-aa.y,.15+aa.y,border.y);
  vec3 refl=reflect(-V,N);
  float fres=pow(1.-abs(dot(V,N)),3.);
  vec3 glass=vec3(.027,.061,.088)+vec3(.12,.23,.28)*(.28+h*.1+.54*fres)*(.5+.5*n(refl.xz*7.+refl.y*4.));
  glass*=.53+.47*smoothstep(-.8,.35,refl.y);
  vec3 inside=mix(vec3(.49,.8,.91),vec3(1.,.65,.35),step(.53,hash(vec2(cell.y+id,floor(cell.x/3.)))));
  // View-dependent parallax into a shallow room with a back wall and blinds.
  float shift=(abs(N.x)>.5?V.z:V.x)/max(.18,dot(V,N));
  float room=fract(f.x-shift*.37+h);
  float door=smoothstep(.18,.21,room)*step(room,.82)*step(f.y,.62);
  float mullion=1.-.47*box(abs(room-.12),.032,aa.x)*step(f.y,.64);
  inside*=mullion*(1.-door*.36);
  float strip=box(abs(f.y-.72-.08*V.y),.022,aa.y);
  float curtain=.64+.36*step(.15,h)*(.72+.28*sin(f.x*34.+h*31.));
  glass+=inside*(.27+.87*h+.65*strip)*light*(.61+.39*blind)*curtain;
  glass+=inside*.14*step(.83,level)*(.5+.5*h);
  glass*=.72+.28*f.y;
  vec3 c=mix(base,glass,pane);
  c+=vec3(.06,.095,.1)*box(abs(f.y-.045),.014,aa.y)*.7;
  return c;
 }
 void main(){
  vec3 V=normalize(cameraPosition-p);
  float dist=distance(cameraPosition,p);
  float k=vStyle.x;
  vec2 uv=vec2(abs(N.x)>.6?local.z:local.x,local.y);
  if(abs(N.y)>.6)uv=local.xz;
  float detail=n(uv*11.)*.23+n(uv*.9)*.33+n(uv*64.)*.18;
  float s=-p.z;
  float lamp=mod(s-8.+12.5,25.)-12.5;
  float u=abs(p.x);
  float l=1./(1.+.067*lamp*lamp+.1*pow(abs(u-5.),2.)+.07*pow(abs(p.y-7.),2.));
  vec3 cold=vec3(.28,.72,.83);
  float tunnel=step(312.,mod(s,400.))*(1.-step(390.,mod(s,400.)));
  l*=1.-tunnel;
  vec3 base=col*(.39+detail)*(.68+N.y*.19+N.z*.17+.11*N.x);
  base+=cold*l*(.16+detail)*(.6-.34*N.y);
  float bridge=step(6.,u)*step(u,13.6)*step(5.,p.y)*step(p.y,14.)*step(-22.,-local.z)*step(-local.z,154.);
  float bay=abs(mod(-local.z,22.)-11.);
  float cove=exp(-.9*abs(u-6.64)-.57*max(0.,bay-6.8));
  float ao=.52+.48*smoothstep(0.,1.6,abs(bay-1.));
  base*=mix(1.,ao,bridge);
  base+=bridge*cold*cove*.35;
  float leak=n(vec2(uv.x*13.,uv.y*.43))*.11+n(uv*126.)*.09;
  base*=.87+leak;
  vec3 L=normalize(vec3(sign(p.x)*5.-p.x,7.-p.y,lamp));
  vec3 H=normalize(L+V);
  float glossy=pow(max(0.,dot(H,N)),24.);
  base+=cold*glossy*l*(.25+detail);
  base=mix(base,base*vec3(.53,.44,.42)+vec3(.36,.22,.12)*exp(-.71*abs(u-6.3)-.48*abs(p.y-7.1)),tunnel);
  if(k>5.5&&k<6.5){
   vec2 wood=abs(N.x)>.6?uv.yx:uv.xy;
   float grain=n(wood*vec2(237.,1.3)+.46*sin(wood.y*6.));
   base*=.72+.53*grain;
   base+=vec3(.13,.12,.1)*pow(1.-max(0.,dot(N,V)),3.);
  }
  vec3 c=base;
  if(k>.5&&k<3.5&&abs(N.y)<.5)c=windows(uv,vStyle.y,k,base,V);
  if(k>3.5&&k<4.5)c=col;
  if(k>4.5&&k<5.5){
    float q=abs(mod(p.x+1.75,3.5)-1.75);
    float paint=box(abs(q-1.7),.065,.018)*max(step(5.,u),step(4.,mod(s,10.)));
    float wet=smoothstep(.43,.69,n(uv*.72)*.7+n(uv*2.7)*.3);
    float rayX=p.x+(p.x-cameraPosition.x)*7./max(cameraPosition.y,.5);
    float rayS=s+(s+cameraPosition.z)*7./max(cameraPosition.y,.5);
    float streak=mod(rayS-8.+12.5,25.)-12.5;
    float rough=n(uv*vec2(29.,95.))-.5;
    float r=abs(abs(rayX+rough*2.)-5.);
    float openAir=1.-step(312.,mod(rayS,400.));
    float spec=exp(-.57*r-.113*abs(streak+rough*7.))*openAir;
    spec+=.27*exp(-1.12*abs(abs(rayX+rough)-6.64))*step(mod(rayS,400.),154.);
    spec+=.14*exp(-.18*abs(lamp)-.28*abs(u-5.))*openAir;
    float mirrors=abs((10.5-u)/max(.02,abs(V.x)));
    float wallY=mirrors*V.y;
    float wallS=mod(s+mirrors*V.z+rough*2.,400.);
    float shop=step(2.5,u)*step(wallY,5.)*step(wallS,188.)*(1.-box(abs(mod(wallS,22.)-11.),.95,.3));
    float reflected=box(abs(wallY-4.59+rough*.39),.12,.08);
    vec2 vehicleRay=p.xz+(p.xz-cameraPosition.xz)*.74/max(.1,cameraPosition.y);
    vehicleRay.y+=rough*1.5;
    float headlights=exp(-3.*abs(abs(vehicleRay.x-vehicle.x)-.68)-.57*abs(vehicleRay.y-vehicle.z-1.86));
    c=base*.56+cold*(spec*(.28+wet*.6)+wet*.064)+paint*vec3(.24,.32,.34);
    c+=(.48+wet*.54)*(vec3(.95,.64,.42)*shop*(reflected*.49+.14*n(vec2(floor(wallS/2.),1.)))+vec3(.66,.85,.91)*headlights);
    c=mix(c,c*.48+vec3(.48,.32,.18)*exp(-.86*abs(abs(rayX+rough)-6.3)),tunnel);
    c*=1.-.79*(1.-smoothstep(1.05,1.72,u))*(1.-smoothstep(2.5,3.1,abs(p.z-cameraPosition.z)));
  }
  if(k>6.5){
   vec2 wave=uv*vec2(1.6,8.)+clockTime*.35;
   float ripple=n(wave)*.67+n(wave*2.8)*.33;
   c=vec3(.031,.097,.141)+ripple*vec3(.065,.11,.142);
   c+=vec3(.82,.56,.32)*pow(ripple,5.)*smoothstep(.55,.83,n(vec2(uv.y*.67,6.)));
  }
  float fog=1.-exp(-pow(dist*.0103,1.65));
  vec3 haze=mix(vec3(.18,.33,.38),vec3(.087,.17,.235),smoothstep(.12,.84,-V.y));
  c=mix(c,haze,fog);
  c=mix(c,vec3(.29,.405,.45),smoothstep(137.,183.,dist));
  gl_FragColor=vec4(c,1.);
 }`})}(m),v=J(b);e.add(function(e){let n=new t(new i(9,48,24),new u({uniforms:e,side:1,depthWrite:!1,depthTest:!1,vertexShader:`
 varying vec3 dir;
 void main(){
   dir=position;
   gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 }`,fragmentShader:`
 uniform sampler2D noiseMap;
 uniform float clockTime;
 varying vec3 dir;
 float n(vec2 p){return texture2D(noiseMap,p/256.).r;}
 void main(){
 vec3 d=normalize(dir);
 float y=max(0.,d.y);
 vec2 p=(d.xz/(.18+y))*vec2(4.,6.)+vec2(clockTime*.015,8.);
 float cloud=0.,w=.53;
 for(int i=0;i<6;i++){cloud+=w*n(p); p=mat2(1.7,1.21,-1.21,1.7)*p+7.;w*=.5;}
 float moon=distance(d,normalize(vec3(.089,.93,-.55)));
 vec3 c=mix(vec3(.21,.37,.43),vec3(.025,.071,.14),pow(y,.54));
 c+=vec3(.23,.39,.47)*(smoothstep(.32,.72,cloud)*.67+.22)*(.4+.6*y);
 c+=vec3(.57,.79,.85)*(.115/(.09+moon))*(1.19-cloud);
 c+=vec3(.8,.94,1.)*(1.-smoothstep(.019,.021,moon))*(1.-smoothstep(.53,.88,cloud));
 c+=vec3(.15,.095,.055)*pow(1.-y,5.);
 c+=.013*(n(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(c,1.);
 }`}));return n.renderOrder=-100,n.frustumCulled=!1,n}(m));let y=J(b);{let e=y.box;e(0,.64,0,1.86,.55,3.86,3556434),e(0,1.01,.07,1.65,.52,2.26,1648178),e(0,1.29,.09,1.62,.083,2.17,3490892),e(0,.95,1.39,1.62,.063,1.05,1384488,0,0,0,-.65),e(0,.95,-1.34,1.62,.063,.96,1384488,0,0,0,.7);for(let t of[-1,1]){e(t*.68,.74,-1.94,.42,.112,.075,0xecfcff,4),e(t*.56,.76,1.94,.64,.086,.055,0xff5933,4);for(let n of[-1,1])e(t*.82,.34,n*1.18,.25,.66,.65,659475)}}let g=y.build();g.add(W([[-.68,.74,2.05,4.8],[.68,.74,2.05,4.8]])),e.add(g);let S=[];{let e=v.box,t=P(178);for(let n of[-1,1]){for(let r=-20;r<165;){let i=Math.min(17+t()*16,175-r),a=r+i*.5,o=27+t()*59;Z(e,t,n,13+t()*5,a,i,o,1+Math.floor(t()*3)),e(n*19,3.6,a,15,7.2,i,X,3,Math.floor(t()*49)),e(n*18,7.2,a,14.3,.38,i+.48,Y),e(n*12,4.7,a,3,.33,i+.18,Y),e(n*10.5,4.59,a,.11,.09,i*.91,t()>.46?0xffcf90:0xaff7ff,4);for(let t=r+1;t<r+i;t+=4)e(n*11.4,2.35,t,.5,4.7,.29,X);r+=i+1.5+t()*5}for(let r=0;r<13;r++){let i=34+t()*26,a=17+t()*6,o=40+t()*85;r<9&&Z(e,t,n,i,r*24-26,a,o,1+r%3)}for(let r=0;r<12;r++){let i=16+t()*53,a=n*(78+t()*12);r!==1&&e(a,i*.5,165+r*16,12,i,11,Y,1,r)}for(let t=-1;t<7;t++){if(t===3)continue;let r=t*22+11,i=n===1?10:12;e(n*10,i,r,7,1.2,21.96,X);for(let t=0;t<4;t++)e(n*(7+t*1.85),i-.97,r,.58,.92,21.98,Y);e(n*10,i-1.65,r,6.7,.62,1.88,X),e(n*9.3,(i-2)/2,r,1.3,i-2,1.45,X),e(n*6.64,i+.97,r,.34,.88,21.96,Y),e(n*6.42,i+.56,r,.09,.085,21.86,5870752,4),e(n*6.65,i-.69,r,.16,.14,14.2,Y),e(n*6.65,i-.77,r,.104,.048,13.8,0xaff7ff,4);for(let e of[-5,0,5])S.push([n*6.64,i-.92,-r-e,4.6]);for(let t=0;t<3;t++)e(n*(7.8+t*.17),i-.89,r,.105,.129,21.98,t===2?7754567:Y);for(let t of[-10.8,-6,6,10.8])e(n*10,i-1.04,r+t,6.95,.69,.18,X),e(n*9,i-1.44,r+t,4.64,.087,.26,Y),e(n*6.5,i+.28,r+t,.12,.71,.21,X);for(let t of[-1,1])e(n*9.45,i-2.78,r+t*.83,1.78,1.68,.42,X,0,0,0,t*.46),e(n*9.31,3.42,r+t*.74,.34,5.62,.079,Y);e(n*9.3,.57,r,1.66,1.1,1.85,Y)}for(let t=0;t<16;t++){let r=8+t*25;if(!(r>311)){e(n*7.69,3.5,r,.14,7,.14,Y),e(n*6.5,6.85,r,2.62,.125,.16,Y,0,0,-n*.13),e(n*5,7,r,1.32,.17,.42,Y),e(n*5,6.89,r,1.19,.067,.38,0xe5ffff,4),S.push([n*5,6.79,-r,6.5]);for(let t of[-1,1])e(n*5,6.85,r+t*.11,1.12,.012,.02,9228255,4);e(n*7.69,.48,r,.36,.96,.34,Y)}}e(n*9.4,.12,99,3.4,.3,234,X),e(n*7.94,.44,250,.45,.88,124,X),e(n*7.94,1.19,250,.13,.12,124,Y);for(let t=190;t<312;t+=4)e(n*7.94,.99,t,.085,.4,.085,Y)}e(0,-.11,200,16.2,.22,400,2504260,5),e(0,-7,210,340,.32,400,1060153,7),e(0,-3.7,70,160,6.9,220,Y);for(let t of[52,158]){e(0,13,t,55,1.15,9,X);for(let n=-4;n<=4;n++)e(0,12.25,t+n,46,.53,.3,Y);for(let n of[-1,1])e(n*7.95,6,t,1.17,12,2.8,X)}for(let t=312;t<390;t+=6){e(0,7.95,t+3,19,1.3,6,Y),e(0,7.27,t,16,.19,.21,1055012);for(let n of[-1,1])e(n*8.45,3.75,t+3,1,7.5,6,X),e(n*7.28,6.7,t+3,2,.21,6,Y,0,0,-n*.78),e(n*6.32,7.14,t+3,.19,.09,5.51,0xe5c091,4),e(n*7.94,1.42,t+3,.08,.12,6,6853531,4)}}let j=function(e){let n=function(e){let n=[];function r(e,t,r=1){t.index||t.setIndex(Array.from({length:t.attributes.position.count},(e,t)=>t));let[i,a,o,s]=ce[e],c=new ee(i).multiplyScalar(r),l=t.attributes.position.count,u=new Float32Array(l*3),d=new Float32Array(l*3);for(let e=0;e<l;e++)c.toArray(u,e*3),d.set([a,o,s],e*3);return t.setAttribute(`color`,new C(u,3)),t.setAttribute(`finish`,new C(d,3)),n.push(t),t}return{add:r,pad:function(e,t,n,i,a,o,s,c,l=0,u=0,d=1){let f=new te(a,o,s,1,c);return f.rotateX(l),f.rotateZ(u),f.translate(t,n,i),r(e,f,d)},bead:function(e,t,n,i=24,o=1,s=!1){let c=Array.from({length:s?i:i+1},(e,n)=>t(n/i)),l=new _(c,s),u=new a(l,i,n,6,s);if(e===`thread`){let e=l.getLength()/.008;for(let t=0;t<u.attributes.uv.count;t++)u.attributes.uv.setX(t,u.attributes.uv.getX(t)*e)}return r(e,u,o)},cushion:function(e,t,n=16,i=.53,a=1){return r(e,B(24,n,(e,r)=>{let a=L(Math.cos(I*e),i),o=L(Math.sin(I*e),i),s=Math.round(Math.min(r,1-r)*n),c=s===0?1e-4:s===1?.79:s===2?.958:1;return t(r,a*c,o*c)},!0),a)},finishBody:function(){let r=E(n),i=new p({side:2,vertexColors:!0}),a=F(),o={value:1};i.onBeforeCompile=e=>{e.uniforms.grainMap={value:a},e.uniforms.road=o,e.vertexShader=`attribute vec3 finish; varying vec3 gear,P; varying vec2 st;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    gear=finish; P=position; st=uv;
   `),e.fragmentShader=`
    varying vec3 gear,P;
    varying vec2 st;
    uniform sampler2D grainMap;
    uniform float road;
   `+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
    #include <metalnessmap_fragment>
    vec3 face=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
    vec2 xy=face.x>face.z&&face.x>face.y?P.zy:(face.y>face.z?P.xz:P.xy);
    float pores=texture2D(grainMap,xy*4.4).r-.5;
    float fleck=texture2D(grainMap,xy*1.85).r-.5;
    float t=gear.z;
    float grainAmount=pores*.11+fleck*.09;
    if(t>.5&&t<3.5)grainAmount=pores*.44+fleck*.24;
    if(abs(t-2.)<.2){
     vec2 weave=xy*470.;
     grainAmount+=.24*sin(weave.x*6.28)*cos(weave.y*6.28)*(1.-smoothstep(.24,.9,length(fwidth(weave))));
    }
    if(abs(t-3.)<.2){
     vec2 weave=xy*182.;
     float alias=min(.48,length(fwidth(weave))*.42);
     weave.x+=.5*mod(floor(weave.y),2.);
     float dotMask=smoothstep(.183-alias,.226+alias,length(fract(weave)-.5));
     grainAmount-=.69*mix(1.-dotMask,.15,smoothstep(.18,.47,alias));
     if(gear.y>.2){
      vec2 screen=xy*126.;
      float meshMask=length(fract(screen)-.5);
      grainAmount-=.87*(1.-smoothstep(.26,.39,meshMask));
     }
    }
    if(abs(t-4.)<.2)grainAmount=texture2D(grainMap,xy*vec2(.11,5.)).r*.19-.09;
    if(t>5.5)diffuseColor.rgb*=mix(.23,1.,smoothstep(.04,.19,fract(st.x))*(1.-smoothstep(.76,.94,fract(st.x))));
    diffuseColor.rgb*=1.+grainAmount;
    roughnessFactor=clamp(gear.x+grainAmount*.18,.18,1.);
    metalnessFactor=gear.y;
   `).replace(`#include <normal_fragment_maps>`,`
    #include <normal_fragment_maps>
    if(gear.z>.5 && gear.z<3.5){
     float amount=gear.z>1.5?.075:.13;
     normal=normalize(normal+mat3(viewMatrix)*vec3(pores,fleck,pores*.5)*amount);
    }
   `).replace(`#include <opaque_fragment>`,`
    vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float edge=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
    float line=exp(-abs(R.y-.33)*12.)+.34*exp(-abs(R.y+.4)*21.);
    // Softbox-like sky reflected in brushed edges. Recesses and footwells
    // get analytical contact shadows in carriage coordinates.
    outgoingLight+=road*(.04+line*.44)*mix(vec3(.62,.8,.88),vec3(1.,.72,.44),smoothstep(-.2,.3,-R.y))*(gear.y+.055*edge);
    outgoingLight+=edge*vec3(.038,.054,.064)*road*(1.-gear.x*.52);
    float ax=abs(P.x);
    float ao=mix(.24,1.,smoothstep(.36,.71,P.y));
    ao*=1.-.63*exp(-15.*abs(abs(P.x)-.355))*step(P.y,1.07);
    if(ax<.54 && P.y<1.34){
     float seam=min(st.y,1.-st.y);
     if(abs(gear.z-3.)<.3)ao*=.33+.67*smoothstep(.018,.18,seam);
     float crease=abs(ax-(.299+.028*sin((P.z+1.59)*1.63)-.034*max(0.,P.z+.22)));
     ao*=1.-.33*exp(-32.*crease);
     if(gear.z<4.5)ao*=1.-.28*exp(-30.*abs(P.z+.106))*step(ax,.29);
     if(gear.z<3.5 && P.y<.952)
       ao*=1.-.58*exp(-50.*max(0.,abs(P.z+.848)-.12)-55.*max(0.,abs(ax-.408)-.059));
    }
    if(ax>.76 && P.y<1.13){
     float recess=exp(-22.*abs(P.y-.76)-9.*max(0.,abs(P.z+.62)-.2));
     ao*=1.-.59*recess*step(.864,ax);
     ao*=1.-.58*exp(-40.*abs(length(P.zy-vec2(-1.024,.655))-.087))*step(.89,ax);
    }
    float covelight=exp(-44.*abs(P.y-.783))*smoothstep(.73,.9,ax)*smoothstep(-1.45,-.91,P.z)*(1.-smoothstep(.2,.5,P.z));
    float foot=exp(-4.*abs(P.z+1.72)-12.*abs(P.y-.49));
    outgoingLight=outgoingLight*ao+vec3(.29,.102,.029)*(covelight*.27+foot*.18);
    if(abs(gear.z-5.)<.2)outgoingLight=vColor.rgb*.85;
    #include <opaque_fragment>
   `)};let s=new t(r,i);return s.name=`车身与座椅`,e.add(s),n.forEach(e=>e.dispose()),o}}}(e);ue(n),de(n),et(e,n),le(n);let r=n.finishBody(),s=function(e){let n={value:new o},r=new t(E([B(96,12,function(e,t){return V(e,t)},!0),B(96,14,(e,t)=>H(e,1e-4+.9999*t),!0)]),new u({side:2,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:2,uniforms:{lamp:n},vertexShader:`
    varying vec3 norm,viewRay; varying float v;
    void main(){
     vec4 wp=modelMatrix*vec4(position,1.);
     viewRay=wp.xyz-cameraPosition;
     norm=normal; v=uv.y;
     gl_Position=projectionMatrix*viewMatrix*wp;
    }`,fragmentShader:`
    varying vec3 norm,viewRay; varying float v;
    uniform vec2 lamp;
    void main(){
     vec3 N=normalize(norm),V=normalize(viewRay);
     float rim=pow(1.-abs(dot(N,V)),3.);
     float seal=exp(-32.*min(v,1.-v));
     vec3 R=reflect(V,N);
     float glint=pow(max(0.,dot(R,normalize(vec3(.81,-.52,lamp.x*.13)))),34.);
     float glancing=exp(-19.*abs(R.y+.48));
     vec3 sheen=vec3(.56,.83,1.)*(.006+rim*.081+seal*.062+glint*lamp.y*.084);
     sheen+=vec3(.79,.48,.27)*glancing*(.027+.085*seal);
     gl_FragColor=vec4(sheen,1.);
    }`}));r.name=`曲面夹层玻璃`,r.renderOrder=3,e.add(r);let a=P(937),s=new re(new i(1,6,4),new p({color:0x9fbdcc,transparent:!0,depthWrite:!1,opacity:.34,roughness:.16}),280);for(let e=0;e<s.count;e++){let t=a(),n=64e-5+.0034*a()**3,r=e<150,i=r?H(t,.984-.57*a()**2):V(t,.032+.73*a()**2);s.setMatrixAt(e,new f().makeScale(n,n*(r?.78:1.36),n*1.18).setPosition(i))}return s.name=`残留水珠`,s.renderOrder=4,e.add(s),n}(e),c=new h(0xb9dffd,0xffc59c,1.1),d=new l(0xffd19a,.79,2.52);d.position.set(.23,1.81,.69);let m=new l(9956863,16,9),b=new l(0xffb978,.16,1.34);return b.position.set(0,.65,-1.92),e.add(c,d,m,b),(e,t)=>{let n=(e+4.5)%25-12.5,i=(1-t)*(1-(n/12.5)**2)**2;m.position.set(-2.5,4.4,n),m.intensity=22*i,c.intensity=1.34-.96*t,r.value=.74+.33*i-.45*t,s.value.set(n,i)}}(n),k=new T;(function(e,t,n){t(12.72,10,80,1.5,20,18,G,3,123);for(let e=0;e<5;e++)t(11.84,3.95+e*3.87,80,.54,.23,18.17,K);t(10.76,11,81,1.72,8.5,.42,K),e.add(q(`临港医院`,`#caeeec`,`#174651`,1.65,6.3,10.76,10.2,80.77,0,!0)),t(10.76,14.15,80.76,1.12,.31,.075,8716266,4),t(10.76,14.15,80.76,.31,1.12,.077,8716266,4),n.push([10.76,14.15,-80.55,4]);for(let e of[8,14.8])t(11.58,e,81,1.38,.21,.25,G);t(-11.06,2.26,112,.33,4.1,12,8219472),t(-10.43,4.32,112,.38,.89,12.2,5455153),e.add(q(`泊 岸　　24 H　　便 利 店`,`#392f24`,`#ffd59a`,8.4,.85,-10.23,4.32,112,Math.PI/2)),t(-10.19,3.8,112,.36,.12,12,0xffddaa,4),t(-10.19,4.83,112,.29,.09,12,0xeaa372,4);for(let e=0;e<6;e++){let r=107+e*2;t(-10.88,1.89,r,.12,2.99,1.93,e<2?0x99c5bd:0xc39367,4);for(let n=0;n<5;n++){t(-10.69,.63+n*.46,r,.38,.073,1.83,K);for(let i=0;i<6;i++)t(-10.69,.8+n*.46,r+.27*i-.71,.18,.21+i%3*.038,.21,[9655624,8957356,0xc9af75,0xd7944f][(n*e+i)%4],4)}t(-10.25,2.01,r-1,.12,3.6,.1,K),n.push([-10.07,3.66,-r,-4.5])}t(-9.92,.63,112,.54,1,3.1,K);for(let e=0;e<3;e++)t(-9.92,1.15,111+e,.48,.1,.65,5403991);for(let e of[-1,1]){t(0,15.1,184+e*1.94,178,1.42,.68,K),t(0,16.42,184+e*.86,174,.27,.2,K);for(let n=9;n<85;n+=20)t(e*n,4.2,184,1.66,21,3.1,G),t(e*n,13.58,184,4.6,.89,5.86,G),t(e*n,19.6,182,.21,7.3,.23,K),t(e*n,22.45,184,.16,.14,5,K);t(0,22.24,184+e*.42,178,.054,.054,K)}t(0,15.97,184,178,.57,4.8,G);for(let e=-87;e<88;e+=3)t(e,15.1,184,.28,.86,4.7,K);for(let e of[221,279]){for(let n of[-1,1]){let r=n*8.9;t(r,16,e,1.42,46,2.4,G),t(r-n*.73,19,e,.067,38,.51,K),t(r-n*.81,23,e,.064,29,.098,9553616,4),t(r,39.12,e,.32,.29,.34,0xf47961,4),t(r,0,e,3.3,3.4,4.1,K);for(let n=0;n<8;n++)for(let i of[-1,1]){let a=27+n*1.42,o=i*(6+n*3.12);t(r,a*.5,e+o*.5,.112,Math.hypot(a,o),.112,8424337,0,0,0,Math.atan2(o,a)),t(r,.61,e+o,.44,1.22,.55,G)}}t(0,32,e,17.1,1.81,1.83,G),t(0,31.03,e,16.6,.16,.56,K),t(0,30.91,e,16.6,.09,.07,9553616,4)}for(let e of[-1,1]){t(e*8.73,-.63,250,2.7,1.23,125,K);for(let n=192;n<312;n+=8)t(e*7.68,.68,n,.072,.102,.55,0xffc78d,4);t(e*16,.3,351,16,15.6,78,G),t(e*24,-3.3,350,38,7,84,K)}t(0,8.87,351,48,1.87,78,G);for(let e of[312,389.9]){t(0,8.04,e,17.8,1.48,.64,K);for(let n of[-1,1]){t(n*8.21,3.77,e,.64,7.55,.69,K);for(let r=0;r<8;r++)t(n*8.21,.66+r*.78,e-.37,.61,.09,.024,0xbaa670,4);t(n*3.6,8.05,e-.36,1.73,.61,.16,1186850),t(n*3.6,8.04,e-.47,.51,.071,.052,7790274,4)}}for(let e=315;e<390;e+=6){for(let n=-1;n<=1;n++)t(n*.36,7.14,e,.135,.17,6,3688010);for(let n of[-1,1])t(n*7.83,.21,e,.64,.42,6,K),t(n*7.85,3.77,e,.14,7,.13,K),t(n*7.75,4.7,e,.18,.11,6,4405554),e%18==9&&t(n*7.7,2.72,e,.14,.35,1.29,5408642,4)}})(k,v.box,S),k.add(v.build(),W(S));let D=J(b);{let e=D.box;for(let t=-1;t<=1;t++){let n=14*t;e(n,18.15,184,13.81,2.87,2.95,8161676),e(n,19.7,184,12.96,.29,2.68,K),e(n,19.91,184,7,.27,2.41,G),e(n,16.68,184,11,.52,1.98,K);for(let r of[-1,1]){e(n,17.32,184+r*1.49,13.81,.14,.05,7911869,4);for(let i=0;i<9;i++){let a=n-5.93+i*1.48;e(a,18.52,184+r*1.5,1.41,1.42,.055,K),e(a,18.52,184+r*1.55,1.18,1.02,.066,(t+i)%4?0xffdcab:5665658,4),e(a+.32,18.31,184+r*1.59,.09,.65,.023,K)}}}}let O=D.build();e.add(O);let w=[k,k.clone(),k.clone()];return e.add(...w),{scene:e,ride:n,rig:r,update:function(e){let t=M(e.distance);n.position.z=N(e.distance);let r=-n.position.z,i=((e.time-30+46.5)%93+93)%93-46.5;O.visible=Math.abs(i)<10&&r>38&&r<330,O.position.x=i*10,s.z=-function(e,t){return M(139-e*7.9+3.7*Math.sin(e*.19)-t+200)-200}(e.time,t),g.position.copy(n.position).add(s),g.visible=Math.abs(s.z)<156,m.vehicle.value.copy(g.position),j(t,Math.min(x.smoothstep(t,309,320),1-x.smoothstep(t,384,394))),m.clockTime.value=e.time,w[1].position.z=400,w[1].visible=r<217,w[2].position.z=-400,w[2].visible=r>164},traffic:s}}var Q=e=>document.getElementById(e);function nt(e){Q(`error`).hidden=!1,Q(`error`).replaceChildren(e);let t=document.createElement(`button`);t.textContent=`重试`,t.onclick=()=>location.reload(),Q(`error`).append(t)}var $=Q(`view`);$.getContext(`webgl2`,{alpha:!1,antialias:!0,xrCompatible:!0})?function(){let e=new w({canvas:$,antialias:!0});e.setClearColor(2439241),e.xr.enabled=!0,e.xr.setReferenceSpaceType(`local`);let t=tt(),n=new r(74,1,.075,222);t.rig.add(n);let i={playing:!1,distance:0,speed:0,target:5,time:0,high:!1},a=.91,o=-.12,s,c,l,u=!1,d,f=!1,p=!0;function m(){e.xr.isPresenting||(n.aspect=innerWidth/innerHeight,n.fov=n.aspect<1?86:74,n.updateProjectionMatrix(),e.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((i.high?4:1.9)*1e6/(innerWidth*innerHeight)))),e.setSize(innerWidth,innerHeight,!1),e.xr.setFramebufferScaleFactor(i.high?1:.8),p=!0)}addEventListener(`resize`,m),m(),Q(`quality`).onclick=()=>{i.high=!i.high,Q(`quality`).textContent=i.high?`精细画质`:`均衡画质`,m()};function C(){clearTimeout(l),document.body.classList.remove(`quiet`),u&&i.playing&&(l=setTimeout(()=>document.body.classList.add(`quiet`),3500))}let b,_=!1,v=!!window.AudioContext;function y(e=!1){if(!_&&(u||e)&&v)try{(b??=se()).ctx.state===`suspended`&&b.ctx.resume().catch(()=>{})}catch{_=!0}b?.mute(!i.playing||_),Q(`sound`).textContent=_?`已静音`:`声音开`,Q(`sound`).setAttribute(`aria-pressed`,String(!_))}function g(e){i.playing=e,y(),Q(`play`).textContent=e?`暂停`:`继续`,C(),p=!0}function h(e){u=!0,document.body.classList.add(`inside`),g(e)}function S(){a=.91,o=-.12,p=!0}function j(){u=!1,document.body.className=``,g(!1),S(),Object.assign(i,{distance:0,speed:0,time:0})}function k(r,s){let l=c===void 0?0:Math.min(.1,Math.max(0,(r-c)/1e3));if(c=r,s&&f){let n=s.getViewerPose(e.xr.getReferenceSpace());if(!n)return;t.rig.rotation.y=function(e){let{x:t,y:n,z:r,w:i}=e;return Math.atan2(2*(t*r-i*n),1-2*(n*n+r*r))}(n.transform.orientation),t.rig.position.copy(n.transform.position).applyQuaternion(t.rig.quaternion).negate(),t.rig.position.y+=1.36,f=!1}if(!p&&!i.playing&&!s)return;(function(e,t){if(!e.playing)return;let n=Math.max(-t,Math.min(t,e.target-e.speed));e.distance+=(e.speed+n/2)*t,e.speed+=n,e.time+=t})(i,l),t.update(i),s||n.rotation.set(a,o,0,`YXZ`);let u=oe.findLast(([e])=>e<=M(i.distance))[1];u!==Q(`place`).textContent&&(Q(`place`).textContent=u),e.render(t.scene,n),b&&i.playing&&b.update(i,n,t.traffic),p=!1}Q(`sound`).hidden=!v,Q(`sound`).onclick=()=>{_=!_,y(),C()},Q(`start`).onclick=()=>h(!0),Q(`still`).onclick=()=>h(!1),Q(`home`).onclick=j,Q(`play`).onclick=()=>g(!i.playing),Q(`preSpeed`).onclick=Q(`speed`).onclick=()=>{i.target=i.target===5?2.4:5,Q(`speed`).textContent=i.target===5?`巡航`:`舒缓`,Q(`preSpeed`).textContent=Q(`speed`).textContent,C()},Q(`center`).onclick=S,$.ondblclick=S,$.onpointerdown=e=>{C(),u&&e.isPrimary&&($.setPointerCapture(e.pointerId),s={x:e.clientX,y:e.clientY,heading:o,pitch:a})},$.onlostpointercapture=()=>s=null,addEventListener(`pointermove`,e=>{C(),s&&e.isPrimary&&(o=s.heading+(e.clientX-s.x)*.004,a=x.clamp(s.pitch+(e.clientY-s.y)*.004,-1.55,Math.PI/2),p=!0)}),addEventListener(`keydown`,e=>{u&&!d&&(C(),e.key===`Escape`&&j(),e.code===`Space`&&(e.preventDefault(),e.repeat||g(!i.playing)),e.key===`Home`&&S())}),document.addEventListener(`visibilitychange`,()=>{c=void 0,document.hidden&&!d&&g(!1)}),$.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),g(!1),nt(`图形环境已中断。`)}),navigator.xr&&isSecureContext&&navigator.xr.isSessionSupported(`immersive-vr`).then(e=>{e&&(Q(`xr`).hidden=!1,Q(`preSpeed`).hidden=!1,Q(`guide`).textContent=`坐稳或仰躺后进入，初始静止。捏合启停，使用系统退出。`)}).catch(()=>{}),Q(`xr`).onclick=async()=>{Q(`xr`).disabled=!0,y(!0);try{d=await navigator.xr.requestSession(`immersive-vr`,{requiredFeatures:[`local`]}),d.addEventListener(`end`,()=>{d=null,f=!1,t.rig.position.set(0,1.36,0),t.rig.quaternion.identity(),n.position.set(0,0,0),c=void 0,g(!1),requestAnimationFrame(m)},{once:!0}),d.addEventListener(`visibilitychange`,()=>{d?.visibilityState!==`visible`&&g(!1)}),d.addEventListener(`select`,()=>{d?.visibilityState===`visible`&&g(!i.playing)}),f=!0,await e.xr.setSession(d),h(!1)}catch{await d?.end().catch(()=>{}),Q(`guide`).textContent=`沉浸未开启，可继续使用平面预览。`}finally{Q(`xr`).disabled=!1}},k(0),Q(`start`).disabled=!1,e.setAnimationLoop(k)}():nt(`需要 WebGL 2 才能进入夜行。`);