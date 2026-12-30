// Same seeded sky on a worker and in the cooperative fallback.
async function renderDust(layer,valid){
 const W=layer.width,H=layer.height,pen=layer.getContext('2d',{willReadFrequently:true});
 let seed=1206;
 function next(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const g=Float32Array.from({length:256*256},next);
 function noise(x,y){
  let X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;
  u*=u*(3-2*u);v*=v*(3-2*v);
  const i=(X&255)+((Y&255)<<8),a=g[i]*(1-u)+g[(i+1)&65535]*u,b=g[(i+256)&65535]*(1-u)+g[(i+257)&65535]*u;
  return a*(1-v)+b*v
 }
 let localSeed=1287;
 const random=()=>{localSeed=(Math.imul(1664525,localSeed)+1013904223)>>>0;return localSeed/4294967296};
 // Spread procedural background generation across short tasks, including on rotation.
 let slice=performance.now();
 let f=pen.createImageData(W,H),d=f.data;
 const weights=Array.from({length:7},(_,k)=>.59**k);
 for(let y=0;y<H;y++){
  if(valid&&performance.now()-slice>3){
   if(window.scheduler?.yield)await window.scheduler.yield();
   else await new Promise(resolve=>setTimeout(resolve,0));
   if(!valid())return;
   slice=performance.now()
  }
  for(let x=0;x<W;x++){
   let a=x/W,b=y/H,A=a*5.4,B=b*4.2,n=0;
   for(let k=0;k<7;k++){n+=noise(A,B)*weights[k];let t=A*1.84-B*.94;B=B*1.84+.94*A;A=t}
   let dist=b-.96+a*.76+.125*(n-1.2)+.033*Math.sin(12*a);
   const power=Math.max(0,n-.4);
   let field=power*power*Math.sqrt(power)*Math.exp(-14*dist*dist);
   let gold=Math.max(0,1-3.9*Math.abs(a-.59))*.88+.12;
   let i=4*(y*W+x),j=field*(.23+.8*a),p=(random()-.5)*6;
   d[i]=8+8*n+j*(28+gold*72)+p;d[i+1]=12+10*n+j*(44+gold*15)+p;d[i+2]=26+16*n+j*(82-gold*45)+p;d[i+3]=255
  }
 }
 pen.putImageData(f,0,0);
 for(let k=0;k<Math.min(W*H/65,21000);k++){
  if(valid&&!(k%64)&&performance.now()-slice>3){
   await new Promise(resolve=>requestAnimationFrame(resolve));
   if(!valid())return;
   slice=performance.now()
  }
  let x=random()*W,y=random()*H;
  if(k%2)y=H*(.97-.76*x/W+(random()+random()+random()-1.5)*.235);
  let a=random()**5;pen.fillStyle='rgba(255,243,215,'+(.06+a*.57)+')';
  pen.fillRect(x,y,.38+random()*.98,.38+random()*.98)
 }
}
if(typeof document==='undefined'){
 self.onmessage=async({data:{w,h,revision}})=>{
  try{
   const layer=new OffscreenCanvas(w,h);
   await renderDust(layer);
   const pixels=layer.getContext('2d').getImageData(0,0,w,h);
   self.postMessage({revision,pixels},[pixels.data.buffer])
  }catch{self.postMessage({revision})}
 }
}
