/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 레벨 업 진화 장면 (직접 만듦): 검은 베일이 덩이를 덮고 들썩이다가 휙 걷히며 새 모습이 나옴. 4초쯤 */
window.EVRIM=(function(){
var INK='#1b1736',on=null;
// 검은 베일: 머리 위에서 바닥까지 늘어진 천. 주름과 금빛 단, 가장자리에 옅은 빛
var BEL='M0 -272C-46 -272 -70 -240 -79 -198C-91 -140 -102 -70 -128 0Q-112 17 -92 6Q-70 -7 -48 9Q-24 23 0 8Q24 -7 48 9Q70 23 92 6Q112 -7 128 0C102 -70 91 -140 79 -198C70 -240 46 -272 0 -272Z',ETEK='M-124 -12Q-110 4 -91 -7Q-70 -19 -47 -4Q-24 10 0 -5Q24 -19 47 -4Q70 10 91 -7Q110 -19 124 -12';
function peder(){return'<svg class="evt" viewBox="-240 -330 480 380"><defs><linearGradient id="evb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d3560"/><stop offset=".22" stop-color="#1a1530"/><stop offset=".5" stop-color="#241d42"/><stop offset=".78" stop-color="#0f0c1f"/><stop offset="1" stop-color="#2c2550"/></linearGradient><linearGradient id="evk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d80c8" stop-opacity=".55"/><stop offset="1" stop-color="#8d80c8" stop-opacity="0"/></linearGradient></defs><g class="bel"><path d="'+BEL+'" fill="url(#evb)" stroke="#8274bd" stroke-width="2.200" stroke-linejoin="round"/>'+
 '<path d="M-30 -262C-52 -200 -58 -90 -92 4Q-80 0 -70 0C-44 -90 -36 -190 -20 -266Z" fill="#0b0818" opacity=".6"/><path d="M24 -264C38 -190 40 -90 70 14Q82 14 92 4C62 -90 54 -190 36 -258Z" fill="#0b0818" opacity=".6"/><path d="M-6 -270C-12 -180 -14 -90 -24 14Q-10 14 0 6C2 -90 2 -190 4 -270Z" fill="#0b0818" opacity=".45"/>'+
 '<path d="M-58 -226C-72 -150 -82 -80 -108 0M-16 -262C-26 -170 -30 -80 -48 4M14 -264C20 -170 24 -80 40 2M60 -224C72 -150 84 -80 106 0" stroke="#7a6cb4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".55"/><path d="M-40 -252C-20 -270 20 -270 42 -250C20 -258 -18 -258 -40 -252Z" fill="url(#evk)"/>'+
 '<path d="'+ETEK+'" stroke="#e7b54a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="'+ETEK+'" transform="translate(0 -9)" stroke="#e7b54a" stroke-width="1.300" fill="none" stroke-dasharray="1 9" stroke-linecap="round"/></g></svg>'}
function R(a,b){return a+Math.random()*(b-a)}
function kirp(el){var s=el.querySelector('svg');if(!s)return;try{var b=s.getBBox();if(b.width&&b.height)s.setAttribute('viewBox',[b.x-4,b.y-4,b.width+8,b.height+8].join(' '))}catch(e){}s.setAttribute('preserveAspectRatio','xMidYMax meet');s.removeAttribute('width');s.removeAttribute('height')}
// o: {eski,yeni,sahne,soz:[a,b,c],baslik,alt,ad,dugme,ses(tur,güç),sec(devam)?,bitti()}
function oyna(o){if(on)return;var az=matchMedia('(prefers-reduced-motion: reduce)').matches,T=[],k=document.createElement('div'),i,s='',p='';on=k;k.className='evr';k.setAttribute('role','dialog');k.setAttribute('aria-label',o.baslik);
 for(i=0;i<18;i++){var a=i*2.4,r=R(150,250);s+='<i style="--x:'+(Math.cos(a)*r).toFixed(0)+'px;--y:'+(Math.sin(a)*r).toFixed(0)+'px;animation-delay:'+(-R(0,1.1)).toFixed(2)+'s"></i>'}
 for(i=0;i<30;i++){var b=R(-2.9,-.25),q=R(130,330);p+='<i style="--x:'+(Math.cos(b)*q).toFixed(0)+'px;--y:'+(Math.sin(b)*q).toFixed(0)+'px;--r:'+R(-300,300).toFixed(0)+'deg;--d:'+R(1.5,2.6).toFixed(2)+'s;background:'+['#ff5a5f','#ffd45a','#fff6e2','#ff9cc0','#7fd0c8'][i%5]+'"></i>'}
 k.innerHTML='<div class="evbg">'+(o.sahne||'')+'</div><div class="evkara"></div><div class="evisin"></div><div class="evorta"><div class="evhale"></div><div class="evk eski">'+o.eski+'</div><div class="evk yeni">'+o.yeni+'</div>'+peder()+'<div class="evk golge">'+o.yeni+'</div><div class="evtoz">'+s+'</div><b class="evsoru">?</b><div class="evkon">'+p+'</div></div><div class="evpat"></div><p class="evsoz" aria-live="polite"></p><div class="evson"><h2></h2><p class="evlv"></p><p class="evad"></p><button type="button" class="primary"></button></div>';
 (document.querySelector('.app')||document.body).appendChild(k);[].forEach.call(k.querySelectorAll('.evk'),kirp);
 var S=k.querySelector('.evsoz');function soz(t){S.textContent=t;S.classList.remove('gel');void S.offsetWidth;S.classList.add('gel')}
 function sonra(ms,f){T.push(setTimeout(f,ms))}function ses(a,b){try{o.ses&&o.ses(a,b)}catch(e){}}
 var bek=0,acik=0;
 function ac(){if(acik)return;acik=1;T.forEach(clearTimeout);T=[];if(o.yeniden){var y=o.yeniden(),e=k.querySelector('.evk.yeni');e.innerHTML=y.yeni;kirp(e);o.ad=y.ad}
  k.classList.remove('sar','titre','titre2','titre3','evbek');k.classList.add('ac');S.textContent='';ses('ac',1);var h=k.querySelector('.evson');h.querySelector('h2').textContent=o.baslik;h.querySelector('.evlv').textContent=o.alt;h.querySelector('.evad').textContent=o.ad;var d=h.querySelector('button');d.textContent=o.dugme;
  sonra(az?0:750,function(){k.classList.add('son')});d.onclick=function(){k.classList.add('git');setTimeout(function(){k.remove();on=null;o.bitti&&o.bitti()},az?0:320)}}
 function pat(){if(acik||bek)return;if(o.sec){bek=1;T.forEach(clearTimeout);T=[];k.classList.remove('titre','titre2','titre3');k.classList.add('sar','evbek');S.textContent='';o.sec(function(){bek=0;ac()});return}ac()}
 k.addEventListener('click',function(e){if(!e.target.closest('button')&&k.classList.contains('titre'))pat()});
 if(az){k.classList.add('sar');pat();return}
 requestAnimationFrame(function(){k.classList.add('gir')});soz(o.soz[0]);
 sonra(850,function(){k.classList.add('sar');ses('sar')});
 sonra(1500,function(){k.classList.add('titre');soz(o.soz[1]);ses('vur',.5)});
 sonra(2250,function(){k.classList.add('titre2');ses('vur',.75)});
 sonra(2900,function(){k.classList.add('titre3');soz(o.soz[2]);ses('vur',1)});sonra(3250,function(){ses('vur',1)});
 sonra(3650,pat)}
return{oyna:oyna,acik:function(){return!!on}}})();
