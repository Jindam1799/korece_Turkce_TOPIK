# 덩이점프 소리: 밝은 터키풍 배경음악(새로 지은 곡)과 효과음. 악기 소리도 모두 여기서 계산해 만듦 (남의 음원 없음)
# 실행: python3 tools/jump_ses.py  → music/zipla.mp3, jump/ses.mp3, jump.js 의 SES 표(시작·길이)
import numpy as np,json,subprocess,sys
from pathlib import Path
from scipy.signal import lfilter,butter,sosfilt
from scipy.io import wavfile
R=Path(__file__).resolve().parent.parent;SR=44100;rg=np.random.default_rng(7);TAU=2*np.pi
N={'C':0,'C#':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
hz=lambda n:440*2**((N[n[:-1]]+12*(int(n[-1])+1)-69)/12)
def flt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'high',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(o,hi,'low',fs=SR,output='sos'),x)
    return x
t_=lambda d:np.arange(int(d*SR))/SR
def tel(f,d,dec=.996,br=.5,pos=.18,cekic=5200):          # 뜯는 줄 (카플러스-스트롱)
    n=int(d*SR);P=SR/f;a=1-br;m=int(P-a);fr=P-a-m
    ex=np.zeros(n);b=flt(rg.uniform(-1,1,m+1),hi=min(cekic,SR*.45),o=1);ex[:m+1]=b;k=max(1,int(m*pos));ex[k:]-=.85*np.r_[ex[:-k]][:n-k]
    c=np.zeros(m+3);c[0]=1;c[m]-=dec*br*(1-fr);c[m+1]-=dec*(br*fr+a*(1-fr));c[m+2]-=dec*a*fr
    y=lfilter([1],c,ex);y*=np.minimum(1,np.arange(n)[::-1]/(SR*.03));return y/(np.abs(y).max()+1e-9)
def saz(f,d):                                                  # 두 줄을 살짝 다르게 + 몸통
    d=max(.25,d+.25);y=tel(f,d,.9955,.62,.12,8000)+.8*tel(f*1.0035,d,.995,.62,.12,8000)+.35*tel(f/2,d,.994,.55,.15,5000);return flt(y,120)*.5
def kanun(f,d):
    d=d+.7;return (tel(f,d,.9975,.7,.09,11000)+.8*tel(f*1.002,d,.9975,.7,.09,11000)+.6*tel(f*.9985,d,.997,.7,.1,11000))*.4
def bas(f,d):y=tel(f,d+.15,.994,.42,.25,1500);t=t_(d+.15)[:len(y)];return y*.6+.5*np.sin(TAU*f*t[:len(y)])*np.exp(-t[:len(y)]*5)
def klarnet(f,d,src=None):                                     # 홀수 배음, 미끄러지듯 시작, 떨림
    t=t_(d+.06);vib=1+.006*np.sin(TAU*5.6*t)*np.clip((t-.12)*6,0,1);g=f*vib*(1-.055*np.exp(-t*38));ph=TAU*np.cumsum(g)/SR
    y=sum(a*np.sin(k*ph) for k,a in((1,1),(2,.12),(3,.52),(4,.1),(5,.3),(6,.06),(7,.17),(9,.09)) if k*f<16000)+.02*flt(rg.normal(size=len(t)),1500,6000)
    e=np.minimum(1,t/.022)*np.minimum(1,(t[-1]-t)/.05);return flt(np.tanh(y*.7)*e*(.86+.14*np.exp(-t*7)),200,5200)*.7
def dum(d=.42,f=88):t=t_(d);return np.sin(TAU*(f*t+34*(1-np.exp(-t*26))/26*3))*np.exp(-t*10)+.3*flt(rg.normal(size=len(t)),300,1800)*np.exp(-t*75)
def tek(d=.16,f=560):t=t_(d);return .7*np.sin(TAU*f*t)*np.exp(-t*36)+.45*np.sin(TAU*f*1.59*t)*np.exp(-t*44)+.6*flt(rg.normal(size=len(t)),1800,9000)*np.exp(-t*62)
def ka(d=.09):t=t_(d);return .5*flt(rg.normal(size=len(t)),2500,9500)*np.exp(-t*80)+.25*np.sin(TAU*720*t)*np.exp(-t*60)
def zil(d=.7,f=2950):t=t_(d);return sum(a*np.sin(TAU*f*r*t)*np.exp(-t*q) for r,a,q in((1,.5,6),(1.006,.4,6),(2.41,.35,9),(3.87,.22,14),(5.1,.12,20)))
def tef(d=.12):t=t_(d);return flt(rg.normal(size=len(t)),6000,14000)*np.exp(-t*30)*.5
def oda(x,wet=.18,uz=1.1):                                     # 부드러운 울림 (양쪽 다르게)
    n=int(uz*SR);t=np.arange(n)/SR;out=[]
    for c in range(2):
        ir=flt(rg.normal(size=n),250,6500)*np.exp(-t*5.2);ir[:int(.012*SR)]=0;ir/=np.sqrt((ir**2).sum());m=len(x)+n;F=2**int(np.ceil(np.log2(m)))
        out.append(np.fft.irfft(np.fft.rfft(x[:,c],F)*np.fft.rfft(ir,F),F)[:m]*wet)
    y=np.stack(out,1);y[:len(x)]+=x;return y
