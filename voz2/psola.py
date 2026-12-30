import numpy as np
from scipy.signal import butter,sosfiltfilt,medfilt
def track(x,sr,lo,hi):
    h=int(.005*sr);W=int(.036*sr);xl=sosfiltfilt(butter(4,900,fs=sr,output='sos'),x);n=len(x)//h+1;f=np.zeros(n)
    xp=np.pad(xl,(W//2,W+sr//lo));e0=np.sqrt(np.mean(xl**2));a,b=sr//hi,sr//lo;prev=0
    for i in range(n):
        s=xp[i*h:i*h+W+b+1];q=s[:W]-s[:W].mean()
        if np.sqrt(np.mean(q*q))<.12*e0:prev=0;continue
        c=np.array([np.dot(q,s[k:k+W])/(np.sqrt(np.dot(q,q)*np.dot(s[k:k+W],s[k:k+W]))+1e-9) for k in range(a,b)])
        if prev:c=c-.10*np.abs(np.log2(np.arange(a,b)/prev))
        k=int(np.argmax(c))
        # evita saltos de octava
        for d in(2,3):
            j=(a+k)//d-a
            if j>2 and c[max(0,j-2):j+3].max()>.9*c[k]:k=max(0,j-2)+int(np.argmax(c[max(0,j-2):j+3]))
        if c[k]>.55:f[i]=sr/(a+k);prev=a+k
        else:prev=0
    v=f>0;g=medfilt(f,5);g[~v]=0;return g,h
def marks(x,sr,f,h):
    xl=sosfiltfilt(butter(2,[70,700],'band',fs=sr,output='sos'),x);M=[];V=[];n=len(x);i=0;t=0
    F=lambda s:f[min(len(f)-1,int(s/h+.5))]
    while t<n:
        p=F(t)
        if p<=0:M.append(t);V.append(0);t+=int(.006*sr);continue
        T=int(sr/p)
        if V and V[-1]:
            c=M[-1]+T;a=max(0,c-int(.22*T));b=min(n,c+int(.22*T)+1)
        else:a=t;b=min(n,t+T)
        if b-a<3:break
        m=a+int(np.argmax(xl[a:b]))
        if M and m<=M[-1]:m=M[-1]+max(8,T//2)
        if m>=n:break
        M.append(m);V.append(1);t=m+int(.55*T)
        if F(m+T)<=0:t=m+T
    return np.array(M),np.array(V)
def shift(x,sr,target,warp=None,lo=75,hi=330):
    """target(t)->Hz deseado en tiempo original; warp: (t_orig[],t_nuevo[])"""
    f,h=track(x,sr,lo,hi);M,V=marks(x,sr,f,h);n=len(x);wo,wn=(np.array([0,n/sr]),np.array([0,n/sr])) if warp is None else warp
    N=int(wn[-1]*sr)+1;y=np.zeros(N+sr//10);w=np.zeros_like(y);ts=float(np.interp(M[0]/sr,wo,wn)*sr)
    per=np.diff(M,append=M[-1]+int(.006*sr))
    while ts<N:
        to=np.interp(ts/sr,wn,wo)*sr;k=int(np.clip(np.searchsorted(M,to),0,len(M)-1))
        if k>0 and abs(M[k-1]-to)<abs(M[k]-to):k-=1
        if V[k]:
            T=int(np.clip(sr/max(60,f[min(len(f)-1,int(M[k]/h+.5))]),20,sr/60));Tn=sr/float(target(to/sr))
        else:T=int(.006*sr);Tn=T
        a=M[k]-T;b=M[k]+T
        g=np.hanning(2*T+1)[:-1];s=np.zeros(2*T);aa,bb=max(0,a),min(n,b);s[aa-a:bb-a]=x[aa:bb];o=int(ts)-T
        if o<0:s=s[-o:];g=g[-o:];o=0
        e=min(len(y),o+len(s));y[o:e]+=(s*g)[:e-o];w[o:e]+=g[:e-o]
        ts+=Tn
    return (y/np.maximum(w,.55))[:N],f
