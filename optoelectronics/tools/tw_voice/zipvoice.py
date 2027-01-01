"""ZipVoice (distilled, Apache-2.0) on onnxruntime, with control over sound units, length and seed."""
import os, numpy as np, onnxruntime as ort
MODELS=os.path.join(os.environ.get('VOICE_MODELS',os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'models')),''); D=MODELS+'sherpa-onnx-zipvoice-distill-int8-zh-en-emilia/'; SR=24000; NF=1024; HOP=256; NM=100
ID={l.rstrip('\n').split('\t')[0]:int(l.rstrip('\n').split('\t')[1]) for l in open(D+'tokens.txt',encoding='utf-8') if '\t' in l}
WIN=(.5-.5*np.cos(2*np.pi*np.arange(NF)/NF)).astype(np.float32)
def istft(S):
    T=S.shape[1]; fr=np.fft.irfft(S.T,n=NF,axis=1)*WIN; L=NF+HOP*(T-1); o=np.zeros(L); w=np.zeros(L)
    for i in range(T): o[i*HOP:i*HOP+NF]+=fr[i]; w[i*HOP:i*HOP+NF]+=WIN**2
    o=o/np.maximum(w,1e-8); return o[NF//2:-(NF//2)].astype(np.float32)
class Zip:
    def __init__(s,threads=2):
        o=ort.SessionOptions(); o.intra_op_num_threads=threads; o.inter_op_num_threads=1; f=lambda p:ort.InferenceSession(p,o,providers=['CPUExecutionProvider'])
        s.e=f(D+'encoder.int8.onnx'); s.d=f(D+'decoder.int8.onnx'); s.v=f(MODELS+'vocos_24khz.onnx')
    def gen(s,pr,tokens,sec=None,speed=1.0,steps=4,tshift=.5,guid=1.0,seed=0):
        F,pt=pr; ids=[ID[t] for t in tokens]; P=len(F); per=P/len(pt)
        if sec: speed=per*(len(pt)+len(ids))/(P+sec*SR/HOP)   # the model spreads prompt and new text over the whole length
        c=s.e.run(None,{'tokens':np.array([ids],np.int64),'prompt_tokens':np.array([pt],np.int64),'prompt_features_len':np.array(P,np.int64),'speed':np.array(speed,np.float32)})[0]; T=c.shape[1]
        x=np.random.default_rng(seed).standard_normal((1,T,NM)).astype(np.float32); sc=np.zeros((1,T,NM),np.float32); sc[0,:P]=F; t=np.linspace(0,1,steps+1); t=tshift*t/(1+(tshift-1)*t)
        for i in range(steps): x=x+s.d.run(None,{'t':np.array(t[i],np.float32),'x':x,'text_condition':c,'speech_condition':sc,'guidance_scale':np.array(guid,np.float32)})[0]*np.float32(t[i+1]-t[i])
        m=(x[:,P:]/.1).transpose(0,2,1); g,a,b=s.v.run(None,{'mels':m.astype(np.float32)}); return istft(g[0]*(a[0]+1j*b[0])),speed
