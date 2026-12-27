/* 덩이 · sahne çizimleri (intro + hikâye). © 2026 JINDAM LANGUAGE LAB (WONJU)
   Tüm sahneler 1000×700 genişlikte çizilir; önemli kısımlar ortadaki x 300–700 aralığındadır
   (dikey telefonda sadece orta kısım görünür, yatay ekranda kenarlar da dolar). */
(function(){
const R=(a,b,s)=>{const x=Math.sin(s*12.9898)*43758.5453;return a+(x-Math.floor(x))*(b-a)};

/* İznik çini şeridi (desen) */
function tileDefs(id){return `<pattern id="${id}" width="40" height="22" patternUnits="userSpaceOnUse">
 <rect width="40" height="22" fill="#f8f3e6"/>
 <path d="M10 3l7 8-7 8-7-8z" fill="#1f4f8f"/><circle cx="10" cy="11" r="2.6" fill="#f8f3e6"/><circle cx="10" cy="11" r="1.2" fill="#d1453b"/>
 <path d="M30 18V12" stroke="#2a9d8f" stroke-width="1.6"/><path d="M30 15q-5-1-6-5q4 1 6 4zM30 15q5-1 6-5q-4 1-6 4z" fill="#2a9d8f"/>
 <path d="M26.5 9q-.6-5 1.6-6l1.9 2.2 1.9-2.2q2.2 1 1.6 6q-1.7 2-3.5 2t-3.5-2z" fill="#d1453b"/>
 <path d="M0 0h40M0 22h40" stroke="#1f4f8f" stroke-width="1.4"/></pattern>`}

function minaret(x,top,base,w){return `<rect x="${x-w/2}" y="${top}" width="${w}" height="${base-top}"/><path d="M${x-w/2-1.5} ${top+1}L${x} ${top-30}L${x+w/2+1.5} ${top+1}Z"/><rect x="${x-.8}" y="${top-40}" width="1.6" height="11"/><rect x="${x-w/2-3}" y="${top+22}" width="${w+6}" height="4" rx="1"/><rect x="${x-w/2-3}" y="${top+56}" width="${w+6}" height="4" rx="1"/>`}
function dome(cx,cy,rx,ry,fin){return `<path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}Z"/>`+(fin?`<rect x="${cx-1}" y="${cy-ry-12}" width="2" height="13"/><circle cx="${cx}" cy="${cy-ry-13}" r="2.4"/>`:'')}
function gulls(y0,n,col){let g='';for(let i=0;i<n;i++){const x=R(330,680,i+3),y=y0+R(-30,40,i+9),s=R(.7,1.25,i+1);
 g+=`<g class="gull" style="animation-delay:${(-i*1.7).toFixed(1)}s;animation-duration:${(9+i*2.3).toFixed(1)}s"><g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><path class="gw" d="M-12 0Q-6 -7 0 0Q6 -7 12 0" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/></g></g>`}return g}
// 가로등: 받침이 타일 띠 아래 돌바닥(y 652)을 딛고 섬 + 바닥 그림자
function lamp(x,lit){const d='#343a55',a='#4c5475',p='#6d769b';return `<g transform="translate(${x} 0)"><ellipse cx="5" cy="652" rx="22" ry="3.600" fill="#1b1736" opacity=".28"/>${lit?'<circle cy="551" r="26" fill="#ffd98a" opacity=".2"/><circle cy="551" r="16" fill="#ffe7a8" opacity=".3"/>':''}<path d="M-12.500 652V647.500H12.500V652Z" fill="${d}"/><path d="M-10 647.500V644H10V647.500Z" fill="${a}"/><path d="M-7.500 644C-7.500 634 -4 632 -3.600 624H3.600C4 632 7.500 634 7.500 644Z" fill="${d}"/><path d="M-4.600 624V621H4.600V624Z" fill="${a}"/><path d="M-2.400 621V574H2.400V621Z" fill="${d}"/><path d="M-1 619V576" stroke="${p}" stroke-width="1"/><path d="M-3.400 597V594H3.400V597Z" fill="${a}"/><path d="M-9 577Q-9 573 -5 573H5Q9 573 9 577" stroke="${d}" stroke-width="1.800" fill="none"/><path d="M-3.600 574L-5 566H5L3.600 574Z" fill="${a}"/><path d="M-5.500 566L-8.500 544H8.500L5.500 566Z" fill="${lit?'#ffdf94':'#f1ead4'}"/>${lit?'<path d="M0 563C-3.400 560 -3 555 0 550C3 555 3.400 560 0 563Z" fill="#fffbe8" stroke="none"/>':'<path d="M-5.800 548L-4 562" stroke="#fff" stroke-width="1.300"/>'}<path d="M-2.600 566L-3.600 544M2.600 566L3.600 544" stroke="${d}" stroke-width=".9"/><path d="M-10.500 544V541.500H10.500V544Z" fill="${d}"/><path d="M-9 541.500Q-7 533 0 531Q7 533 9 541.500Z" fill="${a}"/><path d="M-1.300 531V526.500H1.300V531Z" fill="${d}"/><circle cy="525" r="2" fill="#e7b54a"/></g>`}
function tulipPot(x){return `<g transform="translate(${x} 0)"><ellipse cx="4" cy="646.500" rx="19" ry="3.200" fill="#1b1736" opacity=".26"/><path d="M-16 628l3 18h26l3-18z" fill="#1f4f8f"/><path d="M-16 628h32" stroke="#f8f3e6" stroke-width="2"/>
 ${[-9,0,9].map((d,i)=>`<path d="M${d} 628V${606-i%2*6}" stroke="#3f7d3a" stroke-width="2"/><path d="M${d-4} ${600-i%2*6}q0-9 4-10l0 0q4 1 4 10q-2 3-4 3t-4-3z" fill="${['#d1453b','#e7708f','#d1453b'][i]}"/>`).join('')}</g>`}


/* İstanbul'un gerçek gün doğumu/batımı (NOAA yaklaşık formülü, UTC+3) */
function istSun(d){d=d||new Date();const loc=new Date(d.getTime()+180*60000),y=loc.getUTCFullYear(),N=Math.round((Date.UTC(y,loc.getUTCMonth(),loc.getUTCDate())-Date.UTC(y,0,0))/864e5);
 const g=2*Math.PI/365*(N-1),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),
 dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),
 lat=41.01*Math.PI/180,lng=28.98,ha=Math.acos(Math.cos(90.833*Math.PI/180)/(Math.cos(lat)*Math.cos(dec))-Math.tan(lat)*Math.tan(dec))*180/Math.PI;
 return{rise:720-4*(lng+ha)-eq+180,set:720-4*(lng-ha)-eq+180,now:SAAT!==null?SAAT:loc.getUTCHours()*60+loc.getUTCMinutes()+loc.getUTCSeconds()/60}}
// 시험: ?saat=17:20 (이스탄불 시각)
var SAAT=(function(){try{var q=/^(\d+):(\d+)$/.exec(new URLSearchParams(location.search).get('saat')||'');return q?+q[1]*60+ +q[2]:null}catch(e){return null}})();
function istMode(d){try{const q=new URLSearchParams(location.search).get('tod');if(q)return q==='night'?'dusk':q}catch(e){}
 const t=istSun(d),n=t.now;if(n>=t.rise-30&&n<t.rise+30)return'sunset';if(n>=t.set-45&&n<t.set+35)return'sunset';if(n>=t.rise+30&&n<t.set-45)return'day';return'dusk'}
function istFloor(m){m=m==='auto'?istMode():m;return m==='dusk'||m==='night'?'#80596a':m==='sunset'?'#c98d6a':'#e0ac78'}

