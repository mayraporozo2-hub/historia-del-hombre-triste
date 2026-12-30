// Cuerpos, brazos y manos de los personajes nuevos. Origen: centro de la cabeza
const CU={
 T:{ho:[134,268],cu:[36,140,214],tela:'#6f7d55',tela2:'#4f5c40',puno:'#f1e6d0',pier:'#565266',pier2:'#403c50',zap:'#4a2f26',cad:640,pie:1040,sep:62,wp:84},
 L:{ho:[112,240],cu:[29,130,196],tela:'#a94a3f',tela2:'#7f322f',puno:'#a94a3f',pier:'#3f4a68',pier2:'#2d3550',zap:'#5a3527',cad:690,pie:960,sep:46,wp:64},
 M:{ho:[106,232],cu:[29,124,190],tela:'#d98a93',tela2:'#b4636f',puno:'#f4e7da',pier:'#e3bb9d',pier2:'#c0896e',zap:'#7a3f45',cad:730,pie:950,sep:42,wp:46},
 C:{ho:[80,178],cu:[25,96,146],tela:'#f6bd3b',tela2:'#d1902a',puno:'#ffd977',pier:'#5d6f94',pier2:'#435377',zap:'#d9778a',cad:424,pie:560,sep:44,wp:50}};
const DED={ // dedos [x0,y0,cx,cy,x1,y1,ancho], pulgar arriba (y negativo)
 rel:{p:[21,0,27,23],f:[[30,17,50,24,60,32,12],[35,8,60,13,72,23,14],[37,-4,64,-1,78,9,15],[35,-15,60,-15,72,-5,15]],u:[12,-15,28,-36,47,-33,15]},
 plana:{p:[21,0,27,23],f:[[32,17,56,22,76,24,12],[37,7,66,10,92,12,14],[38,-5,68,-5,96,-4,15],[35,-16,62,-20,86,-20,14]],u:[12,-16,24,-40,46,-46,15]},
 puno:{p:[25,0,31,28],f:[[34,19,50,18,42,10,14],[38,9,56,8,47,0,15],[39,-3,58,-4,49,-10,16],[36,-15,54,-17,46,-22,15]],u:[14,-20,34,-34,52,-20,15]},
 agarra:{p:[22,0,28,25],f:[[32,17,52,17,52,5,14],[36,7,60,7,58,-6,15],[37,-5,62,-6,59,-18,15],[34,-16,58,-19,54,-29,14]],u:[12,-16,22,-38,42,-38,15]},
 pinza:{p:[21,2,26,23],f:[[28,20,44,29,37,35,12],[34,12,54,19,47,27,13],[36,2,60,7,54,17,14],[36,-12,64,-21,80,-14,14]],u:[13,-13,38,-40,75,-22,14]},
 abre:{p:[21,0,28,25],f:[[30,18,52,34,66,46,12],[36,9,66,18,88,24,14],[38,-4,70,-5,96,-6,15],[35,-16,62,-28,84,-36,14]],u:[10,-17,16,-44,34,-60,15]}};
