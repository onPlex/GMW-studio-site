function validStore(k,url){
 try{
  const u=new URL(url);
  if(u.protocol!=='https:'||u.username||u.password||u.pathname==='/')return false;
  if(k==='steam')return u.hostname==='store.steampowered.com'&&/^\/app\/\d+(?:\/|$)/.test(u.pathname);
  if(k==='stove')return u.hostname==='store.onstove.com'&&/^\/(?:[a-zA-Z-]+\/)?(?:games?|products?)\/[^/]+/.test(u.pathname);
  return k==='pc'
 }catch{return false}
}
function setDestinations(project,link,url){
 const art={
  steam:'<svg viewBox="0 0 24 24" class="steam"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M.6 13l7.8 3.6 7.1-7.9" stroke="#161a22" stroke-width="2.3"/><circle cx="8.5" cy="16.7" r="2.7" stroke="#161a22" stroke-width="1.4"/><circle cx="15.85" cy="8.5" r="4.4" fill="#161a22"/><circle cx="15.85" cy="8.5" r="2.9" stroke="currentColor" stroke-width="1.3"/></svg>',
  stove:'<img src="assets/universe/stove.ico" alt="">',
  pc:'<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v3m-5 0h10"/></svg>'
 };
 const group=$('.storeLinks');group.replaceChildren();
 for(const slot of project.stores||[]){
  const k=slot.platform,name={steam:'Steam',stove:'STOVE',pc:'PC'}[k];
  if(!name)continue;
  const ok=slot.released===true&&validStore(k,slot.url);
  const b=document.createElement(ok?'a':'button');
  b.className='storeIcon';
  b.innerHTML=art[k]+'<span>'+name+'</span>';
  if(ok){b.href=slot.url;b.target='_blank';b.rel='noopener noreferrer';b.title=name+txt(' 상점 페이지',' store page')}
  else{b.disabled=true;b.title=name+' · '+(k==='pc'?txt('플랫폼 미정','Store undecided'):txt('출시 전','Unreleased'))}
  b.setAttribute('aria-label',b.title);group.append(b)
 }
 if(group.querySelector(':disabled')){
  const label=document.createElement('span');label.className='storeStatus';
  label.textContent=project.stores.some(s=>s.platform==='pc'&&!s.released)?txt('플랫폼 미정','Store TBD'):txt('출시 전','Unreleased');
  group.append(label)
 }
 link.querySelector('.tube')?.remove();link.classList.toggle('isVideo',!!url);
 if(url){
  link.insertAdjacentHTML('afterbegin','<svg class="tube" viewBox="0 0 24 24" aria-hidden="true"><use href="#video"/></svg>');
  link.querySelector('span').textContent=url===channel?txt('YouTube 채널','YouTube channel'):txt('YouTube에서 보기','Watch on YouTube')
 }
}
