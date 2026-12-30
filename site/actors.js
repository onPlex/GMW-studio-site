const actors=(()=>{
 const box=$('.zoomArt'),guide=$('#artGuide'),show=$('.places'),PI=Math.PI;
 const name=(label,x,y,rx,ry,kind='shine',plane=0,eyes=[],silk=[])=>({label,x:x/100,y:y/100,rx:rx/100,ry:ry/100,kind,plane,eyes,silk});
 const pair=(skin,stroke,...eyes)=>eyes.map(([x,y,a,b,angle=0])=>({x,y,a,b,angle,skin,stroke}));
 const girl=(...v)=>pair('#ffcfad','#30191b',...v);
 const k='키키|Kiki',m='사부|Mentor',s='신애|Shinae',g='성문|Town gate',l='등불|Lantern',t='기록 수첩|Notebook';
 const gate=[name(k,43.3,75,5.6,20,'wind',1,[],[[675,582,60,57,3,-8],[766,583,54,45,-2,-7],[717,759,67,83,9,1]]),name(l,61.7,43,3,8,'lamp'),name('시장 가판대|Market',87,64,13,24,'gold'),name('행인|Passersby',15,60,15,20,'snow')];
 const book={
 'kikiImg-1':[
 name(t,39,65.2,3.8,4.8,'ink',2),
 name(k,40.5,59,7.7,16,'ear',2,pair('#f6c9b6','#35262e',[680,517,16,12,.19],[715,504,7,11,-.23]),[[611,475,62,53,-5,-8],[710,458,40,45,5,-6],[662,455,30,30,3,-3],[697,759,58,86,7,1]]),
 name('사부의 장식|Brooch',59.5,30.5,2.5,4,'gold',1),
 name(m,57.8,24,8.8,21,'wind',1,pair('#795a5b','#211824',[923,192,6,3.5,.41],[957,178,12,4.3,-.47]),[[890,217,38,112,10,1],[907,288,42,86,8,-2],[1056,163,47,89,6,3],[1110,715,77,155,11,3],[915,727,49,141,-7,3]]),
 name('꼬리|Tail',72,84,7.7,9.4,'tail',1,[],[[1251,812,89,61,-6,-16]]),
 name('급수대|Water pump',16.6,50.5,6,18,'lamp'),name('수로|Water channel',21,75,9,9,'water'),name('산길|Mountain pass',86,38,13,17,'snow'),
 name('키키의 코트|Kiki’s coat',40.8,80,4.4,13,'wind',2,[],[[657,756,40,71,-6,1]]),name('사부의 장포|Robe',59,65,9,23,'wind',1,[],[[1083,818,79,75,13,0]])],
 'aby2-2':[name(k,62,68,7,19,'ear',2,[],[[1033,513,87,59,4,-9],[1010,756,64,91,-7,3]]),name(m,38,50,9,27,'wind',1,[],[[633,309,89,90,7,-5],[543,728,64,129,-10,5]]),name('꼬리|Tail',45.4,80,8,10,'tail',1,[],[[841,759,73,67,0,-16]]),name('급수대|Water pump',59.7,27,6,14,'lamp'),name('수조|Basin',69,44,8,5,'water'),name('행인|Traveler',13,46,6,15,'snow')],
 'aby2-1':[...gate,name(g,47,45,15,14,'gate')],
 'aby2-0':[...gate,name('열린 성문|Open gate',47,45,15,14,'snow')],
 'storeimg-3':[name('도시락|Lunch box',78,54,9,7,'steam',1),name(s,77.1,29,10,23,'hair',1,girl([686,129,8,6,-.35],[712,115,9,6,-.36]),[[810,111,34,54,6,1],[718,61,39,23,3,-3],[821,237,45,51,3,1]]),name('젓가락|Chopsticks',72,39,6,6,'beat'),name('타이틀|Title',30.5,46,25,22,'gold'),name('노을|Sunset',38,16,18,11,'lamp')],
 'sl-9':[name(s,50.2,25,11.2,21,'hair',1,girl([828,193,13,10,.26],[886,211,12,9,.28]),[[774,101,74,58,5,-5],[912,174,45,90,7,2],[724,312,92,58,-7,2]]),name('돈가스|Cutlet',48.5,45,13,8,'steam',1),name('쌀밥|Rice',68,48,5,6,'steam'),name('가게 주인|Owner',18.2,36,7,22,'beat'),name('친구들|Friends',87,34,12,25,'beat'),name('물컵|Water glass',31,45,3.7,8,'water')],
 'sl-6':[
 name(s,30,26,10,24,'hair',1,girl([502,246,20,13,.22],[578,271,17,11,.27]),[[374,180,94,128,9,3],[621,276,39,113,7,2]]),
 name('가운데 친구|Center friend',50.8,29,9,24,'hair',1,girl([810,276,21,14,.18],[894,294,22,14,.19]),[[719,316,57,80,-8,3],[987,295,59,82,8,4]]),
 name('오른쪽 친구|Right friend',72.7,27,10,24,'hair',1,girl([1161,254,15,12,.25],[1240,269,21,11,.08]),[[1369,295,65,81,9,2]]),
 name('노트북|Laptop',17,66,12,16,'screen'),name(t,60,78,14,7,'ink'),name('물병|Bottle',94,70,6,17,'water'),name('그릇|Bowl',15,92,14,9,'steam')],
 'sl-1':[
 name('분홍 후드 친구|Pink hoodie',23,22,10.5,23,'hair',0,girl([388,185,22,18,-.3],[463,163,16,18,-.33]),[[260,182,81,94,-10,4],[509,159,36,76,6,2]]),
 name(s,42,30,10,21,'hair',1,girl([670,254,20,16,.34],[741,282,17,16,.35]),[[557,248,54,119,-8,3],[782,327,29,74,8,3]]),
 name('넥타이를 맨 친구|Friend in a tie',61.5,21,10,22,'hair',0,girl([998,157,20,16,.43],[1068,192,17,16,.45]),[[1125,202,43,116,8,3],[967,438,43,89,-8,3]]),
 name('창가의 친구|Friend at the desk',84,45,9,21,'hair',0,girl([1404,392,21,16,.52],[1464,427,15,14,.41]),[[1286,393,47,88,-7,5]]),
 name('책상 위 노트|Desk notes',63,88,25,8,'ink'),name('창문|Window',6,19,5,20,'lamp')],
 'sl-10':[name('노을|Sunset',60,27,19,16,'lamp'),name('계단|Steps',55,70,17,28,'beat'),name('왼쪽 창문|Left window',25,20,6,10,'lamp'),name('오른쪽 창문|Right window',82,17,7,9,'lamp'),name('가로등|Streetlight',41,34,5,14,'gold')],
 'sh-10':[name('안경|Glasses',53.5,17.8,9,3.4,'glasses'),name(s,41,11,22,18,'hair',0,girl([500,261,25,19,.21],[600,285,20,19,.3]),[[324,311,80,170,-11,2],[620,346,36,117,9,3],[438,61,80,51,7,-4],[364,897,86,162,-7,4]]),name('넥타이|Tie',55,44,7,12,'wind',0,[],[[585,696,44,109,9,2]]),name('교복|Jacket',50,64,20,17,'wind',0,[],[[442,987,171,121,-8,4]])],
 'xr6-0':[name('문틈|Doorway',55,33,17,13,'sun'),name('아기 침대|Crib',50,55,27,9,'gate',1),name('목마|Rocking horse',31,76,15,10,'toy',2,[],[[154,545,55,69,6,1]]),name('곰 인형|Teddy bear',68,78,9,10,'toy',2,[],[[337,552,37,44,-4,-4]]),name('장난감 탑|Stacking toy',94,63,6,12,'beat')],
 'storeimg-2':[
 name('작은 병|Vial',24.7,50.6,2.6,4,'water',1),name('지팡이|Staff',9,30,5,8,'gold'),
 name('누비|Nubi',14,45,8,15,'ear',1,pair('#e2b72d','#241e17',[245,545,19,20],[361,535,21,19]),[[346,715,120,58,4,7]]),
 name('누비의 망토|Cloak',24.5,35,9,10,'wind',0,[],[[605,443,131,74,6,-9]]),
 name('철병|Guardian',46.5,34,8,13,'shield',0,pair('#68bec3','#202129',[1013,413,12,11],[1069,412,10,9])),
 name('고비|Gardener',66.5,34,7.4,13,'leaf',0,pair('#d46239','#30221f',[1462,426,12,12],[1511,414,10,11]),[[1487,379,102,50,4,-6]]),
 name('품|Keeper',86,34,7.4,13,'orb',0,pair('#88c6bf','#262034',[1854,401,16,16],[1934,399,15,14])),
 name('별쇠|Mechanic',46,69,8.4,13,'gear',0,pair('#e6d562','#281f18',[970,849,10,8],[1019,841,8,8])),
 name('그루|Tree frog',66.3,69,8.4,13,'leaf',0,pair('#e1ad40','#36271e',[1491,925,14,14],[1552,923,9,10]),[[1437,839,136,67,4,-8]]),
 name('여운|Harpist',86,69,8,13,'strings',0,pair('#d6654d','#27232a',[1874,858,8,9],[1921,844,11,10]),[[1981,933,72,67,3,-10]])],
 'xr10-0':[name('외벽 그래픽|Facade',24,43,15,31,'rift'),name('로고|Sign',63,29,14,10,'neon'),name('쇼윈도|Window',63,65,20,18,'screen',1)],
 'xr11-0':[name('쇼호스트|Host',27,39,10,18,'hair',1,girl([152,224,9,6],[193,225,8,6]),[[118,293,28,84,-6,1],[159,391,44,40,2,5]]),name('라라부|Lalaboo',69,57,14,17,'ear',2,pair('#f9d5bf','#563436',[385,381,7,3],[426,385,8,3]),[[460,302,50,31,5,-9],[363,333,29,43,-6,2],[482,452,31,71,7,2]]),name('나무|Tree',40,10,24,12,'leaf'),name('진열대|Display',90,38,10,11,'shine')],
 'xr4-1':[name('무대 왼쪽|Left stage',19,21,18,19,'strings'),name('인형사|Puppeteer',34,26,9,17,'toy'),name('무대 오른쪽|Right stage',76,20,22,18,'sun'),name('관객|Audience',24,75,22,20,'lamp'),name('가상 무대|Virtual stage',67,66,15,11,'screen'),name('헤드셋|Headset',81,82,11,14,'neon')],
 'xr4-0':[name('HAB',19,44,11,10,'beat'),name('타이틀|Title',50,42,22,15,'neon'),name('THON',82,43,11,11,'screen')],
 'xr5-0':[name('시간|Time',35,27,17,19,'orbit'),name('공간|Space',59,54,14,14,'orb'),name('숨결|Breath',50,81,21,13,'wind')],
 'xr12-0':[name('서동|Seodong',42.5,29,8,19,'hair',1,pair('#e8cdb6','#412c26',[702,257,24,14,-.07],[805,254,24,15,-.06]),[[771,119,89,49,6,2],[649,648,70,129,-8,3]]),name('한복|Hanbok',44,67,14,12,'wind',1,[],[[874,633,92,117,9,2]]),name('왼쪽 배지|Badge',5,83,5,9,'gold'),name('익산시|Iksan',96,8,4,7,'gold')],
 'xr7-0':[name('오페라|Opera',50,19,33,11,'strings'),name('가상 무대|Virtual stage',50,50,22,16,'orb'),name('무대 조명|Stage lights',49,75,38,12,'sun')],
 'xr8-0':[name('꽃|Flowers',26,43,15,12,'petal'),name('무대 이미지|Stage figure',27,67,13,17,'orbit'),name('타이틀|Title',67,19,28,13,'neon')],
 'xr9-0':[name('미디어 타워|Media tower',54,56,7,32,'screen'),name('왼쪽 네온|Neon',25,55,13,14,'neon'),name('거리|Street',78,79,17,9,'beat')],
 'xr13-0':[name('열기구|Balloon',31,91,13,8,'sun',1),name('섬|Island',19,66,15,11,'wind'),name('수평선|Horizon',74,66,16,11,'water'),name('조종석|Control panel',65,90,18,10,'screen',1),name('하늘|Sky',56,25,25,19,'wind')],
 'unity':[name('로봇|Robot',15.3,59,11,20,'robot',1,[],[[216,448,37,48,8,-6]]),name('학생|Student',38.3,35,15,22,'hair',1,girl([628,421,28,20,-.34],[703,406,14,21,.15]),[[489,282,90,84,-6,3],[580,240,83,57,5,-4]]),name('게임 캐릭터|Player',68,52,5,8,'pixel'),name('게임 속 집|House',60,38,6,9,'lamp'),name('채소밭|Garden',84,39,8,13,'leaf'),name('키보드|Keyboard',61,74,13,6,'beat'),name('화분|Plant',92,72,7,11,'leaf',0,[],[[1418,690,75,82,9,-4]])]
 };

 let list=[],over=null,active=null,visible=false,paused=false,scale=1,tip='',key='',last='',age=0;
 const textFor=a=>a.label.split('|')[en]||a.label.split('|')[0];
 function info(){
  const a=over||active,msg=paused?txt('움직임이 멈췄습니다','Motion paused'):a?textFor(a):visible?txt('점을 눌러 보세요','Tap a point'):tip;
  if(msg!==last||guide.textContent!==msg){guide.textContent=msg;last=msg}
  guide.classList.toggle('active',!!a&&!paused);
  box.classList.toggle('focusable',!!over&&!paused);
  box.setAttribute('aria-description',txt('위아래 방향키로 반응 위치 선택, 엔터로 재생','Up or down to select a point. Enter to play.'));
  if(a&&!paused)box.setAttribute('aria-label',textFor(a));
  else if(!paused)box.setAttribute('aria-label',projects[detailID][3+en]+' · '+tip)
 }
 function state(frozen,hint){paused=frozen;tip=hint;show.disabled=paused;over=active=null;info()}
 function clear(){list=[];over=active=null;age=0;scale=1;box.classList.remove('focusable')}
 show.onclick=()=>{visible=!visible;show.setAttribute('aria-pressed',visible);info();effect('click')};
 function hit(u,v){
  if(u<0)return null;
  const w=$('.depth').clientWidth||500,h=$('.depth').clientHeight||300;
  let found=null,value=1.01;
  for(const a of list){
   let x=(u-.5)/scale+.5-a.x,y=(v-.5)/scale+.5-a.y;
   const d=(x/Math.max(a.rx,14/w))**2+(y/Math.max(a.ry,14/h))**2;
   if(d>1.07)continue;
   const rank=(.08+d)*Math.pow(a.rx*a.ry,.37);
   if(rank<value){value=rank;found=a}
  }
  return found
 }
 function focus(a,t){
  if(a===over)return;
  over=a;
  if(a){a.enter=t;if(t-a.blink>.4||a.blink>t+.3)a.blink=t+.08}
  info()
 }
 function hover(u,v,t){if(!paused)focus(hit(u,v),t)}
 function cycle(dir,t){if(!list.length)return;let j=over?list.indexOf(over):(dir>0?-1:0);focus(list[(j+dir+list.length)%list.length],t)}
 function select(u,v,t,i,keyboard){
  const a=keyboard?(over||list[0]):hit(u,v);if(!a)return false;
  a.start=t;a.blink=t+.05;active=a;info();
  const fx={ink:'page',water:'touch3',gear:'open',screen:'touch13',strings:'touch6',lamp:'touch8',gold:'touch8',glasses:'touch8',toy:'touch5',leaf:'touch10',shield:'touch6',gate:'touch2',robot:'touch13',orb:'touch7',neon:'touch11'};
  mixer.hit(fx[a.kind]||'touch'+i,(a.x-.5)*1.55);
  return true
 }
 // Each joint acts only within a hand-traced region, with zero displacement at its edge.
 function joint(c,params,r){
  const [cx,cy,rx,ry,dx,dy]=params.map(v=>v*r);
  const X=Math.max(0,Math.floor(cx-rx)),Y=Math.max(0,Math.floor(cy-ry));
  const w=Math.min(c.canvas.width-X,Math.ceil(rx*2+1)),h=Math.min(c.canvas.height-Y,Math.ceil(ry*2+1));
  if(w<3||h<3)return ()=>{};
  const source=c.getImageData(X,Y,w,h),patch=c.createImageData(w,h),data=source.data,out=patch.data;
  out.set(data);
  const m=new Float32Array(w*h);
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
   const z=1-((X+i-cx)/rx)**2-((Y+j-cy)/ry)**2;
   if(z>0)m[j*w+i]=z*z*(3-2*z)
  }
  let prev=30;
  return f=>{
   if(Math.abs(prev-f)<.013)return;prev=f;
   for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
    const idx=j*w+i;if(!m[idx])continue;
    const q=m[idx]*f,ix=Math.max(0,Math.min(w-1.01,i-dx*q)),iy=Math.max(0,Math.min(h-1.01,j-dy*q)),a=ix|0,b=iy|0,x=ix-a,y=iy-b;
    let p=(b*w+a)*4,p2=p+w*4;
    for(let k=0;k<4;k++)out[4*idx+k]=(data[p+k]*(1-x)+data[p+k+4]*x)*(1-y)+(data[p2+k]*(1-x)+data[p2+k+4]*x)*y
   }
   c.putImageData(patch,X,Y)
  }
 }
 function eyeRig(c,eye,r){
  const {x,y,a,b,angle,skin,stroke}=eye;
  const R=Math.ceil((Math.max(a,b)*1.6+4)*r),X=Math.floor(x*r)-R,Y=Math.floor(y*r)-R;
  const original=c.getImageData(X,Y,2*R,2*R);
  let moving=false;
  return f=>{
   if(!moving&&f<.01)return;
   c.putImageData(original,X,Y);moving=f>=.01;if(!moving)return;
   c.save();c.scale(r,r);c.translate(x,y);c.rotate(angle);
   const h=b*1.15,q=h*(-1.14+1.52*f),w=a*1.06;
   c.beginPath();c.ellipse(0,0,w,h,0,0,PI*2);c.clip();
   const g=c.createLinearGradient(0,-h,0,h);
   g.addColorStop(0,skin);g.addColorStop(.58,skin);g.addColorStop(1,skin);c.fillStyle=g;
   c.beginPath();c.moveTo(-w,-h);c.lineTo(w,-h);c.lineTo(w,q-h*.22);c.quadraticCurveTo(0,q+h*.32,-w,q-h*.22);c.fill();
   c.beginPath();c.moveTo(-w,h);c.lineTo(w,h);c.lineTo(w,h*(1.25-f*1.13));c.quadraticCurveTo(0,h*(1.44-f*.86),-w,h*(1.25-f*1.13));c.fill();
   c.strokeStyle=stroke;c.lineWidth=Math.max(1,a*.14);c.lineCap='round';c.beginPath();c.moveTo(-w,q-h*.22);c.quadraticCurveTo(0,q+h*.32,w,q-h*.22);c.stroke();
   if(f>.6){c.globalAlpha=.12*f;c.strokeStyle=stroke;c.lineWidth=.32*h;c.beginPath();c.moveTo(-w,-.57*h);c.quadraticCurveTo(0,-.97*h,w,-.54*h);c.stroke()}
   c.restore()
  }
 }
 function mount(k,planes){
  key=k;
  const r=planes[0].width/$('.zoomArt img').naturalWidth;
  list=(book[k]||[]).map((entry,j)=>{
   const a={...entry,start:-10,enter:-10,blink:1.73+j*.717,level:0,beat:0,vel:0};
   const c=(planes[a.plane]||planes[0]).getContext('2d',{willReadFrequently:true});
   a.bones=[];a.lids=[];
   try{a.bones=a.silk.map(v=>joint(c,v,r));a.lids=a.eyes.map(v=>eyeRig(c,v,r))}catch{}
   return a
  });
  info()
 }
 function tick(t,dt,wind,zoom){
  scale=zoom;age=t;
  if(active&&t-active.start>1.65){active=null;info()}
  for(let j=0;j<list.length;j++){
   const a=list[j],u=t-a.start,v=t-a.enter;
   a.level=lerp(a.level,a===over?1:0,1-Math.exp(-dt*7));
   a.power=Math.max(.64*a.level,u<1.65?Math.exp(-u*1.7):0);
   const gust=u<1.55?Math.exp(-u*2.9)*Math.sin(u*11)*1.4:0;
   const twitch=v<1?Math.exp(-v*4)*Math.sin(v*14):0;
   const drive=(.15+a.level*.45)*Math.sin(t*2.3+j)+.16*wind+.9*twitch+gust;
   for(let i=0;i<3;i++){a.vel+=((drive-a.beat)*177-a.vel*16)*dt/3;a.beat+=a.vel*dt/3}
   a.bones.forEach((move,k)=>move(a.beat*(k%2?-.85:1)+.085*Math.sin(t*2.5+j+k*1.8)));
   let z=t-a.blink;
   if(z>.24){a.blink=t+3.25+1.38*(1+Math.sin(t*5+j));z=-1}
   const blink=z<0?0:z<.078?ease(z/.078):1-ease((z-.1)/.135);
   a.lids.forEach(draw=>draw(blink))
  }
 }
 function paint(c,w,h,t,ink){
  c.save();
  const u=Math.min(w,h),sin=Math.sin,cos=Math.cos;
  const arc=(x,y,r,p,q,color,alpha,l,ratio=1)=>{
   c.globalAlpha=sat(alpha);c.strokeStyle=c.fillStyle=color;c.beginPath();c.ellipse(x,y,Math.max(.01,r),Math.max(.01,r*ratio),0,p,q);
   if(l){c.lineWidth=l;c.stroke()}else c.fill()
  };
  function line(x,y,a,b,col,alpha,l){
   c.strokeStyle=col;c.lineWidth=l;c.globalAlpha=sat(alpha);c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
  }
  for(let i=0;i<list.length;i++){
   const o=list[i],z=o.power||0,d=t-o.start,b=t-o.enter;
   if(!visible&&z<.012&&b>1.1)continue;
   const x=w*(.5+(o.x-.5)*scale),y=h*(.5+(o.y-.5)*scale),k=o.kind;
   const R=Math.min(o.rx*w,o.ry*h),radius=Math.max(.047*u,R);
   const p=sat(d/1.45),grow=1-(1-p)**3,strength=Math.max(z,.57*(1-p),.42*(1-sat(b)));
   const color=['water','screen','robot','orb','neon','pixel'].includes(k)?'#82f5ff':k==='rift'?'#263350':k==='leaf'?'#8aa448':k==='petal'?'#f290b9':'#ffe3a6';
   const glint=(a,b,size,alpha)=>{
    line(a-size,b,a+size,b,color,alpha,1.6);line(a,b-size*1.33,a,b+size*1.33,color,alpha,1.6);
    arc(a,b,size*.36,0,PI*2,'#fffde0',alpha)
   };
   const halo=(x,y,r,col,v)=>{
    const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,col);grad.addColorStop(1,col+'00');c.globalAlpha=sat(v);c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r)
   };
   if(strength>.01){
    const strength2=Math.min(1,strength*1.7);
    if(['lamp','sun','gold','shine','toy','steam','orb'].includes(k))halo(x,y,radius*(1.33+.13*sin(t*4)+z),color,strength*(k==='steam'?.37:.87));
    if(k==='ink'){
     for(let j=0;j<3;j++){
      c.beginPath();c.globalAlpha=strength2;c.strokeStyle='#fff5d0';c.lineWidth=.0034*u;
      for(let q=0;q<30*sat(((p<1?p*4:b*5)-j));q++)c.lineTo(x+radius*(q/20-.77),y+radius*(j*.31-.31+sin(q*.88)*.08));c.stroke()
     }
    }else if(k==='water'||k==='beat'||k==='ear'||k==='wind'||k==='tail'||k==='hair'||k==='snow'||k==='steam'||k==='petal'||k==='leaf'){
     if(k==='water'||k==='beat')for(let j=0;j<3;j++){
      let f=(t*1.12+j/3)%1;
      arc(x,y,(.2+f*1.77)*radius,0,2*PI,color,strength2*(1-f),u*.003,k==='water'?.38:1)
     }
     for(let j=0;j<10;j++){
      let f=(t*.67+j*.237)%1,a=j*2.4+t*.36;
      let xx=x+cos(a)*radius*(.65+f*.72),yy=y+sin(a)*radius*(.65+f*.72)-u*.06*f;
      if(k==='steam'){xx=x+cos(a)*radius*.65;yy=y-u*.22*f;halo(xx,yy,u*(.035+.06*f),'#fffdf3',.61*strength2*sin(f*PI))}
      else if(k==='leaf'||k==='petal'){c.save();c.translate(xx,yy);c.rotate(a+t);arc(0,0,.016*u,0,PI*2,color,strength2*sin(f*PI),0,.4);c.restore()}
      else if(k==='snow'||k==='ear')arc(xx,yy,u*.005,0,PI*2,'#fffdfa',strength2*sin(PI*f));
      else glint(xx,yy,u*.008,strength2*sin(f*PI))
     }
    }else if(k==='gate'||k==='screen'||k==='neon'||k==='glasses'||k==='robot'){
     c.save();c.beginPath();c.ellipse(x,y,o.rx*w,o.ry*h,0,0,PI*2);c.clip();c.globalCompositeOperation='screen';
     let drift=(((t-o.enter)*.86)%1)*2.8-1.4;
     if(k==='robot'){
      for(let a of [.178,.228])halo(w*(.5+(a-.5)*scale),h*.59,.094*u,'#4ffaff',strength2*.84)
     }
     for(let j=0;j<20;j++){
      const xx=x+(drift+j*.018)*o.rx*w;
      line(xx+o.rx*w*.55,y-o.ry*h,xx-o.rx*w*.55,y+o.ry*h,color,strength2*.33*sin(PI*j/20),.0044*u)
     }
     c.restore()
    }else if(k==='strings'){
     for(let j=0;j<7;j++){
      let xx=x+radius*(j-3)*.26;
      c.globalAlpha=strength2;c.strokeStyle=color;c.lineWidth=.002*u;c.beginPath();c.moveTo(xx,y-radius);c.quadraticCurveTo(xx+sin(16*t+j)*.24*radius,y,xx,y+radius);c.stroke()
     }
    }else if(k==='orbit'||k==='gear'||k==='shield'||k==='orb'){
     for(let j=0;j<3;j++){
      const a=t*2.4+j*2.09;
      arc(x,y,radius*.86,a,a+1.45,color,strength2,u*.004);
      glint(x+cos(a)*radius*.86,y+sin(a)*radius*.86,u*.014,strength2)
     }
    }else if(k==='pixel'||k==='rift'){
     for(let j=0;j<16;j++){
      let v=(t*1.5+.213*j)%1,xx=x+cos(j*7)*v*radius*1.6,yy=y+sin(j*7)*v*radius*1.6;
      if(k==='pixel'){c.fillStyle=j%2?'#ffcd46':color;c.globalAlpha=(1-v)*strength2;c.fillRect(xx,yy,u*.018,u*.018)}
      else line(x,y,xx,yy,color,strength2*(1-v),.006*u)
     }
    }else for(let j=0;j<5;j++)glint(x+radius*cos(t+j*1.25)*.8,y+radius*sin(t+j*1.25)*.8,u*.02,strength2);
    if(d<1.45)arc(x,y,radius*(.4+grow*1.14),0,PI*2,color,.66*(1-p)**2,u*.0027)
   }
   if(visible&&o!==over&&o!==active){
    const r=Math.min(14,Math.max(5,Math.min(devicePixelRatio,2)*4,.013*u));
    arc(x,y,r*1.38,0,2*PI,'#070e1b',.68);arc(x,y,r*1.32,0,2*PI,'#fffefc',.84,1.5);
    arc(x,y,r*(.51+.11*sin(3*t+i)),0,2*PI,'#fff',1)
   }
  }
  c.restore()
 }
 return {mount,tick,paint,select,hover,cycle,state,clear,points:()=>list.map(a=>[a.x,a.y,textFor(a),a.lids.length,a.bones.length])}
})();
