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
