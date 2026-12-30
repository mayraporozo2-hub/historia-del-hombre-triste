import re,os,json,numpy as np,onnxruntime as ort
B_=os.path.dirname(os.path.abspath(__file__))
C=json.load(open(B_+'/config.json'));VO=C['vocab'];VX=C['voices'];SR=C['sample_rate']
S=ort.InferenceSession(B_+'/paradee_int8.onnx',providers=['CPUExecutionProvider'])
AT=set('mi me y en su a le la el de al se lo los las que con para te tu por un del nos sus si o e'.split())
V='aeiouáéíóúü'
def ipa(w):
    raw=w.lower();w=re.sub(r'[^a-záéíóúüñ]','',raw)
    if w=='adn':w='adeéne'
    if w=='y':return 'i'
    o=[];i=0;n=len(w);ac=dict(zip('áéíóúü','aeiouu'))
    while i<n:
        c=w[i];x=w[i+1] if i+1<n else '';pv=w[i-1] if i else '';iv=bool(pv) and pv in V
        nxv=bool(x) and x in V
        if c in V:
            b=ac.get(c,c);acc=c in 'áéíóú'
            if c in 'iu' and x and x in V and not(c=='u' and x in 'u') :o.append(('j' if c=='i' else 'w',0,0))
            elif c in 'iu' and pv and pv in 'aeoáéó':o.append(('ɪ' if c=='i' else 'ʊ',0,0))
            else:o.append((b,1,acc))
        elif c=='q':o.append(('k',0,0));i+=1
        elif c=='c':
            if x=='h':o.append(('ʧ',0,0));i+=1
            else:o.append(('s' if x and x in 'eiéí' else 'k',0,0))
        elif c=='g':
            if x and x in 'eiéí':o.append(('x',0,0))
            else:
                o.append(('ɣ' if iv else 'ɡ',0,0))
                if x=='u' and i+2<n and w[i+2] in 'eiéí':i+=1
        elif c=='j':o.append(('x',0,0))
        elif c=='z':o.append(('s',0,0))
        elif c=='h':pass
        elif c=='l' and x=='l':o.append(('ʝ',0,0));i+=1
        elif c=='y':o.append(('ʝ',0,0) if i<n-1 else ('ɪ',0,0))
        elif c=='ñ':o.append(('ɲ',0,0))
        elif c=='r':
            if x=='r':o.append(('r',0,0));i+=1
            else:o.append(('r' if i==0 or pv in 'nls' else 'ɾ',0,0))
        elif c in 'bv':o.append(('β' if iv and (nxv or x in 'rl') else 'b',0,0))
        elif c=='d':o.append(('ð' if iv or (pv=='r') else 'd',0,0))
        elif c=='n':o.append(('ŋ' if x and x in 'cgjkq' and not(x=='c' and i+2<n and w[i+2] in 'eihéí') else 'n',0,0))
        elif c=='x':o+= [('k',0,0),('s',0,0)]
        else:o.append((c,0,0))
        i+=1
    vs=[k for k,p in enumerate(o) if p[1]];st=[k for k in vs if o[k][2]]
    if not st and vs:st=[vs[-1] if len(vs)==1 or w[-1] not in 'aeiouns' else vs[-2]]
    if w in AT:st=[]
    return ''.join(('ˈ' if k in st else '')+p[0] for k,p in enumerate(o))
def phon(t):
    out=[]
    for w in t.split():
        m=re.search(r'[.,:;?!…]+',re.sub(r'[»«¿¡]','',w));out.append(ipa(w)+(m.group(0)[-1] if m else ''))
    return ' '.join(out)
def tts(p,voice='em_alex',speed=1.,seed=0):
    ids=[0]+[VO[c] for c in p if c in VO]+[0];miss={c for c in p if c not in VO}
    x=S.run(None,{'input_ids':np.array([ids],np.int64),'speed':np.array([speed],np.float32),'voice':np.array([VX.index(voice)],np.int64)})[0][0]
    return x.astype(float),miss
if __name__=='__main__':
    for t in ['La suegra de Renata la odió durante doce años.','Y en el testamento le dejó solo esto: una llave.','¿Vendiste qué, Julián? La dueña soy yo.']:
        p=phon(t);print(p)
        for v in VX:
            x,m=tts(p,v);print('  ',v,round(len(x)/SR,2),m,'rms',round(float(np.sqrt((x**2).mean())),3),'pk',round(abs(x).max(),2))