function mano(c,P,x,y,an,tipo='rel',lado=1,esc=1,obj){const D=DED[tipo],pi=P.piel,li=P.lin;c.save();c.translate(x,y);c.rotate(an);c.scale(esc,esc*lado);c.lineCap='round';c.lineJoin='round';
 const seg=(q,w,col)=>{c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const o=D.p;ov(c,...o);c.strokeStyle=li;c.lineWidth=11;c.stroke();if(tipo!=='agarra')seg(D.u,D.u[6]+11,li);for(const q of D.f)seg(q,q[6]+11,li);
 ov(c,...o);c.fillStyle=pi;c.fill();if(obj)obj(c);
 for(const q of D.f){seg(q,q[6]+(obj?11:7),obj?li:mz(pi,li,.62));seg(q,q[6],pi)}
 ov(c,o[0]-3,o[1],o[2]-4,o[3]-3);c.fillStyle=pi;if(!obj)c.fill();if(tipo==='agarra')seg(D.u,D.u[6]+10,li);else seg(D.u,D.u[6]+6,mz(pi,li,.62));seg(D.u,D.u[6],pi);
 if(!obj){ov(c,o[0]-4,o[1]-6,o[2]-12,o[3]-12);c.fillStyle=pi;c.fill()}c.restore()}
// q:{sd,x,y,tipo,ang,dob,lado,obj}
function brazo(c,k,q,o={}){const P=G[k],B=CU[k],sd=q.sd,tela=o.tela||B.tela,x0=sd*(B.ho[0]-18)*(1-.12*Math.abs(o.by||0))+(o.by||0)*7,y0=B.ho[1]+22+(q.hy||0),l=P.br,mg=P.mg;
 let dx=q.x-x0,dy=q.y-y0,d=Math.max(20,Math.hypot(dx,dy)),mL=(l[0]+l[1])*.99,e=d>mL?d/mL:1,L1=l[0]*e,L2=l[1]*e;
 const a=Math.atan2(dy,dx),b=Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),pt=g=>[x0+Math.cos(a+b*g)*L1,y0+Math.sin(a+b*g)*L1],pun=g=>{const z=pt(g);return z[1]+sd*(z[0]-x0)*.55},ga=cl((pun(1)-pun(-1))/16,-1,1),f=q.dob!==undefined?q.dob:ga*(1.5-.5*ga*ga),LE=mix(d*L1/(L1+L2),L1,Math.abs(f)),ex=q.codo?q.codo[0]:x0+Math.cos(a+b*f)*LE,ey=q.codo?q.codo[1]:y0+Math.sin(a+b*f)*LE,ab=Math.atan2(ey-y0,ex-x0);
 const af=Math.atan2(q.y-ey,q.x-ex),wx=q.x-Math.cos(af)*12*mg,wy=q.y-Math.sin(af)*12*mg,mxx=(x0+wx)/2,myy=(y0+wy)/2,cx=ex+(ex-mxx)*.5,cy=ey+(ey-myy)*.5,w=P.bg;
 const an=af+(q.ang||0);let lado=q.lado;if(!lado){const v=[Math.sin(an),-Math.cos(an)];lado=(v[0]*-sd*.65+v[1]*-.75)>0?1:-1}
 const tz=(ddx,ddy,an2,col)=>{c.beginPath();c.moveTo(x0+ddx,y0+ddy);c.quadraticCurveTo(cx+ddx,cy+ddy,wx+ddx*.6,wy+ddy*.6);c.strokeStyle=col;c.lineWidth=an2;c.lineCap='round';c.stroke()};
 const t2=mz(tela,'#2a1626',.26);tz(0,0,w+12,tin(tela));tz(0,0,w,t2);tz(-w*.07,-w*.08,w*.80,tela);
 const nx=-Math.sin(ab),ny=Math.cos(ab);if(b>.35)for(const g of[.0,.14]){const px=mix(ex,cx,.25)+(mxx-ex)*(.10+g),py=mix(ey,cy,.25)+(myy-ey)*(.10+g);linea(c,[[px-(mxx-ex)*.10-ny*8,py-(myy-ey)*.10+nx*8],[px,py],[px+(mxx-ex)*.12+ny*8,py+(myy-ey)*.12-nx*8]],al(tin(tela),.5),3.6)}
  // une la manga con el hombro
 if(q.z!==-1){const u=Math.atan2(cy-y0,cx-x0);c.save();c.beginPath();c.ellipse(x0-sd*w*.16-Math.cos(u)*4,y0-w*.02,w*.56,w*.50,0,0,TAU);c.fillStyle=tela;c.fill();c.restore()}
 if(q.sinmano)return;
 c.save();c.translate(wx,wy);c.rotate(af);caja(c,-16*mg-6,-w*.5-3,22*mg+4,w+6,9,o.puno||B.puno,tin(o.puno||B.puno),5);c.restore();
 mano(c,P,q.x-Math.cos(af)*2,q.y-Math.sin(af)*2,an,q.tipo,lado,mg,q.obj)}

