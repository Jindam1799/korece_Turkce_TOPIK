/* 덩이점프 · Zıpla Deongi. © 2026 JINDAM LANGUAGE LAB (WONJU) · Tüm hakları saklıdır · 무단 복제·재배포 금지
   이스탄불 하늘을 오르는 점프 게임. TOPIK Ⅰ 단어. 게임을 열 때만 불러옴 (app.js djOpen).
   그림: tools/oyun_art.js → jump/*.webp */
window.DJUMP=(()=>{'use strict';
const $=id=>document.getElementById(id),W=400,G=.45,JV=-10.2,MV=4.6,PX=22/* 1m = 22칸: 한 번 점프에 3~5m */,GATE=30,LALE=20;
const pick=a=>a[Math.random()*a.length|0],R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const NAMES=['d0','d1','d2','d3','d4','d5','d6','c72','c100','c140','k72','k100','k140','hali','simit','lokum','buz','firtina','davul','lale','kapi','naz','iskele','saksi','su1','su2','su','b0','b1','b2','b3','b4','b5'];
const HIZ=[.48,.0125],EK=[.55,2.4,7];/* 파도: 처음 빠르기, 1초마다 더함 / 1번 틀림, 연달아 2번 틀림, 몇 초 동안 */
let A,I={},cv,g,DPR=1,SC=1,H=800,OX=0,on=false,raf=0,last=0,acc=0,st='menu',T=0;
let p,pl,items,parts,cam,sea,gen,score,run,quiz,qT=0,key={l:0,r:0,j:0},buf=0,shake=0,msgs=[];
const L=(tr,ko)=>A.lang()==='ko'?ko:tr;
const PLACES=[[23,'Kız Kulesi kadar yükseldin!','크즈 쿨레시만큼 올라왔어요!'],[63,'Galata Kulesi kadar yükseldin!','갈라타 탑만큼 올라왔어요!'],[237,'Seul’deki Namsan Kulesi kadar!','서울 남산타워만큼 높아요!'],[369,'Çamlıca Kulesi kadar!','이스탄불 참르자 탑만큼 높아요!'],[555,'Lotte Kulesi kadar!','롯데월드타워만큼 높아요!'],[1000,'1000 m! Yıldızlara dokundun!','1000m! 별에 닿았어요!']];
/* ---------- 그림 불러오기 ---------- */
// 먼저: 첫 화면에 필요한 그림. 나중: 높은 하늘 b2~b5 (뒤에서 불러오고, 오기 전에는 비슷한 색)
const SON=['b2','b3','b4','b5'],GOK={b0:['#4f93df','#2f6cb8'],b1:['#3a72c8','#4f93df'],b2:['#6a5bb0','#3a72c8'],b3:['#2b2a6e','#6a5bb0'],b4:['#141945','#2b2a6e'],b5:['#141945','#141945']};
const al=n=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>{const k=()=>{m.t0=performance.now();I[n]=m;ok()};m.decode?m.decode().then(k,k):k()};m.onerror=no;m.src='jump/'+n+'.webp?v=12'}),tek=n=>al(n).catch(()=>new Promise(o=>setTimeout(o,700)).then(()=>al(n)));
let ready=null,late=null;function load(){return ready||(ready=Promise.all(NAMES.filter(n=>!SON.includes(n)).concat('kapak').map(tek)).then(()=>{hepsi().catch(()=>{})}).catch(e=>{ready=null;throw e}))}
function hepsi(){return late||(late=Promise.all(SON.map(n=>I[n]?0:tek(n))).catch(e=>{late=null;throw e}))}
/* ---------- 문제 ---------- */
const base=t=>String(t).toLocaleLowerCase('tr').replace(/\([^)]*\)/g,' ').split(/[,;\/]/).map(x=>x.replace(/[.!?…]/g,'').replace(/\s+/g,' ').trim()).filter(Boolean);
const ES=[/고맙|고마|감사/,/미안|죄송/,/괜찮|좋/,/안녕|인사|반갑/,/선생|교사/,/식당|음식점/,/지금|이제|방금/];// 뜻이 비슷해 헷갈리는 말은 함께 안 나옴
const clash=(a,b)=>a.ko===b.ko||ES.some(r=>r.test(a.ko)&&r.test(b.ko))||base(a.tr).some(x=>base(b.tr).includes(x));
function pool(){const u=A.words(),t=A.set().t||'';const w=t?u.filter(x=>x.unit===t):u;return w.length>=12?w:u}
function make(kind){const P=pool();let w=null;
 if(run.bad.length&&Math.random()<.35)w=pick(run.bad);
 for(let i=0;(!w||run.recent.includes(w.id))&&i<40;i++){const a=pick(P),b=pick(P);w=A.weight(a)<=A.weight(b)?a:b}
 run.recent.push(w.id);if(run.recent.length>Math.min(14,P.length>>1))run.recent.shift();
 let k=kind==='davul'?'dinle':kind;if(k==='kapi'){const r=Math.random();k=r<.45?'kt':r<.72?'tk':w.pairs.length?'cift':'kt'}
 let q=w;if(k==='cift')q=pick(w.pairs);
 const O=[q],all=A.words(),same=P.filter(x=>x.unit===w.unit);
 for(let i=0;O.length<3&&i<400;i++){const src=i<160?same:all;let o=pick(src);if(!o||o.id===w.id)continue;if(k==='cift'){if(!o.pairs.length)continue;o=pick(o.pairs)}if(O.some(x=>clash(x,o)))continue;O.push(o)}
 O.sort(()=>Math.random()-.5);return{k,w,q,O,src:kind,pair:k==='cift'?q:w.pairs[0]||null}}