# ---------- 배경음악: 라장조 + 라 위의 히자즈(시♭·도♯), 뒤예크 장단, 32마디 ----------
A1='A4 1 D5 1 D5 .5 E5 .5 F#5 1 E5 1 D5 1 E5 1 F#5 1|G5 1 F#5 .5 G5 .5 A5 2 F#5 1 D5 1 E5 1 F#5 1|'
A=A1+'G5 1 G5 .5 A5 .5 G5 1 F#5 1 E5 1 E5 .5 F#5 .5 E5 1 D5 1|C#5 1 D5 .5 C#5 .5 Bb4 1 C#5 1 D5 3 - 1|'
Ab=A1+'A5 1 A5 .5 B5 .5 A5 1 G5 1 F#5 1 G5 .5 F#5 .5 E5 1 F#5 1|E5 1 C#5 1 D5 .5 E5 .5 C#5 1 D5 3 - 1|'
B1='A4 1.5 Bb4 .5 C#5 1 D5 1 E5 2 D5 .5 C#5 .5 Bb4 1|C#5 1 D5 .5 C#5 .5 Bb4 1 A4 1 A4 2 A4 1 C#5 1|'
B=B1+'E5 1 F5 .5 E5 .5 D5 1 C#5 1 D5 1 E5 .5 D5 .5 C#5 1 Bb4 1|A4 1 Bb4 .5 A4 .5 G4 1 Bb4 1 A4 3 - 1|'
Bb=B1+'G5 1 F5 .5 G5 .5 F5 1 E5 1 D5 1 E5 .5 D5 .5 C#5 1 Bb4 1|C#5 1 E5 1 D5 .5 C#5 .5 Bb4 1 A4 3 - 1|'
C1='A5 .5 B5 .5 A5 1 F#5 1 A5 1 D6 2 A5 1 F#5 1|G5 .5 A5 .5 G5 1 E5 1 G5 1 B5 2 G5 1 E5 1|'
C=C1+'F#5 .5 G5 .5 A5 1 F#5 1 D5 1 G5 1 F#5 1 E5 1 C#5 1|D5 1 E5 .5 D5 .5 C#5 1 E5 1 D5 3 - 1|'
Cb=C1+'D6 1 C#6 .5 B5 .5 A5 1 B5 .5 A5 .5 G5 1 A5 .5 G5 .5 F#5 1 E5 1|E5 1 F#5 .5 E5 .5 C#5 1 E5 1 D5 3 - 1|'
AK=['D3 F#3 A3','D3 F#3 A3','G3 B3 D4;A3 C#4 E4','A3 C#4 E4;D3 F#3 A3'];BK=['A3 C#4 E4','A3 C#4 E4','G3 Bb3 D4;A3 C#4 E4','G3 Bb3 D4;A3 C#4 E4'];CK=['D3 F#3 A3','E3 G3 B3','D3 F#3 A3;A3 C#4 E4','A3 C#4 E4;D3 F#3 A3']
FORM=[(A,AK,'s'),(Ab,AK,'sk'),(B,BK,'c'),(Bb,BK,'cs'),(C,CK,'sk'),(Cb,CK,'skc'),(B,BK,'sk'),(Ab,AK,'skc')]
def muzik():
    e8=60/134/2;bar=8*e8;L=int(round(32*bar*SR));X=np.zeros((L+SR*4,2));dry=np.zeros_like(X)
    def koy(y,t,v,pan=0,bus=None):
        i=int((t+.1)*SR);b=X if bus is None else bus;n=min(len(y),len(b)-i);b[i:i+n,0]+=y[:n]*v*np.cos((pan+1)*np.pi/4);b[i:i+n,1]+=y[:n]*v*np.sin((pan+1)*np.pi/4)
    for s,(mel,ak,ins) in enumerate(FORM):
        for m,b in enumerate(x for x in mel.split('|') if x.strip()):
            T=(s*4+m)*bar;q=b.split();p=0;nt=[]
            for n,d in zip(q[::2],q[1::2]):nt.append((n,p,float(d)));p+=float(d)
            assert abs(p-8)<1e-6,(s,m,p)
            for i,(n,p,d) in enumerate(nt):
                if n=='-':continue
                f=hz(n);a=T+p*e8+(.012 if p%1 else 0);h=1.12 if p%2==0 else .92;ds=d*e8
                orn=d>=1 and p in(0,4) and i+1<len(nt)          # 꾸밈음: 위 음을 짧게 스침
                if 's' in ins:
                    if orn:koy(saz(f*2**(2/12 if n[:-1] not in('A','C#') else 1/12),.05)[:int(.09*SR)]*np.linspace(1,0,int(.09*SR)),a-.045,.16,-.18)
                    koy(saz(f,ds),a,.40*h,-.18)
                    if d>=2:                                     # 긴 음은 잘게 다시 뜯기
                        for z in range(1,int(d*2)):koy(saz(f,.1),a+z*e8/2,.17+.03*(z%2),-.18)
                if 'k' in ins:koy(kanun(f*2,ds),a+.004,.17*h,.42)
                if 'c' in ins:koy(klarnet(f if 's' in ins or s==2 else f,ds*.96),a,.20*h if 's' in ins else .27*h,.14)
            # 화음과 베이스
            ch=[c.split() for c in ak[m].split(';')];ch=ch*2 if len(ch)==1 else ch
            for i in range(2):
                r=ch[i][0];kok=hz(r)/2 if hz(r)>120 else hz(r)/2;ha=T+i*4*e8
                kok=hz(r)/2
                for p,o,v in((0,1,.42),(1.5,1,.22),(2,1.5,.30),(3,2,.26)):koy(.72*bas(kok*o if kok*o>60 else kok*o*2,e8*.9),ha+p*e8,v)
                for p in(1,3):
                    for j,n in enumerate(ch[i]):koy(saz(hz(n)*(1 if j else 2),.12)[:int(.2*SR)],ha+p*e8+j*.007,.12,-.5+.2*j)
                if s in(1,4,5,7):
                    for j,p in enumerate((0,.5,1,1.5,2,2.5,3,3.5)):koy(kanun(hz(ch[i][[0,1,2,1][j%4]])*2,.1),ha+p*e8,.055,.6)
            # 장단: 뒤예크 (둠 텍 - 텍 둠 - 텍 -) + 잔가락
            dolu=(s*4+m)%4==3
            for p,k,v in((0,'d',.62),(1,'t',.34),(3,'t',.38),(4,'d',.55),(6,'t',.40),(2,'k',.16),(2.5,'k',.12),(5,'k',.15),(5.5,'k',.12),(7,'k',.17),(7.5,'k',.14)):
                if dolu and p>=6:continue
                koy({'d':dum,'t':tek,'k':ka}[k](),T+p*e8+(.006 if k=='k' else 0),v*rg.uniform(.92,1.06),{'d':0,'t':.12,'k':.25}[k],dry)
            if dolu:
                for z,p in enumerate((6,6.5,7,7.25,7.5,7.75)):koy(tek(f=520+z*22),T+p*e8,.24+z*.03,.12,dry)
            for p in range(8):koy(tef(),T+p*e8,(.11 if p%2 else .05)*(1 if s else .7),-.45,dry)
            if s>=3 or m==0:
                for p in((0,3,6) if s>=4 else (0,)):koy(zil(),T+p*e8,.045,.5)
            if m==0:koy(tek(.3,430),T,.2,0,dry)
    y=oda(X+dry*.35,.17);y[:len(dry)]+=dry*.65
    z=y[:L].copy();k=len(y)-L
    while k>0:n=min(k,L);z[:n]+=y[L:L+n];y=y[L:];k=len(y)-L              # 꼬리를 앞에 겹쳐 끊김 없이 돎
    z=np.stack([flt(z[:,c],40,o=1) for c in(0,1)],1);z/=np.sqrt((z**2).mean());z=np.tanh(z*.15);z*=.8/np.abs(z).max()
    on=int(.25*SR);return np.r_[z[-on:],z,z[:on]],L/SR
