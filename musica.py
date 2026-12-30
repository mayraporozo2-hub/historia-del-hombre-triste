# Música original en partitura (MIDI) tocada con instrumentos grabados (FluidR3)
import struct,subprocess,numpy as np,os
PR={'caja':10,'piano':0,'cuerdas':48,'lentas':49,'cello':42,'trem':44,'pizz':45,'arpa':46,'flauta':73,'vibra':11,'bajo':43,'violin':40,'coro':52,'timbal':47,'celesta':8,'clar':71}
PAN={'caja':80,'piano':58,'cuerdas':64,'lentas':64,'cello':48,'trem':70,'pizz':52,'arpa':84,'flauta':76,'vibra':44,'bajo':60,'violin':78,'coro':64,'timbal':64,'celesta':86,'clar':50}
REV={'piano':52,'caja':70,'pizz':48}
class Mus:
    def __init__(s):s.ev=[];s.ch={}
    def canal(s,i):
        if i not in s.ch:
            c=len(s.ch);c=c if c<9 else c+1;s.ch[i]=c;s.ev+= [(0,0,bytes([0xC0|c,PR[i]])),(0,1,bytes([0xB0|c,10,PAN[i]])),(0,1,bytes([0xB0|c,91,REV.get(i,64)])),(0,1,bytes([0xB0|c,7,104]))]
        return s.ch[i]
    def n(s,i,t,d,m,v=64):
        c=s.canal(i);v=int(max(1,min(127,v)));t=max(0,t);s.ev+=[(t,3,bytes([0x90|c,int(m),v])),(t+max(.03,d),2,bytes([0x80|c,int(m),0]))]
    def ex(s,i,pts): # curva de volumen [(t,0..1)]
        c=s.canal(i)
        for (a,x),(b,y) in zip(pts,pts[1:]):
            k=max(1,int((b-a)/.05))
            for j in range(k+1):s.ev.append((max(0,a+(b-a)*j/k),1,bytes([0xB0|c,11,int(max(0,min(127,127*(x+(y-x)*j/k))))])))
    def guarda(s,f):
        def vl(n):
            o=[n&127];n>>=7
            while n:o.append(128|n&127);n>>=7
            return bytes(o[::-1])
        b=b'\x00\xff\x51\x03'+(500000).to_bytes(3,'big');p=0
        for t,_,m in sorted(s.ev,key=lambda e:(round(e[0]*960),e[1])):q=round(t*960);b+=vl(q-p)+m;p=q
        b+=vl(960)+b'\xff\x2f\x00';open(f,'wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(b))+b)
    def toca(s,base,dur,SR=48000):
        s.guarda(base+'.mid');subprocess.run(['fluidsynth','-ni','-q','-r',str(SR),'-g','.7','-R','1','-C','0','-o','synth.reverb.room-size=.62','-o','synth.reverb.level=.5','-o','synth.reverb.damp=.35','-F',base+'_m.wav','-T','wav','-O','s16','/usr/share/sounds/sf2/FluidR3_GM.sf2',base+'.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        from scipy.io import wavfile
        r,x=wavfile.read(base+'_m.wav');x=x.astype(float)/32768;N=int(dur*SR);y=np.zeros((N,2));y[:min(N,len(x))]=x[:N];return y
# acordes: (bajo, notas)
A={'Am':(45,[57,60,64]),'F':(41,[57,60,65]),'C':(48,[55,60,64]),'G':(43,[55,59,62]),'E':(40,[56,59,64]),'Dm':(38,[57,62,65]),'Em':(40,[55,59,64]),'Fm':(41,[56,60,65]),'E7':(40,[56,62,64]),'Cs':(48,[55,60,65]),'Gs':(43,[55,60,62]),'C7':(48,[58,60,64]),'Bb':(46,[58,62,65]),'D7':(50,[57,60,66]),'Fa':(41,[57,60,64])}
# melodía del tema: compases de 3 tiempos [(nota, tiempos)]
TEMA=[[(76,2),(72,1)],[(69,2),(72,1)],[(67,2),(72,1)],[(74,3)],[(76,2),(81,1)],[(79,2),(77,1)],[(76,2),(71,1)],[(69,3)]]
AC_T=['Am','F','C','G','Am','F','E','Am']
FELIZ=[[(76,2),(79,1)],[(74,2),(71,1)],[(72,2),(76,1)],[(69,3)],[(76,2),(79,1)],[(83,2),(81,1)],[(81,1),(79,1),(77,1)],[(79,3)]]
AC_F=['C','G','Am','F','C','G','F','C']
def compases(a,b,obj=2.0):
    n=max(1,round((b-a)/obj));return [(a+(b-a)*i/n,(b-a)/n) for i in range(n)]
def vals(M,a,b,ac,mel=None,inst='piano',ini=0,g=1.,obj=2.0,arp='piano',bajo=None,pad=None,oct=0,patr=(0,1,2,3,2,1),vm=70,rit=0):
    cs=compases(a,b,obj)
    for i,(t,d) in enumerate(cs):
        k=(ini+i)%len(ac);bj,no=A[ac[k]];B=d/3;ns=no+[no[0]+12]
        if arp:
            for j,q in enumerate(patr):
                M.n(arp,t+j*B/2+(.004*((i*7+j*3)%5)),B*.9,ns[q]+(0 if arp!='pizz' else 0),g*(46 if j else 56)+((i*5+j*11)%7)-3)
        if bajo:M.n(bajo,t,d*.95,bj if bj>43 or bajo=='piano' else bj+0,g*60)
        if pad:
            for m in no:M.n(pad,t-.05,d+.12,m,g*50)
            M.n(pad,t-.05,d+.12,bj+(0 if bj>40 else 12),g*46)
        if mel:
            u=t
            for m,l in mel[k%len(mel)]:M.n(inst,u,l*B*.98,m+oct,g*vm+((i*3+int(l))%5));u+=l*B
    return ini+len(cs)
