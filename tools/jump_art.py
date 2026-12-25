#!/usr/bin/env python3
# 덩이점프 그림: SVG -> pencil.js 색연필 질감 -> jump/*.webp   (실행: python3 tools/jump_art.py [이름])
import io
from PIL import Image
import base64,math,random,sys,pathlib
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent;OUT=R/'jump'
ART={}  # 이름: (가로, 세로, 배율, svg 속, 투명?)
def add(n,w,h,k,b,bg=False,**o):ART[n]=(w,h,k,b,bg,o)
# ---------- 덩이 ----------
BR='#4a3220'
def deongi(eye='open',mouth='smile',arms='down',feet='stand',extra=''):
    A={'down':'M56 158Q43 164 41 176M122 156Q136 163 138 175','up':'M57 142Q42 130 38 112M121 140Q137 128 142 110','out':'M55 150Q40 146 28 138M123 148Q139 144 152 136','cheer':'M57 140Q46 122 50 104M121 138Q133 121 130 103'}[arms]
    F={'stand':[(76,195,0),(104,195,0)],'w1':[(68,192,18),(110,196,-6)],'w2':[(74,196,6),(114,191,-18)],'jump':[(72,198,28),(104,200,24)],'fall':[(68,196,-24),(112,196,24)]}[feet]
    s=''.join(f'<ellipse cx="{x}" cy="{y}" rx="12" ry="7" transform="rotate({r} {x} {y})" fill="#d8202f" stroke="{BR}" stroke-width="2.4"/>' for x,y,r in F)
    s+=f'<path d="{A}" stroke="{BR}" stroke-width="6.5" fill="none" stroke-linecap="round"/>'
    s+=f'<path d="M91 96C52 107 48 152 67 177C87 201 121 178 126 148C128 124 110 103 91 96Z" fill="#c4965a" stroke="{BR}" stroke-width="3"/><path d="M117 122C123 146 112 172 92 184Q118 176 125 148Q126 134 117 122Z" fill="#9a6d3c" opacity=".8"/><path d="M84 108C66 119 60 140 66 158Q72 130 92 109Z" fill="#e8c78f"/><path d="M91 98Q97 118 92 134" stroke="#8a6035" stroke-width="2.4" fill="none"/>'
    e={'open':'<ellipse cx="79" cy="142" rx="5" ry="6" fill="#26301c"/><ellipse cx="101" cy="142" rx="5" ry="6" fill="#26301c"/><circle cx="80.500" cy="139.500" r="1.900" fill="#fff"/><circle cx="102.500" cy="139.500" r="1.900" fill="#fff"/>','happy':'<path d="M73 144Q79 135 85 144M95 144Q101 135 107 144" stroke="#26301c" stroke-width="3.600" fill="none" stroke-linecap="round"/>','wide':'<circle cx="79" cy="141" r="8" fill="#fff" stroke="#26301c" stroke-width="2"/><circle cx="101" cy="141" r="8" fill="#fff" stroke="#26301c" stroke-width="2"/><circle cx="79" cy="143" r="3.500" fill="#26301c"/><circle cx="101" cy="143" r="3.500" fill="#26301c"/>','x':'<path d="M74 137l10 10M84 137l-10 10M96 137l10 10M106 137l-10 10" stroke="#26301c" stroke-width="3.400" stroke-linecap="round"/>'}[eye]
    s+=e+'<ellipse cx="68" cy="153" rx="7" ry="4.500" fill="#f09a86" opacity=".85"/><ellipse cx="112" cy="153" rx="7" ry="4.500" fill="#f09a86" opacity=".85"/>'
    s+={'smile':'<path d="M80 164q10 12 20 0Z" fill="#b8433f"/>','open':'<ellipse cx="90" cy="170" rx="8" ry="8" fill="#b8433f"/>','oops':'<path d="M80 172q5 -6 10 0q5 6 10 0" stroke="#79473f" stroke-width="3" fill="none" stroke-linecap="round"/>'}[mouth]
    s+='<path d="M90 153C84.200 149 75 149 68.100 153C63.500 156 59 156 56.600 151C54.300 157 59 163 68.100 162C76.200 161 84.200 159 90 158ZM90 153C95.700 149 105 149 111.800 153C116.400 156 121 156 123.300 151C125.600 157 121 163 111.800 162C103.800 161 95.700 159 90 158Z" fill="#33241a"/>'
    return f'<g transform="translate(-22 -82)">{extra}{s}</g>'