# ---------- 효과음 ----------
def mix(d,*p):
    y=np.zeros(int(d*SR))
    for a,v,s in p:i=int(a*SR);n=min(len(s),len(y)-i);y[i:i+n]+=v*s[:n]
    return y
def kay(f0,f1,d,q=6,h=(1,.3,.1)):t=t_(d);f=f0*(f1/f0)**(t/d);ph=TAU*np.cumsum(f)/SR;return sum(a*np.sin((k+1)*ph) for k,a in enumerate(h))*np.exp(-t*q)*np.minimum(1,t/.004)
def ruz(d,f0,f1,at=.3):                                         # 바람·물: 걸러낸 잡음
    t=t_(d);x=rg.normal(size=len(t));y=np.zeros(len(t));B=512
    for k in range(0,len(t),B):
        u=k/len(t);f=f0*(f1/f0)**u;i0=max(0,k-1500);y[k:k+B]=flt(x[i0:k+B],f*.6,min(f*1.7,18000))[k-i0:]
    e=np.minimum(1,t/(d*at))*np.clip((d-t)/(d*(1-at)),0,1)**1.5;return y*e/(np.abs(y).max()+1e-9)
def cam(d,n,f0=2400,f1=6500):
    y=np.zeros(int(d*SR))
    for i in range(n):
        a=int(rg.uniform(0,d*.55)*SR*(i/n)**.6);f=rg.uniform(f0,f1);t=np.arange(len(y)-a)/SR;y[a:]+=rg.uniform(.3,1)*np.sin(TAU*f*t)*np.exp(-t*rg.uniform(18,45))
    return y/np.abs(y).max()
