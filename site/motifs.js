// Project ambience stays behind the artwork so the source remains readable.
const veil=document.createElement('canvas'),pen=veil.getContext('2d');
veil.className='motifs';veil.setAttribute('aria-hidden','true');dialog.insertBefore(veil,room);
const moteSet=Array.from({length:185},(_,i)=>({u:Math.random(),v:Math.random(),z:.15+Math.random()*.88,a:6.28*Math.random()}));
let motion=0,clocked=0;
function paintMotif(t){
 motion=0;if(dialog.classList.contains('still')||!dialog.open||document.hidden||full.open)return;
 if(!reduced.matches)motion=requestAnimationFrame(paintMotif);
 if(!reduced.matches&&((flight&&t-flight.start<flight.duration*.74)||t-clocked<fxBudget.current.ambient))return;
 clocked=t;
 const w=innerWidth,h=innerHeight,d=Math.min(1.25,devicePixelRatio,Math.sqrt(940000/(w*h)))*Math.sqrt(fxBudget.current.pixels),time=reduced.matches?1:t*.00055;
 if(veil.width!==Math.floor(w*d)||veil.height!==Math.floor(h*d)){veil.width=w*d;veil.height=h*d;pen.setTransform(d,0,0,d,0,0)}
 const C=pen,mode=catalog[detailID].motion;
 C.clearRect(0,0,w,h);
 C.fillStyle=C.strokeStyle=mode==='snow'?'#fff8e7':catalog[detailID].color;
 C.lineWidth=.85;
 const path=(draw,alpha)=>{C.globalAlpha=alpha;C.beginPath();draw();C.stroke()};
 if(mode==='beat'||mode==='song'||mode==='stage'){
  for(let i=0;i<11;i++)path(()=>{
   for(let X=0;X<=w+2;X+=3/fxBudget.current.pixels){
    let u=X/w,beat=Math.sin(u*14+time*1.4+i*.12)*Math.sin(7*u+time*.7),y=.89+.048*beat+.008*i;
    if(mode==='beat')y+=Math.exp(-90*Math.pow(u-.36,2))*.085*Math.sin(X*.15+time*4);
    else y+=.038*Math.sin(X*.026+i*.43-time);
    C.lineTo(X,h*y)
   }
  },.16)
 }
 if(mode==='door'||mode==='stage'||mode==='frame'){
  const cx=w*.331,cy=h*.468;
  for(let i=0;i<6;i++){
   let phase=(i/6+time*.06)%1,a=phase*w*.42,b=phase*h*.88;
   path(()=>C.rect(cx-a,cy-b,a*2,b*2),.28*Math.sin(Math.PI*phase))
  }
 }
 if(mode==='ripples'||mode==='orbit'||mode==='sky'){
  for(let j=0;j<7;j++){
   const u=(time*.045+j/7)%1;
   path(()=>C.ellipse(w*.315,h*.52,w*u*.62,h*u*.7,mode==='orbit'?-time*.11:0,0,Math.PI*2),.255*Math.sin(u*Math.PI))
  }
 }
 if(mode==='threads'){
  for(let j=0;j<16;j++){
   let x=w*(.09+j*.033),y=h*(.162+Math.sin(time+j)*.034);
   path(()=>{C.moveTo(w*.375,0);C.lineTo(x,y)},.38);
   C.beginPath();C.arc(x,y,3,0,6.29);C.fill()
  }
 }
 if(mode==='sky'||mode==='lamp'){
  let grad=C.createRadialGradient(w*.33,h*.29,1,w*.33,h*.29,w*.39);grad.addColorStop(0,catalog[detailID].color);grad.addColorStop(1,'transparent');
  C.save();C.globalAlpha=.36+Math.cos(time*2)*.15;C.fillStyle=grad;C.fillRect(0,0,w,h);C.restore()
 }
 for(let j=0,n=fxBudget.count(mode==='snow'?168:84);j<n;j++){
  let {u,v,z,a}=moteSet[j],px=u*w+Math.sin(time*z+a)*26,py=((v+(mode==='snow'?1:-1)*time*z*.072)%1+1)%1*h,r=(j%7===0?3.5:1.6)*z;
  C.globalAlpha=(.31+Math.sin(time*1.8+a)*.18)*z;
  if(px>w*.62&&py<h*.8&&py>h*.18)C.globalAlpha*=.37;
  if(mode==='pixel'||mode==='city'){C.fillRect(Math.round(px/12)*12,Math.floor(py/12)*12,4*z,mode==='city'?17*z:5*z);continue}
  if(mode==='petal'||mode==='ripples'){C.beginPath();C.ellipse(px,py,r*2.65,r*1.15,time+a,0,6.29);C.fill();continue}
  C.beginPath();C.arc(px,py,r,0,6.29);C.fill()
 }
}
function startMotif(){cancelAnimationFrame(motion);motion=requestAnimationFrame(paintMotif)}
full.addEventListener('close',startMotif);addEventListener('resize',startMotif);document.addEventListener('visibilitychange',startMotif);
