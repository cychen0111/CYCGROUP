"""handout.py 03 [04 ...] [mid] [final] : makes handouts/chNN.pdf, the two-language handout of a chapter, from lesson.js and terms.js,
and handouts/midterm.pdf and final.pdf, the review handouts, from assets/review.js. Also writes assets/pdfs.js, so run build.py afterwards.
Needs Chrome or Chromium with Playwright for Python, and:
  pip install segno pikepdf pypdfium2
  a fonts folder (FONTS, default ./fonts, not in git) with the files of the npm package @fontsource/noto-sans-tc; IBM Plex Sans installed"""
import asyncio,os,sys,re,json,http.server,threading,functools,segno,io,subprocess
import pypdfium2 as pdfium
from playwright.async_api import async_playwright
import pikepdf
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(H); FONTS=os.environ.get('FONTS',H+'/fonts'); OUT=R+'/handouts/'; SITE='https://cychen0111.github.io/CYCGROUP/optoelectronics/'; CHROME=os.environ.get('CHROME')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def serve():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=R)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s
def ids(a): return re.findall(r"id: '(\d+\.\d+)'",open(R+f'/ch{a}/lesson.js',encoding='utf-8').read())
def qr(u):
    b=io.BytesIO(); segno.make(u,error='m').save(b,kind='svg',border=0,xmldecl=False,svgns=True,omitsize=True,dark='#10243a'); return b.getvalue().decode()
def last(d):
    """share of the last page that is used"""
    f=pdfium.PdfDocument(d); pg=f[len(f)-1]; h=pg.get_height(); tp=pg.get_textpage(); low=min((tp.get_charbox(i)[1] for i in range(tp.count_chars()) if tp.get_charbox(i)[1]>16*72/25.4),default=h); return 1-(low-45)/(h-45-40)
def find(d,heads):
    """page numbers of the headings; the contents on page 1 do not count"""
    f=pdfium.PdfDocument(d); t=[re.sub(r'\s+','',f[i].get_textpage().get_text_range()) for i in range(len(f))]
    o={}
    for k,h in heads.items():
        p=[i+1 for i in range(1,len(t)) if re.sub(r'\s+','',h) in t[i]]; assert p,('heading not found',h); o[k]=p[0]
    return o
def kit(x):
    """the review handout of an exam"""
    c=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs');global.window={};for(const f of ['course','review'])eval(fs.readFileSync(process.argv[1]+'/assets/'+f+'.js','utf8'));const E=window.REVIEW.exam[process.argv[2]];console.log(JSON.stringify(E.ch.map(n=>[n,window.COURSE.ch[n-1].t[1]])))",R,x]))
    h={f'c{n}':f'Chapter {n} {t}' for n,t in c}; h.update(tf='Exercise 1: True or false',ca='Exercise 2: Calculations',an='Answers to Exercise 1')
    return (f'kit.html?exam={x}',{'mid':'midterm','final':'final'}[x]+'.pdf','光電科技導論 考前複習講義，中英對照',{'kit':SITE+f'review/?exam={x}'},h)
def listing():
    """assets/pdfs.js: every PDF with pages, size in MB and a version mark for its link"""
    import hashlib
    o={}
    for n in sorted(os.listdir(OUT)):
        if n.endswith('.pdf'): d=open(OUT+n,'rb').read(); o[n[:-4]]=[len(pdfium.PdfDocument(d)),round(len(d)/1e6,1),hashlib.md5(d).hexdigest()[:8]]
    open(R+'/assets/pdfs.js','w',encoding='utf-8').write('/* Made by tools/handout.py: file in handouts/ [pages, MB, version] */\nwindow.PDFS='+json.dumps(o,separators=(',',':'))+';\n')
async def pdf(jobs):
    """jobs: (page with its query, file name, description, {name: address} for the QR codes, {id: heading} whose page numbers go into the contents)"""
    os.makedirs(OUT,exist_ok=True); s=serve(); base=f'http://127.0.0.1:{s.server_port}/tools/print/'
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
        for page,out,meta,marks,*heads in jobs:
            best=None; first=0; pages={}
            for tight in ((0,0,1,1,2,2) if heads else range(3)):      # a last page with only a few lines: set the closing sections a little closer. With contents: each version twice, the second time with page numbers
                c=await b.new_context(viewport={'width':900,'height':1200}); x=await c.new_page(); err=[]; x.on('pageerror',lambda e:err.append(str(e))); x.on('requestfailed',lambda r:err.append(r.url))
                await c.route('**/__fonts/**',lambda r:r.fulfill(path=FONTS+'/'+r.request.url.split('/__fonts/')[1].split('?')[0]))
                await x.add_init_script('window.QRS='+json.dumps({k:qr(u) for k,u in marks.items()})+';window.PAGES='+json.dumps(pages))
                await x.goto(base+page+f'&tight={tight}'); await x.wait_for_function('window.READY',timeout=180000); await x.evaluate('document.fonts.ready'); await x.wait_for_timeout(300)
                d=await x.pdf(prefer_css_page_size=True,print_background=True,outline=True,tagged=True); title=await x.title(); rep=await x.evaluate('window.REPORT||[]'); await c.close(); n=len(pdfium.PdfDocument(d)); u=last(d)
                if heads and not pages: pages=find(d,heads[0]); continue
                if heads: assert find(d,heads[0])==pages,(out,'contents moved'); pages={}
                if best is None or n<best[1]: best=(d,n,u,tight)
                first=first or n
                if u>.3 or n<first: break
            d,n,u,tight=best; bad=[r for r in rep if any(isinstance(v,str) and v.isupper() and v for v in r[2:])]
            if err or bad: print('PROBLEM',out,err[:3],bad)
            if os.environ.get('V'): print(rep)
            with pikepdf.open(io.BytesIO(d)) as f:
                with f.open_metadata() as m: m['dc:title']=title; m['dc:creator']=['陳政營 Cheng-Ying Chen, NTOU']; m['dc:language']=['zh-TW','en']; m['dc:description']=meta
                f.Root.Lang=pikepdf.String('zh-TW'); f.save(OUT+out,compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate)
            print(out,n,'pages',os.path.getsize(OUT+out)//1024,'KB, last page',round(u*100),'% used, tight',tight,flush=True)
        await b.close()
if __name__=='__main__':
    asyncio.run(pdf([(f'handout.html?ch={a}',f'ch{a}.pdf','光電科技導論 中英對照講義',dict([(f'ch{a}',SITE+f'ch{a}/')]+[(i,SITE+f'ch{a}/#'+i) for i in ids(a)])) for a in sys.argv[1:] if a.isdigit()]+[kit(a) for a in sys.argv[1:] if a in('mid','final')])); listing()
