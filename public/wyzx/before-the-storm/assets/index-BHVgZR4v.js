import{$ as rn,A as cn,B as ar,C as ri,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V,W as C,X,Y,Z as ee,_ as te,a as E,b as D,c as O,d as ne,et as re,f as k,g as A,h as ie,i as ae,j,k as oe,l as se,m as ce,n as le,nt as M,o as ue,p as N,q as de,r as et,rt as P,s as tt,t as nt,tt as F,u as rt,v as it,w as at,x as ot,y as I,z as st}from"./three-OhvOR0CS.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var L=Object.freeze({grade:.066,datum:2.981,front:{z:-2.365,width:.18,top:2.68,bottom:2.365},wall:{z:1.785,width:.172,top:2.954,bottom:2.709},fasciaZ:-3.405,fasciaDepth:.057,side:3.85,wallEnd:1.833,postX:3.43,postZ:-2.36,midZ:.11,cap:.052,pitch:.764,depth:.16,edgeDepth:.18}),R=e=>L.datum+L.grade*e,ct=e=>R(e)-L.edgeDepth,lt=L.fasciaZ+L.fasciaDepth/2,ut=L.fasciaZ-.022,dt=R(L.fasciaZ)-.01,z=.002;function en(e){let{front:t,wall:n,wallEnd:r}=L,i=lt+z,a=r-z,o=t.z+t.width/2+z,s=t.z-t.width/2-z,c=n.z-n.width/2-z,l=t=>R(t)-e+z;return[[i,R(i)-z],[a,R(a)-z],[a,n.top+z],[c,n.top+z],[c,l(c)],[o,l(o)],[o,t.top+z],[s,t.top+z],[s,l(s)],[i,l(i)]]}function tn(e){let t=e?L.postZ+.097:-L.postX+.097,n=e?-1.56:-2.65,r=e?ct(n):L.front.bottom,i=e?L.grade:0,a=(r-1.88)/(n-t),o=((e?.129:.115)/2-z)*Math.hypot(1,a),s=e=>{let t=n-(e*o+z)/(a-i);return[t,r+i*(t-n)-z]};return[[t+z,1.88+a*z-o],[t+z,1.88+a*z+o],s(1),s(-1)]}var nn=`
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
`,un=[`山谷微风`,`云墙压境`,`远雷初雨`,`大雨入谷`,`檐下听雨`],B=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function S(e,t,n){let r=B((n-e)/(t-e));return r*r*(3-2*r)}function dn(e,t,n){let r=B((n-e)/(t-e));return(t-e)*r*r*r*(1-r*.5)+Math.max(0,n-t)}function er(e){let t=Math.floor(Math.min(e,240));return String(Math.floor(t/60)).padStart(2,`0`)+`:`+String(t%60).padStart(2,`0`)}var tr=[[127,-955,-2620,.58],[156,915,-1920,.8],[185,-704,-1470,.76],[222,122,-1310,.9]].map(([e,t,n,r])=>({t:e,x:t,y:230,z:n,level:r,heard:e+Math.hypot(t,n,230)/343}));function nr(e){let t=Math.floor(e),n=e=>Math.sin(e*831.717+19.29)*4937.153,r=n(t),i=n(t+1);return(r-Math.floor(r)-.5)*(1-S(0,1,e-t))+(i-Math.floor(i)-.5)*S(0,1,e-t)}function rr(e,t,n){let r=.91*t-.41*n,i=-.41*t-.91*n+Math.hypot(t,n)*.22,a=7*Math.sin(.068*r+.039*e)+4*Math.sin(.137*r-.086*e);return e-154+48*Math.tanh((i+a)/331)}function ir(e,t,n,r=1){let i=rr(e,t,n),a=(.102+.45*S(9,115,Math.hypot(t,n)))*S(0,11,i),o=S(10,70,i);return r*(a+(1-a)*o)*(.955+.045*Math.sin(e*.39+.023*t+.018*n))}var n=`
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
`;function or(e,t=e,n=`soft`,r=1){let i=Math.max(0,e),a=B(r,.52,1),o=.13*S(4,64,i)+.57*S(55,121,i)+.3*S(114,206,i),s=S(23,165,i),c=S(104,195,i),l=ir(i,0,0,a),u=ir(i-1.8,-22,-156,a),d=ir(i-1.2,0,-2,a),f=Math.sqrt(a)*(.17*S(1,25,rr(i,0,0))+.83*S(16,78,rr(i,0,0))),p=B(.51+.64*nr(.193*i+14)+.42*nr(.51*i)+.14*nr(1.32*i+5)),m=a*(.065+.71*S(42,124,i)+.17*S(156,206,i))*(.59+p*.46),h=.59+.39*nr(.076*i)+.133*nr(.287*i+32),g=Math.cos(h),_=Math.sin(h),v=.54*i+.67*dn(42,124,i)+.34*dn(156,206,i)-.12*Math.cos(i*.54),y=3.18*(1-Math.cos(i*.056))+.29*(1-Math.cos(i*.22)),b=.831*v-.556*y,x=.556*v+.831*y,V=0,C=null,X=null;for(let e of tr){let r=i-e.t;if(r>=0&&r<1.6&&n!==`off`){let t=n===`soft`,i=t?.28:.095;V=a*S(0,i,r)*Math.exp(-Math.max(0,r-i)*(t?3.1:4.1))*e.level*(t?.26:1),C=e}t<e.heard&&e.heard<=i&&(X=a===1?e:{...e,level:a*e.level})}return{time:i,phase:Math.min(4,Math.floor(i/60)),storm:o*(.68+.32*a),front:s,sky:function(e){let t=S(.28,.999,e),n=178*(e-.5)+32*t,r=S(.12,.49,e)*(1.1+1.69*e),i=Math.exp(-3.9*t),a=Math.exp(-r*S(-38,39,n));return{edge:n,optical:r,aperture:i,transmission:a,diffuse:.76+.16*a+.08*i}}(s),veil:c*(.55+.45*a),rain:l,lakeRain:u,roofRain:d,rainScale:a,wet:f,wind:m,dirX:g,dirZ:_,flowX:b,flowZ:x,flash:V,bolt:C,thunder:X}}var sr=`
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
`,cr=sr+nn+`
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
  float cover=max(abs(xz.x)-${L.side+.08},-xz.y-${.053-ut});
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
}`;function H(e,t){function n(e){let n=Math.imul(e^t,73244475);return((n=Math.imul(n^n>>>16,73244475))^n>>>16)/0x80000000}let r=Math.floor(e),i=e-r;return n(r)+(n(r+1)-n(r))*i*i*(3-2*i)}function ur(e,t=new P){let n=H(.29*e,927)*.14+H(.81*e,613)*.085,r=H(1.83*e,461)*.16+H(4.37*e,97)*.084+H(7.21*e,319)*.037,i=.036*H(1.45*e,381)+.016*H(3.63*e,271);return t.set(e,1+n+r,i,1+n)}var dr=[[.177,.349,.057,72],[.244,.241,.041,38],[.091,.236,.059,15],[-.046,.308,.071,28],[-.179,.215,.078,65]],ei=`
  uniform vec4 spillPair;
  float fireFlux(vec3 point){
    float x=point.x-2.24;
    float spread=.12+.23*abs(5.59-point.z);
    vec2 d=(vec2(x)-spillPair.xz)/spread;
    vec2 weights=1./(1.+d*d);
    float energy=dot(weights,spillPair.yw)/max(.001,weights.x+weights.y);
    return clamp(.74*(energy-1.)+.26*(burn.w-1.),-.38,.38);
  }
`;function ti({burn:e,tongues:t,spillPair:n}){return new u({uniforms:{burn:e,tongues:t,spillPair:n},vertexColors:!0,vertexShader:`
      varying vec3 p,n,kind;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        n=mat3(modelMatrix)*normal;
        kind=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p,n,kind;
      uniform vec4 burn;
      uniform vec4 tongues[5];
      ${ei}
      float hash(vec2 q){
        vec3 h=fract(q.xyx*vec3(.1031,.1030,.0973));
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 q){
        vec2 i=floor(q), s=fract(q);
        s=s*s*(3.-2.*s);
        return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1)),s.x),s.y);
      }
      float tongue(vec2 q,vec4 vent,float phase){
        float t=clamp(q.y/vent.y,0.,1.);
        float bend=noise(vec2(phase+4.,q.y*8.-burn.x*3.1))-.5;
        float x=q.x-vent.x-t*(vent.z+.076*bend);
        float width=vent.w*(1.-t*.87)*(.76+.35*noise(vec2(phase+10.,q.y*17.-burn.x*5.3)));
        return (1.-smoothstep(width*.14,width*1.4,abs(x)))*(1.-smoothstep(.43,1.,t));
      }
      void main(){
        vec3 d=p-vec3(2.24,.684,5.52);
        vec3 N=normalize(n),v=normalize(cameraPosition-p);
        vec3 c;
        if(kind.r>.8){
          // Two advected scales shear the flame columns above the split wood.
          vec2 q=d.xy;
          float edge=1.-smoothstep(.262,.323,abs(q.x));
          float roll=noise(q*vec2(18.,10.)-vec2(.46,3.93)*burn.x);
          float detail=noise(q*vec2(39.,24.)-vec2(1.12,7.6)*burn.x);
          q.x+=(roll-.5)*(.038+.16*max(q.y,0.))+.026*(detail-.5);
          q.y+=.057*(roll-.5)+.031*(detail-.5);
          float wisp=noise(q*vec2(65.,31.)-vec2(-1.1,9.1)*burn.x);
          q.x+=.012*(wisp-.5);
          float flame=tongue(q,tongues[0],72.)+tongue(q,tongues[1],38.)+tongue(q,tongues[2],15.)
                     +tongue(q,tongues[3],28.)+tongue(q,tongues[4],65.);
          float body=exp(-6.*abs(q.y-.065))*edge;
          float fire=flame*edge*(.29+.57*roll+.32*detail+.2*wisp)*smoothstep(-.11,.03,q.y);
          float bed=(.36+.74*noise(q*vec2(42.,65.)))*burn.w*exp(-13.*abs(q.y+.024));
          c=vec3(.014,.007,.004)+vec3(.33,.042,.005)*body*burn.y+
            vec3(1.5,.124,.008)*bed+burn.y*(vec3(2.24,.334,.011)*fire+vec3(1.32,.83,.116)*fire*fire);
        }else if(kind.r>.25){
          vec2 uv=vec2(d.x*22.+kind.g*60.,(d.y+d.z*.54)*104.);
          float warp=noise(uv*.35);
          float fleck=noise(uv*vec2(2.6,1.85));
          float fissure=abs(noise(uv+warp*1.5+fleck*.29)-.5);
          float crack=1.-smoothstep(.023,.106,fissure);
          float coal=(.47*crack+.59*smoothstep(.63,.9,warp))*(.3+.7*fleck);
          float heat=(.37+.63*max(0.,N.y))*(.54+.45*kind.g);
          float pulse=.7+.55*noise(uv*.29+burn.x*.46);
          c=vec3(.039,.019,.011)*(.27+fleck+warp*.6)+vec3(2.31,.211,.012)*heat*(coal*pulse+.035)*burn.w;
          float crossX=min(abs(d.x+.106),abs(d.x-.156));
          float seat=min(abs(p.y-.6525),abs(p.y-${ai}-(${oi})*d.x));
          c*=.23+.77*smoothstep(0.,.021,seat+max(crossX-.033,0.));
        }else{
          float sky=.48+.39*max(0.,N.y)+.29*max(0.,-N.z);
          float rim=pow(1.-clamp(dot(N,v),0.,1.),3.);
          float grain=noise(p.xy*180.+p.z*67.);
          float crown=pow(max(dot(reflect(-v,N),normalize(vec3(-.39,.65,-.85))),0.),9.);
          c=vec3(.036,.031,.028)*kind.g*(sky+.44*rim+.24*grain+.65*crown);
          c*=.31+.69*smoothstep(.03,.25,p.y);
          float spill=smoothstep(.1,.88,N.y)*(1.-smoothstep(5.36,5.57,p.z));
          if(spill>0. && p.y<.15){
            vec2 offset=(vec2(d.x)-spillPair.xz)*vec2(3.3,3.);
            vec2 lobes=1./(1.+offset*offset);
            float reflected=dot(lobes,vec2(.49,.39)+.062*(spillPair.yw-1.));
            c+=vec3(.182,.057,.016)*(.98+.39*fireFlux(p))*spill*reflected;
          }
          vec3 toFire=vec3(.07+burn.z,.088,.081)-d;
          float light=max(0.,dot(normalize(toFire),N));
          float inside=smoothstep(-.082,.004,d.z)*(1.-smoothstep(.15,.23,d.z));
          c+=vec3(.49,.095,.017)*burn.y*inside*light/(1.+21.*dot(toFire,toFire));
        }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ni({box:e,tube:t,finish:n,random:r}){let i=new k(0,.84,0),a=new k(0,1.42,0),o=(t,n,r,a,o,s,c=.005,l=i)=>e([t,n,r],[2.24+a,o,s],`embers`,l,c);o(1.07,.039,1.04,0,.0555,5.81,.007);for(let e of[-1,1]){for(let t of[5.61,6.11])o(.084,.098,.085,.326*e,.124,t);o(.08,.586,.68,.365*e,.869,5.865,.009),o(.043,.576,.067,.324*e,.87,5.502,.008,a)}o(.81,.415,.682,0,.369,5.865,.012),o(.816,.063,.692,0,1.168,5.865,.009),o(.865,.045,.731,0,1.211,5.865,.009,a),o(.693,.047,.076,0,1.132,5.5,.007,a),o(.694,.058,.076,0,.605,5.5,.006,a),o(.682,.134,.045,0,.466,5.507),o(.803,.024,.795,0,.564,5.818,.006,a);for(let e of[.708,1.037])t(.016,.068,[1.912,e,5.46],a,`embers`);t(.014,.089,[2.573,.88,5.434],i,`embers`,[Math.PI/2,0,0]),t(.018,.127,[2.573,.839,5.39],a,`embers`),t(.108,1.588,[2.24,2.022,5.98],i,`embers`,null,.108,24);for(let[e,n,r]of[[1.267,.14,.075],[1.927,.114,.032],[2.78,.166,.06]])t(n,r,[2.24,e,5.98],a,`embers`,null,n,24);n(new st(.664,.572),`embers`,[2.24,.86,5.704],0xffffff,[0,Math.PI,0]);for(let{x:e,y:t,z:i,length:a,width:o,height:s,yaw:c}of si){let l=.22+.14*r(),u=.12+.19*r(),d=[[-.5+l*.55,0],[.5-u*.65,0],[.5,.27],[.46,.75],[.5-l,1],[-.5+u*.8,1],[-.5,.66],[-.49,.25]],f=new Y(d.map(([e,t])=>new F(e*o,t*s))),p=new te(f,{depth:a,steps:5,bevelEnabled:!1});p.translate(0,0,-a/2);let m=p.attributes.position;for(let e=0;e<m.count;e++){let t=Math.sin(m.getX(e)*341+m.getY(e)*236+l*120),n=Math.sin(87*m.getZ(e)+u*70);m.getY(e)>.001&&m.getY(e)<s-.001&&m.setX(e,m.getX(e)+.0025*n),m.setZ(e,m.getZ(e)+.008*t*Math.abs(m.getZ(e))/a+(.55-l)*m.getX(e)*Math.sign(m.getZ(e))*.35-u*m.getY(e)*.28)}for(let n=0;n<m.count;n++){let r=e+Math.cos(c)*m.getX(n)+Math.sin(c)*m.getZ(n),i=t===ai?1:t===ii&&s>.04?m.getY(n)/s:0,a=t===ai?.65*r:0;m.setY(n,m.getY(n)*(1-a)+i*oi*r)}p.computeVertexNormals(),n(p,`embers`,[2.24+e,t,i],new k(.5,r(),0),[0,c,0])}}var r=.5765,ii=.6525,ai=.7095,oi=-.182,si=[[-.008,r,5.568,.526,.068,.076,1.557],[-.014,r,5.665,.481,.064,.076,1.585],[-.185,r,5.617,.096,.016,.024,1.56],[.041,r,5.617,.105,.019,.029,1.58],[-.106,ii,5.613,.146,.081,.057,.37],[.156,ii,5.618,.141,.068,.057,-.283],[-.003,ii,5.611,.145,.054,.032,-.13],[.042,ai,5.619,.373,.069,.061,1.796]].map(([e,t,n,r,i,a,o])=>({x:e,y:t,z:n,length:r,width:i,height:a,yaw:o})),ci=`
varying vec3 pos, norm;
varying vec2 st;
void main(){
  pos=(modelMatrix*vec4(position,1.)).xyz;
  norm=mat3(modelMatrix)*normal;
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;function li(e,t,n=0){let r=1.32-n,i=-t.x/t.y,a=-t.z/t.y,o=new Path2D,s=new Path2D,c=new Path2D;function l(e,t){let n=e=>{let t=[];for(let n of e){for(;t.length>1;){let e=t[t.length-2],r=t[t.length-1];if((r.x-e.x)*(n.y-e.y)>(r.y-e.y)*(n.x-e.x))break;t.pop()}t.push(n)}return t.slice(0,-1)};t.sort((e,t)=>e.x-t.x||e.y-t.y);let r=[...n(t),...n(t.reverse())];e.moveTo(r[0].x,r[0].y);for(let t of r.slice(1))e.lineTo(t.x,t.y);e.closePath()}for(let t of e){if(n&&!t.some(e=>e.y>n+.001))continue;let e=n?t.map(({x:e,y:t,z:r})=>({x:e,y:Math.max(0,t-n),z:r})):t;l(o,e.map(({x:e,y:t,z:n})=>new F(e,n).multiplyScalar(r/(r+t)))),l(s,e.map(({x:e,y:t,z:n})=>new F(e+i*t,n+a*t))),e.some(e=>e.y<(n?.004:.095))&&l(c,e.map(({x:e,z:t})=>new F(e,t)))}return{mirror:o,sun:s,feet:c}}function ui(e,{mirror:t,sun:n,feet:r}){e.globalCompositeOperation=`multiply`;for(let[i,a]of[[t,`cyan`],[n,`magenta`],[r,`yellow`]])e.fillStyle=a,e.fill(i)}var di=`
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
    float roof = (${L.datum}+${L.grade}*p.z-p.y)/max(.001,ray.y-${L.grade}*ray.z);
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
    vec2 eaves = vec2(${L.side}-abs(p.x),p.z+${-L.fasciaZ})/max(vec2(.001),vec2(abs(ray.x),-ray.z));
    float soffit = ${L.datum}+${L.grade}*p.z-p.y-min(eaves.x,eaves.y)*(ray.y-${L.grade}*ray.z);
    openSky *= smoothstep(-.08,.08,soffit);
    float forest = smoothstep(.36,.95,abs(ray.x));
    float sky = smoothstep(-.03,.31,ray.y-.19*forest);
    vec3 ambient = mix(vec3(.078,.116,.113),vec3(.67,.84,.97),sky);
    float fresnel = pow(clamp(1.-dot(view,n),0.,1.),4.);
    vec3 reflected = mix(vec3(.039,.028,.021),ambient,openSky);
    return wood+reflected*(.13+.44*fresnel)*porchDay*wet*(.19+.81*contact*contact);
  }
  #endif