K=lambda n,d=.3:kanun(hz(n),d)
def efekt():
    gl=['D5','E5','F#5','G5','A5','Bb5','C#6','D6','E6','F#6','A6']
    return {
     'zipla':(mix(.30,(0,.55,kay(300,640,.16,13)),(0,.35,tek(.1,620)),(.01,.35,tel(hz('A5'),.25,.99))),.55),
     'kon':(mix(.2,(0,.8,dum(.18,120)),(0,.18,ka())),.42),
     'kilim':(mix(.6,(0,.5,kay(240,980,.34,5,(1,.45,.2))),(0,.5,dum(.3,130)),*[(.03+i*.035,.35,K(n,.1)) for i,n in enumerate(('D5','F#5','A5','D6'))]),.62),
     'lokum':(mix(.36,(0,.9,kay(330,120,.2,9,(1,.2))),(.05,.5,ruz(.22,500,220,.2)),(.17,.4,kay(150,260,.12,16))),.6),
     'buz':(mix(.6,(0,.55,cam(.55,9,3000,7000)),(0,.45,ruz(.5,3500,7500,.2)),(0,.3,kay(1500,2300,.35,7,(1,)))),.45),
     'simit':(mix(.36,*[(rg.uniform(0,.16)*(i/9),rg.uniform(.5,1),flt(rg.normal(size=int(.03*SR)),900,5200)*np.exp(-t_(.03)*130)) for i in range(10)],(0,.5,tek(.1,300)),(.05,.3,kay(420,190,.2,12))),.55),
     'firtina':(mix(1.5,(0,1,flt(rg.normal(size=int(1.4*SR)),30,170)*np.exp(-t_(1.4)*2.6)*(1+.6*np.sin(TAU*7*t_(1.4)))*3),(0,.5,flt(rg.normal(size=int(.12*SR)),700,7000)*np.exp(-t_(.12)*40)),(.1,.4,ruz(1.2,500,1500,.4))),.72),
     'davul':(mix(.95,(0,1,dum(.6,62)),(0,.3,tek(.2,240)),(.22,.55,tek(.2,430)),(.33,.55,tek(.2,430)),(.44,1,dum(.5,62)),(.44,.3,zil(.5))),.75),
     'lale':(mix(.4,(0,.8,kanun(hz('D6'),.1)[:int(.4*SR)]),(0,.1,zil(.3,4200))),.42),
     'lale20':(mix(1.3,*[(i*.045,.55,K(n,.25)) for i,n in enumerate(gl)],(.5,.35,zil(.8)),(.5,.4,cam(.7,10,3200,7200)),(0,.4,ruz(.6,900,4000,.6))),.62),
     'soru':(mix(.8,(0,.6,K('A5',.4)),(.11,.6,K('D6',.4)),(0,.16,zil(.6))),.45),
     'dogru':(mix(1.0,(0,.6,K('D6',.2)),(.09,.6,K('F#6',.2)),(.18,.7,K('A6',.5)),(.18,.25,zil(.8)),(0,.4,tek()),(.18,.5,tek(.16,640))),.6),
     'yanlis':(mix(.62,(0,.55,klarnet(hz('F4'),.16)),(.2,.6,klarnet(hz('D4'),.3)*np.linspace(1,.7,int(.36*SR))[:len(klarnet(hz('D4'),.3))]),(0,.5,dum(.3,75))),.48),
     'acil':(mix(1.0,(0,.8,cam(.9,26,2200,6800)),(0,.4,tek(.2,500)),*[(.05+i*.05,.3,K(n,.2)) for i,n in enumerate(('A5','C#6','D6','F#6'))]),.55),
     'super':(mix(1.4,(0,.7,ruz(1.2,350,5200,.65)),(0,.8,dum(.5,70)),*[(.08+i*.05,.5,K(n,.2)) for i,n in enumerate(gl)],(.65,.3,zil(.7))),.68),
     'dalga':(mix(1.5,(0,1,ruz(1.4,1800,320,.35)),(.25,.4,ruz(1.0,5200,1800,.3)),(0,.35,dum(.6,55))),.62),
     'hizlan':(mix(.9,*[(i*.075,.35+i*.07,tek(.14,380+i*30)) for i in range(8)],(.62,1,dum(.28,70)),(.62,.3,zil(.28))),.55),
     'dus':(mix(1.7,(0,.7,kay(700,140,.34,3)),(.3,1,ruz(1.2,2600,500,.08)),(.32,.8,dum(.5,58)),*[(.6+rg.uniform(0,.7),.28,kay(rg.uniform(500,800),rg.uniform(1000,1500),.07,20)) for _ in range(7)]),.68),
     'rekor':(mix(2.4,*[(a,.6,saz(hz(n),d)) for n,a,d in(('A4',0,.1),('D5',.13,.1),('F#5',.26,.1),('A5',.39,.3),('F#5',.65,.1),('A5',.78,.1),('D6',.91,.9))],*[(a,.4,K(n,.4)) for n,a in(('A5',.39),('D6',.91),('F#6',.95),('A6',.99))],(0,.6,dum()),(.39,.6,dum()),(.91,.9,dum()),(.91,.4,zil(1.2)),(1.0,.35,cam(1.1,16,3200,7200))),.68),
     'bitti':(mix(1.5,*[(a,.6,saz(hz(n),d)) for n,a,d in(('E5',0,.1),('D5',.15,.1),('C#5',.3,.1),('D5',.48,.6))],(.48,.35,K('D6',.5)),(.48,.6,dum())),.5),
     'tik':(mix(.14,(0,.7,tek(.12,700))),.32)}
