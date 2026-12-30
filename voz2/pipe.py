# Voces: mismo motor, misma voz (em_alex) y mismos valores que «La llave de mi suegra».
# python3 voz2/pipe.py 1   -> p1/voz.npy, p1/voz.js     |  python3 voz2/pipe.py prueba -> comprueba que es la misma voz
import sys,os,json,subprocess,re,numpy as np
from scipy.signal import resample_poly,butter,sosfilt,resample
B_=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,B_)
if not os.path.exists(B_+'/paradee_dur.onnx'):
    import onnx
    m=onnx.load(B_+'/paradee_int8.onnx');m.graph.output.append(onnx.helper.make_empty_tensor_value_info('/Clip_output_0'));onnx.save(m,B_+'/paradee_dur.onnx')
import neu,onnxruntime as ort
from psola import shift,track
S2=ort.InferenceSession(B_+'/paradee_dur.onnx',providers=['CPUExecutionProvider'])
# voz: (velocidad del modelo, factor cinta, factor tono). N J R P E: los de siempre, sin cambios.
VC={'N':(1.02,1.0,1.0),'J':(.97,1.07,1.10),'R':(.86,1.17,1.28),'P':(.84,1.20,1.36),'E':(.82,1.11,1.16)}
VC['L']=VC['R'];VC['M']=VC['E'];VC['T']=(.93,.96,.95);VC['C']=(.86,1.30,1.50)
BO={'a':'a','e':'e','i':'i','j':'i','ɪ':'i','o':'o','u':'u','w':'u','ʊ':'u','m':'m','p':'p','b':'b','β':'b','f':'f','s':'s','ʧ':'s','l':'l','ʝ':'l','ɾ':'r','r':'r','n':'n','ŋ':'n','ɲ':'n','t':'n','d':'n','ð':'n','k':'x','ɡ':'x','ɣ':'x','x':'x'}
def tts(p,speed):
    ch=[c for c in p if c in neu.VO];assert len(ch)==len(p),set(p)-set(neu.VO)
    ids=[0]+[neu.VO[c] for c in ch]+[0]
    x,d=S2.run([S2.get_outputs()[0].name,'/Clip_output_0'],{'input_ids':np.array([ids],np.int64),'speed':np.array([speed],np.float32),'voice':np.array([neu.VX.index('em_alex')],np.int64)})
    x=np.asarray(x).reshape(-1).astype(float);d=np.asarray(d).reshape(-1).astype(float);assert len(d)==len(ids),(d.shape,len(ids))
    c=np.r_[0,np.cumsum(d)]*(len(x)/24000/d.sum());return x,ch,c[1:-1] # c[k],c[k+1]: inicio y fin de la letra k
def trim(x,sr):
    e=np.sqrt(np.convolve(x*x,np.ones(int(.01*sr))/int(.01*sr),'same'));i=np.where(e>.018*e.max()+1e-4)[0];a=max(0,i[0]-int(.02*sr));b=min(len(x),i[-1]+int(.06*sr));return a,b
