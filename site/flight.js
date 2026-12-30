const passage=$('.passage'),lift=$('.lift'),warp=$('.passage canvas'),brush=warp.getContext('2d');
// Reuse the full resolution renders of each sculpture throughout the flight.
let flight=null;
reduced.addEventListener('change',finishDive);
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=sat(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
function flyThrough(i,rect,button){
 const key=catalog[i].motion;
 const fromSpace=button.classList.contains('planet');
 const duration=passes[key][0]*(fromSpace ? .72 : .54);

 const width=innerWidth,height=innerHeight,R=Math.hypot(width,height);
 const px=rect.x+rect.width*.5,py=rect.y+rect.height*.5;
 const scale=Math.min(1.35,devicePixelRatio,Math.sqrt(900000/(width*height)));
 warp.width=width*scale;warp.height=height*scale;brush.setTransform(scale,0,0,scale,0,0);
 passage.hidden=false;lift.querySelector('img').src=objectImages[catalog[i].sculpture];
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
 for(const el of [lead,glow,details,room])el.getAnimations().forEach(a=>a.cancel());

 function tick(t){
  if(flight!==transit)return;
  const p=sat((t-start)/duration);
  if(p===1||reduced.matches||document.hidden){finishDive();return}
  transit.raf=requestAnimationFrame(tick);
  const direction=composeShot(key,p,width,height),{v:approach,u:towards,a:flare,dx,dy,roll,magnify,cfg}=direction;
  const X=lerp(px,width*.5,approach)+dx,Y=lerp(py,height*.5,approach)+dy;
  const w=lerp(rect.width,side,approach);
  const grow=(1+.17*approach+.94*towards*towards)*magnify;
  const base=1+.51*towards+.7*flare;
  if(fromSpace)hero.style.transform='translate('+(X-px)+'px,'+(Y-py)+'px) scale('+base+')';
  if(fromSpace)hero.style.opacity=1-ease(p/.51);
  dialog.style.setProperty('--shade',ease(p/.55));
  if(fromSpace&&p<.71){
   const zoom=(w/side)*grow*(1+3.1*towards*towards);
   const tilt='rotateY('+(cfg[1]*towards*23)+'deg) rotateX('+(cfg[2]*approach*20)+'deg)';
   lift.style.transform='translate3d('+X+'px,'+Y+'px,0) translate(-50%,-50%) scale('+zoom+') rotate('+roll+'deg) '+startPose+' '+tilt;
   lift.style.opacity=1-flare;
  }else lift.style.opacity=0;
  gateway(key,p,X,Y,R,width,height,catalog[i].color);
  const reveal=ease((p-.532)/.22),focus=ease((p-.586)/.363),letter=ease((p-.681)/.297);
  dialog.style.setProperty('--open',reveal);
  dialog.style.setProperty('--field',ease((p-.36)/.39));
  dialog.style.setProperty('--copy',letter);
  dialog.style.setProperty('--rise',(1-letter)*31+'px');
  lead.style.clipPath=reveal===1?'none':artMask(key,reveal);
  const liftY=key==='sky'?(1-focus)*13:key==='lamp'?(focus-1)*16:0;
  lead.style.transform='translate('+(1-focus)*(width>760?18:0)+'vw,'+liftY+'vh) scale('+(1+(1-focus)*.76*cfg[4])+')';
 }
 tick(start)
}
function finishDive(){
 if(!flight)return;
 cancelAnimationFrame(flight.raf);flight.button.classList.remove('leaving');flight=null;
 hero.style.transform=hero.style.opacity=hero.style.transformOrigin='';
 passage.hidden=true;
 $('.zoomArt img').style.clipPath='';$('.zoomArt img').style.transform='';dialog.classList.remove('diving');
 for(let k of ['open','field','shade','copy','rise'])dialog.style.removeProperty('--'+k);
 warp.width=warp.height=1;lift.style.cssText='';
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishDive();});
addEventListener('resize',finishDive);