/* dar ekranlarda Galata ve bayrak da görünsün: en az minW genişlik, gerekirse yukarıya gökyüzü ekle */
const istRO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>es.forEach(e=>istFit(e.target))):null,istObs=new WeakSet();
function istFit(root,minW){(root||document).querySelectorAll('svg.istsvg').forEach(sv=>{const par=sv.parentElement;if(istRO&&!istObs.has(par)){istObs.add(par);istRO.observe(par)}const b=par.getBoundingClientRect();if(!b.width||!b.height)return;
 const a=b.width/b.height,mw=minW||(par.dataset.enaz&&+sv.dataset.enaz)||+par.dataset.enaz||450;let w=Math.min(1000,700*a),h=700;if(w<mw){w=mw;h=w/a}sv.setAttribute('viewBox',`${(500-w/2).toFixed(1)} ${(700-h).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`)})}
try{addEventListener('resize',()=>istFit())}catch(e){}
/* İstanbul panoraması · mode: 'dusk' (intro) | 'day' (hikâye) */
function istSVG(mode,extra,vb,lobi){
 if(mode==='auto')mode=istMode();
 const dusk=mode==='dusk'||mode==='night',sun=mode==='sunset';if(dusk)mode='dusk';
 const sil=dusk?'#3a2b4c':sun?'#7a5f86':'#8f7d9e',far=dusk?'#5f4f7a':sun?'#b38fa8':'#b7bdd0',farH=dusk?'#4d4066':sun?'#9c7d9c':'#a3aac2';
 let stars='';if(dusk)for(let i=0;i<80;i++)stars+=`<circle cx="${R(0,1000,i).toFixed(0)}" cy="${R(-500,330,i+50).toFixed(0)}" r="${R(.6,1.7,i+90).toFixed(1)}" fill="#fff" opacity="${R(.35,.9,i+7).toFixed(2)}" class="${i%5?'':'tw'}"/>`;
 const HC=['#e9b8a6','#f1d39c','#a8c6d9','#c5d8ad','#e7c3d2','#f4e3c3','#d9a98f','#b9c9e3'];let houses='',win='';for(let i=0;i<44;i++){const x=i*23-6,h=12+R(0,22,i+20),w=20;houses+=dusk?`<rect x="${x}" y="${520-h}" width="${w}" height="${h}"/><path d="M${x-2} ${520-h}l${w/2+2} -7l${w/2+2} 7z"/>`:`<rect x="${x}" y="${520-h}" width="${w}" height="${h}" fill="${HC[Math.floor(R(0,8,i+77))%8]}"/><path d="M${x-2} ${520-h}l${w/2+2} -7l${w/2+2} 7z" fill="#b9705c"/><g fill="#8d7f99" opacity=".55"><rect x="${x+4}" y="${520-h+5}" width="3" height="4"/><rect x="${x+13}" y="${520-h+5}" width="3" height="4"/></g>`;
  if(dusk&&R(0,1,i+30)>.35)win+=`<rect x="${x+5}" y="${520-h+6}" width="3" height="4" fill="#ffd27a" opacity=".85"/>`+(R(0,1,i+40)>.5?`<rect x="${x+12}" y="${520-h+6}" width="3" height="4" fill="#ffd27a" opacity=".7"/>`:'')}
 let farh='';for(let i=0;i<40;i++){const x=i*26,h=6+R(0,12,i+60);farh+=`<rect x="${x}" y="${478-h-R(0,14,i+3)}" width="18" height="${h+30}"/>`}
 const scx=sun?580:500,streaks=(dusk||sun)?`<g stroke="${sun?'#ffd9a0':'#ffcf87'}" stroke-linecap="round" opacity="${sun?.85:.75}">${[0,1,2,3,4,5,6].map(i=>`<path d="M${scx-60+i*7-i*i*2} ${532+i*11}h${120-i*9+i*i*2}" stroke-width="${3-i*.25}"/>`).join('')}</g>`:'';
 const waves=`<g stroke="${dusk?'#8fb5d8':'#e7f4f7'}" stroke-width="2" stroke-linecap="round" opacity=".6"><path d="M60 545h60M220 560h40M700 548h80M820 590h60M120 600h70M640 600h40M380 590h30"/></g>`;
 return `<svg class="istsvg" viewBox="${vb||'0 0 1000 700'}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="isky${mode}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="700">${dusk?'<stop offset="0" stop-color="#16244a"/><stop offset=".35" stop-color="#2f4a86"/><stop offset=".58" stop-color="#9a6f9e"/><stop offset=".7" stop-color="#e99a74"/><stop offset=".76" stop-color="#f8cf8e"/>':sun?'<stop offset="0" stop-color="#4f6fa6"/><stop offset=".32" stop-color="#9b86b4"/><stop offset=".55" stop-color="#ec9b86"/><stop offset=".7" stop-color="#f8bd7c"/><stop offset=".76" stop-color="#fde0a6"/>':'<stop offset="0" stop-color="#6fb4e0"/><stop offset=".55" stop-color="#bfe2f2"/><stop offset=".76" stop-color="#fbeed6"/>'}</linearGradient>
 <linearGradient id="isea${mode}" x1="0" y1="0" x2="0" y2="1">${dusk?'<stop offset="0" stop-color="#3b5d8a"/><stop offset="1" stop-color="#1d355a"/>':sun?'<stop offset="0" stop-color="#7f8fb4"/><stop offset="1" stop-color="#3e5e8c"/>':'<stop offset="0" stop-color="#5fb0cf"/><stop offset="1" stop-color="#2f7fa8"/>'}</linearGradient>
 <radialGradient id="iglow${mode}"><stop offset="0" stop-color="${dusk?'#ffd590':sun?'#ffd08a':'#fff6d8'}" stop-opacity=".95"/><stop offset="1" stop-color="${dusk?'#ffb070':sun?'#ff9a6a':'#fff6d8'}" stop-opacity="0"/></radialGradient>
 ${tileDefs('itile'+mode)}
</defs>
<rect x="-200" y="-1300" width="1400" height="2000" fill="url(#isky${mode})"/>
${stars}
${dusk?'<mask id="imoon"><rect width="1000" height="700" fill="#fff"/><circle cx="675" cy="325" r="13" fill="#000"/></mask><circle cx="668" cy="330" r="15" fill="#fff3cf" mask="url(#imoon)"/>':sun?'<circle cx="580" cy="448" r="95" fill="url(#iglowsunset)"/><circle cx="580" cy="448" r="34" fill="#ffcf7a"/><circle cx="580" cy="448" r="26" fill="#ffe2a4"/><g fill="#ffd2c2" opacity=".85" class="cloud"><ellipse cx="360" cy="330" rx="46" ry="12"/><ellipse cx="385" cy="320" rx="26" ry="14"/></g><g fill="#f7b9a8" opacity=".75" class="cloud c2"><ellipse cx="760" cy="300" rx="50" ry="11"/><ellipse cx="780" cy="291" rx="24" ry="12"/></g>':'<circle cx="640" cy="360" r="70" fill="url(#iglowday)"/><circle cx="640" cy="360" r="30" fill="#fff4d2"/><g fill="#fff" opacity=".85" class="cloud"><ellipse cx="360" cy="330" rx="46" ry="12"/><ellipse cx="385" cy="320" rx="26" ry="14"/></g><g fill="#fff" opacity=".7" class="cloud c2"><ellipse cx="760" cy="300" rx="50" ry="11"/><ellipse cx="780" cy="291" rx="24" ry="12"/></g>'}
<ellipse cx="500" cy="500" rx="300" ry="110" fill="url(#iglow${mode})" opacity="${dusk?.9:sun?.7:.5}"/>
<g fill="${far}">${farh}<path d="M0 480Q150 455 300 470T600 462T1000 470V520H0Z"/></g>
<g fill="none" stroke="${farH}" stroke-width="3"><path d="M722 520V418M900 520V418"/><path d="M660 476Q722 418 811 470Q900 418 1010 474" stroke-width="1.8"/><path d="M640 480H1010" stroke-width="5"/>${dusk?'':'<g stroke-width="1" opacity=".7">'+[680,700,744,766,788,834,856,878,922,944].map(x=>`<path d="M${x} 479V${x<722?448+(722-x)*.4:x<811?440+Math.abs(x-766)*.6:x<900?440+Math.abs(x-856)*.6:448+(x-900)*.4}"/>`).join('')+'</g>'}</g>${dusk?`<g stroke-linecap="round"><path d="M660 476Q722 418 811 470Q900 418 1010 474" fill="none" stroke="#9db8ff" stroke-width="2" opacity=".75"/><path d="M640 480H1010" stroke="#c79bff" stroke-width="2" opacity=".55"/>${[670,700,730,760,790,820,850,880,910,940,970].map(x=>`<circle cx="${x}" cy="480" r="1.6" fill="#ffe2a0"/>`).join('')}</g>`:''}
<g opacity="${dusk?.85:1}"><path d="M672 500V436" stroke="#e9e9e9" stroke-width="2.4"/><circle cx="672" cy="435" r="2.2" fill="#e7b54a"/><g transform="translate(673 438) scale(0.9)"><path d="M0 0Q12 -5 24 0T48 0V30Q36 25 24 30T0 30Z" fill="${dusk?'#c8202c':'#e30a17'}"/><circle cx="17" cy="15" r="8" fill="#fff"/><circle cx="19.5" cy="15" r="6.4" fill="${dusk?'#c8202c':'#e30a17'}"/><path d="M28 15l-5.5 1.8 3.4-4.7v5.8l-3.4-4.7z" fill="#fff"/></g>${dusk?'<path d="M662 500L673 438h50l12 62Z" fill="#ffe7b0" opacity=".1"/>':''}</g><g fill="${sil}" opacity="${dusk?.78:.9}">${houses}</g>${win}
<g fill="${sil}">
 <rect x="185" y="476" width="92" height="44"/>${dome(231,478,36,30,1)}${dome(196,486,12,9)}${dome(266,486,12,9)}
 ${minaret(176,412,520,6)}${minaret(286,412,520,6)}
 <rect x="408" y="468" width="184" height="52"/><rect x="434" y="450" width="132" height="24"/>
 ${dome(500,456,64,54,1)}${dome(446,472,32,24)}${dome(554,472,32,24)}${dome(420,488,17,13,1)}${dome(580,488,17,13,1)}${dome(400,500,11,8)}${dome(600,500,11,8)}
 ${minaret(378,330,520,9)}${minaret(622,330,520,9)}${minaret(404,362,520,8)}${minaret(596,362,520,8)}${minaret(350,392,520,7)}${minaret(650,392,520,7)}
 <g transform="translate(318 0)">${dusk?`<path d="M-20 520L-17 420H17L20 520Z" fill="#6a5576"/><path d="M4 520L5 420H17L20 520Z" fill="#574565"/><path d="M-17 520L-14 430H14L17 520Z" fill="#ffcf87" opacity=".12"/><g fill="#ffd27a">${[440,462,484].map(y=>`<path d="M-11 ${y+9}v-6a2.5 2.5 0 0 1 5 0v6zM-2 ${y+9}v-6a2.5 2.5 0 0 1 5 0v6zM7 ${y+9}v-6a2.5 2.5 0 0 1 5 0v6z"/>`).join('')}</g><rect x="-21" y="414" width="42" height="7" fill="#7a6486"/><rect x="-23" y="410" width="46" height="5" fill="#574565"/><rect x="-21" y="400" width="42" height="10" fill="#ffd98f"/><g fill="#6a5576">${[-17,-11,-5,1,7,13].map(x=>`<rect x="${x}" y="402" width="3" height="8"/>`).join('')}</g><rect x="-21" y="398" width="42" height="4" fill="#7a6486"/><path d="M-21 399L0 352L21 399Z" fill="#33284a"/><path d="M0 352L21 399H6Z" fill="#2a2140"/><rect x="-1" y="340" width="2" height="13" fill="#33284a"/><circle cx="0" cy="339" r="2.4" fill="#ff5a4a"/>`:`<path d="M-20 520L-17 420H17L20 520Z" fill="#dcc9a7"/><path d="M4 520L5 420H17L20 520Z" fill="#c4ae8b"/>
 <g fill="#8b7a8f">${[440,462,484].map(y=>`<path d="M-11 ${y+9}v-6a2.5 2.5 0 0 1 5 0v6zM-2 ${y+9}v-6a2.5 2.5 0 0 1 5 0v6zM7 ${y+9}v-6a2.5 2.5 0 0 1 5 0v6z"/>`).join('')}</g>
 <rect x="-21" y="414" width="42" height="7" fill="#efe2c8"/><rect x="-23" y="410" width="46" height="5" fill="#c4ae8b"/><g fill="#7d6f86">${[-17,-11,-5,1,7,13].map(x=>`<rect x="${x}" y="402" width="3" height="8"/>`).join('')}</g><rect x="-21" y="398" width="42" height="5" fill="#efe2c8"/>
 <path d="M-21 399L0 352L21 399Z" fill="#5d7396"/><path d="M0 352L21 399H6Z" fill="#4a5f82"/><rect x="-1" y="340" width="2" height="13" fill="#5d7396"/><circle cx="0" cy="339" r="2.2" fill="#e7b54a"/>`}</g>
</g>
<g fill="${dusk?'#ffffff':'#ffffff'}" opacity="${dusk?.06:.16}"><path d="M436 456A64 54 0 0 1 500 402V456Z"/><path d="M414 472A32 24 0 0 1 446 448V472Z"/><path d="M522 472A32 24 0 0 1 554 448V472Z"/></g>
<g fill="${dusk?'#2a1f38':'#a796b3'}">${[450,466,482,498,514,530,546].map(x=>`<path d="M${x} 468v-6a3 3 0 0 1 6 0v6z"/>`).join('')}${[420,436,452,468,532,548,564,580].map(x=>`<path d="M${x} 512v-9a3.5 3.5 0 0 1 7 0v9z"/>`).join('')}<rect x="408" y="470" width="184" height="3"/></g>
${dusk?`<g fill="#ffd27a" opacity=".7"><rect x="430" y="500" width="4" height="7"/><rect x="470" y="500" width="4" height="7"/><rect x="526" y="500" width="4" height="7"/><rect x="566" y="500" width="4" height="7"/></g>`:''}
<rect y="518" width="1000" height="104" fill="url(#isea${mode})"/>
${streaks}${waves}
<g transform="translate(292 0)"><ellipse cx="0" cy="566" rx="34" ry="8" fill="${dusk?'#2a2540':'#7d7466'}"/><rect x="-20" y="542" width="34" height="22" fill="${dusk?'#3a2b4c':'#efe4cf'}"/><rect x="8" y="520" width="12" height="44" fill="${dusk?'#3a2b4c':'#efe4cf'}"/><path d="M6 521L14 502L22 521Z" fill="${dusk?'#3a2b4c':'#a6564a'}"/><path d="M-22 543L-3 532L16 543Z" fill="${dusk?'#3a2b4c':'#a6564a'}"/>${dusk?'<rect x="12" y="528" width="3" height="5" fill="#ffd27a"/>':''}</g>
<g class="ferry2"><g transform="translate(0 586)"><path d="M0 0h64l-7 11H6Z" fill="${dusk?'#1b2238':'#2b2d3a'}"/><rect x="8" y="-11" width="48" height="11" rx="2" fill="${dusk?'#e9e2d3':'#fff'}"/><rect x="16" y="-19" width="30" height="8" rx="2" fill="${dusk?'#e9e2d3':'#fff'}"/><rect x="28" y="-29" width="7" height="10" fill="#f2b134"/><rect x="28" y="-31" width="7" height="3" fill="#1b2238"/>${dusk?'<g fill="#ffd27a"><rect x="13" y="-8" width="4" height="3"/><rect x="22" y="-8" width="4" height="3"/><rect x="31" y="-8" width="4" height="3"/><rect x="40" y="-8" width="4" height="3"/></g>':''}</g></g>
${gulls(dusk?400:390,5,dusk?'#f6efe3':'#ffffff')}
<rect y="618" width="1000" height="82" fill="${istFloor(mode)}"/>
<rect y="618" width="1000" height="22" fill="url(#itile${mode})"/>
<path d="M0 641h1000" stroke="#1f4f8f" stroke-width="3"/>
<g fill="${dusk?'#b89467':'#dcc08c'}" opacity=".6"><path d="M0 670h1000v2H0zM0 690h1000v2H0z"/></g>
${lamp(338,dusk||sun)}${lamp(662,dusk||sun)}<g transform="translate(306 0)"><path d="M0 502V488" stroke="#7d7466" stroke-width="1.6"/><g transform="translate(0.8 488) scale(0.34)"><path d="M0 0Q12 -5 24 0T48 0V30Q36 25 24 30T0 30Z" fill="#e30a17"/><circle cx="17" cy="15" r="8" fill="#fff"/><circle cx="19.5" cy="15" r="6.4" fill="#e30a17"/><path d="M28 15l-5.5 1.8 3.4-4.7v5.8l-3.4-4.7z" fill="#fff"/></g></g>${window.KEDI&&!lobi?`<g transform="translate(${[300,395,420,445,560,585,610,700][Math.floor(Math.random()*8)]} 640) scale(.42)">${KEDI.ciz(Math.floor(Math.random()*5),'otur')}</g>`:''}${tulipPot(260)}${tulipPot(740)}
${extra||''}
</svg>`}