for n,a in {'d0':('open','smile','down','stand'),'d1':('open','smile','out','w1'),'d2':('open','smile','down','w2'),'d3':('open','smile','up','jump'),'d4':('wide','open','out','fall'),'d5':('happy','smile','cheer','jump'),'d6':('x','oops','up','fall')}.items():add(n,136,130,2.4,deongi(*a))
# ---------- 발판 ----------
def lale(x,y,s,c='#d8202f'):return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 0V16" stroke="#2f7d4a" stroke-width="3"/><path d="M0 14Q-9 10 -10 0Q-3 4 0 14Q9 10 10 0Q3 4 0 14" fill="#3f9a5c"/><path d="M0 2C-10 -2 -9 -14 -7 -20Q-3 -14 0 -22Q3 -14 7 -20C9 -14 10 -2 0 2Z" fill="{c}"/></g>'
def cini(w,h=26):
    b=f'<rect x="3" y="3" width="{w-6}" height="{h-6}" rx="7" fill="#f7fbff" stroke="#0b4da2" stroke-width="4"/>';n=max(2,round((w-16)/26));st=(w-16)/n
    for i in range(n):
        x=8+st*(i+.5);b+=f'<path d="M{x} 6L{x+8} 13L{x} 20L{x-8} 13Z" fill="{"#0b4da2" if i%2==0 else "#1f9aa8"}"/><circle cx="{x}" cy="13" r="2.800" fill="#e23b3f"/>'
        if i:b+=f'<circle cx="{8+st*i}" cy="13" r="2.300" fill="#1f9aa8"/>'
    return b
def kilim(w,h=26):  # 높이 튀는 발판: 위 화살표 무늬
    b=''.join(f'<path d="M{x} 7V{h-6}" stroke="#f1d9a0" stroke-width="2.400"/>' for x in (2,5,w-5,w-2))+f'<rect x="7" y="3" width="{w-14}" height="{h-6}" rx="2" fill="#c8202c" stroke="#5a1118" stroke-width="2.400"/>';n=max(3,round((w-20)/20));st=(w-20)/n
    for i in range(n):
        x=10+st*(i+.5);b+=f'<path d="M{x-7:.1f} 18L{x:.1f} 7L{x+7:.1f} 18Z" fill="{"#ffd54a" if i%2==0 else "#fff6dd"}" stroke="#5a1118" stroke-width="1.200"/>'
    return b
def dam(w,h=26):
    b=f'<rect x="4" y="12" width="{w-8}" height="{h-15}" rx="3" fill="#f3dcb4" stroke="#8a5a2c" stroke-width="2.400"/>';n=round((w-4)/14);st=(w-4)/n
    return b+''.join(f'<path d="M{2+st*i:.1f} 4h{st:.1f}v8q-{st/2:.1f} 9 -{st:.1f} 0Z" fill="{"#e0703a" if i%2 else "#cf5a2b"}" stroke="#8a3517" stroke-width="1.800"/>' for i in range(n))