function ask(kind,obj){st='quiz';key.l=key.r=key.j=0;const q=quiz=make(kind);q.obj=obj;q.t0=performance.now();A.sus&&A.sus();music(.2);ses(kind==='davul'?'davul':'soru',kind==='davul'?.8:.6);
 const b=$('djQ');b.className='djq'+(kind==='davul'?' dv':'');b.hidden=false;const okur=q.k!=='tk';
 const top=q.k==='tk'?`<b class="djw tr">${A.esc(q.q.tr)}</b>`:q.k==='dinle'?`<b class="djw" lang="ko" id="djHid">?</b>`:`<b class="djw" lang="ko">${A.esc(q.q.ko)}</b>`;
 b.innerHTML=`<p class="djh">${kind==='davul'?L('Dinle ve anlamını seç · süper zıplama!','듣고 뜻을 골라요 · 맞히면 슈퍼점프!'):q.k==='tk'?L('Korecesi hangisi?','한국어로 무엇일까요?'):L('Anlamı ne?','무슨 뜻일까요?')}</p><div class="djt">${top}${okur?`<button type="button" class="djs" id="djSay" aria-label="${L('Dinle','듣기')}"><svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15 9a4 4 0 0 1 0 6M17.500 6.500a7.500 7.500 0 0 1 0 11"/></svg></button>`:''}${q.k==='dinle'?`<button type="button" class="djg" id="djShow">${L('Yazıyı göster','글자 보기')}</button>`:''}</div><div class="djo">${q.O.map((o,i)=>`<button type="button" data-i="${i}"${q.k==='tk'?' lang="ko"':''}>${A.esc(q.k==='tk'?o.ko:o.tr)}</button>`).join('')}</div><div class="djr" id="djR" aria-live="polite"></div>`;
 if(okur){A.speak(q.q.ko);$('djSay').onclick=()=>A.speak(q.q.ko)}
 if(q.k==='dinle')$('djShow').onclick=e=>{$('djHid').textContent=q.q.ko;e.currentTarget.remove()};
 b.querySelectorAll('.djo button').forEach(x=>x.onclick=()=>{if(!q.kil)answer(+x.dataset.i)});sig(b.querySelector('.djo'));$('djump').classList.add('soru');kilit(q,b.querySelector('.djo'))}
// 보기 3개를 가로로: 가장 긴 낱말이 칸에 들어가는 글자 크기. 너무 작아지면 세로로
let olc=null;function sig(o){const B=[...o.children],w=B[0].clientWidth-10,x=olc||(olc=document.createElement('canvas').getContext('2d'));x.font='800 100px Nunito,"Noto Sans KR",sans-serif';let m=1;for(const b of B)for(const s of b.textContent.split(/\s+/))m=Math.max(m,x.measureText(s).width);
 let f=Math.min(18,Math.floor(w/m*980)/10);if(f<13){o.classList.add('dik');f=17}B.forEach(b=>b.style.fontSize=f+'px')}
// 점프하던 손가락이 답을 누르지 않게: 0.35초 동안 잠그고, 그 사이 또 누르면 손을 뗀 뒤 0.2초 더 (길어야 1.2초)
let par=new Set(),son0=0;function kilit(q,o){q.kil=1;o.classList.add('kil');const t0=performance.now(),f=()=>{if(quiz!==q)return;const n=performance.now();if(n-t0<1200&&(n-t0<350||par.size||n-son0<200))return setTimeout(f,60);q.kil=0;o.classList.remove('kil')};f()}
function answer(i){const q=quiz;if(!q||q.done!=null)return;const ok=q.O[i]===q.q;q.done=ok;run.n++;A.mark(q.w,ok);
 $('djQ').querySelectorAll('.djo button').forEach((x,k)=>{x.disabled=true;x.className=q.O[k]===q.q?'ok':k===i?'no':'dim'});if($('djHid'))$('djHid').textContent=q.q.ko;if($('djShow'))$('djShow').remove();
 if(ok){run.ok++;run.bad=run.bad.filter(w=>w.id!==q.w.id);}else{if(!run.bad.some(w=>w.id===q.w.id))run.bad.push(q.w);if(!run.miss.some(w=>w.id===q.w.id))run.miss.push(q.w)}
 q.c=q.q;ses(ok?'dogru':'yanlis',.9);if(!ok)$('djQ').classList.add('yan2');clearTimeout(qT);qT=setTimeout(()=>{if(quiz===q)close()},ok?260:1000)}
// 연달아 틀린 횟수: 1번은 버틸 만하게, 2번부터는 거의 잡힐 만큼. 맞히면 바로 잠잠해짐
function close(){clearTimeout(qT);const q=quiz;if(!q||q.done==null)return;quiz=null;$('djQ').hidden=true;$('djump').classList.remove('soru');st='play';last=performance.now();music(.42);buf=0;
 if(q.src==='kapi')openGate(q.obj);
 if(q.done){run.yan=0;run.ek=0;run.ekT=0;run.fast=Math.max(0,run.fast-.05);say(q.c.ko+' = '+(q.c.tr.length>26?q.c.tr.slice(0,25)+'…':q.c.tr),'#fff3b8');if(q.src==='kapi')boost(5,false);else{boost(14+run.sup*1.6,true);run.sup=Math.min(8,run.sup+1)}const h=run;setTimeout(()=>{if(on&&run===h&&st==='play')A.speak(q.c.ko)},250)}
 else{run.yan++;p.on=null;p.co=0;p.vy=JV*1.1;dalga(run.yan)}}
function dalga(n){run.ek=n>1?EK[1]:EK[0];run.ekT=EK[2]*60;run.fast=Math.min(.4,run.fast+.03);const y=n>1?p.y+230:p.y+H*.62;if(sea>y)sea=Math.max(y,sea-(n>1?H:90));shake=n>1?.6:.35;ses('dalga',n>1?1:.8,n>1?.85:1);say(n>1?L('Dev dalga! Hemen yukarı!','큰 파도예요! 빨리 위로!'):L('Dalga hızlandı!','파도가 빨라졌어요!'),n>1?'#ffb3a8':'#ffffff')}
function openGate(o){o.dead=1;for(let i=0;i<10;i++)parts.push({k:'naz',x:18+i*40.4,y:o.y,vx:R(-2.5,2.5),vy:R(-6,-2),r:0,vr:R(-.2,.2),t:0,l:1.3})}
/* ---------- 세상 ---------- */
function boost(m,sup){p.on=null;p.bo={to:p.y-m*PX,sup,t:0};p.vy=-9;ses(sup?'super':m===10?'lale20':'super',sup?.9:.7,sup||m===10?0:1.15)}
function say(t,c){msgs=[{t,c:c||'#fff',a:0}]}
function add(x,y,w,k){const o={x,y,w,k,x0:x,vx:0,t:0,b:0,off:0,img:k==='s'?'c'+w:k==='kilim'?'k'+w:k};if(k==='hali')o.vx=(Math.random()<.5?-1:1)*(1.1+Math.min(1,score/285));pl.push(o);return o}
function grow(){while(gen.y>cam-260){const d=Math.min(1,score/225);let gap=R(62,80)+d*26;const m=-gen.y/PX;let gate=false;
  if(gen.last==='lokum')gap=Math.min(gap,66);
  if(gen.last!=='lokum'&&m>=gen.gate-4){gate=true;gap=112;gen.gate+=GATE}
  const y=gen.y-gap;let k='s',w=pick(d<.4?[100,140,100,72]:d<.8?[100,72,100]:[72,72,100]);const r=Math.random();
  if(!gate&&gen.last==='s'&&m>6){if(m>gen.drum&&r<.4){k='davul';w=72;gen.drum=m+42}else if(r<.15){k='kilim';w=100}else if(r<.29){k='hali';w=104}else if(r<.45+d*.06){k='simit';w=92}else if(r<.6+d*.06){k='lokum';w=100}else if(r<.75+d*.06){k='buz';w=110}}
  let x,i=0;do{x=R(8,W-w-8);i++}while(i<30&&(Math.abs(x+w/2-gen.x)>215||Math.abs(x+w/2-gen.x)<26));
  if(gate)items.push({k:'kapi',y:gen.y-64,n:gen.gate-GATE});
  add(x,y,w,k);if(k!=='davul'&&Math.random()<.5){const n=1+(Math.random()*3|0);for(let j=0;j<n;j++)items.push({k:'lale',x:clamp(x+w/2+(j-(n-1)/2)*30,16,W-16),y:y-34-(j%2)*6,t:R(0,6)})}
  // 폭풍 구름은 늘 옆길: 튤립이 많지만 밟으면 파도가 빨라짐
  if(k==='s'&&!gate&&m>16&&Math.random()<.24){const fx=x+w/2>200?R(4,Math.max(5,x-118)):R(Math.min(295,x+w+18),296);if(Math.abs(fx+50-(x+w/2))>(w+100)/2+8){add(fx,y-R(4,16),100,'firtina');const c=pl[pl.length-1];for(let j=-1;j<2;j++)items.push({k:'lale',x:clamp(fx+50+j*28,16,W-16),y:c.y-36,t:R(0,6)})}}
  gen.y=y;gen.x=x+w/2;gen.last=k}}
