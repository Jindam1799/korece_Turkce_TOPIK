/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 레벨 테스트: 15문제(5문제씩 3단계)로 TOPIK Ⅰ 점수 범위를 어림. 문제는 덩이가 새로 쓴 것. 홈페이지 시안과 같은 내용 */
window.SEVIYE=(function(){'use strict';
// 덩이 레벨 테스트 문제 은행 (모두 새로 씀). b = 어림 난이도(기록이 모이면 고침), t = 유형, a = 맞는 답 번호(0부터)
// S1 모두 → 3개 이상 맞히면 S2H, 아니면 S2E → S2E: 3개 이상 S3M / 아니면 S3L, S2H: 3개 이상 S3H / 아니면 S3M
const Q={
S1:[
{id:'a1',k:'D',t:'konus',b:-1.5,d:[['','지금 몇 시예요?']],o:['세 시예요.','세 개예요.','세 명이에요.','세 살이에요.'],a:0},
{id:'a2',k:'D',t:'yer',b:-.8,d:[['여자','어디가 아프세요?'],['남자','어제부터 목이 아프고 열이 나요.']],o:['병원','은행','식당','서점'],a:0},
{id:'a3',k:'O',t:'gram',b:-.5,s:'저는 매일 아침 버스(    ) 학교에 가요.',o:['로','를','에서','하고'],a:0},
{id:'a4',k:'O',t:'kelime',b:-1,s:'날씨가 (    ). 그래서 코트를 입었어요.',o:['추워요','더워요','맛있어요','비싸요'],a:0},
{id:'a5',k:'O',t:'metin',b:0,s:'저는 주말에 보통 집에서 쉽니다. 하지만 이번 주말에는 친구와 바다에 갈 겁니다. 그래서 오늘 수영복을 샀습니다.',o:['이번 주말에 바다에 갑니다.','오늘 바다에 갔습니다.','주말마다 바다에 갑니다.','친구가 수영복을 샀습니다.'],a:0}],
S2E:[
{id:'b1',k:'D',t:'konus',b:-2.2,d:[['','이름이 뭐예요?']],o:['엘리프예요.','스무 살이에요.','네, 이름이에요.','튀르키예에서 왔어요.'],a:0},
{id:'b2',k:'D',t:'konus',b:-1.5,d:[['','도와주셔서 감사합니다.']],o:['아니에요.','안녕히 가세요.','미안해요.','처음 뵙겠습니다.'],a:0},
{id:'b3',k:'O',t:'metin',b:-1.8,s:'사과를 먹어요. 포도도 먹어요. 모두 맛있어요.',o:['과일','날씨','시간','가족'],a:0,q:'konu'},
{id:'b4',k:'O',t:'gram',b:-1.6,s:'이것은 제 책(    ).',o:['이에요','예요','있어요','해요'],a:0},
{id:'b5',k:'O',t:'metin',b:-1.2,ilan:1,s:'시민 도서관\n여는 시간: 09:00~18:00\n쉬는 날: 월요일',o:['월요일에는 문을 안 엽니다.','날마다 문을 엽니다.','아침 여덟 시에 문을 엽니다.','저녁 일곱 시에 문을 닫습니다.'],a:0}],
S2H:[
{id:'c1',k:'D',t:'konusma',b:.3,d:[['남자','내일 같이 영화 볼래요?'],['여자','미안해요. 내일은 가족 모임이 있어서 못 가요. 토요일은 어때요?']],o:['여자는 토요일에 영화를 보고 싶어 합니다.','두 사람은 내일 영화를 봅니다.','여자는 가족과 영화를 봅니다.','남자는 토요일에 모임이 있습니다.'],a:0},
{id:'c2',k:'D',t:'konusma',b:.6,d:[['여자','이 가방은 좀 작아요. 더 큰 것은 없어요?'],['남자','큰 것은 다 팔렸어요. 다음 주에 다시 들어와요.']],o:['큰 가방은 지금 없습니다.','여자는 작은 가방을 샀습니다.','가게는 다음 주에 쉽니다.','남자는 가방을 바꿨습니다.'],a:0},
{id:'c3',k:'O',t:'gram',b:.4,s:'배가 고프(    ) 밥을 먼저 먹읍시다.',o:['면','려고','거나','지만'],a:0},
{id:'c4',k:'O',t:'gram',b:0,s:'비가 많이 와서 운동장에서 축구를 할 수 (    ).',o:['없었어요','있었어요','않았어요','못했어요'],a:0},
{id:'c5',k:'O',t:'metin',b:.8,s:'한국에 처음 왔을 때는 음식이 매워서 잘 못 먹었습니다. 그런데 이제는 김치가 없으면 밥을 먹을 수 없습니다.',o:['지금은 김치를 아주 좋아합니다.','지금도 매운 음식을 못 먹습니다.','처음부터 김치를 좋아했습니다.','한국에 온 적이 없습니다.'],a:0}],
S3L:[
{id:'d1',k:'D',t:'konus',b:-2,d:[['','어디에 가요?']],o:['시장에 가요.','시장이에요.','시장에서 사요.','시장이 커요.'],a:0},
{id:'d2',k:'D',t:'yer',b:-1.4,d:[['남자','이거 얼마예요?'],['여자','두 개에 천 원이에요.']],o:['가게','병원','학교','공항'],a:0},
{id:'d3',k:'O',t:'gram',b:-1.7,s:'저는 커피를 안 마셔요. 차(    ) 마셔요.',o:['를','가','에','에서'],a:0},
{id:'d4',k:'O',t:'kelime',b:-1.6,s:'이 방은 커요. 하지만 저 방은 (    ).',o:['작아요','많아요','길어요','비싸요'],a:0},
{id:'d5',k:'O',t:'metin',b:-.9,ilan:1,s:'민수 씨, 저 지금 도서관이에요.\n공부가 끝나면 여섯 시에 갈게요.\n- 수진',o:['수진 씨는 지금 도서관에 있습니다.','민수 씨는 지금 도서관에 있습니다.','수진 씨는 여섯 시에 공부를 시작합니다.','두 사람은 같이 공부하고 있습니다.'],a:0}],
S3M:[
{id:'e1',k:'D',t:'konusma',b:.1,d:[['여자','버스가 왜 안 오지요?'],['남자','지금 길이 많이 막혀요. 지하철을 타는 게 빠를 거예요.']],o:['지하철을 타는 것이 좋습니다.','버스를 기다려야 합니다.','걸어가는 것이 빠릅니다.','길이 막히지 않습니다.'],a:0,q:'fikir'},
{id:'e2',k:'D',t:'konusma',b:.2,d:[['남자','여기에서 사진 찍어도 돼요?'],['여자','아니요, 이 안에서는 안 돼요. 밖에서는 괜찮아요.']],o:['밖에서 사진을 찍을 수 있습니다.','안에서 사진을 찍을 수 있습니다.','밖에서도 사진을 찍으면 안 됩니다.','여자가 사진을 찍어 줍니다.'],a:0},
{id:'e3',k:'O',t:'gram',b:-.1,s:'책을 빌리(    ) 도서관에 가요.',o:['러','면','지만','거나'],a:0},
{id:'e4',k:'O',t:'kelime',b:0,s:'동생은 저보다 키가 (    ) 커요.',o:['더','가장','아직','벌써'],a:0},
{id:'e5',k:'O',t:'metin',b:.4,s:'우리 동네에는 작은 빵집이 있습니다. 아침 일찍 가면 따뜻한 빵을 살 수 있습니다. 하지만 오후에는 빵이 거의 없습니다.',o:['오후에는 빵을 사기 어렵습니다.','빵집은 아주 큽니다.','빵집은 오후에 문을 엽니다.','아침에는 따뜻한 빵이 없습니다.'],a:0}],
S3H:[
{id:'f1',k:'D',t:'konusma',b:1.2,d:[['남자','요즘 잠을 잘 못 자요.'],['여자','자기 전에 휴대폰을 보는 습관부터 고치는 게 어때요? 저도 그렇게 하고 나서 훨씬 좋아졌어요.']],o:['자기 전에 휴대폰을 안 보는 것이 좋습니다.','잠은 적게 자도 괜찮습니다.','휴대폰을 새것으로 바꿔야 합니다.','아침에 일찍 일어나야 합니다.'],a:0,q:'fikir'},
{id:'f2',k:'D',t:'konusma',b:1.5,d:[['여자','신청은 어제까지 아니었어요?'],['남자','신청하는 사람이 적어서 이번 주 금요일까지로 늘었어요.']],o:['이번 주 금요일까지 신청할 수 있습니다.','신청은 어제 끝났습니다.','신청한 사람이 아주 많았습니다.','여자는 이미 신청했습니다.'],a:0},
{id:'f3',k:'O',t:'gram',b:2,s:'버스를 놓치는 (    ) 회의에 늦었습니다.',o:['바람에','김에','대신에','대로'],a:0},
{id:'f4',k:'O',t:'gram',b:1.3,s:'저는 아무리 (    ) 아침은 꼭 먹습니다.',o:['바빠도','바빠서','바쁘면','바쁘니까'],a:0},
{id:'f5',k:'O',t:'metin',b:2.2,q:'bos',s:'사람들은 물건을 살 때 가격만 보지 않는다. 값이 같으면 포장이 예쁜 것을 고르는 사람이 많다. 그래서 회사들은 (    ) 많은 돈을 쓴다.',o:['포장을 만드는 데','가격을 올리는 데','가게를 줄이는 데','물건을 버리는 데'],a:0}]
};
const yol=(n,d)=>n===1?(d[0]>=3?'S2H':'S2E'):d.g2==='S2H'?(d[1]>=3?'S3H':'S3M'):(d[1]>=3?'S3M':'S3L');
// 실력(θ) 어림: 찍어서 맞힐 확률 20%를 넣은 모형. '모르겠어요'는 찍지 않은 것으로 셈
// 앞으로 고칠 것: 모인 기록으로 b 를 다시 계산하고, SINAV(시험 문제 난이도 분포)를 실제 모의고사 점수에 맞춤
const SINAV=Array.from({length:70},(_,i)=>-2.4+4.4*i/69),L=x=>1/(1+Math.exp(-x));
function puan(th){let s=0;for(const b of SINAV)s+=.2+.8*L(1.3*(th-b));return s/70*200}
function tahmin(A){let W=0,M=0,g=[];for(let t=-4;t<=4.01;t+=.1){let l=-t*t/(2*1.8*1.8);for(const{b,r}of A){const p=L(1.3*(t-b)),q=.2+.8*p;l+=Math.log(r===1?q:r===0?1-q:(1-p))}g.push([t,l])}const m=Math.max(...g.map(x=>x[1]));g=g.map(([t,l])=>[t,Math.exp(l-m)]);W=g.reduce((s,x)=>s+x[1],0);
 // 점수의 가운데 80% 범위
 let c=0,al=null,us=null;for(const[t,w]of g){c+=w/W;if(al===null&&c>=.1)al=puan(t);if(us===null&&c>=.9)us=puan(t);M+=t*w/W}
 const y=x=>Math.max(0,Math.min(200,Math.round(x/5)*5));return{th:M,p:y(puan(M)),al:y(al),us:y(us)}}


const SES='';// 녹음 파일을 만들면 'topik/seviye/' (파일 이름: 문제 번호.mp3). 비어 있으면 기기 음성
let H,D=null,cur,yer,sec,t0,tm,au=new Audio();const $=i=>document.getElementById(i),T=(a,b)=>H.T(a,b),E=s=>H.E(s);
const TUR={konus:['Kısa cevaplar','짧은 대답'],yer:['Yer bulma','장소 알기'],konusma:['Konuşmayı anlama','대화 이해'],kelime:['Kelime','단어'],gram:['Dil bilgisi','문법'],metin:['Metni anlama','글 이해']};
const YN={konus:['Dinle ve uygun cevabı seç.','듣고 알맞은 대답을 고르세요.'],yer:['Konuşma nerede geçiyor?','여기는 어디인가요?'],konusma:['Dinle ve doğru cümleyi seç.','듣고 맞는 것을 고르세요.'],kelime:['Boşluğa uygun kelimeyi seç.','빈칸에 알맞은 말을 고르세요.'],gram:['Boşluğa uygun olanı seç.','빈칸에 알맞은 것을 고르세요.'],metin:['Oku ve doğru cümleyi seç.','읽고 맞는 것을 고르세요.'],konu:['Metin ne hakkında?','무엇에 대한 글인가요?'],fikir:['Son konuşan kişinin düşüncesi hangisi?','마지막 사람의 생각은 무엇인가요?'],bos:['Boşluğa uygun olanı seç.','빈칸에 알맞은 것을 고르세요.']};
const CAL={konus:['Her gün kısa soru–cevap dinle ve sesli tekrar et.','짧은 질문과 대답을 날마다 듣고 따라 말해요.'],yer:['Yer adlarını ve orada sık kullanılan cümleleri çalış.','장소 이름과 그곳에서 자주 쓰는 말을 공부해요.'],konusma:['Konuşmayı önce metinsiz, sonra metniyle dinle.','대화를 먼저 그냥 듣고, 다음에 글을 보며 들어요.'],kelime:['TOPIK I kelimelerinden her gün 10 tane çalış.','TOPIK Ⅰ 단어를 날마다 10개씩 공부해요.'],gram:['Her gün bir yapı seç ve onunla üç cümle kur.','날마다 문법 하나를 골라 문장 세 개를 만들어요.'],metin:['Kısa metinlerde “kim, ne zaman, nerede”yi bul.','짧은 글에서 누가, 언제, 어디서를 찾아요.']};
const SV=[['Temelini kuruyorsun','기초를 쌓고 있어요','Hangıl ve ilk kelimelerle devam et. 1. seviyeye adım adım yaklaşıyorsun.','한글과 첫 단어부터 차근차근 하면 1급에 가까워져요.'],['1. seviyeye yakınsın','1급에 가까워요','1. seviye için 80 puan gerekir. Birkaç eksik konu seni oraya taşıyabilir.','1급은 80점부터예요. 부족한 부분을 채우면 닿을 수 있어요.'],['1. seviye civarındasın','1급 정도예요','Temelin var. Sıradaki hedefin 2. seviye, yani 140 puan.','기초가 있어요. 다음 목표는 2급, 140점이에요.'],['2. seviyeye yakınsın','2급에 가까워요','Konuşmaları ve metinleri iyi anlıyorsun. Eksiklerini kapatıp 2. seviyeyi hedefle.','대화와 글을 잘 이해해요. 약한 부분을 채워 2급에 도전해요.'],['TOPIK II’yi düşünebilirsin','TOPIK Ⅱ도 생각해 봐요','TOPIK I soruları sana kolay geldi. Yazma ve uzun metinlerle devam edebilirsin.','TOPIK Ⅰ 문제가 쉬웠어요. 쓰기와 긴 글로 넘어가도 좋아요.']];
const CSS='.svol{position:relative;height:16px;border-radius:99px;background:#e6ecf4;margin:36px 8px 30px}.svol i{position:absolute;top:0;bottom:0;border-radius:99px;background:#0b4da2}.svol span{position:absolute;top:-25px;transform:translateX(-50%);font-size:13px;font-weight:800;white-space:nowrap}.svol span::after{content:"";position:absolute;left:50%;top:22px;height:22px;border-left:2px dashed #8fa6c8}.svol small{position:absolute;top:20px;font-size:13px;color:var(--muted);font-weight:700}.tkr .svar{font-size:42px}.svcl{text-align:left;display:grid;gap:8px;margin:12px 0 0}.svcl p{margin:0;background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 14px;font-size:15px;line-height:1.45}.svcl b{display:block;color:#0b3b80}.svil{background:#fff;border:3px solid #0b3b80;border-radius:16px;padding:14px;text-align:center;white-space:pre-line}.svyz{border:0;background:none;color:#0b4da2;font:800 15px Nunito,"Noto Sans KR",sans-serif;text-decoration:underline;min-height:44px;cursor:pointer}.svdy{white-space:pre-line;background:#f4f8fd;border-radius:14px;padding:10px 14px}.tkm s{display:inline-block;min-width:3em;border-bottom:3px solid #0b4da2;text-decoration:none}';
const kar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function sus(){clearTimeout(tm);try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}const p=document.querySelector('#tkG .tkp');if(p)p.classList.remove('cal')}
function yazi(){const y=$('svD');if(y){y.hidden=false;D.yz=1}const b=$('svY');if(b)b.hidden=true}
function cal(){const q=cur,p=document.querySelector('#tkG .tkp');sus();H.X.sus();p.classList.add('cal');
 if(SES){au.src=SES+q.id+'.mp3?v=1';au.onended=sus;au.onerror=()=>{sus();yazi()};au.play().catch(()=>{sus();yazi()});return}
 if(!self.speechSynthesis){sus();return yazi()}
 let g=false;const V=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));q.d.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x[1]);u.lang='ko-KR';u.rate=.86;u.pitch=x[0]==='남자'?.75:1.12;if(V.length)u.voice=V[i%V.length];u.onstart=()=>{g=true};if(i===q.d.length-1)u.onend=()=>{if(cur===q)sus()};speechSynthesis.speak(u)});tm=setTimeout(()=>{if(!g&&cur===q){sus();yazi()}},2200)}
