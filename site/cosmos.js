let detailID=0,roomList=[],origin=null,closing=false;
const orbit=$('.orbits'),system=$('.planetarium'),room=$('.room'),glow=$('.haze');
// The haze never needs poster resolution. Blur a small cover crop once, then
// let the compositor move only its bitmap during entry and pointer parallax.
const hazeMap=document.createElement('canvas'),hazePen=hazeMap.getContext('2d');
glow.append(hazeMap);
let hazeName='',hazeImage=null,hazeTimer;
function rasterHaze(){
 const photo=hazeImage;
 if(!photo)return;
 const scale=Math.min(1,224/Math.max(innerWidth,innerHeight));
 const w=hazeMap.width=Math.max(1,Math.round(innerWidth*scale));
 const h=hazeMap.height=Math.max(1,Math.round(innerHeight*scale));
 const cover=Math.max(w/photo.width,h/photo.height);
 const radius=Math.max(2.5,32*scale),margin=Math.ceil(radius*2);
 // Overscan avoids a dark transparent fringe near the edges.
 const zoom=cover*(1+2*margin/Math.min(w,h));
 hazePen.filter='blur('+radius+'px)';
 hazePen.drawImage(photo,-margin,-margin,photo.width*zoom,photo.height*zoom);
 glow.classList.add('baked')
}
function prepareHaze(name){
 if(name===hazeName)return;
 hazeName=name;hazeImage=null;
 glow.classList.remove('baked');
 glow.style.backgroundImage='';
 if(!hazePen||!('filter' in hazePen))fallbackHaze(name)
}
function fallbackHaze(name){
 if(hazeName===name)glow.style.backgroundImage='url('+thumbs[name]+')'
}
function paintPreview(name,preview){
 if(hazeName!==name||!hazePen||!('filter' in hazePen))return;
 const tiny=hazeImage=document.createElement('canvas');
 tiny.width=preview.width;tiny.height=preview.height;
 tiny.getContext('2d').putImageData(preview,0,0);
 rasterHaze()
}
addEventListener('resize',()=>{
 clearTimeout(hazeTimer);
 hazeTimer=setTimeout(rasterHaze,180)
});
const fmt=n=>String(n).padStart(2,'0'),N=projects.length;
function symbol(i){return '<svg class="glyph" aria-hidden="true" viewBox="0 0 32 32"><path d="'+catalog[i].symbol+'"/></svg>'}

