// Distances are measured in projects. The angle is in radians and is never reset when the focus changes.
const tau=2*Math.PI;
const navState={phase:0,goal:0,base:-.40,tilt:0,speed:0,elapsed:0,prev:0,hold:0,grab:null,paused:reduced.matches,auto:!reduced.matches,hover:null,dirty:true};
const diskControl=$('.orbitPause'),backControl=$('.recenter'),ringCanvas=$('.paths'),track=ringCanvas.getContext('2d');
const Remainder=(v,n)=>((v%n)+n)%n;
const delta=(j,a)=>Remainder(j-a+N/2,N)-N/2;
const orbitImages=planets.map(el=>el.querySelector('img'));
const cacheLabels=planets.map(b=>b.querySelector('.objectName'));
function translateNav(){
 planets.forEach((b,i)=>{
  let p=catalog[i];
  cacheLabels[i].textContent=projects[i][3+en];
  b.setAttribute('aria-label',projects[i][3+en]+' · '+txt(p.object,p.objectEn)+txt(' 세계관 입장',' Enter world'));
 });
 syncPause()
}
function syncPause(){
 const text=navState.paused?txt('자동 공전 시작','Start orbit'):txt('자동 공전 일시정지','Pause orbit');
 diskControl.title=text;diskControl.setAttribute('aria-label',text);diskControl.dataset.paused=navState.paused;
 hero.classList.toggle('paused',navState.paused)
}
function freeze(ms){navState.hold=performance.now()+ms;navState.elapsed=0}
function requestOrbit(){
 navState.dirty=true;
 if(typeof window.reviveOrbit==='function')window.reviveOrbit()
}
function choose(n,instant=false,feedback=true){
 const s=navState;
 s.goal=n;s.speed=0;s.hover=null;freeze(feedback?1800:0);
 if(instant||reduced.matches){s.phase=n;focusWorld(showcase[Remainder(Math.round(n),N)],feedback);layoutOrbits(0,0)}
 requestOrbit()
}
function slide(k,sound=true){
 translateNav();
 const s=navState;
 choose(s.phase+delta(positionOf[k],s.phase),!sound,sound)
}
function stepWorld(direction){
 const s=navState;choose(Math.round(s.goal)+direction)
}
function orbitalPoint(d,angle,tilt,mobile){
 const a=Math.abs(d),sign=Math.sign(d);
 // A shared orbital plane seen at an inclination. Neighbouring worlds approach and recede on curved paths.
 const blend=ease(a),edge=ease(a-3),focus=1-blend;
 const theta=angle+(sign<0?Math.PI:0)+Math.min(2.43,a-1)*tau/6;
 const sin=Math.sin(theta),cos=Math.cos(theta);
 const depth=sin*.83,dist=1/(1-.088*depth);
 const r=blend*(1-.14*edge),tilting=-.136+.22*tilt;
 const u=(mobile?.708:.677)*cos*dist*r,v=((mobile?.575:.49)+.08*tilt)*sin*dist*r;
 let X=u*Math.cos(tilting)-v*Math.sin(tilting)+.014*Math.cos(angle*2)*focus;
 let Y=v*Math.cos(tilting)+u*Math.sin(tilting)+.018*Math.sin(angle*2)*focus;
 const size=lerp(mobile?.832:.81,((mobile?.306:.25)+.072*depth)*dist,blend)*(1-.91*edge);
 return {X,Y,size,depth,opacity:(1-edge)*(1-blend*(.125-.149*depth)),focus}
}
new ResizeObserver(([entry])=>{
 const side=Math.round(Math.min(1040*Math.sqrt(fxBudget.current.pixels),entry.contentRect.width*2*Math.min(devicePixelRatio,1.45)));
 if(side&&side!==ringCanvas.width){ringCanvas.width=ringCanvas.height=side;requestOrbit()}
}).observe(system);
let lastPath=-Infinity;
function pathLayer(angle,tilt,mobile){
 const now=performance.now();
 if(!navState.dirty&&!navState.grab&&now-lastPath<fxBudget.current.ambient-17)return;
 lastPath=now;
 const c=track,W=ringCanvas.width,h=W/2;
 c.clearRect(0,0,W,W);c.save();c.translate(h,h);c.scale(W/2,W/2);
 // Draw the guide and the travelling lights with the same projection as the buttons.
 const sample=a=>orbitalPoint(1,a,tilt,mobile);
 const arc=(start,len,width,color)=>{
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();
  const steps=len<1?6:96;
  for(let j=0;j<=steps;j++){const p=sample(start+len*j/steps);c.lineTo(p.X,p.Y)}
  c.stroke()
 };
 arc(0,tau,.0019,'rgba(250,218,164,.39)');
 for(let j=0;j<6;j++){
  let a=angle+(j+.5)*tau/6,pt=sample(a);
  arc(a-.18,.18,.003,'rgba(255,232,199,.57)');
  c.beginPath();c.arc(pt.X,pt.Y,.0048+.0018*pt.depth,0,tau);c.fillStyle='#ffe5ad';c.fill();
 }
 c.restore()
}
function layoutOrbits(parallaxX,parallaxY,t=0){
 const s=navState,mobile=innerWidth<=760;
 const angle=s.base+s.phase*.72+parallaxX*.047;
 const tilt=s.tilt+parallaxY*.15;
 const nearest=showcase[Remainder(Math.round(s.phase),N)];
 if(nearest!==index)focusWorld(nearest,true);
 pathLayer(angle,tilt,mobile);
 for(let j=0;j<N;j++){
  const el=planets[j],d=delta(positionOf[j],s.phase),a=Math.abs(d),show=a<3.94;
  if(!show){
   if(el.dataset.slot!=='-1'){el.dataset.slot='-1';el.inert=true;el.tabIndex=-1;el.setAttribute('aria-current',false)}
   continue
  }
  const preview=orbitImages[j];if(!preview.src)preview.src=preview.dataset.src;
  const v=orbitalPoint(d,angle,tilt,mobile);
  const front=j===index;
  let slot=Remainder(positionOf[j]-positionOf[index],N),key=String(slot);
  if(el.dataset.slot!==key){el.dataset.slot=key;el.setAttribute('aria-current',front)}
  const hit=a<3.42;
  if(el.inert===hit){el.inert=!hit;el.tabIndex=hit?0:-1}
  // A continuous perspective tilt follows the focus without swapping textures.
  if(v.focus>0&&!reduced.matches){
   const yaw=(Math.sin(t*.00076)*5+parallaxX*24)*v.focus;
   const pitch=(Math.sin(t*.00095)*2.8-parallaxY*19)*v.focus;
   const bank=(Math.cos(t*.00065)*1.8-Math.max(-4,Math.min(4,s.speed*.57)))*v.focus;
   preview.style.transform='perspective(940px) rotateY('+yaw+'deg) rotateX('+pitch+'deg) rotateZ('+bank+'deg)';
  }else if(preview.style.transform)preview.style.transform='';
  el.style.pointerEvents=hit?'auto':'none';
  el.style.transform='translate3d('+v.X*100+'%,'+v.Y*100+'%,0) scale('+v.size+')';
  el.style.opacity=v.opacity;
  el.style.zIndex=String(Math.round(20+v.depth*10+v.focus*32));
  if(!mobile&&!front&&(s.hover===el||document.activeElement===el)){
   cacheLabels[j].style.fontSize=(13/Math.max(.14,v.size)).toFixed(1)+'px';
  }
  const align=v.X>.41?'right':v.X<-.47?'left':'center';
  if(el.dataset.align!==align)el.dataset.align=align;
  el.classList.toggle('high',v.Y>.3);
 }
 s.dirty=false
}
function advanceOrbits(t,px,py){
 const s=navState,dt=Math.max(0,Math.min((t-s.prev)/1000,.052));s.prev=t;
 const free=!s.grab&&!s.paused&&offset<.42&&t>s.hold&&(!s.hover||t>s.hoverUntil)&&!document.activeElement?.matches('.planet:focus-visible');
 if(free){
  s.base+=.182*dt;
  s.elapsed+=dt;
  if(s.elapsed>=15&&s.auto){s.goal+=1;s.elapsed=0}
 }
 if(!s.grab){
  const dx=s.goal-s.phase;
  if(Math.abs(dx)>.00005||Math.abs(s.speed)>.0001){
   const rate=17.5,decay=Math.exp(-rate*dt),vel=s.speed-rate*dx;
   s.phase=s.goal+(-dx+vel*dt)*decay;s.speed=(s.speed-rate*vel*dt)*decay;
   s.dirty=true
  }else{s.phase=s.goal;s.speed=0}
 }
 if(s.dirty||free||(!s.paused&&!reduced.matches&&offset<.75))layoutOrbits(px,py,t);
 if(reduced.matches&&!s.paused)window.reviveOrbit()
}
diskControl.onclick=()=>{
 const s=navState;s.paused=!s.paused;s.auto=!s.paused;s.prev=performance.now();s.elapsed=0;s.hold=0;
 syncPause();requestOrbit();effect('click')
};
backControl.onclick=()=>{const s=navState;s.tilt=0;s.base=-.4;let point=s.phase+delta(0,s.phase);s.base-=point*.72;choose(point);effect('click')};
reduced.addEventListener('change',()=>{const s=navState;s.paused=reduced.matches;s.auto=!s.paused;syncPause();choose(Math.round(s.phase),true,false)});
const navRegion=e=>e.target.closest('.planetarium')||e.target.closest('.planet')||
 (e.clientY+scrollY>hero.clientHeight*.13&&e.clientY+scrollY<hero.clientHeight*.83&&(innerWidth<=760?e.clientY+scrollY<hero.clientHeight*.51:e.clientX>innerWidth*.413));
