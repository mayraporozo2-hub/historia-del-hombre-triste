// Personajes nuevos: T Tomás (relojero), M Clara (su esposa), L Lucía (su hija), C Clara (la niña)
// pa párpado de arriba, pb de abajo, inc ojo caído hacia afuera, ci/ce ceja por dentro y por fuera (+ baja), bo boca (+ sonrisa), bw ancho, ir pupila
const ANIMO={
 neutro:{pa:.14,pb:.04,inc:.06,ci:0,ce:0,bo:.06,bw:1,ir:1},
 cansado:{pa:.4,pb:.1,inc:.26,ci:-5,ce:8,bo:-.22,bw:.9,ir:1},
 triste:{pa:.27,pb:.1,inc:.34,ci:-15,ce:9,bo:-.55,bw:.9,ir:1.04},
 llora:{pa:.36,pb:.34,inc:.38,ci:-22,ce:11,bo:-.95,bw:1.08,ir:1},
 culpa:{pa:.52,pb:.06,inc:.32,ci:-12,ce:9,bo:-.45,bw:.8,ir:1},
 tierno:{pa:.2,pb:.24,inc:.14,ci:-9,ce:1,bo:.6,bw:1,ir:1.08},
 alegre:{pa:.04,pb:.34,inc:.04,ci:-10,ce:-8,bo:1.05,bw:1.24,ir:1.1},
 sorpresa:{pa:-.1,pb:-.04,inc:0,ci:-24,ce:-20,bo:-.1,bw:.66,ir:.74},
 enojo:{pa:.2,pb:.2,inc:-.26,ci:13,ce:-7,bo:-.8,bw:1.1,ir:.92},
 dolor:{pa:.24,pb:.26,inc:.12,ci:3,ce:0,bo:-.95,bw:1.15,ir:.96},
 atento:{pa:.02,pb:.02,inc:.05,ci:-9,ce:-6,bo:.12,bw:.9,ir:1.04},
 duerme:{pa:1,pb:.02,inc:.1,ci:-5,ce:4,bo:.2,bw:.85,ir:1}};
const animo=(keys,t,d=.22)=>{let m={...ANIMO[keys[0][1]]};for(let i=1;i<keys.length;i++){const q=es((t-keys[i][0])/(keys[i][2]||d));if(q<=0)break;const n=ANIMO[keys[i][1]];for(const a in m)m[a]=mix(m[a],n[a],q)}return m};
const G={
 T:{hw:104,top:150,men:158,jw:80,ch:40,piel:'#d19a72',som:'#a8694c',lin:'#5e3227',rub:'#c4674f',R:108,ojo:[25,22],oy:-10,ox:.42,ir:14,iris:'#3d2618',pest:7,ceja:['#d9d6d1',15],lab:'#a35f4b',boy:112,bw:30,br:[150,150],bg:58,mg:1},
 L:{hw:97,top:142,men:146,jw:64,ch:26,piel:'#cf9268',som:'#a5644a',lin:'#54291f',rub:'#cf6650',R:101,ojo:[27,24],oy:-4,ox:.43,ir:16,iris:'#452a1a',pest:8,las:1,ceja:['#33222a',10],lab:'#b04f48',boy:92,bw:28,br:[136,138],bg:50,mg:.88},
 M:{hw:98,top:140,men:138,jw:72,ch:34,piel:'#dba680',som:'#b0745a',lin:'#6a3a31',rub:'#dd7766',R:102,ojo:[26,23],oy:-4,ox:.42,ir:16,iris:'#5b3b22',pest:7,las:1,ceja:['#6d5049',9],lab:'#c0605a',boy:86,bw:29,br:[134,136],bg:50,mg:.86,pecas:1},
 C:{hw:103,top:112,men:110,jw:84,ch:44,piel:'#d8a07a',som:'#b06f54',lin:'#63342a',rub:'#e06f5c',R:106,ojo:[27,30],oy:6,ox:.44,ir:20,iris:'#4a2d1b',pest:7,las:1,ceja:['#523229',9],lab:'#b9564d',boy:66,bw:23,br:[92,92],bg:42,mg:.66,pecas:1}};