def mp3(x,p,br):
    w='/tmp/_ses.wav';wavfile.write(w,SR,(np.clip(x,-1,1)*32767).astype(np.int16));subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a',br,str(p)],check=True);print(p.name,p.stat().st_size//1024,'KB',round(len(x)/SR,2),'s')
if __name__=='__main__':
    m,L=muzik();mp3(m,R/'music/zipla.mp3','112k')
    out=[np.zeros(int(.05*SR)),np.ones(12)*.95,np.zeros(int(.15*SR))];p=sum(map(len,out));tab={}   # 맨 앞 '딱' 소리로 해독 때 밀린 만큼을 잼
    m0=int(.05*SR)
    for k,(y,v) in efekt().items():
        y=y/np.abs(y).max()*v;f=int(.004*SR);y[-f*4:]*=np.linspace(1,0,f*4);tab[k]=[round((p-m0)/SR,4),round(len(y)/SR,3)];out+=[y,np.zeros(int(.08*SR))];p+=len(y)+int(.08*SR)
    mp3(np.concatenate(out),R/'jump/ses.mp3','96k');
    J=R/'jump.js';s=J.read_text();i=s.index('const SES=');j=s.index('\n',i);J.write_text(s[:i]+'const SES='+json.dumps(tab,separators=(',',':'))+f',DON=[.25,{L:.5f}];'+s[j:]);print('dongu',L)
