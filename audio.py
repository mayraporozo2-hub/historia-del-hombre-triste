# Mezcla de una parte: python3 audio.py 1  -> p1/mix.wav
import sys,json,subprocess,os,numpy as np
from musica import *
import sonidos as S
from sonidos import *
n=int(sys.argv[1]);D=f'p{n}'
E=json.loads(subprocess.check_output(['node','-e',f"const E=require('./{D}/story.js');console.log(JSON.stringify({{dur:E.dur,sc:E.scenes.map(s=>({{id:s.id,t0:s.t0,t1:s.t1,w:s.words.map(w=>[w.t0,w.t1,w.x,w.w]),l:s.lines.map(l=>[l.t0,l.t1])}})),li:E.lines.map(l=>[l.t0,l.t1,l.w])}}))"]))
DUR=E['dur'];N=int(DUR*SR);C={s['id']:s for s in E['sc']};fx=np.zeros((N,2));M=Mus()
def put(b,x,t,g=1.,p=0.):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    if i>=N:return
    x=x[:N-i]
    if x.ndim==2:b[i:i+len(x)]+=x*g
    else:b[i:i+len(x),0]+=x*g*min(1,1-p);b[i:i+len(x),1]+=x*g*min(1,1+p)
z0=lambda s:C[s]['t0'];z1=lambda s:C[s]['t1'];w=lambda s,i:C[s]['w'][i][0];wf=lambda s,i:C[s]['w'][i][1]
f=lambda x,t,g=1.,p=0.:put(fx,x,t,g,p)
def tt(a,b,g=.10,p=.5,pan=0.):tictac(fx,put,a,b,g,p,pan)
def amb(x_a,x_b,g):f(lluvia(x_b-x_a+.5),x_a-.15,g)
def pasos(a,b,g=.4,agua=True,p=np.pi/11.5):
    t=np.ceil(a/p)*p
    while t<b-.05:f(paso(agua),t,g*(.85+.3*rng.random()),.18*(-1)**int(round(t/p)));t+=p
def glis(t,d,ns,v=58,inst='arpa'):
    for i,m in enumerate(ns):M.n(inst,t+d*i/len(ns),.9,m,v+i*1.2)