function trazaCabeza(c,P,A,pit=0){const s=Math.sin(A),a=Math.abs(s),h=P.hw,cx=h*.66*s,T=P.top,C=P.men+pit*4,atr=-s*h*.10;
 const der=s>=0?1:0,izq=1-der,e=h*.07*a; // lado hacia donde mira y lado de la nuca
 curva(c,[[atr,-T],[h*.66+atr,-T*.80],[h*(.985)+atr*(izq?1.5:.3)+izq*e,-T*.30],[h*.985+(izq?e:h*.05*a),26],[Math.min(h*1.0,P.jw+cx*.62)-(izq?a*8:0),P.men*.62],[cx+P.ch,C-9],[cx,C],[cx-P.ch,C-9],[Math.max(-h*1.0,-P.jw+cx*.62)+(der?a*8:0),P.men*.62],[-h*.985-(der?e:h*.05*a),26],[-h*.985+atr*(der?1.5:.3)-der*e,-T*.30],[-h*.66+atr,-T*.80]],true,1.02)}

function ojoN(c,P,x,y,w,sd,o){const m=o.m,rx=P.ojo[0]*w,ry=P.ojo[1],ce=cl(m.pa+(1-m.pa)*(o.bl||0),-.15,1),yU=mix(-ry,ry*.72,ce),yL=ry*(1-cl(m.pb,-.1,1)*.75),i=m.inc*ry*.62*sd,yi=ry*.1;
 if(rx<3)return;c.save();c.translate(x,y);const A=[-rx,yi-(sd>0?-i*.4:i)*1],B=[rx,yi+(sd>0?i:-i*.4)];A[1]=yi+(sd<0?m.inc*ry*.62:-m.inc*ry*.25);B[1]=yi+(sd>0?m.inc*ry*.62:-m.inc*ry*.25);
 const cu=(8*yU-A[1]-B[1])/6,cd=(8*yL-A[1]-B[1])/6,sesgo=-m.inc*rx*.22*sd;
 const arr=q=>q.bezierCurveTo(-rx*.78+sesgo,cu,rx*.78+sesgo,cu,B[0],B[1]),aba=q=>q.bezierCurveTo(rx*.72,cd,-rx*.72,cd,A[0],A[1]);
 if(ce<.9){c.beginPath();c.moveTo(A[0],A[1]);arr(c);aba(c);c.closePath();c.fillStyle='#fdf6ec';c.fill();c.save();c.clip();
  const ix=(o.lx||0)*rx*.4,iy=(o.ly||0)*ry*.36+ry*.05,r=P.ir*Math.min(1,.35+w*.65);
  ov(c,ix,iy,r,P.ir*1.04);c.fillStyle=lg(c,0,iy-P.ir,0,iy+P.ir,mz(P.iris,'#000000',.45),mz(P.iris,'#c98a52',.35));c.fill();ov(c,ix,iy,r*.55*m.ir,P.ir*.57*m.ir);c.fillStyle='#120a0c';c.fill();
  c.fillStyle='rgba(60,25,35,.30)';c.beginPath();c.moveTo(A[0]-4,A[1]-20);c.lineTo(A[0],A[1]);c.bezierCurveTo(-rx*.78+sesgo,cu+9,rx*.78+sesgo,cu+9,B[0],B[1]);c.lineTo(B[0]+4,B[1]-20);c.lineTo(0,-ry*2);c.fill();
  c.fillStyle='#fff';ov(c,ix-r*.34,iy-P.ir*.42,r*.27,P.ir*.3);c.fill();c.globalAlpha=.75;ov(c,ix+r*.4,iy+P.ir*.4,r*.14,P.ir*.15);c.fill();c.globalAlpha=1;
  if(o.agua){c.fillStyle=`rgba(214,238,255,${.8*o.agua})`;c.beginPath();c.moveTo(-rx,yL-5*o.agua-2);c.quadraticCurveTo(0,yL-3-8*o.agua+Math.sin((o.t||0)*9)*1.2,rx,yL-5*o.agua-2);c.lineTo(rx,ry*2);c.lineTo(-rx,ry*2);c.fill();c.fillStyle=`rgba(255,255,255,${.9*o.agua})`;ov(c,rx*.35,yL-5*o.agua,4,2.4);c.fill()}
  c.restore()}
 c.lineCap='round';c.lineJoin='round';
 if(ce<.9){c.beginPath();c.moveTo(B[0],B[1]);aba(c);c.strokeStyle=al(P.lin,.62);c.lineWidth=3.6;c.stroke()}
 c.beginPath();c.moveTo(A[0],A[1]);arr(c);c.strokeStyle=mz(P.lin,'#150a10',.45);c.lineWidth=P.pest;c.stroke();
 if(P.las){c.lineWidth=P.pest*.62;const X=sd>0?B:A;for(let k=0;k<2;k++){c.beginPath();c.moveTo(X[0]-sd*k*7,X[1]-k*(ce>.7?-3:6));c.lineTo(X[0]+sd*(11-k*4),X[1]-8-k*5+(ce>.7?15:0));c.stroke()}}
 if(ce<.75){c.beginPath();c.moveTo(A[0]+3,A[1]-11);c.bezierCurveTo(-rx*.7+sesgo,cu-9,rx*.7+sesgo,cu-9,B[0]-3,B[1]-11);c.strokeStyle=al(P.lin,.42);c.lineWidth=3.2;c.stroke()}
 c.restore()}

