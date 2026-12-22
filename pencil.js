/* 덩이 · 색연필 그림체. © 2026 JINDAM LANGUAGE LAB (WONJU)
   벡터 삽화를 화면에 올리기 전에 색연필 질감(결, 종이, 연필 윤곽)으로 한 번 그려 두고 다시 씁니다.
   움직이는 부분(눈, 팔, 구름, 풍선…)은 따로 그려서 움직임은 그대로예요. 끄기: 주소에 ?pencil=0 */
(function(){
'use strict';
try{if(new URLSearchParams(location.search).get('pencil')==='0')return}catch(e){}
const N=512,M=N-1;let T=null;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296-.5}}
function norm(a){let s=0,q=0;for(const v of a)s+=v;s/=a.length;for(const v of a)q+=(v-s)*(v-s);q=Math.sqrt(q/a.length)||1;for(let i=0;i<a.length;i++)a[i]=(a[i]-s)/q;return a}
// box blur along direction (dx,dy), wraps around so the tile repeats without a seam
function run(a,dx,dy,L){const o=new Float32Array(N*N),seen=new Uint8Array(N*N);for(let s=0;s<N*N;s++){if(seen[s])continue;const p=[];let x=s&M,y=s>>9,k=s;do{p.push(k);seen[k]=1;x=(x+dx)&M;y=(y+dy)&M;k=y*N+x}while(!seen[k]);const n=p.length;if(n<L){let m=0;for(const i of p)m+=a[i];for(const i of p)o[i]=m/n;continue}let sum=0;for(let i=0;i<L;i++)sum+=a[p[i]];for(let i=0;i<n;i++){o[p[(i+(L>>1))%n]]=sum/L;sum+=a[p[(i+L)%n]]-a[p[i]]}}return o}
function noise(seed){const r=rng(seed),a=new Float32Array(N*N);for(let i=0;i<a.length;i++)a[i]=r();return a}
const soft=(a,r,k)=>{for(let i=0;i<k;i++){a=run(a,1,0,r);a=run(a,0,1,r)}return norm(a)};
function tiles(){if(T)return T;
 let h=run(run(noise(11),4,-3,14),4,-3,9);h=norm(run(h,1,1,2));let h2=norm(run(run(run(noise(12),3,-2,16),3,-2,9),1,1,3));
 const st=new Float32Array(N*N);for(let i=0;i<st.length;i++)st[i]=.75*h[i]+.5*h2[i];
 const g1=soft(noise(13),2,1),g2=soft(noise(14),4,1),gr=new Float32Array(N*N);for(let i=0;i<gr.length;i++)gr[i]=.75*g1[i]+.55*g2[i];
 return T={st,gr,dx:soft(noise(15),15,2),dy:soft(noise(16),15,2),pr:soft(noise(17),63,2)}}
const LUT=new Float32Array(1024);for(let i=0;i<1024;i++)LUT[i]=1/(1+Math.exp(-(i/1024*12-6)));
const sg=v=>LUT[v<-6?0:v>=5.99?1023:((v+6)*85.333)|0];
/* 캔버스 한 장을 색연필 그림으로. o: {wob, line, st, k(색 두께)} */
function bake(cv,o){o=o||{};const w=cv.width,h=cv.height;if(!w||!h)return cv;const g=cv.getContext('2d');let im;try{im=g.getImageData(0,0,w,h)}catch(e){return cv}
 const{st,gr,dx,dy,pr}=tiles(),S=im.data,D=new Uint8ClampedArray(S.length),wob=o.wob==null?1.3:o.wob,LN=o.line==null?.62:o.line,SK=o.st==null?.95:o.st,base=o.k==null?2.15:o.k,r=o.r||1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const t=(y&M)*N+(x&M),i=(y*w+x)*4;
  let sx=x+(wob*dx[t]+.5)|0,sy=y+(wob*dy[t]+.5)|0;sx=sx<0?0:sx>=w?w-1:sx;sy=sy<0?0:sy>=h?h-1:sy;
  const j=(sy*w+sx)*4,A=S[j+3];
  // outline: how much the colour changes around this point
  const xl=sx>=r?j-4*r:j,xr=sx<w-r?j+4*r:j,yu=sy>=r?j-4*w*r:j,yd=sy<h-r?j+4*w*r:j;
  let e=0;for(let c=0;c<3;c++){const a1=S[xl+c]*S[xl+3]/255+255-S[xl+3],a2=S[xr+c]*S[xr+3]/255+255-S[xr+3],b1=S[yu+c]*S[yu+3]/255+255-S[yu+3],b2=S[yd+c]*S[yd+3]/255+255-S[yd+3];e+=Math.abs(a1-a2)+Math.abs(b1-b2)}
  const mA=Math.max(A,S[xl+3],S[xr+3],S[yu+3],S[yd+3]);if(!mA)continue;
  let q=j;if(A<200){for(const m of[xl,xr,yu,yd])if(S[m+3]>S[q+3])q=m}
  let R=S[q],G=S[q+1],B=S[q+2];const lum=.3*R+.59*G+.11*B;
  // a little more pigment so white flecks do not wash the picture out
  R=lum+(R-lum)*1.14;G=lum+(G-lum)*1.14;B=lum+(B-lum)*1.14;
  const skin=(R>215&&G>165&&G<222&&B>130&&B<190&&R-B>45)?.45:1,s=st[t]*SK*skin,cov=sg(base+s+.9*gr[t]+.45*pr[t]),sh=1-.05*s-.02*pr[t];
  const P=1+.01*gr[t];R=252*P*(1-cov)+R*sh*cov;G=246*P*(1-cov)+G*sh*cov;B=234*P*(1-cov)+B*sh*cov;
  let l=(e-26)/150;l=l<0?0:l>1?1:l;l=l*l*(3-2*l)*LN*Math.min(1,Math.max(.25,.86+.2*gr[t]+.16*s));
  if(l>0){const dr=S[q]*.45+20,dg=S[q+1]*.45+13,db=S[q+2]*.45+10;R=R*(1-l)+Math.min(R,dr)*l;G=G*(1-l)+Math.min(G,dg)*l;B=B*(1-l)+Math.min(B,db)*l}
  D[i]=R;D[i+1]=G;D[i+2]=B;D[i+3]=A>=200?A:Math.max(A,l*mA*.9)}
 g.putImageData(new ImageData(D,w,h),0,0);return cv}
