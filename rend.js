// node rend.js parte desde hasta salida.mp4  (cuadros [desde,hasta) a 30 por segundo)
const {chromium}=require('playwright'),{spawn}=require('child_process');(async()=>{const [n,a,b,out]=process.argv.slice(2);
const br=await chromium.launch({args:['--allow-file-access-from-files']}),p=await br.newPage();let malo=0;p.on('pageerror',e=>{malo=1;console.log('ERR',e.message)});
await p.goto(require('url').pathToFileURL(`${__dirname}/p${n}/index.html`).href);await p.evaluate('document.fonts.ready.then(()=>1)');
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-g','60','-threads','1','-r','30',out],{stdio:['pipe','inherit','inherit']});
const fin=new Promise((r,j)=>ff.on('close',c=>c?j(new Error('ffmpeg '+c)):r()));const t0=Date.now();
for(let i=+a;i<+b;i++){const s=await p.evaluate(i=>cuadro(i),i);if(malo)process.exit(2);if(!ff.stdin.write(Buffer.from(s,'base64')))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%100===99)console.log(`p${n} ${i+1-a}/${b-a} ${Math.round((Date.now()-t0)/(i+1-a))} ms`)}
ff.stdin.end();await fin;await br.close();console.log('listo',out)})().catch(e=>{console.log('FALLO',e.message.slice(0,600));process.exit(1)})
