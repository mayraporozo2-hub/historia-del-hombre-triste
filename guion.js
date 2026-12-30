// Calcula los tiempos de cada palabra, los grupos de subtítulos y las escenas
function armar(EP,VZ){
 EP.conVoz=!!VZ&&VZ.length===EP.lines.length&&EP.lines.every((L,n)=>VZ[n].w.length===L.x.split(' ').length);if(!EP.conVoz)VZ=null;
 let t=EP.intro;EP.words=[];
 const silabas=raw=>(raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/qu|gu(?=[ei])/g,'k').match(/[aeiouy]+/g)||[1]).length;
 EP.lines.forEach((L,n)=>{t+=(L.lead||0);L.t0=t;L.words=[];
  for(const raw of L.x.split(' ')){const d=.05+.163*silabas(raw),q={x:raw,t0:t,t1:t+d,w:L.w};L.words.push(q);EP.words.push(q);t+=d;if(/[.?!]»?$/.test(raw))t+=.26;else if(/…»?$/.test(raw))t+=.3;else if(/[,:]$/.test(raw))t+=.13}
  if(VZ){const z=VZ[n];L.words.forEach((q,i)=>{q.t0=L.t0+z.w[i][0];q.t1=L.t0+z.w[i][1]});L.fon=z.f?z.f.map(f=>[f[0],L.t0+f[1],L.t0+f[2]]):null;L.dv=z.dur}
  L.t1=L.words[L.words.length-1].t1;t=L.t1+(L.gap||.3);L.end=t;
  L.chunks=[];let fr=[];
  const FL=/^[«¡¿]*(su|mi|tu|de|del|la|el|lo|los|las|un|una|a|al|y|o|en|con|por|para|que|se|le|les|me|te|no|sin|si|como|ya)$/i;const parte=()=>{const n=fr.length,len=(i,j)=>fr.slice(i,j).reduce((q,w)=>q+w.x.length+1,-1),best=Array(n+1).fill(null);best[0]={c:0,p:-1};
   for(let j=1;j<=n;j++)for(let i=Math.max(0,j-5);i<j;i++){const l=len(i,j);if(l>20&&j-i>1)continue;const du=(j<fr.length?fr[j].t0:fr[j-1].t1+.3)-fr[i].t0,c=best[i].c+Math.pow(15-l,2)*.02+1.1+(l<6?1.2:0)+(l>18?.5:0)+(du<.6?(.6-du)*9:0)+(j<n&&FL.test(fr[j-1].x)?1.8:0)+(fr.slice(i,j-1).some(w=>/[,]$/.test(w.x))?1.1:0)-(/[,]$/.test(fr[j-1].x)?.5:0);if(!best[j]||c<best[j].c)best[j]={c,p:i}}
   const cu=[];for(let j=n;j>0;j=best[j].p)cu.unshift([best[j].p,j]);for(const[i,j]of cu)L.chunks.push({ws:fr.slice(i,j),w:L.w});fr=[]};
  for(const w of L.words){fr.push(w);if(/[.?!…:]»?$/.test(w.x))parte()}if(fr.length)parte();
  L.chunks.forEach(c=>{c.t0=c.ws[0].t0});L.chunks.forEach((c,i)=>{c.t1=i<L.chunks.length-1?L.chunks[i+1].t0:Math.min(L.end,L.t1+.32)})});
 EP.tEnd=t;EP.dur=Math.ceil((t+EP.outro)*30)/30;EP.scenes=[];
 for(const L of EP.lines){let S=EP.scenes[EP.scenes.length-1];if(!S||S.id!==L.s){S={id:L.s,t0:L.t0-(L.lead||0)-.12,lines:[]};EP.scenes.push(S)}S.lines.push(L)}
 EP.scenes[0].t0=0;EP.scenes.push({id:'fin',t0:EP.tEnd,lines:[]});
 EP.scenes.forEach(S=>{S.t0=Math.round(S.t0*30)/30;S.words=S.lines.flatMap(L=>L.words)});
 EP.scenes.forEach((S,i)=>{S.t1=i<EP.scenes.length-1?EP.scenes[i+1].t0:EP.dur});return EP}
if(typeof module!=='undefined')module.exports=armar;