function reset(){score=0;cam=0;shake=0;msgs=[];pl=[];items=[];parts=[];gen={y:0,x:200,gate:GATE,drum:18,last:'s'};run={sim:0,t:0,sev:0,n:0,ok:0,bad:[],miss:[],recent:[],lale:0,tot:0,sup:0,fast:0,pi:0,yan:0,ek:0,ekT:0};
 pl.push({x:-10,y:0,w:420,k:'yer',x0:-10,vx:0,t:0,b:0,off:0});p={x:200,y:0,vx:0,vy:0,f:1,on:pl[0],w:0,sq:0,co:0,bo:null};cam=-(H*.72);sea=66;quiz=null;$('djQ').hidden=true;$('djump').classList.remove('soru');grow();hud()}
function jump(){buf=9}
function step(){T++;run.t++;
 for(const o of pl){if(o.vx){o.x+=o.vx;if(Math.abs(o.x-o.x0)>95||o.x<4||o.x+o.w>W-4){o.vx=-o.vx;o.x=clamp(o.x,4,W-4-o.w)}}o.b*=.84;if(o.k==='simit'){if(o.t>0&&++o.t===44){o.off=1;if(p.on===o){p.on=null;p.co=0;p.vy=1}ses('simit');for(let i=0;i<9;i++)parts.push({k:'kir',x:o.x+R(8,84),y:o.y+R(2,18),vx:R(-1.5,1.5),vy:R(-2,1),t:0,l:.9,r:R(2,5)})}if(o.t>200){o.t=0;o.off=0}}}
 const dir=(key.r?1:0)-(key.l?1:0);if(p.on&&p.on.k==='buz'){p.sl+=((dir?dir*MV*1.1:p.f*1.9)-p.sl)*.075;p.vx=p.sl}else p.vx=dir*MV;if(dir)p.f=dir;p.x=clamp(p.x+p.vx,20,W-20);if(buf>0)buf--;if(p.co>0)p.co--;p.sq*=.82;
 const py=p.y;
 if(p.bo){const b=p.bo;b.t++;const v=clamp((p.y-b.to)*.055,4.2,b.sup?17:11);p.vy=-v;p.y-=v;if(T%2===0)parts.push({k:'iz',x:p.x+R(-12,12),y:p.y-6,vx:R(-.6,.6),vy:R(.5,2),t:0,l:.7,c:pick(['#e23b3f','#f3c33c','#1f9aa8','#fff'])});
  for(const o of items)if(o.k==='kapi'&&!o.dead&&p.y-54<o.y+8&&py-54>=o.y-30){if(b.sup)openGate(o);else{p.y=o.y+64;p.bo=null;p.vy=1;ask('kapi',o);return}}
  if(p.y<=b.to+4||b.t>420){p.bo=null;p.vy=-4;p.fl=70}}
 else if(p.on){const o=p.on;p.x=clamp(p.x+o.vx,20,W-20);p.y=o.y;if(dir)p.w+=.22;if(p.x<o.x-9||p.x>o.x+o.w+9){p.on=null;p.co=7;p.vy=1}if(buf){leap()}}
 else{if(buf&&p.co)leap();else{let gr=G;if(key.j&&p.vy<0)gr=G*.55;if(p.fl>0){p.fl--;gr*=.5}p.vy=Math.min(p.vy+gr,p.fl>0?4:13);p.y+=p.vy;
  if(p.vy<0)for(const o of items)if(o.k==='kapi'&&!o.dead&&p.y-54<o.y+8&&py-54>=o.y-6){p.y=o.y+62;p.vy=1.5;shake=.15;ask('kapi',o);return}
  if(p.vy>=0)for(const o of pl)if(!o.off&&py<=o.y+4&&p.y>=o.y&&p.x>o.x-10&&p.x<o.x+o.w+10){if(o.k==='buz')p.sl=p.vx;if(o.k==='firtina'&&!o.u){o.u=1;run.sim=600;shake=.4;ses('firtina',1);say(L('Fırtına! Dalga hızlandı!','폭풍! 파도가 빨라져요!'),'#ffd54a')}p.y=o.y;p.vy=0;p.on=p.son=o;p.sq=.3;tani(o);o.b=6;p.fl=0;if(o.k==='simit'&&!o.t)o.t=1;if(o.k==='davul'&&!o.u){o.u=1;ask('davul',o);return}if(o.k==='buz')ses('buz',.7);else if(o.k==='lokum')ses('lokum',.7);else if(o.k!=='firtina')ses('kon',.55,R(.94,1.08));break}}}
 for(const o of items)if(o.k==='lale'&&!o.dead&&Math.abs(o.x-p.x)<27&&Math.abs(o.y-(p.y-26))<36){o.dead=1;run.lale++;run.tot++;for(let i=0;i<6;i++)parts.push({k:'iz',x:o.x,y:o.y,vx:R(-2,2),vy:R(-2.5,1),t:0,l:.6,c:pick(['#e23b3f','#ffd54a','#fff'])});ses('lale',.7,2**([0,2,4,5,7,9,11,12][(run.lale-1)%8]/12)/1.5);if(run.lale>=LALE&&!p.bo){run.lale=0;say(L('Lale bahçesi! 10 m','튤립 꽃밭! 10m'),'#ffe08a');boost(10,false)}hud()}
 const tc=p.y-H*.46;if(tc<cam)cam+=(tc-cam)*(p.bo?.22:.13);grow();
 const m=Math.max(0,Math.floor(-p.y/PX));if(m>score){score=m;hud();while(run.pi<PLACES.length&&score>=PLACES[run.pi][0]){say(L(PLACES[run.pi][1],PLACES[run.pi][2]),'#fff3b8');run.pi++}}
 if(score>2||run.t>600){if(!run.go)run.go=run.t;const q=(run.t-run.go)/60;/* 파도: 시간이 갈수록 빨라짐. 1~2분 안에 끝나게 맞춘 값 */
  sea-=(HIZ[0]+q*HIZ[1]+run.fast+(run.sim>0?(run.sim--,.75):0)+(run.ekT>0?(run.ekT--,run.ek):0));const v=q>=50?3:q>=30?2:q>=14?1:0;if(v>run.sev){run.sev=v;shake=.3;say(L('Dalga hızlandı!','파도가 빨라졌어요!'),'#ffffff');ses('hizlan');tempo(1+v*.05)}}
 sea=Math.min(sea,cam+H-6);
 pl=pl.filter(o=>o.y<cam+H+220);items=items.filter(o=>!o.dead&&o.y<cam+H+80);
 for(const a of parts){a.t+=1/60;a.x+=a.vx;a.y+=a.vy;if(a.k!=='iz')a.vy+=.25;if(a.vr)a.r+=a.vr}parts=parts.filter(a=>a.t<a.l);if(parts.length>90)parts.splice(0,parts.length-90);
 for(const a of msgs)a.a+=1/60;msgs=msgs.filter(a=>a.a<2.2);if(shake>0)shake-=1/60;
 if(p.y-18>sea||p.y>cam+H+130)over()}
