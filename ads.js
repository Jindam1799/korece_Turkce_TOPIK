/* 광고 틀 · Reklam altyapısı
 * 지금은 꺼져 있어요(config.js의 ads.live:false). 켜기 전에는 아무 광고도, 버튼도 보이지 않아요.
 * 시험: 주소 끝에 ?ads=test 를 붙이면 가짜 광고 화면으로 흐름을 확인할 수 있어요.
 *
 * 규칙(config.js ads에서 조절):
 *  - 전면 광고: 퀴즈·카드 결과 화면에서만, every판마다 1번, 하루 dailyCap번까지, 설치 후 graceDays일 동안은 없음, 최소 minGapSec초 간격
 *  - 보상형 광고: 사용자가 버튼을 눌렀을 때만 (덩이맨 "한 번 더")
 *  - 광고 제거(S.adFree)를 산 사람은 전면 광고 없음. 보상형은 원하는 사람만 보니까 그대로
 *  - 공부 중(문제 풀이, 카드, 쓰기, 한글 수업)에는 절대 나오지 않아요
 *
 * 공급자(provider):
 *  - 'h5'    : 웹·Play(TWA)용 Google H5 Ad Placement API (AdSense 계정, ads.client 필요)
 *  - 'admob' : Capacitor 앱용 @capacitor-community/admob (ads.admob 광고 단위 ID 필요)
 *  - 'test'  : 가짜 광고 (개발용)
 */
(function(){
 const C=Object.assign({live:false,provider:'h5',client:'',admob:{interstitial:'',rewarded:''},every:3,dailyCap:4,graceDays:3,minGapSec:90},(window.SITE_CONFIG&&SITE_CONFIG.ads)||{});
 const force=/[?&]ads=test/.test(location.search);
 const provider=force?'test':C.provider;
 const on=force||!!C.live;
 let getS=()=>({}),dayNo=()=>0,save=()=>{},mute=()=>{},unmute=()=>{},lang=()=>'tr',lastAt=0,rounds=0,ready=null;
 const L2=(tr,ko)=>lang()==='ko'?ko:tr;
 const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};

 /* ── 공급자 ── */
 const P={
  // 가짜 광고: 화면 전체를 덮고 n초 뒤 닫기 가능. 보상형은 끝까지 봐야 보상
  test:{
   init(){return Promise.resolve(true)},
   show(kind){return new Promise(res=>{
    const n=kind==='reward'?5:3,o=document.createElement('div');o.className='adtest';
    o.innerHTML=`<div class="adbox"><small>${kind==='reward'?L2('Ödüllü reklam (test)','보상형 광고 (테스트)'):L2('Reklam (test)','광고 (테스트)')}</small><b>AD</b><span class="adc">${n}</span><button class="adx" disabled>✕</button></div>`;
    document.body.appendChild(o);let k=n;const c=o.querySelector('.adc'),x=o.querySelector('.adx');
    const tm=setInterval(()=>{k--;c.textContent=k>0?k:'✓';if(k<=0){clearInterval(tm);x.disabled=false}},1000);
    x.onclick=()=>{o.remove();res(k<=0)};
   })}
  },
  // Google H5 Ad Placement API (adBreak)
  h5:{
   init(){if(!C.client)return Promise.resolve(false);return new Promise(res=>{
    window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){window.adsbygoogle.push(o)};
    const s=document.createElement('script');s.async=true;s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(C.client);
    s.setAttribute('data-ad-client',C.client);s.crossOrigin='anonymous';if(C.testMode)s.setAttribute('data-adbreak-test','on');
    s.onload=()=>{try{adConfig({preloadAdBreaks:'on',sound:'on'})}catch(e){}res(true)};s.onerror=()=>res(false);document.head.appendChild(s)})},
   show(kind,name){return new Promise(res=>{let got=false;try{
    if(kind==='reward')adBreak({type:'reward',name,beforeAd:mute,afterAd:unmute,beforeReward:show=>show(),adViewed:()=>{got=true},adDismissed:()=>{got=false},adBreakDone:()=>res(got)});
    else adBreak({type:'next',name,beforeAd:mute,afterAd:unmute,adBreakDone:i=>res(i&&i.breakStatus==='viewed')});
   }catch(e){res(false)}})}
  },
  // Capacitor AdMob (@capacitor-community/admob)
  admob:{
   pl(){return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.AdMob},
   async init(){const A=this.pl();if(!A)return false;try{await A.initialize({initializeForTesting:!!C.testMode});
    try{const st=await A.trackingAuthorizationStatus();if(st&&st.status==='notDetermined')await A.requestTrackingAuthorization()}catch(e){}
    try{const ci=await A.requestConsentInfo();if(ci&&ci.isConsentFormAvailable&&ci.status==='REQUIRED')await A.showConsentForm()}catch(e){}
    return true}catch(e){return false}},
   async show(kind){const A=this.pl();if(!A)return false;mute();try{
    if(kind==='reward'){if(!C.admob.rewarded)return false;await A.prepareRewardVideoAd({adId:C.admob.rewarded,isTesting:!!C.testMode});const r=await A.showRewardVideoAd();return !!r}
    if(!C.admob.interstitial)return false;await A.prepareInterstitial({adId:C.admob.interstitial,isTesting:!!C.testMode});await A.showInterstitial();return true}
    catch(e){return false}finally{unmute()}}
  }
 };
 const prov=P[provider]||null;
 function boot(){if(!on||!prov)return Promise.resolve(false);if(!ready)ready=prov.init().catch(()=>false);return ready}

 /* ── 규칙 ── */
 function counts(){const S=getS();if(!S.ads||S.ads.d!==today())S.ads={d:today(),n:0};return S.ads}
 function inGrace(){const S=getS();try{return S.since&&dayNo()-S.since<C.graceDays}catch(e){return false}}

 window.Ads={
  // app.js에서 한 번 연결: 상태, 저장, 음악 끄기/켜기, 언어
  attach(o){getS=o.state||getS;save=o.save||save;mute=o.mute||mute;unmute=o.unmute||unmute;lang=o.lang||lang;dayNo=o.day||dayNo;if(on)setTimeout(boot,4000)},
  enabled(){return on&&!!prov},
  // 퀴즈·카드 한 판이 끝난 뒤에 부르기. 조건이 맞을 때만 광고가 나와요
  async afterRound(name){if(!this.enabled())return false;const S=getS();if(S.adFree)return false;
   rounds++;if(rounds%Math.max(1,C.every))return false;
   if(!force&&inGrace())return false;
   const c=counts();if(c.n>=C.dailyCap)return false;
   if(Date.now()-lastAt<C.minGapSec*1000)return false;
   if(!await boot())return false;
   const ok=await prov.show('next',name||'result');if(ok){c.n++;lastAt=Date.now();save()}return ok},
  // 보상형 광고를 쓸 수 있는지 (버튼을 보여 줄지)
  canReward(){return this.enabled()},
  // 보상형 광고: 끝까지 보면 true
  async reward(name){if(!this.enabled())return false;if(!await boot())return false;return prov.show('reward',name||'reward')}
 };
})();
