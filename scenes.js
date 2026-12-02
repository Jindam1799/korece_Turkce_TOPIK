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
function lamp(x,lit){return `<g transform="translate(${x} 0)"><rect x="-2.5" y="560" width="5" height="68" fill="#2b2d3a"/><path d="M-9 628h18l-3-6h-12z" fill="#2b2d3a"/><path d="M-10 560h20l-4-16h-12z" fill="#2b2d3a"/>${lit?`<path d="M-5 559h10l-2-12h-6z" fill="#ffe7a8"/><path d="M-3 558h6l-1-8h-4z" fill="#fff8dc"/>`:`<path d="M-5 559h10l-2-12h-6z" fill="#f3e6c4"/>`}<path d="M-7 544q7-12 14 0" fill="#2b2d3a"/><circle cx="0" cy="531" r="2" fill="#2b2d3a"/></g>`}
function tulipPot(x){return `<g transform="translate(${x} 0)"><path d="M-16 628l3 18h26l3-18z" fill="#1f4f8f"/><path d="M-16 628h32" stroke="#f8f3e6" stroke-width="2"/>
 ${[-9,0,9].map((d,i)=>`<path d="M${d} 628V${606-i%2*6}" stroke="#3f7d3a" stroke-width="2"/><path d="M${d-4} ${600-i%2*6}q0-9 4-10l0 0q4 1 4 10q-2 3-4 3t-4-3z" fill="${['#d1453b','#e7708f','#d1453b'][i]}"/>`).join('')}</g>`}

