# Hece içi kutuları Noto Sans KR iskeletine göre bulur: her ünlü × (받침 var/yok) için ünsüz, ünlü, 받침 kutusu (0-100)
import subprocess,json,numpy as np,sys
from PIL import Image,ImageDraw,ImageFont
from skimage.morphology import skeletonize
from scipy.spatial import cKDTree
from scipy.optimize import minimize
from multiprocessing import Pool
src=open('app.js').read();a=src.index('const OC=(cx');b=src.index('const pd=p=>')
STK=json.loads(subprocess.run(['node','-e',src[a:b]+'console.log(JSON.stringify(STK))'],capture_output=True,text=True).stdout)
STK['ㄱs']=[[[20,24],[76,24],[70,50],[54,72],[24,90]]];STK['ㅋs']=[STK['ㄱs'][0],[[24,54],[69,52]]]
CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';JU='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';JO=['']+list('ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ')
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc',200,index=1)
def norm(st):
    p=np.array([q for s in st for q in s],float);lo=p.min(0);r=p.max(0)-lo;r[r<1]=1
    out=[]
    for s in st:
        s=(np.array(s,float)-lo)/r
        for u,v in zip(s,s[1:]):
            n=max(2,int(np.hypot(*(v-u))*14)+1);out.append(u+(v-u)*np.linspace(0,1,n)[:,None])
    return np.vstack(out)
def glyph(ch):
    im=Image.new('L',(240,240));d=ImageDraw.Draw(im);x0,y0,x1,y1=d.textbbox((0,0),ch,font=F);adv=F.getlength(ch)
    d.text(((240-adv)/2,240/2-(y0+y1)/2),ch,font=F,fill=255);sk=skeletonize(np.array(im)>120);y,x=np.nonzero(sk);return np.c_[(x-20)/2,(y-20)/2]
def fit(job):
    v,j=job;H=v in 'ㅗㅛㅜㅠㅡ';V=v in 'ㅏㅐㅑㅒㅓㅔㅕㅖㅣ';top=v in 'ㅗㅛ'
    w=8 if v=='ㅣ' else 26 if v in 'ㅏㅓㅑㅕ' else 36
    h=52 if j else 86
    if V:p=[10,14,50,14+h*.75, 62 if v!='ㅣ' else 78,4,62+w,4+h]
    elif H:p=[24,8,76,8+h*.52, 8,h*.72,92,h*.72+(0 if v=='ㅡ' else 16)]
    else:p=[12,10,54,10+h*.5, 6,8,86,4+h]
    if j:p+=[24,64,78,92]
    cs='ㄴㄷㅁㅂㅅㅇㄹ';js=['ㄴ','ㄹ','ㅁ','ㅇ','ㅂ'] if j else ['']
    D=[]
    for i,c in enumerate(cs):
        for J in ([js[i%5],js[(i+2)%5]] if j else ['']):
            t=glyph(chr(0xAC00+(CH.index(c)*21+JU.index(v))*28+JO.index(J)));D.append(([norm(STK[c]),norm(STK[v])]+([norm(STK[J])] if j else []),t,cKDTree(t)))
    flat=v=='ㅡ'
    def cost(p):
        if flat:p=p.copy();p[7]=p[5]
        if v=='ㅣ':p=p.copy();p[6]=p[4]
        s=0
        for parts,t,kd in D:
            P=np.vstack([p[k*4:k*4+2]+q*(p[k*4+2:k*4+4]-p[k*4:k*4+2]) for k,q in enumerate(parts)])
            s+=(kd.query(P)[0]**1.3).mean()+(cKDTree(P).query(t)[0]**1.3).mean()
        return s/len(D)
    x=np.array(p,float)
    for _ in range(3):x=minimize(cost,x,method='Powell',options=dict(xtol=.3,ftol=1e-3,maxiter=12)).x
    if flat:x[7]=x[5]
    if v=='ㅣ':x[6]=x[4]
    return v+('1' if j else '0'),[int(round(z)) for z in x],round(cost(x),2)
MIX={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'}
def fitm(job): # bileşik ünlü: iki ayrı kutu
    v,j=job;a,b=MIX[v];h=.66 if j else 1;wd=b in 'ㅐㅔ'
    x0=[18,14,54,14+30*h, 13,56*h+6,62-(8 if wd else 0),(56 if a=='ㅡ' else 78)*h, 66-(8 if wd else 0),3,80+(0 if b=='ㅣ' else 6),90*h]
    if a=='ㅜ':x0[8]-=(4 if b!='ㅣ' else 0)
    if j:x0+=[26,65,78,91]
    cs='ㄴㄷㅁㅅㅇㄹ';js=['ㄴ','ㄹ','ㅁ','ㅇ','ㅂ'] if j else [''];D=[]
    for i,c in enumerate(cs):
        J=js[i%len(js)];t=glyph(chr(0xAC00+(CH.index(c)*21+JU.index(v))*28+JO.index(J)));D.append(([norm(STK[c]),norm(STK[a]),norm(STK[b])]+([norm(STK[J])] if j else []),t,cKDTree(t)))
    def fx(p):
        p=p.copy()
        if a=='ㅡ':p[7]=p[5]
        if b=='ㅣ':p[10]=p[8]
        return p
    def cost(p):
        p=fx(p);s=0
        for parts,t,kd in D:
            P=np.vstack([p[k*4:k*4+2]+q*(p[k*4+2:k*4+4]-p[k*4:k*4+2]) for k,q in enumerate(parts)]);s+=(kd.query(P)[0]**1.3).mean()+(cKDTree(P).query(t)[0]**1.3).mean()
        return s/len(D)
    x=np.array(x0,float)
    for _ in range(3):x=fx(minimize(cost,x,method='Powell',options=dict(xtol=.3,ftol=1e-3,maxiter=12)).x)
    return v+('1' if j else '0'),[int(round(z)) for z in x],round(cost(x),2)
if __name__=='__main__':
    simple=[v for v in JU if v not in MIX]
    with Pool(2) as P:R=P.map(fitm,[(v,j) for v in MIX for j in(0,1)],chunksize=1);print(*R,sep='\n');R+=P.map(fit,[(v,j) for v in simple for j in(0,1)],chunksize=1)
    K={k:v for k,v,_ in R};K['ㅔ0']=[16,17,44,68,46,2,82,83]
    json.dump(K,open('tools/vurus/kutu.json','w'),ensure_ascii=False)
