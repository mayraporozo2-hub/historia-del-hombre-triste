# Efectos de sonido hechos con matemáticas
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;rng=np.random.default_rng(11)
T=lambda d:np.arange(max(1,int(d*SR)))/SR
R=lambda n:rng.standard_normal(int(n))
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2):return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def fade(x,a=.004,r=.03):
    n=len(x);A=min(n,max(1,int(a*SR)));B=min(n,max(1,int(r*SR)));x=x.copy();x[:A]*=np.linspace(0,1,A);x[-B:]*=np.linspace(1,0,B);return x
def modos(fs,ds,gs,d):
    t=T(d);return sum(g*np.sin(2*np.pi*f*t+i*.7)*np.exp(-t/q) for i,(f,q,g) in enumerate(zip(fs,ds,gs)))
def tic(alto=1,g=1.):
    f=1.0 if alto else .78;x=modos([2150*f,3480*f,5230*f,7900*f],[.010,.007,.005,.003],[.8,.6,.45,.25],.09)+modos([420*f,860*f],[.018,.012],[.5,.35],.09);n=T(.09);return fade(g*(x+.5*hp(R(len(n)),3000)*np.exp(-n*700)),.0004,.02)
def tictac(b,put,t0,t1,g=.1,p=.5,pan=0):
    t=t0;i=0
    while t<t1-.05:put(b,tic(i%2==0),t,g*(1 if i%2==0 else .82),pan);t+=p;i+=1
def loza(f=1.,g=1.,d=.5):return fade(g*modos([2380*f,3960*f,5720*f,8130*f,1240*f],[.10,.07,.045,.03,.05],[.6,.5,.35,.2,.3],d),.0005,.08)
def chorro(d):
    t=T(d);n=len(t);x=.35*bp(R(n),500,3800)*(.7+.3*np.sin(2*np.pi*7*t+np.sin(2*np.pi*3.1*t)));k=int(d*26)
    for _ in range(k):
        a=int(rng.uniform(0,max(1,n-3000)));u=T(rng.uniform(.03,.06));f=rng.uniform(420,980)*(1+.5*a/n);y=np.sin(2*np.pi*(f*u+f*3.2*u*u))*np.exp(-u*60)*np.minimum(1,u/.004);x[a:a+len(y)]+=.5*y[:n-a]
    return fade(x,.05,.10)
def whoosh(d=.4,up=True,g=1.):
    t=T(d);x=R(len(t));y=0
    for lo,hi,c in((250,800,.25),(800,2200,.5),(2200,6000,.72)):y=y+bp(x,lo,hi)*np.exp(-((t/d-(c if up else 1-c))/.22)**2)
    return fade(g*y,.03,.08)
def golpe(d=2.,g=1.):
    t=T(d);return fade(g*(np.sin(2*np.pi*(36*t+11*(1-np.exp(-t*9))))*np.exp(-t*2.4)+.22*lp(R(len(t)),380)*np.exp(-t*7)),.002,.25)
def latido(g=1.):
    t=T(.5);a=np.sin(2*np.pi*(46*t+4*(1-np.exp(-t*30))))*np.exp(-t*15);b=np.zeros(len(t));k=int(.2*SR);b[k:]=.7*a[:-k];return fade(g*(a+b),.004,.05)
def lluvia(d,g=1.):
    n=int(d*SR);x=.30*bp(R(n),900,9000)+.22*bp(R(n),250,1200);
    for _ in range(int(d*34)):
        a=int(rng.uniform(0,max(1,n-1500)));u=T(.022);f=rng.uniform(1600,5200);y=np.sin(2*np.pi*f*u)*np.exp(-u*rng.uniform(180,420));x[a:a+len(y)]+=rng.uniform(.05,.5)*y[:n-a]
    return fade(g*x,.35,.45)
def trueno(d=2.6,g=1.):
    t=T(d);return fade(g*(4.2*lp(R(len(t)),170)*np.exp(-t*1.5)*(1+.6*np.sin(2*np.pi*2.3*t+.5))+.25*bp(R(len(t)),250,1800)*np.exp(-t*6)),.05,.6)
def campanita(d=1.7,g=1.):
    out=np.zeros(int(d*SR));t=.0;k=0
    while t<d*.62:
        x=modos([2093,2793*1.01,4186*1.02,5588,7458],[.42,.26,.16,.10,.06],[.55,.42,.3,.2,.12],.9)*np.exp(-t*1.4)*(1 if k%2==0 else .75);a=int(t*SR);m=min(len(x),len(out)-a);out[a:a+m]+=fade(x,.0008,.1)[:m];t+=.115+.012*k+rng.uniform(-.01,.01);k+=1
    return fade(g*out,.001,.2)
