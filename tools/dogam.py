# 식물도감 그림: 앱의 식물을 색연필 그림(c-)과 색연필 그림자(s-)로 뽑음. 식물 그림(char.js)을 고치면 다시 돌리기
import re,os,http.server,threading,functools,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
R='/home/claude/korece_turkce_topik';OUT=R+'/dogam/'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1',8996),functools.partial(H,directory=R)).serve_forever,daemon=True).start()
SRC=open(R+'/app.js').read().rstrip()[:-1]+'\nwindow.EVX=s=>eval(s);\n}'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':780});g.route('**/app.js*',lambda r:r.fulfill(body=SRC,content_type='application/javascript'))
    g.goto('http://127.0.0.1:8996/index.html');g.wait_for_timeout(1500)
    BAKE="""async([svg,w,h,o])=>{svg=svg.replace(/<svg /,'<svg width="'+w+'" height="'+h+'" ');if(!/xmlns=/.test(svg))svg=svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);PC.bake(c,o);return c.toDataURL('image/png')}"""
    A=lambda l,pet='',r='':g.evaluate("s=>EVX(s)",f"(()=>{{const x=art({l},'{pet}','{r}','');return x.slice(x.indexOf('<svg'),x.lastIndexOf('</svg>')+6)}})()")
    def save(d,f,crop=False,q=88,size=None):
        im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])))
        if crop:im=im.crop(im.getbbox())
        if size:im.thumbnail(size)
        if f=='hak-harita':im=im.convert('RGB')
        im.save(OUT+f+'.webp',quality=q,method=6);print(f,im.size)
    BIMG="""async([d,w,h,o])=>{const im=new Image();im.src=d;await im.decode();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);if(o)PC.bake(c,o);return c.toDataURL('image/png')}"""
    g.set_viewport_size({'width':1100,'height':1200})
    def shot(*a,sil=False):
        svg=A(*a)
        if sil:svg=re.sub(r'<circle[^>]* r="(\d+(?:\.\d+)?)"[^>]*/>',lambda m:'' if float(m[1])>=60 else m[0],svg)
        g.evaluate("""s=>{document.documentElement.style.background=document.body.style.background='transparent';[...document.body.children].forEach(e=>e.style.display='none');let d=document.getElementById('zz')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'zz'}));d.style.cssText='position:fixed;left:0;top:0;width:1100px;height:1200px;z-index:99999;display:block;overflow:visible';d.className='mascot';d.innerHTML=s;const v=d.firstChild;v.style.cssText='width:660px;height:770px;position:absolute;left:220px;top:330px;transform:none;animation:none;overflow:visible';v.setAttribute('overflow','visible');document.getAnimations().forEach(x=>{try{x.cancel()}catch(e){}})}""",svg)
        g.wait_for_timeout(120);r=g.screenshot(clip={'x':0,'y':0,'width':1100,'height':1200},omit_background=True)
        im=Image.open(io.BytesIO(r));bb=im.getbbox()
        if min(bb[0],bb[1],1100-bb[2],1200-bb[3])<=1:print('EDGE',a,bb)
        im=im.crop(bb);o=io.BytesIO();im.save(o,'PNG');return 'data:image/png;base64,'+base64.b64encode(o.getvalue()).decode(),im.size
    import re,json
    B=json.loads(re.sub(r"(\w+):\[",r'"\1":[',re.search(r'ROUTE_BRANCHES=(\{.*?\n  \});',open(R+'/char.js').read(),re.S)[1]).replace("'",'"'))
    F={'petal':['sunflower','rose','hibiscus'],'mushroom':['matsutake','horn','reishi'],'succulent':['undulata','euphorbia','cactus'],'clover':['lucky','silver','crimson'],'berry':['strawberry','blueberry','raspberry'],'tree':['oak','willow','ginkgo']}
    A=lambda l,pet='',r='',br='':g.evaluate("s=>EVX(s)",f"(()=>{{const x=art({l},'{pet}','{r}','{br}');return x.slice(x.indexOf('<svg'),x.lastIndexOf('</svg>')+6)}})()")
    os.makedirs(OUT,exist_ok=True);from PIL import ImageFilter
    def bake(im,o):
        b=io.BytesIO();im.save(b,'PNG');d='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
        q=g.evaluate(BIMG,[d,im.width,im.height,o]);return Image.open(io.BytesIO(base64.b64decode(q.split(',')[1]))).convert('RGBA')
    def put(n,*a):
        d,_=shot(*a);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');k=min(230/im.width,250/im.height)
        bake(im.resize((max(1,int(im.width*k)),max(1,int(im.height*k))),Image.LANCZOS),{'wob':.7,'line':.5}).save(OUT+'c-'+n+'.webp',quality=70,method=6)
        d,_=shot(*a,sil=True);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');al=im.split()[3].point(lambda v:0 if v<185 else 255);al=al.crop(al.getbbox());k=min(230/al.width,250/al.height);al=al.resize((max(1,int(al.width*k)),max(1,int(al.height*k))),Image.LANCZOS)
        # 위는 밝고 아래는 어두운 초록 → 색연필 결이 보이게
        g0=Image.linear_gradient('L').resize(al.size);sh=Image.merge('RGB',[g0.point(lambda v,a=a,b=b:int(a+(b-a)*v/255)) for a,b in((92,58),(116,78),(100,68))]);sh.putalpha(al)
        bake(sh,{'wob':.7,'line':.5}).save(OUT+'s-'+n+'.webp',quality=66,method=6)
    put('seed',1);put('sprout',2)
    for f,rs in F.items():
        put(f+'-3',3,f);put(f+'-6',6,f)
        for r in rs:
            put(r,10,f,r)
            for x in B[r]:put(x[0]+'-15',15,f,r,x[0]);put(x[0]+'-20',20,f,r,x[0])
        print(f,flush=True)
    b.close()
