/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 첫 화면 날씨: 지금 이스탄불의 비·눈·안개·바람 (deongi.com이 30분마다 받아 둠 · 자료 MET Norway, CC BY 4.0)
 * 시험: ?hava=yagmur,12 (종류,바람 m/s) · 종류: acik bulut sis yagmur kar */
(function(){
var AD={acik:['맑음','açık'],bulut:['흐림','bulutlu'],sis:['안개','sisli'],yagmur:['비','yağmurlu'],kar:['눈','karlı']};
var SOZ={yagmur:['비가 와요! 우산 챙기세요!','Yağmur yağıyor! Şemsiyeni al!','excited'],kar:['와, 눈이 와요!','Vay, kar yağıyor!','excited'],sis:['안개가 꼈어요. 조심히 다니세요!','Sis var. Dikkatli ol!','excited'],ruzgar:['바람이 많이 불어요!','Çok rüzgârlı!','excited']};
var v=null,cizili='',dedi=false,son=0,yer='';
var dene=(function(){try{var q=new URLSearchParams(location.search).get('hava');if(!q)return null;q=q.split(',');return AD[q[0]]?{k:q[0],g:2,r:+q[1]||3,d:9}:null}catch(e){return null}})();
function oku(){try{var x=JSON.parse(localStorage.getItem('dgHava')||'null');return x&&Date.now()-x.z<54e5?x.v:null}catch(e){return null}}
function getir(y){if(typeof y==='string')yer=y;if(dene){v=dene;ciz();return}v=oku()||v;ciz();if(Date.now()-son<18e5)return;var u=(window.SITE_CONFIG||{}).havaUrl;if(!u||navigator.onLine===false)return;son=Date.now();
 fetch(u+'?z='+Math.floor(son/18e5),{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(x){if(!x||!AD[x.k])return;v={k:x.k,g:+x.g||2,r:+x.r||0,d:Math.round(+x.d||0),f:!!x.f};try{localStorage.setItem('dgHava',JSON.stringify({z:Date.now(),v:v}))}catch(e){}ciz()}).catch(function(){son=Date.now()-15e5})}
// 흐린 색은 화면을 덮는 막 대신 하늘 그림의 색 자체에 섞음 (막은 아이폰에서 세로 선이 지나가듯 늦게 그려짐)
var TON={bulut:[.42,'#8d99bd','#7d7ba6','#23264a',.6],sis:[.55,'#cfd6e6','#b9b3cc','#4a4d72',.45],yagmur:[.62,'#7685a8','#6a6890','#1c1f40',.25],kar:[.55,'#b4c0da','#a29fc2','#3a3f68',.35]};
function karis(a,b,o){var r='#',i;for(i=1;i<7;i+=2){var x=parseInt(a.substr(i,2),16),y=parseInt(b.substr(i,2),16);r+=('0'+Math.round(x+(y-x)*o).toString(16)).slice(-2)}return r}
function gokBoya(h,k){var t=TON[k],g=h.querySelector('#scene .gunes'),d=h.querySelector('#scene linearGradient');if(!d)return;var m=g?g.getAttribute('data-m'):'day';
 [].forEach.call(d.querySelectorAll('stop'),function(s){var o=s.getAttribute('data-o');if(!o){o=s.getAttribute('stop-color');s.setAttribute('data-o',o)}s.setAttribute('stop-color',t?karis(o,t[m==='dusk'?3:m==='sunset'?2:1],t[0]):o)});if(g)g.setAttribute('opacity',t?t[4]:1)}
function ciz(){var e=document.getElementById('season'),h=e&&e.parentNode;if(!e)return;
 var ic=yer==='car',yel=!!v&&v.r>=8,a=!v||ic?'':v.k+v.g+(yel?'r':'')+Math.round(v.r/4);
 h.classList.toggle('ruz',!!a&&yel);gokBoya(h,!v||ic?'':v.k);if(a===cizili)return;cizili=a;if(!a){e.hidden=true;e.innerHTML='';return}
 var s='',i,egim=Math.min(28,v.r*2),n;
 if(v.k==='yagmur'){n=[0,18,30,46][v.g]||30;s+='<div class="hyag" style="transform:rotate('+egim+'deg)">';for(i=0;i<n;i++){var t=.55+(i*7%5)*.09;s+='<i style="left:'+((i*37+5)%100)+'%;height:'+(13+i*5%12)+'px;opacity:'+(.45+(i%4)*.13)+';animation-duration:'+t+'s;animation-delay:-'+(i*.173%t).toFixed(2)+'s"></i>'}s+='</div>';
  for(i=0;i<9;i++)s+='<u style="left:'+((i*23+6)%97)+'%;bottom:'+(2+i*5%12)+'%;animation-delay:-'+(i*.21).toFixed(2)+'s"></u>'}
 if(v.k==='kar'){n=[0,20,32,48][v.g]||32;for(i=0;i<n;i++){var r=3+i*7%5,t2=7+i*5%6;s+='<s style="left:'+((i*37+5)%112-10)+'%;width:'+r+'px;height:'+r+'px;--x:'+(egim*4+(i%2?16:-10))+'px;animation-duration:'+t2+'s;animation-delay:-'+(i*2.3%t2).toFixed(1)+'s"></s>'}s+='<b class="hyer"></b>'}
 if(v.k==='sis')s+='<b class="hsis"></b><b class="hsis iki"></b>';
 if(yel){for(i=0;i<4;i++)s+='<svg class="hyel" viewBox="0 0 130 34" style="top:'+(16+i*15)+'%;width:'+(96+i%2*34)+'px;animation-delay:-'+(i*1.3)+'s"><path d="M2 22H92C110 22 110 4 98 4C90 4 88 13 95 15M22 30H70" /></svg>';
  if(v.k!=='kar')for(i=0;i<5;i++)s+='<svg class="hyap" viewBox="0 0 14 10" style="top:'+(30+i*11)+'%;animation-delay:-'+(i*1.7)+'s;animation-duration:'+(5+i%3)+'s"><path d="M1 9C1 3 6 0 13 1C12 7 7 10 1 9Z" fill="'+['#7fae4a','#e2a13a','#c8603c'][i%3]+'"/></svg>'}
 e.innerHTML=s;e.hidden=!s}
window.HAVA={getir:getir,ciz:ciz,
 soz:function(){if(dedi||!v)return null;var x=SOZ[v.k]||(v.r>=8?SOZ.ruzgar:null);if(x)dedi=true;return x},
 yazi:function(ko){return v?(ko?'지금 이스탄불: ':'Şimdi İstanbul: ')+AD[v.k][ko?0:1]+(v.r>=8?(ko?', 바람':', rüzgârlı'):'')+' · '+v.d+'°':''}};
document.addEventListener('visibilitychange',function(){if(!document.hidden)getir()});
})();
