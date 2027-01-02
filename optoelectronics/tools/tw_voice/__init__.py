"""speak(text, seconds=None, student=False) -> samples at 24 kHz, in the site's Taiwan-accent voices.
voice.npz (teacher, explains) and student.npz (asks) hold the sound features of synthetic reference voices and the sentence they say. No person's own voice is in them."""
import os,re,numpy as np
from .zipvoice import Zip,SR,ID
from . import reading as tw
from .spoken import norm
RATE=4.55   # syllables per second, pauses included
EN_SYL=lambda s:max(1,len(re.findall(r'[aeiouæɑɒɔəɚɛɜɪʊʌᵻ]+ː?',s)))
def units(t):
    """length of a line in syllables, pauses included"""
    u=0.
    for r in tw.split_runs(t):
        if '\u4e00'<=r[0]<='\u9fff': u+=len(r)
        elif re.match('[A-Za-z]',r): u+=.95*EN_SYL(''.join(tw.en(r)))+.2
        elif r in '，、：': u+=1.0
        elif r in '。！？；': u+=1.7
    return u-(1.7 if t[-1:] in '。！？；' else 1.0 if t[-1:] in '，、：' else 0)
def chunks(t,mx=80):
    """whole sentences together up to mx units, long sentences cut at commas"""
    s=[x for x in re.findall(r'[^。！？；]+[。！？；]?',t) if x.strip()]; o=[]
    for x in s:
        if units(x)>mx:
            p=re.findall(r'[^，：]+[，：]?',x); c=''; h=units(x)/2
            for q in p:
                if c and units(c)>=h*.8 and units(c+q)>h*1.1 and len(o)<99: o.append(c); c=''
                c+=q
            if c: o.append(c)
        elif o and units(o[-1]+x)<=mx and o[-1][-1] in '。！？；': o[-1]+=x
        else: o.append(x)
    return o
def trim(x,thr=.006,pad=.03):
    n=int(.005*SR); e=np.sqrt(np.convolve(x**2,np.ones(n)/n,'same')); i=np.where(e>thr)[0]; p=int(pad*SR)
    return x[max(0,i[0]-p):i[-1]+p] if len(i) else x[:0]
def level(x,rms=.09):
    r=np.sqrt(np.mean(x[np.abs(x)>.01]**2)+1e-9); x=x*(rms/r); m=np.abs(x).max()
    if m>.93: x=np.where(np.abs(x)>.7,np.sign(x)*(.7+.23*np.tanh((np.abs(x)-.7)/.23)),x)
    f=int(.008*SR); x=x.copy(); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); return x.astype(np.float32)
_z=None; _p={}
def speak(text,seconds=None,seed=0,student=False):
    global _z
    if _z is None: _z=Zip()
    v='student' if student else 'voice'
    if v not in _p: q=np.load(os.path.join(os.path.dirname(__file__),v+'.npz')); _p[v]=(q['mel'].astype(np.float32),[ID[t] for t in tw.g2p(str(q['text']))])
    cs=chunks(norm(text)); u=[units(c) for c in cs]; r=RATE if not seconds else min(max(sum(u)/max(.5,seconds-.30*(len(cs)-1)-.05),4.0),5.4); o=[]
    for c,n in zip(cs,u): o+=[level(trim(_z.gen(_p[v],tw.g2p(c),seed=seed,steps=4,guid=3,sec=n/r+.30)[0])),np.zeros(int(.30*SR),np.float32)]
    return np.concatenate(o[:-1])