/* 게임 화면 전체에 얹는 결(반투명 타일) */
let hatchCv=null;function hatch(){if(hatchCv)return hatchCv;const{st,gr}=tiles(),c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N);
 for(let i=0;i<N*N;i++){const v=sg(2.0+.95*st[i]+.9*gr[i]),k=i*4;if(v<.86){im.data[k]=255;im.data[k+1]=247;im.data[k+2]=232;im.data[k+3]=Math.min(120,(.86-v)*190)}else{im.data[k]=30;im.data[k+1]=16;im.data[k+2]=20;im.data[k+3]=Math.max(0,Math.min(34,st[i]*17))}}
 g.putImageData(im,0,0);return hatchCv=c}

// ---------- SVG 조각 → 색연필 그림 ----------
const NS='http://www.w3.org/2000/svg',cache=new Map(),wait=new Map();let meas=null;
const ANIM=/(^|\s)(expression-\w+|stache|pwave|pcheer|pcan|pface|hmsw|gull|gw|cloud|c2|ferry2|sway|bum|rays|tw|petal\w*|zz\w*|bal|hmbal|hmw\d|cloudrun|wind|ctail|clegs|czz|cmeow|ckb)(\s|$)/;
const SKIP={defs:1,style:1,title:1,desc:1,text:1,image:1,animate:1,animateTransform:1,mask:1,clipPath:1,linearGradient:1,radialGradient:1,pattern:1,filter:1,script:1};
const cls=n=>n.getAttribute&&n.getAttribute('class')||'';
function live(n){if(SKIP[n.localName])return n.localName!=='title'&&n.localName!=='desc';if(ANIM.test(cls(n))||n.id||n.getAttribute('style')&&/animation|transform/.test(n.getAttribute('style')))return true;for(const c of n.children)if(live(c))return true;return false}
function box(nodes,defs){if(!meas){meas=document.createElementNS(NS,'svg');meas.setAttribute('style','position:fixed;left:-9999px;top:0;width:10px;height:10px;visibility:hidden;pointer-events:none');meas.setAttribute('aria-hidden','true');document.body.appendChild(meas)}
 const g=document.createElementNS(NS,'g');nodes.forEach(n=>g.appendChild(n.cloneNode(true)));meas.appendChild(g);let b;try{b=g.getBBox()}catch(e){}meas.removeChild(g);return b}
function paint(key,src,w,h,opt){if(cache.has(key))return Promise.resolve(cache.get(key));if(wait.has(key))return wait.get(key);
 const p=new Promise((ok,no)=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);bake(c,opt);const u=c.toDataURL('image/png');cache.set(key,u);if(cache.size>160)cache.delete(cache.keys().next().value);ok(u)}catch(e){no(e)}};im.onerror=no;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)});
 wait.set(key,p);p.finally(()=>wait.delete(key)).catch(()=>{});return p}