/* İstanbul panoraması · mode: 'dusk' (intro) | 'day' (hikâye) */
function istSVG(mode,extra,vb){
 const dusk=mode==='dusk';
 const sil=dusk?'#3a2b4c':'#8f7d9e',far=dusk?'#5f4f7a':'#b7bdd0',farH=dusk?'#4d4066':'#a3aac2';
 let stars='';if(dusk)for(let i=0;i<46;i++)stars+=`<circle cx="${R(0,1000,i).toFixed(0)}" cy="${R(10,330,i+50).toFixed(0)}" r="${R(.6,1.7,i+90).toFixed(1)}" fill="#fff" opacity="${R(.35,.9,i+7).toFixed(2)}" class="${i%5?'':'tw'}"/>`;
 let houses='',win='';for(let i=0;i<44;i++){const x=i*23-6,h=12+R(0,22,i+20),w=20;houses+=`<rect x="${x}" y="${520-h}" width="${w}" height="${h}"/><path d="M${x-2} ${520-h}l${w/2+2} -7l${w/2+2} 7z"/>`;
  if(dusk&&R(0,1,i+30)>.35)win+=`<rect x="${x+5}" y="${520-h+6}" width="3" height="4" fill="#ffd27a" opacity=".85"/>`+(R(0,1,i+40)>.5?`<rect x="${x+12}" y="${520-h+6}" width="3" height="4" fill="#ffd27a" opacity=".7"/>`:'')}
 let farh='';for(let i=0;i<40;i++){const x=i*26,h=6+R(0,12,i+60);farh+=`<rect x="${x}" y="${478-h-R(0,14,i+3)}" width="18" height="${h+30}"/>`}
 const streaks=dusk?`<g stroke="#ffcf87" stroke-linecap="round" opacity=".75">${[0,1,2,3,4,5,6].map(i=>`<path d="M${500-60+i*7-i*i*2} ${532+i*11}h${120-i*9+i*i*2}" stroke-width="${3-i*.25}"/>`).join('')}</g>`:'';
 const waves=`<g stroke="${dusk?'#8fb5d8':'#e7f4f7'}" stroke-width="2" stroke-linecap="round" opacity=".6"><path d="M60 545h60M220 560h40M700 548h80M820 590h60M120 600h70M640 600h40M380 590h30"/></g>`;
 return `<svg viewBox="${vb||'0 0 1000 700'}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="isky${mode}" x1="0" y1="0" x2="0" y2="1">${dusk?'<stop offset="0" stop-color="#16244a"/><stop offset=".35" stop-color="#2f4a86"/><stop offset=".58" stop-color="#9a6f9e"/><stop offset=".7" stop-color="#e99a74"/><stop offset=".76" stop-color="#f8cf8e"/>':'<stop offset="0" stop-color="#6fb4e0"/><stop offset=".55" stop-color="#bfe2f2"/><stop offset=".76" stop-color="#fbeed6"/>'}</linearGradient>
 <linearGradient id="isea${mode}" x1="0" y1="0" x2="0" y2="1">${dusk?'<stop offset="0" stop-color="#3b5d8a"/><stop offset="1" stop-color="#1d355a"/>':'<stop offset="0" stop-color="#5fb0cf"/><stop offset="1" stop-color="#2f7fa8"/>'}</linearGradient>
 <radialGradient id="iglow${mode}"><stop offset="0" stop-color="${dusk?'#ffd590':'#fff6d8'}" stop-opacity=".95"/><stop offset="1" stop-color="${dusk?'#ffb070':'#fff6d8'}" stop-opacity="0"/></radialGradient>
 ${tileDefs('itile'+mode)}
</defs>
<rect width="1000" height="700" fill="url(#isky${mode})"/>
${stars}
${dusk?'<mask id="imoon"><rect width="1000" height="700" fill="#fff"/><circle cx="675" cy="325" r="13" fill="#000"/></mask><circle cx="668" cy="330" r="15" fill="#fff3cf" mask="url(#imoon)"/>':'<circle cx="640" cy="360" r="70" fill="url(#iglowday)"/><circle cx="640" cy="360" r="30" fill="#fff4d2"/><g fill="#fff" opacity=".85" class="cloud"><ellipse cx="360" cy="330" rx="46" ry="12"/><ellipse cx="385" cy="320" rx="26" ry="14"/></g><g fill="#fff" opacity=".7" class="cloud c2"><ellipse cx="760" cy="300" rx="50" ry="11"/><ellipse cx="780" cy="291" rx="24" ry="12"/></g>'}
<ellipse cx="500" cy="500" rx="300" ry="110" fill="url(#iglow${mode})" opacity="${dusk?.9:.5}"/>
<g fill="${far}">${farh}<path d="M0 480Q150 455 300 470T600 462T1000 470V520H0Z"/></g>
<g fill="none" stroke="${farH}" stroke-width="3"><path d="M820 520V420M960 520V420"/><path d="M780 470Q820 420 890 470Q960 420 1010 470" stroke-width="1.6"/><path d="M760 478H1010" stroke-width="5"/></g>
<g fill="${sil}" opacity=".78">${houses}</g>${win}
<g fill="${sil}">
 <rect x="185" y="476" width="92" height="44"/>${dome(231,478,36,30,1)}${dome(196,486,12,9)}${dome(266,486,12,9)}
 ${minaret(176,412,520,6)}${minaret(286,412,520,6)}
 <rect x="408" y="468" width="184" height="52"/><rect x="434" y="450" width="132" height="24"/>
 ${dome(500,456,64,54,1)}${dome(446,472,32,24)}${dome(554,472,32,24)}${dome(420,488,17,13,1)}${dome(580,488,17,13,1)}${dome(400,500,11,8)}${dome(600,500,11,8)}
 ${minaret(378,330,520,9)}${minaret(622,330,520,9)}${minaret(404,362,520,8)}${minaret(596,362,520,8)}${minaret(350,392,520,7)}${minaret(650,392,520,7)}
 <g transform="translate(770 0)"><rect x="-17" y="414" width="34" height="106"/><rect x="-21" y="410" width="42" height="9"/><path d="M-19 411L0 368L19 411Z"/><rect x="-1" y="356" width="2" height="13"/>${dusk?'<g fill="#ffd27a" opacity=".85"><rect x="-10" y="426" width="4" height="7"/><rect x="-2" y="426" width="4" height="7"/><rect x="6" y="426" width="4" height="7"/></g>':''}</g>
</g>
<g fill="${dusk?'#ffffff':'#ffffff'}" opacity="${dusk?.06:.16}"><path d="M436 456A64 54 0 0 1 500 402V456Z"/><path d="M414 472A32 24 0 0 1 446 448V472Z"/><path d="M522 472A32 24 0 0 1 554 448V472Z"/></g>
<g fill="${dusk?'#2a1f38':'#a796b3'}">${[450,466,482,498,514,530,546].map(x=>`<path d="M${x} 468v-6a3 3 0 0 1 6 0v6z"/>`).join('')}${[420,436,452,468,532,548,564,580].map(x=>`<path d="M${x} 512v-9a3.5 3.5 0 0 1 7 0v9z"/>`).join('')}<rect x="408" y="470" width="184" height="3"/></g>
${dusk?`<g fill="#ffd27a" opacity=".7"><rect x="430" y="500" width="4" height="7"/><rect x="470" y="500" width="4" height="7"/><rect x="526" y="500" width="4" height="7"/><rect x="566" y="500" width="4" height="7"/></g>`:''}
<rect y="518" width="1000" height="104" fill="url(#isea${mode})"/>
${streaks}${waves}
<g transform="translate(292 0)"><ellipse cx="0" cy="566" rx="34" ry="8" fill="${dusk?'#2a2540':'#7d7466'}"/><rect x="-20" y="542" width="34" height="22" fill="${dusk?'#3a2b4c':'#efe4cf'}"/><rect x="8" y="520" width="12" height="44" fill="${dusk?'#3a2b4c':'#efe4cf'}"/><path d="M6 521L14 502L22 521Z" fill="${dusk?'#3a2b4c':'#a6564a'}"/><path d="M-22 543L-3 532L16 543Z" fill="${dusk?'#3a2b4c':'#a6564a'}"/>${dusk?'<rect x="12" y="528" width="3" height="5" fill="#ffd27a"/>':''}</g>
<g class="ferry2"><g transform="translate(0 586)"><path d="M0 0h64l-7 11H6Z" fill="${dusk?'#1b2238':'#2b2d3a'}"/><rect x="8" y="-11" width="48" height="11" rx="2" fill="${dusk?'#e9e2d3':'#fff'}"/><rect x="16" y="-19" width="30" height="8" rx="2" fill="${dusk?'#e9e2d3':'#fff'}"/><rect x="28" y="-29" width="7" height="10" fill="#f2b134"/><rect x="28" y="-31" width="7" height="3" fill="#1b2238"/>${dusk?'<g fill="#ffd27a"><rect x="13" y="-8" width="4" height="3"/><rect x="22" y="-8" width="4" height="3"/><rect x="31" y="-8" width="4" height="3"/><rect x="40" y="-8" width="4" height="3"/></g>':''}</g></g>
${gulls(dusk?400:390,5,dusk?'#f6efe3':'#ffffff')}
<rect y="618" width="1000" height="82" fill="${dusk?'#c9a77c':'#ead2a4'}"/>
<rect y="618" width="1000" height="22" fill="url(#itile${mode})"/>
<path d="M0 641h1000" stroke="#1f4f8f" stroke-width="3"/>
<g fill="${dusk?'#b89467':'#dcc08c'}" opacity=".6"><path d="M0 670h1000v2H0zM0 690h1000v2H0z"/></g>
${lamp(338,dusk)}${lamp(662,dusk)}${tulipPot(260)}${tulipPot(740)}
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
<ellipse cx="500" cy="640" rx="54" ry="11" fill="#6b4a2f" opacity=".6"/><ellipse cx="500" cy="636" rx="44" ry="7" fill="#8a6440" opacity=".7"/>
${extra||''}
</svg>`}