/* 처음 밟는 발판은 하는 일을 한 번 알려 줌 (기기에 한 번만) */
const ROL={kilim:['Kilim: daha yükseğe zıplatır!','킬림: 더 높이 튀어요!'],hali:['Uçan halı: sağa sola gider','양탄자: 좌우로 움직여요'],simit:['Simit: çabuk zıpla, kırılır!','시미트: 부서지니 빨리 뛰어요!'],lokum:['Lokum: yapışkan, alçak zıplarsın','로쿰: 끈적해서 낮게 뛰어요'],buz:['Dondurma: kayarsın!','돈두르마: 미끄러져요!']};
function tani(o){const c=A.set(),q=ROL[o.k];if(!q||msgs.length&&msgs[0].a<.9)return;c.r=c.r||{};if(c.r[o.k])return;c.r[o.k]=1;say(q[0]&&L(q[0],q[1]),'#fff3b8')}
function leap(){const o=p.on||p.son,k=o&&o.k==='kilim',low=o&&o.k==='lokum';buf=0;p.co=0;p.on=null;p.vy=k?JV*1.32:low?JV*.74:JV;p.sq=k?-.4:low?.25:-.28;if(low)for(let i=0;i<7;i++)parts.push({k:'iz',x:p.x+R(-16,16),y:p.y,vx:R(-.8,.8),vy:R(-1,.6),t:0,l:.6,c:pick(['#f590b5','#fff','#f9c6d8'])});if(k){o.b=14;for(let i=0;i<8;i++)parts.push({k:'iz',x:p.x+R(-20,20),y:p.y,vx:R(-1.5,1.5),vy:R(-3,-1),t:0,l:.5,c:pick(['#ffd54a','#c8202c','#fff'])})}ses(k?'kilim':low?'lokum':'zipla',k?.85:.6,low?1.2:k?0:R(.96,1.06))}
/* ---------- 그리기 ---------- */
const im=(n,x,y,w,h)=>{if(I[n])g.drawImage(I[n],x,y,w,h)};
function gok(n,y,h){const m=I[n],a=m?Math.min(1,(performance.now()-m.t0)/450):0;if(a<1){const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,GOK[n][0]);q.addColorStop(1,GOK[n][1]);g.fillStyle=q;g.fillRect(0,y,W,h)}if(m){g.globalAlpha=a;g.drawImage(m,0,y,W,h);g.globalAlpha=1}}
// 하얀 테두리가 있는 그림: 원래 크기(ow,oh) 둘레에 6칸 여백
const ims=(n,x,y,w,h,ow,oh)=>{const a=w/ow*6,b=h/oh*6;if(I[n])g.drawImage(I[n],x-a,y-b,w+a*2,h+b*2)};
function draw(){if(!I.b0||!p)return;g.setTransform(DPR*SC,0,0,DPR*SC,DPR*OX,0);const sx=shake>0?R(-4,4)*shake*2:0;
 const up=-(cam+H*.72)*.3,bh=900;for(let i=Math.max(0,Math.floor(up/bh));i<=Math.floor((up+H)/bh);i++)gok('b'+Math.min(5,i),H-(i+1)*bh+up,bh+1);
 g.save();g.beginPath();g.rect(0,0,W,H);g.clip();g.translate(sx,-cam);
 for(const o of pl){if(o.k==='yer'){ims('iskele',0,o.y-12+o.b*.5,W,110,400,110);ims('saksi',6,o.y-46+o.b*.5,50,46.7,60,56);ims('saksi',344,o.y-46+o.b*.5,50,46.7,60,56);continue}const y=o.y+o.b;if(o.off){continue}const h={hali:40,simit:36,davul:50,lokum:34,buz:36,firtina:46}[o.k]||26,dy={hali:-9,simit:-4,davul:-7,lokum:-5,buz:-5,firtina:-8}[o.k]||-3,j=o.k==='simit'&&o.t?Math.sin(o.t*1.7)*2.2:0;g.globalAlpha=(o.k==='davul'||o.k==='firtina')&&o.u?.55:1;ims(o.img,o.x+j,y+dy+(o.k==='hali'?Math.sin(T*.07+o.x0)*2:0),o.w,h,o.w,h);g.globalAlpha=1;if(o.k==='hali'){g.strokeStyle='#fff';g.lineWidth=5.5;g.lineCap=g.lineJoin='round';for(let z=0;z<2;z++){g.beginPath();const a=o.x-8,b2=o.x+o.w+8,m=y+7;g.moveTo(a,m-5);g.lineTo(a-6,m);g.lineTo(a,m+5);g.moveTo(b2,m-5);g.lineTo(b2+6,m);g.lineTo(b2,m+5);g.stroke();g.strokeStyle='#7a3a9a';g.lineWidth=2.8}}}
 for(const o of items){if(o.k==='lale')ims('lale',o.x-14,o.y-20+Math.sin(T*.06+o.t)*3,28,39,30,42);else{ims('kapi',0,o.y-20,W,40,400,40);g.font='800 15px Nunito,"Noto Sans KR",sans-serif';g.textAlign='center';const t=o.n+' m';const w=g.measureText(t).width+22;g.fillStyle='#0b3b80';g.beginPath();g.roundRect?g.roundRect(200-w/2,o.y-45,w,25,12):g.rect(200-w/2,o.y-45,w,25);g.fill();g.fillStyle='#fff';g.fillText(t,200,o.y-27)}}
 for(const a of parts){g.globalAlpha=1-a.t/a.l;if(a.k==='naz'){g.save();g.translate(a.x,a.y);g.rotate(a.r);im('naz',-14,-14,28,28);g.restore()}else{g.fillStyle=a.c||'#c9782c';g.beginPath();g.arc(a.x,a.y,a.r||4,0,7);g.fill()}}g.globalAlpha=1;
 let n=st==='over'?'d6':p.bo?'d5':p.on?(p.vx?(Math.floor(p.w)%2?'d1':'d2'):'d0'):p.vy<0?'d3':'d4';if(st==='win')n='d5';const q=p.sq,bob=p.on&&!p.vx?Math.sin(T*.08)*.015:0;
 g.save();g.translate(p.x,p.y+(p.on?p.on.b:0));g.rotate(p.bo?Math.sin(T*.4)*.05:p.vx*.012);g.scale((1+q*.5)*(p.f<0?-1:1),1-q*.6+bob);ims(n,-38,-67,76,72.6,136,130);g.restore();
 g.restore();
 const y=sea-cam+Math.sin(T*.036)*8;if(y<H+50){g.save();g.beginPath();g.rect(0,0,W,H);g.clip();const a=(T*.9)%W,b=(T*.6)%W,k=Math.sin(T*.05)*3;g.globalAlpha=.92;for(const d of[-W,0])im('su1',a+d,y-20+k,W+1,80);for(const d of[0,W])im('su2',d-b,y+8-k,W+1,80);g.globalAlpha=1;for(let v=y+74;v<H+4;v+=398)im('su',0,v,W,400);g.restore()}
 const yk=sea-p.y;if(st==='play'&&run.go&&yk<170){const a=(1-yk/170)*(.32+.14*Math.sin(T*.25)),G2=g.createLinearGradient(0,H,0,H*.35);G2.addColorStop(0,'rgba(216,32,47,'+Math.max(0,a).toFixed(3)+')');G2.addColorStop(1,'rgba(216,32,47,0)');g.fillStyle=G2;g.fillRect(0,0,W,H)}
 for(const a of msgs){g.globalAlpha=Math.min(1,a.a*6,(2.2-a.a)*3);g.font='900 23px Nunito,"Noto Sans KR",sans-serif';g.textAlign='center';let f=23;while(g.measureText(a.t).width>W-30&&f>13)g.font=`900 ${--f}px Nunito,"Noto Sans KR",sans-serif`;g.lineWidth=6;g.lineJoin='round';g.strokeStyle='#0b2a5c';g.strokeText(a.t,W/2,H*.24-a.a*10);g.fillStyle=a.c;g.fillText(a.t,W/2,H*.24-a.a*10);g.globalAlpha=1}}
