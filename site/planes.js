// Prepare parallax layers outside the animation loop. No DOM state is shared.
// Extend the ground behind a silhouette into its hidden margin. Only edge slivers can be exposed.
function separate(base,definition,w,h,canvas){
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
 for(let j=0;j<h;j++){scan(w*j,1,w);scan(w*j+w-1,-1,w)}
 for(let j=0;j<w;j++){scan(j,w,h);scan((h-1)*w+j,-w,h)}
 back.putImageData(b,0,0);
 return layers
}

if(typeof document==='undefined'){
 self.onmessage=({data:{bitmap,definition,w,h}})=>{
  const canvas=(w,h)=>new OffscreenCanvas(w,h);
  const base=canvas(w,h);
  base.getContext('2d',{willReadFrequently:true}).drawImage(bitmap,0,0,w,h);
  bitmap.close();
  const cuts=separate(base,definition,w,h,canvas);
  const planes=[base,...cuts.map(l=>l.cut)].map(c=>c.getContext('2d').getImageData(0,0,w,h));
  self.postMessage(planes,planes.map(p=>p.data.buffer))
 }
}
