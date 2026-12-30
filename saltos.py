# Busca saltos bruscos entre cuadros que no sean cambios de escena: python3 saltos.py 1 video.mp4
import sys,os,json,subprocess,numpy as np
n,v=sys.argv[1:3];B=os.path.dirname(os.path.abspath(__file__));E=json.loads(subprocess.check_output(['node','-e',f"const E=require('{B}/p{n}/story.js');console.log(JSON.stringify(E.scenes.map(s=>[s.id,s.t0])))"]))
w,h=270,480;p=subprocess.Popen(['ffmpeg','-v','error','-i',v,'-vf',f'scale={w}:{h}:flags=area','-pix_fmt','gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
a=np.frombuffer(p.stdout.read(),np.uint8).reshape(-1,h,w).astype(np.int16);d=np.abs(np.diff(a,axis=0));bl=d.reshape(len(d),h//30,30,w//30,30).mean((2,4));bl[:,11:13]=0;bl[:,1:4]=0;m=bl.max((1,2));pos=bl.reshape(len(bl),-1).argmax(1)
o=[]
for i in range(len(m)):
    q=np.r_[m[max(0,i-5):i],m[i+1:i+6]];r=m[i]/(np.median(q)+1.5)
    t=(i+1)/30;s=[x for x in E if x[1]<=t+1e-6][-1]
    if r>3.2 and m[i]>14 and t-s[1]>.05:o.append((round(t,2),s[0],round(t-s[1],2),round(float(m[i]),1),round(float(r),1),'fila',int(pos[i]//9),'col',int(pos[i]%9)))
print(v.split('/')[-1],len(a),'cuadros; cambios bruscos fuera de los cortes:',len(o));[print('  ',*x) for x in o[:30]]