function size(){const b=$('djump'),w=b.clientWidth,h=b.clientHeight;if(!w||!h)return;DPR=Math.min(2,devicePixelRatio||1);SC=Math.min(w/W,h/520);const h0=H;H=h/SC;OX=(w-W*SC)/2;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);b.classList.toggle('yan',w>h);if(p&&h0!==H){cam=Math.min(p.y-H*.46,cam);if(score<1&&p.on)cam=-(H*.72)}g.fillStyle='#2a63a8';g.setTransform(1,0,0,1,0,0);g.fillRect(0,0,cv.width,cv.height)}
// 문제를 푸는 동안에도 파도는 절반 빠르기로 다가옴 (발밑까지만)
function bekle(dt){if(run.go){const y=Math.min(p.y+95,cam+H-6);if(sea>y)sea=Math.max(y,sea-(HIZ[0]+(run.t-run.go)/60*HIZ[1]+run.fast)*.5*dt*60)}}
function loop(now){if(!on)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(st==='play'){acc+=dt;let k=0;while(acc>=1/60&&st==='play'&&k++<4){acc-=1/60;step()}}else{acc=0;if(st==='quiz'&&quiz&&quiz.done==null&&$('djO').hidden)bekle(dt);if(st!=='pause'){T++;for(const a of parts){a.t+=dt;a.y+=a.vy}parts=parts.filter(a=>a.t<a.l)}}draw()}
function hud(){$('djM').textContent=score+' m';$('djL').textContent=run?run.lale+'/'+LALE:''}
/* ---------- 창 ---------- */
function ov(h){const o=$('djO');o.innerHTML=`<div class="djcard">${h}</div>`;o.hidden=false;$('djPad').hidden=true}
function menu(){st='menu';reset();music(.3);const c=A.set(),un=A.units();
 ov(`<img src="jump/kapak.webp?v=12" alt="" width="768" height="480" class="djk" onload="this.classList.add('ok')"><h2>${L('Zıpla Deongi','덩이점프')}</h2><p>${L('Dalga gittikçe hızlanır! Nazar boncukları her 30 metrede yolu keser. Bilirsen hemen yükselirsin, üst üste iki yanlışta dev dalga gelir!','파도는 점점 빨라져요! 30m마다 나자르 구슬이 길을 막아요. 맞히면 바로 솟아오르고, 두 번 연달아 틀리면 큰 파도가 와요!')}</p>
 <label class="djl">${L('Konu','주제')} · TOPIK Ⅰ<select id="djT"><option value="">${L('Hepsi','모두')} (${A.words().length})</option>${un.map(u=>`<option value="${A.esc(u.key)}"${c.t===u.key?' selected':''}>${A.esc(A.unitName(u.key))} (${u.n})</option>`).join('')}</select></label>
 ${c.b?`<p class="djb">${L('Rekorun','내 최고 기록')}: <b>${c.b} m</b></p>`:''}<button type="button" class="primary" id="djGo">${L('Devam','다음')} ▶</button>`);
 $('djT').onchange=e=>{A.set().t=e.target.value;A.save()};$('djGo').onclick=anlat}
