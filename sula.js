/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 물 주기: 타일 무늬 물뿌리개(직접 그림)와 물방울.
 * SULA.basla(hab, x, y, 끝나면) : hab 안에서 (x, y)=덩이 머리 꼭대기. 약 2.7초 */
(function(){
var KOVA='<svg viewBox="0 0 200 160" aria-hidden="true"><defs>'+
'<linearGradient id="skG" x1="0" x2="1"><stop offset="0" stop-color="#2f7fd0"/><stop offset=".22" stop-color="#7fc0f2"/><stop offset=".5" stop-color="#2a74c6"/><stop offset="1" stop-color="#0b4390"/></linearGradient>'+
'<linearGradient id="skB" x1="0" x2="1"><stop offset="0" stop-color="#e9eef6"/><stop offset=".25" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3f6fb"/><stop offset="1" stop-color="#bccbe2"/></linearGradient>'+
'<linearGradient id="skP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe19a"/><stop offset=".45" stop-color="#eab04a"/><stop offset="1" stop-color="#b87722"/></linearGradient>'+
'<linearGradient id="skU" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cc8f5"/><stop offset=".5" stop-color="#2f7dcf"/><stop offset="1" stop-color="#0f4c9c"/></linearGradient>'+
'<clipPath id="skK"><path id="skY" d="M78 58C76 84 73 112 76 136Q116 151 158 136C161 112 158 84 156 58Q117 68 78 58Z"/></clipPath></defs>'+
// 뒤 손잡이
'<path d="M154 70C190 62 200 96 180 116C172 124 162 126 156 125" fill="none" stroke="#a5691c" stroke-width="12" stroke-linecap="round"/><path d="M154 69C188 61 198 95 178.5 114.500C171 122 162 124.5 156 123.5" fill="none" stroke="url(#skP)" stroke-width="8.5" stroke-linecap="round"/><path d="M160 67C178 65 187 78 185 92" fill="none" stroke="#fff3cf" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>'+
// 주둥이
'<path d="M80 101C62 98 47 80 35 55L23 62C35 93 54 120 79 128Z" fill="url(#skU)"/><path d="M75 104C59 98 46 82 36 62" fill="none" stroke="#cfe9ff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M50 84L80 74" stroke="#c98a30" stroke-width="5" stroke-linecap="round"/><path d="M50 83L80 73" stroke="#ffd98a" stroke-width="1.8" stroke-linecap="round"/>'+
// 몸통
'<use href="#skY" fill="url(#skG)"/><g clip-path="url(#skK)"><path d="M70 84Q117 97 164 84V116Q117 130 70 116Z" fill="url(#skB)"/><path d="M70 84Q117 97 164 84M70 116Q117 130 164 116" fill="none" stroke="#eab04a" stroke-width="3"/>'+
[[92,106,.86],[117,109.5,1],[142,106,.86]].map(function(p){return'<g transform="translate('+p[0]+' '+p[1]+') scale('+p[2]+' 1)"><path d="M0 9V1" stroke="#2f8a5c" stroke-width="2.2" stroke-linecap="round"/><path d="M0 8C-6 7-8 3-8 0C-4 1-1 4 0 8ZM0 8C6 7 8 3 8 0C4 1 1 4 0 8Z" fill="#3fa06c"/><path d="M-6-12C-3-11-1.5-9 0-13C1.5-9 3-11 6-12C7.5-4 4 1.5 0 2.500C-4 1.5-7.5-4-6-12Z" fill="#d8202f"/><path d="M0-12C2.2-8 2.2-2 0 1.500C-2.2-2-2.2-8 0-12Z" fill="#ff6b6b"/></g>'}).join('')+
[[104.5,101],[129.5,101],[104.5,115],[129.5,115]].map(function(p){return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.2" fill="#0b4da2"/>'}).join('')+
'<path d="M72 138Q117 153 162 138V160H72Z" fill="#083a7c" opacity=".35"/><path d="M88 62C86 88 85 112 87 134" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".38"/><path d="M150 60V142" stroke="#062f68" stroke-width="13" opacity=".16"/></g>'+
// 입구와 물
'<ellipse cx="117" cy="58" rx="39.5" ry="9.5" fill="url(#skP)"/><ellipse cx="117" cy="58.5" rx="34.5" ry="6.8" fill="#0a3a78"/><path d="M84 60.500Q117 69 150 60.500Q146 65.5 117 65.500Q88 65.5 84 60.500Z" fill="#7cc6f3"/>'+
// 위 손잡이
'<path d="M90 55C92 22 142 22 144 55" fill="none" stroke="#a5691c" stroke-width="10.5" stroke-linecap="round"/><path d="M90 54C92 21.5 142 21.5 144 54" fill="none" stroke="url(#skP)" stroke-width="7.5" stroke-linecap="round"/><path d="M96 43C101 29 122 26 134 36" fill="none" stroke="#fff3cf" stroke-width="2.3" stroke-linecap="round" opacity=".9"/>'+
// 물 나오는 꼭지
'<g transform="rotate(-30 27 56)"><path d="M18 62L10 46H44L36 62Z" fill="url(#skP)"/><ellipse cx="27" cy="46" rx="18.5" ry="6" fill="#ffe7ae"/><ellipse cx="27" cy="45.6" rx="15.5" ry="4.4" fill="#d99a38"/>'+[[-9,0],[-3,-1.5],[3,-1.5],[9,0],[-5,1.8],[1,2],[6,1.8]].map(function(p){return'<circle cx="'+(27+p[0])+'" cy="'+(45.6+p[1])+'" r="1.1" fill="#6b430e"/>'}).join('')+'</g><circle class="skT" cx="22" cy="46" r=".5" fill="none"/></svg>';
var az=matchMedia('(prefers-reduced-motion: reduce)').matches,simdi=null;
function dur(){if(!simdi)return;var s=simdi;simdi=null;cancelAnimationFrame(s.raf);s.t.forEach(clearTimeout);s.k.remove();s.c.remove()}
function basla(hab,x,y,son){
 dur();var W=hab.clientWidth,H=hab.clientHeight,d=Math.min(2,window.devicePixelRatio||1);
 var c=document.createElement('canvas'),k=document.createElement('div');c.className='sulaC';c.width=W*d;c.height=H*d;k.className='sulaK';k.innerHTML=KOVA;
 var kx=Math.min(W-108,x-6),ky=Math.max(4,y-98);k.style.left=kx+'px';k.style.top=ky+'px';hab.append(c,k);
 var g=c.getContext('2d');g.scale(d,d);var s={c:c,k:k,t:[],raf:0},P=[],R=[],Y=[],t0=performance.now(),o=t0,uc=k.querySelector('.skT'),kal=0;simdi=s;
 var bas=520,bit=2050,sonT=2700,gr=720;
 function don(n){if(simdi!==s)return;var t=n-t0,dt=Math.min(.034,(n-o)/1000);o=n;g.clearRect(0,0,W,H);
  if(t>bas&&t<bit){var h=hab.getBoundingClientRect(),u=uc.getBoundingClientRect(),ol=h.width/W||1,ux=(u.left-h.left)/ol,uy=(u.top-h.top)/ol;kal+=dt*(az?26:78);
   while(kal>1){kal--;var a=Math.random()-.5,hd=x+a*62,dy=Math.max(18,y+6-uy),vy=20+Math.random()*30,T=(-vy+Math.sqrt(vy*vy+2*gr*dy))/gr;P.push({x:ux+a*14,y:uy+a*5,vx:(hd-ux)/T,vy:vy,r:1.5+Math.random()*1.9,yy:y+4+Math.abs(a)*26+Math.random()*8,f:0})}}
  // 무지개: 물이 떨어지는 동안 옅게
  var ra=Math.max(0,Math.min(1,(t-900)/500,(2500-t)/500));if(ra&&!az){g.save();g.lineWidth=3.2;['#ff6b6b','#ffb04a','#ffe169','#6fd08c','#5db2f0','#8f86e8'].forEach(function(q,i){g.globalAlpha=ra*.34;g.strokeStyle=q;g.beginPath();g.arc(x-4,y+30,66-i*3.2,Math.PI*1.08,Math.PI*1.62);g.stroke()});g.restore()}
  // 물방울(떨어지는 방향으로 늘어남)
  P=P.filter(function(p){p.vy+=gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>=p.yy){if(!p.f){for(var i=0;i<(az?1:3);i++){var q=-Math.PI/2+(Math.random()-.5)*2.3,v=46+Math.random()*84;Y.push({x:p.x,y:p.yy,vx:Math.cos(q)*v,vy:Math.sin(q)*v,r:.8+Math.random()*1.3,o:.42+Math.random()*.2,t:0})}if(Math.random()<.45)R.push({x:p.x,y:p.yy+1,t:0})}return false}
   var b=Math.atan2(p.vy,p.vx),L=p.r*(1.5+Math.min(2.2,p.vy/170));g.save();g.translate(p.x,p.y);g.rotate(b);var z=g.createLinearGradient(-L*1.6,0,p.r,0);z.addColorStop(0,'rgba(150,212,248,0)');z.addColorStop(.55,'rgba(110,190,242,.85)');z.addColorStop(1,'#3f9be4');g.fillStyle=z;g.beginPath();g.moveTo(-L*1.6,0);g.quadraticCurveTo(-p.r*.4,-p.r*1.15,p.r*.35,-p.r*.95);g.arc(p.r*.35,0,p.r*.95,-Math.PI/2,Math.PI/2);g.quadraticCurveTo(-p.r*.4,p.r*1.15,-L*1.6,0);g.fill();g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.arc(p.r*.45,-p.r*.32,p.r*.32,0,7);g.fill();g.restore();return true});
  // 튀는 물과 물결
  R=R.filter(function(p){p.t+=dt;var e=p.t/.42;if(e>=1)return false;g.strokeStyle='rgba(214,240,255,'+(.75*(1-e)).toFixed(2)+')';g.lineWidth=1.4*(1-e)+.3;g.beginPath();g.ellipse(p.x,p.y,2+e*11,.8+e*3.4,0,0,7);g.stroke();return true});
  Y=Y.filter(function(p){p.t+=dt;if(p.t>p.o)return false;p.vy+=430*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,(p.o-p.t)/.18);g.fillStyle='#8fd0f7';g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(p.x-p.r*.3,p.y-p.r*.3,p.r*.38,0,7);g.fill();g.globalAlpha=1;return true});
  s.raf=requestAnimationFrame(don)}
 s.raf=requestAnimationFrame(don);s.t.push(setTimeout(function(){k.classList.add('out')},bit),setTimeout(function(){dur();if(son)son()},sonT))}
window.SULA={basla:basla,dur:dur,KOVA:KOVA}})();
