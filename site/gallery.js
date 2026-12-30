let galleryVisible=false;
const rail=$('.rail'),full=$('#enlarged');
const extras=catalog.map(item=>item.gallery);
const entries=showcase.flatMap(i=>[projects[i][0],...(extras[i]||[])].map((name,n)=>({name,i,n})));
let pos=0;
function present(i,n=0,preparing=false){
 const items=[projects[i][0],...(extras[i]||[])],mini=$('.mini');
 mini.replaceChildren();
 function set(k){
  const img=$('.zoomArt img');
  if(!preparing&&!reduced.matches&&!dialog.classList.contains('diving')){
   img.animate([{opacity:.48,transform:'scale(.97)'},{opacity:1,transform:'scale(1)'}],{duration:420})
  }
  const [w,h]=dimensions[items[k]];
  img.width=w;img.height=h;img.src=media[items[k]];
  if(!preparing)window.liveArt?.load(i,items[k]);
  img.alt=projects[i][en+3]+' '+(k+1);
  all('.mini button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 }
 if(items.length>1)items.forEach((key,j)=>{
  let b=document.createElement('button');b.innerHTML='<img alt="'+(j+1)+'" src="'+thumbs[key]+'">';b.setAttribute('aria-label',projects[i][en+3]+txt(' 원화 ',' artwork ')+(j+1));b.onclick=()=>{set(j);effect('page')};mini.append(b)
 });
 set(n);preparing=false
}
function zoom(src,alt){const pic=$('#enlarged img');pic.src=src;pic.alt=alt;full.showModal();effect('open')}

full.onclick=()=>full.close();
function moveTo(k,sound=true){
 const N=entries.length;pos=(k+N)%N;
 const {i,name,n}=entries[pos];bookIndex=i;
 const title=projects[i][3+en];
 $('.count').textContent=String(pos+1).padStart(2,'0')+'   /   '+N;
 $('.caption strong').textContent=title;
 $('.caption small').textContent=projects[i][2]+'   ·   '+txt('작품 소개 ↗','View project ↗');
 all('.panel').forEach((el,j)=>{
  let d=(j-pos+N)%N;if(d>N/2)d-=N;
  el.dataset.d=Math.max(-2,Math.min(2,d));el.inert=Math.abs(d)>1;
  const e=entries[j],a=projects[e.i][en+3];
  if(Math.abs(d)<=2&&!el.firstChild.src){el.firstChild.loading='lazy';el.firstChild.src=thumbs[e.name]}
  if(d===0&&galleryVisible)el.firstChild.src=media[e.name];
  el.firstChild.alt=a+' '+(e.n+1);
  el.setAttribute('aria-label',d===0?txt('전체 그림 확대 ','View full image ')+a:a)
 });
 if(sound){effect('page');mix()}
}
entries.forEach((e,j)=>{
 const b=document.createElement('button');b.className='panel';b.innerHTML='<img draggable="false" alt="">';
 b.onclick=()=>{if(Date.now()<suppress)return;if(j===pos)zoom(media[e.name],projects[e.i][en+3]);else moveTo(j)};rail.append(b)
});
function syncWorld(){
 all('[data-label]').forEach(b=>{b.dataset.koLabel??=b.getAttribute('aria-label');b.title=txt(b.dataset.koLabel,b.dataset.label);b.setAttribute('aria-label',b.title)});
 moveTo(pos,false);audioUI()
}
document.querySelector('a[href="#worlds"]').onclick=()=>{moveTo(entries.findIndex(e=>e.i===index),false);effect('open')};
$('.back').onclick=()=>moveTo(pos-1);$('.forward').onclick=()=>moveTo(pos+1);
$('.caption').onclick=()=>{openProject(bookIndex,$('.panel[data-d="0"]'));present(bookIndex,entries[pos].n)};
world.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){moveTo(pos+(e.key==='ArrowLeft'?-1:1));e.preventDefault()}});
let startX=null,suppress=0;
rail.onpointerdown=e=>{startX=e.clientX;e.target.setPointerCapture(e.pointerId)};
rail.onpointermove=e=>{
 if(startX===null||reduced.matches)return;
 const dx=Math.max(-105,Math.min(105,e.clientX-startX));rail.style.setProperty('--swipe',dx+'px')
};
rail.onpointercancel=()=>{startX=null;rail.style.setProperty('--swipe','0px')};
rail.onpointerup=e=>{
 if(startX!==null&&Math.abs(e.clientX-startX)>35){suppress=Date.now()+240;moveTo(pos+(e.clientX<startX?1:-1))}
 rail.onpointercancel()
};

new IntersectionObserver(([entry])=>{galleryVisible=entry.isIntersecting;if(galleryVisible)moveTo(pos,false)},{rootMargin:'240px'}).observe(world);
