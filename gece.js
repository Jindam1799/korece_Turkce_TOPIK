/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 밤 모드.
 * 화면의 색은 모두 CSS에 있으므로, 켤 때 <style> 글을 읽어 밝은 색을 밤 색으로 바꿔 끼움(끌 때는 원래 글로 돌려놓음). 새 화면을 만들어도 저절로 적용됨.
 * 그림(SVG)과 풍경, 게임 판은 바꾸지 않음: KORU에 적힌 이름으로 시작하는 규칙은 그대로 둠.
 * 설정: localStorage dgGece = 'oto'(기본, 저녁 7시~아침 7시) · 'gunduz' · 'gece' */
(function(){
var D=document,R=D.documentElement,mod='oto',on=false,L=[],tc='#ffffff',VAR={};
var KORU=/^(\.habitat|\.scrollbtn|\.cheer|\.season|\.dpill|#dPill|\.scene|\.mascot|\.companion|\.wdrops|\.wspark|\.nthint|\.stbgw|\.stfloor|\.stfx|\.stage|\.gscene|\.gstage|\.gbub|\.stbub|\.intro|#intro|\.iscene|\.isay|\.imascot|\.ilogo|\.i(press|copy|topik|tag|sr|head)|\.cr[a-z]|#cr[A-Z]|#catrun|\.dj|#dj|\.scroll(?![a-z])|\.scbody|\.scres|\.scdeo|\.scx|#mScroll|\.ist|\.ev[a-z]|\.bsprout|\.dgegg|\.dg)/;
function P(s){var m=/^#([0-9a-f]{3,8})$/i.exec(s),h,a;if(m){h=m[1];if(h.length<5)h=h.replace(/./g,'$&$&');return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16),h.length>6?parseInt(h.substr(6,2),16)/255:1]}
 m=/^rgba?\(([^)]+)\)$/i.exec(s);if(m){a=m[1].split(/[,\/\s]+/).filter(Boolean).map(parseFloat);return a.length<3||a.some(isNaN)?null:[a[0],a[1],a[2],a[3]==null?1:a[3]]}return /^white$/i.test(s)?[255,255,255,1]:/^black$/i.test(s)?[0,0,0,1]:null}
function H(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;if(!d)return[218,0,l];return[((M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360,d/(1-Math.abs(2*l-1)),l]}
function o(h,s,l,a){return'hsla('+Math.round(h)+','+Math.round(s*100)+'%,'+(l*100).toFixed(1)+'%,'+a+')'}
function mavi(h,s){return s<.15||h>190&&h<250}
function zemin(c){var x=H(c),h=x[0],s=x[1],l=x[2],a=c[3];if(l>=.985)return a<.6?'rgba(255,255,255,'+(a*.12).toFixed(3)+')':o(219,.38,.17,a);if(l>=.95&&mavi(h,s))return o(220,.45,.105,a);if(l>=.8)return mavi(h,s)?o(217,.42,.24,a):h>28&&h<75?o(219,.34,.215,a):o(h,h>=75&&h<170?.26:.38,.21,a);if(l>.62&&s<.25)return o(218,.25,.32,a);return null}
function yazi(c){var x=H(c),h=x[0],s=x[1],l=x[2],a=c[3];if(l>.66)return null;if(s<.32&&l<.25)return o(216,.45,.94,a);if(s<.3)return o(216,.25,.76,a);return o(h,Math.min(s,.85),h>200&&h<250?.79:.75,a)}
function cizgi(c){var x=H(c),h=x[0],s=x[1],l=x[2],a=c[3];if(l>.75)return o(218,.32,.31,a);if(l<.45)return o(h,Math.min(s,.6),.56,a);return null}
function golge(c){return c[3]>.85&&H(c)[2]>.9?zemin(c):null}
var RENK=/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|var\((--[\w-]+)\)|rgba?\([^)]*\)|#[0-9a-f]{3,8}\b|\b(?:white|black)\b(?!-)/gi;
function cevir(v,f){return v.replace(RENK,function(x,k){if(/^url/i.test(x))return x;if(k){if(!VAR[k])return x;var q=P(VAR[k]);return f(q)||VAR[k]}var c=P(x);return c&&f(c)||x})}
function is(p){return p==='color'||p==='fill'||p==='stroke'||p==='caret-color'||p==='accent-color'||p==='-webkit-text-fill-color'?yazi:/^background(-color|-image)?$/.test(p)?zemin:/^(border(?!-radius|-width|-style|-spacing|-collapse)|outline(-color)?$|column-rule|text-decoration)/.test(p)?cizgi:p==='box-shadow'?golge:null}
/* 바탕이 중간 색(노랑 단추 같은 것)이라 그대로 남는 규칙은 글자색도 그대로 둠 */
function kural(sec,g){if(sec.split(',').every(function(s){return KORU.test(s.trim().replace(/^(html|body)[\w.\[\]="-]*\s+/,''))}))return g;
 var D0=[],i=0,b=0,q='',d=0;for(;i<g.length;i++){var c=g[i];if(q){if(c==='\\')i++;else if(c===q)q=''}else if(c==='"'||c==="'")q=c;else if(c==='(')d++;else if(c===')')d--;else if(c===';'&&!d){D0.push(g.slice(b,i));b=i+1}}D0.push(g.slice(b));
 var kal=D0.some(function(x){var m=/^\s*background(?:-color|-image)?\s*:([\s\S]*)$/.exec(x);if(!m||/url\(/.test(m[1]))return false;var y=m[1].replace(/var\((--[\w-]+)\)/g,function(z,k){return VAR[k]||z}).match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}\b/i);if(!y)return false;var c=P(y[0]);if(!c||c[3]<.6)return false;var l=H(c)[2];return l>.45&&l<.8&&!zemin(c)});
 return D0.map(function(x){var m=/^(\s*)([\w-]+)(\s*:)([\s\S]*)$/.exec(x);if(!m||m[2].slice(0,2)==='--')return x;var f=is(m[2].toLowerCase());return!f||kal&&f===yazi?x:m[1]+m[2]+m[3]+cevir(m[4],f)}).join(';')}
/* 밝은 판(고양이 게임, 덩이점프, 두루마리, 풍경 …) 안에서는 답 단추처럼 다른 화면과 함께 쓰는 것도 원래 색: 바꾼 규칙 바로 뒤에 원래 규칙을 이 판 안에만 다시 적음. :where라서 우선순위는 그대로 */
var ACIK=':where(#catrun *,#djump *,.scroll *,.habitat *,.intro *,.dstory *,.gbub *)',RENK2=/#[0-9a-f]{3,8}\b|rgba?\(|var\(--|\bwhite\b|\bblack\b/i;
function acik(k){var P0=[],b=0,d=0,i=0;for(;i<k.length;i++){if(k[i]==='('||k[i]==='[')d++;else if(k[i]===')'||k[i]===']')d--;else if(k[i]===','&&!d){P0.push(k.slice(b,i));b=i+1}}P0.push(k.slice(b));
 return P0.map(function(x){return x.trim()}).filter(function(x){return x&&!KORU.test(x)&&!/^(:root|html|body)$/.test(x)}).map(function(x){var m=/(::[\w-]+(\([^)]*\))?|:(before|after))(:[\w-]+)*$/.exec(x);return m?x.slice(0,m.index)+ACIK+m[0]:x+ACIK}).join(',')}
function donustur(t){t=t.replace(/\/\*[\s\S]*?\*\//g,'');var out='',b=0,i=0,q='',d=0,sec=[];for(;i<t.length;i++){var c=t[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'")q=c;else if(c==='(')d++;else if(c===')')d--;else if(d)continue;else if(c==='{'){var s=t.slice(b,i);out+=s+'{';sec.push(s.trim());b=i+1}else if(c==='}'){var g=t.slice(b,i),k=sec.pop()||'';if(/^(from|to|[\d.]+%)/.test(k)){var ust=(sec[sec.length-1]||'').replace(/^@[\w-]*keyframes\s+/,'');k=KORU.test('.'+ust)?'.scene':k}out+=(k&&k[0]!=='@'||/^@(font|page)/.test(k)?(k[0]==='@'?g:kural(k,g)):g)+'}';if(k&&k[0]!=='@'&&!/^(from|to|[\d.]+%)/.test(k)&&RENK2.test(g)){var y=acik(k);if(y)out+=y+'{'+g+'}'}b=i+1}}return out+t.slice(b)}
var EK=':root.gece{color-scheme:dark;background:#0f1626}.scroll .dqbody,.habitat,.dstory,.intro,#catrun,#djump,.scroll,.gbub,.cheer{color:#1d2230}'+
'#brandL[src*="logo-tr"]{content:url(icons/logo-tr-w.svg)}#brandL[src*="logo-ko"]{content:url(icons/logo-ko-w.svg)}input,select,textarea{color:#e8eef8}textarea{background:#131c30}.ypad canvas,.ypad svg{filter:invert(.92) hue-rotate(180deg) brightness(1.7)}::placeholder{color:#8b9ab5}';
var ek=null;
function topla(){D.querySelectorAll('head>style,body>style').forEach(function(n){if(n.id!=='geceEk'&&!L.some(function(x){return x.n===n}))L.push({n:n,a:n.textContent,k:null})})}
function uygula(v){if(v===on)return;on=v;R.classList.toggle('gece',v);topla();
 if(v&&!VAR['--ink'])L[0].a.replace(/(--[\w-]+)\s*:\s*(#[0-9a-f]{3,8})/gi,function(x,k,c){if(!VAR[k])VAR[k]=c});
 L.forEach(function(x){if(v&&x.k==null)x.k=donustur(x.a);x.n.textContent=v?x.k:x.a});
 if(v&&!ek){ek=D.createElement('style');ek.id='geceEk';ek.textContent=EK}if(v)D.head.appendChild(ek);else if(ek)ek.remove();bar()}
function aksam(){var h=new Date().getHours();return h>=19||h<7}
function olmali(){return mod==='gece'||mod==='oto'&&aksam()}
function koyu(h){var c=P(h);return on&&c&&zemin(c)||h}
function bar(h){if(h)tc=h;var t=D.querySelector('meta[name=theme-color]');if(t)t.content=tc==='#ffffff'&&on?'#1b253c':koyu(tc)}
try{mod=localStorage.getItem('dgGece')||'oto';localStorage.removeItem('dgGoz')}catch(e){}if(!/^(oto|gunduz|gece)$/.test(mod))mod='oto';
uygula(olmali());
/* 나중에 끼워 넣는 style도 바꿈 */
new MutationObserver(function(M){if(!on)return;M.forEach(function(m){m.addedNodes.forEach(function(n){if(n.tagName!=='STYLE'||n.id==='geceEk'||L.some(function(x){return x.n===n}))return;var x={n:n,a:n.textContent,k:null};x.k=donustur(x.a);L.push(x);n.textContent=x.k;D.head.appendChild(ek)})})}).observe(D.head,{childList:true});
/* 자동: 게임 중에는 바꾸지 않고, 첫 화면이거나 앱으로 돌아왔을 때 바꿈 */
function bak(){var h=D.getElementById('home'),i=D.getElementById('intro');if(mod==='oto'&&h&&!h.hidden&&!(i&&!i.hidden&&i.isConnected))uygula(olmali())}
setInterval(bak,60000);D.addEventListener('visibilitychange',function(){if(!D.hidden)bak()});
window.GECE={mod:function(){return mod},on:function(){return on},bar:bar,set:function(m){mod=/^(gunduz|gece)$/.test(m)?m:'oto';try{mod==='oto'?localStorage.removeItem('dgGece'):localStorage.setItem('dgGece',mod)}catch(e){}uygula(olmali())}};
})();