function piernas(c,k,o){const B=CU[k],paso=o.paso||0;for(const sd of[-1,1]){const x=sd*B.sep*(1-.25*Math.abs(o.by||0)),q=[x,B.cad-14,x+sd*4,(B.cad+B.pie)/2,x+sd*3,B.pie-34];const w=B.wp;
  c.lineCap='butt';c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.strokeStyle=tin(B.pier);c.lineWidth=w+12;c.stroke();c.strokeStyle=B.pier2;c.lineWidth=w;c.stroke();c.save();c.translate(-w*.10,0);c.strokeStyle=B.pier;c.lineWidth=w*.74;c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.stroke();c.restore();
  const bota=k==='C'||k==='L',zx=x+sd*3+(o.by||0)*16,y=B.pie;if(bota)caja(c,zx-w*.62,y-(k==='C'?86:120),w*1.24,(k==='C'?70:104),[8,8,14,14],B.zap,tin(B.zap),6);
  forma(c,[[zx-w*.64-(sd<0?8:0),y+2,.2],[zx-w*.60,y-32],[zx,y-44],[zx+w*.60,y-32],[zx+w*.64+(sd>0?8:0),y+2,.2]],B.zap,tin(B.zap),6);if(bota)linea(c,[[zx-w*.5,y-56],[zx-w*.5,y-24]],mz(B.zap,'#ffffff',.35),5)}}

const TOR={
 T:[[-44,204],[-92,216],[-132,250],[-152,322],[-150,440],[-148,560],[-146,650],[0,662],[146,650],[148,560],[150,440],[152,322],[132,250],[92,216],[44,204]],
 L:[[-38,186],[-78,200],[-110,228],[-122,300],[-112,420],[-126,560],[-150,702],[0,718],[150,702],[126,560],[112,420],[122,300],[110,228],[78,200],[38,186]],
 M:[[-34,178],[-74,192],[-104,222],[-114,300],[-104,410],[-118,540],[-160,740],[0,760],[160,740],[118,540],[104,410],[114,300],[104,222],[74,192],[34,178]],
 C:[[-34,138],[-62,146],[-84,172],[-100,244],[-116,350],[-132,430],[0,446],[132,430],[116,350],[100,244],[84,172],[62,146],[34,138]]};