`;async function ea(e,t){let n=new _,[r,i,a,s]=await Promise.all([`timber`,`grain`,`finish`,`pine`].map(async t=>{let r=await n.loadAsync(`./surface/${t}.webp`);return r.wrapS=r.wrapT=C,r.anisotropy=e===`high`?8:4,r}));r.colorSpace=s.colorSpace=d;function c(e){let n=new o({vertexColors:!0,...e});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`varying vec3 porchP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
porchP = (modelMatrix * vec4(position,1.)).xyz;`),e.fragmentShader=`
        varying vec3 porchP;
        uniform float porchWet, porchDay;
        uniform vec4 burn;
        ${ei}
        ${di}
        
#if defined(TABLE_FINISH) || defined(PINE_BOARDS)
float fleck(vec2 v){
  vec3 a=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float tooth(vec2 st) {
  vec2 i=floor(st),f=fract(st);
  float fade=1.-smoothstep(.42,1.4,max(fwidth(st.x),fwidth(st.y)));
  f=f*f*(3.-2.*f);
  return fade*(mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
                   mix(fleck(i+vec2(0.,1.)),fleck(i+1.),f.x),f.y)-.5);
}
#endif
#ifdef TABLE_FINISH
vec3 teaFinish(vec3 lit,vec3 p,vec3 n,vec3 v,vec3 r,float day){
  vec3 d=p-vec3(-1.032,.709,-.632);
  float radius=length(d.xz);
  if(d.y<.0001 && radius>.036){
    float cork=tooth(d.xz*740.)+.52*tooth(d.xz*1290.)+.25*tooth(d.xz*190.);
    float edge=smoothstep(.072,.075,radius);
    return lit*max(.28,1.+.51*cork-.18*edge)*(.22+.78*smoothstep(.036,.050,radius));
  }
  if(d.y>.075&&d.y<.082&&radius<.04455&&n.y>.45){
    // Only rays clearing the rim see the valley. Reflections stay local
    // to the cup even with asymmetric eye projections.
    vec2 aperture=d.xz+r.xz*(.096-d.y)/max(.06,r.y);
    float open=1.-smoothstep(.037,.045,length(aperture));
    float grazing=pow(1.-max(0.,dot(n,v)),4.);
    float horizon=smoothstep(.03,.26,r.y)*(1.-smoothstep(.39,.69,r.y));
    vec3 sky=mix(vec3(.08,.068,.047),vec3(.48,.56,.59),horizon);
    vec3 liquid=vec3(.055,.017,.005)*(.48+.52*day);
    liquid+=sky*day*open*(.071+.56*grazing);
    liquid+=vec3(.18,.070,.016)*smoothstep(.040,.044,radius)*(.2+open);
    return liquid*(1.-.38*smoothstep(.038,.044,radius));
  }
  float inside=1.-smoothstep(-.018,.003,dot(d.xz,n.xz));
  float base=smoothstep(.0,.015,d.y);
  float sill=smoothstep(-.02,.16,r.y)*(1.-smoothstep(.34,.56,r.y));
  float stripe=exp(-56.*(r.x+.63)*(r.x+.63))*(1.-smoothstep(-.2,.27,r.z));
  float warm=pow(max(0.,dot(r,normalize(vec3(-.375,.148,.01)-d))),32.);
  vec3 shine=vec3(.31,.39,.45)*day*(.18*sill+.46*stripe);
  shine+=vec3(.45,.22,.068)*warm;
  lit*=mix(.19,1.,base)*(.81+.19*n.y+.18*max(0.,-n.z));
  float band=exp(-36.*(r.x-.33)*(r.x-.33))*smoothstep(.25,.86,r.z);
  shine+=vec3(.098,.116,.123)*band*day*smoothstep(.025,.086,d.y);
  return (lit+shine*base)*mix(1.,.42+.32*smoothstep(.078,.095,d.y),inside);
}
vec3 clothFinish(vec3 lit,vec3 p,vec3 n,vec3 v){
  vec2 uv=mat2(.983844,-.17903,.17903,.983844)*(p.xz+vec2(1.18,.398));
  float h=p.y-.717;
  if(abs(h)<.0101&&uv.x>-.103){
    // Group leaves into lightly compressed signatures. Fine lines
    // disappear before their period drops below two pixels.
    float fibres=tooth(vec2(18.*(uv.x+uv.y),1570.*h));
    float line=abs(fract(h*250.+.5)-.5);
    float crease=(1.-smoothstep(.0,.115,abs(line-.5)))*(1.-smoothstep(.25,.70,fwidth(h)*250.));
    float shadow=smoothstep(.0,.004,.0102-abs(h));
    return lit*(.68+.32*shadow+.41*fibres-.19*crease);
  }
  float cloth=tooth(uv*710.)+.25*tooth(uv*124.);
  float joint=exp(-pow(abs(uv.x+.098)*460.,2.));
  float wear=smoothstep(.0,.004,max(abs(uv.x)-.108,abs(uv.y)-.074));
  lit*=1.+.31*cloth-.34*joint+.18*wear;
  lit+=vec3(.014,.017,.015)*(wear+.5)*pow(max(0.,1.-abs(dot(n,v))),2.);
  // The original foil border is stamped into the cloth. A filtered
  // edge avoids overlapping paper-thin plates at oblique XR angles.
  vec2 rect=abs(uv+vec2(.01234,.00081))-vec2(.0174,.0104);
  float edge=max(rect.x,rect.y);
  float aa=clamp(fwidth(edge),.00014,.002);
  float foil=1.-smoothstep(.00064-aa*.5,.00064+aa*.5,abs(edge));
  return mix(lit,vec3(.278,.163,.058)*(.80+cloth*.34+.18*n.y),foil*step(.013,h));
}
#endif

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
          float corner = min(abs(1.85-p.z), min(p.y+.018, ${L.datum+.033}+${L.grade}*p.z-p.y));
          float shade = mix(1.09,.69,cover) * (.72+.28*smoothstep(.0,.28,corner));
          float contact = 1.;
          float alongWall = abs(p.z-1.86);

          float furniture = min(max(abs(p.x+1.22)-.32,abs(p.z+.54)-.28),
                                max(abs(p.x-${la})-.7325,abs(p.z-${ua})-.267));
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
            vec2 foot=abs(abs(p.xz-vec2(${la},${ua}))-vec2(.64,.214))-.0365;
            contact*=.31+.69*smoothstep(.0,.057,max(foot.x,foot.y));
            vec2 hearth = abs(p.xz-vec2(-2.68,1.415))-vec2(.585,.265);
            contact *= .32+.68*smoothstep(-.04,.22,max(hearth.x,hearth.y));
          }
          if(p.y>.702 && p.y<.705 && p.z<0.) {
            vec2 delta = p.xz + vec2(1.18,.398);
            vec2 local = abs(mat2(.984,-.179,.179,.984)*delta)-vec2(.112,.078);
            float book = max(local.x,local.y);
            float cup = length(p.xz+vec2(1.032,.632))-.075;
            float wick = length(p.xz+vec2(1.407,.642))-.084;
            contact = .16+.84*smoothstep(-.012,.031,wick);
            contact*=.18+.82*smoothstep(-.004,.018,book);
            contact*=.17+.83*smoothstep(-.003,.014,cup);
          }
          if ((abs(p.z+2.36)<.087 || abs(abs(p.x)-3.43)<.075) && p.y>.12 && p.y<.72) {
            float joinery=min(abs(p.y-.65),abs(p.y-.138));
            contact*=.62+.38*smoothstep(.018,.137,joinery);
          }
          // Only near actual interfaces. The air between rafters above
          // each beam remains open to scattered skylight.
          if(p.y>2.30 && p.z<1.87) {
            float depth=${L.datum}+${L.grade}*p.z-p.y;
            float x=abs(p.x);
            float rib=x>3.30?abs(x-${L.postX}):abs(fract(p.x/${L.pitch}+.5)-.5)*${L.pitch};
            float width=x>3.30?.09:.049;
            float plank=1.-smoothstep(.002,.026,abs(depth));
            float flank=1.-smoothstep(.002,.079,abs(rib-width));
            float front=abs(p.z+${-L.front.z})-${L.front.width/2};
            float rear=abs(p.z-${L.wall.z})-${L.wall.width/2};
            float seat=min(max(front,0.)+abs(p.y-${L.front.top}),max(rear,0.)+abs(p.y-${L.wall.top}));
            float joint=(1.-smoothstep(.003,.087,seat))*(1.-smoothstep(width-.01,width+.06,rib));
            float post=abs(x-${L.postX});
            float cap=min(max(abs(p.z+${-L.postZ})-.12,0.)+abs(p.y-${L.front.bottom}),max(abs(p.z-${L.midZ})-.12,0.)+abs(depth-${L.edgeDepth}));
            float brace=min(max(abs(x-2.65)-.093,0.)+abs(p.y-${L.front.bottom})+max(abs(p.z+2.36)-.061,0.),
                            max(abs(p.z+1.56)-.083,0.)+abs(depth-${L.edgeDepth})+max(post-.06,0.));
            contact *= .74+.26*smoothstep(.0,.058,brace);
            float pad=(1.-smoothstep(.002,.08,cap))*(1.-smoothstep(.104,.16,post));
            contact *= 1.-max(.31*plank*flank,max(.39*joint,.36*pad));
          }
          if(p.y>.797 && p.y<.802 && p.z>1.6) {
            contact *= .19+.81*smoothstep(.045,.106,length(p.xz-vec2(.223,1.724)));
          }
          if(alongWall<.045) {
            vec2 plate=abs(p.xy-vec2(-.402,1.776))-vec2(.047,.251);
            contact*=.4+.6*smoothstep(.0,.041,length(max(plate,vec2(0.))));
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
             4.5 * lamp(vec3(1.28,1.81,3.40)-p,n,.63) * (1.-.73*smoothstep(1.7,2.1,p.y)), indoors);
          if(p.z>2.16 && p.z<7.08 && abs(p.x)<3.98 && p.y<2.81){
            vec3 delta=vec3(2.24,.73,5.41)-p;
            float nearby=1.-smoothstep(1.44,3.06,length(delta));
            float front=1.-smoothstep(5.33,5.90,p.z);
            // Only a little bounce reaches the wall beyond the iron cheeks.
            float bounce=.24+.45*smoothstep(.26,.85,abs(delta.x));
            float spill=nearby*mix(bounce,1.,front);
            float energy=fireFlux(p);
            float center=dot(spillPair.xz,spillPair.yw)/(spillPair.y+spillPair.w);
            delta.xy+=spill*vec2(center,.14*energy);
            // The ember bed damps the fastest variations on indirect surfaces.
            float glow=spill*energy*mix(.48,1.,smoothstep(.05,.44,p.y));
            float bounceLight=nearby*(1.-front)*bounce;
            float wrap=(.14+.25*max(0.,-n.z))*bounceLight;
            float floorLight=.09*max(n.y,0.)*front*nearby;

            float pool=lamp(delta,n,.56)*(2.90+2.64*glow)+
              (wrap+floorLight)*(.59+.65*glow);
            vec3 tint=vec3(.97,.49+.18*glow,.18+.093*glow);
            outgoingLight+=diffuseColor.rgb*tint*pool*smoothstep(2.16,2.84,p.z);
            if(p.y<.05){
              vec2 tableFeet=abs(p.xz-vec2(1.2825,3.4175))-vec2(.8375,.2375);
              vec2 seatFeet=abs(p.xz-vec2(1.596,4.05))-vec2(.202,.162);
              contact*=.28+.72*smoothstep(.0,.105,min(length(tableFeet)-.039,length(seatFeet)-.021));
              vec2 slab=abs(p.xz-vec2(2.24,5.81))-vec2(.535,.52);
              contact*=.24+.76*smoothstep(.0,.126,max(slab.x,slab.y));
            }
          }
          outgoingLight += diffuseColor.rgb * vec3(.95,.56,.23)*warm + shine*(1.-indoors);
          if(p.z>1.70 && p.z<1.829 && p.x<-.78 && p.x>-1.74){
            bool latch=abs(p.x+.875)<.16 && abs(p.y-1.)<.14;
            bool hinge=abs(p.x+1.659)<.065;
            if(metalness>.1 && (latch||hinge)){
              float wear=sin(137.*p.y+sin(203.*p.x))*sin(109.*p.z-73.*p.x);
              float glint=exp(-36.*pow2(refl.y-.08));
              float rim=exp(-61.*pow2(refl.y-.68))*smoothstep(.03,.29,n.y);
              outgoingLight*=latch?vec3(.59,.58,.56):vec3(.52,.55,.58);
              outgoingLight*=1.+.072*wear;
              outgoingLight+=(latch?1.:.35)*(vec3(.115,.121,.13)*glint*(.23+porchDay)
                     +vec3(.27,.216,.145)*rim+vec3(.25,.147,.065)*pow(sconce,19.));
              // Recessed, stepped keyway confined to the cylinder face.
              vec2 q=p.xy+vec2(.875,-.965);
              if(length(q)<.0115 && abs(p.z-1.8016)<.00035){
                float ward=smoothstep(-.0015,.0005,q.y)-smoothstep(.001,.003,q.y);
                float cut=max(abs(q.x-.0013*ward)-.00165,abs(q.y)-.0071);
                float aa=clamp(fwidth(cut),.00012,.0013);
                outgoingLight*=.029+.971*smoothstep(-aa,aa,cut);
              }
            }
            if(p.z>1.821 && latch){
              vec2 edge=abs(p.xy+vec2(.875,-1.))-vec2(.035,.129);
              contact*=.42+.58*smoothstep(.0,.016,length(max(edge,vec2(0.))));
            }
          }
          #ifdef PINE_BOARDS
            if(p.y>.851 && p.y<.854 && p.z>3.20 && p.z<3.62){
              vec2 book=abs(mat2(.9928,.1197,-.1197,.9928)*(p.xz-vec2(.795,3.405)))-vec2(.1195,.089);
              contact*=.34+.66*smoothstep(.0,.041,max(book.x,book.y));
            }
            // Small occlusion pockets where the stiles meet the rails.
            if(p.z>1.68 && p.z<1.92 && p.y<2.20){
              float span=abs(p.x-.90);
              float mullion=min(abs(span-.32),abs(span-.91))-.020;
              float upright=min(mullion,abs(span-.98)-.0585);
              float seat=min(abs(p.y-.801),abs(p.y-2.1195));
              float doorSeat=min(abs(p.y-.0615),abs(p.y-2.155));
              float joint=min(max(0.,upright)+seat,max(0.,abs(abs(p.x+1.25)-.53)-.063)+doorSeat);
              joint=min(joint,max(0.,mullion)+abs(abs(p.y-1.535)-.0205));
              contact*=.73+.27*smoothstep(.001,.033,joint);
            }
            if(p.y>.655 && p.y<.704 && abs(p.x+1.22)<.365 && abs(p.z+.54)<.312){
              // Follow the five boards, including the exposed end grain.
              vec2 wood=vec2(p.x+p.y*abs(n.x),p.z+p.y*abs(n.z));
              float offset=tooth(wood*vec2(6.,28.));
              wood.y+=.007*offset;
              float grain=tooth(wood*vec2(11.,415.))+.6*tooth(wood*vec2(62.,1080.));
              float lip=abs(fract((p.z+.54)*8.+.5)-.5);
              float edge=smoothstep(.443,.491,lip);
              outgoingLight*=1.+.19*grain+.075*offset-.13*edge;
            }
          #endif
          #ifdef TABLE_FINISH
            if(p.y>.853 && p.y<.969 && abs(p.x-.795)<.16 && abs(p.z-3.405)<.135 && diffuseColor.r>.45){
              // Filter the fine page edges out at normal viewing distances.
              float pitch=p.y*428.;
              outgoingLight*=.91+.083*sin(pitch*6.283)*(1.-smoothstep(.23,.65,fwidth(pitch)));
            }
            if(p.z>6.64 && p.z<6.71 && p.y>.77 && p.y<2.40 && abs(p.x-.12)<1.06){
              float spine=mod(p.y-.7825,.406);
              contact*=.54+.46*smoothstep(.0,.032,spine);
            }
            // The sill pot has a satin glaze, an unglazed foot and a dark soil bed.
            if(p.y>.8 && p.y<.933 && abs(p.x-.223)<.076 && abs(p.z-1.724)<.076){
              vec3 pot=p-vec3(.223,.801,1.724);
              float r=length(pot.xz);
              float grain=tooth(pot.xy*190.+pot.z*51.);
              if(r<.057 && pot.y>.098){
                outgoingLight*=.62+.61*grain;
              } else {
                float glaze=smoothstep(.013,.021,pot.y);
                float sky=smoothstep(-.12,.17,refl.y)*(1.-smoothstep(.19,.54,refl.y));
                float rim=pow(1.-clamp(dot(view,n),0.,1.),3.);
                outgoingLight*=.76+.14*grain+.16*glaze;
                outgoingLight+=glaze*vec3(.72,.87,1.)*(.018+.075*rim)*sky*porchDay;
                outgoingLight*=.34+.66*smoothstep(.001,.024,pot.y);
              }
            }
            if(p.y>.7025 && p.y<.807 && abs(p.x+1.032)<.09 && abs(p.z+.632)<.078)
              outgoingLight=teaFinish(outgoingLight,p,n,view,refl,porchDay);
            if(p.y>.7025 && p.y<.732 && abs(p.x+1.18)<.13 && abs(p.z+.398)<.101)
              outgoingLight=clothFinish(outgoingLight,p,n,view);
          #endif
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
        `)},n}return{timber:c({map:r,normalMap:i,normalScale:new F(.66,.66),roughnessMap:a,color:new k(1.96,1.86,1.82),roughness:1}),pine:c({defines:{PINE_BOARDS:1},map:s,roughness:.64,color:new k(1.47,1.87,2.15)}),paint:c({roughness:.7,defines:{TABLE_FINISH:1}}),metal:c({roughness:.34,metalness:.47}),glass:function(e){return new u({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
      varying vec3 world;
      void main(){
        world = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
      }`,fragmentShader:`
      uniform float porchDay;
      varying vec3 world;
      void main(){
        vec3 ray = normalize(world-cameraPosition);
        // Reflected ray from this eye, evaluated at the front posts.
        vec2 hit = world.xy + ray.xy * ((world.z+${-L.postZ}) / max(.05,ray.z));
        // Project the beam underside into the reflected eye at rail depth.
        float clear = smoothstep(.65,.99,hit.y)*(1.-smoothstep(${L.front.bottom-.175},${L.front.bottom+.125},hit.y));
        float highland = .09 + .028*sin(hit.x*1.85) + .01*sin(hit.x*5.1) + .004*sin(hit.x*16.);
        float ridge = smoothstep(highland-.02,highland+.025,ray.y);
        float post = 1.-smoothstep(.074,.133,abs(abs(hit.x)-${L.postX}));
        float fresnel = .039 + .96*pow(1.-clamp(ray.z,0.,1.),5.);
        float span=abs(world.x-.90);
        float edge=min(min(abs(span-.32)-.020,.89-span),min(abs(world.y-1.535)-.0205,min(world.y-.801,2.1195-world.y)));
        float reveal=mix(.58,1.,smoothstep(.0,.028,edge));
        float look = clear * (1.-.87*post) * (.36 + .64*ridge);
        vec3 reflection = mix(vec3(.072,.087,.085),vec3(.814,.92,1.),look);
        gl_FragColor = vec4(reflection, min(.16,.027+1.9*fresnel+.047*look)*reveal*(.16+.84*porchDay));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}(t),cut:c({map:function(){let e=new Uint8Array(65536),t=2804;for(let n=0;n<16384;n++){let r=n%128/128-.53,i=Math.floor(n/128)/128-.55,a=Math.atan2(i,r),o=Math.hypot(r,i),s=(t=t*16807%0x7fffffff)/0x7fffffff,c=o*(103+2.77*Math.sin(a*4))+Math.sin(o*72)+s*.64,l=(.5+.5*Math.sin(c))**5,u=(Math.abs(Math.sin(a*2.5+Math.sin(o*43)*.06))<.026&&o>.16?.49:1)*(.96+.155*s-.19*l-.35*o*o);e.set([192*u,154*u,118*u,255],n*4)}let n=new ce(e,128,128);return n.colorSpace=d,n.minFilter=cn,n.magFilter=oe,n.generateMipmaps=!0,n.needsUpdate=!0,n}(),roughness:.92}),light:new u({vertexShader:ci,fragmentShader:`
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
    }`}),lantern:function(e){return new u({vertexColors:!0,uniforms:{day:e.porchDay},vertexShader:ci.replace(`void main(){`,`varying vec3 coat; void main(){coat=color;`),fragmentShader:`
    varying vec3 pos,norm,coat;
    uniform float day;
    void main(){
      bool wall=pos.z>0.;
      vec3 p=wall?(pos-vec3(-.402,1.76,1.613))/1.21:
                  (pos-vec3(-1.407,.857,-.642))/1.02;
      vec3 v=normalize(cameraPosition-pos), n=normalize(norm);
      vec3 r=reflect(-v,n);
      float facing=clamp(dot(n,v),0.,1.);
      float rim=pow(1.-facing,3.);
      float h=p.y;
      vec3 warm=vec3(1.,.51,.177);
      float window=pow(max(0.,dot(r,normalize(vec3(.58,.36,-.73)))),12.);
      vec3 c;
      if(coat.r<.001){
        // Approximate an enclosed vertical electric source seen through
        // ground glass. The longer grazing path and sockets absorb light.
        float t=clamp(dot(p.xz,v.xz)/max(.12,dot(v.xz,v.xz)),0.,.08);
        vec3 q=p-t*v;
        float core=exp(-dot(q.xz,q.xz)*2210.-pow(max(0.,abs(q.y+.007)-.016)*44.,2.));
        float scatter=exp(-pow(abs(h+.008)*15.,2.));
        float seat=smoothstep(-.065,-.032,h)*(1.-smoothstep(.030,.064,h));
        float transmit=exp(-.38/max(.09,facing));
        vec3 milk=mix(vec3(.41,.14,.037),vec3(1.22,.532,.143),scatter);
        c=(milk*(.35+.85*transmit)+vec3(1.65,1.25,.64)*core*transmit)*(.32+.68*seat);
        c+=vec3(.24,.265,.29)*day*(window*.58+rim*.35);
        // Diffuse return at the thick lip and a soft reflection of the opening.
        float lip=smoothstep(.52,.94,rim);
        float streak=exp(-pow(abs(r.x+.73)*9.,2.))*smoothstep(.17,.5,-r.z);
        c+=vec3(.16,.125,.086)*rim+vec3(.116,.119,.131)*(lip+.74*day*streak);
        c*=1.+.012*sin(536.*p.y+sin(321.*p.x))*sin(454.*p.z+sin(587.*p.y));
      }else{
        // Broad, low-contrast sky reflections on blued iron and worn brass.
        float patina=sin(193.*p.x+sin(141.*p.z))*sin(214.*p.y-71.*p.z);
        float sky=smoothstep(-.22,.58,r.y);
        float up=.5+.5*n.y;
        float inside=max(0.,dot(n,normalize(vec3(-p.x,-h*.66,-p.z))));
        float nearBulb=1.-smoothstep(.068,.151,abs(h));
        float edge=exp(-pow(abs(h+.078)*89.,2.))+exp(-pow(abs(h-.066)*97.,2.));
        float rolled=pow(1.-abs(n.y-.42)*.65,8.);
        float gleam=pow(max(0.,dot(r,normalize(vec3(-.60,.14,-.78)))),22.);
        float burnish=.78+.16*patina+.14*up;
        c=coat*(.16+day*(.055+.09*up))*burnish;
        c+=coat*warm*(.07+.60*inside*nearBulb);
        c+=vec3(.028,.035,.048)*day*(.22*sky+.63*window+.3*rim+1.18*gleam);
        c+=warm*(nearBulb*(.003+.12*inside*inside)+.022*edge*rim);
        c+=vec3(.057,.037,.019)*burnish*(.18+.82*day)*rolled;
        if(wall){
          float bounce=.009+.018*max(0.,n.z)+.006*up;
          c+=vec3(1.,.61,.31)*bounce*smoothstep(.11,.17,abs(h));
          c*=1.-.23*smoothstep(.10,.17,p.z);
        } else c*=.34+.66*smoothstep(-.151,-.137,h);
        c+=vec3(.028,.020,.013)*smoothstep(.145,.17,h)*(.23+.77*rim);
      }
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}(t),linen:function(e){return new u({side:2,uniforms:{weave:{value:function(){let e=new Uint8Array(65536),t=815,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff-.5,r=Array.from({length:128},n);for(let t=0;t<256;t++)for(let i=0;i<256;i++){let a=i>>2,o=t>>2,s=1.5-Math.abs(i%4-1.5),c=1.5-Math.abs(t%4-1.5);e[t*256+i]=90+32*(r[a]+r[o+64])+38*n()+((a+o)%2?69*s+11*c:69*c+11*s)}let i=new ce(e,256,256,x);return i.wrapS=i.wrapT=C,i.generateMipmaps=!0,i.minFilter=cn,i.magFilter=oe,i.needsUpdate=!0,i}()},day:e.porchDay},vertexShader:ci,fragmentShader:`
    varying vec3 pos, norm;
    varying vec2 st;
    uniform sampler2D weave;
    uniform float day;
    // Local coordinates of the woven loop, matching curtains() in cabin.js.
    float sashHeight(vec3 c){
      return c.y+.125*c.x-.18*c.z-.72*c.x*c.x;
    }
    float sashShadow(vec3 c,vec2 radii,vec3 toLamp){
      // Trace towards the pendant until the ray leaves the elliptical bundle.
      // Only the 42 mm strip between the two hems can shade the fabric.
      vec2 o=c.xz/radii, d=toLamp.xz/radii;
      float a=dot(d,d), b=dot(o,d);
      float travel=max(0.,sqrt(max(0.,b*b+a*(1.-dot(o,o))))-b)/a;
      float delta=abs(sashHeight(c+travel*toLamp))-.021;
      float blur=.003+.24*travel;
      return 1.-smoothstep(-blur,blur,delta);
    }
    void main(){
      bool band=st.x>1.5;
      vec2 q=band ? st-vec2(2.,0.) : st;
      vec2 lengthUV=band?q*vec2(.42,.042):vec2(q.x*.84,pos.y+.008*sin(q.x*13.));
      lengthUV.y+=.003*sin(17.*lengthUV.x+pos.y*6.);
      float thread=texture2D(weave,lengthUV/.172).r-.51;
      float dist=min(q.x,1.-q.x)*(band?.42:.84);
      float edge=min(dist,min(q.y,1.-q.y)*(band?.042:1.454));
      float aa=max(fwidth(edge),.0004);
      float hem=1.-smoothstep(.009-aa,.009+aa,edge);
      float seam=1.-smoothstep(.0005,.0009+aa,abs(edge-.007));
      vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
      vec3 v=normalize(cameraPosition-pos);
      vec3 indoor=normalize(vec3(1.28,1.81,3.4)-pos);
      float fold=smoothstep(2.008,2.152,pos.z);
      float shelter=1.-.61*fold;
      // Contact peaks on proud folds. Recessed linen sees a softer shadow.
      float contact=0., blocked=0.;
      if(!band && abs(pos.y-1.28)<.19){
        bool right=pos.x<.9;
        vec3 c=vec3(right?pos.x-.026:1.787-pos.x,
                    pos.y-(right?1.265:1.302),pos.z-2.079);
        vec2 radii=vec2(right?.085:.078,.051);
        float gap=abs(1.-length(c.xz/radii))*.057;
        float edgeY=abs(sashHeight(c))-.021;
        float penumbra=.004+.54*gap;
        contact=(1.-smoothstep(-.002,penumbra+.007,edgeY))*exp(-gap*62.);
        float inside=1.-smoothstep(.94,1.12,length(c.xz/radii));
        blocked=sashShadow(c,radii,vec3(right?indoor.x:-indoor.x,indoor.yz))*inside;
      }
      float border=smoothstep(.004,.115,min(pos.y-.746,2.255-pos.y));
      float doubleLayer=band?1.:hem;
      // Broad diffuse response plus light scattered through the thinner folds.
      float scatter=(.28+.72*max(0.,-dot(n,indoor)))*(.95-.75*doubleLayer);
      float sheen=.003*pow(1.-min(abs(dot(n,v)),1.),3.);
      vec3 light=vec3(.076,.073,.069)*(.49+.51*day)*(.72+.28*abs(n.z))
               +vec3(1.,.563,.26)*(.055+.149*scatter)+sheen;
      light*=.57+.43*border;
      if(band){
        // Outside of the loop faces the window, not a recessed pleat.
        float sky=max(dot(n,normalize(vec3(-.18,.62,-1.))),0.);
        float lip=smoothstep(.85,1.,q.y)-smoothstep(.84,1.,1.-q.y);
        light*=gl_FrontFacing ? (.59+.42*sky+.105*lip) : .39;
      }else{
        light-=vec3(1.,.563,.26)*(.012+.096*scatter)*blocked;
        light*=shelter*(1.-.44*contact);
      }
      vec3 dye=band?vec3(.50,.328,.192):vec3(.58,.50,.37);
      vec3 c=dye*light*(1.+thread*(band?.58:.97)-(band?.085:.19)*hem+seam*(band?.28:.26));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}(t),embers:ti(t)}}function ta(e,t){let n=new Y(e.map(([e,t])=>new F(e,t))),r=t-2*z,i=new te(n,{depth:r,bevelThickness:z,bevelSize:z,bevelSegments:1,steps:1}).translate(0,0,-r/2).rotateY(-Math.PI/2);if(e.length===4){let n=i.attributes.position,[[r],,a,o]=e,s=(o[1]-a[1])/(o[0]-a[0]);for(let e=0;e<n.count;e++)Math.abs(n.getX(e))>=t/2-1e-4||(n.getZ(e)<r+.01?n.setZ(e,r-z):n.setY(e,a[1]+z+(n.getZ(e)-a[0])*s));i.computeVertexNormals()}return{geometry:i,profile:e,width:t}}var U=4537908,W=0xceba9f,na=[Math.PI*.5,0,0],ra=[0,0,Math.PI*.5];function ia({box:e,tube:t,pin:n,batch:r,random:i,member:a,extraWood:o}){e([7.18,.12,4.49],[0,-.115,-.255],`paint`,2235159);for(let t=0;t<30;t++){let r=-2.425+t*.15,a=[-1.45,.72,-.62,1.63,.01][t%5];for(let[t,n]of[[-3.6,a],[a,3.6]])e([n-t-.003,.052,.146],[(t+n)*.5,-.027+.001*i(),r],`timber`,0xffffff,.003);for(let e of[a-.028,a+.028,-2.86,2.86])for(let t of[-.043,.043])n(e,4e-4,r+t)}let{front:s,wall:c,postZ:l,midZ:u,postX:d,cap:f}=L,p=ta(en(L.edgeDepth),.18),m=ta(tn(!0),.12),h=ta(tn(!1),.122);for(let n of[-1,1]){let r=n*d,i=s.bottom-f,o=ct(u)-f;e([.194,i+.03,.194],[r,(i-.03)/2,l],`timber`,W,.009),e([.171,o+.015,.18],[r,(o-.015)/2,u],`timber`,W,.007);for(let n of[-2.36,.11]){e([.208,.14,.208],[r,.072,n],`metal`,U,.005),e([.201,.037,.201],[r,.158,n],`timber`,W,.003);for(let e of[.04,.116])t(.014,.218,[r,e,n],7759448,`metal`,ra,.014,6);let a=n===u;e([.23,f,.24],[r,(a?o:i)+f/2,n],`timber`,W,.004,null,a),e([.184,.79,.184],[r,-.421,n],`paint`,3156258)}a(p,[r,0,0],0,W),a(m,[r,0,0],0,W,!0),a(h,[0,0,l],-n*Math.PI/2,W,!0),e([.142,.081,4.23],[r,.759,-.21],`timber`,0xffecd4,.008),e([.07,.101,4.23],[r,.671,-.21],`timber`,W,.004),e([.07,.07,4.23],[r,.127,-.21],`timber`,W,.005);for(let t=1;t<=23;t++)e([.038,.497,.039],[r,.39,-2.34+t*.174],`timber`,W,.003)}e([7.34,s.top-s.bottom,s.width],[0,(s.top+s.bottom)/2,s.z],`timber`,W,.006);for(let n of[-1.17,1.17]){e([.117,.739,.117],[n,.367,-2.36],`timber`,W,.007),e([.135,.128,.135],[n,.064,-2.36],`metal`,U,.002);for(let e of[.049,.59,.674])t(.013,.145,[n,e,-2.36],U,`metal`,na,.013,6)}e([6.79,.079,.074],[0,.668,-2.36],`timber`,W,.004),e([6.79,.033,.1],[0,.716,-2.36],`timber`,W,.004),e([6.79,.076,.076],[0,.108,-2.36],`timber`,W,.005);for(let n of[-2.29,0,2.29]){e([2.286,.07,.154],[n,.765,-2.36],`timber`,0xffefda,.008);for(let r of[-1,1]){for(let e of[-1,1])t(.009,.009,[n+r*1.075,.796,-2.36+e*.044],0xcda67d,`pine`);for(let t=1;t<=6;t++)e([.041,.5,.041],[n+r*(t-.5)*.169,.386,-2.36],`timber`,W,.003)}}let g=[-Math.atan(L.grade),0,0],_=(L.fasciaZ+1.87)/2,v=Math.hypot(1,L.grade);e([7.76,.09,(1.87-L.fasciaZ)*v],[0,R(_)+.091*v,_],`paint`,2366226,0,g);function y(t){let n=-2.76+t*.19,r=Math.max(n-.093,L.fasciaZ+.027),i=Math.min(n+.093,1.853),a=(r+i)/2;e([7.7,.046,(i-r)*v],[0,R(a)+.023*v,a],`timber`,0xebd4ba,.0015,g)}for(let e=0;e<25;e++)y(e);y(-1),o(()=>{y(-2),y(-3)});let b=ta(en(L.depth),.098);for(let e=-4;e<=4;e++)a(b,[e*L.pitch,0,0],0,0xe2c3a5);e([7.768,.146,L.fasciaDepth],[0,dt+.073,L.fasciaZ],`timber`,W,.003),e([7.8,.034,.075],[0,dt+.163,L.fasciaZ-.022],`metal`,U,.002),r(`Porch`)}function aa({box:e,tube:t,lathe:n,finish:r,fine:i},a){let o=9859141,s=0xae8150,c=5589821,l=a-.454,u=a+.375,d=i?32:20;function f(n,r,i,a,o){t(.0044,.0016,[n,r,i-4e-4],a,`metal`,na,.0039,12),e([.006,.001,45e-5],[n,r,i-.00128],`paint`,2367e3,0,[0,0,o])}for(let n of[.369,1.099,1.873]){e([.004,.102,.054],[-1.7155,n,1.834],`metal`,U,.001);for(let r of[-1,1])e([.014,.028,.007],[l-.007,n+r*.0365,1.808],`metal`,U,.001),t(.0095,.029,[l,n+r*.0365,1.806],c,`metal`,null,.0095,16),t(.008,.0035,[l,n+r*.052,1.806],c,`metal`,null,.008,14);t(.0097,.041,[l,n,1.806],c,`metal`,null,.0097,16),t(.005,.105,[l,n,1.806],U),e([.1,.039,.005],[l+.056,n,1.8195],`metal`,U,.0018),e([.012,.038,.01],[l+.009,n,1.814],`metal`,c,.001),f(l+.03,n,1.817,7824975,.38),f(l+.083,n,1.817,7824975,-.68)}let p=1.813;e([.07,.258,.009],[u,1,1.8175],`metal`,7689526,.0043),f(u,.888,p,o,-.51),f(u,1.112,p,o,.3);function m(e,t,r){n(t.map(([e,t])=>[e*.001,t*.001]),[u,e,p],`metal`,r,[-Math.PI/2,0,0],d)}let h=[[0,-.5],[24,-.5],[25,1],[24,3],[22,4],[20,4],[19,5],[18,7],[16,8],[0,8]];m(.965,h,o),m(.965,[[0,7],[14,7],[14,9],[13.2,9.7],[0,9.7]],U),m(.965,[[0,9],[11.8,9],[11.8,10.5],[10.9,11.4],[0,11.4]],s),m(1.057,h,o),m(1.057,[[0,7],[15,7],[16,9],[16,11],[14,12],[13,18],[12,20],[0,20]],s);let g=new se([[0,0,15],[0,0,41],[-2,0,53],[-9,0,61],[-20,0,64],[-45,1,65],[-88,2.4,65],[-122,2.4,63]].map(([e,t,n])=>new M(e*.001,t*.001,-n*.001)));r(new re(g,i?27:18,.0125,i?16:12,!1),`metal`,[u,1.057,p],s),n([[.012,.116],[.0129,.118],[.0138,.121],[.0136,.124],[.012,.126],[.008,.128],[0,.129]],[u,1.0594,1.75],`metal`,o,[0,0,Math.PI/2],d)}function oa({lathe:e,tube:t,box:n,finish:r,fine:i},a,o,s,c){let l=c*.001,u=3485481,d=5392444,f=9988921,p=(e,t,n)=>[a+l*e,o+l*t,s+l*n];function m(t,n=d){e(t.map(([e,t])=>[e*l,t*l]),p(0,0,0),`lantern`,n,null,i?36:26)}function h(e,n,r,a,o,s,c){t(a*l,o*l,p(e,n,r),s,`lantern`,c,a*l,i?12:9)}m([[0,-151],[80,-151],[85,-150],[88,-147],[88,-143],[86,-141],[81,-140],[78,-137],[76,-130],[76,-120],[75,-115],[71,-109],[63,-104],[58,-98],[58,-89],[62,-86],[73,-85],[77,-82],[77,-78],[74,-76],[63,-75],[60,-71],[59,-64],[0,-64]]),m([[74,-126],[76.5,-125],[77,-124],[76.5,-122],[74,-122]],f),m([[57,-71],[61,-70],[62,-67],[61,-64],[55,-63],[0,-63]],u),m([[0,-66],[49,-66],[54,-62],[59,-54],[63,-43],[65,-30],[65,-16],[64,-3],[61,17],[56,40],[53,55],[53,68],[0,68]],0),m([[0,62],[60,62],[63,64],[81,64],[85,65],[86,68],[84,71],[76,73],[66,77],[58,83],[54,90],[53,93],[51,94],[50,96],[50,122],[49,126],[46,129],[0,129]],u),m([[49,99],[51,99],[52,100],[52,102],[50,103],[49,103]],f),m([[0,128],[55,128],[61,130],[63,132],[63,135],[60,137],[48,139],[34,144],[25,149],[22,153],[22,157],[19,159],[0,159]]);for(let e of[-1,1]){for(let t of[-1,1]){h(50*e,-6,50*t,1.85,147,u);for(let n of[-75,62])h(50*e,n,50*t,3.15,6,d)}h(74*e,-6,0,4,148,d);for(let t of[-75,61])h(74*e,t,0,5.7,10,u);n([9*l,14*l,13*l],p(20*e,161,0),`lantern`,u,1.6*l),h(20*e,165,0,3.6,16,f,na),h(24*e,171,0,2.45,13,d)}r(new rn(24*l,2.5*l,i?8:6,i?24:16,Math.PI),`lantern`,p(0,177,0),d)}function sa({lathe:e,finish:t,fine:n}){let r=[-1.032,.709,-.632],i=0xd4d5c9,a=(t,i)=>e(t.map(([e,t])=>[e*.001,t*.001]),r,`paint`,i,null,n?48:32);a([[0,-6],[73,-6],[74.7,-5.4],[75,-4.7],[75,-1.3],[74.5,-.5],[73.4,0],[0,0]],9529674),a([[0,1.4],[31,1.4],[34,0],[36,0],[38,1],[40,3.5],[41,7],[41.4,12],[46.7,92],[46.7,94],[45,94],[39.7,12],[39,8],[36,5],[33,4],[0,4]],i),a([[45.8,90],[47,90],[48.9,91.2],[49.6,93.4],[49.3,95],[48.1,96.5],[46.1,97],[44.6,96.6],[43.4,95.2],[43.2,93.6],[44,91.6],[45.8,90]],2111810);let o=new se([[42,79],[55,80],[73,74],[79,61],[78,44],[70,30],[56,22],[40,21]].map(([e,t])=>new M(e*.001,t*.001,0)));t(new re(o,n?28:18,.0043,n?12:8,!1).scale(1,1,1.52),`paint`,r,i);for(let[e,a]of[[.045,.079],[.0413,.021]])t(new ee(.008,n?16:10,8).scale(.51,.93,1.06),`paint`,[r[0]+e,r[1]+a,r[2]],i);a([[0,76],[44.5,76],[44.4,80.8],[43.6,79.7],[42.6,79.1],[40.8,78.8],[0,78.8]],4464659)}function ca({box:e,finish:t,fine:n}){let r=[0,-.18,0],i=(e,t)=>[-1.18+e*Math.cos(.18),t,-.398+e*Math.sin(.18)];for(let t of[.705,.729])e([.224,.004,.156],i(0,t),`paint`,3493447,.0018,r);for(let t=0;t<5;t++){let n=[4e-4,9e-4,3e-4,7e-4,45e-5][t];e([.214-n,.004,.151-n],i(.001-n*.5,.709+t*.004),`paint`,t%2?0xc3b59a:0xb9aa90,35e-5,r)}t(new et(.011,.027,.155,n?2:1,.004),`paint`,i(-.108,.717),3163708,r)}var la=2.565,ua=1.25;function da({box:e,tube:t,lathe:n,batch:r,random:i,finish:a,extraWood:o}){e([7.94,.12,5.22],[0,-.024,4.54],`pine`,W),e([7.94,.16,5.22],[0,2.89,4.54],`pine`,W),e([7.97,3,.1],[0,1.42,7.1],`paint`,3679248);for(let t=0;t<20;t++)e([7.94,.139,.066],[0,.1+t*.142,7.025],`pine`,0xedcfab);for(let t=-2;t<=2;t++)e([.147,.184,5.2],[t*1.43,2.745,4.52],`timber`,W);for(let t=0;t<=3;t++){let n=.76+t*.406;e([2.11,.045,.325],[.12,n,6.821],`pine`,W);let r=-.82;for(;r<1.025;){let t=.043+.061*i(),o=.154+.185*i();if(i()<.13){r+=.12;continue}let s=[7374470,8670780,7557704,0xa57b4a,6115906][Math.floor(i()*5)],c=.5+.5*Math.sin(132*r+21*o),l=6.701+.02*c,u=n+.023,d=new st(t,o,4,1),f=d.attributes.position;for(let e=0;e<f.count;e++){let n=f.getX(e)/t;f.setZ(e,-.027*n*n)}d.computeVertexNormals(),a(d,`paint`,[r,u+o/2,l],s,[0,Math.PI,0]),e([t,o,.15],[r,u+o/2,l+.083],`paint`,s);let p=(n,i)=>e([t*.86,i,.003],[r,u+o*n,l-.001],`paint`,c>.46?0xc59859:0x9e866b);c>.24&&p(.76+.1*c,.004+.007*c),c<.56&&p(.13,.006),c>.78&&p(.74,.003),r+=t+.011}}for(let t of[-.955,1.2])e([.06,2.35,.37],[t,1.17,6.81],`pine`,W);t(.006,.798,[1.28,2.42,3.4],U),t(.042,.12,[1.28,2.016,3.4],0xc69455),n([[0,-.099],[.269,-.096],[.263,-.088],[.152,-.029],[.128,.064],[.054,.116],[0,.116]],[1.28,1.902,3.4],`metal`,5457452),n([[0,-.052],[.042,-.036],[.064,-.018],[.057,.019],[.027,.067],[0,.07]],[1.28,1.79,3.4],`light`,0xffffff),t(.237,.004,[1.28,1.8,3.4],0xffffff,`light`,null,.237,32),e([1.86,.067,.62],[1.27,.82,3.406],`pine`,W,.007);for(let t of[.445,2.12])for(let n of[3.18,3.655])e([.076,.7505,.076],[t,.41125,n],`pine`,W);for(let n of[-1,1]){let r=1.596+n*.202;for(let t of[-1,1])e([.041,.4585,.041],[r,.26525,4.05+t*.162],`pine`,W);t(.018,.534,[r,.762,4.264],0xad876d,`pine`,[.172,0,0])}e([.474,.043,.421],[1.596,.516,4.05],`pine`,W,.005),e([.452,.112,.039],[1.596,.992,4.31],`pine`,W,.012);for(let e=-2;e<=2;e++)t(.012,.487,[1.596+e*.059,.753,4.26],0xb98669,`pine`,[.191,0,0]);o(()=>{for(let t of[-1,1])e([1.599,.06,.027],[1.2825,.7565,3.4175+t*.2375],`pine`,W,.003),e([.027,.06,.399],[1.2825+t*.8375,.7565,3.4175],`pine`,W,.003),e([.363,.043,.021],[1.596,.473,4.05+t*.162],`pine`,W,.002),e([.021,.043,.283],[1.596+t*.202,.473,4.05],`pine`,W,.002)});let s=.8535;for(let[t,n,r,i,a,o]of[[.239,.178,.044,-.12,0,6047806],[.209,.154,.032,.146,.009,4602677],[.222,.164,.038,.332,-.005,6568479]]){let c=.795+a,l=s+r/2,u=r-.007;e([t-.014,u,n-.009],[c,l,3.405],`paint`,0xd5c4a4,.0018,[0,i,0]);for(let a of[-1,1])e([t,.0035,n],[c,l+a*(r-.0035)/2,3.405],`paint`,o,.0015,[0,i,0]);let d=t/2-.004;e([.009,r,n],[c+Math.cos(i)*d,l,3.405-Math.sin(i)*d],`paint`,o,.004,[0,i,0]),s+=r}ni({box:e,tube:t,finish:a,random:i}),r(`Interior & facade`,!0)}async function eo(e,t){let n={burn:{value:ur(0)},tongues:{value:dr.map(()=>new P)},spillPair:{value:new P},porchWet:{value:0},porchDay:{value:1}},r=await ea(t,n),i=new ot;i.name=`Pine lodge`;let o=function(e,t,n){let r=n===`high`,i=33011,o=()=>(i=i*16807%0x7fffffff)/0x7fffffff,s=new Map;function c(e,t,n,r,i){let a=e.index?e.toNonIndexed():e;i&&a.applyMatrix4(new p().makeRotationFromEuler(new A(...i))),a.translate(...n);let c=new k(r);(t===`timber`||t===`pine`||t===`cut`)&&c.multiplyScalar(.79+o()*.38);let l=new Float32Array(a.attributes.position.count*3);for(let e=0;e<l.length;e+=3)c.toArray(l,e);a.setAttribute(`color`,new ue(l,3)),s.has(t)||s.set(t,[]),s.get(t).push(a)}return{fine:r,box:function(e,t,n=`timber`,i=0xffffff,a=0,s,l=!1){let u=a&&(r||a>.004)?new et(...e,1,a):new E(...e).toNonIndexed();if(l){let e=u.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>0&&e.setY(t,e.getY(t)+L.grade*e.getZ(t))}if(n===`timber`||n===`pine`){let{position:t,uv:r}=u.attributes,i=e.indexOf(Math.max(...e)),a=n===`pine`,s=a?(173+Math.floor(o()*6)*136)/1024:(234+Math.floor(o()*8)*228)/2048,c=o();for(let n=0;n<r.count;n++){let o=Math.floor(6*n/r.count)>>1,l=o===i?(i+1)%3:i,u=3-l-o,d=s+t.getComponent(n,u)*Math.min(.54,(a?.11:.092)/e[u]),f=c+t.getComponent(n,l)/(a?1.25:2.18);a?r.setXY(n,f,1-d):r.setXY(n,d,f)}}c(u,n,t,i,s)},tube:function(e,t,n,r,i=`metal`,a,o=e,s=12){c(new N(o,e,t,s),i,n,r,a)},ring:function(e,t,n,i,a){c(new rn(e,t,r?6:4,r?26:16),`metal`,n,i,a)},pin:function(e,t,n){c(new rt(.0046,r?9:6),`metal`,[e,t,n],U,[-Math.PI/2,0,0])},batch:function(n,r=!1){for(let[i,a]of s){let o=new m(le(a),t[i]);if(r&&!t[i].transparent){let e=new M(0,1.32,13),t=new M,n=o.geometry.attributes.position,r=0;for(let i=0;i<n.count;i++)r=Math.max(r,t.fromBufferAttribute(n,i).distanceToSquared(e));o.geometry.boundingSphere=new X(e,Math.sqrt(r)+.01)}o.name=`${n} · ${i}`,t[i].transparent||(o.renderOrder=-4),e.add(o)}s.clear()},random:o,lathe:function(e,t,n,r,i,o=24){c(new a(e.map(e=>new F(...e)),o),n,t,r,i)},finish:c,member:function(e,t,n,r,i=!1){let a=e.geometry.clone(),{position:s,normal:l,uv:u}=a.attributes,d=(234+Math.floor(o()*8)*228)/2048,f=o(),[p,m,h,g]=e.profile,_=i?(h[1]+g[1]-(p[1]+m[1]))/(h[0]+g[0]-p[0]-m[0]):L.grade,v=1/Math.hypot(1,_),y=i?(p[1]+m[1])/2-_*p[0]:L.datum-(e.width<.1?L.depth:L.edgeDepth)/2;for(let e=0;e<s.count;e++){let t=s.getZ(e),n=s.getY(e)-y,r=Math.abs(l.getX(e))>.85?(n-_*t)*v:s.getX(e);u.setXY(e,d+r*.49,f+((t+_*n)*v+.37)/2.18)}c(a,`timber`,t,r,[0,n,0])},extraWood:function(e){let t=i;i=78613,e(),i=t}}}(i,r,t),s=[];ia({...o,member(e,t,n,...r){let i=e.profile.flatMap(([r,i])=>[-1,1].map(a=>new M(a*e.width/2,i,r).applyAxisAngle(new M(0,1,0),n).add(new M(...t))));s.push({corners:i}),o.member(e,t,n,...r)},box(...e){s.push(e),o.box(...e)}});let{wall:c}=L;s.push([[7.97,c.top-c.bottom,c.width],[0,(c.top+c.bottom)/2,c.z]]);let l=e.children.find(e=>e.isDirectionalLight),d=l?l.position.clone().sub(l.target.position):new M(-9,7,-6);d.y<.01&&d.set(-9,7,-6);let f=function(e,t,n){let r=function(e){let t=[];for(let n of e){if(n.corners){t.push(n.corners);continue}let[e,r,,,,i,a]=n;if(r[1]<.01)continue;let o=new A(...i||[]),s=new M(...r),c=Array.from({length:8},(t,n)=>{let r=e.map((e,t)=>e*((n>>t&1)-.5));return a&&r[1]>0&&(r[1]+=L.grade*r[2]),new M(...r).applyEuler(o).add(s)});t.push(c)}return t}(e),i=t===`high`?192:128,a=document.createElement(`canvas`);a.width=7.5*i,a.height=5*i;let o=a.getContext(`2d`);o.fillStyle=`white`,o.fillRect(0,0,a.width,a.height),o.setTransform(i,0,0,i,3.75*i,2.75*i),ui(o,li(r,n));let s=new O(a);s.flipY=!1;let c=document.createElement(`canvas`);c.width=a.width,c.height=1.5*i;let l=c.getContext(`2d`);l.fillStyle=`white`,l.fillRect(0,0,c.width,c.height);let u=0;for(let[e,t]of[[.8,.7995],[.146,.162]]){let a=li(r,n,e),o=li(r,n,t);for(let e of[0,-1,1]){let t=.25*u++;l.save(),l.scale(i,i),l.beginPath(),l.rect(0,t,7.5,.25),l.clip(),e?l.transform(0,e,1,0,3.75,t+.125-3.43):l.translate(3.75,t+.125+2.36),ui(l,e?o:a),l.restore()}}let d=new O(c);return d.flipY=!1,{deck:s,rail:d}}(s,t,d);return n.porchProjection={value:f.deck},n.railProjection={value:f.rail},n.porchMip={value:Math.log2(f.deck.image.width/960)},function(e){let{box:t}=e,n=-1.25;function r(e,n,r,i){let a=Math.ceil((i-r)/.181),o=(i-r)/a;t([n-e,i-r,.095],[(e+n)*.5,(i+r)*.5,1.962],`paint`,3154963);for(let i=0;i<a;i++){let a=r+(i+.5)*o;t([n-e,o-.003,.078],[(e+n)*.5,a,1.9],`timber`,0xceb59d,.004,[.038,0,0])}}r(-4,-1.78,-.78,2.93),r(-1.78,-.72,2.24,2.93),r(-.72,-.08,-.78,2.93),r(-.08,1.88,-.78,.76),r(-.08,1.88,2.19,2.93),r(1.88,4,-.78,2.93);let{bottom:i,top:a,width:o,z:s}=L.wall;for(let e of[-3.43,-2.03,2.04,3.43])t([.144,i+.015,.147],[e,(i-.015)/2,1.8],`timber`,W,.005);for(let e of[-3.87,3.87])t([.22,i+.475,.22],[e,(i-.475)/2,1.84],`timber`,W,.008);t([7.97,a-i,o],[0,(i+a)/2,s],`timber`,W,.005),t([8.6,.415,5.585],[0,3.0925,4.6625],`paint`,3682857),t([8,.312,.062],[0,3.081,1.885],`paint`,4730656);let c=1.3184999999999998,l=1.46025;for(let e of[-1,1])t([.126,2.0935,.18],[n+.53*e,1.10825,1.82],`pine`,0xbabbaa,.005),t([.117,c,.19],[.9+.98*e,l,1.825],`pine`,0xc9baab,.005),t([.04,c,.087],[.9+.91*e,l,1.823],`pine`,0xdacab5,.003),t([.04,c,.068],[.9+.32*e,l,1.858],`pine`,0xf4e5c6,.003),t([.147,3.1,5.2],[e*3.92,1.36,4.5],`pine`,0xab9380),t([.1,.16,.151],[.9+.76*e,.65,1.782],`pine`,W,.005);t([1.22,.061,.21],[n,.031,1.772],`timber`,0xffdfbb,.008),t([1.24,.17,.173],[n,2.24,1.8165],`pine`,0xcebdad,.005),t([1.31,.043,.209],[n,2.338,1.808],`pine`,0xa48e71,.005),t([2.14,.127,.193],[.9,2.183,1.82],`pine`,0xc9baab,.005),t([2.24,.04,.254],[.9,2.258,1.795],`pine`,0xb59e7d,.005),t([2.13,.078,.286],[.9,.762,1.764],`pine`,0xffeede,.006),t([2.04,.045,.174],[.9,.702,1.809],`timber`,W,.003),t([1.84,.041,.071],[.9,1.535,1.854],`pine`,0xebd8be,.002),t([1.89,1.37,.005],[.9,1.45,1.912],`glass`),t([1.091,2.23,.084],[n,1.115,1.968],`paint`,2629145);for(let e=0;e<7;e++)t([.13,2.138,.054],[n+(e-3)*.133,1.12,1.903],`pine`,0xa3ad9e,.002);for(let e of[-1.6400000000000001,-.86])t([.138,2.12,.06],[e,1.115,1.852],`pine`,9409933,.004);for(let e of[.167,.864,2.084])t([.646,.174,.061],[n,e,1.852],`pine`,0xa6a99b,.004);for(let[e,r]of[[.518,.524],[1.474,1.04]])for(let i of[-1,1])t([.027,r,.023],[n+i*.303,e,1.861],`pine`,W,.004),t([.588,.027,.023],[n,e+i*(r-.027)*.5,1.861],`pine`,W,.004);aa(e,n)}(o),to(o,t===`high`),no(o,t===`high`),da(o),function(e){let{box:t,tube:n,lathe:r,batch:i,random:a}=e,o=4208947;t([.094,.502,.041],[-.402,1.776,1.84],`lantern`,o,.008);for(let[e,t]of[[1.991,.009],[1.552,.018]])n(.031,.021,[-.402,e,1.812],o,`lantern`,na,.025,20),n(t,.212,[-.402,e,1.707],o,`lantern`,na,t,16);n(.013,.014,[-.402,1.991,1.597],6836274,`lantern`,na,.012,16),r([[0,-.034],[.02,-.034],[.028,-.028],[.03,-.016],[.044,-.011],[.078,-.006],[.08,-.002],[.08,0],[0,0]],[-.402,1.76-.151*1.21,1.613],`lantern`,o,null,e.fine?32:22),oa(e,-.402,1.76,1.613,1.21);let s=-1.22,c=-.54;for(let e of[-1,1]){for(let n of[-1,1])t([.052,.66,.052],[s+.28*e,.33,c+n*.248],`pine`,W,.006);t([.564,.077,.036],[s,.614,c+e*.248],`pine`,W,.005),t([.036,.077,.505],[s+.28*e,.614,c],`pine`,W,.004),t([.034,.05,.505],[s+.28*e,.19,c],`pine`,W,.004)}t([.56,.049,.034],[s,.19,c],`pine`,W,.003);for(let e=0;e<5;e++)t([.728,.048,.122],[s,.679,c+(e-2)*.125],`pine`,0xeee2cd,.006);oa(e,-1.407,.857,-.642,1.02),sa(e),ca(e),function(e){for(let t of[-1,1]){let n=la+t*.64;for(let t of[-1,1])e([.073,.415,.073],[n,.207,ua+.214*t],`timber`,W,.004);e([.063,.62,.073],[n,.58,1.495],`timber`,W,.004,[.18,0,0]),e([.086,.058,.522],[n,.37,ua],`pine`,W,.005),e([1.34,.064,.044],[la,.323,ua+t*.214],`pine`,W,.004)}for(let t=0;t<4;t++)e([1.465,.047,.128],[la,.424,1.05+t*.135],`pine`,W,.004);for(let t=0;t<3;t++)e([1.42,.113,.037],[la,.561+t*.127,1.461+t*.024],`pine`,W,.004,[.18,0,0])}(t),t([1.17,.067,.53],[-2.68,.052,1.415],`timber`,W,.004);for(let e of[-1,1])t([.058,.788,.462],[-2.68+e*.558,.424,1.415],`timber`,W,.005);for(let t=0;t<5;t++)for(let r=0;r<7-t%2;r++){let i=-2.68+(r-3+t%2*.5)*.146,o=.157+t*.122,s=1.42+a()*.064,c=.065+a()*.009,l=[Math.PI*.5,a()*3,0];n(c,.453,[i,o,s],8481362,`timber`,l,c*.93,10),e.finish(new rt(c*.897,12),`cut`,[i,o,s-.227],0xffecd6,[Math.PI,0,l[1]])}i(`Furnishings`)}(o),function(e){let t=[];for(let[e,n,r,i,a]of[[-.402,1.76,1.613,.694,.173],[-1.407,.857,-.642,.545,.155],[1.28,1.8,3.4,1.16,.18]]){let o=new st(i,i),s=Array.from({length:4},()=>[e,n,r,a]).flat();o.setAttribute(`center4`,new I(s,4)),t.push(o)}let n=new m(le(t),new u({transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute vec4 center4;
      varying float gain;
      varying vec2 vUv;
      void main(){
        vUv=uv-.5;
        gain=center4.z>2.5?1.:.43;
        vec4 p=modelViewMatrix * vec4(center4.xyz,1.);
        p.xyz-=normalize(p.xyz)*center4.w;
        p.xy+=position.xy;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 vUv;
      varying float gain;
      void main(){
        float r=dot(vUv,vUv);
        float glare=.119*exp(-22.*r)+.083*exp(-98.*r);
        gl_FragColor=vec4(1.,.57,.216,glare*gain);
      }`}));n.name=`Lamplight`,n.frustumCulled=!1,n.renderOrder=4,e.add(n)}(i),e.add(i),{update({time:e,wet:t,storm:r,flash:i,sky:a}){(function(e,t){let n=ur(e,t.burn.value),r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<dr.length;l++){let[u,d,f,p]=dr[l],m=e*(1.67+.017*p)+.29*H(.72*e,p+37),h=.37*(n.y-1)+.24*H(m,p)+.088*H(m*1.82,p+163),g=n.z+.068*H(m*.93,p+211),_=d*(1+h),v=f*(1+.17*H(m*1.13,p+113)+.25*h);t.tongues.value[l].set(u,_,g,v);let y=Math.max(.04,d-.135),b=y*Math.max(.014,_-.077)*v*(.37+.63*n.y),x=b*(u+.49*g);u>0?(r+=b,a+=x,s+=y*(d-.077)*f):(i+=b,o+=x,c+=y*(d-.077)*f)}t.spillPair.value.set(a/r,r/s,o/i,i/c)})(e,n),n.porchWet.value=t,n.porchDay.value=(1-.46*r)*a.diffuse+.18*i}}}function to({finish:e,tube:t},n){let r=n?66:44,i=n?19:13;t(.011,2.08,[.9,2.218,2.086],4207145,`metal`,[0,0,Math.PI/2]);for(let t of[-1,1]){let a=t<0,o=a?1.265:1.302,s=a?.874:.887,c=a?.085:.078,l=a?[0,.076,.136,.235,.292,.394,.548,.621,.692,.833,.939,1]:[0,.092,.195,.253,.365,.51,.585,.694,.741,.805,.938,1],u=a?[.16,-.79,.62,-.28,.23,-.98,.86,-.53,.1,-.78,.56,.08]:[.36,-.95,.64,-.56,.13,-.91,.47,-.37,.3,-.74,.88,-.22],d=(e,t)=>o-.125*e+.18*t+.72*e*e,f=n?6:4,p=new st(1,1,r,i*2+4+6),{position:m,uv:h}=p.attributes;for(let e=0;e<=i*2+4+6;e++){let n=e<f+6?e*f/(f+6):e-6,o=n<i,p=n>i+4,g=o?1-n/i:p?(n-i-4)/i:0,_=g*(2-g),v=o?g*(1.71-.71*g):g*(1.46-.46*g),y=[0];for(let f=0;f<=r;f++){let h=Math.min(10,Math.floor(f*11/r)),b=f*11/r-h,x=j.lerp(l[h],l[h+1],b),V=2*x-1,C=j.lerp(u[h],u[h+1],b*b*(3-2*b)),X=V*(c-.003),Y=C*.048999999999999995*Math.sqrt(1-V*V),ee=d(X,Y),te=Math.sin(11*x+t+2*g)+.5*Math.cos(23*x+3*g),E=o?a?.438:.401:a?.258:.294,D=o?2.209-.001*Math.abs(C):.774+.004*C+.006*te+.02*x*x,O=o||p?j.lerp(ee+(o?.022:-.022),D,g):ee+.011*(i+2-n),ne=o?.973-.018*Math.sin(g*3.3):.991-.016*g,re=o?g+.24*Math.sin(Math.PI*g)*(a?.91:1.08):_,k=.031*(1-x)**7*j.smoothstep(O,1.868,2.19)+X+re*(s-ne+E*x-X)+.01*Math.sin(Math.PI*g)*te*(o?1:-1)+(o?.04:-.011)*Math.sin(Math.PI*g)*x*x,A=.061*C*(.95+.18*Math.sin(x*8+t+g*4))+.013*te-.014*Math.sin(Math.PI*x)+.006*Math.sin(37*x+7*g),ie=j.lerp(Y,A,v)+.022*Math.sin(Math.PI*g)*(o?1:-1)*Math.cos(x*5+t),ae=1.974-.032*C*C+.015*Math.sin(8*x+t),oe=j.smoothstep(O,ae,2.207);ie=j.lerp(ie,.007+.005*C,oe);let se=1-j.smoothstep(x,0,l[1]);ie+=se*.032*j.smoothstep(O,1.78,2.12)*(1-j.smoothstep(O,2.155,2.207)),ie=Math.max(ie,-.061-.05*j.smoothstep(O,.78,.85));let ce=e*(r+1)+f;m.setXYZ(ce,.9+t*(s-k),O,2.079+ie),f&&y.push(y[f-1]+Math.hypot(m.getX(ce)-m.getX(ce-1),m.getZ(ce)-m.getZ(ce-1)))}for(let t=0;t<=r;t++){let a=e*(r+1)+t;h.setXY(a,y[t]/y[r],1-n/(i*2+4))}}if(t<0){let e=p.index.array;for(let t=0;t<e.length;t+=3)[e[t],e[t+1]]=[e[t+1],e[t]]}p.computeVertexNormals(),e(p,`linen`,[0,0,0],0xffffff);let g=new st(1,1,n?44:32,6),{position:_,uv:v}=g.attributes;for(let e=0;e<_.count;e++){let n=v.getX(e),r=v.getY(e)-.5,i=2*Math.PI*(n-.5),a=-t*Math.sin(i)*(c+.003*r*r),o=-Math.cos(i)*(.051+.005*r*r);_.setXYZ(e,.9+t*(s-a),d(a,o)+.042*r,2.079+o),v.setX(e,2+n)}let y=g.index.array;for(let e=0;e<y.length;e+=3)[y[e],y[e+1]]=[y[e+1],y[e]];g.computeVertexNormals(),e(g,`linen`,[0,0,0],0xffffff)}}function no({lathe:e,finish:t,random:n},r){let i=[.223,.801,1.724];e([[0,0],[.042,0],[.046,.002],[.047,.005],[.047,.011],[.045,.014],[.05,.018],[.063,.032],[.071,.046],[.074,.062],[.073,.075],[.069,.088],[.063,.101],[.062,.111],[.064,.118],[.069,.122],[.07,.126],[.069,.129],[.067,.131],[.063,.131],[.061,.129],[.06,.124],[.057,.114],[.056,.098],[0,.098]],i,`paint`,6585967,null,r?40:24),e([[.057,.108],[.048,.11],[.025,.109],[0,.113]],i,`paint`,4469286);let a=r?12:9,o=r?12:9;for(let e=0;e<a;e++){let a=[],s=[];function c(e,t,n){a.push(...e.toArray(),...t.toArray(),...n.toArray()),s.push(0,0,1,0,0,1)}function l(e,t,n,r){e!==t&&(c(e,t,n),c(n,t,e)),n!==r&&(c(t,r,n),c(n,r,t))}let u=n(),d=n(),f=e*2.4+.38*(d-.5),p=Math.sin(f),m=Math.cos(f),h=.208+u*.142,g=.222-.112*u+.026*d,_=.048+.123*d+.035*(1-u),v=new M(m,0,-p),y=e=>{let t=.012+e*(.017+g*e);return new M(p*t,.106+e*h-_*e*e*(.42+.58*e),m*t*(m>0?.49:1)).addScaledVector(v,(d-.5)*.038*e*e)},b=y(0);for(let e=1;e<=o;e++){let t=y(e/o),i=.0017-.0012*e/o,a=.0017-.0012*(e-1)/o;if(l(b.clone().addScaledVector(v,-a),b.clone().addScaledVector(v,a),t.clone().addScaledVector(v,-i),t.clone().addScaledVector(v,i)),b=t,e!==o)for(let t of[-1,1]){let i=n(),a=(e+.16*t+.25*(i-.5))/o,s=Math.floor(a*o),c=y(s/o).lerp(y((s+1)/o),a*o-s),u=y(a+.02).sub(y(a-.02)).normalize(),p=Math.sin(Math.PI*(a*.89+.075)),m=(.006+.04*p)*(.84+.26*i),h=.25*Math.sin(a*4+f)+.24*(i-.5),g=v.clone().multiplyScalar(t).addScaledVector(u,.46+.38*a);g.y+=h;let _=new M().crossVectors(u,v).normalize(),b=.003+.004*p,x=c,V=c,C=c,X=r?4:3;for(let e=1;e<=X;e++){let n=e/X,r=c.clone().addScaledVector(g,m*n);if(r.y+=m*(.72*n*(1-n)-(.1+.16*d)*n*n),e===X){l(x,V,r,r),l(V,C,r,r);break}let i=b*Math.sin(Math.PI*n)**.74*(1.28-.73*n),a=r.clone().addScaledVector(u,-i).addScaledVector(_,i*.32*t),o=r.clone().addScaledVector(u,i).addScaledVector(_,i*.17*t);a.y-=i*.22,o.y-=i*.35,l(x,V,a,r),l(V,C,r,o),x=a,V=r,C=o}}}let x=new tt;x.setAttribute(`position`,new I(a,3)),x.setAttribute(`uv`,new I(s,2)),x.computeVertexNormals(),t(x,`paint`,i,new k(6916416).multiplyScalar(.74+.4*u))}}var ro=`./nature/`,{sin:G,cos:K,atan2:io,hypot:ao,max:oo,min:so,PI:co}=Math;function lo(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}async function uo(){let e=[`trunk`,`trunk-n`,`bark`,`moss`,`moss-n`,`rough`,`fern`,`grass`,`spray`,`ridge`],t=new _,[n,r,...i]=await Promise.all([new nt().loadAsync(ro+`understory.glb`),new it().setResponseType(`arraybuffer`).loadAsync(ro+`crown.bin`),...e.map(e=>t.loadAsync(ro+e+`.webp`))]),a={};n.scene.traverse(e=>{e.isMesh&&(a[e.name]=e.geometry)});let o={};return e.forEach((e,t)=>{let n=o[e]=i[t];e!==`rough`&&!e.endsWith(`-n`)&&(n.colorSpace=d),n.flipY=!1,n.anisotropy=2,(e===`bark`||e.startsWith(`trunk`))&&(n.wrapS=n.wrapT=C,e===`bark`&&(n.offset.set(0,.9),n.repeat.set(1.2,.1)))}),{geometry:a,textures:o,centers:new Float32Array(r)}}function es(e,t=1){let n=new st(1,1,1,t).translate(0,.5,0),r=n.attributes.uv;for(let t=0;t<r.count;t++)r.setXY(t,(e+.01+r.getX(t)*.98)*.25,1-r.getY(t));return n}var ts=`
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
`;function ns(e,t,n,r){let i=t===`trunk`||t===`crown`||t===`ridge`,a=t===`trunk`,o=t===`blade`?`attribute vec3 stem;`:t===`crown`?`attribute float twigPhase; uniform float canopyWet; varying float sheenMask;`:``,s=i?t===`ridge`?`
  float wave=pressure(root,.31);
  float sway=sin(gale.x*2.36-dot(root,vec2(.375,.116))+instanceMatrix[0].x);
  float lean=gale.y*(.061+.032*wave+.016*sway)*position.y;
  mvPosition.xz+=axis*h*lean;
  mvPosition.y-=h*lean*lean*.56;
  vColor.rgb *= vec3(.9,.91,.92) + vec3(.24,.21,.15) * position.x * dot(normalize(instanceMatrix[0].xz),vec2(-.78,-.56));
`:sn+(t===`crown`?ts:``):function(e){let t=e===`blade`;return`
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
`+nn+(i?on:an)+o+`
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
    gl_Position=projectionMatrix*mvPosition;`)},e}async function rs(e,t,n){let r=t===`high`,i=lo(2962),a=()=>i()*co*2,{geometry:s,textures:c,centers:l}=await uo(),u={canopyWet:{value:0},sunField:{value:new P},gale:{value:new P(0,0,1,0)},flow:{value:new F}},d=ns(new o({map:c.bark,roughness:.88}),`trunk`,u),p=ns(new o({map:c.trunk,normalMap:c[`trunk-n`],roughness:.87}),`trunk`,u),m=new o({map:c.moss,normalMap:c[`moss-n`],roughnessMap:c.rough,roughness:1}),h={value:new F};m.onBeforeCompile=e=>{e.uniforms.film=h,e.uniforms.sunField=u.sunField,e.uniforms.flow=u.flow,e.vertexShader=`varying vec3 stonePoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
     stonePoint=(instanceMatrix*vec4(transformed,1.)).xyz;
     #include <project_vertex>
    `),e.fragmentShader=nn+`uniform vec2 film,flow;varying vec3 stonePoint;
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
    `)};let _=[],v={value:new P};function y(e,t,n=e){let r=ns(new g({map:c[e],alphaTest:t,side:2,vertexColors:e===`spray`}),n,u,v);return _.push(r),r}let V=y(`spray`,.36,`crown`),C=y(`ridge`,.35),X=y(`fern`,.34),Y=y(`grass`,.21),ee=ns(new g({vertexColors:!0,side:2}),`blade`,u);_.push(ee);let te=new Map,E=new f,D=[],O=[`boulder`,`stone`,`crag`];s.blades=function(){let e=lo(85543),t=[],n=[],r=[],i=[];for(let a=0;a<13;a++){let o=e()*co*2,s=e()*co*2,c=.73*(e()-.5),l=.71*(e()-.5),u=.176+e()*.294,d=.004+.007*e(),f=.038+e()*.134,p=a%5==3?[.21,.175,.091]:[.138,.177,.076],m=.58+e()*.52,h=t.length/3;for(let[e,r]of[[-1,0],[1,0],[-.67,.61],[.67,.61],[0,1]])i.push(c+e*d*K(o),l+e*d*G(o),r),t.push(c+e*d*K(o)+f*r*r*K(s),u*r-.042,l+e*d*G(o)+f*r*r*G(s)),n.push(...p.map(e=>e*m*(.63+.64*r)));r.push(h,h+1,h+2,h+2,h+1,h+3,h+2,h+3,h+4)}let a=new tt;return a.setAttribute(`position`,new I(t,3)),a.setAttribute(`color`,new I(n,3)),a.setAttribute(`stem`,new I(i,3)),a.setIndex(r),a}();let re={blades:ee,trunk:p,limb:d,stub:d,crown:V,boulder:m,stone:m,crag:m,fern:X,bracken:X,tuft:Y,sedge:Y};s.crown=function(e){let t=lo(887),n=[],r=[],i=[],a=[],o=[],s=new M,c=new M,l=new M,u=new M;for(let d=0;d<e.length;d+=3){s.fromArray(e,d);let f=ao(s.x,s.z),p=io(s.z,s.x)+(t()-.5)*1.22;c.set(K(p),t()*.87-.44+oo(0,s.y-12)*.48,G(p)).normalize(),l.set(-G(p),0,K(p)).applyAxisAngle(c,t()*co).multiplyScalar(.239+.159*t()),c.multiplyScalar(.63+.53*t());let m=(.32+t()*.38+so(1,f*.37)*.39)*(.86+.26*G(s.y*4.1+s.z*.72)+.08*K(p*4.2)),h=n.length/3;for(let[e,t]of[[-1,0],[1,0],[-1,1],[1,1]]){u.copy(s).addScaledVector(c,t-.63).addScaledVector(l,e),n.push(...u.toArray()),r.push(+(e>0),1-t),i.push(s.x*4.9+s.z*3.7+s.y*2.93+p);let o=m*(.52+.48*t);a.push(o*.76,o*.66,o*.73)}o.push(h,h+1,h+2,h+1,h+3,h+2)}let d=new tt;return d.setAttribute(`position`,new I(n,3)),d.setAttribute(`uv`,new I(r,2)),d.setAttribute(`twigPhase`,new I(i,1)),d.setAttribute(`color`,new I(a,3)),d.setIndex(o),d}(l);for(let e=0;e<4;e++)s[`ridge`+e]=es(e,2),re[`ridge`+e]=C;function A(e,t,r,i,a,o,s,c,l=``){E.position.set(t,r,i),E.scale.set(a,o,a);let u=e.startsWith(`ridge`);if(E.rotation.set(0,s+(u&&K(i*317+t)<0?co:0),0),E.updateMatrix(),u){let e=E.matrix.elements;e[4]=(.042*G(t*23.34+i*1.9)+.017)*o,e[6]=.023*K(t+4.7*i)*o}if(e===`blades`||e===`tuft`||e===`sedge`||e===`fern`||e===`bracken`){let r=E.matrix.elements,a=e===`blades`?.34:.28;for(let e of[0,8]){let o=r[e]*a,s=r[e+2]*a;r[e+1]=(n(t+o,i+s)-n(t-o,i-s))/(2*a)}}let d=e+l;te.has(d)||te.set(d,{key:e,items:[]}),te.get(d).items.push([E.matrix.clone(),c])}let ie=[[-7.4,-5.8,1.08],[6.05,-8,.8],[-12.2,-12,1.18],[10.5,-11,1.07],[-5.7,2.3,.92],[6.8,1.3,1.25],[8.3,7.5,.76],[-8.7,8.4,1.11],[-15.4,-16.5,.86],[12.6,-20.4,1.03],[10.2,.6,.81],[-10.1,-1,1.28]],ae=r?12:8;ie.slice(0,ae).forEach(([e,t,r])=>{let o=n(e,t)-.085,s=a(),c=r*(.75+i()*.32),l=new k(.83,.85,.83).multiplyScalar(.75+i()*.45);for(let n of[`trunk`,`limb`,`stub`,`crown`])A(n,e,o,t,c,r,s,l,e<0?` left`:` right`);D.push([e,t,2*r,2*r,.68],[e+.85,t+1.2,5*r,4*r,.51])});let j=ie.slice(0,ae).map(([e,t])=>[e,t]),se=(e,t)=>t<0&&Math.abs(e)<-t*(e<0?.85:.62)+.6+G(t*.23)*1.2;function le(e,t,r){let a=n(e,t);if(a<-5.8||se(e,t)||j.some(([n,i])=>(e-n)**2+(t-i)**2<r*r*.065))return;j.push([e,t]);let o=(.59+i()*.42)*(.95+G(t*.25)*.13),s=.89+.16*K(e*.78+G(t*.53)),c=.1*G(e*3.77+t*1.66),l=new k((.83+c)*o,.8*o,(.89-c)*o).multiplyScalar(s),u=io(-e,-t),d=r*(.29+i()*.23);A(`ridge`+Math.floor(i()*4),e,a-r*.067,t,d,r,u,l),ao(e,t)<68&&D.push([e+.9,t+.62,d*1.06,d*.99,.81],[e,t,1.34,1.57,.61])}for(let e=0;e<1190;e++){let e=18+i()**1.24*91,t=a();le(e*K(t),e*G(t),(7+i()*14)*(1+.18*K(t*7)))}for(let e=0;e<63;e++){let e=10+i()*18,t=a(),n=e*K(t),r=e*G(t);r<=7.8&&r>=-3.2&&Math.abs(n)<5.7||le(n,r,1.35+i()*6.6)}let ue=lo(1791);for(let[e,t,r,i,a,o]of[[-1,74,102,.53,.34,245],[1,53,91,.45,.29,155],[-1,34,54,.63,.28,64]])for(let s=0;s<o;s++){let o=t+ue()*(r-t),s=ue(),c=e*o*(i+s*a+.039*G(o*.47)),l=-o,u=n(c,l);if(u<-5.68||ue()<.14+.16*G(.45*c+.33*l))continue;let d=(.92+4.6*ue())*(.57+.67*s)*(o<54?.77:1)*(1.09+.19*K(o*.47+c*.24)),f=.54+.36*ue();A(`ridge`+Math.floor(ue()*4),c,u-d*.076-.055,l,d*(.32+.21*ue()),d,io(-c,-l),new k(.74*f,.82*f,.89*f)),o<64&&D.push([c,l,d*.58,d*.61,.72])}let N=lo(9901);for(let[e,t]of j){if(ao(e,t)>55||N()<.23)continue;let r=.57+N()*.91,i=2+N()*5;for(let a=0;a<i;a++){let i=N()*2*co,a=.6+N()*3.4,o=e+K(i)*a,s=t+G(i)*a;if(Math.abs(o)<5&&s>-5&&s<7.5||n(o,s)<-5.8)continue;let c=r*(.28+N()*.8),l=.78+N()*.69,u=c*(.48+.59*N());A(`ridge`+Math.floor(N()*4),o,n(o,s)-c*.145-.055,s,u,c,io(-o,-s),new k(.78*l,.86*l,.84*l)),D.push([o,s,u*1.15,u*1.07,.74])}}for(let e=0;e<295;e++){let e=N()>.5?-1:1,t=28+N()*49,r=(.41+.24*N()+.08*(e<0)+.05*K(.31*t))*e*t,i=n(r,-t);if(i<-5.84)continue;let a=(.44+N()**2*1.23)*(.83+.24*G(r*.66-t*.39)),o=.75+.72*N();A(`ridge`+Math.floor(N()*4),r,i-.06-.104*a,-t,a*(.39+N()*.38),a,io(-r,t),new k(.79*o,.83*o,.83*o)),D.push([r,-t,a*.76,a*.8,.73])}let de=[[-4.8,-9.24,1.26],[-2.9,-6.2,.32],[4.97,-7.71,1.14],[5.4,-4.3,.59],[-5.6,.18,.79],[7.9,.15,1.03],[-8,-9,1.06],[7.7,-10.7,.74],[2.54,-9.8,.68],[-4.6,-16,.57]];for(let e=0;e<12;e++){let e=a(),t=10+i()*25,n=G(e)*t,r=K(e)*t;(!se(n,r)||i()<.28)&&de.push([n,r,.29+i()*1.54])}let et=[];de.forEach(([e,t,r],o)=>{for(let s=0;s<(o<10?3:1);s++){let c=s===0?r:r*(.15+.32*i()),l=a(),u=e+(s?r*K(l)*1.22:0),d=t+(s?r*G(l)*1.22:0),f=O[s?1:o%3],p=.59+.43*i();A(f,u,n(u,d)-c*.09,d,c,c*(.8+.45*i()),a(),new k(p,p,p),o<10?` near`:` far`),D.push([u,d,c*1.75,c*1.88,.79])}o<10&&et.push([e,t])});for(let e=0;e<28;e++){let e=a(),t=4.8+i()*11;et.push([K(e)*t,G(e)*t])}let nt=(e,t)=>Math.abs(e)<4.22&&t>-2.91&&t<7.3;for(let[e,t]of et)if(!(se(e,t)&&i()<.86))for(let r=0;r<4;r++){let o=e+i()*2-1,s=t+i()*2-1;if(nt(o,s))continue;let c=.76+i()*.98,l=.8+.45*i();A(r===0?`fern`:`bracken`,o,n(o,s)-.024,s,c,c,a(),new k(l,l,.79*l)),D.push([o,s,c*.4,c*.4,.5])}for(let e=0;e<(r?275:148);e++){let t=(i()-.5)*15,r=-2.5-i()*6.5;if(nt(t,r))continue;let o=.58+i()*.92,s=.76+i()*.76;A(e%2?`sedge`:`tuft`,t,n(t,r)-.039,r,o,o*.86,a(),new k(.65*s,.73*s,.58*s),t<0?` left`:` right`),D.push([t,r,o*.27,o*.27,.53])}for(let e=0;e<(r?3250:1750);e++){let e=3.04+i()**1.36*27,t=(i()-.5)*(i()<.76?2.33:co*2),r=G(t)*e,o=-K(t)*e;if(nt(r,o))continue;let s=n(r,o),c=.53+.22*K(.67*r+G(o))+.24*G(o*.61-r*.4),l=(.63+i()*.96)*(.59+c*.91),u=(.58+i()*.56+.23*K(o*.45))*(se(r,o)?1.23:.68);A(`blades`,r,s-.031,o,1.24+.048*e,l,a(),new k(1.23*u,1.26*u,1.17*u)),D.push([r,o,.39,.37,.25])}let rt=lo(13719);for(let e=0;e<(r?790:525);e++){let e=8.3+14.7*rt()**1.32,t=(2*rt()-1)*e*.77,r=-e,i=n(t,r),a=.75+.21*K(.71*t+.37*r)+.15*G(r*.72-.45*t),o=(1.136+.825*rt())*(.74+.46*a),s=(.83+.48*rt())*(.8+.24*a);A(`blades`,t,i-.042,r,1.27+.064*e,o,rt()*2*co,new k(1.44*s,1.32*s,1.11*s)),D.push([t,r,.55,.53,.23])}for(let[t,{key:n,items:r}]of te){let i=new b(s[n],re[n],r.length);i.name=t,r.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,t)}),i.computeBoundingSphere(),i.boundingSphere.radius+=n.startsWith(`ridge`)||[`trunk`,`limb`,`crown`,`stub`].includes(n)?3.75:.96,e.add(i)}return{shadeMask:function(e,t){let n=t?1536:1024,r=new Uint8Array(n*n).fill(255),i=n/128;for(let[t,a,o,s,c]of e){let e=i*(t+64)-.5,l=i*(a+64)-.5,u=i*o,d=i*s,f=oo(0,Math.floor(e-u)),p=so(n-1,Math.ceil(e+u)),m=oo(0,Math.floor(l-d)),h=so(n-1,Math.ceil(l+d));for(let t=m;t<=h;t++)for(let a=f;a<=p;a++){let o=1-((a-e)/u)**2-((t-l)/d)**2;if(o<=0)continue;let s=t*n+a,f=so(1,a/(i*7),t/(i*7),(n-a-1)/(i*7),(n-t-1)/(i*7));r[s]=Math.round(31+(r[s]-31)*(1-o*o*c*f))}}let a=new ce(r,n,n,x);return a.wrapS=a.wrapT=ne,a.magFilter=oe,a.minFilter=cn,a.generateMipmaps=!0,a.needsUpdate=!0,a}(D,r),update(t){let n=e.fog.color;v.value.set(n.r,n.g,n.b,e.fog.density),u.sunField.value.set(t.sky.edge,t.sky.optical,t.sky.aperture,t.sky.diffuse),u.canopyWet.value=Math.sqrt(t.wet),u.gale.value.set(t.time,t.wind,t.dirX,t.dirZ),u.flow.value.set(t.flowX,t.flowZ);let r=(.88-.49*t.storm)*(1-.19*t.wet)+t.flash*.38;for(let e of _)e.color.setRGB(r*(1-.13*t.storm),r,r*(1+.15*t.storm));h.value.set(t.wet,t.time),m.roughness=.99-t.wet*.54,m.color.setScalar(1-t.wet*.36),p.roughness=.87-t.wet*.33,p.color.setScalar(1-.32*t.wet),d.color.copy(p.color)}}}function is(e,t){let n=Math.hypot(e,t);return-.55+(S(3,20,n)*(.39*Math.sin(.19*e+.07*t)+.31*Math.sin(.18*t-.07*e))+S(3,7,n)*(.052*Math.sin(.67*t+.92*e)+.03*Math.cos(1.17*t-1.52*e)))-Math.max(-t-3,0)*.118+S(5,70,Math.abs(e))*(4+.032*Math.abs(e))+S(5,80,t)*11+S(12,75,Math.abs(e))*(2.8*Math.sin(.086*t+.05*e)+1.2*Math.cos(.21*e))}var as=`
${nn}
${n}
varying vec3 pos;
uniform sampler2D field;
uniform float t, front, storm, rain, wet, veil, wind, flash, fogDensity;
uniform vec3 fogTint;
uniform vec2 flow, strike, windDir;
float sat(float a){return clamp(a,0.,1.);}
float sq(float x){return x*x;}
`,os=`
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
`,ss=`
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,cs=as+os+`
void main(){
 gl_FragColor=vec4(landscape(normalize(pos),0.),1.);
`+ss,ls=as+os+e+`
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
`+ss,us=as+`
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
`+ss;async function ds(e,t){let n=new _,r={};for(let e of[`t`,`front`,`storm`,`wind`,`rain`,`wet`,`veil`,`flash`,`strike`,`flow`,`fogTint`,`fogDensity`])r[e]={value:0};r.rainScale={value:1},r.sunField={value:new P},r.flow.value=new F,r.strike.value=new F,r.windDir={value:new F},r.fogTint.value=e.fog.color,await Promise.all([`ceiling`,`shelf`,`cirrus`,`foothills`,`ridge`,`field`,`meadow`,`soil`].map(async e=>{let i=await n.loadAsync(`./sky/`+e+`.webp`);(e===`meadow`||e===`soil`||e===`ridge`)&&(i.colorSpace=d),i.wrapS=e===`ridge`?l:C,e!==`foothills`&&e!==`cirrus`&&e!==`ridge`&&(i.wrapT=C),(e===`meadow`||e===`soil`)&&(i.anisotropy=t===`high`?8:4),e===`shelf`&&(i.wrapS=i.wrapT=ne),r[e===`shelf`?`arcus`:e]={value:i}}));function i(t,n,i=!1,a=`
varying vec3 pos;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`){let o=new m(t,new u({uniforms:r,vertexShader:a,fragmentShader:n,side:+!!i,depthWrite:!i}));return e.add(o),o}let a=i(new E(2,2,2),cs,!0,`
varying vec3 pos;
void main(){
 pos=position;
 vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*pos,1.);
 gl_Position=vec4(clip.xy,clip.w*.99999,clip.w);
}
`);a.name=`StormSky`,a.renderOrder=5,a.frustumCulled=!1;let o=i(function(){let e=new s(0,1,64,30).rotateX(-Math.PI/2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e),i=1152*Math.hypot(n,r)**1.4;t.setXYZ(e,n*i,0,r*i)}return e}(),ls,!1,`
varying vec3 pos;
void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;
 vec4 clip=projectionMatrix*(viewMatrix*vec4(pos,1.));
 clip.z=min(clip.z,clip.w*.99996);
 gl_Position=clip;
}
`);o.name=`StormLake`,o.frustumCulled=!1,o.position.y=-6,o.renderOrder=6;let c=new st(2,2,160,160).rotateX(-Math.PI/2),f=c.attributes.position,p=e=>e*(17+e*e*148);for(let e=0;e<f.count;e++){let t=p(f.getX(e)),n=p(f.getZ(e));f.setXYZ(e,t,is(t,n),n)}return i(c,us),r.shadeMask={value:null},{shadeMask:r.shadeMask,update(t){r.fogDensity.value=e.fog.density,r.rainScale.value=t.rainScale,r.sunField.value.set(t.sky.edge,t.sky.optical,t.sky.aperture,t.sky.diffuse),r.t.value=t.time;for(let e of[`storm`,`front`,`wind`,`rain`,`wet`,`veil`,`flash`])r[e].value=t[e];r.flow.value.set(t.flowX,t.flowZ),r.windDir.value.set(t.dirX,t.dirZ),t.bolt&&r.strike.value.set(t.bolt.x,t.bolt.z).normalize()}}}async function ec(e,t){let n=new de;n.fog=new D(0xb7c8d4,.0022);let r=new y(0xe3efff,0xa7977f,1.65),a=new ie(0xffe5bf,1.55);a.position.set(-9,7,-6),n.add(r,a);let o=new v(57,1,.055,1720),s=new ot;n.add(s),s.add(o),o.position.set(0,1.32,0);let c=await Promise.all([ds(n,t),rs(n,t,is),eo(n,t),function(e,t,n){let r=7192,a=()=>(r=Math.imul(1664525,r)+0x3c6ef35f>>>0)/4294967296,o=t===`high`,s={time:{value:0},pastWind:{value:Array.from({length:16},()=>new P)},pastFlow:{value:Array.from({length:16},()=>new F)},shelter:{value:null},rainScale:{value:1},sunField:{value:new P},wet:{value:0},breeze:{value:new F},gale:{value:new P},flow:{value:new F},flash:{value:0}},c=[],l=function(e,t){let n=tr.map(n=>{let r=new tt,a=[];function o(e,n,r,i){if(i===0){a.push(e,n);return}let s=e.clone().lerp(n,.5);s.x+=(t()-.5)*r,s.y+=(t()-.5)*r*.45,s.z+=(t()-.5)*r,o(e,s,r*.56,i-1),o(s,n,r*.56,i-1),i>3&&t()<.55&&o(s,s.clone().add(new M(r*(t()-.5)*1.68,-r*.59,0)),r*.36,i-2)}let s=new M(n.x,0,n.z).normalize().multiplyScalar(460);o(s.clone().setY(158),s.clone().add(new M(-29,64,0)),49,7),r.setFromPoints(a);let c=new h(r,new i({transparent:!0,depthWrite:!1,color:0xdce7ff,fog:!1,toneMapped:!1}));return e.add(c),c});return e=>n.forEach((t,n)=>{t.visible=e.flash>.245&&e.bolt===tr[n],t.visible&&(t.material.opacity=Math.min(.82,(e.flash-.245)*1.5))})}(e,a);function d(t,n,r,i,a=0){let o=new at,l=[],d=[];for(let e=0;e<r;e++){let t=e*4;l.push(-1,-1,e,1,-1,e,-1,1,e,1,1,e),d.push(t,t+1,t+2,t+2,t+1,t+3)}o.setIndex(d),o.setAttribute(`position`,new I(l,3));for(let[e,t]of Object.entries(i)){let n=e===`slope`?2:4,r=new Float32Array(t.length+a*n);r.set(t),o.setAttribute(e,new ri(r,n))}o.instanceCount=i.seed.length/4;let f=new u({defines:{[t]:1},vertexShader:n,fragmentShader:`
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
}`,transparent:!0,depthWrite:!1,uniforms:s,side:2,forceSinglePass:!0}),p=new m(o,f);return p.name=`Rain · `+t,p.frustumCulled=!1,p.renderOrder=12,c.push(p),e.add(p),o}let f=[];for(let e=0;e<(o?11750:6650);e++){let e=a()*Math.PI*2,t=3+a()**1.26*22;f.push(t*Math.cos(e),a(),t*Math.sin(e),a())}d(`SHOWER`,cr,1,{seed:f});let g=d(`CONTACT`,lr,o?7:6,function(e,t,n,r){let i={target:[],source:[],seed:[],slope:[]},a=(e,t)=>e+(t-e)*n();for(let o=0;o<e;o++){let s=(o-t)/(e-t),c,l,u,d,f,p,m=0,h=0;if(o<t)h=1,o%4==0?(d=n()<.5?-3.84:3.84,p=a(lt+.06,1.56),f=R(p),c=d+a(.04,.15),u=p+a(.03,.092)):(d=a(-3.774,3.774),f=dt,p=ut,c=d+a(.038,.22),u=p+a(.025,.145));else if(s<.475)m=1,c=(o%3-1)*2.29+a(-.933,.933),l=.801,u=-2.36+a(-.054,.042),d=c-a(.08,.27),f=dt-.016,p=a(ut-.173,ut-.103);else if(s<.545)m=3,c=-3.43+a(-.047,.046),l=.8005,u=n()<.79?a(-2.04,-.112):a(.79,1.63),d=a(-4.14,-3.974),p=u-.14,f=R(p)-.094;else if(s<.767){m=2,c=a(-1.97,2.84),l=.001,u=-2.425+(4+o%3)*.15+a(-.038,.038),d=c-.17,f=dt-.016,p=a(ut-.173,ut-.103);let e=(.801-l)/(f-l);for(;(u-.024)*(1-e)+p*e<-2.27;)u+=.15}else s<.816?(m=4,c=a(-2.9,-2.63),l=.001,u=-2.425+(5+o%9)*.15,d=a(-4.073,-3.941),p=u-.05,f=R(p)-.078):s<.938?(m=2,h=1,d=(o%3-1)*2.29+a(-.93,.93),f=.73,p=-2.294,c=d+a(.023,.076),l=.001,u=-2.163+a(-.019,.017)):(c=d=a(-5.4,5.4),u=p=a(-6.2,ut-.17),f=2.679);m===0&&(l=r(c,u)+.004);let g=m===0?(r(c+.03,u)-r(c-.03,u))/.06:0,_=m===0?(r(c,u+.03)-r(c,u-.03))/.06:0,v=h?a(1.28,2.35):a(m===0?1.23:.96,1.53);i.target.push(c,l,u,m),i.source.push(d,f,p,h),i.slope.push(g,_),i.seed.push(n()*v,v,n(),n())}return i}(o?690:425,o?168:106,a,n),o?468:300),_=!0;return{update(t){if(_){let t=e.getObjectByName(`blades`);t&&function(e,t,n,r){let{stem:i,position:a}=t.geometry.attributes;if(!i||!t.isInstancedMesh)return;let{target:o,source:s,slope:c,seed:l}=e.attributes,u=e.instanceCount+r,d=[];for(let e=0;e<i.count;e++)i.getZ(e)===1&&d.push(e);if(!d.length)return;let f=new p,m=new M,h=new M;for(let r=0;r<t.count&&e.instanceCount<u;r++){t.getMatrixAt(r,f);let u=f.elements;if(u[14]>1.95||Math.hypot(u[12],u[14])>10.4)continue;let p=d[Math.floor(n()*d.length)];if(m.fromBufferAttribute(a,p).applyMatrix4(f),Math.abs(m.x)<4.22&&m.z>ut-.123)continue;let g=a.getY(p)*u[5];if(g<.144)continue;h.set(i.getX(p),0,i.getY(p)).applyMatrix4(f);let _=u[0]*u[0]+u[2]*u[2],v=e.instanceCount++,y=.93+n()*.84;o.setXYZW(v,m.x,m.y,m.z,-1),s.setXYZW(v,h.x,m.y+1.72+n()*.68,h.z,-g),c.setXY(v,(u[0]*u[1]+u[8]*u[9])/_,(u[2]*u[1]+u[10]*u[9])/_),l.setXYZW(v,n()*y,y,n(),n())}}(g,t,a,o?196:128);let{map:r,points:i}=function(e,t){let n=new Float32Array(102400).fill(-9),r=new Float32Array(204800),i=320/26,a=new M,o=new M,s=new M,c=new p;for(let t of e.children){if(!/^(stone|boulder|crag) near$/.test(t.name))continue;let{attributes:{position:e},index:l}=t.geometry;function u(t,n){return t.fromBufferAttribute(e,l?l.getX(n):n).applyMatrix4(c)}for(let d=0;d<t.count;d++){t.getMatrixAt(d,c);for(let t=0;t<(l?.count??e.count);t+=3){u(a,t),u(o,t+1),u(s,t+2);let e=Math.max(0,Math.floor((Math.min(a.x,o.x,s.x)+13)*i)),c=Math.min(319,Math.floor((Math.max(a.x,o.x,s.x)+13)*i)),l=Math.max(0,Math.floor((Math.min(a.z,o.z,s.z)+13)*i)),d=Math.min(319,Math.floor((Math.max(a.z,o.z,s.z)+13)*i));o.sub(a),s.sub(a);let f=o.x*s.z-o.z*s.x;if(!(Math.abs(f)<1e-7))for(let t=l;t<=d;t++)for(let l=e;l<=c;l++){let e=(l+.5)/i-13-a.x,c=(t+.5)/i-13-a.z,u=(e*s.z-c*s.x)/f,d=(c*o.x-e*o.z)/f;if(u<0||d<0||u+d>1)continue;let p=t*320+l,m=a.y+u*o.y+d*s.y;m<=n[p]||(n[p]=m,r[2*p]=(o.y*s.z-o.z*s.y)/f,r[2*p+1]=(o.x*s.y-o.y*s.x)/f)}}}}let l=[],u=new Uint8Array(409600);for(let e=0;e<n.length;e++){let a=(e%320+.5)/i-13,o=(Math.floor(e/320)+.5)/i-13;if(u[4*e+2]=j.clamp(Math.round((t(a,o)+4)*32),1,255),n[e]<=-9)continue;let s=n[e],c=r[e*2],d=r[2*e+1];s<=t(a,o)+.017||(u[4*e]=j.clamp(Math.round((s+4)*32),1,255),Math.hypot(c,d)<1.44&&l.push({x:a,y:s,z:o,dx:c,dz:d}))}let d=new ce(u,320,320,V);return d.needsUpdate=!0,{map:d,points:l}}(e,n);s.shelter.value=r;let c=i.filter(e=>Math.abs(e.x)>L.side+.05||e.z<ut-.03);{let e=g,t=a,n=o?272:172,{target:r,source:i,slope:s,seed:l}=e.attributes;for(let e of c){let n=e.z<-3&&(1.32-e.y)*2.437<-.52*e.z;e.priority=t()**(n?6:1)}c.sort((e,t)=>e.priority-t.priority);for(let a=0;a<n&&c.length&&e.instanceCount<r.count;a++){let n=c.pop(),a=e.instanceCount++,o=.78+t()*.66;r.setXYZW(a,n.x,n.y+.003,n.z,5),s.setXY(a,n.dx,n.dz),i.setXYZW(a,n.x,n.y+1.18+t()*.59,n.z,0),l.setXYZW(a,t()*o,o,t(),t())}}let l=function(e,t,n,r){let i=[],a=new p,o=new M,s=new M,c=new M,l=t.image.data;for(let t of e.children){if(!t.name.startsWith(`crown `))continue;let{position:e,twigPhase:r}=t.geometry.attributes;for(let u=0;u<t.count;u++){t.getMatrixAt(u,a);let[d,f,p]=a.elements.slice(12,15);if(!(Math.hypot(d,p)>12))for(let t=0;t<e.count;t+=4){o.fromBufferAttribute(e,t),s.fromBufferAttribute(e,t+3),c.lerpVectors(o,s,.5);let u=.91+.046*n();o.fromBufferAttribute(e,t+2),o.lerp(s,.5),c.lerp(o,2*u-1).applyMatrix4(a);let m=c.y-f;if(m<1.1||m>9)continue;let h=Math.floor((c.x/26+.5)*320),g=Math.floor((c.z/26+.5)*320);if(h<6||h>=314||g<6||g>=314)continue;for(let e=-5;e<=5;e++)for(let t=-5;t<=5;t++){let n=4*((g+e)*320+h+t)+1;l[n]=Math.min(242,l[n]+Math.max(0,32-e*e-t*t))}if(m>6.6||c.y<.44||Math.hypot(c.x-d,c.z-p)<.83)continue;let _=Math.hypot(c.x,c.z);_>11.4||_<4.1||i.push({anchor:[c.x,c.y,c.z,m],tree:[d,p,a.elements[0],r.getX(t)],tip:u,priority:n()/(1+.11*_+.25*m)})}}}i.sort((e,t)=>t.priority-e.priority);let u={anchor:[],tree:[],seed:[]};for(let e of i.slice(0,r))u.anchor.push(...e.anchor),u.tree.push(...e.tree),u.seed.push(n(),1.58+2.64*n(),e.tip,n());return u}(e,r,a,o?620:384);l.seed.length&&d(`SHED`,sr+ln,3,l),_=!1}if(s.gale.value.set(t.time,t.wind,t.dirX,t.dirZ),s.flow.value.set(t.flowX,t.flowZ),t.wet>.001)for(let e=0;e<16;e++){let n=e===0?t:or(t.time-e*.1,t.time,`off`,t.rainScale);s.pastWind.value[e].set(n.time,n.wind,n.dirX,n.dirZ),s.pastFlow.value[e].set(n.flowX,n.flowZ)}l(t);for(let e of c)e.visible=t.time>=147;s.sunField.value.set(t.sky.edge,t.sky.optical,t.sky.aperture,t.sky.diffuse),s.rainScale.value=t.rainScale,s.time.value=t.time,s.wet.value=t.wet,s.flash.value=t.flash,s.breeze.value.set(t.dirX,t.dirZ).multiplyScalar(t.wind)}}}(n,t,is)]),[l,d]=c;l.shadeMask.value=d.shadeMask;let f=new k(0xb9c8ce),g=new k(6519172),_=new k(0xffe5bb),b=new k(0xb4d3ed);return{scene:n,camera:o,rig:s,resize(){if(e.xr.isPresenting)return;let n=innerWidth,r=innerHeight;o.aspect=n/r,o.fov=j.clamp(88-19*o.aspect,52,82),o.updateProjectionMatrix();let i=Math.min(devicePixelRatio,Math.sqrt((t===`high`?35e5:205e4)/(n*r)));e.setSize(Math.round(n*i),Math.round(r*i),!1)},draw(t){r.intensity=(1.65-.68*t.storm)*t.sky.diffuse+.44*t.flash,a.intensity=1.55*t.sky.transmission*(1-.36*t.storm)+.31*t.flash,a.color.copy(_).lerp(b,t.storm),n.fog.density=.0022+.002*t.veil+.0032*t.rain,n.fog.color.copy(f).lerp(g,t.storm);for(let e of c)e.update(t);e.render(n,o)}}}var tc=[[`scrub`,48,134,904,90],[`play`,44,237,282,90],[`replay`,359,237,282,90],[`mute`,674,237,282,90],[`light`,44,353,282,90],[`intensity`,359,353,282,90],[`volume`,674,353,282,90],[`close`,44,469,440,90],[`exit`,516,469,440,90]];function nc(e){let t=new M(0,0,-1).applyQuaternion(e),n=B(Math.asin(B(t.y,-1,1)),-.52,.47);if(Math.hypot(t.x,t.z)<.001){let n=new M(1,0,0).applyQuaternion(e);t.set(n.z,0,-n.x)}return t.y=0,t.setLength(Math.cos(n)),t.y=Math.sin(n),t}function rc(e,t){let n=document.createElement(`canvas`);n.width=1500,n.height=900;let r=n.getContext(`2d`);r.scale(1.5,1.5);let i=new O(n);i.colorSpace=d,i.generateMipmaps=!1,i.minFilter=oe;let a=new m(new st(1.42,.852),new g({map:i,toneMapped:!1,fog:!1,transparent:!0,depthWrite:!1,depthTest:!1}));a.renderOrder=100,a.visible=!1,e.add(a);let o=new c;function s(e,t,n,i,a,o=20){r.fillStyle=a,r.beginPath(),r.roundRect(e,t,n,i,o),r.fill()}function l(e,t,n,i=33,a=`#fff7e5`,o=`center`){r.fillStyle=a,r.textAlign=o,r.textBaseline=`middle`,r.font=`500 `+i+`px "PingFang SC", sans-serif`,r.fillText(e,t,n)}function u(e,t,n,r){s(e,t-4,n,8,`#627374`,4),s(e,t-4,Math.max(n*r,1),8,`#e5c58a`,4),s(e+n*r-14,t-14,28,28,`#fff8e5`,14)}let f=``;function p(){if(!a.visible)return;let e=[Math.min(240,Math.floor(t.time)),t.paused,t.muted,t.volume,t.lightning,t.intensity].join(`,`);if(f===e)return;f=e,r.clearRect(0,0,1e3,600),s(3,3,994,594,`rgba(15,27,30,.96)`,42),l(`风暴将至`,55,76,42,`#ffefd5`,`left`),l(un[Math.min(4,Math.floor(t.time/60))]+`     `+er(t.time)+` / 04:00`,937,77,31,`#eadcbf`,`right`);let n={play:t.paused?`继续`:`暂停`,replay:`从头重播`,mute:t.muted?`开启声音`:`静音`,intensity:t.intensity===`calm`?`风雨 · 轻缓`:`风雨 · 标准`,light:`闪电  ·  `+{off:`关闭`,soft:`柔和`,normal:`自然`}[t.lightning],close:`收起面板`,exit:`退出沉浸`};for(let[e,r,i,a,o]of tc)s(r,i,a,o,e===`close`?`#485657`:`#29393b`),e===`scrub`||e===`volume`?(u(r+26,i+o/2+(e===`volume`?12:0),a-52,e===`scrub`?B(t.time/240):t.muted?0:t.volume),e===`volume`&&l(`音量 `+(t.muted?0:Math.round(t.volume*100))+`%`,r+a/2,i+17,23)):l(n[e],r+a/2,i+o/2);i.needsUpdate=!0}return{plane:a,hit:function(e,t){o.set(e,t);let n=o.intersectObject(a,!1)[0];return n?function(e,t){let n=e*1e3,r=(1-t)*600,i=tc.find(([,e,t,i,a])=>n>=e&&n<=e+i&&r>=t&&r<=t+a);if(!i)return null;let[a,o,,s]=i;return{id:a,value:B((n-o-26)/(s-52))}}(n.uv.x,n.uv.y):{id:`close`}},show:function(e,t){a.position.copy(e).addScaledVector(nc(t),1.72),a.lookAt(e),a.updateMatrixWorld(),a.visible=!0,p()},redraw:p}}function ic(e){let t=Math.round(2.4*e.sampleRate),n=Math.round(.32*e.sampleRate),r=e.length-n;for(let i=0;i<e.numberOfChannels;i++){let a=e.getChannelData(i);for(let e=0;e<t;e++){let i=.5*Math.PI*(e/t);a[r-t+e]=Math.cos(i)*a[r-t+e]+Math.sin(i)*a[n+e]}}return{start:(n+t)/e.sampleRate,end:r/e.sampleRate}}function ac(e){let t=Math.sin(e*13.059+7.82)*43758.54;return t-Math.floor(t)}function oc(e,t){let n=e.createBuffer(1,Math.floor(e.sampleRate*.15),e.sampleRate),r=n.getChannelData(0),i=0;for(let n=0;n<r.length;n++){let a=n/e.sampleRate;i=.6*i+.4*(2*ac(n+1300*t)-1);let o=.16*Math.sin((1600+t*750)*a)*Math.exp(-54*a),s=(i+.2*Math.sin((9500+t*1030+59e3*a)*a))*Math.exp(-144*a);r[n]=(o+s)*Math.min(a*1900,1)}return n}function sc(e,t,n,r){e.positionX?(e.positionX.value=t,e.positionY.value=n,e.positionZ.value=r):e.setPosition(t,n,r)}var cc={play:`<path fill="currentColor" stroke="none" d="M6.7 4.7a1 1 0 0 1 1.5-.86l12 7.3a1 1 0 0 1 0 1.72l-12 7.3a1 1 0 0 1-1.5-.86Z"/>`,pause:`<path stroke-width="3.5" d="M8 5v14m8-14v14"/>`,replay:`<path d="M4 5v5h5M4.4 9.8A8 8 0 1 1 5 16"/>`,adjust:`<path d="M3 7h3m4 0h11M3 17h11m4 0h3"/><circle cx="8" cy="7" r="2.3"/><circle cx="16" cy="17" r="2.3"/>`,volume:`<path d="M3 9h4l5-4v14l-5-4H3zM16 8q3.4 4 0 8m3-11q6 7 0 14"/>`,mute:`<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>`,close:`<path d="m6 6 12 12M6 18 18 6"/>`,full:`<path d="M4 10V5h5m6 0h5v5m0 4v5h-5m-6 0H4v-5"/>`,minimize:`<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>`,pan:`<path d="M7 16C-2 13 1 7 12 7s14 6 5 9m-13 1 4-1-1-4m9 4 4 1m-4-1 1-4"/><circle fill="currentColor" cx="12" cy="17" r=".8"/>`,xr:`<path d="M3 7c3-2 15-2 18 0 2 3 1 9-1 10-3 2-5-2-8-2s-5 4-8 2C2 16 1 10 3 7Z"/>`};function lc(e,t){e.dataset.activeIcon!==t&&(e.dataset.activeIcon=t,e.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">`+cc[t]+`</svg>`)}var q=e=>document.getElementById(e),uc=e=>[...document.querySelectorAll(e)],dc=document.body,el=q(`view`),tl={lightning:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`off`:`soft`};try{Object.assign(tl,JSON.parse(sessionStorage.getItem(`bts-resume`))),sessionStorage.removeItem(`bts-resume`)}catch{}var{state:J,pause:nl,tick:rl,seek:il,look:al,volume:ol}=function(e={}){let t={time:B(e.time||0,0,240),paused:!0,started:!!e.started,scrubbing:!1,muted:!!e.muted,volume:B(e.volume??.38),lightning:[`off`,`soft`,`normal`].includes(e.lightning)?e.lightning:`soft`,intensity:e.intensity===`calm`?`calm`:`full`,quality:e.quality===`high`?`high`:`medium`,yaw:e.yaw||0,pitch:e.pitch||0},n=null,r=t.intensity===`calm`?.52:1;return{state:t,pause:function(e){e||(t.started=!0),t.paused=e,n=null},tick:function(e){let i=t.time,a=n===null?0:B((e-n)/1e3,0,.25),o=t.intensity===`calm`?.52:1;return!t.paused&&!t.scrubbing?(t.time+=a,r+=B(o-r,-a*.33,a*.33)):r=o,n=e,or(t.time,i,t.lightning,r)},seek:function(e){t.time=B(e,0,240),n=null},volume:function(e){t.volume=B(e),t.muted=t.volume===0},look:function(e,n,r){t.yaw+=e*r,t.pitch=B(t.pitch+n*r,-1.53,1.53)}}}(tl),sl=function(){let e,t,n,r,i=new Map,a=new Set,o=new Map,s=-1,c=!1,l=-1,u=-1,d=null;async function f(t,n){try{let r=await fetch(`./audio/${t}.mp3`);if(!r.ok)throw Error(`HTTP ${r.status}`);let a=await e.decodeAudioData(await r.arrayBuffer());i.set(t,{buffer:a,loop:n?ic(a):null})}catch(e){console.warn(`未能载入音轨 ${t}`,e)}}function p({buffer:n,loop:r},i,o,s,c,l){let u=e.createBufferSource();u.buffer=n,u.playbackRate.value=s;let d=e.createGain();d.gain.value=c;let f,p;u.connect(d);let m=d;l&&(p=e.createBiquadFilter(),p.frequency.value=l,p.Q.value=-2,m=m.connect(p)),i&&(f=e.createPanner(),f.rolloffFactor=0,f.panningModel=i.near?`HRTF`:`equalpower`,sc(f,i.x,i.y,i.z),m=m.connect(f)),m.connect(t),r&&(u.loop=!0,u.loopStart=r.start,u.loopEnd=r.end,o=r.start+o%(r.end-r.start));let h={source:u,gain:d,pan:f,filter:p};return a.add(h),u.onended=()=>{a.delete(h);for(let e of[u,d,f,p])e?.disconnect()},u.start(0,o),h}function m(t,n,r,a,s){if(!i.has(t))return;let c=o.get(t);if(!c){if(r<.001)return;c=p(i.get(t),a,n.time,1,0,s),o.set(t,c)}c.gain.gain.setTargetAtTime(r,e.currentTime,.25),s&&c.filter.frequency.setTargetAtTime(s,e.currentTime,.34),a&&sc(c.pan,a.x,a.y,a.z)}function h(){for(let t of a)t.gain.gain.setTargetAtTime(0,e.currentTime,.018),t.source.stop(e.currentTime+.1);a.clear(),o.clear(),d&&(d.voice=null),c=!1,u=-1}return{start:function(){try{let i=window.AudioContext||window.webkitAudioContext;if(!i)return;if(!e){e=new i,n=e.createGain(),n.gain.value=0,t=e.createDynamicsCompressor(),t.threshold.value=-10,t.knee.value=10,t.ratio.value=6,t.attack.value=.006,t.release.value=.32,t.connect(n).connect(e.destination),r=[0,1,2,3].map(t=>oc(e,t));for(let e of[`grove`,`canopy`,`gale`,`rain`,`eaves`])f(e,!0);for(let e of[`distant`,`thunder`])f(e,!1)}e.state!==`running`&&e.resume().catch(()=>{})}catch(e){console.warn(`音频不可用，继续无声体验`,e)}},update:function(t,a,o,f){if(!e)return;let g=!f&&o>0,_=g?Math.min(1,o):0;if(_!==l&&(n.gain.setTargetAtTime(_,e.currentTime,_===0?.013:.065),l=_),!g){c&&h(),o===0&&(d=null);return}if(c=!0,function(e,t){let n=t.matrixWorld.elements;sc(e,n[12],n[13],n[14]),e.forwardX?(e.forwardX.value=-n[8],e.forwardY.value=-n[9],e.forwardZ.value=-n[10],e.upX.value=n[4],e.upY.value=n[5],e.upZ.value=n[6]):e.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6])}(e.listener,a),t.thunder){let e=t.thunder;d={track:Math.hypot(e.x,e.z)>2300||e.x<0?`distant`:`thunder`,event:e,time:t.time,rate:.91+.15*ac(e.x)}}if(d&&i.has(d.track)){let{track:n,event:r,time:a,rate:o}=d,s=i.get(n),c=(t.time-a)*o;c<0||c>=s.buffer.duration?d=null:d.voice||(d.voice=p(s,r,c,o,0,180+620*r.level),d.voice.gain.gain.setTargetAtTime(r.level*.64,e.currentTime,.06))}if(e.currentTime-u<.04)return;u=e.currentTime;let{rain:v,wind:y,storm:b,wet:x,dirX:V,dirZ:C}=t,X=y*y*(.55+.45*b);m(`grove`,t,.62*Math.max(0,1-b*1.55)),m(`canopy`,t,(.23+.54*y+.37*X)*(1-.49*v),{x:8,y:5,z:-7,near:!0},2200+5300*y),m(`gale`,t,(.12+y*1.12+.46*X)*(1-.25*v),{x:-9*V,y:4,z:-9*C},810+4100*y+1670*X),m(`rain`,t,.13*(t.lakeRain??0)+.06*(t.veil??0)+(.59+.18*X)*Math.sqrt(v),null,850+7700*Math.sqrt(v)),m(`eaves`,t,(.51+.11*X)*Math.sqrt(t.roofRain??v),{x:.6,y:R(-1.5)+.04,z:-1.5,near:!0},1700+2600*x);let Y=Math.floor(t.time*12);if(Y!==s&&ac(Y)<.21*Math.sqrt(v)+.25*x){let e=r[Math.floor(4*ac(Y+10))],t={x:6.6*ac(Y+17)-3.3,y:.8,z:-2.5};p({buffer:e},t,0,.72+.54*ac(Y+70),(.09+.13*ac(Y+86))*(1+.55*v))}s=Y},reset:function(){h(),d=null,s=-1}}}(),T,w,cl,Z=!0,ll=!1,Q=null,ul,dl,eu=``;for(let e of uc(`[data-icon]`))lc(e,e.dataset.icon);function tu(e,t=!1){q(`message`).textContent=e,q(`message`).hidden=!1,clearTimeout(ul),t||(ul=setTimeout(()=>q(`message`).hidden=!0,4200))}function nu(){dc.classList.remove(`idle`),clearTimeout(dl),J.started&&!J.paused&&!J.scrubbing&&q(`settings`).hidden&&(dl=setTimeout(()=>{Q||matchMedia(`(hover:hover)`).matches&&q(`transport`).matches(`:hover`)||dc.classList.add(`idle`)},4e3))}function ru(e,t){e.value=t,e.style.setProperty(`--fill`,t/Number(e.max)*100+`%`)}function iu(){dc.classList.toggle(`opening`,!J.started),q(`entry`).hidden=q(`hint`).hidden=J.started,q(`transport`).hidden=!J.started,q(`sound`).ariaLabel=q(`sound`).title=J.muted?`打开声音`:`静音`,q(`play`).ariaLabel=q(`play`).title=J.paused?`继续`:`暂停`,lc(q(`sound`),J.muted?`mute`:`volume`),lc(q(`play`),J.paused?`play`:`pause`),ru(q(`volume`),J.muted?0:Math.round(J.volume*100)),q(`level`).textContent=q(`volume`).value+`%`;for(let e of[`lightning`,`intensity`,`quality`])for(let t of uc(`#`+e+` button`))t.setAttribute(`aria-pressed`,String(J[e]===t.value));nu(),Z=!0}function au(e){q(`settings`).hidden=!e,q(`config`).setAttribute(`aria-expanded`,String(e)),nu()}function ou(e=or(J.time,J.time,J.lightning,J.intensity===`calm`?.52:1)){w&&sl.update(e,w.camera,J.muted?0:J.volume,J.paused||J.scrubbing)}function su(){sl.start(),nl(!1),au(!1)}function cu(e){sl.reset(),il(e),Z=!0}function $(e,t){switch(e){case`begin`:su();break;case`play`:J.paused?su():nl(!0);break;case`pause`:case`restore`:nl(!0);break;case`replay`:cu(0),su();break;case`scrub`:cu(240*t);break;case`intensity`:J.intensity=J.intensity===`calm`?`full`:`calm`;break;case`light`:J.lightning={off:`soft`,soft:`normal`,normal:`off`}[J.lightning];break;case`volume`:ol(t),t>0&&J.started&&sl.start();break;case`mute`:J.muted=!J.muted,J.muted||(J.volume||ol(.38),J.started&&sl.start());break;case`exitError`:tu(`请用系统控制退出沉浸`)}iu(),ou()}function lu(e,t){let n=T.xr.isPresenting;if(!n&&(J.paused||J.scrubbing)&&!Z)return;n?cl.frame(t):w.camera.rotation.set(J.pitch,J.yaw,0,`YXZ`);let r=rl(e);if(w.draw(r),ou(r),Z=!1,!n&&J.started){let e=Math.floor(Math.min(J.time,240)*10)/10;eu!==e&&(eu=e,ru(q(`timeline`),e),q(`time`).textContent=er(J.time),q(`phase`).textContent=un[r.phase],q(`timeline`).setAttribute(`aria-valuetext`,un[r.phase]+` `+er(J.time)))}}async function uu(){let e=!1;try{e=window.isSecureContext&&await navigator.xr?.isSessionSupported(`immersive-vr`)}catch{}q(`availability`).textContent=e?`沉浸中，捏合唤出面板，再看向控件捏合。`:`沉浸入口需在支持 WebXR 的头显上通过受信任的 HTTPS 打开。`,e&&(q(`gesture`).textContent=`沉浸中捏合可唤出面板`);for(let t of uc(`.xr`))t.hidden=!e,t.onclick=async()=>{if(!ll){ll=!0,sl.start();try{await cl.enter()}catch(e){console.warn(e),tu(`未能进入沉浸，可继续在此环顾。请检查浏览器权限。`)}finally{ll=!1}}}}(async function(){if(!el.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`}))throw Error(`当前浏览器未开启 WebGL 2，请在支持硬件加速的浏览器中打开。`);T=new ae({canvas:el,antialias:!0,alpha:!1}),T.toneMapping=4,el.addEventListener(`webglcontextlost`,()=>{$(`pause`),tu(`图形上下文已中断，正在等待浏览器恢复。`,!0)}),el.addEventListener(`webglcontextrestored`,()=>{Z=!0,tu(`画面已恢复`)}),w=await ec(T,J.quality),cl=function(e,t,n,r){let i=e.xr;i.enabled=!0,i.setReferenceSpaceType(`local`);let a=t.rig,o,s,c,l=!1,u=new WeakMap,d=[[`selectstart`,function(e){if(u.delete(e.inputSource),s.visibilityState!==`visible`)return;let t=i.getReferenceSpace();if(!t||!l)return;let n=e.frame.getPose(c,t)?.transform,r=e.frame.getPose(e.inputSource.targetRaySpace,t)?.transform;if(!n||!r)return;let d=e=>new M().copy(e).applyMatrix4(a.matrixWorld),f=new M(0,0,-1).applyQuaternion(r.orientation).applyQuaternion(a.quaternion),p=o.plane.visible?o.hit(d(r.position),f):{id:`open`,point:d(n.position),rot:a.quaternion.clone().multiply(new ar().copy(n.orientation))};u.set(e.inputSource,p)}],[`select`,function(e){let t=u.get(e.inputSource);u.delete(e.inputSource),t&&s.visibilityState===`visible`&&(u=new WeakMap,t.id===`open`?o.show(t.point,t.rot):t.id===`close`?o.plane.visible=!1:t.id===`exit`?s.end().catch(()=>r(`exitError`)):r(t.id,t.value))}],[`selectend`,function(e){u.delete(e.inputSource)}],[`visibilitychange`,function(){s?.visibilityState!==`visible`&&(u=new WeakMap,o&&(o.plane.visible=!1),r(`pause`))}]];function f(){if(s){for(let[e,t]of d)s.removeEventListener(e,t);u=new WeakMap,s=null,l=!1,c=null,o&&(o.plane.visible=!1),a.position.setScalar(0),a.quaternion.identity(),a.updateMatrixWorld(),t.camera.position.set(0,1.32,0),t.camera.scale.setScalar(1),t.resize(),r(`restore`)}}return{async enter(){if(s)return;i.setFramebufferScaleFactor(n.quality===`high`?1:.82);let e=await navigator.xr.requestSession(`immersive-vr`);s=e;try{o??=rc(t.scene,n),c=await s.requestReferenceSpace(`viewer`),await i.setSession(s),e.addEventListener(`end`,f,{once:!0});for(let[t,n]of d)e.addEventListener(t,n);r(`begin`)}catch(t){try{await e.end()}catch{}throw f(),t}},frame(e){if(s&&e){if(!l){let t=e.getViewerPose(i.getReferenceSpace());if(!t)return;let{position:n,orientation:r}=t.transform,o=nc(r);a.rotation.y=Math.atan2(o.x,-o.z),a.position.copy(n).applyQuaternion(a.quaternion).negate(),a.position.y+=1.32,a.updateMatrixWorld(!0),l=!0}o?.redraw()}}}}(T,w,J,$),function(e,t,n){if(![`depth`,`solid`,`uniform`].includes(n))return;let r=e.xr,i=e.getContext(),a=[`StormSky`,`StormLake`].map(e=>t.scene.getObjectByName(e));n===`uniform`&&r.setFoveation(0),n===`solid`&&a.forEach((e,t)=>{let n=t?`vec4(.1,.53,.57,1.)`:`vec4(.66,.72,.95,1.)`;e.material.fragmentShader=`void main(){ gl_FragColor=`+n+`; }`,e.material.needsUpdate=!0});let o=0,s=new Map,c=e=>Number.isFinite(e)?String(+e.toFixed(4)):`∞`,l=([e,t])=>e+` × `+t;r.addEventListener(`sessionstart`,()=>{o=e.info.render.frame,s.clear()}),a.forEach((e,a)=>{e.onAfterRender=(e,u,d)=>{if(!r.isPresenting||!d.viewport)return;let f=e.info.render.frame-o;if(f<20||f>140||f%20!=0)return;let p=r.getBaseLayer(),m=r.getSession()?.renderState;if(!p||!m)return;let h=[...i.getParameter(i.VIEWPORT)],g=i.isEnabled(i.SCISSOR_TEST)?[...i.getParameter(i.SCISSOR_BOX)].join(`,`):`关`,_=r.getCamera().cameras.indexOf(d),v=d.projectionMatrix.elements,y=[v[14]/(v[10]-1),v[14]/(v[10]+1)].map(c).join(`–`),b=[p.framebufferWidth??p.textureWidth,p.framebufferHeight??p.textureHeight];s.set(`frame`,`第 `+f+` 帧 · `+n+` · `+l(b)+`
相机 far `+t.camera.far+` m，XR near/far `+m.depthNear+` / `+m.depthFar+` m
固定注视点渲染请求 `+r.getFoveation()+`，图层回报 `+(p.fixedFoveation??`未知`));let x=(_===0?`左`:`右`)+(a?`湖`:`天`);s.set(x,x+` · `+y+` m · GL `+h.join(`,`)+` · 裁切框 `+g+`
视口 `+d.viewport.toArray().join(`,`)+` · 投影偏移 `+[v[8],v[9]].map(c).join(`,`))}}),r.addEventListener(`sessionend`,()=>{let e=document.createElement(`dialog`);e.id=`xr-report`;let t=document.createElement(`p`);t.textContent=s.size?[...s.values()].join(`