/* Yolculuk haritası (Kore → İstanbul), 600×600, ortalanır */
function mapSVG(lab,extra){
 const mt=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0L-4 -30L4 -18L12 -28L26 0Z" fill="#9b8f7d"/><path d="M-4 -30L-9 -22L-5 -20L-1 -24L4 -18L0 -26Z" fill="#fff"/><path d="M12 -28L8 -20L12 -18L15 -22Z" fill="#fff"/></g>`;
 const dune=(x,y)=>`<path d="M${x-30} ${y}Q${x-12} ${y-14} ${x} ${y-12}Q${x+16} ${y-12} ${x+30} ${y}Z" fill="#e9c784"/>`;
 const camel=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#8a5a3a"><path d="M-12 0v-8q-2-10 6-12q4-8 8 0q4-6 8 0h3l3-6h4l-1 4-4 8v14h-2v-8h-10v8h-2v-8h-6v8z"/></g>`;
 const tree=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-1.5" y="-4" width="3" height="6" fill="#6b4a2a"/><circle cx="0" cy="-8" r="6" fill="#5e9a5a"/></g>`;
 return `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="mwave" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M4 12q6-5 12 0" stroke="#9cd0e6" stroke-width="1.6" fill="none"/></pattern></defs>
<rect x="-400" y="-400" width="1400" height="1400" fill="#7ec0dc"/><rect x="-400" y="-400" width="1400" height="1400" fill="url(#mwave)" opacity=".7"/>
<path d="M-60 120Q60 70 170 100T360 80T560 100L640 140V300Q600 320 560 300Q540 330 520 320L505 350Q480 360 470 330Q440 300 400 320Q330 360 270 330Q220 350 170 320Q120 340 90 320Q60 300 20 310Q-20 300 -60 310Z" fill="#e8dcb5"/>
<path d="M500 300Q520 310 524 330Q532 350 520 380Q512 400 520 420L508 426Q498 400 496 380Q486 350 500 300Z" fill="#cfe3a6"/>
<path d="M-60 330Q0 318 60 326Q100 330 120 350Q110 380 70 384Q20 392 -60 380Z" fill="#cfe3a6"/>
<path d="M30 300Q60 290 100 296Q120 306 110 318Q80 324 50 318Z" fill="#7ec0dc"/>
<path d="M-60 300Q-10 292 20 304" stroke="#7ec0dc" stroke-width="6" fill="none"/>
<ellipse cx="150" cy="210" rx="26" ry="40" fill="#7ec0dc"/>
<g opacity=".9">${dune(260,240)}${dune(300,250)}${dune(230,262)}${camel(270,262,.9)}${camel(292,264,.75)}</g>
${mt(380,180,1.3)}${mt(420,190,1)}${mt(350,195,.9)}${mt(460,170,1.1)}${mt(210,160,.9)}${mt(90,200,.8)}
${tree(470,280)}${tree(440,290)}${tree(120,250)}${tree(540,250)}${tree(70,265)}
<g transform="translate(512 362)"><path d="M-14 0Q-12 -8 -8 -12L-4 -18H4L8 -12Q12 -8 14 0Q8 -2 6 -6H-6Q-8 -2 -14 0Z" fill="#3e4652"/><rect x="-6" y="-6" width="12" height="8" fill="#f6efe0"/></g>
<g transform="translate(78 334)" fill="#5a4670"><rect x="-10" y="-6" width="20" height="8"/><path d="M-9 -6A9 8 0 0 1 9 -6Z"/><rect x="-15" y="-22" width="2.6" height="24"/><rect x="12.4" y="-22" width="2.6" height="24"/><path d="M-15.5 -22l1.8 -6 1.8 6zM12 -22l1.8 -6 1.8 6z"/></g>
<path id="mroute" d="M512 352C470 230 360 140 270 150C170 160 110 240 82 318" fill="none"/>
<path d="M512 352C470 230 360 140 270 150C170 160 110 240 82 318" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" class="mdash"/>
<g font-family="Nunito,'Noto Sans KR',sans-serif" font-weight="900" font-size="17" text-anchor="middle"><g transform="translate(528 400)"><rect x="-38" y="-16" width="76" height="24" rx="12" fill="#c0392b"/><text y="2" fill="#fff">${lab[0]}</text></g><g transform="translate(78 362)"><rect x="-48" y="-16" width="96" height="24" rx="12" fill="#1f4f8f"/><text y="2" fill="#fff">${lab[1]}</text></g></g>
<g class="mcloud" fill="#fff" opacity=".85"><ellipse cx="330" cy="110" rx="40" ry="11"/><ellipse cx="350" cy="100" rx="22" ry="11"/><ellipse cx="150" cy="140" rx="30" ry="8"/></g>
${extra||''}
</svg>`}


/* Hikâye karakterleri: Ayşe ve Mehmet (ayakları y=0'da) · pose: stand|wave|book|can|cheer */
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

window.DSC={istSVG,koreaSVG,mapSVG,tileDefs,person};
})();