def puerta(g=1.):
    t=T(1.05);f=170+90*np.sin(2*np.pi*.55*t)+18*np.sin(2*np.pi*6.5*t);x=bp(2*((np.cumsum(f)/SR)%1)-1,420,2400)*(.5+.5*np.sin(2*np.pi*19*t))*np.exp(-((t-.45)/.36)**2)*.30;c=fade(modos([180,410,930],[.03,.02,.012],[1,.6,.4],.12)+.4*lp(R(int(.12*SR)),2500)*np.exp(-T(.12)*70),.001,.03);x[:len(c)]+=c*.8;return fade(g*x,.002,.1)
def madera(f=120,g=1.,d=.28):
    t=T(d);return fade(g*(modos([f,f*2.3,f*3.9],[.05,.028,.016],[1,.45,.25],d)+.35*lp(R(len(t)),1600)*np.exp(-t*55)),.001,.04)
def cajon(d,cierra=True,g=1.):
    t=T(d);n=len(t);v=np.sin(np.pi*np.clip(t/d,0,1))**.7 if not cierra else (t/d)**.8;x=bp(R(n),160,1100)*(.65+.35*np.sin(2*np.pi*31*t))*v*.55+bp(R(n),1500,4200)*v*.10;return fade(g*x,.03,.03)
def paso(agua=True,g=1.):
    x=madera(rng.uniform(85,105),.9,.2)
    if agua:t=T(.26);y=bp(R(len(t)),700,5200)*np.exp(-t*17)*np.minimum(1,t/.012)*.55;y[:len(x)]+=x;x=y
    return g*x
def hoja(g=1.,d=.32):
    t=T(d);return fade(g*bp(R(len(t)),1800,8500)*(np.exp(-((t-.06)/.03)**2)+.8*np.exp(-((t-.20)/.05)**2)),.004,.05)
def papel(d=.6,g=1.):
    t=T(d);m=np.abs(lp(R(len(t)),26));m/=m.max()+1e-9;return fade(g*bp(R(len(t)),1500,9000)*m,.02,.08)
def lapiz(d,g=1.):
    t=T(d);return fade(g*bp(R(len(t)),2600,7600)*np.abs(np.sin(2*np.pi*4.6*t+1.2*np.sin(2*np.pi*1.7*t)))**.8,.02,.06)
def rac(d,g=1.,v0=11,v1=17):
    out=np.zeros(int(d*SR));t=.02
    while t<d-.06:
        x=modos([1750,2950,4600],[.007,.005,.004],[.8,.7,.4],.05)+.4*hp(R(int(.05*SR)),2500)*np.exp(-T(.05)*380);a=int(t*SR);m=min(len(x),len(out)-a);out[a:a+m]+=x[:m]*rng.uniform(.75,1);t+=1/(v0+(v1-v0)*t/d)
    return g*out
def brillo(g=1.,ns=(84,88,91,96,100),p=.055,d=1.4):
    out=np.zeros(int(d*SR))
    for i,m in enumerate(ns):
        f=440*2**((m-69)/12);x=fade(modos([f,f*2.76,f*5.4],[.32,.12,.05],[.7,.28,.12],.9),.001,.1);a=int(i*p*SR);k=min(len(x),len(out)-a)
        if k>0:out[a:a+k]+=x[:k]
    return g*out
def campana(m=60,d=2.8,g=1.):
    f=440*2**((m-69)/12);return fade(g*modos([f*.5,f,f*1.19,f*1.5,f*2,f*2.74,f*3.76],[1.3,1.0,.7,.55,.45,.28,.16],[.5,.9,.45,.35,.4,.22,.12],d),.002,.3)
def cucu(g=1.):
    out=np.zeros(int(.75*SR))
    for a,f,d in((0,784,.17),(.26,622,.30)):
        t=T(d);x=fade((np.sin(2*np.pi*f*t)+.18*np.sin(4*np.pi*f*t)+.05*R(len(t)))*np.minimum(1,t/.02),.012,.07);k=int(a*SR);out[k:k+len(x)]+=x
    return g*out
def subida(d,g=1.):
    t=T(d);x=bp(R(len(t)),700,5200)*(t/d)**2.4;return fade(g*x,.05,.02)
def eco(x,d=1.6,g=.25):
    n=int(d*SR);t=np.arange(n)/SR;h=np.stack([bp(R(n),180,6500)*np.exp(-t*4.6/d) for _ in range(2)],1);h/=np.sqrt((h**2).sum(0));x=x if x.ndim==2 else np.stack([x,x],1);return np.stack([fftconvolve(x[:,i],h[:,i])[:len(x)] for i in range(2)],1)*g
