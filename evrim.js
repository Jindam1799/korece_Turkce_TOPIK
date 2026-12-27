/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 레벨 업 진화 장면 (직접 만듦): 튤립 꽃봉오리가 덩이를 감쌌다가 피어나며 새 모습이 나옴. 4초쯤 */
window.EVRIM=(function(){
var INK='#1b1736',on=null;
function yaprak(c,x){return'<path d="M0 0C-62 -18 -92 -110 -58 -196C-44 -232 -16 -262 0 -286C16 -262 44 -232 58 -196C92 -110 62 -18 0 0Z" fill="url(#evg'+c+')" stroke="'+INK+'" stroke-width="2"/><path d="M0 -16C-10 -90 -8 -190 0 -262" stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-24 -30C-54 -90 -50 -170 -30 -216M24 -30C54 -90 50 -170 30 -216" stroke="'+(x||'#8f1230')+'" stroke-opacity=".35" stroke-width="2.500" fill="none" stroke-linecap="round"/>'}
function g(id,a,b,c){return'<linearGradient id="evg'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset=".55" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>'}
function R(a,b){return a+Math.random()*(b-a)}
function kirp(el){var s=el.querySelector('svg');if(!s)return;try{var b=s.getBBox();if(b.width&&b.height)s.setAttribute('viewBox',[b.x-4,b.y-4,b.width+8,b.height+8].join(' '))}catch(e){}s.setAttribute('preserveAspectRatio','xMidYMax meet');s.removeAttribute('width');s.removeAttribute('height')}
// o: {eski,yeni,sahne,soz:[a,b,c],baslik,alt,ad,dugme,ses(tur,güç),sec(devam)?,bitti()}
function oyna(o){if(on)return;var az=matchMedia('(prefers-reduced-motion: reduce)').matches,T=[],k=document.createElement('div'),i,s='',p='';on=k;k.className='evr';k.setAttribute('role','dialog');k.setAttribute('aria-label',o.baslik);
 for(i=0;i<18;i++){var a=i*2.4,r=R(150,250);s+='<i style="--x:'+(Math.cos(a)*r).toFixed(0)+'px;--y:'+(Math.sin(a)*r).toFixed(0)+'px;animation-delay:'+(-R(0,1.1)).toFixed(2)+'s"></i>'}
 for(i=0;i<30;i++){var b=R(-2.9,-.25),q=R(130,330);p+='<i style="--x:'+(Math.cos(b)*q).toFixed(0)+'px;--y:'+(Math.sin(b)*q).toFixed(0)+'px;--r:'+R(-300,300).toFixed(0)+'deg;--d:'+R(1.5,2.6).toFixed(2)+'s;background:'+['#ff5a5f','#ffd45a','#fff6e2','#ff9cc0','#7fd0c8'][i%5]+'"></i>'}
 k.innerHTML='<div class="evbg">'+(o.sahne||'')+'</div><div class="evkara"></div><div class="evisin"></div><div class="evorta"><div class="evhale"></div><svg class="evt arka" viewBox="-240 -330 480 380"><defs>'+g('a','#ff8a7c','#e2364a','#9c1734')+g('b','#ffa08c','#f04a54','#b51f3a')+'</defs><g class="y1">'+yaprak('a')+'</g><g class="y2">'+yaprak('a')+'</g><g class="y3">'+yaprak('a')+'</g></svg><div class="evk eski">'+o.eski+'</div><div class="evk yeni">'+o.yeni+'</div><svg class="evt on" viewBox="-240 -330 480 380"><g class="y4">'+yaprak('b')+'</g><g class="y5">'+yaprak('b')+'</g><g class="y6">'+yaprak('b')+'</g><g class="yes"><path d="M0 44V6M0 10C-34 10 -64 -4 -84 -34C-46 -36 -14 -22 0 6C14 -22 46 -36 84 -34C64 -4 34 10 0 10Z" fill="#4fae69" stroke="'+INK+'" stroke-width="2" stroke-linejoin="round"/></g></svg><div class="evk golge">'+o.yeni+'</div><div class="evtoz">'+s+'</div><b class="evsoru">?</b><div class="evkon">'+p+'</div></div><div class="evpat"></div><p class="evsoz" aria-live="polite"></p><div class="evson"><h2></h2><p class="evlv"></p><p class="evad"></p><button type="button" class="primary"></button></div>';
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