ESC=[48,50,52,55,57,60,62,64,67,69,72,74,76,79,81,84]
if n==1:
    # ---- MÚSICA
    k=vals(M,.05,z1('tazas'),AC_T,TEMA,'caja',0,.86,1.75,'piano',vm=88)
    k=vals(M,z0('silla'),z1('silla'),AC_T,TEMA,'caja',k,.84,1.8,'piano',bajo='cello',vm=86)
    k=vals(M,z0('foto'),z1('foto'),AC_T,TEMA,'piano',4,.95,1.72,'piano',pad='lentas',vm=86)
    k=vals(M,z0('telefono'),z1('telefono')-.1,AC_T,TEMA,'piano',6,.80,1.65,'piano',pad='lentas',vm=78)
    h=z0('hospital');h1=z1('hospital');q=w('hospital',7)
    M.ex('trem',[(h,.45),(q,.95),(h1-.1,.55),(h1+.3,0)])
    for m in(45,52,57,60):M.n('trem',h,q-h,m,74)
    for m in(44,52,56,59,62):M.n('trem',q,h1-q+.2,m,84)
    for t in(h+.02,q):M.n('timbal',t,1.4,45 if t<q else 40,104);M.n('piano',t,2.4,33 if t<q else 28,96);M.n('piano',t,2.4,45 if t<q else 40,84)
    s=z0('silencio');s1=z1('silencio');M.ex('cello',[(0,.8),(s,.5),(s+.8,1),(s1-.3,.75),(s1+.2,.5)])
    d=(s1-s)/6
    for i,(m,l) in enumerate(((57,2),(55,1),(53,2),(52,1))):M.n('cello',s+d*sum((2,1,2,1)[:i]),d*l,m,82)
    for i,m in enumerate((76,72,69,76,71,68)):M.n('piano',s+d*i+.02,1.6,m,50-i)
    c=z0('cajon');cz=z1('cajon')
    for i,m in enumerate((57,60,64,63,64,60,57,56)):
        t=c+.15+i*.30
        if t<cz-.55:M.n('pizz',t,.25,m,70);M.n('celesta',t+.15,.4,m+24,38)
    M.n('piano',cz-.16,2.2,33,92);M.n('piano',cz-.16,2.2,40,70);M.n('timbal',cz-.16,1.2,40,70)
    a=z0('pedido');b=z1('pedido');M.ex('lentas',[(a,.45),(a+1.2,.8),(b-.6,.8),(b,.35)])
    vals(M,a+.05,b,['C','G','Am','F','C','F'],FELIZ,'caja',0,.86,2.1,'piano',pad='lentas',vm=84)
    p=z0('parado');p1=z1('parado')
    for t,m,v in((.10,76,70),(.55,72,60),(1.12,69,50),(1.85,68,42)):
        if p+t<p1:M.n('caja',p+t,1.4,m,v)
    for m in(45,52,57):M.n('lentas',p,p1-p,m,44)
    t0=z0('taller');t1=z1('arregla');M.ex('trem',[(t0-.3,0),(t0,.45),(t1-.9,1),(t1-.8,.35),(t1,.8)]);u=.165;m8=int((t1-.85-t0)/u)
    for i in range(m8):
        ac=[(57,60,64),(57,60,65),(55,60,64),(56,59,64)][min(3,i//max(1,-(-m8//4)))];x=ac[(0,1,2,1,2,1)[i%6]];M.n('pizz',t0+i*u,.15,x,72+(18 if i%3==0 else 0)+8*i/m8);M.n('bajo' if i%6==0 else 'pizz',t0+i*u,.2,x-24 if i%6==0 else x+12,84 if i%6==0 else 48)
        if i%6==0:M.n('timbal',t0+i*u,.4,45,70+14*i/m8)
    for m in(57,64,69):M.n('trem',t0,t1-t0-.85,m,62)
    glis(t1-.85,.45,[60,64,67,72,76,79,84,88],62);[M.n('lentas',t1-.8,.9,m,72) for m in(48,55,60,64)]
    a=z0('corre');b=z1('corre');M.ex('cuerdas',[(a-.1,.7),(b-.3,1),(b+.2,.9)])
    vals(M,a,b,['F','G','C','G'],[[(81,2),(84,1)],[(83,2),(86,1)],[(88,2),(84,1)],[(86,3)]],'cuerdas',0,1.12,(b-a)/3 if b-a<4 else 1.05,'arpa',bajo='bajo',pad='cuerdas',vm=94)
    cc=(b-a)/12
    for i in range(12):M.n('timbal',a+i*cc,.3,(41,43,48,43)[i//3%4] if i%3==0 else 43,86 if i%3==0 else 52)
    a=z0('tarde');q=w('tarde',1);b=z1('tarde');M.ex('violin',[(a-.1,.8),(q-.1,.5),(q,0),(q+.05,0)])
    M.n('violin',a,q-a,79,74);M.n('lentas',a,q-a,55,58);M.n('lentas',a,q-a,60,54)
    M.n('piano',q+.02,3.,33,88);M.n('piano',q+.02,3.,40,64)
    st=wf('tarde',2)+.25;dd=(z0('secreto')+.6-st)/3
    for i,m in enumerate((64,60,57)):M.n('cello',st+dd*i,dd*1.02,m,80);M.n('piano',st+dd*i,1.8,m+12,44)
    a=z0('secreto')+.55;b=z1('secreto');vals(M,a,b,AC_T,TEMA,'piano',0,.82,1.6,'piano',vm=80)
    a=z0('luz');b=z1('luz');M.ex('lentas',[(a,.5),(a+1.5,.95),(b-.3,.8),(b,.4)]);vals(M,a,b,AC_T,TEMA,'violin',4,.92,1.9,'piano',bajo='cello',pad='lentas',vm=72)
    a=z0('campana');q=w('campana',5)-.1;b=z1('campana')
    for i in range(int((q-a)/.3)):M.n('pizz',a+.1+i*.3,.2,(57,64,60,64,56,64,59,64)[i%8],62);M.n('celesta',a+.25+i*.3,.4,(81,84,88,84,80,83,88,83)[i%8],34)
    M.ex('trem',[(q-.02,0),(q+.35,.15),(b+.2,1.),(b+.9,.0)]);[M.n('trem',q+.3,b-q+.5,m,80) for m in(52,59,64,68,74)]
    x=z0('fin');[M.n('piano',x+.12,3.,m,82) for m in(28,40,52)];M.n('timbal',x+.12,2,40,96)
    for i,m in enumerate((76,72,69,76,71,68,64)):M.n('caja',x+.45+i*.33,2.,m,82-i*2)
    [M.n('lentas',x+.3,DUR-x-.4,m,54) for m in(52,56,59)]
    # ---- EFECTOS
    tt(.05,z0('hospital')-.05,.085,.5,-.45)
    f(whoosh(.35),.03,.16);f(loza(.9),.06,.10,-.3);f(chorro(1.12),.12,.30,-.25);f(chorro(z1('tazas')-.25-1.95),1.95,.34,.2);f(whoosh(.3),1.42,.10)
    sa=w('silla',4);f(loza(.85),sa+.02,.16,-.3);r0,r1=w('silla',6),wf('silla',9)
    t=r0;i=0
    while t<r1:f(tic(i%2),t,.055,.1);i+=1;t+=.10
    f(whoosh(1.1,g=.7),r0,.16);f(whoosh(.5),sa-.15,.10)
    f(loza(1.5,.6),z0('foto')+1.45,.04,.2)
    tz=z0('telefono')
    for i in range(9):f(hoja(),tz+.22+i*(z1('telefono')-tz-1.0)/9,.15+.05*(i%2),-.3+.07*i)
    f(whoosh(.45,False),h-.05,.34);f(golpe(1.8),h,.62);q_=w('hospital',7);f(golpe(2.2),q_,.74)
    t=h+.35
    while t<q_-.3:f(latido(),t,.46);t+=.72
    t=z0('silencio')+.3
    while t<z1('silencio')-.4:f(latido(),t,.30);t+=1.0
    tt(z0('silencio')+.2,z1('cajon')-.62,.055,.25,.1)
    c=z0('cajon');f(madera(300,.5,.2),c+.42,.30);f(modos([1900,3100,4700],[.05,.03,.02],[.5,.4,.3],.3),c+.40,.12);ci=w('cajon',4)-.1;f(cajon(z1('cajon')-.2-ci),ci,.42);f(madera(82,1.4,.4),z1('cajon')-.2,.80);f(golpe(1.4),z1('cajon')-.18,.34)
    a=z0('pedido');f(whoosh(.6,False),a-.05,.22);L1=C['pedido']['l'][1][0]
    t=a+.5
    while t<L1:f(fade(np.sin(2*np.pi*880*T(.10)),.01,.03),t,.022,.4);t+=1.05
    p=z0('parado');f(modos([2150,3480,5230],[.012,.008,.005],[.6,.5,.3],.08),p+.42,.12);f(modos([1950,3280,4900],[.010,.007,.004],[.5,.4,.3],.08),p+1.06,.085)
    a=z0('taller');b=z1('taller');f(trueno(),a-.05,.55);amb(a,z1('arregla')-1.0,.10);f(lluvia(b-a+.3),a-.1,.16);pasos(a,b,.42);f(whoosh(.4),a-.12,.30)
    a=z0('arregla');b=z1('arregla');f(whoosh(.4),a-.12,.22);f(rac(b-a-1.1,1.,9,20),a+.15,.075,.1)
    for i in range(5):f(modos([3100+i*160,4900,7300],[.03,.02,.012],[.5,.4,.3],.2),a+.3+i*(b-a-1.3)/5,.075,(-.2,.25)[i%2])
    tt(b-.82,b,.24,.25);f(brillo(),b-.80,.13)
    a=z0('corre');b=z1('corre');f(whoosh(.4),a-.12,.30);pasos(a,b,.40);tt(a,b,.12,.25,.1)
    a=z0('tarde');q=w('tarde',1);f(madera(95,1.,.3),a+.02,.30);f(paso(False),a+.22,.34);f(paso(False),a+.50,.26);tt(a+.1,q-.12,.20,.25);f(golpe(2.6),q,.70)
    amb(z0('secreto')+.1,z1('luz'),.115);f(madera(210,.4,.15),z0('secreto')+.7,.10)
    for i in range(4):f(paso(True),w('luz',6)+i*.34,.13,.4-.05*i)
    a=z0('campana');q=w('campana',5)-.1;b=z1('campana');tt(a,b,.080,.5,-.3);tt(a+.17,q,.040,.44,.35);tt(a+.08,q,.035,.31,.1);f(campanita(),q-.42,.17,.25);f(puerta(),q+.02,.34);f(lluvia(b-q+.6),q+.1,.17);f(whoosh(.5),q-.1,.12);f(subida(b-q-.3),b-(b-q-.3),.10)
    x=z0('fin');f(golpe(2.4),x+.12,.50);f(whoosh(.4),x-.1,.26);tt(x+.55,DUR-.5,.17,.5)
else:
    k=vals(M,.05,z1('entra'),['Am','F','C','G'],TEMA,'clar',0,.90,1.45,'pizz',bajo='bajo',vm=74)
    k=vals(M,z0('pide'),z1('pide'),AC_F,FELIZ,'caja',0,.82,1.5,'pizz',vm=82)
    k=vals(M,z0('nombre'),z1('nombre')-.05,AC_F,FELIZ,'clar',2,.84,1.5,'pizz',bajo='cello',vm=72)
    c=w('clara',0);glis(c-.05,.55,[60,64,67,72,76,79,84,88,91],58);[M.n('lentas',c,z1('clara')-c,m,62) for m in(48,55,64,67)]
    g=z0('igual');g1=z1('igual');M.ex('lentas',[(0,.75),(g-.02,.75),(g,.3),(g+.9,1),(g1-.2,.8),(g1+.1,.5)]);[M.n('lentas',g+.05,g1-g,m,70) for m in(41,56,60,65,72)];M.n('timbal',g,1.6,41,88)
    for i,m in enumerate((84,80,77,72)):M.n('celesta',g+.35+i*.28,1.2,m,62-i*3)
    a=z0('puerta');b=z1('puerta');M.ex('cello',[(a,.6),(a+1,1),(b,.7)]);vals(M,a,b,['Am','F','C','E'],TEMA,'cello',0,.95,1.5,'piano',pad='lentas',vm=84,oct=-12)
    a=z0('cajon');b=z1('cajon')
    for i in range(int((b-a)/.27)):M.n('pizz',a+.05+i*.27,.2,(57,60,64,60,56,59,64,59)[i%8],70)
    glis(w('cajon',3)-.2,1.0,[57,60,64,69,72,76,81,84,88],50)
    a=z0('encuentra');vals(M,a,z1('encuentra'),AC_F,FELIZ,'caja',2,.86,1.7,'pizz',vm=84)
    a=z0('letra');b=z1('letra');M.ex('trem',[(a,0),(a+1.5,.2),(b-.2,.85),(b,.0)]);vals(M,a,b,['Am','F','Dm','E'],[[(76,3)],[(77,3)],[(74,3)],[(76,3)]],'piano',0,.86,(b-a)/3,'piano',vm=70);[M.n('trem',a+.4,b-a-.5,m,58) for m in(57,60,64)];M.n('timbal',w('letra',9),1.4,45,72)
    a=z0('nota');b=z1('nota');vals(M,a+.05,b,['C','G','F','C'],[[(76,2),(79,1)],[(74,2),(79,1)],[(77,2),(76,1)],[(72,3)]],'caja',0,.95,1.7,'arpa',pad='lentas',vm=88)
    a=z0('pregunta');b=z1('pregunta');M.ex('cuerdas',[(a,.45),(w('pregunta',4),.85),(b-.3,.75),(b+.1,.2)]);vals(M,a,b,['Am','F','Dm','E'],[[(72,2),(71,1)],[(69,3)],[(74,2),(72,1)],[(71,3)]],'cuerdas',0,.92,1.6,'piano',pad='cuerdas',vm=70)
    a=z0('respuesta');b=z1('respuesta');vals(M,a+.1,b,['Am','F'],[[(64,3)],[(60,3)]],'cello',0,.80,(b-a)/2,'piano',vm=76,patr=(0,2,3,2))
    a=z0('abrazo');b=z1('abrazo');M.ex('cuerdas',[(a,.6),(a+1.,1.),(b-.8,.95),(b,.55)]);nb=max(3,round((b-a)/1.35));ac=['F','G','C','Am','F','G'][:nb-1]+['C'];me=[[(81,2),(84,1)],[(83,2),(86,1)],[(88,2),(84,1)],[(84,2),(88,1)],[(89,2),(88,1)],[(86,3)]][:nb-1]+[[(84,3)]]
    vals(M,a+.02,b,ac,me,'cuerdas',0,1.12,(b-a)/nb,'arpa',bajo='bajo',pad='cuerdas',vm=94)
    for i,(t,d) in enumerate(compases(a+.02,b,(b-a)/nb)):[M.n('coro',t,d,m,58) for m in A[ac[i]][1]];M.n('timbal',t,.8,A[ac[i]][0],76);[M.n('violin',t+d/3*sum(l for _,l in me[i][:j]),d*l/3,m-12,64) for j,(m,l) in enumerate(me[i])]
    a=z0('cuerda');b=z1('cuerda')
    for i in range(int((b-.8-a)/.24)):M.n('pizz',a+.1+i*.24,.2,57+i*2 if i<9 else 74,56+i*3)
    [M.n('trem',b-.8,.85,m,60) for m in(55,59,62,67)]
    a=z0('vivo');b=z1('vivo');glis(a,.5,[60,64,67,72,76,79,84,88,91,96],72);M.ex('cuerdas',[(a-.02,.55),(a,1),(b,.9)])
    [M.n('cuerdas',a,b-a+.1,m,92) for m in(48,60,64,67,72,76)];M.n('timbal',a,1.4,48,108)
    for i in range(int((b-a)/.14)):M.n('celesta',a+.1+i*.14,.5,(84,88,91,96)[i%4],70)
    a=z0('mesa');b=z1('mesa');vals(M,a+.1,b,AC_F,FELIZ,'flauta',0,.98,1.42,'pizz',bajo='bajo',pad='lentas',vm=80)
    for i,(t,d) in enumerate(compases(a+.1,b,1.42)):[M.n('caja',t+d/3*j,.5,A[AC_F[i%8]][1][j-1]+24,52) for j in(1,2)]
    a=z0('enfrente');b=z1('enfrente');M.ex('cuerdas',[(a,.75),(b-1.2,1.),(b+1.,.8),(b+2.4,.0)]);mm=(b-a)/3
    vals(M,a,b-mm,['F','G'],[[(81,2),(84,1)],[(83,2),(86,1)]],'cuerdas',0,1.04,mm,'arpa',bajo='bajo',pad='cuerdas',vm=84)
    t=b-mm;[M.n('cuerdas',t,mm+2.2,m,84) for m in(48,60,64,67,72,79)];M.n('cuerdas',t,mm+2.2,84,86);M.n('timbal',t,1.4,48,78);glis(t,.9,[48,55,60,64,67,72,76,79,84,88],62);M.n('bajo',t,mm+1,36,80)
    x=z0('fin');cad=(DUR-x-.7)/9
    for i,m in enumerate((76,79,74,71,72,76,69,71,72)):M.n('caja',x+.35+i*cad,2.2,m,84-i)
    for i,(m) in enumerate((48,55,64,43,55,59,48,55,60)):M.n('piano',x+.35+i*cad,1.6,m,52)
    # ---- EFECTOS
    a=z0('entra');q=w('entra',6)-.12;f(campanita(),.0,.18,.25);f(puerta(),.02,.24);f(lluvia(q+.4),0,.15);f(whoosh(.35),.05,.12)
    for i in range(6):f(paso(True),.35+i*(q-.8)/6,.20,(-.1,.1)[i%2])
    tt(0,z0('puerta')-1.9,.060,.5,-.35);tt(.17,z0('igual'),.035,.44,.35);tt(.08,z0('igual'),.03,.31,.1)
    f(madera(260,.7,.2),z0('pide')+.12,.24,.2);f(loza(1.7,.5),z0('pide')+.10,.05,.2)
    f(rac(.9,1.,8,12),z0('nombre')+.9,.07,.1);f(brillo(),w('clara',0)+.05,.12)
    g=z0('igual');f(golpe(2.),g,.55);f(whoosh(.9,False),g+.35,.20);x_=modos([2650,4100,6200,1500],[.10,.07,.05,.06],[.6,.5,.3,.4],.5);f(x_,g+1.38,.20,.15);f(x_[:int(.3*SR)],g+1.55,.10,.2);f(x_[:int(.2*SR)],g+1.66,.05,.2)
    a=z0('puerta');f(lluvia(z1('puerta')-a+.5),a-.1,.17);f(trueno(2.4),a+.1,.22);f(latido(),w('puerta',5)-.1,.42);f(latido(),w('puerta',7)+.2,.34);f(latido(),w('puerta',7)+1.1,.34)
    a=z0('cajon');f(whoosh(.35),a-.12,.22);r0=w('cajon',3)-.35;f(cajon(wf('cajon',4)-r0,False),r0,.42);f(brillo(ns=(72,76,79,84,88)),wf('cajon',4)-.1,.10)
    f(papel(.5),z0('encuentra')+.05,.22);f(brillo(),w('encuentra',5)-.05,.10)
    a=z0('letra');f(papel(.7),a+.1,.20);f(papel(.4),w('letra',7)-.2,.22);f(lapiz(.55),w('letra',9)-.05,.20);f(golpe(1.8),w('letra',9)-.02,.40);tt(a,z1('letra'),.045,.5,-.3)
    a=z0('nota');f(whoosh(.8,False),a-.05,.22);f(lapiz(wf('nota',3)-w('nota',0)),w('nota',0),.13,.15);f(lapiz(wf('nota',4)-w('nota',4)),w('nota',4),.13,.1);tt(a+.1,z1('nota')-.1,.085,.25,.3)
    a=z0('pregunta');f(whoosh(.4),a-.1,.20);tt(a,z1('respuesta'),.040,.5,-.3)
    a=z0('abrazo');f(papel(.5,.8),a+.35,.16);f(golpe(1.8),a+.62,.40);q=w('abrazo',7)-.1;f(whoosh(.6),q-.2,.24);f(brillo(ns=(76,79,84,88)),q+.05,.09);f(whoosh(.5,False),wf('abrazo',9)+.02,.18)
    a=z0('cuerda');b=z1('cuerda');f(rac(b-a-.95,1.,7,13),a+.08,.24,.1);tt(b-.76,b,.26,.25)
    a=z0('vivo');b=z1('vivo');[f(campana(m,2.6),a+d_,g_,p_) for m,d_,g_,p_ in((72,.0,.12,-.4),(67,.22,.10,.4),(76,.40,.09,-.2),(60,.02,.12,.1),(79,.62,.08,.3),(72,.80,.09,-.3))];f(cucu(),a+.35,.13,-.4);f(cucu(),a+.95,.10,.4);f(brillo(),a,.16);tt(a,b,.12,.25);f(whoosh(.35),a-.12,.26)
    a=z0('mesa');q=w('mesa',5);f(chorro(max(.4,q-a-.4)),a+.4,.26,.2);f(loza(1.),w('mesa',6)+.02,.10,-.3);f(loza(1.12),w('mesa',6)+.12,.09,.3);tt(a,DUR-.5,.060,.5,-.4)
    f(loza(.95),z0('enfrente')+.3,.05,-.2);f(brillo(ns=(79,84,88,91)),w('enfrente',5)-.1,.07)
    f(golpe(2.),z0('fin')+.35,.22)
# ---- transiciones suaves en los demás cambios
suaves={1:['foto','telefono','silencio','secreto','luz'],2:['pide','nombre','encuentra','respuesta','mesa','enfrente','fin']}[n]
for s in suaves:f(whoosh(.42),z0(s)-.2,.09)
mus=M.toca(f'{D}/musica',DUR)
# nivel parejo entre tramos: los suaves suben un poco y los fuertes bajan un poco
from scipy.ndimage import maximum_filter1d,uniform_filter1d
mus*=.075/max(np.sqrt(np.mean(mus**2)),1e-6);hh=int(.02*SR);ee=np.sqrt(uniform_filter1d((mus**2).mean(1),hh)[::hh]);ee=np.sqrt(uniform_filter1d(ee**2,int(2.4/.02)))
gg=uniform_filter1d(np.clip((.062/np.maximum(ee,.004))**.62,.45,3.2),int(.8/.02));mus*=np.interp(np.arange(N),np.arange(len(gg))*hh,gg)[:,None];mus*=.072/max(np.sqrt(np.mean(mus**2)),1e-6)
fx=fx+eco(fx,1.3,.16)
vo=np.zeros((N,2));hay=os.path.exists(f'{D}/voz.npy')
if hay:
    pcm=np.load(f'{D}/voz.npy',allow_pickle=True)
    sala={1:{'hospital':(.9,.16),'pedido':(.8,.10)},2:{'nota':(1.5,.24)}}[n]
    for (a,b,who),x in zip(E['li'],pcm):
        x=np.asarray(x,float);s=next((s['id'] for s in E['sc'] if s['t0']-.01<=a<s['t1']),None);y=np.stack([x,x],1);d,g=sala.get(s,(.35,.045));z=np.concatenate([y,np.zeros((int(d*SR),2))]);z=z+eco(z,d,g);put(vo,z,a,1.)
# ---- la música baja cuando alguien habla
en=np.sqrt(np.clip(sosfilt(butter(1,9,fs=SR,output='sos'),(vo**2).mean(1)),0,None));du=np.clip(en/.05,0,1)
if not hay:
    du=np.zeros(N)
    for a,b,_ in E['li']:du[int(a*SR):int(b*SR)]=1
h=int(.012*SR);q=du[::h];q=maximum_filter1d(q,max(1,int(.34/.012)));q=uniform_filter1d(q,max(1,int(.16/.012)));du=np.interp(np.arange(N),np.arange(len(q))*h,q)[:,None]
mu2=mus*(1.10-.62*du);fx2=fx*(1.05-.42*du)
W_=[(a,b,t,quien,s['id']) for s in E['sc'] for a,b,t,quien in s['w']]
def claro():
    A_=bp(vo.mean(1)*1.4,300,4000);B_=bp((mu2*.92+fx2*.92).mean(1),300,4000);o=[]
    for a,b,*_ in W_:i,j=int(a*SR),max(int(b*SR),int(a*SR)+1200);o.append(20*np.log10((np.sqrt((A_[i:j]**2).mean())+1e-9)/(np.sqrt((B_[i:j]**2).mean())+1e-9)))
    return np.array(o)
if hay: # donde la música o un efecto tapa una palabra, baja solo ahí
    for _ in range(3):
        r=claro();q=np.zeros(N//h+2)
        for (a,b,*_x),v in zip(W_,r):
            if v<11:i,j=max(0,int((a-.05)*SR/h)),int((b+.05)*SR/h)+1;q[i:j]=np.maximum(q[i:j],min(16,11.6-v))
        q=uniform_filter1d(maximum_filter1d(q,3),7);g=10**(-np.interp(np.arange(N),np.arange(len(q))*h,q)/20)[:,None];mu2*=g;fx2*=g
x=mu2*.92+fx2*.92+vo*1.4
fin=int(.45*SR);x[-fin:]*=np.linspace(1,0,fin)[:,None]
pk=np.abs(x).max();print(f'{D}: {DUR:.2f} s  voz={"si" if hay else "no"}  pico {pk:.2f}  musica rms {np.sqrt((mu2**2).mean()):.3f}  efectos rms {np.sqrt((fx2**2).mean()):.3f}  voz rms {np.sqrt((vo**2).mean()):.3f}')
x=np.tanh(x*.92)/np.tanh(1.) if pk>1 else x
from scipy.io import wavfile
wavfile.write(f'{D}/mix.wav',SR,(np.clip(x,-1,1)*32767).astype(np.int16))
if hay:
    r=claro();k=np.argsort(r)[:6];print('claridad mínima (dB):',[(round(float(r[i]),1),W_[i][4],W_[i][2]) for i in k],' media',round(float(r.mean()),1))
