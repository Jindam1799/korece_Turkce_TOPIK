/* © 2026 JINDAM LANGUAGE LAB (WONJU) · İstanbul sokak kedileri (직접 그림): 걷기 · 앉기 · 낮잠. 오른쪽을 봄, 발바닥이 y=0 */
(function(){
// 털: a 바탕, b 무늬(어두움), c 흰 부분, g 그림자, e 눈, e2 다른 쪽 눈(반 고양이), t 무늬 종류
var RENK=[
 {a:'#f2a65a',b:'#d47a2c',c:'#fff1dc',g:'#dd8b3c',e:'#7cb14e',t:'tekir'},
 {a:'#a3a9b5',b:'#6d7482',c:'#f2f4f7',g:'#868d9b',e:'#e8b83e',t:'tekir'},
 {a:'#47414a',b:'#2d2831',c:'#ffffff',g:'#332e38',e:'#f0c53f',t:'smokin'},
 {a:'#fdfaf4',b:'#e9a157',c:'#ffffff',g:'#ddd5ca',e:'#4aa8e0',e2:'#e6a92f',t:'van'},
 {a:'#fbf3e6',b:'#e59a4d',b2:'#4b4048',c:'#ffffff',g:'#dccfbd',e:'#6aa35a',t:'uc'}];
function lekeli(r){return r.t==='van'||r.t==='uc'}
function goz(x,y,r,e,w){return'<g transform="translate('+x+' '+y+')"><g class="kgoz"><ellipse rx="'+w+'" ry="6.6" fill="#2a2228"/><ellipse rx="'+(w-.9)+'" ry="5.7" fill="'+e+'"/><ellipse cx=".5" rx="2.5" ry="4.9" fill="#1d181c"/><circle cx="-1.4" cy="-2.3" r="1.7" fill="#fff"/><circle cx="1.6" cy="2.2" r=".8" fill="#fff" opacity=".8"/></g></g>'}
function kapali(x,y){return'<path d="M'+(x-5)+' '+y+'Q'+x+' '+(y+4.6)+' '+(x+5)+' '+y+'" fill="none" stroke="#2a2228" stroke-width="2" stroke-linecap="round"/>'}
// 머리: (0,0)=머리 가운데. 살짝 오른쪽을 봄
var BUR='<path d="M1 5.5H7.6Q8 8.5 4.3 9.8Q.6 8.5 1 5.5Z" fill="#e88a92"/>',AGZ='<path d="M4.3 9.8V12M4.3 12Q1 15.5 -2.5 13M4.3 12Q7.6 15.5 11 13" fill="none" stroke="#5a464a" stroke-width="1.5" stroke-linecap="round"/>';
function kafa(r,uyku){var L=lekeli(r);return'<g class="kkafa">'+
 '<g transform="translate(-13 -16)"><g class="kkl"><g transform="translate(13 16)">'+'<path d="M-22 -10C-25 -24 -24 -36 -20 -39C-14 -38 -7 -30 -3 -23Z" fill="'+(r.t==='uc'?r.b2:L?r.b:r.a)+'"/><path d="M-19 -15C-20.5 -24 -20 -31 -18 -33.5C-14 -31 -10 -26 -7.5 -21Z" fill="#f2a5a5"/>'+'</g></g></g><g transform="translate(17 -16)"><g class="kkr"><g transform="translate(-17 16)">'+'<path d="M8 -23C13 -31 20 -38 26 -39C29 -34 28 -21 24 -9Z" fill="'+(L?r.b:r.a)+'"/><path d="M12.5 -21C16 -27 20.5 -32 23.5 -33C25 -29 24.5 -21 22 -14Z" fill="#f2a5a5"/>'+'</g></g></g>'+
 '<path d="M1 -27C18 -27 29 -16 30 -1C31 13 20 22 3 22C-15 22 -27 13 -27 -1C-27 -16 -16 -27 1 -27Z" fill="'+r.a+'"/>'+
 (L?'<path d="M-25 -9C-22 -20 -12 -26.5 -1 -27C-1 -17 -8 -8 -25 -9Z" fill="'+(r.t==='uc'?r.b2:r.b)+'"/><path d="M5 -27C18 -26 27 -19 29.5 -7C19 -6 8 -14 5 -27Z" fill="'+r.b+'"/>':'')+
 (r.t==='tekir'?'<g fill="none" stroke="'+r.b+'" stroke-width="3" stroke-linecap="round"><path d="M-6 -24Q-5 -19 -6 -15M3 -25.5V-15.5M12 -24Q11 -19 12 -15"/><path d="M-26 -1Q-21 0 -18 -1M-25 7Q-20 6.5 -17 4.5M29.5 -1Q25 0 22.5 -1M28.5 7Q24.5 6.5 21.5 4.5"/></g>':'')+
 '<path d="M-26 5C-22 16 -12 22 3 22C18 22 27 16 30 5C25 13 16 17 3 17C-10 17 -20 13 -26 5Z" fill="'+r.g+'" opacity=".45"/>'+
 '<path d="M4 1C10 1 11 5 15 7C19 10 17 18 4.5 18.5C-8 18 -10 10 -6 7C-2 5 -2 1 4 1Z" fill="'+r.c+'"/>'+(r.t==='smokin'?'<path d="M4 -13C6.5 -7 7 -2 7.5 3H.5C1 -2 1.5 -7 4 -13Z" fill="'+r.c+'"/>':'')+
 (uyku?kapali(-8,-3)+kapali(16,-3)+BUR+AGZ:
 '<g class="kfn">'+goz(-8,-3.5,r,r.e,6.2)+goz(16,-3.5,r,r.e2||r.e,5.8)+BUR+AGZ+'</g>'+
 '<g class="kfg"><path d="M-14.5 -1Q-8 -10 -1.5 -1M10 -1Q16 -10 22 -1" fill="none" stroke="#2a2228" stroke-width="2.8" stroke-linecap="round"/>'+BUR+'<path d="M-3.5 11.5Q4.3 14 12 11.5Q12 21.5 4.3 21.5Q-3.5 21.5 -3.5 11.5Z" fill="#9c3c48" stroke="#5a464a" stroke-width="1.2"/><path d="M0 18.5Q4.3 15 8.6 18.5Q7 21 4.3 21Q1.6 21 0 18.5Z" fill="#f08a94"/></g>'+
 '<g class="kfk">'+goz(-8,-2,r,r.e,6.2)+goz(16,-2,r,r.e2||r.e,5.8)+'<path d="M-17 -13L1 -5V-14ZM24.5 -13L8 -5V-14Z" fill="'+(L?r.b:r.a)+'"/><path d="M-16.5 -10L0 -4M24 -10L9 -4" stroke="#2a2228" stroke-width="2.8" stroke-linecap="round"/>'+BUR+'<path d="M-4 13L.5 10.8H8L12.5 13Q12 21 4.3 21Q-3.5 21 -4 13Z" fill="#8f2f3c" stroke="#5a464a" stroke-width="1.2"/><path d="M-1.5 12.2L.4 16.5L2.4 11.5ZM6.4 11.5L8.4 16.5L10.2 12.2Z" fill="#fff"/></g>')+
 '<g stroke="'+(r.t==='smokin'?'#e9e4ea':'#8d7f80')+'" stroke-width=".9" stroke-linecap="round" opacity=".75"><path d="M-9 9L-29 5M-9 12L-29 13M18 9L37 5M18 12L37 13"/></g>'+
 '<ellipse cx="-15" cy="7" rx="4.5" ry="2.8" fill="#f4a0a0" opacity=".35"/><ellipse cx="22" cy="7" rx="4" ry="2.8" fill="#f4a0a0" opacity=".35"/></g>'}
function bacak(x,y,r,cl,koyu,corap){return'<g transform="translate('+x+' '+y+')"><g class="kbac '+cl+'"><path d="M-9 -6C-9 -19 10 -19 10 -6L10 -6C10 8 6.5 18 6 '+(-y-14)+'C6 '+(-y-10)+' 8.5 '+(-y-9)+' 9.5 '+(-y-6)+'Q10.5 '+(-y)+' 1 '+(-y)+'Q-7 '+(-y)+' -6.5 34C-7 22 -10 8 -9 -6Z" fill="'+(koyu?r.g:r.a)+'"/>'+(corap?'<path d="M-6.7 '+(-y-13)+'C-6.5 '+(-y-6)+' -7 '+(-y)+' 1 '+(-y)+'Q10.5 '+(-y)+' 9.5 '+(-y-6)+'C8.5 '+(-y-9)+' 6 '+(-y-10)+' 6 '+(-y-13)+'Z" fill="'+r.c+'"'+(koyu?' opacity=".8"':'')+'/><path d="M2 '+(-y-4)+'V'+(-y-1)+'M6 '+(-y-4)+'V'+(-y-1.5)+'" stroke="#c9b9ae" stroke-width="1" stroke-linecap="round"/>':'')+'</g></g>'}
function desen(r,sit){if(r.t==='tekir')return sit?'<g fill="none" stroke="'+r.b+'" stroke-width="4.2" stroke-linecap="round" opacity=".9"><path d="M-33 -30Q-24 -31 -18 -26M-30 -43Q-21 -43 -15 -38M-34 -17Q-26 -19 -20 -15"/></g>':'<g fill="none" stroke="'+r.b+'" stroke-width="4.6" stroke-linecap="round" opacity=".9"><path d="M-36 -82Q-33 -70 -36 -60M-22 -84Q-18 -70 -21 -58M-7 -83Q-3 -71 -6 -60M8 -82Q11 -73 9 -64"/></g>';
 if(r.t==='uc')return sit?'<path d="M-40 -6C-44 -26 -34 -48 -22 -60C-12 -48 -14 -22 -26 -8Z" fill="'+r.b+'"/><path d="M12 -70C26 -62 34 -42 33 -26C22 -30 12 -48 12 -70Z" fill="'+r.b2+'"/>':'<path d="M-54 -62C-50 -84 -28 -88 -14 -85C-14 -66 -30 -52 -52 -52Z" fill="'+r.b2+'"/><path d="M4 -83C18 -86 34 -84 40 -80C36 -64 14 -60 4 -83Z" fill="'+r.b+'"/>';
 if(r.t==='van')return sit?'':'<path d="M-54 -60C-52 -78 -42 -83 -32 -84C-32 -70 -40 -58 -53 -54Z" fill="'+r.b+'"/>';return''}
function kuyruk(r){return lekeli(r)?r.b:r.a}
function halka(r,d){return r.t==='tekir'?'<path d="'+d+'" fill="none" stroke="'+r.b+'" stroke-width="10" stroke-dasharray="5 9" opacity=".85"/>':''}
function cizY(r,id){var T='M-46 -66C-66 -66 -78 -84 -72 -104C-69 -113 -76 -119 -82 -116',G='M-52 -62C-52 -84 -28 -88 -4 -85C20 -83 40 -88 51 -76C60 -62 52 -40 36 -36C14 -31 -12 -31 -32 -35C-48 -38 -53 -48 -52 -62Z';
 return'<g class="kp kyuru">'+bacak(-27,-46,r,'b0',1,1)+bacak(28,-46,r,'b1',1,1)+'<g class="kkuy"><path d="'+T+'" fill="none" stroke="'+r.g+'" stroke-width="13" stroke-linecap="round"/><path d="'+T+'" fill="none" stroke="'+kuyruk(r)+'" stroke-width="10.5" stroke-linecap="round"/>'+halka(r,T)+'</g>'+
 '<clipPath id="kg'+id+'"><path d="'+G+'"/></clipPath><path d="'+G+'" fill="'+r.a+'"/><g clip-path="url(#kg'+id+')">'+desen(r,0)+'<path d="M-52 -46C-30 -34 20 -34 56 -50V-26H-54Z" fill="'+r.g+'" opacity=".55"/><path d="M34 -36C30 -56 42 -72 62 -76V-30Z" fill="'+r.c+'"/></g>'+
 bacak(-38,-46,r,'b2',0,1)+bacak(39,-46,r,'b3',0,1)+'<g transform="translate(56 -92)"><g class="kbas">'+kafa(r)+'</g></g></g>'}
function cizO(r,id){var T='M-26 -7C-46 -6 -56 -16 -52 -30C-49 -40 -40 -40 -38 -33',G='M-28 -1C-46 -4 -44 -36 -27 -58C-18 -72 18 -74 25 -60C36 -38 38 -10 30 -1Z';
 return'<g class="kp kotur"><g class="kkuy2"><path d="'+T+'" fill="none" stroke="'+r.g+'" stroke-width="12.5" stroke-linecap="round"/><path d="'+T+'" fill="none" stroke="'+kuyruk(r)+'" stroke-width="10" stroke-linecap="round"/>'+halka(r,T)+'</g>'+
 '<clipPath id="ko'+id+'"><path d="'+G+'"/></clipPath><path d="'+G+'" fill="'+r.a+'"/><g clip-path="url(#ko'+id+')">'+desen(r,1)+'<path d="M-46 0C-40 -26 -16 -28 -8 0Z" fill="'+r.g+'" opacity=".5"/><path d="M-4 -70C-8 -46 0 -34 10 -32C24 -34 30 -48 27 -66Z" fill="'+r.c+'"/></g>'+
 '<path d="M-36 -2C-38 -22 -20 -30 -10 -18" fill="none" stroke="'+r.g+'" stroke-width="2.6" stroke-linecap="round"/><path d="M-37 0C-38 -8 -26 -11 -17 -7Q-12 -4 -13 0Z" fill="'+r.c+'"/>'+
 '<path d="M0 -40C-3 -24 -3 -12 -4 -5Q-4 0 3 0H8Q12 0 11 -5V-36Z" fill="'+r.a+'"/><path d="M12 -38C12 -24 12 -12 12 -5Q12 0 18 0H23Q28 -1 26 -6C24 -14 25 -26 24 -38Z" fill="'+r.a+'"/><path d="M11.6 -34V-3" stroke="'+r.g+'" stroke-width="2" stroke-linecap="round"/><path d="M-3.6 -11C-4 -4 -5 0 3 0H8Q12 0 11 -5V-11ZM12 -11V-5Q12 0 18 0H23Q28 -1 26 -6L25 -11Z" fill="'+r.c+'"/><path d="M1.5 -4V-1M5.5 -4V-1M17.5 -4V-1M21.5 -4V-1" stroke="#c9b9ae" stroke-width="1" stroke-linecap="round"/>'+
 '<g transform="translate(6 -84)"><g class="kbas">'+kafa(r)+'</g></g></g>'}
function cizU(r,id){var G='M-52 -14C-54 -40 -30 -52 -2 -51C30 -50 52 -36 52 -14C52 -4 46 0 34 0H-36C-47 0 -51 -5 -52 -14Z',T='M-44 -10C-30 2 10 3 34 -5';
 return'<g class="kp kuyu"><clipPath id="ku'+id+'"><path d="'+G+'"/></clipPath><g class="knef"><path d="'+G+'" fill="'+r.a+'"/><g clip-path="url(#ku'+id+')"><g transform="translate(-4 33)">'+desen(r,0)+'</g><path d="M-54 -14C-30 0 30 0 54 -14V2H-54Z" fill="'+r.g+'" opacity=".5"/></g></g>'+
 '<path d="M8 -4C10 -14 44 -16 50 -6Q50 0 42 0H14Q7 0 8 -4Z" fill="'+r.c+'"/><g transform="translate(34 -25) rotate(7) scale(.96)">'+kafa(r,1)+'</g>'+
 '<path d="'+T+'" fill="none" stroke="'+r.g+'" stroke-width="13" stroke-linecap="round"/><path d="'+T+'" fill="none" stroke="'+kuyruk(r)+'" stroke-width="10.5" stroke-linecap="round"/>'+halka(r,T)+'</g>'}
// 등을 대고 뒹굴기: 배와 발바닥이 위로
function cizR(r,id){var G='M-46 -4C-58 -20 -42 -41 -10 -42C24 -43 48 -34 49 -17C50 -4 42 0 28 0H-32C-40 0 -44 0 -46 -4Z',T='M-42 -10C-62 -2 -76 -12 -72 -28';
 function pati(x,y,i){return'<g transform="translate('+x+' '+y+')"><g class="kpt p'+i+'"><path d="M0 4V-17" stroke="'+r.g+'" stroke-width="13.5" stroke-linecap="round"/><path d="M0 4V-17" stroke="'+r.a+'" stroke-width="11" stroke-linecap="round"/><circle cy="-20" r="7" fill="'+r.c+'"/><ellipse cy="-18.5" rx="3" ry="2.4" fill="#f0a0a4"/><circle cx="-3.6" cy="-22.5" r="1.3" fill="#f0a0a4"/><circle cy="-24" r="1.3" fill="#f0a0a4"/><circle cx="3.6" cy="-22.5" r="1.3" fill="#f0a0a4"/></g></g>'}
 return'<g class="kp kyuvar"><g class="kkuy3"><path d="'+T+'" fill="none" stroke="'+r.g+'" stroke-width="13" stroke-linecap="round"/><path d="'+T+'" fill="none" stroke="'+kuyruk(r)+'" stroke-width="10.5" stroke-linecap="round"/>'+halka(r,T)+'</g>'+pati(-20,-34,0)+pati(26,-34,1)+
 '<clipPath id="kr'+id+'"><path d="'+G+'"/></clipPath><path d="'+G+'" fill="'+r.a+'"/><g clip-path="url(#kr'+id+')"><g transform="translate(-4 -84) scale(1 -1) translate(0 -42)">'+desen(r,0)+'</g><ellipse cx="4" cy="-34" rx="38" ry="15" fill="'+r.c+'"/><path d="M-50 -8C-20 2 20 2 52 -8V2H-52Z" fill="'+r.g+'" opacity=".5"/></g>'+pati(-34,-28,2)+pati(12,-34,3)+
 '<g transform="translate(58 -24) rotate(148) scale(1 1)"><g class="kbas">'+kafa(r)+'</g></g></g>'}
// 위협: 등을 활처럼 세우고 꼬리와 털을 부풀림
function cizK(r,id){var G='M-46 -48C-54 -86 -34 -116 0 -118C32 -116 54 -96 55 -72C56 -52 46 -42 34 -44C20 -62 -12 -64 -28 -44C-36 -38 -44 -40 -46 -48Z',T='M-40 -66C-60 -78 -62 -106 -52 -132';
 return'<g class="kp kkambur">'+bacak(-29,-46,r,'c0',1,1)+bacak(31,-46,r,'c1',1,1)+'<path d="'+T+'" fill="none" stroke="'+r.g+'" stroke-width="25" stroke-linecap="round" stroke-dasharray="1 5"/><path d="'+T+'" fill="none" stroke="'+kuyruk(r)+'" stroke-width="19" stroke-linecap="round"/>'+(r.t==='tekir'?'<path d="'+T+'" fill="none" stroke="'+r.b+'" stroke-width="19" stroke-dasharray="6 10" opacity=".8"/>':'')+
 '<path d="M-40 -92l-9 -9l14 0l-4 -12l14 6l0 -13l12 9l5 -13l9 11l8 -11l5 13l12 -8l0 13l12 -3l-5 11Z" fill="'+(lekeli(r)?r.b:r.a)+'"/><clipPath id="kk'+id+'"><path d="'+G+'"/></clipPath><path d="'+G+'" fill="'+r.a+'"/><g clip-path="url(#kk'+id+')"><g transform="translate(0 -30)">'+desen(r,0)+'</g><path d="M38 -44C32 -62 46 -78 62 -80V-36Z" fill="'+r.c+'"/></g>'+
 bacak(-40,-46,r,'c2',0,1)+bacak(42,-46,r,'c3',0,1)+'<g transform="translate(62 -74)"><g class="kbas">'+kafa(r)+'</g></g></g>'}
var no=0;
window.KEDI={RENK:RENK,ciz:function(i,poz){var r=RENK[i%RENK.length],id=++no;return(!poz||poz==='yuru'?cizY(r,id):'')+(!poz||poz==='otur'?cizO(r,id):'')+(!poz||poz==='uyu'?cizU(r,id):'')+(!poz||poz==='yuvar'?cizR(r,id):'')+(!poz||poz==='kambur'?cizK(r,id):'')}};
})();
