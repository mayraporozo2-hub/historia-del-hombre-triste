const w=1080,h=1350;c.fillStyle=lg(c,0,0,0,h,'#1f3a44','#35606a','#d9a066');c.fillRect(0,0,w,h);luzR(c,540,620,760,'#ffd79a',.75);c.save();c.scale(1,h/H);papel(c,.10,2);c.restore();
c.fillStyle='#5a3a2e';c.fillRect(0,1085,w,h);c.fillStyle=lg(c,0,1085,0,h,'rgba(255,220,170,.35)','rgba(30,12,20,.35)');c.fillRect(0,1085,w,h);
const f=[['T','cansado',178,.80,{}],['M','tierno',432,.80,{}],['L','triste',672,.80,{moja:0}],['C','alegre',918,.80,{}]];
f.forEach(([k,m,x,s,o])=>{const pie=CU[k].pie*s,y=1120-pie;sombraS(c,x,1122,150*s*1.1,26,.55);persona(c,k,x,y,s,1,{m,largo:1,quieto:1,sinbl:1,...o})});
c.textAlign='center';c.lineJoin='round';const tx=(t,x,y,z,col,pe=800)=>{c.font=`${pe} ${z}px "Baloo 2"`;c.strokeStyle='#22121c';c.lineWidth=z*.22;c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y)};
tx('LA SILLA DE ENFRENTE',540,118,76,'#ffe2ad');
[['Tomás','el relojero',178],['Clara','su esposa',432],['Lucía','su hija',672],['Clara','la niña',918]].forEach(([a,b,x])=>{tx(a,x,1205,54,'#ffffff');tx(b,x,1258,36,'#ffd58a',700)});