for w in (72,100,140):add(f'c{w}',w,26,2.4,cini(w));add(f'k{w}',w,26,2.4,kilim(w))
add('hali',104,40,2.4,'<path d="M6 14Q30 2 54 12T98 10L100 24Q76 34 52 25T8 28Z" fill="#7a3a9a" stroke="#3b1a50" stroke-width="2.600"/><path d="M13 17Q32 8 54 17T92 14L93 20Q74 28 52 20T14 23Z" fill="#f3c33c"/><path d="M26 11l7 6l-6 6l-7-5ZM52 13l8 6l-8 6l-8-6ZM78 13l7 5l-6 6l-8-5Z" fill="#d8202f"/><path d="M6 15l-5 3M7 21l-6 2M8 27l-6 3M98 11l5-2M99 17l5 0M100 23l4 3" stroke="#f1d9a0" stroke-width="2.600" stroke-linecap="round"/>')
def simit(half=0):
    c='<path fill-rule="evenodd" d="M46 3C70 3 89 9 89 18S70 33 46 33S3 27 3 18S22 3 46 3ZM46 14C36 14 29 16 29 18.500S36 23 46 23S63 21 63 18.500S56 14 46 14Z" fill="#c9782c" stroke="#74400f" stroke-width="2.400"/><path d="M10 13Q28 4 50 6" stroke="#eab066" stroke-width="3.400" fill="none" stroke-linecap="round"/>'
    random.seed(4);c+=''.join(f'<ellipse cx="{46+34*math.cos(t):.1f}" cy="{18+10.500*math.sin(t):.1f}" rx="2.300" ry="1.300" transform="rotate({random.randint(0,180)} {46+34*math.cos(t):.1f} {18+10.500*math.sin(t):.1f})" fill="#fff0c4"/>' for t in [i*.33+random.random()*.2 for i in range(19)])
    return c