/* 시작하기 전: 발판 8가지 설명 */
function anlat(){const li=x=>x.map(a=>`<li><img src="jump/${a[0]}.webp?v=12" alt=""><span><b>${a[1]}</b>${a[2]}</span></li>`).join('');
 ov(`<h2>${L('Basamakları tanı','발판을 알아봐요')}</h2><p class="djgr iy">${L('Yardım eder','도와주는 발판')}</p><ul class="djro">${li([['c72',L('Çini','타일'),L('Sağlam, güvenli','튼튼하고 안전해요')],['k72',L('Kilim','킬림'),L('Yükseğe zıplatır','높이 튀어 올라요')],['hali',L('Uçan halı','양탄자'),L('Sağa sola gider','좌우로 움직여요')],['davul',L('Davul','북'),L('Dinle, bil, uç!','듣고 맞히면 슈퍼점프!')]])}</ul><p class="djgr di">${L('Dikkat et','조심할 발판')}</p><ul class="djro">${li([['simit',L('Simit','시미트'),L('Basınca kırılır','밟으면 부서져요')],['lokum',L('Lokum','로쿰'),L('Yapışır, alçak zıplarsın','끈적해서 낮게 뛰어요')],['buz',L('Dondurma','돈두르마'),L('Kayarsın','미끄러져요')],['firtina',L('Fırtına','폭풍 구름'),L('Dalgayı hızlandırır','파도가 빨라져요')]])}</ul><p class="djip">${L('Lale topla: 20 lalede 10 m uçarsın. Kırmızı düğmeyi basılı tut: daha yükseğe!','튤립 20송이를 모으면 10m 날아요. 빨간 단추를 길게 누르면 더 높이!')}</p><button type="button" class="primary" id="djGo">${L('Zıpla!','출발!')} ▶</button>`);
 const go=$('djGo');go.onclick=async()=>{if(!I.hazir){go.disabled=true;go.classList.add('bekle');try{await load()}catch(e){return hata()}if(!on||!go.isConnected)return}play()}}
function play(){reset();$('djO').hidden=true;$('djPad').hidden=false;st='play';last=performance.now();mp=0;tempo(1);music(.42);say(L('▲ basılı tut: daha yükseğe!','▲를 길게 누르면 더 높이!'))}
function pause(){if(st!=='play'&&st!=='quiz')return;if(st==='quiz'){if(quiz&&quiz.done!=null)close();else{ov(`<h2>${L('Durduruldu','잠깐 쉬어요')}</h2><button type="button" class="primary" id="djDv">${L('Devam','계속')} ▶</button><button type="button" class="secondary" id="djE">${L('Oyundan çık','그만하기')}</button>`);$('djQ').hidden=true;$('djump').classList.remove('soru');music(0);$('djDv').onclick=()=>{$('djO').hidden=true;$('djPad').hidden=false;$('djQ').hidden=false;music(.16)};$('djE').onclick=quit;return}}
 st='pause';key.l=key.r=key.j=0;music(0);ov(`<h2>${L('Durduruldu','잠깐 쉬어요')}</h2><button type="button" class="primary" id="djDv">${L('Devam','계속')} ▶</button><button type="button" class="secondary" id="djE">${L('Oyundan çık','그만하기')}</button>`);$('djDv').onclick=()=>{$('djO').hidden=true;$('djPad').hidden=false;st='play';last=performance.now();music(.42)};$('djE').onclick=quit}
function over(){if(st==='over')return;st='over';ses('dus',1);music(0);tempo(1);const c=A.set(),rec=score>(c.b||0);if(rec)c.b=score;c.n=(c.n||0)+1;A.done(score);const r=run;
 setTimeout(()=>{if(on&&st==='over')son(rec,c,r,1)},900)}
function son(rec,c,r,yeni){if(yeni)ses(rec?'rekor':'bitti',.9);ov(`<img src="jump/${rec?'d5':'d6'}.webp?v=12" alt="" class="djd"><h2>${score} m</h2><p class="djb">${rec?L('Yeni rekor!','최고 기록이에요!'):L('Rekorun','내 최고 기록')+': <b>'+c.b+' m</b>'}</p><p>${L(`${r.n} sorudan ${r.ok} doğru · ${r.tot} lale`,`${r.n}문제 중 ${r.ok}개 정답 · 튤립 ${r.tot}송이`)}</p>${r.miss.length?`<div class="djmi"><p>${L('Bir daha bak','다시 볼 단어')}</p>${r.miss.slice(0,6).map((w,i)=>`<button type="button" data-w="${i}"><b lang="ko">${A.esc(w.ko)}</b><span>${A.esc(w.tr)}</span></button>`).join('')}</div>`:''}<button type="button" class="primary" id="djGo">${L('Tekrar','한 번 더')} ↻</button><button type="button" class="djpay" id="djSh">${PAY}${L('Rekorunu paylaş','기록 자랑하기')}</button><div class="djrow"><button type="button" class="secondary" id="djMn">${L('Ayarlar','설정')}</button><button type="button" class="secondary" id="djE">${L('Çık','나가기')}</button></div>`);
  $('djGo').onclick=play;$('djSh').onclick=()=>paylas(score,r,rec);$('djMn').onclick=menu;$('djE').onclick=quit;document.querySelectorAll('.djmi button').forEach(b=>b.onclick=()=>A.speak(r.miss[+b.dataset.w].ko))}