function ac(h){H=h;if(!$('svCss')){const s=document.createElement('style');s.id='svCss';s.textContent=CSS;document.head.appendChild(s)}D={g:['S1'],ok:[],c:[],q:Q.S1.slice()};H.X.show('topik');soru()}
function soru(){cur=D.q[D.c.length];sec=null;yer=kar([0,1,2,3]);t0=Date.now();ciz()}
function ciz(){const i=D.c.length,q=cur,y=YN[q.q||q.t],d=q.k==='D';
 $('topik').innerHTML='<div class="tkb"><button class="icon" type="button" id="tkX" aria-label="'+T('Kapat','닫기')+'">'+H.CAR+'</button><div class="line"><i style="width:'+i/15*100+'%"></i></div><b>'+(i+1)+'/15</b></div><div id="tkG"><div class="tkk"><div class="tkd"><img src="topik/deongi.webp?v=1" alt="" width="54" height="70"><p>'+(d?T('İyi dinle!','잘 들어 봐요!'):T('Sakin oku.','천천히 읽어요.'))+'</p><span class="tkno">'+(d?T('Dinleme','듣기'):T('Okuma','읽기'))+'<b>'+(i+1)+'</b></span></div><div class="tky"><span class="kr" lang="ko">'+E(y[1])+'</span>'+(H.X.ko()?'':'<small>'+E(y[0])+'</small>')+'</div>'+
 (d?'<div class="tkp"><button type="button" id="tkD" aria-label="'+T('Dinle','듣기')+'">'+H.svg(H.ON)+'</button><button class="svyz" type="button" id="svY">'+T('Ses gelmiyor mu? Metni göster','소리가 안 나와요? 글로 보기')+'</button></div><div class="tkm kr svdy" id="svD" lang="ko" hidden>'+q.d.map(x=>(x[0]?x[0]+': ':'')+E(x[1])).join('\n')+'</div>':'<div class="tkm kr'+(q.ilan?' svil':'')+'" lang="ko">'+E(q.s).replace(/\( +\)/,'<s>&nbsp;</s>')+'</div>')+
 '<div class="tko" lang="ko">'+yer.map((o,n)=>'<button type="button" data-o="'+o+'"><i>'+(n+1)+'</i><span>'+E(q.o[o])+'</span></button>').join('')+'</div></div></div><div class="tkf"><button class="secondary" type="button" id="svB">'+T('Bilmiyorum','모르겠어요')+'</button><button class="primary" type="button" id="tkN" disabled>'+T('Devam','다음')+'</button></div>';
 $('tkX').onclick=sor;if(d){$('tkD').onclick=cal;$('svY').onclick=()=>{sus();yazi()}}
 $('tkG').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;sec=+b.dataset.o;$('tkG').querySelectorAll('[data-o]').forEach(x=>x.classList.toggle('s',x===b));$('tkN').disabled=false};
 $('tkN').onclick=()=>{if(sec!==null)ver(sec===cur.a?1:0)};$('svB').onclick=()=>ver(2)}
