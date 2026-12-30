// Faint bands of dust behind the worlds, generated once for each viewport.
const space=$('.dust'),stars=$('.stars'),ctx=stars.getContext('2d'),bg=space.getContext('2d');
let w,h,running,last=0,mx=0,my=0,x=0,y=0,offset=0,glints=[],seed=1206,visible=true;
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const g=Float32Array.from({length:256*256},random);
function noise(x,y){
 let X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;
 u*=u*(3-2*u);v*=v*(3-2*v);
 const i=(X&255)+((Y&255)<<8),a=g[i]*(1-u)+g[(i+1)&65535]*u,b=g[(i+256)&65535]*(1-u)+g[(i+257)&65535]*u;
 return a*(1-v)+b*v
}
let skyRevision=0;
async function nebula(){
 const revision=++skyRevision;
 let localSeed=1287;
 const random=()=>{localSeed=(Math.imul(1664525,localSeed)+1013904223)>>>0;return localSeed/4294967296};
 // Spread procedural background generation across short tasks, including on rotation.
 let slice=performance.now();
 const W=Math.ceil(Math.min(w,800,Math.ceil(Math.sqrt(405000*w/h)))*Math.sqrt(fxBudget.current.pixels)),H=Math.floor(h*W/w);
 let f=bg.createImageData(W,H),d=f.data;
 const weights=Array.from({length:7},(_,k)=>.59**k);
 for(let y=0;y<H;y++){
  if(performance.now()-slice>5){
   if(window.scheduler?.yield)await window.scheduler.yield();
   else await new Promise(resolve=>setTimeout(resolve,0));
   if(revision!==skyRevision)return;
   slice=performance.now()
  }
  for(let x=0;x<W;x++){
   let a=x/W,b=y/H,A=a*5.4,B=b*4.2,n=0;
   for(let k=0;k<7;k++){n+=noise(A,B)*weights[k];let t=A*1.84-B*.94;B=B*1.84+.94*A;A=t}
   let dist=b-.96+a*.76+.125*(n-1.2)+.033*Math.sin(12*a);
   const power=Math.max(0,n-.4);
   let field=power*power*Math.sqrt(power)*Math.exp(-14*dist*dist);
   let gold=Math.max(0,1-3.9*Math.abs(a-.59))*.88+.12;
   let i=4*(y*W+x),j=field*(.23+.8*a),p=(random()-.5)*6;
   d[i]=8+8*n+j*(28+gold*72)+p;d[i+1]=12+10*n+j*(44+gold*15)+p;d[i+2]=26+16*n+j*(82-gold*45)+p;d[i+3]=255
  }
 }
 space.width=W;space.height=H;
 bg.putImageData(f,0,0);
 for(let k=0;k<Math.min(W*H/65,21000);k++){
  let x=random()*W,y=random()*H;
  if(k%2)y=H*(.97-.76*x/W+(random()+random()+random()-1.5)*.235);
  let a=random()**5;bg.fillStyle='rgba(255,243,215,'+(.06+a*.57)+')';
  bg.fillRect(x,y,.38+random()*.98,.38+random()*.98)
 }
}
let starPixels;
function fitStars(){
 starPixels=fxBudget.current.pixels;
 const r=Math.min(devicePixelRatio,1.35,Math.sqrt(1500000/(w*h)))*Math.sqrt(starPixels);
 stars.width=w*r;stars.height=h*r;ctx.setTransform(r,0,0,r,0,0)
}
function fit(){
 if(w===hero.clientWidth&&h===hero.clientHeight){scrollUpdate();requestOrbit();return}
 w=hero.clientWidth;h=hero.clientHeight;seed=1287;
 fitStars();
 nebula();glints=Array.from({length:Math.min(360,Math.round(w*h/3650))},(_,j)=>({x:random()*w,y:random()*h,z:random(),phase:random()*6.28,big:j%17===0}));
 scrollUpdate();run()
}
function scrollUpdate(){
 offset=Math.min(1,scrollY/h);soundButton.classList.toggle('compact',offset>.12);soundButton.classList.toggle('ending',scrollY+innerHeight>document.documentElement.scrollHeight-122);
 if(!reduced.matches)hero.querySelector('.copy').style.transform='translateY('+offset*h*.158+'px)'
}
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/w-.5;my=(e.clientY+scrollY)/h-.5}});
hero.onpointerleave=()=>mx=my=0;
const rings=$('.rings');
let starStamp=-Infinity;
function draw(t){
 running=0;if(!visible||document.hidden||dialog.open)return;
 fxBudget.sample(t,'sky');
 const still=reduced.matches;
 if(!still)running=requestAnimationFrame(draw);
 const dt=last?Math.max(0,Math.min(80,t-last)):16;last=t;
 const follow=1-Math.exp(-dt*.011);
 x+=((still?0:mx)-x)*follow;y+=((still?0:my)-y)*follow;
 let scroll=still?0:offset;
 system.style.transform='translate('+x*21+'px,'+(y*19+scroll*h*.29)+'px) scale('+(1+scroll*.27)+')';
 system.style.opacity=Math.max(0,1-scroll*1.33);
 advanceOrbits(t,x,y);

 const spinAngle=navState.phase*.195+navState.base*.18;
 rings.style.transform='rotate('+(-23+x*2+scroll*11+spinAngle*38)+'deg)';
 // Run the foreground at display refresh rate; limit only the ambient particles.
 const busy=navState.grab||Math.abs(navState.speed)>=.05;
 if(!still&&t-starStamp<(busy?fxBudget.current.ambient-16:fxBudget.current.ambient))return;
 starStamp=t;
 if(starPixels!==fxBudget.current.pixels)fitStars();
 const swirl=Math.max(-1,Math.min(navState.speed*.109,1));
 ctx.clearRect(0,0,w,h);
 const time=t*.00064;
 const cx=w<=760?w*.5:w*.685,cy=w<=760?h*.29:h*.46;
 const count=fxBudget.count(glints.length);
 for(let i=0;i<count;i++){
  const a=glints[i];
  let size=.4+a.z*1.09,c=a.phase+time*(.36+a.z*1.34),alpha=(.65+.33*Math.sin(c)),u=a.x-x*37*a.z+Math.cos(c*.32)*4,v=a.y-y*28*a.z+Math.sin(c*.48)*4+scroll*h*.16*a.z;
  const angle=spinAngle*(.18+a.z*.88),co=Math.cos(angle),si=Math.sin(angle);
  let du=u-cx,dv=v-cy;
  u=((du*co-dv*si+cx)%w+w)%w;v=((du*si+dv*co+cy)%h+h)%h;
  if(Math.abs(swirl)>.02){
   ctx.globalAlpha=.22*alpha;ctx.strokeStyle='#e1d4b4';ctx.lineWidth=.85;
   ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+(v-cy)*swirl*.083,v-(u-cx)*swirl*.083);ctx.stroke()
  }
  ctx.globalAlpha=alpha;ctx.fillStyle=a.z>.6?'#ffdfa1':'#e0f2ff';
  if(a.big){
   let r=(2.6+size*3)*alpha;
   ctx.save();ctx.translate(u,v);ctx.shadowBlur=10*fxBudget.current.pixels;ctx.shadowColor='#ffd193';ctx.beginPath();
   ctx.moveTo(0,-r*1.7);ctx.quadraticCurveTo(.12*r,-.11*r,r,0);ctx.quadraticCurveTo(.12*r,.11*r,0,r*1.7);ctx.quadraticCurveTo(-.1*r,.1*r,-r,0);ctx.quadraticCurveTo(-.11*r,-.12*r,0,-r*1.7);ctx.fill();ctx.restore()
  }else{ctx.beginPath();ctx.arc(u,v,size*.81,0,6.29);ctx.fill()}
 }
}
function run(){cancelAnimationFrame(running);running=requestAnimationFrame(draw)}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(hero);
dialog.addEventListener('close',run);document.addEventListener('visibilitychange',run);reduced.addEventListener('change',run);
addEventListener('scroll',scrollUpdate,{passive:true});
let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fit,140)});
fit();
window.reviveOrbit=()=>{if(!running)running=requestAnimationFrame(draw)};
