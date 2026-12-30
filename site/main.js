const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const channel=$('.yt').href;
const groups=['all','film','game','education','xr'];
const projects=catalog.map(o=>[o.image,o.categories.map(c=>groups.indexOf(c)),o.type,o.title,o.titleEn,o.description,o.descriptionEn,o.video==='channel'?channel:o.video]);
const icon='<svg class="up" aria-hidden="true"><use href="#arrow"/></svg>';
let en=0,index=0,filter=0,expanded=false;
const hero=$('.hero'),dialog=$('dialog'),menu=$('.menu'),dots=$('.meter');
const txt=(a,b)=>en?b:a;
function showWorks(){
 const grid=$('.grid');for(const el of grid.children)observer.unobserve(el);grid.replaceChildren();
 let items=projects.map((p,i)=>i).filter(i=>!filter||projects[i][1].includes(filter));
 for(let i of items.slice(0,expanded?items.length:6)){
  const p=projects[i],c=document.createElement('button');c.className='tile';c.dataset.n=i;
  c.innerHTML='<span class="art"><img alt="" loading="lazy" src="'+thumbs[p[0]]+'"></span><span class="row">'+p[3+en]+icon+'</span><small>'+p[2]+'</small>';
  c.style.setProperty('--tint',catalog[i].color);c.style.setProperty('--wait',items.indexOf(i)%6*48+'ms');c.querySelector('.art').insertAdjacentHTML('beforeend',symbol(i));c.onclick=()=>openProject(i,c);grid.append(c)
 }
 revealGallery();const more=$('.more');more.hidden=items.length<=6;more.setAttribute('aria-expanded',expanded);
 more.innerHTML=(expanded?txt('접기','Show less'):txt('작품 더 보기','More projects'))+'<svg viewBox="0 0 24 24"><path d="M4 12h16'+(expanded?'':'M12 4v16')+'"/></svg>';
 all('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===filter))
}
all('.filters button').forEach((b,i)=>b.onclick=()=>{filter=i;expanded=false;showWorks()});
$('.more').onclick=()=>{expanded=!expanded;showWorks();if(!expanded)$('#works').scrollIntoView();else all('.tile')[6].focus({preventScroll:true})};
function nav(open){$('#nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>nav(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){nav(false);menu.focus()}});
all('[data-en]').forEach(el=>el.dataset.ko=el.innerHTML);
function lang(i){
 en=i;document.title=txt('고마워.Studio | 영상·애니메이션, 게임, 교육, XR','Gomawo Studio | Film, Games, Education & XR');document.documentElement.lang=txt('ko','en');
 all('[data-en]').forEach(el=>el.innerHTML=el.dataset[txt('ko','en')]);
 all('.lang button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 $('.prev').setAttribute('aria-label',txt('이전 작품','Previous work'));$('.next').setAttribute('aria-label',txt('다음 작품','Next work'));$('.close').setAttribute('aria-label',txt('닫기','Close'));
 slide(index,false);showWorks();syncWorld();
}
all('.lang button').forEach((b,i)=>b.onclick=()=>lang(i));