const PAY='<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.600 13.500l6.800 4M15.400 6.500l-6.800 4"/></svg>';
/* 자랑하기 카드 1080x1350: 올라간 높이의 하늘, 덩이, 기록, QR */
async function kart(m,r){await hepsi();const w=1080,h=1350,s=1000,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),F='Nunito,"Noto Sans KR","Apple SD Gothic Neo",sans-serif',z=Math.min(5,Math.floor(m*PX*.3/900)),b=I['b'+z],k=w/b.width;
 try{await document.fonts.ready}catch(e){}
 x.drawImage(b,0,z?-(b.height*k-s)*.45:s-b.height*k*.93,w,b.height*k);
 const sp=(n,X,Y,W2,ow,oh,rot)=>{const q=W2/ow,a=6*q;x.save();x.translate(X,Y);if(rot)x.rotate(rot);x.drawImage(I[n],-W2/2-a,-oh*q/2-a,W2+a*2,oh*q+a*2);x.restore()};
 sp('c140',540,880,420,140,26);sp('k100',205,560,250,100,26,-.05);sp('simit',880,600,230,92,36,.06);sp('lale',150,468,82,30,42);sp('lale',235,462,82,30,42);sp('lale',880,500,82,30,42);sp('lale',395,800,70,30,42);sp('lale',690,800,70,30,42);
 sp('d5',540,660,330,136,130,-.04);
 const T1=(t2,y,z2,col,lw)=>{x.font=`900 ${z2}px ${F}`;while(x.measureText(t2).width>w-110&&z2>20)x.font=`900 ${z2-=2}px ${F}`;x.textAlign='center';x.lineJoin='round';x.lineWidth=lw;x.strokeStyle='#0b2a5c';x.strokeText(t2,w/2,y);x.fillStyle=col;x.fillText(t2,w/2,y)};
 T1(L('Zıpla Deongi','덩이점프'),108,58,'#fff',14);T1(m+' m',285,186,'#ffe08a',26);let yer='';for(const p2 of PLACES)if(m>=p2[0])yer=L(p2[1],p2[2]);if(yer)T1(yer,366,46,'#fff',12);
 const py=s-34;x.save();x.shadowColor='rgba(20,20,60,.35)';x.shadowBlur=30;x.fillStyle='#fffdf6';x.beginPath();x.roundRect?x.roundRect(0,py,w,h-py+60,44):x.rect(0,py,w,h-py);x.fill();x.restore();
 let qx=w-70;try{const Q=A.qr();if(Q){const N=Q.length,u=Math.floor(280/(N+2)),q=u*(N+2);qx=w-66-q;const qy=Math.round(py+(h-py-q)/2);x.fillStyle='#fff';x.strokeStyle='#0b4da2';x.lineWidth=5;x.beginPath();x.rect(qx-6,qy-6,q+12,q+12);x.fill();x.stroke();x.fillStyle='#14264a';for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Q[i][j])x.fillRect(qx+u*(j+1),qy+u*(i+1),u,u)}}catch(e){}
 const lx=66,mw=qx-lx-44,cy=py+(h-py)/2;x.textAlign='left';const yz=(t2,y,z2,col)=>{x.font=`900 ${z2}px ${F}`;while(x.measureText(t2).width>mw&&z2>18)x.font=`900 ${z2-=2}px ${F}`;x.fillStyle=col;x.fillText(t2,lx,y)};
 yz(L('Sen kaç metre?','너는 몇 미터까지?'),cy-62,64,'#c81a28');yz(L(`${r.ok} Korece kelime bildim · ${r.tot} lale`,`한국어 단어 ${r.ok}개 맞힘 · 튤립 ${r.tot}송이`),cy+2,40,'#0b3b80');yz(L('Zıplayarak Korece kelime öğren','점프하면서 배우는 한국어 단어'),cy+58,34,'#4a5876');yz(A.magaza()?L('Okut, Google Play’den indir','QR을 찍고 Google Play에서 받아요'):L('Okut, oyun hemen açılsın!','QR을 찍으면 게임이 바로 열려요!'),cy+108,34,'#0b4da2');
 return new Promise(o=>c.toBlob(o,'image/png'))}
async function paylas(m,r,rec){const geri=()=>son(rec,A.set(),r);
 ov(`<img id="djKi" alt="${L('Rekor kartı','기록 카드')}" class="djki"><button type="button" class="primary" id="djPg" disabled>${PAY}<span>${L('Paylaş','공유하기')}</span></button><p class="djip" id="djPm" aria-live="polite"></p><button type="button" class="secondary" id="djPb">${L('Geri','뒤로')}</button>`);$('djPb').onclick=geri;
 let bl=null;try{bl=await kart(m,r)}catch(e){}const im2=$('djKi'),ms=$('djPm');if(!im2)return;if(!bl){ms.textContent=L('Kart hazırlanamadı. Tekrar dene.','카드를 만들지 못했어요. 다시 해 주세요.');return}
 const u=URL.createObjectURL(bl);im2.src=u;const f=new File([bl],'zipla-deongi.png',{type:'image/png'}),can=!!(navigator.canShare&&navigator.canShare({files:[f]})),ln=A.link(),tx=L(`Zıpla Deongi’de ${m} metreye çıktım! Sen kaç metre çıkarsın?`,`덩이점프에서 ${m}m까지 올라갔어요! 몇 m까지 갈 수 있어요?`),go=$('djPg');go.disabled=false;if(!can)go.querySelector('span').textContent=L('Resmi kaydet','그림 저장하기');
 go.onclick=async()=>{try{navigator.clipboard.writeText(tx+'\n'+ln).then(()=>{ms.textContent=L('Bağlantı da kopyalandı.','링크도 복사했어요.')}).catch(()=>{})}catch(e){}
  if(can){try{await navigator.share({files:[f],text:tx+'\n'+ln});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=u;a.download='zipla-deongi.png';document.body.appendChild(a);a.click();a.remove();ms.textContent=L('Resim kaydedildi.','그림을 저장했어요.')}}
/* ---------- 소리 (tools/jump_ses.py 로 만든 음악과 효과음) ---------- */
const SES={"zipla":[0.1503,0.3],"kon":[0.5303,0.2],"kilim":[0.8103,0.6],"lokum":[1.4903,0.36],"buz":[1.9303,0.6],"simit":[2.6103,0.36],"firtina":[3.0503,1.5],"davul":[4.6303,0.95],"lale":[5.6603,0.4],"lale20":[6.1403,1.3],"soru":[7.5203,0.8],"dogru":[8.4003,1.0],"yanlis":[9.4803,0.62],"acil":[10.1803,1.0],"super":[11.2603,1.4],"dalga":[12.7402,1.5],"hizlan":[14.3202,0.9],"dus":[15.3002,1.7],"rekor":[17.0802,2.4],"bitti":[19.5602,1.5],"tik":[21.1402,0.14]},DON=[.25,57.31342];
let mvE=0,ac=null,sb=null,mb=null,ms=null,mg=null,mv=0,mp=0,mt=0,mr=1,sesY=null,muzY=null;
// 다른 앱에 다녀오면 아이폰이 소리 장치를 끊어 놓음: 돌아와서 처음 누를 때 새로 만듦
let kirik=0;function acil(){try{if(ac&&kirik){kirik=0;const v=mv;dur();mv=v;try{ac.close().catch(()=>{})}catch(e){}ac=null}if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);if(mv&&mb)music(mv)}if(ac.state!=='running')ac.resume().then(()=>{if(mv&&!ms)music(mv)}).catch(()=>{})}catch(e){}}
const coz=b=>new Promise((o,n)=>{const q=ac.decodeAudioData(b,o,n);if(q&&q.catch)q.catch(n)});
// 소리 파일은 첫 화면이 한가할 때 미리 받아 두고, 들어갈 때 바로 풀어서 씀
const BY={},SU=['music/zipla.mp3?v=1','jump/ses.mp3?v=6'],bayt=u=>BY[u]||(BY[u]=fetch(u).then(x=>{if(!x.ok)throw 0;return x.arrayBuffer()}).catch(e=>{delete BY[u];throw e}));
function sesler(){acil();if(!ac)return;const al2=u=>bayt(u).then(b=>coz(b.slice(0)));
 if(!sesY)sesY=al2(SU[1]).then(b=>{const d=b.getChannelData(0);let k=0;while(k<d.length&&d[k]<.4)k++;b.bas=k/b.sampleRate;sb=b}).catch(()=>{sesY=null});
 if(!muzY)muzY=al2(SU[0]).then(b=>{mb=b;if(mv)music(mv)}).catch(()=>{muzY=null})}
