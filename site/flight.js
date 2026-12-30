const passage=$('.passage'),lift=$('.lift'),warp=$('.passage canvas'),brush=warp.getContext('2d');
const modelCanvas=document.createElement('canvas');
modelCanvas.className='modelCanvas';modelCanvas.setAttribute('aria-hidden','true');
let sculptureView,flight=null,skyMotion=null,lastRender=0,modelTimer=0,shown=-1,previousPose=[0,0,0],gpuFailed=false;
function detachModel(){
 modelCanvas.parentElement?.classList.remove('live');
 modelCanvas.style.scale=1;modelCanvas.remove();shown=-1
}
function disableModels(){gpuFailed=true;detachModel()}
modelCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();disableModels()});
function mountModel(container,i){
 if(gpuFailed||reduced.matches||!window.createSculptures)return false;
 try{
  if(!sculptureView){
   sculptureView=window.createSculptures(modelCanvas);
   sculptureView.size(Math.max(480,Math.min(980,Math.round(Math.min(innerWidth*.41,innerHeight*.65)*Math.max(1.35,devicePixelRatio)))));
  }
  detachModel();container.append(modelCanvas);
  previousPose=[0,0,0];sculptureView.render(catalog[i].sculpture);
  shown=i;container.classList.add('live');return true
 }catch{disableModels();return false}
}
function centerModel(i,wait){
 clearTimeout(modelTimer);detachModel();
 modelTimer=setTimeout(()=>{
  if(i===index&&!flight&&!dialog.open&&!document.hidden)mountModel(planets[i].querySelector('.core'),i)
 },wait?720:140)
}
function rock(t,x,y){
 if(flight||shown!==index||reduced.matches||t-lastRender<48)return;
 lastRender=t;
 const hover=planets[index].matches(':hover');
 const pose=[Math.sin(t*.00048)*.157+x*(hover?.41:.235),Math.sin(t*.00069)*.048+y*.169,Math.cos(t*.00046)*.035];
 if(!previousPose.some((v,k)=>Math.abs(v-pose[k])>.003))return;
 previousPose=pose;
 try{sculptureView.render(catalog[index].sculpture,...pose)}catch{disableModels()}
}
function restoreSky(){if(shown!==index)centerModel(index,false)}
reduced.addEventListener('change',()=>{finishDive();centerModel(index,false)});
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=sat(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
function flyThrough(i,rect,button){
 const key=catalog[i].motion;
 const fromSpace=button.classList.contains('planet');
 const duration=passes[key][0]*(fromSpace?1:.66);

 clearTimeout(modelTimer);
 const width=innerWidth,height=innerHeight,R=Math.hypot(width,height);
 const px=rect.x+rect.width*.5,py=rect.y+rect.height*.5;
 const scale=Math.min(1.5,devicePixelRatio);
 warp.width=width*scale;warp.height=height*scale;brush.setTransform(scale,0,0,scale,0,0);
 passage.hidden=false;lift.querySelector('img').src=objectImages[catalog[i].sculpture];
 const pose=shown===i?previousPose.slice():[0,0,0];
 if(!fromSpace){detachModel()}else if(shown===i){detachModel();lift.append(modelCanvas);lift.classList.add('live');shown=i}
 else if(sculptureView&&!gpuFailed)mountModel(lift,i);
 const live=shown===i;
 button.classList.add('leaving');
 const start=performance.now();
 const transit={i,button,start,rect,live,pose,raf:0};
 flight=transit;
 hero.style.transformOrigin=px+'px '+(py+scrollY)+'px';
 const lead=$('.zoomArt img'),mini=$('.mini'),details=$('.details');
 for(const el of [lead,glow,details,room])el.getAnimations().forEach(a=>a.cancel());
 let prev=0;
 function tick(t){
  if(flight!==transit)return;
  const p=sat((t-start)/duration);
  if(p===1||reduced.matches||document.hidden){finishDive();return}
  transit.raf=requestAnimationFrame(tick);
  const direction=composeShot(key,p,width,height),{v:approach,u:towards,a:flare,dx,dy,roll,magnify,cfg}=direction;
  const X=lerp(px,width*.5,approach)+dx,Y=lerp(py,height*.5,approach)+dy;
  const w=lerp(rect.width,Math.max(rect.width,Math.min(width,height)*.75),approach);
  const grow=(1+.17*approach+.94*towards*towards)*magnify;
  const base=1+.51*towards+.7*flare;
  if(fromSpace)hero.style.transform='translate('+(X-px)+'px,'+(Y-py)+'px) scale('+base+')';
  if(fromSpace)hero.style.opacity=1-ease(p/.51);
  dialog.style.setProperty('--shade',ease(p/.55));
  if(fromSpace&&p<.71){
   lift.style.width=w+'px';
   lift.style.transform='translate3d('+X+'px,'+Y+'px,0) translate(-50%,-50%) scale('+(grow*(live&&!gpuFailed?1:1+towards**2*4.4))+') rotate('+roll+'deg)';
   lift.style.opacity=1-flare;
   if(live&&!gpuFailed&&t-prev>15){
    try{
     sculptureView.render(catalog[i].sculpture,pose[0]+cfg[1]*towards,pose[1]+cfg[2]*approach,pose[2]-.083*towards,towards*.98);
     prev=t
    }catch{disableModels()}
   }
  }else lift.style.opacity=0;
  gateway(key,p,X,Y,R,width,height,catalog[i].color);
  const reveal=ease((p-.532)/.22),focus=ease((p-.586)/.363),letter=ease((p-.681)/.297);
  dialog.style.setProperty('--open',reveal);
  dialog.style.setProperty('--field',ease((p-.36)/.39));
  dialog.style.setProperty('--copy',letter);
  dialog.style.setProperty('--rise',(1-letter)*31+'px');
  dialog.style.setProperty('--overshoot',1+(1-focus)*.77);
  dialog.style.setProperty('--slide-in',((1-focus)*(width>760?18:0))+'vw');
  lead.style.clipPath=artMask(key,reveal);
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
 $('.zoomArt img').style.clipPath='';$('.zoomArt img').style.transform='';dialog.classList.remove('diving');detachModel();
 for(let k of ['open','field','shade','copy','rise','overshoot','slide-in','iris'])dialog.style.removeProperty('--'+k);
 brush.clearRect(0,0,innerWidth,innerHeight);lift.style.cssText='';
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishDive();else if(!dialog.open)restoreSky()});
addEventListener('resize',finishDive);
