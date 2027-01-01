"""narrate.py ch01 [ch02 ...]: makes the Chinese and English narration from the n:[中文, English] texts in lesson.js.
Only clips whose text changed are made again. Needs Node.js, ffmpeg and:
  pip install sherpa-onnx kokoro-onnx opencc-python-reimplemented numpy
  models folder (KOKORO, default ./models): kokoro-multi-lang-v1_1/ from the sherpa-onnx releases (Chinese voice 3),
  kokoro-v1.0.onnx and voices-v1.0.bin from the kokoro-onnx releases (English voice af_heart)"""
import sys,os,json,re,hashlib,subprocess,numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; B=os.environ.get('KOKORO',os.path.join(os.path.dirname(os.path.abspath(__file__)),'models')); VER='v1'; _zh=_en=_cc=None
JS="""const fs=require('fs'),vm=require('vm');const c={window:{},PAL:{},console,Math,wl:()=>'',clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,u)=>a+(b-a)*u,ease:u=>u,T:a=>a};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);const o={zh:{},en:{}},p=s=>s.replace(/\\{([^|{}]+)\\|([^{}]*)\\}/g,'$2');for(const s of c.LESSON.slices)s.steps.forEach((x,j)=>{o.zh[s.id+'-'+(j+1)]=p(x.n[0]);o.en[s.id+'-'+(j+1)]=p(x.n[1])});console.log(JSON.stringify(o));"""
# the Chinese voice skips unknown capitals, so spell them out
ABBR={'AI':'AI','YAG':'YAG','CMOS':'C moss','PIN':'P I N'}
def norm(s): return re.sub(r'[A-Z]{2,}(?![a-z])',lambda m:ABBR.get(m.group(0),' '.join(m.group(0))),s.replace('dBm','D B M').replace('1/f','F 分之一').replace('pn','P N'))
def zh(s):
    global _zh,_cc
    if _zh is None:
        import sherpa_onnx as so; from opencc import OpenCC; d=B+'/kokoro-multi-lang-v1_1'; _cc=OpenCC('tw2s')
        k=so.OfflineTtsKokoroModelConfig(model=d+'/model.onnx',voices=d+'/voices.bin',tokens=d+'/tokens.txt',data_dir=d+'/espeak-ng-data',dict_dir=d+'/dict',lexicon=d+'/lexicon-us-en.txt,'+d+'/lexicon-zh.txt')
        _zh=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=k,num_threads=2),rule_fsts=d+'/number-zh.fst',max_num_sentences=1))
    a=_zh.generate(_cc.convert(s),sid=3,speed=1.0); return np.array(a.samples,dtype=np.float32),a.sample_rate
def en(s):
    global _en
    if _en is None: from kokoro_onnx import Kokoro; _en=Kokoro(B+'/kokoro-v1.0.onnx',B+'/voices-v1.0.bin')
    x,sr=_en.create(s,voice='af_heart',speed=1.08,lang='en-us'); return x.astype(np.float32),sr
def trim(x,sr):
    i=np.where(np.abs(x)>.008)[0]; p=int(.05*sr)
    return x[max(0,i[0]-p):i[-1]+p] if len(i) else x
def split(l,s):
    if l=='zh': a=[t for t in re.split(r'(?<=[。！？；])',s) if t.strip()]
    else: a=[t.strip() for t in re.split(r'(?<=[.!?])\s+(?=[A-Z0-9])',s) if t.strip()]
    return [t for t in a if re.search(r'[A-Za-z0-9\u4e00-\u9fff]',t)]
def clip(l,s):
    parts=[]; sr=24000
    for t in split(l,s):
        x,sr=(zh if l=='zh' else en)(t); x=trim(x,sr)
        if not len(x) or np.abs(x).max()<.02: print('EMPTY',l,repr(t),flush=True); continue
        r=np.sqrt(np.mean(x[np.abs(x)>.01]**2)+1e-9); x=x*(.085/r); m=np.abs(x).max(); x=x*min(1,.92/m)
        f=int(.008*sr); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); parts+= [x,np.zeros(int(.30*sr),dtype=np.float32)]
    return np.concatenate([np.zeros(int(.12*sr),dtype=np.float32)]+parts[:-1]+[np.zeros(int(.15*sr),dtype=np.float32)]),sr
for ch in sys.argv[1:]:
    d=json.loads(subprocess.check_output(['node','-e',JS,R+ch+'/lesson.js'])); f=R+ch+'/audio/dur.js'; old={'zh':{},'en':{}}; dur={'zh':{},'en':{}}; made=0
    if os.path.exists(f): t=open(f).read(); old=json.loads(t[t.index('{'):t.rindex('}')+1])
    for l in ('zh','en'):
        p=R+ch+'/audio/'+l+'/'; os.makedirs(p,exist_ok=True)
        for k,s in d[l].items():
            if l=='zh': s=norm(s)
            h=hashlib.md5((VER+l+s).encode()).hexdigest()[:8]
            if old[l].get(k,[0,0])[1]==h and os.path.exists(p+k+'.mp3'): dur[l][k]=old[l][k]; continue
            x,sr=clip(l,s); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a','48k','-ar','24000',p+k+'.mp3'],input=(np.clip(x,-1,1)*32767).astype('<i2').tobytes(),check=True)
            dur[l][k]=[round(len(x)/sr,1),h]; made+=1; print(ch,l,k,flush=True)
        for x in os.listdir(p):
            if x[:-4] not in d[l]: os.remove(p+x)
    open(f,'w').write('window.DUR='+json.dumps(dur,separators=(',',':'))+';\n'); print(ch,'made',made)