function cejaN(c,P,x,y,w,sd,m,k,colC){const an=P.ojo[0]*1.32*w,g=P.ceja[1],yi=y+m.ci,ye=y+m.ce,xi=x-sd*an*.86,xe=x+sd*an*1.04,ym=Math.min(yi,ye)-9;
 const p=[[xi,yi-g*.42],[x-sd*an*.1,ym-g*.42],[xe,ye],[x-sd*an*.06,ym+g*.6],[xi-sd*2,yi+g*.55]];
 if(k==='T'){const q=[];for(let j=0;j<=5;j++){const u=j/5,X=mix(xi,xe,u),Y=mix(yi,ye,u)-Math.sin(u*Math.PI)*10-g*(.62-.2*u);q.push([X,Y+(j%2?3:-3)])}for(let j=5;j>=0;j--){const u=j/5;q.push([mix(xi,xe,u),mix(yi,ye,u)-Math.sin(u*Math.PI)*8+g*(.5-.25*u)])}forma(c,q,colC||P.ceja[0],mz(colC||P.ceja[0],'#4a3a44',.62),4,.8)}
 else forma(c,p,P.ceja[0],null,0,.9)}

function bocaN(c,P,x,y,w,o,k){const m=o.m,[ab,an,re]=o.v||[0,.3,0],W0=P.bw*m.bw*(1+.22*an-.42*re)*w,b=m.bo;c.save();c.translate(x,y);
 const ci=-b*9,cm=b*8; // comisuras y centro
 if(ab<.08){if(k==='T'){c.beginPath();c.moveTo(-W0*.55,ci*.5+5);c.quadraticCurveTo(0,cm+9,W0*.55,ci*.5+5);c.strokeStyle=al(P.lin,.85);c.lineWidth=5;c.lineCap='round';c.stroke();c.beginPath();c.moveTo(-W0*.24,22);c.quadraticCurveTo(0,26,W0*.24,22);c.strokeStyle=al(P.lin,.35);c.lineWidth=4;c.stroke();c.restore();return}
  c.beginPath();c.moveTo(-W0,ci);c.bezierCurveTo(-W0*.5,cm*1.2,W0*.5,cm*1.2,W0,ci);c.strokeStyle=mz(P.lin,P.lab,.25);c.lineWidth=5.6;c.lineCap='round';c.stroke();
  if(b>.45){c.lineWidth=4;for(const q of[-1,1]){c.beginPath();c.arc(q*W0*1.04,ci,6,q>0?-1.2:1.9,q>0?1.2:4.3);c.stroke()}}
  if(P.las&&P!==G.C){c.beginPath();c.moveTo(-W0*.42,cm+11);c.quadraticCurveTo(0,cm+15,W0*.42,cm+11);c.strokeStyle=al(P.lab,.6);c.lineWidth=5;c.stroke()}
  c.restore();return}
 const h=7+46*ab*(P===G.C?.92:1),sup=-4-5*re-ab*7;
 const tz=()=>{c.beginPath();c.moveTo(-W0,ci*.8);c.bezierCurveTo(-W0*.55,sup+cm*.25,W0*.55,sup+cm*.25,W0,ci*.8);c.bezierCurveTo(W0*.92,h*.95,W0*.42,h+cm*.4,0,h+cm*.4);c.bezierCurveTo(-W0*.42,h+cm*.4,-W0*.92,h*.95,-W0,ci*.8);c.closePath()};
 tz();c.fillStyle='#4d1a22';c.fill();c.save();c.clip();ov(c,0,h+cm*.4+3,W0*.6,h*.42);c.fillStyle='#cf6666';c.fill();
 if(k!=='T'){c.fillStyle='#fffaf0';rr(c,-W0*.74,sup-12,W0*1.48,15+Math.min(8,h*.18),6);c.fill();if(P===G.C){c.fillStyle='#4d1a22';rr(c,3,sup-2,9,24,3);c.fill()}}c.restore();
 tz();c.strokeStyle=mz(P.lin,P.lab,.2);c.lineWidth=5;c.lineJoin='round';c.stroke();c.restore()}