const selectable=e=>!e.target.closest('a,header,.foot,.journeys,.orbitBar,.audio');
for(const b of planets){
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!navState.grab){navState.hover=b;navState.hoverUntil=performance.now()+2100;requestOrbit()}});
 b.addEventListener('pointerleave',()=>{if(navState.hover===b)navState.hover=null});
 b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){freeze(1800);requestOrbit()}})
}
hero.addEventListener('pointerdown',e=>{
 const s=navState;
 if(e.button!==0||!e.isPrimary||!selectable(e)||(!navRegion(e)&&e.target.closest('.copy')))return;
 const el=e.target.closest('.planet')||hero;
 s.grab={id:e.pointerId,el,x:e.clientX,y:e.clientY,last:performance.now(),phase:s.phase,tilt:s.tilt,velocity:0,moved:false,touch:e.pointerType!=='mouse'};
 s.speed=0;s.hover=null;freeze(2000);
 el.setPointerCapture(e.pointerId)
});
hero.addEventListener('pointermove',e=>{
 const s=navState,m=s.grab;if(!m||e.pointerId!==m.id){if(s.hover&&e.pointerType==='mouse'&&(e.movementX||e.movementY))s.hoverUntil=performance.now()+2100;return}
 const dx=e.clientX-m.x,dy=e.clientY-m.y,now=performance.now();
 if(!m.moved&&Math.hypot(dx,dy)<6)return;
 if(!m.moved&&m.touch&&Math.abs(dy)>Math.abs(dx)*1.25)return;
 m.moved=true;hero.classList.add('rotating');until=performance.now()+300;
 let phase=m.phase-dx/Math.min(296,innerWidth*.335)+(m.touch?0:dy/Math.min(512,innerHeight*.66));
 m.velocity=.45*m.velocity+.55*(phase-s.phase)*1000/Math.max(12,now-m.last);
 m.last=now;
 s.tilt=Math.max(-1,Math.min(1,m.tilt+dy/315));
 s.phase=s.goal=phase;
 requestOrbit()
});
function dropOrbit(e){
 const s=navState,m=s.grab;if(!m||m.id!==e.pointerId)return;
 s.grab=null;hero.classList.remove('rotating');
 const v=Math.max(-5,Math.min(5,m.velocity));
 if(m.moved){
  until=performance.now()+280;
  const fling=performance.now()-m.last<95&&e.type==='pointerup'?v:0;
  choose(Math.round(s.phase+.16*fling));s.speed=fling;
 }else{freeze(1200);s.goal=Math.round(s.goal);s.dirty=true}
}
for(let k of ['pointerup','pointercancel','lostpointercapture'])hero.addEventListener(k,dropOrbit);
let wheelEvent=-1e4,wheelStamp=-1e4,accumulated=0,lastDirection=0;
hero.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||dialog.open||!navRegion(e)||!selectable(e)||scrollY>hero.clientHeight*.135)return;
 const s=navState;
 const value=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?32:e.deltaMode===2?360:1);
 if(!value||s.grab)return;
 e.preventDefault();
 const now=performance.now(),sign=Math.sign(value);
 if(now-wheelEvent>175||sign!==lastDirection)accumulated=0;wheelEvent=now;lastDirection=sign;
 accumulated+=Math.min(Math.abs(value),130)*sign;
 const tick=Math.abs(value)>=70?70:125;
 if(Math.abs(accumulated)>=tick||Math.abs(accumulated)>=30&&(now-wheelStamp>185)){
  stepWorld(sign);wheelStamp=now;lastDirection=sign;accumulated=0
 }
},{passive:false});
