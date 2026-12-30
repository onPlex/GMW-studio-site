// Prepare parallax layers outside the animation loop. No DOM state is shared.
// Extend the ground behind a silhouette into its hidden margin. Only edge slivers can be exposed.
async function separate(base,definition,w,h,canvas,valid){
 const layers=[];
 const [bw,bh,...shapes]=definition;
 let mask=canvas(w,h),m=mask.getContext('2d',{willReadFrequently:true}),back=base.getContext('2d',{willReadFrequently:true});
 m.scale(w/bw,h/bh);
 for(let [z,points] of shapes){
  const cut=canvas(w,h),c=cut.getContext('2d',{willReadFrequently:true});
  m.clearRect(0,0,bw,bh);m.beginPath();for(let [u,v] of points)m.lineTo(u,v);m.closePath();m.fill();
  c.drawImage(mask,0,0);c.globalCompositeOperation='source-in';c.drawImage(base,0,0);
  c.globalCompositeOperation='source-over';layers.push({cut,z});
 }
 m.resetTransform();m.clearRect(0,0,w,h);
 for(let {cut} of layers)m.drawImage(cut,0,0);
 const a=m.getImageData(0,0,w,h).data,b=back.getImageData(0,0,w,h),data=new Uint32Array(b.data.buffer);
 // Scan both directions, using the nearer sample along the row or column.
 const dist=new Uint16Array(w*h);dist.fill(65535);
 function scan(start,step,n){
  let d=65535,color=0;
  for(let j=0,jj=start;j<n;j++,jj+=step){
   if(a[4*jj+3]<20){d=0;color=data[jj]}
   else if(++d<dist[jj]){dist[jj]=d;data[jj]=color}
  }
 }
 // When workers are unavailable, yield between short scan batches so an
 // interrupted transition never monopolises the UI thread.
 let slice=performance.now();
 for(let j=0;j<h+w;j++){
  if(valid&&j%16===0&&performance.now()-slice>4){
   await new Promise(resolve=>requestAnimationFrame(resolve));
   if(!valid())return [];
   slice=performance.now()
  }
  if(j<h){scan(w*j,1,w);scan(w*j+w-1,-1,w)}
  else{const x=j-h;scan(x,w,h);scan((h-1)*w+x,-w,h)}
 }
 back.putImageData(b,0,0);
 return layers
}

if(typeof document==='undefined'){
 // Decode in the worker. Transferring a DOM image bitmap can synchronously
 // decode a large WebP on the main thread on the very first transition.
 self.onmessage=async({data:{url,definition,w,h}})=>{
  try{
   const response=await fetch(url,{cache:'force-cache'});
   if(!response.ok)throw Error('Image unavailable');
   const bitmap=await createImageBitmap(await response.blob());
   const canvas=(w,h)=>new OffscreenCanvas(w,h);
   const base=canvas(w,h);
   base.getContext('2d',{willReadFrequently:true}).drawImage(bitmap,0,0,w,h);
   // Keep a small, uncut copy for the blurred background. Reuse the same
   // decode even when there is no silhouette to separate.
   const scale=Math.min(1,192/Math.max(w,h));
   const tiny=canvas(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));
   const ctx=tiny.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(bitmap,0,0,tiny.width,tiny.height);
   const preview=ctx.getImageData(0,0,tiny.width,tiny.height);
   bitmap.close();
   // Flat scenes also need off-thread WebP decoding and resampling.
   const cuts=definition?await separate(base,definition,w,h,canvas):[];
   const planes=[base,...cuts.map(l=>l.cut)].map(c=>c.getContext('2d').getImageData(0,0,w,h));
   self.postMessage({planes,preview},[preview.data.buffer,...planes.map(p=>p.data.buffer)])
  }catch{self.postMessage(null)}
 }
}