add('simit',92,36,2.4,simit())
add('davul',72,50,2.4,'<path d="M6 13V37Q8 47 36 47T66 37V13Z" fill="#c8202c" stroke="#5a1118" stroke-width="2.600"/><path d="M8 17L18 43L28 19L38 46L46 19L56 43L64 17" stroke="#f6e2b0" stroke-width="2.800" fill="none"/><path d="M6 34Q8 44 36 44T66 34" stroke="#f3c33c" stroke-width="4" fill="none"/><ellipse cx="36" cy="12" rx="31" ry="9" fill="#fff4dc" stroke="#8a5a2c" stroke-width="3"/><ellipse cx="36" cy="12" rx="15" ry="4" fill="#f0d9ac"/>')
# 조심할 발판: 로쿰(낮은 점프), 돈두르마(미끄러움), 폭풍 구름(파도 빨라짐)
add('lokum',100,34,2.4,''.join(f'<path d="M{x} 8L{x+5} 3H{x+29}L{x+24} 8V26H{x}Z" fill="{c}" stroke="#8a2f55" stroke-width="2.200"/><path d="M{x+24} 8L{x+29} 3V21L{x+24} 26Z" fill="{d}" stroke="#8a2f55" stroke-width="2"/><circle cx="{x+7}" cy="14" r="1.500" fill="#fff"/><circle cx="{x+16}" cy="20" r="1.500" fill="#fff"/><circle cx="{x+15}" cy="11" r="1.300" fill="#fff"/>' for x,c,d in((4,'#f590b5','#d8658f'),(35,'#f9c6d8','#e58fb0'),(66,'#f590b5','#d8658f')))+'<path d="M6 26q3 9 6 0M42 26q3 7 6 0M76 26q3 9 6 0" fill="#f590b5" stroke="#8a2f55" stroke-width="1.800"/>')
add('buz',110,36,2.4,'<path d="M4 12Q4 3 14 3H96Q106 3 106 12V18Q104 27 98 20Q94 14 90 22Q86 33 80 22Q76 15 70 21Q64 28 58 20Q53 14 48 24Q43 34 37 22Q33 15 27 21Q21 28 16 20Q11 15 8 20Q4 22 4 16Z" fill="#c9f1ff" stroke="#1f7fa8" stroke-width="2.600"/><path d="M14 8H60M68 8H78" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/><path d="M24 13l7 0M84 12l9 0" stroke="#7fd0ee" stroke-width="2.400" stroke-linecap="round"/>')
add('firtina',100,46,2.4,'<path d="M18 30C2 30 2 12 18 13C20 2 40 0 46 9C54 0 76 2 78 13C98 11 100 30 82 30Z" fill="#56607f" stroke="#20283f" stroke-width="2.800"/><path d="M22 17Q30 7 42 11" stroke="#8b96b8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 24L42 36H50L45 45L62 32H53L58 24Z" fill="#ffd54a" stroke="#20283f" stroke-width="2"/>')
add('lale',30,42,2.6,lale(15,24,1.02))
def naz(x,y,r):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#123f94" stroke="#0a2659" stroke-width="2"/><circle cx="{x}" cy="{y}" r="{r*.66:.1f}" fill="#fff"/><circle cx="{x}" cy="{y}" r="{r*.44:.1f}" fill="#58b4e8"/><circle cx="{x}" cy="{y}" r="{r*.22:.1f}" fill="#0c1a38"/>'
add('kapi',400,40,2,'<path d="M0 12Q100 26 200 14T400 12" stroke="#b98a2c" stroke-width="5" fill="none"/>'+''.join(naz(18+i*40.4,20+4*math.sin(i*1.05),13) for i in range(10)))
add('naz',34,34,2.6,naz(17,17,14))
# 첫 발판: 나무 부두 (기둥은 물속으로), 양쪽 끝에 튤립 화분
def saksi(x,c1,c2,c3):return lale(x-9,-12,.8,c1)+lale(x+10,-12,.8,c3)+lale(x,-17,.95,c2)+f'<path d="M{x-19} -7H{x+19}L{x+14} 13H{x-14}Z" fill="#fff" stroke="#0b4da2" stroke-width="3"/><path d="M{x-8} -1l8 5l8 -5" stroke="#d8202f" stroke-width="3" fill="none"/>'
add('iskele',400,110,2.2,'<g transform="translate(0 12)">'+''.join(f'<path d="M{x-8} 26V96H{x+8}V26Z" fill="#8a5a2c" stroke="#4a2c12" stroke-width="2.600"/><path d="M{x-8} 44H{x+8}M{x-8} 50H{x+8}" stroke="#f3dcb4" stroke-width="3"/>' for x in(48,150,250,352))+'<path d="M-10 14H410V34H-10Z" fill="#a8703a" stroke="#4a2c12" stroke-width="2.600"/>'+''.join(f'<rect x="{-10+i*42}" y="0" width="42" height="17" rx="2" fill="{"#d79a58" if i%2 else "#c98a48"}" stroke="#4a2c12" stroke-width="2.200"/><path d="M{-2+i*42} 6h{16+i%3*5}" stroke="#a8703a" stroke-width="2"/>' for i in range(10))+'</g>')
add('saksi',60,56,2.4,'<g transform="translate(30 38)">'+saksi(0,'#f3b52f','#d8202f','#e0568a')+'</g>')
# ---------- 바닷물 (가로로 이어짐) ----------
def dalga(c1,c2,ph):
    p=lambda a,y:'M-10 90V%d'%y+''.join(f'L{x} {y+a*math.sin(x/400*2*math.pi*4+ph):.1f}' for x in range(-10,412,5))+'V90Z'
    cr=''.join(f'<path d="M{x-14} {17+7*math.sin((x-14)/400*2*math.pi*4+ph):.1f}Q{x} {12+7*math.sin(x/400*2*math.pi*4+ph):.1f} {x+14} {17+7*math.sin((x+14)/400*2*math.pi*4+ph):.1f}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>' for x in range(50,400,100))
    return f'<path d="{p(7,16)}" fill="{c1}"/><path d="{p(6,38)}" fill="{c2}"/>'+cr
add('su1',400,80,2,dalga('#3f9fd0','#2f86bd',0));add('su2',400,80,2,dalga('#1d6fae','#175f9a',2))
add('su',400,400,1,'<rect width="400" height="400" fill="#175f9a"/>',True)
# ---------- 배경 5장: 400x900, 세로로 이어 붙임 ----------
def bulut(x,y,s,c='#fff',o=1):return f'<g transform="translate({x} {y}) scale({s})" opacity="{o}"><path d="M-46 14C-66 14 -64 -8 -44 -8C-42 -28 -12 -32 -4 -16C8 -32 38 -26 36 -6C58 -8 60 14 42 14Z" fill="{c}"/></g>'
def cami(x,y,s,c,d,w='#fff3c4'):  # 멀리 보이는 실루엣
    m=lambda a:f'<path d="M{a-4} 0V-104H{a-7}V-110H{a-3.500}V-138L{a} -156L{a+3.500} -138V-110H{a+7}V-104H{a+4}V0Z" fill="{d}"/>'
    return f'<g transform="translate({x} {y}) scale({s})">{m(-78)}{m(78)}{m(-56)}{m(56)}<path d="M-64 0V-36H64V0Z" fill="{c}"/><path d="M-52 -34A18 18 0 0 1 -16 -34ZM16 -34A18 18 0 0 1 52 -34Z" fill="{d}"/><path d="M-36 -36A36 36 0 0 1 36 -36Z" fill="{c}"/><path d="M0 -72V-84" stroke="{d}" stroke-width="3"/>'+''.join(f'<path d="M{a-4} -6V-18A4 4 0 0 1 {a+4} -18V-6Z" fill="{w}"/>' for a in (-48,-32,-16,0,16,32,48))+'</g>'
