"""narrate.py ch01 [ch02 ...]: makes the Chinese and English narration from the n:[中文, English] texts in lesson.js.
A dialogue has one turn per line, each starting with 學生： or 老師： (Student: or Teacher:). The student gets the second voice.
Only clips whose text, or whose words in tw_voice/words.txt, changed are made again. Needs Node.js, ffmpeg and:
  pip install numpy scipy onnxruntime pypinyin phonemizer-fork espeakng-loader kokoro-onnx
  a models folder (VOICE_MODELS, default ./models, not in git) with
    Chinese, Taiwan accent: sherpa-onnx-zipvoice-distill-int8-zh-en-emilia/ and vocos_24khz.onnx from the k2-fsa/sherpa-onnx releases,
                            McBopomofo/ = git clone https://github.com/openvanilla/McBopomofo (readings used in Taiwan)
    English: kokoro-v1.0.onnx and voices-v1.0.bin from the kokoro-onnx releases (voices af_heart and, for a student, am_michael)"""
import sys,os,json,re,hashlib,subprocess,numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'; H=os.path.dirname(os.path.abspath(__file__)); B=os.environ.setdefault('VOICE_MODELS',os.path.join(H,'models')); VER={'zh':'tw1','en':'v1'}; _en=None
WORDS=sorted(a for a in (l.split('#')[0].split() for l in open(H+'/tw_voice/words.txt',encoding='utf-8')) if a)
JS="""const fs=require('fs'),vm=require('vm');const c={window:{},PAL:{},console,Math,wl:()=>'',clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,u)=>a+(b-a)*u,ease:u=>u,T:a=>a};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);const o={zh:{},en:{}},p=s=>s.replace(/\\{([^|{}]+)\\|([^{}]*)\\}/g,'$2');for(const s of c.LESSON.slices)s.steps.forEach((x,j)=>{o.zh[s.id+'-'+(j+1)]=p(x.n[0]);o.en[s.id+'-'+(j+1)]=p(x.n[1])});console.log(JSON.stringify(o));"""
def mark(l,s): return hashlib.md5((VER[l]+l+s+(''.join('|'+' '.join(w) for w in WORDS if w[0] in s) if l=='zh' else '')).encode()).hexdigest()[:8]
WHO=re.compile(r'^(學生|老師|Student|Teacher)\s*[：:]\s*')
def turns(s): return [(m.group(1)[0] in '學S',t[m.end():]) if (m:=WHO.match(t)) else (False,t) for t in (s.split('\n') if WHO.match(s) else [s])]   # [(student speaks, text)]
def zh(s,student=False):
    import tw_voice; return tw_voice.speak(s,student=student),tw_voice.SR
def en(s,student=False):
    global _en
    if _en is None: from kokoro_onnx import Kokoro; _en=Kokoro(B+'/kokoro-v1.0.onnx',B+'/voices-v1.0.bin')
    x,sr=_en.create(s,voice='am_michael' if student else 'af_heart',speed=1.08,lang='en-us'); return x.astype(np.float32),sr
def trim(x,sr):
    i=np.where(np.abs(x)>.008)[0]; p=int(.05*sr)
    return x[max(0,i[0]-p):i[-1]+p] if len(i) else x
def split(l,s):
    if l=='zh': return [s]   # tw_voice makes its own pauses
    return [t for t in (t.strip() for t in re.split(r'(?<=[.!?])\s+(?=[A-Z0-9])',s)) if re.search(r'[A-Za-z0-9]',t)]
def clip(l,s):
    """-> samples, rate, and for a dialogue the second at which each turn starts"""
    sr=24000; out=[np.zeros(int(.12*sr),dtype=np.float32)]; at=[]
    for who,u in turns(s):
        at.append(round(sum(map(len,out))/sr,2))
        for t in split(l,u):
            x,sr=(zh if l=='zh' else en)(t,who); x=trim(x,sr)
            if not len(x) or np.abs(x).max()<.02: print('EMPTY',l,repr(t),flush=True); continue
            r=np.sqrt(np.mean(x[np.abs(x)>.01]**2)+1e-9); x=x*(.085/r); m=np.abs(x).max(); x=x*min(1,.92/m)
            f=int(.008*sr); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); out+=[x,np.zeros(int(.30*sr),dtype=np.float32)]
    return np.concatenate(out[:-1]+[np.zeros(int(.15*sr),dtype=np.float32)]),sr,at
for ch in sys.argv[1:]:
    d=json.loads(subprocess.check_output(['node','-e',JS,R+ch+'/lesson.js'])); f=R+ch+'/audio/dur.js'; old={'zh':{},'en':{}}; dur={'zh':{},'en':{}}; made=0
    if os.path.exists(f): t=open(f).read(); old=json.loads(t[t.index('{'):t.rindex('}')+1])
    for l in ('zh','en'):
        p=R+ch+'/audio/'+l+'/'; os.makedirs(p,exist_ok=True)
        for k,s in d[l].items():
            h=mark(l,s)
            if old[l].get(k,[0,0])[1]==h and os.path.exists(p+k+'.mp3'): dur[l][k]=old[l][k]; continue
            x,sr,at=clip(l,s); subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-codec:a','libmp3lame','-b:a','48k','-ar','24000',p+k+'.mp3'],input=(np.clip(x,-1,1)*32767).astype('<i2').tobytes(),check=True)
            dur[l][k]=[round(len(x)/sr,1),h]+([at] if len(at)>1 else []); made+=1; print(ch,l,k,flush=True)
        for x in os.listdir(p):
            if x[:-4] not in d[l]: os.remove(p+x)
    open(f,'w').write('window.DUR='+json.dumps(dur,separators=(',',':'))+';\n'); print(ch,'made',made)