def line(text,who,rate=1.):
    sp,tape,pit=VC[who];p=neu.phon(text);x,ch,c=tts(p,sp*rate);sr=24000;a,b=trim(x,sr);x=x[a:b];c=np.clip(c-a/sr,0,len(x)/sr)
    w=[];f=[];cur=None
    for k,q in enumerate(ch):
        if q==' ':cur=None;f.append(['_',c[k],c[k+1]]);continue
        if q in '.,:;?!…':f.append(['_',c[k],c[k+1]]);continue
        if cur is None:w.append([c[k],c[k+1]]);cur=1
        w[-1][1]=c[k+1]
        if q=='ˈ':t_=c[k];f.append([None,c[k],c[k+1]]);continue
        if f and f[-1][0] is None:f[-1]=[BO[q],f[-1][1],c[k+1]]
        else:f.append([BO[q],c[k],c[k+1]])
    assert len(w)==len(text.split()),(len(w),text)
    if pit!=1:
        F,h=track(x,sr,70,330);T=np.arange(len(F))*h/sr;v=F>0;ff=np.interp(T,T[v],F[v]);tg=lambda t:np.interp(t,T,ff)*pit
        x,_=shift(np.r_[x,np.zeros(int(.05*sr))],sr,tg,None,70,330)
    n=int(round(len(x)*2/tape));y=resample(np.r_[x,np.zeros(200)],int(round((len(x)+200)*2/tape)))[:n];sr=48000
    if who in('E','M'):
        t=np.arange(len(y))/sr;y=np.interp(np.clip(np.arange(len(y))+sr*.00022*np.sin(2*np.pi*5*t),0,len(y)-1),np.arange(len(y)),y)
    w=[[a_/tape,b_/tape] for a_,b_ in w];f=[[q,a_/tape,b_/tape] for q,a_,b_ in f]
    y=sosfilt(butter(2,80,'high',fs=sr,output='sos'),y);y=y+.22*sosfilt(butter(2,[2500,7000],'band',fs=sr,output='sos'),y)
    en=np.sqrt(sosfilt(butter(1,10,fs=sr,output='sos'),y*y).clip(1e-10));g=np.clip((en/np.percentile(en,85))**-.28,.6,1.6);y=y*sosfilt(butter(1,25,fs=sr,output='sos'),g)
    k=int(.006*sr);y[:k]*=np.linspace(0,1,k);y[-4*k:]*=np.linspace(1,0,4*k);y/=np.sqrt(np.mean(y[np.abs(y)>.05*np.abs(y).max()]**2))/.17
    return np.tanh(y),w,f,p
def f0(x):
    F,_=track(resample_poly(x,1,3),16000,70,400);v=F[F>0];return np.percentile(v,[10,50,90]).astype(int) if len(v) else [0,0,0]
if __name__=='__main__':
    if sys.argv[1]=='prueba':
        # líneas ya hechas en la serie anterior: duración y tono deben dar lo mismo
        for w,r,t,d,f in(('N',1,'Julián no era su hijo.',1.36,(108,145,170)),('N',1,'Entonces… ¿quién era?',1.30,(98,140,177)),('P',1,'«Empieza por firmar aquí.»',1.47,(150,216,313)),('E',.94,'«Mi verdadera hija siempre fuiste tú, Renata.»',3.21,(131,179,213)),('J',1,'«¡Perdónenme! ¡Puedo cambiar!»',1.56,(128,173,200))):
            x,_,_,p=line(t,w,r);print(w,'dura',round(len(x)/48000,2),'antes',d,'| tono',list(map(int,f0(x))),'antes',f,'|',t)
        sys.exit()
    n=sys.argv[1];D=f'{os.path.dirname(B_)}/p{n}'
    E=json.loads(subprocess.check_output(['node','-e',f"const E=require('{D}/story.js');console.log(JSON.stringify(E.lines.map(l=>[l.w,l.x,l.rate||1])))"]))
    out=[];pcm=[]
    for w,t,r in E:
        x,wt,fo,p=line(t,w,r);pcm.append(x);out.append({'dur':round(len(x)/48000,3),'w':[[round(a,3),round(max(b,a+.05),3)] for a,b in wt],'f':[[q,round(a,3),round(b,3)] for q,a,b in fo]})
        print(w,round(len(x)/48000,2),'tono',list(map(int,f0(x))),p,'|',' '.join(f'{a:.2f}' for a,b in wt))
    open(D+'/voz.js','w').write('var VOZ='+json.dumps(out)+";if(typeof module!=='undefined')module.exports=VOZ;")
    o=np.empty(len(pcm),dtype=object);o[:]=pcm;np.save(D+'/voz.npy',o,allow_pickle=True);print('total',round(sum(len(x) for x in pcm)/48000,1),'s de voz')