/* Kore köyü (bahar) · windy=true → rüzgâr sahnesi */
function koreaSVG(windy,extra){
 const W=windy?1:0;
 const sky=windy?'<stop offset="0" stop-color="#6f7f99"/><stop offset=".6" stop-color="#aab7c4"/><stop offset="1" stop-color="#d9ded6"/>':'<stop offset="0" stop-color="#8fcbec"/><stop offset=".55" stop-color="#d8eef3"/><stop offset="1" stop-color="#fff0dc"/>';
 const ridge=(y,amp,seed,col,op)=>{let d=`M0 700V${y}`;for(let x=0;x<=1000;x+=50){d+=`Q${x+25} ${(y-R(0,amp,seed+x)).toFixed(0)} ${x+50} ${(y-R(0,amp*.4,seed+x+7)).toFixed(0)}`}return `<path d="${d}V700Z" fill="${col}" opacity="${op}"/>`};
 // çam (소나무): kıvrık gövde, katmanlı iğne yaprak bulutları
 const pad=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy+ry*.35}" rx="${rx}" ry="${ry}" fill="#24493a"/><ellipse cx="${cx}" cy="${cy}" rx="${rx*.96}" ry="${ry*.8}" fill="#2f5d45"/><ellipse cx="${cx-rx*.15}" cy="${cy-ry*.25}" rx="${rx*.7}" ry="${ry*.45}" fill="#3f7556"/>`;
 const pine=(x,y,s)=>`<g class="sway" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-9 0C-14 -30 4 -52 -6 -82C-12 -104 4 -122 -2 -140L6 -140C10 -122 -4 -104 4 -82C14 -52 2 -30 9 0Z" fill="#8a4f34"/>
  <path d="M-4 -20q4 -8 0 -16M2 -60q-4 -8 0 -14M-2 -100q3 -6 0 -12" stroke="#5e3422" stroke-width="1.6" fill="none"/>
  <path d="M-4 -84Q-30 -92 -56 -86" stroke="#8a4f34" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M2 -110Q30 -116 54 -108" stroke="#8a4f34" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-2 -56Q22 -60 40 -54" stroke="#8a4f34" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${pad(-58,-94,34,11)}${pad(52,-116,32,10)}${pad(40,-62,22,8)}${pad(-2,-146,40,12)}${pad(4,-164,24,9)}</g></g>`;
 //벚나무
 const blossom=(x,y,s)=>{let fl='';for(let i=0;i<34;i++){const a=R(0,6.28,i+x),r=R(10,62,i+3+x);fl+=`<circle cx="${(Math.cos(a)*r*1.2).toFixed(0)}" cy="${(-96+Math.sin(a)*r*.62).toFixed(0)}" r="${R(2,3.6,i+9).toFixed(1)}" fill="${i%3?'#fff':'#e8799a'}" opacity=".9"/>`}
  return `<g class="sway s2" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0C-6 -30 -10 -50 -2 -70L6 -70C2 -50 6 -30 8 0Z" fill="#5e3b2c"/><path d="M0 -62Q-26 -78 -48 -84M2 -66Q28 -86 50 -88M0 -70Q2 -100 -6 -120" stroke="#5e3b2c" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g fill="#f2a9bd"><circle cx="-50" cy="-92" r="26"/><circle cx="-18" cy="-118" r="32"/><circle cx="22" cy="-120" r="30"/><circle cx="54" cy="-96" r="26"/><circle cx="0" cy="-86" r="30"/><circle cx="-34" cy="-70" r="18"/><circle cx="36" cy="-72" r="18"/></g>
  <g fill="#f8c6d4"><circle cx="-44" cy="-100" r="16"/><circle cx="-14" cy="-128" r="18"/><circle cx="26" cy="-130" r="16"/><circle cx="52" cy="-104" r="14"/><circle cx="2" cy="-96" r="16"/></g>
  <g fill="#fde6ec"><circle cx="-18" cy="-136" r="8"/><circle cx="24" cy="-138" r="7"/><circle cx="-46" cy="-106" r="6"/></g>${fl}</g></g>`};
 const jar=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="15" ry="3" fill="#000" opacity=".15"/><path d="M-14 0C-23 -10 -23 -27 -10 -34H10C23 -27 23 -10 14 0Z" fill="#6e3f24"/><path d="M-14 0C-23 -10 -23 -27 -10 -34H-2C-14 -27 -14 -10 -6 0Z" fill="#7d4a2b"/><path d="M-10 -34h20v-4h-20z" fill="#5a321c"/><path d="M-13 -37q13 -8 26 0z" fill="#4a2916"/><path d="M-12 -24Q-8 -30 -2 -31" stroke="#c08a62" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-16 -16q16 4 32 0" stroke="#5a321c" stroke-width="1" fill="none" opacity=".6"/></g>`;
 // 한옥: 기단, 기둥, 띠살문, 곡선 기와지붕
 const ttdoor=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f3e5c3" stroke="#7a4b2c" stroke-width="2"/>`+Array.from({length:Math.floor(w/4)-1},(_,i)=>`<path d="M${x+4+i*4} ${y}v${h}" stroke="#b78d5f" stroke-width=".8"/>`).join('')+[0,.47,.9].map(f=>`<rect x="${x}" y="${y+h*f}" width="${w}" height="${h*.1}" fill="#f3e5c3"/>`+[1,2,3].map(j=>`<path d="M${x} ${y+h*f+j*h*.025}h${w}" stroke="#b78d5f" stroke-width=".8"/>`).join('')).join('')+`<path d="M${x+w/2} ${y}v${h}" stroke="#7a4b2c" stroke-width="1.6"/>`;
 const hanok=(x,y,s)=>{
  const eave='M-170 -128C-150 -110 -100 -106 0 -108C100 -106 150 -110 170 -128';
  const roof=`M-170 -128C-150 -110 -100 -106 0 -108C100 -106 150 -110 170 -128C150 -130 128 -140 104 -166L-104 -166C-128 -140 -150 -130 -170 -128Z`;
  let ribs='';for(let i=-170;i<=170;i+=7)ribs+=`<path d="M${i} -100L${(i*.62).toFixed(1)} -168" stroke="#5b6676" stroke-width="3.2"/>`;
  let maksae='';for(let i=-160;i<=160;i+=8){const t=i/170,yy=-108-((Math.abs(t)**3)*18)+Math.abs(t)*2;maksae+=`<circle cx="${i}" cy="${yy.toFixed(1)}" r="2.6" fill="#353c47"/>`}
  let rafters='';for(let i=-130;i<=130;i+=9)rafters+=`<circle cx="${i}" cy="-100" r="2.2" fill="#d9c8a4"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="2" rx="150" ry="8" fill="#000" opacity=".12"/>
  <rect x="-128" y="-26" width="256" height="26" fill="#cdc4b2"/>${[-100,-60,-20,20,60,100].map(d=>`<path d="M${d} -26v26" stroke="#b4aa96" stroke-width="1.5"/>`).join('')}<path d="M-128 -13h256" stroke="#b4aa96" stroke-width="1.5"/>
  <rect x="-30" y="-14" width="60" height="14" fill="#bdb3a0"/><rect x="-22" y="-26" width="44" height="12" fill="#c9bfab"/>
  <rect x="-116" y="-36" width="232" height="10" fill="#a8754b"/><path d="M-116 -31h232" stroke="#8c5d39" stroke-width="1"/>
  <rect x="-112" y="-98" width="224" height="62" fill="#f8f2e4"/>
  ${ttdoor(-54,-90,50,52)}${ttdoor(4,-90,50,52)}
  <rect x="-102" y="-84" width="36" height="34" fill="#f3e5c3" stroke="#7a4b2c" stroke-width="2"/><path d="M-90 -84v34M-78 -84v34M-102 -73h36M-102 -61h36" stroke="#b78d5f" stroke-width="1"/>
  <rect x="66" y="-84" width="36" height="34" fill="#f3e5c3" stroke="#7a4b2c" stroke-width="2"/><path d="M78 -84v34M90 -84v34M66 -73h36M66 -61h36" stroke="#b78d5f" stroke-width="1"/>
  ${[-114,-58,0,58,114].map(d=>`<rect x="${d-4}" y="-100" width="8" height="64" fill="#7a4b2c"/><rect x="${d-6}" y="-40" width="12" height="4" fill="#5e391f"/>`).join('')}
  <rect x="-120" y="-106" width="240" height="8" fill="#6b4228"/><rect x="-120" y="-100" width="240" height="2" fill="#4a2c18"/>
  <path d="M-150 -112L150 -112L140 -100H-140Z" fill="#3b2a1e"/>${rafters}
  <clipPath id="rclip${W}"><path d="${roof}"/></clipPath>
  <path d="${roof}" fill="#4b5563"/><g clip-path="url(#rclip${W})">${ribs}<path d="M-170 -150H170" stroke="#3b4350" stroke-width="2" opacity=".5"/></g>
  <path d="${eave}" fill="none" stroke="#2f353f" stroke-width="5" stroke-linecap="round"/>${maksae}
  <path d="M-170 -128C-150 -130 -128 -140 -104 -166" fill="none" stroke="#2f353f" stroke-width="5" stroke-linecap="round"/><path d="M170 -128C150 -130 128 -140 104 -166" fill="none" stroke="#2f353f" stroke-width="5" stroke-linecap="round"/>
  <path d="M-108 -168Q0 -164 108 -168" stroke="#2f353f" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-104 -162Q0 -159 104 -162" stroke="#e8e2d4" stroke-width="2.5" fill="none"/>
  <path d="M-110 -168Q-118 -180 -126 -178M110 -168Q118 -180 126 -178" stroke="#2f353f" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M-170 -128Q-178 -136 -180 -142M170 -128Q178 -136 180 -142" stroke="#2f353f" stroke-width="4" stroke-linecap="round" fill="none"/></g>`};
 const wall=(x1,x2,y)=>{let st='';for(let i=0;x1+i*24<x2;i++)for(let r=0;r<2;r++){const cx=x1+12+i*24+(r?12:0);if(cx<x2-4)st+=`<ellipse cx="${cx}" cy="${y-21+r*12}" rx="10" ry="5.5" fill="${['#b6a588','#c4b496','#a99a7e'][(i+r)%3]}"/>`}
  return `<rect x="${x1}" y="${y-32}" width="${x2-x1}" height="32" fill="#d8cbb0"/>${st}<rect x="${x1-4}" y="${y-38}" width="${x2-x1+8}" height="6" fill="#ece4d2"/><path d="M${x1-8} ${y-38}Q${(x1+x2)/2} ${y-41} ${x2+8} ${y-38}L${x2+2} ${y-48}H${x1-2}Z" fill="#4b5563"/>`+Array.from({length:Math.floor((x2-x1)/8)},(_,i)=>`<circle cx="${x1+4+i*8}" cy="${y-38}" r="2" fill="#353c47"/>`).join('')};
 const palace=`<g transform="translate(820 452) scale(.6)" fill="#6f8a8a" opacity=".8"><rect x="-70" y="-30" width="140" height="30"/><path d="M-96 -26Q-80 -30 -70 -42L-52 -60H52L70 -42Q80 -30 96 -26Q78 -22 62 -28H-62Q-78 -22 -96 -26Z"/><rect x="-46" y="-76" width="92" height="16"/><path d="M-74 -62Q-62 -64 -54 -72L-40 -88H40L54 -72Q62 -64 74 -62Q58 -58 46 -64H-46Q-58 -58 -74 -62Z"/><rect x="-90" y="-6" width="180" height="6"/></g>`;
 const pagoda=`<g transform="translate(372 440)" fill="#8aa0a0" opacity=".9"><rect x="-6" y="-8" width="12" height="8"/>${[0,1,2,3,4].map(i=>`<path d="M${-18+i*2} ${-10-i*12}h${36-i*4}l-3 -4h${-30+i*4}z"/><rect x="${-8+i}" y="${-22-i*12}" width="${16-i*2}" height="8"/>`).join('')}<rect x="-1" y="-86" width="2" height="12"/></g>`;
 const magpie=`<g transform="translate(382 447)"><path d="M-10 -2L-30 -12L-26 -4L-10 3Z" fill="#26344a"/><ellipse cx="0" cy="0" rx="11" ry="7" fill="#1e2430"/><path d="M-4 0q6 6 10 0" fill="#fff"/><ellipse cx="-2" cy="-1" rx="5" ry="3" fill="#2f4c7a" opacity=".7"/><circle cx="10" cy="-5" r="5" fill="#1e2430"/><path d="M14 -6l6 1.5-6 1.5z" fill="#1e2430"/><circle cx="11" cy="-6" r="1" fill="#fff"/><path d="M-2 6v5M3 6v5" stroke="#1e2430" stroke-width="1.4"/></g>`;
 const lotus=`<g transform="translate(150 0)"><ellipse cx="0" cy="612" rx="96" ry="17" fill="#9b8f7c"/><ellipse cx="0" cy="610" rx="88" ry="14" fill="#7fb7c7"/><path d="M-60 608h30M10 614h40" stroke="#bfe0ea" stroke-width="2" stroke-linecap="round"/><ellipse cx="-30" cy="608" rx="12" ry="4" fill="#5d9a59"/><ellipse cx="25" cy="613" rx="14" ry="4" fill="#5d9a59"/><path d="M-30 604q-7 -11 0 -15q7 4 0 15z" fill="#f2a6bf"/><path d="M-30 604q-10 -6 -9 -12q6 2 9 12zM-30 604q10 -6 9 -12q-6 2 -9 12z" fill="#f7c4d4"/></g>`;
 const pavilion=`<g transform="translate(96 566)"><rect x="-44" y="-4" width="88" height="8" fill="#b9ad98"/><rect x="-36" y="-52" width="6" height="50" fill="#8a3b2e"/><rect x="30" y="-52" width="6" height="50" fill="#8a3b2e"/><rect x="-40" y="-18" width="80" height="5" fill="#a27b5c"/><rect x="-40" y="-58" width="80" height="6" fill="#2f7d6d"/><path d="M-40 -56h80" stroke="#c94f3a" stroke-width="1.5"/><path d="M-66 -54Q-52 -56 -40 -70L-22 -90H22L40 -70Q52 -56 66 -54Q46 -50 34 -58H-34Q-46 -50 -66 -54Z" fill="#4b5563"/><path d="M-24 -92H24" stroke="#2f353f" stroke-width="5" stroke-linecap="round"/></g>`;
 const azalea=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-12" rx="30" ry="16" fill="#4f8a4a"/><g fill="#e0468a"><circle cx="-18" cy="-18" r="5"/><circle cx="-6" cy="-24" r="5"/><circle cx="8" cy="-22" r="5"/><circle cx="20" cy="-14" r="5"/><circle cx="-10" cy="-10" r="4.5"/><circle cx="4" cy="-12" r="4.5"/><circle cx="16" cy="-24" r="4"/></g><g fill="#f58fbc"><circle cx="-6" cy="-26" r="2"/><circle cx="10" cy="-24" r="2"/><circle cx="-18" cy="-20" r="2"/></g></g>`;
 const stones=[[440,664,22],[470,686,20],[540,664,18],[566,688,22]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.38}" fill="#b9b1a3"/><ellipse cx="${x}" cy="${y-2}" rx="${r*.9}" ry="${r*.3}" fill="#d3ccbf"/>`).join('');
 let grass='';for(let i=0;i<40;i++){const x=R(0,1000,i+200),y=R(640,698,i+300);grass+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q2-9 4 0q2-11 4 0q2-8 4 0" fill="#5f9a4c"/>`}
 let flw='';for(let i=0;i<22;i++){const x=R(0,1000,i+500),y=R(640,696,i+600);flw+=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="3.4" fill="${['#fff','#f2c94c','#f6a6c1'][i%3]}"/><circle r="1.3" fill="#e2a23a"/></g>`}
 return `<svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="ksky${W}" x1="0" y1="0" x2="0" y2="1">${sky}</linearGradient><radialGradient id="ksun"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient></defs>
<rect width="1000" height="700" fill="url(#ksky${W})"/>
${windy?'<g class="cloudrun" fill="#5f6b80" opacity=".85"><ellipse cx="300" cy="150" rx="140" ry="40"/><ellipse cx="420" cy="130" rx="90" ry="44"/><ellipse cx="700" cy="170" rx="160" ry="44"/><ellipse cx="820" cy="140" rx="90" ry="40"/><ellipse cx="80" cy="190" rx="120" ry="34"/></g>':'<circle cx="640" cy="200" r="110" fill="url(#ksun)"/><circle cx="640" cy="200" r="34" fill="#fff3c8"/><g fill="#fff" opacity=".92" class="cloud"><ellipse cx="420" cy="180" rx="60" ry="14"/><ellipse cx="446" cy="168" rx="30" ry="16"/><ellipse cx="398" cy="172" rx="22" ry="11"/></g><g fill="#fff" opacity=".8" class="cloud c2"><ellipse cx="180" cy="240" rx="54" ry="12"/><ellipse cx="820" cy="260" rx="46" ry="10"/></g>'}
<g fill="none" stroke="#3b4a5a" stroke-width="2" stroke-linecap="round" opacity=".55" class="birds"><path d="M520 250q6-6 12 0q6-6 12 0M560 270q4-4 8 0q4-4 8 0"/></g>
${ridge(380,90,1,'#b6cfd6',.95)}<ellipse cx="500" cy="392" rx="640" ry="26" fill="#fff" opacity=".5"/>
${ridge(432,70,2,'#93b9ad',1)}${palace}${pagoda}<ellipse cx="500" cy="456" rx="600" ry="20" fill="#fff" opacity=".4"/>
${ridge(492,40,3,'#79a98a',1)}
<path d="M0 524Q250 504 500 516T1000 512V700H0Z" fill="#a3c985"/>
${lotus}${pavilion}
${wall(0,40,574)}${wall(790,1000,574)}
${hanok(618,574,.9)}
${pine(318,600,1.15)}${windy?'':magpie}
${azalea(470,586,.9)}${azalea(770,590,1)}${azalea(212,600,.9)}
<g transform="translate(410 0)"><rect x="-62" y="604" width="124" height="16" rx="3" fill="#a89f91"/><rect x="-66" y="618" width="132" height="10" rx="3" fill="#8f8678"/>${jar(-38,604,1.05)}${jar(-4,604,1.4)}${jar(32,604,1)}${jar(54,604,.72)}</g>
<path d="M0 630Q300 618 500 624T1000 620V700H0Z" fill="#8fbe6f"/>
${stones}${grass}${flw}
${blossom(880,640,1.35)}${blossom(60,650,1.1)}

${extra||''}
</svg>`}

/* Yolculuk haritası: Avrasya (Kore → İstanbul) */
const MP={"eur": "M6 297 L6 261 L50 256 L53 234 L34 216 L56 202 L75 189 L88 180 L94 166 L112 162 L116 135 L128 130 L125 153 L138 158 L150 162 L175 155 L194 153 L194 135 L212 130 L212 113 L238 111 L250 108 L238 103 L203 108 L197 99 L197 81 L219 63 L200 57 L175 81 L169 99 L178 108 L166 135 L153 144 L142 148 L131 122 L125 117 L112 126 L94 117 L94 90 L125 72 L150 36 L188 18 L219 9 L250 18 L269 27 L312 45 L338 36 L406 27 L438 18 L500 0 L1000 0 L1000 108 L956 117 L925 153 L944 180 L938 216 L906 261 L881 261 L872 279 L872 306 L871 330 L856 338 L851 337 L853 315 L844 297 L825 288 L820 297 L806 294 L800 297 L806 313 L828 312 L812 333 L819 360 L825 378 L809 414 L788 441 L750 459 L738 454 L725 486 L744 540 L728 567 L712 567 L719 554 L703 540 L688 531 L684 567 L675 576 L675 504 L650 486 L638 450 L612 450 L600 468 L562 513 L562 558 L547 576 L538 558 L519 504 L516 459 L500 446 L481 428 L450 423 L419 418 L414 405 L400 410 L375 378 L362 382 L375 410 L384 430 L412 430 L431 446 L419 477 L406 495 L388 504 L344 533 L331 531 L328 504 L306 450 L294 418 L281 396 L277 396 L275 369 L281 351 L288 328 L288 318 L262 322 L250 321 L238 317 L231 310 L226 292 L228 286 L225 281 L212 281 L206 286 L212 304 L200 320 L194 306 L188 290 L184 272 L162 261 L148 238 L139 248 L150 270 L164 275 L178 286 L162 306 L160 288 L138 272 L125 252 L109 254 L94 259 L81 266 L82 272 L66 284 L60 302 L50 317 L28 324 L22 315 L6 315Z", "afr": "M-12 576 L-12 396 L3 378 L6 356 L25 326 L50 331 L81 317 L125 313 L131 333 L125 344 L134 351 L156 357 L181 375 L188 360 L206 354 L219 363 L244 370 L262 366 L275 369 L269 392 L272 405 L284 436 L297 482 L306 508 L331 536 L338 554 L381 542 L384 558 L375 576Z", "black": "M238 276 L236 266 L241 255 L248 241 L256 229 L272 234 L269 248 L284 243 L297 230 L308 223 L300 238 L303 248 L322 274 L306 279 L288 273 L269 270 L256 277Z", "casp": "M356 248 L355 234 L366 225 L384 225 L394 230 L397 243 L381 249 L391 270 L400 279 L399 299 L397 315 L381 317 L369 310 L372 288 L366 272 L359 261Z", "japan": "M875 367 L884 346 L881 342 L891 331 L906 328 L912 320 L919 313 L931 306 L938 288 L938 275 L947 277 L950 297 L944 315 L943 327 L936 333 L930 336 L919 337 L908 346 L894 351 L886 365Z", "hok": "M938 272 L939 259 L948 239 L956 250 L971 258 L957 270 L944 272Z", "uk": "M28 198 L71 187 L73 174 L62 166 L53 153 L50 142 L51 130 L42 121 L31 121 L24 132 L28 149 L32 155 L44 162 L34 168 L34 177 L30 184Z", "ire": "M0 184 L24 178 L25 163 L28 157 L16 150 L9 159 L0 166Z", "tw": "M819 421 L824 428 L818 450 L813 441Z", "sri": "M562 560 L574 580 L562 594 L561 576Z", "sic": "M140 305 L160 304 L157 318Z"};
function mapSVG(lab,extra){
 const mt=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0L-6 -32L2 -20L12 -30L28 0Z" fill="#a39480"/><path d="M-6 -32L-12 -22L-7 -20L-2 -25L2 -20L-1 -28Z" fill="#fff"/><path d="M12 -30L8 -21L12 -19L16 -23Z" fill="#fff"/><path d="M2 -20L-4 0H-24Z" fill="#8c7e6b" opacity=".5"/></g>`;
 const dune=(x,y,s)=>`<path d="M${x-30*s} ${y}Q${x-12*s} ${y-14*s} ${x} ${y-12*s}Q${x+16*s} ${y-12*s} ${x+30*s} ${y}Z" fill="#e5bd73"/>`;
 const camel=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#8a5a3a"><path d="M-12 0v-8q-2-10 6-12q4-8 8 0q4-6 8 0h3l3-6h4l-1 4-4 8v14h-2v-8h-10v8h-2v-8h-6v8z"/></g>`;
 const tree=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 -16L-7 -2H7Z" fill="${c||'#4f8a5a'}"/><path d="M0 -22L-5 -10H5Z" fill="${c||'#4f8a5a'}"/><rect x="-1" y="-2" width="2" height="4" fill="#6b4a2a"/></g>`;
 const wave=`<path d="M4 12q6-5 12 0" stroke="#a7d6ea" stroke-width="1.6" fill="none"/>`;
 let forest='';[[560,100],[600,120],[640,96],[690,118],[740,104],[790,122],[840,100],[880,128],[520,128],[470,150],[620,150],[700,150],[910,150]].forEach(([x,y])=>forest+=tree(x,y,'#3f7d55'));
 return `<svg viewBox="120 40 820 470" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="mwave" width="40" height="20" patternUnits="userSpaceOnUse">${wave}</pattern><filter id="msh" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="4" stdDeviation="0" flood-color="#5a9cbd" flood-opacity=".7"/></filter></defs>
<rect x="-600" y="-600" width="2200" height="1800" fill="#82c3de"/><rect x="-600" y="-600" width="2200" height="1800" fill="url(#mwave)" opacity=".8"/>
<g fill="#5a9cbd" opacity=".55" transform="translate(0 4)"><path d="${MP.afr}"/><path d="${MP.eur}"/><path d="${MP.japan}"/></g><g fill="#ecdfba" stroke="#d2c194" stroke-width="2" stroke-linejoin="round"><path d="${MP.afr}"/><path d="${MP.eur}"/><path d="${MP.japan}"/><path d="${MP.hok}"/><path d="${MP.uk}"/><path d="${MP.ire}"/><path d="${MP.tw}"/><path d="${MP.sri}"/><path d="${MP.sic}"/></g>
<g fill="#82c3de" stroke="#d2c194" stroke-width="2"><path d="${MP.black}"/><path d="${MP.casp}"/></g>
<g fill="#cfe2a8" opacity=".9"><ellipse cx="330" cy="140" rx="110" ry="40"/><ellipse cx="830" cy="300" rx="50" ry="30"/><ellipse cx="760" cy="360" rx="60" ry="40"/><ellipse cx="600" cy="460" rx="50" ry="30"/><ellipse cx="250" cy="250" rx="60" ry="18"/></g>
<g fill="#cfe2a8"><path d="${MP.japan}"/></g>
${forest}
<ellipse cx="737" cy="171" rx="5" ry="22" fill="#82c3de" transform="rotate(30 737 171)"/><ellipse cx="437" cy="243" rx="12" ry="10" fill="#82c3de"/>
${mt(437,140,.8)}${mt(445,112,.7)}${mt(330,262,.9)}${mt(350,258,.7)}${mt(540,272,1)}${mt(568,262,1.2)}${mt(596,272,.9)}${mt(560,385,1.1)}${mt(590,392,1.4)}${mt(625,388,1.2)}${mt(655,395,1)}${mt(520,330,.8)}
${dune(580,305,1)}${dune(612,312,.8)}${dune(700,262,1.1)}${dune(735,268,.9)}${dune(400,315,.9)}${dune(480,425,1)}${camel(700,268,1)}${camel(724,270,.85)}${camel(746,272,.7)}
<path d="M745 288l8 -4 8 4 8 -4 8 4 8 -4 8 4 8 -4" fill="none" stroke="#b5694a" stroke-width="3" stroke-linejoin="round"/>
<g fill="#6b8f5a" opacity=".85">${[[260,200],[200,190],[300,210],[820,250],[870,270]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
<g transform="translate(862 314)"><rect x="-1.5" y="-40" width="3" height="42" fill="#6b4a2a"/><circle cx="0" cy="-41" r="2.6" fill="#e9c46a"/><g transform="translate(17 -30)"><rect x="-16" y="-11" width="32" height="22" rx="1.5" fill="#fff" stroke="#c8c2b6" stroke-width="1"/><circle r="6" fill="#cd2e3a"/><path d="M-6 0a6 6 0 0 0 12 0a3 3 0 0 0 -6 0a3 3 0 0 1 -6 0z" fill="#0047a0"/><g stroke="#111" stroke-width="1.3"><path d="M-12 -8l4 3M-11 -9.5l4 3M-13 -6.5l4 3"/><path d="M8 5l4 3M9 3.5l4 3M7 6.5l4 3"/><path d="M8 -5l4 -3M9 -3.5l4 -3M7 -6.5l4 -3"/><path d="M-12 8l4 -3M-11 9.5l4 -3M-13 6.5l4 -3"/></g></g></g>
<g transform="translate(246 278)" fill="#5a4670"><rect x="-11" y="-6" width="22" height="8"/><path d="M-10 -6A10 9 0 0 1 10 -6Z"/><rect x="-16" y="-24" width="2.8" height="26"/><rect x="13.2" y="-24" width="2.8" height="26"/><path d="M-16.5 -24l1.9 -7 1.9 7zM12.7 -24l1.9 -7 1.9 7z"/></g>
<path id="mroute" d="M856 300C800 120 520 70 380 130C300 165 262 220 246 268" fill="none"/>
<path d="M856 300C800 120 520 70 380 130C300 165 262 220 246 268" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" class="mdash"/>
<g font-family="Nunito,'Noto Sans KR',sans-serif" font-weight="900" font-size="20" text-anchor="middle"><g transform="translate(880 350)"><rect x="-46" y="-18" width="92" height="28" rx="14" fill="#c0392b" stroke="#fff" stroke-width="2"/><text y="3" fill="#fff">${lab[0]}</text></g><g transform="translate(232 314)"><rect x="-56" y="-18" width="112" height="28" rx="14" fill="#1f4f8f" stroke="#fff" stroke-width="2"/><text y="3" fill="#fff">${lab[1]}</text></g></g>
<g class="mcloud" fill="#fff" opacity=".9"><ellipse cx="500" cy="90" rx="50" ry="12"/><ellipse cx="524" cy="80" rx="26" ry="12"/><ellipse cx="320" cy="380" rx="40" ry="10"/><ellipse cx="780" cy="440" rx="44" ry="10"/></g>
${extra||''}
</svg>`}

/* Hikâye karakterleri: Aslı ve Berk (ayakları y=0'da) · pose: stand|wave|book|can|cheer */
function person(who,x,y,s,pose,flip){
 const A=who==='a',skin='#f2c9a6',skinD='#e4b08c';
 const hairC=A?'#5a3424':'#2b2220',shirt=A?'#2a9d8f':'#f4f1ea',vest=A?null:'#1f4f8f',pants=A?'#2a9d8f':'#3b4a6b',shoe='#3a2a22';
 const arm=(side,up)=>{const sx=side*24;const d=up?`M${sx} -84Q${sx+side*14} -104 ${sx+side*10} -128`:`M${sx} -84Q${sx+side*8} -66 ${sx+side*6} -48`;
  const hx=up?sx+side*10:sx+side*6,hy=up?-130:-46;return `<path d="${d}" stroke="${A?shirt:shirt}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${A?'#238a7e':'#e2ddd2'}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".5"/><circle cx="${hx}" cy="${hy}" r="7" fill="${skin}"/>`};
 let arms='',prop='';
 if(pose==='wave')arms=arm(-1,0)+`<g class="pwave" style="transform-origin:24px -84px">${arm(1,1)}</g>`;
 else if(pose==='cheer')arms=`<g class="pcheer">${arm(-1,1)}${arm(1,1)}</g>`;
 else if(pose==='book'){arms=`<path d="M-24 -84Q-18 -62 -8 -58M24 -84Q18 -62 8 -58" stroke="${shirt}" stroke-width="13" stroke-linecap="round" fill="none"/>`;prop=`<g transform="translate(0 -60)"><path d="M0 -2L-26 -8V14L0 20Z" fill="#fff" stroke="#c0392b" stroke-width="2"/><path d="M0 -2L26 -8V14L0 20Z" fill="#fff" stroke="#c0392b" stroke-width="2"/><path d="M-20 -1l14 3M-20 5l14 3M6 2l14 -3M6 8l14 -3" stroke="#9aa" stroke-width="1.2"/><text x="-13" y="10" font-size="9" font-weight="900" fill="#1f4f8f" font-family="'Noto Sans KR',sans-serif" text-anchor="middle">가</text><text x="13" y="10" font-size="9" font-weight="900" fill="#c0392b" font-family="'Noto Sans KR',sans-serif" text-anchor="middle">나</text></g><circle cx="-9" cy="-58" r="6.5" fill="${skin}"/><circle cx="9" cy="-58" r="6.5" fill="${skin}"/>`}
 else if(pose==='can'){arms=arm(-1,0)+`<path d="M24 -84Q40 -78 48 -70" stroke="${shirt}" stroke-width="13" stroke-linecap="round" fill="none"/>`;prop=`<g class="pcan" style="transform-origin:52px -70px"><path d="M40 -76h30v22a6 6 0 0 1 -6 6h-18a6 6 0 0 1 -6 -6z" fill="#e0703a"/><path d="M70 -70L96 -86" stroke="#e0703a" stroke-width="5" stroke-linecap="round"/><ellipse cx="98" cy="-88" rx="5" ry="3" fill="#c85a28"/><path d="M44 -76q11 -16 22 0" stroke="#c85a28" stroke-width="3" fill="none"/></g><circle cx="48" cy="-70" r="7" fill="${skin}"/>`}
 else arms=arm(-1,0)+arm(1,0);
 const hairBack=A?`<path d="M-34 -128Q-38 -166 0 -170Q38 -166 34 -128L36 -70Q20 -62 12 -80H-12Q-20 -62 -36 -70Z" fill="${hairC}"/>`:'';
 const hairFront=A?`<path d="M-31 -136Q-30 -168 0 -168Q30 -168 31 -136Q18 -152 2 -150Q-14 -156 -31 -136Z" fill="${hairC}"/><path d="M-30 -150Q0 -170 30 -150" stroke="#d1453b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="24" cy="-156" r="5" fill="#d1453b"/>`
  :`<path d="M-31 -132Q-34 -170 0 -170Q34 -170 31 -132Q26 -150 10 -150Q4 -158 -6 -150Q-22 -152 -31 -132Z" fill="${hairC}"/>`;
 const body=A?`<path d="M-24 -94Q0 -100 24 -94L34 -38Q0 -30 -34 -38Z" fill="${shirt}"/><path d="M-24 -94Q0 -100 24 -94L26 -82Q0 -88 -26 -82Z" fill="#238a7e"/><path d="M-30 -44Q0 -36 30 -44" stroke="#f2c94c" stroke-width="3" fill="none"/><g fill="#f2c94c">${[-18,-6,6,18].map(d=>`<circle cx="${d}" cy="-41" r="1.6"/>`).join('')}</g>`
  :`<path d="M-24 -94Q0 -100 24 -94L26 -40H-26Z" fill="${shirt}"/><path d="M-24 -94L-10 -96L-12 -40H-26ZM24 -94L10 -96L12 -40H26Z" fill="${vest}"/><path d="M-6 -95l6 8 6 -8" fill="#c94f3a"/>`;
 const legs=A?`<rect x="-14" y="-38" width="10" height="34" rx="4" fill="${skin}"/><rect x="4" y="-38" width="10" height="34" rx="4" fill="${skin}"/>`:`<rect x="-16" y="-42" width="13" height="38" rx="5" fill="${pants}"/><rect x="3" y="-42" width="13" height="38" rx="5" fill="${pants}"/>`;
 return `<g class="pp pp-${who}" transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><ellipse cx="0" cy="2" rx="34" ry="6" fill="#000" opacity=".12"/>${hairBack}${legs}<path d="M-18 -6h15v6h-17zM3 -6h15l2 6h-17z" fill="${shoe}"/>${body}${arms}
 <rect x="-6" y="-106" width="12" height="12" fill="${skinD}"/><circle cx="0" cy="-130" r="31" fill="${skin}"/><ellipse cx="-31" cy="-128" rx="5" ry="7" fill="${skinD}"/><ellipse cx="31" cy="-128" rx="5" ry="7" fill="${skinD}"/>${hairFront}
 <g class="pface"><ellipse cx="-11" cy="-128" rx="3.4" ry="4.4" fill="#2b2220"/><ellipse cx="11" cy="-128" rx="3.4" ry="4.4" fill="#2b2220"/><circle cx="-10" cy="-130" r="1.2" fill="#fff"/><circle cx="12" cy="-130" r="1.2" fill="#fff"/><ellipse cx="-19" cy="-117" rx="6" ry="3.5" fill="#f19c8a" opacity=".55"/><ellipse cx="19" cy="-117" rx="6" ry="3.5" fill="#f19c8a" opacity=".55"/><path d="M-7 -114Q0 -107 7 -114" stroke="#7a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>${A?'':'<path d="M-9 -142l7 -2M9 -142l-7 -2" stroke="#2b2220" stroke-width="2.4" stroke-linecap="round"/>'}</g>
 ${prop}</g>`}

window.DSC={yrd:{R,tileDefs,minaret,dome,gulls,lamp,tulipPot},istFit,istSVG,istMode,istSun,istFloor,koreaSVG,mapSVG,tileDefs,person};
})();