`):`未采到稳定双目帧，请在沉浸中停留数秒后退出。`;let n=document.createElement(`button`);n.textContent=`关闭诊断`,n.className=`secondary`,n.onclick=()=>e.close(),e.onclose=()=>e.remove(),e.append(t,n),document.body.appendChild(e),e.showModal()})}(T,w,new URLSearchParams(location.search).get(`xrdiag`)),function(){q(`start`).onclick=()=>$(`begin`),q(`play`).onclick=()=>$(`play`),q(`sound`).onclick=()=>$(`mute`),q(`replay`).onclick=()=>$(`replay`),q(`config`).onclick=()=>au(q(`settings`).hidden),q(`close`).onclick=()=>au(!1),q(`volume`).oninput=e=>$(`volume`,e.target.value/100),q(`home`).onclick=()=>{J.pitch=J.yaw=0,Z=!0,au(!1)};for(let e of[`lightning`,`intensity`])for(let t of uc(`#`+e+` button`))t.onclick=()=>{J[e]=t.value,iu()};for(let e of uc(`#quality button`))e.onclick=()=>{if(J.quality!==e.value)try{sessionStorage.setItem(`bts-resume`,JSON.stringify({...J,quality:e.value})),location.reload()}catch{tu(`浏览器阻止了保留进度，请允许当前页面使用会话存储。`)}};let e=q(`timeline`);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),J.scrubbing=!0,ou(),nu()},e.onlostpointercapture=()=>{J.scrubbing=!1,Z=!0,nu()},e.oninput=()=>{cu(Number(e.value)),nu()},document.fullscreenEnabled||(q(`full`).hidden=!0),q(`full`).onclick=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{tu(`当前窗口无法切换全屏`)}},document.onfullscreenchange=()=>{lc(q(`full`),document.fullscreenElement?`minimize`:`full`),q(`full`).ariaLabel=q(`full`).title=document.fullscreenElement?`退出全屏`:`全屏`},el.onpointerdown=e=>{e.button!==0||Q||T.xr.isPresenting||(au(!1),el.setPointerCapture(e.pointerId),Q={x:e.clientX,y:e.clientY,id:e.pointerId})},el.onpointermove=e=>{Q&&Q.id===e.pointerId&&(al(e.clientX-Q.x,e.clientY-Q.y,w.camera.fov*Math.PI/180/innerHeight*1.18),Q.x=e.clientX,Q.y=e.clientY,Z=!0)},el.onlostpointercapture=()=>{Q=null,nu()};for(let e of[`pointerdown`,`pointermove`,`keydown`,`focusin`])window.addEventListener(e,nu);window.onkeydown=e=>{e.repeat||T.xr.isPresenting||(e.code===`Escape`&&(q(`settings`).hidden?J.started&&$(`pause`):au(!1)),e.target.closest(`input`)&&e.code!==`KeyM`||e.code===`Space`&&e.target.closest(`button`)&&e.target.matches(`:focus-visible`)||(e.code===`Space`&&(e.preventDefault(),$(`play`)),e.code===`KeyM`&&$(`mute`)))},document.onvisibilitychange=()=>{document.hidden&&!T.xr.isPresenting&&J.started?$(`pause`):Z=!0},window.onresize=()=>{w.resize(),Z=!0}}(),w.resize(),iu(),lu(performance.now()),T.setAnimationLoop(lu),q(`start-text`).textContent=`开始观景`,q(`start`).disabled=!1,dc.classList.remove(`loading`),J.started&&tu(`已保留进度，点击播放继续`),uu()})().catch(e=>{console.error(e),q(`start-text`).textContent=`重新载入`,q(`start`).disabled=!1,q(`start`).onclick=()=>location.reload(),tu(e.message.includes(`WebGL 2`)?e.message:`山谷资源加载失败，请检查网络后重新载入。`,!0)});