import json,sys;sys.argv=['x'];sys.path.insert(0,'tools/vurus');from fit import *
K=json.load(open('tools/vurus/kutu.json'))
def layout(ch):
    n=ord(ch)-0xAC00;c,v,j=CH[n//588],JU[n%588//28],JO[n%28];b=K[v+('1' if j else '0')];V=list(MIX.get(v,v));out=[]
    G={'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'}
    parts=[(c+'s' if c in 'ㄱㅋ' and v in 'ㅏㅐㅑㅒㅓㅔㅕㅖㅣ' else c,b[:4])]+[(x,b[4+4*i:8+4*i]) for i,x in enumerate(V)]
    if j:
        q=b[-4:]
        if j in G:w=(q[2]-q[0]+12-6)/2;parts+=[(G[j][0],[q[0]-6,q[1],q[0]-6+w,q[3]]),(G[j][1],[q[2]+6-w,q[1],q[2]+6,q[3]])]
        else:parts.append((j,q))
    for k,bx in parts:
        st=STK[k];p=np.array([q for s in st for q in s],float);lo=p.min(0);r=p.max(0)-lo;r[r<1]=1
        for s in st:out.append([tuple(np.array(bx[:2])+(np.array(q)-lo)/r*(np.array(bx[2:])-np.array(bx[:2]))) for q in s])
    return out
T='가나고구그기한국강아지고양이꽃병원의자까꿔왜뭐위닭없않읽넓쌍빵딸짜코끼리호랑이학교책컴퓨터포도볶음밥괜찮아웨예얘요유뷔흰'
S=110;im=Image.new('RGB',(S*15,S*2*((len(T)+14)//15)),'white');d=ImageDraw.Draw(im);f=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',100,index=1)
for i,ch in enumerate(T):
    x,y=i%15*S,i//15*S*2;x0,y0,x1,y1=d.textbbox((0,0),ch,font=f);d.text((x+(S-f.getlength(ch))/2,y+S/2-(y0+y1)/2),ch,font=f,fill='#ccc')
    for s in layout(ch):
        for o in(0,S):d.line([(x+5+a,y+5+b+o) for a,b in s],fill='#0b4da2' if o==0 else '#555',width=2 if o==0 else 9,joint='curve')
im.save('/tmp/vur.png')
