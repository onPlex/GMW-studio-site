lang(0);
function oldAnchors(){
 const hash=location.hash.slice(1);
 if(['about','company','capability'].includes(hash))$('#studio').scrollIntoView({behavior:'instant'});
 if(['games','training'].includes(hash)){
  all('.filters button')[hash==='games'?2:3].click();
  $('#works').scrollIntoView({behavior:'instant'})
 }
}
addEventListener('hashchange',oldAnchors);
addEventListener('load',oldAnchors);
