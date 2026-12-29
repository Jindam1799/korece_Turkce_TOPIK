/* 캐릭터 그림: 진담중국어 '중국어덩어리의 숲'(jindam_forest_student_hsk3.0)의 식물 친구 그림을 그대로 가져왔어요. */
(function(){
let profile={routes:{},branches:{}};const EDITION='student';const STUDENT_BG='x';
  const GROWTH = {
    petal:{name:'마음꽃',icon:'🌷',routes:[
      {id:'sunflower',name:'햇살의 길',final:'황금 해바라기',gift:'햇살 보석',badge:'☀️'},
      {id:'rose',name:'우아함의 길',final:'여왕 장미',gift:'장미 보석',badge:'🌹'},
      {id:'hibiscus',name:'용기의 길',final:'용감한 무궁화',gift:'용기 보석',badge:'🌺'}
    ]},
    mushroom:{name:'마음송이',icon:'🍄',routes:[
      {id:'matsutake',name:'든든함의 길',final:'대왕 송이버섯',gift:'숲의 보석',badge:'🌲'},
      {id:'horn',name:'멋쟁이의 길',final:'멋쟁이 뿔버섯',gift:'뿔 보석',badge:'🔶'},
      {id:'reishi',name:'윤기의 길',final:'잘생긴 영지버섯',gift:'호박 보석',badge:'🟠'}
    ]},
    succulent:{name:'마음담이',icon:'🪴',routes:[
      {id:'undulata',name:'물결의 길',final:'거대한 온두라타',gift:'물결 보석',badge:'💧'},
      {id:'euphorbia',name:'새침함의 길',final:'새침한 괴마옥',gift:'잎새 보석',badge:'🍃'},
      {id:'cactus',name:'끈기의 길',final:'끈질긴 칵투스',gift:'사막 보석',badge:'🌵'}
    ]}
  };
  const STUDENT_PETS=['clover','berry','tree'];
  // 체험판(무료판)은 마음꽃·마음송이 두 갈래만 고를 수 있어요. 이미 마음담이를 키우던 친구는 그대로 키워요.
  const FREE_LOCKED=EDITION==='free'?['succulent',...STUDENT_PETS]:STUDENT_PETS;
  const FREE_LEGACY=new Set();
  if(EDITION==='free')try{for(let i=0;i<3;i++){const f=JSON.parse(localStorage.getItem(forestKey(i))||'null')?.family;if(f==='succulent')FREE_LEGACY.add(f);}}catch{}
  const petAllowed=pet=>!FREE_LOCKED.includes(pet)||Boolean(STUDENT_BG)||FREE_LEGACY.has(pet);
  Object.assign(GROWTH,{
    clover:{name:'마음잎',icon:'🍀',routes:[
      {id:'lucky',name:'행운의 길',final:'행운의 네잎클로버',gift:'행운 보석'},
      {id:'silver',name:'달빛의 길',final:'달빛 은빛클로버',gift:'달빛 보석'},
      {id:'crimson',name:'다정함의 길',final:'다정한 붉은토끼풀',gift:'다정 보석'}]},
    berry:{name:'마음열매',icon:'🍓',routes:[
      {id:'strawberry',name:'달콤함의 길',final:'달콤한 왕딸기',gift:'딸기 보석'},
      {id:'blueberry',name:'별빛의 길',final:'별빛 블루베리',gift:'별빛 보석'},
      {id:'raspberry',name:'생기의 길',final:'생기 가득 산딸기',gift:'생기 보석'}]},
    tree:{name:'마음나무',icon:'🌳',routes:[
      {id:'oak',name:'든든함의 길',final:'든든한 참나무',gift:'참나무 보석'},
      {id:'willow',name:'바람의 길',final:'바람결 버드나무',gift:'바람 보석'},
      {id:'ginkgo',name:'황금빛의 길',final:'황금빛 은행나무',gift:'은행 보석'}]}
  });
  // Lv.15 두 갈래(이름) → Lv.20 최종 진화(최종 이름). 나무 '바람의 길'에는 대나무가 있어요.
  const ROUTE_BRANCHES={
    sunflower:[['twinsun','당당한 라플레시아','태양을 삼킨 타이탄 아룸'],['moonflower','날렵한 극락조화','해를 품은 부상목']],
    rose:[['crimsonrose','배고픈 파리지옥','태고의 거대 벌레잡이통풀'],['bluerose','째깍째깍 시계꽃','하늘에서 내린 만다라화']],
    hibiscus:[['hongdansim','고요한 연꽃','천년 잠에서 깬 아라홍련'],['baekdansim','나풀나풀 호접란','일곱 보석 칠보수']],
    matsutake:[['goldmatsutake','신비한 동충하초','산신령의 천년 산삼'],['twinmatsutake','레이스 두른 망태버섯','춤추는 요정의 고리']],
    horn:[['firehorn','반짝이는 야광버섯','태고의 거인 프로토택사이트'],['icehorn','퐁퐁 뿜는 먼지버섯','만년설 속 천산 설련화']],
    reishi:[['redreishi','단단한 말굽버섯','진시황이 찾던 불로초'],['nightreishi','수줍은 먹물버섯','한밤의 도깨비불 버섯']],
    undulata:[['pinkwave','통통한 에케베리아','천년을 사는 웰위치아'],['silverwave','동글동글 녹영','고생대의 칼라미테스']],
    euphorbia:[['bloomeuphorbia','뜨거운 사막의 장미','거꾸로 선 바오밥나무'],['violeteuphorbia','돌인 척하는 리톱스','최초의 식물 쿡소니아']],
    cactus:[['bloomcactus','폭신한 토끼귀 선인장','용의 피를 품은 용혈수'],['goldcactus','달밤의 월하미인','삼천 년에 한 번 피는 우담바라']],
    lucky:[['fiveleaf','사랑스러운 사랑초','신화 속 황금사과나무'],['goldclover','돌돌 말린 고사리 새순','공룡 시대의 나무고사리']],
    silver:[['starclover','용감한 에델바이스','오천 살 브리슬콘 소나무'],['frostclover','알록달록 수국','쥐라기의 아라우카리아']],
    crimson:[['bouquetclover','보송보송 토끼꼬리풀','바람을 타는 소원 민들레'],['ringclover','다정한 금낭화','두 나무가 하나 된 연리지']],
    strawberry:[['whiteberry','등불 든 꽈리','신선의 천도복숭아'],['berryfield','줄무늬 수박 덩굴','흥부네 보물 박넝쿨']],
    blueberry:[['violetberry','주렁주렁 포도 덩굴','억만 년을 견딘 소철'],['frostberry','폭신폭신 목화','하늘을 덮는 구름 목화']],
    raspberry:[['goldraspberry','멋쟁이 파인애플','하늘까지 닿은 콩나무'],['blackberry','화끈한 고추','봉황이 깃든 봉황목']],
    oak:[['elderoak','팔 벌린 반얀나무','세상을 떠받친 세계수'],['maple','붉게 물든 단풍나무','마을을 지키는 천년 당산나무']],
    willow:[['bamboo','곧게 뻗은 대나무','백 년 만에 꽃핀 대나무숲'],['weepingcherry','화사한 벚나무','하늘이 내린 신단수']],
    ginkgo:[['elderginkgo','키다리 메타세쿼이아','석탄기의 거인 인목'],['moonginkgo','향기로운 매화나무','달나라 계수나무']]
  };
  for(const info of Object.values(GROWTH))for(const r of info.routes)r.branches=(ROUTE_BRANCHES[r.id]||[]).map(([id,name,final])=>({id,name,final}));
  const routeFor=(pet,routes)=>GROWTH[pet]?.routes.find(r=>r.id===routes?.[pet]);
  const branchFor=(pet,routes,branches)=>routeFor(pet,routes)?.branches.find(b=>b.id===branches?.[pet]);
  function safeBranches(raw,level,routes){
    const out={};
    if(level>=15)for(const [pet,rid] of Object.entries(routes||{})){const r=GROWTH[pet]?.routes.find(x=>x.id===rid);if(r&&r.branches.some(b=>b.id===raw?.[pet]))out[pet]=raw[pet];}
    return out;
  }
  function safeRoutes(raw,level){
    const routes={};
    if(level>=3)for(const [pet,info] of Object.entries(GROWTH))if(petAllowed(pet)&&info.routes.some(r=>r.id===raw?.[pet]))routes[pet]=raw[pet];
    return routes;
  }
  const growthStage=(level,route)=>level===1?0:level<3?1:level>=10&&route?4:level>=4?3:2;
  const displayPet=(pet,level)=>level===1?'seed':level===2||!GROWTH[pet]?'sprout':pet;
  function growthName(pet,routes,level,branches=profile.branches){
    if(level===1)return '마음씨';if(level===2||!GROWTH[pet])return '마음싹';
    const route=routeFor(pet,routes),br=branchFor(pet,routes,branches);
    if(level>=20&&br)return br.final;
    if(level>=15&&br)return br.name;
    return level>=10&&route?route.final:level>=4?'쑥쑥 자라는 '+GROWTH[pet].name:GROWTH[pet].name;
  }
  const branchOf=(pet,route,level,adult,branch)=>branch!==undefined?branch:(level>=15&&adult&&profile?.routes?.[pet]===route?profile.branches?.[pet]:null);
  const legendForm=(br,level)=>br&&level>=15&&LEGEND.forms[br]?LEGEND.forms[br][level>=20?'l20':'l15']:null;
  function plantGeometry(pet,route,level,branch){
    const family=displayPet(pet,level),adult=level>=10&&Boolean(route);
    const form=adult?legendForm(branchOf(pet,route,level,adult,branch),level):null;
    // Lv.15 → 19: 한 레벨마다 조금씩 커져요. Lv.20은 가장 커요.
    if(form)return {family,adult,scale:level>=20?1:0.84+0.04*(level-15),face:form.face,head:form.head,neck:form.neck,form};
    const scale=family==='seed'?0.7:family==='sprout'?0.8:adult?0.86+0.035*(Math.min(level,14)-10):0.63+0.045*(Math.min(level,9)-3);
    let face=[90,144],head=[90,105],neck=[90,171];
    if(family==='sprout'){face=[90,151];head=[90,102];neck=[90,174];}
    if(family==='petal'){face=[90,91];head=[90,35];neck=[90,142];}
    if(family==='mushroom'){face=adult&&route==='reishi'?[99,148]:[91,157];head=adult&&route==='horn'?[88,25]:[90,39];neck=[91,180];}
    if(family==='succulent'){face=adult&&route==='cactus'?[94,105]:[90,147];head=adult&&route==='cactus'?[94,26]:[90,39];neck=[92,177];}
    if(family==='clover'){face=[90,115];head=[90,53];neck=[90,147];}
    if(family==='berry'){face=[90,119];head=[90,65];neck=[90,156];}
    if(family==='tree'){face=[90,159];head=[90,44];neck=[90,181];}
    return {family,adult,scale,face,head,neck};
  }
  // Botanical-inspired SVG illustrations. Horn mushroom is a fictional form.
  // Cotyledon-like undulating leaves, caudex-and-leaf Euphorbia, and columnar cactus.
  // This is a game growth sequence, not a botanical life-cycle diagram.
  /* =================================================================
   * Lv.15 · Lv.20 변신 모습 (36가지)
   * 각 모습: face 얼굴 위치, head/neck 장식 위치, f15/f20 표정, draw(lv20) 그림
   * 표정 종류: sparkle 별빛눈 · star 별눈 · wink 윙크 · cool 여유 · sleepy 졸림
   *           fierce 씩씩 · heart 하트눈 · laugh 활짝 · surprise 놀람 · owl 부엉이 · panda 판다
   * ================================================================= */
  /* ── yeni çizim stili (sahnelerle aynı): kontur yok, katmanlı gölge + ışık + yaprak dokusu ── */
  const _n=v=>Number(Number(v).toFixed(1));
  function mixHex(a,b,t){const h=x=>{x=x.replace('#','');if(x.length===3)x=x.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(x.slice(i,i+2),16))};const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
  function shadeBlobs(arr,c,d){
    c=c||'#6f9e57';d=d&&d.startsWith('#')?d:mixHex(c,'#1d3320',.45);const L=mixHex(c,'#fffbe0',.38),L2=mixHex(c,'#fffbe0',.62);
    let dk='',md='',hl='',fl='';
    arr.forEach(([x,y,r],i)=>{dk+=`<circle cx="${_n(x+r*.05)}" cy="${_n(y+r*.16)}" r="${_n(r*1.03)}" fill="${d}"/>`;md+=`<circle cx="${_n(x)}" cy="${_n(y)}" r="${_n(r*.95)}" fill="${c}"/>`;
      hl+=`<circle cx="${_n(x-r*.24)}" cy="${_n(y-r*.3)}" r="${_n(r*.56)}" fill="${L}"/>`;
      for(let k=0;k<Math.max(2,Math.round(r/7));k++){const a=k*2.4+i,rr=r*(.25+.5*((k*37+i*11)%10)/10),fx=x+Math.cos(a)*rr,fy=y+Math.sin(a)*rr*.85;
        fl+=`<ellipse cx="${_n(fx)}" cy="${_n(fy)}" rx="${_n(r*.13)}" ry="${_n(r*.06)}" fill="${k%2?L2:d}" opacity="${k%2?.85:.45}" transform="rotate(${_n(a*57%180-90)} ${_n(fx)} ${_n(fy)})"/>`}});
    return `<g class="cnp">${dk}${md}${hl}${fl}</g>`}
  function shadeTrunk(x,top,bot,wt,wb,c,d){
    c=c||'#9a7a5a';d=d&&d.startsWith('#')?d:mixHex(c,'#2a1a10',.4);const hl=mixHex(c,'#fff3dc',.3);
    const l=x-wb/2,r=x+wb/2,mid=(top+bot)/2;
    const body=`M${_n(l-9)} ${bot}Q${_n(l+2)} ${_n(bot-5)} ${_n(l+3)} ${_n(bot-16)}Q${_n(x-wt/2-4)} ${_n(mid)} ${_n(x-wt/2)} ${top}H${_n(x+wt/2)}Q${_n(x+wt/2+4)} ${_n(mid)} ${_n(r-3)} ${_n(bot-16)}Q${_n(r-2)} ${_n(bot-5)} ${_n(r+9)} ${bot}Z`;
    const shade=`M${_n(x+wt*.12)} ${top}H${_n(x+wt/2)}Q${_n(x+wt/2+4)} ${_n(mid)} ${_n(r-3)} ${_n(bot-16)}Q${_n(r-2)} ${_n(bot-5)} ${_n(r+9)} ${bot}H${_n(x+wb*.18)}Q${_n(x+wb*.1)} ${_n(mid)} ${_n(x+wt*.12)} ${top}Z`;
    let bark='';for(let i=0;i<4;i++){const bx=x-wb*.32+i*wb*.2,by=top+(bot-top)*(.25+((i*29)%40)/100);bark+=`<path d="M${_n(bx)} ${_n(by)}q${_n(-2)} ${_n(8)} ${_n(1)} ${_n(16)}" stroke="${d}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>`}
    return `<path d="${body}" fill="${c}"/><path d="${shade}" fill="${d}" opacity=".35"/><path d="M${_n(x-wt*.28)} ${_n(top+6)}Q${_n(x-wb*.3)} ${_n(mid)} ${_n(x-wb*.28)} ${_n(bot-14)}" stroke="${hl}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>${bark}`}
  const LEGEND=(()=>{
    const n=v=>Number(Number(v).toFixed(1));
    // yeni stil: kalın koyu kontur yerine ince, yarı saydam kenar
    const at=(s,w)=>s&&s.includes('=')?s:s&&s!=='none'?` stroke="${s}" stroke-width="${n(w*.55)}" stroke-opacity=".5" stroke-linejoin="round"`:'';
    const E=(cx,cy,rx,ry,f,s,w,x='')=>`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${at(s,w)}${x}/>`;
    const C=(cx,cy,r,f,s,w,x='')=>`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${f}"${at(s,w)}${x}/>`;
    const P=(d,f,s,w,x='')=>`<path d="${d}" fill="${f}"${at(s,w)}${x}/>`;
    const L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
    const R=(x,y,w,h,r,f,s,sw)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${f}"${at(s,sw)}/>`;
    const G=(t,c)=>`<g transform="${t}">${c}</g>`;
    const op=o=>` opacity="${o}"`;
    const rot=(a,x,y)=>` transform="rotate(${n(a)} ${n(x)} ${n(y)})"`;
    const star=(x,y,r,f='#f6d66b',s='#fffbe8')=>P(`M${n(x)} ${n(y-r)}L${n(x+r*.28)} ${n(y-r*.28)}L${n(x+r)} ${n(y)}L${n(x+r*.28)} ${n(y+r*.28)}L${n(x)} ${n(y+r)}L${n(x-r*.28)} ${n(y+r*.28)}L${n(x-r)} ${n(y)}L${n(x-r*.28)} ${n(y-r*.28)}Z`,f,s,.8);
    const star5=(x,y,r,f='#f4c542',s='#b8871c')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+n(x+Math.cos(a)*rr)+' '+n(y+Math.sin(a)*rr);}return P(d+'Z',f,s,1.2);};
    const leaf=(x,y,a,s,f='#6f9e57',st='#416e42')=>G(`translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(s)})`,P('M0 0Q-24 -24 0 -58Q26 -26 0 0Z',f,st,1.4)+L('M0 -4V-50','#c9dca8',1.2));
    const cloud=(x,y,s,f='#ffffff',o=1)=>G(`translate(${n(x)} ${n(y)}) scale(${n(s)})`,C(-18,4,14,f)+C(0,-6,18,f)+C(20,2,15,f)+R(-30,2,62,16,8,f)).replace(/<g /,`<g opacity="${o}" `);
    const bloom=(x,y,r,f,c='#f3cf5a',k=5)=>{let o='';for(let i=0;i<k;i++){const a=i*2*Math.PI/k-Math.PI/2;o+=C(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9,r*.7,f,'#ffffff',.6);}return o+C(x,y,r*.55,c);};
    const heart=(x,y,s,f)=>P(`M${n(x)} ${n(y+s*.9)}C${n(x-s*1.6)} ${n(y-s*.1)} ${n(x-s*.7)} ${n(y-s*1.3)} ${n(x)} ${n(y-s*.4)}C${n(x+s*.7)} ${n(y-s*1.3)} ${n(x+s*1.6)} ${n(y-s*.1)} ${n(x)} ${n(y+s*.9)}Z`,f);
    const note=(x,y,f='#5a4a8a')=>E(x,y,4,3,f,'',0,rot(-20,x,y))+L(`M${n(x+3.5)} ${n(y-1)}V${n(y-15)}l6 3`,f,1.6);
    const shadow=(w=58)=>E(90,194,w,6,'#35503a','',0,op(.18));
    const sparkleSet=()=>star(20,30,7)+star(160,22,6)+star(166,128,5)+star(12,118,5)+star(92,6,5);

    /* ---------- 표정 ---------- */
    const INK='#2f3a28';
    // 얼굴은 마음씨·마음잎처럼 작고 자연스럽게: 작은 점 눈 + 작은 입. 표정만 살짝 달라요.
    function face(style,fx,fy,s=1,ink=INK){
      const d=10*s,r=2.4*s,hl=ink===INK?'#ffffff':'#3a2a2a';
      const eye=(x)=>E(x,fy,r,r*1.15,ink)+C(x-r*.35,fy-r*.45,r*.36,hl,'',0,op(.9));
      const eyes=eye(fx-d)+eye(fx+d);
      const arcs=(up=true)=>L(`M${n(fx-d-3*s)} ${n(fy+(up?1:-1)*s)}q${n(3*s)} ${n((up?-4:4)*s)} ${n(6*s)} 0M${n(fx+d-3*s)} ${n(fy+(up?1:-1)*s)}q${n(3*s)} ${n((up?-4:4)*s)} ${n(6*s)} 0`,ink,1.9*s);
      const smile=(w=4)=>L(`M${n(fx-w*s)} ${n(fy+6.5*s)}Q${n(fx)} ${n(fy+10.5*s)} ${n(fx+w*s)} ${n(fy+6.5*s)}`,ink,1.9*s);
      const open=()=>P(`M${n(fx-4.5*s)} ${n(fy+6*s)}Q${n(fx)} ${n(fy+13*s)} ${n(fx+4.5*s)} ${n(fy+6*s)}Z`,ink===INK?'#7a2f28':'#ffb9a4','',0);
      switch(style){
        case 'laugh':case 'star':return arcs(true)+open();
        case 'wink':return L(`M${n(fx-d-3*s)} ${n(fy+1*s)}q${n(3*s)} ${n(-4*s)} ${n(6*s)} 0`,ink,1.9*s)+eye(fx+d)+smile(4);
        case 'sleepy':return arcs(false)+E(fx,fy+8*s,1.8*s,2.2*s,ink===INK?'#7a2f28':'#ffb9a4');
        case 'cool':return L(`M${n(fx-d-3*s)} ${n(fy-1*s)}h${n(6*s)}M${n(fx+d-3*s)} ${n(fy-1*s)}h${n(6*s)}`,ink,1.4*s)+eyes+smile(3.5);
        case 'fierce':return L(`M${n(fx-d-3.5*s)} ${n(fy-5*s)}l${n(6*s)} ${n(2*s)}M${n(fx+d+3.5*s)} ${n(fy-5*s)}l${n(-6*s)} ${n(2*s)}`,ink,1.6*s)+eyes+smile(4);
        case 'surprise':return eyes+E(fx,fy+8*s,2*s,2.6*s,ink===INK?'#7a2f28':'#ffb9a4');
        case 'heart':return eyes+smile(4)+heart(fx+d+8*s,fy-6*s,2.2*s,'#ef8aa0');
        case 'sparkle':return eyes+smile(4)+star(fx+d+9*s,fy-8*s,3*s,'#fff3b0','#e8c85a');
        default:return eyes+smile(4);
      }
    }

    /* ---------- 식물 변신 (Lv.15 신기한 식물 → Lv.20 고대·전설의 식물) ---------- */
    const trunk=(x,top,bot,wt,wb,c,d)=>shadeTrunk(x,top,bot,wt,wb,c,d);
    const petal=(cx,cy,r0,len,w,ang,f,s,sw=1.2)=>E(cx,cy-r0-len/2,w,len/2,f,s,sw,rot(ang,cx,cy));
    const patch=()=>'';
    const blobs=(arr,c,d)=>shadeBlobs(arr,c,d);
    const soil=(c='#6b5238')=>E(90,193,58,6,c,'',0,op(.22));
    const stem=(d,c='#4f7d3a',w=5)=>L(d,c,w);
    const F={};
    const def=(id,l15,l20)=>F[id]={l15,l20};

    /* ===== 마음꽃 · 해바라기 ===== */
    // ── yeni stil yardımcıları (çiçekler) ──
    const dk=(c,t=.28)=>mixHex(c,'#1d1420',t),lt=(c,t=.45)=>mixHex(c,'#fffbe8',t);
    const nleaf=(x,y,an,sc,c='#6f9e57')=>G(`translate(${n(x)} ${n(y)}) rotate(${n(an)}) scale(${n(sc)})`,`<path d="M0 0Q-24 -26 0 -60Q26 -28 0 0Z" fill="${dk(c,.22)}"/><path d="M0 0Q-24 -26 0 -60Z" fill="${c}"/><path d="M0 -4Q-2 -30 0 -54" stroke="${lt(c,.5)}" stroke-width="1.6" fill="none"/>`);
    const sstem=(d,w=6,c='#4f7a3e')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${lt(c,.4)}" stroke-width="${n(w*.28)}" fill="none" stroke-linecap="round" opacity=".7" transform="translate(-1 0)"/>`;
    const ring=(cx,cy,k,len,w,c1,c2,off=0,sq=1)=>{let o='';for(let i=0;i<k;i++){const an=i*360/k+off;o+=`<g transform="rotate(${n(an)} ${cx} ${cy}) translate(${cx} ${cy}) scale(1 ${sq}) translate(${-cx} ${-cy})"><path d="M${cx} ${cy}C${n(cx-w)} ${n(cy-len*.35)} ${n(cx-w*.8)} ${n(cy-len*.95)} ${cx} ${n(cy-len)}C${n(cx+w*.8)} ${n(cy-len*.95)} ${n(cx+w)} ${n(cy-len*.35)} ${cx} ${cy}Z" fill="${c1}"/><path d="M${cx} ${n(cy-len*.15)}C${n(cx-w*.55)} ${n(cy-len*.45)} ${n(cx-w*.5)} ${n(cy-len*.88)} ${cx} ${n(cy-len*.93)}C${n(cx+w*.15)} ${n(cy-len*.8)} ${n(cx+w*.1)} ${n(cy-len*.45)} ${cx} ${n(cy-len*.15)}Z" fill="${c2}"/></g>`}return o};
    const water=(y=186,w=78)=>E(90,y,w,9,'#5fa8c8')+E(90,y-2,w-6,6,'#8fcbe0')+L(`M${90-w+20} ${y-2}h24M${90+10} ${y+2}h30`,'#d8f0f8',2);
    const pad=(x,y,r,c='#5f9a4e')=>`<path d="M${x} ${y}L${n(x+r*.9)} ${n(y-r*.35)}A${r} ${n(r*.42)} 0 1 1 ${n(x+r*.95)} ${n(y+r*.1)}Z" fill="${dk(c,.2)}"/><ellipse cx="${x}" cy="${n(y-2)}" rx="${n(r*.92)}" ry="${n(r*.36)}" fill="${c}"/><path d="M${x} ${n(y-2)}l${n(r*.9)} -2" stroke="${dk(c,.3)}" stroke-width="2"/>`;
    const gem=(x,y,r,c)=>`<path d="M${x} ${n(y-r)}L${n(x+r*.9)} ${n(y-r*.2)}L${x} ${n(y+r)}L${n(x-r*.9)} ${n(y-r*.2)}Z" fill="${c}"/><path d="M${x} ${n(y-r)}L${n(x+r*.9)} ${n(y-r*.2)}L${x} ${n(y-r*.05)}Z" fill="${lt(c,.55)}"/><path d="M${x} ${n(y+r)}L${n(x-r*.9)} ${n(y-r*.2)}L${x} ${n(y-r*.05)}Z" fill="${dk(c,.25)}"/>`;

    /* ===== 마음꽃 · 해바라기 ===== */
    def('twinsun',
      {name:'당당한 라플레시아',face:[90,128],head:[90,70],neck:[90,150],st:'surprise',draw(){let a=soil();
        a+=nleaf(30,186,-72,.5,'#6f8a4a')+nleaf(150,186,72,.5,'#6f8a4a');
        for(let i=0;i<5;i++){const an=i*72;a+=`<g transform="rotate(${an} 90 128) translate(90 128) scale(1 .78) translate(-90 -128)"><path d="M90 128C60 120 56 82 74 70C84 62 96 62 106 70C124 82 120 120 90 128Z" fill="#9a2a1c"/><path d="M90 124C66 116 62 86 76 76C86 68 96 68 104 76C118 86 114 116 90 124Z" fill="#c8402e"/>${[[78,86,5],[96,80,4],[88,96,6],[104,94,3.5],[74,104,3.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f5e6d8"/><circle cx="${x-1}" cy="${y-1}" r="${n(r*.45)}" fill="#fff"/>`).join('')}</g>`}
        a+=E(90,130,32,21,'#6e1a10')+E(90,126,27,16,'#a8382a')+E(90,124,22,12,'#f1d3c8');return a;}},
      {name:'태양을 삼킨 타이탄 아룸',face:[90,96],head:[90,14],neck:[90,138],st:'star',fs:1,draw(){let a=soil();
        a+=nleaf(26,192,-58,.95,'#6f9a52')+nleaf(154,192,58,.95,'#6f9a52');
        a+=`<path d="M18 122Q40 98 90 108Q140 98 162 122Q154 186 90 194Q26 186 18 122Z" fill="#3f6e32"/><path d="M24 124Q46 106 90 114Q134 106 156 124Q148 178 90 186Q32 178 24 124Z" fill="#5f8f48"/>`;
        for(let i=0;i<9;i++)a+=L(`M${34+i*14} 126Q${36+i*14} 160 ${46+i*10} 184`,'#7fae5a',1.6);
        a+=`<path d="M22 122Q40 100 90 110Q140 100 158 122Q150 140 90 146Q30 140 22 122Z" fill="#5a1630"/><path d="M30 122Q46 106 90 114Q134 106 150 122Q140 134 90 138Q40 134 30 122Z" fill="#8a2a4a"/><path d="M40 120Q60 110 84 114" stroke="#b44a6a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
        a+=`<path d="M70 130Q66 60 90 14Q114 60 110 130Z" fill="#c9a23a"/><path d="M74 130Q70 64 90 16Q96 60 92 130Z" fill="#ecd27a"/>`;
        for(let y=30;y<126;y+=9)for(let x=78;x<104;x+=8)if(Math.abs(x-90)<6+(y-16)*.2)a+=C(x+(y%18?4:0),y,1.3,'#b38a2a');
        return a;}});
    def('moonflower',
      {name:'날렵한 극락조화',face:[82,104],head:[96,40],neck:[82,126],st:'wink',draw(){let a=soil();
        a+=sstem('M82 192Q80 150 82 120',7)+nleaf(84,180,-40,1,'#4f8a4a')+nleaf(84,176,38,.9,'#6fa857');
        a+=`<path d="M48 96Q80 84 136 70Q120 96 82 112Q60 112 48 96Z" fill="#3f7a4a"/><path d="M52 96Q80 88 128 74Q114 94 82 106Q62 106 52 96Z" fill="#5f9a5a"/>`;
        a+=`<path d="M84 86L104 24L112 30L94 88Z" fill="#e8742a"/><path d="M90 84L120 30L128 38L98 88Z" fill="#f49a3a"/><path d="M96 84L136 44L142 54L102 90Z" fill="#ffb84a"/><path d="M100 86L148 64L150 74L104 92Z" fill="#f49a3a"/><path d="M92 84L122 40L128 44L112 70L134 74L100 90Z" fill="#3a5ab8"/><path d="M98 84L126 48L130 52L104 86Z" fill="#5a7ad8"/>`;
        return a;}},
      {name:'해를 품은 부상목',face:[90,150],head:[90,14],neck:[90,172],st:'star',draw(){let a='';
        a+=C(90,76,90,'#fff0b8','',0,op(.55))+soil();
        a+=L('M86 124Q60 100 38 86','#7a4a2a',7)+L('M94 120Q120 96 142 82','#7a4a2a',7)+L('M90 110Q90 70 92 46','#7a4a2a',6);
        a+=trunk(90,100,194,24,44,'#8a5a32');
        a+=blobs([[40,84,22],[62,54,24],[92,36,26],[122,52,24],[144,82,22],[90,78,28]],'#e0a030','#a8661a');
        for(const [x,y,r] of [[36,56,13],[70,30,12],[110,24,14],[146,52,13],[56,96,11],[124,98,11],[92,62,12],[90,10,10],[20,96,9],[160,96,9]])a+=C(x,y,r+7,'#ffd86a','',0,op(.35))+C(x,y,r,'#ffb02e')+C(x-r*.3,y-r*.3,r*.45,'#fff0a8');
        return a;}});

    /* ===== 마음꽃 · 장미 ===== */
    def('crimsonrose',
      {name:'배고픈 파리지옥',face:[90,108],head:[90,52],neck:[90,146],st:'fierce',draw(){let a=soil();
        a+=sstem('M90 192Q92 160 90 140',6)+nleaf(88,182,-64,.7,'#5f9a4e')+nleaf(92,182,64,.7,'#5f9a4e');
        const lobe=(sx)=>`<g transform="translate(90 120) scale(${sx} 1)"><path d="M0 0C-10 -20 -40 -44 -62 -34C-70 -10 -50 18 0 10Z" fill="#5f9a3a"/><path d="M-4 2C-12 -16 -36 -36 -54 -30C-60 -10 -44 12 -4 6Z" fill="#d9483c"/><path d="M-10 -4C-18 -16 -32 -28 -44 -26" stroke="#f08a7a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${-62+i*2} ${-32+i*6}l-8 -4" stroke="#e8f0c8" stroke-width="2.2" stroke-linecap="round"/>`).join('')}</g>`;
        a+=lobe(-1)+lobe(1)+E(90,124,18,8,'#9a2a24');return a;}},
      {name:'태고의 거대 벌레잡이통풀',face:[90,122],head:[90,36],neck:[90,160],st:'laugh',draw(){let a=soil();
        a+=L('M40 60Q70 40 90 50M140 60Q110 40 90 50','#5f8a3a',3)+nleaf(56,70,-70,.6,'#6f9e4a')+nleaf(124,70,70,.6,'#6f9e4a');
        const pit=(x,y,s,c)=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M-22 -40Q-30 0 -20 34Q0 48 20 34Q30 0 22 -40Z" fill="${dk(c,.2)}"/><path d="M-20 -38Q-26 0 -16 32Q-4 40 6 34Q-6 0 0 -38Z" fill="${c}"/><ellipse cx="0" cy="-40" rx="22" ry="7" fill="#7a1a24"/><ellipse cx="0" cy="-41" rx="18" ry="5" fill="#3a0a10"/><path d="M-22 -40Q0 -50 22 -40" stroke="#c84a5a" stroke-width="4" fill="none"/><path d="M-6 -46Q0 -66 22 -60Q18 -48 6 -46Z" fill="#8ab84a"/>${[-10,-2,8].map(xx=>`<circle cx="${xx}" cy="${10+xx}" r="3" fill="#c84a5a" opacity=".6"/>`).join('')}`);
        a+=pit(90,134,1.6,'#a8c85a')+pit(36,118,.7,'#c8b04a')+pit(146,126,.75,'#d07a4a')+L('M48 92Q60 80 70 90M132 98Q120 84 112 92','#5f8a3a',2);return a;}});
    def('bluerose',
      {name:'째깍째깍 시계꽃',face:[90,92],head:[90,38],neck:[90,128],st:'sparkle',draw(){let a=soil();
        a+=sstem('M90 192Q96 150 90 120',6)+nleaf(92,170,-62,.75)+nleaf(90,158,60,.65,'#7cab5f');
        a+=ring(90,92,10,46,12,'#dcd2f0','#f4f0fb',18,1)+`<circle cx="90" cy="92" r="30" fill="#5a3a8a"/>`;
        for(let i=0;i<40;i++){const an=i*9*Math.PI/180;a+=L(`M${n(90+Math.cos(an)*12)} ${n(92+Math.sin(an)*12)}L${n(90+Math.cos(an)*30)} ${n(92+Math.sin(an)*30)}`,i%2?'#8a6ad0':'#f4f0fb',1.4)}
        a+=C(90,92,12,'#c8e8a8')+C(90,92,7,'#8ab85a');for(let i=0;i<5;i++){const an=i*72*Math.PI/180;a+=C(90+Math.cos(an)*9,92+Math.sin(an)*9,2.6,'#f0c84e')}return a;}},
      {name:'하늘에서 내린 만다라화',face:[90,98],head:[90,30],neck:[90,138],st:'sparkle',draw(){let a='';
        a+=C(90,98,86,'#f4ecff','',0,op(.6))+soil('#8a7aa8');
        a+=ring(90,98,12,72,15,'#c9b6ea','#ece4fb',0,1)+ring(90,98,12,54,12,'#e0d4f6','#faf6ff',15,1)+ring(90,98,8,32,9,'#f6e9a8','#fffbe0',0,1);
        a+=C(90,98,16,'#f2d66a')+C(86,94,6,'#fff6c8');
        for(const [x,y,r] of [[22,40,4],[160,30,5],[150,150,4],[24,150,5],[40,190,3],[140,190,4]])a+=ring(x,y,5,r*3,r,'#e6dcf8','#fff',0,1);return a;}});

    /* ===== 마음꽃 · 무궁화 ===== */
    def('hongdansim',
      {name:'고요한 연꽃',face:[90,98],head:[90,34],neck:[90,132],st:'laugh',draw(){let a=water();
        a+=pad(42,176,26)+pad(140,180,22,'#6fa85a')+sstem('M90 180Q92 160 90 140',5,'#5f8a4a');
        a+=ring(90,128,7,62,17,'#e88aa8','#fbd3df',0,1)+ring(90,128,6,46,14,'#f4a9bf','#fde6ee',30,1);
        a+=`<path d="M60 128Q90 140 120 128Q110 146 90 146Q70 146 60 128Z" fill="#c95a80"/>`+C(90,106,13,'#f2d06a')+C(87,103,5,'#fff2b8');return a;}},
      {name:'천년 잠에서 깬 아라홍련',face:[90,96],head:[90,26],neck:[90,132],st:'star',draw(){let a=C(90,98,88,'#fff0f4','',0,op(.5))+water(186,86);
        a+=pad(34,178,30)+pad(148,182,26,'#6fa85a')+pad(70,192,16,'#4f8a44');
        a+=ring(90,132,9,78,20,'#e08aa6','#f8ccd8',0,1)+ring(90,132,9,60,16,'#ecaac0','#fde4ec',20,1)+ring(90,132,6,40,12,'#f6c4d4','#fff2f6',0,1);
        a+=`<ellipse cx="90" cy="104" rx="16" ry="10" fill="#c8b05a"/><ellipse cx="90" cy="102" rx="13" ry="7" fill="#e8d07a"/>${[-8,-3,2,7].map(x=>`<circle cx="${90+x}" cy="101" r="1.6" fill="#8a7a3a"/>`).join('')}`;
        for(const [x,y] of [[30,60],[150,50],[160,120]])a+=star(x,y,5);return a;}});
    def('baekdansim',
      {name:'나풀나풀 호접란',face:[96,88],head:[96,42],neck:[96,120],st:'sparkle',draw(){let a=soil();
        a+=`<path d="M60 194Q50 182 66 176Q96 170 120 178Q130 186 120 194Z" fill="#8a6a4a"/>`+nleaf(70,186,-80,.8,'#3f7a4a')+nleaf(110,186,80,.8,'#4f8a5a');
        a+=sstem('M88 180Q80 120 96 92Q110 70 130 60',3.5,'#5f7a4a');
        const orc=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M0 0C-26 -16 -34 -36 -18 -40C-6 -42 0 -26 0 -14C0 -26 6 -42 18 -40C34 -36 26 -16 0 0Z" fill="#f0dcec"/><path d="M0 0C-30 2 -40 18 -28 26C-16 32 -6 14 0 4C6 14 16 32 28 26C40 18 30 2 0 0Z" fill="#fbf2f8"/><path d="M-8 2Q0 22 8 2Q4 10 0 12Q-4 10 -8 2Z" fill="#c84a8a"/><circle cx="0" cy="-2" r="4" fill="#f6d66a"/>`);
        a+=orc(96,88,1.15)+orc(130,58,.6)+orc(60,124,.55)+C(144,52,4,'#e8d0e4')+C(150,58,3,'#e8d0e4');return a;}},
      {name:'일곱 보석 칠보수',face:[90,150],head:[90,14],neck:[90,172],st:'star',draw(){let a=C(90,84,90,'#f4f0ff','',0,op(.6))+soil('#8a8aa8');
        for(const d of ['M88 120Q62 96 40 86','M92 116Q118 92 140 82','M90 104Q88 70 70 44','M90 104Q94 70 112 40','M86 92Q60 70 44 50','M94 92Q120 70 136 52'])a+=L(d,'#c8c4dc',6)+L(d,'#eeeaf8',2);
        a+=shadeTrunk(90,100,194,22,42,'#bdb8d4','#8a84a8');
        [[40,86,'#e84a5a'],[70,44,'#f08a3a'],[112,40,'#f2c84a'],[140,82,'#5ac46a'],[44,50,'#4a9ae8'],[136,52,'#5a5ad8'],[90,24,'#b05ad8']].forEach(([x,y,c])=>{a+=C(x,y,14,c,'',0,op(.18))+gem(x,y,10,c)});
        for(let i=0;i<10;i++)a+=star(20+(i*37)%140,20+((i*29)%120),3,'#fff','#e8e0ff');return a;}});

    // ── yeni stil: mantar yardımcıları ──
    const mstem=(x,top,bot,wt,wb,c='#ece0c4')=>`<path d="M${n(x-wt/2)} ${top}Q${n(x-wb/2-2)} ${n((top+bot)/2)} ${n(x-wb/2)} ${bot}Q${x} ${bot+6} ${n(x+wb/2)} ${bot}Q${n(x+wb/2+2)} ${n((top+bot)/2)} ${n(x+wt/2)} ${top}Z" fill="${c}"/><path d="M${n(x+wt*.1)} ${top}Q${n(x+wb*.2)} ${n((top+bot)/2)} ${n(x+wb*.25)} ${bot+3}Q${n(x+wb/2)} ${bot+1} ${n(x+wb/2)} ${bot}Q${n(x+wb/2+2)} ${n((top+bot)/2)} ${n(x+wt/2)} ${top}Z" fill="${dk(c,.15)}"/><path d="M${n(x-wt*.3)} ${top+6}Q${n(x-wb*.35)} ${n((top+bot)/2)} ${n(x-wb*.32)} ${bot-6}" stroke="${lt(c,.6)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`;
    const mcap=(x,y,w,h,c,spots)=>{let o=`<path d="M${n(x-w)} ${y}Q${n(x-w*.95)} ${n(y-h)} ${x} ${n(y-h)}Q${n(x+w*.95)} ${n(y-h)} ${n(x+w)} ${y}Q${x} ${n(y+h*.22)} ${n(x-w)} ${y}Z" fill="${dk(c,.25)}"/><path d="M${n(x-w*.94)} ${n(y-2)}Q${n(x-w*.88)} ${n(y-h*.94)} ${x} ${n(y-h*.94)}Q${n(x+w*.88)} ${n(y-h*.94)} ${n(x+w*.94)} ${n(y-2)}Q${x} ${n(y+h*.12)} ${n(x-w*.94)} ${n(y-2)}Z" fill="${c}"/><path d="M${n(x-w*.7)} ${n(y-h*.35)}Q${n(x-w*.6)} ${n(y-h*.82)} ${n(x-w*.05)} ${n(y-h*.86)}Q${n(x-w*.45)} ${n(y-h*.65)} ${n(x-w*.5)} ${n(y-h*.2)}Z" fill="${lt(c,.4)}" opacity=".8"/>`;
      if(spots)for(const [dx,dy,r] of [[-.5,-.45,.11],[0,-.7,.13],[.48,-.42,.1],[-.2,-.25,.08],[.25,-.2,.07]])o+=`<ellipse cx="${n(x+dx*w)}" cy="${n(y+dy*h)}" rx="${n(r*w)}" ry="${n(r*w*.75)}" fill="${spots}"/>`;return o};
    const gills=(x,y,w,c='#efe2c4')=>`<path d="M${n(x-w*.94)} ${y}Q${x} ${n(y-6)} ${n(x+w*.94)} ${y}Q${x} ${n(y+12)} ${n(x-w*.94)} ${y}Z" fill="${c}"/>`+Array.from({length:12},(_,i)=>{const gx=x-w*.85+i*w*1.7/11;return `<path d="M${x} ${n(y+6)}L${n(gx)} ${n(y+1)}" stroke="${dk(c,.2)}" stroke-width=".9"/>`}).join('');

    /* ===== 마음송이 ===== */
    def('goldmatsutake',
      {name:'신비한 동충하초',face:[90,146],head:[90,30],neck:[90,166],st:'wink',draw(){let a=soil();
        a+=`<path d="M60 194Q56 160 76 150Q90 140 104 150Q124 160 120 194Z" fill="#c9a26a"/><path d="M66 194Q64 162 80 154Q90 148 100 154Q90 170 92 194Z" fill="#e4c38a"/>`;
        for(let i=0;i<6;i++)a+=L(`M${70+i*8} ${156+(i%2)*2}h6`,'#a8844a',1.4);
        for(const [x,t,c] of [[90,34,'#f08a2a'],[70,62,'#e8742a'],[110,58,'#f49a3a'],[56,96,'#f08a2a'],[124,92,'#e8742a']]){a+=`<path d="M${x} 150Q${x+(x-90)*.2} ${(t+150)/2} ${x} ${t}" stroke="${dk(c,.2)}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M${x} 148Q${x+(x-90)*.2} ${(t+150)/2} ${x} ${t}" stroke="${c}" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M${x-1.5} ${t+4}V${t+20}" stroke="#ffd08a" stroke-width="1.6" stroke-linecap="round"/>`}
        return a;}},
      {name:'산신령의 천년 산삼',face:[90,150],head:[90,26],neck:[90,176],st:'laugh',draw(){let a=C(90,90,86,'#fff4d0','',0,op(.5))+soil();
        a+=sstem('M90 124Q90 80 90 40',4,'#4f7a3a');for(const an of [-50,0,50])a+=G(`rotate(${an} 90 70)`,nleaf(90,70,-40,.5,'#5f9a4e')+nleaf(90,70,0,.55,'#6fa85a')+nleaf(90,70,40,.5,'#5f9a4e'));
        a+=`<g>${[[-5,-4],[5,-2],[0,-9],[-3,3],[4,4]].map(([dx,dy])=>`<circle cx="${90+dx}" cy="${30+dy}" r="4.5" fill="#d9302a"/><circle cx="${89+dx}" cy="${29+dy}" r="1.5" fill="#ff8a7a"/>`).join('')}</g>`;
        a+=`<path d="M70 126Q66 160 72 180L56 196M74 176L64 198M106 176L118 198M108 180L124 194M80 186L76 200M100 186L104 200" stroke="#d9c08a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M72 124Q90 116 108 124Q114 160 106 182Q90 192 74 182Q66 160 72 124Z" fill="#e8d2a0"/><path d="M96 124Q110 126 108 160Q106 178 98 186Q104 160 96 124Z" fill="#cdb27a"/>${[134,146,158,170].map(y=>`<path d="M76 ${y}q14 3 28 0" stroke="#c4a86e" stroke-width="1.3" fill="none"/>`).join('')}`;
        return a;}});
    def('twinmatsutake',
      {name:'레이스 두른 망태버섯',face:[90,96],head:[90,34],neck:[90,114],st:'star',draw(){let a=soil();
        a+=`<path d="M40 194Q60 120 70 100H110Q120 120 140 194Z" fill="none"/>`;
        for(let i=0;i<9;i++)for(let j=0;j<7;j++){const y=110+j*12,w=22+j*8,x=90-w+i*(2*w/8);a+=`<ellipse cx="${n(x)}" cy="${y}" rx="${n(3+j*.6)}" ry="${n(3.2+j*.4)}" fill="none" stroke="#fbf6ea" stroke-width="1.8"/>`}
        a+=mstem(90,100,190,22,26,'#fbf6ea')+mcap(90,104,26,40,'#6a5a3a','#8a7a52');return a;}},
      {name:'춤추는 요정의 고리',face:[90,120],head:[90,62],neck:[90,146],st:'sparkle',draw(){let a=E(90,180,80,16,'#7ab35a')+E(90,178,74,12,'#9ccc6e');
        a+=mstem(90,116,176,26,32)+gills(90,116,44)+mcap(90,116,46,48,'#b04ad8','#e8c0f6');
        for(const [x,y,s] of [[26,182,.5],[48,190,.6],[134,190,.6],[156,182,.5],[16,170,.4],[164,170,.4]])a+=G(`translate(${x} ${y}) scale(${s}) translate(-90 -190)`,mstem(90,160,190,14,18)+mcap(90,162,24,26,['#e84a5a','#f0a03a','#e84a5a'][Math.round(x)%3],'#fff'));
        for(const [x,y] of [[30,110],[150,100],[60,60],[124,56]])a+=star(x,y,4,'#fff3b0','#e8c85a');return a;}});
    def('firehorn',
      {name:'반짝이는 야광버섯',face:[90,92],head:[90,40],neck:[90,112],st:'surprise',draw(){let a=C(90,110,80,'#c8f8e0','',0,op(.35))+soil('#2f4a3a');
        a+=mstem(90,92,190,22,28,'#e8fff0')+gills(90,92,40,'#d8f8e6')+mcap(90,92,42,52,'#5ae0a8','#c8ffe8');
        for(const [x,y,s] of [[40,178,.45],[140,182,.5],[62,190,.3]])a+=G(`translate(${x} ${y}) scale(${s}) translate(-90 -190)`,mstem(90,150,190,14,18,'#e8fff0')+mcap(90,152,26,28,'#7af0c0','#d8fff0'));
        for(let i=0;i<10;i++)a+=C(20+(i*41)%140,30+((i*29)%140),2,'#c8ffe8');return a;}},
      {name:'태고의 거인 프로토택사이트',face:[90,120],head:[90,10],neck:[90,150],st:'star',draw(){let a=soil()+E(30,194,26,5,'#9fb4a0',op(.5));
        a+=`<path d="M62 194V40Q62 14 90 14Q118 14 118 40V194Z" fill="#a89878"/><path d="M90 194V14Q118 14 118 40V194Z" fill="#8a7a5c"/><path d="M70 186V40Q70 22 84 20" stroke="#cdbd9a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        for(let y=36;y<190;y+=14)a+=`<path d="M62 ${y}Q90 ${y+5} 118 ${y}" stroke="#6e604a" stroke-width="1.4" fill="none" opacity=".6"/>`;
        a+=`<path d="M40 194V150Q40 136 50 136Q60 136 60 150V194Z" fill="#b8a888"/><path d="M122 194V160Q122 146 132 146Q142 146 142 160V194Z" fill="#b8a888"/>`;return a;}});
    def('icehorn',
      {name:'퐁퐁 뿜는 먼지버섯',face:[90,136],head:[90,96],neck:[90,160],st:'heart',draw(){let a=soil();
        for(let i=0;i<7;i++){const an=-90+(i-3)*28;a+=G(`rotate(${an+90} 90 160)`,`<path d="M90 160L80 194Q90 198 100 194Z" fill="#9a7a5a"/>`)}
        a+=E(90,140,40,34,'#a8865e')+E(88,136,36,30,'#c9a77a')+E(80,124,14,9,'#e2c79a',op(.8))+E(90,108,8,4,'#6e5034');
        for(const [x,y,r] of [[90,92,8],[80,78,10],[100,66,12],[86,50,14],[100,34,10]])a+=C(x,y,r,'#e8e0d0',op(.75))+C(x-2,y-2,r*.5,'#fff',op(.6));return a;}},
      {name:'만년설 속 천산 설련화',face:[90,110],head:[90,36],neck:[90,146],st:'sparkle',draw(){let a=C(90,100,86,'#eef6ff','',0,op(.6));
        a+=P('M0 196L46 140L70 160L96 128L130 160L150 146L180 196Z','#cfdceb')+P('M46 140L56 152L50 154ZM96 128L108 142L100 144ZM150 146L158 156L152 158Z','#ffffff');
        a+=ring(90,130,9,62,16,'#cfe8c8','#f2fbef',0,1)+ring(90,130,8,46,13,'#e8f4f8','#ffffff',20,1)+C(90,118,14,'#d8c8f0')+C(87,115,6,'#f4eeff');
        for(let i=0;i<14;i++)a+=C(14+(i*41)%156,14+((i*29)%120),2.2,'#ffffff');return a;}});
    def('redreishi',
      {name:'단단한 말굽버섯',face:[90,110],head:[90,60],neck:[90,140],st:'cool',draw(){let a=soil();
        a+=`<path d="M54 194V30Q54 20 64 20H116Q126 20 126 30V194Z" fill="#7a5a3a"/><path d="M96 194V20H116Q126 20 126 30V194Z" fill="#5e4228"/>`;for(let y=34;y<190;y+=16)a+=L(`M58 ${y}q8 4 4 10`,'#4a321c',1.6);
        for(const [y,w] of [[90,50],[126,42],[156,34]])a+=`<path d="M${90-w} ${y}Q90 ${y-34} ${90+w} ${y}Q90 ${y+10} ${90-w} ${y}Z" fill="#8a6a4a"/><path d="M${90-w+4} ${y-2}Q90 ${y-28} ${90+w-4} ${y-2}" stroke="#c8a878" stroke-width="3" fill="none"/>${[1,2].map(k=>`<path d="M${90-w+4+k*4} ${y-2-k*4}Q90 ${y-28+k*7} ${90+w-4-k*4} ${y-2-k*4}" stroke="#a8865a" stroke-width="1.6" fill="none"/>`).join('')}<path d="M${90-w} ${y}Q90 ${y+10} ${90+w} ${y}" stroke="#e8d8b8" stroke-width="3" fill="none"/>`;
        return a;}},
      {name:'진시황이 찾던 불로초',face:[90,120],head:[90,56],neck:[90,150],st:'star',draw(){let a=C(90,100,86,'#ffe8d8','',0,op(.55))+soil();
        a+=`<path d="M92 128Q80 160 96 194" stroke="#5a2414" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M88 132Q80 160 92 190" stroke="#8a3a22" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
        const sh=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M0 0C-60 26 -86 -8 -76 -42C-66 -70 -30 -76 -8 -58C14 -80 56 -66 66 -36C74 -6 50 16 0 0Z" fill="#e8b060"/><path d="M0 -6C-52 16 -74 -12 -66 -40C-56 -62 -28 -66 -8 -50C12 -70 48 -58 56 -34C62 -8 42 8 0 -6Z" fill="#b84020"/><path d="M-2 -14C-40 0 -58 -18 -52 -38C-44 -54 -24 -56 -8 -44C8 -58 36 -50 42 -32C46 -14 30 -4 -2 -14Z" fill="#8a2a14"/><path d="M-60 -38C-52 -58 -32 -62 -14 -52" stroke="#ffd08a" stroke-width="3" fill="none" stroke-linecap="round"/>`);
        a+=sh(92,130,1)+sh(40,170,.38)+sh(146,176,.34);for(const [x,y] of [[24,40],[156,36],[160,110]])a+=star(x,y,5);return a;}});
    def('nightreishi',
      {ink:'#fff6e6',name:'수줍은 먹물버섯',face:[90,82],head:[90,24],neck:[90,132],st:'sleepy',draw(){let a=soil();
        a+=mstem(90,120,192,14,18,'#fbf8f0');
        a+=`<path d="M60 124Q58 40 90 26Q122 40 120 124Q90 134 60 124Z" fill="#d8d0c0"/><path d="M64 120Q62 44 90 30Q110 44 104 124Q84 128 64 120Z" fill="#f4f0e6"/>`;for(let y=40;y<116;y+=12)a+=`<path d="M${66+(y-40)*.06} ${y}q4 -3 8 0M${100} ${y+4}q4 -3 8 0" stroke="#c8beac" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        a+=`<path d="M60 124Q58 136 64 146M74 128Q74 140 70 150M90 130Q92 142 88 152M106 128Q106 140 110 148M120 124Q122 136 116 144" stroke="#2a2430" stroke-width="5" fill="none" stroke-linecap="round"/>`;return a;}},
      {name:'한밤의 도깨비불 버섯',face:[90,108],head:[90,50],neck:[90,140],st:'laugh',draw(){let a=C(90,100,86,'#1e2a4a','',0,op(.85))+soil('#2a2a4a');
        a+=mstem(90,106,190,22,28,'#d8e8ff')+gills(90,106,40,'#c8dcff')+mcap(90,106,44,50,'#4a8ae0','#c8e4ff');
        for(const [x,y,r] of [[30,60,8],[150,50,9],[40,140,7],[146,130,8],[90,30,6]])a+=C(x,y,r+8,'#7ac8ff','',0,op(.25))+`<path d="M${x} ${y+r}Q${x-r} ${y} ${x} ${y-r*1.8}Q${x+r} ${y} ${x} ${y+r}Z" fill="#9ad8ff"/>`+C(x,y+r*.2,r*.4,'#ffffff');
        return a;}});

    // ── yeni stil: sukulent yardımcıları ──
    const sleaf=(cx,cy,an,len,w,c,tip)=>`<g transform="rotate(${n(an)} ${cx} ${cy})"><path d="M${cx} ${cy}C${n(cx-w)} ${n(cy-len*.3)} ${n(cx-w*.8)} ${n(cy-len*.85)} ${cx} ${n(cy-len)}C${n(cx+w*.8)} ${n(cy-len*.85)} ${n(cx+w)} ${n(cy-len*.3)} ${cx} ${cy}Z" fill="${dk(c,.2)}"/><path d="M${cx} ${n(cy-4)}C${n(cx-w*.75)} ${n(cy-len*.3)} ${n(cx-w*.6)} ${n(cy-len*.8)} ${cx} ${n(cy-len*.95)}Z" fill="${c}"/>${tip?`<path d="M${n(cx-3)} ${n(cy-len*.9)}L${cx} ${n(cy-len)}L${n(cx+3)} ${n(cy-len*.9)}Z" fill="${tip}"/>`:''}</g>`;
    const pot=(y=168,c='#c86a4a')=>`<path d="M54 ${y}H126L118 ${y+28}H62Z" fill="${dk(c,.15)}"/><path d="M54 ${y}H100L96 ${y+28}H62Z" fill="${c}"/><rect x="50" y="${y-6}" width="80" height="10" rx="3" fill="${lt(c,.2)}"/><path d="M62 ${y+10}h20" stroke="${lt(c,.5)}" stroke-width="2" stroke-linecap="round"/>`;
    def('pinkwave',
      {name:'통통한 에케베리아',face:[90,128],head:[90,70],neck:[90,160],st:'laugh',draw(){let a=soil()+pot(166);
        for(let i=0;i<10;i++)a+=sleaf(90,150,i*36,58,20,'#a8c4b4','#e88aa0');
        for(let i=0;i<8;i++)a+=sleaf(90,148,i*45+22,42,16,'#c4dccd','#f2a0b4');
        for(let i=0;i<6;i++)a+=sleaf(90,146,i*60,26,11,'#dcece0','#f6b8c6');return a;}},
      {ink:'#fff6e6',name:'천년을 사는 웰위치아',face:[90,160],head:[90,96],neck:[90,180],st:'sleepy',draw(){let a=E(90,194,84,8,'#c8a878',op(.6));
        a+=`<path d="M90 150Q40 150 10 176Q20 190 50 186Q70 172 90 170Z" fill="#5a7a3a"/><path d="M90 154Q46 156 18 178" stroke="#8aa85a" stroke-width="3" fill="none"/><path d="M90 150Q140 150 170 176Q160 190 130 186Q110 172 90 170Z" fill="#4f6e34"/><path d="M90 154Q134 156 162 178" stroke="#8aa85a" stroke-width="3" fill="none"/>`;
        for(let i=0;i<6;i++)a+=L(`M${30+i*6} ${182-i*2}l-4 10M${150-i*6} ${182-i*2}l4 10`,'#a89060',2);
        a+=`<path d="M60 194Q56 150 90 140Q124 150 120 194Z" fill="#6e5030"/><path d="M66 194Q64 154 90 146Q100 160 96 194Z" fill="#8a6a44"/>`+[[76,130],[104,128],[90,122]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="8" fill="#c8503a"/><ellipse cx="${x-1}" cy="${y-2}" rx="2" ry="3" fill="#f08a6a"/>`).join('');return a;}});
    def('silverwave',
      {name:'동글동글 녹영',face:[90,74],head:[90,30],neck:[90,98],st:'sleepy',draw(){let a=soil()+pot(176,'#b8a890');
        a+=`<path d="M90 100Q92 140 90 176" stroke="#5f8a4a" stroke-width="3" fill="none"/>`;
        for(const [sx,len] of [[-1,1],[1,1],[-1,.8],[1,.85],[0,1.1]]){const x0=90+sx*22;for(let k=0;k<Math.round(7*len);k++){const y=104+k*11,x=x0+sx*k*2;a+=`<circle cx="${x}" cy="${y+1}" r="6" fill="#4f8a44"/><circle cx="${x}" cy="${y}" r="5.4" fill="#7ab85a"/><circle cx="${x-1.5}" cy="${y-1.6}" r="2" fill="#b8e08a"/>`}}
        a+=`<circle cx="90" cy="74" r="30" fill="#4f8a44"/><circle cx="89" cy="72" r="28" fill="#7ab85a"/><circle cx="80" cy="62" r="11" fill="#b2dc86" opacity=".8"/>`;return a;}},
      {name:'고생대의 칼라미테스',face:[90,140],head:[90,6],neck:[90,164],st:'star',fs:.95,draw(){let a=soil()+E(36,194,26,5,'#9fb4a0',op(.5));
        a+=culm(90,14,30,'#7a9a5a','#4f6a3a','#c8dca8');
        for(let y=40;y<180;y+=26)for(const d of [-1,1])for(let k=0;k<4;k++)a+=L(`M90 ${y}l${d*(16+k*6)} ${-8+k*4}`,k%2?'#6f9a4a':'#8ab85a',2);
        a+=culm(46,80,14,'#8aa86a','#5a7a44','#d0e4b4')+culm(136,70,14,'#8aa86a','#5a7a44','#d0e4b4');return a;}});
    def('bloomeuphorbia',
      {name:'뜨거운 사막의 장미',face:[90,150],head:[90,60],neck:[90,176],st:'wink',draw(){let a=soil()+E(90,192,60,6,'#e0c08a',op(.7));
        a+=`<path d="M58 194Q50 150 74 132Q90 120 106 132Q130 150 122 194Z" fill="#9a7a5a"/><path d="M64 194Q58 154 78 138Q90 130 98 136Q86 160 90 194Z" fill="#c4a27a"/>`;
        for(const [x,y] of [[70,130],[110,128],[90,116]])a+=L(`M${x} ${y+6}Q${x} ${y-20} ${x+(x-90)*.6} ${y-44}`,'#8a6a4a',6);
        for(const [x,y,s] of [[46,84,1],[90,62,1.15],[134,82,1],[66,100,.8],[114,98,.8]])a+=ring(x,y,5,16*s,8*s,'#e85a7a','#ffb0c4',0,1)+C(x,y,4*s,'#fff0c8');
        return a;}},
      {name:'거꾸로 선 바오밥나무',face:[90,140],head:[90,20],neck:[90,168],st:'laugh',draw(){let a=soil()+E(90,194,70,6,'#d8b880',op(.6));
        a+=`<path d="M54 194Q46 120 62 72H118Q134 120 126 194Z" fill="#b08868"/><path d="M96 194Q104 120 100 72H118Q134 120 126 194Z" fill="#8f6a4e"/><path d="M62 180Q56 130 68 84" stroke="#d4b08e" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        for(const d of ['M66 76Q54 50 40 40','M78 74Q74 44 66 26','M102 74Q108 44 116 26','M114 76Q128 50 142 40'])a+=L(d,'#8f6a4e',6);
        a+=blobs([[38,36,12],[64,22,13],[118,22,13],[144,36,12]],'#7aa85a','#4a7a3a');return a;}});
    def('violeteuphorbia',
      {name:'돌인 척하는 리톱스',face:[90,150],head:[90,84],neck:[90,170],st:'surprise',draw(){let a=soil()+E(90,192,70,8,'#c8b898',op(.6));
        for(const [x,y,r] of [[30,186,9],[150,186,10],[44,192,6],[136,192,7],[160,176,6]])a+=E(x,y,r,r*.7,'#a89e8c')+E(x-2,y-2,r*.5,r*.3,'#cfc6b4');
        a+=`<path d="M52 194Q48 136 88 132V194Z" fill="#b8a0b8"/><path d="M92 132Q132 136 128 194H92Z" fill="#a08aa0"/><path d="M56 190Q54 142 84 136" stroke="#d8c8d8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 150Q70 132 88 134V146Q70 142 52 150ZM92 134Q110 132 128 150Q110 142 92 146Z" fill="#c8b0c8"/>`;
        for(const [x,y] of [[64,146],[74,152],[110,148],[118,156],[100,150]])a+=C(x,y,2,'#8a6a8a',op(.6));
        a+=`<path d="M88 132Q90 110 92 132" fill="#f6d66a"/>`+ring(90,118,10,14,4,'#f6c84a','#fff0a8',0,1);return a;}},
      {name:'최초의 식물 쿡소니아',face:[90,164],head:[90,40],neck:[90,180],st:'star',draw(){let a=E(90,194,74,8,'#6a8a6a',op(.35))+E(90,192,60,5,'#7ab0c8',op(.5));
        const br=(d)=>L(d,'#3f7a3a',5)+L(d,'#7ab85a',1.6);
        a+=br('M90 194Q90 160 90 130')+br('M90 130Q74 110 66 80')+br('M90 130Q106 110 114 80')+br('M66 80Q58 60 50 44')+br('M66 80Q72 60 74 40')+br('M114 80Q108 60 106 40')+br('M114 80Q122 60 130 44');
        for(const [x,y] of [[50,40],[74,36],[106,36],[130,40]])a+=E(x,y,7,5,'#c8783a')+E(x-2,y-2,3,2,'#f0a86a');
        a+=`<path d="M60 194Q70 178 90 176Q110 178 120 194Z" fill="#5a8a4a"/>`;return a;}});
    def('bloomcactus',
      {name:'폭신한 토끼귀 선인장',face:[90,146],head:[90,62],neck:[90,176],st:'laugh',draw(){let a=soil()+pot(176,'#d88a5a');
        const pad2=(x,y,rx,ry,an)=>`<g transform="rotate(${an} ${x} ${y})"><ellipse cx="${x}" cy="${y+2}" rx="${rx}" ry="${ry}" fill="#5f8a4a"/><ellipse cx="${x-1}" cy="${y}" rx="${rx*.95}" ry="${ry*.95}" fill="#8ab866"/><ellipse cx="${x-rx*.3}" cy="${y-ry*.3}" rx="${rx*.4}" ry="${ry*.4}" fill="#b4d88a" opacity=".7"/>${[[-.4,-.3],[.3,-.5],[0,.1],[-.3,.4],[.4,.3],[.1,-.1]].map(([dx,dy])=>`<circle cx="${n(x+dx*rx)}" cy="${n(y+dy*ry)}" r="2" fill="#f4ecd0"/>`).join('')}</g>`;
        a+=pad2(90,146,30,34,0)+pad2(64,96,14,22,-22)+pad2(116,96,14,22,22)+C(64,72,5,'#f6d66a')+C(116,72,5,'#f08aa0');return a;}},
      {name:'용의 피를 품은 용혈수',face:[90,150],head:[90,10],neck:[90,172],st:'cool',draw(){let a=soil();
        for(const d of ['M90 110Q70 80 44 64','M90 110Q110 80 136 64','M90 104Q84 70 72 46','M90 104Q96 70 108 46'])a+=L(d,'#a89878',8);
        a+=shadeTrunk(90,96,194,22,38,'#b8a888','#7a6a52');
        a+=`<path d="M14 64Q90 -6 166 64Q90 48 14 64Z" fill="#3f7a3a"/><path d="M20 62Q90 4 160 62Q90 50 20 62Z" fill="#5f9a4a"/>`;for(let i=0;i<24;i++)a+=L(`M${22+i*6} ${62-Math.sin(i/23*Math.PI)*46}l-1 ${8+Math.sin(i/23*Math.PI)*6}`,'#8ac46a',1.6);
        for(const [x,y] of [[84,128],[98,140],[82,176]])a+=`<path d="M${x} ${y}q-3 8 0 12q3 -4 0 -12z" fill="#c8202a"/>`;return a;}});
    def('goldcactus',
      {name:'달밤의 월하미인',face:[90,76],head:[90,18],neck:[90,112],st:'sparkle',draw(){let a=C(150,30,18,'#fff4c8',op(.9))+soil()+pot(176,'#b88a6a');
        a+=`<path d="M86 176Q70 150 84 120M94 176Q118 150 104 118" stroke="#5f8a4a" stroke-width="5" fill="none"/>`+G('rotate(-30 70 150)',sleaf(70,170,0,52,10,'#6fa85a'))+G('rotate(30 110 150)',sleaf(110,170,0,52,10,'#6fa85a'));
        a+=ring(90,78,10,48,13,'#f4eee0','#ffffff',0,1)+ring(90,78,8,30,10,'#fff8ea','#ffffff',22,1);
        for(let i=0;i<12;i++){const an=i*30*Math.PI/180;a+=L(`M90 78L${n(90+Math.cos(an)*16)} ${n(78+Math.sin(an)*16)}`,'#f2d66a',1)}a+=C(90,78,6,'#f6e6a0');return a;}},
      {name:'삼천 년에 한 번 피는 우담바라',face:[90,112],head:[90,40],neck:[90,146],st:'sparkle',draw(){let a=C(90,100,88,'#fff6e0','',0,op(.55))+soil();
        a+=ring(90,124,12,70,16,'#f6eee0','#ffffff',0,1)+ring(90,124,10,50,12,'#fff4d8','#ffffff',15,1)+ring(90,124,8,30,9,'#f6e08a','#fff8d0',0,1);
        for(let i=0;i<9;i++){const x=34+i*14,y=30+((i*13)%26);a+=L(`M${x} ${y}V${y+18}`,'#e8e0c8',1)+E(x,y,2.6,3.6,'#fffaf0')}
        a+=C(90,112,14,'#fff3b0');return a;}});
    // ── yeni stil: yonca & meyve yardımcıları ──
    const heartLeaf=(cx,cy,an,s,c)=>G(`rotate(${an} ${cx} ${cy}) translate(${cx} ${cy}) scale(${s}) translate(-90 -116)`,`<path d="M90 116C62 108 42 82 54 62C66 46 84 52 90 68C96 52 114 46 126 62C138 82 118 108 90 116Z" fill="${dk(c,.25)}"/><path d="M90 112C66 104 50 82 60 66C70 54 84 58 90 72C96 58 110 54 120 66C130 82 114 104 90 112Z" fill="${c}"/><path d="M60 70C68 58 80 60 86 70C78 66 68 66 60 70Z" fill="${lt(c,.55)}" opacity=".8"/><path d="M90 112V74" stroke="${lt(c,.4)}" stroke-width="1.6" opacity=".8"/>`);
    const fruit=(x,y,r,c,hl=true)=>`<circle cx="${x}" cy="${n(y+r*.08)}" r="${r}" fill="${dk(c,.25)}"/><circle cx="${x}" cy="${y}" r="${n(r*.94)}" fill="${c}"/>`+(hl?`<circle cx="${n(x-r*.32)}" cy="${n(y-r*.35)}" r="${n(r*.32)}" fill="${lt(c,.6)}" opacity=".85"/>`:'');
    const vine=(d,w=4)=>sstem(d,w,'#5f8a3a');
    const fern=(x,y,an,len,s=1)=>{let o=`<path d="M0 0Q${n(len*.1)} ${n(-len*.5)} 0 ${-len}" stroke="#4f7a3a" stroke-width="${n(2.2*s)}" fill="none"/>`;for(let k=1;k<len/7;k++){const yy=-k*7,w=(1-k*7/len)*16*s+3;o+=`<path d="M0 ${yy}q${n(-w*.6)} -3 ${n(-w)} 2M0 ${yy}q${n(w*.6)} -3 ${n(w)} 2" stroke="${k%2?'#6fa85a':'#8cc46a'}" stroke-width="${n(3*s)}" fill="none" stroke-linecap="round"/>`}return G(`translate(${x} ${y}) rotate(${an})`,o)};

    /* ===== 마음잎 ===== */
    def('fiveleaf',
      {ink:'#fff6e6',name:'사랑스러운 사랑초',face:[90,86],head:[90,40],neck:[90,112],st:'heart',draw(){let a=soil()+sstem('M90 192Q96 150 90 100',5,'#6a4a6a');
        for(let i=0;i<3;i++)a+=G(`rotate(${i*120} 90 92) translate(90 92) scale(.95) translate(-90 -92)`,`<path d="M90 92L58 44Q90 30 122 44Z" fill="#5a2a5a"/><path d="M90 88L62 46Q90 36 104 42Z" fill="#7a3a7a"/>`);
        for(const [x,y] of [[40,150],[140,146],[56,124],[128,120]])a+=ring(x,y,5,12,5,'#f4b6d2','#ffe2ee',0,1)+C(x,y,2.4,'#f6d66a');return a;}},
      {name:'신화 속 황금사과나무',face:[90,154],head:[90,12],neck:[90,176],st:'star',draw(){let a=C(90,80,86,'#fff4c8','',0,op(.5))+soil();
        a+=L('M88 126Q64 106 44 98','#7a5a3a',6)+L('M94 122Q118 102 138 94','#7a5a3a',6)+trunk(90,102,194,22,40,'#8a6a46');
        a+=blobs([[42,84,24],[64,54,28],[100,42,30],[132,60,26],[144,90,22],[90,86,30]],'#6fae5a','#3f7a3a');
        for(const [x,y] of [[46,74],[70,48],[104,34],[132,56],[148,88],[90,80],[62,96],[118,96],[82,58]])a+=fruit(x,y,7,'#f2c23a')+`<path d="M${x} ${y-7}v-4" stroke="#6a4a2a" stroke-width="1.4"/>`;return a;}});
    def('goldclover',
      {name:'돌돌 말린 고사리 새순',face:[90,70],head:[90,30],neck:[90,104],st:'surprise',draw(){let a=soil();
        a+=fern(54,192,-24,70,.8)+fern(126,192,24,70,.8);
        a+=`<path d="M90 194Q84 130 92 100" stroke="#6a9a3a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M86 192Q82 130 88 102" stroke="#9ac86a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
        a+=`<circle cx="90" cy="72" r="32" fill="#5f8a34"/><circle cx="90" cy="72" r="30" fill="#8ab85a"/><path d="M90 72m-20 0a20 20 0 1 1 20 20a14 14 0 1 1 -14 -14a8 8 0 1 1 8 8" stroke="#5f8a34" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="80" cy="60" r="8" fill="#b4dc86" opacity=".7"/>`;return a;}},
      {name:'공룡 시대의 나무고사리',face:[90,150],head:[90,20],neck:[90,172],st:'star',draw(){let a=soil()+E(90,194,70,6,'#5a7a4a',op(.3));
        a+=`<path d="M76 194V60Q76 50 90 50Q104 50 104 60V194Z" fill="#6a4a30"/><path d="M90 194V50Q104 50 104 60V194Z" fill="#4f3420"/>`;for(let y=64;y<190;y+=12)a+=L(`M77 ${y}q6 4 12 0`,'#8a6a46',2);
        for(const an of [-80,-50,-20,20,50,80,-110,110])a+=fern(90,54,an,74,1);return a;}});
    def('starclover',
      {name:'용감한 에델바이스',face:[90,90],head:[90,40],neck:[90,124],st:'sparkle',draw(){let a=soil()+P('M10 196L60 150L90 172L130 140L170 196Z','#b8c8d8');
        a+=sstem('M90 194Q92 150 90 112',5,'#8aa880')+nleaf(88,176,-50,.6,'#a8c0a0')+nleaf(92,170,50,.55,'#b8d0b0');
        for(let i=0;i<8;i++)a+=G(`rotate(${i*45} 90 92)`,`<path d="M90 92C80 80 80 62 90 52C100 62 100 80 90 92Z" fill="#dfe6e2"/><path d="M90 88C84 78 84 64 90 56Z" fill="#ffffff"/>`);
        for(let i=0;i<7;i++){const an=i*0.9;a+=C(90+Math.cos(an)*7,92+Math.sin(an)*7,3.4,'#e8d86a')}a+=C(90,92,4,'#f2e48a');return a;}},
      {name:'오천 살 브리슬콘 소나무',face:[90,150],head:[70,24],neck:[90,170],st:'star',draw(){let a=soil()+P('M0 196L50 170L100 186L150 166L180 196Z','#c8b8a0');
        a+=`<path d="M52 197Q64 182 63 160Q62 138 76 122L95 126Q98 142 101 160Q103 182 118 197Q85 202 52 197Z" fill="#8a7a68"/><path d="M96 128Q99 144 101 160Q103 182 118 197Q106 200 96 199.500Q88 170 92 146Z" fill="#6f6152"/><path d="M75 186Q67 150 84 124Q100 100 76 70Q60 50 70 30" stroke="#8a7a68" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M72 194Q64 150 80 126Q94 104 72 74" stroke="#c8b8a0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 124Q110 110 130 86" stroke="#8a7a68" stroke-width="10" fill="none" stroke-linecap="round"/>`;
        for(const [x,y,s] of [[70,28,1],[130,84,1.1],[50,60,.8],[110,104,.7]])a+=G(`translate(${x} ${y}) scale(${s})`,`<ellipse cx="0" cy="2" rx="22" ry="9" fill="#2f5a3a"/><ellipse cx="0" cy="0" rx="20" ry="7" fill="#4f7a4a"/><ellipse cx="-5" cy="-2" rx="10" ry="3" fill="#7aa86a"/>`);return a;}});
    def('frostclover',
      {name:'알록달록 수국',face:[90,90],head:[90,36],neck:[90,132],st:'laugh',draw(){let a=soil()+sstem('M90 194Q92 160 90 130',6)+nleaf(88,176,-60,.85)+nleaf(92,170,60,.8,'#7cab5f');
        const fl=(x,y,c)=>`<g transform="translate(${x} ${y})">${[0,90,180,270].map(an=>`<path d="M0 0C-7 -4 -7 -12 0 -13C7 -12 7 -4 0 0Z" fill="${c}" transform="rotate(${an+45})"/>`).join('')}<circle r="1.8" fill="${lt(c,.6)}"/></g>`;
        a+=C(90,92,46,'#8a9ad8',op(.35));for(let i=0;i<46;i++){const an=i*2.39996,r=Math.sqrt(i)*6.6;a+=fl(n(90+Math.cos(an)*r),n(92+Math.sin(an)*r),['#8a9ae0','#b49ae0','#e0a0d0','#9ac0f0'][i%4])}return a;}},
      {name:'쥐라기의 아라우카리아',face:[90,156],head:[90,8],neck:[90,176],st:'star',draw(){let a=soil();
        a+=`<path d="M84 194V20H96V194Z" fill="#6a4a30"/><path d="M90 194V20H96V194Z" fill="#4f3420"/>`;
        for(let t=0;t<7;t++){const y=30+t*18,w=24+t*9;for(const d of [-1,1])a+=`<path d="M90 ${y}Q${90+d*w*.5} ${y-6} ${90+d*w} ${y+4}" stroke="#2f5a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M90 ${y-1}Q${90+d*w*.5} ${y-7} ${90+d*w} ${y+2}" stroke="#5f8a4a" stroke-width="3" fill="none" stroke-linecap="round"/>`}
        a+=`<ellipse cx="90" cy="16" rx="9" ry="10" fill="#4f7a3a"/>`+fruit(66,112,6,'#a8864a',false)+fruit(118,94,6,'#a8864a',false);return a;}});
    def('bouquetclover',
      {name:'보송보송 토끼꼬리풀',face:[90,70],head:[90,28],neck:[90,104],st:'laugh',draw(){let a=soil();
        for(const [x,t] of [[54,110],[126,104],[72,90],[108,88]])a+=sstem(`M90 194Q${x} 150 ${x} ${t}`,2.4,'#8a9a5a')+E(x,t-12,7,14,'#efe6cc')+E(x-2,t-15,3,7,'#ffffff');
        a+=sstem('M90 194V100',3,'#8a9a5a')+`<ellipse cx="90" cy="70" rx="28" ry="36" fill="#e2d6b8"/><ellipse cx="88" cy="68" rx="26" ry="33" fill="#f6efdc"/><ellipse cx="80" cy="56" rx="10" ry="14" fill="#fff" opacity=".8"/>`;
        for(let i=0;i<18;i++)a+=L(`M${70+(i*7)%40} ${42+(i*11)%56}l-3 -4`,'#e2d6b8',1.2);
        for(let i=0;i<8;i++)a+=G(`translate(${40+i*14} 188) rotate(${(i-4)*8})`,`<path d="M0 0Q-2 -14 0 -26Q2 -14 0 0Z" fill="#7aa85a"/>`);return a;}},
      {name:'바람을 타는 소원 민들레',face:[90,78],head:[90,20],neck:[90,112],st:'wink',draw(){let a=soil()+sstem('M90 194Q94 150 90 112',4,'#7a9a5a')+nleaf(86,186,-70,.7,'#6f9e57')+nleaf(94,186,70,.7,'#6f9e57');
        a+=C(90,78,40,'#ffffff',op(.25));for(let i=0;i<32;i++){const an=i*11.25*Math.PI/180;a+=L(`M90 78L${n(90+Math.cos(an)*34)} ${n(78+Math.sin(an)*34)}`,'#e8e4d8',1)+C(90+Math.cos(an)*36,78+Math.sin(an)*36,3,'#ffffff')}
        a+=C(90,78,9,'#c8b47a');for(const [x,y,ro] of [[150,40,20],[160,70,-10],[130,24,40],[24,50,-30]])a+=G(`translate(${x} ${y}) rotate(${ro})`,L('M0 0V12','#e8e4d8',1)+[0,60,120,180,240,300].map(q=>L(`M0 0l${n(Math.cos(q*Math.PI/180)*6)} ${n(Math.sin(q*Math.PI/180)*6)}`,'#fff',1)).join(''));return a;}});
    def('ringclover',
      {name:'다정한 금낭화',face:[90,122],head:[90,52],neck:[90,150],st:'heart',draw(){let a=soil()+nleaf(60,190,-50,.8,'#7aa86a')+nleaf(120,190,50,.8,'#7aa86a');
        a+=sstem('M90 194Q86 140 70 110Q60 90 72 70Q90 52 120 60Q138 66 144 84',3,'#7a6a4a');
        const bh=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M0 -10C-14 -22 -26 -4 -14 8Q-6 16 0 20Q6 16 14 8C26 -4 14 -22 0 -10Z" fill="#c84a7a"/><path d="M0 -10C-10 -18 -20 -6 -12 4Q-6 10 0 14Z" fill="#f07aa8"/><path d="M-3 14Q0 26 3 14Z" fill="#ffffff"/>`);
        a+=bh(90,124,2)+bh(112,74,.8)+bh(132,84,.7)+bh(144,100,.6)+bh(76,82,.6);return a;}},
      {name:'두 나무가 하나 된 연리지',face:[90,122],head:[90,10],neck:[90,146],st:'heart',draw(){let a=C(90,80,86,'#ffe8f0','',0,op(.5))+soil();
        a+=`<path d="M75 66Q71 104 74 132Q76 142 80 150H100Q104 142 106 132Q109 104 105 66Z" fill="#8a6446"/><path d="M93 66H105Q109 104 106 132Q104 142 100 150H95Q99 120 93 66Z" fill="#6e4a30" opacity=".55"/><path d="M80 76Q77 104 80 136" stroke="#b08a66" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M84 92q-2 8 1 16M98 104q2 8 -1 16" stroke="#5e3c26" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".6"/>`;
        a+=`<path d="M44 196Q58 160 76 142Q74 134 74 124H106Q106 134 104 142Q122 160 136 196H116Q108 168 90 156Q72 168 64 196Z" fill="#7a5236"/><path d="M44 196Q58 160 76 142Q78 134 78 126H84Q84 144 80 150Q66 166 62 196Z" fill="#9a6e4a"/>`;
        a+=L('M80 96Q60 80 44 72','#7a5236',6)+L('M100 92Q120 78 136 70','#7a5236',6);
        a+=blobs([[36,66,24],[60,40,28],[90,28,30],[120,40,28],[144,66,24],[64,78,22],[116,78,22],[90,66,28]],'#f2a0b8','#c86a88');
        for(const [x,y,s] of [[58,52,.9],[90,30,1.1],[122,52,.9],[90,70,.8],[40,72,.7],[140,72,.7]])a+=heart(x,y,5*s,'#e84a7a');
        a+=heart(90,152,4,'#e84a7a');return a;}});

    /* ===== 마음열매 ===== */
    def('whiteberry',
      {name:'등불 든 꽈리',face:[90,120],head:[90,50],neck:[90,148],st:'laugh',draw(){let a=soil()+vine('M20 60Q90 30 160 60',4)+nleaf(50,48,-100,.5)+nleaf(130,48,100,.5);
        const lan=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M0 -26Q-24 -10 -20 10Q-12 28 0 30Q12 28 20 10Q24 -10 0 -26Z" fill="#d8641a"/><path d="M0 -26Q-16 -10 -14 10Q-8 24 0 28Z" fill="#f08a3a"/><path d="M0 -26V30M-12 -14Q-16 10 -6 26M12 -14Q16 10 6 26" stroke="#b84a10" stroke-width="1.4" fill="none"/><circle cx="0" cy="6" r="8" fill="#ffd060" opacity=".6"/>`);
        a+=L('M90 40V96','#5f8a3a',2)+lan(90,124,1.7)+L('M40 50V82','#5f8a3a',1.6)+lan(40,96,.7)+L('M140 50V80','#5f8a3a',1.6)+lan(140,94,.75);return a;}},
      {name:'신선의 천도복숭아',face:[90,154],head:[90,12],neck:[90,176],st:'star',draw(){let a=C(90,80,86,'#fff0f0','',0,op(.5))+soil();
        a+=L('M88 126Q64 106 44 98','#6e4a30',6)+L('M94 122Q118 102 138 94','#6e4a30',6)+trunk(90,102,194,22,40,'#7a5236');
        a+=blobs([[42,84,24],[64,54,28],[100,42,30],[132,60,26],[144,90,22],[90,86,30]],'#7ab85a','#3f7a3a');
        const pch=(x,y,r)=>`<path d="M${x} ${n(y-r)}C${n(x-r*1.2)} ${n(y-r)} ${n(x-r)} ${n(y+r)} ${x} ${n(y+r)}C${n(x+r)} ${n(y+r)} ${n(x+r*1.2)} ${n(y-r)} ${x} ${n(y-r)}Z" fill="#f07a8a"/><path d="M${x} ${n(y-r)}C${n(x-r*1.1)} ${n(y-r)} ${n(x-r*.8)} ${n(y+r*.6)} ${x} ${n(y+r)}Z" fill="#ffc8b8"/><path d="M${x} ${n(y-r)}Q${n(x+2)} ${y} ${x} ${n(y+r)}" stroke="#d85a6a" stroke-width="1" fill="none"/>`;
        for(const [x,y] of [[46,76],[70,50],[104,36],[134,58],[90,82],[60,98],[120,96]])a+=pch(x,y,8)+nleaf(x+4,y-8,40,.18,'#5f9a4e');return a;}});
    def('berryfield',
      {ink:'#fff6e6',name:'줄무늬 수박 덩굴',face:[90,146],head:[90,106],neck:[90,176],st:'laugh',draw(){let a=soil()+vine('M10 180Q40 150 70 160M110 160Q140 150 170 176',3)+nleaf(30,170,-60,.5)+nleaf(156,168,60,.5);
        a+=`<ellipse cx="90" cy="148" rx="54" ry="44" fill="#2f6a2a"/><ellipse cx="88" cy="146" rx="52" ry="42" fill="#4f9a3a"/>`;for(let i=0;i<7;i++){const x=46+i*14;a+=`<path d="M${x} ${108+Math.abs(x-90)*.4}Q${x+(i%2?4:-4)} 148 ${x} ${186-Math.abs(x-90)*.4}" stroke="#1f4a1a" stroke-width="5" fill="none" stroke-linecap="round"/>`}
        a+=`<ellipse cx="68" cy="124" rx="16" ry="10" fill="#8ad06a" opacity=".55"/>`;return a;}},
      {name:'흥부네 보물 박넝쿨',face:[90,146],head:[90,100],neck:[90,178],st:'fierce',draw(){let a=soil()+vine('M10 60Q60 20 90 60Q120 20 170 60',4)+vine('M90 60V100',3);
        for(const [x,y] of [[30,44],[64,30],[116,30],[150,44]])a+=nleaf(x,y,(x-90)*1.2,.5,'#6fa857')+ring(x+8,y+12,5,8,4,'#fffaf0','#ffffff',0,1);
        a+=`<ellipse cx="90" cy="148" rx="50" ry="44" fill="#c8c08a"/><ellipse cx="88" cy="146" rx="48" ry="42" fill="#efe8c0"/><ellipse cx="72" cy="126" rx="14" ry="9" fill="#fffbe8"/><path d="M90 104q-4 -6 2 -8" stroke="#6a8a3a" stroke-width="3" fill="none"/>`;
        for(const [x,y] of [[46,172],[134,172],[62,186],[118,186]])a+=gem(x,y,6,['#f2c23a','#e84a5a','#4a9ae8','#5ac46a'][(x+y)%4]);return a;}});
    def('violetberry',
      {ink:'#fff6e6',name:'주렁주렁 포도 덩굴',face:[90,118],head:[90,64],neck:[90,160],st:'wink',draw(){let a=soil()+vine('M10 44Q90 20 170 44',5);
        for(const [x,y] of [[30,40],[70,28],[110,28],[150,40]])a+=nleaf(x,y+4,180+(x-90)*.6,.55,'#6f9e57');
        a+=L('M90 34V66','#6a4a2a',3);for(let row=0;row<6;row++)for(let k=0;k<6-row;k++){const x=90-(5-row)*8+k*16,y=76+row*15;a+=fruit(x,y,9.5,'#6a3a9a')}
        a+=C(60,30,3,'#d0b0f0')+L('M120 40q10 10 20 4','#6a8a3a',1.6);return a;}},
      {ink:'#fff6e6',name:'억만 년을 견딘 소철',face:[90,150],head:[90,56],neck:[90,172],st:'star',draw(){let a=soil()+E(90,194,64,6,'#8a7a5a',op(.3));
        a+=`<path d="M64 194Q60 150 70 116H110Q120 150 116 194Z" fill="#7a5a3a"/><path d="M92 194V116H110Q120 150 116 194Z" fill="#5e4228"/>`;for(let y=124;y<192;y+=9)for(let x=68;x<114;x+=11)a+=`<path d="M${x+(y%18?5:0)} ${y}l5 -4 5 4-5 4Z" fill="#9a7a52" opacity=".7"/>`;
        for(const an of [-80,-56,-32,-10,10,32,56,80])a+=G(`translate(90 118) rotate(${an})`,`<path d="M0 0Q4 -40 0 -78" stroke="#3f6a2a" stroke-width="3" fill="none"/>`+Array.from({length:10},(_,k)=>`<path d="M0 ${-8-k*7}l-10 -3M0 ${-8-k*7}l10 -3" stroke="${k%2?'#5f9a3a':'#7ab85a'}" stroke-width="2.4" stroke-linecap="round"/>`).join(''));
        a+=fruit(90,112,9,'#e8842a')+fruit(76,116,7,'#e8842a')+fruit(104,116,7,'#e8842a');return a;}});
    def('frostberry',
      {name:'폭신폭신 목화',face:[90,82],head:[90,34],neck:[90,114],st:'sleepy',draw(){let a=soil()+sstem('M90 194Q92 150 90 112',5,'#6a4a2a')+sstem('M90 150Q70 136 54 132',3,'#6a4a2a')+sstem('M90 140Q112 126 128 120',3,'#6a4a2a');
        const boll=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,`<path d="M-14 8L0 18L14 8L10 20H-10Z" fill="#6a4a2a"/><circle cx="-8" cy="0" r="12" fill="#e8e2d8"/><circle cx="8" cy="0" r="12" fill="#efeae2"/><circle cx="0" cy="-8" r="13" fill="#ffffff"/><circle cx="-4" cy="-12" r="5" fill="#fff" opacity=".9"/>`);
        a+=boll(90,84,2.1)+boll(52,128,.9)+boll(130,116,.9)+nleaf(72,170,-60,.5,'#6f9e57')+nleaf(108,168,60,.5,'#6f9e57');return a;}},
      {name:'하늘을 덮는 구름 목화',face:[90,110],head:[90,40],neck:[90,146],st:'sleepy',draw(){let a=C(90,100,88,'#eef6ff','',0,op(.6))+soil();
        a+=sstem('M90 194V140',8,'#6a4a2a');
        for(const [x,y,r] of [[40,110,28],[64,80,32],[100,70,36],[136,92,30],[150,124,22],[90,112,36],[56,128,22],[124,130,24]])a+=C(x,y+4,r,'#d8e2ee')+C(x,y,r*.96,'#ffffff');
        for(const [x,y] of [[60,72],[108,58],[140,84]])a+=C(x,y,8,'#ffffff')+C(x-3,y-3,3,'#eef6ff');
        for(let i=0;i<8;i++)a+=star(20+(i*41)%140,20+((i*29)%40),3,'#fff','#e0e8f4');return a;}});
    def('goldraspberry',
      {name:'멋쟁이 파인애플',face:[90,130],head:[90,50],neck:[90,168],st:'cool',draw(){let a=soil();
        for(const an of [-60,-36,-14,10,32,56])a+=G(`rotate(${an} 90 92)`,`<path d="M90 92Q84 60 90 24Q96 60 90 92Z" fill="#3f7a3a"/><path d="M90 92Q86 60 90 28Z" fill="#6fa85a"/>`);
        for(const [x,y] of [[56,190],[124,190]])a+=nleaf(x,y,(x-90)*1.4,.6,'#5f9a4e');
        a+=`<ellipse cx="90" cy="138" rx="40" ry="52" fill="#c8901a"/><ellipse cx="88" cy="136" rx="38" ry="50" fill="#f0b83a"/>`;
        for(let r=0;r<8;r++)for(let k=0;k<6;k++){const x=60+k*12+(r%2?6:0),y=96+r*12;if(Math.hypot((x-90)/38,(y-138)/50)<.92)a+=`<path d="M${x} ${y}l6 -5 6 5 -6 5Z" fill="${(r+k)%2?'#d89a2a':'#f6c84a'}"/><circle cx="${x+6}" cy="${y}" r="1.2" fill="#8a5a10"/>`}
        a+=`<ellipse cx="70" cy="112" rx="10" ry="16" fill="#fff0a8" opacity=".5"/>`;return a;}},
      {name:'하늘까지 닿은 콩나무',face:[90,160],head:[70,10],neck:[90,176],st:'star',draw(){let a=soil();
        for(const [x,y] of [[56,40],[150,20],[30,30]])a+=G(`translate(${x} ${y})`,C(-12,4,10,'#ffffff')+C(0,-2,13,'#ffffff')+C(13,4,10,'#ffffff'));
        a+=`<path d="M84 196C60 150 120 120 86 80C60 50 110 30 92 0" stroke="#3f7a2a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M96 196C120 150 60 120 94 80C120 50 70 30 88 0" stroke="#5f9a3a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M82 192C62 150 116 122 84 84" stroke="#9ad06a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
        for(const [x,y,an] of [[64,140,-50],[116,120,50],[60,70,-40],[120,50,40],[76,24,-30]])a+=nleaf(x,y,an,.6,'#6fae54');
        for(const [x,y] of [[128,140],[52,104]])a+=`<path d="M${x} ${y}q10 6 6 20q-8 -2 -6 -20z" fill="#7ab85a"/>`;return a;}});
    def('blackberry',
      {name:'화끈한 고추',face:[90,124],head:[90,62],neck:[90,166],st:'fierce',draw(){let a=soil()+sstem('M90 194V150',5)+nleaf(84,176,-60,.6)+nleaf(96,172,60,.6,'#7cab5f');
        a+=`<path d="M70 82Q90 70 110 82L108 92H72Z" fill="#3f7a2a"/><path d="M90 74q-2 -12 6 -18" stroke="#3f7a2a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
        a+=`<path d="M70 90Q60 140 84 186Q92 196 96 186Q118 140 110 90Z" fill="#a8141a"/><path d="M72 90Q64 136 84 182Q88 188 90 184Q78 140 86 90Z" fill="#e0262a"/><path d="M78 98Q72 130 82 162" stroke="#ff8a7a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;
        for(const [x,y,ro,c] of [[40,120,20,'#e0262a'],[140,116,-20,'#f08a1a']])a+=G(`translate(${x} ${y}) rotate(${ro}) scale(.42) translate(-90 -130)`,`<path d="M70 90Q60 140 84 186Q92 196 96 186Q118 140 110 90Z" fill="${c}"/><path d="M70 82Q90 70 110 82L108 92H72Z" fill="#3f7a2a"/>`);return a;}},
      {name:'봉황이 깃든 봉황목',face:[90,154],head:[90,12],neck:[90,174],st:'fierce',draw(){let a=C(90,80,86,'#ffe8d0','',0,op(.5))+soil();
        a+=L('M86 124Q62 104 38 96','#6e4a30',7)+L('M94 120Q118 100 142 92','#6e4a30',7)+L('M90 110Q90 90 90 70','#6e4a30',6);
        a+=trunk(90,100,194,24,42,'#7a5236');
        a+=blobs([[24,86,20],[48,66,24],[76,52,26],[104,52,26],[132,66,24],[156,86,20],[60,90,22],[120,90,22],[90,82,26]],'#5f9a4a','#2f6a32');
        for(let i=0;i<34;i++){const an=i*2.39996,r=Math.sqrt(i)*11.5,x=90+Math.cos(an)*r*1.45,y=70+Math.sin(an)*r*.55;if(y<100)a+=ring(n(x),n(y),5,7,3.6,'#e8321a','#ff7a3a',(i*17)%72,1)+C(x,y,1.7,'#ffd84a')}
        a+=G('translate(128 34)',`<path d="M8 6Q26 20 46 24Q30 30 8 16Z" fill="#f2a03a"/><path d="M8 6Q30 30 40 46Q22 40 6 14Z" fill="#e8642a"/><path d="M6 8Q22 34 22 54Q10 40 2 12Z" fill="#f2c23a"/><ellipse cx="0" cy="6" rx="12" ry="8" fill="#e8462a"/><ellipse cx="-2" cy="4" rx="7" ry="4" fill="#ff8a5a"/><circle cx="-12" cy="-2" r="6" fill="#e8462a"/><path d="M-17 -3l-6 2 6 2z" fill="#f2c23a"/><circle cx="-13" cy="-3" r="1.2" fill="#2a1a10"/><path d="M-12 -8q-2 -8 4 -10M-10 -8q2 -8 8 -8" stroke="#f2c23a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-2 0Q8 -14 22 -10Q14 0 2 6Z" fill="#ff9a3a"/>`);
        return a;}});

    /* ===== 마음나무 ===== */
    def('elderoak',
      {name:'팔 벌린 반얀나무',face:[90,150],head:[90,20],neck:[90,172],st:'laugh',draw(){let a=soil();
        a+=L('M84 118Q60 104 34 100','#7a5034',7)+L('M96 118Q120 104 146 100','#7a5034',7);
        for(const [x,l] of [[30,96],[44,88],[58,80],[122,80],[136,88],[150,96]])a+=L(`M${x} 96Q${x+(x<90?-3:3)} ${96+l/2} ${x+(x<90?2:-2)} ${190-(x%3)*3}`,'#8a6446',x%2?2.6:3.6)+E(x+(x<90?2:-2),191-(x%3)*3,4,1.6,'#6b4a30');
        a+=trunk(90,104,194,28,48,'#946b47');
        a+=blobs([[30,82,24],[52,58,28],[90,44,32],[128,58,28],[150,82,24],[90,84,34],[60,90,22],[120,90,22]],'#5f9a52','#3a6a3a');
        return a;}},
      {name:'세상을 떠받친 세계수',face:[90,160],head:[90,6],neck:[90,178],st:'star',draw(){let a='';
        a+=`<defs><radialGradient id="wtg"><stop offset="0" stop-color="#f6ffd8" stop-opacity=".95"/><stop offset="1" stop-color="#e0f8d0" stop-opacity="0"/></radialGradient></defs>`+C(90,86,92,'url(#wtg)');
        a+=E(90,197,78,7,'#4f7a3a',op(.35))+E(90,195,64,5,'#9fd3ea',op(.55));
        for(const d of ['M70 186Q46 190 18 196','M110 186Q134 190 162 196','M78 190Q66 198 46 200','M102 190Q114 198 134 200'])a+=L(d,'#7a5034',6);
        for(const d of ['M76 110Q52 92 26 80','M104 110Q128 92 154 80','M80 90Q62 70 44 46','M100 90Q118 70 136 46','M90 80Q90 50 90 26'])a+=L(d,'#7a5034',8);
        a+=trunk(90,74,192,30,56,'#946b47');
        a+=L('M84 100Q78 130 88 160Q96 176 86 188','#6f9e57',2.4)+[[82,112],[90,150],[86,176]].map(([x,y])=>E(x,y,4,2,'#86b86a','',0,rot(-30,x,y))).join('');
        a+=blobs([[22,74,22],[44,48,26],[70,28,28],[110,28,28],[136,48,26],[158,74,22],[90,16,24],[56,80,22],[124,80,22],[90,56,30]],'#5fae6a','#3a7a48');
        for(let i=0;i<16;i++){const x=24+(i*37)%132,y=14+((i*23)%74);a+=C(x,y,3.4,'#fff3a8')+C(x,y,1.6,'#fffef0')}
        return a;}});
    // ── yeni stil yardımcıları (ağaç ailesi) ──
    const culm=(x,top,w,c,d,hl)=>{let o=`<path d="M${n(x-w/2)} 196V${top+w/2}Q${n(x-w/2)} ${top} ${x} ${top}Q${n(x+w/2)} ${top} ${n(x+w/2)} ${top+w/2}V196Z" fill="${d}"/><path d="M${n(x-w/2)} 196V${top+w/2}Q${n(x-w/2)} ${top} ${x} ${top}Q${n(x+w*.2)} ${top} ${n(x+w*.2)} ${top+w/2}V196Z" fill="${c}"/><path d="M${n(x-w*.3)} ${top+8}V192" stroke="${hl}" stroke-width="${n(w*.12)}" stroke-linecap="round" opacity=".7"/>`;
      for(let y=top+26;y<190;y+=26)o+=`<path d="M${n(x-w/2-1)} ${y}h${w+2}" stroke="${d}" stroke-width="3" stroke-linecap="round"/><path d="M${n(x-w/2)} ${y+2.5}h${w}" stroke="${hl}" stroke-width="1.2" opacity=".6"/>`;return o};
    const spray=(x,y,dir,s,c='#6fa24d',c2='#9ccc6e')=>G(`translate(${x} ${y}) scale(${dir*s} ${s})`,`<path d="M0 0Q14 -6 26 -2" stroke="#5a8740" stroke-width="1.6" fill="none"/>`+[[8,-3,-30],[14,-4,-10],[20,-3,15],[26,-2,30]].map(([px,py,an],i)=>`<path d="M${px} ${py}q12 -8 30 -2q-14 8 -30 2z" fill="${i%2?c2:c}" transform="rotate(${an} ${px} ${py})"/>`).join(''));
    const mleaf=(x,y,s,c)=>G(`translate(${n(x)} ${n(y)}) scale(${s})`,P('M0 -14L4 -6L10 -9L8 -2L14 0L8 3L10 9L3 6L0 14L-3 6L-10 9L-8 3L-14 0L-8 -2L-10 -9L-4 -6Z',c));
    const rope=(y,w)=>`<path d="M${90-w} ${y}Q90 ${y+10} ${90+w} ${y}" stroke="#c9b27a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${90-w} ${y}Q90 ${y+10} ${90+w} ${y}" stroke="#ead9a8" stroke-width="2" fill="none" stroke-dasharray="4 4"/>`+[-.75,-.4,0,.4,.75].map((f,i)=>{const x=90+f*w,yy=y+10*(1-f*f)*.95;return `<path d="M${n(x)} ${n(yy)}l-5 10 5 8 5-8z" fill="#fffaf0" stroke="#d8cfb8" stroke-width=".8"/>`}).join('');
    def('maple',
      {name:'붉게 물든 단풍나무',face:[90,158],head:[90,16],neck:[90,176],st:'wink',draw(){let a=soil();
        a+=L('M88 128Q66 108 46 100','#6e4329',6)+L('M94 124Q116 104 136 96','#6e4329',6);
        a+=trunk(90,104,194,22,40,'#7a4a2a');
        a+=blobs([[44,84,26],[66,56,30],[100,42,32],[132,60,28],[144,90,24],[90,86,32],[64,96,22],[118,96,22]],'#d9542f','#8f2a17');
        for(let i=0;i<22;i++)a+=mleaf(28+(i*37)%128,26+((i*23)%80),.62,['#f0a24a','#ffcf6a','#c2412f'][i%3]);
        for(const [x,y,s] of [[30,176,.7],[150,182,.6],[46,190,.5],[128,170,.55]])a+=G(`rotate(${x} ${x} ${y})`,mleaf(x,y,s,'#e87a3c'));
        return a;}},
      {name:'마을을 지키는 천년 당산나무',face:[90,156],head:[90,10],neck:[90,176],st:'cool',draw(){let a=soil();
        for(const d of ['M80 120Q50 100 24 88','M100 120Q130 100 156 88','M84 100Q70 70 54 46','M96 100Q112 70 128 44'])a+=L(d,'#6e4a30',10);
        for(const d of ['M70 186Q48 190 24 196','M110 186Q132 190 156 196'])a+=L(d,'#6e4a30',7);
        a+=trunk(90,90,194,40,64,'#8a6446');
        a+=L('M80 110Q74 140 82 170M100 112Q108 140 98 172','#5e3c26',2.5);
        a+=blobs([[22,76,22],[48,46,28],[86,26,30],[124,36,28],[156,70,22],[90,66,32],[56,84,20],[122,82,20]],'#5f9a4a','#355f30');
        a+=rope(132,26);
        a+=`<g fill="#a89f8c">${[[34,192,10],[44,186,8],[38,180,6],[146,192,10],[138,186,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}"/>`).join('')}</g><g fill="#c8c0ac">${[[32,190,5],[144,190,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y-2}" rx="${r}" ry="${r*.5}"/>`).join('')}</g>`;
        return a;}});
    def('bamboo',
      {name:'곧게 뻗은 대나무',face:[90,150],head:[90,14],neck:[90,176],st:'laugh',draw(){let a=soil();
        a+=culm(44,46,14,'#8ec364','#5a8740','#d9ecb5')+culm(138,34,14,'#8ec364','#5a8740','#d9ecb5');
        for(const [x,y,d] of [[44,70,-1],[44,110,-1],[138,60,1],[138,100,1],[51,90,1],[131,82,-1]])a+=spray(x,y,d,1);
        a+=culm(90,18,38,'#7db55a','#4c7a36','#d9ecb5');
        a+=spray(90,30,-1,1.2)+spray(90,30,1,1.2)+spray(90,56,-1,.9,'#7fb15a')+spray(90,56,1,.9,'#7fb15a');
        return a;}},
      {name:'백 년 만에 꽃핀 대나무숲',face:[90,150],head:[90,14],neck:[90,176],st:'star',draw(){let a='';
        a+=E(90,196,80,7,'#4f7a3a',op(.3));
        for(const [x,t,w] of [[12,60,10],[30,30,13],[54,50,11],[126,40,11],[150,22,13],[170,58,10]])a+=culm(x,t,w,'#a6d27a','#5a8740','#e6f4c8');
        for(const [x,y,d] of [[30,60,1],[54,80,-1],[126,70,1],[150,52,-1],[12,90,1],[170,96,-1]])a+=spray(x,y,d,.8,'#8ec364','#b6dd8a');
        a+=culm(90,16,38,'#e6cf6a','#a8901a','#fff3b8');
        for(let i=0;i<16;i++){const x=16+(i*23)%150,y=26+((i*31)%74);a+=L(`M${x} ${y}q-2 12 2 22`,'#c9b04a',1.2)+E(x+1,y+24,3.2,6,'#f6e08a')+E(x+5,y+14,2.6,5,'#fff0a8')+C(x+1,y+20,1.2,'#d9a94a');}
        return a;}});
    def('weepingcherry',
      {name:'화사한 벚나무',face:[90,158],head:[90,14],neck:[90,176],st:'sparkle',draw(){let a=soil();
        a+=L('M88 126Q64 106 44 98','#5e3b2c',6)+L('M94 122Q118 102 138 94','#5e3b2c',6);
        a+=trunk(90,104,194,20,36,'#6a4a3a');
        a+=blobs([[42,84,26],[66,54,30],[102,44,32],[134,62,28],[146,92,24],[90,86,32],[62,98,22],[118,98,22]],'#f6b3c6','#d97a98');
        for(let i=0;i<30;i++){const an=i*2.39996,r=10+Math.sqrt(i)*11;a+=bloom(n(90+Math.cos(an)*r*1.25),n(70+Math.sin(an)*r*.8),3.6,i%3?'#ffffff':'#ffd0dc','#f07a9a')}
        for(const [x,y] of [[24,150],[156,140],[40,178],[140,184],[60,166]])a+=E(x,y,3.5,2.2,'#ffc0d0','',0,rot(30,x,y));
        return a;}},
      {name:'하늘이 내린 신단수',face:[90,156],head:[90,8],neck:[90,176],st:'sparkle',draw(){let a='';
        a+=C(90,80,86,'#fff3c8','',0,op(.5));
        a+=P('M0 196L40 150L64 172L96 136L132 168L156 150L180 196Z','#9fb4c8')+P('M40 150L52 164L46 166ZM96 136L110 152L100 154Z','#ffffff',op(.8));
        a+=trunk(90,72,194,26,48,'#7a5a3e');
        a+=blobs([[34,62,24],[62,32,28],[100,22,30],[134,40,26],[150,70,22],[90,58,30]],'#4f9a6a','#2f6a4a');
        for(const [x,y] of [[34,64],[62,34],[100,24],[134,42],[150,72]])a+=C(x,y,12,'#fff3b0','',0,op(.35))+C(x,y,5.5,'#fff6c8');
        a+=rope(122,24);
        return a;}});
    def('elderginkgo',
      {name:'키다리 메타세쿼이아',face:[90,164],head:[90,10],neck:[90,180],st:'surprise',draw(){let a=soil();
        a+=trunk(90,130,194,14,28,'#9a5a3a');
        for(let t=0;t<8;t++){const y=20+t*15,w=10+t*8.5;a+=`<path d="M90 ${y-14}Q${90-w*.4} ${y} ${90-w} ${y+14}Q90 ${y+20} ${90+w} ${y+14}Q${90+w*.4} ${y} 90 ${y-14}Z" fill="${t%2?'#b9662e':'#cf7a38'}"/><path d="M90 ${y-12}Q${90-w*.3} ${y} ${90-w*.8} ${y+12}Q${90-w*.2} ${y+14} 90 ${y+12}Z" fill="#e8a05a" opacity=".8"/>`;}
        for(let i=0;i<26;i++){const x=56+(i*13)%68,y=26+((i*17)%112);if(Math.abs(x-90)<12+(y-20)*.55)a+=`<path d="M${x} ${y}l-4 3M${x} ${y}l4 3" stroke="#f6c486" stroke-width="1.2" stroke-linecap="round"/>`}
        return a;}},
      {ink:'#fff6e6',name:'석탄기의 거인 인목',face:[90,150],head:[90,10],neck:[90,172],st:'star',draw(){let a='';
        a+=E(90,196,72,8,'#3f5a3a',op(.4))+E(36,194,28,5,'#7fa0a8',op(.6));
        a+=L('M90 46L58 22M90 46L122 22','#5f7a4c',9)+L('M58 22L42 10M58 22L62 4M122 22L118 4M122 22L138 10','#5f7a4c',6);
        a+=`<path d="M72 196V52Q72 40 90 40Q108 40 108 52V196Z" fill="#4f6a40"/><path d="M72 196V52Q72 40 90 40Q96 40 96 52V196Z" fill="#6f8a56"/>`;
        for(let r=0;r<15;r++)for(let k=0;k<4;k++){const x=74+k*8+(r%2?4:0),y=50+r*10;if(x<106)a+=`<path d="M${x} ${y}l4 -4 4 4-4 5Z" fill="${k<2?'#8fae70':'#6a8a52'}"/><circle cx="${x+4}" cy="${y-1}" r="1" fill="#3f5a34"/>`}
        for(const [x,y] of [[42,10],[62,4],[118,4],[138,10]])for(let k=0;k<11;k++)a+=L(`M${x} ${y}l${n(Math.cos(k*.57-.3)*14)} ${n(Math.sin(k*.57-.3)*14)}`,k%2?'#4f8a3a':'#7ab35a',2);
        a+=`<g fill="#7aa85a">${[[20,190],[30,186],[150,190],[160,186]].map(([x,y])=>`<path d="M${x} ${y}q-6 -14 0 -22q6 8 0 22z"/>`).join('')}</g>`;
        return a;}});
    def('moonginkgo',
      {name:'향기로운 매화나무',face:[92,160],head:[70,20],neck:[92,178],st:'sleepy',draw(){let a=soil();
        a+=C(146,34,20,'#fff4c8',op(.9));
        a+=`<path d="M58 197Q69 184 69 164Q70 144 86 126L103 130Q102 146 105 164Q107 184 120 197Q89 202 58 197Z" fill="#3a2c2c"/><path d="M84 188Q79 152 94 130Q106 110 88 90Q70 70 82 42" stroke="#3a2c2c" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M74 192Q75 156 90 132Q100 112 84 92" stroke="#5a4646" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
        a+=L('M94 130Q122 120 140 96','#3a2c2c',7)+L('M88 90Q62 88 42 70','#3a2c2c',6)+L('M100 110Q120 96 126 74','#3a2c2c',4)+L('M84 60Q64 52 58 36','#3a2c2c',4);
        for(const [x,y] of [[82,42],[140,96],[42,70],[110,112],[66,84],[96,64],[122,108],[126,74],[58,36],[132,86],[52,64]])a+=bloom(x,y,6,'#ffffff','#f6d66b')+C(x+9,y+7,3.2,'#ffc0d0')+C(x-8,y+5,2.2,'#ffe0ea');
        for(let i=0;i<10;i++)a+=bloom(48+(i*19)%96,40+((i*29)%80),3.2,'#ffe0ea','#f6d66b');
        return a;}},
      {name:'달나라 계수나무',face:[90,156],head:[90,40],neck:[90,176],st:'sparkle',draw(){let a='';
        a+=C(90,92,88,'#fff6d2','',0,op(.95))+C(90,92,80,'#fff0b8');
        for(const [x,y,r] of [[36,60,10],[146,72,7],[134,146,12],[44,140,8],[110,40,6]])a+=C(x,y,r,'#f2dfa0');
        a+=trunk(90,104,190,18,32,'#8a6a4a')+L('M90 118L58 92M90 112L122 88','#8a6a4a',5);
        a+=blobs([[50,84,20],[72,58,24],[108,56,26],[132,82,20],[90,84,24]],'#6fae8a','#3f7d5a');
        for(let i=0;i<14;i++)a+=C(40+(i*29)%100,46+((i*17)%52),2.2,'#fff7c0');
        a+=`<g transform="translate(142 172)"><ellipse cx="0" cy="0" rx="12" ry="9" fill="#ffffff"/><circle cx="8" cy="-8" r="6" fill="#ffffff"/><path d="M6 -13q-2 -12 2 -14q3 4 0 14zM10 -13q2 -12 6 -12q0 6 -4 13z" fill="#ffffff"/><circle cx="10" cy="-9" r="1" fill="#3a2c2c"/><path d="M-20 4h10l-2 -14h-6z" fill="#c9b27a"/><path d="M-16 -10l-6 -14" stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"/></g>`;
        return a;}});
    return {forms:F,face};
  })();
  const fx2=n=>Number(n.toFixed(1));
  const star=(x,y,r,fill='#f6d66b')=>`<path d="M${x} ${y-r}L${fx2(x+r*.28)} ${fx2(y-r*.28)}L${x+r} ${y}L${fx2(x+r*.28)} ${fx2(y+r*.28)}L${x} ${y+r}L${fx2(x-r*.28)} ${fx2(y+r*.28)}L${x-r} ${y}L${fx2(x-r*.28)} ${fx2(y-r*.28)}Z" fill="${fill}" stroke="#fffbe8" stroke-width=".8"/>`;
  let auraSeq=0;
  const finalAura=c=>{const id='aura'+(++auraSeq);return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".7"/><stop offset=".55" stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="90" cy="104" r="96" fill="url(#${id})"/>`;};
  const finalSparkles=()=>star(22,34,7)+star(160,24,6)+star(166,132,5)+star(14,120,5)+star(90,6,5);
  // 친구 색깔 = 계절·빛 '분위기'. 원색을 그대로 입히지 않고, 식물 종류마다 자연에 있을 법한 색으로만 바꿔요.
  //  (해바라기는 분홍·레몬·붉은·하얀·크림 해바라기가 될 수 있지만 보라·파랑은 되지 않아요.)
  //  [대표 색 색상(도), 최대 채도, 밝기 조절] · 'W'는 하얀 품종
  const W='W';
  const FAMILY_TONES={
    petal:    {spring:[338,.55,.08],summer:[48,.8,.02],autumn:[12,.68,-.05],winter:W,sunset:[6,.6,0],dawn:[22,.5,.12],moon:[48,.28,.18]},
    mushroom: {spring:[350,.35,.1],summer:[38,.7,.02],autumn:[8,.62,-.05],winter:W,sunset:[24,.62,0],dawn:[285,.3,.02],moon:[195,.28,.08]},
    succulent:{spring:[340,.35,.06],summer:[85,.42,.02],autumn:[14,.48,-.04],winter:[205,.14,.12],sunset:[26,.48,0],dawn:[275,.24,.04],moon:[215,.2,.05]},
    clover:   {spring:[340,.45,.08],summer:[105,.5,0],autumn:[18,.5,-.05],winter:W,sunset:[28,.52,0],dawn:[290,.28,-.02],moon:[200,.2,.06]},
    berry:    {spring:[345,.55,.1],summer:[356,.72,0],autumn:[345,.6,-.12],winter:W,sunset:[28,.7,.02],dawn:[320,.35,.1],moon:[332,.45,-.18]},
    tree:     {spring:[340,.45,.14],summer:[100,.5,0],autumn:[12,.6,-.03],winter:[180,.1,.18],sunset:[24,.6,0],dawn:[45,.7,.02],moon:[200,.28,.02]}
  };
  FAMILY_TONES.seed=FAMILY_TONES.sprout=FAMILY_TONES.tree;
  // 대표 색이 아닌 잎·줄기(초록)도 분위기에 맞게 살짝 물들여요.
  const LEAF_TONES={spring:([h,s,l])=>[h-4,s,l+.04],summer:x=>x,autumn:([h,s,l])=>[Math.max(55,h-35),s*.8,l-.02],winter:([h,s,l])=>[h,s*.35,l+.12],
    sunset:([h,s,l])=>[h-14,s*.9,l],dawn:([h,s,l])=>[h+6,s*.7,l+.04],moon:([h,s,l])=>[h+20,s*.6,l-.04]};
  const GREEN_BODY=new Set(['succulent','clover','tree','sprout','seed']);
  const CHEEK='#efb69f';
  function hexToHsl(hex){let h=hex.slice(1);if(h.length===3)h=h.split('').map(c=>c+c).join('');const r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,ss=0;if(mx!==mn){const d=mx-mn;ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60;}return [hh,ss,l];}
  function hslToHex(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));l=Math.max(.06,Math.min(.97,l));const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');}
  const tintCache=new Map();
  function tintArt(art,mood,family,leafOnly=false){
    const tones=FAMILY_TONES[family]||FAMILY_TONES.petal,tone=tones[mood];if(!tone)return art;
    const key=mood+family+(leafOnly?'L':'')+'|'+art.length+'|'+art.slice(0,80)+art.slice(-80);if(tintCache.has(key))return tintCache.get(key);
    const counts={};for(const m of art.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)){const c=m[0].toLowerCase();counts[c]=(counts[c]||0)+1;}
    const info=Object.entries(counts).map(([c,n])=>[c,n,hexToHsl(c)]);
    const green=([h,s,l])=>h>=60&&h<=200&&s>=.07&&l>=.2&&l<=.93;
    const brown=([h,s,l])=>h>=8&&h<=50&&l<.56;
    const body=GREEN_BODY.has(family)&&!leafOnly;
    // 대표 색: 초록이 아닌 선명한 색(꽃잎·갓·열매). 초록 몸 식물은 잎·몸통도 대표 색으로 봐요.
    const sig=info.filter(([,,x])=>x[1]>=.35&&x[2]>=.3&&x[2]<=.93&&!green(x)&&!brown(x)).concat(body?info.filter(([,,x])=>green(x)):[]);
    const map={};
    if(sig.length){
      const dom=sig.slice().sort((a,b)=>b[1]-a[1])[0][2][0];
      for(const [c,,[h,s,l]] of sig){
        if(tone===W){map[c]=hslToHex(h,.08,.72+l*.26);continue;}
        const [th,maxS,dl]=tone;map[c]=hslToHex(th+Math.max(-12,Math.min(12,((h-dom+540)%360)-180)),maxS*(.7+.3*Math.min(1,s)),l+dl);
      }
    }
    if(!body)for(const [c,,x] of info)if(green(x)&&!map[c]){const [h,s,l]=LEAF_TONES[mood](x);map[c]=hslToHex(h,s,l);}
    const out=art.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,m=>map[m.toLowerCase()]||m);
    if(tintCache.size>300)tintCache.clear();tintCache.set(key,out);return out;
  }
  let shadeSeq=0;
  // 모습마다 얼굴 자리: [옆으로, 아래로, 너비, 높이, 밝은 표정, 볼 없음, 옹이색]. 얼굴이 몸 밖으로 나가지 않게 맞춘 값
  const YUZ={'mushroom':[0,0,.86,.95],'mushroom/matsutake':[0,0,.9,.96],'mushroom/horn':[0,0,.9,.96],'mushroom/reishi':[-3,2,.6,.86,1,1],'petal/sunflower':[0,0,1,1,1],
   starclover20:[-8,10,.8,.92],moonginkgo15:[-5,5,.7,.88,1],violeteuphorbia20:[0,15,.85,.72],redreishi20:[0,-15,1,1,1],redreishi15:[0,0,.95,.95,1],goldclover20:[0,0,.62,.9,1,1],frostclover20:[0,2,.72,.86,1,0,'#5a3f2c'],goldraspberry20:[0,-2,.78,.88,0,0,'#5fa83e'],
   baekdansim15:[0,0,.72,.8],fiveleaf15:[0,-23,.72,.84,1],bouquetclover20:[0,0,.8,.9],goldcactus15:[0,0,.78,.88],starclover15:[0,2,.72,.8],firehorn15:[0,-17,1,1],twinmatsutake20:[0,-19,1,1],twinmatsutake15:[0,-11,.95,.95,1],nightreishi20:[0,-17,1,1,1],nightreishi15:[0,0,.95,.95,-1],moonflower15:[0,-3,.8,.85],goldmatsutake15:[0,15,.95,.95],goldmatsutake20:[0,0,.92,.95],bluerose15:[0,0,.8,.86],
   bamboo15:[0,0,.82,.95],bamboo20:[0,0,.86,.95],silverwave20:[0,0,.74,.92],elderginkgo20:[0,0,.84,.95],elderginkgo15:[0,0,.6,.84],baekdansim20:[0,0,.8,.93],bloomcactus20:[0,0,.7,.88],'succulent/cactus':[0,0,.86,.95],
   fiveleaf20:[0,0,.84,.95],whiteberry20:[0,0,.78,.93,1],moonflower20:[0,0,.88,.95,1],blackberry20:[0,0,.88,.95,1],elderoak15:[0,0,.8,.94],elderoak20:[0,0,.95,1],maple15:[0,0,.8,.94,1],weepingcherry15:[0,0,.66,.86,1],weepingcherry20:[0,0,.82,.94],moonginkgo20:[0,0,.9,.95],ringclover20:[-1,0,.76,.92],tree:[0,0,.74,.9],'tree/oak':[0,0,.86,.95],'tree/willow':[0,0,.86,.95],'tree/ginkgo':[0,0,.86,.95],blackberry15:[0,0,.92,.95],violetberry20:[0,0,1,1,1]};
  function creatureSVG(pet,route,level,color='#aac875',silhouette=false,branch,tint,rich=false){
    const g=plantGeometry(pet,route,level,branch),kind=g.family,adult=g.adult;let richOverlay='';
    const C=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
    const leaf=(x,y,angle,size=1,fill='#648e52')=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"><path d="M0 0Q-24 -24 0 -58Q26 -26 0 0Z" fill="${fill}" stroke="#416e42" stroke-width="1.3"/><path d="M0 -3V-50M0 -20L-10 -30M0 -30L9 -40" stroke="#b5c695" stroke-width="1" fill="none"/></g>`;
    let art='';
    if(kind==='seed'){
      art='<path d="M91 96C52 107 48 152 67 177C87 201 121 178 126 148C128 124 110 103 91 96Z" fill="#8a6a40"/><path d="M91 100C56 110 53 151 70 174C88 196 117 176 121 148C123 126 107 106 91 100Z" fill="#b89360"/><path d="M84 106C66 118 60 140 66 158Q72 130 92 108Z" fill="#d4b383" opacity=".8"/><path d="M92 108Q71 147 85 174" stroke="#ead3a8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M108 126l10 6M104 166l9 -8" stroke="#8a6a40" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>';
    }else if(kind==='sprout'){
      const nl=(x,y,an,sc,c)=>`<g transform="translate(${x} ${y}) rotate(${an}) scale(${sc})"><path d="M0 0Q-24 -26 0 -60Q26 -28 0 0Z" fill="${mixHex(c,'#1d3320',.25)}"/><path d="M0 0Q-24 -26 0 -60Z" fill="${c}"/><path d="M0 -4Q-2 -30 0 -54" stroke="${mixHex(c,'#fffbe0',.5)}" stroke-width="1.6" fill="none"/></g>`;
      art='<path d="M90 160Q94 136 91 104" stroke="#4f7a3e" stroke-width="7" fill="none" stroke-linecap="round"/>'+nl(91,112,-57,.9,'#6fae54')+nl(92,103,52,.8,'#8cc66a');
      art+='<ellipse cx="90" cy="158" rx="32" ry="38" fill="#9c7f55"/><ellipse cx="89" cy="155" rx="29" ry="35" fill="#c9ad80"/><path d="M72 136Q66 156 72 176Q70 150 86 128Z" fill="#e0c79c" opacity=".8"/><path d="M90 126Q80 156 88 186" stroke="#e8d3ac" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';
    }else if(kind==='petal'){
      const nl=(x,y,an,sc,c='#6f9e57')=>`<g transform="translate(${x} ${y}) rotate(${an}) scale(${sc})"><path d="M0 0Q-24 -26 0 -60Q26 -28 0 0Z" fill="${mixHex(c,'#1d3320',.25)}"/><path d="M0 0Q-24 -26 0 -60Z" fill="${c}"/><path d="M0 -4Q-2 -30 0 -54" stroke="${mixHex(c,'#fffbe0',.5)}" stroke-width="1.6" fill="none"/></g>`;
      art='<path d="M90 191Q100 150 90 112" stroke="#4f7a3e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M88 190Q97 150 88 114" stroke="#6f9a52" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>'+nl(95,166,-62,.85)+nl(93,150,60,.72,'#7cab5f');
      const petalRing=(n,len,wid,c1,c2,rotOff=0,cy=91)=>{let o='';for(let i=0;i<n;i++){const an=i*360/n+rotOff;o+=`<g transform="rotate(${an} 90 ${cy})"><path d="M90 ${cy}C${90-wid} ${cy-len*.35} ${90-wid*.8} ${cy-len*.95} 90 ${cy-len}C${90+wid*.8} ${cy-len*.95} ${90+wid} ${cy-len*.35} 90 ${cy}Z" fill="${c1}"/><path d="M90 ${cy-len*.18}C${90-wid*.55} ${cy-len*.45} ${90-wid*.5} ${cy-len*.88} 90 ${cy-len*.93}C${90+wid*.2} ${cy-len*.8} ${90+wid*.15} ${cy-len*.45} 90 ${cy-len*.18}Z" fill="${c2}"/></g>`}return o};
      if(!adult){
        const pn=level>=5?8:6;
        art+=petalRing(pn,58,20,'#e59aa6','#f8cfd2',0)+petalRing(pn,44,15,'#f0b2bb','#fde4e4',180/pn);
        art+=`<circle cx="90" cy="93" r="25" fill="#d9a441"/><circle cx="90" cy="91" r="23" fill="#f1c95c"/><circle cx="84" cy="85" r="10" fill="#f8de8e"/>`;
        for(let i=0;i<10;i++)art+=C(90+Math.cos(i*.63)*17,91+Math.sin(i*.63)*17,1.6,'#c98f2e');
      }else if(route==='sunflower'){
        art+=petalRing(22,72,11,'#e0a52c','#f6d257',0,86)+petalRing(18,60,10,'#eab83a','#fbe27a',8,86);
        art+=`<circle cx="90" cy="88" r="38" fill="#5a3b22"/><circle cx="90" cy="86" r="35" fill="#7a5130"/><circle cx="82" cy="78" r="16" fill="#8f6238" opacity=".8"/>`;
        for(let k=1;k<120;k++){const r=2.9*Math.sqrt(k),an=k*2.39996;if(r>32)break;art+=C(90+Math.cos(an)*r,86+Math.sin(an)*r,1.3,k%3?'#c99e56':'#3e2716')}
      }else if(route==='rose'){
        art+=nl(76,128,-80,.55,'#5f8f4c')+nl(104,128,80,.55,'#5f8f4c');
        art+=`<circle cx="90" cy="88" r="44" fill="#a8455e"/>`;
        for(let i=0;i<6;i++)art+=`<g transform="rotate(${i*60} 90 88)"><path d="M90 88C60 84 46 60 58 46C70 34 86 40 90 50C94 40 110 34 122 46C134 60 120 84 90 88Z" fill="${i%2?'#c8607a':'#d4768c'}"/><path d="M90 84C70 78 62 62 70 54C78 48 86 52 90 60Z" fill="#e39aaa" opacity=".8"/></g>`;
        art+=`<circle cx="90" cy="88" r="26" fill="#b84d68"/><path d="M90 66C108 66 116 80 110 94C104 106 86 108 78 98C70 88 76 76 88 76C98 76 102 86 96 92" fill="none" stroke="#e8a4b2" stroke-width="5" stroke-linecap="round"/><path d="M90 66C74 66 64 78 66 90" fill="none" stroke="#9c3a54" stroke-width="3" stroke-linecap="round"/>`;
      }else{
        for(let i=0;i<5;i++)art+=`<g transform="rotate(${i*72} 90 91)"><path d="M90 91C54 78 44 44 58 30C70 20 84 26 90 36C98 24 114 20 124 32C136 50 124 78 90 91Z" fill="#cf8fbf"/><path d="M90 86C64 74 58 50 66 40C74 32 84 36 90 46C96 36 108 32 116 40C124 52 116 74 90 86Z" fill="#ecc6e0"/><path d="M90 91L80 62M90 91L90 58M90 91L100 62" stroke="#b0447e" stroke-width="2.2" stroke-linecap="round" opacity=".7"/></g>`;
        art+=`<circle cx="90" cy="91" r="15" fill="#b0447e"/><circle cx="90" cy="91" r="9" fill="#8f2f62"/><path d="M92 88L106 56" stroke="#f4e3c4" stroke-width="5" stroke-linecap="round"/>`;
        for(const [x,y] of [[105,54],[110,51],[109,59],[102,59],[113,56],[107,48]])art+=C(x,y,2.8,'#f0c84e');
      }
    }else if(kind==='mushroom'){
      art='';
      if(adult&&route==='reishi'){
        art+='<path d="M98 110Q86 150 102 190" stroke="#6b3a22" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M93 116Q84 150 96 186" stroke="#9a5a36" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>';
        const sh='M101 118C38 144 8 112 18 70C27 38 62 20 88 42C113 12 162 38 167 78C171 110 144 132 101 118Z';
        art+=`<path d="${sh}" fill="#e6c48a"/><path d="M100 112C44 134 20 106 28 74C36 48 64 34 88 52C112 28 152 46 156 80C160 106 136 124 100 112Z" fill="#c8793a"/><path d="M99 104C54 120 36 98 42 76C49 58 70 50 88 64C110 44 140 58 143 82C146 102 128 114 99 104Z" fill="#9c4a28"/><path d="M98 96C66 106 54 92 58 78C63 66 76 64 88 74C106 60 126 70 128 84C130 98 118 104 98 96Z" fill="#7a3418"/>`;
        art+='<path d="M40 70C50 50 70 44 84 54M108 50C126 44 146 54 152 70" stroke="#f3d9a8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="72" cy="66" rx="14" ry="5" fill="#fff" opacity=".18" transform="rotate(-20 72 66)"/>';
      }else{
        const capC=adult&&route==='horn'?'#8a7462':adult&&route==='matsutake'?'#9a6a42':'#b0824f',capD=mixHex(capC,'#2a1a10',.35),capL=mixHex(capC,'#fff3dc',.35);
        art+='<path d="M74 100Q66 146 62 184Q90 198 118 184Q110 140 106 100Z" fill="#e7d8b6"/><path d="M92 100Q100 146 104 190Q112 188 118 184Q110 140 106 100Z" fill="#cdb98f"/><path d="M76 120Q70 150 68 178" stroke="#fff6e2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>';
        if(adult&&route==='matsutake')art+='<path d="M68 128Q90 142 112 128L113 140Q90 154 67 140Z" fill="#cbb48c"/><path d="M68 140Q90 152 112 140" stroke="#a89068" stroke-width="1.5" fill="none"/>';
        art+=`<path d="M20 112Q26 42 90 40Q154 42 160 112Q92 132 20 112Z" fill="${capD}"/><path d="M24 106Q30 46 90 44Q150 46 156 106Q92 124 24 106Z" fill="${capC}"/><path d="M40 80Q50 54 84 50Q60 62 52 90Z" fill="${capL}" opacity=".85"/>`;
        art+=`<path d="M24 108Q90 96 156 108Q96 132 24 108Z" fill="#efe2c4"/>`;for(let i=0;i<15;i++){const x=32+i*8.4;art+=`<path d="M90 120L${x.toFixed(1)} ${(109+Math.abs(x-90)*.1).toFixed(1)}" stroke="#c9b48c" stroke-width="1"/>`}
        for(const [x,y,r] of [[56,76,6],[88,58,7],[120,78,6],[72,96,4.5],[110,96,5],[42,98,3.5],[138,96,4]])art+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.75}" fill="${capL}" opacity=".75"/>`;
        if(adult&&route==='horn')art+=`<path d="M46 74Q22 48 38 12Q44 44 66 54Z" fill="#d9c9a6"/><path d="M46 74Q30 50 38 12Q36 46 52 62Z" fill="#b8a580"/><path d="M116 54Q146 40 144 10Q162 48 136 76Z" fill="#d9c9a6"/><path d="M136 76Q156 48 144 10Q150 46 128 66Z" fill="#b8a580"/>`;
      }
    }else if(kind==='clover'){
      const silv=adult&&route==='silver',c1=silv?'#9cc2b0':'#6fae5c',c2=silv?'#c4e0d2':'#93c977',c3=silv?'#e9f6ef':'#c4e6a2';
      art='<path d="M90 190Q102 156 90 118" fill="none" stroke="#4f7a3e" stroke-width="6.5" stroke-linecap="round"/><path d="M88 188Q99 156 88 122" fill="none" stroke="#7aa65e" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
      art+=`<g transform="translate(97 172) rotate(62) scale(.6)"><path d="M0 0Q-24 -26 0 -60Q26 -28 0 0Z" fill="#4f8a44"/><path d="M0 0Q-24 -26 0 -60Z" fill="#6fa857"/></g>`;
      const n=adult&&route!=='silver'||silv?4:3;
      for(let i=0;i<n;i++)art+=`<g transform="rotate(${i*360/n+(n===3?0:45)} 90 116)"><path d="M90 116C62 108 42 82 54 62C66 46 84 52 90 68C96 52 114 46 126 62C138 82 118 108 90 116Z" fill="${mixHex(c1,'#1d3320',.25)}"/><path d="M90 112C66 104 50 82 60 66C70 54 84 58 90 72C96 58 110 54 120 66C130 82 114 104 90 112Z" fill="${c1}"/><path d="M60 70C68 58 80 60 86 70C78 66 68 66 60 70Z" fill="${c3}" opacity=".8"/><path d="M76 84Q90 96 104 84" stroke="${c2}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M90 112V74" stroke="${c2}" stroke-width="1.6" opacity=".8"/></g>`;
      if(silv)for(const [x,y] of [[40,50],[140,44],[150,120],[30,118]])art+=`<path d="M${x} ${y-7}L${x+2} ${y-2}L${x+7} ${y}L${x+2} ${y+2}L${x} ${y+7}L${x-2} ${y+2}L${x-7} ${y}L${x-2} ${y-2}Z" fill="#fff" opacity=".9"/>`;
      if(adult&&route==='crimson'){art+='<path d="M92 140Q110 100 116 58" stroke="#4f7a3e" stroke-width="4" fill="none" stroke-linecap="round"/>';for(let i=0;i<26;i++){const an=i*2.4,r=3+i*.55;art+=`<ellipse cx="${(116+Math.cos(an)*r*.8).toFixed(1)}" cy="${(42+Math.sin(an)*r).toFixed(1)}" rx="3.4" ry="6" fill="${i%3?'#d0567a':'#e98aa8'}" transform="rotate(${(an*57)%360} ${(116+Math.cos(an)*r*.8).toFixed(1)} ${(42+Math.sin(an)*r).toFixed(1)})"/>`}}
    }else if(kind==='berry'){
      const nl=(x,y,an,sc,c='#6f9e57')=>`<g transform="translate(${x} ${y}) rotate(${an}) scale(${sc})"><path d="M0 0Q-24 -26 0 -60Q26 -28 0 0Z" fill="${mixHex(c,'#1d3320',.25)}"/><path d="M0 0Q-24 -26 0 -60Z" fill="${c}"/><path d="M0 -4Q-2 -30 0 -54" stroke="${mixHex(c,'#fffbe0',.5)}" stroke-width="1.6" fill="none"/></g>`;
      art='<path d="M90 190Q70 140 90 70" fill="none" stroke="#5a7f45" stroke-width="5.5" stroke-linecap="round"/>'+nl(86,172,-62,.75)+nl(87,160,62,.7,'#7cab5f');
      if(adult&&route==='blueberry'){
        for(const [x,y,r] of [[68,100,22],[108,96,22],[90,126,23],[64,138,20],[114,136,20]])art+=`<circle cx="${x}" cy="${y+2}" r="${r}" fill="#3f4c7e"/><circle cx="${x}" cy="${y}" r="${r*.95}" fill="#6273a8"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.42}" fill="#8f9fca" opacity=".8"/><path d="M${x-5} ${y-r*.75}l5 4 5-4-5 -3z" fill="#2f3a66"/><circle cx="${x+r*.35}" cy="${y-r*.5}" r="2" fill="#fff" opacity=".7"/>`;
      }else if(adult&&route==='raspberry'){
        for(let row=0;row<6;row++)for(let col=0;col<6-row;col++){const x=50+col*16+row*8,y=86+row*14;art+=`<circle cx="${x}" cy="${y+1.5}" r="10" fill="#a83c58"/><circle cx="${x}" cy="${y}" r="9" fill="${(row+col)%2?'#d45a78':'#e0728e'}"/><circle cx="${x-3}" cy="${y-3}" r="3" fill="#f6b3c4" opacity=".8"/>`}
      }else{
        art+='<path d="M46 88Q46 66 90 80Q134 66 134 90Q130 142 90 168Q50 142 46 88Z" fill="#b8424a"/><path d="M50 88Q52 70 90 82Q128 70 128 92Q124 136 90 160Q56 136 50 88Z" fill="#df5f63"/><path d="M58 92Q60 78 82 84Q66 96 66 120Z" fill="#f29a92" opacity=".75"/>';
        for(let y=96;y<150;y+=13)for(let x=62+((y/13)%2)*8;x<122-(y-95)*.35;x+=16)if(Math.abs(x-90)<44-(y-96)*.55)art+=`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="3" fill="#f6dc8c"/>`;
      }
      for(let i=0;i<6;i++)art+=nl(90,82,-100+i*40,.36,i%2?'#5f9a4e':'#7fb862');
    }else if(kind==='tree'){
      const br=(d,w)=>`<path d="${d}" stroke="#7a5034" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
      art=``;
      if(adult&&route==='willow'){
        art+=br('M90 120Q70 96 48 88',6)+br('M92 118Q112 94 134 86',6)+br('M90 110Q90 84 92 60',7);
        art+=shadeBlobs([[54,78,24],[90,58,30],[126,78,24],[72,64,22],[108,64,22]],'#8fb36e','#5a8448');
        art+=shadeTrunk(90,100,189,20,40,'#8a6a48');
        for(let i=0;i<11;i++){const x=34+i*11.2,len=58+((i*17)%5)*9,sw=(i%2?-1:1)*4;let st=`<path d="M${x} ${72+(i%3)*4}Q${x+sw} ${110} ${x+sw*1.6} ${72+len}" stroke="#5f8a4c" stroke-width="1.8" fill="none"/>`;
          for(let y=86+(i%2)*6;y<70+len;y+=9){const xx=x+sw*((y-72)/len)*1.4;st+=`<ellipse cx="${(xx-3).toFixed(1)}" cy="${y}" rx="4.2" ry="1.9" fill="${(y+i)%3?'#9cc27a':'#7aa65e'}" transform="rotate(-55 ${(xx-3).toFixed(1)} ${y})"/><ellipse cx="${(xx+3).toFixed(1)}" cy="${y+3}" rx="4.2" ry="1.9" fill="${(y+i)%3?'#88b56b':'#b2d08f'}" transform="rotate(55 ${(xx+3).toFixed(1)} ${y+3})"/>`}
          art+=`<g class="wl">${st}</g>`}
      }else if(adult&&route==='ginkgo'){
        art+=br('M88 124Q66 104 46 98',6)+br('M94 122Q116 102 136 96',6);
        art+=shadeTrunk(90,96,189,20,42,'#8a6a48');
        art+=shadeBlobs([[50,94,26],[72,66,30],[108,64,30],[132,92,26],[90,94,32],[90,44,24]],'#e8c14a','#b98a24');
        const fan=(x,y,r,c)=>`<path d="M${x} ${y}L${x-7*r} ${y-9*r}Q${x} ${y-14*r} ${x+7*r} ${y-9*r}Z" fill="${c}"/><path d="M${x} ${y}L${x} ${y-11*r}" stroke="#b98a24" stroke-width=".7"/>`;
        for(const [x,y,ro] of [[30,150,-20],[150,160,25],[70,186,10],[118,182,-30]])art+=`<g transform="rotate(${ro} ${x} ${y})">${fan(x,y,.7,'#f2cf5c')}</g>`;
      }else{
        art+=br('M88 128Q68 110 50 104',6)+br('M94 126Q114 108 132 102',6)+br('M90 116Q86 92 80 70',5);
        art+=shadeTrunk(90,100,189,22,42,'#946b47');
        const big=adult?[[44,96,26],[64,64,30],[90,48,30],[116,64,30],[136,96,26],[90,92,36],[66,100,24],[114,100,24]]:[[54,98,24],[72,68,28],[108,68,28],[126,98,24],[90,96,30],[90,56,22]];
        art+=shadeBlobs(big,'#78a85f','#4a7a43');
        if(adult)for(const [x,y] of [[52,118],[128,116],[100,124]])art+=`<path d="M${x} ${y-12}v6" stroke="#5a4a2a" stroke-width="1.4"/><ellipse cx="${x}" cy="${y}" rx="6" ry="8" fill="#b98a4e"/><ellipse cx="${x-2}" cy="${y-2}" rx="2" ry="3" fill="#dcb47a"/><path d="M${x-7} ${y-5}Q${x} ${y-15} ${x+7} ${y-5}Z" fill="#7a5a32"/><path d="M${x-6} ${y-7}h12" stroke="#5e4424" stroke-width="1" stroke-dasharray="1.5 1.5"/>`;
      }
    }else{
      art='';
      const lf=(an,len,w,c,cx=90,cy=140,tip)=>`<g transform="rotate(${an} ${cx} ${cy})"><path d="M${cx} ${cy}C${cx-w} ${cy-len*.3} ${cx-w*.8} ${cy-len*.85} ${cx} ${cy-len}C${cx+w*.8} ${cy-len*.85} ${cx+w} ${cy-len*.3} ${cx} ${cy}Z" fill="${mixHex(c,'#1d3320',.22)}"/><path d="M${cx} ${cy-4}C${cx-w*.75} ${cy-len*.3} ${cx-w*.6} ${cy-len*.8} ${cx} ${cy-len*.95}Z" fill="${c}"/>${tip?`<path d="M${cx-3} ${cy-len*.9}L${cx} ${cy-len}L${cx+3} ${cy-len*.9}Z" fill="${tip}"/>`:''}</g>`;
      if(!adult){
        art+='<path d="M76 140L74 188Q90 196 108 188L104 140Z" fill="#a2865e"/><path d="M92 140L96 192Q104 190 108 188L104 140Z" fill="#86694a"/>';
        const n=level>=5?9:7;for(let i=0;i<n;i++)art+=lf(i*360/n,46,15,'#8fb38f',90,140,'#d98a8a');
        for(let i=0;i<n;i++)art+=lf(i*360/n+180/n,30,11,'#b4d1a8',90,140,'#e3a0a0');
        art+=`<circle cx="90" cy="140" r="8" fill="#d4e6c4"/>`;
      }else if(route==='undulata'){
        art+='<path d="M80 120L76 188Q91 196 110 188L102 120Z" fill="#9a8a6c"/>';
        const wav=(an,c)=>`<g transform="rotate(${an} 90 140)"><path d="M90 140C60 128 46 104 50 84C42 76 48 66 56 66C52 54 62 46 70 52C74 40 86 38 90 48C94 38 106 40 110 52C118 46 128 54 124 66C132 66 138 76 130 84C134 104 120 128 90 140Z" fill="${mixHex(c,'#1d3320',.2)}"/><path d="M90 134C64 122 54 102 58 86C52 78 58 72 64 72C62 62 70 58 76 62C80 52 88 52 90 58C92 52 100 52 104 62C110 58 118 62 116 72C122 72 128 78 122 86C126 102 116 122 90 134Z" fill="${c}"/><path d="M58 86C52 78 58 72 64 72C62 62 70 58 76 62C80 52 88 52 90 58C92 52 100 52 104 62C110 58 118 62 116 72C122 72 128 78 122 86" fill="none" stroke="#f2f6ee" stroke-width="2.6" stroke-linecap="round"/></g>`;
        art+=`<g transform="translate(90 140) scale(.68) translate(-90 -140)">${[0,1,2,3,4].map(i=>wav(i*72-36,'#9fbfab')).join('')}</g><g transform="translate(90 140) scale(.46) translate(-90 -140)">${[0,1,2].map(i=>wav(i*120,'#c2dbc8')).join('')}</g>`;
      }else if(route==='euphorbia'){
        art+='<path d="M60 110Q54 72 89 68Q126 72 122 110L128 168Q118 194 89 194Q58 192 52 168Z" fill="#8f7452"/><path d="M64 110Q60 78 89 74Q120 78 116 110L120 166Q112 186 89 186Q64 186 60 166Z" fill="#b39468"/><path d="M68 108Q66 82 86 78Q72 92 72 120Z" fill="#d4b98a" opacity=".7"/>';
        for(let y=96;y<182;y+=12)for(let x=66+((y/12)%2)*6;x<118;x+=12)art+=`<path d="M${x} ${y}l5 -5 5 5 -5 5Z" fill="${(x+y)%3?'#9c7f58':'#c7aa7c'}"/>`;
        for(let i=0;i<9;i++)art+=lf(-96+i*24,52,10,i%2?'#5f9a46':'#7cb35a',90,80);
      }else{
        const body='M72 182V110H56Q30 110 30 86V64Q30 48 43 48Q56 48 56 64V84H72V42Q72 16 94 16Q116 16 116 42V112H132V82Q132 66 145 66Q158 66 158 82V112Q158 138 130 138H116V186Q94 198 72 182Z';
        art+=`<path d="${body}" fill="#4f7e52"/><clipPath id="cc${level}"><path d="${body}"/></clipPath><g clip-path="url(#cc${level})"><rect x="0" y="0" width="180" height="210" fill="#6f9e5e" transform="translate(-6 0)"/><path d="M100 0V210M84 0V210" stroke="#86b46f" stroke-width="5"/><path d="M110 0V210M76 0V210M44 0V210M150 0V210" stroke="#4f7e52" stroke-width="3"/><rect x="104" y="0" width="80" height="210" fill="#3f6a44" opacity=".35"/></g>`;
        for(let y=36;y<180;y+=16)for(const x of [76,92,108])art+=`<path d="M${x-3} ${y-3}l6 6m-6 0l6 -6" stroke="#f3ecc8" stroke-width="1.3"/>`;
        art+=`<g transform="translate(94 16)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-8" rx="5" ry="9" fill="#ef7a9a" transform="rotate(${a})"/>`).join('')}<circle r="4.5" fill="#f6d36a"/></g>`;
      }
    }
    // Lv.15 갈래 · Lv.20 최종 진화
    if(g.form){
      art=g.form.draw();
      if(level>=20)art=(silhouette?'':finalAura(g.form.aura||'#fff0b3'))+art+(silhouette?'':finalSparkles());
      // Lv.16 ~ 19: 레벨마다 신비한 빛 알갱이가 하나씩 늘어나요.
      else if(level>15&&!silhouette)art=`<ellipse cx="90" cy="110" rx="${60+(level-15)*6}" ry="${70+(level-15)*6}" fill="#fff6c8" opacity="${(0.18+(level-15)*0.08).toFixed(2)}"/>`+art+[[24,40],[158,30],[164,120],[16,112]].slice(0,level-15).map(([x,y])=>star(x,y,5)).join('');
    }
    const [fx,fy]=g.face,YZ=YUZ[g.form?branchOf(pet,route,level,adult,branch)+(level>=20?'20':'15'):g.family+(adult?'/'+route:'')]||[0,0,1,1],BI=YZ[4]>0?'#fff2dc':'#38442d';
    const baseFace=C(fx-10,fy,level>=5?2.3:3,BI)+C(fx+10,fy,level>=5?2.3:3,BI)+`<path d="M${fx-4} ${fy+7}Q${fx} ${fy+11} ${fx+4} ${fy+7}" stroke="${BI}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const face=g.form?LEGEND.face(g.form.st,fx,fy,g.form.fs||1,YZ[4]>0?'#fff2dc':YZ[4]<0?undefined:g.form.ink):baseFace;
    const BL=level<3?`fill="${color}"`:'fill="#f0907c" opacity=".72"',charm=YZ[5]?'':`<ellipse cx="${fx-18}" cy="${fy+7}" rx="4" ry="2.5" ${BL}/><ellipse cx="${fx+18}" cy="${fy+7}" rx="4" ry="2.5" ${BL}/>`,
     BUR=YZ[6]?`<ellipse cx="${fx}" cy="${fy+4}" rx="25" ry="20" fill="${YZ[6]}"/><path d="M${fx-17} ${fy-6}Q${fx-10} ${fy-13} ${fx} ${fy-13.5}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/><path d="M${fx+6} ${fy+23}Q${fx+22} ${fy+18} ${fx+24.5} ${fy+4}Q${fx+16} ${fy+16} ${fx+6} ${fy+23}Z" fill="#000" opacity=".16"/>`:'',
     YT=`<g class="yuz" transform="translate(${fx+YZ[0]} ${fy+YZ[1]}) scale(${YZ[2]} ${YZ[3]}) translate(${-fx} ${-fy})">`;
    if(rich&&!silhouette&&kind!=='seed'){const id='shade'+(++shadeSeq),mask=art.replace(/fill="(?!none)[^"]+"/g,'fill="#fff"').replace(/stroke="(?!none)[^"]+"/g,'stroke="#fff"');
      // 빛이 왼쪽 위에서 비치는 것처럼 은은한 명암을 입혀 입체감을 더해요.
      richOverlay=`<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#1d2a1a" stop-opacity="0"/><stop offset="1" stop-color="#1d2a1a" stop-opacity=".2"/></linearGradient><mask id="${id}m" maskUnits="userSpaceOnUse" x="-40" y="-40" width="260" height="290">${mask}</mask></defs><rect x="-40" y="-40" width="260" height="290" fill="url(#${id}g)" mask="url(#${id}m)" pointer-events="none"/>`;}
    if(tint&&tint!=='original'&&!silhouette)art=tintArt(art,tint,kind,g.form&&branchOf(pet,route,level,adult,branch)==='bamboo');
    // SVG filter is local to each SVG. Silhouette removes all fill/stroke colors and facial detail.
    if(silhouette)art=art.replace(/fill="[^"]+"/g,'fill="#34453d"').replace(/stroke="[^"]+"/g,'stroke="#34453d"').replace(/opacity="[^"]+"/g,'opacity="1"');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 210" aria-hidden="true"><g transform="translate(${90*(1-g.scale)} ${197*(1-g.scale)}) scale(${g.scale})"><g class="plant-body"><g class="plant-art">${art}</g>${richOverlay}</g>${silhouette?'':YT+BUR+charm+`<g class="expression-normal">${face}</g><g class="expression-happy"><path d="M${fx-16} ${fy+1}q6 -10 12 0M${fx+4} ${fy+1}q6 -10 12 0" fill="none" stroke="${BI}" stroke-width="2.6" stroke-linecap="round"/><path d="M${fx-7} ${fy+8}q7 4 14 0q-1 14-7 14t-7-14" fill="#79473f"/><path d="M${fx-4} ${fy+17}q4 -4 8 0" fill="none" stroke="#edaaa0" stroke-width="3"/><ellipse cx="${fx-19}" cy="${fy+9}" rx="6" ry="3.5" fill="#eaa28d" opacity=".8"/><ellipse cx="${fx+19}" cy="${fy+9}" rx="6" ry="3.5" fill="#eaa28d" opacity=".8"/></g><g class="expression-lift"><circle cx="${fx-10}" cy="${fy}" r="4" fill="${BI}"/><circle cx="${fx+10}" cy="${fy}" r="4" fill="${BI}"/><ellipse cx="${fx}" cy="${fy+10}" rx="4" ry="6" fill="#68483a"/></g><g class="expression-land"><path d="M${fx-15} ${fy-4}l7 4-7 4M${fx+15} ${fy-4}l-7 4 7 4M${fx-5} ${fy+12}q5 -5 10 0" stroke="${BI}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g>`}</g></svg>`;
  }
window.FOREST_CHAR={creatureSVG,GROWTH,plantGeometry,setProfile:p=>{profile=p}};
})();
