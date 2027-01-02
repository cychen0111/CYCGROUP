"""build.py: makes assets/slices.js, assets/review-data.js and every chapter's index.html, and renews the ?v= version strings. Run it after any change. Needs Node.js."""
import json,re,hashlib,subprocess,os,html
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
js="""const fs=require('fs');global.window={};global.PAL={};global.T=(a,b)=>a;const R='%s';eval(fs.readFileSync(R+'assets/course.js','utf8'));const o={};for(const c of window.COURSE.ch){eval(fs.readFileSync(R+c.d+'/lesson.js','utf8'));const L=window.LESSON;o[c.n]={d:c.d,t:c.t,lead:L.lead,s:L.slices.map(s=>[s.id,s.t[0],s.t[1],s.m,s.steps.length]),r:{f:L.sum,q:L.slices.filter(s=>s.q).map(s=>[s.id,s.q.q,s.q.o,s.q.a,s.q.w])}};}console.log(JSON.stringify(o));"""%R
D=json.loads(subprocess.check_output(['node','-e',js])); strip=lambda s:html.escape(re.sub(r'<[^>]+>','',s),quote=True)
open(R+'assets/slices.js','w').write('/* Made by a script from the lessons: [id, 中文, English, minutes, steps] */\nwindow.SLICES='+json.dumps({k:v['s'] for k,v in D.items()},ensure_ascii=False,separators=(',',':'))+';\n')
open(R+'assets/review-data.js','w').write('/* Made by a script from the lessons: f formulas [tex, 中文, English], q check questions [id, question, choices, answer, why] */\nwindow.RDATA='+json.dumps({k:v['r'] for k,v in D.items()},ensure_ascii=False,separators=(',',':'))+';\n')
H=lambda *f:hashlib.md5(b''.join(open(R+x,'rb').read() for x in f)).hexdigest()[:8]
base=H('assets/course.css','assets/course.js','assets/terms.js','assets/draw.js','assets/engine.js')
T=open(R+'tools/chapter.html').read()
for n,v in D.items():
    d=v['d']; h=T.replace('{{TITLE}}',strip(f"第 {n} 章 {v['t'][0]} | 光電科技導論")).replace('{{DESC}}',strip(v['lead'][0])).replace('{{A}}',H(d+'/audio/dur.js') if os.path.exists(R+d+'/audio/dur.js') else '0').replace('{{CH}}',d).replace('{{P}}',H('assets/pdfs.js'))
    h=h.replace('lesson.js?v={{V}}','lesson.js?v='+H(d+'/lesson.js')).replace('{{V}}',base); assert '{{' not in h; open(R+d+'/index.html','w').write(h)
for f,deps in (('index.html',{'course.css':'assets/course.css','home.css':'assets/home.css','course.js':'assets/course.js','slices.js':'assets/slices.js','pdfs.js':'assets/pdfs.js','home.js':'assets/home.js'}),('homework/index.html',{'course.css':'assets/course.css','homework.css':'assets/homework.css','course.js':'assets/course.js','bank.js':'homework/bank.js','homework.js':'assets/homework.js'}),('terms/index.html',{'course.css':'assets/course.css','terms.css':'assets/terms.css','course.js':'assets/course.js','slices.js':'assets/slices.js','terms.js':'assets/terms.js','terms-page.js':'assets/terms-page.js'}),('review/index.html',{'course.css':'assets/course.css','terms.css':'assets/terms.css','review.css':'assets/review.css','course.js':'assets/course.js','slices.js':'assets/slices.js','review-data.js':'assets/review-data.js','review.js':'assets/review.js','pdfs.js':'assets/pdfs.js','review-page.js':'assets/review-page.js'}),('refs/index.html',{'course.css':'assets/course.css','terms.css':'assets/terms.css','refs.css':'assets/refs.css','course.js':'assets/course.js','slices.js':'assets/slices.js','refs.js':'assets/refs.js','refs-read.js':'assets/refs-read.js','refs-page.js':'assets/refs-page.js'}),('reading/index.html',{'course.css':'assets/course.css','reading.css':'assets/reading.css','course.js':'assets/course.js','reading.js':'assets/reading.js'})):
    if not os.path.exists(R+f): continue
    s=open(R+f).read()
    for k,p in deps.items(): s,c=re.subn(r'((?:src|href)="[^"]*?'+re.escape(k)+r')\?v=\w+',lambda m:m.group(1)+'?v='+H(p),s); assert c==1,(f,k,c)
    open(R+f,'w').write(s)
print('pages',len(D),'slices',sum(len(v['s']) for v in D.values()),'base',base)
