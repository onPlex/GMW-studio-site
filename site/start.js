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
function enableSculptures(){
 if(window.createSculptures||reduced.matches||document.querySelector('script[data-models]'))return;
 const lib=document.createElement('script');
 lib.dataset.models='true';lib.src='site/sculptures.js';lib.async=true;
 lib.onload=()=>{if(!dialog.open&&!document.hidden)centerModel(index,false)};
 document.head.append(lib)
}
requestAnimationFrame(()=>requestAnimationFrame(enableSculptures));
reduced.addEventListener('change',enableSculptures);
