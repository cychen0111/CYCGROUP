"""Numbers, units and abbreviations -> words, the way they are said in Taiwan."""
import re
D='零一二三四五六七八九'
def integer(n):
    n=int(n)
    if n==0: return '零'
    if n>=10000: 
        a,b=divmod(n,10000); return ('兩' if a==2 else integer(a))+'萬'+('' if b==0 else ('零' if b<1000 else '')+integer(b))
    o=''; z=False
    for u,c in ((1000,'千'),(100,'百'),(10,'十'),(1,'')):
        q,n=divmod(n,u)
        if q: o+=('零' if z else '')+('兩' if q==2 and u>=100 else D[q])+c; z=False
        elif o: z=True
    return o[1:] if o.startswith('一十') else o
MEAS='公尺公里公分公斤毫米微米奈米奈秒兆倍個種片片次組條層秒分小時天年位元瓦安伏赫度級步支張圈對項段格點色道束面根萬億'
def digits(t):
    t=re.sub(r'(\d{4})(?=年)',lambda m:''.join(D[int(c)] for c in m.group(1)),t)
    def f(m):
        s=m.group(0); nx=t[m.end():m.end()+2].strip(); pv=t[:m.start()].rstrip()[-1:]
        if '.' in s: a,b=s.split('.'); return integer(a)+'點'+''.join(D[int(c)] for c in b)
        if s=='2' and nx and (nx[:2] in ('公尺','公里','公分','毫米','微米','奈米','奈秒','小時','個位') or nx[0] in '倍個種片次組條層秒分天瓦位級步支張圈對項段兆萬億道束面根微奈毫公') and pv!='第': return '兩'
        return integer(s)
    return re.sub(r'\d+(?:\.\d+)?',f,t)
LET={'CMOS':'C moss','YAG':'yag','ASCII':'askey','JASCO':'jasco','PIN':'P I N','GaN':'G A N'}
def letters(t):
    t=re.sub(r'(?<![A-Za-z])dBm(?![A-Za-z])','D B M',t); t=re.sub(r'(?<![A-Za-z])dB(?![A-Za-z])','D B',t); t=re.sub(r'(?<![A-Za-z])pn(?![A-Za-z])','P N',t); t=re.sub(r'(?<![A-Za-z])OK(?![A-Za-z])','O K',t)
    return re.sub(r'(?<![A-Za-z])[A-Z]{2,}(?:\d)?(?![A-Za-z])',lambda m:LET.get(m.group(0)) or ' '.join(m.group(0)),t)
def norm(t):
    t=t.replace('1/f','f 分之一').replace('F1.8','F 一點八').replace('3a','三 A').replace('第3R級','第三 R 級').replace('第3B級','第三 B 級')
    t=re.sub(r'(\d+(?:\.\d+)?)\s*%',lambda m:'百分之'+('百' if m.group(1)=='100' else digits(m.group(1))),t)
    t=digits(t); t=letters(t); t=re.sub(r'[「」『』《》“”"]','',t); t=re.sub(r'\s*([，。！？；：、])\s*',r'\1',t)
    t=re.sub(r'(?<=[\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])','',t); return t.strip()
