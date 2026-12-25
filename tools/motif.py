# 튀르키예 전통 무늬 띠 → index.html 의 <style id="motif"> 를 다시 만듦.  실행: python3 tools/motif.py
import re,math,os,urllib.parse
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
N,G,C,R,T='#0b4da2','#d8202f','#fffdf8','#d8202f','#1f9aa0'
def svg(w,h,b):return f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}' width='{w}' height='{h}'>{b}</svg>"
def uri(s):return 'url("data:image/svg+xml,'+urllib.parse.quote(s,safe=" ='/:;,.()-")+'")'
def edge(w,h,bg,e=G):return f"<rect width='{w}' height='{h}' fill='{bg}'/><rect width='{w}' height='2' fill='{e}'/><rect y='{h-2}' width='{w}' height='2' fill='{e}'/>"
def star(x,y,r,f,ex=''):
    p=[]
    for i in range(16):
        a=math.pi*i/8;q=r if i%2==0 else r*.765;p.append(f'{x+q*math.sin(a):.2f} {y-q*math.cos(a):.2f}')
    return f"<path d='M{'L'.join(p)}z' fill='{f}' {ex}/>"
LALE=("<path d='M20 15.5V12' stroke='#4fb3a9' stroke-width='1.4'/><path d='M20 15c-2-1.6-5-1.2-6.4.2 1.8-.1 3.8.2 6.4-.2zm0 0c2-1.6 5-1.2 6.4.2-1.8-.1-3.8.2-6.4-.2z' fill='#4fb3a9'/>"
"<path d='M20 12.6c-3.4-.4-5-3.2-4.6-6.6 1.4 1.3 2.6 2.8 3.2 4.2.2-2.6.6-4.4 1.4-6 .8 1.6 1.2 3.4 1.4 6 .6-1.4 1.8-2.9 3.2-4.2.4 3.4-1.2 6.2-4.6 6.6z' fill='#c8402f' stroke='#fff4dc' stroke-width='.7'/>")
lale=svg(40,20,edge(40,20,N)+LALE+''.join(f"<circle cx='{x}' cy='10' r='3.4' fill='{C}'/><circle cx='{x}' cy='10' r='1.5' fill='{R}'/>" for x in(0,40))+''.join(f"<circle cx='{x}' cy='{y}' r='.9' fill='{C}'/>" for x in(8,32) for y in(5,15)))
# 카네이션(karanfil): 부채꼴 꽃 + 휘어진 덩굴
fan="<path d='M14 14.6l-6.6-5.2.9-1.6 1.6.4.2-1.8 1.8.7.8-1.9 1.3 1.5 1.3-1.5.8 1.9 1.8-.7.2 1.8 1.6-.4.9 1.6z' fill='%s' stroke='#fff' stroke-width='.4'/><path d='M14 14l-2.8-4M14 14v-5M14 14l2.8-4' stroke='#fff4dc' stroke-width='.7'/><path d='M12.2 14h3.6l-.8 2.6h-2z' fill='#2f9c95'/>"
kar=svg(56,22,edge(56,22,'#fdf6e4',N)+f"<path d='M-14 11Q0 22 14 16.6T42 5.4T70 11' fill='none' stroke='{T}' stroke-width='1.3'/>"+fan%R+f"<g transform='rotate(180 28 11)'>{fan%N}</g>"
 +f"<path d='M25 14.4q2-5 7-5.4-1 4.6-7 5.4z' fill='{T}'/><path d='M53 14.6q-1.6-5 1.4-8 3 3.6-1.4 8zM-3 14.6q-1.6-5 1.4-8 3 3.6-1.4 8z' fill='{T}'/>")
# 셀주크 별·십자 타일
sel=svg(28,24,edge(28,24,'#1b7f86')+star(14,12,8.6,C)+star(14,12,6.6,N)+star(14,12,3,G)+''.join(f"<path d='M{x} 6.4l3.2 5.6-3.2 5.6-3.2-5.6z' fill='#7fd0c6'/><circle cx='{x}' cy='12' r='1.3' fill='{R}'/>" for x in(0,28)))
# 킬림(직조 마름모와 톱니)
step=lambda c,k,f:"<path d='M%s' fill='%s'/>"%('L'.join(f'{c+dx*k} {12+dy*k}' for dx,dy in[(-4,-1),(-3,-1),(-3,-2),(-2,-2),(-2,-3),(-1,-3),(-1,-4),(1,-4),(1,-3),(2,-3),(2,-2),(3,-2),(3,-1),(4,-1),(4,1),(3,1),(3,2),(2,2),(2,3),(1,3),(1,4),(-1,4),(-1,3),(-2,3),(-2,2),(-3,2),(-3,1),(-4,1)])+'z',f)
kil=svg(40,24,"<rect width='40' height='24' fill='#a5342c'/>"+''.join(f"<path d='M{x} 0h8l-4 4zM{x} 24h8l-4-4z' fill='{N if x%16 else C}'/>" for x in range(0,40,8))
 +step(20,2,C)+step(20,1.55,N)+step(20,.95,'#e0a63c')+step(20,.4,'#a5342c')+''.join(step(x,1.5,'#e0a63c')+step(x,.95,T)+step(x,.4,C) for x in(0,40)))
