// Herramientas de dibujo del diseño nuevo (La silla de enfrente)
const W=1080,H=1920,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const es=t=>{t=cl(t);return t*t*(3-2*t)},eo=t=>1-Math.pow(1-cl(t),3),ei=t=>Math.pow(cl(t),3);
const reb=t=>{t=cl(t);const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ruido=(t,s=0)=>{const i=Math.floor(t),f=es(t-i);return mix(rnd(i+s*57),rnd(i+1+s*57),f)*2-1};
const tr=(t,a,b)=>cl((t-a)/(b-a)),trs=(t,a,b)=>es((t-a)/(b-a));
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const memo={};const cache=(k,w,h,f)=>{if(!memo[k]){const o=mk(w,h);f(o.getContext('2d'),w,h);memo[k]=o}return memo[k]};
// ---- color
const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const mz=(a,b,t)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(cl(mix(v,q[i],t),0,255)).toString(16).padStart(2,'0')).join('')};
const al=(h,a)=>{const p=hx(h);return`rgba(${p[0]},${p[1]},${p[2]},${a})`};
const tin=(col,k=.6)=>mz(col,'#22121c',k); // contorno: el mismo color, más oscuro
function lg(c,x0,y0,x1,y1,...cs){const g=c.createLinearGradient(x0,y0,x1,y1);cs.forEach((q,i)=>Array.isArray(q)?g.addColorStop(q[0],q[1]):g.addColorStop(i/(cs.length-1),q));return g}
function rg(c,x,y,r,...cs){const g=c.createRadialGradient(x,y,0,x,y,r);cs.forEach((q,i)=>Array.isArray(q)?g.addColorStop(q[0],q[1]):g.addColorStop(i/(cs.length-1),q));return g}
// ---- formas
function curva(c,p,cerr=true,k=1){const n=p.length,g=i=>cerr?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];c.moveTo(p[0][0],p[0][1]);
 for(let i=0;i<(cerr?n:n-1);i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2),u=k*(b[2]===undefined?1:b[2])/6,v=k*(d[2]===undefined?1:d[2])/6;c.bezierCurveTo(b[0]+(d[0]-a[0])*u,b[1]+(d[1]-a[1])*u,d[0]-(e[0]-b[0])*v,d[1]-(e[1]-b[1])*v,d[0],d[1])}if(cerr)c.closePath()}
function pinta(c,rell,lin,lw=6){if(rell){c.fillStyle=rell;c.fill()}if(lin&&lw){c.strokeStyle=lin;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke()}}
function forma(c,p,rell,lin,lw=6,k=1){c.beginPath();curva(c,p,true,k);pinta(c,rell,lin===undefined?tin(rell):lin,lw)}
function linea(c,p,col,lw=5,k=1){c.beginPath();curva(c,p,false,k);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
function rr(c,x,y,w,h,r=0){c.beginPath();c.roundRect(x,y,w,h,r)}
function caja(c,x,y,w,h,r,rell,lin,lw=6){rr(c,x,y,w,h,r);pinta(c,rell,lin===undefined?tin(rell):lin,lw)}
function ov(c,x,y,rx,ry,rot=0){c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot,0,TAU)}
function ova(c,x,y,rx,ry,rell,lin,lw=6,rot=0){ov(c,x,y,rx,ry,rot);pinta(c,rell,lin===undefined?tin(rell):lin,lw)}
// varias piezas con un solo contorno por fuera. pieza: {l:[x0,y0,cx,cy,x1,y1],w} trazo grueso, {p:[puntos]} forma, {o:[x,y,rx,ry]} óvalo
function _pz(c,q){c.beginPath();if(q.l){c.moveTo(q.l[0],q.l[1]);q.l.length>4?c.quadraticCurveTo(q.l[2],q.l[3],q.l[4],q.l[5]):c.lineTo(q.l[2],q.l[3])}else if(q.p)curva(c,q.p,true);else c.ellipse(q.o[0],q.o[1],q.o[2],q.o[3],q.o[4]||0,0,TAU)}
function masa(c,ps,rell,lin,lw=6){c.lineJoin='round';c.lineCap='round';lin=lin||tin(rell);if(lw){c.strokeStyle=lin;for(const q of ps){_pz(c,q);c.lineWidth=(q.l?q.w:0)+lw*2;c.stroke()}}
 for(const q of ps){_pz(c,q);if(q.l){c.strokeStyle=q.c||rell;c.lineWidth=q.w;c.stroke()}else{c.fillStyle=q.c||rell;c.fill()}}}
