import{$,A as cn,B as ar,C as eo,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T,U as x,V as S,W as ee,X,Y,Z as te,_ as ne,a as re,b,c as E,d as D,et as ie,f as ae,g as oe,h as O,i as se,j as ce,k as le,l as ue,m as de,n as et,o as k,p as tt,q,r as nt,s as rt,t as it,u as at,v as j,w as ot,x as st,y as ct,z as lt}from"./three-BSF2joBl.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var M=Object.freeze({grade:.066,datum:2.981,front:{z:-2.365,width:.18,top:2.68,bottom:2.365},wall:{z:1.785,width:.172,top:2.954,bottom:2.709},fasciaZ:-3.405,fasciaDepth:.057,side:3.85,wallEnd:1.833,postX:3.43,postZ:-2.36,midZ:.11,cap:.052,pitch:.764,depth:.16,edgeDepth:.18}),N=e=>M.datum+M.grade*e,ut=e=>N(e)-M.edgeDepth,dt=M.fasciaZ+M.fasciaDepth/2,P=M.fasciaZ-.022,en=N(M.fasciaZ)-.01,F=.002;function tn(e){let{front:t,wall:n,wallEnd:r}=M,i=dt+F,a=r-F,o=t.z+t.width/2+F,s=t.z-t.width/2-F,c=n.z-n.width/2-F,l=t=>N(t)-e+F;return[[i,N(i)-F],[a,N(a)-F],[a,n.top+F],[c,n.top+F],[c,l(c)],[o,l(o)],[o,t.top+F],[s,t.top+F],[s,l(s)],[i,l(i)]]}function nn(e){let t=e?M.postZ+.097:-M.postX+.097,n=e?-1.56:-2.65,r=e?ut(n):M.front.bottom,i=e?M.grade:0,a=(r-1.88)/(n-t),o=((e?.129:.115)/2-F)*Math.hypot(1,a),s=e=>{let t=n-(e*o+F)/(a-i);return[t,r+i*(t-n)-F]};return[[t+F,1.88+a*F-o],[t+F,1.88+a*F+o],s(1),s(-1)]}var rn=`
uniform vec4 sunField;
float beamAt(vec2 p,vec2 drift){
 vec2 q=p-drift;
 float depth=sunField.x-dot(p,vec2(.54,.842))
      +8.*sin(dot(q,vec2(.057,-.032)))+4.*sin(dot(q,vec2(.113,.083)));
 return exp(-sunField.y*smoothstep(-38.,39.,depth));
}
float skyExposure(vec2 p,vec2 drift){
 return .76*sunField.w+.24*beamAt(p,drift);
}
`,e=`
float pressureNoise(vec2 q){
 vec2 f=fract(q);
 f=f*f*(3.-2.*f);
 vec2 c=floor(q);
 vec4 h=mod(c.x+vec4(0.,1.,0.,1.),289.)+mod(c.y+vec4(0.,0.,1.,1.),289.)*43.;
 h=fract(h*.1031);
 h*=h+33.33;
 h=fract(h*(h+h));
 return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
// Coherent compressed packets advect faster than the broad wind shifts.
vec3 meadowGust(vec2 p,vec2 drift){
 vec2 q=p-4.65*drift;
 vec2 local=vec2(dot(q,vec2(.831,.556)),dot(q,vec2(-.556,.831)));
 float cell=pressureNoise((p-3.7*drift)*.043);
 local.x+=6.*(cell-.5)+1.1*sin(local.y*.46+cell*3.);
 float packet=pressureNoise(local*vec2(.115,.047)+17.5);
 float fringe=pressureNoise(local*vec2(.287,.134)+.19*drift);
 float load=smoothstep(.22,.806,.64*packet+.24*cell+.21*fringe);
 return vec3(load,cell,fringe*2.-1.);
}
`,an=e+`
vec3 bendStalk(vec3 pos,vec2 base,float h,vec2 grade,float reach,vec3 band,float stiffness,float ribbon) {
  float flutter=sin(gale.x*7.2-dot(base,vec2(2.75,1.58))+.74*band.z);
  float push=gale.y*(.37+.22*gale.y+(2.24-.89*gale.y)*band.x+.105*flutter+.087*band.z);
  float flex=.99+.135*sin(dot(base,vec2(2.714,4.241)));
  float angle=stiffness*flex*push;
  float excess=max(angle-1.08,0.);
  float turn=min(angle,1.08)+excess/(1.+2.7*excess);
  float theta=turn*(.914+.086*reach);
  float arm=h*(1.-.067*theta*theta);
  vec2 axis=normalize(gale.zw+(.31*(band.y-.5)+.045*band.z)*vec2(-gale.w,gale.z));
  vec2 crossAxis=vec2(-axis.y,axis.x);
  vec2 offset=arm*(axis*sin(theta)+crossAxis*(flutter*.072*gale.y*reach));
  offset-=ribbon*(.68*smoothstep(0.,.58,reach)+.15*reach)*sin(theta)*(pos.xz-base);
  pos.xz+=offset;
  pos.y+=arm*cos(theta)-h+dot(grade,offset);
  return pos;
}
vec3 bendBlade(vec3 pos,vec2 base,float h,vec2 grade,float reach) {
  return bendStalk(pos,base,h,grade,reach,meadowGust(base,flow),1.,1.);
}
`,on=e+`
float pressure(vec2 root,float lag) {
  vec3 band=meadowGust(root,flow-lag*gale.zw);
  return .69*(2.*band.x-1.)+.22*(2.*band.y-1.)+.09*band.z;
}
`,sn=`
  vec2 radial=mvPosition.xz-root;
  float wave=pressure(root,.57);
  float sway=sin(wave*1.33+gale.x*1.52-dot(root,vec2(.301,.135))+bendSeed*1.43);
  float load=gale.y*(.79+.47*wave+.113*sway);
  float top=max(h-9.,0.);
  float lean=.0114*(min(h,9.)+top/(1.+.4*top))*load;
  vec2 slope=axis*lean+crossAxis*(lean*.12*sway);
  mvPosition.xz+=h*slope;
  mvPosition.y-=.57*h*dot(slope,slope)+1.58*dot(slope,radial);
  float limb=smoothstep(.39,2.28,length(radial))*smoothstep(1.4,4.,h);
  float roll=sin(gale.x*4.24-dot(root+radial,vec2(.62,.41))+.87*h+.74*wave);
  float bend=limb*gale.y;
  mvPosition.xz+=bend*(axis*(.22+.115*wave+.12*roll)+crossAxis*.06*roll);
  mvPosition.y+=bend*(.139*roll-.046*dot(axis,radial));
`,t=`
  // Zero secondary deflection where the needles join their branch.
  float flutter=sin(gale.x*8.13+twigPhase+.84*roll);
  float tip=reachTip*gale.y;
  mvPosition.xz+=tip*(axis*(.089+.059*flutter+.046*roll)+crossAxis*.046*flutter);
  mvPosition.y+=.064*tip*flutter;

`,ln=`
uniform vec4 pastWind[16];
uniform vec2 pastFlow[16];
vec4 gale;
vec2 flow;
attribute vec4 anchor,tree;
${on}
vec3 endpoint(float age){
 float offset=clamp(age*10.,0.,14.999);
 int i=int(offset);
 gale=mix(pastWind[i],pastWind[i+1],fract(offset));
 flow=mix(pastFlow[i],pastFlow[i+1],fract(offset));
 vec2 root=tree.xy,axis=gale.zw,crossAxis=vec2(-axis.y,axis.x);
 vec4 mvPosition=vec4(anchor.xyz,1.);
 float h=anchor.w, bendSeed=tree.z, twigPhase=tree.w, reachTip=seed.z;
 ${sn}
 ${t}
 return mvPosition.xyz;
}
void main(){
 local=position.xy;
 gl_Position=vec4(2.,2.,2.,1.);
 coverage=0.;
 float counter=time/seed.y+seed.x;
 vec3 k=fract((floor(counter)+seed.w*151.)*vec3(.317,.613,.743));
 k=fract(k*(dot(k,k.zyx+21.)+7.));
 float age=fract(counter)*seed.y-.27-k.y*(seed.y-1.51);
 float part=position.z;
 if(age<-.24||age>1.21||(part>.5&&(age<0.||age>.17)))return;
 vec3 contact=endpoint(max(0.,age));
 float rain=rainAt(time-max(0.,age),anchor.xz);
 float burst=smoothstep(.62,.94,gale.y)*smoothstep(-.16,.69,pressure(tree.xy,.57));
 float load=smoothstep(.02,.37,wet)*smoothstep(.03,.7,rain);
 float gain=load*smoothstep(k.x-.06,k.x+.06,.29+.28*wet+.39*burst);
 if(gain<.002)return;
 vec3 p=contact;
 float size=.0042+.0028*seed.w;
 float blur=.0;
 if(part<.5){
   float dt=max(0.,age);
   vec2 drift=gale.zw*gale.y*(.14+.64*burst+.31*k.z);
   p.xz+=drift*dt*(1.+dt*.61);
   p.y-=dt*(.13+4.905*dt);
   vec4 heightMap=textureLod(shelter,p.xz/26.+.5,0.);
   float floorY=max(heightMap.r,heightMap.b)*255./32.-4.;
   if(p.y<floorY){
     float impactAge=(floorY-p.y)/max(.8,9.81*dt);
     bool rock=heightMap.r>heightMap.b;
     float duration=rock?.081:.038;
     if(impactAge>=duration||(!rock&&seed.w<.72))return;
     p.y=floorY+.002+4.905*impactAge*(duration-impactAge);
     p.xz+=impactAge*(k.yz-.5)*.43;
     gain*=(rock?.58:.24)*(1.-impactAge/duration);
   }else blur=.026*dt;
   gain*=smoothstep(-.24,-.026,age)*(1.-smoothstep(1.1,1.21,dt));
 }else{
   float impulse=part<1.5?.38+.35*burst:.46+.56*burst;
   if(part>1.5)gain*=burst;
   float v=impulse*(.53+.52*k.y);
   float life=age*4.905/v;
   if(life>1.)return;
   p.xz+=age*(gale.zw*impulse+.32*vec2(k.x-.5,k.z-.5)*(part-1.64)*3.);
   p.y+=age*(v-4.905*age);
   gain*=.64*(1.-life);
   size*=.76;
 }
 p.xz+=across(p.xz)*size*local.x;
 p.y+=local.y*(size+blur);
 coverage=gain*(.27+.29*seed.w);
 project(p);
}
`,un=[`山谷微风`,`云墙压境`,`远雷初雨`,`大雨入谷`,`檐下听雨`],L=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function R(e,t,n){let r=L((n-e)/(t-e));return r*r*(3-2*r)}function dn(e,t,n){let r=L((n-e)/(t-e));return(t-e)*r*r*r*(1-r*.5)+Math.max(0,n-t)}function er(e){let t=Math.floor(Math.min(e,240));return String(Math.floor(t/60)).padStart(2,`0`)+`:`+String(t%60).padStart(2,`0`)}var tr=[[127,-955,-2620,.58],[156,915,-1920,.8],[185,-704,-1470,.76],[222,122,-1310,.9]].map(([e,t,n,r])=>({t:e,x:t,y:230,z:n,level:r,heard:e+Math.hypot(t,n,230)/343}));function nr(e){let t=Math.floor(e),n=e=>Math.sin(e*831.717+19.29)*4937.153,r=n(t),i=n(t+1);return(r-Math.floor(r)-.5)*(1-R(0,1,e-t))+(i-Math.floor(i)-.5)*R(0,1,e-t)}function rr(e,t,n){let r=.91*t-.41*n,i=-.41*t-.91*n+Math.hypot(t,n)*.22,a=7*Math.sin(.068*r+.039*e)+4*Math.sin(.137*r-.086*e);return e-154+48*Math.tanh((i+a)/331)}function ir(e,t,n,r=1){let i=rr(e,t,n),a=(.102+.45*R(9,115,Math.hypot(t,n)))*R(0,11,i),o=R(10,70,i);return r*(a+(1-a)*o)*(.955+.045*Math.sin(e*.39+.023*t+.018*n))}var n=`
uniform float rainScale;
float rainAge(float seconds,vec2 p){
 float crossWind=dot(p,vec2(.91,-.41));
 float reach=dot(p,vec2(-.41,-.91))+.22*length(p);
 float ragged=7.*sin(.068*crossWind+.039*seconds)+4.*sin(.137*crossWind-.086*seconds);
 return seconds-154.+48.*tanh((reach+ragged)/331.);
}
float rainAt(float seconds,vec2 p){
 float age=rainAge(seconds,p);
 float first=(.102+.45*smoothstep(9.,115.,length(p)))*smoothstep(0.,11.,age);
 return rainScale*mix(first,1.,smoothstep(10.,70.,age))*(.955+.045*sin(seconds*.39+dot(p,vec2(.023,.018))));
}
`;function or(e,t=e,n=`soft`,r=1){let i=Math.max(0,e),a=L(r,.52,1),o=.13*R(4,64,i)+.57*R(55,121,i)+.3*R(114,206,i),s=R(23,165,i),c=R(104,195,i),l=ir(i,0,0,a),u=ir(i-1.8,-22,-156,a),d=ir(i-1.2,0,-2,a),f=Math.sqrt(a)*(.17*R(1,25,rr(i,0,0))+.83*R(16,78,rr(i,0,0))),p=L(.51+.64*nr(.193*i+14)+.42*nr(.51*i)+.14*nr(1.32*i+5)),m=a*(.065+.71*R(42,124,i)+.17*R(156,206,i))*(.59+p*.46),h=.59+.39*nr(.076*i)+.133*nr(.287*i+32),g=Math.cos(h),_=Math.sin(h),v=.54*i+.67*dn(42,124,i)+.34*dn(156,206,i)-.12*Math.cos(i*.54),y=3.18*(1-Math.cos(i*.056))+.29*(1-Math.cos(i*.22)),T=.831*v-.556*y,x=.556*v+.831*y,S=0,ee=null,X=null;for(let e of tr){let r=i-e.t;if(r>=0&&r<1.6&&n!==`off`){let t=n===`soft`,i=t?.28:.095;S=a*R(0,i,r)*Math.exp(-Math.max(0,r-i)*(t?3.1:4.1))*e.level*(t?.26:1),ee=e}t<e.heard&&e.heard<=i&&(X=a===1?e:{...e,level:a*e.level})}return{time:i,phase:Math.min(4,Math.floor(i/60)),storm:o*(.68+.32*a),front:s,sky:function(e){let t=R(.28,.999,e),n=178*(e-.5)+32*t,r=R(.12,.49,e)*(1.1+1.69*e),i=Math.exp(-3.9*t),a=Math.exp(-r*R(-38,39,n));return{edge:n,optical:r,aperture:i,transmission:a,diffuse:.76+.16*a+.08*i}}(s),veil:c*(.55+.45*a),rain:l,lakeRain:u,roofRain:d,rainScale:a,wet:f,wind:m,dirX:g,dirZ:_,flowX:T,flowZ:x,flash:S,bolt:ee,thunder:X}}var sr=`
${n}
uniform float time, wet;
uniform vec2 breeze;
uniform sampler2D shelter;
vec2 coverAt(vec2 p){
 vec2 uv=p/${26 .toFixed(1)}+.5;
 if(any(greaterThan(abs(uv-.5),vec2(.5))))return vec2(0.);
 return textureLod(shelter,uv,0.).rg;
}

attribute vec4 seed;
varying vec2 local;
varying float coverage;

// The plane faces the seat, never one eye independently.
vec2 across(vec2 p) { return vec2(p.y,-p.x)/max(.1,length(p)); }
void project(vec3 p) {
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,cr=sr+rn+`
void main(){
  local=position.xy;
  float r=seed.w;
  float speed=6.3+2.6*fract(r*73.);
  // Re-seed the horizontal path while a drop is outside the visible
  // interval. Repeated falls must not trace the same column through grass.
  float clock=seed.y-time*speed/12.;
  float phase=fract(clock);
  vec2 salt=fract((seed.xz+floor(clock)*vec2(.73,.41))*vec2(.271,.349));
  salt=fract(salt*(dot(salt,salt.yx+17.3)+12.41))-.5;
  float radius=.21+.79*fract(seed.z*13.73+salt.y*3.7);
  float rangeWeight=smoothstep(3.,13.,length(seed.xz));
  float exposure=mix(.006,.012,rangeWeight);
  float h=phase*12.-3.+local.y*speed*exposure*(.75+.55*radius);
  vec2 xz=seed.xz+salt*1.46-breeze*h*(.32+.118*fract(r*37.));
  xz+=.048*sin(seed.xz*1.43+time*1.49+phase*.68);
  float d=length(xz);
  xz+=across(xz)*local.x*(.0018+d*.00049)*(.65+.64*radius);
  float rate=rainAt(time,xz);
  float glancing=pow(max(0.,dot(xz/max(.1,d),vec2(-.832,-.555))),3.);
  float skyLight=.68+.29*sunField.w+glancing*(.23+.44*sunField.z);
  coverage=(.105+.19*radius)*skyLight*(1.-smoothstep(rate,rate+.045,r));
  coverage*=smoothstep(.0,.055,min(phase,1.-phase));
  coverage*=smoothstep(0.,.04,rate)*(1.-smoothstep(12.,26.,d));
  vec2 column=coverAt(xz);
  coverage*=smoothstep(-.015,.065,h-(column.r*255./32.-4.));
  coverage*=1.-.59*column.g*(1.-smoothstep(.4,4.8,h));
  float cover=max(abs(xz.x)-${M.side+.08},-xz.y-${.053-P});
  coverage*=smoothstep(-.02,.22,cover);
  project(vec3(xz.x,h,xz.y));
}
`,lr=sr+`
uniform vec4 gale;
uniform vec2 flow;
${an}
attribute vec4 target, source;
attribute vec2 slope;
varying vec3 surface;
varying float part;
varying float disturbance;
vec3 hash3(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}

void main(){
  local=position.xy;
  part=position.z;
  gl_Position=vec4(2.,2.,2.,1.);
  surface=vec3(0.);
  disturbance=coverage=0.;
  float clock=(time+seed.x)/seed.y;
  vec3 roll=hash3(vec3(floor(clock),seed.zw*73.));
  float kind=target.w;
  bool runoff=source.w>.5;
  bool stone=kind==5.;
  bool soil=kind==0.;
  if(stone&&(part==1.||part>4.))return;
  bool leaf=kind<0.;
  // Only wet timber supports a radial wave. Discard extra spray quads
  // before evaluating the shared bending function or the bead dynamics.
  if(soil && (part==1.||part>3.))return;
  if(leaf && part>3.)return;
  bool cap=kind==1.||kind==3.;
  bool side=kind>=3.;
  float mass=.17+.83*roll.y*roll.y;
  if(runoff) mass=.6+.4*roll.y;
  // Larger drops fall faster. Eaves and rail lips start from rest.
  float speed=5.1+2.9*sqrt(mass);
  float drop=source.y-target.y;
  float duration=runoff?sqrt(drop/4.905):drop/speed;
  float flight=runoff?duration:1.27*duration;
  float age=fract(clock)*seed.y-flight-roll.x*max(0.,seed.y-flight-.36);
  if(part<.5 ? (age>.015||age < -flight) : (age<0.||age>.34)) return;

  // No two adjacent cycles inherit the same timing, velocity or intensity.
  float gate=mix(roll.z,seed.z,.19);
  float rate=rainAt(time,target.xz);
  float gain=smoothstep(0.,.055,rate)*(1.-smoothstep(rate,rate+.06,gate));
  if(runoff) gain*=smoothstep(.045,.34,wet);
  if(soil||leaf)gain*=step(coverAt(target.xz).r*255./32.-4.,target.y+.014);
  if(leaf||soil||stone)gain*=1.-.46*coverAt(target.xz).g;
  if(stone) {
    float facing=dot(normalize(vec3(-slope.x,1.,-slope.y)),normalize(vec3(-.36*breeze.x,1.,-.36*breeze.y)));
    gain*=smoothstep(.18,.9,facing);
  }
  if(!soil&&!runoff&&!leaf&&!stone) {
    float windward=side?breeze.x:breeze.y;
    gain*=smoothstep(.07,cap?.39:.48,windward+mass*.092);
  }
  if(gain<.001)return;
  vec3 hit=target.xyz;
  vec2 shift=vec2(roll.x-.5,roll.z-.5);
  if(stone)shift=vec2(0.);
  else if(leaf){
    if(age>.079)return;
    // Same tip, terrain slope, wind front and clock as the rendered blade.
    // For these instances source.xz is the stem root, -source.w its reach.
    hit=bendBlade(hit,source.xz,-source.w,slope,1.);
    shift=vec2(0.);
  } else if(soil) shift*=runoff?.041:.152;
  else if(runoff) shift*=vec2(.034,.024);
  else if(cap) shift*=side?vec2(.018,.145):vec2(.175,.018);
  else shift*=side?vec2(.055,.127):vec2(.146,.048);
  hit.xz+=shift;
  hit.y+=dot(shift,slope);

  vec3 p=hit;
  if(part<.5) {
    // Trailing exposure along the actual trajectory, trimmed at the
    // impact plane. Thus the leading tip, not the streak centre, hits it.
    float elapsed=max(0.,duration+age-.015*(.5+.5*local.y));
    float travel=runoff ? 4.905*elapsed*elapsed/drop : 1.+(age-.015*(.5+.5*local.y))/duration;
    vec3 origin=source.xyz;
    if(!runoff){
      // Drift parallel to the eave; preserve clearance above the rail.
      if(leaf||stone)origin=hit+vec3(-breeze.x*.36,1.,-breeze.y*.36)*drop;
      else if(soil)origin.xz-=drop*breeze*.34;
      else if(side)origin.z-=drop*breeze.y*.28;
      else origin.x-=drop*breeze.x*.43;
    }
    travel=min(1.,travel);
    p=mix(origin,hit,travel);
    if(runoff) {
      p.xz+=.059*breeze*travel*(travel-1.);
      // A bead as it releases, a thin streak as it accelerates.
      p.y+=local.y*.0032*(1.-travel);
      coverage=gain*(.33+.31*mass)*smoothstep(0.,.036,elapsed);
    } else {
      coverage=gain*(.12+.19*mass)*smoothstep(-flight,-duration,age);
    }
    coverage*=1.-smoothstep(0.,.015,age);
    p.xz+=across(p.xz)*local.x*(.0018+.0026*mass);
  } else {
    float impulse=(.38+.76*mass)*(runoff?min(1.1,sqrt(drop*.44)):.96);
    float film=wet*(cap?.76:1.);
    if(leaf && part<1.5){
      // A brief attached bead catches diffuse sky light, then drains.
      float life=age/(.039+.04*mass);
      if(life>=1.)return;
      part=2.;
      p.xz+=across(p.xz)*local.x*(.0026+.0019*mass);
      p.y+=local.y*.0037-.006*life;
      coverage=gain*(.18+.28*mass)*(.64+.36*wet)*(1.-life);
    } else if(part<1.5) {
      float lifetime=.165+.157*impulse;
      if(age>=lifetime)return;
      float life=age/lifetime;
      float radius=.004+(.019+.050*impulse)*(1.-exp(-2.4*life));
      vec2 delta=local*radius;
      p.xz+=delta;
      p.y+=dot(slope,delta);
      surface=vec3(p.xz,kind);
      disturbance=seed.w*17.+life*2.;
      coverage=gain*film*impulse*(1.-life)*(1.-life)*.65;
    } else {
      // A short fan of independent droplets. Wet boards scatter more
      // water laterally than turf; taller flights are less frequent.
      vec3 bead=hash3(vec3(seed.w*39.,floor(clock),part*7.23+seed.z*67.));
      // Soil damps the impact. Only occasional heavy drops scatter. Tips
      // shed at most two small flecks, advected along the passing gust.
      if(soil && (mass<.67 || bead.z>mass*.44))return;
      if(part>2.5 && bead.z>impulse*(leaf?.51:1.))return;
      float t=age-.009*bead.y;
      float vy=(.32+.72*bead.x*(.61+.39*bead.x))*sqrt(impulse)*(soil?.31:(leaf?.54:1.));
      if(stone)vy*=.58+.24*seed.z;
      float life=t*4.905/vy;
      if(life<0.||life>=1.)return;
      float angle=6.283185*bead.y;
      vec2 v=vec2(cos(angle),sin(angle))*(.135+.66*bead.z)*(.49+.71*film);
      v+=breeze*(.095+.32*impulse);
      if(soil)v*=.32;
      if(leaf)v*=.68;
      if(stone)v=v*(.55+.24*seed.z)-.28*slope;

      vec2 advance=v*t;
      p.xz+=advance;
      p.y+=t*(vy-4.905*t)+dot(advance,slope);
      float radius=(.0013+.0023*bead.y)*(.71+.52*impulse);
      if(stone)radius*=1.84;
      float vertical=vy-9.81*t;
      p.xz+=across(p.xz)*local.x*radius+v*local.y*.004*sign(vertical);
      p.y+=local.y*(radius*1.09+abs(vertical)*.0049);
      coverage=gain*(.28+.45*impulse)*(soil?.23:(leaf?.62:1.))*(1.-smoothstep(.37,1.,life));
    }
  }
  project(p);
}`,ur=`
varying vec3 pos, norm;
varying vec2 st;
void main(){
  pos=(modelMatrix*vec4(position,1.)).xyz;
  norm=mat3(modelMatrix)*normal;
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;function dr(e,t,n=0){let r=1.32-n,i=-t.x/t.y,a=-t.z/t.y,o=new Path2D,s=new Path2D,c=new Path2D;function l(e,t){let n=e=>{let t=[];for(let n of e){for(;t.length>1;){let e=t[t.length-2],r=t[t.length-1];if((r.x-e.x)*(n.y-e.y)>(r.y-e.y)*(n.x-e.x))break;t.pop()}t.push(n)}return t.slice(0,-1)};t.sort((e,t)=>e.x-t.x||e.y-t.y);let r=[...n(t),...n(t.reverse())];e.moveTo(r[0].x,r[0].y);for(let t of r.slice(1))e.lineTo(t.x,t.y);e.closePath()}for(let t of e){if(n&&!t.some(e=>e.y>n+.001))continue;let e=n?t.map(({x:e,y:t,z:r})=>({x:e,y:Math.max(0,t-n),z:r})):t;l(o,e.map(({x:e,y:t,z:n})=>new _(e,n).multiplyScalar(r/(r+t)))),l(s,e.map(({x:e,y:t,z:n})=>new _(e+i*t,n+a*t))),e.some(e=>e.y<(n?.004:.095))&&l(c,e.map(({x:e,z:t})=>new _(e,t)))}return{mirror:o,sun:s,feet:c}}function ei(e,{mirror:t,sun:n,feet:r}){e.globalCompositeOperation=`multiply`;for(let[i,a]of[[t,`cyan`],[n,`magenta`],[r,`yellow`]])e.fillStyle=a,e.fill(i)}var ti=`
  #ifdef USE_ROUGHNESSMAP
  uniform sampler2D porchProjection, railProjection;
  uniform float porchMip;
  vec2 deckUV(vec2 xz) {return (xz+vec2(3.75,2.75))/vec2(7.5,5.);}
  // Reproject each eye's wet reflection in a finite box fitted to the
  // three rails, cabin wall and sloping roof. No screen UV or camera centre.
  vec3 wetDeck(vec3 p, vec3 view, vec3 grain, float wet) {
    float spread = 1.-wet;
    vec3 normal = normalize(vec3(grain.x,0.,grain.z)*(.4+.21*spread) + vec3(0.,1.,0.));
    vec3 ray = reflect(-view,normal);
    float side = (3.43-sign(ray.x)*p.x)/max(.001,abs(ray.x));
    float front = (2.36+p.z)/max(.001,-ray.z);
    float back = (1.85-p.z)/max(.001,ray.z);
    float roof = (${M.datum}+${M.grade}*p.z-p.y)/max(.001,ray.y-${M.grade}*ray.z);
    float dist = max(0.,min(min(side,front),min(roof,back)));
    vec3 point = p + dist*ray;
    vec2 probe = point.xz*(1.32/(1.32+point.y));
    float lod = porchMip + .47 + 1.16*spread + 1.03*min(dist,1.8);
    float opening = textureLod(porchProjection,deckUV(probe),lod).r;
    opening *= smoothstep(0.,.21,1.85-point.z);
    float sideLight = smoothstep(2.85,3.43,abs(point.x));
    vec3 sky = mix(vec3(.69,.84,1.),vec3(.39,.53,.62),sideLight);
    sky*=.56+.57*smoothstep(.0,.88,point.y);
    vec3 timber = vec3(.056,.043,.036);
    float fresnel = pow(max(0.,1.-dot(normal,view)),4.);
    return mix(timber,sky,opening) * (.134+.50*fresnel) * porchDay * wet;
  }

  // The receiver is only a few centimetres wide. Project the reflected
  // ray to the line of its balusters before looking up the clipped frame.
  vec3 wetRail(vec3 p,vec3 view,vec3 grain,float wet,vec3 wood,bool side,bool cap) {
    float plane = cap ? (side ? .7995 : .8) : (side ? .162 : .146);
    float row = (cap ? 0. : 3.) + (side ? (p.x < 0. ? 1. : 2.) : 0.);
    vec2 along = side ? vec2(0.,1.) : vec2(1.,0.);
    vec2 across = side ? vec2(sign(p.x),0.) : vec2(0.,1.);
    vec2 local = vec2(dot(p.xz,along),dot(p.xz,across));
    float delta = (side ? 3.43 : -2.36) - local.y;
    vec2 uv = vec2((local.x+3.75)/7.5,(row+.5-4.*delta)/6.);
    vec3 edge = textureLod(railProjection,uv,porchMip+.82).rgb;
    vec3 soft = textureLod(railProjection,uv,porchMip+3.03).rgb;
    float contact = mix(edge.b,soft.b,.79);
    float shadow = 1.-mix(edge.g,soft.g,.74);
    wood *= (.22+.78*contact)*(1.-shadow*(.12+.32*porchDay));
    if (wet<.001) return wood;

    vec3 n = normalize(vec3(grain.x,0.,grain.z)*(.67-.15*wet)+vec3(0.,1.,0.));
    vec3 ray = reflect(-view,n);
    float t = max(0., delta/(side ? max(.12,ray.x*sign(p.x)) : min(-.12,ray.z)));
    vec3 hit = p+t*ray;
    vec2 shift = hit.xz*((1.32-plane)/(1.32-plane+max(0.,hit.y-plane)))-p.xz;
    vec2 probe = uv+vec2(dot(shift,along)/7.5,dot(shift,across)/1.5);
    probe.y = clamp(probe.y,(row+.145)/6.,(row+.855)/6.);
    float lod = porchMip+.15+1.47*(1.-wet)+min(.9,6.*t);
    float openSky = textureLod(railProjection,probe,lod).r;
    // Exclude the soffit for steep slopes. At glancing angles the side
    // openings see a darker forest horizon than the open valley ahead.
    vec2 eaves = vec2(${M.side}-abs(p.x),p.z+${-M.fasciaZ})/max(vec2(.001),vec2(abs(ray.x),-ray.z));
    float soffit = ${M.datum}+${M.grade}*p.z-p.y-min(eaves.x,eaves.y)*(ray.y-${M.grade}*ray.z);
    openSky *= smoothstep(-.08,.08,soffit);
    float forest = smoothstep(.36,.95,abs(ray.x));
    float sky = smoothstep(-.03,.31,ray.y-.19*forest);
    vec3 ambient = mix(vec3(.078,.116,.113),vec3(.67,.84,.97),sky);
    float fresnel = pow(clamp(1.-dot(view,n),0.,1.),4.);
    vec3 reflected = mix(vec3(.039,.028,.021),ambient,openSky);
    return wood+reflected*(.13+.44*fresnel)*porchDay*wet*(.19+.81*contact*contact);
  }
  #endif
`;async function ni(e,t){let n=new X,[r,i,a,o]=await Promise.all([`timber`,`grain`,`finish`,`pine`].map(async t=>{let r=await n.loadAsync(`./surface/${t}.webp`);return r.wrapS=r.wrapT=x,r.anisotropy=e===`high`?8:4,r}));r.colorSpace=o.colorSpace=s;function l(e){let n=new g({vertexColors:!0,...e});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 porchP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
porchP = (modelMatrix * vec4(position,1.)).xyz;`),e.fragmentShader=`
        varying vec3 porchP;
        uniform float porchWet, porchDay;
        ${ti}
        float lamp(vec3 delta, vec3 n, float radius2) {
          float d2 = dot(delta,delta) + .016;
          float nd = max(dot(n, delta) * inversesqrt(d2),0.);
          return (.13 + .87 * nd) / (1. + d2 / radius2);
        }
      `+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
          #include <roughnessmap_fragment>
          vec3 p = porchP;
          float toEdge = min(p.z + 2.5, 3.6 - abs(p.x));
          float soaking = 0.;
          #ifdef USE_ROUGHNESSMAP
            float veins = clamp((texelRoughness.r-.55)*2.2,0.,1.);
            soaking = porchWet * (1. - smoothstep(.23,1.5,toEdge+.34*(1.-veins))) *
                      (.40 + .60*veins) * (1.-smoothstep(.92,1.54,p.y));
            if (p.y<.009) {
              float depth = min(p.z+2.5, .89*(3.6-abs(p.x)));
              float spread = .59*porchWet;
              float irregular = .16*(1.-veins) + .13*texelRoughness.g;
              soaking = porchWet*(1.-smoothstep(.39,1.65+spread,depth+irregular))*
                        (.53+.47*veins);
            }
            roughnessFactor = mix(roughnessFactor,.145,soaking);
            diffuseColor.rgb *= (.50 + .5 * texelRoughness.r) * (1.-.44*soaking);
          #endif
        `).replace(`#include <opaque_fragment>`,`
          vec3 n = transformNormalByInverseViewMatrix(normal, viewMatrix);
          vec3 view = normalize(cameraPosition-p);
          vec3 refl = reflect(-view,n);
          float indoors = smoothstep(1.83,2.01,p.z);
          float cover = smoothstep(-.13,2.8,toEdge);
          float corner = min(abs(1.85-p.z), min(p.y+.018, ${M.datum+.033}+${M.grade}*p.z-p.y));
          float shade = mix(1.09,.69,cover) * (.72+.28*smoothstep(.0,.28,corner));
          float contact = 1.;
          float alongWall = abs(p.z-1.86);

          float furniture = min(max(abs(p.x+1.22)-.32,abs(p.z+.54)-.28),
                                max(abs(p.x-2.79)-.74,abs(p.z-1.41)-.29));
          if(p.y<.008) {
            #ifdef USE_ROUGHNESSMAP
              vec2 groundUV=deckUV(p.xz);
              vec3 soft=textureLod(porchProjection,groundUV,4.45+porchMip).rgb;
              vec3 nearEdge=textureLod(porchProjection,groundUV,2.7+porchMip).rgb;
              float castShadow=1.-mix(nearEdge.g,soft.g,.74);
              float occlusion=1.-mix(nearEdge.b,soft.b,.69);
              shade *= (1.-castShadow*(.12+.35*porchDay)) * (1.-.67*occlusion);
            #endif
            float legs = length(abs(p.xz + vec2(1.22,.54)) - vec2(.28,.248));
            contact = (.24+.76*smoothstep(-.15,.25,furniture))
                        * (.12+.88*smoothstep(.02,.12,legs));
            vec2 hearth = abs(p.xz-vec2(-2.68,1.415))-vec2(.585,.265);
            contact *= .32+.68*smoothstep(-.04,.22,max(hearth.x,hearth.y));
          }
          if(p.y>.702 && p.y<.705 && p.z<0.) {
            vec2 delta = p.xz + vec2(1.18,.398);
            vec2 local = abs(mat2(.984,-.179,.179,.984)*delta)-vec2(.112,.078);
            float book = max(local.x,local.y);
            float cup = length(p.xz+vec2(1.032,.632))-.075;
            float wick = length(p.xz+vec2(1.407,.642))-.09;
            contact = .16+.84*smoothstep(-.012,.031,min(book,min(cup,wick)));
          }
          if ((abs(p.z+2.36)<.087 || abs(abs(p.x)-3.43)<.075) && p.y>.12 && p.y<.72) {
            float joinery=min(abs(p.y-.65),abs(p.y-.138));
            contact*=.62+.38*smoothstep(.018,.137,joinery);
          }
          // Only near actual interfaces. The air between rafters above
          // each beam remains open to scattered skylight.
          if(p.y>2.30 && p.z<1.87) {
            float depth=${M.datum}+${M.grade}*p.z-p.y;
            float x=abs(p.x);
            float rib=x>3.30?abs(x-${M.postX}):abs(fract(p.x/${M.pitch}+.5)-.5)*${M.pitch};
            float width=x>3.30?.09:.049;
            float plank=1.-smoothstep(.002,.026,abs(depth));
            float flank=1.-smoothstep(.002,.079,abs(rib-width));
            float front=abs(p.z+${-M.front.z})-${M.front.width/2};
            float rear=abs(p.z-${M.wall.z})-${M.wall.width/2};
            float seat=min(max(front,0.)+abs(p.y-${M.front.top}),max(rear,0.)+abs(p.y-${M.wall.top}));
            float joint=(1.-smoothstep(.003,.087,seat))*(1.-smoothstep(width-.01,width+.06,rib));
            float post=abs(x-${M.postX});
            float cap=min(max(abs(p.z+${-M.postZ})-.12,0.)+abs(p.y-${M.front.bottom}),max(abs(p.z-${M.midZ})-.12,0.)+abs(depth-${M.edgeDepth}));
            float brace=min(max(abs(x-2.65)-.093,0.)+abs(p.y-${M.front.bottom})+max(abs(p.z+2.36)-.061,0.),
                            max(abs(p.z+1.56)-.083,0.)+abs(depth-${M.edgeDepth})+max(post-.06,0.));
            contact *= .74+.26*smoothstep(.0,.058,brace);
            float pad=(1.-smoothstep(.002,.08,cap))*(1.-smoothstep(.104,.16,post));
            contact *= 1.-max(.31*plank*flank,max(.39*joint,.36*pad));
          }
          if(p.y>.797 && p.y<.802 && p.z>1.6) {
            contact *= .19+.81*smoothstep(.045,.106,length(p.xz-vec2(.223,1.724)));
          }
          if(alongWall<.045) {
            float frame = min(abs(abs(p.x-.90)-.98),abs(abs(p.x+1.25)-.53));
            contact *= .47+.53*smoothstep(.028,.17,frame);
          }
          outgoingLight *= mix(shade,.115,indoors);

          vec3 wallLight = vec3(-.402,1.76,1.613)-p;
          vec3 tableLight = vec3(-1.407,.866,-.642)-p;
          float warm = 6.4 * lamp(wallLight,n,.11) + 3.7 * lamp(tableLight,n,.045);
          // Overcast sky reflected in the enamel and metal fittings.
          float skyY = smoothstep(-.02,.18,refl.y)*(1.-smoothstep(.32,.55,refl.y));
          vec3 shine = vec3(.88,.94,1.)*skyY*porchDay*(.001 + metalness*.089);
          float candle = max(dot(refl,normalize(tableLight)),0.);
          float sconce = max(dot(refl,normalize(wallLight)),0.);
          shine += vec3(1.,.535,.231) * (.008+metalness*.44) *
                (pow(candle,39.)/(1.+dot(tableLight,tableLight)*3.) +
                 pow(sconce,39.)/(1.+dot(wallLight,wallLight)*2.));
          warm = mix(warm,
             4.5 * lamp(vec3(1.28,1.81,3.40)-p,n,.63) * (1.-.73*smoothstep(1.7,2.1,p.y)) +
             3.5 * lamp(vec3(2.24,.45,5.32)-p,n,.56), indoors);
          outgoingLight += diffuseColor.rgb * vec3(.95,.56,.23)*warm + shine*(1.-indoors);
          if(metalness>.1 && p.z>1.68 && abs(p.x+.875)<.18 && p.y<1.18) {
            // Rolled brass picks up a strip of cool horizon and a warm lamp edge.
            float worn=smoothstep(.014,.037,abs(p.x+.875));
            float glint=exp(-51.*pow2(refl.y-.08));
            float rim=exp(-95.*pow2(refl.y-.68))*smoothstep(.03,.29,n.y);
            outgoingLight*=vec3(.59,.58,.55)+.13*worn;
            outgoingLight+=vec3(.155,.142,.109)*glint*(.26+porchDay)
                          +vec3(.44,.307,.156)*rim
                          +vec3(.36,.189,.051)*pow(sconce,14.);
          }
          outgoingLight *= contact;

          #ifdef USE_ROUGHNESSMAP
            if (p.y < .009) {
              if (soaking>.001) outgoingLight += wetDeck(p,view,n,soaking)*contact*smoothstep(.38,.85,n.y);
            } else {
              bool flank = abs(p.x) > 3.332;
              bool atRail = (flank && p.z < 1.85) || abs(p.z+2.36)<.08;
              bool cap = p.y>.790 && p.y<.801;
              float sill = flank ? .162 : .146;
              if(atRail && (cap || (p.y>sill-.006 && p.y<sill+.001)) && n.y>.15) {
                float face = smoothstep(.15,.88,n.y);
                vec3 lit = wetRail(p,view,n,soaking,outgoingLight,flank,cap);
                outgoingLight = mix(outgoingLight,lit,face);
              } else {
                float sky = smoothstep(-.10,.21,refl.y) * (1.-smoothstep(.53,.89,refl.y));
                // On a bevel the perturbed normal can point away from the
                // eye. Such samples must not receive a full Fresnel lobe.
                // Work in the cross section of this rail, on all three sides.
                if(atRail && p.y>.60 && p.y<.801) {
                  vec2 inward = flank ? vec2(-sign(p.x),0.) : vec2(0.,1.);
                  float u = dot(p.xz,inward) + (flank ? 3.43 : 2.36);
                  float lip = flank ? .071 : .077;
                  float below = (flank ? .7185 : .730) - p.y;
                  float du = dot(refl.xz,inward);
                  // The ray needs to clear the board edge before reaching
                  // its underside. Use a soft transition at the silhouette.
                  float run = max(0.,lip-clamp(du*20.,-1.,1.)*u);
                  float clearance = below*abs(du)-run*max(0.,refl.y);
                  float covered = smoothstep(-.005,.001,below)*
                                  (1.-smoothstep(-.005,.005,clearance));
                  float incidence = dot(n,view);
                  sky *= smoothstep(0.,.14,incidence)*(1.-covered);
                }
                float fresnel = pow4(1.-max(0.,dot(n,view)));
                outgoingLight += vec3(.70,.86,1.) * sky * (.10+.49*fresnel)
                                 * porchDay * soaking;
              }
            }
          #endif
          #include <opaque_fragment>
        `)},n}return{timber:l({map:r,normalMap:i,normalScale:new _(.66,.66),roughnessMap:a,color:new D(1.96,1.86,1.82),roughness:1}),pine:l({map:o,roughness:.64,color:new D(1.47,1.87,2.15)}),paint:l({roughness:.7}),metal:l({roughness:.34,metalness:.47}),glass:function(e){return new q({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 world;
      void main(){
        world = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
      }`,fragmentShader:`
      uniform float porchDay;
      varying vec3 world;
      void main(){
        vec3 ray = normalize(world-cameraPosition);
        vec2 hit = world.xy + ray.xy * (4.272 / ray.z);
        // Project the beam underside into the reflected eye at rail depth.
        float clear = smoothstep(.65,.99,hit.y)*(1.-smoothstep(${M.front.bottom-.175},${M.front.bottom+.125},hit.y));
        float highland = .09 + .028*sin(hit.x*1.85) + .01*sin(hit.x*5.1) + .004*sin(hit.x*16.);
        float ridge = smoothstep(highland-.02,highland+.025,ray.y);
        float fresnel = .030 + .45*pow(1.-max(0.,ray.z),4.);
        float look = clear * (.36 + .64*ridge);
        vec3 reflection = mix(vec3(.072,.087,.085),vec3(.814,.92,1.),look);
        gl_FragColor = vec4(reflection, (.022+fresnel+.066*look)*porchDay);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}(t),cut:l({map:function(){let e=new Uint8Array(65536),t=2804;for(let n=0;n<16384;n++){let r=n%128/128-.53,i=Math.floor(n/128)/128-.55,a=Math.atan2(i,r),o=Math.hypot(r,i),s=(t=t*16807%0x7fffffff)/0x7fffffff,c=o*(103+2.77*Math.sin(a*4))+Math.sin(o*72)+s*.64,l=(.5+.5*Math.sin(c))**5,u=(Math.abs(Math.sin(a*2.5+Math.sin(o*43)*.06))<.026&&o>.16?.49:1)*(.96+.155*s-.19*l-.35*o*o);e.set([192*u,154*u,118*u,255],n*4)}let n=new tt(e,128,128);return n.colorSpace=s,n.minFilter=le,n.magFilter=h,n.generateMipmaps=!0,n.needsUpdate=!0,n}(),roughness:.92}),light:new q({vertexShader:ur,fragmentShader:`
    varying vec3 pos,norm;
    void main(){
      bool pendant=pos.z>2.5;
      vec3 center=pendant?vec3(1.28,1.8,3.4):
                   pos.z>0.?vec3(-.402,1.76,1.613):vec3(-1.407,.857,-.642);
      vec3 d=(pos-center)/(pos.z>0.?1.21:1.02);
      float face=abs(dot(normalize(norm),normalize(cameraPosition-pos)));
      float h=(d.y+.009)*17.;
      float pool=pendant?exp(-dot(d.xz,d.xz)*38.):
                         exp(-h*h*1.62)*(.15+.85*face);
      vec3 c=mix(vec3(.51,.163,.037),vec3(2.65,1.19,.375),pool);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),linen:function(e){return new q({uniforms:{weave:{value:function(){let e=new Uint8Array(65536),t=815,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff-.5,r=Array.from({length:128},n);for(let t=0;t<256;t++)for(let i=0;i<256;i++){let a=i>>2,o=t>>2,s=1.5-Math.abs(i%4-1.5),c=1.5-Math.abs(t%4-1.5);e[t*256+i]=90+32*(r[a]+r[o+64])+38*n()+((a+o)%2?69*s+11*c:69*c+11*s)}let i=new tt(e,256,256,c);return i.wrapS=i.wrapT=x,i.generateMipmaps=!0,i.minFilter=le,i.magFilter=h,i.needsUpdate=!0,i}()},day:e.porchDay},vertexShader:ur,fragmentShader:`
    varying vec3 pos, norm;
    varying vec2 st;
    uniform sampler2D weave;
    uniform float day;
    void main(){
      bool band=st.x>1.5;
      vec2 q=band ? st-vec2(2.,0.) : st;
      vec2 lengthUV=q*(band?vec2(.176,.054):vec2(.86,1.454));
      float thread=texture2D(weave,lengthUV/.172).r-.51;
      float dist=min(q.x,1.-q.x)*(band?.176:.86);
      float edge=min(dist,min(q.y,1.-q.y)*(band?.054:1.454));
      float aa=max(fwidth(edge),.0004);
      float hem=1.-smoothstep(.012-aa,.012+aa,edge);
      float seam=1.-smoothstep(.0005,.0009+aa,abs(edge-.007));
      vec3 n=normalize(norm);
      vec3 v=normalize(cameraPosition-pos);
      vec3 indoor=normalize(vec3(1.28,1.81,3.4)-pos);
      float fold=smoothstep(1.986,2.095,pos.z);
      float shelter=1.-.68*fold;
      float pinch=smoothstep(.013,.085,abs(pos.y-1.27));
      float border=smoothstep(.004,.115,min(pos.y-.746,2.255-pos.y));
      float doubleLayer=band?1.:hem;
      // Broad diffuse response plus light scattered through the thinner folds.
      float scatter=(.28+.72*max(0.,-dot(n,indoor)))*(.95-.75*doubleLayer);
      float sheen=.029*pow(1.-min(abs(dot(n,v)),1.),3.);
      vec3 light=vec3(.076,.073,.069)*(.49+.51*day)*(.72+.28*abs(n.z))
               +vec3(1.,.563,.26)*(.055+.149*scatter)+sheen;
      light*=shelter*(.57+.43*border)*(band?1.:(.52+.48*pinch));
      vec3 dye=band?vec3(.49,.282,.135):vec3(.58,.50,.37);
      vec3 c=dye*light*(1.+thread*.97-.19*hem+seam*(band?.93:.31));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}(t),embers:new m({color:new D(2.2,.29,.047)})}}function ri(e,t){let n=new u(e.map(([e,t])=>new _(e,t))),r=t-2*F,i=new oe(n,{depth:r,bevelThickness:F,bevelSize:F,bevelSegments:1,steps:1}).translate(0,0,-r/2).rotateY(-Math.PI/2);if(e.length===4){let n=i.attributes.position,[[r],,a,o]=e,s=(o[1]-a[1])/(o[0]-a[0]);for(let e=0;e<n.count;e++)Math.abs(n.getX(e))>=t/2-1e-4||(n.getZ(e)<r+.01?n.setZ(e,r-F):n.setY(e,a[1]+F+(n.getZ(e)-a[0])*s));i.computeVertexNormals()}return{geometry:i,profile:e,width:t}}var z=4537908,B=0xc69455,V=0xceba9f,H=[Math.PI*.5,0,0],ii=[0,0,Math.PI*.5];function ai({box:e,tube:t,pin:n,batch:r,random:i,member:a,extraWood:o}){e([7.18,.12,4.49],[0,-.115,-.255],`paint`,2235159);for(let t=0;t<30;t++){let r=-2.425+t*.15,a=[-1.45,.72,-.62,1.63,.01][t%5];for(let[t,n]of[[-3.6,a],[a,3.6]])e([n-t-.003,.052,.146],[(t+n)*.5,-.027+.001*i(),r],`timber`,0xffffff,.003);for(let e of[a-.028,a+.028,-2.86,2.86])for(let t of[-.043,.043])n(e,4e-4,r+t)}let{front:s,wall:c,postZ:l,midZ:u,postX:d,cap:f}=M,p=ri(tn(M.edgeDepth),.18),m=ri(nn(!0),.12),h=ri(nn(!1),.122);for(let n of[-1,1]){let r=n*d,i=s.bottom-f,o=ut(u)-f;e([.194,i+.03,.194],[r,(i-.03)/2,l],`timber`,V,.009),e([.171,o+.015,.18],[r,(o-.015)/2,u],`timber`,V,.007);for(let n of[-2.36,.11]){e([.208,.14,.208],[r,.072,n],`metal`,z,.005),e([.201,.037,.201],[r,.158,n],`timber`,V,.003);for(let e of[.04,.116])t(.014,.218,[r,e,n],7759448,`metal`,ii,.014,6);let a=n===u;e([.23,f,.24],[r,(a?o:i)+f/2,n],`timber`,V,.004,null,a),e([.184,.79,.184],[r,-.421,n],`paint`,3156258)}a(p,[r,0,0],0,V),a(m,[r,0,0],0,V,!0),a(h,[0,0,l],-n*Math.PI/2,V,!0),e([.142,.081,4.23],[r,.759,-.21],`timber`,0xffecd4,.008),e([.07,.101,4.23],[r,.671,-.21],`timber`,V,.004),e([.07,.07,4.23],[r,.127,-.21],`timber`,V,.005);for(let t=1;t<=23;t++)e([.038,.497,.039],[r,.39,-2.34+t*.174],`timber`,V,.003)}e([7.34,s.top-s.bottom,s.width],[0,(s.top+s.bottom)/2,s.z],`timber`,V,.006);for(let n of[-1.17,1.17]){e([.117,.739,.117],[n,.367,-2.36],`timber`,V,.007),e([.135,.128,.135],[n,.064,-2.36],`metal`,z,.002);for(let e of[.049,.59,.674])t(.013,.145,[n,e,-2.36],z,`metal`,H,.013,6)}e([6.79,.079,.074],[0,.668,-2.36],`timber`,V,.004),e([6.79,.033,.1],[0,.716,-2.36],`timber`,V,.004),e([6.79,.076,.076],[0,.108,-2.36],`timber`,V,.005);for(let n of[-2.29,0,2.29]){e([2.286,.07,.154],[n,.765,-2.36],`timber`,0xffefda,.008);for(let r of[-1,1]){for(let e of[-1,1])t(.009,.009,[n+r*1.075,.796,-2.36+e*.044],0xcda67d,`pine`);for(let t=1;t<=6;t++)e([.041,.5,.041],[n+r*(t-.5)*.169,.386,-2.36],`timber`,V,.003)}}let g=[-Math.atan(M.grade),0,0],_=(M.fasciaZ+1.87)/2,v=Math.hypot(1,M.grade);e([7.76,.09,(1.87-M.fasciaZ)*v],[0,N(_)+.091*v,_],`paint`,2366226,0,g);function y(t){let n=-2.76+t*.19,r=Math.max(n-.093,M.fasciaZ+.027),i=Math.min(n+.093,1.853),a=(r+i)/2;e([7.7,.046,(i-r)*v],[0,N(a)+.023*v,a],`timber`,0xebd4ba,.0015,g)}for(let e=0;e<25;e++)y(e);y(-1),o(()=>{y(-2),y(-3)});let T=ri(tn(M.depth),.098);for(let e=-4;e<=4;e++)a(T,[e*M.pitch,0,0],0,0xe2c3a5);e([7.768,.146,M.fasciaDepth],[0,en+.073,M.fasciaZ],`timber`,V,.003),e([7.8,.034,.075],[0,en+.163,M.fasciaZ-.022],`metal`,z,.002),r(`Porch`)}function oi({box:e,tube:t,ring:n}){let r=-1.25;function i(t,n,r,i){let a=Math.ceil((i-r)/.181),o=(i-r)/a;e([n-t,i-r,.095],[(t+n)*.5,(i+r)*.5,1.962],`paint`,3154963);for(let i=0;i<a;i++){let a=r+(i+.5)*o;e([n-t,o-.003,.078],[(t+n)*.5,a,1.9],`timber`,0xceb59d,.004,[.038,0,0])}}i(-4,-1.78,-.78,2.93),i(-1.78,-.72,2.24,2.93),i(-.72,-.08,-.78,2.93),i(-.08,1.88,-.78,.76),i(-.08,1.88,2.19,2.93),i(1.88,4,-.78,2.93);let{bottom:a,top:o,width:s,z:c}=M.wall;for(let t of[-3.43,-2.03,2.04,3.43])e([.144,a+.015,.147],[t,(a-.015)/2,1.8],`timber`,V,.005);for(let t of[-3.87,3.87])e([.22,a+.475,.22],[t,(a-.475)/2,1.84],`timber`,V,.008);e([7.97,o-a,s],[0,(a+o)/2,c],`timber`,V,.005),e([8.6,.415,5.585],[0,3.0925,4.6625],`paint`,3682857),e([8,.312,.062],[0,3.081,1.885],`paint`,4730656);for(let t of[-1,1])e([.126,2.36,.18],[r+.53*t,1.15,1.82],`pine`,0xbabbaa,.005),e([.117,1.55,.19],[.9+.98*t,1.478,1.825],`pine`,0xc9baab,.005),e([.04,1.42,.087],[.9+.91*t,1.477,1.823],`pine`,0xdacab5,.003),e([.04,1.35,.068],[.9+.32*t,1.478,1.858],`pine`,0xf4e5c6,.003),e([.147,3.1,5.2],[t*3.92,1.36,4.5],`pine`,0xab9380),e([.1,.16,.151],[.9+.76*t,.65,1.782],`pine`,V,.005);e([1.22,.061,.21],[r,.031,1.772],`timber`,0xffdfbb,.008),e([1.24,.17,.173],[r,2.24,1.83],`pine`,0xcebdad,.005),e([1.31,.043,.209],[r,2.338,1.808],`pine`,0xa48e71,.005),e([2.14,.127,.193],[.9,2.183,1.82],`pine`,0xc9baab,.005),e([2.24,.04,.254],[.9,2.258,1.795],`pine`,0xb59e7d,.005),e([2.13,.078,.286],[.9,.762,1.764],`pine`,0xffeede,.006),e([2.04,.045,.174],[.9,.702,1.809],`timber`,V,.003),e([1.84,.041,.071],[.9,1.535,1.854],`pine`,0xebd8be,.002),e([1.89,1.37,.005],[.9,1.45,1.912],`glass`),e([1.091,2.23,.084],[r,1.115,1.968],`paint`,2629145);for(let t=0;t<7;t++)e([.13,2.138,.054],[r+(t-3)*.133,1.12,1.903],`pine`,0xa3ad9e,.002);for(let t of[-1.6400000000000001,-.86])e([.138,2.12,.06],[t,1.115,1.852],`pine`,9409933,.004);for(let t of[.167,.864,2.084])e([.646,.174,.061],[r,t,1.852],`pine`,0xa6a99b,.004);for(let[t,n]of[[.518,.524],[1.474,1.04]])for(let i of[-1,1])e([.027,n,.023],[r+i*.303,t,1.861],`pine`,V,.004),e([.588,.027,.023],[r,t+i*(n-.027)*.5,1.861],`pine`,V,.004);for(let n of[.369,1.099,1.873]){t(.012,.128,[-1.72,n,1.79],B),e([.137,.043,.019],[-1.665,n,1.817],`metal`,z,.004);for(let e of[-.38,-.429])t(.006,.018,[r+e,n,1.803],B,`metal`,H)}e([.078,.274,.021],[-.875,1,1.812],`metal`,9005884,.009);for(let e of[.891,1.11])t(.005,.018,[-.875,e,1.796],B,`metal`,H);t(.026,.044,[-.875,.965,1.791],B,`metal`,H),e([.005,.024,.003],[-.875,.965,1.768],`metal`,z),t(.017,.093,[-.875,1.057,1.765],B,`metal`,H),t(.013,.142,[-.9299999999999999,1.057,1.72],B,`metal`,ii,.017,16);for(let e of[.251,.347])n(.017,.003,[r+e,1.057,1.72],B,[0,Math.PI*.5,0])}function si({box:e,tube:t,ring:n,lathe:r},i,a,o,s){let c=e=>[i,a+s*e,o],l=(e,t,n=`metal`)=>r(e.map(e=>e.map(e=>e*s)),c(0),n,t);l([[0,-.151],[.08,-.151],[.089,-.143],[.084,-.132],[.074,-.128],[.08,-.126],[.078,-.115],[.067,-.109],[.061,-.067],[.025,-.065],[0,-.049]],5784105),l([[0,-.065],[.049,-.065],[.062,-.038],[.067,-.021],[.062,.017],[.05,.073],[0,.073]],0,`light`),l([[0,.065],[.084,.066],[.082,.073],[.059,.082],[.052,.098],[.05,.133],[.061,.139],[.063,.147],[.024,.152],[.019,.166],[0,.166]],z);for(let e of[-.14,-.096,.089,.124])n((e<-.13?.088:e<0?.073:.054)*s,.003*s,c(e),B,H);for(let n of[-1,1]){t(.007*s,.235*s,[i+.072*s*n,a,o],z,`metal`,[0,0,-.065*n],.007*s);for(let e of[-1,1])t(.0026*s,.192*s,[i+.048*n*s,a,o+.048*e*s],8744264,`metal`,null,.0026*s,6);e([.043*s,.02*s,.023*s],[i+n*.063*s,a+.1*s,o],`metal`,z,.004*s)}n(.025*s,.004*s,c(.182),B)}function ci({box:e,tube:t,lathe:n,batch:r,random:i,finish:a}){e([7.94,.12,5.22],[0,-.024,4.54],`pine`,V),e([7.94,.16,5.22],[0,2.89,4.54],`pine`,V),e([7.97,3,.1],[0,1.42,7.1],`paint`,3679248);for(let t=0;t<20;t++)e([7.94,.139,.066],[0,.1+t*.142,7.025],`pine`,0xedcfab);for(let t=-2;t<=2;t++)e([.147,.184,5.2],[t*1.43,2.745,4.52],`timber`,V);for(let t=0;t<=3;t++){let n=.76+t*.406;e([2.11,.045,.325],[.12,n,6.821],`pine`,V);let r=-.82;for(;r<1.025;){let t=.043+.061*i(),o=.154+.185*i();if(i()<.13){r+=.12;continue}let s=[7374470,8670780,7557704,0xa57b4a,6115906][Math.floor(i()*5)],c=.5+.5*Math.sin(132*r+21*o),l=6.701+.02*c,u=n+.023,d=new v(t,o,4,1),f=d.attributes.position;for(let e=0;e<f.count;e++){let n=f.getX(e)/t;f.setZ(e,-.027*n*n)}d.computeVertexNormals(),a(d,`paint`,[r,u+o/2,l],s,[0,Math.PI,0]),e([t,o,.15],[r,u+o/2,l+.083],`paint`,s);let p=(n,i)=>e([t*.86,i,.003],[r,u+o*n,l-.001],`paint`,c>.46?0xc59859:0x9e866b);c>.24&&p(.76+.1*c,.004+.007*c),c<.56&&p(.13,.006),c>.78&&p(.74,.003),r+=t+.011}}for(let t of[-.955,1.2])e([.06,2.35,.37],[t,1.17,6.81],`pine`,V);t(.006,.798,[1.28,2.42,3.4],z),t(.042,.12,[1.28,2.016,3.4],B),n([[0,-.099],[.269,-.096],[.263,-.088],[.152,-.029],[.128,.064],[.054,.116],[0,.116]],[1.28,1.902,3.4],`metal`,5457452),n([[0,-.052],[.042,-.036],[.064,-.018],[.057,.019],[.027,.067],[0,.07]],[1.28,1.79,3.4],`light`,0xffffff),t(.237,.004,[1.28,1.8,3.4],0xffffff,`light`,null,.237,32),e([1.86,.067,.62],[1.27,.82,3.406],`pine`,V,.007);for(let t of[.445,2.12])for(let n of[3.18,3.655])e([.076,.81,.076],[t,.416,n],`pine`,V);for(let n of[-1,1]){let r=1.596+n*.202;for(let t of[-1,1])e([.041,.476,.041],[r,.271,4.05+t*.162],`pine`,V);t(.018,.534,[r,.762,4.264],0xad876d,`pine`,[.172,0,0])}e([.474,.043,.421],[1.596,.516,4.05],`pine`,V,.005),e([.452,.112,.039],[1.596,.992,4.31],`pine`,V,.012);for(let e=-2;e<=2;e++)t(.012,.487,[1.596+e*.059,.753,4.26],0xb98669,`pine`,[.191,0,0]);for(let t=0;t<3;t++){let n=[0,t*.266-.12,0],r=.86+t*.046;e([.212,.038,.161],[.795,r+.017,3.405],`paint`,0xd5c4a4,.003,n);for(let i of[-1,1])e([.226,.005,.17],[.795,r+.017+.02*i,3.405],`paint`,[6047806,4602677,6568479][t],.003,n)}e([.81,1.05,.685],[2.24,.662,5.865],`metal`,5655874,.04),e([.86,.066,.716],[2.24,1.201,5.865],`metal`,z,.011),t(.121,1.74,[2.24,2,5.98],z);for(let e of[1.28,1.92,2.72])t(.139,.05,[2.24,e,5.98],8943717);e([.67,.52,.053],[2.24,.713,5.5],`metal`,z,.023),e([.556,.18,.01],[2.24,.572,5.47],`embers`,0xffffff);for(let e=0;e<8;e++)t(.036,.245,[2.04+.052*e,.557+.04*i(),5.444],z,`timber`,[0,0,1.9+i()*.44]);for(let e=0;e<6;e++)t(.012,.236,[1.98+e*.105,.549,5.404],z);r(`Interior & facade`,!0)}async function li(e,t){let n={porchWet:{value:0},porchDay:{value:1}},r=await ni(t,n),i=new b;i.name=`Pine lodge`;let a=function(e,t,n){let r=n===`high`,i=33011,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=new Map;function s(e,t,n,r,i){let s=e.index?e.toNonIndexed():e;i&&s.applyMatrix4(new ce().makeRotationFromEuler(new O(...i))),s.translate(...n);let c=new D(r);(t===`timber`||t===`pine`||t===`cut`)&&c.multiplyScalar(.79+a()*.38);let l=new Float32Array(s.attributes.position.count*3);for(let e=0;e<l.length;e+=3)c.toArray(l,e);s.setAttribute(`color`,new k(l,3)),o.has(t)||o.set(t,[]),o.get(t).push(s)}return{box:function(e,t,n=`timber`,i=0xffffff,o=0,c,l=!1){let u=o&&(r||o>.004)?new nt(...e,1,o):new re(...e).toNonIndexed();if(l){let e=u.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>0&&e.setY(t,e.getY(t)+M.grade*e.getZ(t))}if(n===`timber`||n===`pine`){let{position:t,uv:r}=u.attributes,i=e.indexOf(Math.max(...e)),o=n===`pine`,s=o?(173+Math.floor(a()*6)*136)/1024:(234+Math.floor(a()*8)*228)/2048,c=a();for(let n=0;n<r.count;n++){let a=Math.floor(6*n/r.count)>>1,l=a===i?(i+1)%3:i,u=3-l-a,d=s+t.getComponent(n,u)*Math.min(.54,(o?.11:.092)/e[u]),f=c+t.getComponent(n,l)/(o?1.25:2.18);o?r.setXY(n,f,1-d):r.setXY(n,d,f)}}s(u,n,t,i,c)},tube:function(e,t,n,r,i=`metal`,a,o=e,c=12){s(new ae(o,e,t,c),i,n,r,a)},ring:function(e,t,n,i,a){s(new te(e,t,r?6:4,r?26:16),`metal`,n,i,a)},pin:function(e,t,n){s(new ue(.0046,r?9:6),`metal`,[e,t,n],z,[-Math.PI/2,0,0])},batch:function(n,r=!1){for(let[i,a]of o){let o=new p(et(a),t[i]);if(r&&!t[i].transparent){let e=new $(0,1.32,13),t=new $,n=o.geometry.attributes.position,r=0;for(let i=0;i<n.count;i++)r=Math.max(r,t.fromBufferAttribute(n,i).distanceToSquared(e));o.geometry.boundingSphere=new Y(e,Math.sqrt(r)+.01)}o.name=`${n} · ${i}`,t[i].transparent||(o.renderOrder=-4),e.add(o)}o.clear()},random:a,lathe:function(e,t,n,r,i,a=24){s(new T(e.map(e=>new _(...e)),a),n,t,r,i)},finish:s,member:function(e,t,n,r,i=!1){let o=e.geometry.clone(),{position:c,normal:l,uv:u}=o.attributes,d=(234+Math.floor(a()*8)*228)/2048,f=a(),[p,m,h,g]=e.profile,_=i?(h[1]+g[1]-(p[1]+m[1]))/(h[0]+g[0]-p[0]-m[0]):M.grade,v=1/Math.hypot(1,_),y=i?(p[1]+m[1])/2-_*p[0]:M.datum-(e.width<.1?M.depth:M.edgeDepth)/2;for(let e=0;e<c.count;e++){let t=c.getZ(e),n=c.getY(e)-y,r=Math.abs(l.getX(e))>.85?(n-_*t)*v:c.getX(e);u.setXY(e,d+r*.49,f+((t+_*n)*v+.37)/2.18)}s(o,`timber`,t,r,[0,n,0])},extraWood:function(e){let t=i;i=78613,e(),i=t}}}(i,r,t),o=[];ai({...a,member(e,t,n,...r){let i=e.profile.flatMap(([r,i])=>[-1,1].map(a=>new $(a*e.width/2,i,r).applyAxisAngle(new $(0,1,0),n).add(new $(...t))));o.push({corners:i}),a.member(e,t,n,...r)},box(...e){o.push(e),a.box(...e)}});let{wall:s}=M;o.push([[7.97,s.top-s.bottom,s.width],[0,(s.top+s.bottom)/2,s.z]]);let c=e.children.find(e=>e.isDirectionalLight),l=c?c.position.clone().sub(c.target.position):new $(-9,7,-6);l.y<.01&&l.set(-9,7,-6);let u=function(e,t,n){let r=function(e){let t=[];for(let n of e){if(n.corners){t.push(n.corners);continue}let[e,r,,,,i,a]=n;if(r[1]<.01)continue;let o=new O(...i||[]),s=new $(...r),c=Array.from({length:8},(t,n)=>{let r=e.map((e,t)=>e*((n>>t&1)-.5));return a&&r[1]>0&&(r[1]+=M.grade*r[2]),new $(...r).applyEuler(o).add(s)});t.push(c)}return t}(e),i=t===`high`?192:128,a=document.createElement(`canvas`);a.width=7.5*i,a.height=5*i;let o=a.getContext(`2d`);o.fillStyle=`white`,o.fillRect(0,0,a.width,a.height),o.setTransform(i,0,0,i,3.75*i,2.75*i),ei(o,dr(r,n));let s=new E(a);s.flipY=!1;let c=document.createElement(`canvas`);c.width=a.width,c.height=1.5*i;let l=c.getContext(`2d`);l.fillStyle=`white`,l.fillRect(0,0,c.width,c.height);let u=0;for(let[e,t]of[[.8,.7995],[.146,.162]]){let a=dr(r,n,e),o=dr(r,n,t);for(let e of[0,-1,1]){let t=.25*u++;l.save(),l.scale(i,i),l.beginPath(),l.rect(0,t,7.5,.25),l.clip(),e?l.transform(0,e,1,0,3.75,t+.125-3.43):l.translate(3.75,t+.125+2.36),ei(l,e?o:a),l.restore()}}let d=new E(c);return d.flipY=!1,{deck:s,rail:d}}(o,t,l);return n.porchProjection={value:u.deck},n.railProjection={value:u.rail},n.porchMip={value:Math.log2(u.deck.image.width/960)},oi(a),ui(a,t===`high`),di(a,t===`high`),ci(a),function(e){let{box:t,tube:n,ring:r,lathe:i,batch:a,random:o}=e;t([.113,.312,.056],[-.402,1.76,1.82],`metal`,z,.009),n(.013,.208,[-.402,2.005,1.709],z,`metal`,H),n(.028,.192,[-.402,1.558,1.698],z,`metal`,H),n(.075,.044,[-.402,1.561,1.613],z),si(e,-.402,1.76,1.613,1.21);let s=-1.22,c=-.54;for(let e of[-1,1]){for(let n of[-1,1])t([.052,.66,.052],[s+.28*e,.33,c+n*.248],`pine`,V,.006);t([.564,.077,.036],[s,.614,c+e*.248],`pine`,V,.005),t([.036,.077,.505],[s+.28*e,.614,c],`pine`,V,.004),t([.034,.05,.505],[s+.28*e,.19,c],`pine`,V,.004)}t([.56,.049,.034],[s,.19,c],`pine`,V,.003);for(let e=0;e<5;e++)t([.728,.048,.122],[s,.679,c+(e-2)*.125],`pine`,0xeee2cd,.006);si(e,-1.407,.857,-.642,1.02);let l=[-1.032,.709,-.632];n(.075,.006,[l[0],.706,l[2]],8808264,`paint`,null,.075,30),i([[0,0],[.035,0],[.041,.008],[.048,.093],[.045,.096],[.042,.091],[.037,.015],[0,.015]],l,`paint`,0xc7ccc2,null,32),r(.046,.0038,[l[0],.803,l[2]],3491920,H),r(.03,.006,[l[0]+.054,.764,l[2]],0xb9c6bc),n(.042,.001,[l[0],.788,l[2]],4006165,`paint`,null,.042,32);for(let e of[.705,.729])t([.224,.004,.156],[-1.18,e,-.398],`paint`,3559240,.002,[0,-.18,0]);t([.217,.021,.151],[-1.18,.717,-.398],`paint`,0xb9ac96,.003,[0,-.18,0]),t([.009,.026,.155],[-1.099,.717,-.383],`paint`,3154972,.002,[0,-.18,0]),t([.037,9e-4,.023],[-1.192,.7315,-.401],`metal`,9729880,0,[0,-.18,0]),t([.032,.001,.018],[-1.192,.7321,-.401],`paint`,3559240,0,[0,-.18,0]);for(let e of[-1,1]){let n=2.78+e*.64;for(let e of[-1,1])t([.073,.415,.073],[n,.207,1.41+.214*e],`timber`,V,.004);t([.063,.62,.073],[n,.58,1.655],`timber`,V,.004,[.18,0,0]),t([.086,.058,.522],[n,.37,1.41],`pine`,V,.005),t([1.34,.064,.044],[2.78,.323,1.41+e*.214],`pine`,V,.004)}for(let e=0;e<4;e++)t([1.465,.047,.128],[2.78,.424,1.21+e*.135],`pine`,V,.004);for(let e=0;e<3;e++)t([1.42,.113,.037],[2.78,.561+e*.127,1.621+e*.024],`pine`,V,.004,[.18,0,0]);t([1.17,.067,.53],[-2.68,.052,1.415],`timber`,V,.004);for(let e of[-1,1])t([.058,.788,.462],[-2.68+e*.558,.424,1.415],`timber`,V,.005);for(let t=0;t<5;t++)for(let r=0;r<7-t%2;r++){let i=-2.68+(r-3+t%2*.5)*.146,a=.157+t*.122,s=1.42+o()*.064,c=.065+o()*.009,l=[Math.PI*.5,o()*3,0];n(c,.453,[i,a,s],8481362,`timber`,l,c*.93,10),e.finish(new ue(c*.897,12),`cut`,[i,a,s-.227],0xffecd6,[Math.PI,0,l[1]])}a(`Furnishings`)}(a),function(e){let t=[];for(let[e,n,r,i,a]of[[-.402,1.76,1.613,.74,.095],[-1.407,.857,-.642,.58,.082],[1.28,1.8,3.4,1.16,.18]]){let o=new v(i,i),s=Array.from({length:4},()=>[e,n,r,a]).flat();o.setAttribute(`center4`,new j(s,4)),t.push(o)}let n=new p(et(t),new q({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute vec4 center4;
      varying vec2 vUv;
      void main(){
        vUv=uv-.5;
        vec4 p=modelViewMatrix * vec4(center4.xyz,1.);
        p.xyz-=normalize(p.xyz)*center4.w;
        p.xy+=position.xy;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 vUv;
      void main(){
        float r=dot(vUv,vUv);
        float glare=.119*exp(-22.*r)+.083*exp(-98.*r);
        gl_FragColor=vec4(1.,.57,.216,glare);
      }`}));n.name=`Lamplight`,n.frustumCulled=!1,n.renderOrder=4,e.add(n)}(i),e.add(i),{update({wet:e,storm:t,flash:r,sky:i}){n.porchWet.value=e,n.porchDay.value=(1-.46*t)*i.diffuse+.18*r}}}function ui({finish:e},t){let n=t?54:36,r=t?26:18;for(let t of[-1,1]){let i=new v(1,1,n,r),a=i.attributes.position;for(let e=0;e<a.count;e++){let n=a.getX(e)+.5,r=a.getY(e)+.5,i=n*26+.38*Math.sin(13*n+t+r*2.7)+Math.sin(r*6+t)*.98+Math.sin(n*4+t*r*3)*.78,o=Math.exp(-(((r-.35)*7)**2)),s=.9+t*(.96-(.28+.14*r-.2*o)*n+.006*Math.sin(i));a.setXYZ(e,s,.765+1.454*r+.023*Math.cos(i)*(1-r)**4,2.042+(.043+.013*Math.sin(16*n+t)+.005*Math.sin(r*13+10*n))*Math.cos(i)*(.99-.61*o)+.012*n*Math.cos(2.5*r)+.005*Math.sin(n*47+r*9)*(1-o)+.008*Math.sin(38*r+6*n+t)*o*n)}if(t===-1){let e=i.getIndex().array;for(let t=0;t<e.length;t+=3)[e[t],e[t+1]]=[e[t+1],e[t]]}i.computeVertexNormals(),e(i,`linen`,[0,0,0],0xffffff);let o=new v(1,1,16,4),{position:s,uv:c}=o.attributes;for(let e=0;e<s.count;e++){let n=s.getX(e),r=s.getY(e);s.setXYZ(e,.9+t*.882+n*.19,1.269+.052*r+t*.019*n+.035*n*n,1.998+.097*n*n+.012*r*r),c.setX(e,2.5+n)}let l=o.getIndex().array;for(let e=0;e<l.length;e+=3)[l[e],l[e+1]]=[l[e+1],l[e]];o.computeVertexNormals(),e(o,`linen`,[0,0,0],0xffffff)}}function di({lathe:e,finish:t,random:n},r){let i=[.223,.801,1.724];e([[0,0],[.047,0],[.05,.005],[.05,.017],[.055,.022],[.071,.047],[.074,.071],[.066,.095],[.062,.109],[.069,.117],[.07,.13],[.062,.131],[.059,.104],[0,.104]],i,`metal`,7113080,null,r?30:18),e([[.066,.103],[.067,.105],[.066,.108]],i,`metal`,B);let a=[],o=[];function s(e,t,n){a.push(...e.toArray(),...t.toArray(),...n.toArray()),o.push(0,0,1,0,0,1)}function c(e,t,n,r){s(e,t,n),s(t,r,n),s(n,t,e),s(n,r,t)}let l=r?12:9,u=r?12:9;for(let e=0;e<l;e++){let t=e*2.4,r=Math.sin(t),i=Math.cos(t),a=.188+n()*.158,o=.24-a*.42,l=.04+n()*.191;function d(e){let t=e*(.068+o*e);return new $(r*t,.105+e*a-l*e*e*e,Math.min(.104,i*t))}let f=new $(i,0,-r);for(let e=0;e<u;e++){let t=e/u,r=d(t),i=d(t+1/u);if(c(r,r.clone().addScaledVector(f,.0019),i,i.clone().addScaledVector(f,.0019)),e<1)continue;let a=.043*Math.sin(Math.PI*(t*.82+.15))+.006;for(let e of[-1,1]){let i=d(t+.059).clone().addScaledVector(f,e*a);i.y+=.004+n()*.018;let o=r.clone().lerp(i,.47),l=o.clone().addScaledVector(d(t+.044).sub(r),.9);o.y+=.004,l.y+=.004,c(r,d(t+.016),o,l),s(o,l,i),s(i,l,o)}}}let d=new rt;d.setAttribute(`position`,new j(a,3)),d.setAttribute(`uv`,new j(o,2)),d.computeVertexNormals(),t(d,`paint`,i,7573836)}var ea=`./nature/`,{sin:U,cos:W,atan2:ta,hypot:na,max:ra,min:ia,PI:G}=Math;function aa(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}async function oa(){let e=[`trunk`,`trunk-n`,`bark`,`moss`,`moss-n`,`rough`,`fern`,`grass`,`spray`,`ridge`],t=new X,[n,r,...i]=await Promise.all([new it().loadAsync(ea+`understory.glb`),new ne().setResponseType(`arraybuffer`).loadAsync(ea+`crown.bin`),...e.map(e=>t.loadAsync(ea+e+`.webp`))]),a={};n.scene.traverse(e=>{e.isMesh&&(a[e.name]=e.geometry)});let o={};return e.forEach((e,t)=>{let n=o[e]=i[t];e!==`rough`&&!e.endsWith(`-n`)&&(n.colorSpace=s),n.flipY=!1,n.anisotropy=2,(e===`bark`||e.startsWith(`trunk`))&&(n.wrapS=n.wrapT=x,e===`bark`&&(n.offset.set(0,.9),n.repeat.set(1.2,.1)))}),{geometry:a,textures:o,centers:new Float32Array(r)}}function sa(e,t=1){let n=new v(1,1,1,t).translate(0,.5,0),r=n.attributes.uv;for(let t=0;t<r.count;t++)r.setXY(t,(e+.01+r.getX(t)*.98)*.25,1-r.getY(t));return n}var ca=`
  float reachTip=1.-uv.y;
  ${t}
  float exposed=smoothstep(.4,2.45,length(radial));
  float sideWet=dot(normalize(radial+vec2(.001)),-axis);
  float water=canopyWet*exposed*(.72+.28*sideWet);
  vec3 leafDir=normalize(vec3(radial.x,.48+roll*.31,radial.y));
  vec3 V=normalize(cameraPosition-mvPosition.xyz);
  float glint=pow(max(0.,dot(leafDir,normalize(V+vec3(-.46,.77,-.48)))),9.);
  sheenMask=water*(.14+.86*glint)*(.21+.79*tip)*skyExposure(root,flow);
  vColor.rgb*=max(.23,1.-.26*dot(radial,vec2(.41,.34)))*(1.-water*.21+water*.61*glint);
`;function la(e,t,n,r){let i=t===`trunk`||t===`crown`||t===`ridge`,a=t===`trunk`,o=t===`blade`?`attribute vec3 stem;`:t===`crown`?`attribute float twigPhase; uniform float canopyWet; varying float sheenMask;`:``,s=i?t===`ridge`?`
  float wave=pressure(root,.31);
  float sway=sin(gale.x*2.36-dot(root,vec2(.375,.116))+instanceMatrix[0].x);
  float lean=gale.y*(.061+.032*wave+.016*sway)*position.y;
  mvPosition.xz+=axis*h*lean;
  mvPosition.y-=h*lean*lean*.56;
  vColor.rgb *= vec3(.9,.91,.92) + vec3(.24,.21,.15) * position.x * dot(normalize(instanceMatrix[0].xz),vec2(-.78,-.56));
`:sn+(t===`crown`?ca:``):function(e){let t=e===`blade`;return`
  vec2 base=${t?`(instanceMatrix*vec4(stem.x,0.,stem.y,1.)).xz`:`root`};
  float reach=${t?`stem.z`:e===`fern`?`smoothstep(0.,.33,position.y)`:`smoothstep(0.,.236,position.y)`};
  vec3 band=meadowGust(base,flow);
  // Project the downwind tip along the local grade. All stems share their
  // packet's response, with a faster flutter particular to each anchor.
  vec3 u=instanceMatrix[0].xyz;
  vec3 v=instanceMatrix[2].xyz;
  vec2 grade=(u.xz*u.y+v.xz*v.y)/dot(u.xz,u.xz);
  mvPosition.xyz=bendStalk(mvPosition.xyz,base,h,grade,reach,band,
    ${e===`fern`?`.51`:`1.`},${t?`1.`:`0.`});
  // Approximate a blade tangent after the bend. The upper-facing side
  // receives diffuse light, while the directional term dies in cloud.
  vec2 offset=mvPosition.xz-base;
  vec3 N=normalize(vec3(-axis.x,0.,-axis.y)+vec3(0.,dot(axis,offset)/max(h,.04),0.));
  float skyFacing=max(0.,N.y);
  float sideLit=max(0.,dot(N,normalize(vec3(-9.,7.,-6.))));
  float backLight=.90+reach*(.26*skyFacing*sunField.w+.26*sideLit*beamAt(base,flow)-.24*band.x*gale.y);
  vColor.rgb*=(.49+.64*smoothstep(.01,.21,h))*backLight;
`}(t);return e.customProgramCacheKey=()=>t,e.onBeforeCompile=e=>{e.uniforms.canopyWet=n.canopyWet,e.uniforms.sunField=n.sunField,t===`crown`&&(e.fragmentShader=`varying float sheenMask;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       outgoingLight+=vec3(.049,.068,.082)*sheenMask*(.56+.44*diffuseColor.a);
       #include <opaque_fragment>
      `)),a&&(e.vertexShader=`varying vec3 barkPosition;
`+e.vertexShader,e.fragmentShader=`varying vec3 barkPosition;uniform float canopyWet;uniform vec4 gale;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       vec3 N=inverseTransformDirection(normal,viewMatrix);
       float face=smoothstep(-.45,.78,dot(N.xz,-gale.zw));
       float groove=sin(dot(barkPosition.xz,vec2(79.,18.))+2.2*barkPosition.y+gale.x*.8);
       float film=canopyWet*face*(.14+.075*groove);
       outgoingLight*=1.-film;
       outgoingLight+=vec3(.023,.032,.042)*film*max(0.,N.y+.36);
       #include <opaque_fragment>
      `)),e.uniforms.gale=n.gale,e.uniforms.flow=n.flow,t===`ridge`&&(e.uniforms.haze=r,e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`#ifdef USE_FOG
 vFogDepth=length(instanceMatrix[3].xz);
 #endif`),e.fragmentShader=`uniform vec4 haze;
`+e.fragmentShader.replace(`#include <fog_fragment>`,``).replace(`#include <tonemapping_fragment>`,`
          #ifdef USE_FOG
            float air=haze.w*vFogDepth;
            float opacityAir=1.-exp(-air*air);
            gl_FragColor.rgb=mix(gl_FragColor.rgb,haze.rgb,opacityAir);
          #endif
          #include <tonemapping_fragment>
        `)),e.vertexShader=`
uniform vec4 gale;  // seconds, wind strength and instantaneous direction
uniform vec2 flow;  // weather timeline's accumulated displacement
`+rn+(i?on:an)+o+`
`+e.vertexShader.replace(`#include <project_vertex>`,`
    vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
    vec2 axis=gale.zw;
    float h=max(0.,position.y*instanceMatrix[1].y);
    vec2 root=instanceMatrix[3].xz;
    vec2 crossAxis=vec2(-axis.y,axis.x);
    float bendSeed=instanceMatrix[0].x;
    ${s}
    ${a?`barkPosition=mvPosition.xyz;`:``}
    vColor.rgb*=mix(1.,skyExposure(root,flow),${i?`.59`:`1.`});
    ${i&&!a?`vColor.rgb*=.52+.48*smoothstep(0.,6.,h);`:``}
    mvPosition=modelViewMatrix*mvPosition;
    gl_Position=projectionMatrix*mvPosition;`)},e}async function ua(e,t,n){let r=t===`high`,i=aa(2962),a=()=>i()*G*2,{geometry:o,textures:s,centers:u}=await oa(),d={canopyWet:{value:0},sunField:{value:new ie},gale:{value:new ie(0,0,1,0)},flow:{value:new _}},f=la(new g({map:s.bark,roughness:.88}),`trunk`,d),p=la(new g({map:s.trunk,normalMap:s[`trunk-n`],roughness:.87}),`trunk`,d),v=new g({map:s.moss,normalMap:s[`moss-n`],roughnessMap:s.rough,roughness:1}),y={value:new _};v.onBeforeCompile=e=>{e.uniforms.film=y,e.uniforms.sunField=d.sunField,e.uniforms.flow=d.flow,e.vertexShader=`varying vec3 stonePoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
     stonePoint=(instanceMatrix*vec4(transformed,1.)).xyz;
     #include <project_vertex>
    `),e.fragmentShader=rn+`uniform vec2 film,flow;varying vec3 stonePoint;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     vec3 V=normalize(cameraPosition-stonePoint);
     float polish=clamp(1.-roughnessFactor,.0,.86);
     float up=smoothstep(-.22,.84,N.y);
     float streak=sin(dot(stonePoint.xz,vec2(38.,23.))+4.*stonePoint.y+film.y*1.5);
     float waterFilm=film.x*(.42+.45*up+.13*streak);
     float skyRefl=smoothstep(-.32,.69,reflect(-V,N).y);
     float sheen=pow(1.-clamp(dot(N,V),0.,1.),3.);
     outgoingLight+=vec3(.127,.172,.206)*waterFilm*(.19+.81*polish)*(.18+.82*skyRefl)
                 *(.33+sheen)*skyExposure(stonePoint.xz,flow);
     #include <opaque_fragment>
    `)};let T=[],x={value:new ie};function S(e,t,n=e){let r=la(new m({map:s[e],alphaTest:t,side:2,vertexColors:e===`spray`}),n,d,x);return T.push(r),r}let ee=S(`spray`,.36,`crown`),X=S(`ridge`,.35),Y=S(`fern`,.34),te=S(`grass`,.21),ne=la(new m({vertexColors:!0,side:2}),`blade`,d);T.push(ne);let re=new Map,b=new l,E=[],ae=[`boulder`,`stone`,`crag`];o.blades=function(){let e=aa(85543),t=[],n=[],r=[],i=[];for(let a=0;a<13;a++){let o=e()*G*2,s=e()*G*2,c=.73*(e()-.5),l=.71*(e()-.5),u=.176+e()*.294,d=.004+.007*e(),f=.038+e()*.134,p=a%5==3?[.21,.175,.091]:[.138,.177,.076],m=.58+e()*.52,h=t.length/3;for(let[e,r]of[[-1,0],[1,0],[-.67,.61],[.67,.61],[0,1]])i.push(c+e*d*W(o),l+e*d*U(o),r),t.push(c+e*d*W(o)+f*r*r*W(s),u*r-.042,l+e*d*U(o)+f*r*r*U(s)),n.push(...p.map(e=>e*m*(.63+.64*r)));r.push(h,h+1,h+2,h+2,h+1,h+3,h+2,h+3,h+4)}let a=new rt;return a.setAttribute(`position`,new j(t,3)),a.setAttribute(`color`,new j(n,3)),a.setAttribute(`stem`,new j(i,3)),a.setIndex(r),a}();let oe={blades:ne,trunk:p,limb:f,stub:f,crown:ee,boulder:v,stone:v,crag:v,fern:Y,bracken:Y,tuft:te,sedge:te};o.crown=function(e){let t=aa(887),n=[],r=[],i=[],a=[],o=[],s=new $,c=new $,l=new $,u=new $;for(let d=0;d<e.length;d+=3){s.fromArray(e,d);let f=na(s.x,s.z),p=ta(s.z,s.x)+(t()-.5)*1.22;c.set(W(p),t()*.87-.44+ra(0,s.y-12)*.48,U(p)).normalize(),l.set(-U(p),0,W(p)).applyAxisAngle(c,t()*G).multiplyScalar(.239+.159*t()),c.multiplyScalar(.63+.53*t());let m=(.32+t()*.38+ia(1,f*.37)*.39)*(.86+.26*U(s.y*4.1+s.z*.72)+.08*W(p*4.2)),h=n.length/3;for(let[e,t]of[[-1,0],[1,0],[-1,1],[1,1]]){u.copy(s).addScaledVector(c,t-.63).addScaledVector(l,e),n.push(...u.toArray()),r.push(+(e>0),1-t),i.push(s.x*4.9+s.z*3.7+s.y*2.93+p);let o=m*(.52+.48*t);a.push(o*.76,o*.66,o*.73)}o.push(h,h+1,h+2,h+1,h+3,h+2)}let d=new rt;return d.setAttribute(`position`,new j(n,3)),d.setAttribute(`uv`,new j(r,2)),d.setAttribute(`twigPhase`,new j(i,1)),d.setAttribute(`color`,new j(a,3)),d.setIndex(o),d}(u);for(let e=0;e<4;e++)o[`ridge`+e]=sa(e,2),oe[`ridge`+e]=X;function O(e,t,r,i,a,o,s,c,l=``){b.position.set(t,r,i),b.scale.set(a,o,a);let u=e.startsWith(`ridge`);if(b.rotation.set(0,s+(u&&W(i*317+t)<0?G:0),0),b.updateMatrix(),u){let e=b.matrix.elements;e[4]=(.042*U(t*23.34+i*1.9)+.017)*o,e[6]=.023*W(t+4.7*i)*o}if(e===`blades`||e===`tuft`||e===`sedge`||e===`fern`||e===`bracken`){let r=b.matrix.elements,a=e===`blades`?.34:.28;for(let e of[0,8]){let o=r[e]*a,s=r[e+2]*a;r[e+1]=(n(t+o,i+s)-n(t-o,i-s))/(2*a)}}let d=e+l;re.has(d)||re.set(d,{key:e,items:[]}),re.get(d).items.push([b.matrix.clone(),c])}let se=[[-7.4,-5.8,1.08],[6.05,-8,.8],[-12.2,-12,1.18],[10.5,-11,1.07],[-5.7,2.3,.92],[6.8,1.3,1.25],[8.3,7.5,.76],[-8.7,8.4,1.11],[-15.4,-16.5,.86],[12.6,-20.4,1.03],[10.2,.6,.81],[-10.1,-1,1.28]],ce=r?12:8;se.slice(0,ce).forEach(([e,t,r])=>{let o=n(e,t)-.085,s=a(),c=r*(.75+i()*.32),l=new D(.83,.85,.83).multiplyScalar(.75+i()*.45);for(let n of[`trunk`,`limb`,`stub`,`crown`])O(n,e,o,t,c,r,s,l,e<0?` left`:` right`);E.push([e,t,2*r,2*r,.68],[e+.85,t+1.2,5*r,4*r,.51])});let ue=se.slice(0,ce).map(([e,t])=>[e,t]),de=(e,t)=>t<0&&Math.abs(e)<-t*(e<0?.85:.62)+.6+U(t*.23)*1.2;function et(e,t,r){let a=n(e,t);if(a<-5.8||de(e,t)||ue.some(([n,i])=>(e-n)**2+(t-i)**2<r*r*.065))return;ue.push([e,t]);let o=(.59+i()*.42)*(.95+U(t*.25)*.13),s=.89+.16*W(e*.78+U(t*.53)),c=.1*U(e*3.77+t*1.66),l=new D((.83+c)*o,.8*o,(.89-c)*o).multiplyScalar(s),u=ta(-e,-t),d=r*(.29+i()*.23);O(`ridge`+Math.floor(i()*4),e,a-r*.067,t,d,r,u,l),na(e,t)<68&&E.push([e+.9,t+.62,d*1.06,d*.99,.81],[e,t,1.34,1.57,.61])}for(let e=0;e<1190;e++){let e=18+i()**1.24*91,t=a();et(e*W(t),e*U(t),(7+i()*14)*(1+.18*W(t*7)))}for(let e=0;e<63;e++){let e=10+i()*18,t=a(),n=e*W(t),r=e*U(t);r<=7.8&&r>=-3.2&&Math.abs(n)<5.7||et(n,r,1.35+i()*6.6)}let k=aa(1791);for(let[e,t,r,i,a,o]of[[-1,74,102,.53,.34,245],[1,53,91,.45,.29,155],[-1,34,54,.63,.28,64]])for(let s=0;s<o;s++){let o=t+k()*(r-t),s=k(),c=e*o*(i+s*a+.039*U(o*.47)),l=-o,u=n(c,l);if(u<-5.68||k()<.14+.16*U(.45*c+.33*l))continue;let d=(.92+4.6*k())*(.57+.67*s)*(o<54?.77:1)*(1.09+.19*W(o*.47+c*.24)),f=.54+.36*k();O(`ridge`+Math.floor(k()*4),c,u-d*.076-.055,l,d*(.32+.21*k()),d,ta(-c,-l),new D(.74*f,.82*f,.89*f)),o<64&&E.push([c,l,d*.58,d*.61,.72])}let q=aa(9901);for(let[e,t]of ue){if(na(e,t)>55||q()<.23)continue;let r=.57+q()*.91,i=2+q()*5;for(let a=0;a<i;a++){let i=q()*2*G,a=.6+q()*3.4,o=e+W(i)*a,s=t+U(i)*a;if(Math.abs(o)<5&&s>-5&&s<7.5||n(o,s)<-5.8)continue;let c=r*(.28+q()*.8),l=.78+q()*.69,u=c*(.48+.59*q());O(`ridge`+Math.floor(q()*4),o,n(o,s)-c*.145-.055,s,u,c,ta(-o,-s),new D(.78*l,.86*l,.84*l)),E.push([o,s,u*1.15,u*1.07,.74])}}for(let e=0;e<295;e++){let e=q()>.5?-1:1,t=28+q()*49,r=(.41+.24*q()+.08*(e<0)+.05*W(.31*t))*e*t,i=n(r,-t);if(i<-5.84)continue;let a=(.44+q()**2*1.23)*(.83+.24*U(r*.66-t*.39)),o=.75+.72*q();O(`ridge`+Math.floor(q()*4),r,i-.06-.104*a,-t,a*(.39+q()*.38),a,ta(-r,t),new D(.79*o,.83*o,.83*o)),E.push([r,-t,a*.76,a*.8,.73])}let nt=[[-4.8,-9.24,1.26],[-2.9,-6.2,.32],[4.97,-7.71,1.14],[5.4,-4.3,.59],[-5.6,.18,.79],[7.9,.15,1.03],[-8,-9,1.06],[7.7,-10.7,.74],[2.54,-9.8,.68],[-4.6,-16,.57]];for(let e=0;e<12;e++){let e=a(),t=10+i()*25,n=U(e)*t,r=W(e)*t;(!de(n,r)||i()<.28)&&nt.push([n,r,.29+i()*1.54])}let it=[];nt.forEach(([e,t,r],o)=>{for(let s=0;s<(o<10?3:1);s++){let c=s===0?r:r*(.15+.32*i()),l=a(),u=e+(s?r*W(l)*1.22:0),d=t+(s?r*U(l)*1.22:0),f=ae[s?1:o%3],p=.59+.43*i();O(f,u,n(u,d)-c*.09,d,c,c*(.8+.45*i()),a(),new D(p,p,p),o<10?` near`:` far`),E.push([u,d,c*1.75,c*1.88,.79])}o<10&&it.push([e,t])});for(let e=0;e<28;e++){let e=a(),t=4.8+i()*11;it.push([W(e)*t,U(e)*t])}let st=(e,t)=>Math.abs(e)<4.22&&t>-2.91&&t<7.3;for(let[e,t]of it)if(!(de(e,t)&&i()<.86))for(let r=0;r<4;r++){let o=e+i()*2-1,s=t+i()*2-1;if(st(o,s))continue;let c=.76+i()*.98,l=.8+.45*i();O(r===0?`fern`:`bracken`,o,n(o,s)-.024,s,c,c,a(),new D(l,l,.79*l)),E.push([o,s,c*.4,c*.4,.5])}for(let e=0;e<(r?275:148);e++){let t=(i()-.5)*15,r=-2.5-i()*6.5;if(st(t,r))continue;let o=.58+i()*.92,s=.76+i()*.76;O(e%2?`sedge`:`tuft`,t,n(t,r)-.039,r,o,o*.86,a(),new D(.65*s,.73*s,.58*s),t<0?` left`:` right`),E.push([t,r,o*.27,o*.27,.53])}for(let e=0;e<(r?3250:1750);e++){let e=3.04+i()**1.36*27,t=(i()-.5)*(i()<.76?2.33:G*2),r=U(t)*e,o=-W(t)*e;if(st(r,o))continue;let s=n(r,o),c=.53+.22*W(.67*r+U(o))+.24*U(o*.61-r*.4),l=(.63+i()*.96)*(.59+c*.91),u=(.58+i()*.56+.23*W(o*.45))*(de(r,o)?1.23:.68);O(`blades`,r,s-.031,o,1.24+.048*e,l,a(),new D(1.23*u,1.26*u,1.17*u)),E.push([r,o,.39,.37,.25])}let ct=aa(13719);for(let e=0;e<(r?790:525);e++){let e=8.3+14.7*ct()**1.32,t=(2*ct()-1)*e*.77,r=-e,i=n(t,r),a=.75+.21*W(.71*t+.37*r)+.15*U(r*.72-.45*t),o=(1.136+.825*ct())*(.74+.46*a),s=(.83+.48*ct())*(.8+.24*a);O(`blades`,t,i-.042,r,1.27+.064*e,o,ct()*2*G,new D(1.44*s,1.32*s,1.11*s)),E.push([t,r,.55,.53,.23])}for(let[t,{key:n,items:r}]of re){let i=new ot(o[n],oe[n],r.length);i.name=t,r.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),i.computeBoundingSphere(),i.boundingSphere.radius+=n.startsWith(`ridge`)||[`trunk`,`limb`,`crown`,`stub`].includes(n)?3.75:.96,e.add(i)}return{shadeMask:function(e,t){let n=t?1536:1024,r=new Uint8Array(n*n).fill(255),i=n/128;for(let[t,a,o,s,c]of e){let e=i*(t+64)-.5,l=i*(a+64)-.5,u=i*o,d=i*s,f=ra(0,Math.floor(e-u)),p=ia(n-1,Math.ceil(e+u)),m=ra(0,Math.floor(l-d)),h=ia(n-1,Math.ceil(l+d));for(let t=m;t<=h;t++)for(let a=f;a<=p;a++){let o=1-((a-e)/u)**2-((t-l)/d)**2;if(o<=0)continue;let s=t*n+a,f=ia(1,a/(i*7),t/(i*7),(n-a-1)/(i*7),(n-t-1)/(i*7));r[s]=Math.round(31+(r[s]-31)*(1-o*o*c*f))}}let a=new tt(r,n,n,c);return a.wrapS=a.wrapT=at,a.magFilter=h,a.minFilter=le,a.generateMipmaps=!0,a.needsUpdate=!0,a}(E,r),update(t){let n=e.fog.color;x.value.set(n.r,n.g,n.b,e.fog.density),d.sunField.value.set(t.sky.edge,t.sky.optical,t.sky.aperture,t.sky.diffuse),d.canopyWet.value=Math.sqrt(t.wet),d.gale.value.set(t.time,t.wind,t.dirX,t.dirZ),d.flow.value.set(t.flowX,t.flowZ);let r=(.88-.49*t.storm)*(1-.19*t.wet)+t.flash*.38;for(let e of T)e.color.setRGB(r*(1-.13*t.storm),r,r*(1+.15*t.storm));y.value.set(t.wet,t.time),v.roughness=.99-t.wet*.54,v.color.setScalar(1-t.wet*.36),p.roughness=.87-t.wet*.33,p.color.setScalar(1-.32*t.wet),f.color.copy(p.color)}}}function da(e,t){let n=Math.hypot(e,t);return-.55+(R(3,20,n)*(.39*Math.sin(.19*e+.07*t)+.31*Math.sin(.18*t-.07*e))+R(3,7,n)*(.052*Math.sin(.67*t+.92*e)+.03*Math.cos(1.17*t-1.52*e)))-Math.max(-t-3,0)*.118+R(5,70,Math.abs(e))*(4+.032*Math.abs(e))+R(5,80,t)*11+R(12,75,Math.abs(e))*(2.8*Math.sin(.086*t+.05*e)+1.2*Math.cos(.21*e))}var r=`
${rn}
${n}
varying vec3 pos;
uniform sampler2D field;
uniform float t, front, storm, rain, wet, veil, wind, flash, fogDensity;
uniform vec3 fogTint;
uniform vec2 flow, strike, windDir;
float sat(float a){return clamp(a,0.,1.);}
float sq(float x){return x*x;}
`,to=`
uniform sampler2D cirrus, ridge, foothills, arcus, ceiling;
const float PI=3.14159265;
// A distant, world-locked sky. Directions come from the individual eye.
// The projected field rolls over the lower leading edge of the storm.
vec3 forestTint(vec4 woods,float toDay){
 float timber=woods.r;
 vec3 pines=vec3(.027,.046,.038)*(.22+timber*1.86)*(.97-.57*storm);
 pines+=vec3(.069,.101,.126)*woods.g*(.96-.52*storm);
 pines+=vec3(.34,.281,.22)*pow(woods.g,4.)*.28*toDay;
 vec3 rock=mix(vec3(.048,.069,.041),vec3(.119,.111,.097),
               smoothstep(.52,.95,woods.b));
 rock*=.16+timber*1.76;
 rock*=mix(vec3(1.02,.95,.88),vec3(.31,.42,.51),storm);
 rock+=vec3(.057,.089,.113)*woods.g*(1.-.48*storm);
 return mix(pines,rock,smoothstep(.12,.52,woods.b));
}
// The lower row of the lossless coast texture stores the first occupied
// texel in each column. Its elevation is also the local reflection axis.
vec2 shoreProfile(float u){
 vec4 edge=textureLod(foothills,vec2(clamp(u,.001,.999),.5/512.),0.);
 return vec2(.055*edge.a-.325*edge.r*(255./512.),edge.g);
}
float daySide(vec2 dir){
 vec2 delta=dir-vec2(-.44,-.90);
 return exp(-2.6*dot(delta,delta));
}
// Shared over water and land. Low tendrils of mist precede the rain shaft.
vec3 veilColor(vec3 color,vec2 side,float el,float depth,float glow){
 float curtain=texture2D(field,vec2(side.x*1.86+side.y*.45-.0021*flow.x+el*.26,el*.62+.007*t)).g;
 float mass=texture2D(field,vec2(side.x*.58+side.y*.2-.0011*t,el*.68)).r;
 float ribbons=texture2D(field,vec2(side.x*1.82-.0025*t,el*6.5+.21*mass)).g;
 ribbons+=.52*(texture2D(field,vec2(side.x*5.64-.007*t,el*10.+.81*mass)).r-.5);
 float mist=smoothstep(.48,.86,ribbons*.65+mass*.55)*exp(-sq((el-.061-.11*(mass-.5))/.043));
 color=mix(color,vec3(.59,.63,.66)*(.85-.46*storm),mist*(.079+.098*depth));
 float streak=sat(.163+mass*.57+(curtain-.5)*.41+(ribbons-.45)*.12);
 float tendril=texture2D(field,vec2(4.3*side.x+el*.95-.005*flow.x,1.3*el+.018*t)).g;
 streak+=.17*(tendril-.5);
 float sheet=smoothstep(.05,.89,veil+.12*mass-.32*abs(side.x+.26))*(1.-smoothstep(.095,.33,el));
 vec3 haze=mix(vec3(.214,.263,.305),fogTint,.51+.49*rain)*(1.+glow);
 // Airlight accumulates along the visible path. Distant foothills fade
 // first. The near shore stays legible and its reflection shares the haze.
 float foot=exp(-sq((el-.028)/.085));
 float depthKm=.13+.82*depth*depth;
 float localRain=rainAt(t,side*(160.+depth*depth*618.));
 float fall=localRain*(1.-smoothstep(.07,.22,el));
 float fogPath=(.17*storm+1.39*sheet+1.93*fall+1.13*rain)*depthKm*(.58+.9*foot);
 fogPath*=.65+.74*streak;
 vec3 scatter=haze*(.39+.46*streak+.08*foot-.076*fall);
 return mix(color,scatter,1.-exp(-fogPath));
}
vec3 landscape(vec3 ray, float water){
 float az=atan(ray.x,-ray.z);
 float el=asin(clamp(ray.y,-1.,1.));
 vec2 side=normalize(ray.xz+vec2(.00001));
 float toDay=daySide(side);
 vec2 drift=flow*.00057;
 vec2 f=ray.xz/(.34+max(0.,ray.y))*.24-drift;
 vec2 n=texture2D(field,f).rg-.5;
 vec2 n2=texture2D(field,2.05*f+n*.072-drift*.63).gr-.5;
 vec2 n3=texture2D(field,f*5.3+.15*n2-drift*1.35).rg-.5;
 float eddy=n.x+.55*n2.x+.33*n.y+.25*n3.x+.13*n3.y;
 
 float mass=texture2D(field,vec2(side.x*.58+side.y*.2-.00094*t,el*.68)).r;
 float lobe=dot(side,vec2(-.25,-.968));
 vec3 b=normalize(ray-vec3(drift.x*.8,0.,drift.y*.8)*max(ray.y,.04));
 vec2 uv=vec2(atan(b.x,-b.z)/(2.*PI)+.515,clamp(asin(max(0.,b.y))*1.16+.024,0.,1.));
 vec3 base=texture2D(cirrus,uv).rgb;
 float lum=dot(base,vec3(.31,.59,.10));
 vec3 top=mix(vec3(.49,.63,.81),vec3(1.29,1.18,1.04),toDay*.79);
 vec3 skyCol=top*pow(max(.15,lum),3.45)*2.02;
 skyCol=mix(skyCol,vec3(1.17,1.26,1.35)+toDay*vec3(.95,.50,.17),.29*exp(-7.*max(el,0.)));
 float gap=exp(-sq((el-.066)/.14))*(1.-veil)*(.49+.51*sunField.z);
 skyCol*=1.-storm*.65;
 skyCol+=vec3(1.02,.73,.49)*gap*toDay*.52;
 // Composite the rolling leading edge over the drifting high cloud.
 // arcus holds premultiplied light, coverage and distance through the bank.
 // The bottom edge descends as the bank grows in angular thickness.
 // Its crown can still roll up and out of sight above the awning.
 float closing=smoothstep(.28,.999,front);
 float rise=.188-.048*front-.041*closing-.058*(1.-lobe)
             +.012*sin(side.x*4.+front*2.1);
 float thickness=.065+.217*front;
 vec2 cloudUV=vec2(.5+(az+.11)*(.72-.415*front)-.0006*flow.x,
                   .43+(el-rise-.041*eddy)/(2.8*thickness));
 cloudUV+=.027*vec2(n2.x+n.x,n3.x+.41*n2.y);
 vec3 cloud=texture2D(arcus,cloudUV).rgb;
 float cover=smoothstep(.075,.46,front)*(1.-smoothstep(.81,.997,front));
 cover*=1.-smoothstep(.34,.499,abs(cloudUV.x-.5));
 // A second, partially occluded roll closes holes in the leading front.
 vec3 wake=texture2D(arcus,vec2(.84-.69*cloudUV.x+.0004*t,
                        cloudUV.y*.85+.063+.023*n.y)).rgb;
 float fold=(1.-cloud.g)*.83;
 cloud+=vec3(.7*wake.r,wake.g,.8*wake.b)*fold;
 float volume=cloud.g*cover;
 float light=sat(cloud.r/max(.05,cloud.g));
 float crown=smoothstep(.08,.29,el+.043*eddy);
 vec3 highCloud=vec3(.16,.211,.27)*max(.17,.13+lum+.67*eddy+.4*n3.x);
 skyCol=mix(skyCol,highCloud,crown*sat(.11+.85*storm));
 skyCol*=max(.26,1.+.34*n3.y+.33*eddy-.54*storm);
 skyCol+=vec3(.15,.115,.07)*toDay*gap*gap;
 // The underside is advected on a horizontal cloud deck, independent
 // of the cylindrical leading roll. Its optical depth survives overhead.
 vec2 bankUV=ray.xz*(.167/(.136+max(.0,ray.y)))-flow*.00163;
 vec3 cloudBase=texture2D(ceiling,bankUV+.049*n2+.015*n3).rgb;
 vec3 cell=texture2D(ceiling,mat2(.8,.6,-.6,.8)*bankUV*1.88+.052*n-.00043*flow).rgb;
 float baseHeight=cloudBase.b+.32*(cell.b-.5);
 float underside=smoothstep(.13,.36,front)*( .78+.22*smoothstep(.18,.91,lobe));
 // The cloud floor advances past the seat and descends into the valley.
 float edge=rise-thickness*(.08+.39*baseHeight)-.059*smoothstep(.66,1.,front);
 float fill=smoothstep(edge-.015,edge+.096,el+.025*eddy);
 // Slant optical path is longer for grazing rays but bounded at the lip.
 float slant=1.+.81*(1.-smoothstep(.02,.36,el));
 float path=underside*fill*(1.59+2.34*cloudBase.g+1.67*cell.g)*slant;
 float extinction=1.-exp(-path);
 float scatter=cloudBase.r+.39*(cell.r-.21)+.13*n3.x;
 float selfShadow=smoothstep(.06,.84,baseHeight)*(.46+.52*cell.g);
 vec3 cloudLight=mix(vec3(.018,.028,.043),vec3(.246,.298,.356),
       sat(.029+1.32*scatter+.25*eddy-.19*selfShadow));
 cloudLight+=vec3(.067,.046,.026)*toDay*scatter*(1.-veil);
 cloudLight*=1.27-.56*storm;
 skyCol=mix(skyCol,cloudLight,extinction);
 // Premultiplied coverage determines optical mass, including the top of the
 // roll. Within the body transition into the underside, not back to the sky.
 float core=volume*slant*(2.86+3.55*cloud.b);
 float opacity=1.-exp(-core);
 float compound=smoothstep(.46,.73,cloudUV.y+.06*n2.x-.08*cell.b);
 vec3 billow=mix(vec3(.027,.037,.052),vec3(.214,.265,.334),light*light);
 billow+=vec3(.081,.073,.055)*toDay*pow(light,4.);
 billow*=max(.43,1.01+.39*eddy+.23*n3.x+.18*cloud.b-.43*storm);
 // Secondary roll casts a moving shadow on the lower shelf.
 float occlusion=selfShadow*.74+wake.b*.57+cloud.b*.37;
 billow*=exp(-occlusion*(.32+.46*smoothstep(.36,.69,cloudUV.y)));
 billow+=vec3(.062,.068,.076)*sq(light)*sat(1.28-occlusion)*(.64+.4*toDay);
 skyCol=mix(skyCol,mix(billow,cloudLight,compound),opacity);
 float undercut=cover*smoothstep(.06,.42,cloudUV.y)*(1.-smoothstep(.38,.57,cloudUV.y));
 skyCol=mix(skyCol,highCloud*.52,undercut*.78*(1.-opacity));
 skyCol*=1.-.29*undercut;
 float scud=smoothstep(.24,.7,lum+n.y*.34+eddy*.22);
 vec3 stormBase=mix(vec3(.028,.045,.063)*(.42+scud+mass*.27),cloudLight,.76*fill);
 skyCol=mix(skyCol,stormBase,veil*.79);
 float glow=flash*exp(-5.8*dot(side-strike,side-strike)-9.*sq(el-.18))*(.73+.42*scatter+.28*cloud.r);
 skyCol+=vec3(.44,.55,.68)*glow;
 // Colour is graded in linear light before the common ACES display transform.
 float u=az/PI+.346;
 float v=(344.-(el+.014-.022*water)*698.)/360.;
 vec2 mountainUV=vec2(u,1.-clamp(v,.002,.968));
 vec4 mountains=water>.5?textureLod(ridge,mountainUV,4.7):texture2D(ridge,mountainUV,.25);
 float heightFade=smoothstep(-.03,.14,el);
 float lumHill=dot(mountains.rgb,vec3(.29,.59,.12));
 float distanceFog=.049+.33*exp(-sq((side.x+.17)*3.64))+.12*heightFade;
 vec3 hill=mix(mountains.rgb,vec3(lumHill)*vec3(.71,.85,.91),.38);
 hill*=vec3(.93,.985,1.03)*(.95-.68*storm);
 hill+=vec3(.23,.14,.052)*heightFade*lumHill*(1.-smoothstep(.08,.43,storm));
 hill+=vec3(.038,.061,.082)*(.77+.23*heightFade);
 hill=mix(hill,skyCol*.57,clamp(distanceFog*(.59+.23*storm),0.,.67));
 // The snowy ridge and the forest silhouettes have different ranges.
 // Integrate the fraction of the low cloud lying in front of each layer.
 // Preserve the unoccluded scattering colour on both sides of a contour.
 float frontDepth=front+.057*eddy+.078*(cloud.b-.39)+.04*n3.x;
 float lower=rise-thickness*(.218+.28*baseHeight)-.023*closing;
 float scuds=smoothstep(lower-.018,lower+.055,el+.039*eddy+.017*n3.y);
 float bodyCover=1.-exp(-core-path);
 float wrap=scuds*smoothstep(.17,.62,front)*(.58+.37*cell.g);
 vec3 fringe=mix(cloudLight,billow,.41)*(.86+.19*mass);
 // Fragmented low stratus shears off the underside. Its optical depth
 // persists below the main shelf as it passes the lower snowfield.
 float lip=texture2D(ceiling,bankUV*1.33+vec2(.47,.13)+.074*n3).g;
 float skirt=smoothstep(.27,.75,frontDepth)*smoothstep(.012,.087,
      el+.037*eddy+.036*(lip-.46)+.015*n3.x+.028*closing);
 float gauze=skirt*(.62+1.53*lip+.93*baseHeight);
 float fringeCover=1.-exp(-gauze);
 skyCol=mix(skyCol,fringe*(.73+.53*lip),fringeCover*(1.-bodyCover));
 skyCol=mix(skyCol,fringe,.58*wrap*(1.-bodyCover));
 float column=core+path+gauze+.9*wrap;
 float baseFade=smoothstep(.001,.044,el+.009*n.x);
 float bank=1.-exp(-column*baseFade);
 float wisp=exp(-sq((el-.121-.066*mass-.026*eddy)/.028));
 float penetration=smoothstep(.145,.392,frontDepth);
 float obscured=1.-exp(-column*penetration*baseFade);
 hill=mix(hill,skyCol,1.-(1.-.14*wisp)*(1.-obscured));
 float alpha=mix(smoothstep(.015,.996,mountains.a),mountains.a,water)*(1.-smoothstep(.376,.421,el));
 vec3 landscape=mix(skyCol,hill,alpha);
 vec2 coastUV=vec2(az/2.6+.5,(el+.055)*3.076923);
 if(water>.5){
   vec2 profile=shoreProfile(coastUV.x);
   float shore=profile.x*smoothstep(0.,.69,profile.y);
   coastUV.y=(.055-shore+max(.0012,el-shore))*3.076923;
 }
 coastUV=clamp(coastUV,vec2(.001,.026),vec2(.999));
 vec4 woods=water>.5?textureLod(foothills,coastUV,1.85):texture2D(foothills,coastUV);
 vec3 pines=forestTint(woods,toDay);
 pines*=1.+smoothstep(-.006,.018,el)*(-.19+.29*mass+.38*eddy*toDay);
 pines+=vec3(.123,.128,.13)*pow(woods.g,3.)*exp(-sq((el-.037-.022*n.x)/.012))*(.63-.59*storm);
 // The far wooded crest disappears before the intermediate slope.
 // At the same azimuth, the nearer headland stays below the scud.
 float arrival=.344+.94*(.89-woods.g);
 float inFront=smoothstep(arrival-.088,arrival+.15,frontDepth);
 pines=mix(pines,skyCol,inFront*bank);
 landscape=mix(landscape,pines,smoothstep(.21,.75,woods.a)*sat(1.-(abs(az)-1.14)*9.));
 return veilColor(landscape,side,el,mix(1.,woods.g,woods.a),glow);
}
`,no=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,ro=r+to+`
void main(){
 gl_FragColor=vec4(landscape(normalize(pos),0.),1.);
`+no,io=r+to+e+`
void main(){
 vec2 p=pos.xz;
 float shower=rainAt(t,p);
 float film=rainAt(t-2.6,p);
 vec2 adv=flow*.38;
 vec2 s=texture2D(field,p*.004-adv*.008).rg;
 // Retain a wake of the same wind packet after the grass has relaxed.
 vec3 packet=meadowGust(p,flow-windDir*(.58+.36*wind));
 vec3 wakeBand=meadowGust(p,flow-windDir*1.83);
 float stress=wind*(.54+.60*packet.x+.26*wakeBand.x);
 float rough=.21+.43*stress+.21*shower;
 float d=length(p);
 // Short capillary waves use the analytic pixel footprint to avoid
 // undersampling at grazing angles. Long waves keep moving in the distance.
 float footprint=clamp(length(fwidth(p)),.14,30.);
 float lod=clamp(log2(footprint)+2.,.45,6.2);
 vec2 moving=adv*vec2(.017,.023);
 vec2 ripple=textureLod(field,p*vec2(.016,.023)-moving,lod).bg-.5;
 ripple+=.48*(textureLod(field,p*.041+moving*1.3,lod+.5).gb-.5);
 vec2 fine=textureLod(field,p*.046-adv*.032,lod+.45).bg-.5;
 // Wind and rainfall produce capillary waves on overlapping scales.
 // Filter out ripples narrower than a pixel on the distant water.
 float drops=textureLod(field,p*vec2(.072,.039)+vec2(0.,.017*t),lod+.2).b-.5;
 fine.y+=drops*(.48*shower+.47*film);
 float current=smoothstep(.04,.91,s.x+wind*.24);
 vec2 wave=(ripple*.55+fine*(.17+.19*shower))*(.37+.44*current);
 wave*=rough*(.59-.41*smoothstep(52.,245.,d));
 // Moving wind lanes, stretched crests and irregular lee-side troughs.
 vec2 axis=normalize(windDir+.19*(texture2D(field,p*.001-flow*.0006).rg-.5));
 vec2 across=vec2(-axis.y,axis.x);
 vec2 along=vec2(dot(p,axis),dot(p,across));
 vec2 curl=textureLod(field,along*vec2(.042,.012)-vec2(.057,.003)*flow.x,lod+.24).bg-.5;
 float fetch=smoothstep(.12,.88,current*.29+.77*s.x+.24*curl.y);
 float chop=stress*(.31+.69*fetch)*(1.-smoothstep(110.,380.,d));
 wave+=chop*(windDir*curl.x*.234+across*curl.y*.086);
 vec3 v=normalize(pos-cameraPosition);
 vec3 r=reflect(v,normalize(vec3(wave.x,1.,wave.y)));
 r.y=abs(r.y);
 vec3 reflection=landscape(r,1.);
 reflection/=1.+reflection*1.28;
 vec3 body=mix(vec3(.021,.064,.067),fogTint,.078+shower*.21);
 float fresnel=pow(1.-max(0.,-v.y),3.);
 float blur=.061+.21*wind+.14*smoothstep(80.,275.,d)+.21*film;
 vec3 diffuse=mix(vec3(.185,.259,.284),fogTint,.31+.69*shower);
 reflection=mix(reflection,diffuse,blur);
 vec3 col=mix(body,reflection,.22+.55*fresnel);
 col+=vec3(.16,.17,.17)*max(0.,.49-current)*(.21+.41*fresnel)*(1.-storm);
 col+=vec3(.028,.036,.041)*shower*(fine.y+.5);
 float az=atan(v.x,-v.z);
 float el=asin(v.y);
 float coastU=clamp(az/2.6+.5,.001,.999);
 vec4 coast=texture2D(foothills,vec2(coastU,(max(el,-.047)+.055)*3.076923),-.5);
 float a=coast.a*smoothstep(-.047,-.044,el)*sat(1.-(abs(az)-1.14)*9.);
 // Grazing highlights and the moving dark patches under gusts.
 float catspaw=smoothstep(.29,.78,.66*s.y+.34*packet.x+.16*ripple.x);
 col*=mix(.83,1.12,catspaw)*(1.-.29*storm-.1*chop);
 float crest=smoothstep(.18,.365,curl.x+.18*ripple.x+.16*(s.x-.55));
 col+=vec3(.26,.286,.306)*chop*chop*crest*(.55+.6*fine.x);
 col+=vec3(.29,.255,.202)*daySide(normalize(v.xz))*(.08+max(0.,-ripple.x))*
    (1.-smoothstep(.12,.81,storm))*(.35+.65*catspaw);
 col+=vec3(.24,.27,.29)*max(0.,wave.y)*(.8+wind*.4);
 col*=.39+.61*skyExposure(p,flow);
 // Keep the leading edge of downpours visible across the lake.
 float curtain=texture2D(field,vec2(az*2.09-.0021*flow.x+.38/d,.14+t*.007)).g;
 float squall=shower*smoothstep(0.,1.,curtain+.27)*smoothstep(32.,138.,d);
 // Darkened rain footprints follow the leading edge, then break up into
 // a cold, finely rippled surface. Thin spray is brightest in the gusts.
 float spray=shower*(.7+.45*packet.x);
 col*=1.-.37*shower+.09*film;
 col+=vec3(.058,.084,.105)*spray*(.32+.67*smoothstep(.01,.26,drops+.21*fine.y));
 col=mix(col,fogTint*(.42+.29*curtain),.43*shower*(1.-smoothstep(150.,360.,d)));

 col=mix(col,fogTint*.66,smoothstep(110.,690.,d)*(.05+.22*shower)+.36*squall);

 vec2 side=normalize(v.xz);
 // Broken ripples directly below each headland. Hold the mirror to the
 // surveyed shore at contact and let the waves take over farther out.
 vec2 profile=shoreProfile(coastU);
 float line=profile.x;
 float down=max(0.,-el-line);
 float delta=down*(1.+wave.y*23.)+(s.x-.5)*min(.008,down*1.2);
 vec2 mirrorUV=vec2(coastU+wave.x*min(.097,down*7.),
                      (.056-line+max(.0,delta))*3.076923);
 vec4 mirror=textureLod(foothills,mirrorUV,1.15+wind*.96);
 vec3 bounce=forestTint(mirror,daySide(side));
 bounce=mix(bounce,fogTint*.65,1.-exp(-(.15+mirror.g)*(.87*veil+1.63*shower)));
 float shoreWeight=mirror.a*smoothstep(.004,.011,line)*(1.-smoothstep(.003,.029,down));
 shoreWeight*=sat(1.-(abs(az)-1.14)*9.)*smoothstep(.0,.54,profile.y)*smoothstep(-.001,.0001,-el-line);
 col=mix(col,bounce*vec3(.75,.85,.93),shoreWeight*(.67-.22*wind-.26*shower));
 col*=1.-.36*(1.-.78*veil)*shoreWeight*(1.-smoothstep(.0,.0038,down));
 float airColumn=smoothstep(140.,520.,d)*(.62*veil+.36*shower);
 col=mix(col,fogTint*(.63+.17*curtain),airColumn);
 vec3 forest=forestTint(coast,daySide(side));
 float glow=flash*exp(-5.8*dot(side-strike,side-strike)-9.*sq(el-.18));
 col=mix(col,veilColor(forest,side,el,coast.g,glow),a);
 gl_FragColor=vec4(col,1.);
`+no,ao=r+`
uniform sampler2D meadow,soil,shadeMask;
${e}
void main(){
 vec2 p=pos.xz;
 float d=length(p);
 vec2 mask=texture2D(field,p*.016).rg;
 float tuft=texture2D(field,p*.065).r;
 vec3 grass=texture2D(meadow,p*.047+mask*.041).rgb;
 vec3 forest=texture2D(soil,p*.26).rgb;
 vec3 drab=vec3(.51,.76,.49)*(.61+mask.g*.68);
 float green=smoothstep(.17,.48,mask.x*.67+tuft*.33)*smoothstep(3.,6.4,d);
 grass=mix(grass,grass.g*drab,.72)*vec3(.84,1.04,.86);
 float shore=smoothstep(-5.93,-5.29,pos.y+.38*(tuft-.5)+.27*(mask.y-.5));
 vec3 gravel=mix(forest,vec3(.098,.09,.081)*(.5+tuft),.61);
 vec3 col=mix(gravel,mix(forest,grass,green),shore);
 col*=.42+.58*smoothstep(-6.,-5.77,pos.y);
 // The same travelling band of wind in the rough meadow and on the lake.
 float ripple=texture2D(field,p*.046-flow*.009).g;
 float seedHeads=smoothstep(.37,.82,texture2D(field,p*.113).b);
 col*=1.+green*shore*(.27*(seedHeads-.45)+wind*.42*(ripple-.5));
 float sun=smoothstep(.24,.73,texture2D(field,p*.008-flow*.0012).r);
 float gradient=smoothstep(2.2,6.,max(abs(p.x)*.74,abs(p.y)));
 col*=mix(.24,.95,gradient)*(.48+.58*sun+.42*tuft);
 col*=mix(vec3(1.26,1.19,1.08),vec3(.43,.53,.6),storm);
 vec3 band=meadowGust(p,flow);
 col*=skyExposure(p,flow)*(1.+green*shore*wind*(.12*band.z-.30*band.x+.13*band.y));
 col*=texture2D(shadeMask,p/128.+.5).r;
 // The sloped meadow drains into the lake. Soil absorbs rain in patches,
 // without the regularly tiled drop rings used on the original ground.
 float absorb=mix(.54,.325,green)*(.85+.29*mask.g);
 float age=rainAge(t,p);
 float localWet=sqrt(rainScale)*(.17*smoothstep(1.,25.,age)+.83*smoothstep(16.,78.,age));
 col*=1.-localWet*absorb;
 col=mix(col,fogTint,1.-exp(-sq(d*fogDensity)));
 gl_FragColor=vec4(col*(1.+flash*.26),1.);
`+no;async function oo(e,t){let n=new X,r={};for(let e of[`t`,`front`,`storm`,`wind`,`rain`,`wet`,`veil`,`flash`,`strike`,`flow`,`fogTint`,`fogDensity`])r[e]={value:0};r.rainScale={value:1},r.sunField={value:new ie},r.flow.value=new _,r.strike.value=new _,r.windDir={value:new _},r.fogTint.value=e.fog.color,await Promise.all([`ceiling`,`shelf`,`cirrus`,`foothills`,`ridge`,`field`,`meadow`,`soil`].map(async e=>{let i=await n.loadAsync(`./sky/`+e+`.webp`);(e===`meadow`||e===`soil`||e===`ridge`)&&(i.colorSpace=s),i.wrapS=e===`ridge`?o:x,e!==`foothills`&&e!==`cirrus`&&e!==`ridge`&&(i.wrapT=x),(e===`meadow`||e===`soil`)&&(i.anisotropy=t===`high`?8:4),e===`shelf`&&(i.wrapS=i.wrapT=at),r[e===`shelf`?`arcus`:e]={value:i}}));function i(t,n,i=!1,a=`
varying vec3 pos;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`){let o=new p(t,new q({uniforms:r,vertexShader:a,fragmentShader:n,side:+!!i,depthWrite:!i}));return e.add(o),o}let a=i(new re(2,2,2),ro,!0,`
varying vec3 pos;
void main(){
 pos=position;
 vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*pos,1.);
 gl_Position=vec4(clip.xy,clip.w*.99999,clip.w);
}
`);a.name=`StormSky`,a.renderOrder=5,a.frustumCulled=!1;let c=i(function(){let e=new ee(0,1,64,30).rotateX(-Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e),i=1152*Math.hypot(n,r)**1.4;t.setXYZ(e,n*i,0,r*i)}return e}(),io,!1,`
varying vec3 pos;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 vec4 clip=projectionMatrix*(viewMatrix*vec4(pos,1.));
 clip.z=min(clip.z,clip.w*.99996);
 gl_Position=clip;
}
`);c.name=`StormLake`,c.frustumCulled=!1,c.position.y=-6,c.renderOrder=6;let l=new v(2,2,160,160).rotateX(-Math.PI/2),u=l.attributes.position,d=e=>e*(17+e*e*148);for(let e=0;e<u.count;e++){let t=d(u.getX(e)),n=d(u.getZ(e));u.setXYZ(e,t,da(t,n),n)}return i(l,ao),r.shadeMask={value:null},{shadeMask:r.shadeMask,update(t){r.fogDensity.value=e.fog.density,r.rainScale.value=t.rainScale,r.sunField.value.set(t.sky.edge,t.sky.optical,t.sky.aperture,t.sky.diffuse),r.t.value=t.time;for(let e of[`storm`,`front`,`wind`,`rain`,`wet`,`veil`,`flash`])r[e].value=t[e];r.flow.value.set(t.flowX,t.flowZ),r.windDir.value.set(t.dirX,t.dirZ),t.bolt&&r.strike.value.set(t.bolt.x,t.bolt.z).normalize()}}}async function so(e,t){let n=new d;n.fog=new ct(0xb7c8d4,.0022);let r=new st(0xe3efff,0xa7977f,1.65),o=new de(0xffe5bf,1.55);o.position.set(-9,7,-6),n.add(r,o);let s=new f(57,1,.055,1720),c=new b;n.add(c),c.add(s),s.position.set(0,1.32,0);let l=await Promise.all([oo(n,t),ua(n,t,da),li(n,t),function(e,t,n){let r=7192,o=()=>(r=Math.imul(1664525,r)+0x3c6ef35f>>>0)/4294967296,s=t===`high`,c={time:{value:0},pastWind:{value:Array.from({length:16},()=>new ie)},pastFlow:{value:Array.from({length:16},()=>new _)},shelter:{value:null},rainScale:{value:1},sunField:{value:new ie},wet:{value:0},breeze:{value:new _},gale:{value:new ie},flow:{value:new _},flash:{value:0}},l=[],u=function(e,t){let n=tr.map(n=>{let r=new rt,o=[];function s(e,n,r,i){if(i===0){o.push(e,n);return}let a=e.clone().lerp(n,.5);a.x+=(t()-.5)*r,a.y+=(t()-.5)*r*.45,a.z+=(t()-.5)*r,s(e,a,r*.56,i-1),s(a,n,r*.56,i-1),i>3&&t()<.55&&s(a,a.clone().add(new $(r*(t()-.5)*1.68,-r*.59,0)),r*.36,i-2)}let c=new $(n.x,0,n.z).normalize().multiplyScalar(460);s(c.clone().setY(158),c.clone().add(new $(-29,64,0)),49,7),r.setFromPoints(o);let l=new i(r,new a({transparent:!0,depthWrite:!1,color:0xdce7ff,fog:!1,toneMapped:!1}));return e.add(l),l});return e=>n.forEach((t,n)=>{t.visible=e.flash>.245&&e.bolt===tr[n],t.visible&&(t.material.opacity=Math.min(.82,(e.flash-.245)*1.5))})}(e,o);function d(t,n,r,i,a=0){let o=new eo,s=[],u=[];for(let e=0;e<r;e++){let t=e*4;s.push(-1,-1,e,1,-1,e,-1,1,e,1,1,e),u.push(t,t+1,t+2,t+2,t+1,t+3)}o.setIndex(u),o.setAttribute(`position`,new j(s,3));for(let[e,t]of Object.entries(i)){let n=e===`slope`?2:4,r=new Float32Array(t.length+a*n);r.set(t),o.setAttribute(e,new y(r,n))}o.instanceCount=i.seed.length/4;let d=new q({defines:{[t]:1},vertexShader:n,fragmentShader:`
varying vec2 local;
varying float coverage;
uniform float flash;
#ifdef CONTACT
 varying vec3 surface;
 varying float part, disturbance;
#endif
void main(){
 vec3 tint=vec3(.77,.865,.93)+flash*.09;
 float alpha=(1.-abs(local.x))*(1.-local.y*local.y);
 #ifdef CONTACT
 if(part>1.5) {
   alpha=1.-smoothstep(.12,1.,length(local));
 } else if(part>.5) {
   float edge=1.;
   if(abs(surface.z-1.)<.5)edge=.068-abs(surface.y+2.36);
   if(abs(surface.z-3.)<.5)edge=.063-abs(surface.x+3.43);
   if(abs(surface.z-2.)<.5||surface.z>3.5)edge=.072-abs(mod(surface.y+2.5,.15)-.075);
   float r=length(local);
   float wave=r-.756+.026*sin(local.x*6.+local.y*4.+disturbance);
   float width=clamp(fwidth(wave)*.58,.047,.174);
   float lobe=1.-smoothstep(.0,1.55*width,abs(abs(wave)-width*.8));
   float shimmer=sin(local.x*4.6-local.y*2.4+disturbance);
   alpha=lobe*(.43+.52*abs(shimmer))*smoothstep(0.,.004,edge);
   tint=mix(vec3(.027,.044,.05),tint,smoothstep(-.04,.04,wave*shimmer));
 }
 #endif
 gl_FragColor=vec4(tint,coverage*alpha);
}`,transparent:!0,depthWrite:!1,uniforms:c,side:2,forceSinglePass:!0}),f=new p(o,d);return f.name=`Rain · `+t,f.frustumCulled=!1,f.renderOrder=12,l.push(f),e.add(f),o}let f=[];for(let e=0;e<(s?11750:6650);e++){let e=o()*Math.PI*2,t=3+o()**1.26*22;f.push(t*Math.cos(e),o(),t*Math.sin(e),o())}d(`SHOWER`,cr,1,{seed:f});let m=d(`CONTACT`,lr,s?7:6,function(e,t,n,r){let i={target:[],source:[],seed:[],slope:[]},a=(e,t)=>e+(t-e)*n();for(let o=0;o<e;o++){let s=(o-t)/(e-t),c,l,u,d,f,p,m=0,h=0;if(o<t)h=1,o%4==0?(d=n()<.5?-3.84:3.84,p=a(dt+.06,1.56),f=N(p),c=d+a(.04,.15),u=p+a(.03,.092)):(d=a(-3.774,3.774),f=en,p=P,c=d+a(.038,.22),u=p+a(.025,.145));else if(s<.475)m=1,c=(o%3-1)*2.29+a(-.933,.933),l=.801,u=-2.36+a(-.054,.042),d=c-a(.08,.27),f=en-.016,p=a(P-.173,P-.103);else if(s<.545)m=3,c=-3.43+a(-.047,.046),l=.8005,u=n()<.79?a(-2.04,-.112):a(.79,1.63),d=a(-4.14,-3.974),p=u-.14,f=N(p)-.094;else if(s<.767){m=2,c=a(-1.97,2.84),l=.001,u=-2.425+(4+o%3)*.15+a(-.038,.038),d=c-.17,f=en-.016,p=a(P-.173,P-.103);let e=(.801-l)/(f-l);for(;(u-.024)*(1-e)+p*e<-2.27;)u+=.15}else s<.816?(m=4,c=a(-2.9,-2.63),l=.001,u=-2.425+(5+o%9)*.15,d=a(-4.073,-3.941),p=u-.05,f=N(p)-.078):s<.938?(m=2,h=1,d=(o%3-1)*2.29+a(-.93,.93),f=.73,p=-2.294,c=d+a(.023,.076),l=.001,u=-2.163+a(-.019,.017)):(c=d=a(-5.4,5.4),u=p=a(-6.2,P-.17),f=2.679);m===0&&(l=r(c,u)+.004);let g=m===0?(r(c+.03,u)-r(c-.03,u))/.06:0,_=m===0?(r(c,u+.03)-r(c,u-.03))/.06:0,v=h?a(1.28,2.35):a(m===0?1.23:.96,1.53);i.target.push(c,l,u,m),i.source.push(d,f,p,h),i.slope.push(g,_),i.seed.push(n()*v,v,n(),n())}return i}(s?690:425,s?168:106,o,n),s?468:300),h=!0;return{update(t){if(h){let t=e.getObjectByName(`blades`);t&&function(e,t,n,r){let{stem:i,position:a}=t.geometry.attributes;if(!i||!t.isInstancedMesh)return;let{target:o,source:s,slope:c,seed:l}=e.attributes,u=e.instanceCount+r,d=[];for(let e=0;e<i.count;e++)i.getZ(e)===1&&d.push(e);if(!d.length)return;let f=new ce,p=new $,m=new $;for(let r=0;r<t.count&&e.instanceCount<u;r++){t.getMatrixAt(r,f);let u=f.elements;if(u[14]>1.95||Math.hypot(u[12],u[14])>10.4)continue;let h=d[Math.floor(n()*d.length)];if(p.fromBufferAttribute(a,h).applyMatrix4(f),Math.abs(p.x)<4.22&&p.z>P-.123)continue;let g=a.getY(h)*u[5];if(g<.144)continue;m.set(i.getX(h),0,i.getY(h)).applyMatrix4(f);let _=u[0]*u[0]+u[2]*u[2],v=e.instanceCount++,y=.93+n()*.84;o.setXYZW(v,p.x,p.y,p.z,-1),s.setXYZW(v,m.x,p.y+1.72+n()*.68,m.z,-g),c.setXY(v,(u[0]*u[1]+u[8]*u[9])/_,(u[2]*u[1]+u[10]*u[9])/_),l.setXYZW(v,n()*y,y,n(),n())}}(m,t,o,s?196:128);let{map:r,points:i}=function(e,t){let n=new Float32Array(102400).fill(-9),r=new Float32Array(204800),i=320/26,a=new $,o=new $,s=new $,c=new ce;for(let t of e.children){if(!/^(stone|boulder|crag) near$/.test(t.name))continue;let{attributes:{position:e},index:l}=t.geometry;function u(t,n){return t.fromBufferAttribute(e,l?l.getX(n):n).applyMatrix4(c)}for(let d=0;d<t.count;d++){t.getMatrixAt(d,c);for(let t=0;t<(l?.count??e.count);t+=3){u(a,t),u(o,t+1),u(s,t+2);let e=Math.max(0,Math.floor((Math.min(a.x,o.x,s.x)+13)*i)),c=Math.min(319,Math.floor((Math.max(a.x,o.x,s.x)+13)*i)),l=Math.max(0,Math.floor((Math.min(a.z,o.z,s.z)+13)*i)),d=Math.min(319,Math.floor((Math.max(a.z,o.z,s.z)+13)*i));o.sub(a),s.sub(a);let f=o.x*s.z-o.z*s.x;if(!(Math.abs(f)<1e-7))for(let t=l;t<=d;t++)for(let l=e;l<=c;l++){let e=(l+.5)/i-13-a.x,c=(t+.5)/i-13-a.z,u=(e*s.z-c*s.x)/f,d=(c*o.x-e*o.z)/f;if(u<0||d<0||u+d>1)continue;let p=t*320+l,m=a.y+u*o.y+d*s.y;m<=n[p]||(n[p]=m,r[2*p]=(o.y*s.z-o.z*s.y)/f,r[2*p+1]=(o.x*s.y-o.y*s.x)/f)}}}}let l=[],u=new Uint8Array(409600);for(let e=0;e<n.length;e++){let a=(e%320+.5)/i-13,o=(Math.floor(e/320)+.5)/i-13;if(u[4*e+2]=cn.clamp(Math.round((t(a,o)+4)*32),1,255),n[e]<=-9)continue;let s=n[e],c=r[e*2],d=r[2*e+1];s<=t(a,o)+.017||(u[4*e]=cn.clamp(Math.round((s+4)*32),1,255),Math.hypot(c,d)<1.44&&l.push({x:a,y:s,z:o,dx:c,dz:d}))}let d=new tt(u,320,320,ar);return d.needsUpdate=!0,{map:d,points:l}}(e,n);c.shelter.value=r;let a=i.filter(e=>Math.abs(e.x)>M.side+.05||e.z<P-.03);{let e=m,t=o,n=s?272:172,{target:r,source:i,slope:c,seed:l}=e.attributes;for(let e of a){let n=e.z<-3&&(1.32-e.y)*2.437<-.52*e.z;e.priority=t()**(n?6:1)}a.sort((e,t)=>e.priority-t.priority);for(let o=0;o<n&&a.length&&e.instanceCount<r.count;o++){let n=a.pop(),o=e.instanceCount++,s=.78+t()*.66;r.setXYZW(o,n.x,n.y+.003,n.z,5),c.setXY(o,n.dx,n.dz),i.setXYZW(o,n.x,n.y+1.18+t()*.59,n.z,0),l.setXYZW(o,t()*s,s,t(),t())}}let l=function(e,t,n,r){let i=[],a=new ce,o=new $,s=new $,c=new $,l=t.image.data;for(let t of e.children){if(!t.name.startsWith(`crown `))continue;let{position:e,twigPhase:r}=t.geometry.attributes;for(let u=0;u<t.count;u++){t.getMatrixAt(u,a);let[d,f,p]=a.elements.slice(12,15);if(!(Math.hypot(d,p)>12))for(let t=0;t<e.count;t+=4){o.fromBufferAttribute(e,t),s.fromBufferAttribute(e,t+3),c.lerpVectors(o,s,.5);let u=.91+.046*n();o.fromBufferAttribute(e,t+2),o.lerp(s,.5),c.lerp(o,2*u-1).applyMatrix4(a);let m=c.y-f;if(m<1.1||m>9)continue;let h=Math.floor((c.x/26+.5)*320),g=Math.floor((c.z/26+.5)*320);if(h<6||h>=314||g<6||g>=314)continue;for(let e=-5;e<=5;e++)for(let t=-5;t<=5;t++){let n=4*((g+e)*320+h+t)+1;l[n]=Math.min(242,l[n]+Math.max(0,32-e*e-t*t))}if(m>6.6||c.y<.44||Math.hypot(c.x-d,c.z-p)<.83)continue;let _=Math.hypot(c.x,c.z);_>11.4||_<4.1||i.push({anchor:[c.x,c.y,c.z,m],tree:[d,p,a.elements[0],r.getX(t)],tip:u,priority:n()/(1+.11*_+.25*m)})}}}i.sort((e,t)=>t.priority-e.priority);let u={anchor:[],tree:[],seed:[]};for(let e of i.slice(0,r))u.anchor.push(...e.anchor),u.tree.push(...e.tree),u.seed.push(n(),1.58+2.64*n(),e.tip,n());return u}(e,r,o,s?620:384);l.seed.length&&d(`SHED`,sr+ln,3,l),h=!1}if(c.gale.value.set(t.time,t.wind,t.dirX,t.dirZ),c.flow.value.set(t.flowX,t.flowZ),t.wet>.001)for(let e=0;e<16;e++){let n=e===0?t:or(t.time-e*.1,t.time,`off`,t.rainScale);c.pastWind.value[e].set(n.time,n.wind,n.dirX,n.dirZ),c.pastFlow.value[e].set(n.flowX,n.flowZ)}u(t);for(let e of l)e.visible=t.time>=147;c.sunField.value.set(t.sky.edge,t.sky.optical,t.sky.aperture,t.sky.diffuse),c.rainScale.value=t.rainScale,c.time.value=t.time,c.wet.value=t.wet,c.flash.value=t.flash,c.breeze.value.set(t.dirX,t.dirZ).multiplyScalar(t.wind)}}}(n,t,da)]),[u,m]=l;u.shadeMask.value=m.shadeMask;let h=new D(0xb9c8ce),g=new D(6519172),v=new D(0xffe5bb),T=new D(0xb4d3ed);return{scene:n,camera:s,rig:c,resize(){if(e.xr.isPresenting)return;let n=innerWidth,r=innerHeight;s.aspect=n/r,s.fov=cn.clamp(88-19*s.aspect,52,82),s.updateProjectionMatrix();let i=Math.min(devicePixelRatio,Math.sqrt((t===`high`?35e5:205e4)/(n*r)));e.setSize(Math.round(n*i),Math.round(r*i),!1)},draw(t){r.intensity=(1.65-.68*t.storm)*t.sky.diffuse+.44*t.flash,o.intensity=1.55*t.sky.transmission*(1-.36*t.storm)+.31*t.flash,o.color.copy(v).lerp(T,t.storm),n.fog.density=.0022+.002*t.veil+.0032*t.rain,n.fog.color.copy(h).lerp(g,t.storm);for(let e of l)e.update(t);e.render(n,s)}}}var co=[[`scrub`,48,134,904,90],[`play`,44,237,282,90],[`replay`,359,237,282,90],[`mute`,674,237,282,90],[`light`,44,353,282,90],[`intensity`,359,353,282,90],[`volume`,674,353,282,90],[`close`,44,469,440,90],[`exit`,516,469,440,90]];function lo(e){let t=new $(0,0,-1).applyQuaternion(e),n=L(Math.asin(L(t.y,-1,1)),-.52,.47);if(Math.hypot(t.x,t.z)<.001){let n=new $(1,0,0).applyQuaternion(e);t.set(n.z,0,-n.x)}return t.y=0,t.setLength(Math.cos(n)),t.y=Math.sin(n),t}function uo(e,t){let n=document.createElement(`canvas`);n.width=1500,n.height=900;let r=n.getContext(`2d`);r.scale(1.5,1.5);let i=new E(n);i.colorSpace=s,i.generateMipmaps=!1,i.minFilter=h;let a=new p(new v(1.42,.852),new m({map:i,toneMapped:!1,fog:!1,transparent:!0,depthWrite:!1,depthTest:!1}));a.renderOrder=100,a.visible=!1,e.add(a);let o=new S;function c(e,t,n,i,a,o=20){r.fillStyle=a,r.beginPath(),r.roundRect(e,t,n,i,o),r.fill()}function l(e,t,n,i=33,a=`#fff7e5`,o=`center`){r.fillStyle=a,r.textAlign=o,r.textBaseline=`middle`,r.font=`500 `+i+`px "PingFang SC", sans-serif`,r.fillText(e,t,n)}function u(e,t,n,r){c(e,t-4,n,8,`#627374`,4),c(e,t-4,Math.max(n*r,1),8,`#e5c58a`,4),c(e+n*r-14,t-14,28,28,`#fff8e5`,14)}let d=``;function f(){if(!a.visible)return;let e=[Math.min(240,Math.floor(t.time)),t.paused,t.muted,t.volume,t.lightning,t.intensity].join(`,`);if(d===e)return;d=e,r.clearRect(0,0,1e3,600),c(3,3,994,594,`rgba(15,27,30,.96)`,42),l(`风暴将至`,55,76,42,`#ffefd5`,`left`),l(un[Math.min(4,Math.floor(t.time/60))]+`     `+er(t.time)+` / 04:00`,937,77,31,`#eadcbf`,`right`);let n={play:t.paused?`继续`:`暂停`,replay:`从头重播`,mute:t.muted?`开启声音`:`静音`,intensity:t.intensity===`calm`?`风雨 · 轻缓`:`风雨 · 标准`,light:`闪电  ·  `+{off:`关闭`,soft:`柔和`,normal:`自然`}[t.lightning],close:`收起面板`,exit:`退出沉浸`};for(let[e,r,i,a,o]of co)c(r,i,a,o,e===`close`?`#485657`:`#29393b`),e===`scrub`||e===`volume`?(u(r+26,i+o/2+(e===`volume`?12:0),a-52,e===`scrub`?L(t.time/240):t.muted?0:t.volume),e===`volume`&&l(`音量 `+(t.muted?0:Math.round(t.volume*100))+`%`,r+a/2,i+17,23)):l(n[e],r+a/2,i+o/2);i.needsUpdate=!0}return{plane:a,hit:function(e,t){o.set(e,t);let n=o.intersectObject(a,!1)[0];return n?function(e,t){let n=e*1e3,r=(1-t)*600,i=co.find(([,e,t,i,a])=>n>=e&&n<=e+i&&r>=t&&r<=t+a);if(!i)return null;let[a,o,,s]=i;return{id:a,value:L((n-o-26)/(s-52))}}(n.uv.x,n.uv.y):{id:`close`}},show:function(e,t){a.position.copy(e).addScaledVector(lo(t),1.72),a.lookAt(e),a.updateMatrixWorld(),a.visible=!0,f()},redraw:f}}function es(e){let t=Math.round(2.4*e.sampleRate),n=Math.round(.32*e.sampleRate),r=e.length-n;for(let i=0;i<e.numberOfChannels;i++){let a=e.getChannelData(i);for(let e=0;e<t;e++){let i=.5*Math.PI*(e/t);a[r-t+e]=Math.cos(i)*a[r-t+e]+Math.sin(i)*a[n+e]}}return{start:(n+t)/e.sampleRate,end:r/e.sampleRate}}function ts(e){let t=Math.sin(e*13.059+7.82)*43758.54;return t-Math.floor(t)}function ns(e,t){let n=e.createBuffer(1,Math.floor(e.sampleRate*.15),e.sampleRate),r=n.getChannelData(0),i=0;for(let n=0;n<r.length;n++){let a=n/e.sampleRate;i=.6*i+.4*(2*ts(n+1300*t)-1);let o=.16*Math.sin((1600+t*750)*a)*Math.exp(-54*a),s=(i+.2*Math.sin((9500+t*1030+59e3*a)*a))*Math.exp(-144*a);r[n]=(o+s)*Math.min(a*1900,1)}return n}function rs(e,t,n,r){e.positionX?(e.positionX.value=t,e.positionY.value=n,e.positionZ.value=r):e.setPosition(t,n,r)}var is={play:`<path fill="currentColor" stroke="none" d="M6.7 4.7a1 1 0 0 1 1.5-.86l12 7.3a1 1 0 0 1 0 1.72l-12 7.3a1 1 0 0 1-1.5-.86Z"/>`,pause:`<path stroke-width="3.5" d="M8 5v14m8-14v14"/>`,replay:`<path d="M4 5v5h5M4.4 9.8A8 8 0 1 1 5 16"/>`,adjust:`<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2.3"/><circle cx="16" cy="17" r="2.3"/>`,volume:`<path d="M3 9h4l5-4v14l-5-4H3zM16 8q3.4 4 0 8m3-11q6 7 0 14"/>`,mute:`<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>`,close:`<path d="m6 6 12 12M6 18 18 6"/>`,full:`<path d="M4 10V5h5m6 0h5v5m0 4v5h-5m-6 0H4v-5"/>`,minimize:`<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>`,pan:`<path d="M7 16C-2 13 1 7 12 7s14 6 5 9m-13 1 4-1-1-4m9 4 4 1m-4-1 1-4"/><circle fill="currentColor" cx="12" cy="17" r=".8"/>`,xr:`<path d="M3 7c3-2 15-2 18 0 2 3 1 9-1 10-3 2-5-2-8-2s-5 4-8 2C2 16 1 10 3 7Z"/>`};function as(e,t){e.dataset.activeIcon!==t&&(e.dataset.activeIcon=t,e.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">`+is[t]+`</svg>`)}var K=e=>document.getElementById(e),os=e=>[...document.querySelectorAll(e)],ss=document.body,A=K(`view`),cs={lightning:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`off`:`soft`};try{Object.assign(cs,JSON.parse(sessionStorage.getItem(`bts-resume`))),sessionStorage.removeItem(`bts-resume`)}catch{}var{state:J,pause:ls,tick:us,seek:ds,look:ec,volume:tc}=function(e={}){let t={time:L(e.time||0,0,240),paused:!0,started:!!e.started,scrubbing:!1,muted:!!e.muted,volume:L(e.volume??.38),lightning:[`off`,`soft`,`normal`].includes(e.lightning)?e.lightning:`soft`,intensity:e.intensity===`calm`?`calm`:`full`,quality:e.quality===`high`?`high`:`medium`,yaw:e.yaw||0,pitch:e.pitch||0},n=null,r=t.intensity===`calm`?.52:1;return{state:t,pause:function(e){e||(t.started=!0),t.paused=e,n=null},tick:function(e){let i=t.time,a=n===null?0:L((e-n)/1e3,0,.25),o=t.intensity===`calm`?.52:1;return!t.paused&&!t.scrubbing?(t.time+=a,r+=L(o-r,-a*.33,a*.33)):r=o,n=e,or(t.time,i,t.lightning,r)},seek:function(e){t.time=L(e,0,240),n=null},volume:function(e){t.volume=L(e),t.muted=t.volume===0},look:function(e,n,r){t.yaw+=e*r,t.pitch=L(t.pitch+n*r,-1.53,1.53)}}}(cs),nc=function(){let e,t,n,r,i=new Map,a=new Set,o=new Map,s=-1,c=!1,l=-1,u=-1,d=null;async function f(t,n){try{let r=await fetch(`./audio/${t}.mp3`);if(!r.ok)throw Error(`HTTP ${r.status}`);let a=await e.decodeAudioData(await r.arrayBuffer());i.set(t,{buffer:a,loop:n?es(a):null})}catch(e){console.warn(`未能载入音轨 ${t}`,e)}}function p({buffer:n,loop:r},i,o,s,c,l){let u=e.createBufferSource();u.buffer=n,u.playbackRate.value=s;let d=e.createGain();d.gain.value=c;let f,p;u.connect(d);let m=d;l&&(p=e.createBiquadFilter(),p.frequency.value=l,p.Q.value=-2,m=m.connect(p)),i&&(f=e.createPanner(),f.rolloffFactor=0,f.panningModel=i.near?`HRTF`:`equalpower`,rs(f,i.x,i.y,i.z),m=m.connect(f)),m.connect(t),r&&(u.loop=!0,u.loopStart=r.start,u.loopEnd=r.end,o=r.start+o%(r.end-r.start));let h={source:u,gain:d,pan:f,filter:p};return a.add(h),u.onended=()=>{a.delete(h);for(let e of[u,d,f,p])e?.disconnect()},u.start(0,o),h}function m(t,n,r,a,s){if(!i.has(t))return;let c=o.get(t);if(!c){if(r<.001)return;c=p(i.get(t),a,n.time,1,0,s),o.set(t,c)}c.gain.gain.setTargetAtTime(r,e.currentTime,.25),s&&c.filter.frequency.setTargetAtTime(s,e.currentTime,.34),a&&rs(c.pan,a.x,a.y,a.z)}function h(){for(let t of a)t.gain.gain.setTargetAtTime(0,e.currentTime,.018),t.source.stop(e.currentTime+.1);a.clear(),o.clear(),d&&(d.voice=null),c=!1,u=-1}return{start:function(){try{let i=window.AudioContext||window.webkitAudioContext;if(!i)return;if(!e){e=new i,n=e.createGain(),n.gain.value=0,t=e.createDynamicsCompressor(),t.threshold.value=-10,t.knee.value=10,t.ratio.value=6,t.attack.value=.006,t.release.value=.32,t.connect(n).connect(e.destination),r=[0,1,2,3].map(t=>ns(e,t));for(let e of[`grove`,`canopy`,`gale`,`rain`,`eaves`])f(e,!0);for(let e of[`distant`,`thunder`])f(e,!1)}e.state!==`running`&&e.resume().catch(()=>{})}catch(e){console.warn(`音频不可用，继续无声体验`,e)}},update:function(t,a,o,f){if(!e)return;let g=!f&&o>0,_=g?Math.min(1,o):0;if(_!==l&&(n.gain.setTargetAtTime(_,e.currentTime,_===0?.013:.065),l=_),!g){c&&h(),o===0&&(d=null);return}if(c=!0,function(e,t){let n=t.matrixWorld.elements;rs(e,n[12],n[13],n[14]),e.forwardX?(e.forwardX.value=-n[8],e.forwardY.value=-n[9],e.forwardZ.value=-n[10],e.upX.value=n[4],e.upY.value=n[5],e.upZ.value=n[6]):e.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6])}(e.listener,a),t.thunder){let e=t.thunder;d={track:Math.hypot(e.x,e.z)>2300||e.x<0?`distant`:`thunder`,event:e,time:t.time,rate:.91+.15*ts(e.x)}}if(d&&i.has(d.track)){let{track:n,event:r,time:a,rate:o}=d,s=i.get(n),c=(t.time-a)*o;c<0||c>=s.buffer.duration?d=null:d.voice||(d.voice=p(s,r,c,o,0,180+620*r.level),d.voice.gain.gain.setTargetAtTime(r.level*.64,e.currentTime,.06))}if(e.currentTime-u<.04)return;u=e.currentTime;let{rain:v,wind:y,storm:T,wet:x,dirX:S,dirZ:ee}=t,X=y*y*(.55+.45*T);m(`grove`,t,.62*Math.max(0,1-T*1.55)),m(`canopy`,t,(.23+.54*y+.37*X)*(1-.49*v),{x:8,y:5,z:-7,near:!0},2200+5300*y),m(`gale`,t,(.12+y*1.12+.46*X)*(1-.25*v),{x:-9*S,y:4,z:-9*ee},810+4100*y+1670*X),m(`rain`,t,.13*(t.lakeRain??0)+.06*(t.veil??0)+(.59+.18*X)*Math.sqrt(v),null,850+7700*Math.sqrt(v)),m(`eaves`,t,(.51+.11*X)*Math.sqrt(t.roofRain??v),{x:.6,y:N(-1.5)+.04,z:-1.5,near:!0},1700+2600*x);let Y=Math.floor(t.time*12);if(Y!==s&&ts(Y)<.21*Math.sqrt(v)+.25*x){let e=r[Math.floor(4*ts(Y+10))],t={x:6.6*ts(Y+17)-3.3,y:.8,z:-2.5};p({buffer:e},t,0,.72+.54*ts(Y+70),(.09+.13*ts(Y+86))*(1+.55*v))}s=Y},reset:function(){h(),d=null,s=-1}}}(),w,C,rc,Z=!0,ic=!1,Q=null,ac,oc,sc=``;for(let e of os(`[data-icon]`))as(e,e.dataset.icon);function cc(e,t=!1){K(`message`).textContent=e,K(`message`).hidden=!1,clearTimeout(ac),t||(ac=setTimeout(()=>K(`message`).hidden=!0,4200))}function lc(){ss.classList.remove(`idle`),clearTimeout(oc),J.started&&!J.paused&&!J.scrubbing&&K(`settings`).hidden&&(oc=setTimeout(()=>{Q||matchMedia(`(hover:hover)`).matches&&K(`transport`).matches(`:hover`)||ss.classList.add(`idle`)},4e3))}function uc(e,t){e.value=t,e.style.setProperty(`--fill`,t/Number(e.max)*100+`%`)}function dc(){ss.classList.toggle(`opening`,!J.started),K(`entry`).hidden=K(`hint`).hidden=J.started,K(`transport`).hidden=!J.started,K(`sound`).ariaLabel=K(`sound`).title=J.muted?`打开声音`:`静音`,K(`play`).ariaLabel=K(`play`).title=J.paused?`继续`:`暂停`,as(K(`sound`),J.muted?`mute`:`volume`),as(K(`play`),J.paused?`play`:`pause`),uc(K(`volume`),J.muted?0:Math.round(J.volume*100)),K(`level`).textContent=K(`volume`).value+`%`;for(let e of[`lightning`,`intensity`,`quality`])for(let t of os(`#`+e+` button`))t.setAttribute(`aria-pressed`,String(J[e]===t.value));lc(),Z=!0}function el(e){K(`settings`).hidden=!e,K(`config`).setAttribute(`aria-expanded`,String(e)),lc()}function tl(e=or(J.time,J.time,J.lightning,J.intensity===`calm`?.52:1)){C&&nc.update(e,C.camera,J.muted?0:J.volume,J.paused||J.scrubbing)}function nl(){nc.start(),ls(!1),el(!1)}function rl(e){nc.reset(),ds(e),Z=!0}function I(e,t){switch(e){case`begin`:nl();break;case`play`:J.paused?nl():ls(!0);break;case`pause`:case`restore`:ls(!0);break;case`replay`:rl(0),nl();break;case`scrub`:rl(240*t);break;case`intensity`:J.intensity=J.intensity===`calm`?`full`:`calm`;break;case`light`:J.lightning={off:`soft`,soft:`normal`,normal:`off`}[J.lightning];break;case`volume`:tc(t),t>0&&J.started&&nc.start();break;case`mute`:J.muted=!J.muted,J.muted||(J.volume||tc(.38),J.started&&nc.start());break;case`exitError`:cc(`请用系统控制退出沉浸`)}dc(),tl()}function il(e,t){let n=w.xr.isPresenting;if(!n&&(J.paused||J.scrubbing)&&!Z)return;n?rc.frame(t):C.camera.rotation.set(J.pitch,J.yaw,0,`YXZ`);let r=us(e);if(C.draw(r),tl(r),Z=!1,!n&&J.started){let e=Math.floor(Math.min(J.time,240)*10)/10;sc!==e&&(sc=e,uc(K(`timeline`),e),K(`time`).textContent=er(J.time),K(`phase`).textContent=un[r.phase],K(`timeline`).setAttribute(`aria-valuetext`,un[r.phase]+` `+er(J.time)))}}async function al(){let e=!1;try{e=window.isSecureContext&&await navigator.xr?.isSessionSupported(`immersive-vr`)}catch{}K(`availability`).textContent=e?`沉浸中，捏合唤出面板，再看向控件捏合。`:`沉浸入口需在支持 WebXR 的头显上通过受信任的 HTTPS 打开。`,e&&(K(`gesture`).textContent=`沉浸中捏合可唤出面板`);for(let t of os(`.xr`))t.hidden=!e,t.onclick=async()=>{if(!ic){ic=!0,nc.start();try{await rc.enter()}catch(e){console.warn(e),cc(`未能进入沉浸，可继续在此环顾。请检查浏览器权限。`)}finally{ic=!1}}}}(async function(){if(!A.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`}))throw Error(`当前浏览器未开启 WebGL 2，请在支持硬件加速的浏览器中打开。`);w=new se({canvas:A,antialias:!0,alpha:!1}),w.toneMapping=4,A.addEventListener(`webglcontextlost`,()=>{I(`pause`),cc(`图形上下文已中断，正在等待浏览器恢复。`,!0)}),A.addEventListener(`webglcontextrestored`,()=>{Z=!0,cc(`画面已恢复`)}),C=await so(w,J.quality),rc=function(e,t,n,r){let i=e.xr;i.enabled=!0,i.setReferenceSpaceType(`local`);let a=t.rig,o,s,c,l=!1,u=new WeakMap,d=[[`selectstart`,function(e){if(u.delete(e.inputSource),s.visibilityState!==`visible`)return;let t=i.getReferenceSpace();if(!t||!l)return;let n=e.frame.getPose(c,t)?.transform,r=e.frame.getPose(e.inputSource.targetRaySpace,t)?.transform;if(!n||!r)return;let d=e=>new $().copy(e).applyMatrix4(a.matrixWorld),f=new $(0,0,-1).applyQuaternion(r.orientation).applyQuaternion(a.quaternion),p=o.plane.visible?o.hit(d(r.position),f):{id:`open`,point:d(n.position),rot:a.quaternion.clone().multiply(new lt().copy(n.orientation))};u.set(e.inputSource,p)}],[`select`,function(e){let t=u.get(e.inputSource);u.delete(e.inputSource),t&&s.visibilityState===`visible`&&(u=new WeakMap,t.id===`open`?o.show(t.point,t.rot):t.id===`close`?o.plane.visible=!1:t.id===`exit`?s.end().catch(()=>r(`exitError`)):r(t.id,t.value))}],[`selectend`,function(e){u.delete(e.inputSource)}],[`visibilitychange`,function(){s?.visibilityState!==`visible`&&(u=new WeakMap,o&&(o.plane.visible=!1),r(`pause`))}]];function f(){if(s){for(let[e,t]of d)s.removeEventListener(e,t);u=new WeakMap,s=null,l=!1,c=null,o&&(o.plane.visible=!1),a.position.setScalar(0),a.quaternion.identity(),a.updateMatrixWorld(),t.camera.position.set(0,1.32,0),t.camera.scale.setScalar(1),t.resize(),r(`restore`)}}return{async enter(){if(s)return;i.setFramebufferScaleFactor(n.quality===`high`?1:.82);let e=await navigator.xr.requestSession(`immersive-vr`);s=e;try{o??=uo(t.scene,n),c=await s.requestReferenceSpace(`viewer`),await i.setSession(s),e.addEventListener(`end`,f,{once:!0});for(let[t,n]of d)e.addEventListener(t,n);r(`begin`)}catch(t){try{await e.end()}catch{}throw f(),t}},frame(e){if(s&&e){if(!l){let t=e.getViewerPose(i.getReferenceSpace());if(!t)return;let{position:n,orientation:r}=t.transform,o=lo(r);a.rotation.y=Math.atan2(o.x,-o.z),a.position.copy(n).applyQuaternion(a.quaternion).negate(),a.position.y+=1.32,a.updateMatrixWorld(!0),l=!0}o?.redraw()}}}}(w,C,J,I),function(e,t,n){if(![`depth`,`solid`,`uniform`].includes(n))return;let r=e.xr,i=e.getContext(),a=[`StormSky`,`StormLake`].map(e=>t.scene.getObjectByName(e));n===`uniform`&&r.setFoveation(0),n===`solid`&&a.forEach((e,t)=>{let n=t?`vec4(.1,.53,.57,1.)`:`vec4(.66,.72,.95,1.)`;e.material.fragmentShader=`void main(){ gl_FragColor=`+n+`; }`,e.material.needsUpdate=!0});let o=0,s=new Map,c=e=>Number.isFinite(e)?String(+e.toFixed(4)):`∞`,l=([e,t])=>e+` × `+t;r.addEventListener(`sessionstart`,()=>{o=e.info.render.frame,s.clear()}),a.forEach((e,a)=>{e.onAfterRender=(e,u,d)=>{if(!r.isPresenting||!d.viewport)return;let f=e.info.render.frame-o;if(f<20||f>140||f%20!=0)return;let p=r.getBaseLayer(),m=r.getSession()?.renderState;if(!p||!m)return;let h=[...i.getParameter(i.VIEWPORT)],g=i.isEnabled(i.SCISSOR_TEST)?[...i.getParameter(i.SCISSOR_BOX)].join(`,`):`关`,_=r.getCamera().cameras.indexOf(d),v=d.projectionMatrix.elements,y=[v[14]/(v[10]-1),v[14]/(v[10]+1)].map(c).join(`–`),T=[p.framebufferWidth??p.textureWidth,p.framebufferHeight??p.textureHeight];s.set(`frame`,`第 `+f+` 帧 · `+n+` · `+l(T)+`
相机 far `+t.camera.far+` m，XR near/far `+m.depthNear+` / `+m.depthFar+` m
固定注视点渲染请求 `+r.getFoveation()+`，图层回报 `+(p.fixedFoveation??`未知`));let x=(_===0?`左`:`右`)+(a?`湖`:`天`);s.set(x,x+` · `+y+` m · GL `+h.join(`,`)+` · 裁切框 `+g+`
视口 `+d.viewport.toArray().join(`,`)+` · 投影偏移 `+[v[8],v[9]].map(c).join(`,`))}}),r.addEventListener(`sessionend`,()=>{let e=document.createElement(`dialog`);e.id=`xr-report`;let t=document.createElement(`p`);t.textContent=s.size?[...s.values()].join(`

`):`未采到稳定双目帧，请在沉浸中停留数秒后退出。`;let n=document.createElement(`button`);n.textContent=`关闭诊断`,n.className=`secondary`,n.onclick=()=>e.close(),e.onclose=()=>e.remove(),e.append(t,n),document.body.appendChild(e),e.showModal()})}(w,C,new URLSearchParams(location.search).get(`xrdiag`)),function(){K(`start`).onclick=()=>I(`begin`),K(`play`).onclick=()=>I(`play`),K(`sound`).onclick=()=>I(`mute`),K(`replay`).onclick=()=>I(`replay`),K(`config`).onclick=()=>el(K(`settings`).hidden),K(`close`).onclick=()=>el(!1),K(`volume`).oninput=e=>I(`volume`,e.target.value/100),K(`home`).onclick=()=>{J.pitch=J.yaw=0,Z=!0,el(!1)};for(let e of[`lightning`,`intensity`])for(let t of os(`#`+e+` button`))t.onclick=()=>{J[e]=t.value,dc()};for(let e of os(`#quality button`))e.onclick=()=>{if(J.quality!==e.value)try{sessionStorage.setItem(`bts-resume`,JSON.stringify({...J,quality:e.value})),location.reload()}catch{cc(`浏览器阻止了保留进度，请允许当前页面使用会话存储。`)}};let e=K(`timeline`);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),J.scrubbing=!0,tl(),lc()},e.onlostpointercapture=()=>{J.scrubbing=!1,Z=!0,lc()},e.oninput=()=>{rl(Number(e.value)),lc()},document.fullscreenEnabled||(K(`full`).hidden=!0),K(`full`).onclick=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{cc(`当前窗口无法切换全屏`)}},document.onfullscreenchange=()=>{as(K(`full`),document.fullscreenElement?`minimize`:`full`),K(`full`).ariaLabel=K(`full`).title=document.fullscreenElement?`退出全屏`:`全屏`},A.onpointerdown=e=>{e.button!==0||Q||w.xr.isPresenting||(el(!1),A.setPointerCapture(e.pointerId),Q={x:e.clientX,y:e.clientY,id:e.pointerId})},A.onpointermove=e=>{Q&&Q.id===e.pointerId&&(ec(e.clientX-Q.x,e.clientY-Q.y,C.camera.fov*Math.PI/180/innerHeight*1.18),Q.x=e.clientX,Q.y=e.clientY,Z=!0)},A.onlostpointercapture=()=>{Q=null,lc()};for(let e of[`pointerdown`,`pointermove`,`keydown`,`focusin`])window.addEventListener(e,lc);window.onkeydown=e=>{e.repeat||w.xr.isPresenting||(e.code===`Escape`&&(K(`settings`).hidden?J.started&&I(`pause`):el(!1)),e.target.closest(`input`)&&e.code!==`KeyM`||e.code===`Space`&&e.target.closest(`button`)&&e.target.matches(`:focus-visible`)||(e.code===`Space`&&(e.preventDefault(),I(`play`)),e.code===`KeyM`&&I(`mute`)))},document.onvisibilitychange=()=>{document.hidden&&!w.xr.isPresenting&&J.started?I(`pause`):Z=!0},window.onresize=()=>{C.resize(),Z=!0}}(),C.resize(),dc(),il(performance.now()),w.setAnimationLoop(il),K(`start-text`).textContent=`开始观景`,K(`start`).disabled=!1,ss.classList.remove(`loading`),J.started&&cc(`已保留进度，点击播放继续`),al()})().catch(e=>{console.error(e),K(`start-text`).textContent=`重新载入`,K(`start`).disabled=!1,K(`start`).onclick=()=>location.reload(),cc(e.message.includes(`WebGL 2`)?e.message:`山谷资源加载失败，请检查网络后重新载入。`,!0)});