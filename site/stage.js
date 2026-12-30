window.liveArt=(()=>{
 const surface=$('.zoomArt'),img=$('.zoomArt img'),depth=$('.depth'),hold=$('.hold'),big=$('.expandLive');
 const outlines=[[[422, 393], [432, 314], [434, 276], [426, 251], [422, 232], [448, 171], [451, 143], [437, 108], [437, 65], [452, 57], [457, 34], [477, 23], [506, 20], [514, 31], [529, 29], [531, 41], [537, 48], [528, 58], [541, 104], [535, 110], [549, 117], [544, 135], [550, 151], [568, 263], [565, 274], [578, 312], [572, 321], [608, 388], [633, 395], [638, 384], [652, 389], [655, 412], [644, 425], [615, 431], [578, 420], [570, 411], [525, 432], [517, 431], [517, 450], [491, 450], [496, 415], [486, 417], [480, 439], [441, 442], [441, 434], [460, 425], [447, 422], [430, 412], [431, 397]], [[308, 436], [327, 416], [319, 380], [307, 364], [321, 317], [310, 292], [318, 291], [308, 271], [324, 286], [333, 266], [306, 261], [293, 254], [291, 234], [303, 225], [324, 227], [340, 231], [346, 215], [361, 213], [369, 231], [365, 252], [361, 268], [373, 277], [370, 311], [382, 338], [382, 355], [404, 383], [402, 405], [385, 419], [406, 435], [390, 442], [376, 435], [374, 415], [392, 392], [378, 370], [373, 392], [364, 387], [365, 439], [346, 442], [351, 404], [345, 379], [339, 380], [338, 438]], [[96, 576], [102, 550], [75, 532], [71, 509], [86, 467], [86, 429], [71, 403], [76, 391], [68, 370], [74, 355], [69, 339], [77, 322], [70, 305], [76, 283], [72, 254], [79, 208], [92, 182], [110, 173], [92, 141], [91, 91], [117, 35], [144, 11], [175, 1], [215, 19], [243, 39], [267, 79], [269, 95], [258, 120], [235, 161], [211, 170], [224, 182], [255, 189], [281, 219], [288, 275], [303, 315], [321, 390], [328, 445], [349, 500], [339, 530], [312, 540], [311, 519], [316, 483], [308, 452], [300, 535], [289, 576]], [[516, 796], [540, 535], [586, 482], [695, 420], [674, 298], [649, 212], [658, 139], [704, 89], [783, 85], [853, 114], [878, 253], [844, 380], [841, 423], [999, 508], [1044, 647], [1075, 795]]];
 const [master,kiki,,seodong]=outlines;
 // Silhouettes in original storyboard coordinates. Move whole planes without distorting linework.
 const paths={
 'kikiImg-1':[836,470.5,[.66,master],[1,kiki]],
 'aby2-2':[360,203,[.8,[[102,179],[111,148],[119,127],[114,120],[123,83],[129,78],[126,65],[131,48],[144,41],[157,46],[162,55],[157,75],[168,122],[164,133],[170,156],[180,149],[187,149],[193,161],[186,175],[160,183],[151,184],[143,193],[127,193],[125,184]]],[1,[[200,124],[214,114],[211,107],[217,100],[233,101],[242,106],[238,119],[229,122],[236,153],[250,171],[247,190],[214,191],[211,169],[202,144]]]],
 'aby2-0':[360,203,[1,[[141,121],[155,117],[170,121],[171,131],[165,136],[168,151],[178,174],[172,188],[151,188],[147,165],[147,143],[150,135],[141,131]]]],
 'aby2-1':[360,203,[1,[[141,121],[155,117],[170,121],[171,131],[165,136],[168,151],[178,174],[172,188],[151,188],[147,165],[147,143],[150,135],[141,131]]]],
 'storeimg-3':[360,168,[.78,[[213,168],[225,144],[245,98],[241,74],[256,63],[249,50],[254,24],[274,14],[296,21],[309,39],[304,60],[322,74],[328,110],[321,135],[287,135],[269,168]]]],
 'sl-9':[360,203,[.75,[[78,114],[78,106],[103,106],[104,85],[124,86],[133,65],[153,50],[155,35],[163,18],[181,7],[199,9],[207,26],[202,48],[199,57],[213,68],[224,96],[242,88],[255,90],[252,106],[279,107],[279,114],[258,114],[258,199],[202,199],[150,199],[92,199],[92,114]]]],
 'sl-6':[360,203,[.65,[[0,98],[35,98],[45,72],[60,66],[64,32],[81,8],[119,6],[140,20],[144,43],[160,26],[195,20],[213,38],[224,54],[239,20],[255,11],[285,10],[302,21],[308,45],[335,57],[345,101],[353,101],[360,111],[360,203],[0,203]]]],
 'sl-10':[360,203,[.65,[[0,0],[18,0],[70,51],[93,65],[110,130],[107,143],[67,203],[0,203]]],[1,[[360,0],[323,41],[323,79],[315,80],[301,119],[289,129],[310,203],[360,203]]]],
 'sl-1':[360,203,[.8,[[74,203],[89,151],[104,99],[115,81],[111,55],[120,31],[145,17],[162,22],[172,37],[176,59],[166,79],[183,104],[181,126],[175,175],[204,179],[201,203]]]],
 'storeimg-2':[360,225,[1,[[13,73],[35,54],[120,54],[121,159],[94,164],[15,163]]]],
 'xr6-0':[500,707,[.6,[[108,349],[392,349],[392,510],[108,510]]],[.94,[[0,519],[65,530],[103,543],[124,483],[164,483],[197,548],[240,530],[289,567],[305,512],[349,512],[399,624],[0,624]]]],
 'xr10-0':[300,225,[.74,[[124,110],[242,99],[243,187],[191,186],[122,180]]]],
 'xr11-0':[606,691,[.65,[[148,606],[141,514],[149,467],[124,389],[119,363],[103,340],[104,295],[117,273],[108,227],[139,164],[166,153],[198,164],[224,214],[220,253],[206,268],[211,326],[202,353],[213,386],[187,492],[181,579],[190,602],[171,603],[166,565],[161,608]]],[1,[[388,599],[392,567],[375,526],[363,514],[372,435],[351,465],[353,359],[334,358],[375,302],[412,297],[446,298],[486,273],[508,292],[503,310],[476,322],[511,400],[505,481],[482,528],[493,533],[467,551],[463,606],[438,605],[425,560],[420,600]]]],
 'xr12-0':[1785,952,[.96,seodong]],
 'xr13-0':[360,173,[.9,[[0,173],[45,148],[80,137],[125,132],[166,140],[168,135],[275,139],[283,157],[360,167],[360,173]]]],
 'unity':[339,226,[.87,[[7,207],[8,172],[18,167],[18,141],[40,117],[45,95],[58,93],[61,111],[78,98],[96,96],[91,78],[94,67],[120,44],[154,42],[171,61],[173,83],[163,102],[167,127],[163,145],[174,161],[212,164],[218,178],[186,190],[145,202],[86,204]]]]
 };
 const hints=[
 ['눈보라를 일으켜 보세요','Stir the snow'],['박자에 맞춰 두드려 보세요','Tap out a beat'],['문틈에 빛을 비춰 보세요','Light up the doorway'],['물결을 퍼뜨려 보세요','Send a ripple'],['틈을 갈라 보세요','Open a rift'],['비눗방울을 띄워 보세요','Blow bubbles'],['인형의 실을 당겨 보세요','Pull the strings'],['궤도를 그려 보세요','Trace an orbit'],['금빛을 흩뿌려 보세요','Scatter golden light'],['빛의 파동을 보내 보세요','Send a pulse'],['꽃잎을 날려 보세요','Release petals'],['네온을 켜 보세요','Light up the street'],['바람을 일으켜 보세요','Stir the wind'],['픽셀을 터뜨려 보세요','Burst into pixels']];
 const fract=v=>v-Math.floor(v),rnd=n=>fract(Math.sin(n*238.79+9.5)*4563.81),tau=Math.PI*2;
 let aim=false,aimOpacity=0;let id=0,key='',serial=0,ready=false,pref=reduced.matches,frozen=pref,raf=0,prior=0,age=0,tx=0,ty=0,x=0,y=0,px=.5,py=.5,hit=[],down=null,dragged=false,frame=[],layers=[],W,H,ratio;
 function canvas(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c
 }
 // Only the featured scene gets a speculative job. A real selection takes
 // ownership of it or cancels it, and the cache expires even if never used.
 let pending=null,warm=null,idleWorker=null;
 const canPrepare=location.protocol!=='file:'&&window.Worker&&window.OffscreenCanvas&&window.createImageBitmap;
 function cancelBuild(){
  if(pending){pending.abort();pending=null}
 }
 function planeSize(width,height){
  const mobile=matchMedia('(max-width:760px), (max-height:510px) and (pointer:coarse)').matches;
  const limit=mobile?Math.min(1450,Math.max(1024,innerWidth*devicePixelRatio)):Math.min(1800,Math.max(1280,innerWidth*.82*devicePixelRatio));
  const scale=Math.min(1,Math.min(limit,fxBudget.current.surface)/width,1400/height);
  return [Math.round(width*scale),Math.round(height*scale)]
 }
 function prepare(name,w,h){
  const definition=paths[name];
  if(!canPrepare)return null;
  return new Promise(resolve=>{
   let job;
   try{job=idleWorker||new Worker('site/planes.js');idleWorker=null}catch{resolve(null);return}
   const timeout=setTimeout(()=>finish(null),4500);
   function finish(result){
    clearTimeout(timeout);
    // Keep just one completed worker. Failed or cancelled builds must not
    // deliver their result to a later selection.
    job.onmessage=job.onmessageerror=job.onerror=null;
    if(result&&!idleWorker)idleWorker=job;
    else job.terminate();
    if(pending?.worker===job)pending=null;
    resolve(result)
   }
   pending={worker:job,abort:()=>finish(null)};
   job.onmessage=e=>finish(e.data);
   job.onerror=e=>{e.preventDefault();finish(null)};
   job.onmessageerror=()=>finish(null);
   try{job.postMessage({url:new URL(media[name],document.baseURI).href,definition,w,h})}catch{finish(null)}
  })
 }
 function discardWarm(){
  if(!warm)return;
  clearTimeout(warm.timer);warm=null;
  cancelBuild()
 }
 async function prime(){
  const link=navigator.connection;
  if(!canPrepare||reduced.matches||link?.saveData||/2g|3g/.test(link?.effectiveType||''))return;
  const name=catalog[index].image;
  if(name!=='kikiImg-1'||serial||warm||document.hidden||dialog.open||scrollY>innerHeight*.5)return;
  const source=new Image();
  source.fetchPriority='low';source.decoding='async';source.src=media[name];
  try{await source.decode()}catch{return}
  if(serial||document.hidden||dialog.open||reduced.matches||catalog[index].image!==name||scrollY>innerHeight*.5)return;
  const [w,h]=planeSize(source.naturalWidth,source.naturalHeight);
  warm={name,w,h,source,result:prepare(name,w,h),timer:setTimeout(discardWarm,30000)};
  primeRoom(index)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)discardWarm()});
 function size(){
  if(!ready||dialog.classList.contains('launching'))return;
  ratio=img.naturalWidth/img.naturalHeight;
  const w=Math.min(img.clientWidth,img.clientHeight*ratio),h=w/ratio;
  depth.style.width=w+'px';depth.style.height=h+'px';
  const res=Math.min(2,Math.max(1.18,devicePixelRatio),1280/w,960/h)*Math.sqrt(fxBudget.current.pixels);
  W=Math.max(1,Math.round(w*res));H=Math.max(1,Math.round(h*res));
  // Assigning a canvas size clears its contents, even when the value did not change.
  if(frame[0].width===W&&frame[0].height===H)return;
  for(const c of frame){c.width=W;c.height=H}
  redraw()
 }
 function redraw(){
  if(!ready||frozen||flight||!dialog.open||!W||!H)return;
  draw(frame[0].getContext('2d'),false);
  draw(frame[1].getContext('2d'),true)
 }
 async function build(generation){
  // Bound the working surfaces to the screen. The original viewer still uses full resolution.
  const [w,h]=planeSize(img.naturalWidth,img.naturalHeight);
  const definition=paths[key];
  let prepared;
  if(warm&&warm.name===key&&w===warm.w&&h===warm.h){
   clearTimeout(warm.timer);prepared=warm.result;warm=null
  }else{
   discardWarm();prepared=prepare(key,w,h)
  }
  const result=await prepared,planes=result?.planes;
  // Leave the dialog's opening frames to the camera. The poster is already
  // decoded and remains visible while the interactive layers are prepared.
  if(flight){
   const wait=210-(performance.now()-flight.start);
   if(wait>0)await new Promise(resolve=>setTimeout(resolve,wait))
  }
  if(serial!==generation||!dialog.open)return;
  if(result?.preview)paintPreview(key,result.preview);
  else fallbackHaze(key);
  const base=canvas(w,h),c=base.getContext('2d',{willReadFrequently:true});
  layers=[];
  if(planes){
   c.putImageData(planes[0],0,0);
   // Stagger large CPU-backed uploads while the camera is moving. A subsequent
   // selection can invalidate the job between any two layers.
   const cuts=[];
   for(let i=1;i<planes.length;i++){
    if(flight&&!document.hidden)await new Promise(resolve=>requestAnimationFrame(resolve));
    if(serial!==generation||!dialog.open)return;
    const cut=canvas(w,h);
    cut.getContext('2d',{willReadFrequently:true}).putImageData(planes[i],0,0);
    cuts.push({cut,z:definition[i+1][0]})
   }
   layers=cuts
  }else{
   c.drawImage(img,0,0,w,h);
   if(definition){
    const valid=()=>generation===serial&&dialog.open;
    let cuts=[];
    try{cuts=await separate(base,definition,w,h,canvas,valid)}catch{if(valid())c.drawImage(img,0,0,w,h)}
    if(!valid())return;
    layers=cuts
   }
  }
  frame=[canvas(1,1),canvas(1,1)];
  depth.replaceChildren(base,frame[0],...layers.map(l=>l.cut),frame[1]);depth.dataset.art=key;
  actors.mount(key,[base,...layers.map(q=>q.cut)],depth);ready=true;size();run()
 }
 async function decodeArtwork(generation){
  // Firefox may reject decode() during a source change even if the new image loads.
  try{await img.decode()}catch{
   if(generation!==serial)return;
   if(!img.complete)await new Promise(resolve=>{
    const settled=()=>{
     img.removeEventListener('load',settled);
     img.removeEventListener('error',settled);
     resolve()
    };
    img.addEventListener('load',settled);img.addEventListener('error',settled)
   });
   if(generation===serial&&!img.naturalWidth){
    await new Promise(resolve=>requestAnimationFrame(resolve));
    if(generation===serial)await img.decode()
   }
  }
 }
 async function load(i,k){
  if(warm?.name!==k){discardWarm();cancelBuild()}
  actors.clear();delete img.dataset.retry;const generation=++serial;if(pref!==reduced.matches)frozen=pref=reduced.matches;
  cancelAnimationFrame(raf);surface.classList.remove('ready');ready=false;id=i;key=k;age=prior=painted=tx=ty=x=y=0;aim=false;aimOpacity=0;px=py=.5;hit=[];dragged=false;down=null;sync();
  prepareHaze(k);glow.style.translate='';
  mixer.pan(0);
  const status=$('.loadState');status.hidden=true;
  const waiting=setTimeout(()=>{if(generation===serial){fallbackHaze(k);status.textContent=txt('원화 불러오는 중','Loading artwork');status.hidden=false}},350);
  try{await decodeArtwork(generation)}catch{
   if(generation!==serial)return;
   status.textContent=txt('원화를 불러오지 못했습니다. 그림을 눌러 다시 시도하세요.','Artwork unavailable. Press the picture to retry.');
   status.hidden=false;img.src=thumbs[k];img.dataset.retry=k;return
  }finally{clearTimeout(waiting)}
  if(generation===serial&&dialog.open){delete img.dataset.retry;status.hidden=true;build(generation)}
 }

 function draw(c,front){
  const t=age,pi=Math.PI,s=Math.sin,co=Math.cos,u=Math.min(W,H),X=px*W,Y=py*H;
  const ink=['#fffaff','#fff3ae','#ffcf81','#31767d','#253449','#fff2fa','#ffe297','#7770b3','#c79441','#b2fff4','#d95092','#5bf0ff','#e4fcff','#24a589'][id];
  const burst=hit.reduce((v,r)=>Math.max(v,1-(age-r.t)/1.32),0);
  c.clearRect(0,0,W,H);c.lineCap='round';
  function line(points,col,alpha,thick){
   c.globalAlpha=sat(alpha);c.strokeStyle=col;c.lineWidth=Math.max(.85,thick*u);c.beginPath();for(let p of points)c.lineTo(...p);c.stroke()
  }
  function halo(a,b,r,col,v){
   const g=c.createRadialGradient(a,b,0,a,b,r);
   g.addColorStop(0,col);g.addColorStop(.3,col+'83');g.addColorStop(1,col+'00');c.fillStyle=g;c.globalAlpha=sat(v);c.fillRect(a-r,b-r,2*r,2*r)
  }
  function oval(a,b,r,h,angle,col,v,stroke=0){
   c.globalAlpha=sat(v);c.fillStyle=c.strokeStyle=col;c.beginPath();c.ellipse(a,b,Math.max(.01,r),Math.max(.01,h),angle,0,tau);
   if(stroke){c.lineWidth=Math.max(.8,stroke*u);c.stroke()}else c.fill()
  }
  function glint(a,b,r,col,v){
   c.globalAlpha=sat(v);c.fillStyle=col;c.beginPath();
   for(let j=0;j<8;j++){let l=r*(j%2?.175:1);c.lineTo(a+l*co(j*pi/4),b+l*1.37*s(j*pi/4))}c.fill()
  }
  function beam(a,b,r,l,col,v){
   const g=c.createLinearGradient(a,0,b,H*l);g.addColorStop(0,col+'cc');g.addColorStop(1,col+'00');
   c.globalAlpha=v;c.fillStyle=g;c.beginPath();c.moveTo(a,0);c.lineTo(b-r,H*l);c.lineTo(b+r,H*l);c.closePath();c.fill()
  }
  function ripple(a,b,r,p,col){
   oval(a,b,r,r*p,0,col,.72*(1-r/(u*.51)),.0025)
  }
  if(!front){
   switch(id){
    case 0:{
     const [ax,ay]=key==='kikiImg-1'?[.168,.535]:key==='aby2-2'?[.595,.28]:[.616,.425];
     halo(W*ax,H*ay,u*.09,'#6cfcff',.4+.2*s(t*3)+burst*.3);
     if(key==='kikiImg-1'||key==='aby2-2'){
      let A=W*(key==='kikiImg-1'?.213:.643),B=H*(key==='kikiImg-1'?.752:.445);
      for(let j=0;j<3;j++){
       const p=fract(t*.87+j/3);
       oval(A,B,u*(.005+.039*p),u*.008*p,0,'#e0ffff',.86*(1-p),.002);
       oval(A+u*.008*s(j+t*4),B-u*.117*(1-p*p),u*.002,u*.007,0,'#f6ffff',1-p*.3)
      }
     }
     break}
    case 1:{
     const [ax,ay]=({'storeimg-3':[.746,.549],'sl-9':[.488,.402],'sl-6':[.22,.867]})[key]||[];
     if(ax){
      for(let j=0;j<7;j++){
       const p=fract(t*.43+j/7),a=W*ax+u*(.11*s(j*3.5)+.041*s(5*p+t)+x*p*.11),b=H*ay-p*u*.278;
       halo(a,b,u*(.036+.085*p),'#fffce8',.31*s(p*pi))
      }
     }
     halo(W*(key==='sl-10'?.61:.215),H*(key==='sl-10'?.32:.22),u*.53,'#ffb348',.28+.075*s(t*2));
     beam(W*.14,W*(.34+x*.07),W*.24,.9,'#ffcf75',.23);
     break}
    case 2:
     halo(W*.54,H*.368,u*(.38+.16*burst),'#ffbc4d',.45+.08*s(4*t)+.06*s(6*t)+burst*.32);
     beam(.55*W,.54*W+x*u*.22,u*.37,.9,'#ffd29a',.32+burst*.27);
     halo(W*.448,H*.701,u*.26,'#ff8e41',.22+burst*.47);break;
    case 3:
     for(let j=0;j<3;j++){let p=fract(t*.21+j/3);oval(.18*W,.488*H,p*u*.34,p*u*.34,0,ink,.40*(1-p),.002)}
     break;
    case 4:{
     const v=fract(t*.21);line([[W*.1,v*H],[W*.91,v*H-u*.14]],'#b9deff',.4*s(v*pi),.003);
     halo(W*.68,H*.731,u*.35,'#a6e0ff',.25+.1*co(t*2));break}
    case 5:halo(W*.3,H*.83,u*.34,'#fff5ba',.46);beam(W*.17,W*.44,u*.36,.95,'#fff9cd',.28);break;
    case 6:
     for(let j=0;j<6;j++){
      let a=W*(.08+j*.17),b=a+u*(s(t*1.2+j)*.052+x*.06),h=H*(.13+.07*co(t+j*2));
      line([[a,0],[b,h]],ink,.64,.0014);glint(b,h,.015*u,ink,.85)
     }
     if(key==='xr4-1'){halo(W*.193,H*.16,.29*u,'#ffb349',.27+.25*burst);halo(W*.58,H*.686,.23*u,'#7bcbff',.33+.18*s(t*2))}
     break;
    case 7:
     for(let j=0;j<3;j++){
      const a=t*.21+j*1.04,b=.39*u,d=.14*u,k=t*.8+j*2.1;
      oval(.5*W,.49*H,b,d,a,ink,.32,.0017);
      oval(.5*W+b*co(k)*co(a)-d*s(k)*s(a),.49*H+b*co(k)*s(a)+d*s(k)*co(a),.008*u,.008*u,0,ink,.8)
     }break;
    case 8:halo(W*.39,H*.33,u*.61,'#ffc860',.18+.16*burst);break;
    case 9:
     for(let j=0;j<5;j++)beam(W*(.17+j*.16),W*(.5+.42*s(t*.81+j*.6)),u*.135,.85,j%2?ink:'#ff76e7',.42);
     halo(W*.5,H*.5,u*.4,ink,.31+.24*s(t*3.5)+burst*.22);break;
    case 10:
     for(let j=0;j<4;j++){let p=fract(t*.32+j/4);oval(.301*W,.615*H,u*.298*p,u*.298*p,0,ink,.5*(1-p),.004)}break;
    case 11:
     halo(.535*W,.49*H,u*.35,'#00d6ff',.29+.14*s(t*4));halo(.251*W,.454*H,u*.22,'#ff138b',.29+.09*s(t*6));
     for(let j=0;j<5;j++){let a=fract(t*.35+j/5);line([[W*.478,H*(.247+a*.53)],[W*.593,H*(.247+a*.53)]],ink,.53,.004)}break;
    case 12:
     for(let j=0;j<8;j++)halo(W*fract(t*.046+rnd(j)),H*(.16+rnd(j+80)*.42),u*(.15+rnd(j)*.21),ink,.21);
     break;
    case 13:halo(W*.74,H*.426,u*.3,'#8affd3',.25+.06*co(t*4));break
   }
   halo(W*(.5+x*.37),H*(.5+y*.38),.32*u,id===4?'#56759b':ink,.115+burst*.08)
  }
  // Two independent fields bracket the original subject planes.
  const count=fxBudget.count(id===0?(front?44:132):id===4?11:id===10?21:id===5?13:id===12?23:26);
  for(let j=0;j<count;j++){
   const i=j+(front?301:0),z=.2+.8*rnd(i+80),p=rnd(i),q=rnd(i+38),angle=i+t*z;
   const d=front?1:-.48,r=u*(front?.008:.004)*z,alpha=(.45+.22*s(i+t*2))*z;
   let a=fract(p+.028*s(angle)-x*.045*d*z)*W,b=fract(q-t*z*.055-y*.07*d*z)*H;
   if(id===0){
    b=fract(q+t*z*(front?.14:.09)-y*.067*d*z)*H;
    a=W*fract(p+t*z*.033+s(angle)*.04-x*d*z*.063+.067*burst*s(i));
    if(front&&j%5===0)halo(a,b,r*4,'#fffafa',alpha+.13);
    else oval(a,b,r,r*1.12,i,ink,alpha+.26)
   }else if(id===1||id===8){
    if(id===8&&b>.8*H)continue;
    if(j%4)oval(a,b,r*1.85,r*.64,angle,id===1?'#ffe69b':ink,alpha+.18);
    else glint(a,b,r*2.75,ink,alpha+.23)
   }else if(id===4){
    line([[a,b],[a-u*.035*z,b+u*.056*z]],'#b6d3fe',alpha,.002)
   }else if(id===5){
    oval(a,b,r*4,r*4,0,ink,alpha+.12,.0024);oval(a-r*1.72,b-r*2.4,r,r*.44,-.45,'#fffdfa',alpha+.29)
   }else if(id===10){
    a=W*fract(p*.45+.09+.08*s(angle)-x*.044*d);b=H*fract(q+t*z*.16);
    oval(a,b,r*2.58,r*1.22,angle,j%2?ink:'#f78db5',alpha+.25)
   }else if(id===11||id===13){
    if(id===13){a=W*(.56+.34*a/W);b=H*(.267+.29*b/H)}
    c.globalAlpha=alpha+.16;c.fillStyle=j%3?ink:(id===13?'#ffbb36':'#fc76cc');c.fillRect(a,b,r*2.4,id===11?r*7:r*2.4)
   }else if(id===12){
    a=W*fract(p+t*.13*z+x*d*.076);b=H*(.08+.59*q);
    line([[a,b],[a+u*.155*z,b-u*.023*z]],ink,alpha,.0026)
   }else if(id===3||id===7||id===9)glint(a,b,r*2.6,ink,alpha+.16);
   else halo(a,b,r*3.5,ink,alpha+.28)
  }
  if(!front)return;
  actors.paint(c,W,H,t,ink);
  c.globalCompositeOperation='source-over';
  aimOpacity=lerp(aimOpacity,aim?1:0,.22);
  if(aimOpacity>.015&&!surface.classList.contains('focusable')){
   const radius=Math.max(10,u*.031)*(1+.08*s(t*3)+.49*burst);
   oval(X,Y,radius+1,radius+1,0,'#111d30',aimOpacity*.29,.0032);
   oval(X,Y,radius,radius,0,'#fff9ee',aimOpacity*.84,.0021);
   oval(X,Y,Math.max(2,u*.005),Math.max(2,u*.005),0,ink,aimOpacity*.95);
  }
  for(let {a,b,t:t0} of hit){
   const p=sat((t-t0)/1.32),v=1-p,e=1-v*v*v,A=a*W,B=b*H;
   if(id===3||id===7||id===9||id===1){
    for(let j=0;j<3;j++){
     const k=sat((p-j*.11)*1.3),r=u*.41*(1-(1-k)**2);
     if(k>0)oval(A,B,r,r*[1,.97,1,.51,1,1,1,.36,1,.92][id],id===7?t+j*.83:0,ink,(1-k)*.94,.0045*(1-k))
    }
   }
   if(id===2||id===6||id===9)beam(A+x*u*.2,A,u*(.06+e*.14),b+.32,ink,v*.9);
   if(id===11||id===13)for(let j=0;j<9;j++)line([[A+u*(j-4)*.026,B],[A+u*(j-4)*.026,B-u*.22*rnd(j+17)*s(pi*p)]],j%2?'#ffb06b':ink,v,.01);
   halo(A,B,u*(.18+e*.18),ink,v*(id===4?.8:.53));
   for(let j=0,n=fxBudget.count(30);j<n;j++){
    const angle=tau*j/n+.4*rnd(j),len=u*(.065+rnd(j+12)*.39)*e,r=u*(.004+.012*rnd(j))*v;
    let a=A+co(angle)*len,b=B+s(angle)*len+(id===0||id===10?u*p*p*.37:-u*p*.07);
    if(id===4){
     line([[A,B],[lerp(A,a,.31)+rnd(j)*u*.036,lerp(B,b,.31)],[a,b]],j%4?ink:'#accaef',v,.004*v)
    }else if(id===5)oval(a,b-r*3,r*2.26,r*2.26,0,ink,v,.003);
    else if(id===13||id===11){c.fillStyle=j%2?ink:'#ffba44';c.globalAlpha=v;c.fillRect(a,b,r*2,r*2)}
    else if(id===10||id===8)oval(a,b,r*2.51,r,angle+t*3,ink,v);
    else if(id===12)line([[a,b],[a+u*v*.16,b-r*2]],ink,v,.003);
    else if(id===6){line([[a,0],[a,b]],ink,v*.52,.0017);glint(a,b,r*1.5,ink,v)}
    else if(id===0)oval(a,b,r*.78,r*.78,0,ink,v);
    else glint(a,b,r*1.55,ink,v)
   }
  }
 }

 let painted=0;
 function tick(t){
  raf=0;
  if(!ready||!dialog.open||document.hidden||full.open||frozen)return;
  raf=requestAnimationFrame(tick);
  if(flight)return;
  fxBudget.sample(t,'art');
  let dt=prior?Math.min(.08,(t-prior)/1000):.035;prior=t;age+=dt;
  const blend=1-Math.exp(-dt*12.5);
  x=lerp(x,.79*tx+.21*Math.sin(age*.73),blend);y=lerp(y,.8*ty+.2*Math.cos(age*.67),blend);
  const power=ease(age*1.7);
  depth.style.transform='translate3d('+(-x*6*power)+'px,'+(-y*4*power)+'px,0) rotateY('+(x*3.8*power)+'deg) rotateX('+(-y*3*power)+'deg)';
  if(t-painted>=fxBudget.current.paint||!painted)glow.style.translate=(x*26)+'px '+(y*19)+'px';
  const f=id===0?.009:id===3?.014:.005;
  const scale=layers.length&&[0,1,2,4,5,12].includes(id)?1+.026*power:1;
  depth.firstChild.style.transform='scale('+scale+')';
  for(let {cut,z} of layers)cut.style.transform='translate('+(-100*x*f*z*power)+'%,'+(-135*y*f*z*power)+'%) scale('+scale+')';
  hit=hit.filter(h=>age-h.t<1.32);
  // Always move the camera at display rate. Ambient paint can update independently.
  if(t-painted>=fxBudget.current.paint||!painted){
   actors.tick(age,painted?Math.min(.08,(t-painted)/1000):dt,x,scale);
   redraw();painted=t
  }
  if(!surface.classList.contains('ready'))surface.classList.add('ready')
 }
 function run(){cancelAnimationFrame(raf);prior=0;if(ready&&!frozen)raf=requestAnimationFrame(tick)}
 function sync(){
  dialog.classList.toggle('still',frozen);
  hold.setAttribute('aria-pressed',frozen);hold.querySelector('span').textContent=frozen?txt('재생','Play'):txt('일시정지','Pause');
  hold.querySelector('path').setAttribute('d',frozen?'M6 4l13 8-13 8Z':'M8 5v14m8-14v14');
  big.querySelector('span').textContent=dialog.classList.contains('wide')?txt('소개 보기','Details'):txt('몰입 보기','Immersive');
  const clue=hints[id][en];
  $('#artGuide').textContent=frozen?txt('움직임이 멈췄습니다','Motion paused'):clue;
  surface.setAttribute('aria-label',projects[id][3+en]+' · '+(frozen?txt('원본 보기','Original'):clue));
  actors.state(frozen,hints[id][en]);if(frozen)glow.style.translate='';
 }
 function expand(){
  const start=surface.getBoundingClientRect();
  dialog.classList.toggle('wide');sync();dialog.scrollTop=0;size();effect('click');
  if(frozen||reduced.matches)return;
  const end=surface.getBoundingClientRect(),dx=start.left-end.left+(start.width-end.width)/2,dy=start.top-end.top+(start.height-end.height)/2;
  const factor=start.height/end.height;
  surface.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+factor+')'},{transform:'none'}],{duration:400,easing:'cubic-bezier(.19,.76,.23,1)'});
  for(const block of [$('.artTool'),$('.mini'),$('.details')])block.animate([{opacity:0},{opacity:1}],{duration:270,delay:95,fill:'backwards'})

 }
 function stop(value){frozen=value;sync();run();startMotif()}
 function locate(e){
  const r=depth.getBoundingClientRect();if(!r.width)return;
  aim=e.pointerType!=='touch'&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;px=sat((e.clientX-r.x)/r.width);py=sat((e.clientY-r.y)/r.height);tx=px*2-1;ty=py*2-1;mixer.pan(tx);actors.hover(aim?px:-1,py,age)
 }
 function tap(a,b){
  if(hit.length>4)hit.shift();
  hit.push({a,b,t:age});mixer.hit('touch'+id,(a*2-1)*.82)
 }
 surface.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||flight)return;dragged=false;down=[e.clientX,e.clientY];surface.setPointerCapture(e.pointerId);locate(e)
 });
 surface.addEventListener('pointermove',e=>{
  if(!e.isPrimary||flight||frozen)return;locate(e);
  if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)dragged=true
 });
 surface.onpointerup=()=>{down=null};
 surface.onpointercancel=()=>{down=null;dragged=true;aim=false;actors.hover(-1,0,age);tx=ty=0;mixer.pan(0)};
 surface.onpointerleave=()=>{aim=false;actors.hover(-1,0,age);tx=ty=0;mixer.pan(0)};
 surface.onclick=e=>{
  if(flight||closing||performance.now()<until||e.detail&&dragged)return;
  if(img.dataset.retry){img.src=media[key];load(id,key);return}if(frozen||!ready){$('.original').click();return}
  painted=0;
  if(e.detail)locate(e);
  if(!actors.select(e.detail?px:.5,e.detail?py:.5,age,id,e.detail===0))tap(e.detail?px:.5,e.detail?py:.5)
 };
 surface.addEventListener('keydown',e=>{
  if(frozen||!ready||!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();actors.cycle(e.key==='ArrowDown'?1:-1,age)
 });
 surface.addEventListener('blur',()=>actors.hover(-1,0,age));
 $('.places').addEventListener('click',redraw);
 $('.original').onclick=()=>zoom(img.src,img.alt);big.onclick=expand;
 hold.onclick=()=>{stop(!frozen);effect('click')};
 reduced.addEventListener('change',()=>{if(pref!==reduced.matches)stop(pref=reduced.matches)});
 full.addEventListener('close',run);
 dialog.addEventListener('close',()=>{if(dialog.open)return;discardWarm();cancelBuild();actors.clear();serial++;ready=false;cancelAnimationFrame(raf);depth.replaceChildren();layers=[];frame=[];surface.classList.remove('ready');mixer.pan(0)});
 document.addEventListener('visibilitychange',run);
 new ResizeObserver(size).observe(img);sync();
 return {load,expand,prime}
})();