function recorte(c,trazo,dentro){c.save();c.beginPath();trazo(c);c.clip();dentro(c);c.restore()}
function luzR(c,x,y,r,col,a=1,modo='screen'){if(a<=0)return;c.save();c.globalAlpha*=a;c.globalCompositeOperation=modo;c.fillStyle=rg(c,x,y,r,col,[.45,al2(col,.38)],[1,al2(col,0)]);c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
const al2=(col,a)=>col[0]==='#'?al(col,a):col.replace(/[\d.]+\)$/,a+')');
function sombraS(c,x,y,rx,ry,a=.35,col='#140a18'){c.save();c.translate(x,y);c.scale(1,ry/rx);c.fillStyle=rg(c,0,0,rx,al(col,a),[.55,al(col,a*.6)],[1,al(col,0)]);c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()}
// ---- textura de papel y grano
const granoT=i=>cache('gr'+i,256,256,(o,w,h)=>{const d=o.createImageData(w,h);for(let k=0;k<d.data.length;k+=4){const v=128+(rnd(k*.0137+i*31.7)-.5)*150;d.data[k]=d.data[k+1]=d.data[k+2]=v;d.data[k+3]=255}o.putImageData(d,0,0)});
const manchaT=cacheK=>cache('ma'+cacheK,W,H,(o)=>{for(const [n,a] of[[9,.55],[26,.35],[70,.22]]){const q=mk(n,Math.round(n*16/9)),x=q.getContext('2d'),d=x.createImageData(q.width,q.height);for(let k=0;k<d.data.length;k+=4){const v=rnd(k*.37+n*7.7+cacheK*91)*255;d.data[k]=d.data[k+1]=d.data[k+2]=v;d.data[k+3]=255}x.putImageData(d,0,0);o.globalAlpha=a;o.imageSmoothingQuality='high';o.drawImage(q,0,0,W,H)}});
function papel(o,a=.16,k=1){o.save();o.globalCompositeOperation='soft-light';o.globalAlpha=a*2.4;o.drawImage(manchaT(k),0,0,o.canvas.width,o.canvas.height);o.globalCompositeOperation='overlay';o.globalAlpha=a*.7;o.fillStyle=o.createPattern(granoT(k),'repeat');o.fillRect(0,0,o.canvas.width,o.canvas.height);o.restore()}
function grano(c,t,a=.075){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='overlay';c.globalAlpha=a;const f=Math.floor(t*12);c.translate(-(rnd(f)*256|0),-(rnd(f+9)*256|0));c.fillStyle=c.createPattern(granoT(f%3),'repeat');c.fillRect(0,0,W+256,H+256);c.restore()}
// ---- capas: dibuja una figura aparte para darle luz y sombra a toda la silueta
const CAP=[];function capa(i){if(!CAP[i])CAP[i]=mk(W,H);const x=CAP[i].getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);return x}
// L: {g:[x0,y0,x1,y1,luz,aLuz,sombra,aSombra], b:[dx,dy,color,a], amb:[color,a], a:alfa}
function figura(c,f,L={}){const M=c.getTransform(),x=capa(0);x.setTransform(M);f(x);x.globalCompositeOperation='source-atop';
 if(L.amb){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='multiply';const y=capa(1);y.drawImage(CAP[0],0,0);y.globalCompositeOperation='source-in';y.fillStyle=L.amb[0];y.fillRect(0,0,W,H);x.globalAlpha=L.amb[1];x.drawImage(CAP[1],0,0);x.globalAlpha=1;x.globalCompositeOperation='source-atop'}
 if(L.f){x.setTransform(1,0,0,1,0,0);x.globalAlpha=L.f[1];x.fillStyle=L.f[0];x.fillRect(0,0,W,H);x.globalAlpha=1}
 if(L.g){x.setTransform(M);const[a,b,d,e,cl1,a1,cl2,a2]=L.g;x.fillStyle=lg(x,a,b,d,e,al(cl1,a1),[.5,al(cl1,0)],[.5,al(cl2,0)],[1,al(cl2,a2)]);x.fillRect(-3000,-3000,7000,7000)}
 c.save();c.setTransform(1,0,0,1,0,0);if(L.a!==undefined)c.globalAlpha*=L.a;c.drawImage(CAP[0],0,0);
 if(L.b){const y=capa(1);y.drawImage(CAP[0],0,0);y.globalCompositeOperation='source-in';y.fillStyle=L.b[2];y.fillRect(0,0,W,H);y.globalCompositeOperation='destination-out';y.drawImage(CAP[0],-L.b[0],-L.b[1]);{const bx=Math.abs(L.b[0])+1,by=Math.abs(L.b[1])+1;y.globalCompositeOperation='source-over';y.clearRect(L.b[0]>0?W-bx:0,0,bx,H);y.clearRect(0,L.b[1]>0?H-by:0,W,by)}c.globalCompositeOperation='screen';c.globalAlpha*=L.b[3];c.drawImage(CAP[1],0,0)}
 c.restore()}