def galata(x,y,s,wl='#e9c892',rf='#5b7fb0',dk='#8a5a2c',wi='#5a4a6a'):
    return f'<g transform="translate({x} {y}) scale({s})" stroke="{dk}" stroke-width="2.400"><path d="M-34 0V-170H34V0Z" fill="{wl}"/><path d="M-40 -170H40V-186H-40Z" fill="#d9b27a"/><path d="M-32 -186V-222H32V-186Z" fill="{wl}"/><path d="M-39 -222L0 -300L39 -222Z" fill="{rf}"/><path d="M0 -300V-320" stroke-width="4"/>'+''.join(f'<path d="M{a-5} {b}v-14a5 5 0 0 1 10 0v14Z" fill="{wi}"/>' for a,b in ((-20,-190),(0,-190),(20,-190),(-14,-130),(14,-130),(0,-86),(-14,-40),(14,-40)))+''.join(f'<path d="M{a} {b}h13" stroke="#c79a62" stroke-width="2"/>' for a,b in ((-30,-150),(12,-152),(-24,-108),(16,-104),(-30,-64),(8,-60),(-26,-20),(17,-18)))+'</g>'
def ev(x,y,w,h,c,r='#cf5a2b',lit='#7aa7c8',cu=False):
    n=max(2,w//24);b=f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="{c}" stroke="#6b4a34" stroke-width="2"/><path d="M{x-6} {y-h}L{x+w/2} {y-h-w*.32:.0f}L{x+w+6} {y-h}Z" fill="{r}" stroke="#7a3014" stroke-width="2"/>'
    for j in range(int((h-12)//34)):
        for i in range(n):
            a=x+(w/n)*(i+.5);b+=f'<rect x="{a-6:.1f}" y="{y-h+12+j*34}" width="12" height="18" rx="2" fill="{lit if (i+j)%3 else "#fff0b4"}" stroke="#fff" stroke-width="2"/>'
    if cu:b+=f'<rect x="{x+w*.25:.0f}" y="{y-h+44}" width="{w*.5:.0f}" height="34" fill="{c}" stroke="#6b4a34" stroke-width="2.400"/>'
    return b
def vapur(x,y,s):return f'<g transform="translate({x} {y}) scale({s})"><path d="M-70 0H72L58 22H-58Z" fill="#23364f"/><path d="M-60 0V-16H58V0Z" fill="#fff"/><path d="M-42 -16V-30H38V-16Z" fill="#f7efe0"/><path d="M-6 -30V-52H12V-30Z" fill="#f3c33c"/><path d="M-6 -48H12V-42H-6Z" fill="#d8202f"/>'+''.join(f'<rect x="{a}" y="-12" width="9" height="8" fill="#6fb0d8"/>' for a in range(-52,50,15))+'</g>'
def balon(x,y,s,a,b):return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 -60C-42 -60 -46 -14 -12 14H12C46 -14 42 -60 0 -60Z" fill="{a}" stroke="#5a3a2a" stroke-width="2"/><path d="M0 -60C-18 -50 -20 -10 -5 14H5C20 -10 18 -50 0 -60Z" fill="{b}"/><path d="M-10 14L-7 28M10 14L7 28" stroke="#5a3a2a" stroke-width="2"/><rect x="-9" y="28" width="18" height="13" rx="3" fill="#a8703a"/></g>'
def fener(x,y,s,c,L):return f'<g transform="translate({x} {y}) scale({s})"><path d="M0 {-L}V-24" stroke="#c9a24a" stroke-width="2"/><circle r="40" fill="{c}" opacity=".22"/><path d="M-8 -24H8L18 -8Q22 6 0 24Q-22 6 -18 -8Z" fill="{c}" stroke="#8a6a1c" stroke-width="2.400"/><path d="M0 -20L7 -4L0 14L-7 -4Z" fill="#fff3b8"/><circle cx="-12" cy="-2" r="3" fill="#fff3b8"/><circle cx="12" cy="-2" r="3" fill="#fff3b8"/><path d="M0 24V36" stroke="#c9a24a" stroke-width="3"/></g>'
def yil(x,y,r,c='#ffe08a'):return '<path d="M'+'L'.join(f'{x+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5):.1f} {y-(r if i%2==0 else r*.45)*math.cos(i*math.pi/5):.1f}' for i in range(10))+f'Z" fill="{c}"/>'
def grad(c0,c1):return f'<defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></linearGradient></defs><rect width="400" height="900" fill="url(#g)"/>'
random.seed(7)
S1,S2,S3,S4,S5,S6='#bfe3f5','#a5d6f2','#ffcf9a','#c98bb8','#3a3f86','#232a63'
b0=grad(S1,'#fdeec9')+bulut(90,130,1.1)+bulut(310,230,.9)+bulut(200,350,.7,'#fff',.8)+cami(112,524,1.05,'#b9c6df','#9fb0d2','#eef4ff')+galata(312,578,.98)+''.join(ev(x,586,w,h,c) for x,w,h,c in((-8,62,70,'#f3a68c'),(56,54,92,'#f7dc8e'),(112,60,64,'#a9d3b0'),(174,52,84,'#e9b8c8'),(228,50,58,'#9cc5e2'),(350,60,78,'#f3a68c')))+'<rect y="584" width="400" height="316" fill="#5fb3dc"/>'+''.join(f'<path d="M{x} {y}q12 -7 24 0t24 0" stroke="#d8f0fb" stroke-width="3.400" fill="none" stroke-linecap="round"/>' for x,y in((16,604),(216,600),(330,618),(236,640),(30,700),(180,730),(320,760),(80,800),(260,840)))+vapur(120,632,.68)
b1=grad(S2,S1)+''.join(bulut(*q) for q in((80,120,1.2),(320,250,1.3),(120,420,1),(300,560,1.1),(90,730,1.3),(330,840,.9)))+balon(300,430,1.05,'#d8202f','#f6c94a')+balon(84,280,.8,'#0b4da2','#eaf3fb')+balon(330,120,.7,'#1f9a78','#fff3c4')+balon(110,600,.62,'#e0568a','#fff')
b2=grad(S3,S2)+''.join(bulut(*q) for q in((90,110,1.3,'#ffe6c9'),(320,230,1.1,'#ffd9cf'),(70,430,1.1,'#fff0df'),(300,600,1.3,'#fff'),(110,770,1,'#fff')))+'<circle cx="210" cy="350" r="66" fill="#ffb347"/><circle cx="210" cy="350" r="50" fill="#ffd36b"/>'+balon(340,440,.8,'#8a4fc0','#f6c94a')+balon(70,250,.6,'#d8202f','#fff')
b3=grad(S5,S3)+f'<g opacity=".95">'+''.join(bulut(*q) for q in((110,520,1.3,'#e39ab4'),(320,640,1.2,'#f3b3a6'),(70,780,1.2,'#ffd2a8'),(300,400,1,'#a883c0')))+'</g>'+''.join(yil(random.randint(14,386),random.randint(20,330),random.randint(3,7)) for _ in range(26))+fener(60,250,1,'#e0453f',250)+fener(150,150,.8,'#2f9ab0',187)+fener(262,210,.95,'#f0a92f',221)+fener(350,110,.85,'#8a4fc0',130)
b4=grad(S6,S5)+''.join(yil(random.randint(10,390),random.randint(10,880),random.randint(3,9),random.choice(['#ffe08a','#fff6d8','#bcd4ff'])) for _ in range(80))+'<path d="M250 180A78 78 0 1 0 292 318A62 62 0 1 1 250 180Z" fill="#ffe9a6"/>'+bulut(110,460,1.1,'#5a5fae',.8)+bulut(310,620,1.3,'#5058a6',.8)+bulut(80,800,1,'#5a5fae',.8)
b5=grad(S6,S6)+''.join(yil(random.randint(10,390),random.randint(10,890),random.randint(3,9),random.choice(['#ffe08a','#fff6d8','#bcd4ff'])) for _ in range(70))+bulut(90,300,1.1,'#5058a6',.8)+bulut(310,650,1.3,'#4b539e',.8)+yil(300,170,18)+yil(110,560,15)
for i,b in enumerate((b0,b1,b2,b3,b4,b5)):add(f'b{i}',400,900,1.6,b,True)
# 게임 탭과 시작 화면에 쓰는 그림
add('kapak',320,200,2.4,f'<rect width="320" height="200" fill="{S1}"/>'+bulut(70,40,.8)+bulut(262,58,.7)+galata(262,206,.52)+cami(92,196,.72,'#b9c6df','#9fb0d2','#eef4ff')+'<rect y="180" width="320" height="20" fill="#3f9fd0"/>'+f'<g transform="translate(24 146)">{cini(100)}</g><g transform="translate(196 116)">{kilim(100)}</g><g transform="translate(106 32) scale(.92)">{deongi("happy","smile","cheer","jump")}</g>'+lale(44,136,1)+lale(226,104,1,'#f3b52f'),True)
STK={'d0','d1','d2','d3','d4','d5','d6','hali','simit','lokum','buz','firtina','davul','lale','kapi','iskele','saksi'}|{f'{a}{w}' for a in 'ck' for w in (72,100,140)}
SOL={'b0':.36,'b1':.34,'b2':.32,'b3':.16}  # 배경을 연하게 (발판이 또렷하게)
JS='''async([w,h,k,b,bg,o])=>{const P=o.stk?6:0,W=Math.round((w+P*2)*k),H=Math.round((h+P*2)*k),im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${-P} ${-P} ${w+P*2} ${h+P*2}">${b}</svg>`);await im.decode();
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},c=mk(),g=c.getContext('2d');g.drawImage(im,0,0,W,H);PC.bake(c,Object.assign({wob:1.6,line:.6,k:2.3},o.stk?{wob:.9,line:.85,k:3.6,st:.5}:{},o));
 if(o.sol){g.fillStyle='rgba(255,255,255,'+o.sol+')';g.fillRect(0,0,W,H)}
 if(!o.stk)return c.toDataURL('image/png');
 const w2=mk(),x=w2.getContext('2d'),R=o.stk*k;for(let i=0;i<28;i++)x.drawImage(c,Math.cos(i*Math.PI/14)*R,Math.sin(i*Math.PI/14)*R);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const f=mk(),y=f.getContext('2d');y.shadowColor='rgba(10,26,60,.6)';y.shadowBlur=2.2*k;y.shadowOffsetY=1.8*k;y.drawImage(w2,0,0);y.shadowColor='transparent';y.drawImage(w2,0,0);y.drawImage(c,0,0);return f.toDataURL('image/png')}'''
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page();g.set_content('<body></body>');g.add_script_tag(path=str(R/'pencil.js'))
        for n,a in ART.items():
            if len(sys.argv)>1 and n not in sys.argv[1:]:continue
            a=list(a);a[5]=dict(a[5],**({'stk':1.7 if n[0]=='d' and n[1:].isdigit() or n in('lale','kapi') else 2.6} if n in STK else {}),**({'sol':SOL[n]} if n in SOL else {}));d=g.evaluate(JS,a);Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).save(OUT/f'{n}.webp',quality=38 if n[0]=='b' and n[1:].isdigit() else 45 if n in('su','su1','su2') else 55,method=6,alpha_quality=85)
    print(sum(f.stat().st_size for f in OUT.glob('*.webp'))//1024,'KB',len(ART))