# 나자르 구슬과 금빛 별
naz=svg(44,22,edge(44,22,'#123a72')+"<circle cx='11' cy='11' r='7' fill='#2f6fc4'/><circle cx='11' cy='11' r='5' fill='#fff'/><circle cx='11' cy='11' r='3.4' fill='#6cb8ea'/><circle cx='11' cy='11' r='1.7' fill='#10203f'/>"
 +star(33,11,5,G)+star(33,11,2.6,'#123a72')+f"<circle cx='22' cy='11' r='1.1' fill='{C}'/><circle cx='0' cy='11' r='1.1' fill='{C}'/><circle cx='44' cy='11' r='1.1' fill='{C}'/>")
# 친테마니: 세 점과 물결
dot=lambda x,y:f"<circle cx='{x}' cy='{y}' r='2.9' fill='{R}'/><circle cx='{x+.7}' cy='{y+.6}' r='1.5' fill='{C}'/><circle cx='{x+1}' cy='{y+.8}' r='.7' fill='{N}'/>"
cin=svg(48,22,edge(48,22,'#fdf6e4',N)+dot(12,7.4)+dot(8.4,14)+dot(15.6,14)+f"<path d='M26 9.6q4.5-4.2 9 0t9 0q-1.4 3.6-4.6 3.4-2.300 0-4.4-1.700-4.500-2.800-9-1.700zM28 15.600q3.500-3 7 0t7 0q-1 2.400-3.500 2.200-1.900 0-3.500-1.100-3.500-1.800-7-1.100z' fill='{N}'/>")
# 단추 양끝 튤립, 제목 앞 작은 별, 바탕 은은한 별무늬, 가운데 튤립 구분선
btn=svg(26,22,"<g transform='translate(-7 1)'>"+LALE+"</g>")
mini=svg(16,16,star(8,8,7.6,N)+star(8,8,5.2,C)+star(8,8,2.6,R))
wm=svg(56,56,''.join(star(x,y,15,'none',"stroke='#0b4da2' stroke-width='1'")+star(x,y,7,'none',"stroke='#0b4da2' stroke-width='.8'") for x,y in[(28,28)])+"<path d='M28 13V0M28 43V56M13 28H0M43 28H56M17.400 17.400L0 0M38.600 17.400L56 0M17.400 38.600L0 56M38.600 38.600L56 56' stroke='#0b4da2' stroke-width='.8'/>").replace("height='56'>","height='56' opacity='.055'>",1)
div=svg(200,20,f"<g stroke='{G}' stroke-width='1.2' fill='none'><path d='M6 10H76M124 10H194M76 10q5-6 10 0M124 10q-5-6-10 0'/></g><circle cx='6' cy='10' r='2' fill='{G}'/><circle cx='194' cy='10' r='2' fill='{G}'/><g transform='translate(80 0)'>{LALE}</g>")
# 1.7 홈페이지와 같은 띠: 이즈닉 타일, 킬림, 괘·태극·무궁화 (tools/bant, 원본은 deongi_premium/web/desen.py)
bant=lambda n:re.sub(r'\s+',' ',open(ROOT+f'tools/bant/d-{n}.svg').read()).replace('"',"'")
lale,kil,sel=bant('cini'),bant('kilim'),bant('gwae')
V={k:uri(v) for k,v in dict(lale=lale,kar=kar,sel=sel,kil=kil,naz=naz,cin=cin,btn=btn,mini=mini,wm=wm,div=div).items()}
CSS=':root{'+';'.join(f'--m-{k}:{v}' for k,v in V.items())+';--band:var(--m-lale)}\n'+open(ROOT+'tools/motif.css').read()
if __name__=='__main__':
    s=open(ROOT+'index.html').read();blk='<style id="motif">/* tools/motif.py 로 만듦 */\n'+CSS+'</style>'
    s=re.sub(r'<style id="motif">.*?</style>',lambda m:blk,s,flags=re.S) if '<style id="motif">' in s else s.replace('</head>',blk+'\n</head>',1)
    open(ROOT+'index.html','w').write(s);print(len(blk))