function lagr(c,x,y,p,s=1){ // lágrima que baja; p 0..1
 if(p<=0||p>=1)return;const a=p<.12?p/.12:p>.86?(1-p)/.14:1,Y=y+Math.pow(p,1.5)*120*s;c.save();c.globalAlpha*=a;c.strokeStyle='rgba(214,240,255,.5)';c.lineWidth=5*s;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+(x>0?3:-3),Y);c.stroke();
 c.beginPath();c.moveTo(x+(x>0?3:-3),Y-15*s);c.quadraticCurveTo(x+13*s,Y+6*s,x+(x>0?3:-3),Y+12*s);c.quadraticCurveTo(x-13*s,Y+6*s,x+(x>0?3:-3),Y-15*s);c.fillStyle='#d9f1ff';c.fill();c.strokeStyle='rgba(84,130,170,.8)';c.lineWidth=3;c.stroke();c.fillStyle='#fff';ov(c,x-1,Y+2*s,2.6*s,4*s);c.fill();c.restore()}

const RZ={T:'#c9c4c0',L:'#2f2027',M:'#6b4a42',C:'#4b2c25'};
function cabezaAtras(c,k,o){const P=G[k],A=cl(o.yaw||0,-1,1)*.60,s=Math.sin(A),co=Math.cos(A),near=s>=0?-1:1,gir=Math.abs(s)>.16,pe=o.pelo||RZ[k],pl=mz(pe,'#1a0f16',.55),ph=mz(pe,'#ffffff',.22),vt=Math.sin((o.t||0)*1.7)*3;
 if(k==='L'){const d=-s*24;masa(c,[{p:[[d-2,-166],[66+d,-156],[106+d,-104],[116+d,-24],[112+d,60],[128+d+vt,130],[116+d,186],[138+d+vt,238],[104+d,262],[84+d,244],[52+d,270],[0+d,250],[-46+d,272],[-82+d,246],[-108+d,264],[-140+d+vt,236],[-116+d,184],[-130+d+vt,128],[-112+d,60],[-116+d,-24],[-106+d,-104],[-68+d,-156]]}],pe,pl,6);for(const sd of[-1,1]){linea(c,[[sd*104+d,20],[sd*112+d+vt*.6,118],[sd*98+d,180],[sd*114+d+vt*.6,228]],ph,4);linea(c,[[sd*88+d,120],[sd*82+d,186],[sd*90+d,232]],mz(pe,'#ffffff',.12),4)}}
 if(k==='M'){const d=-s*18;if(o.suelto)masa(c,[{p:[[d,-156],[74+d,-146],[116+d,-84],[126+d,10],[150+d,96],[136+d,170],[70+d,190],[-70+d,190],[-138+d,170],[-150+d,96],[-126+d,10],[-116+d,-84],[-74+d,-146]]}],pe,pl,6);
  else{masa(c,[{p:[[d,-162],[62+d,-156],[106+d,-116],[124+d,-52],[118+d,-6],[134+d,44],[122+d,92],[88+d,112],[60+d,96],[-60+d,96],[-88+d,112],[-122+d,92],[-134+d,44],[-118+d,-6],[-124+d,-52],[-106+d,-116],[-62+d,-156]]}],pe,pl,6);for(const sd of[-1,1]){linea(c,[[sd*112+d,-30],[sd*106+d,8],[sd*122+d,50],[sd*104+d,92]],ph,4)}}}
 if(k==='C'){const d=-s*24;if(o.capucha!==0)masa(c,[{p:[[d-128,172],[d-152,40],[d-130,-88],[d-66,-152],[d,-166],[d+66,-152],[d+130,-88],[d+152,40],[d+128,172],[d,196]]}],'#d99a22','#7a4a12',6);
  for(const sd of[-1,1]){if(gir&&sd!==near&&Math.abs(s)>.4)continue;const x=sd*(P.hw+12)*(gir&&sd===near?.94:1)+d*.4,w=Math.sin((o.t||0)*2.6+sd)*5;masa(c,[{p:[[x-sd*10,34],[x+sd*24,44],[x+sd*(40+w),92],[x+sd*(30+w),146],[x+sd*(12+w),158],[x-sd*6,112]]}],pe,pl,5);linea(c,[[x+sd*14,62],[x+sd*(24+w),100],[x+sd*(18+w),138]],ph,3.6);ova(c,x+sd*4,40,17,13,'#d9778a',undefined,5)}}}
