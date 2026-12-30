const reduced=matchMedia('(prefers-reduced-motion: reduce)'),world=$('#worlds'),soundButton=$('.audio'),portal=$('.portal');

let soundOn=false,worldOn=false,bookIndex=0;
const mixer=(()=>{
 const beds=['snow','hill','room','well','rift','garden','theater','void','jade','opera','petals','street','sky','desk'];
 const Context=window.AudioContext||window.webkitAudioContext;
 // WebKit ports without Web Audio still support playback from media elements.
 if(!Context||!Context.prototype.createStereoPanner){
  const sounds=new Map();
  let loop=null;
  function start(name,bed){
   if(!soundOn||document.hidden)return;
   let el=sounds.get(name);
   if(!el){el=new Audio(assetBase+'sounds/'+name+'.mp3');sounds.set(name,el)}
   el.loop=bed;el.volume=bed?.44:.57;
   if(!bed)el.currentTime=0;
   if(bed)loop=el;
   el.play().catch(()=>{if(el===loop&&soundOn&&!document.hidden){soundOn=false;audioUI();set(0)}})
  }
  function set(i){
   if(soundOn&&!document.hidden&&loop&&loop===sounds.get(beds[i])&&!loop.paused)return;
   if(loop)loop.pause();loop=null;
   if(!soundOn||document.hidden){sounds.forEach(el=>el.pause());return}
   start(beds[i],true)
  }
  return {unlock(){},set,hit(n){start(n,false)},pan(){}}
 }
 const banks=new Map();
 let ctx,bus,current,epoch=0,last=0;
 function unlock(){
  if(!ctx){
   ctx=new Context();bus=ctx.createGain();
   const safety=ctx.createDynamicsCompressor();safety.threshold.value=-8;safety.ratio.value=6;
   bus.connect(safety).connect(ctx.destination)
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }
 function read(n){
  if(!banks.has(n)){
   const load=fetch(assetBase+'sounds/'+n+'.mp3').then(response=>{
    if(!response.ok)throw new Error('Sound unavailable');
    return response.arrayBuffer()
   });
   banks.set(n,load.then(bytes=>ctx.decodeAudioData(bytes)).then(b=>{
    let sum=0,peak=.00001;
    const data=b.getChannelData(0);
    for(let j=0;j<data.length;j++){sum+=data[j]*data[j];peak=Math.max(peak,Math.abs(data[j]))}
    const bed=beds.includes(n),rms=Math.sqrt(sum/data.length);
    const gain=Math.min((bed?.024:.058)/(rms||1),(bed?.33:.56)/peak);
    if(bed){
     // Keep loop boundaries continuous even on decoders that retain MP3 padding.
     const ramp=Math.round(b.sampleRate*.025);
     for(let k=0;k<b.numberOfChannels;k++){
      const a=b.getChannelData(k);for(let j=0;j<ramp;j++){a[j]*=j/ramp;a[a.length-1-j]*=j/ramp}
     }
    }
    return {b,gain}
   }).catch(err=>{banks.delete(n);throw err}))
  }
  return banks.get(n)
 }
 function play(n,buf,loop,pan){
  const src=ctx.createBufferSource(),g=ctx.createGain(),st=ctx.createStereoPanner();
  src.buffer=buf.b;src.loop=loop;st.pan.value=pan;
  g.gain.value=loop?0:buf.gain;
  if(loop)g.gain.linearRampToValueAtTime(buf.gain,ctx.currentTime+.65);
  src.connect(g).connect(st).connect(bus);src.start();
  src.onended=()=>{src.disconnect();st.disconnect();g.disconnect()};
  return {src,g,st,n}
 }
 async function set(i){
  const id=++epoch;
  if(!ctx)return;
  let active=soundOn&&!document.hidden;
  const t=ctx.currentTime;
  bus.gain.setTargetAtTime(active?1:0,t,.012);
  if(active){unlock();read('touch'+i).catch(()=>{});if(current?.n===beds[i])return}
  if(current){
   const {g,src}=current;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,active?.13:.015);src.stop(t+(active?.65:.05));current=null
  }
  if(!active)return;
  try{let loop=await read(beds[i]);if(id===epoch)current=play(beds[i],loop,true,0)}
  catch{if(id===epoch){soundOn=false;audioUI();mix()}}
 }
 async function hit(n,pan=0){
  if(!ctx||!soundOn||document.hidden)return;
  if(n.startsWith('touch')){if(ctx.currentTime-last<.25&&last>0)return;last=ctx.currentTime}
  const id=epoch;
  try{const buf=await read(n);if(soundOn&&!document.hidden&&(!n.startsWith("touch")||id===epoch))play(n,buf,false,pan)}catch{}
 }
 return {set,hit,unlock,pan(x){if(current)current.st.pan.setTargetAtTime(x*.32,ctx.currentTime,.18)}}
})();
function mix(){mixer.set(dialog.open?detailID:worldOn?bookIndex:index)}
function effect(n){mixer.hit(n)}
function audioUI(){
 const label=soundOn?txt('소리 끄기','Mute'):txt('소리 켜기','Enable sound');
 for(let b of [soundButton,$('.spatial')]){
  b.setAttribute('aria-pressed',soundOn);b.setAttribute('aria-label',label);b.title=label
 }
 soundButton.lastElementChild.textContent=soundOn?'SOUND ON':'SOUND OFF';
 $('.spatial span').textContent=soundOn?txt('소리 켜짐','Sound on'):txt('소리 켜기','Sound off')
}
$('.spatial').onclick=soundButton.onclick=()=>{soundOn=!soundOn;if(soundOn)try{mixer.unlock()}catch{soundOn=false}audioUI();mix();if(soundOn)effect('click')};
document.addEventListener('visibilitychange',mix);



new IntersectionObserver(([e])=>{worldOn=e.isIntersecting;mix()},{threshold:0,rootMargin:'-25% 0px -20%'}).observe(world);
document.addEventListener('click',e=>{
 if(e.target.closest('.inspect'))effect('open');
 else if(e.target.closest('.filters button,.close,.more,.menu'))effect('click')
});
const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}},{threshold:.06});
function revealGallery(){all('.tile').forEach(el=>observer.observe(el))}
all('#studio>div,footer h2').forEach(el=>observer.observe(el));
$('.grid').addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 const tile=e.target.closest('.tile');if(!tile)return;const r=tile.getBoundingClientRect(),art=tile.querySelector('.art');
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 art.style.cssText='transform:perspective(900px) rotateX('+((.5-y)*8)+'deg) rotateY('+((x-.5)*9)+'deg);--mx:'+100*x+'%;--my:'+100*y+'%;';
});
$('.grid').addEventListener('pointerout',e=>{let tile=e.target.closest('.tile');if(tile&&!tile.contains(e.relatedTarget))tile.querySelector('.art').style.cssText=''});