const ser=new XMLSerializer();
function swap(nodes,svg){if(!nodes.length)return;const b=box(nodes);if(!b||b.width<3||b.height<3)return;
 let sc=0;try{const m=svg.getScreenCTM();sc=Math.hypot(m.a,m.b)}catch(e){}const par=nodes[0].parentNode;
 try{const m=par.getScreenCTM();if(m)sc=Math.hypot(m.a,m.b)}catch(e){}
 const dpr=Math.min(3,window.devicePixelRatio||1);let k=(sc||1.2)*dpr;k=Math.min(8,Math.max(1,Math.round(k*2)/2));
 const pad=3,x=b.x-pad,y=b.y-pad,w=b.width+pad*2,h=b.height+pad*2;k=Math.min(k,1100/Math.max(w,h));const W=Math.max(8,Math.round(w*k)),H=Math.max(8,Math.round(h*k));
 const inh=[];for(let p=par;p&&p!==svg.parentNode;p=p.parentNode)for(const a of['fill','stroke','stroke-width','stroke-linejoin','stroke-linecap'])if(p.getAttribute&&p.getAttribute(a)&&!inh.some(z=>z[0]===a))inh.push([a,p.getAttribute(a)]);
 const body=nodes.map(n=>ser.serializeToString(n)).join('');let defs='';if(/url\(/.test(body)){document.querySelectorAll('svg defs').forEach(d=>{for(const c of d.children)if(c.id&&body.includes('#'+c.id+')')&&!defs.includes('id="'+c.id+'"'))defs+=ser.serializeToString(c)})}
 const src=`<svg xmlns="${NS}" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}"><defs>${defs}</defs><g ${inh.map(a=>a[0]+'="'+a[1]+'"').join(' ')}>${body}</g></svg>`,key=W+'x'+H+src;
 const put=u=>{if(!nodes[0].parentNode||nodes.some(n=>n.parentNode!==par))return;const im=document.createElementNS(NS,'image');im.setAttribute('x',x);im.setAttribute('y',y);im.setAttribute('width',w);im.setAttribute('height',h);im.setAttribute('preserveAspectRatio','none');im.setAttribute('href',u);im.setAttribute('class','pcimg');par.insertBefore(im,nodes[0]);nodes.forEach(n=>n.remove())};
 if(cache.has(key))put(cache.get(key));else paint(key,src,W,H,{r:k*w>420?2:1}).then(put).catch(()=>{})}
function walk(n,svg){let runN=[];const flush=()=>{swap(runN,svg);runN=[]};for(const c of[...n.children]){if(SKIP[c.localName]){if(c.localName==='text'||c.localName==='image')flush();continue}if(live(c)){flush();if(!/expression-|pface|stache|ctail|clegs|czz|cmeow/.test(cls(c)))walk(c,svg)}else runN.push(c)}flush()}
const done=new WeakSet();
/* 색연필로 바꿀 그림: 덩이·식물 친구, 인물, 단어 그림, 덩이맨 소품 */
function todo(svg){return svg.closest('[data-pc],#cPic,#yPic,#qPic,#daily,.ytbtn')||svg.querySelector('.plant-body,.pp')||svg.classList.contains('pic')||/^0 0 120 120$/.test(svg.getAttribute('viewBox')||'')&&svg.children.length>1}
/* 색연필로 바꾸는 화면: 덩이 이야기, 속담·사자성어 그림, 쓰기 그림 (지붕 고양이는 app.js).
   홈·첫 화면·애니메이션·덩이맨·식물 도감·레벨업은 원래 그림 */
const ZONE='#story,#cPic,#yPic,#qPic,#daily,.ytbtn,[data-pc]',OUT='#scene,#mascot,#iScene,.catov,#intro,#bScroll,#bHman,#mShare,#hman,#mBook,#mLv,#guide,#onb';
const inZone=s=>s.closest&&s.closest(ZONE)&&!s.closest(OUT);
function scan(root){if(root.nodeType===1&&root.ownerSVGElement&&root.localName!=='svg')return;const L=root.nodeType===1?(root.localName==='svg'?[root]:[]).concat([...root.querySelectorAll('svg')]):[];
 for(const s of L){if(done.has(s)||s===meas||s.closest('.ei')||!inZone(s))continue;if(s.parentNode&&s.parentNode.closest&&s.parentNode.closest('svg')&&s.parentNode.closest('svg')!==s){if(todo(s)){done.add(s);walk(s,s)}continue}
  if(s.classList.contains('istsvg')||s.querySelector('.pcbg')){done.add(s);const t=[...s.querySelectorAll('.pp,.plant-body,.pccat,.ferry2,.cloud,.cloudrun')];t.forEach(g=>{if(!g.closest('svg svg')||g.closest('svg')===s)walk(g,s)});continue}
  if(todo(s)){done.add(s);walk(s,s)}}}
let q=[],busy=0;function later(n){q.push(n);if(!busy){busy=1;requestAnimationFrame(()=>{busy=0;const z=q;q=[];z.forEach(n=>{try{if(n.isConnected)scan(n)}catch(e){}})})}}

// ---------- 큰 배경: 미리 그려 둔 그림 ----------
const D0=window.DSC;if(D0){const ist0=D0.istSVG,kor0=D0.koreaSVG,map0=D0.mapSVG,parse=s=>{const d=document.createElement('div');d.innerHTML=s;return d.firstElementChild};
 const keepIst=/(^|\s)(gull|cloud|ferry2)(\s|$)/;
 // 배경 그림 위에는 움직이는 것과 등장인물만 남겨요
 function onBg(svg,file,x,y,w,h,extra,keep){const kids=[...svg.children],im=document.createElementNS(NS,'image');for(const[a,v]of[['x',x],['y',y],['width',w],['height',h],['href','art/'+file+'.webp'],['preserveAspectRatio','none'],['class','pcbg']])im.setAttribute(a,v);
  for(const k of kids){if(k.localName==='defs'||k.localName==='style')continue;if(!keep(k))k.remove()}
  const d=svg.querySelector('defs'),bk=document.createElementNS(NS,'rect');for(const[a,v]of[['x',-1200],['y',-1500],['width',3400],['height',3400],['fill',{ist_dusk:'#1b2850',ist_day:'#74b4dc',ist_sunset:'#5672a5',korea:'#a9d6ea',korea_wind:'#8794a9',map:'#82c3de'}[file]]])bk.setAttribute(a,v);svg.insertBefore(im,d&&d.parentNode===svg?d.nextSibling:svg.firstChild);svg.insertBefore(bk,im);if(extra){const g=document.createElementNS(NS,'g');g.innerHTML=extra;while(g.firstChild)svg.appendChild(g.firstChild)}return svg.outerHTML}
 window.PCBG={ist:ist0,korea:kor0,map:map0};D0.istSVG0=ist0;
 D0.istSVG=function(mode,extra,vb){let m=mode==='auto'?D0.istMode():mode;m=m==='night'?'dusk':m;if(m!=='dusk'&&m!=='day'&&m!=='sunset')return ist0(mode,extra,vb);
  try{return onBg(parse(ist0(m,'',vb)),'ist_'+m,0,-320,1000,1020,extra||'',k=>{if(/^translate\(\d+ 618\)$/.test(k.getAttribute('transform')||'')){k.setAttribute('class','pccat');return true}return keepIst.test(cls(k))})}catch(e){return ist0(mode,extra,vb)}};
 D0.mapSVG=function(lab,extra){try{return onBg(parse(map0(lab,'')),'map',-100,-560,1260,1670,extra||'',k=>k.id==='mroute'||/(^|\s)(mdash|mcloud)(\s|$)/.test(cls(k))||!!k.querySelector('text'))}catch(e){return map0(lab,extra)}};
 D0.koreaSVG=function(windy,extra){try{return onBg(parse(kor0(windy,'')),windy?'korea_wind':'korea',0,0,1000,700,extra||'',k=>/(^|\s)(cloud|cloudrun|gull|petal\w*)(\s|$)/.test(cls(k)))}catch(e){return kor0(windy,extra)}};
}
window.PC={bake,hatch,scan,on:true};
// 이야기 배경을 미리 받아 두면 장면이 바뀔 때 빈 배경이 보이지 않아요
setTimeout(()=>{for(const f of['ist_day','ist_dusk','ist_sunset','korea','korea_wind','map']){const i=new Image();i.decoding='async';i.src='art/'+f+'.webp';(window.PCPRE=window.PCPRE||[]).push(i)}},300);
// 이야기 화면 아래쪽 바닥에도 같은 결을 깔아요
function floor(){try{const s=document.createElement('style');s.textContent='.stfloor{background-image:url('+hatch().toDataURL('image/png')+')!important;background-size:300px 300px}';document.head.appendChild(s)}catch(e){}}
const go=()=>{floor();scan(document.body);new MutationObserver(ms=>{for(const m of ms)if(m.type==='attributes'&&!m.target.hidden)later(m.target)}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.localName!=='image')later(n.ownerSVGElement&&!n.isConnected?document.body:n)}).observe(document.body,{childList:true,subtree:true})};
if(document.body)go();else addEventListener('DOMContentLoaded',go);
})();
