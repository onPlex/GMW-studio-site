const passage=$('.passage'),lift=$('.lift'),warp=$('.passage canvas'),brush=warp.getContext('2d');
// Reuse the full resolution renders of each sculpture throughout the flight.
let flight=null;
const shade=document.createElement('div');
shade.className='flightShade';
dialog.prepend(shade);
reduced.addEventListener('change',finishDive);
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=sat(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
function flyThrough(i,rect,button){
 const key=catalog[i].motion;
 const fromSpace=button.classList.contains('planet');
 const duration=passes[key][0]*(fromSpace ? .72 : .54);

 const width=innerWidth,height=innerHeight,R=Math.hypot(width,height);
 const px=rect.x+rect.width*.5,py=rect.y+rect.height*.5;
 // Only the particle buffer is budgeted. Art, text and the hero stay at native resolution.
 let pixels;
 function fitEffects(){
  pixels=fxBudget.current.pixels;
  const scale=Math.min(1.35,devicePixelRatio,Math.sqrt(800000/(width*height)))*Math.sqrt(pixels);
  warp.width=width*scale;warp.height=height*scale;
  brush.setTransform(warp.width/width,0,0,warp.height/height,0,0)
 }
 fitEffects();
 warp.style.visibility='';passage.hidden=false;lift.querySelector('img').src=objectImages[catalog[i].sculpture];
 const side=Math.max(rect.width,Math.min(width,height)*.75);
 lift.style.width=side+'px';
 const startPose=fromSpace?button.querySelector('img').style.transform:'';
 if(!fromSpace)lift.style.opacity=0;
 button.classList.add('leaving');
 const start=performance.now();
 const transit={i,button,start,duration,rect,raf:0};
 flight=transit;
 hero.style.transformOrigin=px+'px '+(py+scrollY)+'px';
 const lead=$('.zoomArt img'),details=$('.details');


 // Update only the layers being revealed, without allocating all their
 // compositing surfaces on the same frame or restyling the entire dialog.
 const copy=[details,$('.mini'),$('.artSwitch'),$('.artTool'),$('#detail .close')];
 const liftY=key==='sky'?13:key==='lamp'?-16:0;
 transit.reset=()=>{
  for(const el of [shade,glow,veil,lead,...copy])el.style.opacity='';
  for(const el of copy)el.style.translate='';
  lead.style.transform=lead.style.clipPath=''
 };
 function reveal(p){
  shade.style.opacity=ease(p/.54);
  if(p>.36)glow.style.opacity=.43*ease((p-.36)/.39);
  if(p>.532){
   const mask=ease((p-.532)/.22),remaining=1-ease((p-.586)/.363);
   lead.style.opacity=mask;
   lead.style.clipPath=mask===1?'none':artMask(key,mask);
   lead.style.transform='translate3d('+(width>760?18*remaining:0)+'vw,'+(liftY*remaining)+'vh,0) scale('+(1+.76*remaining*passes[key][4])+')'
  }
  if(p>.68){
   const opacity=ease((p-.68)/.297);
   veil.style.opacity=opacity;
   for(const el of copy){
    el.style.opacity=opacity;el.style.translate='0 '+((1-opacity)*22)+'px'
   }
  }
 }
 function tick(t){
  if(flight!==transit)return;
  if(t>start)fxBudget.sample(t,'flight');
  const p=sat((t-start)/duration);
  if(p===1||reduced.matches||document.hidden){finishDive();return}
  transit.raf=requestAnimationFrame(tick);
  reveal(p);
  if(fromSpace)hero.style.opacity=1-ease(p/.51);
  const direction=composeShot(key,p,width,height),{v:approach,u:towards,a:flare,dx,dy,roll,magnify,cfg}=direction;
  const X=lerp(px,width*.5,approach)+dx,Y=lerp(py,height*.5,approach)+dy;
  const w=lerp(rect.width,side,approach);
  const grow=(1+.17*approach+.94*towards*towards)*magnify;
  // Zoom around the entry point. Moving the entire page towards the centre
  // would expose the rectangular edge of the sky on tall screens.
  if(fromSpace&&p<.52)hero.style.transform='scale('+(1+.19*approach+.34*towards)+')';
  if(fromSpace&&p<.71){
   const zoom=(w/side)*grow*(1+3.1*towards*towards);
   const tilt='rotateY('+(cfg[1]*towards*23)+'deg) rotateX('+(cfg[2]*approach*20)+'deg)';
   lift.style.transform='translate3d('+X+'px,'+Y+'px,0) translate(-50%,-50%) scale('+zoom+') rotate('+roll+'deg) '+startPose+' '+tilt;
   lift.style.opacity=1-flare;
  }else lift.style.opacity=0;
  if(p>.065&&p<.94){
   // Downshift only before drawing a complete frame so no cleared canvas is presented.
   if(p<.55&&fxBudget.current.pixels<pixels)fitEffects();
   gateway(key,p,X,Y,R,width,height,catalog[i].color)
  }
  else if(p>=.94)warp.style.visibility='hidden';
 }
 tick(start)
}
function finishDive(){
 if(!flight)return;
 cancelAnimationFrame(flight.raf);
 flight.reset();
 flight.button.classList.remove('leaving');flight=null;
 hero.style.transform=hero.style.opacity=hero.style.transformOrigin='';
 passage.hidden=true;
 dialog.classList.remove('diving');dialog.style.removeProperty('--flight-time');
 warp.width=warp.height=1;lift.style.cssText='';
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishDive();});
addEventListener('resize',finishDive);
