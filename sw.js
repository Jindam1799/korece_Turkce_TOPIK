/* 덩어리숲 · çevrimdışı önbellek. Yeni sürüm yayınlarken VERSION'ı değiştirin. */
const VERSION='deongeori-v607';
const FILES=['./','index.html','app.js','gece.js','sula.js','kedi.js','manzara.js','cizgi.js','hava.js','evrim.js','ucus.js','icons.js','data/a0.js','char.js','config.js','cloud.js','manifest.webmanifest','icons/icon-192.png','logo.js','topik.js','seviye.js','icons/icon-512.png','og-image.png','scenes.js','pencil.js','ads.js','prem.js','fonts/deongi-title.woff','fonts/lora-italic.woff','fonts/nunito-latin.woff2','fonts/nunito-latin-ext.woff2','fonts/nunito-tr.woff2','fonts/intro-kr.woff2','sfx/flip.wav',
 'data/a12.js','data/b11.js','data/b12.js','data/b21.js','data/b22.js','data/c12.js','data/hanja.js','data/deyim.js','data/topik2.js','data/topik1.js','data/new_words.js','data/daily.js','data/nouns.js'];
// 앱 본체(FILES)는 저장해 둔 것을 바로 엶. 새 버전은 이 파일(sw.js)이 바뀐 것을 브라우저가 알아채고 뒤에서 통째로 받음.
// index.html 의 ?v= 번호와 VERSION 이 다르면 설치를 그만둠 (옛 화면을 새 버전으로 저장하지 않게)
const BN=VERSION.split('-v')[1],KOK=new URL('./',self.location).pathname,CORE=new Set(FILES.map(f=>new URL(f,self.location).pathname));
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(VERSION),r=await fetch('index.html?v='+BN,{cache:'reload'});if(!r.ok)throw new Error('index');
 const t=await r.clone().text();if(!t.includes('app.js?v='+BN+'"'))throw new Error('eski index');
 await c.put('./',r.clone());await c.put('index.html',r);
 await Promise.all(FILES.filter(f=>f!=='./'&&f!=='index.html').map(async f=>{const js=f.endsWith('.js'),q=await fetch(js?f+'?v='+BN:f,js?{}:{cache:'no-cache'});if(!q.ok)throw new Error(f);await c.put(f,q)}));
 await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('deongeori-v')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Çekirdek dosyalar: önce önbellek. Diğerleri: önce ağ, olmazsa önbellek. İnternet yokken de çalışır.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||e.request.url.includes('/audio/')||e.request.url.includes('/ses/q')||e.request.url.includes('/p/a/')||e.request.url.includes('/music/'))return;
 // 덩이점프·덩이는 어디에 그림: 주소의 ?v= 가 같으면 저장된 것을 바로 씀 (그림을 고치면 ?v= 를 꼭 올리기)
 const u=new URL(e.request.url);if(/\/(jump|nerede|kkot)\//.test(u.pathname)&&u.search){e.respondWith(caches.open('deongi-jump').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok){const k=r.clone();c.keys().then(ks=>Promise.all(ks.filter(q=>{const v=new URL(q.url);return v.pathname===u.pathname&&v.search!==u.search}).map(q=>c.delete(q)))).then(()=>c.put(e.request,k)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error())));return}
 if(CORE.has(u.pathname)){e.respondWith(caches.open(VERSION).then(c=>c.match(u.pathname===KOK?'./':u.origin+u.pathname)).then(h=>h||fetch(e.request)).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error())));return}
 // HTTP önbelleğini atla (GitHub Pages 10 dk önbellekliyor): her açılışta en yeni sürüm
 e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>{if(r.ok)x.put(e.request,c)});return r.ok?r:caches.match(e.request,{ignoreSearch:true}).then(h=>h||r)}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
