lang(0);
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