function cabeza(c,k,o){const P=G[k],A=cl(o.yaw||0,-1,1)*.60,s=Math.sin(A),co=Math.cos(A),R=P.R,pit=o.pit||0,m=o.m,py=pit*20,near=s>=0?-1:1,gir=Math.abs(s)>.16;
 const gx=x=>x+R*s*(1-Math.min(1,Math.abs(x)/R)**2),X=th=>R*(1-.10*Math.abs(s))*Math.sin(th+A),Wf=th=>Math.max(.02,Math.cos(th+A))/Math.cos(th),pg=(l,dy=1)=>l.map(q=>[gx(q[0]),q[1]+py*dy,q[2]]);
 const pe=o.pelo||RZ[k],pl=mz(pe,'#1a0f16',.55),ph=mz(pe,'#ffffff',.22);
 // ---- detrás de la cabeza
 if(k==='T'){const b=sd=>{const x=sd*(P.hw+3)*(gir?(sd===near?co:.86):1);masa(c,[{o:[x+sd*4,-44,30,36]},{o:[x+sd*15,-8,31,37]},{o:[x+sd*10,30,27,33]},{o:[x-sd*12,-70,22,22]}],pe,pl,5);linea(c,[[x+sd*24,-28],[x+sd*32,-6],[x+sd*24,16]],pl,3.4);linea(c,[[x+sd*8,-52],[x+sd*18,-38]],ph,4)};o._b=b;b(-near);if(!gir)b(near)}
 const orej=sd=>{const x=sd*P.hw*(gir&&sd===near?co*.94:1.0),r=k==='T'?[23,33]:k==='C'?[19,25]:[17,25],y=(k==='C'?20:12)+py*.4;ova(c,x+sd*6*(gir?.2:1),y,r[0],r[1],P.piel,P.lin,5);c.beginPath();c.arc(x+sd*8*(gir?.2:1),y+1,r[1]*.48,sd>0?-1.5:1.6,sd>0?1.5:4.7);c.strokeStyle=al(P.lin,.6);c.lineWidth=4;c.stroke()};
 if(k!=='L'&&k!=='M'||0){if(!gir)orej(near);if(!gir)orej(-near)}
 // ---- cara
 c.beginPath();trazaCabeza(c,P,A,pit);c.fillStyle=P.piel;c.fill();c.save();c.clip();
 c.fillStyle=al(P.som,.42);c.beginPath();c.rect(-400,-400,800,800);c.ellipse(gx(0)*.7-10*near*-1+(o.luzx||-1)*-14*-1,-16,P.hw*1.02,P.men*1.13,0,0,TAU,true);c.fill('evenodd');
 for(const sd of[-1,1]){const x=X(sd*.62),w=Wf(sd*.62);if(w>.15){c.save();c.translate(x,(k==='C'?48:44)+py);c.scale(w,.72);c.fillStyle=rg(c,0,0,42,al(P.rub,k==='C'?.62:k==='T'?.36:.46),al(P.rub,0));c.fillRect(-44,-44,88,88);c.restore()}}
 if(k==='T'){c.fillStyle='rgba(120,112,120,.20)';c.beginPath();c.moveTo(-160,52);c.quadraticCurveTo(gx(-50),66,gx(0),70);c.quadraticCurveTo(gx(50),66,160,52);c.lineTo(160,260);c.lineTo(-160,260);c.fill();for(const[a,b,r]of[[-44,-112,6],[-26,-124,4],[56,-104,5]]){ov(c,gx(a),b+py*.5,r,r*.8);c.fillStyle=al(P.som,.35);c.fill()}}
 if(k!=='T'){c.fillStyle='rgba(70,25,35,.20)';ov(c,gx(0)*.6,-P.top*.92+py*.4,P.hw*1.25,P.top*.52);c.fill()}
 c.restore();c.beginPath();trazaCabeza(c,P,A,pit);c.strokeStyle=P.lin;c.lineWidth=6;c.lineJoin='round';c.stroke();
 if(P.pecas&&!o.sinpecas)for(const[a,b]of[[-52,34],[-40,42],[-62,44],[-48,52],[52,34],[40,42],[62,44],[48,52],[-10,30],[10,31]]){const x=gx(a);if(Math.abs(x)<P.hw*.93){ov(c,x,b+py+(k==='C'?6:0),3.1,2.6);c.fillStyle=al(P.som,.8);c.fill()}}
 // ---- facciones
 const th=P.ox,ey=P.oy+py;for(const sd of(s>=0?[1,-1]:[-1,1])){const w=Wf(sd*th);if(w<.12)continue;ojoN(c,P,X(sd*th),ey,w,sd,{...o,t:o.t});if(k==='T'){const x=X(sd*th);linea(c,[[x-20*w,ey+31],[x,ey+38],[x+20*w,ey+30]],al(P.lin,.36),3.6);linea(c,[[x-12*w,ey+42],[x+4,ey+46],[x+16*w,ey+41]],al(P.lin,.22),3.2)}}
 const nx=(R+(k==='T'?24:13))*s,ny=(k==='C'?40:k==='T'?44:46)+py*1.15;
 if(k==='T'){c.beginPath();c.moveTo(X(-.13)+s*8,ey+2);c.quadraticCurveTo(nx-12+s*6,ny-26,nx-23,ny-2);c.bezierCurveTo(nx-31,ny+23,nx-10,ny+27,nx,ny+24);c.bezierCurveTo(nx+10,ny+27,nx+31,ny+23,nx+24,ny-3);c.bezierCurveTo(nx+18,ny-19,nx+8,ny-20,nx+2,ny-20);c.fillStyle=mz(P.piel,P.rub,.30);c.fill();c.strokeStyle=al(P.lin,.9);c.lineWidth=5;c.lineCap='round';c.stroke();c.fillStyle='rgba(255,236,214,.5)';ov(c,nx-6,ny-6,8,5,-.4);c.fill()}
 else if(k==='C'){c.beginPath();c.moveTo(nx-10,ny-2);c.quadraticCurveTo(nx-9,ny+10,nx,ny+10);c.quadraticCurveTo(nx+9,ny+10,nx+10,ny-2);c.strokeStyle=al(P.lin,.85);c.lineWidth=4.6;c.lineCap='round';c.stroke();c.fillStyle=al(P.rub,.35);ov(c,nx,ny+2,12,8);c.fill()}
 else{const g=k==='L'?15:12;c.beginPath();c.moveTo(nx-g*.2+s*2,ny-24);c.quadraticCurveTo(nx-g*.7,ny-8,nx-g,ny+2);c.quadraticCurveTo(nx-g*.9,ny+14,nx-g*.1,ny+13);c.quadraticCurveTo(nx+g*.9,ny+14,nx+g,ny+3);c.strokeStyle=al(P.lin,.85);c.lineWidth=4.6;c.lineCap='round';c.stroke();c.fillStyle=al(P.rub,.25);ov(c,nx,ny+3,g*1.1,9);c.fill()}
 const bx=R*.90*s,by=P.boy+py*1.1;bocaN(c,P,bx,by,Math.max(.6,co),o,k);
 if(k==='T'){const ab=(o.v||[0])[0],f=co,u=-ab*5,B=(x,y)=>[bx+x*f+s*4,y+py*1.1+(Math.abs(x)>40?ab*4-m.bo*5:u)];const bl=[[0,66],[-20,61],[-46,70],[-68,92],[-77,112],[-60,108],[-36,100],[-14,99],[0,94],[14,99],[36,100],[60,108],[77,112],[68,92],[46,70],[20,61]].map(q=>B(...q));{const bg=o.big||'#d8d4cf',b2=mz(bg,'#4a3a44',o.big?.5:.34);forma(c,bl,bg,o.big?mz(bg,'#120a10',.6):'#7a6e74',5,.95);for(const q of[-1,1]){linea(c,[B(q*10,74),B(q*32,82),B(q*56,100)],b2,3.4);linea(c,[B(q*14,86),B(q*34,92)],b2,3)}}ova(c,nx,ny+2,0,0,P.piel,null,0)}
 for(const sd of[-1,1]){const w=Wf(sd*th);if(w>.12)cejaN(c,P,X(sd*th*1.02),ey-P.ojo[1]-(k==='T'?23:k==='C'?20:21),Math.min(1.05,w),sd,m,k,o.big)}
 if(k==='T'&&o.lentes!==0){const ly=ey+(o.lentes===2?-86:2);c.lineCap='round';for(const sd of[-1,1]){const w=Wf(sd*th);if(w<.12)continue;const x=X(sd*th);ov(c,x,ly,37*w,35);c.fillStyle='rgba(225,240,255,.10)';c.fill();c.strokeStyle='#5b3c1a';c.lineWidth=8.5;c.stroke();c.strokeStyle='#d8a84e';c.lineWidth=4;c.stroke();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3.4;c.beginPath();c.arc(x,ly,29*w,3.5,4.3);c.stroke();
   if(sd===near||!gir){const xe=sd*P.hw*(gir?co*.92:.99);for(const[a,b]of[['#5b3c1a',8],['#d8a84e',3.6]]){c.beginPath();c.moveTo(x+sd*37*w,ly-4);c.lineTo(xe,ly-2+(o.lentes===2?40:0));c.strokeStyle=a;c.lineWidth=b;c.stroke()}}}
  const x0=X(-th)+37*Wf(-th),x1=X(th)-37*Wf(th);if(x1>x0-6)for(const[a,b]of[['#5b3c1a',8],['#d8a84e',3.6]]){c.beginPath();c.moveTo(x0,ly-4);c.quadraticCurveTo((x0+x1)/2+s*8,ly-15,x1,ly-4);c.strokeStyle=a;c.lineWidth=b;c.stroke()}}
 // ---- pelo de adelante y orejas del lado que se ve
 if(k==='T'){if(gir){o._b(near);orej(near)}const d=-s*10;for(const q of[[[-30+d,-146],[-12+d,-176],[22+d,-172]],[[-6+d,-150],[14+d,-172],[42+d,-160]],[[-48+d,-138],[-44+d,-164],[-20+d,-176]]])linea(c,q,mz(pe,'#6b6068',.4),4.5);c.save();c.globalAlpha=.4;ova(c,-26+s*-20,-112,26,13,'#ffe9d2',null,0,-.35);c.restore()}
 if(k==='C'&&gir)orej(near);
 if(k==='L'){forma(c,[...pg([[26,-146],[-24,-162],[-74,-140],[-104,-88]],.2),[-111-s*8,-14],[-113-s*8,56],[-104-s*4,104],[-96,70],[-100,30],...pg([[-90,-10],[-80,-52],[-48,-80],[-6,-94],[20,-112]],.5)],pe,pl,5);forma(c,[...pg([[22,-146],[64,-152],[98,-112]],.2),[111-s*8,-50],[115-s*8,20],[108-s*4,98],[98,62],[101,24],...pg([[92,-14],[80,-54],[52,-88],[24,-110]],.5)],pe,pl,5);linea(c,pg([[8,-136],[-42,-128],[-82,-78]],.3),ph,4.5);linea(c,pg([[-10,-112],[-56,-96],[-86,-40]],.3),mz(pe,'#ffffff',.13),4);linea(c,pg([[36,-134],[72,-114],[94,-60]],.3),ph,4.5);if(o.moja)for(const q of[[[10,-108],[0,-82],[8,-56]],[[-34,-90],[-46,-62],[-42,-32]],[[58,-84],[70,-58],[64,-34]]])linea(c,pg(q,.6),pe,6.5);for(const sd of[-1,1])if(!gir||sd===near)ova(c,sd*P.hw*.99*(gir?.97:1),56,6,6,'#f3dcae',undefined,3.5)}
 if(k==='M'){forma(c,[...pg([[34,-142],[-14,-158],[-66,-142],[-102,-98]],.2),[-117-s*6,-36],[-110-s*6,8],[-120-s*6,52],[-101,40],[-96,6],...pg([[-88,-34],[-58,-66],[-10,-80],[30,-104]],.45)],pe,pl,5);forma(c,[...pg([[30,-142],[72,-140],[104,-96]],.2),[118-s*6,-34],[111-s*6,8],[121-s*6,52],[102,40],[97,4],...pg([[90,-38],[66,-78],[32,-108]],.45)],pe,pl,5);linea(c,pg([[20,-132],[-30,-124],[-78,-82]],.3),ph,4.5);linea(c,pg([[8,-108],[-44,-90],[-88,-46]],.3),mz(pe,'#ffffff',.14),4);linea(c,pg([[46,-128],[80,-100],[100,-46]],.3),ph,4.5);if(o.cana!==0)linea(c,pg([[28,-128],[-16,-112],[-62,-74],[-84,-44]],.3),'#cfc4bf',7);for(const sd of[-1,1])if(!gir||sd===near)ova(c,sd*P.hw*.98,58,7,7,'#f6ead2',undefined,3.5)}
 if(k==='C'){forma(c,[...pg([[0,-124],[-56,-116],[-96,-68]],.2),[-108,-6],[-104,38],[-95,4],...pg([[-84,-26],[-62,-50],[-54,-24],[-34,-56],[-20,-26],[2,-58],[20,-26],[38,-56],[58,-26],[70,-50],[88,-24]],.6),[97,6],[105,38],[108,-6],...pg([[96,-68],[56,-116]],.2)],pe,pl,5,.9);linea(c,pg([[-50,-98],[-70,-70],[-74,-44]],.4),ph,4);linea(c,pg([[-6,-106],[-10,-80],[-14,-54]],.4),ph,4);linea(c,pg([[44,-100],[56,-74],[52,-52]],.4),ph,4);
  if(o.capucha===2){const d=-s*14;c.beginPath();curva(c,[[d-146,96],[d-152,0],[d-126,-94],[d-66,-150],[d,-164],[d+66,-150],[d+126,-94],[d+152,0],[d+146,96],[d+116,84],[d+120,0],[d+98,-72],[d+52,-116],[d,-126],[d-52,-116],[d-98,-72],[d-120,0],[d-116,84]]);pinta(c,'#f6bd3b','#7a4a12',6);linea(c,[[d-134,20],[d-108,-84],[d-40,-142]],'#ffdc7d',5)}}
 // ---- lágrimas
 if(o.lag)for(const[sd,p0,ds]of o.lag){const w=Wf(sd*th);if(w>.2)lagr(c,X(sd*(th+.06)),ey+P.ojo[1]-2,p0,ds||1)}}
