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
