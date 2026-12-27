#!/usr/bin/env python3
# 덩이점프 그림 -> jump/*.webp, 지붕 고양이 먼 풍경 -> jump/cr-*.webp   (실행: python3 tools/oyun_art.py [이름 ...])
import io,sys,pathlib
from PIL import Image,ImageFilter
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent
def golge(m,k,tip):  # 부드러운 그림자(발판) 또는 옅은 빛(밤하늘에서 잘 보이게)
    a=m.getchannel('A');z=Image.new('RGBA',m.size,(255,255,255,0) if tip=='isik' else (20,16,50,0));b=a.filter(ImageFilter.GaussianBlur(1.6*k if tip=='isik' else 1.8*k)).point(lambda v:int(min(255,v*(.95 if tip=='isik' else .55))))
    s=Image.new('L',m.size,0);s.paste(b,(0,0 if tip=='isik' else int(1.8*k)));z.putalpha(s);z.alpha_composite(m);return z
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print('HATA',e));g.set_content('<body style="margin:0;background:transparent"></body>')
    for f in('kedi','scenes'):g.add_script_tag(path=str(R/f'{f}.js'))
    v=(R/'manzara.js').read_text().replace('window.MANZARA={','window.MANZARA={_:{galata:galata,evler:evler,vapur:vapur,bayrak:bayrak,kizKule:kizKule,camii:camii,kosk:kosk,okul:okul},',1)
    g.add_script_tag(content=v);g.add_script_tag(path=str(R/'tools/oyun_art.js'));names=g.evaluate('Object.keys(ART)')
    for n in names:
        if len(sys.argv)>1 and n not in sys.argv[1:]:continue
        o=g.evaluate('n=>{const o=ART[n];return{w:o.w,h:o.h,k:o.k,p:o.p||0,bg:o.bg||0,t:o.isik?"isik":o.golge?"golge":"",q:o.q||0}}',n);P=o['p'];W=round((o['w']+P*2)*o['k']);H=round((o['h']+P*2)*o['k'])
        g.set_viewport_size({'width':W,'height':H})
        g.evaluate('''([n,P,W,H])=>{const o=ART[n];document.body.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" style="display:block" width="${W}" height="${H}" viewBox="${-P} ${-P} ${o.w+P*2} ${o.h+P*2}">${o.b}</svg>`}''',[n,P,W,H])
        m=Image.open(io.BytesIO(g.screenshot(omit_background=True)))
        if o['bg']:m=m.convert('RGB')
        elif o['t']:m=golge(m.convert('RGBA'),o['k'],o['t'])
        yol=R/'jump'/f'{n}.webp';m.save(yol,quality=o['q'] or (74 if o['bg'] else 80),method=6,alpha_quality=90);print(n,m.size,yol.stat().st_size//1024,'KB',end=' · ')