function cuerpo(c,k,o){const P=G[k],B=CU[k],by=o.by||0,d=by*32,g=q=>[q[0]*(1-.10*Math.abs(by))+by*7,q[1],q[2]],p=TOR[k].map(g),tela=o.tela||B.tela,t2=o.tela2||B.tela2,li=tin(tela),cu=B.cu;
 if(o.largo)piernas(c,k,o);
 // cuello
 const hx=o.cx||0,cuello=()=>{c.beginPath();c.moveTo(-cu[0]+hx*.6,cu[1]-34);c.lineTo(-cu[0]-7,cu[2]+22);c.lineTo(cu[0]+7,cu[2]+22);c.lineTo(cu[0]+hx*.6,cu[1]-34);c.closePath()};cuello();pinta(c,P.piel,P.lin,6);c.save();cuello();c.clip();c.fillStyle=al(P.som,.75);ov(c,hx*.8,cu[1]-8,cu[0]*2.1,46);c.fill();c.restore();
 forma(c,p,tela,li,6);c.save();c.beginPath();curva(c,p,true);c.clip();
 c.fillStyle=al(t2,.75);c.beginPath();c.moveTo(p[Math.floor(p.length*.6)][0]+30,180);c.lineTo(80+d,180);c.quadraticCurveTo(112+d,420,70+d,780);c.lineTo(400,780);c.lineTo(400,180);c.fill();
 c.fillStyle='rgba(40,14,34,.20)';ov(c,hx*.6,cu[1]+34,B.ho[0]*.86,64);c.fill();
 if(k==='T'){ // chaleco tejido abierto, camisa crema y corbatín
  c.fillStyle='#f3e8d3';c.beginPath();c.moveTo(-58+d*.4,190);c.lineTo(58+d*.4,190);c.quadraticCurveTo(48+d,330,2+d,436);c.quadraticCurveTo(-46+d,330,-58+d*.4,190);c.fill();c.fillStyle='rgba(120,80,70,.20)';c.beginPath();c.moveTo(16+d,196);c.lineTo(62+d,190);c.quadraticCurveTo(48+d,330,2+d,436);c.fill();
  for(const[w,col]of[[23,li],[13,mz(tela,'#ffffff',.16)]]){c.beginPath();c.moveTo(-60+d*.4,186);c.quadraticCurveTo(-46+d,330,2+d,440);c.lineTo(4+d,680);c.moveTo(60+d*.4,186);c.quadraticCurveTo(48+d,330,2+d,440);c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.stroke()}
  for(const y of[470,540,610])ova(c,2+d,y,9,9,'#c99a62',undefined,4);
  c.strokeStyle=al(li,.24);c.lineWidth=4;for(let x=-140;x<150;x+=20){if(Math.abs(x-d)<30)continue;c.beginPath();c.moveTo(x,628);c.lineTo(x,662);c.stroke()}linea(c,[[-150,626],[0,638],[150,626]],al(li,.55),4);
  for(const x of[-92,92]){rr(c,x-36+d*.6,520,72,70,8);c.strokeStyle=al(li,.6);c.lineWidth=4.5;c.stroke();c.beginPath();c.moveTo(x-36+d*.6,536);c.lineTo(x+36+d*.6,536);c.stroke()}
  for(const sd of[-1,1])forma(c,[[sd*8+d*.7,214,.3],[sd*40+d*.4,186,.3],[sd*66+d*.4,214,.4],[sd*48+d*.6,250,.2]],'#fff8ea','#8b7560',5);
  for(const sd of[-1,1])forma(c,[[sd*6+d*.8,228,.6],[sd*40+d*.8,210],[sd*46+d*.8,232],[sd*40+d*.8,252]],'#8a3440',undefined,5);ova(c,d*.8,231,10,12,'#a0424c',undefined,4)}
 if(k==='L'){for(const[w,col]of[[13,al(li,.7)]]){c.beginPath();c.moveTo(4+d,250);c.lineTo(8+d,730);c.strokeStyle=col;c.lineWidth=5;c.stroke()}
  for(const sd of[-1,1])forma(c,[[sd*30+d*.6,190,.4],[sd*74+d*.4,236,.4],[sd*50+d*.6,262,.2],[sd*62+d*.6,286,.2],[6+d,372,.2],[sd*6+d,250,.3]],mz(tela,'#ffffff',.10),li,5);
  for(const y of[410,490,570])ova(c,28+d,y,10,10,'#e3b04b',undefined,4);for(const sd of[-1,1])linea(c,[[sd*56+d*.6,500],[sd*96+d*.4,488]],al(li,.75),6)}
 if(k==='M'){if(o.bata){c.fillStyle=al(li,.35);for(let y=0;y<9;y++)for(let x=0;x<8;x++){ov(c,-160+x*46+(y%2)*23,230+y*44,4,4);c.fill()}}else{linea(c,[[-112,404],[0,416],[112,404]],al(li,.7),5);c.strokeStyle=al(li,.35);c.lineWidth=5;for(const x of[-70,-20,34,84]){c.beginPath();c.moveTo(x*.8,420);c.quadraticCurveTo(x*1.1,560,x*1.5,760);c.stroke()}c.fillStyle='rgba(255,240,230,.55)';for(let i=0;i<34;i++){const x=(rnd(i)-.5)*250,y=250+rnd(i*3)*480;for(let j=0;j<4;j++){ov(c,x+Math.cos(j*1.57)*5,y+Math.sin(j*1.57)*5,3.6,3.6);c.fill()}}}}
 if(k==='C'){linea(c,[[0+d,150],[2+d,290],[0+d,446]],al(li,.75),5);for(const y of[214,282,350])ova(c,18+d,y,9,9,'#fff3d2',undefined,4);for(const sd of[-1,1]){rr(c,sd*66-27+d*.6,322,54,48,10);c.strokeStyle=al(li,.6);c.lineWidth=5;c.stroke()}linea(c,[[-128,414],[0,430],[128,414]],al(li,.4),4)}
 c.restore();c.beginPath();curva(c,p,true);c.strokeStyle=li;c.lineWidth=6;c.stroke();
 if(k==='L'&&o.bufanda!==0){masa(c,[{o:[-24+d*.3,188,48,25,.12]},{o:[26+d*.3,192,46,25,-.12]},{p:[[-36+d*.6,204],[-10+d*.6,206],[-4+d*.7,300],[-12+d*.7,346],[-46+d*.7,340],[-46+d*.6,270]]}],'#e0aa45','#7d5316',5);for(const y of[300,318])linea(c,[[-46+d*.7,y],[-8+d*.7,y+4]],'#a4702a',5);linea(c,[[-54+d*.3,184],[-14+d*.3,196],[40+d*.3,186]],al('#7d5316',.6),4)}
 if(k==='M'&&!o.bata)for(const sd of[-1,1])forma(c,[[sd*3+d*.6,204,.3],[sd*32+d*.4,176,.4],[sd*62+d*.3,200],[sd*50+d*.4,234],[sd*18+d*.6,238]],'#fbf1e4','#a5807a',5);
 if(k==='C')for(const sd of[-1,1])forma(c,[[sd*3+d*.6,150,.3],[sd*32+d*.3,130,.5],[sd*54+d*.3,152],[sd*40+d*.4,180],[sd*12+d*.6,180]],'#ffd15c',li,5)}

