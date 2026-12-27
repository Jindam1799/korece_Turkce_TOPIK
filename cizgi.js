/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 먹선 그림체: 캐릭터 둘레에 굵은 먹선, 면마다 가는 선 (배경 manzara.js와 같은 색) */
(function(){
var INK='#1b1736',bel={},say=0;
// 뒤에 까는 먹선: 같은 그림을 전부 먹색으로, 테두리만큼 굵게
function alt(v,o,ince){return v.replace(/<(path|rect|circle|ellipse|line|polygon|g)\b([^>]*?)(\/?)>/g,function(t,n,a,son){
 if(n==='g')return'<g'+a.replace(/ (fill|stroke|stroke-width|filter)="[^"]*"/g,'')+son+'>';
 var op=/ (?:fill-)?opacity="([\d.]+)"/.exec(a);if(op&&+op[1]<.9)return'<'+n+' d=""'+son+'>'.replace(' d=""','');
 var bos=/ fill="none"/.test(a),st=/ stroke="(?!none)/.test(a),w=/ stroke-width="([\d.]+)"/.exec(a);if(bos&&(!st||ince&&(w?+w[1]:1)<ince))return'';
 a=a.replace(/ (fill|stroke|stroke-width|stroke-dasharray|filter)="[^"]*"/g,'');
 return'<'+n+a+' fill="'+(bos?'none':INK)+'" stroke="'+INK+'" stroke-width="'+((st?(w?+w[1]:1):0)+o*2).toFixed(2)+'" stroke-linejoin="round" stroke-linecap="round"'+son+'>'}).replace(/ id="[^"]*"/g,'')}
// 앞 그림: 색칠한 면에 가는 선
function ust(v,o){return v.replace(/<(path|rect|circle|ellipse|polygon)\b([^>]*?)(\/?)>/g,function(t,n,a,son){if(/ (stroke|opacity|fill-opacity)="/.test(a)||/ fill="(none|url)/.test(a))return t;return'<'+n+a+' stroke="'+INK+'" stroke-opacity=".5" stroke-width="'+o+'" stroke-linejoin="round"'+son+'>'})}
function bitki(v){var i=v.indexOf('<g class="plant-art">');if(i<0)return v;if(bel[v])return bel[v];
 // plant-art 묶음의 끝 찾기
 var re=/<g\b|<\/g>/g,d=0,m,son=-1;re.lastIndex=i;while(m=re.exec(v)){d+=m[0]==='</g>'?-1:1;if(!d){son=m.index;break}}if(son<0)return v;
 var ic=v.slice(i+21,son),k=/scale\(([\d.]+)\)/.exec(v.slice(0,i)),o=1.9/(k?+k[1]:1),y=v.slice(0,i+21)+'<g class="murek">'+alt(ic,o)+'</g>'+ust(ic,(o*.42).toFixed(2))+v.slice(son);
 if(++say>60){bel={};say=0}return bel[v]=y}
window.CIZGI={bitki:bitki,sar:function(v,o){return'<g class="murek">'+alt(v,o,3)+'</g>'+v}};
if(window.KEDI){var ked=KEDI.ciz;KEDI.ciz=function(i,p){return CIZGI.sar(ked(i,p),3.4)}}
if(window.DSC){var per=DSC.person;DSC.person=function(){var v=per.apply(DSC,arguments),i=v.indexOf('>')+1,j=v.lastIndexOf('</g>');return i&&j>i?v.slice(0,i)+CIZGI.sar(v.slice(i,j),1.7)+v.slice(j):v};
 var kor=DSC.koreaSVG;DSC.koreaSVG=function(w,ek){var v=MANZARA.murekkep(kor.call(DSC,w,'')),j=v.lastIndexOf('</svg>');return v.slice(0,j)+(ek||'')+v.slice(j)}}
})();
