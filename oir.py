# Oye cada línea con un reconocedor de voz y la compara con el guion
# python3 oir.py 1 -> la voz sola (p1/voz.npy)   |   python3 oir.py 1 video.mp4 -> el video terminado
# Necesita sherpa-onnx y este modelo, descomprimido en la carpeta asr/:
# https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2
import sys,os,json,subprocess,re,unicodedata,difflib,numpy as np,sherpa_onnx
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import resample_poly
B=os.path.dirname(os.path.abspath(__file__));M=B+'/asr/sherpa-onnx-whisper-small/small-'
n,wav=sys.argv[1],(sys.argv[2] if len(sys.argv)>2 else None)
E=json.loads(subprocess.check_output(['node','-e',f"const E=require('{B}/p{n}/story.js');console.log(JSON.stringify(E.lines.map(l=>[l.w,l.x,l.t0,l.t1])))"]))
if wav:
    sr=16000;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',wav,'-ac','1','-ar',str(sr),'-f','s16le','-'],check=True,stdout=subprocess.PIPE).stdout,np.int16).astype(np.float32)/32768;P=[x[max(0,int((a-.12)*sr)):int((b+.15)*sr)] for _,_,a,b in E]
else:P=[resample_poly(np.asarray(v,float),1,3).astype(np.float32) for v in np.load(f'{B}/p{n}/voz.npy',allow_pickle=True)]
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',language='es',task='transcribe',num_threads=2)
def oye(z):
    z=np.r_[np.zeros(4800,np.float32),z*(.5/max(1e-6,np.abs(z).max())),np.zeros(8000,np.float32)];s=rec.create_stream();s.accept_waveform(16000,z);rec.decode_stream(s);return s.result.text
N=lambda t:re.sub(r'[^a-zñ0-9 ]','',unicodedata.normalize('NFD',t.lower().replace('ñ','\1')).encode('ascii','ignore').decode().replace('\1','n')).split()
T=list(ThreadPoolExecutor(2).map(oye,P));ok=0;tot=0
for (w,x,_,_),t in zip(E,T):
    a,b=N(x),N(t);m=sum(k.size for k in difflib.SequenceMatcher(None,a,b).get_matching_blocks());ok+=m;tot+=len(a);print('bien ' if m==len(a) else 'OJO  ',w,x,'' if m==len(a) else '  ->  '+t.strip())
print(f'parte {n}: {ok} de {tot} palabras entendidas')
