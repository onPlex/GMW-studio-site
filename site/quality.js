// Hardware hints set only the initial budget. Adjust using the currently visible
// camera's frame intervals. The renderer never delays input or the camera itself.
const fxBudget=(()=>{
 const profiles=[
  {name:'light', density:.44, pixels:.48, ambient:62, paint:46, surface:864},
  {name:'balanced', density:.72, pixels:.75, ambient:46, paint:32, surface:1080},
  {name:'full', density:1, pixels:1, ambient:31, paint:31, surface:1800}
 ];
 const cores=navigator.hardwareConcurrency||8,ram=navigator.deviceMemory||8;
 const small=ram<=2||cores<=2;
 const initial=small?0:(ram<=4||cores<=4?1:2);
 const settle=performance.now()+650;
 let tier=initial,previous=0,source='',evidence=0,steady=0,density=profiles[tier].density;
 function change(next){
  tier=next;evidence=steady=0;
  document.documentElement.dataset.fx=profiles[tier].name
 }
 function reset(){previous=steady=evidence=0;source=''}
 function sample(now,scene){
  const dt=now-previous,switched=source!==scene;
  previous=now;source=scene;
  if((scene==='sky'&&now<settle)||switched||dt<=0||dt>450||document.hidden||reduced.matches){
   steady=evidence=0;return
  }
  // React faster during a short flight than during idle animation.
  // A single load hiccup must not permanently lower the quality.
  if(dt>22){
   steady=0;evidence+=dt>45?1.5:1;
   if(evidence>=(scene==='flight'?1.95:3.5)&&tier>0)change(tier-1)
  }else{
   evidence=Math.max(0,evidence-dt/420);
   steady+=dt;
   if(steady>5000&&scene!=='flight'&&tier<2&&!(small&&tier===1))change(tier+1)
  }
  density+=(profiles[tier].density-density)*(1-Math.exp(-Math.min(dt,50)/160))
 }
 change(tier);
 document.addEventListener('visibilitychange',reset);
 reduced.addEventListener('change',reset);
 return {sample,reset,get current(){return profiles[tier]},get density(){return density},
  count(n){return Math.max(1,Math.round(n*density))}}
})();
