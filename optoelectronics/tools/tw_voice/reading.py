"""Text -> sound units with Taiwan readings. Dictionary: McBopomofo (MIT licence). words.txt overrides it."""
import os,re,collections,math
from pypinyin.constants import PINYIN_DICT
from pypinyin.contrib.tone_convert import to_initials,to_finals_tone3,to_tone3
from pypinyin.style.bopomofo import converter as BC
from .zipvoice import ID,MODELS
M=MODELS+'McBopomofo/Source/Data/'
# bopomofo -> pinyin table, built from every syllable pypinyin knows
_b={}
for v in PINYIN_DICT.values():
    for p in v.split(','):
        try: b=BC.to_bopomofo(p)
        except Exception: continue
        t=to_tone3(p,neutral_tone_with_five=True); 
        if re.fullmatch('[a-zü]+[1-5]',t) and re.search('[aeiouüv]',t) and not t.startswith('ng') and t[:2]!='hm': _b.setdefault(b.replace('˙','')+('˙' if t[-1]=='5' else ''),t)
def b2p(z):
    n='5' if '˙' in z else None; k=z.replace('˙','')
    if n: 
        r=_b.get(k+'˙') or _b.get(k); return r[:-1]+'5' if r else None
    return _b.get(z)
def _syl(z):  # all tones: strip mark, look up base, put tone back
    m={'ˊ':'2','ˇ':'3','ˋ':'4','˙':'5'}; t='1'; 
    for c,v in m.items():
        if c in z: t=v; z=z.replace(c,'')
    for s in ('','ˊ','ˇ','ˋ'):
        r=_b.get(z+s)
        if r: return r[:-1]+t
    return None
CH=collections.OrderedDict()
for l in open(M+'BPMFBase.txt',encoding='utf-8'):
    a=l.split()
    if len(a)>1 and len(a[0])==1: CH.setdefault(a[0],[]); p=_syl(a[1]); (p and p not in CH[a[0]]) and CH[a[0]].append(p)
DEF={}
for l in open(M+'heterophony1.list',encoding='utf-8'):
    a=l.split()
    if len(a)>1: DEF[a[0]]=_syl(a[1])
PH=collections.defaultdict(list)
for l in open(M+'BPMFMappings.txt',encoding='utf-8'):
    a=l.split()
    if len(a)==len(a[0])+1:
        p=[_syl(x) for x in a[1:]]
        if all(p): PH[a[0]].append(p)
FQ={}
for l in open(M+'phrase.occ',encoding='utf-8'):
    a=l.split()
    if len(a)==2: FQ[a[0]]=int(a[1])
OV={}   # words.txt: phrase -> pinyin list
for l in open(os.path.join(os.path.dirname(__file__),'words.txt'),encoding='utf-8'):
    l=l.split('#')[0].split()
    if l: assert len(l[0])==len(l)-1,l; OV[l[0]]=l[1:]
def reading(w):
    if w in OV: return OV[w]
    if w in PH:
        c=PH[w]
        if len(c)==1: return c[0]
        return max(c,key=lambda p:sum(x==DEF.get(h,CH.get(h,[''])[0]) for h,x in zip(w,p)))
    if len(w)==1: return [DEF.get(w) or (CH.get(w) or [None])[0]]
    return None
def seg(t):
    """best split by word frequency"""
    n=len(t); best=[(0,None)]+[(-1e9,None)]*n
    for i in range(n):
        for L in range(1,min(8,n-i)+1):
            w=t[i:i+L]
            if L>1 and w not in PH and w not in OV: continue
            f=FQ.get(w,0); sc=(6 if w in OV and L>1 else 0)+math.log(f+1.5)-16.0
            if best[i][0]+sc>best[i+L][0]: best[i+L]=(best[i][0]+sc,i)
    o=[]; i=n
    while i>0: j=best[i][1]; o.append(t[j:i]); i=j
    return o[::-1]
NUM='零一二三四五六七八九十百千萬億兩'
def sandhi(ws):
    """一/不 by the next tone across words, third tone inside a word"""
    fix={('什','she2'):'shen2',('怎','ze3'):'zen3',('波','po1'):'bo1'}
    o=[]; fl=[(h,fix.get((h,p),p),k,j,len(w)) for k,(w,r) in enumerate(ws) for j,(h,p) in enumerate(zip(w,r))]
    for i,(h,p,k,j,n) in enumerate(fl):
        nx=fl[i+1] if i+1<len(fl) else None; pv=fl[i-1][0] if i else ''
        if h=='一' and p=='yi1' and nx:
            big=nx[0] in '百千萬億'
            if pv in tuple('第之單逐唯統其萬專合十零二三四五六七八九點') or nx[0] in '零一二三四五六七八九十點月號' or (big and pv in tuple('百千萬億')): pass
            else: p='yi2' if nx[1][-1] in '45' else 'yi4'
        elif h=='不' and p in ('bu4','bu2') and nx: p='bu2' if nx[1][-1]=='4' else 'bu4'
        o.append([h,p,k])
    for i in range(len(o)-1):
        if o[i][2]==o[i+1][2] and o[i][1][-1]=='3' and o[i+1][1][-1]=='3': o[i][1]=o[i][1][:-1]+'2'
    return o
def toks(p):
    i=to_initials(p,strict=False); f=to_finals_tone3(p,strict=False,neutral_tone_with_five=True); r=([i+'0'] if i else [])+([f] if f else [])
    for x in r: assert x in ID,(p,r)
    return r
_E=None
def en(s):
    global _E
    if _E is None:
        import espeakng_loader; from phonemizer.backend.espeak.wrapper import EspeakWrapper
        EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
        from phonemizer.backend import EspeakBackend; _E=EspeakBackend('en-us',preserve_punctuation=True,with_stress=True)
    w=s.split()
    if len(w)>1 and all(len(q)==1 for q in w): return [c for q in w for c in en(q)+[' ']][:-1]   # letters are read one by one
    return [c for c in _E.phonemize([s],strip=True)[0] if c in ID]
P=str.maketrans('，。！？；：、',',.!?;:,')
def split_runs(t): return re.findall(r'[\u4e00-\u9fff]+|[A-Za-z][A-Za-z\' ]*[A-Za-z]|[A-Za-z]|[，。！？；：、]|\s+|.',t)
def g2p(t,detail=False):
    """returns tokens; detail also returns [(word, readings)]"""
    o=[]; D=[]
    for r in split_runs(t):
        if '\u4e00'<=r[0]<='\u9fff':
            ws=[(w,reading(w)) for w in seg(r)]; bad=[w for w,x in ws if not x or None in x]; assert not bad,(bad,t); D+=[(w,' '.join(x)) for w,x in ws]
            for h,p,k in sandhi(ws): o+=toks(p)
        elif re.match('[A-Za-z]',r):
            e=en(r); o+=([' '] if o and o[-1] not in ',.!?;: ' else [])+e+[' ']; D.append((r,''.join(e)))
        elif r in '，。！？；：、': 
            if o and o[-1]==' ': o.pop()
            o.append(r.translate(P))
        elif r.isspace(): pass
        else: raise ValueError(('unknown',r,t))
    while o and o[-1]==' ': o.pop()
    return (o,D) if detail else o
