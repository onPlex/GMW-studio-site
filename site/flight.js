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
 const scale=Math.min(1.35,devicePixelRatio,Math.sqrt(800000/(width*height)));
 warp.width=width*scale;warp.height=height*scale;brush.setTransform(scale,0,0,scale,0,0);
 warp.style.visibility='';passage.hidden=false;lift.querySelector('img').src=objectImages[catalog[i].sculpture];
 const side=Math.max(rect.width,Math.min(width,height)*.75);
 lift.style.width=side+'px';
 const startPose=fromSpace?button.querySelector('img').style.transform:'';
 if(!fromSpace)lift.style.opacity=0;
 button.classList.add('leaving');
 const start=performance.now();
 const transit={i,button,start,duration,rect,raf:0,animations:[]};
 flight=transit;
 hero.style.transformOrigin=px+'px '+(py+scrollY)+'px';
 const lead=$('.zoomArt img'),details=$('.details');
 for(const el of [lead,glow,details,room])el.getAnimations().forEach(a=>a.cancel());

 // Give each layer its own animation instead of invalidating inherited styles on every frame.
 const smooth='cubic-bezier(.333333,0,.666667,1)';
 function animate(el,frames,begin,length,easing=smooth){
  const a=el.animate(frames,{duration:length*duration,delay:begin*duration,fill:'both',easing});
  transit.animations.push(a)
 }
 animate(shade,{opacity:[0,1]},0,.54);
 animate(glow,{opacity:[0,.43]},.36,.39);
 animate(veil,{opacity:[0,1]},.68,.29);
 for(const el of [details,$('.mini'),$('.artSwitch'),$('.artTool'),$('#detail .close')]){
  animate(el,{opacity:[0,1],translate:['0 22px','0 0']},.681,.297)
 }
 const liftY=key==='sky'?13:key==='lamp'?-16:0;
 const startTransform='translate3d('+(width>760?18:0)+'vw,'+liftY+'vh,0) scale('+(1+.76*passes[key][4])+')';
 animate(lead,{transform:[startTransform,'translate3d(0,0,0) scale(1)']},.586,.363);
 animate(lead,{opacity:[0,1],clipPath:[artMask(key,0),artMask(key,1)]},.532,.22,key==='pixel'?'steps(12,end)':smooth);
 if(fromSpace)animate(hero,{opacity:[1,0]},0,.51);

 function tick(t){
  if(flight!==transit)return;
  const p=sat((t-start)/duration);
  if(p===1||reduced.matches||document.hidden){finishDive();return}
  transit.raf=requestAnimationFrame(tick);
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
  if(p>.065&&p<.94)gateway(key,p,X,Y,R,width,height,catalog[i].color);
  else if(p>=.94)warp.style.visibility='hidden';
 }
 tick(start)
}
function finishDive(){
 if(!flight)return;
 cancelAnimationFrame(flight.raf);
 for(const a of flight.animations)a.cancel();
 flight.button.classList.remove('leaving');flight=null;
 hero.style.transform=hero.style.opacity=hero.style.transformOrigin='';
 passage.hidden=true;
 dialog.classList.remove('diving');dialog.style.removeProperty('--flight-time');
 warp.width=warp.height=1;lift.style.cssText='';
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishDive();});
addEventListener('resize',finishDive);
