// Avoid rasterising seven transparent sculptures, masks and orbit tracks
// in the same frame. Navigation, including the first tap, is never gated.
if(!reduced.matches){
 hero.classList.add('arrival');
 let introTimer;
 navState.dismissIntro=clearIntro;
 function clearIntro(){
  navState.dismissIntro=null;
  clearTimeout(introTimer);
  hero.classList.remove('arrival','satellites','gather');
  hero.removeEventListener('pointerdown',navigate);
  hero.removeEventListener('keydown',navigate);
  hero.removeEventListener('wheel',clearIntro);
  reduced.removeEventListener('change',clearIntro);
  dialog.removeEventListener('close',clearIntro)
 }
 function introduce(){
  if(!hero.classList.contains('arrival'))return;
  if(dialog.open)return;
  hero.classList.replace('arrival','satellites');
  introTimer=setTimeout(()=>{
   if(dialog.open)return;
   hero.classList.replace('satellites','gather');
   introTimer=setTimeout(clearIntro,490)
  },110)
 }
 // Skip the entrance for direct manipulation, but never reveal all the
 // hidden layers behind the camera when a user immediately enters a world.
 function navigate(e){
  if(!e.target.closest('.explore,.project,.planet[data-slot="0"]'))clearIntro()
 }
 hero.addEventListener('pointerdown',navigate,{passive:true});
 hero.addEventListener('keydown',navigate);
 hero.addEventListener('wheel',clearIntro,{passive:true});
 reduced.addEventListener('change',clearIntro);
 dialog.addEventListener('close',clearIntro);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(hero.classList.contains('arrival'))introTimer=setTimeout(introduce,200)
 }))
}
lang(0);
// Lay out the first title and controls with the home screen. No speculative
// artwork requests here, including on metered connections.
if(!reduced.matches){
 populateRoom(index,true);
 dialog.classList.add('sizing')
}
function oldAnchors(){
 const hash=location.hash.slice(1);
 if(['about','company','capability'].includes(hash))$('#studio').scrollIntoView({behavior:'instant'});
 if(['games','training'].includes(hash)){
  selectCategory(hash==='games'?'game':'education');
  $('#works').scrollIntoView({behavior:'instant'})
 }
}
addEventListener('hashchange',oldAnchors);
addEventListener('load',oldAnchors);

// Give the first paint and input priority over preparing the featured artwork.
addEventListener('load',()=>{
 const prime=()=>liveArt.prime();
 if(window.requestIdleCallback)requestIdleCallback(prime,{timeout:1200});
 else setTimeout(prime,320)
},{once:true});