function ver(r){sus();const q=cur;D.c.push({id:q.id,t:q.t,b:q.b,r,ms:Math.min(3e5,Date.now()-t0)});const n=D.c.length;if(n===5||n===10){D.ok.push(D.c.slice(-5).filter(x=>x.r===1).length);const d=D.ok.slice();d.g2=D.g[1];const G=yol(D.ok.length,d);D.g.push(G);D.q.push(...Q[G])}n===15?bitir():soru()}
function sira(p){return p<65?0:p<95?1:p<125?2:p<170?3:4}
function bitir(){const s=tahmin(D.c);if(s.al<=55)s.al=0;D.s=s;const K=H.X.S();K.tk=K.tk||{};K.tk.sv=(K.tk.sv||[]).concat({t:Date.now(),v:1,p:s.p,al:s.al,us:s.us,c:D.c.map(x=>[x.id,x.r,Math.round(x.ms/1000)])}).slice(-5);H.X.save();H.X.calisti();
 const B=SV[sira(s.p)],Z={};for(const x of D.c){const g=Z[x.t]||(Z[x.t]=[0,0]);g[1]++;g[0]+=x.r===1}const S=Object.entries(Z).map(([t,g])=>({t,g,o:g[0]/g[1]})).sort((a,b)=>b.o-a.o),zy=S.filter(x=>x.o<.7).slice(-2).reverse(),k=H.X.ko()?1:0;
 $('topik').innerHTML='<div class="tkb"><button class="icon" type="button" id="tkX" aria-label="'+T('Kapat','닫기')+'">'+H.CAR+'</button><div class="line"><i style="width:100%"></i></div></div><div id="tkG" class="tkr"><div class="pt" aria-hidden="true"><img src="topik/deongi.webp?v=1" alt="" width="76" height="98"></div><h2 style="font-size:27px">'+B[k]+'</h2><p>'+B[2+k]+'</p><div class="tkc"><h2 class="svar">'+s.al+'–'+s.us+'</h2><small style="font-weight:700;color:var(--muted)">'+T('tahminî puan aralığı (200 üzerinden)','예상 점수 범위 (200점 만점)')+'</small><div class="svol"><i style="left:'+s.al/2+'%;width:'+Math.max(4,(s.us-s.al)/2)+'%"></i><span style="left:40%">'+T('1. seviye','1급')+' 80</span><span style="left:70%">'+T('2. seviye','2급')+' 140</span><small style="left:0">0</small><small style="right:0">200</small></div></div><p class="tiny" style="margin:10px 0">'+T('Bu, 15 soruya dayanan bir tahmindir. Resmî TOPIK puanı değildir.','15문제로 어림한 결과예요. 공식 TOPIK 점수가 아니에요.')+'</p><div class="tkc tkl">'+S.map(x=>'<div class="'+(zy.includes(x)?'z':'')+'">'+TUR[x.t][k]+'<span>'+x.g[0]+' / '+x.g[1]+'</span><i><u style="width:'+x.o*100+'%"></u></i></div>').join('')+'</div><div class="svcl">'+(zy.length?zy:S.slice(-1)).map(x=>'<p><b>'+TUR[x.t][k]+'</b>'+CAL[x.t][k]+'</p>').join('')+'</div></div><div class="tkf"><button class="secondary" type="button" id="svR">'+T('Yeniden çöz','다시 풀기')+'</button><button class="primary" type="button" id="tkB">'+T('Bitir','끝내기')+'</button></div>';
 D.son=1;$('tkX').onclick=$('tkB').onclick=cik;$('svR').onclick=()=>ac(H)}
function cik(){sus();D=null;cur=null;H.cik()}
function sor(){const w=$('topik').querySelector('.sheet-wrap');if(w){w.remove();return}if(!D||D.son||!D.c.length)return cik();sus();H.kutu(T('Testten çıkılsın mı? Cevapların kaydedilmez.','테스트를 그만둘까요? 고른 답은 저장되지 않아요.'),T('Evet, çık','네, 나가기'),T('Hayır, devam et','아니요, 계속'),cik)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&D)sus()});
return{ac,geri:sor,acik:()=>!!D}
})();