function ses(k,v,hz){if(window.TIT)TIT(k);if(!A.sesVar())return;if(!ac||!sb||!SES[k])return A.sfx({kon:'land',dogru:'ok',yanlis:'no',dus:'fall',super:'leap',kilim:'leap'}[k]||'jump');
 try{if(ac.state!=='running')acil();const s=ac.createBufferSource(),q=ac.createGain();s.buffer=sb;if(hz)s.playbackRate.value=hz;q.gain.value=v==null?.8:v;s.connect(q);q.connect(ac.destination);s.start(0,sb.bas+SES[k][0],SES[k][1])}catch(e){}}
function dur(){if(ms){mp=(mp+(ac.currentTime-mt)*mr)%DON[1];try{ms.stop()}catch(e){}ms=null}}
function tempo(x){if(ms&&x!==mr){mp=(mp+(ac.currentTime-mt)*mr)%DON[1];mt=ac.currentTime;ms.playbackRate.setTargetAtTime(x,mt,.25)}mr=x}
function music(v){mv=v;try{if(!ac)return;const V=v*A.vol();if(!(V>0)){dur();return}mg.gain.setTargetAtTime(V,ac.currentTime,.08);if(!ms&&mb){ms=ac.createBufferSource();ms.buffer=mb;ms.loop=true;ms.loopStart=DON[0];ms.loopEnd=DON[0]+DON[1];ms.playbackRate.value=mr;ms.connect(mg);mt=ac.currentTime;ms.start(0,DON[0]+mp)}}catch(e){}}
function quit(){if(!on)return;on=false;cancelAnimationFrame(raf);clearTimeout(qT);quiz=null;music(0);key.l=key.r=key.j=0;$('djO').hidden=true;$('djQ').hidden=true;$('djump').classList.remove('soru');setTimeout(()=>{if(!on&&ac)ac.suspend().catch(()=>{})},1800);A.quit()}
/* ---------- 조작 ---------- */
let wired=false;function wire(){if(wired)return;wired=true;
 addEventListener('pointerdown',e=>{par.add(e.pointerId);son0=performance.now()},true);['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{par.delete(e.pointerId);son0=performance.now()},true));
 document.querySelectorAll('#djPad [data-k]').forEach(b=>{const k=b.dataset.k,dn=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('on');if(st!=='play')return;key[k]=1;if(k==='j')jump()},up=()=>{b.classList.remove('on');key[k]=0};b.addEventListener('pointerdown',dn);['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,up));
  // 왼쪽·오른쪽 단추 사이로 손가락을 밀어도 바뀜
  if(k!=='j')b.addEventListener('pointermove',e=>{if(!key.l&&!key.r)return;const r=$('djPad').querySelector('[data-k=r]').getBoundingClientRect(),n=e.clientX>r.left-4?'r':'l';if(!key[n]){key.l=key.r=0;key[n]=1;document.querySelectorAll('#djPad .dir').forEach(x=>x.classList.toggle('on',x.dataset.k===n))}});
  b.addEventListener('contextmenu',e=>e.preventDefault());if(k!=='j')b.addEventListener('pointerup',()=>{key.l=key.r=0;document.querySelectorAll('#djPad .dir').forEach(x=>x.classList.remove('on'))})});
 const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',Space:'j',KeyW:'j'};
 addEventListener('keydown',e=>{if(!on)return;if(st==='quiz'&&quiz&&$('djO').hidden){if(quiz.done==null&&!quiz.kil&&/^(Digit|Numpad)[1-3]$/.test(e.code)){e.preventDefault();answer(+e.code.slice(-1)-1)}else if(quiz.done!=null&&(e.code==='Enter'||e.code==='Space')){e.preventDefault();close()}e.stopPropagation();return}if(e.code==='Escape'){e.preventDefault();e.stopPropagation();pause();return}const k=KM[e.code];if(k&&st==='play'){e.preventDefault();e.stopPropagation();key[k]=1;if(k==='j'&&!e.repeat)jump()}},true);
 addEventListener('keyup',e=>{const k=KM[e.code];if(k)key[k]=0});
 addEventListener('blur',()=>{key.l=key.r=key.j=0});document.addEventListener('visibilitychange',()=>{if(!on)return;if(document.hidden){if(st==='play')pause();mvE=mv;music(0);kirik=1;A.sus&&A.sus()}else if(st==='menu'||st==='quiz'&&$('djO').hidden)music(mvE||.2)});
 $('djump').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.closest('.djo')&&!b.closest('#djPad'))ses('tik',.6)});['pointerdown','pointerup','touchend','click'].forEach(n=>addEventListener(n,()=>{if(on)acil()},true));
 new ResizeObserver(()=>{if(on)size()}).observe($('djump'));$('djX').onclick=()=>{if(st==='menu'||st==='over'||!$('djO').hidden)quit();else pause()};$('djQn').onclick=quit}
function hata(){if(!on)return;ov(`<h2>${L('Resimler açılamadı','그림을 불러오지 못했어요')}</h2><p>${L('İnternetini kontrol edip tekrar dene.','인터넷을 확인하고 다시 해 주세요.')}</p><button type="button" class="primary" id="djE">${L('Tamam','확인')}</button>`);$('djE').onclick=quit}
// 메뉴는 바로 보이고, 그림이 다 오면 뒤의 하늘이 한 번에 부드럽게 나타남
function open(api){A=api;{const c=A.set();if(!c.m2){c.m2=1;if(c.b)c.b=Math.round(c.b*7/22);A.save()}}/* 예전 기록을 새 높이 단위로 */on=true;sesler();mp=0;cv=$('djC');g=cv.getContext('2d');wire();$('djPad').hidden=true;cv.classList.toggle('yok',!I.hazir);size();menu();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
 load().then(()=>{I.hazir=1;requestAnimationFrame(()=>requestAnimationFrame(()=>cv.classList.remove('yok')))},hata)}
return{open,quit,load:()=>load().then(()=>{I.hazir=1;SU.forEach(u=>bayt(u).catch(()=>{}))}),uyan:()=>{try{sesler()}catch(e){}},_:()=>({st,p,score,sea,cam,quiz,run,items,pl,H,key,step,jump,ask,answer,close,make,reset,play,dalga,bekle,ses:()=>({ac:ac&&ac.state,sb:!!sb,bas:sb&&sb.bas,mb:mb&&mb.duration,cal:!!ms,mr}),set:()=>A.set()})}})();