const planets=catalog.map((item,i)=>{
 const b=document.createElement('button');b.className='planet';b.dataset.n=i;b.style.setProperty('--tint',item.color);
 b.innerHTML='<span class="atoll"><span class="core"><img draggable="false" alt="" data-src="'+objectImages[item.sculpture]+'"></span></span><span class="objectName"></span>';
 b.setAttribute('aria-haspopup','dialog');
 b.onclick=()=>{if(until>performance.now())return;openProject(i,b)};
 return b
});
orbit.append(...showcase.map(i=>planets[i]));
let until=0;
function focusWorld(k,sound=true){
 index=(k+N)%N;
 // Direct navigation may also come from assistive or programmatic controls.
 if(index!==showcase[0])navState.dismissIntro?.();
 if(sound){effect('page');mix()}
 const o=catalog[index];hero.style.setProperty('--glow',o.color);hero.dataset.focus=o.id;
 const n=projects[index][3+en];
 $('#num').textContent=fmt(positionOf[index]+1);$('#total').textContent=fmt(N);
 $('.meter i').style.transform='scaleX('+((positionOf[index]+1)/N)+')';
 const game=isGame(index),category=game?'game':o.categories[0];
 hero.dataset.category=category;
 $('.focusGroup').textContent='GOMAWO '+({game:'GAMES',film:'FILM',education:'EDUCATION',xr:'XR'})[category];
 $('.project small').textContent=game?'GAME · '+o.type.split(' · Animation')[0]:o.type.split(' in development')[0];
 $('.project strong').textContent=n;
 $('.project .sigil').innerHTML=symbol(index);
 if(!reduced.matches&&sound)$('.project').animate([{opacity:.3,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'ease-out'});
}
$('.hero .prev').onclick=()=>stepWorld(-1);$('.hero .next').onclick=()=>stepWorld(1);
$('.project').onclick=$('.explore').onclick=()=>openProject(index,planets[index]);
hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();stepWorld(e.key==='ArrowRight'?1:-1);if(e.target.closest('.planet'))$('.project').focus({preventScroll:true})}});
function swipe(area,go){
 let start;
 area.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
 area.addEventListener('touchend',e=>{if(!start)return;let a=e.changedTouches[0],dx=a.clientX-start.clientX,dy=a.clientY-start.clientY;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.4){until=performance.now()+300;go(-Math.sign(dx))}start=null},{passive:true})
}
swipe($('.mini'),d=>travel(d));
let preparedRoom=null;
function populateRoom(i,measure=false){
 let p=projects[i],c=catalog[i],url=p[7],link=$('.watch');
 dialog.style.setProperty('--tint',c.color);dialog.dataset.id=c.id;
 if(!measure&&!dialog.open)prepareHaze(p[0]);
 $('.details .sigil').innerHTML=symbol(i);
 $('.details small').textContent=p[2];$('#title').textContent=p[3+en];$('.details p').textContent=p[5+en];
 link.href=url?(url===channel?channel:'https://www.youtube.com/watch?v='+url):'mailto:frosrain@naver.com?subject='+encodeURIComponent('['+p[3+en]+'] '+txt('협업 문의','Collaboration'));
 link.querySelector('span').textContent=url?(url===channel?txt('공식 유튜브 채널','Official YouTube channel'):txt('관련 영상 보기','Watch on YouTube')):txt('협업 문의','Contact us');
 setDestinations(c,link,url);
}
function primeRoom(i){
 if(dialog.open||preparedRoom)return;
 populateRoom(i);present(i,0,true);
 preparedRoom={i,en};
 dialog.classList.add('primed')
}
function showRoom(i,diving=false){
 detailID=i;
 if(preparedRoom?.i===i&&preparedRoom.en===en){
  liveArt.load(i,catalog[i].image)
 }else{
  populateRoom(i);present(i)
 }
 preparedRoom=null;dialog.classList.remove('primed','sizing');
 $('.nextRoom').hidden=roomList.length<2;
 if(dialog.open&&!diving)dialog.scrollTop=0;
 startMotif();
 if(!reduced.matches&&!diving){
  $('.details').animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:580,delay:130,fill:'backwards',easing:'ease-out'});
  glow.animate([{opacity:.18,transform:'scale(1.5)'},{opacity:.43,transform:'scale(1.16)'}],{duration:870,easing:'ease-out'});
 }
 if(dialog.open)mix()
}
function travel(dir){
 if(closing||roomList.length<2)return;finishDive();
 const i=roomList[(roomList.indexOf(detailID)+dir+roomList.length)%roomList.length];
 effect('page');showRoom(i);if(!reduced.matches)room.animate([{opacity:.22,transform:'perspective(1100px) translateX('+dir*12+'%) rotateY('+dir*-13+'deg) translateZ(-175px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.16,.78,.22,1)'})
}
function closeRoom(){
 if(closing)return;if(dialog.classList.contains('wide')){liveArt.expand();return}finishDive();closing=true;
 const end=()=>{dialog.scrollTop=0;dialog.close();closing=false;mix()};
 if(reduced.matches){end();return}
 const dest=dialog.style.getPropertyValue('--origin');
 dialog.animate([{clipPath:'circle(76% at 50% 50%)',opacity:1},{clipPath:'circle(24% at '+dest+')',opacity:.89,offset:.63},{clipPath:'circle(0% at '+dest+')',opacity:.4}],{duration:355,easing:'cubic-bezier(.47,.04,.32,.99)'}).finished.then(end,end)
}
function openProject(i,source){
 if(dialog.open||closing)return;navState.hover=null;freeze(1100);
 const tile=source?.closest('.tile');
 roomList=showcase.filter(j=>!tile||!filter||projects[j][1].includes(filter));
 const fromSpace=source?.classList.contains('planet');
 let rect=(fromSpace?source.querySelector('.core'):source).getBoundingClientRect();
 dialog.style.setProperty('--origin',(rect.left+rect.width/2)+'px '+(rect.top+rect.height/2)+'px');
 const diving=(fromSpace||tile)&&!reduced.matches;
 if(diving){
  dialog.classList.add('diving');
  dialog.style.setProperty('--flight-time',passes[catalog[i].motion][0]*(fromSpace ? .72 : .54)+'ms');
  // Open only the portal. The artwork has no visible pixels until 53% of
  // the transition. Lay out its controls in stages under the moving camera.
  detailID=i;
  $('#title').textContent=projects[i][3+en];
  if(!preparedRoom||preparedRoom.i!==i||preparedRoom.en!==en)dialog.classList.add('launching','no-copy');
  dialog.showModal();
  flyThrough(i,rect,source)
 }else{
  showRoom(i,false);dialog.showModal()
 }
 mix();effect('open');
 if(!diving&&!reduced.matches)dialog.animate([{clipPath:'circle(1% at '+dialog.style.getPropertyValue('--origin')+')'},{clipPath:'circle(150% at '+dialog.style.getPropertyValue('--origin')+')'}],{duration:480,easing:'cubic-bezier(.17,.63,.24,1)'});
}
$('#detail .close').onclick=closeRoom;
dialog.oncancel=e=>{e.preventDefault();closeRoom()};
dialog.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();travel(e.key==='ArrowLeft'?-1:1)}};
$('.nextRoom .prev').onclick=()=>travel(-1);$('.nextRoom .next').onclick=()=>travel(1);

const glass=$('#enlarged img');let enlarged=false;
glass.onclick=e=>{e.stopPropagation();enlarged=!enlarged;glass.classList.toggle('actual',enlarged);full.scrollTo(enlarged?Math.max(0,(full.scrollWidth-full.clientWidth)/2):0,0)};
full.onclose=()=>{enlarged=false;glass.classList.remove('actual')};
