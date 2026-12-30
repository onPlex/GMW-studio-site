// Film-specific camera moves. The paths, colour fields and reveals are drawn independently of the artwork.
const passes={
 snow:   [1770,-.24,.135,-9,1.10],
 beat:   [1400,.07,.05,5,.92],
 door:   [1790,-.32,-.09,0,1],
 ripples:[1840,.44,.84,24,.95],
 frame:  [1360,-.83,.12,-38,.8],
 petal:  [1550,.16,-.08,8,.92],
 threads:[1850,0,-.12,0,.74],
 orbit:  [1910,1.28,.51,54,1.22],
 lamp:   [1750,-.4,.21,-4,.87],
 song:   [1620,.35,.17,-11,1.02],
 stage:  [1800,-.19,.05,3,1.16],
 city:   [1520,.62,.1,-16,1.03],
 sky:    [1910,-.13,-.62,-8,1.18],
 pixel:  [1450,.22,.21,1,.8]
};
function composeShot(key,p,w,h,obj){
 const cfg=passes[key],u=ease((p-.17)/.463),v=ease(p/.49),a=ease((p-.47)/.217);
 let roll=cfg[3]*u,dx=0,dy=0,magnify=1,zoom=u;
 const arch=Math.sin(v*Math.PI),beat=Math.pow(Math.max(0,Math.sin(p*37-1)),6);
 switch(key){
  case 'snow':dx=-.061*w*arch;dy=.067*h*arch;break;
  case 'beat':magnify+=.14*beat;dy=-beat*h*.039;roll+=6*Math.sin(p*18)*arch;break;
  case 'door':zoom=ease((p-.23)/.355);dx=.068*w*arch;break;
  case 'ripples':dy=-h*.18*arch;roll+=arch*14;break;
  case 'frame':dx=Math.sin(p*38)*w*.054*arch;roll+=Math.sin(19*p)*11*arch;break;
  case 'petal':zoom=ease((p-.22)/.33);magnify+=.06*Math.sin(p*33)*arch;break;
  case 'threads':dy=-h*.093*arch;roll+=Math.sin(p*15)*10*arch;break;
  case 'orbit':dx=.12*w*Math.sin(p*12)*arch;dy=.12*h*Math.cos(p*12)*arch;break;
  case 'lamp':dy=h*.11*arch;break;
  case 'song':dy=-.077*h*arch;roll+=4*beat;break;
  case 'stage':dx=.072*w*arch;break;
  case 'city':dx=-.127*w*arch;dy=.09*h*arch;break;
  case 'sky':dy=.212*h*arch;dx=.045*w*arch;break;
  case 'pixel':zoom=Math.floor(zoom*11)/11;dx=w*.015*arch*Math.sign(Math.sin(p*48));break
 }
 return {u:zoom,v,a,dx,dy,roll,magnify,cfg}
}
function artMask(key,f){
 const b=(100*(1-f)).toFixed(2)+'%',inset=(50*(1-f)).toFixed(2)+'%';
 switch(key){
  case 'door':case 'threads':case 'stage':return 'inset(0 '+inset+')';
  case 'lamp':case 'sky':case 'city':return 'inset('+b+' 0 0)';
  case 'song':case 'beat':return 'inset('+inset+' 0)';
  case 'frame':case 'snow':return 'polygon(0 0,'+(f*165)+'% 0,'+(f*165-65)+'% 100%,0 100%)';
  case 'pixel':return 'inset('+((1-Math.floor(f*12)/12)*50)+'%)';
  case 'orbit':return 'polygon(50% '+(50-110*f)+'%,'+(50+110*f)+'% 50%,50% '+(50+110*f)+'%,'+(50-110*f)+'% 50%)';
  default:return 'circle('+(80*f)+'% at center)'
 }
}
// Cache smooth light falloff. One cloud field can reuse the same texture 44 times per frame.
const lightMaps=new Map();
function lightMap(col){
 if(lightMaps.has(col))return lightMaps.get(col);
 const map=document.createElement('canvas');map.width=map.height=192;
 const ctx=map.getContext('2d'),g=ctx.createRadialGradient(96,96,0,96,96,96);
 g.addColorStop(0,col);g.addColorStop(1,col+'00');
 ctx.fillStyle=g;ctx.fillRect(0,0,192,192);
 if(lightMaps.size>=6)lightMaps.delete(lightMaps.keys().next().value);
 lightMaps.set(col,map);return map
}
function gateway(key,p,X,Y,R,W,H,tint){
 const c=brush,pi=Math.PI,T=pi*2,L=Math.min(W,H),U=L/800;
 const fade=ease((p-.065)/.29)*(1-ease((p-.634)/.297)),burst=ease((p-.275)/.323)*(1-ease((p-.615)/.244));
 const sweep=ease((p-.42)/.41);
 const white='#fff4db',honey='#ffc469',deep='#0a1021',rose='#fb7789',cyan='#94faff';
 const rnd=n=>{let a=Math.sin(n*8126.27+12.91)*15965.137;return a-Math.floor(a)};
 function path(col,alpha,line,draw,fill=false){
  c.globalAlpha=sat(alpha)*fade;c.beginPath();draw();
  if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=line;c.stroke()}
 }
 const stroke=(x,y,u,v,w,col,a=1)=>path(col,a,w,()=>{c.moveTo(x,y);c.lineTo(u,v)});
 const dot=(x,y,r,col,a=1)=>{if(r>0)path(col,a,0,()=>c.arc(x,y,r,0,T),true)};
 const oval=(x,y,r,b,col,a=1,l=1,angle=0)=>{if(r>0&&b>0)path(col,a,l,()=>c.ellipse(x,y,r,b,angle,0,T))};
 function rect(x,y,w,h,col,alpha){c.globalAlpha=sat(alpha)*fade;c.fillStyle=col;c.fillRect(x,y,w,h)}
 function poly(points,col,alpha){
  path(col,alpha,1,()=>{for(const [x,y] of points)c.lineTo(x,y);c.closePath()},true)
 }
 function glow(x,y,r,col,a){
  if(a<=0||r<=0)return;
  c.globalAlpha=sat(a)*fade;
  c.drawImage(lightMap(col),x-r,y-r,r*2,r*2)
 }
 function star(x,y,r,color,a,turn=0){
  c.save();c.translate(x,y);c.rotate(turn);path(color,a,0,()=>{
   c.moveTo(0,-r*1.45);c.quadraticCurveTo(r*.09,-r*.08,r,0);c.quadraticCurveTo(r*.09,r*.08,0,r*1.45);c.quadraticCurveTo(-r*.09,r*.08,-r,0);c.quadraticCurveTo(-r*.09,-r*.08,0,-r*1.45)
  },true);c.restore()
 }
 function tones(y,amp,count,phase,col,a){
  path(col,a,1.45*U,()=>{for(let x=-W;x<=W;x+=Math.max(4,L/148)/Math.sqrt(fxBudget.current.pixels))c.lineTo(x,y+Math.sin(x/L*count+phase)*amp*Math.cos(x/L*3-phase*.12))})
 }
 c.clearRect(0,0,W,H);
 if(fade<.001)return;
 c.save();c.translate(X,Y);
 glow(0,0,R*.69,tint,.34*burst);
 // Particles are projected towards the edges as the camera approaches the object.
 for(let j=0,n=fxBudget.count(110);j<n;j++){
  const angle=j*2.39996,z=(rnd(j)+p*.34+p**3*2.4)%1;
  const r=(.025+z**3.27)*R,sz=(.2+z**2*2.6)*U,dx=Math.cos(angle),dy=Math.sin(angle);
  if(key==='snow'){
   dot(r*dx,r*dy,sz*1.54,white,.82);
   if(j%6===0)star(r*dx,r*dy,sz*3,white,.8,p)
  }else if(key==='ripples'||key==='sky')oval(dx*r,dy*r,sz*3,sz*3,white,.54,U);
  else if(key==='petal'||key==='lamp'||key==='threads')star(r*dx,r*dy,sz*3,honey,.82,angle+p);
  else if(key!=='pixel'&&key!=='city')stroke(dx*r,dy*r,dx*r*(1+.32*burst),dy*r*(1+.32*burst),sz*.58,j%2?tint:white,.47*z)
 }
 if(key==='snow'){
  // Snow blows across three mountain ridges. An ink stroke traces the horizon.
  for(let j=0;j<3;j++){
   const pts=[[-W,H]];
   let rise=H*(.76-.49*burst+j*.09);
   for(let k=0;k<=34;k++){
    const x=(k/17-1)*W-(p-.5)*(.18+j*.26)*W,y=rise-H*(.13+rnd(k+40*j)*.21);
    pts.push([x,y])
   }
   pts.push([W,H]);poly(pts,['#f1f9ff','#6999bf','#27466a'][j],.51*burst);
   for(let k=2;k<pts.length-1;k++)if(pts[k-1][1]>pts[k][1]&&pts[k+1][1]>pts[k][1]){
    const [x,y]=pts[k];poly([[x,y],[x-W*.021,lerp(y,pts[k-1][1],.36)],[x+.005*W,y+.048*H],[x+.023*W,lerp(y,pts[k+1][1],.39)]],white,.7*burst)
   }
  }
  for(let j=0,n=fxBudget.count(78);j<n;j++){
   let u=((rnd(j)*2+2-p*(.48+rnd(j+1)))%2-1)*W,v=((rnd(j+115)*2+p*(.5+rnd(j)))%2-1)*H;
   stroke(u,v,u-U*6,v+U*9,rnd(j)*3*U,white,.72)
  }
  for(let j=0;j<3;j++)path(j===0?deep:honey,.94,Math.max(1,(j?2:8)*U),()=>{
   const z=sat((p-.26)/.484);
   for(let k=0;k<z*100;k++){let x=(k/100-.5)*1.49*W; c.lineTo(x,H*(.146*Math.sin(k*.082)-.131+.0024*k)+j*6*U)}
  });
  glow(0,0,L*.74,'#dcecff',.67*burst)
 }else if(key==='beat'){
  const hit=.5+.5*Math.sin(37*p),r=L*(.105+.3*burst+.06*hit);
  for(let j=0;j<86;j++){
   const a=T*j/86+p*.4,mag=L*(.01+.125*hit*rnd(j)+.041*Math.sin(j*.43)**2),x=Math.cos(a),y=Math.sin(a);
   stroke(r*x,r*y,x*(r+mag),y*(r+mag),U*6,j%4?honey:rose,.87)
  }
  for(let j=0;j<5;j++)tones(L*(.138+j*.017),L*.06,9,p*19+j*.04,white,.61);
  for(let j=0;j<9;j++){
   c.save();c.rotate(T*j/9+p);c.translate(r+.09*L,0);c.rotate(-T*j/9-p-.2);
   dot(0,0,10*U,white,.91);stroke(8*U,0,8*U,-41*U,4*U,white);stroke(8*U,-41*U,23*U,-30*U,6*U,white);c.restore()
  }
  glow(0,0,.47*L,rose,burst*.6)
 }else if(key==='door'){
  const opening=ease((p-.32)/.405);
  for(let j=0;j<8;j++){
   const w=L*(.095+((j/8+p*1.4)%1)**3*1.07),h=w*1.78;
   path(j%2?honey:white,.51,2.45*U,()=>c.rect(-w,-h,2*w,2*h))
  }
  let width=Math.max(2,W*.55*opening),height=.9*H;
  for(let s of [-1,1]){
   poly([[s*width,-height],[s*width,height],[s*W,H*2],[s*W,-H*2]],'#061633',.8*burst);
   stroke(s*width,-height,s*width,height,U*8,honey,.94);
   for(let j=1;j<5;j++)stroke(s*width,0,s*W,s*(j-2)*H*.36,U*2.1,white,.59)
  }
  rect(-width,-H,width*2,H*2,'#fff2c2',.71*burst);glow(0,0,R*.57,'#fff3bd',burst)
 }else if(key==='ripples'){
  for(let j=0;j<10;j++){
   const q=(p*1.72+j/10)%1,r=L*(.034+q**2.6*1.34);
   oval(0,0,r,r*(.42+.57*burst),j%2?cyan:'#4bd5a2',.81*(1-q*.6),1+4*U*q);
   oval(0,0,r*.943,r*(.4+.54*burst),white,.46,1)
  }
  for(let j=0;j<24;j++){
   const a=j*2.39+p*3.7,r=(.24+rnd(j)*.57)*L*(.33+1.2*burst),q=L*(.025+.033*rnd(j));
   c.save();c.rotate(a);c.translate(r,0);c.rotate(2*p+j);
   path(j%2?'#ffb8bd':'#fff1b3',.92,0,()=>{c.moveTo(-q,0);c.bezierCurveTo(0,-q,q*.7,-q*.57,q,0);c.quadraticCurveTo(q*.15,q*.91,-q,0)},true);c.restore()
  }
  glow(0,0,L*.47,cyan,.67*burst)
 }else if(key==='frame'){
  for(let j=0;j<32;j++){
   const a=j*T/32,r=R*(.49-.47*burst+.18*rnd(j));
   c.save();c.rotate(a+p*.81);
   poly([[r,0],[R,-R*.197],[R,R*.268],[r+L*.12,L*.044]],j%2?'#050713':'#28384d',.95);
   stroke(r,0,R,R*.219,U*(j%3+1),j%5?white:'#ff5236',.9);
   c.restore()
  }
  for(let j=0;j<9;j++)rect(-W*.6+rnd(j)*W,(rnd(j+1)-.5)*H,.24*W,5*U,j%2?'#e14433':white,burst*.7);
 }else if(key==='petal'){
  const r=L*(.63-.56*burst);
  for(let j=0;j<8;j++){
   c.save();c.rotate(j*pi/4+2*p);
   poly([[r,0],[r*.75,r*.75],[R*.28,R],[R*1.2,R*.42]],j%2?'#612b68':'#923968',.94*burst);
   stroke(r,0,R,R*.36,2*U,'#ffcada',burst);c.restore()
  }
  for(let j=0;j<20;j++){
   let x=W*(rnd(j)*1.4-.7),y=H*(((rnd(j+81)+1.6-p*.64)%1)-.55),r=U*(9+18*rnd(j));
   c.save();c.translate(x,y);c.rotate(p*3+j);
   for(let k=0;k<5;k++){c.rotate(T/5);dot(0,r*.56,r*.42,j%2?'#ffabd9':white,.8)}dot(0,0,r*.22,honey,.9);c.restore()
  }
  glow(0,0,R*.7,'#ffebfa',.91*burst)
 }else if(key==='threads'){
  const gap=W*(.54-.523*burst);
  for(let i of [-1,1]){
   for(let k=0;k<12;k++){
    const x=i*(gap+k*W*.059);
    rect(x,-H,i*W*.062,2*H,k%2?'#671232':'#9c2440',.91);
    stroke(x,-H,x,H,2*U,k?rose:honey,k?.4:1)
   }
  }
  for(let j=0;j<9;j++){
   const x=(j-4)*.115*W+Math.sin(j+p*10)*.039*L,y=(.19*Math.cos(j*4)+.12-p*.5)*H;
   stroke(x,-H,x,y,U*1.39,honey,.74);star(x,y,U*(16+18*rnd(j)),honey,1,p)
  }
  glow(0,0,.6*L,honey,.57*burst)
 }else if(key==='orbit'){
  for(let j=0;j<16;j++){
   let q=(j/16+p*1.43)%1,r=L*(.056+q**2*1.17),a=j*.52+p*2.51;
   oval(0,0,r,r*.57,j%2?'#c3b2ff':cyan,.72,3*U,a);
   dot(Math.cos(a)*r,Math.sin(a)*r,5*U,white,.83)
  }
  glow(0,0,.56*L,'#c9a6ff',.94*burst)
 }else if(key==='lamp'){
  for(let j=0;j<32;j++){
   const a=T*(j/32+p*.076),r=L*(.21+.21*burst)*((j%2)*.46+.84);
   c.save();c.rotate(a);
   poly([[0,-r*.31],[-.061*r,-r*.786],[0,-r],[.061*r,-r*.786]],j%2?honey:'#46d4cc',.92);
   dot(0,-r,4.8*U,honey,.87);c.restore()
  }
  for(let i of [.115,.174,.35])oval(0,0,L*i*(1+burst),L*i*(1+burst),honey,.7,U*2);
  glow(0,0,L*.51,'#ffe4a9',burst)
 }else if(key==='song'){
  for(let j=-16;j<=16;j++){
   const x=j*W/25,z=.49-.34*burst+.119*Math.sin(j*.67+p*19);
   for(let s of [-1,1]){
    rect(x,s*z*H,W/26,s*H,j%2?'#5538ac':'#9858ce',.86);
    rect(x,s*z*H,W/26,3*U,j%3?white:rose,.88)
   }
  }
  for(let j=0;j<6;j++)tones((j-3)*.051*L,.126*L,6,10*p+j*.19,j%2?cyan:white,.8)
 }else if(key==='stage'){
  for(let j=0;j<25;j++){
   const x=(j-12)*W/20,k=Math.sin(p*28+j)*.052*L;
   path(j%3?honey:rose,.64,2*U,()=>{c.moveTo(x,-H);c.quadraticCurveTo(x+k,0,x,H)});
   dot(x+k*.48,Math.sin(j*.51+p*7)*H*.229,6*U,white,.9)
  }
  for(let j of [-1,1])poly([[W*.3*j,-H*.55],[W*.52*j,-H*.55],[-W*.36*j,H*.69]],'#ffda92',.42*burst);
  glow(0,0,L*.49,'#ffb184',burst)
 }else if(key==='city'){
  for(let j=-13;j<=13;j++){
   stroke(0,0,j*W*.14,H*.66,U*2,cyan,.71);
   const y=H*((j/25+p*1.68+1)%1)**3;
   stroke(-W,y,W,y,1.7*U,'#fc79ef',.66)
  }
  for(let j=0;j<24;j++){
   const d=(j/24+p*1.31)%1,s=j%2?1:-1,x=d*d*W*.89+L*.08,r=d*L*.17,bottom=d*d*H*.37,h=(.41+rnd(j))*d*H;
   rect(s*x,bottom-h,r*s,h,'#132349',.92);
   stroke(s*x,bottom,s*x,bottom-h,2.5*U,j%4?cyan:rose,.84);
   for(let k=0;k<13;k++)rect(s*(x+r*.24),bottom-h*(k+.59)/13,r*.51*s,d*4,j%3?cyan:'#e375ff',.74)
  }
  glow(0,0,L*.47,'#6b92ff',.88*burst)
 }else if(key==='sky'){
  for(let j=0;j<8;j++){
   const y=((j/8+p*1.85)%1-.44)*H*1.9;
   const q=H*(2.4+j*.41);
   oval(0,q+y,W*1.16,q,j%2?white:cyan,.65,U*2)
  }
  for(let j=0,n=fxBudget.count(44);j<n;j++){
   const r=(.05+rnd(j+221)*.16)*L,x=(rnd(j)-.5)*W*1.53,y=((p*1.7+rnd(j+71))%1-.5)*H*1.47;
   glow(x,y,r*1.8,white,.84*burst);dot(x,y,r,white,.45*burst)
  }
  glow(0,0,L*.86,'#b5ecff',.82*burst)
 }else if(key==='pixel'){
  const d=Math.max(16,Math.round(L*.066/Math.sqrt(fxBudget.current.pixels)));
  for(let j=-Math.ceil(W/d);j<=Math.ceil(W/d);j++)for(let k=-Math.ceil(H/d);k<=Math.ceil(H/d);k++){
   const f=rnd(j*839+k+1649);
   if(f>burst*.93)continue;
   const m=Math.ceil(burst*4)/4*d;
   rect(j*d,k*d,m,m,[deep,'#107a8c','#57d6cc','#fcd063','#275db5'][Math.floor(f*47)%5],.89)
  }
  const a=['0011110','0110111','1111111','0011100','0111110','1101011','0010100','0110110'];
  for(let k=0;k<a.length;k++)for(let j=0;j<a[k].length;j++)if(a[k][j]==='1')rect((j-3.5)*d*.61,(k-4)*d*.61,d*.61,d*.61,white,burst)
 }
 c.restore()
}
