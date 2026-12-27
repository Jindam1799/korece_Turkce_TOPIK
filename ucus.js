/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 덩이 이야기: 한국에서 이스탄불까지 날아가는 장면. 덩이가 보는 앞 풍경을 캔버스에 원근으로 그림 (그림은 모두 직접 그림) */
window.UCUS=(function(){
var K='#1b1736',R=null,YK=null,raf=0;
function r(a,b,i){var x=Math.sin(i*127.1+311.7)*43758.5453;return a+(x-Math.floor(x))*(b-a)}
function sar(w,h,b,df){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+w*2+'" height="'+h*2+'" viewBox="0 0 '+w+' '+h+'">'+(df?'<defs>'+df+'</defs>':'')+'<g stroke="'+K+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="none">'+b+'</g></svg>'}
function gr(id,a,b,c){return'<linearGradient id="'+id+'"><stop offset="0" stop-color="'+a+'"/><stop offset=".55" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>'}
function ev(x,y,w,h,d,ct){return'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="'+d+'"/><path d="M'+(x-3)+' '+(y-h)+'L'+(x+w/2)+' '+(y-h-w*.42)+'L'+(x+w+3)+' '+(y-h)+'Z" fill="'+ct+'"/><rect x="'+(x+w*.2)+'" y="'+(y-h*.72)+'" width="'+w*.22+'" height="'+h*.28+'" fill="#7f93ad" stroke-width="1.4"/><rect x="'+(x+w*.58)+'" y="'+(y-h*.72)+'" width="'+w*.22+'" height="'+h*.28+'" fill="#7f93ad" stroke-width="1.4"/>'}
// [그림, 세계 높이]
function resimler(){var M=window.MANZARA,o={};
 o.saray=[DSC.saray(),3.1];
 o.han=[sar(150,96,'<rect x="14" y="80" width="122" height="13" rx="2" fill="#cfc4b3"/><rect x="26" y="50" width="98" height="31" fill="#fff6e2"/><path d="M52 50v31M75 50v31M98 50v31M26 65H52M98 65h26" stroke="#8a4a32" stroke-width="4"/><rect x="57" y="56" width="14" height="25" fill="#f0d9a8" stroke-width="1.6"/><rect x="79" y="56" width="14" height="25" fill="#f0d9a8" stroke-width="1.6"/><path d="M4 46Q32 52 75 53T146 46Q122 36 112 14H38Q28 36 4 46Z" fill="url(#a)"/><path d="M50 16Q44 36 30 49M62 16Q58 36 50 51M75 16V52M88 16Q92 36 100 51M100 16Q106 36 120 49" stroke="#33436e" stroke-width="2"/><path d="M34 16Q75 21 116 16V9Q75 14 34 9Z" fill="#f7eeda"/>',gr('a','#7d92bd','#667ba6','#3d4e7c')),.95];
 o.cam=[sar(80,120,'<path d="M36 92h8v24h-8z" fill="#8a5236"/><path d="M40 6L62 44H52L70 72H56L76 98H4L24 72H10L28 44H18Z" fill="url(#a)"/><path d="M24 90q8 4 16 0M28 64q6 4 12 0M32 38q4 3 8 0" stroke="#7cc493" stroke-width="3"/>',gr('a','#4fa273','#2f7a58','#215c44')),.9];
 o.cicek=[sar(110,110,'<path d="M50 104C54 84 50 74 44 62M54 80C62 72 66 66 68 58" stroke-width="10"/><path d="M50 104C54 84 50 74 44 62M54 80C62 72 66 66 68 58" stroke="#8a5a4c" stroke-width="6"/><path d="M20 66C4 62 4 40 20 38C18 20 40 12 50 22C62 8 86 16 84 34C104 36 106 60 88 66C78 78 62 74 54 68C44 78 26 78 20 66Z" fill="#ffb0c8"/><path d="M24 44C24 30 40 24 48 32M58 28C66 22 76 26 76 34" stroke="#ffdbe6" stroke-width="7"/><g stroke="none" fill="#fff"><circle cx="34" cy="52" r="3.600"/><circle cx="58" cy="46" r="3.600"/><circle cx="78" cy="52" r="3.600"/><circle cx="48" cy="62" r="3"/></g>'),.85];
 o.dag=[sar(240,130,'<path d="M4 126C30 118 44 70 74 40C84 30 96 34 104 46L118 64C130 40 150 26 164 44C190 76 204 116 236 126Z" fill="url(#a)"/><path d="M84 44Q74 66 80 84T70 112M152 46Q146 66 154 82T148 112M118 66Q114 82 120 96" stroke="#4f8a6c" stroke-width="3"/><g fill="#3f7f5e" stroke-width="1.600">'+[[40,114],[58,104],[100,116],[128,112],[176,112],[198,118]].map(function(q){return'<path d="M'+q[0]+' '+(q[1]-20)+'l8 20h-16z"/>'}).join('')+'</g>',gr('a','#9ad0a0','#74b083','#4c8468')),2.1];
 o.kar=[sar(260,170,'<path d="M4 166L78 48L104 82L144 8L198 92L212 74L256 166Z" fill="url(#a)"/><path d="M144 8L170 166H256L212 74L198 92ZM78 48L88 166H128L104 82Z" fill="#4d5a86" stroke="none" opacity=".42"/><path d="M144 8L118 56L128 50L136 64L146 50L156 66L164 54L174 55ZM78 48L58 80L68 76L76 88L84 74L96 72ZM212 74L200 100L210 94L216 104L226 102Z" fill="#fff"/><path d="M4 166L78 48L104 82L144 8L198 92L212 74L256 166"/>',gr('a','#b3bbd6','#8f9abf','#66719c')),2.7];
 o.kum=[sar(240,70,'<path d="M4 66C50 60 84 14 118 12C152 26 176 58 236 66Z" fill="#f4cf86"/><path d="M118 12C104 34 122 50 98 66H236C176 58 152 26 118 12Z" fill="#dba95e"/><path d="M34 60q22 -4 40 -18M52 63q20 -4 34 -14" stroke="#e6b86c" stroke-width="2.600"/>'),.8];
 o.deve=[sar(130,110,'<path d="M36 66L32 104M50 70L52 104M82 70L80 104M94 66L98 104" stroke-width="12"/><path d="M36 66L32 103M50 70L52 103M82 70L80 103M94 66L98 103" stroke="#b9783f" stroke-width="7.500"/><path d="M22 58C18 44 28 42 34 40C36 22 50 20 54 38C58 42 64 42 68 38C72 20 86 22 88 40C94 44 98 48 100 40C102 30 100 24 106 17C112 12 124 16 124 23C124 28 116 28 113 29C113 46 112 66 96 72C76 80 44 80 30 72C24 68 24 62 22 58Z" fill="#cf8f52"/><path d="M22 58Q14 64 17 76" /><path d="M104 17l1 -7l6 5" fill="#cf8f52"/><path d="M40 40Q60 54 84 40L88 62Q62 72 36 62Z" fill="#d8303c"/><path d="M38 52Q62 64 86 52" stroke="#ffd54a" stroke-width="4"/><circle cx="114" cy="20" r="1.800" fill="'+K+'" stroke="none"/><path d="M113 25q4 2 8 0" stroke-width="1.600"/>'),.8];
 o.yurt=[sar(130,84,'<path d="M14 78V46H116V78Z" fill="#fff8ea"/><path d="M8 48Q30 14 58 10H72Q100 14 122 48Z" fill="#fffdf6"/><path d="M8 48H122V56H8Z" fill="#d8303c"/><path d="M14 52l6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3 6 -3 6 3" stroke="#ffd54a" stroke-width="2"/><path d="M54 78V54h22v24z" fill="#2f63b8"/><path d="M65 54v24" stroke="#ffd54a"/><path d="M56 11Q65 3 74 11" fill="#d8303c"/><path d="M44 16Q34 28 30 47M86 16Q96 28 100 47" stroke="#cbb994" stroke-width="2"/>'),.75];
 o.peri=[sar(150,150,'<path d="M8 146C16 100 26 74 32 52H52C58 74 62 100 70 146ZM58 146C68 92 78 60 84 34H106C114 62 124 100 134 146Z" fill="url(#a)"/><path d="M24 54Q30 22 42 14Q56 24 60 54Q42 60 24 54ZM76 36Q84 8 96 3Q110 12 116 36Q96 42 76 36Z" fill="#a8745a"/><path d="M40 146v-20a7 7 0 0 1 14 0v20z" fill="#6d4a4c"/><path d="M92 92v-11a5 5 0 0 1 10 0v11z" fill="#6d4a4c"/><path d="M30 84h26M27 104h34M84 62h26M80 112h40" stroke="#c99a76" stroke-width="2.600"/>',gr('a','#fbe3bd','#eec795','#c4926c')),1.7];
 [['b1','#e8303f','#fff3dc'],['b2','#1c8fd0','#ffd54a'],['b3','#f59a3c','#7a4fc4']].forEach(function(q){o[q[0]]=[sar(100,140,'<path d="M36 98L42 118M64 98L58 118" stroke-width="1.800"/><path d="M50 4C16 4 4 30 8 52C12 74 30 86 36 100H64C70 86 88 74 92 52C96 30 84 4 50 4Z" fill="'+q[1]+'"/><path d="M50 4C34 8 26 30 28 52C30 74 40 86 43 100H57C60 86 70 74 72 52C74 30 66 8 50 4Z" fill="'+q[2]+'"/><path d="M50 4C44 14 42 40 44 60C45 80 48 90 48 100H52C52 90 55 80 56 60C58 40 56 14 50 4Z" fill="'+q[1]+'"/><path d="M9 56Q50 74 91 56" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M40 118h20l-2 16H42z" fill="#a8683c"/><path d="M41 124h18" stroke="#7a4526"/>'),1.35]});
 o.gemi=[sar(190,84,'<path d="M10 52H180L164 78H26Z" fill="#fff"/><path d="M14 58H176L172 65H18Z" fill="#0b4da2" stroke="none"/><path d="M32 32H156V52H32Z" fill="#fff8ea"/><path d="M50 16H132V32H50Z" fill="#fff"/><rect x="84" y="2" width="20" height="15" fill="#f2b134"/><path d="M84 7h20" stroke="#d8303c" stroke-width="4"/><g fill="#7fb2ea" stroke-width="1.600">'+[40,58,76,94,112,130].map(function(x){return'<rect x="'+x+'" y="37" width="12" height="9" rx="2"/>'}).join('')+'<rect x="58" y="20" width="12" height="8"/><rect x="78" y="20" width="12" height="8"/><rect x="98" y="20" width="12" height="8"/></g>'),.62];
 o.evler=[sar(330,110,(function(){var s='',x=4,i=0,D=['#f2c678','#e59a86','#b2cf90','#86b4dc','#f7dfae','#e2a8c4'];for(;x<296;i++){var w=r(30,40,i+3);s+=ev(x,106,w,r(48,78,i+9),D[i%6],'#c4604a');x+=w-1}return s})()),.95];
 function kes(v,a,b){var i=v.indexOf(a);return v.slice(i,v.indexOf(b,i)+b.length)}
 function sarM(vb,w,h,b){return M.murekkep('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+vb+'"><defs></defs>'+b+'</svg>')}
 o.kule=[sarM('-52 160 104 364',208,728,kes(M.galata('day'),'<g transform="translate(668 -100)','<circle cy="168" r="4" fill="#e7b54a"/></g>').replace(/^<g[^>]*>/,'<g>')),3.1];
 o.kiz=[sarM('515 150 325 450',488,675,M.kizKule('day')),2.2];
 o.cami=[sarM('345 250 310 316',620,632,M.cami('day')),3.6];
 o.bulut=[sarM('-72 -32 144 42',576,168,M.Y.bulut(0,0,1,'day','').replace(/ style="[^"]*"/,' style="animation:none;transform:none"')),1.1];
 o.gri=[sarM('-72 -32 144 42',576,168,M.Y.bulut(0,0,1,'firtina','').replace(/ style="[^"]*"/,' style="animation:none;transform:none"')),1.1];
 return o}
// 땅의 차례: [시작 z, 색, 줄무늬 색, 이름 터키어, 한국어]
var YER=[[-9,'#8cc66a','#7bb75b','Kore','한국'],[13,'#4f97dc','#4389d0','Sarı Deniz','서해'],[17,'#a3cf83','#93c273','Dağlar','높은 산'],[30,'#f2cd86','#eac075','Çöl','사막'],[43,'#4f97dc','#4389d0','Hazar Denizi','카스피해'],[47,'#ecd3a0','#e2c68e','Kapadokya','카파도키아'],[60,'#4688d2','#3b7bc6','İstanbul','이스탄불'],[68.9,'#9bcb74','#88ba62','İstanbul','이스탄불']],SON=62.5,SURE=14;
var SOZ=[[.4,'살려 줘~!','İmdaat!'],[9,'으아아~ 어지러워!','Aaa, başım dönüyor!'],[17,'앗, 눈 덮인 산이다!','Aa, karlı dağlar!'],[27.5,'어? 낙타다! 안녕~','Aa, deve! Merhaba!'],[38,'살려 주세요~!','Yardım ediin!'],[46.5,'우와, 풍선이다!','Vay, balonlar!'],[59.5,'저기가 어디지?','Orası neresi?']];
function dizi(){var L=[],i;function k(n,x,z,s,y){L.push({n:n,x:x,z:z,s:s||1,y:y||0})}
 k('saray',-.55,10.2,1);for(i=0;i<7;i++){k('han',(i%2?1:-1)*r(1.5,4.2,i+1),1.5+i*1.55,1);k(i%3?'cam':'cicek',(i%2?-1:1)*r(1.1,3.6,i+20),2+i*1.5,r(.8,1.2,i))}for(i=0;i<8;i++)k('dag',(i%2?1:-1)*r(3.4,8,i+31),4+i*1.1,r(.9,1.4,i+3));
 k('gemi',-1.6,14.6,.9);k('gemi',2.1,16,.8);
 for(i=0;i<15;i++)k(i%3?'kar':'dag',(i%2?1:-1)*r(1.9,7.5,i+51),17.6+i*.82,r(.75,1.25,i+7));for(i=0;i<10;i++)k('cam',(i%2?-1:1)*r(.9,4.5,i+70),17.4+i*1.15,r(.8,1.2,i+2));k('yurt',1.3,27.5,1);k('yurt',-1.8,28.6,1);
 for(i=0;i<14;i++)k('kum',(i%2?1:-1)*r(1.2,7,i+80),30.6+i*.86,r(.8,1.6,i+5));k('deve',-1.15,33.4,1.05);k('deve',-1.95,33.9,1);k('deve',-2.75,34.4,.8);k('deve',1.3,37.4,1);k('deve',2.1,37.9,.75);k('yurt',2.5,40,1);
 k('gemi',1.4,44.8,.9);k('gemi',-2.3,45.6,.9);
 for(i=0;i<13;i++)k('peri',(i%2?1:-1)*r(1.2,6,i+101),47.6+i*.86,r(.75,1.3,i+8));
 [['b1',-1.1,50.5,1.7],['b2',1.5,52,2.1],['b3',-2.4,53.4,1.2],['b1',2.7,55,2.6],['b2',-1.5,57,2.5],['b3',.95,58.4,2.9]].forEach(function(q){k(q[0],q[1],q[2],1,q[3])});
 k('gemi',-2.1,65.2,.85);k('gemi',1.5,64.6,.75);k('kiz',2.05,67.4,.95);for(i=0;i<9;i++)k('evler',-9+i*2.25,71+(i%2)*.5,1.05);k('cami',-.75,70,1.12);k('kule',1.35,70.4,1);k('evler',3.6,70.2,.85);k('evler',-3.7,70,.85);for(i=0;i<9;i++){k('evler',-9.6+i*2.3,73+(i%2)*.4,1.15);k('evler',-8.8+i*2.3,75.4+(i%2)*.4,1.4)}for(i=0;i<8;i++)k('dag',-12+i*3.4,79+(i%2),r(1.1,1.5,i+60));for(i=0;i<16;i++)k(i%4===1?'cicek':'cam',(i%2?1:-1)*r(.5,6.5,i+160),69.45+(i%3)*.12,r(.42,.62,i+12));
 for(i=0;i<26;i++)k(i<4?'gri':'bulut',(i%2?1:-1)*r(1.3,5.5,i+130),2.5+i*2.55,r(.55,1.15,i+4),r(.7,3.9,i+9));
 return L.sort(function(a,b){return b.z-a.z})}
function hazirla(){if(R)return R;var o=resimler();R=Promise.all(Object.keys(o).map(function(n){return new Promise(function(ok){var g=new Image();g.onload=function(){var c=document.createElement('canvas'),h=Math.min(520,g.naturalHeight||g.height),w=h*(g.naturalWidth||g.width)/(g.naturalHeight||g.height);if(w>760){h*=760/w;w=760}c.width=Math.ceil(w);c.height=Math.ceil(h);c.getContext('2d').drawImage(g,0,0,c.width,c.height);ok([n,c,o[n][1]])};g.onerror=function(){ok(null)};g.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(o[n][0])})})).then(function(a){YK={};a.forEach(function(q){if(q)YK[q[0]]={c:q[1],h:q[2]}});return YK});return R}
function karis(a,b,t){var p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16);return'rgb('+[16,8,0].map(function(h){return Math.round((p>>h&255)*(1-t)+(q>>h&255)*t)}).join()+')'}
var G=[[0,'#38456f','#6b7299','#c9b0b4'],[2.6,'#4a78bf','#8cb4e4','#f2d6cc'],[6,'#3a7fd2','#8cc0ee','#ffe2c8'],[10,'#3f86d8','#9accf2','#ffe9c4'],[15,'#2f6fc4','#7db4ea','#ffd9b8']];
function gokR(t){var i=0;while(i<G.length-2&&t>G[i+1][0])i++;var a=G[i],b=G[i+1],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));return[1,2,3].map(function(q){return karis(a[q],b[q],u)})}
function basla(kutu,dil,surdur){dur();var cv=kutu.querySelector('canvas'),deo=kutu.querySelector('.ucd'),bal=kutu.querySelector('.ucb'),bar=kutu.querySelector('.ucy'),nk=bar.querySelector('i'),ad=bar.querySelector('b'),c=cv.getContext('2d'),L=dizi(),t0=0,sz=-1,yr=-1,gz={},W=0,H=0,D=1;
 hazirla();
 function boy(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,window.devicePixelRatio||1);if(W*H*D*D>2.6e6)D=Math.sqrt(2.6e6/(W*H));cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
 function ciz(t){if(cv.clientWidth!==W||cv.clientHeight!==H)boy();if(!W)return;
  var u=Math.min(1,t/SURE),e=u<.1?u*u*5:u>.86?1-Math.pow(1-u,2)/(.14*2)*.14/.14*1:0,z;
  // 빠르게 출발해 고르게 날다가 끝에서 느려짐
  z=(function(q){var a=.06,b=.2,v=1/(1-a/2-b/2);if(q<a)return v*q*q/2/a;if(q<1-b)return v*(q-a/2);var k=1-q;return 1-v*k*k/2/b})(u)*SON+(t>SURE?Math.sin((t-SURE)*.5)*.25:0);
  var son=Math.max(0,Math.min(1,(t-11.4)/2.4)),f=Math.max(H*.52,W*.5),hor=H*(.36+.02*Math.sin(t*1.3))+son*H*.05,cy=1.5+.22*Math.sin(t*1.05)+.1*Math.sin(t*2.3),cx=(.62*Math.sin(t*.8)+.2*Math.sin(t*1.9))*(1-son*.75),rol=(.075*Math.sin(t*.95+.6)+.03*Math.sin(t*2.1))*(1-son*.6);
  c.setTransform(D,0,0,D,0,0);var g=gokR(t),q=c.createLinearGradient(0,-H*.1,0,hor+H*.06);q.addColorStop(0,g[0]);q.addColorStop(.62,g[1]);q.addColorStop(1,g[2]);c.fillStyle=q;c.fillRect(0,0,W,H);
  c.translate(W/2,H*.45);c.rotate(rol);c.translate(-W/2,-H*.45);
  // 해
  var sx=W*.76-cx*14,sy=hor-H*.2,pr=c.createRadialGradient(sx,sy,8,sx,sy,W*.42);pr.addColorStop(0,'rgba(255,246,216,.9)');pr.addColorStop(1,'rgba(255,246,216,0)');c.globalAlpha=Math.min(1,.15+t/5);c.fillStyle=pr;c.beginPath();c.arc(sx,sy,W*.42,0,7);c.fill();c.fillStyle='#fff1c4';c.beginPath();c.arc(sx,sy,Math.min(34,W*.075),0,7);c.fill();c.globalAlpha=1;
  // 땅: 가까운 곳부터 멀리 차례로 덮음
  var n0=0;while(n0<YER.length-1&&YER[n0+1][0]<z+.8)n0++;
  function Yp(d){return hor+f*cy/d}
  function serit(a){// a = 세계 z에서 시작하는 곡선, 그 너머를 지평선까지 채움
   c.beginPath();c.moveTo(-W,hor);for(var x=-1.1;x<=1.11;x+=.11){var d=Math.max(.7,a-z);var wx=x*W*.95/f*d;d=Math.max(.7,a-z+Math.sin(wx*1.3+a)*.32+Math.sin(wx*3.1+a*2)*.12);c.lineTo(W/2+x*W*.95,Yp(d))}c.lineTo(2*W,hor);c.closePath()}
  c.fillStyle=YER[n0][1];c.fillRect(-W,hor,3*W,H*1.6);
  for(var i=n0;i<YER.length;i++){if(i>n0){if(YER[i][0]-z>34)break;serit(YER[i][0]);c.fillStyle=YER[i][1];c.fill();c.strokeStyle=(i===1||i===4||i===6)?'#fff':K;c.lineWidth=Math.min(5,Math.max(.8,7/Math.max(1,YER[i][0]-z)));c.globalAlpha=.75;c.stroke();c.globalAlpha=1;if(i===7){var kl=c.lineWidth;c.lineWidth=Math.max(2.4,34/Math.max(1,YER[i][0]-z));c.strokeStyle=K;c.stroke();c.lineWidth*=.68;c.strokeStyle='#f3e7cf';c.stroke();c.lineWidth=kl}}
   var a0=Math.max(YER[i][0]+.4,z+.5),b0=Math.min(YER[i+1]?YER[i+1][0]:99,z+22),dz=(i===1||i===4||i===6);c.fillStyle=dz?'rgba(255,255,255,.5)':YER[i][2];
   for(var k=Math.ceil(a0/.45);k*.45<b0;k++)for(var j=0;j<4;j++){var d=k*.45-z,wx=r(-1,1,k*7+j)*(1.2+d*.8),X=W/2+(wx-cx)*f/d,Yy=Yp(d);if(X<-W*.6||X>W*1.6||d<.55)continue;var w=(dz?.2:.42)*f/d,h=(dz?.012:.06)*f*cy/d/Math.max(.8,d*.55);c.beginPath();c.ellipse(X,Yy,w,Math.max(.6,h),0,0,7);c.fill()}}
  c.strokeStyle='rgba(27,23,54,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(-W,hor);c.lineTo(2*W,hor);c.stroke();
  // 지평선 안개
  q=c.createLinearGradient(0,hor-H*.05,0,hor+H*.07);q.addColorStop(0,'rgba(255,240,224,0)');q.addColorStop(.42,'rgba(255,240,224,.75)');q.addColorStop(1,'rgba(255,240,224,0)');c.fillStyle=q;c.fillRect(-W,hor-H*.05,3*W,H*.12);
  // 물건
  if(YK)for(i=0;i<L.length;i++){var o=L[i],d=o.z-z;if(d<.45||d>24)continue;var I=YK[o.n];if(!I)continue;var hh=I.h*o.s*f/d,ww=hh*I.c.width/I.c.height,X=W/2+(o.x-cx)*f/d,Y0=hor+f*(cy-o.y)/d;if(o.y&&o.n.charAt(0)==='b'&&o.n!=='bulut')Y0+=Math.sin(t*1.4+o.x*3)*4;if(X+ww/2<-W*.2||X-ww/2>W*1.2)continue;
   var al=Math.min(1,(24-d)/5)*Math.min(1,Math.max(0,(d-.75)/(o.n==='bulut'||o.n==='gri'?1.9:.75)));if(o.n==='gri'&&t>4)al*=Math.max(0,1-(t-4));c.globalAlpha=al*(o.n==='bulut'?.92:1);
   if(!o.y){c.fillStyle='rgba(27,23,54,.16)';c.beginPath();c.ellipse(X,Y0,ww*.47,Math.max(1,ww*.05),0,0,7);c.fill()}
   c.drawImage(I.c,X-ww/2,Y0-hh+(o.y?0:hh*.012),ww,hh)}
  c.globalAlpha=1;
  // 바람 줄: 앞쪽 한 점에서 퍼져 나옴
  var hiz=1-son*.85;c.strokeStyle='#fff';c.lineCap='round';for(i=0;i<16;i++){var p=(t*(.55+.25*r(0,1,i))+r(0,1,i+40))%1,A=r(0,6.283,i+Math.floor(t*(.55+.25*r(0,1,i))+r(0,1,i+40))*31),R0=(.16+p*p*.85)*Math.max(W,H*.7),R1=R0+(.04+p*.13)*H,bx=W/2,by=hor+H*.04;c.globalAlpha=Math.sin(Math.PI*p)*.6*hiz;c.lineWidth=1+p*3;c.beginPath();c.moveTo(bx+Math.cos(A)*R0,by+Math.sin(A)*R0);c.quadraticCurveTo(bx+Math.cos(A+.05)*(R0+R1)/2,by+Math.sin(A+.05)*(R0+R1)/2,bx+Math.cos(A)*R1,by+Math.sin(A)*R1);c.stroke()}c.globalAlpha=1;
  // 덩이: 둥실둥실, 가끔 한 바퀴
  var S=Math.min(330,W*.74,H*.36),dx=Math.sin(t*1.15)*W*.13+Math.sin(t*2.7)*W*.03,dy=H*(.6+son*.045)+Math.sin(t*1.9)*H*.028+Math.cos(t*.9)*H*.015,tk=(t+1.2)%4.6,don=tk<1?360*(tk<.5?2*tk*tk:1-2*(1-tk)*(1-tk)):0;if(son>.2)don=0;deo.style.transform='translate3d('+(W/2+dx-S/2).toFixed(1)+'px,'+(dy-S/2).toFixed(1)+'px,0) rotate('+(Math.sin(t*2.2)*15+don).toFixed(1)+'deg) scale('+(1+.035*Math.sin(t*5)).toFixed(3)+','+(1-.035*Math.sin(t*5)).toFixed(3)+')';deo.style.width=deo.style.height=S+'px';
  // 말풍선
  var m=-1;SOZ.forEach(function(q,i){if(z>=q[0]&&z<(SOZ[i+1]?SOZ[i+1][0]-.8:999)){if(gz[i]==null)gz[i]=t;if(i===SOZ.length-1||t<gz[i]+2)m=i}});if(m!==sz){sz=m;if(m<0)bal.classList.remove('on');else{bal.innerHTML='<b>'+SOZ[m][1]+'</b>'+(dil==='ko'?'':'<small>'+SOZ[m][2]+'</small>');bal.classList.add('on')}}
  var bw=bal.offsetWidth/2,bx2=Math.max(bw+10,Math.min(W-bw-10,W/2+dx+S*.1));bal.style.transform='translate3d('+(bx2-bw).toFixed(1)+'px,'+(dy-S*.21-bal.offsetHeight).toFixed(1)+'px,0)';bal.style.setProperty('--ok',(W/2+dx-bx2+bw)+'px');
  // 어디쯤인지
  var y2=0;while(y2<YER.length-1&&YER[y2+1][0]<z+5.5)y2++;if(y2!==yr){yr=y2;ad.textContent=YER[y2][dil==='ko'?4:3];ad.classList.remove('yeni');void ad.offsetWidth;ad.classList.add('yeni')}
  nk.style.left=(Math.min(1,z/SON)*100).toFixed(1)+'%'}
 kutu.ucus=ciz;function adim(s){if(!surdur()||!document.body.contains(cv)){raf=0;return}if(!t0)t0=s;if(!YK&&s-t0<2500)t0=s-0;ciz((s-t0)/1000);raf=requestAnimationFrame(adim)}raf=requestAnimationFrame(adim)}
function dur(){if(raf)cancelAnimationFrame(raf);raf=0}
return{resimler:resimler,basla:basla,dur:dur,hazirla:hazirla}})();