const FASE={T:.4,L:1.9,M:3.1,C:2.3};
// o: yaw,pit,by,inc(inclinación),m,v,lx,ly,br:[...],largo,tiembla, sinbl
function persona(c,k,x,y,s,t,o={}){const f=FASE[k],bt=(t*.9+f*3)%3.3,bl=o.sinbl?0:bt<.15?Math.sin(bt/.15*Math.PI):0,tb=o.tiembla||0,resp=Math.sin(t*1.9+f*5),sx=tb*ruido(t*17,f*7)*4;
 c.save();c.translate(x+sx,y);c.scale(s*(o.flip?-1:1),s);const B=CU[k],m=typeof o.m==='string'?ANIMO[o.m]:(o.m||ANIMO.neutro),v=o.v||[0,.3,0];
 const cab=(F=cabeza)=>{c.save();const py=B.cu[2]-20;c.translate(o.cx||0,(o.cy||0)+resp*1.6-v[0]*3);c.translate(0,py);c.rotate((o.inc||0)+ruido(t*.55,f*9)*.018*(o.quieto?0:1));c.translate(0,-py);if(o.antes&&F===cabeza)o.antes(c);F(c,k,{...o,t,m,v,bl:Math.max(bl,o.bl||0),yaw:(o.yaw||0)+(o.quieto?0:ruido(t*.4,f*5)*.035)});if(o.sobre&&F===cabeza)o.sobre(c);c.restore()};
 const br=o.br||[{sd:-1,x:-B.ho[0]-20,y:B.ho[1]+G[k].br[0]+G[k].br[1]+16},{sd:1,x:B.ho[0]+20,y:B.ho[1]+G[k].br[0]+G[k].br[1]+16}];
 for(const q of br)if(q&&q.z===-1)brazo(c,k,{...q,y:q.y+resp*2},o);
 cab(cabezaAtras);c.save();c.translate(0,resp*1.2);cuerpo(c,k,o);c.restore();
 for(const q of br)if(q&&(q.z||0)===0)brazo(c,k,{...q,y:q.y+resp*1.5},o);
 cab();if(o.medio)o.medio(c);
 for(const q of br)if(q&&q.z===1)brazo(c,k,{...q,y:q.y+resp*1.5},o);
 if(o.frente)o.frente(c);c.restore()}
