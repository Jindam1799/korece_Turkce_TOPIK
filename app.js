/* Deongi (덩이) · Korece Öğren & TOPIK — © 2026 JINDAM LANGUAGE LAB (WONJU). Tüm hakları saklıdır. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const SPK='<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path class="sb" d="M3.4 9.3c0-.8.6-1.4 1.4-1.4h2.6l4.5-3.5c.9-.7 2.1-.1 2.1 1v13.2c0 1.1-1.2 1.7-2.1 1l-4.5-3.5H4.8c-.8 0-1.4-.6-1.4-1.4z" fill="currentColor"/><path d="M6.2 10.3h1.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round"/><path class="w1" d="M16.7 9.3c1.5 1.5 1.5 3.9 0 5.4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="w2" d="M19.3 6.7c2.9 2.9 2.9 7.7 0 10.6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const CH=window.FOREST_CHAR;
const CFG=window.SITE_CONFIG||{};
const OWNER=CFG.owner||'JINDAM LANGUAGE LAB (WONJU)';
const CONTACT=(CFG.contact||'').trim(),KAKAO=(CFG.kakao||'').trim(),KAKAO_OPEN=(CFG.kakaoOpen||'').trim(),ASLI_YT=(CFG.asliYoutube||'').trim(),DEO_YT=(CFG.youtube||'').trim(),WEB=(CFG.web||'').trim(),INSTA=(CFG.instagram||'').trim().replace(/^@/,'');

// ---------- kelimeler ----------
const isVerb=tr=>/m[ae]k(\b|\s|\)|,|$)/i.test(tr);
const LEVELS=(window.LEVELS||[]).map(L=>{
 const units=[],words=[],seenKo={};let unit=null,n=0;
 for(const raw of L.text.split('\n')){
  const line=raw.trim();if(!line)continue;
  if(line.startsWith('#')){unit={key:line.slice(1).trim(),words:[]};units.push(unit);continue}
  let [ko,tr,ps='',note='']=line.split('|').map(x=>x.trim());if(!ko||!tr)continue;
  if(!unit){unit={key:'1',words:[]};units.push(unit)}
  let id;const mx=ko.match(/^(.+)#(\d+)$/);
  if(mx){ko=mx[1];id=L.id+':'+ko+'#'+mx[2]}else{const base=L.id+':'+ko;seenKo[base]=(seenKo[base]||0)+1;id=seenKo[base]>1?base+'#'+seenKo[base]:base}n++;
  const w={id,ko,tr,lv:L.id,unit:unit.key,ui:units.length-1,verb:isVerb(tr),hanja:!!L.hanja,note,pairs:[]};if(L.hzCol){w.hz=note;w.note=''}if(L.litCol){w.lit=note;w.note=''}
  w.pairs=ps.split(';').map(x=>x.trim()).filter(Boolean).map((p,j)=>{const k=p.indexOf('=');const pt=p.slice(k+1).trim();return {id:id+'~'+j,ko:p.slice(0,k).trim(),tr:pt,parent:w,verb:isVerb(pt)}}).filter(p=>p.ko&&p.tr);
  unit.words.push(w);words.push(w);
 }
 return {...L,units,words};
}).filter(L=>L.words.length);
// B1.1–B2.2 tek seviyede (kelime kimlikleri değişmez: ilerleme ve kontrol kayıtları korunur)
const GROUPS=[{id:'B1-B2',name:'B1–B2',parts:['B1.1','B1.2','B2.1','B2.2']}];
for(const G of GROUPS){const parts=G.parts.map(id=>LEVELS.find(L=>L.id===id)).filter(Boolean);if(!parts.length)continue;
 const units=[],words=[];
 // aynı konu başlıkları birleşir (kelime kimlikleri dosyada kalır), 50'den büyük konular eşit parçalara bölünür
 const byKey=new Map();parts.forEach(P=>P.units.forEach(u=>{if(!byKey.has(u.key))byKey.set(u.key,[]);byKey.get(u.key).push(...u.words)}));
 for(const [key,ws] of byKey){const n=Math.ceil(ws.length/50),size=Math.ceil(ws.length/n),cut=key.indexOf(' (');
  for(let k=0;k<n;k++){const part=ws.slice(k*size,(k+1)*size);if(!part.length)continue;
   const nk=n>1?(cut>0?key.slice(0,cut)+' '+(k+1)+key.slice(cut):key+' '+(k+1)):key;const nu={key:nk,words:part};units.push(nu);
   part.forEach(w=>{w.unit=nu.key;w.ui=units.length-1;w.grp=G.id;words.push(w)})}}
 parts.forEach(P=>LEVELS.splice(LEVELS.indexOf(P),1));LEVELS.push({id:G.id,name:G.name,units,words})}
LEVELS.forEach(L=>L.words.forEach(w=>{if(!w.grp)w.grp=L.id}));
const ORDER=['A1-A2','B1-B2','C1-C2','TOPIK1','TOPIK2','HANJA','SAJA','SOKDAM','GWAN','ONO'];
LEVELS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
const ALL=LEVELS.flatMap(L=>L.words);
const lvOf=w=>(w.parent||w).grp;
const BYID=new Map();ALL.forEach(w=>{BYID.set(w.id,w);w.pairs.forEach(p=>BYID.set(p.id,p))});
const lvById=id=>LEVELS.find(L=>L.id===id)||LEVELS[0];
const norm=s=>s.toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-zçğıöşüâîû0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const clash=(a,b)=>{const x=norm(a),y=norm(b);return !x||!y||x===y||x.includes(y)||y.includes(x)};

// ---------- dil ----------
const TX={
tr:{sub:'Korece öğren\nA1–C2 · TOPIK Ⅰ·Ⅱ',a2hsT:'📲 Ana ekrana ekle (uygulama gibi kullan)',igSub:'İletişim ve iş birliği',installBtn:'Ana ekrana ekle',
 and1:'Bu sayfayı Chrome\'da aç.',and2:'Sağ üstteki ⋮ menüsüne dokun.',and3:'“Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç.',
 ios1:'Bu sayfayı Safari\'de aç.',ios2:'Alttaki Paylaş düğmesine (□↑) dokun.',ios3:'“Ana Ekrana Ekle”yi seç ve “Ekle”ye dokun.',feedback:'💬 덩이 düzenli olarak güncellenmeye devam edecek. Çalışırken zorlandığınız bir şey ya da ihtiyacınız olan bir özellik olursa lütfen bize yazın!',rvH:'Kelime kontrolü (editör)',rvOpen:'Kontrol modunu aç',rvTitle:'Kelime kontrolü',rvSend:'Gönder',rvMean:'Türkçe anlam',rvPairs:'Eş kelimeler (Korece = Türkçe)',rvAdd:'+ Eş kelime ekle',rvNote:'Not (isteğe bağlı)',rvNotePh:'Örn. bu kelime eski, yerine … daha doğal',rvEmpty:'Bu filtrede kelime yok.',
 rvAll:'Tümü',rvTodo:'Bakılmadı',rvOkF:'Doğru',rvEditF:'Düzeltildi',rvDelF:'Kaldırılacak',rvNewF:'Kontrol edilecek',rvOkBtn:'✓ Doğru',rvSaveBtn:'✓ Kaydet',rvDelBtn:'🗑 Kaldır',rvUndel:'↺ Geri al',
 rvStOk:'Doğru',rvDraft:'✎ Kaydedilmedi (taslak)',rvStEdit:'Düzeltildi',rvStDel:'Kaldırılacak',rvStat:(d,n,e,x)=>`Kontrol: ${d} / ${n} · düzeltilen ${e} · kaldırılacak ${x}`,
 rvxTitle:'Kontrolü gönder',rvxStat:(d,e,x)=>`Toplam ${d} kelimeye bakıldı · ${e} düzeltme · ${x} kaldırma`,rvxHow:'Dosyayı Wonju\'ya KakaoTalk ya da e-postayla gönder. Çalışmaların telefonda kayıtlı kalır, istediğin zaman devam edebilirsin.',rvxShare:'Paylaş (KakaoTalk, e-posta…)',rvxDown:'Dosyayı indir (.json)',rvxCsv:'Excel için indir (.csv)',rvxNoShare:'Bu tarayıcı paylaşmayı desteklemiyor; dosyayı indirip gönder.',codex:'Bitki rehberi',storyTitle:'Deongi\'nin hikâyesi',
 story1:'Deongi (덩이), Kore\'den gelen iyi kalpli küçük bir tohum. Bir gün çok güçlü bir rüzgâr onu uçurup İstanbul\'a düşürdü. Onu bulan İstanbullular, Deongi\'ye su verebilmek için Korece öğrenmeleri gerektiğini anladı.',
 story2:'Deongi\'nin özel bir gücü var: Türk dostları Korece öğrendikçe o da büyür. Her doğru cevap bir damla su! Onların nezaketiyle, istedikleri şekle doğru büyür ve sonunda efsanevi bir bitkiye dönüşür. Bıyığını İstanbul\'daki ilk arkadaşı Berk kardeş hediye etti!',
 pathH:'Büyüme yolu',famH:'Bitki aileleri',
 path:[['Level 1','Gönül Tohumu','Yolculuk başlıyor. Deongi toprağa düştü.'],['Level 2','Gönül Filizi','İlk iki yaprak çıktı!'],['Level 3','Aile seçimi','6 bitki ailesinden birini seçersin.'],['Level 4–9','Büyüme','Her seviyede biraz daha büyür.'],['Level 10','Evrim','Ailenin 3 yolundan birini seçersin.'],['Level 15','Gizemli dönüşüm','İki gizemli formdan birini seçersin.'],['Level 20','Efsanevi form','Antik ve efsanevi bitkiye dönüşür.']],
 privacyBtn:'Gizlilik politikası', kakaoOpen:'Açık sohbet · 덩이',famTxt:(f,mine)=>mine?`Senin ailen: ${f}`:'Başka bir aile — gölge olarak görünür.',locked:'Kilitli',lvReq:n=>`Level ${n}\'da`,cur:'Şu an',music:'Müzik',musicOn:'Arka plan müziği: Açık',musicOff:'Arka plan müziği: Kapalı',notesH:'Güncelleme notları',notesBtn:'Neler yeni?',kakaoCopied:'Kopyalandı ✓',bizTitle:'İş birliği ve iletişim',bizText:'Kurumsal iş birliği, eğitim ve içerik ortaklığı için ulaşabilirsiniz.',myProg:'İlerleme tablom',stLearned:'Öğrenildi',stReview:'Tekrar edilecek',stNew:'Henüz çalışılmadı',learned:'Öğrenilen',toReview:'Tekrar',bestStreak:'En iyi seri',
 start:'Başla',quiz:'Test',cards:'Kartlar',review:n=>`Tekrar ${n}`,allUnits:'Tüm bölümler',unitN:k=>{const m=k.match(/^(.+) · (\d+)$/);return m?`${m[1]} · Bölüm ${m[2]}`:/^\d+$/.test(k)?`Bölüm ${k}`:k},
 level:'Seviye',unit:'Bölüm',timerOn:'12 saniye',timerOff:'Süre yok',timeLimit:'Süre sınırı (test)',
 hint:'Doğru anlama dokun · klavye 1–4',qWord:'Bu kelimenin anlamı nedir?',qPair:'Bu eş kelimenin anlamı nedir?',qHanja:'Bu Çince karakterin anlamı nedir?',
 kNew:'✦ Yeni kelime',kBase:'Kelime',kRev:'↺ Tekrar',kBonus:'✦ Eş kelime bonusu',kPairRev:'↺ Eş kelime tekrarı',
 modeTimed:'Zamanlı',modeFree:'Süre yok',sec:s=>`${s} sn`,
 ok:'Tamam',right:'Doğru!',streakT:n=>`${n} doğru üst üste!`,wrong:'Olsun, tekrar öğrenelim',timeup:'Süre doldu',
 plus:(x,s)=>`+${x} besin`+(s?` (seri bonusu +${s})`:''),bonusFree:'Bonus yanlış olsa da sorun yok',willRepeat:'Tekrar listesine eklendi',
 mine:'Senin seçimin: ',
 askBonus:'Bu kelimeyle birlikte kullanılan ifadeyi de öğrenelim mi?',sayIt:'Dinle ve yüksek sesle tekrar et.',
 bonusBtn:'Eş kelime bonusu · +3 besin',skip:'Geç →',next:'Sonraki kelime →',seeRes:'Sonuçları gör',
 resTitle:'Tur bitti!',resSub:(a,b)=>`${b} sorudan ${a} doğru`,correct:'Doğru',nutrient:'Besin',streak:'En uzun seri',
 cardRes:'Kartlar bitti!',cardSub:(a,b)=>`${b} karttan ${a} tanesini biliyorsun`,known:'Biliyorum',unknown:'Bilmiyorum',
 mistakes:'Tekrar edilecekler',noMistake:'Hepsi doğru! Harika iş çıkardın.',home:'Ana sayfa',retryWrong:'Yanlışları çalış',
 tapFlip:'Çevirmek için dokun',tapBack:'Ön yüze dönmek için dokun',cardHint:'Kartı basılı tutup kaydır',
 kNoBtn:'↺ Bilmiyorum',kYesBtn:'✓ Biliyorum',knownN:n=>`✓ ${n}`,
 welTitle:'Deongi\'nin dünyasına hoş geldin!',storyBtn:'Deongi\'nin hikâyesini izle',
 letter:'Sevgili Türk arkadaşlarım, Koreceyi çok çalışıp TOPIK\'i mutlaka geçmenizi ve istediğiniz her şeyi başarmanızı dilerim!',
 sig:'— Koreli arkadaşınız Wonju (원주)',
 thanksPre:'Hazırlayanlar',roleMake:'Oyun yapımı ve tasarımı',roleCheck:'Kelime listeleri, kontrol ve düzeltme',thanksPost:'Aslı\'ya emeği için çok teşekkürler! 💚',
 how1:'Korece kelimeyi gör, dört seçenekten Türkçe anlamını seç.',how2:'Doğru cevaptan sonra eş kelime bonusuna katıl. Çevirmeli kartlarla da çalışabilirsin.',how3:'Her doğru cevap besin verir; bitki arkadaşın büyür.',
 namePh:'Bitki arkadaşının adı (isteğe bağlı)',nmTitle:'Bitki arkadaşına isim ver',nmSub:'İstediğin zaman değiştirebilirsin. Boş bırakırsan adı 덩이 olur.',nmSave:'Kaydet',nmCancel:'Vazgeç',nmHint:'Dokun, isim ver!',nmEdit:'İsmi değiştir',chromeTxt:'Bir uygulamanın içindeki tarayıcıdasın. Sesli okuma için Chrome\'da açman daha iyi olur.',openChrome:'Chrome\'da aç',copy:'Kopyala',copied:'Kopyalandı ✓',
 rights:'Tüm hakları saklıdır.',biz:'İş birliği',
 credit:'Oyun yapımı ve tasarımı: JINDAM LANGUAGE LAB (WONJU)\nKontrol ve düzeltme: Aslıhan Erdoğan',
 settings:'Ayarlar',lang:'Dil',roundSize:'Bir turdaki kelime',sizeAll:'Tümü',sound:'Ses',sfxOn:'Efekt sesleri: Açık',sfxOff:'Efekt sesleri: Kapalı',autoOn:'Kelimeyi otomatik oku: Açık',autoOff:'Kelimeyi otomatik oku: Kapalı',test:'Sesi dene',voiceH:'Ses seçimi',vAuto:'Otomatik (kadın sesi)',vGT:'Google Çeviri sesi (kadın · internet)',vMale:'Erkek sesi',vLow1:'Biraz kalın ses',vLow2:'Kalın ses',vHQ:'gelişmiş',vHQ2:'premium',vOnline:'çevrimiçi',noVoice:'Bu tarayıcıda Korece ses bulunamadı. Chrome\'da Google 한국의 sesini kullanabilirsin.',speedH:'Okuma hızı',rSlow2:'Çok yavaş',rSlow:'Yavaş',rNorm:'Normal',name:'Bitki arkadaşının adı',
 look:'Görünüm',guideH:'Tanıtım',guideBtn:'Tanıtımı tekrar izle',onbHBtn:'Deongi ile 3 dakikada Hangıl okuma',onbPBtn:'Seviyeyi ve hedefi değiştir',stGen:'Genel',stStudy:'Çalışma',stSound:'Ses',stAcc:'Hesap',replayH:'Tekrar izle',stacheOn:'Bıyık: Var',stacheOff:'Bıyık: Yok',
 reset:'İlerlemeyi sıfırla',resetSure:'Emin misin? Tekrar dokun',msg:'Mesaj',settingsA:'Ayarlar',quit:'Çık',listen:'Dinle',
 lvUp:'Seviye atladın!',lvSub:n=>`Artık Level ${n}`,great:'Harika!',
 pickFam:'Level 3 · Hangi bitki olsun?',pickFamSub:'Bitki arkadaşının ailesini seç. Sonra değiştirilemez.',
 pickRoute:'Level 10 · Evrim zamanı!',pickRouteSub:'Hangi yolda büyüsün?',pickBranch:'Level 15 · Gizemli bir dönüşüm!',pickBranchSub:'İki yoldan birini seç.',
 xpLeft:(a,b)=>`${a} / ${b} besin`,
 seed:'Gönül Tohumu',sprout:'Gönül Filizi',growing:x=>'Büyüyen '+x,magic:x=>'Gizemli '+x,legend:x=>'Efsanevi '+x,
 nextGoal:L=>L<3?'Level 3\'te bitki aileni seçeceksin':L<10?'Level 10\'da evrim geçirecek':L<15?'Level 15\'te gizemli dönüşüm':L<20?'Level 20\'de efsanevi form':'En yüksek forma ulaştın!',
 fam:{petal:'Gönül Çiçeği',mushroom:'Gönül Mantarı',succulent:'Gönül Sukulenti',clover:'Gönül Yaprağı',berry:'Gönül Meyvesi',tree:'Gönül Ağacı'},
 route:{sunflower:'Altın Ayçiçeği',rose:'Kraliçe Gül',hibiscus:'Cesur Hibiskus',matsutake:'Kral Matsutake',horn:'Şık Boynuzlu Mantar',reishi:'Parlak Reishi',undulata:'Dev Undulata',euphorbia:'Nazlı Sütleğen',cactus:'Azimli Kaktüs',lucky:'Şanslı Dört Yapraklı Yonca',silver:'Ay Işığı Yoncası',crimson:'Sevecen Kırmızı Yonca',strawberry:'Tatlı Dev Çilek',blueberry:'Yıldızlı Yaban Mersini',raspberry:'Canlı Ahududu',oak:'Sağlam Meşe',willow:'Rüzgârlı Söğüt',ginkgo:'Altın Ginkgo'},
 way:'Yol'},
ko:{sub:'한국어 공부\nA1–C2 · TOPIK Ⅰ·Ⅱ',a2hsT:'📲 홈 화면에 추가하기 (앱처럼 쓰기)',igSub:'문의 및 협업',installBtn:'홈 화면에 추가',
 and1:'이 페이지를 Chrome에서 열어요.',and2:'오른쪽 위 ⋮ 메뉴를 눌러요.',and3:'“홈 화면에 추가” 또는 “앱 설치”를 골라요.',
 ios1:'이 페이지를 Safari에서 열어요.',ios2:'아래쪽 공유 버튼(□↑)을 눌러요.',ios3:'“홈 화면에 추가”를 고르고 “추가”를 눌러요.',feedback:'💬 덩이는 앞으로도 꾸준히 업데이트돼요. 공부하면서 어려운 점이나 필요한 게 있으면 언제든 건의해 주세요!',rvH:'단어 검수 (편집자)',rvOpen:'검수 모드 열기',rvTitle:'단어 검수',rvSend:'보내기',rvMean:'튀르키예어 뜻',rvPairs:'짝꿍어휘 (한국어 = 튀르키예어)',rvAdd:'+ 짝꿍어휘 추가',rvNote:'메모 (선택)',rvNotePh:'예: 이 단어는 오래된 말, … 가 더 자연스러움',rvEmpty:'이 필터에 해당하는 단어가 없어요.',
 rvAll:'전체',rvTodo:'안 본 것',rvOkF:'맞음',rvEditF:'고침',rvDelF:'뺄 것',rvNewF:'검토할 단어',rvOkBtn:'✓ 맞아요',rvSaveBtn:'✓ 저장',rvDelBtn:'🗑 빼기',rvUndel:'↺ 되돌리기',
 rvStOk:'맞음',rvDraft:'✎ 아직 저장 안 됨 (임시)',rvStEdit:'고침',rvStDel:'뺄 것',rvStat:(d,n,e,x)=>`검수 ${d} / ${n} · 고침 ${e} · 뺄 것 ${x}`,
 rvxTitle:'검수 결과 보내기',rvxStat:(d,e,x)=>`모두 ${d}개 확인 · 고침 ${e} · 뺄 것 ${x}`,rvxHow:'파일을 원주에게 카카오톡이나 이메일로 보내 주세요. 작업 내용은 휴대폰에 저장돼서 언제든 이어서 할 수 있어요.',rvxShare:'공유하기 (카카오톡, 이메일…)',rvxDown:'파일 내려받기 (.json)',rvxCsv:'엑셀용 내려받기 (.csv)',rvxNoShare:'이 브라우저는 공유를 지원하지 않아요. 파일을 내려받아 보내 주세요.',codex:'식물 도감',storyTitle:'덩이의 이야기',
 story1:'덩이는 한국에서 온 착한 씨앗이에요. 어느 날 아주 강한 바람이 불어 이스탄불에 불시착했어요. 덩이를 발견한 이스탄불 사람들은 한국어를 공부해야 덩이에게 물을 줄 수 있다는 걸 깨달았어요.',
 story2:'덩이에게는 특별한 능력이 있어요. 튀르키예 친구들이 한국어를 잘하게 될수록 덩이도 함께 자라요. 정답 하나가 물 한 방울! 친구들의 친절과 공부 덕분에 그들이 바라는 모습으로 자라 마침내 전설의 식물이 돼요. 콧수염은 이스탄불에서 처음 사귄 친구, Berk 동생의 선물이에요!',
 pathH:'성장 단계',famH:'식물 계열',
 path:[['레벨 1','마음씨','여행이 시작돼요. 덩이가 땅에 떨어졌어요.'],['레벨 2','마음싹','첫 떡잎 두 장이 나왔어요!'],['레벨 3','계열 선택','6가지 식물 계열 중 하나를 골라요.'],['레벨 4–9','쑥쑥 성장','레벨마다 조금씩 커져요.'],['레벨 10','진화','계열마다 3가지 길 중 하나를 골라요.'],['레벨 15','신기한 변신','두 갈래 중 하나를 골라요.'],['레벨 20','전설의 모습','고대·전설의 식물로 변신해요.']],
 privacyBtn:'개인정보처리방침', kakaoOpen:'오픈채팅 · 덩이',famTxt:(f,mine)=>mine?`나의 계열: ${f}`:'다른 계열이에요 — 그림자로 보여요.',locked:'잠김',lvReq:n=>`레벨 ${n}`,cur:'지금',music:'음악',musicOn:'배경 음악: 켜짐',musicOff:'배경 음악: 꺼짐',notesH:'업데이트 노트',notesBtn:'새로운 내용 보기',kakaoCopied:'복사됨 ✓',bizTitle:'비즈니스 협업 · 문의',bizText:'기관·기업 협업, 교육·콘텐츠 제휴는 아래로 연락 주세요.',myProg:'나의 진도표',stLearned:'익힘',stReview:'다시 볼 단어',stNew:'아직 안 함',learned:'익힌 단어',toReview:'복습',bestStreak:'최고 연속',
 start:'시작하기',quiz:'퀴즈',cards:'카드',review:n=>`복습 ${n}`,allUnits:'전체 단원',unitN:k=>{const m=k.match(/^(.+) · (\d+)$/);return m?`${m[1]} · ${m[2]}단원`:/^\d+$/.test(k)?`${k}단원`:k},
 level:'단계',unit:'단원',timerOn:'12초',timerOff:'시간제한 없음',timeLimit:'제한 시간 (퀴즈)',
 hint:'알맞은 뜻을 누르세요 · 키보드 1–4',qWord:'이 단어의 뜻은 무엇일까요?',qPair:'이 짝꿍어휘의 뜻은 무엇일까요?',qHanja:'이 한자의 뜻은 무엇일까요?',
 kNew:'✦ 새 단어',kBase:'기본 단어',kRev:'↺ 복습 단어',kBonus:'✦ 짝꿍어휘 보너스',kPairRev:'↺ 짝꿍어휘 복습',
 modeTimed:'시간제한',modeFree:'시간제한 없음',sec:s=>`${s}초`,
 ok:'확인',right:'정답이에요!',streakT:n=>`${n}개 연속 정답!`,wrong:'다시 익히면 괜찮아요',timeup:'시간이 다 됐어요',
 plus:(x,s)=>`+${x} 양분`+(s?` (연속 보너스 +${s})`:''),bonusFree:'보너스는 틀려도 괜찮아요',willRepeat:'복습 목록에 넣었어요',
 mine:'내가 고른 답: ',
 askBonus:'이 단어와 함께 쓰는 표현도 익혀 볼까요?',sayIt:'발음을 듣고 한 번 따라 말해 보세요.',
 bonusBtn:'짝꿍어휘 도전 · +3 양분',skip:'건너뛰기 →',next:'다음 단어 →',seeRes:'학습 결과 보기',
 resTitle:'한 판 끝!',resSub:(a,b)=>`${b}문제 중 ${a}개 정답`,correct:'정답',nutrient:'양분',streak:'최고 연속',
 cardRes:'카드 끝!',cardSub:(a,b)=>`${b}장 중 ${a}장 알아요`,known:'알아요',unknown:'몰라요',
 mistakes:'다시 익힐 단어',noMistake:'모두 맞혔어요! 정말 잘했어요.',home:'처음으로',retryWrong:'틀린 것 다시',
 tapFlip:'눌러서 뒤집기',tapBack:'다시 누르면 앞면',cardHint:'카드를 누른 채로 밀어요',
 kNoBtn:'↺ 몰라요',kYesBtn:'✓ 알아요',knownN:n=>`✓ ${n}`,
 welTitle:'덩이의 세계에 어서 오세요!',storyBtn:'덩이 이야기 다시 보기',
 letter:'튀르키예 친구들, 한국어 열심히 공부해서 꼭 토픽을 합격하고 원하는 일 모두 이루기 바랍니다!',
 sig:'— 한국 친구 원주',
 thanksPre:'만든 사람들',roleMake:'게임 제작 및 기획',roleCheck:'단어 자료 · 검수 및 교정',thanksPost:'도와준 아슬르에게 정말 고마워요! 💚',
 how1:'한국어 단어를 보고 네 개의 보기에서 튀르키예어 뜻을 골라요.',how2:'맞히면 짝꿍어휘 보너스에 도전해요. 카드 뒤집기로도 공부할 수 있어요.',how3:'맞힐 때마다 양분이 쌓여 식물 친구가 자라요.',
 namePh:'식물 친구 이름 (선택)',nmTitle:'식물 친구 이름 짓기',nmSub:'언제든지 다시 바꿀 수 있어요. 비워 두면 「덩이」가 돼요.',nmSave:'저장',nmCancel:'취소',nmHint:'눌러서 이름 짓기!',nmEdit:'이름 바꾸기',chromeTxt:'앱 안의 브라우저에서는 음성이 안 나올 수 있어요. Chrome에서 여는 게 좋아요.',openChrome:'Chrome에서 열기',copy:'복사',copied:'복사됨 ✓',
 rights:'All rights reserved.',biz:'비즈니스 협업',
 credit:'게임 제작 및 기획: JINDAM LANGUAGE LAB (WONJU)\n검수 및 교정: Aslıhan Erdoğan',
 settings:'설정',lang:'언어',roundSize:'한 판 단어 수',sizeAll:'전체',sound:'소리',sfxOn:'효과음: 켜짐',sfxOff:'효과음: 꺼짐',autoOn:'단어 자동 읽기: 켜짐',autoOff:'단어 자동 읽기: 꺼짐',test:'소리 들어 보기',voiceH:'목소리 선택',vAuto:'자동 (여성 목소리)',vGT:'구글 번역 목소리 (여성 · 인터넷)',vMale:'남자 목소리',vLow1:'조금 낮은 목소리',vLow2:'낮은 목소리',vHQ:'고음질',vHQ2:'프리미엄',vOnline:'온라인',noVoice:'이 브라우저에는 한국어 음성이 없어요. Chrome의 Google 한국의 음성을 쓸 수 있어요.',speedH:'읽기 속도',rSlow2:'아주 느리게',rSlow:'느리게',rNorm:'보통',name:'식물 친구 이름',
 look:'꾸미기',guideH:'소개',guideBtn:'소개 다시 보기',onbHBtn:'덩이와 3분 한글',onbPBtn:'레벨과 목표 바꾸기',stGen:'일반',stStudy:'공부',stSound:'소리',stAcc:'계정',replayH:'다시 보기',stacheOn:'콧수염: 있음',stacheOff:'콧수염: 없음',
 reset:'기록 초기화',resetSure:'정말요? 한 번 더 누르세요',msg:'메시지',quit:'그만하기',listen:'듣기',
 lvUp:'레벨 업!',lvSub:n=>`이제 레벨 ${n}`,great:'좋아요!',
 pickFam:'레벨 3 · 어떤 식물로 자랄까요?',pickFamSub:'식물 친구의 계열을 골라요. 나중에 바꿀 수 없어요.',
 pickRoute:'레벨 10 · 진화할 시간!',pickRouteSub:'어떤 길로 자랄까요?',pickBranch:'레벨 15 · 신기한 변신!',pickBranchSub:'두 갈래 중 하나를 골라요.',
 xpLeft:(a,b)=>`${a} / ${b} 양분`,
 seed:'마음씨',sprout:'마음싹',growing:x=>'쑥쑥 자라는 '+x,magic:x=>'신비한 '+x,legend:x=>'전설의 '+x,
 nextGoal:L=>L<3?'레벨 3에 식물 계열을 골라요':L<10?'레벨 10에 진화해요':L<15?'레벨 15에 신기한 변신':L<20?'레벨 20에 전설의 모습':'가장 높은 모습이에요!',
 fam:{petal:'마음꽃',mushroom:'마음송이',succulent:'마음담이',clover:'마음잎',berry:'마음열매',tree:'마음나무'},
 route:{},
 way:'갈래'}
};
TX.ko.route=Object.fromEntries(Object.values(CH.GROWTH).flatMap(g=>g.routes.map(r=>[r.id,r.final])));
let S={music:true,vol:45,lang:'tr',xp:0,level:1,name:'',pet:'',route:'',branch:'',mem:{},retry:[],lv:LEVELS[0].id,unit:'all',timer:true,size:10,auto:true,best:0,stache:true,voice:'',rate:1};
const S_DEF=JSON.stringify(S),SK='deongeoriForestTR2',SK2=SK+'_yedek',SKR=SK+'_rev';
// 기록 보호: 저장할 때마다 번호(rev)를 올린다. 오래된 탭은 새 기록을 덮어쓰지 못하고 새 기록을 받아 온다.
// SK2 = 마지막 저장의 사본. 본 기록이 깨졌거나 옛 버전 탭이 덮어썼으면(번호가 더 낮으면) 사본을 쓴다.
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
function readRec(){const p=k=>{try{const o=JSON.parse(lsGet(k)||'null');return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch(e){return null}};
 const a=p(SK),b=p(SK2);return b&&(!a||(+b.rev||0)>(+a.rev||0))?b:a}
{const r0=readRec();Object.assign(S,r0||{});if(!r0)S.autoMig=1}S.rev=+S.rev||0;// yeni kullanıcı: kelimeyi otomatik oku varsayılan olarak AÇIK (2026-12-12)
if(![10,20,50].includes(S.size))S.size=S.size===0?50:10; // 한 판 단어 수는 10·20·50만 (예전 '전체'는 50으로)
if(!S.autoMig){S.auto=false;S.autoMig=1} // 2026-12-10: oyunda ses yalnızca 🔊 düğmesiyle (Ayarlar'dan yeniden açılabilir)
if(/^B[12]\.[12]$/.test(S.lv)){S.lv='B1-B2';S.unit='all'}
S.retry=S.retry.filter(id=>BYID.has(id));if(!LEVELS.some(L=>L.id===S.lv))S.lv=LEVELS[0].id;
function writeRec(o){const js=JSON.stringify(o);localStorage.setItem(SK,js);try{localStorage.setItem(SKR,String(o.rev))}catch(e){}try{localStorage.setItem(SK2,js)}catch(e){try{localStorage.removeItem(SK2)}catch(_){}}}
// 다른 탭/앱에서 더 새로운 기록이 저장됐으면 가져온다
function syncRec(){if((+lsGet(SKR)||0)<=S.rev)return false;const o=readRec();if(!o||(+o.rev||0)<=S.rev)return false;
 for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(S_DEF),o);xpGoc(S);if(!S.autoMig){S.auto=false;S.autoMig=1}S.retry=(S.retry||[]).filter(id=>BYID.has(id));
 for(const k of ['days','act'])if(!Array.isArray(S[k]))S[k]=[];S.rq=S.rq||{};S.tsec=+S.tsec||0;if(!S.since)S.since=dayNo();
 setTimeout(()=>{try{pickVoice();if(!$('home').hidden)renderHome()}catch(e){}},0);return true}
const save=()=>{try{if(syncRec())return;S.rev++;writeRec(S);CL_soon()}catch(e){}};
let CL_soon=()=>{};// Google 계정 저장 예약 (아래 CL에서 연결)
addEventListener('storage',e=>{if(e.key===SKR)syncRec()});addEventListener('pageshow',()=>syncRec());addEventListener('focus',()=>syncRec());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncRec()});
document.addEventListener('pointerdown',()=>syncRec(),{capture:true});
// karakterin adı: kullanıcı verdiyse o, yoksa 덩이
const PN=()=>S.name||'덩이';
function josa(n,a,b){const c=n.charCodeAt(n.length-1);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28?a:b;return /[aeıioöuüAEIİOÖUÜ]$/.test(n)?b:a}
// Türkçe/Azərbaycanca ilgi eki (ses uyumu): Fıstık'ın, Ayşe'nin, Nar-ın
function gen(n,sep){const hc=n.charCodeAt(n.length-1);if(hc>=0xAC00&&hc<=0xD7A3)return sep+((hc-0xAC00)%28?'in':'nin');const l=n.toLocaleLowerCase('tr'),vs=l.match(/[aeıioöuüə]/g),v=vs?vs[vs.length-1]:'e',x={a:'ı',ı:'ı',e:'i',i:'i',ə:'i',o:'u',u:'u',ö:'ü',ü:'ü'}[v]||'i';return sep+(/[aeıioöuüə]$/.test(l)?'n':'')+x+'n'}
function pn(v){if(!S.name)return v;if(Array.isArray(v))return v.map(pn);if(typeof v!=='string')return v;const N=S.name;
 return v.replace(/Deongi(['-])nin/g,(m,sep)=>N+gen(N,sep)).replace(/Deongi \(덩이\)/g,N).replace(/Deongi/g,N).replace(/덩이는/g,N+josa(N,'은','는')).replace(/덩이가/g,N+josa(N,'이','가')).replace(/덩이를/g,N+josa(N,'을','를')).replace(/덩이(?!어)/g,N)}
// oyun adı her yerde '덩이' kalır; özel ad yalnızca lobideki isim etiketi ve konuşma balonlarında ({N}) görünür
const t=(k,...a)=>{const v=TX[S.lang][k];return typeof v==='function'?v(...a):v};
// ---------- 오늘의 목표 · 연속 학습일 (günlük hedef + seri) ----------
// Bir gün: cihazın yerel tarihi. Test sorusu, kart, yazma ve Hangıl alıştırmalarının her biri 1 sayılır.
function L2(tr,ko){return S.lang==='ko'?ko:tr}
function dayNo(t){const d=t?new Date(t):new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)}
const GOALS=[20];S.goal=20;// günlük hedef herkes için 20 soru
S.days=Array.isArray(S.days)?S.days.filter(Number.isFinite):[];
S.act=Array.isArray(S.act)?S.act.filter(Number.isFinite):[];S.tsec=+S.tsec||0;if(!S.since)S.since=dayNo();
function todayN(){const d=dayNo();if(!S.dd||S.dd.d!==d)S.dd={d,n:0};return S.dd.n}
function streakDays(){const set=new Set(S.days),d=dayNo();let k=set.has(d)?d:d-1,n=0;while(set.has(k)){n++;k--}return n}
function catBonus(){const s=streakDays();return (s>=3?1:0)+(s>=7?1:0)}
let goalJust=false,praiseCur=null,shareData=null;
function goalCheck(){const n=todayN(),d=S.dd.d;if(n>=S.goal&&!S.days.includes(d)){S.days=[...S.days,d].slice(-400);goalJust=true;return true}return false}
function attend(){todayN();if(!S.act.includes(S.dd.d)){S.act=[...S.act,S.dd.d].slice(-2000);save()}}// yoklama: hedefe sayılmaz
function studied(n){todayN();S.dd.n+=n||1;if(!S.act.includes(S.dd.d))S.act=[...S.act,S.dd.d].slice(-2000);goalCheck();save();renderDayPill()}
function FLAME(on,cls){return `<svg class="${cls==null?'dfl':cls}" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1.5c1 4.2 6.8 6.6 6.8 13.1A6.8 6.8 0 0 1 3.2 14.6c0-3 1.6-5 3.1-6.3.3 2 1.1 3.3 2.4 3.9C8.4 8.3 8.6 4.6 10 1.5z" fill="${on?'#f0a030':'#d5dde8'}" stroke="${on?'#c4561a':'#a9b6c8'}" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 12.5c2 1.6 3.2 3 3.2 5a3.2 3.2 0 0 1-6.4 0c0-1.4.8-2.6 1.6-3.3.2.9.6 1.4 1.1 1.6-.2-1.2 0-2.3.5-3.3z" fill="${on?'#ffe08a':'#eef2f7'}"/></svg>`}
function ringSVG(p,done,big,n,g){const r=big?40:9,c=big?48:12,w=big?9:3.2,C=2*Math.PI*r,vb=big?96:24,col=done?'#3f8a5a':'#f0a030';
 return `<svg${big?'':' class="dring"'} viewBox="0 0 ${vb} ${vb}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#e1e9f3" stroke-width="${w}"/>`+
  (p>0?`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C*Math.min(1,p)).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 ${c} ${c})"/>`:'')+
  (big?`<text x="48" y="50" text-anchor="middle" font-family="Nunito,sans-serif" font-size="27" font-weight="900" fill="${done?'#3f8a5a':'#0b3b80'}">${n}</text><text x="48" y="68" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#8a97ab">/ ${g}</text>`
   :done?'<path d="M8 12.4l2.7 2.7L16 9.6" fill="none" stroke="#3f8a5a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>'}
function renderDayPill(){const b=$('dPill');if(!b)return;const n=todayN(),g=S.goal,done=n>=g;
 b.innerHTML=ringSVG(n/g,done)+`<span>${done?L2('Tamam','완료'):n+'/'+g}</span>`;
 b.classList.toggle('done',done);
 b.setAttribute('aria-label',L2(`Bugünkü hedef ${n}/${g}`,`오늘의 목표 ${n}/${g}`))}
const WD={tr:['Pz','Pt','Sa','Ça','Pe','Cu','Ct'],ko:['일','월','화','수','목','금','토']};
function renderDay(){const n=todayN(),g=S.goal,s=streakDays(),done=n>=g,d=dayNo(),set=new Set(S.days),wd=WD[S.lang==='ko'?'ko':'tr'];
 $('dyRing').innerHTML=ringSVG(n/g,done,true,n,g);
 $('dyT').textContent=L2('Bugünkü hedef','오늘의 목표');
 $('dySub').textContent=done?L2('Bugünkü hedef tamam! Harika! 🎉','오늘 목표 달성! 정말 잘했어요! 🎉'):L2(`Bugünkü hedefe ${g-n} kaldı`,`오늘 목표까지 ${g-n}개 남았어요`);
 $('dyWeek').innerHTML='';
 $('dyGH').textContent=L2('Hedefi değiştir','목표 바꾸기');
 $('dyGoal').innerHTML=GOALS.map(x=>`<button class="chip" data-g="${x}" aria-pressed="${x===g}">${x}</button>`).join('');
 $('dyNote').innerHTML=L2('Günlük hedef herkes için <b>20 soru</b>. Yalnızca <b>kelime testinde</b> cevapladığın sorular sayılır. Her gün sıfırdan başlar.','오늘의 목표는 모두 <b>20문제</b>예요. <b>단어 퀴즈</b>에서 푼 문제만 세어져요. 매일 0부터 다시 시작해요.');
 $('dyOk').textContent=t('ok');$('dyMe').textContent=meLabel()}
function openDay(){renderDay();$('cheer').classList.remove('show');$('mDay').hidden=false}
function renderGoalChips(){$('goalH').textContent=L2('Günlük hedef','오늘의 목표');$('goalChips').innerHTML=GOALS.map(x=>`<button class="chip" data-g="${x}" aria-pressed="${x===S.goal}">${x}</button>`).join('')}
function setGoal(g){S.goal=g;const won=goalCheck();save();renderDayPill();if(!$('mDay').hidden)renderDay();if(!$('mSet').hidden)renderGoalChips();
 if(won){goalJust=false;const p=$('dPill');p.classList.remove('pulse');void p.offsetWidth;p.classList.add('pulse');try{BGM.sfx('ok')}catch(e){}}}
$('dyGoal').onclick=e=>{const b=e.target.closest('[data-g]');if(b)setGoal(+b.dataset.g)};
$('goalChips').onclick=e=>{const b=e.target.closest('[data-g]');if(b)setGoal(+b.dataset.g)};
$('dPill').addEventListener('click',e=>{e.stopPropagation();openDay()});
$('dPill').addEventListener('pointerdown',e=>e.stopPropagation());
$('dyOk').onclick=()=>{$('mDay').hidden=true};
$('mDay').addEventListener('click',e=>{if(e.target.id==='mDay')$('mDay').hidden=true});
// lobiye dönüşte (sonuç ekranı olmayan alıştırmalar için) kutlama
function goalHomeCheer(){if(!goalJust)return;goalJust=false;
 setTimeout(()=>{const p=$('dPill');p.classList.remove('pulse');void p.offsetWidth;p.classList.add('pulse');
  cheer(false,['오늘 목표 달성! 정말 잘했어요!','Bugünkü hedef tamam! Harikasın!','jump'])},600)}
function renderRGoal(){const b=$('rGoal'),n=todayN(),g=S.goal;
 if(goalJust){goalJust=false;b.className='rgoal win';b.innerHTML=`<span>${L2('🎉 Bugünkü hedef tamam!','🎉 오늘 목표 달성!')}</span>`}
 else if(n>=g){b.className='rgoal';b.innerHTML=`<span>${L2(`Bugün ${n} · hedef tamam ✓`,`오늘 ${n}개 · 목표 달성 ✓`)}</span>`}
 else{b.className='rgoal';b.innerHTML=`<span>${L2('Bugün','오늘')} ${n} / ${g}</span><span class="rgb"><i style="width:${(n/g*100).toFixed(0)}%"></i></span>`}}
$('rGoal').onclick=openDay;
setInterval(()=>{if(!document.hidden&&!$('home').hidden)renderDayPill()},60000);

// ---------- 틀린 단어 다시 만나기 (aralıklı tekrar) ----------
// Yanlış → bugün tekrar. Doğru → yarın, sonra 3 gün sonra; üçüncü doğruda listeden çıkar. Arada yanlış → baştan.
const RQ_GAP=[0,1,3];
S.rq=S.rq&&typeof S.rq==='object'?S.rq:{};for(const id of Object.keys(S.rq))if(!S.retry.includes(id))delete S.rq[id];
function rqDue(id){const r=S.rq[id];return !r||r.d<=dayNo()}
function dueIds(){return S.retry.filter(rqDue)}
function rqRight(id){if(!S.retry.includes(id)||!rqDue(id))return;const s=((S.rq[id]||{}).s||0)+1;
 if(s>=RQ_GAP.length){S.retry=S.retry.filter(x=>x!==id);delete S.rq[id]}else S.rq[id]={s,d:dayNo()+RQ_GAP[s]}}
let mixNext=new Set();

// ---------- 의견 보내기 (görüş bildir) ----------
const FBK=[['bug','🐞','Hata','오류'],['idea','💡','Öneri','제안'],['word','✏️','Kelime düzeltme','단어 수정'],['love','💚','Teşekkür','응원']];
let fbKind='bug';
function appBuild(){const s=document.querySelector('script[src*="app.js"]');const m=s&&s.src.match(/v=(\d+)/);return m?m[1]:'?'}
function devInfo(){const st=matchMedia('(display-mode: standalone)').matches?'app':'web';return `v${appBuild()} · ${st} · ${S.lv} · Lv.${S.level} · ${innerWidth}×${innerHeight} · ${navigator.userAgent}`}
function fbLabels(){const l=L2('💬 Görüş bildir','💬 의견 보내기');['bFb'].forEach(id=>{const b=$(id);if(b){b.textContent=l;b.hidden=!CONTACT&&!INSTA}});
 const f=$('fFlag');if(f){f.textContent=L2('⚑ Hata bildir','⚑ 오류 신고');f.hidden=!CONTACT}}
function renderFbKinds(){$('fbKind').innerHTML=FBK.map(k=>`<button class="chip" data-k="${k[0]}" aria-pressed="${k[0]===fbKind}">${k[1]} ${L2(k[2],k[3])}</button>`).join('')}
function openFb(kind,pre){fbKind=kind||'bug';
 $('fbT').textContent=L2('Görüş bildir','의견 보내기');
 $('fbSub').textContent=L2('Hata mı buldun, bir fikrin mi var? Instagram\'dan mesaj at ya da aşağıya yazıp e-postayla gönder. Her mesajı okuyoruz 💚','오류를 찾았거나 아이디어가 있나요? 인스타 DM을 보내거나 아래에 적어 이메일로 보내 주세요. 모든 메시지를 읽어요 💚');
 const ig=$('fbIg');ig.hidden=!INSTA;if(INSTA){ig.href=chromeURL('https://ig.me/m/'+encodeURIComponent(INSTA));ig.innerHTML=`<span class="ic"><svg><use href="#i-ig"/></svg></span><span class="tx"><b>${L2('Instagram\'dan mesaj at','인스타 DM 보내기')}</b><small>@${esc(INSTA)}</small></span>`}
 $('fbOr').textContent=L2('ya da e-postayla','또는 이메일로');$('fbOr').hidden=!INSTA;$('fbMail').hidden=!CONTACT;
 renderFbKinds();$('fbTx').value=pre||'';$('fbTx').placeholder=L2('Ne oldu? Hangi ekranda? (Türkçe yazabilirsin)','무슨 일이 있었나요? 어느 화면인가요?');
 $('fbInfoL').textContent=L2('Cihaz bilgisini ekle (hatayı bulmamıza yardım eder)','기기 정보 함께 보내기 (오류 찾기에 도움돼요)');
 $('fbDev').textContent=devInfo();$('fbSend').textContent=L2('E-postayla gönder','메일로 보내기');$('fbClose').textContent=L2('Kapat','닫기');$('fbMsg').textContent='';$('fbMsg').className='hfb';
 ['mSet','mWel','mNotes'].forEach(id=>{const m=$(id);if(m)m.hidden=true});$('cheer').classList.remove('show');$('mFb').hidden=false;
 if(pre)setTimeout(()=>{const x=$('fbTx');try{x.focus({preventScroll:true});x.setSelectionRange(x.value.length,x.value.length)}catch(e){}},80)}
$('fbKind').onclick=e=>{const b=e.target.closest('[data-k]');if(b){fbKind=b.dataset.k;renderFbKinds()}};
$('fbInfo').onchange=()=>{$('fbDev').style.opacity=$('fbInfo').checked?1:.35};
$('fbSend').onclick=()=>{const tx=$('fbTx').value.trim(),m=$('fbMsg');
 if(!tx){m.textContent=L2('Önce birkaç kelime yaz 🙂','먼저 내용을 적어 주세요 🙂');m.className='hfb no';$('fbTx').focus();return}
 const k=FBK.find(x=>x[0]===fbKind)||FBK[0],body=tx+($('fbInfo').checked?`\n\n---\n${devInfo()}`:'');
 try{navigator.clipboard&&navigator.clipboard.writeText(body).catch(()=>{})}catch(e){}
 location.href=`mailto:${CONTACT}?subject=${encodeURIComponent(`[Deongi TR] ${k[2]}`)}&body=${encodeURIComponent(body)}`;
 m.innerHTML=L2(`E-posta uygulaman açılıyor… Açılmazsa mesajın kopyalandı, şu adrese yapıştırıp gönderebilirsin: <b>${esc(CONTACT)}</b>`,`메일 앱이 열려요… 열리지 않으면 내용이 복사되어 있으니 이 주소로 붙여 넣어 보내 주세요: <b>${esc(CONTACT)}</b>`);m.className='hfb ok'};
$('fbClose').onclick=()=>{$('mFb').hidden=true};
$('mFb').addEventListener('click',e=>{if(e.target.id==='mFb')$('mFb').hidden=true});
$('bFb').onclick=()=>openFb('bug');
$('fFlag').onclick=()=>{if(!state||!state.entry)return;const e=state.entry,it=state.queue[state.index]||e;let lv='';try{lv=lvById(lvOf(it)).name}catch(_){}
 openFb('word',`${e.ko} — ${e.tr}${lv?` (${lv})`:''}\n\n${L2('Sorun: ','문제: ')}`)};

// ---------- 결과 공유 카드 (paylaşım kartı, 1080×1920) ----------
function svgImg(s,w,h){return new Promise((res,rej)=>{s=s.replace(/^<svg/,`<svg width="${w}" height="${h}"`);if(!/^<svg[^>]*xmlns=/.test(s))s=s.replace(/^<svg/,'<svg xmlns="http://www.w3.org/2000/svg"');
 const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const CARD_URL='https://deongi.com/oyna/';
// paylaşılan bağlantı: Play'de yayındaysa (config playLive) mağaza sayfası, değilse web
function shareLink(src){const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3D'+(src||'share'):CARD_URL}
// Küçük QR kodlayıcı: bayt modu, hata düzeltme M, sürüm 1–6 (≈106 bayta kadar)
function qrMatrix(text){
 const data=[...new TextEncoder().encode(text)];
 const V=[null,[16,10,1,16,0,0],[28,16,1,28,0,0],[44,26,1,44,0,0],[64,18,2,32,0,0],[86,24,2,43,0,0],[108,16,4,27,0,0]];
 const AL=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34]];
 let v=1;while(v<=6&&V[v][0]-2<data.length)v++;if(v>6)return null;
 const [dcw,ecn,nb,bs]=V[v],n=17+4*v;
 // bit akışı
 const bits=[];const put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>i)&1)};
 put(4,4);put(data.length,8);data.forEach(b=>put(b,8));
 const cap=dcw*8;for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);while(bits.length%8)bits.push(0);
 const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
 for(let p=0;cw.length<dcw;p^=1)cw.push(p?0x11:0xEC);
 // GF(256) Reed–Solomon
 const EXP=new Array(512),LOG=new Array(256);let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
 const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
 let gen=[1];for(let i=0;i<ecn;i++){const g=new Array(gen.length+1).fill(0);gen.forEach((c,j)=>{g[j]^=c;g[j+1]^=mul(c,EXP[i])});gen=g}
 const rs=blk=>{const r=blk.concat(new Array(ecn).fill(0));for(let i=0;i<blk.length;i++){const c=r[i];if(c)for(let j=0;j<gen.length;j++)r[i+j]^=mul(gen[j],c)}return r.slice(blk.length)};
 const blocks=[],ecs=[];for(let b=0;b<nb;b++){const d=cw.slice(b*bs,b*bs+bs);blocks.push(d);ecs.push(rs(d))}
 const fin=[];for(let i=0;i<bs;i++)blocks.forEach(b=>fin.push(b[i]));for(let i=0;i<ecn;i++)ecs.forEach(e=>fin.push(e[i]));
 // matris
 const M=[...Array(n)].map(()=>new Array(n).fill(null)),F=[...Array(n)].map(()=>new Array(n).fill(false));
 const set=(r,c,val)=>{M[r][c]=val;F[r][c]=true};
 const finder=(r,c)=>{for(let i=-1;i<=7;i++)for(let j=-1;j<=7;j++){const rr=r+i,cc=c+j;if(rr<0||cc<0||rr>=n||cc>=n)continue;
  const on=i>=0&&i<=6&&j>=0&&j<=6&&(i===0||i===6||j===0||j===6||(i>=2&&i<=4&&j>=2&&j<=4));set(rr,cc,on?1:0)}};
 finder(0,0);finder(0,n-7);finder(n-7,0);
 for(let i=8;i<n-8;i++){set(6,i,i%2?0:1);set(i,6,i%2?0:1)}
 const al=AL[v];for(const r of al)for(const c of al){if(F[r][c])continue;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)set(r+i,c+j,Math.max(Math.abs(i),Math.abs(j))!==1?1:0)}
 set(4*v+9,8,1);
 for(let i=0;i<9;i++){if(!F[8][i])F[8][i]=true;if(!F[i][8])F[i][8]=true}for(let i=0;i<8;i++){F[8][n-1-i]=true;F[n-1-i][8]=true}
 // veri yerleştirme
 const db=[];fin.forEach(b=>{for(let i=7;i>=0;i--)db.push((b>>i)&1)});let k=0,up=true;
 for(let c=n-1;c>0;c-=2){if(c===6)c--;for(let t=0;t<n;t++){const r=up?n-1-t:t;for(const cc of [c,c-1]){if(F[r][cc])continue;M[r][cc]=k<db.length?db[k++]:0}}up=!up}
 const MASKS=[(r,c)=>(r+c)%2===0,(r,c)=>r%2===0,(r,c)=>c%3===0,(r,c)=>(r+c)%3===0,(r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2===0,(r,c)=>r*c%2+r*c%3===0,(r,c)=>(r*c%2+r*c%3)%2===0,(r,c)=>((r+c)%2+r*c%3)%2===0];
 const fmt=mask=>{const d=(0<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);return ((d<<10)|r)^0x5412};
 const build=mask=>{const A=M.map(r=>r.slice());for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(!F[r][c]&&MASKS[mask](r,c))A[r][c]^=1;
  const f=fmt(mask),bit=i=>(f>>i)&1;
  for(let i=0;i<=5;i++)A[i][8]=bit(i);A[7][8]=bit(6);A[8][8]=bit(7);A[8][7]=bit(8);for(let i=9;i<15;i++)A[8][14-i]=bit(i);
  for(let i=0;i<8;i++)A[8][n-1-i]=bit(i);for(let i=8;i<15;i++)A[n-15+i][8]=bit(i);A[n-8][8]=1;
  return A};
 const pen=A=>{let p=0;for(let r=0;r<n;r++){let run=1;for(let c=1;c<n;c++){if(A[r][c]===A[r][c-1]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
  for(let c=0;c<n;c++){let run=1;for(let r=1;r<n;r++){if(A[r][c]===A[r-1][c]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
  for(let r=0;r<n-1;r++)for(let c=0;c<n-1;c++){const s=A[r][c]+A[r+1][c]+A[r][c+1]+A[r+1][c+1];if(s===0||s===4)p+=3}
  let dark=0;A.forEach(r=>r.forEach(x=>dark+=x));p+=Math.floor(Math.abs(dark*100/(n*n)-50)/5)*10;return p};
 let best=null,bp=1e9;for(let m=0;m<8;m++){const A=build(m),p=pen(A);if(p<bp){bp=p;best=A}}
 return best}
async function makeShareCard(kind){
 kind=kind||'res';
 const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 try{await document.fonts.ready}catch(e){}
 const F='Nunito,"Noto Sans KR","Apple SD Gothic Neo",sans-serif',ST=kind==='me'?1186:1352,SH=ST+80;// ST: alt yaprağın üst kenarı
 g.fillStyle='#bfe2f2';g.fillRect(0,0,W,H);
 try{const bg=await svgImg(sceneSVG().trim(),W,SH);g.drawImage(bg,0,0,W,SH)}catch(e){}
 // Deongi
 try{let a=art().trim().replace(/\sclass="[^"]*"/,'').replace(/^(<svg[^>]*>)/,'$1<style>.expression-happy,.expression-lift,.expression-land{display:none}</style>');
  // boş kenarları kırp (gerçek çizim kutusu), sonra büyük çiz
  let vb=(a.match(/viewBox="([^"]+)"/)||[,'0 0 200 200'])[1].split(/[ ,]+/).map(Number),bbH=0;
  try{const hold=document.createElement('div');hold.style.cssText='position:fixed;left:-9999px;top:0;width:400px;height:400px;visibility:hidden';hold.innerHTML=a;document.body.appendChild(hold);
   const sv=hold.querySelector('svg'),bb=sv.getBBox();hold.remove();if(bb.width>10){bbH=bb.height;const m=bb.width*.04;vb=[bb.x-m,bb.y-m,bb.width+2*m,bb.height+2*m];a=a.replace(/viewBox="[^"]+"/,`viewBox="${vb.join(' ')}"`)}}catch(e){}
  const room=ST-8-(kind==='me'?360:400);// sabit ölçek: Deongi büyüdükçe (bitki, aşama) kartta da büyük görünür; Lv.1 ≈ 333px
  let mh=Math.min(room,bbH?bbH*(kind==='me'?5.2:4.8):(kind==='me'?333:307)),mw=mh*vb[2]/vb[3];if(mw>W*.8){mw=W*.8;mh=mw*vb[3]/vb[2]}
  const im=await svgImg(a,mw,mh);g.drawImage(im,(W-mw)/2,ST-8-mh,mw,mh)}catch(e){}// tamamı görünsün, yaprağın üstünde dursun
 // konuşma balonu
 let p=praiseCur||['잘했어요!','Aferin sana!'];
 if(kind==='me')p=[`안녕! 나는 ${PN()}!`,`Merhaba! Ben ${PN()}!`];
 g.font=`900 84px ${F}`;const kw=g.measureText(p[0]).width;g.font=`800 40px ${F}`;const tw=S.lang==='ko'?0:g.measureText(p[1]).width;
 const bw=Math.min(W-120,Math.max(kw,tw)+110),bh=S.lang==='ko'?150:206,bx=(W-bw)/2,by=kind==='me'?110:150;
 g.fillStyle='rgba(31,79,143,.18)';rrect(g,bx,by+10,bw,bh,44);g.fill();
 g.fillStyle='#fffaf0';g.strokeStyle='#0b4da2';g.lineWidth=7;rrect(g,bx,by,bw,bh,44);g.fill();g.stroke();
 g.beginPath();g.moveTo(W/2-30,by+bh-3);g.lineTo(W/2,by+bh+40);g.lineTo(W/2+30,by+bh-3);g.fill();g.beginPath();g.moveTo(W/2-30,by+bh+1);g.lineTo(W/2,by+bh+40);g.lineTo(W/2+30,by+bh+1);g.stroke();
 g.fillStyle='#fffaf0';g.fillRect(W/2-27,by+bh-8,54,9);
 g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#b33a2e';g.font=`900 84px ${F}`;g.fillText(p[0],W/2,by+112,bw-60);
 if(S.lang!=='ko'){g.fillStyle='#5b6b85';g.font=`800 40px ${F}`;g.fillText(p[1],W/2,by+170,bw-60)}
 // alt kart
 // sahnenin üstüne kayan yumuşak bir yaprak (ayrı yapıştırılmış kutu gibi durmasın)
 const px=56,py=ST-8,pw=W-112,ph=H-py-40;
 g.save();g.shadowColor='rgba(20,40,90,.3)';g.shadowBlur=36;g.shadowOffsetY=-6;g.fillStyle='#fffaf0';g.fillRect(0,ST,W,H-ST);g.restore();
 const gr=g.createLinearGradient(0,ST,0,ST+90);gr.addColorStop(0,'#fff6e2');gr.addColorStop(1,'#fffaf0');g.fillStyle=gr;g.fillRect(0,ST,W,H-ST);
 g.fillStyle='#e2b75a';g.fillRect(0,ST,W,6);// düz üst kenar, ince altın çizgi
 const tile=async(x,y,w,h,val,lab,col,fl)=>{g.fillStyle='#fff';g.strokeStyle='#d8e2ef';g.lineWidth=3;rrect(g,x,y,w,h,30);g.fill();g.stroke();
  g.font=`900 ${val.length>6?50:62}px ${F}`;const vw=g.measureText(val).width,off=fl?24:0;g.fillStyle=col;g.fillText(val,x+w/2+off,y+h*.52,w-24-off*2);
  g.fillStyle='#5b6b85';g.font=`800 29px ${F}`;g.fillText(lab,x+w/2,y+h*.8,w-20);
  if(fl){try{const im=await svgImg(FLAME(fl>1,''),44,52);g.drawImage(im,x+w/2+off-Math.min(vw,w-72)/2-56,y+h*.52-48,44,52)}catch(e){}}};
 const d=new Date(),ds=`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`;
 const tw3=(pw-80-2*24)/3,col=i=>px+40+i*(tw3+24);
 if(kind==='me'){
  // tek satır: isim · seviye · büyüme aşaması
  {const t1=`${PN()} · ${LVN(S.level)}`,t2=` · ${growthName()}`;g.font=`900 60px ${F}`;const w1=g.measureText(t1).width;g.font=`800 36px ${F}`;const w2=g.measureText(t2).width;const sc=Math.min(1,(pw-80)/(w1+w2)),x0=W/2-(w1+w2)*sc/2;
   g.save();g.translate(x0,py+108);g.scale(sc,sc);g.textAlign='left';g.fillStyle='#0b4da2';g.font=`900 60px ${F}`;g.fillText(t1,0,0);g.fillStyle='#5b6b85';g.font=`800 36px ${F}`;g.fillText(t2,w1,0);g.restore();g.textAlign='center'}
  const T=[[String(wordsLearned()),L2('kelime öğrendim','단어 익힘'),'#0b4da2'],[String(S.act.length),L2('gün çalıştım','일 공부'),'#3f8a5a'],[fmtTime(S.tsec),L2('çalışma süresi','공부 시간'),'#6b3fa0'],
   [String(S.days.length),L2('hedef günü','목표 달성일'),'#a4460f']];
  // 4 kutu (2×2): seviye başlıkta yazıyor, günün sorusu sayılmıyor
  const tw2=(pw-80-24)/2;for(let i=0;i<4;i++){const t=T[i];await tile(px+40+(i%2)*(tw2+24),py+150+Math.floor(i/2)*168,tw2,152,t[0],t[1],t[2],t[3])}
  g.fillStyle='#a9b3c2';g.font=`700 19px ${F}`;g.fillText(L2(`* ${fmtDay(S.since)}'den beri kayıtlı`,`* ${fmtDay(S.since)}부터 기록`),W/2,py+506,pw-80);
  }else{
  g.fillStyle='#5b6b85';g.font=`800 34px ${F}`;g.fillText(L2('Bugün · ','오늘 · ')+ds,W/2,py+78);
  const sd=shareData||{a:0,b:0,cards:false};
  g.fillStyle='#0b4da2';g.font=`900 64px ${F}`;
  g.fillText(sd.cards?L2(`${sd.b} kartta ${sd.a} biliyorum`,`카드 ${sd.b}장 중 ${sd.a}장 알아요`):L2(`${sd.b} sorudan ${sd.a} doğru`,`${sd.b}문제 중 ${sd.a}개 정답`),W/2,py+158,pw-80);
  const T=[[String(todayN()),L2('bugün çalıştım','오늘 공부'),'#0b4da2'],[`${Math.min(todayN(),S.goal)}/${S.goal}`,L2('bugünkü hedef','오늘의 목표'),'#c4561a'],[LVN(S.level),PN(),'#3f8a5a']];
  for(let i=0;i<3;i++){const t=T[i];await tile(col(i),py+190,tw3,156,t[0],t[1],t[2],t[3])}
 }
 // alt bant: solda Deongi yazısı, sağda QR — ikisi de bandın ortasına hizalı, QR modülleri tam piksel (kaymasın)
 const fT=py+(kind==='me'?538:372),fB=py+ph-34,fH=fB-fT;
 g.strokeStyle='#e8d9b4';g.lineWidth=3;g.setLineDash([10,9]);g.beginPath();g.moveTo(px+44,fT);g.lineTo(px+pw-44,fT);g.stroke();g.setLineDash([]);
 let qx=px+pw-48,qs=0;
 try{const Q=qrMatrix(shareLink('card'));if(Q){const n=Q.length,u=Math.max(2,Math.floor((fH-22)/(n+2)));qs=u*(n+2);qx=Math.round(px+pw-48-qs);const qy=Math.round(fT+(fH-qs)/2);
  g.fillStyle='#fff';g.strokeStyle='#0b4da2';g.lineWidth=3;rrect(g,qx-5,qy-5,qs+10,qs+10,12);g.fill();g.stroke();
  g.fillStyle='#1f2d4a';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(Q[r][k])g.fillRect(qx+u*(k+1),qy+u*(r+1),u,u)}}catch(e){}
 const lx=px+48,mw2=qx-lx-28,cy=fT+fH/2;g.textAlign='left';
 g.fillStyle='#0b4da2';g.font=`900 50px "Deongi Title",${F}`;g.fillText('덩이',lx,cy-14);
 g.fillStyle='#5b6b85';g.font=`800 30px ${F}`;g.fillText(L2('Korece Öğren & TOPIK','한국어 공부 & TOPIK'),lx,cy+24,mw2);
 g.fillStyle='#a4460f';g.font=`800 24px ${F}`;g.fillText(L2('QR\'ı tara, sen de başla!','QR을 찍고 같이 시작해요!'),lx,cy+58,mw2);g.textAlign='center';
 return await new Promise(r=>c.toBlob(r,'image/png'))}
let shBlob=null,shUrl='';
async function openShare(kind){const m=$('shMsg');m.textContent='';m.className='hfb';
 $('shGo').textContent=L2('Paylaş','공유하기');$('shClose').textContent=L2('Kapat','닫기');$('shGo').disabled=true;$('shImg').removeAttribute('src');$('mShare').hidden=false;
 try{shBlob=await makeShareCard(kind)}catch(e){shBlob=null}
 if(!shBlob){m.textContent=L2('Resim oluşturulamadı.','이미지를 만들지 못했어요.');m.className='hfb no';return}
 if(shUrl)URL.revokeObjectURL(shUrl);shUrl=URL.createObjectURL(shBlob);$('shImg').src=shUrl;$('shGo').disabled=false;
 const f=new File([shBlob],'deongi.png',{type:'image/png'});const can=!!(navigator.canShare&&navigator.canShare({files:[f]}));
 $('shGo').textContent=can?L2('Paylaş','공유하기'):L2('Resmi kaydet','이미지 저장');
 m.textContent=''}
$('shGo').onclick=async()=>{if(!shBlob)return;const f=new File([shBlob],'deongi.png',{type:'image/png'}),m=$('shMsg');
 // Instagram yalnızca resmi alır: bağlantıyı panoya kopyala, hikâyede 'Bağlantı' çıkartmasına yapıştırılsın
 try{navigator.clipboard&&navigator.clipboard.writeText(shareLink('card')).then(()=>{m.textContent=L2('Bağlantı kopyalandı! Instagram hikâyesinde Çıkartma → Bağlantı → Yapıştır','링크를 복사했어요! 인스타 스토리에서 스티커 → 링크 → 붙여넣기');m.className='hfb ok'}).catch(()=>{})}catch(e){}
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:L2('Deongi ile Korece öğreniyorum!','덩이와 한국어 공부 중!'),url:shareLink('card')});return}catch(e){if(e&&e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=shUrl;a.download='deongi.png';document.body.appendChild(a);a.click();a.remove();
 m.textContent=L2('Resim kaydedildi.','이미지를 저장했어요.');m.className='hfb ok'};
$('shClose').onclick=()=>{$('mShare').hidden=true};
$('mShare').addEventListener('click',e=>{if(e.target.id==='mShare')$('mShare').hidden=true});
$('rShare').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v6.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
$('rShare').onclick=()=>openShare('res');

function applyLang(){
 {const b=$('brandL');if(b){b.innerHTML=DLOGO[S.lang==='ko'?'ko':'tr'];b.setAttribute('aria-label',S.lang==='ko'?'덩이':'Deongi')}}
 document.documentElement.lang=S.lang;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-al]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.al)));
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang));
 document.querySelectorAll('.copy').forEach(el=>el.textContent=`© 2026 ${OWNER} · ${t('rights')}`);
 renderLinks();try{renderNotices()}catch(e){}
 renderHome();renderSettings();
 if(state&&!$('game').hidden){renderQuestionText();if(!$('fb').hidden)renderFeedback()}
 if(deck&&!$('cards').hidden)renderCard();
 if(!$('result').hidden)renderResult();
 if(!$('prog').hidden)renderProg();
 if(!$('mBook').hidden)renderBook();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b){S.lang=b.dataset.lang;save();applyLang()}});

// ---------- seviye ----------
const xp0=L=>{const n=L-1;return Math.round(.4*(100*n+25*n*(n-1)+10*n*(n-1)*(2*n-1)/6))};
// Lv.10'dan sonra her seviye 2 kat ve giderek daha zor (2×, 2.25×, 2.5× …)
// 15레벨부터는 여기에 2배, 2.15배, 2.3배 …를 더 곱함 (사용자 요청 2026-12-26)
const xpEski=j=>Math.round((xp0(j+1)-xp0(j))*(2+.25*(j-10))),xpAra=j=>Math.round(xpEski(j)*(j<15?1:2+.15*(j-15)));
// 이미 15레벨이 넘은 사람: 레벨과 막대의 비율을 그대로 새 기준으로 옮김 (기록마다 한 번)
function xpGoc(o){if(!o||o.xpv)return o;const L=+o.level||1,x=+o.xp||0;if(L>=15||x>=xpStart(15)){let e=xpStart(15),l=15;while(x>=e+xpEski(l)){e+=xpEski(l);l++}const f=l>=L?Math.max(0,Math.min(.999,(x-e)/xpEski(l))):0;l=Math.max(l,L);o.level=l;o.xp=Math.round(xpStart(l)+f*xpAra(l))}o.xpv=1;return o}
const XPC={};const xpStart=L=>{if(L<=10)return xp0(L);if(XPC[L])return XPC[L];let s=xp0(10);for(let j=10;j<L;j++)s+=xpAra(j);return XPC[L]=s};
const levelOf=xp=>{let L=1;while(xp>=xpStart(L+1))L++;return L};
function growthName(L=S.level){
 if(L===1)return t('seed');if(L===2||!S.pet)return t('sprout');
 const fam=TX[S.lang].fam[S.pet];
 if(L>=10&&S.route){const r=TX[S.lang].route[S.route];return L>=20&&S.branch?t('legend',r):L>=15&&S.branch?t('magic',r):r}
 return L>=4?t('growing',fam):fam;
}
function art(L=S.level,pet=S.pet,route=S.route,branch=S.branch){
 const p=pet||'',r=L>=10?route||null:null,b=L>=15?branch||null:null;
 CH.setProfile({routes:p&&r?{[p]:r}:{},branches:p&&b?{[p]:b}:{}});
 const lv=!p&&L>=3?2:(L>=10&&!r?9:(L>=15&&!b?14:L));
 const svg=CH.creatureSVG(p||'tree',r,lv,undefined,false,b||null);
 if(!S.stache)return svg;
 const g=CH.plantGeometry(p||'tree',r,lv,b||null),[fx,fy]=g.face,k=g.form?(g.form.fs||1):1;
 return withStache(svg,fx,fy,k);
}
function withStache(svg,fx,fy,k){
 const mouth=`<path class="smouth" d="M${fx-4*k} ${fy+14*k}Q${fx} ${fy+18*k} ${fx+4*k} ${fy+14*k}" stroke="#38442d" stroke-width="${2*k}" fill="none" stroke-linecap="round"/>`;
 const out=svg.replace('<g class="expression-normal">','<g class="expression-normal">'+mouth);
 const li=out.indexOf('class="expression-land"'),ci=li<0?-1:out.indexOf('</g>',li);
 return ci<0?svg.replace('<g class="expression-normal">',stache(fx,fy,k)+'<g class="expression-normal">'):out.slice(0,ci+4)+stache(fx,fy,k)+out.slice(ci+4);
}
// büyük bıyık
function stache(x,y,k){
 const m=(sx)=>{const X=d=>x+sx*d*1.15*k,Y=d=>y+(d+2)*k;
  return `M${X(0)} ${Y(5)}C${X(5)} ${Y(1)} ${X(13)} ${Y(1)} ${X(19)} ${Y(5)}C${X(23)} ${Y(8)} ${X(27)} ${Y(8)} ${X(29)} ${Y(3)}C${X(31)} ${Y(9)} ${X(27)} ${Y(15)} ${X(19)} ${Y(14)}C${X(12)} ${Y(13)} ${X(5)} ${Y(11)} ${X(0)} ${Y(10)}Z`};
 return `<g class="stache"><path d="${m(-1)}${m(1)}" fill="#3a2a1f" stroke="#2a1d14" stroke-width="${.8*k}" stroke-linejoin="round"/><path d="M${x-17*k} ${y+7.5*k}Q${x-9*k} ${y+5.5*k} ${x-2*k} ${y+8*k}M${x+17*k} ${y+7.5*k}Q${x+9*k} ${y+5.5*k} ${x+2*k} ${y+8*k}" fill="none" stroke="#6b5140" stroke-width="${1.2*k}" stroke-linecap="round" opacity=".8"/></g>`;
}

const displayName=()=>S.name||growthName();

// ---------- İstanbul manzarası ----------
function sceneSVG(intro){
 const mina=(x,top,base=228,w=5)=>`<rect x="${x-w/2}" y="${top}" width="${w}" height="${base-top}"/><path d="M${x-w/2-1} ${top}L${x} ${top-16}L${x+w/2+1} ${top}Z"/><rect x="${x-w/2-2}" y="${top+14}" width="${w+4}" height="3"/><rect x="${x-w/2-2}" y="${top+34}" width="${w+4}" height="3"/>`;
 const dome=(cx,cy,rx,ry)=>`<path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}Z"/><rect x="${cx-.8}" y="${cy-ry-9}" width="1.6" height="9"/>`;
 const bal=(x,y,s,a,b)=>`<g class="bal"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26C-17 -26 -21 -10 -15 0L-5 14H5L15 0C21 -10 17 -26 0 -26Z" fill="${a}"/><path d="M0 -26C-6 -26 -8 -10 -5 0L-2 14H2L5 0C8 -10 6 -26 0 -26Z" fill="${b}"/><path d="M-5 14L-4 20M5 14L4 20" stroke="#7a5a3a" stroke-width="1"/><rect x="-4" y="20" width="8" height="6" rx="1" fill="#8a6142"/></g></g>`;
 const tulip=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-22" stroke="#4f7d3a" stroke-width="2.4"/><path d="M0 -6Q-9 -10 -10 -20Q-3 -16 0 -8Z" fill="#6f9e57"/><path d="M-7 -30Q-8 -20 0 -18Q8 -20 7 -30L3.5 -26L0 -32L-3.5 -26Z" fill="${c}"/></g>`;
 let houses='';for(let i=0;i<18;i++){const x=i*23-4,h=8+((i*37)%11);houses+=`<rect x="${x}" y="${228-h}" width="20" height="${h}"/>`}
 return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c9a6"/><stop offset=".55" stop-color="#fbe3c4"/><stop offset="1" stop-color="#fdf0dc"/></linearGradient>
 <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc7cc"/><stop offset="1" stop-color="#7fb0b8"/></linearGradient></defs>
 <rect width="400" height="300" fill="url(#sky)"/>
 <circle cx="300" cy="150" r="34" fill="#fff4dc" opacity=".9"/><circle cx="300" cy="150" r="54" fill="#fff4dc" opacity=".35"/>
 ${intro?bal(84,118,.8,'#d7263d','#f2b134')+bal(312,104,.7,'#2bb3a8','#f6e7c8')+bal(250,140,.5,'#e07a3a','#f9d38a')+bal(30,130,.6,'#7b4bb7','#f6e7c8')+bal(372,132,.6,'#d7263d','#fff'):bal(112,64,1,'#d7263d','#f2b134')+bal(292,48,.8,'#2bb3a8','#f6e7c8')+bal(244,96,.55,'#e07a3a','#f9d38a')+bal(30,90,.7,'#7b4bb7','#f6e7c8')+bal(372,96,.7,'#d7263d','#fff')}
 <g fill="#c7a99f" opacity=".75">${houses}</g>
 <g fill="#a98b8a">
  <rect x="150" y="196" width="100" height="32"/>${dome(200,198,40,36)}${dome(160,206,16,12)}${dome(240,206,16,12)}${dome(140,214,10,8)}${dome(260,214,10,8)}
  ${mina(126,132)}${mina(274,132)}${mina(110,150)}${mina(290,150)}
  <rect x="26" y="206" width="70" height="22"/>${dome(61,208,26,24)}${dome(36,214,9,7)}${dome(86,214,9,7)}${mina(18,160)}${mina(104,160)}
  <rect x="309" y="172" width="16" height="56"/><path d="M306 174L317 140L328 174Z"/><rect x="306" y="172" width="22" height="4"/><rect x="316.2" y="131" width="1.6" height="10"/>
 </g>
 <rect y="228" width="400" height="30" fill="url(#sea)"/>
 <path d="M20 236h40M120 242h60M240 236h30M300 246h70M60 250h40" stroke="#e6f2f0" stroke-width="2" stroke-linecap="round" opacity=".8"/>
 <g class="ferry"><path d="M0 238h34l-4 7H4Z" fill="#fff"/><rect x="8" y="231" width="18" height="7" fill="#fff"/><rect x="14" y="226" width="4" height="5" fill="#d7263d"/></g>
 <path d="M-10 300V262Q80 246 200 250Q320 246 410 262V300Z" fill="#b9cf98"/>
 <path d="M-10 300V276Q100 262 200 266Q300 262 410 276V300Z" fill="#a6c283"/>
 ${tulip(28,282,1,'#d7263d')}${tulip(372,284,1,'#d7263d')}${tulip(90,284,1,'#d7263d')}${tulip(106,291,.8,'#ef7aa0')}${tulip(80,294,.7,'#f2b134')}${tulip(310,284,1,'#ef7aa0')}${tulip(294,291,.8,'#d7263d')}${tulip(322,294,.7,'#f2b134')}
 </svg>`;
}


// ---------- İstanbul sokak kedileri: sahilde gezer, oturur, zıplar, bazen Deongi'nin başına çıkar (dokununca 야옹!) ----------
const CATS=(()=>{const NS='http://www.w3.org/2000/svg',KS=.42;
 // gövde: kedi.js'teki çizim (yürü · otur · uyu), üstünde Zz ve 야옹!
 const body=c=>`<g class="kic" transform="scale(${KS})">${KEDI.ciz(c)}</g>
  <g class="czz" opacity="0" font-family="Nunito,sans-serif" font-weight="900" fill="#fff" stroke="#3b4d6e" stroke-width="2.4" paint-order="stroke"><text x="20" y="-28" font-size="10">z</text><text x="27" y="-37" font-size="13">Z</text></g>
  <g class="cmeow" opacity="0"><rect x="-20" y="-70" width="42" height="18" rx="9" fill="#fffaf0" stroke="#0b4da2" stroke-width="1.4"/><text x="1" y="-57.2" text-anchor="middle" font-size="10.5" font-weight="900" fill="#b33a2e" font-family="Noto Sans KR,sans-serif">야옹!</text></g>
  <g class="cem" opacity="0"><path class="e-kalp" d="M0 6C-11 -2 -8 -11 -2.5 -9.5Q-.6 -9 0 -6.5Q.6 -9 2.5 -9.5C8 -11 11 -2 0 6Z" fill="#f0506a" stroke="#7a1e34" stroke-width="1.2"/><g class="e-ofke" fill="none" stroke="#d8202f" stroke-width="2.6" stroke-linecap="round"><path d="M-2 -9V-5Q-2 -2 -5 -2H-9M2 -9V-5Q2 -2 5 -2H9M-2 9V5Q-2 2 -5 2H-9M2 9V5Q2 2 5 2H9"/></g><path class="e-nota" d="M-3 5V-8L6 -10V3M-3 5a3 2.4 0 1 1 -1 -2M6 3a3 2.4 0 1 1 -1 -2" fill="#0b4da2" stroke="#0b4da2" stroke-width="1.8" stroke-linecap="round"/><g class="e-unlem"><path d="M0 -10V0" stroke="#e8862a" stroke-width="4" stroke-linecap="round"/><circle cy="6.5" r="2.3" fill="#e8862a"/></g></g>
  <g class="ctoz" opacity="0" fill="#fff" stroke="#6a5a6e" stroke-width="1.2"><circle cx="-16" cy="-6" r="6"/><circle cx="16" cy="-5" r="7"/><circle cx="-4" cy="-3" r="5"/><circle cx="8" cy="-14" r="4"/></g>`;
 let list=[],raf=0,last=0,host=null,ov=null,masc=null;
 // Deongi'nin başında kedinin gerçekten oturabileceği yer: yukarıdan aşağı, kedinin altı kadar geniş ve dolu ilk sıra (yaprak uçlarının boşluğuna oturmasın)
 let otur=null;
 function yerBul(){const sv=masc&&masc.querySelector('svg');if(!sv||!ov)return null;const key=sv.outerHTML.length+'|'+sv.style.transform+'|'+innerWidth;if(otur&&otur.key===key)return otur;
  const bb=sv.getBBox(),m=sv.getScreenCTM(),a=new DOMPoint(bb.x+bb.width/2,bb.y).matrixTransform(m),b=new DOMPoint(bb.x+bb.width/2,bb.y+bb.height*.72).matrixTransform(m),hw=11*(ov.getScreenCTM().a||1);
  const dolu=(x,y)=>document.elementsFromPoint(x,y).some(e=>e!==sv&&sv.contains(e));
  for(let y=Math.max(1,a.y);y<b.y;y+=2){if([-1,-.5,0,.5,1].every(q=>dolu(a.x+q*hw,y))&&[-.7,0,.7].every(q=>dolu(a.x+q*hw,y+5))){const p=new DOMPoint(a.x,y).matrixTransform(m.inverse());return otur={key,x:p.x,y:p.y}}}
  return null}
 function deoTop(){try{const sv=masc&&masc.querySelector('svg');if(!sv||!ov)return null;const o=otur&&sv.contains?otur:null,bb=o?null:sv.getBBox(),p=new DOMPoint(o?o.x:bb.x+bb.width/2,o?o.y:bb.y+bb.height*.04).matrixTransform(sv.getScreenCTM()).matrixTransform(ov.getScreenCTM().inverse());return{x:p.x,y:p.y+3}}catch(e){return null}}
 function jumpTo(k,x,y,dur,next,h){k.st='arc';k.a={x0:k.x,y0:k.y,x1:x,y1:y,t:0,d:dur||.7,h:h||Math.max(30,(k.y-y)*.35+30),next}}
 // Deongi kıpırdayınca: kedi irkilir, yana doğru kavisli bir sıçrayışla iner
 function knock(){const p=deoTop();for(const k of list)if(k.st==='top'||(k.st==='arc'&&k.a&&k.a.next==='top')){k.meow=1.3;k.dir=p?(k.x<p.x-2?-1:k.x>p.x+2?1:(Math.random()<.5?-1:1)):(Math.random()<.5?-1:1);
  k.st='startle';k.t=.12;k.sy=k.y}}
 function mount(el,n,mascot){host=el;masc=mascot||null;list=[];const sv=el&&el.querySelector('svg');if(!sv)return;
  if(ov)ov.remove();ov=document.createElementNS(NS,'svg');ov.setAttribute('class','catov');ov.setAttribute('preserveAspectRatio',sv.getAttribute('preserveAspectRatio')||'xMidYMax slice');ov.setAttribute('viewBox',sv.getAttribute('viewBox'));
  (masc&&masc.parentElement===el.parentElement?masc:el).after(ov);const vb=sv.viewBox.baseVal;hint=null;
  otur=null;oyun=null;oyunT=6+Math.random()*8;clearTimeout(spawnT);maxN=vb.width>620?5:4;const cnt=maxN-(Math.random()<.5?1:0);for(let i=0;i<cnt;i++)add(vb.x+vb.width*(.1+.8*(i+Math.random()*.7)/cnt),Math.random()<.45?'walk':'sit');if(list.length<maxN)schedule();
  if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
 const CAT_UST=340; // 머리가 이보다 높으면(그림 단위) 뛰어오르지 않고 옆에서 쉼
 let spawnT=0,maxN=2,hint=null;
 // kedi oyununu bilmeyenlere: kedinin üstünde "Bana dokun!" balonu (oyuna 3 kez girene kadar, 14 sn'de 7 sn görünür)
 function mkHint(){const g=document.createElementNS(NS,'g');g.setAttribute('class','chint');g.setAttribute('pointer-events','none');const ko=S.lang==='ko',t=ko?'나를 눌러 봐!':'Bana dokun!',w=ko?82:76;
  g.innerHTML=`<ellipse class="chr" cx="0" cy="2" rx="20" ry="5" fill="none" stroke="#fff" stroke-width="2.5"/><g class="chb"><g transform="translate(0 -7)"><rect x="${-w/2}" y="-24" width="${w}" height="22" rx="11" fill="#fffaf0" stroke="#d7263d" stroke-width="1.8"/><path d="M-5 -2.6L0 5L5 -2.6Z" fill="#fffaf0" stroke="#d7263d" stroke-width="1.8" stroke-linejoin="round"/><path d="M-6.2 -3.4H6.2" stroke="#fffaf0" stroke-width="2.6"/>
   <g transform="translate(${-w/2+12} -13)" fill="#d7263d"><ellipse cx="0" cy="1.8" rx="3.4" ry="2.8"/><circle cx="-3.4" cy="-1.9" r="1.3"/><circle cx="-1.2" cy="-3.5" r="1.3"/><circle cx="1.2" cy="-3.5" r="1.3"/><circle cx="3.4" cy="-1.9" r="1.3"/></g>
   <text x="0" y="-9" text-anchor="start" font-size="11" font-weight="900" fill="#7a1e14" font-family="Noto Sans KR,Nunito,sans-serif">${t}</text></g></g>`;ov.appendChild(g);
  try{const tx=g.querySelector('text'),tl=tx.getComputedTextLength()||w-30,W=tl+34,r=g.querySelector('rect');r.setAttribute('x',-W/2);r.setAttribute('width',W);tx.setAttribute('x',-W/2+24);g.querySelector('.chb g g').setAttribute('transform',`translate(${-W/2+13} -13)`)}catch(e){}
  return g}
 function hintTick(now,vb){const want=false&&(S.crIn||0)<3&&!$('home').hidden&&(typeof HTAB==='undefined'||HTAB==='home')&&!document.querySelector('.modal:not([hidden])');
  const k=want&&list.find(k=>k.st!=='top'&&k.st!=='arc'&&k.x>vb.x+30&&k.x<vb.x+vb.width-30);
  const c=(now/1000)%14,vis=k&&c<7?Math.min(1,c*3,(7-c)*3):0;
  if(!vis){if(hint)hint.setAttribute('opacity',0);return}
  if(!hint||!hint.isConnected)hint=mkHint();else if(ov.lastChild!==hint)ov.appendChild(hint);
  const bob=Math.sin(now/180)*2.2,pr=(now/900)%1;hint.setAttribute('opacity',vis.toFixed(2));hint.setAttribute('transform',`translate(${k.x.toFixed(1)} ${k.y.toFixed(1)})`);
  let sc=1;try{sc=1.05/(ov.getScreenCTM().a||1)}catch(e){}hint.querySelector('.chb').setAttribute('transform',`translate(0 ${(-38*k.s+bob*sc).toFixed(1)}) scale(${sc.toFixed(3)})`);
  const r=hint.querySelector('.chr');r.setAttribute('rx',(16+pr*16).toFixed(1));r.setAttribute('ry',(4+pr*4).toFixed(1));r.setAttribute('opacity',(1-pr).toFixed(2))}
 let renk=(Math.random()*5)|0;
 function add(x,st,dir){const yavru=Math.random()<.25&&!list.some(o=>o.yavru),e=document.createElementNS(NS,'g'),base=654+Math.random()*38;renk=(renk+1+((Math.random()*2)|0))%5;while(list.some(o=>o.renk===renk)&&list.length<5)renk=(renk+1)%5;e.innerHTML=body(renk);e.style.cursor='pointer';e.style.pointerEvents='auto';
  const k={e,renk,yavru,x,y:base,base,kat:base,dir:dir||(Math.random()<.5?-1:1),v:st==='walk'?20+Math.random()*14:0,st,t:st==='walk'?3+Math.random()*4:1+Math.random()*2,vy:0,ph:Math.random()*6,s:(yavru?.74:1.06+Math.random()*.16)*(.9+(base-654)/38*.16),meow:0,gz:1+Math.random()*4,poz:''};
  const q=c=>e.querySelector(c);k.n={yuru:q('.kyuru'),otur:q('.kotur'),uyu:q('.kuyu'),bac:[0,1,2,3].map(i=>q('.b'+i)),kuy:q('.kkuy'),kuy2:q('.kkuy2'),bas:[...e.querySelectorAll('.kbas')],goz:[...e.querySelectorAll('.kgoz')],nef:q('.knef'),zz:q('.czz'),mi:q('.cmeow'),soz:q('.cmeow text'),yuvar:q('.kyuvar'),kambur:q('.kkambur'),pt:[0,1,2,3].map(i=>q('.p'+i)),kuy3:q('.kkuy3'),em:q('.cem'),toz:q('.ctoz')};
  const son=[...ov.children].find(c=>c.__b>base);e.__b=base;son?ov.insertBefore(e,son):ov.appendChild(e);
  e.addEventListener('pointerdown',ev=>{ev.stopPropagation();if(k.st==='oyun'){de(k,'야옹!');return}if(k.st==='top'){de(k,'야옹!');knock();return}const z=Math.random();if((k.st==='sit'||k.st==='walk')&&z<.5){z<.2?yap(k,'yuvar',3.4,'g','히히','nota'):z<.36?yap(k,'otur',2.2,'g','헤헤','kalp'):yap(k,'kambur',1.9,'k','하악!','ofke');return}de(k,'야옹!');if(k.st!=='jump'&&k.st!=='arc'){k.st='jump';k.vy=-260;k.v=k.dir*40;k.base=k.kat}});list.push(k);return k}
 // ekrandan çıkan kedi gider; bir süre sonra yeni renkte bir kedi kenardan gelir (1–2 kedi)
 function schedule(){clearTimeout(spawnT);spawnT=setTimeout(()=>{if(!ov||!host||!document.body.contains(host))return;const sv=host.querySelector('svg');if(!sv)return;const vb=sv.viewBox.baseVal;
  if(list.length<maxN){const side=Math.random()<.5?-1:1;add(side<0?vb.x-35:vb.x+vb.width+35,'walk',-side)}
  if(list.length<maxN)schedule()},3000+Math.random()*7000)}
 // ---- 감정과 놀이 ----
 // de: 말풍선 · em: 머리 위 그림(kalp 하트, ofke 화남, nota 노래, unlem 깜짝) · yap: 혼자 하는 동작(뒹굴기, 웃기, 위협)
 function de(k,t,s){if(k.sozY!==t){k.sozY=t;k.n.soz.textContent=t}k.meow=s||1.4}
 function em(k,t,s){k.emA=t;k.emT=s||1.6;for(const c of k.n.em.children)c.style.display=c.getAttribute('class')==='e-'+t?'':'none'}
 function yuz(k,y){if(k.yz!==y){k.yz=y;k.e.setAttribute('class',y?'if'+y:'')}}
 function yap(k,pz,t,y,soz,e){k.st='yap';k.pz=pz;k.t=k.t0=t;k.v=0;yuz(k,y);if(soz)de(k,soz,Math.min(1.6,t));if(e)em(k,e,Math.min(2,t))}
 let ustT=Date.now()+4e4+Math.random()*3e4,oyun=null,oyunT=8+Math.random()*8; // 덩이 머리에는 1분 반~3분에 한 번만
 const OYUN={ // 짧은 장면들의 차례: [초, 시작할 때, 움직이는 동안]
  kovala:[[1.1,o=>{for(const k of[o.a,o.b]){k.pz='yuru';yuz(k,'g')}em(o.a,'nota');de(o.a,'놀자!')}],
   [3.6,o=>{o.y=o.a.x<o.b.x?-1:1;if((o.y<0?o.a.x-o.x0:o.x1-o.a.x)<140)o.y*=-1;yuz(o.a,'g');yuz(o.b,'g');em(o.b,'unlem',.8)},(o,dt,u)=>{const v=92*Math.min(1,u*6)*Math.min(1,(1-u)*5);if(o.a.x<o.x0+22&&o.y<0||o.a.x>o.x1-22&&o.y>0)o.y*=-1;o.a.dir=o.y;o.a.x+=o.y*v*dt;const h=o.a.x-o.y*46;o.b.dir=h>o.b.x?1:-1;o.b.x+=Math.max(-104*dt,Math.min(104*dt,h-o.b.x));o.a.kos=o.b.kos=v>12}],
   [2,o=>{o.a.kos=o.b.kos=false;yuzyuze(o);o.a.pz=o.b.pz='otur';em(o.a,'kalp');em(o.b,'kalp');de(o.b,'히히')}]],
  gures:[[1,o=>{for(const k of[o.a,o.b])k.pz='yuru';em(o.a,'unlem',.8)}],
   [3,o=>{o.a.pz='yuvar';o.b.pz='yuru';yuz(o.a,'g');yuz(o.b,'g');o.toz=o.a;de(o.a,'히히')},(o,dt)=>{o.b.vur=true;o.b.hop=Math.abs(Math.sin(o.t*7))*5}],
   [2.6,o=>{o.b.vur=false;o.b.hop=0;o.b.pz='yuvar';o.a.pz='yuru';o.toz=o.b;de(o.b,'하하')},(o,dt)=>{o.a.vur=true;o.a.hop=Math.abs(Math.sin(o.t*7))*5}],
   [1.9,o=>{o.a.vur=false;o.a.hop=0;o.toz=null;o.a.pz=o.b.pz='otur';em(o.a,'kalp');em(o.b,'kalp')}]],
  kavga:[[1.2,o=>{for(const k of[o.a,o.b]){k.pz='yuru';yuz(k,'k')}em(o.a,'ofke',1.2)}],
   [2.6,o=>{o.a.pz=o.b.pz='kambur';de(o.a,'하악!');em(o.b,'ofke',2.4)},(o,dt)=>{if(o.t>1.2&&!o.d){o.d=1;de(o.b,'으르렁!')}o.a.tit=o.b.tit=1}],
   [1.7,o=>{o.a.tit=o.b.tit=0;o.b.pz='yuru';yuz(o.b,'');em(o.b,'unlem',1);o.y=o.b.x>o.a.x?1:-1;if((o.y<0?o.b.x-o.x0:o.x1-o.b.x)<90)o.y*=-1;o.b.dir=o.y;o.b.kos=true},(o,dt)=>{o.b.x=Math.max(o.x0+16,Math.min(o.x1-16,o.b.x+o.y*125*dt))}],
   [2,o=>{o.b.kos=false;o.b.pz='otur';o.a.pz='otur';yuz(o.a,'g');de(o.a,'흥!')}]]};
 function yuzyuze(o){o.a.dir=o.b.x>o.a.x?1:-1;o.b.dir=-o.a.dir}
 function oyunAc(a,b,tip){for(const k of[a,b]){k.st='oyun';k.pz='yuru';k.goal=null;k.v=0;yuz(k,'')}a.base=a.kat=b.base=b.kat=676;for(const k of[b,a]){k.e.__b=676;const o=[...ov.children].find(c=>c!==k.e&&c.__b>676);o?ov.insertBefore(k.e,o):ov.appendChild(k.e)}oyun={a,b,tip,f:-1,t:0}}
 function oyunBit(){if(!oyun)return;for(const k of[oyun.a,oyun.b]){k.kos=k.vur=false;k.hop=k.tit=0;yuz(k,'');if(k.st==='oyun'){k.st='sit';k.t=1+Math.random()*2}}oyun=null;oyunT=14+Math.random()*16}
 function oyunTik(dt,vb){
  if(!oyun){oyunT-=dt;if(oyunT>0||document.querySelector('.modal:not([hidden])'))return;const u=list.filter(k=>(k.st==='sit'||k.st==='walk')&&k.goal==null&&k.x>vb.x+20&&k.x<vb.x+vb.width-20);let e=null;for(const a of u)for(const b of u)if(a!==b&&(!e||Math.abs(a.x-b.x)<e[2]))e=[a,b,Math.abs(a.x-b.x)];if(e&&e[2]<230){const r=Math.random();oyunAc(e[0],e[1],r<.4?'gures':r<.76?'kovala':'kavga')}else oyunT=5;return}
  const o=oyun,{a,b}=o;if(!list.includes(a)||!list.includes(b)){oyunBit();return}o.x0=vb.x+14;o.x1=vb.x+vb.width-14;o.t+=dt;
  if(o.f<0){const or=Math.max(o.x0+50,Math.min(o.x1-50,(a.x+b.x)/2)),sg=a.x<b.x?-1:1,g=(a.s+b.s)*(o.tip==='kavga'?25:19);let ok=true;[[a,or+sg*g/2],[b,or-sg*g/2]].forEach(([k,h])=>{const d=h-k.x;if(Math.abs(d)>2){ok=false;k.dir=d>0?1:-1;k.x+=Math.sign(d)*Math.min(Math.abs(d),52*dt);k.kos=true}else k.kos=false});if(ok||o.t>5){a.kos=b.kos=false;yuzyuze(o);o.f=0;o.t=0;OYUN[o.tip][0][1](o)}return}
  const F=OYUN[o.tip][o.f];if(F[2])F[2](o,dt,o.t/F[0]);if(o.t>=F[0]){o.f++;o.t=0;const n=OYUN[o.tip][o.f];if(n)n[1](o);else oyunBit()}}
 function pick(k){const r=Math.random(),busy=list.some(o=>o!==k&&(o.st==='top'||(o.st==='arc'&&o.a.next==='top')));
  if(r<.3&&!busy&&masc&&Date.now()>ustT&&!document.querySelector('.modal:not([hidden])')){
   const yer=yerBul(),tp=yer&&deoTop(),vb=ov.viewBox.baseVal;if(S.level<10&&tp&&688-tp.y<=CAT_UST&&tp.y-vb.y>130){const p=tp;{ustT=Date.now()+9e4+Math.random()*9e4;k.dir=p.x>k.x?1:-1;jumpTo(k,p.x,p.y,.8,'top');return}}
   else{const p=deoTop();if(p){ustT=Date.now()+9e4+Math.random()*9e4;const side=k.x<p.x?-1:1;k.st='walk';k.v=24;k.dir=-side;k.goal=p.x+side*(48+Math.random()*12);k.t=99;return}}}
  if(r<.2&&list.filter(o=>o.st==='nap').length<1){k.st='nap';k.v=0;k.t=7+Math.random()*8;return}
  if(r<.27){yap(k,'yuvar',3+Math.random()*2,'g',Math.random()<.5?'히히':'',Math.random()<.5?'nota':'');return}if(r<.33){yap(k,'otur',2.4,'g','헤헤','kalp');return}
  if(r<.66){k.st='walk';k.v=(18+Math.random()*16)*(k.yavru?1.35:1);if(Math.random()<.4)k.dir*=-1;k.t=2+Math.random()*(Math.random()<.3?12:4)}
  else if(r<.88){k.st='sit';k.v=0;k.t=2.5+Math.random()*5}else{k.st='jump';k.vy=-200-Math.random()*90;k.v=k.dir*(20+Math.random()*25);k.base=k.kat}}
 function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;raf=0;
  if(!host||!document.body.contains(host))return;if(document.hidden||host.offsetParent===null){raf=requestAnimationFrame(loop);return}
  const sv=host.querySelector('svg');if(!sv)return;const vbA=sv.getAttribute('viewBox');if(ov.getAttribute('viewBox')!==vbA)ov.setAttribute('viewBox',vbA);const vb=sv.viewBox.baseVal;
  try{oyunTik(dt,vb)}catch(e){oyunBit()}
  for(const k of list){k.t-=dt;k.ph+=dt*(k.st==='walk'?11:k.kos?17:k.vur?9:2);
   if(k.st==='yap'){if(k.t<=0||(masc&&masc.className.includes('m-')&&k.pz!=='otur')){yuz(k,'');k.st='sit';k.t=.8+Math.random()}}else
   if(k.st==='walk'&&k.goal!=null){k.dir=k.goal>k.x?1:-1;k.x+=k.dir*k.v*dt;if(Math.abs(k.goal-k.x)<2){k.goal=null;k.st='nap';k.t=6+Math.random()*6;k.dir=-k.dir}}
   else if(k.st==='walk'){k.x+=k.dir*k.v*dt;const out=k.x<vb.x-40||k.x>vb.x+vb.width+40,edge=k.x<vb.x+10||k.x>vb.x+vb.width-10;if(out){k.gone=true}else if(k.t<=0&&!edge)pick(k)}
   else if(k.st==='sit'){if(k.t<=0)pick(k)}
   else if(k.st==='nap'){if(k.t<=0||(masc&&masc.className.includes('m-'))){k.st='sit';k.t=.5;k.meow=masc&&masc.className.includes('m-')?1.2:0}}
   else if(k.st==='jump'){k.vy+=620*dt;k.y+=k.vy*dt;k.x+=k.v*dt;if(k.vy>0&&k.y>=k.base){k.y=k.base;k.st='sit';k.t=.6+Math.random()*1.5}}
   else if(k.st==='arc'){const a=k.a;a.t+=dt/a.d;const u=Math.min(1,a.t),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    if(a.next==='top'){const p=deoTop();if(p){a.x1=p.x;a.y1=p.y}}
    k.x=a.x0+(a.x1-a.x0)*e;k.y=a.y0+(a.y1-a.y0)*e-Math.sin(Math.PI*u)*a.h;
    if(u>=1){if(a.next==='top'){k.st='top';k.t=4+Math.random()*5}else if(a.next==='land'){k.st='land';k.base=a.y1;k.y=a.y1;k.t=.18}else{k.st='sit';k.base=a.y1;k.y=a.y1;k.t=.8+Math.random()*1.5}}}
   else if(k.st==='startle'){k.y=k.sy-Math.sin((1-k.t/.12)*Math.PI)*6;if(k.t<=0){k.y=k.sy;jumpTo(k,k.x+k.dir*(110+Math.random()*50),k.kat,.8,'land',38)}}
   else if(k.st==='land'){k.sq=Math.max(0,k.t);if(k.t<=0){k.st='sit';k.t=.6+Math.random()*1.2;k.sq=0}}
   else if(k.st==='top'){const p=deoTop();if(!p||masc.className.includes('m-')){knock()}else{k.x=p.x;k.y=p.y}if(k.t<=0){k.dir=Math.random()<.5?-1:1;jumpTo(k,k.x+k.dir*(80+Math.random()*60),k.kat,.75,'sit')}}
   if(k.st==='sit')k.x=Math.max(vb.x+20,Math.min(vb.x+vb.width-20,k.x));
   if((k.st==='walk'||k.st==='sit'||k.st==='yap'||k.st==='oyun')&&k.y!==k.base)k.y+=(k.base-k.y)*Math.min(1,dt*8);
   const N=k.n,yu=k.st==='walk'||(k.st==='oyun'&&k.kos&&k.pz==='yuru'),air=k.st==='jump'||k.st==='arc'||k.st==='startle',poz=k.st==='yap'||k.st==='oyun'?k.pz:k.st==='nap'?'uyu':k.st==='sit'||k.st==='top'?'otur':'yuru';
   if(poz!==k.poz){k.poz=poz;for(const p of['yuru','otur','uyu','yuvar','kambur'])N[p].style.display=p===poz?'':'none'}
   const tilt=k.st==='arc'&&k.a&&k.a.next!=='top'?(-22+44*Math.min(1,k.a.t)):k.st==='arc'?(-20+26*Math.min(1,k.a.t)):0,sqy=k.st==='land'?1-.2*(k.t/.18):1,hop=(yu?Math.abs(Math.sin(k.ph))*(k.kos?4:1.1):0)+(k.hop||0)+(k.yz==='g'&&poz==='otur'?Math.abs(Math.sin(k.ph*5))*2:0),sal=poz==='yuvar'?Math.sin(k.ph*2.2)*13:k.tit||poz==='kambur'?Math.sin(k.ph*40)*.9:0;
   k.e.setAttribute('transform',`translate(${k.x.toFixed(1)} ${(k.y-hop).toFixed(1)}) rotate(${(tilt*k.dir+sal).toFixed(1)}) scale(${(k.dir*k.s*(2-sqy)).toFixed(3)} ${(k.s*sqy).toFixed(3)})`);
   if(poz==='yuru'){const w=Math.sin(k.ph);[-1,1,1,-1].forEach((q,i)=>N.bac[i].setAttribute('transform',`rotate(${(yu?q*w*(k.kos?33:21):k.vur&&(i===3||i===1)?-50+Math.sin(k.ph*3+i)*34:air?(i%2?-34:36):0).toFixed(1)} 0 -8)`));N.kuy.setAttribute('transform',`rotate(${(Math.sin(k.ph*.5)*9+(air?-26:0)).toFixed(1)} -46 -66)`)}
   else if(poz==='otur')N.kuy2.setAttribute('transform',`rotate(${(Math.sin(k.ph*.8)*7).toFixed(1)} -26 -7)`);
   else if(poz==='yuvar'){N.pt.forEach((x,i)=>x.setAttribute('transform',`rotate(${(Math.sin(k.ph*4+i*1.7)*24).toFixed(1)})`));N.kuy3.setAttribute('transform',`rotate(${(Math.sin(k.ph*3)*12).toFixed(1)} -42 -10)`)}
   else if(poz==='uyu')N.nef.setAttribute('transform',`scale(1 ${(1+Math.sin(k.ph*.9)*.025).toFixed(3)})`);
   if(poz!=='uyu'){const b=yu?Math.sin(k.ph*2)*2:Math.sin(k.ph*.45)*5;N.bas.forEach(x=>x.setAttribute('transform',`rotate(${b.toFixed(1)})`));k.gz-=dt;const kap=k.gz<.13;if(kap!==k.kap){k.kap=kap;N.goz.forEach(x=>x.setAttribute('transform',kap?'scale(1 .12)':''))}if(k.gz<=0)k.gz=2+Math.random()*4}
   N.zz.setAttribute('opacity',poz==='uyu'?(.55+.45*Math.sin(k.ph*1.5)).toFixed(2):0);N.zz.setAttribute('transform',k.dir<0?'scale(-1 1) translate(-54 0)':'');
   {const mir=k.dir<0?'scale(-1 1) ':'';if(k.emT>0){k.emT-=dt;const q=Math.min(1,k.emT*3);N.em.setAttribute('opacity',q.toFixed(2));N.em.setAttribute('transform',`${mir}translate(${(k.dir<0?-1:1)*(poz==='otur'?20:30)} ${(-62-Math.sin(k.ph*3)*2-(1-Math.min(1,k.emT))*6).toFixed(1)}) scale(${(1+Math.sin(k.ph*6)*.08).toFixed(2)})`)}else if(k.emA){k.emA='';N.em.setAttribute('opacity',0)}
    const tz=oyun&&oyun.toz===k;if(tz||k.tzA){k.tzA=tz;N.toz.setAttribute('opacity',tz?(.55+.35*Math.sin(k.ph*9)).toFixed(2):0);if(tz)N.toz.setAttribute('transform',`scale(${(1+.25*Math.sin(k.ph*7)).toFixed(2)})`)}}
   if(k.meow>0)k.meow-=dt;N.mi.setAttribute('opacity',Math.max(0,Math.min(1,k.meow*2)).toFixed(2));N.mi.setAttribute('transform',k.dir<0?'scale(-1 1) translate(-2 0)':'')}
  try{hintTick(now,vb)}catch(e){}
  if(list.some(k=>k.gone)){list=list.filter(k=>{if(k.gone){k.e.remove();return false}return true});schedule()}
  raf=requestAnimationFrame(loop)}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&host&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}});
 function cikar(){const k=list.find(k=>k.st==='sit'||k.st==='walk'),p=yerBul()&&deoTop();if(k&&p){k.dir=p.x>k.x?1:-1;jumpTo(k,p.x,p.y,.8,'top')}}
 function oyna(t){oyunBit();const u=list.slice(0,2);for(const k of u){k.st='sit';k.y=k.base=k.kat}if(u[1])oyunAc(u[0],u[1],t)}
 return{mount,knock,cikar,oyna,yap:(i,...a)=>yap(list[i],...a)}})();
// ---------- ilk ekranın manzarası (manzara.js): her gün başka bir yer ya da kullanıcının seçtiği yer; gündüz · gün batımı · gece İstanbul saatine göre ----------
let sceneMode=DSC.istMode(),sceneId='';
function mnzId(){const L=MANZARA.L;return S.mnz&&L.some(x=>x.id===S.mnz)?S.mnz:L[((dayNo()%L.length)+L.length)%L.length].id}
function sceneSVG(){return MANZARA.ciz(mnzId(),sceneMode)}
// 필름 같은 고운 알갱이: 작은 무늬를 한 번만 만들어 겹침
try{const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d'),d=k.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const r=Math.random();d.data[i]=d.data[i+1]=d.data[i+2]=r<.5?0:255;d.data[i+3]=Math.abs(r-.5)*22}k.putImageData(d,0,0);document.documentElement.style.setProperty('--gren',`url(${c.toDataURL()})`)}catch(e){}
function sahneKur(){sceneMode=DSC.istMode();sceneId=mnzId();$('scene').innerHTML=sceneSVG();DSC.istFit($('scene'));CATS.mount($('scene'),2,$('mascot'));HAVA.getir(sceneId);MANZARA.gunes($('scene'),sahneKur.id!==sceneId);if(sahneKur.id!==undefined&&(sahneKur.id==='car')!==(sceneId==='car'))petFit();sahneKur.id=sceneId}
sahneKur();
setInterval(()=>{if(DSC.istMode()!==sceneMode||mnzId()!==sceneId)sahneKur();else MANZARA.gunes($('scene'))},60000);
function mnzAc(){{const h=$('mnzHv'),y=HAVA.yazi(S.lang==='ko');h.hidden=!y;if(y){h.textContent=y;const k=document.createElement('small');k.textContent=S.lang==='ko'?'날씨 자료: MET Norway (CC BY 4.0)':'Hava verisi: MET Norway (CC BY 4.0)';h.append(k)}}
 const m=$('mMnz'),sec=S.mnz||'oto',md=DSC.istMode();
 $('mnzH').textContent=L2('Manzara seç','풍경 고르기');$('mnzX').textContent=L2('Kapat','닫기');$('mnzL').innerHTML=[{id:'oto',tr:'Her gün değişsin',ko:'날마다 바뀌기'}].concat(MANZARA.L).map(x=>`<button type="button" class="mnzb${x.id===sec?' on':''}" data-mnz="${x.id}" aria-pressed="${x.id===sec}"><span class="mnzr">${x.id==='oto'?`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 25a14 14 0 0 1 25-8.5M38 23a14 14 0 0 1-25 8.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M36 8v10H26M12 40V30h10" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`:MANZARA.ciz(x.id,md).replace('viewBox="0 0 1000 700"','viewBox="280 270 440 360"').replace(/id="([\w-]+)"/g,'id="z$1"').replace(/url\(#([\w-]+)\)/g,'url(#z$1)').replace(/href="#/g,'href="#z')}</span><b>${L2(x.tr,x.ko)}</b></button>`).join('');m.hidden=false}
$('bMnz').addEventListener('click',()=>{$('bSetX').click();setTab('home');mnzAc()});
$('mMnz').addEventListener('click',e=>{const b=e.target.closest('[data-mnz]');if(b){if(b.dataset.mnz==='oto')delete S.mnz;else S.mnz=b.dataset.mnz;save();sahneKur();try{renderSeason&&renderSeason()}catch(x){}}if(b||e.target===e.currentTarget||e.target.closest('#mnzX')){$('mMnz').hidden=true;$('mnzL').innerHTML=''}});

// ---------- ana sayfa ----------
const curLevel=()=>lvById(S.lv);
function pool(){const L=curLevel();return S.unit==='all'?L.words:(L.units.find(u=>u.key===S.unit)||{words:L.words}).words}
// ---------- alt sekmeler (Ana sayfa · Kelime · Yazma · Dil bilgisi · Daha fazla) ----------
let HTAB='home';
const HSUB={words:'learn',write:'learn',uni:'more'},SPEC=['SOKDAM','GWAN','SAJA','ONO','HANJA'],LGRP=id=>id==='HANJA'?'hanja':SPEC.includes(id)?'spec':'words';// 배우기 안쪽 화면, 특별 낱말
// ---------- TOPIK sekmesi (topik.js) ----------
let TK_DN=(()=>{try{const m=location.search.match(/[?&]topik=([01])/);if(m)localStorage.setItem('dgTopikTest',m[1]);return localStorage.getItem('dgTopikTest')==='1'}catch(e){return false}})();const TK_OK=()=>TK_DN||!!(window.SITE_CONFIG&&SITE_CONFIG.topikLive);// TK_DN: 이 기기만 시험 모드 (?topik=1 또는 '준비 중'을 7번 누름)
let tkL=null,TKA='';function tkYuk(){return tkL||(tkL=new Promise((ok,no)=>{const kur=()=>{TOPIK.kur({duz:(window.SITE_CONFIG&&SITE_CONFIG.topikUrl)||'',S:()=>S,save,gain,ko:()=>S.lang==='ko',acik:()=>TK_OK(),sacik:()=>TK_DN||!!(window.SITE_CONFIG&&SITE_CONFIG.seviyeLive),surum:BUILD,dene:()=>{TK_DN=!TK_DN;try{localStorage.setItem('dgTopikTest',TK_DN?'1':'0')}catch(e){}},show,calisti:()=>studied(1),
 sfx:k=>{try{BGM.sfx(k)}catch(e){}},sus:()=>{try{AZ.stop();speechSynthesis.cancel()}catch(e){}},ac:u=>webAc(u,'topik'),gram:GR_ACIK?grBagla:null,ev:()=>{HTAB='topik';show('home');renderHome()},say:(p,t)=>gcEv('tr/'+p,t),bitti:()=>{played=true;try{gcEv('tr/topik/1')}catch(e){}}});ok()};
 if(window.TOPIK)return kur();const x=document.createElement('script');x.src='topik.js?v='+BUILD;x.onload=kur;x.onerror=()=>{tkL=null;no()};document.head.appendChild(x)}))}
// 한국 유학은 일단 모두 숨김(원주 님, 2027-01-02). config.js 의 uniLive 를 true 로 하면 메뉴, 말풍선, 종이비행기, 공부 마친 뒤 물음, 새 소식에 한꺼번에 다시 나옴
const UNI_AC=!!(window.SITE_CONFIG&&SITE_CONFIG.uniLive);
// 한국 유학 지도(uni.js, 메뉴 안): 처음 누를 때만 받음. 자세한 조건은 홈페이지에서
let unL=null;function unYuk(){return unL||(unL=new Promise((ok,no)=>{const x=document.createElement('script');x.src='uni.js?v='+BUILD;x.onload=()=>{UNI.kur({ko:()=>S.lang==='ko',sfx:k=>{try{BGM.sfx(k)}catch(e){}},ac:u=>webAc(u,'harita'),v:BUILD,deongi:logoSVG});ok()};x.onerror=()=>{unL=null;no()};document.head.appendChild(x)}))}
function setTab(t){if(t==='uni'&&!UNI_AC)t='home';if(t==='gram'){TKA='gram';t='topik'}/* 문법은 TOPIK 탭 안에만 */$('home').classList.toggle('tam',t==='home');if(t==='home'&&wBekle&&Date.now()-wBekle<6e5){wBekle=0;setTimeout(waterCheer,350)}HTAB=t;document.querySelectorAll('#home .hpanel').forEach(p=>p.hidden=p.dataset.hp!==t);
 {const c=$('cheer');if(c){if(t!=='home')c.classList.remove('show');else requestAnimationFrame(()=>{if(c.classList.contains('show'))c.style.bottom=cheerB()+'px';try{renderHmBtn();renderScrollBtn()}catch(e){}})}}
 const sub=HSUB[t];$('home').classList.toggle('sub',!!sub);$('tabBack').hidden=!sub;
 document.querySelectorAll('#tabBar [data-tab]').forEach((b,i)=>{const on=b.dataset.tab===(sub||t);b.classList.toggle('on',on);if(on){b.setAttribute('aria-current','page');$('tabBar').style.setProperty('--ti',i)}else b.removeAttribute('aria-current')});renderTab(t)}
$('tabBar').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;$('tabBar').querySelectorAll('.go').forEach(x=>x.classList.remove('go'));void b.offsetWidth;b.classList.add('go')});
const ustTab=()=>HTAB==='uni'&&uniEv?'home':HSUB[HTAB]||'home';// 덩이 말풍선에서 왔으면 로비로
$('tabBack').onclick=()=>{if(!kGeri())setTab(ustTab())};
// ── 단어: 주제 고르기 (급수 단추 → 주제 칸 → 주제 화면). 원주 님 요청: 주제가 잘 보이게. "동사 1~6"처럼 나뉜 단원은 한 칸으로 묶음
let KN=null;// 열어 둔 주제 이름('*' = 전체 섞기, null = 주제 칸)
const KNI=[[/^\*$/,'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>'],
[/인사/,'<path d="M4 5h16v11H11l-4.500 4v-4H4zM8.500 9.500h7M8.500 12.500h4"/>'],
[/가족/,'<circle cx="8" cy="8" r="3"/><circle cx="16.500" cy="9.500" r="2.300"/><path d="M2.500 19c0-3.500 2.300-5.500 5.500-5.500s5.500 2 5.500 5.500M15 14.200c3.300-.6 6 1.200 6 4.800"/>'],
[/직장|사람과 직업/,'<rect x="3.500" y="7.500" width="17" height="12" rx="2.500"/><path d="M8.500 7.500V5.500a1.500 1.500 0 0 1 1.500-1.500h4a1.500 1.500 0 0 1 1.500 1.500v2M3.500 12.500h17M12 11.500v2.500"/>'],
[/성격|사람/,'<path d="M12 20C6.500 16.200 3.500 13 3.500 9.300 3.500 6.800 5.400 5 7.700 5c1.800 0 3.400 1 4.300 2.600C12.900 6 14.500 5 16.300 5c2.300 0 4.200 1.800 4.200 4.300 0 3.700-3 6.900-8.500 10.700z"/>'],
[/학교|교육/,'<path d="M12 6.500C10 5 7 4.500 3.500 4.800v13.500c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500V20"/>'],
[/숫자/,'<path d="M9 4L7 20M17 4l-2 16M4 9h16M3.500 15h16"/>'],
[/시간/,'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.300l3.500 2"/>'],
[/날씨/,'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M5.300 18.700l1.800-1.800M16.900 7.100l1.800-1.800"/>'],
[/교통/,'<rect x="4.500" y="4" width="15" height="13" rx="3"/><path d="M4.500 11h15M8 17v2.500M16 17v2.500M8 14h.01M16 14h.01"/>'],
[/장소/,'<path d="M5 20.500V5.500L13 3v17.500M13 9h6v11.500M3 20.500h18M8 8.500h2M8 12h2M8 15.500h2M16 12.500h.01M16 16h.01"/>'],
[/여행/,'<path d="M21 3L3 10.500l6.500 3L13 21zM9.500 13.500L21 3"/>'],
[/음식/,'<path d="M3.500 11h17a8.500 8.500 0 0 1-17 0zM8.500 7.500c-1-1.500 1-2 0-4M12.500 7.500c-1-1.500 1-2 0-4"/>'],
[/쇼핑/,'<path d="M5 8h14l1 12.500H4zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>'],
[/옷/,'<path d="M8.500 3.500L3 7l2 4.500 2-1v10h10v-10l2 1L21 7l-5.500-3.500a3.500 3.500 0 0 1-7 0z"/>'],
[/건강/,'<path d="M3 12h4l2.500-6 4 12 2.500-6h5"/>'],
[/취미/,'<path d="M12 3.500l2.600 5.300 5.900.9-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.300-4.100 5.900-.9z"/>'],
[/문화/,'<path d="M9 18V5.500l10-2V16"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'],
[/감정/,'<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14.500c1.800 2.300 5.200 2.300 7 0M9 9.500h.01M15 9.500h.01"/>'],
[/높임말/,'<circle cx="9" cy="6.500" r="2.500"/><path d="M9 9.500c4 .5 6.500 2.500 7.500 5.500M9 9.500c-2 2.500-2.500 6-2.500 11M6.500 20.500h5M12 12.500l-1.500 4"/>'],
[/색깔/,'<path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800h2a3 3 0 0 0 3-3c0-5-3.800-9-8.500-9zM8 10h.01M12 7.500h.01M16 10h.01M7.500 14h.01"/>'],
[/동물/,'<path d="M12 12.500c-2.500 0-5 2.700-5 5 0 1.500 1 2.500 2.500 2.500 1 0 1.500-.5 2.500-.5s1.500.5 2.500.5c1.500 0 2.500-1 2.500-2.500 0-2.300-2.500-5-5-5z"/><circle cx="8.500" cy="7" r="1.700"/><circle cx="15.500" cy="7" r="1.700"/><circle cx="4.800" cy="11.500" r="1.500"/><circle cx="19.200" cy="11.500" r="1.500"/>'],
[/가정/,'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>'],
[/경제/,'<path d="M4 20h16M6 16.500v-4M11 16.500V8M16 16.500v-6M5 7.500l5-3.500 5 3 4.500-3.500"/>'],
[/정치/,'<path d="M12 4v16M7.500 20h9M5 7h14M5 7l-2.500 6.500h5zM19 7l-2.500 6.500h5z"/>'],
[/언론/,'<path d="M4 5h13v15H6a2 2 0 0 1-2-2zM17 9h3.500v9a2 2 0 0 1-2 2M7.500 9h6M7.500 12.500h6M7.500 16h4"/>'],
[/과학/,'<path d="M9.500 3.500h5M10.500 3.500v6L5 18.500a1.500 1.500 0 0 0 1.300 2h11.400a1.500 1.500 0 0 0 1.300-2l-5.500-9v-6M7.500 15h9"/>'],
[/생각/,'<path d="M9 17.500c0-2-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5.500-3 7.500zM9.500 20.500h5"/>'],
[/역사/,'<path d="M3 9.500C6 9 9 7.500 12 4.500c3 3 6 4.500 9 5M5.500 10v9M18.500 10v9M10 10.500V19M14 10.500V19M3.500 20h17M5 10h14"/>'],
[/의사소통/,'<path d="M3.500 4.500h11v8H8l-3 2.700v-2.700H3.500zM17 8.500h3.500v8H19v2.700l-3-2.700H10.500v-1.500"/>'],
[/관용/,'<path d="M5 17c-1-6 1.500-9.500 5-10.500M13.500 17c-1-6 1.500-9.500 5-10.500M5 13h4.500v5H5zM13.500 13H18v5h-4.500z"/>'],
[/동사/,'<circle cx="14.500" cy="4.500" r="2"/><path d="M6 10l4-2.500 3.500 2-2.500 5 3.500 2.500-1 4.500M11 14.500L9 18l-4.500.5M13.500 9.500l2 2.500h3.500"/>'],
[/형용사/,'<path d="M12 3.500c.7 4.500 2.500 6.800 8 8.500-5.500 1.700-7.300 4-8 8.500-.7-4.500-2.500-6.800-8-8.500 5.500-1.700 7.300-4 8-8.500z"/>'],
[/부사/,'<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>'],
[/./,'<path d="M6 4h12v16l-6-4-6 4z"/>']];
const kSvg=x=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${(KNI.find(i=>i[0].test(x))||KNI[KNI.length-1])[1]}</svg>`;
function kPar(key){let k=key,n=0,m=k.match(/^(.+) · (\d+)$/);if(m){k=m[1];n=+m[2]}m=k.match(/^(.+?)(?: (\d+))?(?: \((.+)\))?$/);const tr=m[3]||m[1];return{b:/^\d+$/.test(k)?key:m[1],n:n||+m[2]||0,ko:/^\d+$/.test(k)?k+'단원':m[1],tr:/^\d+$/.test(k)?'Bölüm '+k:(tr[0]==='i'?'İ':tr[0].toUpperCase())+tr.slice(1)}}
function kList(){const G=[];curLevel().units.forEach(u=>{const p=kPar(u.key);let g=G.find(x=>x.b===p.b);if(!g)G.push(g={b:p.b,ko:p.ko,tr:p.tr,u:[]});g.u.push(u)});return G}
const kOk=ws=>ws.filter(w=>status(w)==='ok').length;
function renderKonu(){const el=$('konu'),on=LGRP(S.lv)==='words',pn=el.closest('.hpanel');pn.classList.toggle('kn',on);el.hidden=!on;if(!on){KN=null;return}
 const ko=S.lang==='ko',G=kList(),due=dueIds().length,nm=g=>ko?g.ko:g.tr;let g=KN&&KN!=='*'?G.find(x=>x.b===KN):null;if(KN&&KN!=='*'&&!g)KN=null;$('trialNote').classList.toggle('kgiz',!!KN);
 if(!KN){el.innerHTML=`<div class="knl" role="group" aria-label="${L2('Seviye','급수')}">${LEVELS.filter(L=>LGRP(L.id)==='words').map(L=>`<button type="button" data-kl="${esc(L.id)}" aria-pressed="${L.id===S.lv}">${esc({TOPIK1:'TOPIK Ⅰ',TOPIK2:'TOPIK Ⅱ'}[L.id]||L.name)}</button>`).join('')}</div>
  <div class="knh"><h3>${L2('Hangi konuyu çalışalım?','어떤 주제를 공부할까요?')}</h3></div>
  <div class="kns"><button type="button" data-kp="1">${L2('İlerlemem','나의 진도표')}</button>${S.retry.length?`<button type="button" data-kr="1">${due?L2('Tekrar et','복습하기')+` <b>${due}</b>`:L2('Tekrar ✓','복습 ✓')}</button>`:''}</div>
  <div class="kng">${[{b:'*',ko:'전체 섞기',tr:'Hepsi karışık',u:[{words:curLevel().words}]}].concat(G).map(x=>{const ws=x.u.flatMap(u=>u.words),n=kOk(ws);return`<button type="button" class="${x.b==='*'?'all':''}" data-kk="${esc(x.b)}"><span class="ki">${kSvg(x.b)}</span><b>${esc(nm(x))}</b><span class="kb" role="img" aria-label="${n} / ${ws.length}"><u style="width:${n?Math.max(6,n/ws.length*100):0}%"></u></span></button>`}).join('')}</div>`}
 else{if(!g)S.unit='all';else if(!g.u.some(u=>u.key===S.unit))S.unit=(g.u.find(u=>kOk(u.words)<u.words.length)||g.u[0]).key;$('selUnit').value=S.unit;
  const ws=pool(),n=kOk(ws),pw=g?ws.slice(0,8):[];
  el.innerHTML=`<div class="knd"><span class="ki">${kSvg(KN)}</span><h3>${esc(g?nm(g):L2('Hepsi karışık','전체 섞기'))}</h3><p>${ko?`단어 ${ws.length}개 · ${n}개 외웠어요`:`${ws.length} kelime · ${n} tanesini öğrendin`}</p><div class="kb"><u style="width:${n/ws.length*100}%"></u></div>
   ${g&&g.u.length>1?`<div class="knp" role="group" aria-label="${L2('Bölüm','단원')}">${g.u.map((u,i)=>`<button type="button" data-ku="${esc(u.key)}" aria-pressed="${u.key===S.unit}" aria-label="${L2('Bölüm','단원')} ${i+1}">${i+1}${kOk(u.words)===u.words.length?'<i>✓</i>':''}</button>`).join('')}</div>`:''}
   ${pw.length?`<div class="knw">${pw.map(w=>`<button type="button" lang="ko" data-ks="${esc(w.id)}">${esc(w.ko)}</button>`).join('')}</div>`:''}</div>
  <div class="kno"><button type="button" class="k1" data-kc="1"><b>${L2('Kartlarla öğren','카드로 외우기')}</b><small>${L2('Anlamına ve sesine bakarak, acele etmeden','뜻과 소리를 보며 천천히')}</small></button><button type="button" data-kq="1"><b>${L2('Testi çöz','퀴즈 풀기')}</b><small>${L2('Öğrendiklerini kontrol et','외운 단어를 확인해요')}</small></button></div>`}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,top=()=>{const w=el.closest('.wscroll').parentNode;el.closest('.wscroll').scrollTop=0;w.scrollTop=0};
  if(d.kl){S.lv=d.kl;S.unit='all';KN=null;save();renderHome()}else if(d.kk){KNY=el.closest('.wscroll').scrollTop;KN=d.kk;S.unit='all';renderKonu();save();top();$('tabBack').focus({preventScroll:true})}
  else if(d.ku){S.unit=d.ku;save();renderKonu()}else if(d.ks){const w=BYID.get(d.ks);if(w)speak(sayText(w),true)}
  else if(d.kc)startCards();else if(d.kq)start('normal');else if(d.kp)$('bProg').click();else if(d.kr)$('bReview').click()}}
let KNY=0;function kGeri(){if(HTAB!=='words'||!KN)return false;KN=null;renderKonu();$('konu').closest('.wscroll').scrollTop=KNY;return true}
function renderTab(t){const ko=S.lang==='ko',grp=LGRP(S.lv);
 const lb={home:L2('Ana sayfa','홈'),learn:L2('Öğren','배우기'),topik:'TOPIK',play:L2('Oyunlar','게임'),more:L2('Menü','메뉴')},st={words:grp==='spec'?L2('Atasözü, Deyim ve Yansıma Sözcükler','속담·관용구·의성어'):grp==='hanja'?L2('Hanca','한자'):L2('Kelime','단어'),write:L2('Yazma','쓰기'),gram:L2('Dil bilgisi','문법'),uni:L2('Kore’de Üniversite','한국 유학')};
 document.querySelectorAll('#tabBar [data-tab]').forEach(b=>b.querySelector('span').textContent=lb[b.dataset.tab]);if(st[t])$('tabBackT').textContent=st[t];
 try{const n=dqDone()&&hmDone();document.querySelector('#tabBar [data-tab=play]').classList.toggle('dot',!n);document.querySelector('#tabBar [data-tab=more]').classList.toggle('dot',$('bMsg').classList.contains('dot'))}catch(e){}
 if(t==='home'){try{ONB.card()}catch(e){}hContYaz()}
 if(t==='words'){$('hpWordsH').textContent=st.words;renderKonu()}
 if(t==='write'){yzTopics($('tabWrite'),()=>renderTab('write'))}
 // 한 기능은 한 곳에만: 배우기 / 게임 / 메뉴. 모두 그림 + 이름 + 한 줄 설명
 const it=(id,i,b,s,tag)=>`<button class="mitem" type="button" data-mo="${id}"><span class="mi">${i}</span><span><b>${b}</b><small>${esc(s)}</small></span>${tag?`<span class="tag">${tag}</span>`:'<span class="arr">›</span>'}</button>`,hd=(b,s)=>`<h2 class="hph">${b}</h2>${s?`<p class="hsub">${s}</p>`:''}`,sec=x=>`<p class="msec">${x}</p>`,ls=x=>`<div class="mlist">${x}</div>`,ok=d=>d?L2('Bugün tamam ✓','오늘 완료 ✓'):L2('Bugün yeni','오늘 새 문제');
 let el=null;
 if(t==='learn'){el=$('tabLearn');el.innerHTML=hd(lb.learn,L2('Ne çalışmak istersin?','무엇을 공부할까요?'))+ls(
   it('a0','ㄱ',L2('Hangıl','한글'),L2('Harfler ve sesler. Yeni başlıyorsan buradan başla','글자와 소리. 처음이라면 여기부터'))
  +it('words','<span lang="ko">가</span>',L2('Kelime','단어'),L2('A1’den C2’ye ve TOPIK kelimeleri','A1부터 C2까지, TOPIK 단어'))
  +it('hanja','<span lang="zh-Hant">漢</span>',L2('Hanca','한자'),L2('Korece kelimelerin içindeki Çince kökler','한국어 단어 속의 한자'))
  +it('write','✏',L2('Yazma','쓰기'),L2('Harfleri ve kelimeleri parmağınla yaz','글자와 단어를 손가락으로 써 보기'))
  +it('spec','💬',L2('Atasözü, Deyim ve Yansıma Sözcükler','속담·관용구·의성어'),L2('Resimlerle öğren. Dörtlü deyimler de burada','사자성어도 여기 있어요. 그림으로 배워요')))}
 if(t==='uni'){S.uni={...S.uni,t:dayNo()};save();unYuk().then(()=>{if(HTAB==='uni')UNI.tab($('tabUni'))}).catch(()=>{$('tabUni').textContent=L2('Açılamadı. İnternet bağlantını kontrol et.','열지 못했어요. 인터넷을 확인해 주세요.')})}
 if(t==='topik'){tkYuk().then(()=>{if(HTAB!=='topik')return;if(TKA){TOPIK.alt(TKA);TKA=''}TOPIK.tab($('tabTopik'))}).catch(()=>{$('tabTopik').textContent=L2('Açılamadı. İnternet bağlantını kontrol et.','열지 못했어요. 인터넷을 확인해 주세요.')})}
 if(t==='play'){kkOn();el=$('tabPlay');let d1=false,d2=false;try{d1=dqDone();d2=hmDone()}catch(e){}el.innerHTML=hd(lb.play,L2('Oynayarak öğren','놀면서 배워요'))+ls(
   it('hman','🎈',L2("Deongi'yi Kurtar",'풍선 탄 덩이'),L2('Harfleri tahmin et, günün kelimesini bul','자모를 맞혀서 오늘의 단어 찾기'),ok(d2))
  +it('nerede','<svg viewBox="0 0 34 34" width="34" height="34" style="overflow:visible" aria-hidden="true"><path d="M23.500 23.500L31 31" stroke="#c98a2e" stroke-width="5" stroke-linecap="round"/><circle cx="14.500" cy="14.500" r="12.500" fill="#dff0ff" stroke="#ffb52e" stroke-width="3"/><image href="data:image/webp;base64,UklGRn4GAABXRUJQVlA4WAoAAAAQAAAALQAAOwAAQUxQSEoCAAABoGzblmHbmitWnGsbRRsl45k127Zt27Zt27Zt296xYs3L3JnxBRExAWg7KBDnnXvTioAomhYFhu/9Kkk+vi6g0owCIy/4jaRlJ5+cB2gTin7H/k5aJsls9BO6IdYmgtU+JM25VHO+Nhsq9QTgVDI5Kyf+vx2C1KHodRtzZrvmPAkS2gsY8AJbrNETr44S2gkY+AoT6028pSNINQldn2Vi3S1eD5VKimvZYv0tno1YRbErW2yyxd0QlxYw9m/zRtzyPOiSROURGpvN/KxPCEtQbMLEphMvhi4m0uVDz43RuCwUQMQWNJbwakcAIPqGl0DjRlAoZtNZhL/VIRJxPlMRNK6BiC6fMxfijyJgNp1lurdGAQcyFULj7sCdtHLuRbePmEtx/jJk1D/0UuhcfRUWbDxqM+ZyMm/fj1bSq8eV5Pz29JLIP88oy44vKx9a1n/bluT8+viSMh96irkc41HPeUHuy51GKybzk+4jfqWXkngusDdTKZnzIaPNCzF/O4qEl5kL4Y6IEYcxFZH9ix4iAROSewnGHaFAwMNuBRjf7hIEUKzHMpaHAhDp9I7nxhIvgGLxiE1oTRk/7h1kCRI6vU5rxvN/0xGwZMXKDXniBlAsXXEDUwNu3BURFYMM/p65NjcejIjKitXdck1G7oko1aDYmp7r8MS/N0JE2xFbJqa23MgXp0FRo2L5z5nNq+RE/nNMV0TUGjHkSpLZsrt7NpLp8vFAQM0KzLvuN1b84ITJgApqFwVGbH3VK1///Mtn9x64QndAA9oFVlA4IA4EAAAQEwCdASouADwAPlUmj0UjoiEUCq44OAVEsgBYkqC/AOR80YhTq3FEE721fmA3KrqJfIA60XyXbwrPlmNAGfYE4n4gNJTMy8lv0n7A38p/rn/R4Gb9VTOIEfEVFPbZc7oI4a14IilDUT3z7WaPyzSOpxNPcn7uXLHmyhE4H42yolnPKGuuJPEKxJ2f9MX/D/SAYlVJaUfhBP03RHWYyktWgADmHc/JPG3SYqFfqvj4EAyw/CmzoQr+1k8ZAyd+f3uDJV2ase6esnPejPNtPr7przzPvv4YtKHrIfAhRWJO4p+K5W46o0G//Wu/zXf5x/TX8d3HDp9cjmG16EeTnTvba7enkPbKW0/rIzyEud9l3o9cTOLiVL/IN/tG56rOe+ef77Ld367g5IDUicjljeqoshL8bccwvQhIIeOVDVjp8mAOAI8U5lp0Hr8zpT//4bCl3GR+XN8bK/+WCSoyCpU9dfc3FW0I0yRJe7RU0bIt5fm0i+TtGdYskNlORwC2vb8HFhPtxWJe+rZkHFHHN/s9bnIhN1g+pz2w0dDwVKqyeVVbZ340TLF1WtUIwRpPLboIA7+NtWqS75NgDmLhpBb54Ncqv/4/vx4tCfqyCK6qKeDXvuDtED6xvcmbck+XtyP1catKP/eSUHskB4o6GJeD/53v/LEzkCn95/PsmQS82XEANf84fM56L0ivOr0S1VRPJIuVF9uTfb/N2eEyRuLtpIxKeHng/taMe/xzlN+Gv4a+MTz4pwL18Ba6hP2EBiZab3Gcd12u/sP1ejV1Wx+oNrzRx4Qqmm9TS5LJlrkiFlpTnad+e4u5yYiXvVL3/zASEdxv8atWD4hJomhMS7KlXV4H66A34hUZUI6S1AqMVzM6kF21ud4xEJw/NJ1mbJwh9/zbm//sw3887Q08mWdvo7+PEcNCOW5GWMooR95dYPlDwyqF08NgZT82DCO1GyhUfvH0xfw5RJ1eF3/gCOzT/Q7wzxG3WMLI14xipX7oGvZq1E7QTbLG2Tnh2w2urlRn34mYE57gm4z5YpQrJPg/+5JzVPkto+oe4SYCBIDwQshmlU4Q846P3v8tJNAdG2IgivvjROhRVqJbNTqqKoyL0K2OyT1q1I9CuM68BgmZ4LWXayLLoFTAjvmnLZzKtBvRm1Jx0muWpzpv3nXPPzwQn/afNQf/1CCyiyVbZuI1r85CZMeSldVZ6KuZVXwFcPFwMoykndmkOIkmKNQnY7735c+w7zpt36KJO5aRAaZmvy6y1uQv+Yk2eeEsnBj3pLGGAqjf+SQ62XlzKXBaiWq4xGFp6Wo1ica9L5MXX0Xkrb8RNDDkeuzA/fYa89FxRTYXPyIu05wiTj9FxWMndb6F/51qvPjpIpJfuz8AAAA=" x="7" y="5" width="15" height="19"/></svg>',L2('Deongi Nerede?','덩이는 어디에?'),L2('Kalabalıkta Deongi’yi bul, her gün bir yer','사람들 속에 숨은 덩이 찾기, 하루에 한 곳'),nrBitti()?ok(true):L2('Yeni','새 게임'))
  +it('kkot','<img src="data:image/webp;base64,UklGRlQTAABXRUJQVlA4WAoAAAAQAAAAawAAYgAAQUxQSNUEAAAB8EVrt2nbtm39KadSO4Zt27Zt27Zt27Zte9o2h20breaU0v/QWquttFpyeY+ICUAfpkowdKWKMbv+icGh4xdbAQpJWlWaBM1PCmDiWRZZdPZpxgJY+XfsNchnl0CFYVWlYQrMfshDz39l9s0Hv7lq3SO+p3kPdOfnu2D8gmttsum6S04OoGqSJEx/yQfs0UjjCDPj8f981iXtqzce22VKQJuTsM1rZDYPMsJzeHDEwcHuQZLP76PQhoimM8gc7DFYZ5hHkBFuRv54NmgjRHEZ3dnXnvnO6tAmKI5mDvZ75herIfVXUtUOVu1asP8z35sbqY9UMXjsn2hsovEnY/pHBZhplb1OPPE2OpuZuSfGVCp9IArZ7P632WiP/04AQFRGSxKW+2mQbmbWGAZ/fc2Byyigo5OAE76j52DDg+TAr3cbAx0NSeNuZRgL6JaD/M2KSKOgchtzsJBhxu8PgUpdCaewy5IaeRqS1KNYYcCiKPQuD4LWI/orGgsb/v2KSHUoNgpncY1/GZ+kDrmbuTw07gEdmWCa1+klij920sgUK3iwwMHvloHWsDOtRMw8BFUNhxfrRuiIOnpsoYwPQ0aiQLme7WhvkjDvNR8GC/UjQKUHAQ78lKUOfnv30hAZRqRzE5mjUIO/Pl4lDSFpzL3MwYJn8u7xkEEVLmM3WPTo8t6OCqDYKjKL3+UFqCAy2Uv08kW2jaAVDqKxBY1/n0Ck81t6G9C5PbDAD8FWtHhSsCO9HYJvzoqTaC0RA2vhwragc3dc2hrGo3B2ixyDg1tkb6zKaIcI2wCTv05vBed7cyuuZm4Fi5+KYsnvIlqB+wGKS2gt4HxtskELfBvRArYbVNIUv6Sz+MYnoFDcRGP5I95bCQlrubENnf+eNFVPsx2YeRyW/DKiHTxemPoYOtsxwrZ6sjVovO4/jLYI/v6NNnnxtTZ58x9t8vwj9LZw/vwIWlsYL1z4s4h2iPhhbXmY1g4Wf54Ay3ZbInMnKM5itw0yn1SVNOZxdsvX5fOzSIJgoqfppXM+Pz8SAMEE1w5E2YK/nAOKwUlxC3PJnO/NggpDpwl+TSsZ3dYTHSphvs8YRTOejmEUK0SU7mak4dais3D39rK8RxTupl7m/ZSlOx06lMgEfw4rmseGw0FxBovm8dIUkGEEM30UUbDMo6AYPmEfDkSxMv8wPkkPknANLXrw3DS3Xgb45rxI6FW0czVp5hHhZqQ3K0g3j4hwc/5vESh6F2DXNzj8/+6gN8n5j/vZ410zQjFSUUx/1G/f/vKHL9/69WFT4gHm5nh8uQjWv/vFj7//7uP/3bQikFCjAph5qZWWmgmATvEHWlPCbWsoMMmCKyw//wRAEtQqmjA4qSTM/iJzM8J4ICokxZCaUH9STQkAFHP/n9YEDx4OBQBJqknQn4o5/8Tcf5k/7IUK/V9hkodp3l+R+f5GUGkAEjqXkrmf3PmXBVChmUmww/sM6xfPtGsmRoXGKua8g3SLPvBM/m8DIKHBCqz7E5LZYlQ8B/nqcZNDBY1OirTeI9+S4fW5k/Hf42cEKjReBVj89N8NsPYgX7x14/FAJSigaAImWPjA/9LrCP5wzSrTANCEUqYqYYPPPeqg8R5AFUWt0nnMrNX5+rSSUFbFzWH1BD+cD30DAFZQOCBYDgAAcDkAnQEqbABjAD5VIIxEI6IhF4vXEDgFRLEAZ3I5QrfjPNytT+Z3/GofNi5w88noq8wXnceYn9kvVY/4fqy3n70IP2H9Of2S/tm9nP//5wB/RvQV3qfkvyT/ZL1r8rPsH219abH/1y5qPvf/E8yO+X4jagXrf/Z72PsX+t9AL1x+s/7/+7eN9qceE/YC/V3/l8b75l7An89/sv/e/xfsYf8v+q/x/qA/P/8r/3fcH/k/9Y/3v+F9sb2l/tf7G/62ultyAxYIkBpcYgM7YAcer1ev6cEDtKsdfmepbvtkwWy9oCVbCQPBwOy31bzWALKl/WiHfmo/yQFLnoPRUpEoGjY/dAt3P0e0iCLqIFpMt8z0CEBM6Lz3YmJiVucKYJgPV1jkFmTQvJZP0B74PP5JFYMg9vW2eNMimxHV4U98TzvtxfgaPAHlwYz7y8kaHUR1ZPlqCt10ZVPoMMgLjEnxyaftywLOIOVw57wm5miMza2TLVP1KR8es+hP/nDIfpwMXPhX2HyKbVFJa70zGw4cKHR2b+jwL/6mnDa+CMyEx4xLMOOLqtOZLvQRf9YFIp/FVtISrQ1aGE09IaIpWq9vm/4laepyqcGIclpkjBbHyzYJNz2AAP7/oNzH+DFH1E8x6tp5uGi7eZWXQ4l6jTtEfBl96byPln564KXm04et9/Y2g58W/0aA8eEnCLukJcOx+NDu6ApNRIlSWrpB2MX0dY/WT5/+oIOw9giM+QYAgB/ycdYSp2hixKYH+Zkerc8Nd3WwmHj9KixrLLy02yg7S56Lr4bQsNWjubm0DToQf1Ax+qID6MPyvvJQhbHqNNl0TqD4FlwRDsOfE0+HPBJtgoaJeggbrsPYOw3a7rZEZEx09BYR8pCuW0mGcVCsY1Wq5hR4fhUcIZLQgChlZxLamu9tzVWUVTg9he3y8OXRmxyal/6zNTpFFa8Z+0FARzVj6I1trPFZZPYv6cwlOQsiZHWqRM7ov7ibABdkuy8RfUIrWho3Vm03N+s3OMg0HNE/idXug5QsJw50WksEj2M0G9nAbLxNNQ66K9gdbGzb2d6/j2Gqq0KMlvvIeqgBt8J3OUCzGM7PXgyHWdXhVg6KroeoX1DDuIz5qosEMvHpBq/znvuVWpoTlCmuXhcBRxIh4f/cUkFzVx7Wxi/pPYBHvnd1LZme80SHGeEtzbHM8e7WbFPpj2/0CN5/j8EUSQN8rvfdIMo89IaqV03Y8X/54+PjcpJS0Ttd2o4Oxyz/oWaVTteHFoo3bx0rvFA1Vr/2BWEDBtHp/zuHi/3HHDr5UpvPls/A5NksoSM9obZ5M5T+RQyvQbFF8E3gY7F0KYmQVrMqCUf2p7p01a7eoAZmfs68nj/DhiaRjKFnIrhKIjRCIIwTDvOOZPoS8hJhTKpp9pdD4zFeSo/JWmf90WxdzYHehJcVFexmJelaUyv/8ktM+oh1/XZmA6jaajca0iLyI3+cu9cJ7nUyBY3DvaIycAWS5Sc4G8F39bdPP7cvUUSp5IHoQuHb0CuGG4Fa4mZvjbCUk4IIlru7uRuWApK9AFoGTOwGnqc8IoAoCjpeEkBGBJ6+I2ej2/j2Wpl92eSZOHY1oI3S2jkjU0U/akDtEkST/xyVxA8EEux0WHg1BvKTroUzRhCGUlXQ0YFSf7/mbc7l0NrvcuGWXYLhMpmEyoAjrRI8UTE392p2MYU1buh2kwT4v/n9Z1ZWUvLB16lhW/hvMgVnfiVsZO+ZhiD/3SVTQKeikmHq8Hc4+VLoUF13FFLr+m5V/HOCR6Apki86vNpPZwHPibKgXmxATJ7MtyrvfJPqvVmkiFKDYEm+yt/cEyf4IktBq9fucL6zYm1GdzAXRn2ncSevjBmRXeYq99HohfxaaBfswr5NmpucD+FCMrUzGgnMghd+dP3YVDWtTZrAiAvZ5ANUFLmkmz1GdIOlCbfx92gCmp84DDXfme4wdfzuEQXpCmWXA5zf9A1XGOPfzMyad9bb2Tom5rwa9tYBVGhGuzXt3UlIwYt95mj2fK/lCugJTWwpmX+Ld9cOCxVl5MGnkDO1kNQqGK48l+zC365wbla+B4yexZbIxV7ycubYJoQsUyi3yQV3bv8RdMtzXPCVJHo9hJU6jCehO0+n0Q//4fUzwikoHmLWhKjvePf/3tL2BHQIM5wjW8cIVvt4CRbDIxzE0Y5MjNxP118lmBPFnkKljJa/kQaFGapJ+sHLoQhnmlWUwAEYyhCppC2YwXTsBi6cwhDxLWcuH4a1avHVOST5zZ/ruxAVSy0TsTJbUX6tXAitXpgiegou+QMs3b2nD8hPyNCzqKjA8XvRgNc18K0KZ2hisRG1tNL0nMy4QW+RXj5FHSXJaIjy9EglBnGNUB327C/GHcO7Y6Lm4CVdrXdtZ9pvvwt5mIbNCqHKgQ8XIkz41Hvx9OkxiHDRZnP3DpvZHFhCAallca8hntupOxT+Beod237eVOvvQ8NoDmRB30G87tf2jrA7FD+lAPhX5C1d+2eNohk+82nJJF/i7n/1hd9bc2xipx+C7+RzQ0C5Xp5t0rs921ovcOpDR/im2jSfViLO0Y9hIrCRJRl2W/boFfOAACfRKYLLaPld7BcI/r0XUaZfGjxWELX27T/J66TSfrMay0LkmDt4avjJp0j2xEx3nWOX7vn3tB4+KMJeMMZdbu5Bc1xLeaQT+KGTpxTvs8G3j3eryg8yC/hcivoNEbphbfyNOL9vwhah9gZyjRccbr5mQkWBKR9lny+ykF0WmX4b+UaWfenaJ00NbS4KCoIsPfs5jT8IRrEs55G1ZB94Gfhalcfmu49MJPBJNYcfQjec7FvuNIV5bW0SWN74vZ6gUMFZwhyPwEJNqWS820F7Ay3wXfmf32+0zwMGQHN2KM60mMe2KZc8njXNcHrOyCFHM74JmRBbIqH1INlRnyN5UCiy6Q6LkurR7ZpENu5x+LSQ0eG+4pvzuXG3FucAwpeWhAHykp61V/ZRtmt0hLS2bptbbx4AG/SPAS07jgKkaiNeZGHUSmgbakiO6raTLzGOMTy6TN3QwuvtJXO7dLKx6ZXd+hsXYox47H3l/BHLKNiNGhmoXIKTEfIMle2t5XGpMr6bnPwwM/kP9VhvYhcUpaizZPwUzLx/zWm+nLRaxvGX54rr6BVL9CpzPlZIEr/pUBgIf3X8rRVF+Lnqr59wWfVf/0kxGL/7aOqTi+ObFhNEEPdmohxK3aegIbku11eEHzWIAdh3UrPuzW9rnzgc0/2eXYvC6OXEERgQ5P+NU7H7YGbNSghh/IxU69y1gV0AR3uK5N2dKXG1UEBg/4I+bJfaEHOj13FMbbGBrRKu40jaAAmy/Q2rAZ52/ngU9Mvnyia2uNBrw+gK8XHc9VFZOW+7ptXEbLdcykuwa+PCzBZAACWZLzsO+YSw+ACPBsO8cS9pxzCWqfYkScoH3BhUohphEatSaO0TkFVidZZhU/mmIOnztmisj/ntba+sx5Y52qYiVKfPbfckr6yUvWwvaQCG1Kix7vFNy8tF7k33pE10FsCQiS4SagnYV/we/5CHssYoU1dq2ndVnKENxpUYbG7uKnagIKSvEmi+kkqveYoWZ1NrA79NO2XwUcqc2MIBMmnYVNJBKDYm+SQCFQ/fAwdl4AvlVHKGzgestzaFzVaTkXXIoA1KDwhPsU5TC6MSU8y4kJYwleg/WGkWsjFAh+XHROmNsVzLDMBK6vx/N+TVm4dRG3HbkAvTo7jJpGp4D9RMm4vlA9mWRz6mSdMRmPZh+TvBRYAyVHSGRcjtm5ZM1Y4BwcBR1JT6IlnoyZv41fPy0cORHX+6PRdoDVjwxtDydE+8KUXNMCbLEw9U9PHWQHJbaTu1a8rW+XO7maSKPgrn5GgSugn/SHzkfqaiTuk4EThbyUmTNBlooidX4Vf1Qi2aBfAFxePyIYvLLt85NdjEPVvmVbBszRpUuAqa0OxmUiiJ189BZa6YZUuQ9W9+rKZDeubYPML4G/XrM3e0ZfbK6LxqodAGTqQ/FSlSMywDxUXxDlOuMSdibcnkMB9+U8lwsvPtjijg27FujUNF1vBCtiKQG2zfKqXeoN2rrVm4yY1ChafszPwFPzN+GlBwXf1tpKe+2ay1F29IF9DpkOcBvAONX41tWJM2LobtSVcdMG3hKgCYtMNdF+RLZnYLvqiOF7qYua4kP8CmmJVW+qnJ/LJ+ujoNip7ZHnHTAcN/HeebLeEUrgG6bJWlaTe9nj2a0/orPjwXwvs/t4BNLA/ZswCoLDvmf45hGjRstvvZxybNsPxXO4q3FI5KQYdwCAQf+L4OS1gvZxZKJmWag5VH2Cws30bNq6lcQ7jJ/TriWf8Db2/J+5JR+juErA0l2kCD1s6NN4GzXkWmlnbok/RBxCBUeWHNfVNrfs3qkDPCtBp6DtCn8gN0c8pMIEaRtTYDGNXbd/q97QYpJNb/9CFLZlI3G81oZbCSKH0Czzfa4ZQEaPJBPGw5K4IiMA5rC2YjzAz7GsS0y/51aWOQTeY5cx/8P+WH7w/G0CxRz5VuheauGZDwm+u3ugEVAXzxyWcb4ZOrMvDRo9BIcja8tupEvjQsotCRKgUMbQ0deX4a4oh9C2xT0XOeITFyfr4YD3LCbWjrwuy5xfmVzx1POAhn0GQG62O7zVXBBi8KSrfMApkzoru+sJlqGPDT/IvEnKY2aDY/z7wBLEV+hGgBjhSOPJeWLTQBK9Q8PoBNveIB/QAAs0qX59yKDez99787rkUX19iW7zExHECTHaTZx8t9OjHugOZBGyNbCi1OwBZ7WC1IJyuC5IPlS0qy0LkIiIKSlfwNUzUrMGcZL1oPnlteHvlb/MvKldv3uwBv6dJOJjFBna/Mq6r6f9/nTTq9/5LYJ+rO5C4AAAAA" decoding="sync" alt="" width="36" height="36" style="object-fit:contain">',L2('Hibiskus Çiçeği Açtı','덩이 꽃이 피었습니다'),L2('Büyükanne dönünce dur! Dinle, doğru resmi seç','할머니가 돌아보면 멈춰요! 듣고 그림 고르기'),S.kk&&S.kk.t?'':L2('Yeni','새 게임'))
  +it('djump','<img src="data:image/webp;base64,UklGRgIVAABXRUJQVlA4WAoAAAAQAAAAbAAAagAAQUxQSDEJAAABx8e4bSNHS/Xf9qYL/4jI4fdBppDDHOQoDyUYNJKkaOj4zr/gRwkR/Z8AADDbvAdgk0niObHHXU/2RG7IXpa0JelhSHmgvZEn2Xw1bvo/4y4Jae88WKTXeAilZT9UnsMr4Avb9rSttW07r0uS7cRN0qTcwcxj0hgTOm5mZlpiZmZmZlhjZmaGycwwmLHcpgHbuhaapo6Vez0iJgAZJoaI4P+jMr4Gms3/B8ReTxhU/KlazSOBdDcy+Z7C+rFHlu66824xHolI9yIV5MPVT3jsCgAYX2ea7EFstyKdy/df+dANsCDLtPlhO3OzZIS7ErEX5Dbu2wBLBAAievTBW2mW86oLkWf8vou3Q8BoTbBY8dD1Vb/gcbchNmZgRwnCaN8y5q8YCnKaO0ZEWVLGrFgFS1i+5Z5LtuQDQx1ir+xnh0iZ/j4IIU2x2LCr7HmKOiHKjFU4KwLSFR+ElAkItgwZw5SeJHbmI2u02EyIAB4LIX2yWDmiNadnqXrnfx8lKhs2sTEEHSVBqaIVpcSGvOOHvvXVudBTnSNJoio6T/CLhojS4KQ2o6ax73cb45pAOmWieDKizoGEiwqQFLxw26O3gvHEhz13rI8SSYlYawZIR+cWSDKwWEk6g1c8/7kjQoIe3WjatJQZ7NcM8k6eRVYFcWKtLItp7vbf3gOLv/9ysOgR0mWfHr4jDNjQfmSWgPnECi0HrPPFWg9uuHnnMCFlNuHsq58xUPY5L9mBkMxEMdFykEQ2Wrf+lVt9kxKpIIzUiz68a1U/VrHNDoD6eGSWByHJb9s3aJAys/Uu2zn8+ndsLfaXkWmhmdO+Wh6U4sL7PE6JaGjsKluQta//7L5VkEwBOMY+LYu8MO/dpiglQE5P9ZBQjooesj9CmpahCkPDldDaZizpEKb233A72Zv/QZQ5wZZAcXuqUB6+cu2FGwdKBimRzofvqE7eLJ5Q1mDNulhLO5Qv73jrlcCRR1R6VDoQa/Hh684dKBIclP5CwtJOOPSWK63QuvfuDE1KAPi3Vx89F4AcANbHBFlCVLDnyoQV4v7H+x6ld+CBAx4JHCQJyjVeCjq8iIgAknV5nR7NnDlSJji6spmIbSWmfwdaUoQOcuPEhBJygkQVppHIIiG9ZiMIAOFIM5HUTHSQSeAmYbQaWbsIBpcULQPgZH8zSk976zaCHIHl3IRYAUABj2Gx5R3KJ6Ru/E2BOEM8eKFJFiBjhncIAxCsEI3U2ctvhcAZ0c1xZQHO6b3aAgBLnqgDpm89XKbiCVghL7dmTBiA5RORxjKJFUPzImX6h0HuEIoXFkh0Mf+wkkXLqyNeBpucgvQXDQFKryi4BKHaLFMYXnqJMACh2X+RSFsU5PW6Nc0d/RUP0HqELVymsE5+YcMTFGERX30vCwBWilt4ufBpuxr+V58xUNKs/EE4TRQWpTT8tJIsEpr7/VQigPJ7K54CwLme5760VwSjc806VTb0uwXLb1vrT6IlSeGhpYIGVI63x0MlBbA38kRJiBLcc1/d9m8pOyb0gY0KS+9bHXoE5XnqOY3Nq0MF5pEBYgAsf5+IyjtCx4DXVtCa7MiuXI5BXCg+ue59fmyFRxClsFj42G22eGnOuTWgFiTqojCnCeDRR5qGrn9tT0BWjh8XAQDBnZOlPQHIsXbX9QWaANhDf5p7W/yOnRUD27zwV0Lr5Ghpj4Lr1IrQ36c9AiBJ0vhDT3PDmpBhawt/2892kXA12us5t3Q4YAxjsW0sqF/7fT0MIJo78TPBkvWN1C0oYM3UAknD3qcCxmIdlq+gJZBToC4gSIgI7RKD0JL83MpdoFYI4L5lVOcEqasg2Nxnl+iCTDg5Gdv0oHx/jRbqDoLaH/5yvBFLB0ibcCW6Ze6yU3P1uu0EWOlc2CVk+C0rTWzRYWajuwM2vmOkROg0MewCSLrAnneO9nLHAJHGBFjc27A55yGL1laPz8O6Rhev9XUmJIlqR46yY0J7ywFnAjZpNI//bEHEJeCSvE/ZAOKm+ult5JRgizLIqiCYTuD4qNaZARfnBeISN0PD2aFiYwLkkMUx8pDh0AxvA7kD3C46S56pryVxh5NbFUmGmOrzBSFXLA7fo5HpBKdqLK4A150hyZTE8dQoOSJcvXZeMmZR7ddCbuD6e2vIuEhsVsINiv4yVZXMqeooiQuWbrploY6sCzW47ASG52Mr2bOYXUGSORKVmyJB9gU125M9YHAyTqwLFlNDbLMmJhoXCxdF5uvIulB40ibiRiJn7mWbLVs4PRsncNMmtR9GkCxZnjqZROKIJPK/P3OWLN/1QLNp4Sp5uZWXgbKDkaFtBQV3OfC3D1nKCElh1AwauKyDcLOSjIjfr40mp0j7pQ2gbKBgNBPcZq37BpBFglKsFDMAsc6APN1X6pwQmmDj9/jMYpOo4QxYKS+BdEbQqIryS70VLwioOm9jTa4QCM0aqANCmBpPVFgY3PO8NaFS8bmr92u4bF96FyApiVW4/hsx+4WLn/mCx6Dl9NdX9CqH4hc9+w8JUhVhnPvV786LGRh7WBm2hfS+6cGVwCG++dMv/sYZkeWIgDHzt989sCDUv7MHlrgFktyLynl3KHfm2OGDE2hXICACxq/+810zC1w2FSREWFqeWc6RM2aoVt7dT221nN9/w/UHZqpVNbBbAEKbRFeGvjNUWDUewko7MjV9/viRQ0fHFxaqTa6s/hCWPWAUXOXKpjsghLbP//LWIxMLzVqjaZEffOonqD3LBxY8ckb17TnHgvbp2CfvODXXTASg3uEPPjVpS5B8v07i0I4vDQq1l6x5EqEZCwDiwmpQW1Bre3IaznJp6I1rhdtjecQWrbAkC9oUhmc8Re4gV7riEULtEXJbVSuxM0fJthLLmBkXYoLDOizs8EjagsADtWrUfj1ZsYuIEN9+Xy2G26R9X8WAbUNgDyRJCzSrt37wldsX4dzf/7i/1kgcAylKTh0HkyUCICL8t9uiuFU8O/nPN+/dMIpzR++7+ny1FotrgE1q9/zrCJbmP395spq0QjR9fv/PAg9RI5qdq1mB+5LUakd//93dawdC3Zza/96PH5qsyxKI5rSnFZIkWkgsuqRIMpMvFoumPjEp5ZiwTAIAQRdN4qavFUNsFEeEri8WzARYC7cBAFZQOCCqCwAA8DQAnQEqbQBrAD49GIlDIiGhGCme/CADxLEAaNzgbX9Avsfmx1//GfSpzB1Vebtzhzn/MA/WTpP+YX9r/V29E39q9Qv/F9R/6EvSr/2z/v+lDmnX9L/ED9VfJ7+5/kj+sHr3+KfUP5T8w+aG9N9+P0/EH8JdQj8a/oH+Y3yGzv+l9QLun33Gqz4T813xqvCnoAfnn1W/7X9n/PL+ef5P/0f574CP1n/53rteyn9sfZh/YlbuG+8ZFCq4/Z0pEjS8kXqmCIID4k4/o6BLbp7TdjeREcYsr6Fegpk8LBEgTTkzjbB42Lw/yV4tGdDjenItxQXsciyw/nzU/UczokqQ40OIVTiP+oY49XuDW3KBlZ/kdZDTehnYGd8v4Sawtmw86FfxE7Y1qYUAORPPwvPmyoX8PUOKIIlk4m6fD5hQJMySxymWwqq61ghCgJIsWZBviMs7FIjVCJ//dQ8fsu7pMeKvyv/D9FuPhekVGFigP9YqDsIU33T3P6TRLkewErp2hyAbRoFVs7kQpuzifnlIZhMcXUjVWyfc/4Of8mqM/qo2L1djx1qoQDIIebLZBnAAAP7+7rBv27c99u62waMfulc/uKrh3KSOXmvlPt2l2kVO7zM0HFXle0lXdUs3GD57ccViJlR9JxJE0jWvDu9Wwy/YadF6RK7dIkrfXlj79JMafapHpaaXwx+jepivwoGkAOC78ONf34zlES279z16QQOnjMHtNyq8LjxRKil18qOeMObai90XPbmAC1XiNw2tZbUTM/lvE+smtoNaJb9Ju4hYBq1h6kR3u260wkOMQfuXUO6iQOWn0YRjQvmFa+8m7OhUwpnqHSXon2miJY05f8MXRH6HLngzzD7yV5yBZhx4NruLun6b9AwULH8J3jIDgBIFMMrBtbBO8qJHJ+cpa7+9NkCsuqWS7nzABhzmvpKingml1+PnIzAOOpUTqHsF9hG+PeFFd0NUlEYCovifaP/SM7wDHOcDeQ711gcqT9Aib6ZyQ0pP24SohSEu2ABoPERgUNZK4d4/wNwRe4VJgQZM6nPcoGKTqG+7sdrpI5VlKNFvauPDLIax3rXbZLKsWgS1wXTagm3KwceDT/dOggu9Y58BkVRqlYyVBcp14oSe6wS5thRIp5XRVqzDSKdQF4PgeZf+73wkX6VN/Z18ia54VtKeDuyHBjYU295V+MNGvtoz0Xd1WcPXuvmYRrjplOkOgDzCQ5PR+m+g+wNi6kFaYpPzvlLPkR/xQCO03TfOLFc286gUXobsYEKGaaWmA+UP3eYz6xRFYCjfPYl3qzx924seme0WllScB+moR8MgZhNrkqkVY2Kg7huiyQDKxDisfO7pq0fpHQPg4OmBEKSMkvseB0d884CHpqDH1I6ctSdiiyAE8KEo2CijTLPszYKDVKjnYHjAhow84R5F1Jjajcm0ecxKkExWoMwm7YtWc3k7o4yfNlo/b3hiQ3aCCMj/Tq7/mPnPTRTSEGqFvmGwqg2ldX91AbECelGpDjGfR9HQjDT3SYh/sSE52g74FU6AdYEoZsGI406vXwvWf6qTImn0Szqem11Ttha1jHVIw8xdSjx4bD67Nm06BWj4wNCZ4cloEuHJd2aDGVQeWXcjAPBVeiOCA1ziu1EUiuXqjnl/Ko13NKM/6yM/UDyOhbTV8eKvNq7TtvQRonwyb0kVZcaNcQb0r5GogKfij30hhZXGTNrpCHLgPqJobwCOcOAdsFjK3P0wHkEDzOtIA7zTLCTd9hKU7HvFhQaJ4zjxETuwm4oeBMJHMA605adrX+hX1wacsK43EMVLP74NvSxuXWQ6Bt+N1d4MP8tpmZqf1ldOHqxe9BlW/fJcIRpg1NkJlNOurpy2NNZkNlrNv41db5w3B4bDLs+eunNmzT1RoDOPrl+9h4IGSU5aV3/CwvvDXChBfBJf/s4EvoUrIzjq6jkJwOCbbzjRaWUNrwlSzdKCssCc/+zJ6SvMEV/q/dh0OqLoSdnUhdoa81k70lL2R0wPRQlIMsiElabwXIqU2yyfrnsOuS4bTBXpKuXiUcy9Z6D8jqROK7kKRYRHfLDcJbktCtAkgXN06wCuzYzfxz4ormKv7xWhvye4QsRytfKq8WHgEz+MTQpw22S8ntq3ly/dK0moUVrqblun++US/xpjlzMjMGX55A+XyXvdVl0UfXRoJxDcHws8T4GTpSwcOreYEOTEChVXeXIXixav+hi94f+egdD0AYRfVlRjCRMSjD1zi+w/FcCjjKPkhD6DyeDe7N4xHSppriVpppqPuZOWe3oqg+ovIJZ6/uyYGl4/Gq8Ory1gnxp0z2Lfg/MgFWb9C0HX4+bDxmK6Ji0kLV2F5TmBVlAJ4GiLjTfNBAQIqD13l71gP87f2/D9Y8qO6MVMwD62MWWR1BDaFkVg07NMD8qzet28DHeUzbzmj4c5qvfrTAsC19lIsZ5gMuPcoxcL0N/wKZIqcM886VLGNHFtgXTvjDyR+bKHYFqJhT6T3plPauc6o/RcDnkdr5jRpXARtzZn096EyCYDoIWABT6xvr8WU1lu1rtru9H0JSPRrb57XRNzQaI//TfRs16HdZl7BoORbJf0NeiNw+ExzyLU7nJS0rtbfGA9ZeAxugwYBZkymCj1e2bHd4rUj9bFWLDVdnu0+b/0fV+G4d+WRf6KvMYbDspd77MnormQV0kFLFj6e3tHlOfb4PRlRoZIGG9xAGpqW4MMPS9Gta/yoToBqlhDD/YAKefQbQANNEmAlsJWAVTgjLZfpBOFzizX3qUKc7+P8wSOr8RmfH9eGNcxfvMWcZ6MRcq+1/olr10dtTB2xTXa6dI9wymF+nSE28sEeFyV1hSVUXSJS7ZhxTPk/OefFX3u0nU+ESaSL4Bt2DDy1DO9vtmFjvMDs4/ZYA/2Wdy6c9YbeCmt7G01ITPcbNM75c1crhP9o97lAC92+LOalNh4cTeN0TbG+d4C/MO+XYQLtgxaYjCVJyg8yKcrGuU4Z8J62enawy9dqUNjDsBudgWz6Fd6u0089+U1IPSknEs+pkysoQs2/EcUDXDJmrucVLzjMXmftoAKe2rptYWs23y6E5xM1SLrxS9nUsjN20efma2UDQkno5UDR4A0ewizfTYm+UNsZDjGWwT4GHFFIr3vPce3ATlO2ke0492qCHyg0d42fscwfdUBfgaFwkGlxnRDbG5xTl63eyakMgdpgnv0mc5E7TUBxMdAFP8zJMvLfxxGp75L6EO6ubXSVghIPyqwBcgEl4Me0ipXX3blcE2u6K/i4dC3FOgFytZFYmmb0iPFfsm3+PIPYKWkk5TfI/qzAaHtv5wAP16UcHWPrLQwNZ/26MqVBcnc909ZTdJ7V42N+zFavUZ8/4Sa7fl+yfbbeobbd/77zfOg8m8J+PlgwV4C8zDLwQaKVdG2+PZLgV9F/P0HtwowLkCQJLAJh0K/Ek5AKX0eSEkHszPGQ5R/uilW7TN9uPxSOMeBLKMpc3WSGlaXH0F1YxJ3QwNTVDLsi77BEguk6L58qicCduW9btIqcirRI5ehCy+cwh+hRDzoRYmm5AXhDLVx9ULhE5Wa9VrQl5vzLZnXB17GP/T8vkhKOhtvUC2RHZLIpK0ndzXmY6DI9ZUBUyJaFm/6zNsAJCAmSqfgJ8fkBvr29X9yasqu/0fFXrW4puTrakljQoywRHHqXXqS3PrhsRQll/vjXZcS2hVS1APiQ9s9dMhT/UFJ3HKCZ8Ea/Xju0wiVOSf7pP7kf2RLvFkbbetToXYHGxP4lD0GEh+g1q7+4vRPV6yhpXeyoh0N2OlqXoG/+AptrMdKwZ28EHn7OCAj0bVQS4Vh9rYnxDSTh/gyPI/bKqcP5PY/gMakHaPvflWQI8cFLsEncwCPhm9U4TGt1CHUQf/JGuQ20f5WwqZa7Rj/r8Qy/6/Z85+8Sh5BDNw/f5PQyAA5iqN7hlBKmlN+5cbbWPGdD2xW3xdK4AjvBgAAAA==" alt="" width="34" height="33" decoding="sync">',L2('Zıpla Deongi','덩이점프'),L2('İstanbul göklerine zıpla, kelimelerle yolu aç','이스탄불 하늘로 점프! TOPIK Ⅰ 단어로 길 열기'),(S.dj&&S.dj.b)?S.dj.b+' m':L2('Yeni','새 게임'))
  +it('daily','📜',L2('Günün sorusu','오늘의 문제'),L2('Kore ve Türkiye üzerine her gün bir soru','한국과 튀르키예에 관한 문제가 매일 하나'),ok(d1))
  +it('cat','🐱',L2('Çatı Kedisi','지붕 고양이'),L2('Çatıdan çatıya atla, doğru anlamı seç','지붕을 달리며 알맞은 뜻 고르기'),crFree()?L2('Bugün ücretsiz','오늘 무료'):''))}
 if(t==='more'){el=$('tabMore');const WB=it('web','<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="#2f6fc4" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path stroke="#d8202f" d="M3 12h18"/><path d="M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18"/></svg>',L2('Web sitesi','홈페이지'),'deongi.com');/* 홈페이지 칸: 유학을 숨긴 동안은 '앱' 묶음 안에 */el.innerHTML=hd(lb.more)+`<div class="mlang"><span>${L2('Dil','언어')}</span><div class="lang"><button data-lang="tr" aria-pressed="${!ko}">Türkçe</button><button data-lang="ko" aria-pressed="${ko}">한국어</button></div></div>`
  +(UNI_AC?sec(L2('Kore’de okumak','한국에서 공부하기'))+ls(it('uni','<svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path d="M2.5 8.800 12 4.500l9.500 4.300L12 13.200z" fill="#2f6fc4" stroke="#1d2b4f" stroke-width="1.300" stroke-linejoin="round"/><path d="M6.500 10.800v4.700c2.800 2.600 8.200 2.600 11 0v-4.700L12 13.200z" fill="#7db4ee" stroke="#1d2b4f" stroke-width="1.300" stroke-linejoin="round"/><path d="M21.300 9v5.500" stroke="#1d2b4f" stroke-width="1.300" stroke-linecap="round"/><circle cx="21.300" cy="15.600" r="1.500" fill="#d8202f"/></svg>',L2('Kore’de Üniversite','한국 유학'),L2('Harita ve burslar','지도와 장학금'))+WB).replace('mlist','mlist iki'):'')
  +sec(L2('Benim çalışmam','내 공부'))+ls(it('prog','📊',L2('İlerleme','진도표'),L2('Hangi seviyede ne kadar öğrendin','단계마다 얼마나 익혔는지'))
   +it('jr','✍',L2('Günlüğüm','학습 일기'),L2('Her gün ne çalıştığın takvimde','날마다 공부한 것을 달력으로'))
   +it('book','📖',L2('Bitki rehberi','식물 도감'),L2("Deongi'nin büyüme yolu",'덩이의 성장 기록')))
  +sec(L2('Uygulama','앱'))+ls(it('msg','✉️',L2('Duyurular','공지'),L2('Yenilikler ve haberler','업데이트와 소식'),$('bMsg').classList.contains('dot')?L2('Yeni','새 글'):'')+(UNI_AC?'':WB)
   +(window.PREM||window.PREM_INFO?it('cp','⭐',L2('Ücretsiz deneme kodu','무료 체험 코드'),window.PREM?CP.kisa():L2('Premium\'u kodla aç','코드로 프리미엄 열기')):'')/* 파는 것이 없는 동안은 숨김. 코드는 잠긴 칸을 누르면 넣을 수 있음. 판매를 시작하면 다시 보이기 */
   +it('replay','▶',L2('Tekrar izle','다시 보기'),L2('Hikâye, tanıtım, Hangıl dersi','이야기, 소개, 한글 레슨'))
   +it('set','⚙️',L2('Ayarlar','설정'),L2('Ses, hesap ve yedek','소리, 계정, 백업')))}
 if(el)el.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{const m=b.dataset.mo,click=id=>{const x=$(id);if(x)x.click()},lv=x=>{S.lv=x;S.unit='all';save();HTAB='words';renderHome()};
  if(m==='web')webAc('/','menu');else if(m==='hman')hmEnter();else if(m==='djump')djEnter();else if(m==='nerede')nrEnter();else if(m==='kkot')kkEnter();else if(m==='cat')crEnter();else if(m==='daily')openScroll();else if(m==='a0')openHangul();else if(m==='write'||m==='uni'){uniEv=0;setTab(m)}
  else if(m==='words'||m==='spec'||m==='hanja'){KN=null;if(grp===m){setTab('words');return}if(grp==='words')S.lvW=S.lv;const ok=x=>LEVELS.some(L=>L.id===x);
   lv(m==='hanja'?'HANJA':m==='spec'?SPEC.find(ok):S.lvW&&ok(S.lvW)&&LGRP(S.lvW)==='words'?S.lvW:LEVELS[0].id)}
  else if(m==='prog')click('bProg');else if(m==='book')click('bBook');else if(m==='msg')click('bMsg');else if(m==='set')click('bSet');else if(m==='replay')openReplay();else if(m==='jr')JR.open();else if(m==='cp')CP.open()})}
function LVN(n){return L2('Level ','레벨 ')+n}
function t2quiz(){return L2('Test','테스트')}
document.querySelectorAll('#tabBar [data-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
// "이어서 공부": 한글을 배우는 중이면 글자로, 아니면 고른 단계의 단어 테스트로
function hangulda(){try{return ONB.hangulda()}catch(e){return false}}
function hContYaz(){const ko=S.lang==='ko',L=curLevel(),nm=ko&&L.nameKo?L.nameKo:L.name;$('hCont').innerHTML=`<span class="hci">▶</span><span><b>${esc(L2('Devam et','이어서 공부'))}</b><small>${hangulda()?L2('Hangıl · Harfler','한글 · 글자'):esc(nm)+' · '+esc(t2quiz())}</small></span><span class="arr">›</span>`}
$('hCont').onclick=()=>hangulda()?openHangul():$('bStart').click();
// yılbaşı süsü: 24–25 Aralık Noel, 26 Aralık – 1 Ocak yeni yıl; tarih geçince kendiliğinden kalkar (?season=xmas|ny ile denenir)
// 이스탄불의 지금(UTC+3). 어느 나라에서 열어도 새해는 이스탄불 시간으로 맞음
function istAn(ek){const d=new Date(Date.now()+(ek||0));return new Date(d.getTime()+(d.getTimezoneOffset()+180)*6e4)}
function seasonNow(){try{const q=new URLSearchParams(location.search).get('season');if(q==='xmas'||q==='ny')return q}catch(e){}const d=istAn(),m=d.getMonth(),n=d.getDate();return m===11&&(n===24||n===25)?'':(m===11&&n>25)||(m===0&&n<2)?'ny':''}
let seaDone='',seaSaid=false;
function renderSeason(){const k=seasonNow();if(k===seaDone)return;seaDone=k;seaSaid=false} // 트리·전구·눈 장식은 뺌(사용자 결정). 새해 인사말만 남음
// ---------- 새해 불꽃놀이: 12월 31일 ~ 1월 1일(이스탄불 날짜) 첫 화면 풍경 위. 날짜가 지나면 저절로 없어짐. ?season=ny 로 미리 봄, &geri=8 은 자정 8초 전 ----------
// 처음 20초는 활짝, 그다음은 드문드문. 12월 31일 마지막 10초는 거꾸로 세고, 자정에 크게 터지며 새해 숫자가 불꽃으로 나옴. 풍경을 누르면 그 자리에서도 터짐
const FF=(()=>{let c=null,x=null,W=0,H=0,D=1,raf=0,son=0,P=[],R=[],bas=0,sir=0,yaz=0,ev=0,kay=0;
 const Qs=k=>{try{return new URLSearchParams(location.search).get(k)}catch(e){return null}};if(Qs('geri')&&Qs('season')==='ny'){const n=istAn();kay=new Date(n.getFullYear(),11,31,24,0,0)-n-(+Qs('geri')||8)*1000}
 const now=()=>istAn(kay),RN=['#ff3b4e','#ffc629','#2f8bff','#25c46b','#ff5fb0','#a25bff','#ff8a1f','#19c3d6'],az=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,rs=(a,b)=>a+Math.random()*(b-a),gece=()=>sceneMode!=='day';
 const gun=()=>{if(Qs('season')==='ny')return true;const d=now(),m=d.getMonth(),n=d.getDate();return(m===11&&n===31)||(m===0&&n<2)};
 const acik=()=>!document.hidden&&!$('home').hidden&&HTAB==='home'&&!document.querySelector('.modal:not([hidden])')&&!$('intro');
 function boy(){const h=c.parentNode;D=Math.min(1.75,devicePixelRatio||1);W=h.clientWidth;H=h.clientHeight;c.width=W*D;c.height=H*D}
 function kivil(X,Y,vx,vy,r,o,b,g,k){if(P.length<900)P.push({X,Y,vx,vy,r,o,t:0,b,g:g==null?52:g,k:k||0,X0:X,Y0:Y})}
 // 터지는 모양: 0 둥근 꽃, 1 두 겹, 2 하트, 3 금빛 버들, 4 별
 function patla(X,Y,bu,tur){const r=RN[Math.random()*RN.length|0],r2=RN[Math.random()*RN.length|0],t=tur==null?[0,0,1,1,2,3,3,4][Math.random()*8|0]:tur,U=Math.min(W,H*.7)*.36*(bu||1),n=t===3?64:t===1?84:t===0?78:54;P.push({X,Y,vx:0,vy:0,r:'#fff',o:.3,t:0,b:U*.3,g:0,k:9});
  for(let i=0;i<n;i++){const a=i/n*6.2832;let h=U*1.900,vx,vy;if(t===2){const s=Math.sin(a);vx=1.050*s*s*s*h;vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*h}else if(t===4){const q=i%9/9,u=a*5/6.2832,f=Math.abs(u%1-.5)*2;h*=.5+.62*f;vx=Math.cos(a)*h;vy=Math.sin(a)*h}else{const u=t===1&&i%2?.5:t===0&&i%3===0?rs(.3,.75):1;h*=u*(t===3?rs(.35,1.100):rs(.86,1.060));vx=Math.cos(a)*h;vy=Math.sin(a)*h}
   kivil(X,Y,vx,vy,t===3?'#ffc629':t===1&&i%2?r2:r,t===3?rs(1.900,2.600):rs(1.200,1.700),t===3?2:2.700,t===3?70:t===2||t===4?22:46,t===3?1:0)}}
 function at(X,Y,bu,tur){X=X==null?rs(W*.12,W*.88):X;Y=Y==null?rs(H*.09,H*.4):Y;R.push({X:X+rs(-24,24),Y:H*.8,X2:X,Y2:Y,t:0,s:rs(.7,.95),r:RN[Math.random()*RN.length|0],bu,tur})}
 // 새해 숫자: 불꽃이 모여 숫자가 됨
 function sayi(m){const o=document.createElement('canvas'),w=Math.min(W*.86,420)|0,h=w*.34|0;o.width=w;o.height=h;const y=o.getContext('2d');y.textAlign='center';y.textBaseline='middle';y.font=`800 ${h*.95}px Nunito,sans-serif`;y.fillText(m,w/2,h*.54);const d=y.getImageData(0,0,w,h).data,l=[],a=Math.max(5,w/62|0);for(let j=0;j<h;j+=a)for(let i=0;i<w;i+=a)if(d[(j*w+i)*4+3]>130)l.push([i,j]);const cx=W/2,cy=H*.27;l.forEach(p=>P.push({X:cx,Y:cy,hx:cx-w/2+p[0]+a/2,hy:cy-h/2+p[1]+a/2,vx:0,vy:0,r:RN[(p[0]/w*4|0)%4],o:4.600+rs(0,.5),t:0,b:a*.4,g:0,k:5}))}
 let sn=null,sayT=0;function geri(){const d=now();if(d.getMonth()!==11||d.getDate()!==31){if(sn!==null&&d.getMonth()===0){sn=null;final_(d.getFullYear())}return}const k=Math.ceil((new Date(d.getFullYear()+1,0,1)-d)/1000);if(k<=10&&k!==sn){sn=k;sayT=performance.now()}}
 function final_(y){for(let i=0;i<9;i++)setTimeout(()=>c&&at(null,null,rs(.9,1.250)),i*170);setTimeout(()=>c&&sayi(String(y)),900);bas=performance.now();sir=bas+3800;try{TIT('rekor');cheer(false,SEA_SAY.ny)}catch(e){}}
 function ciz(n){raf=0;if(!c)return;if(!acik()||!gun()){kapat();return}const dt=Math.min(.04,(n-son)/1000||0);son=n;geri();const g=n-bas;if(n>sir&&sn===null){at();if(g<2e4&&Math.random()<.4)at();sir=n+(g<2e4?rs(480,1000):rs(2400,4600))}
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.lineCap='round';const kr=!gece();
  R=R.filter(f=>{f.t+=dt/f.s;const e=1-Math.pow(1-Math.min(1,f.t),2),X=f.X+(f.X2-f.X)*e,Y=f.Y+(f.Y2-f.Y)*e;const e0=Math.max(0,e-.11),X0=f.X+(f.X2-f.X)*e0,Y0=f.Y+(f.Y2-f.Y)*e0;x.strokeStyle=kr?'#ff9d1f':'#ffe08a';x.lineWidth=3;x.globalAlpha=.9;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X,Y);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X,Y,2.400,0,7);x.fill();if(f.t>=1){patla(f.X2,f.Y2,f.bu,f.tur);return false}return true});
  P=P.filter(p=>{p.t+=dt;const u=p.t/p.o;if(u>=1)return false;if(p.k===9){x.globalAlpha=(1-u)*.8;x.fillStyle='#fff';x.beginPath();x.arc(p.X,p.Y,p.b*(.4+u),0,7);x.fill();return true}
   if(p.k===5){const e=1-Math.pow(1-Math.min(1,p.t/.7),3),d=Math.max(0,u-.72)/.28;const X=p.X+(p.hx-p.X)*e,Y=p.Y+(p.hy-p.Y)*e+d*d*H*.12;x.globalAlpha=(1-d)*(.82+.18*Math.sin(p.t*9+p.hx));const ga=x.globalAlpha;x.fillStyle=kr?'#fff':p.r;x.globalAlpha=kr?ga:ga*.3;x.beginPath();x.arc(X,Y,p.b*(kr?1.450:2.300),0,7);x.fill();x.globalAlpha=ga;x.fillStyle=p.r;x.beginPath();x.arc(X,Y,p.b*1.100,0,7);x.fill();return true}
   const s=Math.pow(.13,dt);p.vx*=s;p.vy=p.vy*s+p.g*dt;const Xe=p.X,Ye=p.Y;p.X+=p.vx*dt;p.Y+=p.vy*dt;const a=u<.55?1:1-(u-.55)/.45,ti=u>.5&&Math.random()<.25?.35:1,tl=(p.k?.2:.13),kx=p.vx*tl,ky=p.vy*tl;
   x.globalAlpha=a*ti;if(kr){x.strokeStyle='#ffffffcc';x.lineWidth=p.b+2;x.beginPath();x.moveTo(p.X-kx,p.Y-ky);x.lineTo(p.X,p.Y);x.stroke()}else{x.globalAlpha=a*ti*.28;x.strokeStyle=p.r;x.lineWidth=p.b*3.400;x.beginPath();x.moveTo(p.X-kx,p.Y-ky);x.lineTo(p.X,p.Y);x.stroke();x.globalAlpha=a*ti}
   x.strokeStyle=p.r;x.lineWidth=p.b;x.beginPath();x.moveTo(p.X-kx,p.Y-ky);x.lineTo(p.X,p.Y);x.stroke();if(!kr){x.fillStyle='#fff';x.beginPath();x.arc(p.X,p.Y,p.b*.42,0,7);x.fill()}return true});
  if(sn!==null){const k=Math.min(1,(n-sayT)/220);x.globalAlpha=1;x.font=`800 ${Math.min(W*.4,H*.24)*(1.500-.5*k)}px Nunito,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=16;x.strokeStyle='#fff';x.strokeText(sn,W/2,H*.27);x.fillStyle='#d8202f';x.fillText(sn,W/2,H*.27)}
  x.globalAlpha=1;raf=requestAnimationFrame(ciz)}
 function kapat(){if(raf)cancelAnimationFrame(raf);raf=0;P=[];R=[];sn=null;if(c){c.remove();c=null}}
 function ac(){if(c||az()||!gun()||!acik())return;const h=$('scene').parentNode;c=document.createElement('canvas');c.id='havai';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';$('scene').after(c);x=c.getContext('2d');boy();const n=performance.now();son=n;if(!ev){ev=1;bas=n;if(now().getMonth()===0)setTimeout(()=>c&&sayi(String(now().getFullYear())),1500)}sir=n+350;raf=requestAnimationFrame(ciz);
  if(!h.dataset.ff){h.dataset.ff=1;h.addEventListener('pointerdown',e=>{if(!c||e.target.closest('button,.mascot'))return;const b=h.getBoundingClientRect(),Y=e.clientY-b.top;if(Y<H*.62)patla(e.clientX-b.left,Y,.85)},{passive:true})}}
 addEventListener('resize',()=>{if(c)boy()});setInterval(()=>{if(gun())ac()},700);
 return{ac,s:()=>({c:!!c,P:P.length,R:R.length,sn})}})();
const SEA_SAY={xmas:['메리 크리스마스!','Mutlu Noeller!','excited'],ny:['새해 복 많이 받으세요! 🎉','Mutlu yıllar!','excited']};
function renderHome(){try{renderSeason()}catch(e){}try{npShow(npCur);renderNameTag()}catch(e){}try{ONB.card()}catch(e){}
 const L=S.level,b=xpStart(L+1);let a=xpStart(L);if(S.xp<a)a=xpStart(levelOf(S.xp));
 $('mascot').innerHTML=art(S.lvF||S.level);petFit();if(S.lvF)evBak(700);
 $('cName').textContent=PN();
 $('cLv').textContent=LVN(S.lvF||L);
 $('xpText').parentNode.title=growthName()+' · '+t('nextGoal',L);
 $('xpText').textContent=t('xpLeft',Math.max(0,S.xp-a),b-a);
 $('xpBar').style.width=Math.max(0,Math.min(100,(S.xp-a)/(b-a)*100))+'%';
 $('xpText').className=(S.xp-a)/(b-a)>=.48?'ic':'';
 const lw=curLevel().words,ln=lw.filter(w=>status(w)==='ok').length;
 $('progSmall').textContent=`${S.lang==='ko'&&curLevel().nameKo?curLevel().nameKo:curLevel().name} · ${ln} / ${lw.length}`;
 $('progBar').style.width=(ln/lw.length*100)+'%';
 $('selLv').innerHTML=`<option value="__A0">${S.lang==='ko'?'A0 · 한글 (자음·모음)':'A0 · Hangıl (alfabe)'}</option>`+LEVELS.map(L=>`<option value="${esc(L.id)}"${L.id===S.lv?' selected':''}>${esc(S.lang==='ko'&&L.nameKo?L.nameKo:L.name)} · ${L.words.length}</option>`).join('');
 const units=curLevel().units;if(S.unit!=='all'&&!units.some(u=>u.key===S.unit))S.unit='all';
 $('selUnit').innerHTML=`<option value="all">${esc(t('allUnits'))}</option>`+units.map(u=>`<option value="${esc(u.key)}"${u.key===S.unit?' selected':''}>${esc(t('unitN',u.key))} · ${u.words.length}</option>`).join('')+(curLevel().trial?`<option disabled>🔒 ${esc(L2('Tam paket yakında','전체 버전은 곧 공개'))}${curLevel().full?` · +${curLevel().full-curLevel().words.length}`:''}</option>`:'');
 {const g=$('lvGrid');if(g){const ko=S.lang==='ko',tag={SAJA:'🆓',SOKDAM:'🆓',GWAN:'🆓',ONO:'🆓'};
  g.innerHTML=LEVELS.filter(L=>LGRP(L.id)===LGRP(S.lv)).map(L=>{const n=L.words.filter(w=>status(w)==='ok').length,nm=ko&&L.nameKo?L.nameKo:L.name;
   const sn=(L.trial||L.prem)?({SAJA:ko?'사자성어':'Dörtlü deyimler',SOKDAM:ko?'속담':'Atasözleri',GWAN:ko?'관용구':'Deyimler',ONO:ko?'의성어·의태어':'Yansıma sözcükler',TOPIK1:'TOPIK Ⅰ',TOPIK2:'TOPIK Ⅱ',HANJA:ko?'한자':'Hanca'}[L.id]||nm):nm;return `<button class="lvc${L.id===S.lv?' on':''}" type="button" data-lvc="${esc(L.id)}"><b>${esc(sn)}</b><small>${n} / ${L.words.length}${L.trial?`<span class="lt">🆓 ${ko?'체험':'deneme'}</span>`:L.prem?`<span class="lt lp">⭐ ${ko?'프리미엄':'Premium'}</span>`:''}</small><i><u style="width:${(n/L.words.length*100).toFixed(1)}%"></u></i></button>`}).join('');
  g.querySelectorAll('[data-lvc]').forEach(b=>b.onclick=()=>{const v=b.dataset.lvc;if(v==='__A0'){openHangul();return}S.lv=v;S.unit='all';save();renderHome()})}}
 {const tb=$('trialNote');if(tb){tb.hidden=!curLevel().trial;tb.innerHTML=curLevel().trial?L2(`🆓 <b>Ücretsiz deneme:</b> ${curLevel().trialTr}. 🎁 <u>Tam paketi deneme koduyla aç</u>`,`🆓 <b>무료 체험:</b> ${curLevel().trialKo}. 🎁 <u>체험 코드로 전체 열기</u>`):''}}
 $('bStart').textContent=t('quiz')+' →';$('bCards').textContent=t('cards');$('bYaz').textContent=S.lang==='ko'?'쓰기':'Yazma';
 {const due=dueIds().length;$('bReview').textContent=due?t('review',due):S.retry.length?L2('Tekrar ✓','복습 ✓'):t('review',0);$('bReview').disabled=!S.retry.length;$('bReview').classList.toggle('rvdone',!due&&!!S.retry.length)}
 renderDayPill();fbLabels();goalHomeCheer();renderScrollBtn();renderHmBtn();
 if(dqInviteOn()||hmInviteOn())setTimeout(()=>{if(!$('home').hidden&&!$('cheer').classList.contains('show'))cheer()},1400);
 setTab(HTAB);
}
$('selLv').onchange=e=>{if(e.target.value==='__A0'){e.target.value=S.lv;openHangul();return}S.lv=e.target.value;S.unit='all';save();renderHome()};
// ---------- A0 · Hangul: harfler, sesler ve örnek kelimeler ----------
const A0G=window.A0||[],A0L=[];A0G.forEach(G=>G.letters.forEach(L=>{L.g=G;A0L.push(L)}));
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
 JONG=['','ㄱ','ㄲ','ㄱㅅ','ㄴ','ㄴㅈ','ㄴㅎ','ㄷ','ㄹ','ㄹㄱ','ㄹㅁ','ㄹㅂ','ㄹㅅ','ㄹㅌ','ㄹㅍ','ㄹㅎ','ㅁ','ㅂ','ㅂㅅ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function jamo(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return[];return[CHO[Math.floor(c/588)],JUNG[Math.floor(c%588/28)],...JONG[c%28]]}
const hasL=(w,l)=>[...w].some(ch=>jamo(ch).includes(l));
const hiW=(w,l)=>[...w].map(ch=>jamo(ch).includes(l)?`<em>${esc(ch)}</em>`:esc(ch)).join('');
const isV=l=>JUNG.includes(l);
const shufA=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pickN=(arr,n,ex)=>shufA(arr.filter(x=>!ex.includes(x))).slice(0,n);
const sameKind=L=>A0L.filter(x=>isV(x.l)===isV(L.l));
// Hangıl bölümünün sesi hep Sun-hi (diğer seslerde tek ünlüler çok kısa ya da cihaza göre değişiyor)
const HSES='az:sunhi';
const sayA=t=>{try{speak(t,true,HSES)}catch(e){}try{const bd=$('hlBody'),b=bd&&([...bd.querySelectorAll('[data-say]')].find(x=>x.dataset.say===t)||bd.querySelector('.hbigsay')||$('hlesson').querySelector('.hbigsay'));if(b&&b.offsetParent)sayOn(b)}catch(e){}};
let HL=null;
const tipOf=L=>{try{const r=RV.items['tip:'+L.l];if(r&&r.st==='edit'&&r.tr)return r.tr}catch(e){}return L.tr};
function a0Stars(n){return '<span class="hst">'+[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')+'</span>'}
function openHangul(){S.a0=S.a0||{};renderHangul();show('hangul');$('hList').scrollTop=0;try{ONB.hangulBtn()}catch(e){}}
function renderHangul(){gtPre(A0L.map(x=>x.n),12,HSES);const ko=S.lang==='ko';S.a0=S.a0||{};
 $('hTitle').textContent=ko?'A0 · 한글':'A0 · Hangıl';
 $('hSub').textContent=ko?'글자를 눌러 소리와 단어를 배우고, 미니 퀴즈로 확인해요.':'Bir harfe dokun: sesini ve kelimelerini öğren, sonra mini testle pekiştir.';
 const tot=A0L.reduce((a,L)=>a+(S.a0[L.l]||0),0);$('hStars').innerHTML=`<i class="on"></i><b>${tot}</b><small>/ ${A0L.length*3}</small>`;
 const tab=['c','h','s'].includes(S.a0tab)?S.a0tab:'v',gs=A0G.filter(G=>G.id[0]===tab),cnt=k=>A0G.filter(G=>G.id[0]===k).reduce((a,G)=>a+G.letters.length,0),st=k=>A0G.filter(G=>G.id[0]===k).reduce((a,G)=>a+G.letters.reduce((b,L)=>b+(S.a0[L.l]||0),0),0);
 $('hTabs').innerHTML=[['v',ko?'모음':'Ünlüler','ㅏ'],['c',ko?'자음':'Ünsüzler','ㄱ'],['h',ko?'음절':'Hece','가'],['s',ko?'구조':'Yapı','닭']].map(([k,n,ic])=>`<button class="htab${k===tab?' on':''}" type="button" data-ht="${k}" aria-pressed="${k===tab}"><b lang="ko">${ic}</b><span>${n}</span><small>${k==='h'?'14':k==='s'?'9 · ⭐'+(typeof syTabStars==='function'?syTabStars():0):cnt(k)+' · ⭐'+st(k)}</small></button>`).join('');
 if(tab==='s'){$('hList').innerHTML=syHubHTML(ko);gtPre(Object.values(SY_EX),9,HSES);return}
 if(tab==='h'){$('hList').innerHTML=ganadaHTML(ko);gtPre(GANADA,14,HSES);return}
 $('hList').innerHTML=gs.map(G=>`<section class="hsec"><div class="hsh"><h3>${esc(ko?G.ko:G.tr)}</h3><button class="hsecq" type="button" data-gt="${G.id}">${ko?'단원 테스트':'Bölüm testi'}</button></div>
  <div class="hgrid">${G.letters.map(L=>`<button class="htile${S.a0[L.l]?' done':''}" type="button" data-l="${L.l}"><b lang="ko">${L.l}</b><small lang="ko">${esc(L.n)}</small>${a0Stars(S.a0[L.l]||0)}</button>`).join('')}</div></section>`).join('')}
function openLetter(l){$('hlesson').classList.remove('shake');const L=A0L.find(x=>x.l===l);if(!L)return;HL={L,G:L.g};show('hlesson');renderLearn();setTimeout(()=>sayA(L.n),120)}
function famNote(L,ko){const f=famOf(L.l);if(!f)return'';const R=FROLE[ko?'ko':'tr'],v='ㅏ';
 const ex=f.map((x,i)=>x?`<button class="hcmp${x===L.l?' me':''}" type="button" data-say="${syl(x,v)}"><b lang="ko">${x} · ${syl(x,v)}</b><small>${R[i]}</small></button>`:'').join('');
 return `<div class="hhom hfamn"><p>${ko?'소리가 아주 비슷한 삼형제예요! 모양으로 구분해요: 기본 → 획 하나 더(거센소리, 바람 세게) → 두 번(된소리, 힘주어)':'Sesleri çok yakın kardeşler! Şekilden ayırt et: temel → bir çizgi fazla (nefesli, güçlü hava) → iki kez (sert, gergin)'}</p><div>${ex}</div></div>`}
function homNote(L,ko){const sib=homSib(L);if(!sib.length)return'';const o=sib.map(x=>x.l).join(', ');
 const ex=[L,...sib].map(x=>x.w[0]).map(w=>`<button class="hcmp" type="button" data-say="${esc(w[0])}"><b lang="ko">${esc(w[0])}</b><small>${esc(w[1])}</small></button>`).join('');
 return `<div class="hhom"><p>${ko?`${o}와(과) 거의 같은 소리예요! 단어로 구분해서 외워요:`:`${o} ile neredeyse aynı ses! Kelimelerle ayırt ederek ezberle:`}</p><div>${ex}</div></div>`}
function renderLearn(){const L=HL.L,ko=S.lang==='ko',v=isV(L.l);gtPre([L.n,...L.w.map(w=>w[0])],0,HSES);
 $('hlProg').style.width='0%';$('hlCount').textContent='';
 $('hlBody').innerHTML=`<div class="hcard"><span class="qkind">${ko?(v?'모음':'자음'):(v?'Ünlü':'Ünsüz')} · ${esc(ko?L.g.ko:L.g.tr)}</span>
  <div class="hbig" lang="ko">${L.l}</div>
  <button class="hname" type="button" data-say="${esc(L.n)}">${SPK}<span lang="ko">${esc(L.n)}</span></button>
  <p class="htip">${esc(ko?L.ko:tipOf(L))}</p>${homNote(L,ko)}${famNote(L,ko)}</div>
  <h3 class="hwt">${ko?'이 글자가 들어간 단어 (눌러서 듣기)':'Bu harfin geçtiği kelimeler (dinlemek için dokun)'}</h3>
  <div class="hwords">${L.w.map(([w,t])=>`<button class="hword" type="button" data-say="${esc(w)}"><b lang="ko">${hiW(w,L.l)}</b><small>${esc(t)}</small>${SPK}</button>`).join('')}</div>
  <div class="hbtns"><button class="secondary" type="button" data-act="quiz">${ko?'퀴즈로 바로':'Teste geç'}</button><button class="primary" type="button" data-act="write">${ko?'써 보기':'Yazmayı dene'} →</button></div>`;
 $('hlBody').scrollTop=0}
// yazma ekranı: harfi vuruş vuruş yaz
function renderWrite(){const L=HL.L,ko=S.lang==='ko',st=STK[L.l];
 $('hlProg').style.width='0%';$('hlCount').textContent='';
 $('hlBody').innerHTML=`<div class="hcard wcard"><span class="qkind">${ko?'써 보기':'Yazma'} · <span lang="ko">${L.l}</span></span>
  <button class="hname" type="button" data-say="${esc(L.n)}">${SPK}<span lang="ko">${L.l} ${esc(L.n)}</span></button>
  <div class="wbox" id="wBox"></div><p class="hfb" id="hFb"></p></div>
  <div class="hbtns"><button class="secondary" type="button" data-act="wdemo">${ko?'순서 보기':'Sırayı göster'}</button><button class="secondary" type="button" data-act="wreset">${ko?'다시 쓰기':'Baştan yaz'}</button></div>
  <button class="primary hgo" type="button" data-act="quiz" id="wGo">${ko?'미니 퀴즈 시작':'Mini teste başla'} →</button>`;
 const fb=(t)=>$('hFb').innerHTML=t,n=st.length;
 fb(ko?`주황색 점에서 시작해 순서대로 써요 (1/${n})`:`Turuncu noktadan başla, sırayla yaz (1/${n})`);
 HL.w=mkWriter($('wBox'),st,{onStroke:(ok,k)=>{if(ok){if(k<n)fb(ko?`좋아요! 다음 획 (${k+1}/${n})`:`Güzel! Sıradaki çizgi (${k+1}/${n})`)}else fb(ko?'다시 한번! 주황색 점에서 시작해요':'Tekrar dene! Turuncu noktadan başla')},
  onDone:m=>{try{BGM.sfx('ok')}catch(e){}attend();sayA(L.n);fb(`<em>${ko?'완성! 잘 썼어요':'Tamamlandı! Harika yazdın'}</em>`);$('wGo').classList.add('pulse')}});
 $('hlBody').scrollTop=0}
// soru türleri: dinle → harf, harf → ses, eşleştir, birleştir, kelimedeki harf, eksik hece, dinle → kelime, dikte (yaz)
const syl=(c,v,j=0)=>String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+j);
const rndOf=s=>s[Math.floor(Math.random()*s.length)];
const poolOf=(L,n)=>L.g.letters.length>n?L.g.letters:sameKind(L);
// bugün aynı okunan ünlüler: sesle ayırt edilemez → ses sorularında birlikte seçenek olmaz
const HOM=[['ㅐ','ㅔ'],['ㅒ','ㅖ'],['ㅙ','ㅞ','ㅚ']];
const homOf=l=>HOM.find(g=>g.includes(l))||[l];
const homSib=L=>homOf(L.l).filter(x=>x!==L.l).map(x=>A0L.find(y=>y.l===x)).filter(Boolean);
const same=(a,b)=>homOf(a).includes(b);
// ünsüz aileleri: yumuşak / nefesli / sert (ㄷ ㅌ ㄸ) — sesleri çok yakın → ses sorularında birlikte seçenek olmaz
const FAM=[['ㄱ','ㅋ','ㄲ'],['ㄷ','ㅌ','ㄸ'],['ㅂ','ㅍ','ㅃ'],['ㅈ','ㅊ','ㅉ'],['ㅅ',null,'ㅆ']];
const famOf=l=>FAM.find(f=>f.includes(l));
const sameFam=(a,b)=>{const f=famOf(a);return!!f&&a!==b&&f.includes(b)};
// ㅒ/ㅖ: kelime az ve ayırt etmek çok zor → yazılış sorusu yok (yalnızca ses sorularında birlikte çıkmazlar)
const canSpell=L=>false;// sesteş ünlüler için ayırt etme sorusu yok (ㅐ/ㅔ, ㅒ/ㅖ, ㅙ/ㅞ/ㅚ)
// ex: hariç; seçilenlerin hiçbiri birbirinin "sesteşi" değil
function pickD(arr,n,ex){const out=[];for(const x of shufA(arr.filter(y=>!ex.includes(y)))){if(out.length>=n)break;if(ex.concat(out).some(y=>same(y.l,x.l)||sameFam(y.l,x.l)))continue;out.push(x)}return out}
// kelimenin sesi (sesteş ünlüleri tek biçime indir)
const sndOf=w=>[...w].map(ch=>{const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return ch;const v=JUNG[Math.floor(c%588/28)],h=homOf(v)[0];return String.fromCharCode(0xAC00+(Math.floor(c/588)*21+JUNG.indexOf(h))*28+c%28)}).join('');
function qHearL(L){return{t:'hearL',L,say:L.n,opts:shufA([L,...pickD(poolOf(L,3),3,[L])]).map(x=>({lab:x.l,ok:x===L}))}}
function qSeeL(L){return{t:'seeL',L,opts:shufA([L,...pickD(poolOf(L,2),2,[L])]).map(x=>({say:x.n,ok:x===L}))}}
function qFind(L,w){const pool=sameKind(L).filter(x=>!hasL(w[0],x.l));return{t:'find',L,w,say:w[0],opts:shufA([L,...pickN(pool,3,[L])]).map(x=>({lab:x.l,ok:x===L}))}}
function qHearW(L,w){const all=L.g.letters.flatMap(x=>x.w).filter(y=>y[0]!==w[0]&&sndOf(y[0])!==sndOf(w[0]));
 const near=all.map(y=>[Math.abs(y[0].length-w[0].length)+Math.random()*1.5,y]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(x=>x[1]);
 return{t:'hearW',L,w,say:w[0],opts:shufA([w,...pickN(near,3,[])]).map(y=>({lab:y[0],ok:y===w}))}}
// ünsüz + ünlü = hece
function sylFor(L){return isV(L.l)?{c:rndOf('ㄱㄴㄷㅁㅂㅅㅈㅎ'),v:L.l}:{c:L.l,v:rndOf('ㅏㅓㅗㅜㅣ')}}
function qComb(L){const{c,v}=sylFor(L),ans=syl(c,v),others=pickN(poolOf(L,3),3,[L]).map(x=>isV(L.l)?syl(c,x.l):syl(x.l,v));
 return{t:'comb',L,parts:[c,v],hi:isV(L.l)?1:0,ans,opts:shufA([ans,...others]).map(s=>({lab:s,ok:s===ans}))}}
// eksik hece: kelimede harfin geçtiği hece boş
function qMiss(L,w){const ss=[...w[0]];if(ss.length<2)return qReadW(L,w);
 const idx=ss.findIndex(ch=>{const j=jamo(ch);return isV(L.l)?j[1]===L.l:j[0]===L.l});if(idx<0)return qHearW(L,w);
 const c=ss[idx].charCodeAt(0)-0xAC00,cho=Math.floor(c/588),jung=Math.floor(c%588/28),jong=c%28;
 const mk=x=>String.fromCharCode(0xAC00+((isV(L.l)?cho*21+JUNG.indexOf(x.l):CHO.indexOf(x.l)*21+jung))*28+jong);
 const ans=ss[idx],others=pickD(poolOf(L,3),3,[L]).map(mk).filter(s=>s!==ans);
 return{t:'miss',L,w,idx,say:w[0],opts:shufA([ans,...others]).map(s=>({lab:s,ok:s===ans}))}}
// harfin geçtiği heceyi başka harflerle değiştir (eksik hece / okuma)
function varOf(L,w){const ss=[...w[0]];const idx=ss.findIndex(ch=>{const j=jamo(ch);return isV(L.l)?j[1]===L.l:j[0]===L.l});if(idx<0)return null;
 const c=ss[idx].charCodeAt(0)-0xAC00,cho=Math.floor(c/588),jung=Math.floor(c%588/28),jong=c%28;
 const mk=x=>String.fromCharCode(0xAC00+((isV(L.l)?cho*21+JUNG.indexOf(x.l):CHO.indexOf(x.l)*21+jung))*28+jong);
 return{ss,idx,mk,others:pickD(poolOf(L,3),3,[L]).map(mk).filter(x=>x!==ss[idx])}}
// dinle → hece seç (가/거/고/구 gibi benzer sesler)
function qHearS(L){const{c,v}=sylFor(L),ans=syl(c,v),others=pickD(poolOf(L,3),3,[L]).map(x=>isV(L.l)?syl(c,x.l):syl(x.l,v));
 return{t:'hearS',L,parts:[c,v],ans,say:ans,opts:shufA([ans,...others]).map(x=>({lab:x,ok:x===ans}))}}
// kelimeyi oku → doğru okunuşu seç (나비 / 너비 / 노비)
function qReadW(L,w){const r=varOf(L,w);if(!r||!r.others.length)return qHearW(L,w);
 const alts=r.others.slice(0,2).map(x=>r.ss.map((ch,i)=>i===r.idx?x:ch).join(''));
 return{t:'readW',L,w,opts:shufA([w[0],...alts]).map(x=>({say:x,ok:x===w[0]}))}}
const SPBAD=['뒈지','왜국'];// kaba ya da hoş olmayan kelimeye denk gelen yanlış seçenekler
// sesteş ünlü: anlamdan doğru yazılışı seç (개 köpek / 게 yengeç)
function qSpell(L,w){const sib=homSib(L);if(!sib.length)return qHearS(L);const r=varOf(L,w);if(!r)return qHearS(L);
 const alts=sib.map(x=>r.ss.map((ch,i)=>i===r.idx?r.mk(x):ch).join('')).filter(x=>x!==w[0]&&!SPBAD.includes(x));
 return{t:'spell',L,w,say:w[0],opts:shufA([w[0],...alts]).map(x=>({lab:x,ok:x===w[0]}))}}
// ünsüz ailesi: sesle değil şekille/kuralla ayırt et (ㄷ + çizgi = ㅌ, ㄷ çift = ㄸ)
const FROLE={tr:['yumuşak','nefesli','sert'],ko:['예사소리','거센소리','된소리']};
function qFam(L){const f=famOf(L.l);if(!f)return qHearS(L);const me=f.indexOf(L.l),ko=S.lang==='ko',R=FROLE[ko?'ko':'tr'],base=f[0];
 let ask,ans,prompt;
 if(me===0){ans=rndOf([f[1],f[2]].filter(Boolean));const r=f.indexOf(ans);prompt=ko?`<b lang="ko">${base}</b>의 ${R[r]}는? ${r===1?'(획 하나 더, 바람 세게)':'(두 번 겹쳐 쓰기)'}`:`<b lang="ko">${base}</b> harfinin ${R[r]} hâli hangisi? ${r===1?'(bir çizgi fazla, güçlü hava)':'(iki kez yazılır)'}`}
 else{ans=base;prompt=ko?`<b lang="ko">${L.l}</b>의 ${R[0]}(기본 글자)는?`:`<b lang="ko">${L.l}</b> harfinin ${R[0]} (temel) hâli hangisi?`}
 const others=shufA(f.filter(x=>x&&x!==ans&&x!==(me===0?base:L.l))).concat(shufA('ㄴㄹㅁㅇㅎ'.split('')).slice(0,3)).slice(0,3);
 const rowW=f.map((x,i)=>x?`<span><b lang="ko">${x}</b><small>${R[i]}</small></span>`:'').join('');
 return{t:'fam',L,prompt,say:null,ans,row:rowW,fb:`<span class="hfam">${rowW}</span>`,fsay:syl(ans,'ㅏ'),opts:shufA([ans,...others]).map(x=>({lab:x,ok:x===ans}))}}
function qMatch(L){const lets=[L,...pickD(poolOf(L,3),3,[L])];return{t:'match',L,lets:shufA(lets),auds:shufA(lets)}}
function qDict(L){const{c,v}=sylFor(L),ans=syl(c,v);return{t:'dict',L,parts:[c,v],ans,say:ans}}
const qSays=q=>q?[q.say,q.ans,q.w&&q.w[0],q.L&&q.L.n,...(q.opts||[]).map(o=>o.say),...(q.auds||[]).map(x=>x.n)]:[];
function startLetterQuiz(){const L=HL.L,W=shufA(L.w),w=i=>W[i%W.length];
 HL.qs=famOf(L.l)?[qHearL(L),qSeeL(L),qMatch(L),qHearS(L),qFam(L),qReadW(L,w(0)),qMiss(L,w(1)),qDict(L)]:canSpell(L)?[qHearL(L),qSeeL(L),qMatch(L),qSpell(L,w(0)),qReadW(L,w(1)),qSpell(L,w(2)),qHearW(L,w(3)),qDict(L)]:[qHearL(L),qSeeL(L),qMatch(L),qHearS(L),qReadW(L,w(0)),qMiss(L,w(1)),qHearW(L,w(2)),qDict(L)];HL.i=0;HL.score=0;renderQ()}
function startGroupTest(id){const G=A0G.find(g=>g.id===id);if(!G)return;HL={G,L:null};const mk=[qHearL,qHearS,qReadW,qMiss,qHearW,qSeeL,qMatch,qDict];
 HL.qs=Array.from({length:10},(_,i)=>{const L=G.letters[Math.floor(Math.random()*G.letters.length)],w=L.w[Math.floor(Math.random()*L.w.length)];const f=mk[i%mk.length];return(canSpell(L)&&(f===qHearS||f===qMiss)?qSpell:f)(L,w)});
 HL.qs=shufA(HL.qs);HL.i=0;HL.score=0;show('hlesson');renderQ()}
// ---- Hangıl yazma: vuruş sırası (100×100 kutu, her vuruş bir çizgi) — Hanzi Writer benzeri ----
const OC=(cx,cy,r)=>{const p=[];for(let i=0;i<=28;i++){const a=-Math.PI/2-i*2*Math.PI/28;p.push([+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)])}return p};
const STK={
 'ㅏ':[[[45,10],[45,90]],[[45,50],[72,50]]],'ㅓ':[[[28,50],[55,50]],[[55,10],[55,90]]],'ㅗ':[[[50,38],[50,64]],[[14,64],[86,64]]],
 'ㅜ':[[[14,40],[86,40]],[[50,40],[50,72]]],'ㅡ':[[[14,52],[86,52]]],'ㅣ':[[[50,10],[50,90]]],
 'ㅑ':[[[40,10],[40,90]],[[40,38],[66,38]],[[40,62],[66,62]]],'ㅕ':[[[30,38],[56,38]],[[30,62],[56,62]],[[56,10],[56,90]]],
 'ㅛ':[[[38,38],[38,64]],[[62,38],[62,64]],[[14,64],[86,64]]],'ㅠ':[[[14,40],[86,40]],[[38,40],[38,72]],[[62,40],[62,72]]],
 'ㅐ':[[[34,10],[34,90]],[[34,50],[54,50]],[[62,8],[62,92]]],'ㅔ':[[[22,50],[44,50]],[[44,10],[44,90]],[[66,8],[66,92]]],
 'ㅒ':[[[30,10],[30,90]],[[30,38],[50,38]],[[30,62],[50,62]],[[62,8],[62,92]]],'ㅖ':[[[20,38],[40,38]],[[20,62],[40,62]],[[40,10],[40,90]],[[64,8],[64,92]]],
 'ㅘ':[[[30,44],[30,62]],[[8,62],[52,62]],[[66,10],[66,90]],[[66,50],[86,50]]],
 'ㅙ':[[[24,44],[24,62]],[[5,62],[44,62]],[[56,10],[56,90]],[[56,50],[72,50]],[[80,8],[80,92]]],
 'ㅚ':[[[34,44],[34,62]],[[10,62],[60,62]],[[74,10],[74,90]]],
 'ㅝ':[[[8,40],[50,40]],[[29,40],[29,70]],[[54,54],[68,54]],[[70,10],[70,90]]],
 'ㅞ':[[[5,40],[44,40]],[[24,40],[24,70]],[[47,54],[60,54]],[[62,10],[62,90]],[[80,8],[80,92]]],
 'ㅟ':[[[10,40],[58,40]],[[34,40],[34,72]],[[74,10],[74,90]]],'ㅢ':[[[10,55],[58,55]],[[74,10],[74,90]]],
 'ㄱ':[[[20,24],[76,24],[76,86]]],'ㄴ':[[[24,18],[24,76],[82,76]]],'ㄷ':[[[22,24],[76,24]],[[22,24],[22,76],[80,76]]],
 'ㄹ':[[[20,18],[76,18],[76,48]],[[20,48],[76,48]],[[20,48],[20,82],[80,82]]],
 'ㅁ':[[[22,22],[22,78]],[[22,22],[78,22],[78,78]],[[22,78],[78,78]]],
 'ㅂ':[[[26,14],[26,86]],[[74,14],[74,86]],[[26,48],[74,48]],[[26,86],[74,86]]],
 'ㅅ':[[[50,16],[18,86]],[[47,46],[84,86]]],'ㅇ':[OC(50,52,32)],
 'ㅈ':[[[22,22],[72,22],[22,86]],[[47,52],[84,86]]],'ㅊ':[[[40,8],[60,15]],[[22,30],[72,30],[22,90]],[[47,58],[84,90]]],
 'ㅋ':[[[20,24],[76,24],[76,86]],[[20,55],[76,55]]],'ㅌ':[[[24,20],[76,20]],[[24,48],[72,48]],[[24,20],[24,78],[80,78]]],
 'ㅍ':[[[14,22],[86,22]],[[36,22],[36,76]],[[64,22],[64,76]],[[10,78],[90,78]]],
 'ㅎ':[[[40,6],[60,13]],[[16,27],[84,27]],OC(50,63,21)],
 'ㄲ':[[[8,24],[44,24],[44,86]],[[56,24],[92,24],[92,86]]],
 'ㄸ':[[[8,24],[44,24]],[[8,24],[8,76],[46,76]],[[56,24],[92,24]],[[56,24],[56,76],[94,76]]],
 'ㅃ':[[[8,14],[8,86]],[[42,14],[42,86]],[[8,48],[42,48]],[[8,86],[42,86]],[[58,14],[58,86]],[[92,14],[92,86]],[[58,48],[92,48]],[[58,86],[92,86]]],
 'ㅆ':[[[28,16],[8,86]],[[26,46],[46,86]],[[74,16],[54,86]],[[72,46],[94,86]]],
 'ㅉ':[[[6,22],[42,22],[6,86]],[[24,52],[46,86]],[[54,22],[90,22],[54,86]],[[72,52],[94,86]]]};
// yumuşak çizgiler: köşeler hafif yuvarlak; ㅅ ㅈ ㅊ bacakları ve ünlünün solundaki ㄱ ㅋ kavisli iner
const BZ=(a,b,c,d,n=16)=>Array.from({length:n},(_,i)=>{const t=(i+1)/n,u=1-t;return[0,1].map(k=>+(u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]).toFixed(2))}),
 Q2=(a,c,d,n)=>BZ(a,[0,1].map(k=>a[k]+(c[k]-a[k])*2/3),[0,1].map(k=>d[k]+(c[k]-d[k])*2/3),d,n),
 RND=(p,r)=>{const o=[p[0]];for(let i=1;i<p.length-1;i++){const b=p[i],to=q=>{const l=Math.hypot(q[0]-b[0],q[1]-b[1]),k=Math.min(r,l*.35)/l;return[b[0]+(q[0]-b[0])*k,b[1]+(q[1]-b[1])*k]},A=to(p[i-1]),B=to(p[i+1]);o.push(A,...Q2(A,b,B,6))}o.push(p[p.length-1]);return o},
 GK=(x0,x1,y0,y1,e)=>[[x0,y0],[x1-5,y0],...Q2([x1-5,y0],[x1,y0],[x1,y0+7],6),...BZ([x1,y0+7],[x1-1,y0+(y1-y0)*.52],[x0+(x1-x0)*.66,y0+(y1-y0)*.82],[e,y1],20)],// ㄱ: yatay, sonra kavisli iniş
 CLOSED=p=>p.length>9&&Math.hypot(p[0][0]-p[p.length-1][0],p[0][1]-p[p.length-1][1])<plen(p)*.04;
(()=>{const leg=(p,k)=>{const[a,b]=p,dx=b[0]-a[0],dy=b[1]-a[1];return[a,...Q2(a,[a[0]+dx*k,a[1]+dy*(1-k)],b,14)]},jl=p=>{const[a,b,c]=p,dx=c[0]-b[0],dy=c[1]-b[1],B=[b[0]+dx*.07,b[1]+dy*.07],A=[b[0]-5,b[1]];return[a,A,...Q2(A,b,B,6),...Q2(B,[b[0]+dx*.34,b[1]+dy*.62],c,16)]};
 for(const k in STK)STK[k]=STK[k].map((p,i)=>p.length>9?p:'ㅅㅆ'.includes(k)?leg(p,i%2?.36:.3):'ㅈㅊㅉ'.includes(k)?(p.length===3?jl(p):p[1][1]-p[0][1]>20?leg(p,.38):p):p.length>2?RND(p,7):p)})();
const pd=p=>p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
const plen=p=>{let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s};
function resample(p,n){const L=plen(p);if(!L)return Array(n).fill(p[0]);const out=[p[0]];let acc=0,j=1,step=L/(n-1),prev=p[0];
 for(let k=1;k<n;k++){const target=step*k;while(j<p.length){const seg=Math.hypot(p[j][0]-prev[0],p[j][1]-prev[1]);if(acc+seg>=target-1e-9){const t=seg?(target-acc)/seg:0;prev=[prev[0]+(p[j][0]-prev[0])*t,prev[1]+(p[j][1]-prev[1])*t];acc=target;out.push(prev);break}acc+=seg;prev=p[j];j++}if(out.length<=k)out.push(p[p.length-1])}return out}
function dSeg(q,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((q[0]-a[0])*dx+(q[1]-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dy)}
const dPoly=(q,p)=>{let m=1e9;for(let i=1;i<p.length;i++)m=Math.min(m,dSeg(q,p[i-1],p[i]));return p.length===1?Math.hypot(q[0]-p[0][0],q[1]-p[0][1]):m};
function strokeOk(U,T,sc,loose){const k=loose?1.45:1,ru0=resample(U,20),rt=resample(T,20),closed=Math.hypot(T[0][0]-T[T.length-1][0],T[0][1]-T[T.length-1][1])<3;
 const lu=plen(U),lt=plen(T);if(lu<lt*(loose?.35:.45)||lu>lt*(loose?2.8:2.2)+10)return false;
 // konum toleransı: çizginin ağırlık merkezini hedefe kaydır (şekil ve yön önemli, birkaç birim kayma önemli değil)
 const cen=p=>p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]),cu=cen(ru0),ct=cen(rt),off=Math.hypot(cu[0]-ct[0],cu[1]-ct[1]);
 if(off>(loose?30:16))return false;const dx=ct[0]-cu[0],dy=ct[1]-cu[1],ru=ru0.map(q=>[q[0]+dx,q[1]+dy]),Us=U.map(q=>[q[0]+dx,q[1]+dy]);
 if(!closed){const vu=[ru[19][0]-ru[0][0],ru[19][1]-ru[0][1]],vt=[rt[19][0]-rt[0][0],rt[19][1]-rt[0][1]],nu=Math.hypot(...vu),nt=Math.hypot(...vt);if(nu>4&&nt>4&&(vu[0]*vt[0]+vu[1]*vt[1])/(nu*nt)<(loose?.75:.82))return false}
 if(!closed&&(Math.hypot(ru[0][0]-rt[0][0],ru[0][1]-rt[0][1])>22*k||Math.hypot(ru[19][0]-rt[19][0],ru[19][1]-rt[19][1])>22*k))return false;
 const au=ru.reduce((a,q)=>a+dPoly(q,T),0)/20,at=rt.reduce((a,q)=>a+dPoly(q,Us),0)/20;return au<11*k&&at<13*k}
// hece düzeni: ünsüz + ünlü kutuları
const box=(p,b)=>p.map(([x,y])=>[b[0]+x/100*(b[2]-b[0]),b[1]+y/100*(b[3]-b[1])]);
function sylStrokes(c,v){const H='ㅗㅛㅜㅠㅡ',V='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ';let bc,bv;
 if(V.includes(v)){bc=[5,15,50,85];bv=[38,0,100,100]}else if(H.includes(v)){bc=[20,2,80,50];bv=[0,28,100,100]}else{bc=[5,4,48,44];bv=[0,30,100,100]}
 return{st:((V.includes(v)&&YV_X[{'ㄱ':'g','ㅋ':'k','ㄲ':'G'}[c]])||STK[c]).map(s=>box(s,bc)).concat(STK[v].map(s=>box(s,bv))),sc:.62}}
function mkWriter(host,strokes,opt={}){const NS='http://www.w3.org/2000/svg',sc=opt.sc||1,outline=opt.outline!==false;
 host.innerHTML=`<svg class="wsvg" viewBox="0 0 100 100" role="img" aria-label="yazma alanı"><path class="wgrid" d="M50 0V100M0 50H100"/><g class="wg${outline?'':' off'}">${strokes.map(s=>`<path d="${pd(s)}"/>`).join('')}</g><g class="wd"></g><g class="wdemo"></g><g class="wh"></g><path class="wu" d=""/></svg>`;
 const svg=host.querySelector('svg'),gd=svg.querySelector('.wd'),gh=svg.querySelector('.wh'),gdm=svg.querySelector('.wdemo'),wu=svg.querySelector('.wu'),gg=svg.querySelector('.wg');
 let k=0,miss=0,tot=0,pts=null,on=false,locked=false,dT=[];
 const hint=()=>{if(k>=strokes.length){gh.innerHTML='';return}const s=strokes[k][0];gh.innerHTML=`<circle cx="${s[0]}" cy="${s[1]}" r="4.6"/><text x="${s[0]}" y="${s[1]+1.9}">${k+1}</text>`};
 const drawPath=(g,p,cls,dur)=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',pd(p));if(cls)e.setAttribute('class',cls);g.append(e);
  if(dur){const L=e.getTotalLength();e.style.strokeDasharray=L;e.style.strokeDashoffset=L;e.getBoundingClientRect();e.style.transition=`stroke-dashoffset ${dur}s ease-out`;e.style.strokeDashoffset=0}return e};
 const P=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
 svg.addEventListener('pointerdown',e=>{if(locked||k>=strokes.length)return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}pts=[P(e)];wu.setAttribute('d','');e.preventDefault()});
 svg.addEventListener('pointermove',e=>{if(!on)return;pts.push(P(e));wu.setAttribute('d',pd(pts));e.preventDefault()});
 const up=()=>{if(!on)return;on=false;if(plen(pts)<4){wu.setAttribute('d','');return}
  if(strokeOk(pts,strokes[k],sc,!!opt.loose)){drawPath(gd,strokes[k],'',.3);wu.setAttribute('d','');k++;miss=0;hint();opt.onStroke&&opt.onStroke(true,k,strokes.length);
   if(k===strokes.length){locked=true;svg.classList.add('done');opt.onDone&&opt.onDone(tot)}}
  else{tot++;miss++;wu.classList.add('bad');setTimeout(()=>{wu.classList.remove('bad');wu.setAttribute('d','')},380);
   if(miss>=2){const f=drawPath(gdm,strokes[k],'wflash',.6);setTimeout(()=>f.remove(),1300)}opt.onStroke&&opt.onStroke(false,k,strokes.length)}};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 const api={reset(){dT.forEach(clearTimeout);dT=[];k=0;miss=0;tot=0;locked=false;gd.innerHTML='';gdm.innerHTML='';svg.classList.remove('done');hint();gg.classList.toggle('off',!outline)},
  demo(){api.reset();locked=true;gh.innerHTML='';strokes.forEach((s,i)=>dT.push(setTimeout(()=>drawPath(gdm,s,'wdm',.45),i*600)));dT.push(setTimeout(()=>{gdm.innerHTML='';locked=false;hint()},strokes.length*600+700))},
  reveal(){gg.classList.remove('off')},get misses(){return tot},get count(){return strokes.length}};
 hint();return api}
function renderQ(){$('hlesson').classList.remove('shake');const q=HL.qs[HL.i],ko=S.lang==='ko',n=HL.qs.length;gtPre([...qSays(q),...qSays(HL.qs[HL.i+1])],0,HSES);
 $('hlProg').style.width=(HL.i/n*100)+'%';$('hlCount').textContent=`${HL.i+1} / ${n}`;
 const ins={hearL:ko?'소리를 듣고 글자를 고르세요':'Dinle ve harfi seç',seeL:ko?'이 글자는 어떻게 읽을까요? 들어 보고 고르세요':'Bu harf nasıl okunur? Dinleyip seç',
  find:ko?'이 단어에 들어 있는 글자는?':'Bu kelimede hangi harf var?',hearW:ko?'소리를 듣고 단어를 고르세요':'Dinle ve kelimeyi seç',
  comb:ko?'합치면 어떤 글자가 될까요?':'Birleştir: hangi hece olur?',miss:ko?'들어 보고 빈칸에 들어갈 글자를 고르세요':'Dinle ve boş heceyi bul',
  match:ko?'소리를 먼저 눌러 듣고, 그 소리의 글자를 고르세요':'Önce bir sese dokun ve dinle, sonra o sesin harfini seç',
  spell:ko?'뜻을 보고 맞는 철자를 고르세요 (소리는 같아요!)':'Anlamına bak, doğru yazılışı seç (sesleri aynı!)',hearS:ko?'소리를 듣고 글자를 고르세요':'Dinle ve heceyi seç',readW:ko?'이 단어는 어떻게 읽을까요? 들어 보고 고르세요':'Bu kelime nasıl okunur? Dinleyip seç',
  dict:ko?'들리는 글자를 손가락으로 써 보세요':'Duyduğun heceyi parmağınla yaz',fam:ko?'소리 말고 모양으로! 자음 삼형제':'Sesle değil şekille! Ünsüz kardeşler'}[q.t];
 HL.lock=false;HL.sel=null;HL.m=null;
 if(q.t==='match'){HL.m={l:null,r:null,done:0,miss:0};
  $('hlBody').innerHTML=`<div class="hcard q"><p class="qins">${ins}</p><div class="hmatch"><div>${q.auds.map((x,i)=>`<button class="hmbtn hmR" type="button" data-mr="${i}" aria-label="${ko?'소리':'ses'} ${i+1}">${SPK}<span>${i+1}</span></button>`).join('')}</div>
   <div class="hmlets">${q.lets.map((x,i)=>`<button class="hmbtn hmL" type="button" data-ml="${i}" lang="ko">${x.l}</button>`).join('')}</div></div><p class="hfb" id="hFb"></p></div>`;return}
 if(q.t==='dict'){
  $('hlBody').innerHTML=`<div class="hcard q dict"><p class="qins">${ins}</p><button class="hbigsay sm" type="button" data-say="${esc(q.say)}" aria-label="${ko?'다시 듣기':'Tekrar dinle'}">${SPK}</button>
   <div class="wbox" id="wBox"></div><p class="hfb" id="hFb"></p></div>
   <div class="hbtns"><button class="secondary" type="button" data-act="wreset">${ko?'다시 쓰기':'Baştan yaz'}</button><button class="secondary" type="button" data-act="wgive">${ko?'모르겠어요':'Bilmiyorum'}</button></div>`;
  const ss=sylStrokes(q.parts[0],q.parts[1]);if(homOf(q.parts[1]).length>1)$('hlBody').querySelector('.qins').insertAdjacentHTML('afterend',`<p class="hhint">${ko?'모음':'Ünlü'}: <b lang="ko">${q.parts[1]}</b></p>`);$('hFb').textContent=ko?'획 순서대로 써요. 틀리면 힌트가 나와요':'Çizgi sırasıyla yaz; yanlışta ipucu çıkar';
  HL.w=mkWriter($('wBox'),ss.st,{sc:ss.sc,outline:false,loose:true,onDone:m=>{if(HL.lock)return;HL.lock=true;hResult(q,m<=3,`<span lang="ko">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span> · ${m<=3?(ko?'잘 썼어요!':'Güzel yazdın!'):(ko?'완성했어요! 다음엔 더 정확하게':'Tamamladın! Bir dahakine daha az hata')}`,q.ans)}});
  setTimeout(()=>sayA(q.say),120);return}
 let top='';
 if(q.t==='hearL'||q.t==='hearW'||q.t==='hearS')top=`<button class="hbigsay" type="button" data-say="${esc(q.say)}" aria-label="${ko?'다시 듣기':'Tekrar dinle'}">${SPK}</button>`;
 else if(q.t==='seeL')top=`<div class="hbig" lang="ko">${q.L.l}</div>`;
 else if(q.t==='fam')top=`<p class="hfamq">${q.prompt}</p>`;
 else if(q.t==='spell')top=`<div class="hqword hspm">${esc(q.w[1])}</div><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinle'}">${SPK}</button>`;
 else if(q.t==='readW')top=`<div class="hqword" lang="ko">${esc(q.w[0])}</div><span class="hmean">${esc(q.w[1])}</span>`;
 else if(q.t==='comb')top=`<div class="hcomb" lang="ko"><b class="${q.hi===0?'hl':''}">${q.parts[0]}</b><i>+</i><b class="${q.hi===1?'hl':''}">${q.parts[1]}</b><i>=</i><b class="qm">?</b></div>`;
 else if(q.t==='miss')top=`<div class="hqword" lang="ko">${[...q.w[0]].map((ch,i)=>i===q.idx?'<span class="hblank">?</span>':esc(ch)).join('')}</div><span class="hmean">${esc(q.w[1])}</span><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinle'}">${SPK}</button>`;
 else top=`<div class="hqword" lang="ko">${esc(q.w[0])}</div><span class="hmean">${esc(q.w[1])}</span><button class="say sm" type="button" data-say="${esc(q.w[0])}" aria-label="${ko?'듣기':'Dinle'}">${SPK}</button>`;
 const aud=q.t==='seeL'||q.t==='readW';const opts=q.opts.map((o,i)=>aud?`<button class="answer haud" type="button" data-i="${i}">${SPK}<span>${i+1}</span></button>`
  :`<button class="answer hopt${q.t==='hearW'||q.t==='spell'?' wd':''}" type="button" data-i="${i}" lang="ko">${esc(o.lab)}</button>`).join('');
 $('hlBody').innerHTML=`<div class="hcard q"><p class="qins">${ins}</p>${top}<p class="hfb" id="hFb"></p></div>
  <div class="answers h${q.opts.length}">${opts}</div>${aud?`<button class="primary hgo" type="button" data-act="pick" disabled>${ko?'이 소리예요':'Bu ses'}</button>`:''}`;
 if(q.say)setTimeout(()=>sayA(q.say),120)}
function hResult(q,ok,fb,say){attend();if(ok){HL.score++;try{BGM.sfx('ok')}catch(e){}}else{try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');s.addEventListener('animationend',()=>s.classList.remove('shake'),{once:true})}
 $('hFb').innerHTML=fb;if(say)setTimeout(()=>sayA(say),250);
 setTimeout(()=>{if(!HL||HL.qs[HL.i]!==q)return;HL.i++;HL.i<HL.qs.length?renderQ():hFinish()},ok?1600:2600)}
function hAnswer(i){if(HL.lock||i==null)return;const q=HL.qs[HL.i],o=q.opts[i],L=q.L;HL.lock=true;
 [...$('hlBody').querySelectorAll('.answer')].forEach((b,k)=>{if(q.opts[k].ok)b.classList.add('ok');else if(k===i)b.classList.add('no');b.disabled=true});
 const pk=$('hlBody').querySelector('[data-act="pick"]');if(pk)pk.disabled=true;
 let fb=`<b lang="ko">${L.l}</b> = <span lang="ko">${esc(L.n)}</span>`+(q.w?` · <span lang="ko">${hiW(q.w[0],L.l)}</span> <small>${esc(q.w[1])}</small>`:''),say=q.w?q.w[0]:L.n;
 if(q.t==='fam'){fb=q.fb;say=q.fsay}
 else if(q.t==='comb'||q.t==='hearS'){fb=`<span lang="ko">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span>`;say=q.ans}
 if(q.t==='miss'){const b=$('hlBody').querySelector('.hblank');if(b){b.textContent=[...q.w[0]][q.idx];b.classList.add('in')}}
 hResult(q,o.ok,fb,say)}
function hMatchTap(side,i){const q=HL.qs[HL.i],m=HL.m;if(!m||HL.lock)return;const ko=S.lang==='ko';
 const btn=$('hlBody').querySelector(side==='l'?`[data-ml="${i}"]`:`[data-mr="${i}"]`);if(!btn||btn.disabled)return;
 if(side==='r'){sayA(q.auds[i].n);m.r=i;$('hlBody').querySelectorAll('.hmR').forEach(b=>b.classList.toggle('sel',b===btn));$('hlBody').querySelector('.hmlets').classList.add('ready');$('hFb').textContent='';return}
 if(m.r==null){$('hFb').textContent=ko?'먼저 왼쪽 소리를 눌러 들어 보세요':'Önce soldaki bir sese dokun ve dinle';const r=$('hlBody').querySelector('.hmR:not(:disabled)');if(r){r.classList.remove('nudge');void r.offsetWidth;r.classList.add('nudge')}return}
 const bl=btn,br=$('hlBody').querySelector(`[data-mr="${m.r}"]`);
 if(q.lets[i]===q.auds[m.r]){[bl,br].forEach(b=>{b.classList.remove('sel');b.classList.add('ok');b.disabled=true});br.querySelector('span').textContent=q.auds[m.r].n;m.done++;try{BGM.sfx('ok')}catch(e){}}
 else{m.miss++;bl.classList.add('no');setTimeout(()=>bl.classList.remove('no'),500);try{BGM.sfx('no')}catch(e){}$('hFb').textContent=ko?'다시 들어 보고 골라요':'Tekrar dinle ve seç';return}
 m.r=null;$('hlBody').querySelector('.hmlets').classList.remove('ready');
 if(m.done===q.lets.length){HL.lock=true;const ok=m.miss<=1;hResult(q,ok,m.miss?(ko?`실수 ${m.miss}번`:`${m.miss} hata`)+(ok?(ko?' · 잘했어요!':' · Güzel!'):(ko?' · 다시 연습해 봐요':' · biraz daha pratik')):(ko?'모두 맞혔어요!':'Hepsi doğru!'),null)}}
function hFinish(){const n=HL.qs.length,sc=HL.score,st=sc>=n?3:sc>=Math.ceil(n*.7)?2:sc>0?1:0,ko=S.lang==='ko';S.a0=S.a0||{};
 if(HL.L)S.a0[HL.L.l]=Math.max(S.a0[HL.L.l]||0,st);
 if(sc)gain(sc);save();played=true;try{gcEv('tr/a0/'+(HL.L?HL.L.l:'test-'+HL.G.id))}catch(e){}
 const next=HL.L?A0L[A0L.indexOf(HL.L)+1]:null;
 $('hlProg').style.width='100%';$('hlCount').textContent='';
 const title=st===3?(ko?'완벽해요!':'Mükemmel!'):st===2?(ko?'잘했어요!':'Çok iyi!'):(ko?'조금만 더 연습해요':'Biraz daha pratik yapalım');
 $('hlBody').innerHTML=`<div class="hcard done"><div class="rmini">${art()}</div><h2>${title}</h2>${a0Stars(st)}
  <p>${ko?`${n}문제 중 ${sc}개 정답 · 양분 +${sc}`:`${n} sorudan ${sc} doğru · +${sc} besin`}</p></div>
  <div class="hbtns"><button class="secondary" type="button" data-act="again">${ko?'다시 하기':'Tekrar'}</button>${next?`<button class="primary" type="button" data-act="next">${ko?'다음 글자':'Sonraki harf'} <b lang="ko">${next.l}</b> →</button>`:`<button class="primary" type="button" data-act="hub">${ko?'목록으로':'Listeye dön'}</button>`}</div>`;
 try{$('hlBody').querySelector('.rmini').classList.add('happy')}catch(e){}}

// ---------- Hece sekmesi: ünsüz × ünlü birleştir (가나다… / 아야어여… / 고노도… / 갸냐댜…) ----------
const GN_C=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'],GN_V=['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ','ㅡ','ㅣ'];
let gnT=null,GANADA=[];
function gnList(){const m=S.gnMode==='v'?'v':'c';return m==='c'?GN_C.map(c=>syl(c,S.gnV||'ㅏ')):GN_V.map(v=>syl(S.gnC||'ㅇ',v))}
function ganadaHTML(ko){const m=S.gnMode==='v'?'v':'c',fixV=S.gnV||'ㅏ',fixC=S.gnC||'ㅇ';GANADA=gnList();
 const chips=(m==='c'?GN_V:GN_C).map(x=>`<button class="gnchip${(m==='c'?fixV:fixC)===x?' on':''} ${m==='c'?'v':'c'}" type="button" data-gfix="${x}" lang="ko">${x}</button>`).join('');
 return `<section class="hsec gnd"><div class="gnmode"><button type="button" class="${m==='c'?'on':''}" data-gmode="c"><b lang="ko">가나다</b><small>${ko?'자음 바꾸기':'Ünsüzleri değiştir'}</small></button><button type="button" class="${m==='v'?'on':''}" data-gmode="v"><b lang="ko">아야어여</b><small>${ko?'모음 바꾸기':'Ünlüleri değiştir'}</small></button></div>
 <p class="tiny gnlab">${m==='c'?(ko?'모음을 고르세요':'Bir ünlü seç'):(ko?'자음을 고르세요':'Bir ünsüz seç')}</p><div class="gnchips">${chips}</div>
 <div class="hsh gnh"><h3 lang="ko">${GANADA.slice(0,4).join(' ')} …</h3><button class="hsecq" type="button" id="gnAll">${ko?'▶ 전체 듣기':'▶ Hepsini dinle'}</button></div>
 <div class="gngrid${m==='v'?' g5':''}">${GANADA.map((g,i)=>{const j=jamo(g);return `<button class="gnt" type="button" data-gn="${i}"><b lang="ko">${g}</b><span class="gnp" lang="ko"><i class="c">${j[0]}</i>+<i class="v">${j[1]}</i></span></button>`}).join('')}</div>
 <p class="tiny gntip">${ko?'자음(분홍) + 모음(파랑) = 한 글자. ㅇ은 앞에서 소리가 없어요: ㅇ + ㅏ = 아':'Ünsüz (pembe) + ünlü (mavi) = bir hece. ㅇ başta ses vermez: ㅇ + ㅏ = 아 (a)'}</p></section>`}
function gnStop(){clearTimeout(gnT);gnT=null;document.querySelectorAll('.gnt.on').forEach(b=>b.classList.remove('on'));const a=$('gnAll');if(a)a.textContent=S.lang==='ko'?'▶ 전체 듣기':'▶ Hepsini dinle'}
function gnSay(i){document.querySelectorAll('.gnt.on').forEach(b=>b.classList.remove('on'));const b=document.querySelector(`.gnt[data-gn="${i}"]`);if(b){b.classList.add('on');b.scrollIntoView({block:'nearest',behavior:'smooth'})}try{speak(GANADA[i],true,HSES)}catch(e){}}
function gnPlayAll(){if(gnT){gnStop();return}const a=$('gnAll');if(a)a.textContent=S.lang==='ko'?'■ 멈추기':'■ Durdur';let i=0;
 const step=()=>{if($('hangul').hidden||!document.querySelector('.gnd')){gnStop();return}if(i>=GANADA.length){gnT=setTimeout(gnStop,700);return}gnSay(i++);gnT=setTimeout(step,820)};step()}
function gnRefresh(){gnStop();const ko=S.lang==='ko';$('hList').innerHTML=ganadaHTML(ko);gtPre(GANADA,14,HSES)}
$('hTabs').addEventListener('click',e=>{gnStop();const b=e.target.closest('[data-ht]');if(!b)return;S.a0tab=b.dataset.ht;save();renderHangul();$('hList').scrollTop=0});
$('hList').addEventListener('click',e=>{const gm=e.target.closest('[data-gmode]');if(gm){S.gnMode=gm.dataset.gmode;save();gnRefresh();return}const gf=e.target.closest('[data-gfix]');if(gf){if(S.gnMode==='v')S.gnC=gf.dataset.gfix;else S.gnV=gf.dataset.gfix;save();gnRefresh();return}const gn=e.target.closest('[data-gn]');if(gn){if(gnT)gnStop();gnSay(+gn.dataset.gn);return}if(e.target.closest('#gnAll')){gnPlayAll();return}const t=e.target.closest('[data-l]');if(t){openLetter(t.dataset.l);return}const g=e.target.closest('[data-gt]');if(g)startGroupTest(g.dataset.gt)});
$('hlBody').addEventListener('click',e=>{
 const ml=e.target.closest('[data-ml]'),mr=e.target.closest('[data-mr]');if(ml){hMatchTap('l',+ml.dataset.ml);return}if(mr){hMatchTap('r',+mr.dataset.mr);return}
 const a=e.target.closest('.answer');
 if(a){const i=+a.dataset.i,q=HL.qs[HL.i];if(a.classList.contains('haud')){if(HL.lock)return;sayA(q.opts[i].say);HL.sel=i;$('hlBody').querySelectorAll('.haud').forEach(b=>b.classList.toggle('sel',b===a));const pk=$('hlBody').querySelector('[data-act="pick"]');if(pk)pk.disabled=false}else hAnswer(i);return}
 const s=e.target.closest('[data-say]');if(s){sayA(s.dataset.say);s.classList.remove('play');void s.offsetWidth;s.classList.add('play');return}
 const b=e.target.closest('[data-act]');if(!b)return;const act=b.dataset.act;
 if(act==='quiz')startLetterQuiz();else if(act==='pick')hAnswer(HL.sel);
 else if(act==='write')renderWrite();
 else if(act==='wreset'){if(HL.w&&!HL.lock){HL.w.reset();const f=$('hFb');if(f)f.textContent=''}}
 else if(act==='wdemo'){if(HL.w)HL.w.demo()}
 else if(act==='wgive'){const q=HL.qs[HL.i];if(HL.lock||!q)return;HL.lock=true;HL.w.reveal();hResult(q,false,`<span lang="ko">${q.parts[0]} + ${q.parts[1]} = <em>${q.ans}</em></span>`,q.ans)}
 else if(act==='again'){if(HL.L){HL={L:HL.L,G:HL.L.g};startLetterQuiz()}else startGroupTest(HL.G.id)}
 else if(act==='next'){openLetter(A0L[A0L.indexOf(HL.L)+1].l)}else if(act==='hub'){HL=null;openHangul()}});
$('hBack').onclick=()=>{show('home');renderHome();if(played){played=false;setTimeout(waterCheer,350)}};
$('hlBack').onclick=()=>{HL=null;openHangul()};
// ---------- A0 · Hece Yapısı (음절 구조): 9 kalıp, 3 oyun ----------
// B = hece başı (초성), O = hece ortası (중성), S = hece sonu (종성/받침)
const SY_V='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ',SY_H='ㅗㅛㅜㅠㅡ';
const SY_TYPES=['V','H','C','V1','H1','C1','V2','H2','C2'];
const SY_AREAS={V:`'b o'`,H:`'b b' 'o o'`,C:`'b o' 'x o'`,V1:`'b o' 's s'`,H1:`'b b' 'o o' 's s'`,C1:`'b o' 'x o' 's s'`,V2:`'b o' 's t'`,H2:`'b b' 'o o' 's t'`,C2:`'b o' 'x o' 's t'`};
const SY_EX={V:'가',H:'고',C:'과',V1:'각',H1:'곡',C1:'곽',V2:'닭',H2:'흙',C2:'왔'};
// [hece, Türkçe, 한국어]
const SY_WORDS={
 V:[['나','ben','나'],['차','çay / araba','차'],['개','köpek','개'],['새','kuş','새'],['이','diş / iki','이'],['배','armut / gemi','배']],
 H:[['코','burun','코'],['소','inek','소'],['무','turp','무'],['오','beş','오'],['구','dokuz','구'],['두','iki (두 개)','두']],
 C:[['와','vay! / gel','와'],['귀','kulak','귀'],['왜','neden','왜'],['뭐','ne','뭐'],['쥐','fare','쥐'],['회','çiğ balık','회']],
 V1:[['밥','pilav','밥'],['산','dağ','산'],['집','ev','집'],['책','kitap','책'],['강','nehir','강'],['밤','gece','밤']],
 H1:[['물','su','물'],['손','el','손'],['눈','göz / kar','눈'],['곰','ayı','곰'],['문','kapı','문'],['돈','para','돈']],
 C1:[['왕','kral','왕'],['월','ay (takvim)','월'],['원','won (para)','원'],['귤','mandalina','귤'],['뭘','neyi','뭘'],['권','cilt (kitap)','권']],
 V2:[['닭','tavuk','닭'],['값','fiyat','값'],['삶','hayat','삶'],['앉','otur- (앉다)','앉'],['있','var (있다)','있'],['읽','oku- (읽다)','읽']],
 H2:[['흙','toprak','흙'],['몫','pay','몫'],['볶','kavur- (볶다)','볶'],['굶','aç kal- (굶다)','굶'],['옮','taşı- (옮기다)','옮']],
 C2:[['왔','geldi (왔다)','왔'],['됐','oldu (됐다)','됐'],['뒀','koydu (뒀다)','뒀']]
};
const SY_CONS='ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ';
const SY_CV={'ㅘ':['ㅗ','ㅏ'],'ㅙ':['ㅗ','ㅐ'],'ㅚ':['ㅗ','ㅣ'],'ㅝ':['ㅜ','ㅓ'],'ㅞ':['ㅜ','ㅔ'],'ㅟ':['ㅜ','ㅣ'],'ㅢ':['ㅡ','ㅣ']};
function syParts(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;const b=CHO[Math.floor(c/588)],o=JUNG[Math.floor(c%588/28)],f=JONG[c%28];
 const fs=f==='ㄲ'?['ㄱ','ㄱ']:f==='ㅆ'?['ㅅ','ㅅ']:[...f];return{b,o,f:fs}}
function syType(ch){const p=syParts(ch);if(!p)return'V';const k=SY_V.includes(p.o)?'V':SY_H.includes(p.o)?'H':'C';return k+(p.f.length?String(p.f.length):'')}
function syCompose(b,o,s,t){const fin=s&&t?(s===t&&(s==='ㄱ'||s==='ㅅ')?(s==='ㄱ'?'ㄲ':'ㅆ'):s+t):(s||'');const fi=JONG.indexOf(fin),bi=CHO.indexOf(b),oi=JUNG.indexOf(o);
 if(fi<0||bi<0||oi<0)return'';return String.fromCharCode(0xAC00+(bi*21+oi)*28+fi)}
const SY_LAB={tr:{b:'B',o:'O',s:'S'},ko:{b:'초',o:'중',s:'종'}};
// kalıp çizimi: fill = {b,o,s,t} (harf ya da boş), mode: 'lab' (B/O/S) | 'jamo'
function syFrame(type,fill,cls){const ko=S.lang==='ko',L=SY_LAB[ko?'ko':'tr'],has=a=>SY_AREAS[type].includes(a),f=fill||{};
 const cell=(a,k)=>{const v=f[a]!=null?f[a]:(fill||a==='x'?'':L[k]);return `<i class="sya sy-${k}${f[a]===''?' empty':''}" data-slot="${a}" style="grid-area:${a}">${v?`<span lang="ko">${esc(v)}</span>`:''}${a==='x'?'<em class="syarr">⤴</em>':''}</i>`};
 let h=cell('b','b');h+=cell('o','o');if(has('x'))h+=cell('x','o').replace('class="sya sy-o','class="sya sy-o syx');
 if(has('s'))h+=cell('s','s');if(has('t'))h+=cell('t','s')+'<em class="sydbl">↔</em>';
 const rows={V:'1fr',H:'1fr 1fr',C:'1fr 1fr',V1:'1.3fr 1fr',V2:'1.3fr 1fr'}[type]||'1fr 1fr 1fr';
 return `<div class="syf ${cls||''}" style="grid-template-areas:${SY_AREAS[type]};grid-template-rows:${rows}">${h}</div>`}

// Deongi'nin evi: her doğru hecede bir parça (9 parça)
function syHouse(n,fresh,deo){const O='#5b4636',P=[
 `<rect x="34" y="98" width="132" height="10" rx="2" fill="#b9aa95" stroke="${O}" stroke-width="2"/><path d="M48 98v10M70 98v10M92 98v10M114 98v10M136 98v10M154 98v10" stroke="${O}" stroke-width="1" opacity=".4"/>`,
 `<rect x="42" y="60" width="58" height="38" fill="#fff4dc" stroke="${O}" stroke-width="2"/><path d="M42 72h58M42 85h58" stroke="#e6d6b0" stroke-width="1.4"/>`,
 `<rect x="100" y="60" width="58" height="38" fill="#fff4dc" stroke="${O}" stroke-width="2"/><path d="M100 72h58M100 85h58" stroke="#e6d6b0" stroke-width="1.4"/>`,
 `<rect x="89" y="72" width="22" height="26" rx="2" fill="#a8693a" stroke="${O}" stroke-width="2"/><path d="M100 72v26" stroke="${O}" stroke-width="1.2"/><circle cx="96" cy="86" r="1.5" fill="#f2c94c"/><circle cx="104" cy="86" r="1.5" fill="#f2c94c"/>`,
 `<rect x="53" y="68" width="22" height="18" fill="#9fd3ea" stroke="${O}" stroke-width="2"/><path d="M64 68v18M53 77h22" stroke="#fff" stroke-width="2"/><path d="M53 68h22" stroke="${O}" stroke-width="2"/>`,
 `<rect x="125" y="68" width="22" height="18" fill="#9fd3ea" stroke="${O}" stroke-width="2"/><path d="M136 68v18M125 77h22" stroke="#fff" stroke-width="2"/>`,
 `<path d="M24 62Q36 58 44 46L100 32L156 46Q164 58 176 62Q100 52 24 62Z" fill="#4a5873" stroke="${O}" stroke-width="2"/><path d="M40 52Q100 40 160 52" stroke="#6d7d9a" stroke-width="2" fill="none"/><path d="M34 57Q100 46 166 57" stroke="#6d7d9a" stroke-width="2" fill="none"/><path d="M92 32Q100 28 108 32" stroke="${O}" stroke-width="3" fill="none"/>`,
 `<rect x="128" y="30" width="11" height="16" fill="#c4704e" stroke="${O}" stroke-width="2"/><g fill="#e8453c" stroke="${O}" stroke-width="1"><path d="M30 98q-4-10 2-14q2 6 2 14z"/><path d="M170 98q4-10-2-14q-2 6-2 14z"/></g><path d="M32 98v-8M168 98v-8" stroke="#4f9a55" stroke-width="2"/><rect x="26" y="96" width="12" height="8" rx="1.5" fill="#3f6fa8" stroke="${O}" stroke-width="1.4"/><rect x="162" y="96" width="12" height="8" rx="1.5" fill="#3f6fa8" stroke="${O}" stroke-width="1.4"/>`,
 `<rect x="82" y="50" width="36" height="12" rx="3" fill="#fffaf0" stroke="#e2b75a" stroke-width="1.6"/><text x="100" y="59" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0b4da2" font-family="Noto Sans KR,sans-serif">덩이네 집</text><path d="M139 30V12" stroke="#ddd" stroke-width="1.6"/><path d="M139.5 12h16v10h-16z" fill="#e30a17"/><circle cx="145" cy="17" r="3" fill="#fff"/><circle cx="146" cy="17" r="2.4" fill="#e30a17"/>`
 ];
 const ghost=`<g fill="none" stroke="#c9bfae" stroke-width="1.4" stroke-dasharray="3 3"><rect x="34" y="98" width="132" height="10"/><rect x="42" y="60" width="116" height="38"/><path d="M24 62Q36 58 44 46L100 32L156 46Q164 58 176 62"/></g>`;
 const d=deo?`<g class="hdeo">${art().replace('<svg ','<svg x="70" y="50" width="60" height="62" ')}</g>`:'';
 return `<svg viewBox="0 0 200 112" class="hsvg"><ellipse cx="100" cy="109" rx="92" ry="4" fill="#c9dcae"/>${ghost}${P.slice(0,n).map((p,i)=>`<g class="${fresh&&i===n-1?'hnew':''}">${p}</g>`).join('')}${d}</svg>`}
let SY=null;
function syStars(g){S.sy=S.sy||{};return S.sy[g]||0}
function syHubHTML(ko){const L=SY_LAB[ko?'ko':'tr'];
 const leg=ko?`<span class="sy-b">초 = 첫소리 (자음)</span><span class="sy-o">중 = 가운데 (모음)</span><span class="sy-s">종 = 받침 (자음)</span><span class="sy-o">⤴ 겹모음</span><span class="sy-s">↔ 겹받침</span>`:`<span class="sy-b">B = Hece başı (ünsüz)</span><span class="sy-o">O = Hece ortası (ünlü)</span><span class="sy-s">S = Hece sonu (ünsüz)</span><span class="sy-o">⤴ Birleşik ünlü</span><span class="sy-s">↔ Birleşik ünsüz</span>`;
 const games=[['g1','↔↕',ko?'1. 모음 방향 찾기':'1. Ünlü nereye?',ko?'자음 옆? 아래? 모음을 보고 골라요':'Ünlü ünsüzün yanına mı, altına mı gelir?'],
  ['g2','🏠',ko?'2. 덩이의 블록 집 짓기':'2. Deongi\'nin evini kur',ko?'글자를 완성할 때마다 덩이의 집이 한 칸씩 올라가요':'Her heceyi kurdukça Deongi\'nin evi yükselir'],
  ['g3','🔍',ko?'3. 어느 틀일까?':'3. Hangi kalıp?',ko?'글자를 보고 맞는 틀 고르기':'Heceye bak, doğru kalıbı seç']];
 return `<section class="hsec syhub"><div class="hsh"><h3>${ko?'한글 음절의 9가지 틀':'Hangıl hecesinin 9 kalıbı'}</h3></div>
 <p class="tiny sytip">${ko?'한글은 낱자를 블록처럼 쌓아 한 글자를 만들어요. 틀을 눌러 예시를 들어 보세요.':'Hangıl\'da harfler blok gibi üst üste dizilip tek bir hece olur. Örneği dinlemek için bir kalıba dokun.'}</p>
 <div class="sygrid">${SY_TYPES.map(k=>`<button class="sycard" type="button" data-sy-ex="${k}">${syFrame(k)}<b lang="ko">${SY_EX[k]}</b></button>`).join('')}</div>
 <div class="syleg">${leg}</div>
 <div class="sygames">${games.map(([g,ic,t,d])=>`<button class="sygame" type="button" data-sy-go="${g}"><span class="syic">${ic}</span><span class="sygt"><b>${t}</b><small>${d}</small></span>${a0Stars(syStars(g))}</button>`).join('')}</div></section>`}
function syTabStars(){return['g1','g2','g3'].reduce((a,g)=>a+syStars(g),0)}
// ---- oyun akışı ----
function syStart(g){SY={g,i:0,score:0,lock:false,qs:g==='g1'?syQsDir():g==='g2'?syQsBuild():syQsFrame()};HL=null;show('hlesson');syRender()}
function syQsDir(){const v=shufA([...'ㅏㅓㅣㅑㅕㅐㅔ']).slice(0,4),h=shufA([...'ㅗㅜㅡㅛㅠ']).slice(0,4),c=shufA([...'ㅘㅝㅟㅢㅚ']).slice(0,2);return shufA([...v,...h,...c]).map(o=>({o}))}
function syQsBuild(){return SY_TYPES.map(k=>({w:shufA(SY_WORDS[k])[0]}))}
function syQsFrame(){const pool=SY_TYPES.flatMap(k=>SY_WORDS[k]),pick=shufA(SY_TYPES).concat(shufA(SY_TYPES)).slice(0,10);
 return pick.map(k=>{const w=shufA(SY_WORDS[k])[0],row=SY_TYPES.filter(x=>x!==k&&(x[0]===k[0]||x.slice(1)===k.slice(1))),others=shufA(row).slice(0,2),rest=shufA(SY_TYPES.filter(x=>x!==k&&!others.includes(x))).slice(0,1);return{w,k,opts:shufA([k,...others,...rest])}})}
function syProg(){$('hlProg').style.width=(SY.i/SY.qs.length*100)+'%';$('hlCount').textContent=`${SY.i+1} / ${SY.qs.length}`}
function syRender(){if(!SY)return;const ko=S.lang==='ko',q=SY.qs[SY.i];SY.lock=false;syProg();
 if(SY.g==='g1'){const opts=[['V',ko?'모음이 오른쪽':'Ünlü sağda'],['H',ko?'모음이 아래':'Ünlü altta'],['C',ko?'아래 + 오른쪽':'Alt + sağ']];
  $('hlBody').innerHTML=`<div class="hcard sycard1"><span class="qkind">${ko?'모음 방향 찾기':'Ünlü nereye?'}</span><div class="hbig" lang="ko">${q.o}</div>
  <p class="tiny">${ko?'이 모음은 자음(ㅇ)의 어디에 붙을까요?':'Bu ünlü, ünsüzün (ㅇ) neresine gelir?'}</p><p class="hfb" id="hFb"></p></div>
  <div class="syopts">${opts.map(([k,t])=>`<button class="syopt" type="button" data-sy-a="${k}">${syFrame(k,{b:'ㅇ',o:'?'})}<span>${t}</span></button>`).join('')}</div>`}
 else if(SY.g==='g2'){const w=q.w,p=syParts(w[0]),k=syType(w[0]);
  const ov=SY_CV[p.o]||[p.o],need=[p.b,...ov,...p.f],dc=shufA([...SY_CONS].filter(c=>!need.includes(c))).slice(0,2),dv=shufA([...'ㅏㅓㅗㅜㅡㅣ'].filter(v=>!ov.includes(v))).slice(0,1);
  q.k=k;q.p=p;q.ov=ov;q.fill={b:'',o:'',s:'',t:'',x:''};q.tiles=shufA([...need,...dc,...dv]).map((l,id)=>({l,id,used:false}));q.miss=q.miss||0;
  $('hlBody').innerHTML=`<div class="syhouse" id="syHouse">${syHouse(SY.i,false)}<span class="syhn">${SY.i}/9</span></div><div class="hcard sybuild"><span class="qkind">${ko?'블록 집 짓기':'Evi kur'} · ${esc(ko?'틀':'kalıp')} ${SY_TYPES.indexOf(k)+1}/9</span>
  <div class="sytarget"><button class="sysay" type="button" data-sy-say="${w[0]}">🔊</button><b class="syghost" lang="ko">${w[0]}</b><small>${esc(ko?w[2]===w[0]?'':w[2]:w[1])}</small></div>
  <div class="sybox" id="syBox">${syFrame(k,q.fill,'big')}</div><p class="hfb" id="hFb">${ov.length>1?(ko?`겹모음! ${ov[0]} + ${ov[1]} = ${p.o}`:`Birleşik ünlü! ${ov[0]} + ${ov[1]} = ${p.o}`):(ko?'블록을 눌러 틀에 넣어요':'Bloklara dokunup kalıba yerleştir')}</p>
  <div class="sytiles" id="syTiles"></div></div>`;syTiles()}
 else{const w=q.w;
  $('hlBody').innerHTML=`<div class="hcard"><span class="qkind">${ko?'어느 틀일까?':'Hangi kalıp?'}</span><button class="hbig sybigsay" type="button" data-sy-say="${w[0]}" lang="ko">${w[0]}</button><small class="sym">${esc(ko?'':w[1])}</small><p class="hfb" id="hFb"></p></div>
  <div class="syopts four">${q.opts.map(k=>`<button class="syopt" type="button" data-sy-a="${k}">${syFrame(k)}</button>`).join('')}</div>`;setTimeout(()=>sayA(w[0]),250)}
 $('hlBody').scrollTop=0}
function syTiles(){const q=SY.qs[SY.i];$('syTiles').innerHTML=q.tiles.map(t=>`<button class="sytile ${isV(t.l)?'v':'c'}${t.used?' used':''}" type="button" data-sy-t="${t.id}" ${t.used?'disabled':''} lang="ko">${t.l}</button>`).join('');
 $('syBox').innerHTML=syFrame(q.k,q.fill,'big')}
function syPlace(id){const q=SY.qs[SY.i],t=q.tiles.find(x=>x.id===id);if(!t||t.used||SY.lock)return;
 const has=a=>SY_AREAS[q.k].includes(a),slot=isV(t.l)?(has('x')&&q.fill.x===''?'x':q.fill.o===''?'o':null):(q.fill.b===''?'b':has('s')&&q.fill.s===''?'s':has('t')&&q.fill.t===''?'t':null);
 if(!slot){const f=$('hFb');f.textContent=S.lang==='ko'?(isV(t.l)?'모음 칸이 이미 찼어요':'자음 칸이 이미 찼어요'):(isV(t.l)?'Ünlü yeri dolu':'Ünsüz yerleri dolu');return}
 q.fill[slot]=t.l;t.used=true;t.slot=slot;try{BGM.sfx('pop')}catch(e){}syTiles();
 const done=['b','o','x','s','t'].every(a=>!has(a)||q.fill[a]!=='');if(done)syCheckBuild()}
function syUnplace(slot){const q=SY.qs[SY.i];if(SY.lock||!q.fill||!q.fill[slot])return;const t=q.tiles.find(x=>x.used&&x.slot===slot);if(t){t.used=false;t.slot=null}q.fill[slot]='';syTiles()}
function syCheckBuild(){const q=SY.qs[SY.i],p=q.p,ko=S.lang==='ko',w=q.w;SY.lock=true;
 const want={b:p.b,x:q.ov.length>1?q.ov[0]:'',o:q.ov[q.ov.length-1],s:p.f[0]||'',t:p.f[1]||''},ok=q.fill.b===p.b&&q.fill.o===want.o&&(q.fill.x||'')===want.x&&(p.f[0]||'')===(q.fill.s||'')&&(p.f[1]||'')===(q.fill.t||'');
 if(ok){if(!q.miss)SY.score++;attend();try{BGM.sfx('ok')}catch(e){}$('syBox').classList.add('good');const hs=$('syHouse');if(hs)hs.innerHTML=syHouse(SY.i+1,true)+`<span class="syhn">${SY.i+1}/9</span>`;
  $('hFb').innerHTML=`<span lang="ko">${[p.b,...q.ov,...p.f].join(' + ')} = <em>${w[0]}</em></span>${q.ov.length>1?` <small lang="ko">(${q.ov.join('+')}=${p.o})</small>`:''} <small>${esc(ko?'':w[1])}</small>`;setTimeout(()=>sayA(w[0]),200);
  setTimeout(()=>{if(SY&&SY.qs[SY.i]===q)syNext()},1900)}
 else{q.miss++;try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');
  $('hFb').textContent=ko?'다시! 자리를 확인해요':'Tekrar dene! Yerlerini kontrol et';
  setTimeout(()=>{if(!SY||SY.qs[SY.i]!==q)return;['b','o','x','s','t'].forEach(a=>{if(q.fill[a]&&q.fill[a]!==want[a]){const t=q.tiles.find(x=>x.used&&x.slot===a);if(t){t.used=false;t.slot=null}q.fill[a]=''}});SY.lock=false;syTiles()},900)}}
function syAnswer(k){if(SY.lock)return;SY.lock=true;const q=SY.qs[SY.i],ko=S.lang==='ko';
 const right=SY.g==='g1'?(SY_V.includes(q.o)?'V':SY_H.includes(q.o)?'H':'C'):q.k,ok=k===right;
 $('hlBody').querySelectorAll('.syopt').forEach(b=>{if(b.dataset.syA===right)b.classList.add('ok');else if(b.dataset.syA===k)b.classList.add('no');b.disabled=true});
 attend();if(ok){SY.score++;try{BGM.sfx('ok')}catch(e){}}else{try{BGM.sfx('no')}catch(e){}const s=$('hlesson');s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake')}
 let say,fb;
 if(SY.g==='g1'){say=syCompose('ㅇ',q.o);fb=`${syFrame(right,{b:'ㅇ',o:q.o},'mini')}<span lang="ko">ㅇ + ${q.o} = <em>${say}</em></span>`}
 else{const p=syParts(q.w[0]);say=q.w[0];fb=`${syFrame(q.k,{b:p.b,o:p.o,s:p.f[0],t:p.f[1]},'mini')}<span lang="ko">${[p.b,p.o,...p.f].join(' + ')} = <em>${say}</em></span>`}
 $('hFb').innerHTML=`<span class="syfb">${fb}</span>`;setTimeout(()=>sayA(say),250);
 setTimeout(()=>{if(SY&&SY.qs[SY.i]===q)syNext()},ok?1700:2700)}
function syNext(){SY.i++;if(SY.i<SY.qs.length)syRender();else syFinish()}
function syFinish(){const n=SY.qs.length,sc=SY.score,st=sc>=n?3:sc>=Math.ceil(n*.7)?2:sc>0?1:0,ko=S.lang==='ko';S.sy=S.sy||{};S.sy[SY.g]=Math.max(S.sy[SY.g]||0,st);
 if(sc)gain(sc);save();played=true;try{gcEv('tr/a0/hece-'+SY.g)}catch(e){}
 $('hlProg').style.width='100%';$('hlCount').textContent='';
 const title=st===3?(ko?'완벽해요!':'Mükemmel!'):st===2?(ko?'잘했어요!':'Çok iyi!'):(ko?'조금만 더 연습해요':'Biraz daha pratik yapalım'),nx=SY.g==='g1'?'g2':SY.g==='g2'?'g3':null;
 $('hlBody').innerHTML=`<div class="hcard done">${SY.g==='g2'?`<div class="syhouse fin">${syHouse(9,false,true)}</div><p class="tiny"><b>${ko?'덩이네 집 완성! 🏠':'Deongi\'nin evi tamam! 🏠'}</b></p>`:`<div class="rmini">${art()}</div>`}<h2>${title}</h2>${a0Stars(st)}<p class="tiny">${sc} / ${n}</p></div>
 <div class="hbtns"><button class="secondary" type="button" data-sy-go="${SY.g}">${ko?'다시 하기':'Tekrar'}</button>${nx?`<button class="primary" type="button" data-sy-go="${nx}">${ko?'다음 게임':'Sonraki oyun'} →</button>`:`<button class="primary" type="button" data-sy-hub="1">${ko?'목록으로':'Listeye dön'}</button>`}</div>`;
 try{if(st>=2)cheer()}catch(e){}}
$('hlBody').addEventListener('click',e=>{if(!SY)return;
 const go=e.target.closest('[data-sy-go]');if(go){syStart(go.dataset.syGo);return}
 if(e.target.closest('[data-sy-hub]')){SY=null;S.a0tab='s';openHangul();return}
 const sy=e.target.closest('[data-sy-say]');if(sy){sayA(sy.dataset.sySay);return}
 const a=e.target.closest('[data-sy-a]');if(a){syAnswer(a.dataset.syA);return}
 const t=e.target.closest('[data-sy-t]');if(t){syPlace(+t.dataset.syT);return}
 const sl=e.target.closest('#syBox [data-slot]');if(sl){syUnplace(sl.dataset.slot)}},true);
$('hList').addEventListener('click',e=>{const ex=e.target.closest('[data-sy-ex]');if(ex){const k=ex.dataset.syEx;sayA(SY_EX[k]);ex.classList.remove('play');void ex.offsetWidth;ex.classList.add('play');return}
 const go=e.target.closest('[data-sy-go]');if(go)syStart(go.dataset.syGo)});
$('hlBack').addEventListener('click',()=>{if(SY){SY=null;S.a0tab='s'}},true);

function openSoon(){const ko=S.lang==='ko';$('soonArt').innerHTML=art();$('soonBadge').textContent=ko?'개발 중':'Geliştiriliyor';$('soonTitle').textContent=ko?'A0 · 한글':'A0 · Hangıl';
 $('soonTxt').textContent=ko?'자음·모음과 글자마다 대표 단어 5개로 소리와 발음을 익히는 새 게임을 만들고 있어요. 곧 만나요!':'Ünsüzleri, ünlüleri ve her harf için 5 örnek kelimeyle Hangıl\'ın seslerini ve telaffuzunu öğreten yeni bir oyun hazırlıyoruz. Çok yakında!';
 $('soonOk').textContent=ko?'확인':'Tamam';$('mSoon').hidden=false}
$('soonOk').onclick=()=>{$('mSoon').hidden=true};$('mSoon').addEventListener('click',e=>{if(e.target.id==='mSoon')$('mSoon').hidden=true});
$('selUnit').onchange=e=>{S.unit=e.target.value;save();renderHome()};

// ---------- seçenekler: aynı bölüm, aynı tür, birbirine yakın ----------
function rankCands(e,list){
 // 같은 종류(명사 / 동사·형용사 / 인사·표현), 같은 모양(한 단어 / 여러 단어), 비슷한 길이의 뜻을 먼저 골라 엉뚱한 보기를 막아요
 const kind=w=>{const k=String(w.ko||'').trim();return /[?!]$|요[.!?]?$|니다[.!?]?$|세요/.test(k)?'x':w.verb?'v':'n'},multi=w=>/\s/.test(String(w.ko||'').trim()),ek=kind(e),em=multi(e),el=String(e.tr||'').length;
 const sc=x=>(kind(x)!==ek?120:0)+(multi(x)!==em?45:0)+Math.min(Math.abs(String(x.tr||'').length-el)*.6,12)+(x.unit!==e.unit?10+Math.min(Math.abs(x.ui-e.ui),20):0)+(x.lv!==e.lv?50:0)+Math.random()*3;
 return list.map(x=>[sc(x),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
}
function optionsFor(e){
 let cand;
 if(e.parent){const w=e.parent,L=lvById(w.grp);
  const sib=shuffle(w.pairs.filter(p=>p!==e));
  const near=rankCands({...w,verb:e.verb},L.words.filter(x=>x!==w&&x.pairs.length));
  const others=near.flatMap(x=>{const ps=shuffle(x.pairs.slice());return ps.filter(p=>p.verb===e.verb).concat(ps.filter(p=>p.verb!==e.verb)).slice(0,1)});
  cand=[...sib,...others];
 }else{const L=lvById(e.grp);cand=rankCands(e,L.words.filter(x=>x!==e&&x.ko!==e.ko))}
 const wrong=[];
 for(const c of cand){if(clash(c.tr,e.tr)||wrong.some(w=>clash(w.tr,c.tr))||c.ko===e.ko)continue;wrong.push(c);if(wrong.length===3)break}
 return shuffle([e,...wrong]);
}

// ---------- test ----------
let state=null,deck=null,timer=null;
const SECONDS=12,BONUS_EXTRA=2,BASE=5,BONUS=3,STREAK_EVERY=5,STREAK_XP=3;
function show(id){['home','game','cards','prog','review','result','hangul','hlesson','yaz','daily','hman','gram','catrun','djump','nerede','kkot','topik'].forEach(s=>$(s).hidden=s!==id);try{BGM.hush(id!=='home',IOSA&&['hlesson','hangul','yaz'].includes(id))}catch(e){}document.body.classList.toggle('ywide',id==='yaz'||id==='catrun');try{yzRot()}catch(e){}}
function buildQueue(){
 const score=w=>{const m=S.mem[w.id];return (m?m.c*2-m.w:-1)+Math.random()*1.5};
 // önce zayıf ve yeni kelimeler seçilir, sonra seçilen 10 kelimenin sırası tamamen karıştırılır
 const q=pool().slice().sort((x,y)=>score(x)-score(y)).slice(0,S.size||Infinity);
 // tekrar zamanı gelmiş 1–2 yanlış kelime normal teste de karışır (다시 만나기)
 const due=shuffle(dueIds().map(id=>BYID.get(id)).filter(w=>w&&(w.grp||(w.parent&&w.parent.grp))===S.lv&&!q.includes(w))).slice(0,q.length>=8?2:1);
 mixNext=new Set();if(due.length&&q.length>3){q.splice(q.length-due.length,due.length,...due);mixNext=new Set(due.map(w=>w.id))}
 return shuffle(q);
}
function start(kind,items){
 mixNext=new Set();const queue=items||(kind==='review'?shuffle(dueIds().sort((a,b)=>(S.rq[a]||{d:0}).d-(S.rq[b]||{d:0}).d).slice(0,20).map(id=>BYID.get(id)).filter(Boolean)):buildQueue());
 if(!queue.length)return;
 state={kind,queue,index:0,phase:'q',bonus:false,entry:null,options:[],correct:0,answered:0,xp:0,streak:0,bestStreak:0,mistakes:new Map(),offerBonus:false,chosen:null,again:new Set(),seen:new Set(),mixed:kind==='normal'&&!items?mixNext:new Set(),
  orig:queue.slice(),seed:kind==='ch'&&chIn?chIn.seed:(Math.random()*1e9)|0,ch:kind==='ch'?chIn:null,first:[],fms:0};
 if(kind==='ch')chIn=null;
 deck=null;gtPre(queue.slice(0,3).map(sayText));show('game');ask(false);
}
const sayText=e=>e.hanja?(e.ko.match(/\((.+?)\)/)||[,e.ko])[1]:e.ko;
function ask(bonus){
 clearInterval(timer);
 const item=state.queue[state.index];
 state.bonus=bonus;state.phase='q';state.chosen=null;
 state.entry=bonus?shuffle(item.pairs.slice())[0]:item;
 if(!bonus){state.reAskNow=state.seen.has(item.id);state.seen.add(item.id)}
 state.options=!bonus&&!state.reAskNow&&state.orig.includes(item)?seededOpts(state.entry,state.seed+state.orig.indexOf(item)*7919):optionsFor(state.entry);
 if(!bonus)state.qt0=performance.now();
 $('fb').hidden=true;
 renderQuestionText();
 $('answers').innerHTML=state.options.map((o,i)=>`<button class="answer" data-o="${esc(o.id)}"><span class="n">${i+1}</span><span>${esc(o.tr)}</span></button>`).join('');
 $('qMini').innerHTML=art();
 const secs=SECONDS+(bonus?BONUS_EXTRA:0)+(qzPic(state.entry)?4:0);// resme bakmak için biraz daha süre
 $('tLine').hidden=!S.timer;state.secs=secs;
 if(S.timer){state.deadline=performance.now()+secs*1000;tick();timer=setInterval(tick,100)}else $('gTime').textContent='';
 if(S.auto)speak(sayText(state.entry));
 gtPre(state.queue.slice(state.index+1,state.index+3).map(sayText));
 $('answers').querySelector('button').focus({preventScroll:true});
}
// deyim ve atasözlerinde yazma ekranındaki resim soruda da görünür
function qzPic(e){if(e.parent||!SPEC.includes(lvOf(e)))return'';const k=sayText(e);return YZSAJA[k]||SOKPIC[k]||''}
function renderQuestionText(){
 const e=state.entry,item=state.queue[state.index],m=S.mem[item.id];
 $('gCount').textContent=`${state.index+1} / ${state.queue.length}`;
 $('gXp').textContent=`+${state.xp} ${t('nutrient').toLowerCase()}`;
 $('gProg').style.width=(state.index/state.queue.length*100)+'%';
 $('gMode').textContent=S.timer?t('modeTimed'):t('modeFree');
 const k=$('qKind'),lvName=lvById(lvOf(item)).name;
 if(state.bonus){k.textContent=t('kBonus');k.className='qkind bonus'}
 else if(item.parent){k.textContent=t('kPairRev');k.className='qkind rev'}
 else if(state.reAskNow){k.textContent=L2('↺ Tekrar karşılaşma','↺ 다시 만나기')+' · '+lvName;k.className='qkind rev'}
 else if(state.kind==='review'||(state.mixed&&state.mixed.has(item.id))){k.textContent=t('kRev')+' · '+lvName;k.className='qkind rev'}
 else if(state.kind==='ch'){k.textContent=L2('⚔️ Meydan okuma','⚔️ 도전장')+' · '+lvName;k.className='qkind'}
 else{k.textContent=(m?t('kBase'):t('kNew'))+' · '+lvName;k.className='qkind'}
 $('qIns').textContent=e.parent?t('qPair'):e.hanja?t('qHanja'):t('qWord');
 {const qp=$('qPic'),pic=qzPic(e);if(qp.dataset.k!==(pic?e.id:'')){qp.innerHTML=pic;qp.dataset.k=pic?e.id:''}qp.hidden=!pic;$('game').classList.toggle('haspic',!!pic)}$('qWord').textContent=e.ko;$('qWord').insertAdjacentHTML('beforeend',numTag(e));if(e.hz)$('qWord').insertAdjacentHTML('beforeend',`<small class="qhz" lang="zh-Hant">${esc(e.hz)}</small>`);if(e.lit)$('qWord').insertAdjacentHTML('beforeend',`<small class="qlit" lang="tr">(${esc(e.lit)})</small>`);$('qWord').classList.toggle('long',e.ko.length>6);
}
function tick(){
 if(!state||state.phase!=='q'||!$('mLv').hidden)return;
 const left=Math.max(0,(state.deadline-performance.now())/1000);
 $('gTimer').style.width=(left/state.secs*100)+'%';
 $('gTime').textContent=t('sec',left.toFixed(1));
 $('tLine').classList.toggle('urgent',left<=3);$('gTime').classList.toggle('urgent',left<=3);
 if(left<=0)answer(null);
}
function addRetry(id){if(!S.retry.includes(id))S.retry=[...S.retry,id].slice(-200);S.rq[id]={s:0,d:dayNo()}}
function gain(n){const before=S.level;S.xp+=n;S.level=Math.max(S.level,levelOf(S.xp));if(S.level>before&&!S.lvF)S.lvF=before;save();if(S.lvF)evBak(350)}
function answer(id){
 if(!state||state.phase!=='q')return;
 clearInterval(timer);state.phase='fb';
 const e=state.entry,item=state.queue[state.index],bonus=state.bonus,correct=id===e.id;
 state.chosen=id&&!correct?state.options.find(o=>o.id===id):null;state.timeout=id===null;
 document.querySelectorAll('.answer').forEach(b=>{b.disabled=true;const o=b.dataset.o;b.classList.add(o===e.id?'ok':o===id?'no':'dim')});
 if(S.auto)setTimeout(()=>{if(state&&state.entry===e)speak(sayText(e))},350);// otomatik okuma: cevaptan sonra doğru kelime bir kez daha
 if(!bonus){
  state.answered++;if(correct)state.correct++;
  if(state.kind==='ch'){todayN();if(!S.act.includes(S.dd.d)){S.act=[...S.act,S.dd.d].slice(-2000);save()}}// meydan okuma: yalnızca yoklama, çalışma kaydı yok
  else{const m=S.mem[item.id]||(S.mem[item.id]={c:0,w:0});if(correct)m.c++;else m.w++;
   if(correct)rqRight(item.id);
   studied(1);try{JR.word(item.id,correct)}catch(e){}}
  if(!state.reAskNow){state.first.push({id:item.id,ok:correct});state.fms+=performance.now()-(state.qt0||performance.now())}
 }
 if(!correct){state.mistakes.set(e.id,e);if(state.kind!=='ch')addRetry(e.id)}
 else if(bonus)rqRight(e.id);
 // yanlış kelimeler turun sonunda Tekrar listesine gider (aynı turda tekrar sorulmaz)
 state.reask=false;
 let g=0,sb=0;
 if(!bonus){state.streak=correct?state.streak+1:0;state.bestStreak=Math.max(state.bestStreak,state.streak);S.best=Math.max(S.best,state.streak);
  }
 if(correct&&state.kind!=='ch')g=(bonus?BONUS:BASE)+sb;
 state.gain=g;state.sb=sb;state.correctNow=correct;state.xp+=g;
 state.offerBonus=state.kind!=='ch'&&!bonus&&correct&&!item.parent&&item.pairs.length>0;
 if(correct){$('qMini').classList.add('happy');setTimeout(()=>$('qMini').classList.remove('happy'),1500)}
 BGM.sfx(correct?'ok':'no');if(!correct&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const gm=$('game');gm.addEventListener('animationend',()=>gm.classList.remove('shake'),{once:true});gm.classList.remove('shake');void gm.offsetWidth;gm.classList.add('shake');setTimeout(()=>gm.classList.remove('shake'),600)}
 renderFeedback();const fbAt=state;setTimeout(()=>{if(state!==fbAt||state.phase!=='fb')return;$('fb').hidden=false;$('fNext').focus({preventScroll:true})},correct?750:650);
 gain(g);
}
function renderFeedback(){
 const e=state.entry,correct=state.correctNow;
 $('fIcon').textContent=correct?'✓':state.timeout?'◷':'↻';$('fIcon').className='ficon'+(correct?'':' no');
 $('fTitle').textContent=correct?(state.sb?t('streakT',state.streak):t('right')):state.timeout?t('timeup'):t('wrong');
 $('fReward').textContent=state.kind==='ch'?'':correct?t('plus',state.gain,state.sb):state.bonus?t('bonusFree'):state.reask?L2('Birazdan bir kez daha soracağım ↺','조금 뒤에 한 번 더 물어볼게요 ↺'):t('willRepeat');
 $('fWord').textContent=e.ko;$('fWord').insertAdjacentHTML('beforeend',numTag(e));$('fMean').textContent=e.tr;
 const w=e.parent||e;
 $('fPairs').innerHTML=(w.lit&&!state.offerBonus?`<span class="note">(${esc(w.lit)}) → ${esc(w.tr)}</span>`:'')+(w.note&&!state.offerBonus?`<span class="note">${esc(w.note)}</span>`:'')+(!state.offerBonus?w.pairs:[]).map(p=>`<span>${esc(p.ko)} · ${esc(p.tr)}</span>`).join('');
 $('fMine').hidden=!state.chosen;if(state.chosen){const c=state.chosen,ck=sayText(c)||c.ko;$('fMine').innerHTML=`${esc(t('mine'))}<b>${esc(c.tr)}</b> = <button type="button" class="fmko" data-say="${esc(ck)}">🔊 ${esc(c.ko)}</button>`;const bt=$('fMine').querySelector('.fmko');if(bt)bt.onclick=ev=>{ev.stopPropagation();speak(bt.dataset.say,true)}}
 $('fNote').textContent=state.offerBonus?t('askBonus'):correct?t('sayIt'):'';
 const last=state.index===state.queue.length-1;
 $('fNext').textContent=state.offerBonus?t('bonusBtn'):last?t('seeRes'):t('next');
 $('fSkip').hidden=!state.offerBonus;$('fSkip').textContent=last?t('seeRes'):t('skip');
}
function advance(){if(state.index>=state.queue.length-1){finish();return}state.index++;ask(false)}
$('answers').addEventListener('click',e=>{const b=e.target.closest('.answer');if(b)answer(b.dataset.o)});
$('fNext').onclick=()=>{if(state.offerBonus){state.offerBonus=false;ask(true)}else advance()};
$('fSkip').onclick=()=>advance();
$('qSay').onclick=()=>speak(sayText(state.entry),true);
$('fSay').onclick=()=>speak(sayText(state.entry),true);
$('bQuit').onclick=()=>{clearInterval(timer);if(state.answered)finish();else{state=null;show('home');renderHome()}};

// ---------- kartlar (çevirmeli) ----------
// bir bölüm seçiliyse: bölümün TÜM kartları sırayla; kaldığın yerden devam; bildiklerin sonraki turda çıkmaz
function unitDeck(){if(!S.unit||S.unit==='all')return null;const ws=pool();if(!ws.length)return null;const key=S.lv+'|'+S.unit;S.cd=S.cd||{};let c=S.cd[key];
 if(!c||!c.rest||!c.rest.length){const kn=new Set((c&&c.kn)||[]);let rem=ws.filter(w=>!kn.has(w.id));if(!rem.length){kn.clear();rem=ws}c={rest:rem.map(w=>w.id),kn:[...kn],n:rem.length,round:((c&&c.round)||0)+1};S.cd[key]=c;save()}
 const list=c.rest.map(id=>BYID.get(id)).filter(Boolean);if(!list.length){delete S.cd[key];return null}return{key,c,list}}
function startCards(items){
 const ud=items?null:unitDeck();const list=ud?ud.list:(items||buildQueue());if(!list.length)return;
 state=null;deck={list:list.slice(),i:0,known:0,unknown:new Map(),xp:0,again:new Set(),unit:ud?ud.key:null,off:ud?ud.c.n-ud.list.length:0,tot:ud?ud.c.n:0,round:ud?ud.c.round:0};
 show('cards');renderCard();
 try{['flip'].forEach(k=>{if(!FLIPS[k]){FLIPS[k]=new Audio('sfx/'+k+'.wav');FLIPS[k].preload='auto'}})}catch(e){}
}
function renderCard(){
 const w=deck.list[deck.i];$('flip').classList.remove('on');
 $('cCount').textContent=deck.unit?`${deck.off+deck.i+1} / ${deck.tot}${deck.round>1?L2(` · ${deck.round}. tur`,` · ${deck.round}바퀴`):''}`:`${deck.i+1} / ${deck.list.length}`;$('cKnown').textContent=t('knownN',deck.known);
 $('cProg').style.width=(deck.unit?(deck.off+deck.i)/deck.tot:deck.i/deck.list.length)*100+'%';
 const base=w.parent||w;
 $('cUnit').textContent=w.parent?t('kPairRev'):`${lvById(base.grp).name} · ${t('unitN',base.unit)}`;
 $('cFront').textContent=w.ko;$('cFront').insertAdjacentHTML('beforeend',numTag(w));if(w.hz)$('cFront').insertAdjacentHTML('beforeend',`<small class="qhz" lang="zh-Hant">${esc(w.hz)}</small>`);$('cFront').classList.toggle('long',w.ko.length>6);
 $('cBackKo').innerHTML=`<span>${esc(w.ko)}${numTag(w)}</span><button class="say sm" data-say="${esc(w.id)}" aria-label="${esc(t('listen'))}">${SPK}</button>`;
 $('cBackTr').innerHTML=(w.lit?`<small class="qlit">(${esc(w.lit)})</small>`:'')+esc(w.tr);{const pk=sayText(w),pic=w.parent?'':(YZSAJA[pk]||(typeof SOKPIC!=='undefined'?SOKPIC[pk]:'')||'');$('cPic').innerHTML=pic;$('cPic').hidden=!pic}
 $('cPairs').innerHTML=(w.note?`<li class="note"><div><span>${esc(w.note)}</span></div></li>`:'')+(w.pairs||[]).map(p=>`<li><div><b>${esc(p.ko)}</b><span>${esc(p.tr)}</span></div><button class="say sm" data-say="${esc(p.id)}" aria-label="${esc(t('listen'))}">${SPK}</button></li>`).join('');
 $('cSwNo').textContent='← '+t('kNoBtn').replace('↺ ','');$('cSwYes').textContent=t('kYesBtn').replace('✓ ','')+' →';$('cNoL').textContent=t('kNoBtn').replace('↺ ','');$('cYesL').textContent=t('kYesBtn').replace('✓ ','');$('cNoN').textContent=deck.unknown.size;$('cYesN').textContent=deck.known;$('cOvl').className='covl';$('cOvl').style.opacity=0;$('cPNo').classList.remove('on');$('cPYes').classList.remove('on');const dg=$('cDrag');dg.className='cdrag';dg.style.transform='';dg.style.opacity='';
 gtPre([sayText(w),...(w.pairs||[]).map(p=>p.ko),...deck.list.slice(deck.i+1,deck.i+3).map(sayText)]);
 if(S.auto)setTimeout(()=>{if(deck&&deck.list[deck.i]===w&&!$('cards').hidden)speak(sayText(w))},250);// otomatik okuma açıksa: yeni kart çıkınca Korece bir kez
}
// kart çevirme sesi: her çevirmede 스르륵 (hışırtı), anlam yüzü açılınca 뾰로롱 (ayrı <audio>, web sesi kapalı olsa da çalar)
const FLIPS={};function flipSfx(back){if(S.sfx===false)return;try{const k='flip';const base=FLIPS[k]||(FLIPS[k]=new Audio('sfx/'+k+'.wav'));const a=base.paused?base:base.cloneNode();a.volume=.75;a.currentTime=0;a.play().catch(()=>{})}catch(e){}}
function cardFlip(){const on=$('flip').classList.toggle('on');flipSfx(on)}
$('flip').addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){e.stopPropagation();speak(sayText(BYID.get(s.dataset.say)),true);return}cardFlip()});
function cardAnswer(knew){
 if(!deck||$('cards').hidden)return;const w=deck.list[deck.i];
 const m=S.mem[w.id]||(S.mem[w.id]={c:0,w:0});
 attend();// kartlar: yoklama ve süre sayılır, bugünün hedefine sayılmaz
 if(knew){m.c++;deck.known++;deck.xp+=1;rqRight(w.id);gain(1)}
 else{m.w++;deck.unknown.set(w.id,w);addRetry(w.id);if(!deck.unit&&!deck.again.has(w.id)){deck.again.add(w.id);deck.list.push(w)}save()}
 if(deck.unit){const c=S.cd&&S.cd[deck.unit];if(c){if(knew&&!c.kn.includes(w.id))c.kn.push(w.id);c.rest=deck.list.slice(deck.i+1).map(x=>x.id);save()}}
 if(deck.i>=deck.list.length-1){deck.done=1;finishCards();return}
 deck.i++;renderCard();
}

$('cQuit').onclick=()=>{if(deck.i)finishCards();else{deck=null;show('home');renderHome()}};
// GoatCounter: bitirilen oyunları say (çerez yok, kişisel veri yok)
// t: 통계 화면에 보이는 이름. 세는 파일이 아직 안 왔으면 5초 뒤에 다시(여섯 번까지)
function gcEv(p,t,n=0){try{const g=window.goatcounter;if(g&&g.count)g.count({path:p,title:t||p,event:true});else if(n<6)setTimeout(()=>gcEv(p,t,n+1),5000)}catch(e){}}
// 게임을 연 수와 끝까지 한 수. 하루에 한 번 하는 게임은 아직 안 끝냈을 때 연 것만
function gcOy(k,son){gcEv('tr/oyun/'+k+(son?'/bitti':'/ac'),'게임 '+(son?'끝':'열기')+' · '+{cat:'지붕 고양이',balon:'풍선 탄 덩이',jump:'덩이점프',nerede:'덩이는 어디에',kkot:'덩이꽃',soru:'오늘의 문제'}[k])}
function finishCards(){played=true;save();if(!deck.unit||deck.done||deck.i>=15)try{ONB.onFinish()}catch(e){}gcEv('tr/kart/'+S.lv);show('result');renderResult();adAfter()}
// kartı basılı tutup kaydır: sağa = biliyorum, sola = bilmiyorum
{const dg=$('cDrag');let st=null,moved=false;
 const setX=dx=>{dg.style.transform=`translateX(${dx}px) rotate(${(dx/18).toFixed(2)}deg)`;const k=Math.min(1,Math.abs(dx)/90),o=$('cOvl');o.className='covl'+(dx>0?' yes':dx<0?' no':'');$('cOvlT').textContent=dx>0?t('kYesBtn').replace('✓ ',''):t('kNoBtn').replace('↺ ','');o.style.opacity=Math.max(0,(Math.abs(dx)-12)/70).toFixed(2)>1?1:Math.max(0,(Math.abs(dx)-12)/70).toFixed(2);$('cPYes').classList.toggle('on',dx>30);$('cPNo').classList.toggle('on',dx<-30)};
 dg.addEventListener('pointerdown',e=>{if(e.button>0||!deck||dg.classList.contains('fly'))return;st={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId,dx:0,drag:false};moved=false;dg.classList.remove('back')});
 dg.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;
  if(!st.drag){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)){st.drag=true;moved=true;try{dg.setPointerCapture(e.pointerId)}catch(_){}}else if(Math.abs(dy)>14){st=null;return}else return}
  st.dx=dx;setX(dx)});
 const end=e=>{if(!st||e.pointerId!==st.id)return;const s=st;st=null;if(!s.drag)return;const v=s.dx/Math.max(1,Date.now()-s.t);
  if(Math.abs(s.dx)>Math.min(110,dg.clientWidth*.28)||(Math.abs(s.dx)>40&&Math.abs(v)>.6)){const dir=s.dx>0?1:-1;dg.classList.add('fly');dg.style.transform=`translateX(${dir*(innerWidth+80)}px) rotate(${dir*24}deg)`;dg.style.opacity='0';
   try{BGM.sfx(dir>0?'ok':'pop')}catch(_){}setTimeout(()=>{cardAnswer(dir>0)},260)}
  else{dg.classList.add('back');setX(0)}};
 dg.addEventListener('pointerup',end);dg.addEventListener('pointercancel',end);
 dg.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true)}

// ---------- ilerleme tablosu ----------
function status(w){if(S.retry.includes(w.id))return 'rv';const m=S.mem[w.id];return m&&m.c>0?'ok':m?'rv':'no'}
let progLv=null,openUnits=new Set(),progOpen=false;
const lvBadge=n=>{const m=n.match(/^(.*?) · (.+)$/);return m?`${esc(m[1])} <em>${esc(m[2])}</em>`:esc(n)};// "TOPIK Ⅰ · 무료 500" → ad + küçük etiket
const segBar=(ok,rv,n)=>`<i class="ok" style="width:${ok/n*100}%"></i><i class="rv" style="width:${rv/n*100}%"></i>`;
const pctOf=(n,all)=>n?Math.max(1,Math.floor(n/all*100)):0;
function renderProg(){
 progLv=progLv||S.lv;const ko=S.lang==='ko';
 const all=ALL.filter(w=>status(w)==='ok').length,L=lvById(progLv),nm=x=>ko&&x.nameKo?x.nameKo:x.name;
 $('pTotal').textContent=`${all} / ${ALL.length}`;
 const lo=L.words.filter(w=>status(w)==='ok').length,lr=L.words.filter(w=>status(w)==='rv').length,N=L.words.length;
 $('pName').innerHTML=lvBadge(nm(L));$('pPct').textContent=pctOf(lo,N)+'%';$('pSeg').innerHTML=segBar(lo,lr,N);
 $('pLeg').innerHTML=[['ok','stLearned',lo],['rv','stReview',lr],['no','stNew',N-lo-lr]].map(([c,k,n])=>`<span><i class="st ${c}"></i>${esc(t(k))} <b>${n}</b></span>`).join('');
 $('pSel').setAttribute('aria-expanded',progOpen);$('pTabs').hidden=!progOpen;$('pList').hidden=progOpen;
 if(progOpen)$('pTabs').innerHTML=LEVELS.map(L=>{const n=L.words.filter(w=>status(w)==='ok').length,p=pctOf(n,L.words.length);return `<button type="button" data-pl="${esc(L.id)}" aria-pressed="${L.id===progLv}"><span>${lvBadge(nm(L))}</span><span class="pbar"><i style="width:${p}%"></i></span><small>${p}%</small></button>`}).join('');
 $('pList').innerHTML=L.units.map(u=>{
  const st=u.words.map(status),n=u.words.length,ok=st.filter(x=>x==='ok').length,rv=st.filter(x=>x==='rv').length,k=L.id+'|'+u.key,open=openUnits.has(k),nt=t('unitN',u.key),m=nt.match(/^(.*?) \((.+)\)$/);
  return `<div class="unit${open?' open':''}${ok===n?' done':''}" data-u="${esc(k)}"><button aria-expanded="${open}"><b>${esc(m?m[1]:nt)}${m?`<small>${esc(m[2])}</small>`:''}</b><small>${ok===n?`✓ ${n}`:`${rv?`<span class="r">↺ ${rv}</span> · `:''}${ok?`<b>${ok}</b>`:0} / ${n}`}</small>${(ok&&ok<n)||rv?`<span class="pseg">${segBar(ok,rv,n)}</span>`:''}</button>
  <div class="ws">${open?u.words.map((w,i)=>{const m=S.mem[w.id];return `<div class="wrow" data-w="${esc(w.id)}"><i class="st ${st[i]}"></i><b>${esc(w.ko)}${numTag(w)}</b><span>${w.lit?`<i class="wlit">(${esc(w.lit)})</i> `:''}${esc(w.tr)}</span>${m?`<small>${m.c}✓ ${m.w}✗</small>`:''}</div>`}).join(''):''}</div></div>`}).join('');
}
$('bProg').onclick=()=>{progLv=S.lv;progOpen=false;show('prog');renderProg()};
$('pQuit').onclick=()=>{show('home');renderHome()};
$('pSel').onclick=()=>{progOpen=!progOpen;renderProg()};
$('pTabs').addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(b){progLv=b.dataset.pl;progOpen=false;renderProg();$('pList').scrollTop=0}});
$('pList').addEventListener('click',e=>{
 const r=e.target.closest('.wrow');if(r){speak(sayText(BYID.get(r.dataset.w)),true);return}
 const u=e.target.closest('.unit>button');if(u){const k=u.parentElement.dataset.u,was=openUnits.has(k),pl=$('pList'),y=pl.scrollTop;
  openUnits.clear();if(!was)openUnits.add(k);renderProg();pl.scrollTop=y;
  if(!was){const el=[...pl.querySelectorAll('.unit')].find(x=>x.dataset.u===k);if(el)pl.scrollTop+=el.getBoundingClientRect().top-pl.getBoundingClientRect().top-6}}
});


// ---------- Yazma: kelimeyi gri harflerin üzerinden yaz (sıra serbest, kapsama ile kontrol) ----------
let YZ=null;
const YZ_OK=w=>/^[가-힣]{1,5}$/.test(sayText(w));
// Yazma: hayvan resimleri (kendi çizimimiz, SVG)
const YZPIC=(()=>{const O='#5b3d22',E=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="4.6" ry="5.6" fill="#2b2420"/><circle cx="${x+1.6}" cy="${y-2}" r="1.6" fill="#fff"/>`,
 B=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#f2a097" opacity=".75"/>`,S=b=>`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
return{
'강아지':S(`<path d="M30 40 Q14 46 18 78 Q22 90 32 84 Q38 64 40 46Z" fill="#9a6a3e" stroke="${O}" stroke-width="3"/><path d="M90 40 Q106 46 102 78 Q98 90 88 84 Q82 64 80 46Z" fill="#9a6a3e" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="64" rx="34" ry="32" fill="#f1d6a8" stroke="${O}" stroke-width="3"/><ellipse cx="74" cy="50" rx="11" ry="9" fill="#e3b77e"/>
 ${E(48,60)}${E(72,60)}<ellipse cx="60" cy="76" rx="14" ry="10" fill="#fbecd2"/><ellipse cx="60" cy="71" rx="6" ry="4.5" fill="#2b2420"/>
 <path d="M60 75 V80 M53 80 Q60 85 67 80" stroke="#2b2420" stroke-width="2.4" fill="none"/><path d="M56 83 Q60 93 64 83Z" fill="#ef6f6c"/>${B(40,72)}${B(80,72)}`),
'고양이':S(`<path d="M28 52 L30 18 L54 36Z" fill="#f0a24a" stroke="${O}" stroke-width="3"/><path d="M92 52 L90 18 L66 36Z" fill="#f0a24a" stroke="${O}" stroke-width="3"/><path d="M33 42 L34 27 L45 36Z M87 42 L86 27 L75 36Z" fill="#f6b7b0"/>
 <ellipse cx="60" cy="66" rx="36" ry="32" fill="#f6b25e" stroke="${O}" stroke-width="3"/><path d="M50 36 Q52 44 50 48 M60 34 V46 M70 36 Q68 44 70 48" stroke="#d9822f" stroke-width="3.4" fill="none"/>
 ${E(47,64)}${E(73,64)}<path d="M56 74 L64 74 L60 79Z" fill="#e07070"/><path d="M60 79 Q55 85 50 82 M60 79 Q65 85 70 82" stroke="#2b2420" stroke-width="2.2" fill="none"/>
 <path d="M24 72 L42 74 M24 80 L42 78 M96 72 L78 74 M96 80 L78 78" stroke="${O}" stroke-width="2" opacity=".7"/>${B(38,76)}${B(82,76)}`),
'토끼':S(`<path d="M44 52 Q30 10 42 8 Q54 8 54 50Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M76 52 Q90 10 78 8 Q66 8 66 50Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M45 46 Q38 18 43 15 Q49 16 50 46Z M75 46 Q82 18 77 15 Q71 16 70 46Z" fill="#f6b7b0"/>
 <ellipse cx="60" cy="74" rx="34" ry="30" fill="#fff" stroke="${O}" stroke-width="3"/>${E(48,70)}${E(72,70)}<ellipse cx="60" cy="80" rx="4.5" ry="3.5" fill="#ef8f8a"/>
 <path d="M60 83 Q55 89 50 86 M60 83 Q65 89 70 86" stroke="#2b2420" stroke-width="2.2" fill="none"/><rect x="56" y="86" width="8" height="8" rx="2" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M60 86 V94" stroke="${O}" stroke-width="1.5"/>${B(38,82)}${B(82,82)}`),
'호랑이':S(`<circle cx="30" cy="38" r="13" fill="#f39233" stroke="${O}" stroke-width="3"/><circle cx="90" cy="38" r="13" fill="#f39233" stroke="${O}" stroke-width="3"/><circle cx="30" cy="38" r="6" fill="#2b2420"/><circle cx="90" cy="38" r="6" fill="#2b2420"/>
 <ellipse cx="60" cy="66" rx="38" ry="34" fill="#f39233" stroke="${O}" stroke-width="3"/>
 <path d="M60 33 V44 M50 34 Q52 40 49 45 M70 34 Q68 40 71 45 M23 60 L35 63 M23 70 L34 70 M97 60 L85 63 M97 70 L86 70" stroke="#2b2420" stroke-width="3.4" fill="none"/>
 <ellipse cx="60" cy="80" rx="20" ry="15" fill="#fff6e6"/>${E(46,62)}${E(74,62)}<path d="M54 74 L66 74 L60 80Z" fill="#2b2420"/><path d="M60 80 Q55 87 49 84 M60 80 Q65 87 71 84" stroke="#2b2420" stroke-width="2.2" fill="none"/>${B(36,76)}${B(84,76)}`),
'사자':S(`<g fill="#b8732e" stroke="${O}" stroke-width="3">${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2,x=60+Math.cos(a)*38,y=62+Math.sin(a)*38;return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15"/>`}).join('')}</g>
 <circle cx="60" cy="62" r="40" fill="#b8732e"/><circle cx="38" cy="36" r="8" fill="#f5c75c" stroke="${O}" stroke-width="3"/><circle cx="82" cy="36" r="8" fill="#f5c75c" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="64" rx="29" ry="28" fill="#f5c75c" stroke="${O}" stroke-width="3"/>${E(49,60)}${E(71,60)}<ellipse cx="60" cy="76" rx="13" ry="9" fill="#fbe3a4"/><path d="M54 70 L66 70 L60 76Z" fill="#7a4a22"/>
 <path d="M60 76 Q55 82 50 79 M60 76 Q65 82 70 79" stroke="#2b2420" stroke-width="2.2" fill="none"/>${B(40,72)}${B(80,72)}`),
'코끼리':S(`<ellipse cx="24" cy="60" rx="20" ry="26" fill="#a9b4c2" stroke="${O}" stroke-width="3"/><ellipse cx="96" cy="60" rx="20" ry="26" fill="#a9b4c2" stroke="${O}" stroke-width="3"/><ellipse cx="25" cy="60" rx="12" ry="17" fill="#f2b6b0" opacity=".8"/><ellipse cx="95" cy="60" rx="12" ry="17" fill="#f2b6b0" opacity=".8"/>
 <ellipse cx="60" cy="56" rx="30" ry="30" fill="#bcc6d2" stroke="${O}" stroke-width="3"/><path d="M52 74 Q50 98 64 106 Q74 110 74 102 Q66 98 68 74Z" fill="#bcc6d2" stroke="${O}" stroke-width="3"/>
 <path d="M58 86 H66 M58 94 H68" stroke="${O}" stroke-width="1.8" opacity=".6"/>${E(48,54)}${E(72,54)}${B(40,68)}${B(80,68)}<path d="M44 76 Q40 84 46 86" stroke="#fff" stroke-width="5" fill="none"/><path d="M76 76 Q80 84 74 86" stroke="#fff" stroke-width="5" fill="none"/>`),
'원숭이':S(`<circle cx="22" cy="60" r="14" fill="#8a5a33" stroke="${O}" stroke-width="3"/><circle cx="98" cy="60" r="14" fill="#8a5a33" stroke="${O}" stroke-width="3"/><circle cx="22" cy="60" r="7" fill="#f0c9a0"/><circle cx="98" cy="60" r="7" fill="#f0c9a0"/>
 <ellipse cx="60" cy="60" rx="36" ry="36" fill="#8a5a33" stroke="${O}" stroke-width="3"/><path d="M60 50 Q50 34 38 46 Q28 58 36 74 Q44 92 60 92 Q76 92 84 74 Q92 58 82 46 Q70 34 60 50Z" fill="#f0c9a0"/>
 ${E(48,58)}${E(72,58)}<ellipse cx="57" cy="70" rx="1.8" ry="2.4" fill="#2b2420"/><ellipse cx="63" cy="70" rx="1.8" ry="2.4" fill="#2b2420"/><path d="M48 78 Q60 88 72 78" stroke="#2b2420" stroke-width="2.6" fill="none"/>${B(40,72)}${B(80,72)}`),
'곰':S(`<circle cx="30" cy="34" r="14" fill="#8b5a2b" stroke="${O}" stroke-width="3"/><circle cx="90" cy="34" r="14" fill="#8b5a2b" stroke="${O}" stroke-width="3"/><circle cx="30" cy="34" r="7" fill="#d9a46a"/><circle cx="90" cy="34" r="7" fill="#d9a46a"/>
 <ellipse cx="60" cy="64" rx="38" ry="35" fill="#8b5a2b" stroke="${O}" stroke-width="3"/><ellipse cx="60" cy="78" rx="18" ry="14" fill="#e2b47d"/>${E(46,60)}${E(74,60)}
 <ellipse cx="60" cy="73" rx="6.5" ry="5" fill="#2b2420"/><path d="M60 77 V82 M53 82 Q60 88 67 82" stroke="#2b2420" stroke-width="2.4" fill="none"/>${B(36,74)}${B(84,74)}`),
'여우':S(`<path d="M24 54 L26 14 L52 36Z" fill="#ec7a2c" stroke="${O}" stroke-width="3"/><path d="M96 54 L94 14 L68 36Z" fill="#ec7a2c" stroke="${O}" stroke-width="3"/><path d="M26 20 L27 30 L35 27Z M94 20 L93 30 L85 27Z" fill="#3b2a20"/>
 <path d="M18 50 Q24 30 60 30 Q96 30 102 50 Q96 78 60 98 Q24 78 18 50Z" fill="#ec7a2c" stroke="${O}" stroke-width="3"/><path d="M20 54 Q40 58 52 72 Q56 86 60 98 Q24 78 20 54Z M100 54 Q80 58 68 72 Q64 86 60 98 Q96 78 100 54Z" fill="#fff6ea"/>
 ${E(45,58)}${E(75,58)}<ellipse cx="60" cy="88" rx="5.5" ry="4.2" fill="#2b2420"/>${B(38,70)}${B(82,70)}`),
'거북이':S(`<ellipse cx="96" cy="64" rx="14" ry="12" fill="#9bd36f" stroke="${O}" stroke-width="3"/>${E(99,61)}<path d="M93 69 Q98 72 104 69" stroke="#2b2420" stroke-width="2" fill="none"/>
 <ellipse cx="34" cy="90" rx="10" ry="7" fill="#9bd36f" stroke="${O}" stroke-width="3"/><ellipse cx="74" cy="90" rx="10" ry="7" fill="#9bd36f" stroke="${O}" stroke-width="3"/><path d="M14 78 L6 82 L14 84Z" fill="#9bd36f" stroke="${O}" stroke-width="2.4"/>
 <path d="M12 80 Q14 34 54 32 Q92 34 90 80Z" fill="#4f9a55" stroke="${O}" stroke-width="3"/><path d="M12 80 H90" stroke="${O}" stroke-width="3"/>
 <path d="M51 42 L63 49 L63 62 L51 69 L39 62 L39 49Z" fill="#6cb86a" stroke="#2f6b3a" stroke-width="2.4"/><path d="M39 49 L26 46 M63 49 L76 46 M39 62 L26 70 M63 62 L76 70 M51 69 V80 M51 42 V34" stroke="#2f6b3a" stroke-width="2.4"/>${B(102,68)}`),
'돼지':S(`<path d="M30 36 L26 14 L48 28Z M90 36 L94 14 L72 28Z" fill="#f4a7b4" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="64" rx="38" ry="34" fill="#f7bcc6" stroke="${O}" stroke-width="3"/>${E(44,56)}${E(76,56)}
 <ellipse cx="60" cy="76" rx="16" ry="12" fill="#f29aaa" stroke="${O}" stroke-width="2.6"/><ellipse cx="54" cy="76" rx="3" ry="4.4" fill="#8a3e4c"/><ellipse cx="66" cy="76" rx="3" ry="4.4" fill="#8a3e4c"/>${B(34,72)}${B(86,72)}`),
'소':S(`<path d="M30 34 Q20 18 28 10 Q32 22 40 30Z M90 34 Q100 18 92 10 Q88 22 80 30Z" fill="#f3e3c0" stroke="${O}" stroke-width="3"/>
 <ellipse cx="22" cy="48" rx="13" ry="7" fill="#fff" stroke="${O}" stroke-width="3"/><ellipse cx="98" cy="48" rx="13" ry="7" fill="#fff" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="58" rx="32" ry="32" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M36 36 Q50 30 52 46 Q44 56 34 50Z" fill="#3b2f2a"/><circle cx="80" cy="44" r="7" fill="#3b2f2a"/>
 ${E(47,58)}${E(73,58)}<ellipse cx="60" cy="84" rx="24" ry="16" fill="#f6b8b0" stroke="${O}" stroke-width="3"/><ellipse cx="52" cy="84" rx="3.4" ry="4.6" fill="#8a3e4c"/><ellipse cx="68" cy="84" rx="3.4" ry="4.6" fill="#8a3e4c"/>`),
'말':S(`<path d="M42 30 L40 10 L54 24Z M74 30 L78 10 L64 24Z" fill="#a8693a" stroke="${O}" stroke-width="3"/>
 <path d="M38 34 Q60 14 82 34 Q90 60 80 88 Q72 104 60 104 Q48 104 40 88 Q30 60 38 34Z" fill="#b97a45" stroke="${O}" stroke-width="3"/>
 <path d="M50 20 Q60 10 70 20 Q66 36 60 44 Q54 36 50 20Z" fill="#4a2f1e"/><ellipse cx="60" cy="90" rx="18" ry="13" fill="#d9a77a"/>
 ${E(46,54)}${E(74,54)}<ellipse cx="53" cy="90" rx="3" ry="4.2" fill="#4a2f1e"/><ellipse cx="67" cy="90" rx="3" ry="4.2" fill="#4a2f1e"/><path d="M58 52 L60 64 L62 52Z" fill="#fff"/>`),
'양':S(`<g fill="#fbf7ee" stroke="${O}" stroke-width="3">${Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2,x=60+Math.cos(a)*32,y=60+Math.sin(a)*30;return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14"/>`}).join('')}</g>
 <ellipse cx="60" cy="60" rx="32" ry="30" fill="#fbf7ee"/><ellipse cx="26" cy="58" rx="11" ry="6" fill="#4a3a33" stroke="${O}" stroke-width="2.4"/><ellipse cx="94" cy="58" rx="11" ry="6" fill="#4a3a33" stroke="${O}" stroke-width="2.4"/>
 <ellipse cx="60" cy="66" rx="20" ry="23" fill="#4a3a33" stroke="${O}" stroke-width="3"/><g transform="translate(0 2)">${E(52,62)}${E(68,62)}</g><path d="M55 78 Q60 82 65 78" stroke="#fff" stroke-width="2.2" fill="none"/>`),
'닭':S(`<path d="M50 30 Q48 16 56 18 Q58 8 64 14 Q70 8 72 18 Q80 18 74 32Z" fill="#e8453c" stroke="${O}" stroke-width="3"/>
 <ellipse cx="60" cy="62" rx="32" ry="34" fill="#fff" stroke="${O}" stroke-width="3"/>${E(48,54)}${E(72,54)}
 <path d="M52 64 L68 64 L60 76Z" fill="#f2a52b" stroke="${O}" stroke-width="2.4"/><path d="M56 76 Q60 90 64 76" fill="#e8453c" stroke="${O}" stroke-width="2"/>${B(38,68)}${B(82,68)}`),
'오리':S(`<ellipse cx="60" cy="60" rx="34" ry="34" fill="#fde17a" stroke="${O}" stroke-width="3"/><path d="M56 28 Q60 16 66 26" stroke="${O}" stroke-width="3" fill="#fde17a"/>
 ${E(46,54)}${E(74,54)}<path d="M40 72 Q60 62 80 72 Q76 86 60 86 Q44 86 40 72Z" fill="#f29a32" stroke="${O}" stroke-width="3"/><path d="M42 74 Q60 72 78 74" stroke="${O}" stroke-width="2" fill="none"/>${B(34,68)}${B(86,68)}`),
'개구리':S(`<circle cx="38" cy="38" r="16" fill="#7cc46a" stroke="${O}" stroke-width="3"/><circle cx="82" cy="38" r="16" fill="#7cc46a" stroke="${O}" stroke-width="3"/>
 <circle cx="38" cy="38" r="9" fill="#fff"/><circle cx="82" cy="38" r="9" fill="#fff"/><circle cx="39" cy="39" r="5" fill="#2b2420"/><circle cx="83" cy="39" r="5" fill="#2b2420"/>
 <ellipse cx="60" cy="70" rx="42" ry="30" fill="#7cc46a" stroke="${O}" stroke-width="3"/><path d="M34 70 Q60 92 86 70" stroke="#2b2420" stroke-width="3" fill="none"/>${B(30,80)}${B(90,80)}`),
'판다':S(`<circle cx="30" cy="34" r="14" fill="#2b2420"/><circle cx="90" cy="34" r="14" fill="#2b2420"/>
 <ellipse cx="60" cy="64" rx="38" ry="35" fill="#fff" stroke="${O}" stroke-width="3"/><ellipse cx="44" cy="60" rx="11" ry="14" fill="#2b2420" transform="rotate(25 44 60)"/><ellipse cx="76" cy="60" rx="11" ry="14" fill="#2b2420" transform="rotate(-25 76 60)"/>
 <circle cx="45" cy="60" r="4.4" fill="#fff"/><circle cx="75" cy="60" r="4.4" fill="#fff"/><circle cx="46" cy="61" r="2.4" fill="#2b2420"/><circle cx="74" cy="61" r="2.4" fill="#2b2420"/>
 <ellipse cx="60" cy="76" rx="6" ry="4.4" fill="#2b2420"/><path d="M60 80 V84 M54 84 Q60 89 66 84" stroke="#2b2420" stroke-width="2.4" fill="none"/>${B(36,78)}${B(84,78)}`),
'기린':S(`<path d="M46 26 V12 M74 26 V12" stroke="${O}" stroke-width="4"/><circle cx="46" cy="11" r="5" fill="#a8693a"/><circle cx="74" cy="11" r="5" fill="#a8693a"/>
 <ellipse cx="32" cy="38" rx="11" ry="6" fill="#f2c25a" stroke="${O}" stroke-width="2.6"/><ellipse cx="88" cy="38" rx="11" ry="6" fill="#f2c25a" stroke="${O}" stroke-width="2.6"/>
 <path d="M38 30 Q60 18 82 30 Q90 60 82 90 Q72 104 60 104 Q48 104 38 90 Q30 60 38 30Z" fill="#f6cf6a" stroke="${O}" stroke-width="3"/>
 <path d="M44 40 l8 -3 l3 7 l-8 4Z M70 36 l9 2 l-2 8 l-8 -2Z M40 66 l7 -2 l2 7 l-7 2Z M78 68 l6 2 l-2 7 l-6 -2Z" fill="#c98a3a"/>
 <ellipse cx="60" cy="88" rx="17" ry="12" fill="#f8e0a6"/>${E(48,56)}${E(72,56)}<ellipse cx="54" cy="88" rx="2.6" ry="3.6" fill="#5b3d22"/><ellipse cx="66" cy="88" rx="2.6" ry="3.6" fill="#5b3d22"/>`),
'펭귄':S(`<ellipse cx="60" cy="62" rx="38" ry="40" fill="#2f3a4c" stroke="${O}" stroke-width="3"/><path d="M60 40 Q36 30 32 58 Q30 92 60 98 Q90 92 88 58 Q84 30 60 40Z" fill="#fff"/>
 ${E(48,56)}${E(72,56)}<path d="M52 66 L68 66 L60 76Z" fill="#f29a32" stroke="${O}" stroke-width="2.4"/>${B(38,70)}${B(82,70)}`),
'#food':S(`<path d="M34 30 Q40 20 36 12 M50 28 Q56 18 52 10" stroke="#c9b8a0" stroke-width="3" fill="none"/>
 <path d="M14 54 H106 Q104 96 60 100 Q16 96 14 54Z" fill="#3f6fa8" stroke="${O}" stroke-width="3"/><path d="M22 66 Q60 74 98 66" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
 <path d="M18 54 Q22 38 40 40 Q48 30 62 36 Q76 30 86 40 Q102 38 102 54Z" fill="#fff8ea" stroke="${O}" stroke-width="3"/><circle cx="46" cy="46" r="6" fill="#f2c94c"/><path d="M62 44 l10 -4 l2 6Z" fill="#e8453c"/><path d="M78 44 q6 -6 10 0" stroke="#4f9a55" stroke-width="4" fill="none"/>
 <path d="M88 8 L70 52 M98 12 L76 54" stroke="#a8693a" stroke-width="4"/>`),
'#fruit':S(`<path d="M60 34 Q58 18 66 10" stroke="#6b4423" stroke-width="4" fill="none"/><path d="M62 22 Q78 8 90 18 Q78 30 62 22Z" fill="#6cb86a" stroke="${O}" stroke-width="2.6"/>
 <path d="M60 36 Q36 22 22 46 Q12 78 34 98 Q48 110 60 100 Q72 110 86 98 Q108 78 98 46 Q84 22 60 36Z" fill="#e8453c" stroke="${O}" stroke-width="3"/>
 <path d="M34 52 Q30 62 34 72" stroke="#fff" stroke-width="5" fill="none" opacity=".75"/>`),
'#family':S(`<circle cx="38" cy="40" r="16" fill="#f1d0a8" stroke="${O}" stroke-width="3"/><path d="M22 38 Q24 18 40 20 Q54 22 54 38 Q46 28 22 38Z" fill="#4a2f1e"/>
 <circle cx="82" cy="40" r="16" fill="#f1d0a8" stroke="${O}" stroke-width="3"/><path d="M66 44 Q62 20 82 20 Q102 20 98 44 Q100 30 82 28 Q66 30 66 44Z" fill="#7a4a22"/>
 <path d="M16 104 Q16 62 38 62 Q60 62 60 104Z" fill="#3f6fa8" stroke="${O}" stroke-width="3"/><path d="M60 104 Q60 62 82 62 Q104 62 104 104Z" fill="#e8705a" stroke="${O}" stroke-width="3"/>
 <circle cx="60" cy="74" r="11" fill="#f1d0a8" stroke="${O}" stroke-width="3"/><path d="M46 106 Q46 88 60 88 Q74 88 74 106Z" fill="#f2c94c" stroke="${O}" stroke-width="3"/>
 <circle cx="33" cy="40" r="2.2" fill="#2b2420"/><circle cx="43" cy="40" r="2.2" fill="#2b2420"/><circle cx="77" cy="40" r="2.2" fill="#2b2420"/><circle cx="87" cy="40" r="2.2" fill="#2b2420"/><circle cx="56" cy="74" r="1.8" fill="#2b2420"/><circle cx="64" cy="74" r="1.8" fill="#2b2420"/>`),
'#body':S(`<path d="M36 108 V64 Q36 56 42 56 Q48 56 48 64 V24 Q48 16 54 16 Q60 16 60 24 V54 V18 Q60 10 66 10 Q72 10 72 18 V54 V24 Q72 16 78 16 Q84 16 84 24 V58 V40 Q84 32 90 32 Q96 32 96 40 V76 Q96 98 82 108Z" fill="#f1d0a8" stroke="${O}" stroke-width="3"/>
 <path d="M60 54 V40 M72 54 V40" stroke="${O}" stroke-width="2" opacity=".4"/>`),
'#home':S(`<path d="M16 58 L60 20 L104 58" fill="#d9534f" stroke="${O}" stroke-width="3"/><path d="M24 56 V104 H96 V56 L60 26Z" fill="#fff4dc" stroke="${O}" stroke-width="3"/>
 <path d="M10 60 L60 16 L110 60" fill="none" stroke="#a8322e" stroke-width="7"/><rect x="50" y="70" width="20" height="34" rx="3" fill="#a8693a" stroke="${O}" stroke-width="3"/><circle cx="65" cy="88" r="2" fill="#f2c94c"/>
 <rect x="30" y="66" width="14" height="14" fill="#9fd3ea" stroke="${O}" stroke-width="2.6"/><rect x="76" y="66" width="14" height="14" fill="#9fd3ea" stroke="${O}" stroke-width="2.6"/>`),
'#school':S(`<path d="M14 34 Q36 26 58 36 V100 Q36 90 14 98Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M106 34 Q84 26 62 36 V100 Q84 90 106 98Z" fill="#fff" stroke="${O}" stroke-width="3"/>
 <path d="M10 40 V104 Q36 94 60 104 Q84 94 110 104 V40" fill="none" stroke="#3f6fa8" stroke-width="4"/><path d="M22 48 Q36 44 50 50 M22 60 Q36 56 50 62 M22 72 Q36 68 50 74 M70 50 Q84 44 98 48 M70 62 Q84 56 98 60" stroke="#9aa6b8" stroke-width="2.4" fill="none"/>
 <path d="M76 90 L100 16 L110 20 L86 94 L76 100Z" fill="#f2c94c" stroke="${O}" stroke-width="3"/><path d="M100 16 L110 20 L112 12 Q106 6 102 10Z" fill="#f29aaa" stroke="${O}" stroke-width="2.6"/>`),
'#nature':S(`<circle cx="40" cy="40" r="16" fill="#f7c948" stroke="${O}" stroke-width="3"/><path d="M40 12 V18 M40 62 V68 M12 40 H18 M62 40 H68 M20 20 L24 24 M56 56 L60 60 M20 60 L24 56 M56 24 L60 20" stroke="#e8a62a" stroke-width="3.4"/>
 <path d="M44 68 Q42 50 60 50 Q66 36 84 42 Q100 40 102 56 Q114 60 108 72 H48 Q40 74 44 68Z" fill="#fff" stroke="${O}" stroke-width="3"/>
 <path d="M58 82 L54 92 M72 82 L68 92 M86 82 L82 92 M64 96 L60 106 M80 96 L76 106" stroke="#4a8fd0" stroke-width="3.4"/>`)
}})();
// Yazma · 사자성어 resimleri (kendi çizimimiz, SVG 320×200) — kahraman: Deongi
const YZSAJA=(()=>{const O='#4a3220',S=(id,b)=>`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><defs>
<radialGradient id="${id}s" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#e2bd86"/><stop offset=".6" stop-color="#b98b55"/><stop offset="1" stop-color="#8f6638"/></radialGradient>
<linearGradient id="${id}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcf7"/><stop offset="1" stop-color="#eaf7ff"/></linearGradient>
<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd36f"/><stop offset="1" stop-color="#6fae4a"/></linearGradient>
<radialGradient id="${id}c" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffc27a"/><stop offset="1" stop-color="#e9883a"/></radialGradient></defs><clipPath id="${id}r"><rect width="320" height="200" rx="16"/></clipPath><g clip-path="url(#${id}r)">${b}</g></svg>`,
 // Deongi: (x,y)=ayak ortası, s=ölçek, e=ifade
 D=(id,x,y,s,e,extra='')=>{const eye={happy:`<path d="M-12 -31 q4 -5 8 0 M4 -31 q4 -5 8 0" stroke="#2b2018" stroke-width="2.6" fill="none"/>`,
   tired:`<path d="M-12 -30 h8 M4 -30 h8" stroke="#2b2018" stroke-width="2.6"/><path d="M-12 -33 q4 -2 8 0 M4 -33 q4 -2 8 0" stroke="#2b2018" stroke-width="1.6" fill="none" opacity=".6"/>`,
   sleep:`<path d="M-12 -30 q4 3 8 0 M4 -30 q4 3 8 0" stroke="#2b2018" stroke-width="2.4" fill="none"/>`,
   ask:`<ellipse cx="-8" cy="-31" rx="2.6" ry="3.4" fill="#2b2018"/><ellipse cx="8" cy="-31" rx="2.6" ry="3.4" fill="#2b2018"/><circle cx="-7" cy="-32.5" r="1" fill="#fff"/><circle cx="9" cy="-32.5" r="1" fill="#fff"/>`,
   norm:`<circle cx="-8" cy="-31" r="2.8" fill="#2b2018"/><circle cx="8" cy="-31" r="2.8" fill="#2b2018"/><circle cx="-7" cy="-32.2" r="1" fill="#fff"/><circle cx="9" cy="-32.2" r="1" fill="#fff"/>`}[e]||'';
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="24" ry="4.5" fill="#000" opacity=".15"/>${extra.split('|')[0]||''}
  <path d="M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z" fill="url(#${id}s)" stroke="${O}" stroke-width="2.6"/>
  <path d="M-3 -56 Q-17 -32 -6 -5" stroke="#f1dcb2" stroke-width="4.2" fill="none" opacity=".75"/>${eye}
  <ellipse cx="-17" cy="-23" rx="4.6" ry="2.6" fill="#f08f80" opacity=".55"/><ellipse cx="17" cy="-23" rx="4.6" ry="2.6" fill="#f08f80" opacity=".55"/>
  <path d="M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z" fill="#3a2416"/>${extra.split('|')[1]||''}</g>`},
 cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".95"><circle cx="0" cy="0" r="12"/><circle cx="14" cy="-6" r="15"/><circle cx="30" cy="0" r="11"/><rect x="0" y="0" width="30" height="11" rx="5"/></g>`,
 star=(x,y,s,c='#ffd54a')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z" fill="${c}" stroke="${O}" stroke-width="1.4"/>`,
 bird=(x,y,c,c2,flip)=>`<g transform="translate(${x} ${y})${flip?' scale(-1 1)':''}"><path d="M-17 2 Q-30 -4 -29 -14 Q-20 -10 -12 -4Z" fill="${c2}" stroke="${O}" stroke-width="2"/>
  <ellipse cx="0" cy="0" rx="18" ry="15" fill="${c}" stroke="${O}" stroke-width="2.4"/><ellipse cx="3" cy="5" rx="10" ry="7.5" fill="#fff7e8"/><path d="M-10 -2 Q-4 8 6 2 Q-2 -6 -10 -2Z" fill="${c2}" stroke="${O}" stroke-width="1.8"/>
  <path d="M15 -5 L27 -2 L15 2Z" fill="#f6a623" stroke="${O}" stroke-width="1.8"/><path d="M4 -9 l6 6 M10 -9 l-6 6" stroke="#2b2018" stroke-width="2.2"/><ellipse cx="11" cy="1" rx="3" ry="2" fill="#f08f80" opacity=".6"/>
  <path d="M-5 14 v6 m-3 0 h6 M5 14 v6 m-3 0 h6" stroke="#f6a623" stroke-width="2"/></g>`,
 cat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="26" ry="4.5" fill="#000" opacity=".15"/>
  <path d="M18 -6 Q44 -10 40 -34 Q38 -44 30 -40 Q36 -24 16 -18Z" fill="url(#__c)" stroke="${O}" stroke-width="2.2"/>
  <path d="M-22 0 Q-26 -36 0 -40 Q26 -36 22 0Z" fill="url(#__c)" stroke="${O}" stroke-width="2.4"/><path d="M-8 -2 Q0 -24 8 -2Z" fill="#fff3e0"/>
  <path d="M-21 -54 L-18 -80 L-2 -66Z M21 -54 L18 -80 L2 -66Z" fill="url(#__c)" stroke="${O}" stroke-width="2.4"/><path d="M-17 -60 L-16 -73 L-8 -66Z M17 -60 L16 -73 L8 -66Z" fill="#f7b8ae"/>
  <ellipse cx="0" cy="-50" rx="26" ry="22" fill="url(#__c)" stroke="${O}" stroke-width="2.4"/><path d="M-6 -71 q2 6 0 10 M0 -72 v10 M6 -71 q-2 6 0 10" stroke="#c96a26" stroke-width="2.6" fill="none"/>
  <path d="M-15 -52 q4 -5 8 0 M7 -52 q4 -5 8 0" stroke="#2b2018" stroke-width="2.6" fill="none"/><path d="M-3 -44 h6 l-3 3.4Z" fill="#e0707a"/><path d="M0 -40.6 q-4 4 -8 2 M0 -40.6 q4 4 8 2" stroke="#2b2018" stroke-width="1.8" fill="none"/>
  <path d="M-30 -46 l12 2 M-30 -40 l12 0 M30 -46 l-12 2 M30 -40 l-12 0" stroke="${O}" stroke-width="1.4" opacity=".6"/><ellipse cx="-15" cy="-41" rx="4" ry="2.4" fill="#f08f80" opacity=".6"/><ellipse cx="15" cy="-41" rx="4" ry="2.4" fill="#f08f80" opacity=".6"/>
  <path d="M-14 0 v-10 M14 0 v-10" stroke="${O}" stroke-width="2"/></g>`,
 bubble=(x,y,w,h,tx,ty,body)=>`<g><path d="M${x+12} ${y} H${x+w-12} Q${x+w} ${y} ${x+w} ${y+12} V${y+h-12} Q${x+w} ${y+h} ${x+w-12} ${y+h} H${tx+10} L${tx} ${ty} L${tx-6} ${y+h} H${x+12} Q${x} ${y+h} ${x} ${y+h-12} V${y+12} Q${x} ${y} ${x+12} ${y}Z" fill="#fff" stroke="${O}" stroke-width="2.4"/>${body}</g>`;
return{
'일석이조':S('sa',`<rect width="320" height="200" fill="url(#sak)"/>
 <g transform="translate(276 34)"><circle r="17" fill="#ffd86b"/><g stroke="#ffd86b" stroke-width="3.4">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return`<path d="M${(Math.cos(a)*23).toFixed(1)} ${(Math.sin(a)*23).toFixed(1)} L${(Math.cos(a)*30).toFixed(1)} ${(Math.sin(a)*30).toFixed(1)}"/>`}).join('')}</g></g>
 ${cloud(30,40,1)}${cloud(132,26,.8)}
 <path d="M0 160 Q80 140 170 152 T320 146 V200 H0Z" fill="url(#sag)"/><path d="M0 160 Q80 140 170 152 T320 146" stroke="#5e9a3c" stroke-width="2" fill="none"/>
 ${[[24,172,'#f6b7c8'],[136,178,'#ffd54a'],[300,170,'#fff'],[164,186,'#f6b7c8']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><path d="M0 0 v8" stroke="#4f8a33" stroke-width="2"/>${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*3.4).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*3.4).toFixed(1)}" r="2.6" fill="${c}"/>`).join('')}<circle r="2" fill="#f6a623"/></g>`).join('')}
 <path d="M262 200 Q258 150 266 100 L280 100 Q276 150 286 200Z" fill="#9a6a3e" stroke="${O}" stroke-width="2.4"/><path d="M268 140 q4 -6 2 -14 M274 170 q-3 -6 0 -12" stroke="${O}" stroke-width="1.6" fill="none" opacity=".5"/>
 <path d="M150 104 Q210 96 270 104 L272 112 Q210 104 152 112Z" fill="#9a6a3e" stroke="${O}" stroke-width="2.4"/>
 <g stroke="${O}" stroke-width="2.2"><circle cx="278" cy="64" r="30" fill="#5fa84a"/><circle cx="246" cy="78" r="22" fill="#6dbb55"/><circle cx="306" cy="88" r="22" fill="#6dbb55"/><circle cx="290" cy="38" r="20" fill="#7ccb62"/></g>
 <circle cx="270" cy="52" r="5" fill="#e8453c" stroke="${O}" stroke-width="1.6"/><circle cx="300" cy="70" r="5" fill="#e8453c" stroke="${O}" stroke-width="1.6"/>
 ${bird(184,86,'#f4978e','#e07065')}${bird(234,86,'#8cc4f2','#5b9fd8',true)}
 <g transform="translate(209 66)"><path d="M-16 -4 l-8 -4 M16 -4 l8 -4 M0 -14 v-9 M-11 -12 l-5 -7 M11 -12 l5 -7" stroke="#f6a623" stroke-width="2.6"/><ellipse rx="9" ry="8" fill="#9aa1a8" stroke="${O}" stroke-width="2.2"/><path d="M-4 -3 q3 -2 6 0" stroke="#fff" stroke-width="1.8" fill="none"/></g>
 ${star(180,58,.8)}${star(240,56,.75)}${star(212,40,.6)}
 <path d="M104 112 Q150 40 200 62" stroke="#6b7a90" stroke-width="2.4" fill="none" stroke-dasharray="5 6"/>
 ${D('sa',70,176,1.05,'ask',`|<path d="M24 -34 Q36 -42 40 -54" stroke="${O}" stroke-width="5"/><circle cx="41" cy="-56" r="5" fill="#e2bd86" stroke="${O}" stroke-width="2"/><path d="M44 -58 L40 -82 M44 -58 L58 -76" stroke="#8a5a2b" stroke-width="5"/><path d="M40 -82 Q46 -70 58 -76" stroke="#e8453c" stroke-width="2" fill="none"/><path d="M-24 -34 Q-32 -30 -34 -22" stroke="${O}" stroke-width="5"/><circle cx="-34" cy="-20" r="5" fill="#e2bd86" stroke="${O}" stroke-width="2"/>`)}`),
'작심삼일':S('sb',`<rect width="320" height="200" fill="#fff6e3"/>
 ${[0,1,2].map(i=>{const x=8+i*104;return`<g><rect x="${x}" y="8" width="96" height="184" rx="12" fill="${['#fffbe9','#f7f3ea','#ece8f6'][i]}" stroke="${O}" stroke-width="2.4"/><path d="M${x} 20 Q${x} 8 ${x+12} 8 H${x+84} Q${x+96} 8 ${x+96} 20 V36 H${x}Z" fill="#e8453c" stroke="${O}" stroke-width="2.4"/><circle cx="${x+24}" cy="8" r="3.4" fill="#fff" stroke="${O}" stroke-width="1.8"/><circle cx="${x+72}" cy="8" r="3.4" fill="#fff" stroke="${O}" stroke-width="1.8"/><text x="${x+48}" y="29" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="15" fill="#fff">${i+1}일</text></g>`}).join('')}
 ${star(20,52,.7)}${star(92,52,.55)}
 <g transform="translate(56 52)"><rect x="-26" y="-11" width="52" height="20" rx="6" fill="#3f6fa8" stroke="${O}" stroke-width="2"/><text x="0" y="4" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="12" fill="#fff">결심!</text></g>
 ${D('sb',56,178,.95,'happy',`|<path d="M-26 -48 Q0 -56 26 -48 L26 -42 Q0 -50 -26 -42Z" fill="#e8453c" stroke="${O}" stroke-width="2"/><path d="M26 -46 l10 -4 l-2 8Z" fill="#e8453c" stroke="${O}" stroke-width="1.6"/><path d="M-26 -30 Q-40 -52 -36 -80" stroke="${O}" stroke-width="5"/><path d="M26 -30 Q40 -52 36 -80" stroke="${O}" stroke-width="5"/><g transform="translate(0 -84)"><rect x="-38" y="-3" width="76" height="6" rx="3" fill="#8a96a8" stroke="${O}" stroke-width="1.6"/><rect x="-47" y="-11" width="10" height="22" rx="3" fill="#4a5568" stroke="${O}" stroke-width="1.6"/><rect x="37" y="-11" width="10" height="22" rx="3" fill="#4a5568" stroke="${O}" stroke-width="1.6"/></g>`)}
<path d="M176 70 q4 6 0 12 q-6 -2 -4 -8Z" fill="#7ac2f0" stroke="${O}" stroke-width="1.4"/>
 ${D('sb',160,178,.95,'tired',`|<g transform="translate(-30 -2)"><rect x="-12" y="-2.5" width="24" height="5" rx="2.5" fill="#8a96a8" stroke="${O}" stroke-width="1.4"/><rect x="-17" y="-8" width="7" height="16" rx="2.5" fill="#4a5568" stroke="${O}" stroke-width="1.4"/><rect x="10" y="-8" width="7" height="16" rx="2.5" fill="#4a5568" stroke="${O}" stroke-width="1.4"/></g><path d="M-26 -26 Q-34 -16 -32 -6" stroke="${O}" stroke-width="5"/><path d="M26 -26 Q34 -16 32 -6" stroke="${O}" stroke-width="5"/><path d="M-6 -13 q6 -3 12 0" stroke="#2b2018" stroke-width="2" fill="none"/>`)}
 <g transform="translate(264 178)"><path d="M-44 0 V-40 Q-44 -48 -36 -48 H36 Q44 -48 44 -40 V0Z" fill="#c95b4a" stroke="${O}" stroke-width="2.4"/><rect x="-48" y="-30" width="96" height="22" rx="8" fill="#e07a66" stroke="${O}" stroke-width="2.4"/><path d="M-40 0 v8 M40 0 v8" stroke="${O}" stroke-width="3"/></g>
 ${D('sb',258,164,.88,'sleep',`|<path d="M-6 -13 q6 2 12 0" stroke="#2b2018" stroke-width="2" fill="none"/><g transform="translate(24 -10) rotate(14)"><path d="M-8 -12 H8 L10 12 H-10Z" fill="#f2c94c" stroke="${O}" stroke-width="1.8"/><path d="M-8 -12 l3 -3 l3 3 l3 -3 l3 3 l3 -3" stroke="${O}" stroke-width="1.4" fill="none"/></g>`)}
 <g font-family="sans-serif" font-weight="900" fill="#6b7a90"><text x="270" y="98" font-size="13">z</text><text x="280" y="84" font-size="17">z</text><text x="292" y="66" font-size="22">Z</text></g>
 <g transform="translate(232 72) rotate(-8)"><rect x="-14" y="-16" width="28" height="32" fill="#fff" stroke="${O}" stroke-width="1.8"/><path d="M-9 -8 h18 M-9 -2 h18 M-9 4 h12" stroke="#c3cad6" stroke-width="2"/><path d="M-14 16 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l3 6" fill="#ece8f6" stroke="${O}" stroke-width="1.4"/></g>`),
'동문서답':S('sc',`<defs><radialGradient id="__c" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffc27a"/><stop offset="1" stop-color="#e9883a"/></radialGradient></defs>
 <rect width="320" height="200" fill="#eef8ea"/><path d="M0 150 H320 V200 H0Z" fill="#d9c49a"/><path d="M0 150 H320" stroke="#b79d6c" stroke-width="2"/>
 ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*44} 166 h26" stroke="#c9b283" stroke-width="2"/>`).join('')}
 ${bubble(10,10,128,58,78,82,`<g transform="translate(46 39)"><circle r="19" fill="#fff8ea" stroke="${O}" stroke-width="2.2"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<circle cx="${(Math.sin(i*Math.PI/6)*14).toFixed(1)}" cy="${(-Math.cos(i*Math.PI/6)*14).toFixed(1)}" r="1.3" fill="${O}"/>`).join('')}<path d="M0 0 V-11 M0 0 L8 4" stroke="${O}" stroke-width="2.6"/><circle r="2" fill="#e8453c"/></g><text x="98" y="52" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="34" fill="#3f6fa8">?</text>`)}
 ${bubble(176,10,134,58,232,82,`<g transform="translate(212 40) rotate(-20)"><path d="M-18 6 Q-14 -16 10 -18 Q-4 -8 -2 10 Q-10 14 -18 6Z" fill="#ffd54a" stroke="${O}" stroke-width="2"/><path d="M8 -18 l6 -4" stroke="#6b4a1e" stroke-width="3"/></g><g transform="translate(252 40)"><path d="M-10 -10 L0 14 L10 -10Z" fill="#e8b27a" stroke="${O}" stroke-width="2"/><circle cy="-12" r="11" fill="#f9b6c8" stroke="${O}" stroke-width="2"/><circle cx="-4" cy="-16" r="2.2" fill="#fff" opacity=".8"/></g><text x="288" y="52" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="28" fill="#e8453c">!</text>`)}
 ${D('sc',82,178,1.15,'ask',`|<path d="M-26 -30 Q-36 -40 -30 -50" stroke="${O}" stroke-width="5"/><circle cx="-29" cy="-52" r="5" fill="#e2bd86" stroke="${O}" stroke-width="2"/><path d="M-4 -12 h8" stroke="#2b2018" stroke-width="2"/>`)}
 ${cat(238,178,1.15)}
 <text x="160" y="128" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="30" fill="#e8453c">≠</text>
 <g transform="translate(112 104)"><path d="M0 0 q4 6 0 12 q-6 -2 -4 -8Z" fill="#7ac2f0" stroke="${O}" stroke-width="1.4"/></g>`)
}})();
// 속담 resimleri (kendi çizimimiz, SVG 320×200) — kahraman: Deongi
/* Ücretsiz 10 resim: deongi_premium/pics_free.js + pics_helpers.js ile üretildi (/tmp/free.js). */
const SOKPIC={"가는 말이 고와야 오는 말이 곱다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"pas\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"pak\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"pag\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"pac\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"paL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"paV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"pah\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#paw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#paw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#paw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"par\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"paw\" clip-path=\"url(#par)\"><defs><radialGradient id=\"__c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient></defs>\n <rect width=\"320\" height=\"200\" fill=\"#fdeef2\"/><path d=\"M0 156 H320 V200 H0Z\" fill=\"#f4d6a8\"/><path d=\"M0 156 H320\" stroke=\"#d8b37c\" stroke-width=\"2\"/>\n <path transform=\"translate(30 30) scale(.6)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f7a8bd\"/><path transform=\"translate(290 24) scale(.6)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f7a8bd\"/><path transform=\"translate(160 18) scale(.6)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f7a8bd\"/>\n <g><path d=\"M26 22 H122 Q134 22 134 34 V66 Q134 78 122 78 H84 L74 90 L68 78 H26 Q14 78 14 66 V34 Q14 22 26 22Z\" fill=\"#fff\" stroke=\"#3b4a6b\" stroke-width=\"1.8\"/><g transform=\"translate(46 50)\"><path d=\"M0 -2 l-6 18 M0 -2 l6 18\" stroke=\"#5e9a3c\" stroke-width=\"2.4\"/><ellipse cx=\"7.0\" cy=\"-6.0\" rx=\"6\" ry=\"6\" fill=\"#f6b7c8\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><ellipse cx=\"2.2\" cy=\"0.7\" rx=\"6\" ry=\"6\" fill=\"#f6b7c8\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><ellipse cx=\"-5.7\" cy=\"-1.9\" rx=\"6\" ry=\"6\" fill=\"#f6b7c8\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><ellipse cx=\"-5.7\" cy=\"-10.1\" rx=\"6\" ry=\"6\" fill=\"#f6b7c8\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><ellipse cx=\"2.2\" cy=\"-12.7\" rx=\"6\" ry=\"6\" fill=\"#f6b7c8\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><circle cy=\"-6\" r=\"4\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/></g><text x=\"98\" y=\"60\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"22\" fill=\"#e8607a\">♪</text></g>\n <g><path d=\"M198 22 H294 Q306 22 306 34 V66 Q306 78 294 78 H256 L246 90 L240 78 H198 Q186 78 186 66 V34 Q186 22 198 22Z\" fill=\"#fff\" stroke=\"#3b4a6b\" stroke-width=\"1.8\"/><g transform=\"translate(228 52)\"><path d=\"M0 8 C-16 -6 -24 8 0 22 C24 8 16 -6 0 8Z\" transform=\"translate(0 -12)\" fill=\"#e8453c\" stroke=\"#4a3220\" stroke-width=\"2\"/></g><g transform=\"translate(268 48)\"><path d=\"M0 8 C-10 -2 -15 6 0 15 C15 6 10 -2 0 8Z\" transform=\"translate(0 -6)\" fill=\"#f7a8bd\" stroke=\"#4a3220\" stroke-width=\"1.6\"/></g></g>\n <g transform=\"translate(84 180) scale(1.15)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#pas)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -30 Q38 -36 44 -46\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q38 -36 44 -46\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"45\" cy=\"-48\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <g transform=\"translate(240 180) scale(1.1)\"><ellipse cx=\"0\" cy=\"1\" rx=\"26\" ry=\"4.5\" fill=\"#000\" opacity=\".15\"/>\n  <path d=\"M18 -6 Q44 -10 40 -34 Q38 -44 30 -40 Q36 -24 16 -18Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.2\"/>\n  <path d=\"M-22 0 Q-26 -36 0 -40 Q26 -36 22 0Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-8 -2 Q0 -24 8 -2Z\" fill=\"#fff3e0\"/>\n  <path d=\"M-21 -54 L-18 -80 L-2 -66Z M21 -54 L18 -80 L2 -66Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-17 -60 L-16 -73 L-8 -66Z M17 -60 L16 -73 L8 -66Z\" fill=\"#f7b8ae\"/>\n  <ellipse cx=\"0\" cy=\"-50\" rx=\"26\" ry=\"22\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-6 -71 q2 6 0 10 M0 -72 v10 M6 -71 q-2 6 0 10\" stroke=\"#c96a26\" stroke-width=\"2.6\" fill=\"none\"/>\n  <path d=\"M-15 -52 q4 -5 8 0 M7 -52 q4 -5 8 0\" stroke=\"#2b2018\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M-3 -44 h6 l-3 3.4Z\" fill=\"#e0707a\"/><path d=\"M0 -40.6 q-4 4 -8 2 M0 -40.6 q4 4 8 2\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <path d=\"M-30 -46 l12 2 M-30 -40 l12 0 M30 -46 l-12 2 M30 -40 l-12 0\" stroke=\"#4a3220\" stroke-width=\"1.4\" opacity=\".6\"/><ellipse cx=\"-15\" cy=\"-41\" rx=\"4\" ry=\"2.4\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"15\" cy=\"-41\" rx=\"4\" ry=\"2.4\" fill=\"#f08f80\" opacity=\".6\"/>\n  <path d=\"M-14 0 v-10 M14 0 v-10\" stroke=\"#4a3220\" stroke-width=\"2\"/></g><path d=\"M150 120 q10 -8 20 0\" stroke=\"#e8607a\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M146 134 q14 -10 28 0\" stroke=\"#e8607a\" stroke-width=\"2.6\" fill=\"none\" opacity=\".6\"/></g></svg>","금강산도 식후경":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs><linearGradient id=\"pbk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffd9a8\"/><stop offset=\"1\" stop-color=\"#fff3df\"/></linearGradient><linearGradient id=\"pbg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"pbs\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"pbk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"pbg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"pbc\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"pbL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"pbV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"pbh\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#pbw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#pbw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#pbw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"pbr\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"pbw\" clip-path=\"url(#pbr)\"><rect width=\"320\" height=\"200\" fill=\"url(#pbk)\"/>\n <path d=\"M0 120 L40 70 L62 96 L96 40 L126 84 L150 58 L190 112 L220 64 L252 100 L286 52 L320 98 V200 H0Z\" fill=\"#8fb4d6\"/><path d=\"M0 140 L50 100 L84 124 L124 86 L164 128 L206 92 L250 130 L290 96 L320 120 V200 H0Z\" fill=\"#6f9fc8\"/>\n <path d=\"M90 46 l6 -6 l6 6 M216 70 l4 -6 l4 6 M280 58 l5 -6 l5 6\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\"/>\n <path d=\"M0 160 Q160 146 320 160 V200 H0Z\" fill=\"url(#pbg)\"/>\n <g transform=\"translate(222 170)\"><ellipse cx=\"0\" cy=\"6\" rx=\"40\" ry=\"6\" fill=\"#000\" opacity=\".12\"/><path d=\"M-36 -10 H36 L30 8 Q0 16 -30 8Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-36 -10 Q0 -22 36 -10\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-28 -12 Q0 -30 28 -12Z\" fill=\"#fffdf6\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-30 0 H30\" stroke=\"#3f6fa8\" stroke-width=\"3\"/><path d=\"M-6 -30 q-4 -10 2 -18 M6 -30 q-4 -10 2 -18\" stroke=\"#c3cad6\" stroke-width=\"2.4\" fill=\"none\"/></g>\n <g transform=\"translate(250 154) rotate(-70)\"><rect x=\"-2\" y=\"-34\" width=\"4\" height=\"44\" rx=\"2\" fill=\"#a8693a\" stroke=\"#4a3220\" stroke-width=\"1\"/><rect x=\"5\" y=\"-34\" width=\"4\" height=\"44\" rx=\"2\" fill=\"#a8693a\" stroke=\"#4a3220\" stroke-width=\"1\"/></g>\n <g transform=\"translate(120 182) scale(1.15)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#pbs)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.4\" ry=\"4.2\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.4\" ry=\"4.2\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-33.4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-30.799999999999997\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-33.4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-30.799999999999997\" r=\".6\" fill=\"#fff\"/><path d=\"M4 -39 q5 -3 10 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -26 Q44 -26 62 -30\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -26 Q44 -26 62 -30\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"64\" cy=\"-31\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-5 -12 q5 5 10 0 Z\" fill=\"#c0504a\"/></g>\n <g font-family=\"sans-serif\" font-weight=\"900\" fill=\"#c9653a\"><text x=\"16\" y=\"122\" font-size=\"14\">꼬르륵</text></g><path d=\"M40 130 q8 6 0 12 q8 6 0 12\" stroke=\"#c9653a\" stroke-width=\"2\" fill=\"none\"/></g></svg>","시작이 반이다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs><linearGradient id=\"pck\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<radialGradient id=\"pcs\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"pck\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"pcg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"pcc\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"pcL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"pcV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"pch\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#pcw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#pcw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#pcw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"pcr\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"pcw\" clip-path=\"url(#pcr)\"><rect width=\"320\" height=\"200\" fill=\"url(#pck)\"/><g transform=\"translate(40 36) scale(0.9)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g><g transform=\"translate(220 28) scale(0.75)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g>\n <path d=\"M0 150 H320 V200 H0Z\" fill=\"#d9a76a\"/><path d=\"M0 150 H320\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n <rect x=\"6\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"46\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"86\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"126\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"166\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"206\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"246\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/><rect x=\"286\" y=\"168\" width=\"22\" height=\"5\" rx=\"2.5\" fill=\"#fff\" opacity=\".7\"/>\n <g transform=\"translate(70 150)\"><rect x=\"-3\" y=\"-60\" width=\"6\" height=\"60\" fill=\"#8a96a8\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><rect x=\"3\" y=\"-60\" width=\"56\" height=\"20\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"/><text x=\"31\" y=\"-45\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"12\" fill=\"#e8453c\">START</text></g>\n <g transform=\"translate(292 150)\"><rect x=\"-2.5\" y=\"-88\" width=\"5\" height=\"88\" fill=\"#8a96a8\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M2.5 -88 h22 v14 h-22Z\" fill=\"#3f8a5a\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><rect x=\"2.5\" y=\"-88\" width=\"3.7\" height=\"7\" fill=\"#fff\"/><rect x=\"9.8\" y=\"-88\" width=\"3.7\" height=\"7\" fill=\"#fff\"/><rect x=\"17.1\" y=\"-88\" width=\"3.7\" height=\"7\" fill=\"#fff\"/></g>\n <g transform=\"translate(110 22)\"><rect x=\"0\" y=\"0\" width=\"150\" height=\"22\" rx=\"11\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><rect x=\"3\" y=\"3\" width=\"72\" height=\"16\" rx=\"8\" fill=\"#ffd54a\"/><text x=\"75\" y=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"13\" fill=\"#4a3220\">50%</text></g>\n <path d=\"M150 50 v10 m-5 -5 l5 5 l5 -5\" stroke=\"#4a3220\" stroke-width=\"2\" fill=\"none\" opacity=\".6\"/>\n <g transform=\"translate(118 176) scale(1.1)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/><path d=\"M-10 -2 L-26 10 M10 -2 L22 12\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-10 -2 L-26 10 M10 -2 L22 12\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#pcs)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-24 -30 Q-38 -40 -44 -30\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-24 -30 Q-38 -40 -44 -30\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><path d=\"M24 -30 Q38 -20 46 -28\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q38 -20 46 -28\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/></g>\n <path d=\"M76 130 h-20 M80 144 h-26 M78 116 h-14\" stroke=\"#fff\" stroke-width=\"3\"/></g></svg>","티끌 모아 태산":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"pds\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"pdk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"pdg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"pdc\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"pdL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"pdV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"pdh\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#pdw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#pdw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#pdw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"pdr\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"pdw\" clip-path=\"url(#pdr)\"><rect width=\"320\" height=\"200\" fill=\"#fff4dc\"/>\n <path transform=\"translate(260 40) scale(0.6)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffe7a0\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(230 60) scale(0.6)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffe7a0\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(290 70) scale(0.6)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffe7a0\" stroke=\"#4a3220\" stroke-width=\"1.4\"/>\n <path d=\"M0 170 H320 V200 H0Z\" fill=\"#e6cb98\"/>\n <g transform=\"translate(212 170)\"><ellipse cx=\"-68\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-51\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-34\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-17\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"0\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"17\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"34\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"51\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"68\" cy=\"0\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-59.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-42.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-25.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-8.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"8.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"25.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"42.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"59.5\" cy=\"-11\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-51\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-34\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-17\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"0\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"17\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"34\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"51\" cy=\"-22\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-42.5\" cy=\"-33\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-25.5\" cy=\"-33\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-8.5\" cy=\"-33\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"8.5\" cy=\"-33\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"25.5\" cy=\"-33\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"42.5\" cy=\"-33\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-34\" cy=\"-44\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-17\" cy=\"-44\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"0\" cy=\"-44\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"17\" cy=\"-44\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"34\" cy=\"-44\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-25.5\" cy=\"-55\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-8.5\" cy=\"-55\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"8.5\" cy=\"-55\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"25.5\" cy=\"-55\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-17\" cy=\"-66\" rx=\"9\" ry=\"5\" fill=\"#e9ac2c\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"0\" cy=\"-66\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"17\" cy=\"-66\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"-8.5\" cy=\"-77\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"8.5\" cy=\"-77\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><ellipse cx=\"0\" cy=\"-88\" rx=\"9\" ry=\"5\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"1.6\"/></g>\n <g transform=\"translate(209 82)\"><path d=\"M3 0 v-22\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><path d=\"M3 -22 l14 5 l-14 5Z\" fill=\"#e8453c\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M0 0 l0 0\" fill=\"#e8453c\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M-4 0 h16\" stroke=\"#4a3220\" stroke-width=\"1.4\"/></g>\n <g transform=\"translate(160 62)\"><ellipse rx=\"9\" ry=\"9\" fill=\"#f5c542\" stroke=\"#4a3220\" stroke-width=\"2\"/><text x=\"0\" y=\"4\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"10\" fill=\"#4a3220\">₩</text></g><path d=\"M172 54 l6 -4 M174 62 h7 M172 70 l6 4\" stroke=\"#e9ac2c\" stroke-width=\"2\"/>\n <g transform=\"translate(92 182) scale(1.15)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#pds)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -34 Q44 -56 52 -96\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -34 Q44 -56 52 -96\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"53\" cy=\"-99\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <g transform=\"translate(36 182)\"><ellipse cx=\"0\" cy=\"-12\" rx=\"20\" ry=\"15\" fill=\"#f7a8bd\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><rect x=\"-5\" y=\"-29\" width=\"10\" height=\"3\" rx=\"1.5\" fill=\"#4a3220\"/><circle cx=\"12\" cy=\"-15\" r=\"1.8\" fill=\"#4a3220\"/><ellipse cx=\"19\" cy=\"-11\" rx=\"4\" ry=\"3.4\" fill=\"#f48ba6\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><path d=\"M-12 1 v-4 M10 1 v-4\" stroke=\"#4a3220\" stroke-width=\"3\"/></g></g></svg>","누워서 떡 먹기":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"pes\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"pek\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"peg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"pec\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"peL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"peV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"peh\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#pew [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#pew [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#pew [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"per\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"pew\" clip-path=\"url(#per)\"><rect width=\"320\" height=\"200\" fill=\"#e9f4fb\"/><circle cx=\"272\" cy=\"40\" r=\"20\" fill=\"#ffe08a\"/><g transform=\"translate(50 40) scale(0.9)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g>\n <path d=\"M0 150 Q160 138 320 150 V200 H0Z\" fill=\"#9fd36f\"/>\n <g transform=\"translate(160 168)\"><path d=\"M-120 0 H120 L110 14 H-110Z\" fill=\"#e8705a\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-100 0 v14 M-60 0 v14 M-20 0 v14 M20 0 v14 M60 0 v14 M100 0 v14\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".6\"/></g>\n <g transform=\"translate(250 162)\"><ellipse rx=\"22\" ry=\"10\" fill=\"#f5e6c8\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-14 -4 q14 -10 28 0\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.6\"/></g>\n <g transform=\"translate(92 154)\"><ellipse rx=\"26\" ry=\"12\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><path d=\"M-18 -2 h36\" stroke=\"#e3e8ef\" stroke-width=\"2\"/></g>\n <g transform=\"translate(130 170) rotate(-24)\"><g transform=\"translate(0 0) scale(1.12)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#pes)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-5 -12 q5 5 10 0Z\" fill=\"#c0504a\"/></g></g>\n <path d=\"M152 140 Q176 124 190 100\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M152 140 Q176 124 190 100\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"191\" cy=\"98\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n <g transform=\"translate(196 74) rotate(30)\"><rect x=\"-1.5\" y=\"-26\" width=\"3\" height=\"40\" fill=\"#a8693a\"/><ellipse cy=\"-20\" rx=\"9\" ry=\"6\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><ellipse cy=\"-8\" rx=\"9\" ry=\"6\" fill=\"#f6b7c8\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><ellipse cy=\"4\" rx=\"9\" ry=\"6\" fill=\"#a8d98a\" stroke=\"#4a3220\" stroke-width=\"1.8\"/></g>\n <g font-family=\"sans-serif\" font-weight=\"900\" fill=\"#3f6fa8\"><text x=\"224\" y=\"96\" font-size=\"14\">♪</text><text x=\"238\" y=\"80\" font-size=\"18\">♫</text></g></g></svg>","발이 넓다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs><linearGradient id=\"gag\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"gas\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"gak\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"gag\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"gac\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"gaL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"gaV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"gah\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#gaw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#gaw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#gaw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"gar\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"gaw\" clip-path=\"url(#gar)\"><defs><radialGradient id=\"__c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient></defs><rect width=\"320\" height=\"200\" fill=\"#e9f6ff\"/><g transform=\"translate(30 34) scale(0.8)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g><g transform=\"translate(250 26) scale(0.7)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g>\n <path d=\"M0 158 Q160 146 320 158 V200 H0Z\" fill=\"url(#gag)\"/>\n <g transform=\"translate(58 182) scale(0.72)\"><ellipse cx=\"0\" cy=\"1\" rx=\"26\" ry=\"4.5\" fill=\"#000\" opacity=\".15\"/>\n  <path d=\"M18 -6 Q44 -10 40 -34 Q38 -44 30 -40 Q36 -24 16 -18Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.2\"/>\n  <path d=\"M-22 0 Q-26 -36 0 -40 Q26 -36 22 0Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-8 -2 Q0 -24 8 -2Z\" fill=\"#fff3e0\"/>\n  <path d=\"M-21 -54 L-18 -80 L-2 -66Z M21 -54 L18 -80 L2 -66Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-17 -60 L-16 -73 L-8 -66Z M17 -60 L16 -73 L8 -66Z\" fill=\"#f7b8ae\"/>\n  <ellipse cx=\"0\" cy=\"-50\" rx=\"26\" ry=\"22\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-6 -71 q2 6 0 10 M0 -72 v10 M6 -71 q-2 6 0 10\" stroke=\"#c96a26\" stroke-width=\"2.6\" fill=\"none\"/>\n  <path d=\"M-15 -52 q4 -5 8 0 M7 -52 q4 -5 8 0\" stroke=\"#2b2018\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M-3 -44 h6 l-3 3.4Z\" fill=\"#e0707a\"/><path d=\"M0 -40.6 q-4 4 -8 2 M0 -40.6 q4 4 8 2\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <path d=\"M-30 -46 l12 2 M-30 -40 l12 0 M30 -46 l-12 2 M30 -40 l-12 0\" stroke=\"#4a3220\" stroke-width=\"1.4\" opacity=\".6\"/><ellipse cx=\"-15\" cy=\"-41\" rx=\"4\" ry=\"2.4\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"15\" cy=\"-41\" rx=\"4\" ry=\"2.4\" fill=\"#f08f80\" opacity=\".6\"/>\n  <path d=\"M-14 0 v-10 M14 0 v-10\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <g transform=\"translate(262 132) scale(-1 1)\"><path d=\"M-17 2 Q-30 -4 -29 -14 Q-20 -10 -12 -4Z\" fill=\"#4a9ad0\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n  <ellipse cx=\"0\" cy=\"0\" rx=\"18\" ry=\"15\" fill=\"#7cc4f0\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><ellipse cx=\"3\" cy=\"5\" rx=\"10\" ry=\"7.5\" fill=\"#fff7e8\"/><path d=\"M-10 -2 Q-4 8 6 2 Q-2 -6 -10 -2Z\" fill=\"#4a9ad0\" stroke=\"#4a3220\" stroke-width=\"1.8\"/>\n  <path d=\"M15 -5 L27 -2 L15 2Z\" fill=\"#f6a623\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><circle cx=\"7\" cy=\"-6\" r=\"2.6\" fill=\"#2b2018\"/><circle cx=\"6.2\" cy=\"-7\" r=\".9\" fill=\"#fff\"/><ellipse cx=\"11\" cy=\"1\" rx=\"3\" ry=\"2\" fill=\"#f08f80\" opacity=\".6\"/>\n  <path d=\"M-5 14 v6 m-3 0 h6 M5 14 v6 m-3 0 h6\" stroke=\"#f6a623\" stroke-width=\"2\"/></g><g transform=\"translate(236 64) scale(-1 1)\"><path d=\"M-17 2 Q-30 -4 -29 -14 Q-20 -10 -12 -4Z\" fill=\"#e08f2a\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n  <ellipse cx=\"0\" cy=\"0\" rx=\"18\" ry=\"15\" fill=\"#f7b84a\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><ellipse cx=\"3\" cy=\"5\" rx=\"10\" ry=\"7.5\" fill=\"#fff7e8\"/><path d=\"M-10 -2 Q-4 8 6 2 Q-2 -6 -10 -2Z\" fill=\"#e08f2a\" stroke=\"#4a3220\" stroke-width=\"1.8\"/>\n  <path d=\"M15 -5 L27 -2 L15 2Z\" fill=\"#f6a623\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><circle cx=\"7\" cy=\"-6\" r=\"2.6\" fill=\"#2b2018\"/><circle cx=\"6.2\" cy=\"-7\" r=\".9\" fill=\"#fff\"/><ellipse cx=\"11\" cy=\"1\" rx=\"3\" ry=\"2\" fill=\"#f08f80\" opacity=\".6\"/>\n  <path d=\"M-5 14 v6 m-3 0 h6 M5 14 v6 m-3 0 h6\" stroke=\"#f6a623\" stroke-width=\"2\"/></g><g transform=\"translate(78 70)\"><path d=\"M-17 2 Q-30 -4 -29 -14 Q-20 -10 -12 -4Z\" fill=\"#d4608a\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n  <ellipse cx=\"0\" cy=\"0\" rx=\"18\" ry=\"15\" fill=\"#f08fb0\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><ellipse cx=\"3\" cy=\"5\" rx=\"10\" ry=\"7.5\" fill=\"#fff7e8\"/><path d=\"M-10 -2 Q-4 8 6 2 Q-2 -6 -10 -2Z\" fill=\"#d4608a\" stroke=\"#4a3220\" stroke-width=\"1.8\"/>\n  <path d=\"M15 -5 L27 -2 L15 2Z\" fill=\"#f6a623\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><circle cx=\"7\" cy=\"-6\" r=\"2.6\" fill=\"#2b2018\"/><circle cx=\"6.2\" cy=\"-7\" r=\".9\" fill=\"#fff\"/><ellipse cx=\"11\" cy=\"1\" rx=\"3\" ry=\"2\" fill=\"#f08f80\" opacity=\".6\"/>\n  <path d=\"M-5 14 v6 m-3 0 h6 M5 14 v6 m-3 0 h6\" stroke=\"#f6a623\" stroke-width=\"2\"/></g>\n <g font-family=\"sans-serif\" font-weight=\"900\" font-size=\"13\"><text x=\"30\" y=\"104\" fill=\"#e9883a\">안녕!</text><text x=\"248\" y=\"104\" fill=\"#3f6fa8\">Hi!</text><text x=\"70\" y=\"42\" fill=\"#d4608a\">반가워</text></g>\n <path transform=\"translate(124 52) scale(.55)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f7a8bd\"/><path transform=\"translate(196 46) scale(.55)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f7a8bd\"/><path transform=\"translate(160 30) scale(.55)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f7a8bd\"/>\n <g transform=\"translate(160 176) scale(1.2)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#gas)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-24 -30 Q-40 -46 -46 -58\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-24 -30 Q-40 -46 -46 -58\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"-47\" cy=\"-60\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M24 -30 Q40 -46 46 -58\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q40 -46 46 -58\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"47\" cy=\"-60\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><ellipse cx=\"-24\" cy=\"2\" rx=\"22\" ry=\"7\" fill=\"#b98b55\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><ellipse cx=\"24\" cy=\"2\" rx=\"22\" ry=\"7\" fill=\"#b98b55\" stroke=\"#4a3220\" stroke-width=\"2.4\"/></g></g></svg>","귀가 얇다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"gbs\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"gbk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"gbg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"gbc\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"gbL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"gbV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"gbh\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#gbw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#gbw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#gbw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"gbr\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"gbw\" clip-path=\"url(#gbr)\"><rect width=\"320\" height=\"200\" fill=\"#fff4e0\"/><path d=\"M0 160 H320 V200 H0Z\" fill=\"#f2d3a4\"/><path d=\"M0 160 H320\" stroke=\"#d8b37c\" stroke-width=\"2\"/>\n <g transform=\"translate(22 40)\"><rect width=\"122\" height=\"84\" rx=\"10\" fill=\"#3a3f5c\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><rect x=\"8\" y=\"8\" width=\"106\" height=\"68\" rx=\"6\" fill=\"#ffe08a\"/>\n  <text x=\"61\" y=\"36\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#e8453c\">SALE</text><text x=\"61\" y=\"62\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"22\" fill=\"#c43a30\">-50%</text>\n  <path d=\"M44 84 l-8 16 M78 84 l8 16\" stroke=\"#4a3220\" stroke-width=\"3\"/></g>\n <path transform=\"translate(150 40) scale(0.9)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(14 30) scale(0.7)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/>\n <path d=\"M152 74 q10 8 0 16 M162 68 q14 14 0 28 M172 62 q18 20 0 40\" stroke=\"#e8883a\" stroke-width=\"2.6\" fill=\"none\"/>\n <g transform=\"translate(268 168)\"><path d=\"M-22 0 V-30 H6 V0Z\" fill=\"#f08fb0\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-14 -30 q6 -12 12 0\" stroke=\"#4a3220\" stroke-width=\"2\" fill=\"none\"/><path d=\"M2 2 V-22 H30 V2Z\" fill=\"#7cc4f0\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M10 -22 q6 -12 12 0\" stroke=\"#4a3220\" stroke-width=\"2\" fill=\"none\"/><path d=\"M-6 4 V-14 H18 V4Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <g transform=\"translate(212 178) scale(1.2)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/><ellipse cx=\"-31\" cy=\"-34\" rx=\"3\" ry=\"17\" fill=\"#f6e3c0\" stroke=\"#4a3220\" stroke-width=\"1.6\" opacity=\".9\"/><ellipse cx=\"31\" cy=\"-34\" rx=\"3\" ry=\"17\" fill=\"#f6e3c0\" stroke=\"#4a3220\" stroke-width=\"1.6\" opacity=\".9\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#gbs)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.4\" ry=\"4.2\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.4\" ry=\"4.2\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-33.4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-30.799999999999997\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-33.4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-30.799999999999997\" r=\".6\" fill=\"#fff\"/><path d=\"M4 -39 q5 -3 10 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -26 Q38 -20 44 -10\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -26 Q38 -20 44 -10\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"45\" cy=\"-8\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-5 -12 q5 5 10 0 Z\" fill=\"#c0504a\"/></g>\n <text x=\"196\" y=\"96\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"18\" fill=\"#e8883a\">!</text></g></svg>","입이 무겁다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"gcs\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"gck\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"gcg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"gcc\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"gcL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"gcV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"gch\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#gcw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#gcw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#gcw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"gcr\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"gcw\" clip-path=\"url(#gcr)\"><defs><radialGradient id=\"__c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient></defs><rect width=\"320\" height=\"200\" fill=\"#eef0ff\"/><path d=\"M0 160 H320 V200 H0Z\" fill=\"#d7dcf5\"/><path d=\"M0 160 H320\" stroke=\"#b5bde6\" stroke-width=\"2\"/>\n <g transform=\"translate(80 182) scale(0.8)\"><ellipse cx=\"0\" cy=\"1\" rx=\"26\" ry=\"4.5\" fill=\"#000\" opacity=\".15\"/>\n  <path d=\"M18 -6 Q44 -10 40 -34 Q38 -44 30 -40 Q36 -24 16 -18Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.2\"/>\n  <path d=\"M-22 0 Q-26 -36 0 -40 Q26 -36 22 0Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-8 -2 Q0 -24 8 -2Z\" fill=\"#fff3e0\"/>\n  <path d=\"M-21 -54 L-18 -80 L-2 -66Z M21 -54 L18 -80 L2 -66Z\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-17 -60 L-16 -73 L-8 -66Z M17 -60 L16 -73 L8 -66Z\" fill=\"#f7b8ae\"/>\n  <ellipse cx=\"0\" cy=\"-50\" rx=\"26\" ry=\"22\" fill=\"url(#__c)\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-6 -71 q2 6 0 10 M0 -72 v10 M6 -71 q-2 6 0 10\" stroke=\"#c96a26\" stroke-width=\"2.6\" fill=\"none\"/>\n  <path d=\"M-15 -52 q4 -5 8 0 M7 -52 q4 -5 8 0\" stroke=\"#2b2018\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M-3 -44 h6 l-3 3.4Z\" fill=\"#e0707a\"/><path d=\"M0 -40.6 q-4 4 -8 2 M0 -40.6 q4 4 8 2\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <path d=\"M-30 -46 l12 2 M-30 -40 l12 0 M30 -46 l-12 2 M30 -40 l-12 0\" stroke=\"#4a3220\" stroke-width=\"1.4\" opacity=\".6\"/><ellipse cx=\"-15\" cy=\"-41\" rx=\"4\" ry=\"2.4\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"15\" cy=\"-41\" rx=\"4\" ry=\"2.4\" fill=\"#f08f80\" opacity=\".6\"/>\n  <path d=\"M-14 0 v-10 M14 0 v-10\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <g><path d=\"M28 26 H116 Q128 26 128 38 V72 Q128 84 116 84 H94 L84 96 L78 84 H28 Q16 84 16 72 V38 Q16 26 28 26Z\" fill=\"#fff\" stroke=\"#3b4a6b\" stroke-width=\"1.8\"/><text x=\"72\" y=\"62\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#5b4bb0\">비밀</text></g>\n <g transform=\"translate(212 178) scale(1.25)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#gcs)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.2\" ry=\"3.8\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.2\" ry=\"3.8\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-33.2\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-30.6\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-33.2\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-30.6\" r=\".6\" fill=\"#fff\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-24 -28 Q-38 -18 -32 -6\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-24 -28 Q-38 -18 -32 -6\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"-31\" cy=\"-5\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><g transform=\"translate(0 -10)\"><path d=\"M-6 -4 v-5 a6 6 0 0 1 12 0 v5\" stroke=\"#8a96a8\" stroke-width=\"3\" fill=\"none\"/><rect x=\"-9\" y=\"-5\" width=\"18\" height=\"14\" rx=\"3\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"1\" r=\"2\" fill=\"#4a3220\"/></g></g>\n <g transform=\"translate(262 52)\"><rect x=\"-22\" y=\"-8\" width=\"44\" height=\"34\" rx=\"6\" fill=\"#5b6385\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><text y=\"16\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"13\" fill=\"#fff\">100kg</text><path d=\"M0 -8 v-10 m-8 0 h16\" stroke=\"#4a3220\" stroke-width=\"2.4\"/></g>\n <path d=\"M262 92 v20 M256 106 l6 8 l6 -8\" stroke=\"#8a96a8\" stroke-width=\"2.4\" fill=\"none\" opacity=\".7\"/></g></svg>","눈코 뜰 새 없다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"gds\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"gdk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"gdg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"gdc\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"gdL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"gdV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"gdh\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#gdw [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#gdw [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#gdw [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"gdr\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"gdw\" clip-path=\"url(#gdr)\"><rect width=\"320\" height=\"200\" fill=\"#fff0e6\"/><path d=\"M0 162 H320 V200 H0Z\" fill=\"#e8c49a\"/><path d=\"M0 162 H320\" stroke=\"#c99a68\" stroke-width=\"2\"/>\n <g transform=\"translate(46 50)\"><circle r=\"28\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.6\"/><path d=\"M0 -23 v4\" transform=\"rotate(0)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(30)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(60)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(90)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(120)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(150)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(180)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(210)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(240)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(270)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(300)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 -23 v4\" transform=\"rotate(330)\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M0 0 L0 -18 M0 0 L13 6\" stroke=\"#e8453c\" stroke-width=\"3\"/><path d=\"M-36 -8 q-6 8 0 16 M36 -8 q6 8 0 16\" stroke=\"#e8883a\" stroke-width=\"2.4\" fill=\"none\"/></g>\n <g transform=\"translate(250 162)\"><rect x=\"-34\" y=\"-12\" width=\"68\" height=\"12\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"/><rect x=\"-30\" y=\"-24\" width=\"60\" height=\"12\" fill=\"#f4f4f4\" stroke=\"#4a3220\" stroke-width=\"2\"/><rect x=\"-32\" y=\"-36\" width=\"64\" height=\"12\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"/><rect x=\"-28\" y=\"-48\" width=\"56\" height=\"12\" fill=\"#f4f4f4\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <g transform=\"translate(110 40) rotate(-20)\"><rect x=\"-12\" y=\"-15\" width=\"24\" height=\"30\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><path d=\"M-7 -7 h14 M-7 -1 h14 M-7 5 h9\" stroke=\"#9aa3bd\" stroke-width=\"1.6\"/></g><g transform=\"translate(230 70) rotate(25)\"><rect x=\"-12\" y=\"-15\" width=\"24\" height=\"30\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><path d=\"M-7 -7 h14 M-7 -1 h14 M-7 5 h9\" stroke=\"#9aa3bd\" stroke-width=\"1.6\"/></g><g transform=\"translate(286 40) rotate(-10)\"><rect x=\"-12\" y=\"-15\" width=\"24\" height=\"30\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><path d=\"M-7 -7 h14 M-7 -1 h14 M-7 5 h9\" stroke=\"#9aa3bd\" stroke-width=\"1.6\"/></g>\n <g transform=\"translate(156 178) scale(1.2)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#gds)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -30.5 q4.5 2.5 9 0 M4 -30.5 q4.5 2.5 9 0\" stroke=\"#2b2018\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M-13 -35 q4 -1.5 8 1 M5 -34 q4 -2.5 8 -1\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"none\" opacity=\".55\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-24 -30 Q-44 -40 -50 -56\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-24 -30 Q-44 -40 -50 -56\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><g transform=\"translate(-54 -64) rotate(-15)\"><rect x=\"-8\" y=\"-12\" width=\"16\" height=\"24\" rx=\"3\" fill=\"#3a3f5c\" stroke=\"#4a3220\" stroke-width=\"2\"/><rect x=\"-5\" y=\"-8\" width=\"10\" height=\"14\" fill=\"#7cc4f0\"/></g><path d=\"M24 -30 Q46 -38 54 -52\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q46 -38 54 -52\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><g transform=\"translate(58 -60)\"><path d=\"M-8 -8 h16 l-2 16 h-12Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M8 -4 q6 2 0 8\" stroke=\"#4a3220\" stroke-width=\"2\" fill=\"none\"/></g><path d=\"M-22 -14 Q-40 -6 -44 6\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-22 -14 Q-40 -6 -44 6\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><path d=\"M22 -14 Q40 -4 44 8\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M22 -14 Q40 -4 44 8\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"45\" cy=\"10\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><circle cx=\"-45\" cy=\"8\" r=\"5\" fill=\"#e2bd86\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M30 -52 q3 6 0 8 q-3 -2 0 -8Z M-32 -48 q3 6 0 8 q-3 -2 0 -8Z\" fill=\"#7cc4f0\"/></g>\n <g font-family=\"sans-serif\" font-weight=\"900\" fill=\"#e8453c\" font-size=\"12\"><text x=\"66\" y=\"128\">따르릉</text></g></g></svg>","미역국을 먹다":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"ges\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"gek\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"geg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"gec\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"geL\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"geV\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"geh\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#gew [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#gew [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#gew [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"ger\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"gew\" clip-path=\"url(#ger)\"><rect width=\"320\" height=\"200\" fill=\"#eaf4ff\"/><path d=\"M0 150 H320 V200 H0Z\" fill=\"#d9a76a\"/><path d=\"M0 150 H320\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n <g transform=\"translate(240 80) rotate(8)\"><rect x=\"-40\" y=\"-50\" width=\"80\" height=\"100\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-28 -24 h56 M-28 -10 h56 M-28 4 h40 M-28 18 h50\" stroke=\"#c4cad8\" stroke-width=\"2\"/><text x=\"-30\" y=\"-32\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"11\" fill=\"#5b6385\">시험</text><text x=\"16\" y=\"-26\" font-family=\"sans-serif\" font-weight=\"900\" font-size=\"22\" fill=\"#e8453c\">30</text><path d=\"M-26 28 l14 14 M-12 28 l-14 14\" stroke=\"#e8453c\" stroke-width=\"3.4\"/></g>\n <g transform=\"translate(96 166)\"><ellipse cx=\"0\" cy=\"6\" rx=\"42\" ry=\"6\" fill=\"#000\" opacity=\".12\"/><path d=\"M-38 -12 H38 L32 6 Q0 16 -32 6Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-38 -12 Q0 -24 38 -12\" fill=\"#8a5a2a\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-26 -16 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0\" stroke=\"#2f6b3a\" stroke-width=\"3.2\" fill=\"none\"/><path d=\"M-14 -30 q-6 -8 0 -14 M2 -32 q-6 -8 0 -14 M18 -30 q-6 -8 0 -14\" stroke=\"#9aa3bd\" stroke-width=\"2\" fill=\"none\" opacity=\".7\"/><path d=\"M-38 -6 h76\" stroke=\"#4a7fc0\" stroke-width=\"2.2\"/></g>\n <g transform=\"translate(168 182) scale(1.15)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#ges)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -30.5 q4.5 2.5 9 0 M4 -30.5 q4.5 2.5 9 0\" stroke=\"#2b2018\" stroke-width=\"2.6\" fill=\"none\"/><path d=\"M-13 -35 q4 -1.5 8 1 M5 -34 q4 -2.5 8 -1\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"none\" opacity=\".55\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-24 -26 Q-40 -26 -46 -34\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-24 -26 Q-40 -26 -46 -34\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><g transform=\"translate(-50 -38) rotate(-30)\"><ellipse cx=\"0\" cy=\"-6\" rx=\"5\" ry=\"6\" fill=\"#c9ced8\" stroke=\"#4a3220\" stroke-width=\"1.6\"/><rect x=\"-1.5\" y=\"0\" width=\"3\" height=\"22\" fill=\"#c9ced8\" stroke=\"#4a3220\" stroke-width=\"1\"/></g><path d=\"M-5 -10 q5 -4 10 0\" stroke=\"#2b2018\" stroke-width=\"2\" fill=\"none\"/><path d=\"M-20 -38 q3 6 0 8 q-3 -2 0 -8Z\" fill=\"#7cc4f0\"/></g>\n <path d=\"M170 76 q6 -8 12 0 q6 8 12 0\" stroke=\"#7c8aa8\" stroke-width=\"2.4\" fill=\"none\"/></g></svg>","멍멍":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"oa1s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"oa1k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"oa1g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"oa1c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"oa1L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"oa1V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"oa1h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#oa1w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#oa1w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#oa1w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"oa1r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"oa1w\" clip-path=\"url(#oa1r)\"><rect width=\"320\" height=\"200\" fill=\"url(#oa1k)\"/><g transform=\"translate(50 30) scale(0.6)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g><path d=\"M0 140 Q50 106 110 132 Q160 100 220 130 Q270 110 320 134 V200 H0Z\" fill=\"#c4e3a0\" opacity=\".75\"/><path d=\"M0 150 Q70 126 150 146 Q230 122 320 144 V200 H0Z\" fill=\"#a8d483\" opacity=\".8\"/><path d=\"M0 160 Q80 150 160 158 T320 154 V200 H0Z\" fill=\"#b6dc8a\"/><path d=\"M0 160 Q80 150 160 158 T320 154\" stroke=\"#fff\" stroke-opacity=\".45\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M0 178 Q90 168 170 176 T320 172 V200 H0Z\" fill=\"#86b552\" opacity=\".45\"/><path d=\"M18 174 l-3 -8 M18 174 l0 -10 M18 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M60 188 l-3 -8 M60 188 l0 -10 M60 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M102 174 l-3 -8 M102 174 l0 -10 M102 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M129 188 l-3 -8 M129 188 l0 -10 M129 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M171 174 l-3 -8 M171 174 l0 -10 M171 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M213 188 l-3 -8 M213 188 l0 -10 M213 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M240 174 l-3 -8 M240 174 l0 -10 M240 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M282 188 l-3 -8 M282 188 l0 -10 M282 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M324 174 l-3 -8 M324 174 l0 -10 M324 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><g fill=\"#fff\"><circle cx=\"40\" cy=\"190\" r=\"2.4\"/><circle cx=\"292\" cy=\"186\" r=\"2.4\"/></g><g fill=\"#ffd54a\"><circle cx=\"40\" cy=\"190\" r=\"1\"/><circle cx=\"292\" cy=\"186\" r=\"1\"/></g><g transform=\"translate(66 166) scale(1)\"><rect x=\"-44\" y=\"-50\" width=\"88\" height=\"50\" fill=\"#f6ead2\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-56 -48 L0 -86 L56 -48Z\" fill=\"#c45a3c\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><rect x=\"-10\" y=\"-30\" width=\"20\" height=\"30\" fill=\"#8a5428\" stroke=\"#4a3220\" stroke-width=\"2\"/><rect x=\"-36\" y=\"-38\" width=\"18\" height=\"16\" fill=\"#bfe3f7\" stroke=\"#4a3220\" stroke-width=\"2\"/><rect x=\"18\" y=\"-38\" width=\"18\" height=\"16\" fill=\"#bfe3f7\" stroke=\"#4a3220\" stroke-width=\"2\"/></g>\n <rect x=\"141\" y=\"150\" width=\"11\" height=\"28\" rx=\"5\" fill=\"#f0dcb8\" stroke=\"#c9b48c\" stroke-width=\"1.6\"/><rect x=\"155\" y=\"150\" width=\"11\" height=\"26\" rx=\"5\" fill=\"#f0dcb8\" stroke=\"#c9b48c\" stroke-width=\"1.6\"/><rect x=\"193\" y=\"150\" width=\"11\" height=\"26\" rx=\"5\" fill=\"#f0dcb8\" stroke=\"#c9b48c\" stroke-width=\"1.6\"/><rect x=\"207\" y=\"150\" width=\"11\" height=\"28\" rx=\"5\" fill=\"#f0dcb8\" stroke=\"#c9b48c\" stroke-width=\"1.6\"/><g transform=\"translate(180 170)\"><g transform=\"translate(0 0) scale(-2.7 2.7)\"><ellipse cx=\"0\" cy=\"1\" rx=\"20\" ry=\"4\" fill=\"#000\" opacity=\".15\"/>\n <path d=\"M14 -16 q12 -4 10 -16\" stroke=\"#4a3220\" stroke-width=\"5\" fill=\"none\"/><path d=\"M14 -16 q12 -4 10 -16\" stroke=\"#f3e0c0\" stroke-width=\"2.4\" fill=\"none\"/>\n <ellipse cx=\"2\" cy=\"-14\" rx=\"18\" ry=\"12\" fill=\"#f3e0c0\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-10 -4 v5 M10 -4 v5\" stroke=\"#4a3220\" stroke-width=\"5\"/>\n <circle cx=\"-14\" cy=\"-28\" r=\"14\" fill=\"#f3e0c0\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M-26 -36 q-8 6 -4 16 q6 -2 8 -10Z M-4 -38 q6 4 4 14 q-6 -2 -8 -10Z\" fill=\"#c98c4a\" stroke=\"#4a3220\" stroke-width=\"2\"/>\n <circle cx=\"-18\" cy=\"-30\" r=\"2.4\" fill=\"#2b2018\"/><circle cx=\"-8\" cy=\"-30\" r=\"2.4\" fill=\"#2b2018\"/><ellipse cx=\"-14\" cy=\"-23\" rx=\"3.4\" ry=\"2.4\" fill=\"#2b2018\"/><path d=\"M-18 -18 q4 4 8 0\" stroke=\"#2b2018\" stroke-width=\"2\" fill=\"#e0707a\"/></g></g><text x=\"262\" y=\"62\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"28\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">멍!</text><text x=\"286\" y=\"90\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#e9883a\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">멍!</text><g stroke=\"#e9883a\" stroke-width=\"3\" fill=\"none\"><path d=\"M262 116 q8 8 0 18 M272 108 q14 16 0 34\"/></g></g></svg>","주룩주룩":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"oa2s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"oa2k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"oa2g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"oa2c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"oa2L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"oa2V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"oa2h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#oa2w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#oa2w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#oa2w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"oa2r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"oa2w\" clip-path=\"url(#oa2r)\"><rect width=\"320\" height=\"200\" fill=\"#a9bccf\"/><path d=\"M0 142 Q50 108 110 134 Q160 102 220 132 Q270 112 320 136 V200 H0Z\" fill=\"#9db8a0\" opacity=\".75\"/><path d=\"M0 152 Q70 128 150 148 Q230 124 320 146 V200 H0Z\" fill=\"#88a88a\" opacity=\".8\"/><path d=\"M0 162 Q80 152 160 160 T320 156 V200 H0Z\" fill=\"#a3c08c\"/><path d=\"M0 162 Q80 152 160 160 T320 156\" stroke=\"#fff\" stroke-opacity=\".45\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M0 180 Q90 170 170 178 T320 174 V200 H0Z\" fill=\"#7f9f6c\" opacity=\".45\"/><path d=\"M18 176 l-3 -8 M18 176 l0 -10 M18 176 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M60 190 l-3 -8 M60 190 l0 -10 M60 190 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M102 176 l-3 -8 M102 176 l0 -10 M102 176 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M129 190 l-3 -8 M129 190 l0 -10 M129 190 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M171 176 l-3 -8 M171 176 l0 -10 M171 176 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M213 190 l-3 -8 M213 190 l0 -10 M213 190 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M240 176 l-3 -8 M240 176 l0 -10 M240 176 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M282 190 l-3 -8 M282 190 l0 -10 M282 190 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M324 176 l-3 -8 M324 176 l0 -10 M324 176 l3 -8\" stroke=\"#7f9f6c\" stroke-width=\"2\" opacity=\".8\"/><g fill=\"#fff\"><circle cx=\"40\" cy=\"192\" r=\"2.4\"/><circle cx=\"292\" cy=\"188\" r=\"2.4\"/></g><g fill=\"#ffd54a\"><circle cx=\"40\" cy=\"192\" r=\"1\"/><circle cx=\"292\" cy=\"188\" r=\"1\"/></g><g fill=\"#7d8fa6\"><ellipse cx=\"80\" cy=\"16\" rx=\"70\" ry=\"22\"/><ellipse cx=\"180\" cy=\"10\" rx=\"80\" ry=\"24\"/><ellipse cx=\"280\" cy=\"18\" rx=\"60\" ry=\"20\"/></g>\n <g stroke=\"#e4f2fc\" stroke-width=\"3.2\"><path d=\"M4 44 l-4 16\"/><path d=\"M51 75 l-4 21\"/><path d=\"M98 106 l-4 26\"/><path d=\"M145 137 l-4 16\"/><path d=\"M192 68 l-4 21\"/><path d=\"M239 99 l-4 26\"/><path d=\"M286 130 l-4 16\"/><path d=\"M17 61 l-4 21\"/><path d=\"M64 92 l-4 26\"/><path d=\"M111 123 l-4 16\"/><path d=\"M158 54 l-4 21\"/><path d=\"M205 85 l-4 26\"/><path d=\"M252 116 l-4 16\"/><path d=\"M299 47 l-4 21\"/><path d=\"M30 78 l-4 26\"/><path d=\"M77 109 l-4 16\"/><path d=\"M124 140 l-4 21\"/><path d=\"M171 71 l-4 26\"/><path d=\"M218 102 l-4 16\"/><path d=\"M265 133 l-4 21\"/><path d=\"M312 64 l-4 26\"/><path d=\"M43 95 l-4 16\"/><path d=\"M90 126 l-4 21\"/><path d=\"M137 57 l-4 26\"/><path d=\"M184 88 l-4 16\"/><path d=\"M231 119 l-4 21\"/></g><g fill=\"none\" stroke=\"#dff0fb\" stroke-width=\"2.4\"><ellipse cx=\"60\" cy=\"184\" rx=\"20\" ry=\"5\"/><ellipse cx=\"262\" cy=\"180\" rx=\"24\" ry=\"6\"/><ellipse cx=\"262\" cy=\"180\" rx=\"12\" ry=\"3\"/></g>\n <g transform=\"translate(160 184) scale(1.15)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/><path d=\"M26 -30 V-122\" stroke=\"#5a4030\" stroke-width=\"3\" fill=\"none\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#oa2s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.2\" ry=\"3.8\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.2\" ry=\"3.8\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-33.2\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-30.6\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-33.2\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-30.6\" r=\".6\" fill=\"#fff\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M22 -22 Q21.48 -29.72 26 -36\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M22 -22 Q21.48 -29.72 26 -36\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"26\" cy=\"-36\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"24.2\" cy=\"-38\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><path d=\"M126 84 Q134 40 190 40 Q246 40 254 84 Q238 74 222 84 Q206 74 190 84 Q174 74 158 84 Q142 74 126 84Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"2.4\"/><path d=\"M190 40 V33\" stroke=\"#4a3220\" stroke-width=\"3.4\"/><path d=\"M158 84 Q160 52 190 40 Q220 52 222 84\" stroke=\"#b8402c\" stroke-width=\"2\" fill=\"none\"/></g></svg>","두근두근":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"oa3s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"oa3k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"oa3g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"oa3c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"oa3L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"oa3V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"oa3h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#oa3w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#oa3w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#oa3w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"oa3r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"oa3w\" clip-path=\"url(#oa3r)\"><rect width=\"320\" height=\"200\" fill=\"#ffe9ee\"/><rect y=\"164\" width=\"320\" height=\"36\" fill=\"#f7cdd6\"/><g fill=\"none\" stroke=\"#f5a3b6\" stroke-width=\"3\" opacity=\".7\"><circle cx=\"160\" cy=\"112\" r=\"78\"/><circle cx=\"160\" cy=\"112\" r=\"98\"/></g>\n <g transform=\"translate(160 184) scale(1.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#oa3s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.8\" ry=\"4.8\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.8\" ry=\"4.8\" fill=\"#2b2018\"/><circle cx=\"-9.8\" cy=\"-33.8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-8\" cy=\"-31.199999999999996\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.2\" cy=\"-33.8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9\" cy=\"-31.199999999999996\" r=\".6\" fill=\"#fff\"/><path d=\"M-14 -40 q5 -3 10 0 M4 -40 q5 -3 10 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"-7.5\" rx=\"3.6\" ry=\"4.4\" fill=\"#7a2f22\" stroke=\"#2b2018\" stroke-width=\"1.5\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M0 6 C-20 -8 -20 -26 -8 -26 C-3 -26 0 -21 0 -19 C0 -21 3 -26 8 -26 C20 -26 20 -8 0 6Z\" transform=\"translate(0 -4) scale(.85)\" fill=\"#f0506e\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-25 -24 Q-18.48 -18.44 -17 -10\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-25 -24 Q-18.48 -18.44 -17 -10\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"-17\" cy=\"-10\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"-18.8\" cy=\"-12\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/><path d=\"M25 -24 Q23.52 -15.56 17 -10\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M25 -24 Q23.52 -15.56 17 -10\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"17\" cy=\"-10\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"15.2\" cy=\"-12\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g>\n <text x=\"20\" y=\"70\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"26\" fill=\"#e0506a\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">두근</text><text x=\"238\" y=\"70\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"26\" fill=\"#e0506a\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">두근</text><path transform=\"translate(52 120) scale(0.5)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"2\"/><path transform=\"translate(270 120) scale(0.5)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"2\"/></g></svg>","반짝반짝":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"oa4s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"oa4k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"oa4g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"oa4c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"oa4L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"oa4V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"oa4h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#oa4w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#oa4w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#oa4w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"oa4r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"oa4w\" clip-path=\"url(#oa4r)\"><rect width=\"320\" height=\"200\" fill=\"#24346e\"/><rect width=\"320\" height=\"90\" fill=\"#1a2657\"/><path d=\"M0 150 Q70 118 150 146 T320 138 V200 H0Z\" fill=\"#2f5a56\"/><path d=\"M0 172 Q100 154 200 170 T320 164 V200 H0Z\" fill=\"#24463f\"/>\n <circle cx=\"40\" cy=\"40\" r=\"25.5\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(40 40) scale(1.5)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M16 40 h7.5 M56.5 40 h7.5 M40 14.5 v7.5 M40 56.5 v7.5\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"98\" cy=\"74\" r=\"15.3\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(98 74) scale(0.9)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M83.6 74 h4.5 M107.9 74 h4.5 M98 58.7 v4.5 M98 83.9 v4.5\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"136\" cy=\"28\" r=\"18.700000000000003\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(136 28) scale(1.1)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M118.4 28 h5.5 M148.1 28 h5.5 M136 9.299999999999997 v5.5 M136 40.1 v5.5\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"190\" cy=\"56\" r=\"28.9\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(190 56) scale(1.7)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M162.8 56 h8.5 M208.7 56 h8.5 M190 27.1 v8.5 M190 74.7 v8.5\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"238\" cy=\"24\" r=\"15.3\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(238 24) scale(0.9)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M223.6 24 h4.5 M247.9 24 h4.5 M238 8.7 v4.5 M238 33.9 v4.5\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"286\" cy=\"60\" r=\"22.1\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(286 60) scale(1.3)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M265.2 60 h6.5 M300.3 60 h6.5 M286 37.9 v6.5 M286 74.3 v6.5\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"262\" cy=\"104\" r=\"13.600000000000001\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(262 104) scale(0.8)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M249.2 104 h4 M270.8 104 h4 M262 90.4 v4 M262 112.8 v4\" stroke=\"#fff6c8\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"104\" r=\"13.600000000000001\" fill=\"#ffe27a\" opacity=\".16\"/><path transform=\"translate(52 104) scale(0.8)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M39.2 104 h4 M60.8 104 h4 M52 90.4 v4 M52 112.8 v4\" stroke=\"#fff6c8\" stroke-width=\"2\"/>\n <g transform=\"translate(150 186) scale(1.05)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#oa4s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -30 Q29.04 -44.24 42 -52\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q29.04 -44.24 42 -52\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"42\" cy=\"-52\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"40.2\" cy=\"-54\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g></g></svg>","깡충깡충":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"oa5s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"oa5k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"oa5g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"oa5c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"oa5L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"oa5V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"oa5h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#oa5w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#oa5w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#oa5w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"oa5r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"oa5w\" clip-path=\"url(#oa5r)\"><rect width=\"320\" height=\"200\" fill=\"url(#oa5k)\"/><circle cx=\"276\" cy=\"36\" r=\"34\" fill=\"url(#oa5h)\" opacity=\".8\"/><circle cx=\"276\" cy=\"36\" r=\"15\" fill=\"#ffe27a\" stroke=\"#f6b73c\" stroke-width=\"2\"/><g transform=\"translate(60 28) scale(0.6)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g><path d=\"M0 140 Q50 106 110 132 Q160 100 220 130 Q270 110 320 134 V200 H0Z\" fill=\"#c4e3a0\" opacity=\".75\"/><path d=\"M0 150 Q70 126 150 146 Q230 122 320 144 V200 H0Z\" fill=\"#a8d483\" opacity=\".8\"/><path d=\"M0 160 Q80 150 160 158 T320 154 V200 H0Z\" fill=\"#b6dc8a\"/><path d=\"M0 160 Q80 150 160 158 T320 154\" stroke=\"#fff\" stroke-opacity=\".45\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M0 178 Q90 168 170 176 T320 172 V200 H0Z\" fill=\"#86b552\" opacity=\".45\"/><path d=\"M18 174 l-3 -8 M18 174 l0 -10 M18 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M60 188 l-3 -8 M60 188 l0 -10 M60 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M102 174 l-3 -8 M102 174 l0 -10 M102 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M129 188 l-3 -8 M129 188 l0 -10 M129 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M171 174 l-3 -8 M171 174 l0 -10 M171 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M213 188 l-3 -8 M213 188 l0 -10 M213 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M240 174 l-3 -8 M240 174 l0 -10 M240 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M282 188 l-3 -8 M282 188 l0 -10 M282 188 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M324 174 l-3 -8 M324 174 l0 -10 M324 174 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><g fill=\"#fff\"><circle cx=\"40\" cy=\"190\" r=\"2.4\"/><circle cx=\"292\" cy=\"186\" r=\"2.4\"/></g><g fill=\"#ffd54a\"><circle cx=\"40\" cy=\"190\" r=\"1\"/><circle cx=\"292\" cy=\"186\" r=\"1\"/></g><path d=\"M20 164 Q50 86 84 162 Q120 74 158 160 Q196 60 236 118\" stroke=\"#fff\" stroke-width=\"4\" stroke-dasharray=\"3 9\" fill=\"none\"/>\n <g transform=\"translate(248 140) scale(1.5 1.5)\"><ellipse cx=\"0\" cy=\"-12\" rx=\"16\" ry=\"12\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"-14\" cy=\"-6\" r=\"5\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><circle cx=\"14\" cy=\"-24\" r=\"10\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><path d=\"M10 -32 q-4 -20 2 -22 q4 4 2 22 M18 -32 q2 -20 8 -20 q2 6 -4 22\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><path d=\"M12 -48 v12 M22 -48 l-2 12\" stroke=\"#f4b6c0\" stroke-width=\"2\"/><circle cx=\"18\" cy=\"-25\" r=\"1.8\" fill=\"#2b2018\"/><circle cx=\"24\" cy=\"-22\" r=\"1.6\" fill=\"#f08f80\"/><path d=\"M-6 0 l-4 4 M6 0 l4 4\" stroke=\"#4a3220\" stroke-width=\"2.4\"/></g><g stroke=\"#8fae6a\" stroke-width=\"3\"><path d=\"M228 168 h-14 M264 170 h16\"/></g><ellipse cx=\"248\" cy=\"176\" rx=\"30\" ry=\"5\" fill=\"#000\" opacity=\".15\"/><text x=\"66\" y=\"70\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"19\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">깡충</text><text x=\"150\" y=\"50\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"23\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">깡충</text></g></svg>","대기만성":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf1s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf1k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf1g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf1c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf1L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf1V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf1h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf1w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf1w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf1w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf1r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf1w\" clip-path=\"url(#sf1r)\"><rect width=\"320\" height=\"200\" fill=\"url(#sf1k)\"/><path d=\"M0 120 Q50 86 110 112 Q160 80 220 110 Q270 90 320 114 V200 H0Z\" fill=\"#c4e3a0\" opacity=\".75\"/><path d=\"M0 130 Q70 106 150 126 Q230 102 320 124 V200 H0Z\" fill=\"#a8d483\" opacity=\".8\"/><path d=\"M0 150 Q80 140 160 148 T320 144 V200 H0Z\" fill=\"#b6dc8a\"/><path d=\"M0 150 Q80 140 160 148 T320 144\" stroke=\"#fff\" stroke-opacity=\".45\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M0 168 Q90 158 170 166 T320 162 V200 H0Z\" fill=\"#86b552\" opacity=\".45\"/><path d=\"M18 164 l-3 -8 M18 164 l0 -10 M18 164 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M60 178 l-3 -8 M60 178 l0 -10 M60 178 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M102 164 l-3 -8 M102 164 l0 -10 M102 164 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M129 178 l-3 -8 M129 178 l0 -10 M129 178 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M171 164 l-3 -8 M171 164 l0 -10 M171 164 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M213 178 l-3 -8 M213 178 l0 -10 M213 178 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M240 164 l-3 -8 M240 164 l0 -10 M240 164 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M282 178 l-3 -8 M282 178 l0 -10 M282 178 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><path d=\"M324 164 l-3 -8 M324 164 l0 -10 M324 164 l3 -8\" stroke=\"#86b552\" stroke-width=\"2\" opacity=\".8\"/><g fill=\"#fff\"><circle cx=\"40\" cy=\"180\" r=\"2.4\"/><circle cx=\"292\" cy=\"176\" r=\"2.4\"/></g><g fill=\"#ffd54a\"><circle cx=\"40\" cy=\"180\" r=\"1\"/><circle cx=\"292\" cy=\"176\" r=\"1\"/></g><g transform=\"translate(224 176) scale(1.12)\"><path d=\"M-11 0 Q-6 -30 -10 -60 H10 Q6 -30 13 0Z\" fill=\"#8f5f33\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><g fill=\"#6fae4a\" stroke=\"#4a3220\" stroke-width=\"2.200\"><circle cx=\"-34\" cy=\"-74\" r=\"27\"/><circle cx=\"34\" cy=\"-74\" r=\"27\"/><circle cy=\"-104\" r=\"34\"/></g><g fill=\"#6fae4a\"><circle cx=\"-26\" cy=\"-78\" r=\"22\"/><circle cx=\"26\" cy=\"-78\" r=\"22\"/><circle cy=\"-80\" r=\"26\"/></g><g fill=\"#8cc865\"><circle cx=\"-14\" cy=\"-112\" r=\"12\"/><circle cx=\"-38\" cy=\"-82\" r=\"9\"/></g></g><path transform=\"translate(186 92) scale(1.05)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(262 92) scale(1.05)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(224 50) scale(1.05)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(208 76) scale(1.05)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(246 72) scale(1.05)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(224 102) scale(1.05)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><g transform=\"translate(276 190) scale(1.05)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf1s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#eee8df\" stroke=\"#9a8f80\" stroke-width=\"1\"/><path d=\"M-15 -39 q6 -5 12 -1 M3 -40 q6 -4 12 1\" stroke=\"#fff\" stroke-width=\"4.2\"/><g fill=\"#fff\" fill-opacity=\".25\" stroke=\"#3a3f4c\" stroke-width=\"2\"><circle cx=\"-8.5\" cy=\"-31\" r=\"7\"/><circle cx=\"8.5\" cy=\"-31\" r=\"7\"/></g><path d=\"M-1.5 -31 h3\" stroke=\"#3a3f4c\" stroke-width=\"2\"/><path d=\"M-4 -59 q2 -8 6 -6 q-2 4 2 6\" stroke=\"#fff\" stroke-width=\"2.4\" fill=\"none\"/><path d=\"M-22 -30 Q-31.6 -37.84 -34 -50\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-22 -30 Q-31.6 -37.84 -34 -50\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"-34\" cy=\"-50\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"-35.8\" cy=\"-52\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><g transform=\"translate(74 186)\"><path d=\"M0 0 V-18\" stroke=\"#4f8f36\" stroke-width=\"4\"/><path d=\"M0 -16 q-16 -2 -16 -13 q14 0 16 13 q2 -13 16 -13 q0 11 -16 13Z\" fill=\"#7dc35a\" stroke=\"#4a3220\" stroke-width=\"1.800\"/></g><g transform=\"translate(38 190) scale(0.95)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf1s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.2\" ry=\"3.8\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.2\" ry=\"3.8\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-33.2\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-30.6\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-33.2\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-30.6\" r=\".6\" fill=\"#fff\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M22 -28 Q26.92 -33.16 34 -34\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M22 -28 Q26.92 -33.16 34 -34\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"34\" cy=\"-34\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"32.2\" cy=\"-36\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><path d=\"M104 168 h40 m-11 -9 l11 9 l-11 9\" stroke=\"#e8573f\" stroke-width=\"4.500\" fill=\"none\"/><text x=\"14\" y=\"34\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"18\" fill=\"#5b6385\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">처음에는 작지만</text><text x=\"14\" y=\"62\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">나중에 아주 커요!</text><text x=\"98\" y=\"152\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"14\" fill=\"#5b6385\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" paint-order=\"stroke\">오랜 뒤</text></g></svg>","금시초문":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf2s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf2k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf2g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf2c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf2L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf2V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf2h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf2w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf2w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf2w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf2r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf2w\" clip-path=\"url(#sf2r)\"><rect width=\"320\" height=\"200\" fill=\"#e9f1fb\"/><g stroke=\"#dbe7f5\" stroke-width=\"6\"><path d=\"M6 0 V166\"/><path d=\"M34 0 V166\"/><path d=\"M62 0 V166\"/><path d=\"M90 0 V166\"/><path d=\"M118 0 V166\"/><path d=\"M146 0 V166\"/><path d=\"M174 0 V166\"/><path d=\"M202 0 V166\"/><path d=\"M230 0 V166\"/><path d=\"M258 0 V166\"/><path d=\"M286 0 V166\"/><path d=\"M314 0 V166\"/></g><rect y=\"160\" width=\"320\" height=\"8\" fill=\"#e8d2b0\" stroke=\"#b5864e\" stroke-width=\"1.5\"/><rect y=\"166\" width=\"320\" height=\"34\" fill=\"#c9915a\"/><path d=\"M0 166 H320\" stroke=\"#8f5f33\" stroke-width=\"3\"/><g stroke=\"#b07a46\" stroke-width=\"1.5\"><path d=\"M60 168 V200 M150 168 V200 M240 168 V200\"/></g><g transform=\"translate(78 188) scale(1.45)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf2s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M10 -58 l-10 -8 v16Z M10 -58 l10 -8 v16Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><circle cx=\"10\" cy=\"-58\" r=\"3\" fill=\"#e0506a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path d=\"M24 -30 Q27.12 -40.16 36 -46\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q27.12 -40.16 36 -46\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"36\" cy=\"-46\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"34.2\" cy=\"-48\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><g transform=\"translate(236 188) scale(1.55)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf2s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.8\" ry=\"4.8\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.8\" ry=\"4.8\" fill=\"#2b2018\"/><circle cx=\"-9.8\" cy=\"-33.8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-8\" cy=\"-31.199999999999996\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.2\" cy=\"-33.8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9\" cy=\"-31.199999999999996\" r=\".6\" fill=\"#fff\"/><path d=\"M-14 -40 q5 -3 10 0 M4 -40 q5 -3 10 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"-7.5\" rx=\"3.6\" ry=\"4.4\" fill=\"#7a2f22\" stroke=\"#2b2018\" stroke-width=\"1.5\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M-24 -30 Q-31.24 -37.56 -32 -48\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M-24 -30 Q-31.24 -37.56 -32 -48\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"-32\" cy=\"-48\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"-33.8\" cy=\"-50\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/><path d=\"M24 -30 Q24.76 -40.44 32 -48\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q24.76 -40.44 32 -48\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"32\" cy=\"-48\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"30.2\" cy=\"-50\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><g><path d=\"M28 14 H150 Q162 14 162 26 V48 Q162 60 150 60 H94 L84 82 L78 60 H28 Q16 60 16 48 V26 Q16 14 28 14Z\" fill=\"#fff\" stroke=\"#3b4a6b\" stroke-width=\"1.8\"/><text x=\"30\" y=\"44\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#3a6fb0\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">내일 이사 가!</text></g><text x=\"182\" y=\"40\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"19\" fill=\"#e8573f\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">네?! 처음 듣는</text><text x=\"196\" y=\"66\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"19\" fill=\"#e8573f\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">이야기예요!</text><g stroke=\"#ffb02e\" stroke-width=\"4\"><path d=\"M188 104 l-12 -8 M286 104 l12 -8 M236 88 v-12\"/></g></g></svg>","이심전심":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf3s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf3k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf3g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf3c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf3L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf3V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf3h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf3w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf3w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf3w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf3r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf3w\" clip-path=\"url(#sf3r)\"><rect width=\"320\" height=\"200\" fill=\"#ffeef3\"/><rect y=\"166\" width=\"320\" height=\"34\" fill=\"#f3cdb0\"/><g transform=\"translate(74 190) scale(1.45)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf3s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(246 190) scale(1.45)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf3s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M10 -58 l-10 -8 v16Z M10 -58 l10 -8 v16Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"1.8\"/><circle cx=\"10\" cy=\"-58\" r=\"3\" fill=\"#e0506a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/></g><g fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"><circle cx=\"84\" cy=\"102\" r=\"4\"/><circle cx=\"81.33333333333333\" cy=\"98\" r=\"6.5\"/></g><path d=\"M44 72.4 q-16.8 -9.6 -1.6 -27.2 q4 -22.4 24 -16 q13.600000000000001 -16 28 0 q22 -3.2 17.6 19.2 q16 14.4 -4 25.6 q-8 17.6 -24 9.6 q-16 12.8 -26.400000000000002 0 q-11.200000000000001 3.2 -13.600000000000001 -11.2Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><g transform=\"translate(76 58) scale(0.86)\"><path d=\"M-13 4 L0 36 L13 4Z\" fill=\"#e0a45c\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-7 10 L6 22 M7 10 L-6 22\" stroke=\"#b5763a\" stroke-width=\"1.600\"/><circle cy=\"-6\" r=\"15\" fill=\"#f9b4c6\" stroke=\"#4a3220\" stroke-width=\"2\"/><circle cx=\"-5\" cy=\"-11\" r=\"4\" fill=\"#fff\" opacity=\".7\"/><circle cy=\"-22\" r=\"4.500\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"1.400\"/></g><g fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"><circle cx=\"236\" cy=\"102\" r=\"4\"/><circle cx=\"238.66666666666666\" cy=\"98\" r=\"6.5\"/></g><path d=\"M212 72.4 q-16.8 -9.6 -1.6 -27.2 q4 -22.4 24 -16 q13.600000000000001 -16 28 0 q22 -3.2 17.6 19.2 q16 14.4 -4 25.6 q-8 17.6 -24 9.6 q-16 12.8 -26.400000000000002 0 q-11.200000000000001 3.2 -13.600000000000001 -11.2Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><g transform=\"translate(244 58) scale(0.86)\"><path d=\"M-13 4 L0 36 L13 4Z\" fill=\"#e0a45c\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-7 10 L6 22 M7 10 L-6 22\" stroke=\"#b5763a\" stroke-width=\"1.600\"/><circle cy=\"-6\" r=\"15\" fill=\"#f9b4c6\" stroke=\"#4a3220\" stroke-width=\"2\"/><circle cx=\"-5\" cy=\"-11\" r=\"4\" fill=\"#fff\" opacity=\".7\"/><circle cy=\"-22\" r=\"4.500\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"1.400\"/></g><path d=\"M114 146 q46 -30 92 0\" stroke=\"#e8573f\" stroke-width=\"3\" stroke-dasharray=\"3 8\" fill=\"none\"/><path transform=\"translate(160 128) scale(1.5)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"2\"/><text x=\"108\" y=\"24\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"18\" fill=\"#5b6385\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">말 안 해도</text><text x=\"122\" y=\"196\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"19\" fill=\"#e0506a\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">똑같네!</text></g></svg>","견물생심":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf4s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf4k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf4g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf4c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf4L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf4V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf4h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf4w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf4w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf4w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf4r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf4w\" clip-path=\"url(#sf4r)\"><rect width=\"320\" height=\"200\" fill=\"#cfe4f4\"/><rect y=\"168\" width=\"320\" height=\"32\" fill=\"#b9a68c\"/><rect x=\"140\" y=\"30\" width=\"168\" height=\"140\" fill=\"#fff8e6\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M134 10 h180 v24 h-180Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><path d=\"M134 34 h30 q0 14 -15 14 q-15 0 -15 -14Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"1.800\"/><path d=\"M164 34 h30 q0 14 -15 14 q-15 0 -15 -14Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.800\"/><path d=\"M194 34 h30 q0 14 -15 14 q-15 0 -15 -14Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"1.800\"/><path d=\"M224 34 h30 q0 14 -15 14 q-15 0 -15 -14Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.800\"/><path d=\"M254 34 h30 q0 14 -15 14 q-15 0 -15 -14Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"1.800\"/><path d=\"M284 34 h30 q0 14 -15 14 q-15 0 -15 -14Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"1.800\"/><text x=\"188\" y=\"28\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"16\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">신발 가게</text><path d=\"M150 128 h148\" stroke=\"#4a3220\" stroke-width=\"5\"/><g transform=\"translate(222 122)\"><path d=\"M-44 0 V-40 q0 -8 9 -8 h15 q8 0 10 9 q6 18 32 20 q26 2 27 19Z\" fill=\"#5b8fd0\" stroke=\"#4a3220\" stroke-width=\"2.400\"/><path d=\"M-44 0 h93 v8 h-93Z\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2\"/><path d=\"M-6 -30 l12 -6 M2 -22 l12 -6\" stroke=\"#fff\" stroke-width=\"3\"/></g><path transform=\"translate(172 72) scale(1)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(280 76) scale(1.1)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><path transform=\"translate(262 58) scale(0.7)\" d=\"M0 -9 L2.6 -2.8 L9 -2.4 L4 1.9 L5.6 8.6 L0 5 L-5.6 8.6 L-4 1.9 L-9 -2.4 L-2.6 -2.8Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"1.4\"/><g transform=\"translate(74 190) scale(1.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf4s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.8\" ry=\"4.8\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.8\" ry=\"4.8\" fill=\"#2b2018\"/><circle cx=\"-9.8\" cy=\"-33.8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-8\" cy=\"-31.199999999999996\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.2\" cy=\"-33.8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9\" cy=\"-31.199999999999996\" r=\".6\" fill=\"#fff\"/><path d=\"M-14 -40 q5 -3 10 0 M4 -40 q5 -3 10 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"-7.5\" rx=\"3.6\" ry=\"4.4\" fill=\"#7a2f22\" stroke=\"#2b2018\" stroke-width=\"1.5\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -32 Q29.76 -44.24 42 -50\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -32 Q29.76 -44.24 42 -50\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"42\" cy=\"-50\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"40.2\" cy=\"-52\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><path transform=\"translate(60 131) scale(1)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"2\"/><path transform=\"translate(88 131) scale(1)\" d=\"M0 6 C-10 -4 -16 6 0 16 C16 6 10 -4 0 6Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"2\"/><text x=\"12\" y=\"36\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#5b6385\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">보니까</text><text x=\"12\" y=\"64\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"22\" fill=\"#e0506a\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">갖고 싶어!</text></g></svg>","십중팔구":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf5s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf5k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf5g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf5c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf5L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf5V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf5h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf5w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf5w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf5w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf5r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf5w\" clip-path=\"url(#sf5r)\"><rect width=\"320\" height=\"200\" fill=\"#b7cbe0\"/><g transform=\"translate(34 30) scale(1.1)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g><g transform=\"translate(230 34) scale(1.2)\"><g fill=\"#d6e6f4\"><circle cx=\"2\" cy=\"3\" r=\"12\"/><circle cx=\"16\" cy=\"-3\" r=\"15\"/><circle cx=\"32\" cy=\"3\" r=\"11\"/><rect x=\"2\" y=\"3\" width=\"30\" height=\"11\" rx=\"5\"/></g><g fill=\"#fff\"><circle cx=\"0\" cy=\"0\" r=\"12\"/><circle cx=\"14\" cy=\"-6\" r=\"15\"/><circle cx=\"30\" cy=\"0\" r=\"11\"/><rect x=\"0\" y=\"0\" width=\"30\" height=\"10\" rx=\"5\"/></g><ellipse cx=\"10\" cy=\"-12\" rx=\"6\" ry=\"3\" fill=\"#fff\" opacity=\".9\"/></g><g stroke=\"#5b8fd0\" stroke-width=\"2.200\" opacity=\".75\"><path d=\"M10 58 l-4 12\"/><path d=\"M30 70 l-4 12\"/><path d=\"M50 82 l-4 12\"/><path d=\"M70 58 l-4 12\"/><path d=\"M90 70 l-4 12\"/><path d=\"M110 82 l-4 12\"/><path d=\"M130 58 l-4 12\"/><path d=\"M150 70 l-4 12\"/><path d=\"M170 82 l-4 12\"/><path d=\"M190 58 l-4 12\"/><path d=\"M210 70 l-4 12\"/><path d=\"M230 82 l-4 12\"/><path d=\"M250 58 l-4 12\"/><path d=\"M270 70 l-4 12\"/><path d=\"M290 82 l-4 12\"/><path d=\"M310 58 l-4 12\"/></g><rect y=\"150\" width=\"320\" height=\"50\" fill=\"#9fb58a\"/><g transform=\"translate(36 96) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(36 132) scale(0.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(98 96) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(98 132) scale(0.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(160 96) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#5b8fd0\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(160 132) scale(0.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(222 96) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#9fd36f\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(222 132) scale(0.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(284 96) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#f2788a\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(284 132) scale(0.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(36 158) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#a77bd6\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(36 195) scale(0.62)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(98 158) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#3fb8b0\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(98 195) scale(0.62)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(160 158) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#ffd54a\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(160 195) scale(0.62)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><g transform=\"translate(222 195) scale(0.8)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><circle cx=\"-8.5\" cy=\"-30\" r=\"3\" fill=\"#2b2018\"/><circle cx=\"8.5\" cy=\"-30\" r=\"3\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-31.6\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-29\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-31.6\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-29\" r=\".6\" fill=\"#fff\"/><path d=\"M-14 -35 l9 -3 M14 -35 l-9 -3\" stroke=\"#2b2018\" stroke-width=\"2.2\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4 -6 q4 -4 8 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path transform=\"translate(-14 -22) scale(0.7)\" d=\"M0 -9 q9 12 0 17 q-9 -5 0 -17Z\" fill=\"#7cc4f0\"/><path d=\"M-30 -74 l-4 12 M0 -84 l-4 12 M28 -74 l-4 12\" stroke=\"#3a6fb0\" stroke-width=\"4\"/></g><g transform=\"translate(284 158) scale(0.74)\"><path d=\"M0 -4 V34\" stroke=\"#4a3220\" stroke-width=\"3\"/><path d=\"M-30 0 Q-28 -30 0 -32 Q28 -30 30 0 q-10 -8 -20 0 q-10 -8 -20 0 q-10 -8 -20 0Z\" fill=\"#e8573f\" stroke=\"#4a3220\" stroke-width=\"2.200\"/></g><g transform=\"translate(284 195) scale(0.62)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf5s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/></g><text x=\"78\" y=\"28\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"19\" fill=\"#3a4a72\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">열 명 중 아홉 명은</text><text x=\"106\" y=\"52\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"18\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">우산이 있어요</text></g></svg>","자업자득":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf6s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf6k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf6g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf6c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf6L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf6V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf6h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf6w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf6w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf6w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf6r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf6w\" clip-path=\"url(#sf6r)\"><rect width=\"160\" height=\"200\" fill=\"#ffe9bd\"/><rect x=\"160\" width=\"160\" height=\"200\" fill=\"#dfe5f2\"/><rect y=\"168\" width=\"320\" height=\"32\" fill=\"#c9915a\"/><path d=\"M160 0 V200\" stroke=\"#fff\" stroke-width=\"5\"/><g transform=\"translate(58 188) scale(1.35)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf6s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><path d=\"M-13 -31 q4.5 -6 9 0 M4 -31 q4.5 -6 9 0\" stroke=\"#2b2018\" stroke-width=\"2.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4.6 -10.5 q4.6 6 9.2 0Z\" stroke=\"#2b2018\" stroke-width=\"1.6\" fill=\"#c9524a\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M22 -28 Q26.92 -33.16 34 -34\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M22 -28 Q26.92 -33.16 34 -34\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"34\" cy=\"-34\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"32.2\" cy=\"-36\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><g transform=\"translate(116 150)\"><rect x=\"-26\" y=\"-26\" width=\"52\" height=\"36\" rx=\"4\" fill=\"#3a3f4c\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><rect x=\"-21\" y=\"-21\" width=\"42\" height=\"26\" fill=\"#7ad0f0\"/><path d=\"M-6 -15 l14 7 l-14 7Z\" fill=\"#fff\"/><path d=\"M-12 10 l-6 10 M12 10 l6 10\" stroke=\"#4a3220\" stroke-width=\"3\"/></g><g transform=\"translate(212 188) scale(1.45)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf6s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><circle cx=\"-8.5\" cy=\"-30\" r=\"3\" fill=\"#2b2018\"/><circle cx=\"8.5\" cy=\"-30\" r=\"3\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-31.6\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-29\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-31.6\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-29\" r=\".6\" fill=\"#fff\"/><path d=\"M-14 -35 l9 -3 M14 -35 l-9 -3\" stroke=\"#2b2018\" stroke-width=\"2.2\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-4 -6 q4 -4 8 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path transform=\"translate(-16 -18) scale(0.9)\" d=\"M0 -9 q9 12 0 17 q-9 -5 0 -17Z\" fill=\"#7cc4f0\"/><path transform=\"translate(16 -18) scale(0.9)\" d=\"M0 -9 q9 12 0 17 q-9 -5 0 -17Z\" fill=\"#7cc4f0\"/><path d=\"M24 -30 Q27.84 -38.16 36 -42\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q27.84 -38.16 36 -42\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"36\" cy=\"-42\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"34.2\" cy=\"-44\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/></g><g transform=\"translate(278 116) rotate(7)\"><rect x=\"-27\" y=\"-34\" width=\"54\" height=\"68\" rx=\"3\" fill=\"#fff\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><path d=\"M-18 14 h36 M-18 23 h28\" stroke=\"#c9d2e2\" stroke-width=\"3\"/><text x=\"-17\" y=\"1\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"22\" fill=\"#e02a2a\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">0점</text></g><text x=\"18\" y=\"34\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"18\" fill=\"#5b6385\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">공부 안 하고</text><text x=\"18\" y=\"58\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"18\" fill=\"#5b6385\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">놀았더니…</text><text x=\"176\" y=\"40\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">내가 한 대로!</text></g></svg>","오리무중":"<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><defs>\n<radialGradient id=\"sf7s\" cx=\".38\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#e2bd86\"/><stop offset=\".6\" stop-color=\"#b98b55\"/><stop offset=\"1\" stop-color=\"#8f6638\"/></radialGradient>\n<linearGradient id=\"sf7k\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a9dcf7\"/><stop offset=\"1\" stop-color=\"#eaf7ff\"/></linearGradient>\n<linearGradient id=\"sf7g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fd36f\"/><stop offset=\"1\" stop-color=\"#6fae4a\"/></linearGradient>\n<radialGradient id=\"sf7c\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffc27a\"/><stop offset=\"1\" stop-color=\"#e9883a\"/></radialGradient><radialGradient id=\"sf7L\" cx=\".18\" cy=\".05\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".32\"/><stop offset=\".55\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"sf7V\" cx=\".5\" cy=\".48\" r=\".75\"><stop offset=\".62\" stop-color=\"#2b1a10\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#2b1a10\" stop-opacity=\".22\"/></radialGradient>\n<radialGradient id=\"sf7h\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><style>#sf7w [stroke=\"#4a3220\"]:not([fill=\"none\"]){stroke:#000;stroke-opacity:.16;stroke-width:1.1px}#sf7w [stroke=\"#4a3220\"][fill=\"none\"]{stroke:#5a4030}#sf7w [stroke=\"#4a3221\"]{stroke-width:1.8px}</style><clipPath id=\"sf7r\"><rect width=\"320\" height=\"200\" rx=\"16\"/></clipPath><g id=\"sf7w\" clip-path=\"url(#sf7r)\"><rect width=\"320\" height=\"200\" fill=\"#c3cdd8\"/><g fill=\"#93a5b0\" opacity=\".55\"><path d=\"M20 160 L50 70 L80 160Z M250 160 L284 60 L316 160Z M206 160 L226 96 L248 160Z\"/></g><rect y=\"164\" width=\"320\" height=\"36\" fill=\"#a9b3a6\"/><g transform=\"translate(250 176)\"><path d=\"M0 0 V-78\" stroke=\"#7a5535\" stroke-width=\"7\"/><path d=\"M-36 -74 h58 l12 11 l-12 11 h-58Z\" fill=\"#d9b98a\" stroke=\"#4a3220\" stroke-width=\"2.200\"/><text x=\"-10\" y=\"-55\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"22\" fill=\"#c45a3c\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">?</text></g><g transform=\"translate(136 186) scale(1.6)\"><ellipse cx=\"0\" cy=\"1\" rx=\"25\" ry=\"4.8\" fill=\"#000\" opacity=\".18\"/>\n  <ellipse cx=\"-11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/><ellipse cx=\"11\" cy=\"-2\" rx=\"7.5\" ry=\"4\" fill=\"#8f6638\" stroke=\"#4a3221\" stroke-width=\"2.2\"/>\n  <path d=\"M0 -60 C22 -60 30 -32 28 -19 C26 -5 15 0 0 0 C-15 0 -26 -5 -28 -19 C-30 -32 -22 -60 0 -60Z\" fill=\"url(#sf7s)\" stroke=\"#4a3221\" stroke-width=\"2.6\"/>\n  <path d=\"M22 -42 C28 -30 27 -12 14 -4 C20 -14 22 -28 22 -42Z\" fill=\"#6e4a26\" opacity=\".28\"/>\n  <path d=\"M-3 -56 Q-17 -32 -6 -5\" stroke=\"#f1dcb2\" stroke-width=\"4.2\" fill=\"none\" opacity=\".7\"/><ellipse cx=\"-12\" cy=\"-49\" rx=\"6\" ry=\"3.4\" transform=\"rotate(-35 -12 -49)\" fill=\"#fff\" opacity=\".35\"/>\n  <g fill=\"#7a5530\" opacity=\".5\"><circle cx=\"12\" cy=\"-50\" r=\"1.3\"/><circle cx=\"18\" cy=\"-40\" r=\"1\"/><circle cx=\"-18\" cy=\"-12\" r=\"1.1\"/><circle cx=\"15\" cy=\"-10\" r=\"1.2\"/></g><ellipse cx=\"-8.5\" cy=\"-31\" rx=\"3.4\" ry=\"4.2\" fill=\"#2b2018\"/><ellipse cx=\"8.5\" cy=\"-31\" rx=\"3.4\" ry=\"4.2\" fill=\"#2b2018\"/><circle cx=\"-9.6\" cy=\"-33.4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"-7.8\" cy=\"-30.799999999999997\" r=\".6\" fill=\"#fff\"/><circle cx=\"7.4\" cy=\"-33.4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"9.200000000000001\" cy=\"-30.799999999999997\" r=\".6\" fill=\"#fff\"/><path d=\"M4 -39 q5 -3 10 0\" stroke=\"#2b2018\" stroke-width=\"1.8\" fill=\"none\"/>\n  <ellipse cx=\"-18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><ellipse cx=\"18\" cy=\"-22\" rx=\"5\" ry=\"2.8\" fill=\"#f08f80\" opacity=\".6\"/><path d=\"M-3.6 -10 q3.6 3.4 7.2 0\" stroke=\"#2b2018\" stroke-width=\"1.7\" fill=\"none\"/>\n  <path d=\"M0 -23 C-6 -29 -16 -28 -21 -21 C-23 -17 -19 -14 -17 -18 C-13 -23 -6 -21 0 -19 C6 -21 13 -23 17 -18 C19 -14 23 -17 21 -21 C16 -28 6 -29 0 -23Z\" fill=\"#3a2416\"/><path d=\"M-4 -23 C-9 -26 -14 -25 -17 -22\" stroke=\"#7a5a44\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M24 -30 Q29.48 -39.88 40 -44\" stroke=\"#4a3220\" stroke-width=\"7.5\" fill=\"none\"/><path d=\"M24 -30 Q29.48 -39.88 40 -44\" stroke=\"#d7ad74\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"40\" cy=\"-44\" r=\"6\" fill=\"#d7ad74\" stroke=\"#4a3220\" stroke-width=\"2.2\"/><circle cx=\"38.2\" cy=\"-46\" r=\"1.8\" fill=\"#fff\" opacity=\".6\"/><path d=\"M40 -44 v-6 M30 -40 h20 v22 h-20Z\" fill=\"#ffe27a\" stroke=\"#4a3220\" stroke-width=\"2\"/></g><circle cx=\"200\" cy=\"140\" r=\"40\" fill=\"#fff3b0\" opacity=\".42\"/><g fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" opacity=\".82\"><path d=\"M-10 92 q50 -18 104 0 t112 0 t130 -4\" stroke-width=\"17\"/><path d=\"M-10 128 q40 -14 76 0\" stroke-width=\"14\"/><path d=\"M206 124 q50 -14 124 2\" stroke-width=\"13\" opacity=\".7\"/><path d=\"M-10 178 q90 -18 180 -2 t160 -2\" stroke-width=\"16\"/></g><text x=\"58\" y=\"38\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#4a5878\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">안개 때문에</text><text x=\"58\" y=\"66\" font-family=\"'Jua','Apple SD Gothic Neo','Noto Sans KR',sans-serif\" font-weight=\"900\" font-size=\"20\" fill=\"#4a5878\" stroke=\"#fff\" stroke-width=\"4\" stroke-linejoin=\"round\" paint-order=\"stroke\">아무것도 안 보여…</text></g></svg>"};
if(window.PREM&&PREM.pics)for(const k in PREM.pics)if(!SOKPIC[k])SOKPIC[k]=PREM.pics[k];
// 프리미엄 그림은 따로 받아서(p/pics.bin: gzip+AES) 메모리에만 둔다 — 기기 저장공간을 차지하지 않게
// Paylaşılan ekran görüntülerinde kaynak belli olsun: resimlerin köşesine küçük © Deongi
const PICMARK='<text x="314" y="194.5" text-anchor="end" font-family="Nunito,sans-serif" font-size="8.5" font-weight="800" fill="#4a3220" fill-opacity=".72" stroke="#fff" stroke-opacity=".6" stroke-width="2" paint-order="stroke">© Deongi</text>',picMark=s=>typeof s==='string'&&s.includes('viewBox="0 0 320 200"')&&!s.includes('© Deongi')?s.replace(/<\/svg>\s*$/,PICMARK+'</svg>'):s;
for(const O of [SOKPIC,YZSAJA])for(const n in O)O[n]=picMark(O[n]);
if(window.PREM_K&&typeof DecompressionStream!=='undefined')(async()=>{try{const u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),x=new Uint8Array(await (await fetch('p/pics.bin')).arrayBuffer()),k=await crypto.subtle.importKey('raw',u(PREM_K),'AES-GCM',false,['decrypt']),z=await crypto.subtle.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12)),P=JSON.parse(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text());for(const n in P)SOKPIC[n]=picMark(P[n]);window.PREM_PICS=1}catch(e){}})();
// ---------- 문법 (Dil bilgisi) mini oyunları — Jindam Wonju Kim ve Aslıhan Erdoğan birlikte hazırladı; ilk 3 yapı ücretsiz ----------
// token: '~' ile başlayan parça önceki kelimeye bitişik yazılır. Hedef ek (t) ders başına belirlenir.
const GR_J=s=>{const c=s.charCodeAt(s.length-1)-0xAC00;return c>=0&&c<11172?c%28:0};
const GR_LV=[['A1',43,'이/가 아니다 · 에 있다 · 을/를 · -고 싶다 · -(으)ㄹ 거예요'],['A2',38,'-아/어 보다 · -는 것 같다 · -(으)ㄹ게요 · -지 말다'],['B1',43,'-잖아요 · -기 위해서 · -나 보다 · -더라고요'],['B2',40,'-(으)ㄹ까 봐 · -자마자 · -는 데다가 · 피동사'],['C1-C2',70,'-기 마련이다 · -고 말다 · -는 바람에 · -(으)ㄹ 리가 없다']];
const GR_N=[['학생','öğrenci'],['의사','doktor'],['선생님','öğretmen'],['가수','şarkıcı'],['회사원','şirket çalışanı'],['친구','arkadaş'],['사과','elma'],['커피','kahve'],['물','su'],['책','kitap'],['가방','çanta'],['우유','süt'],['고양이','kedi'],['강아지','köpek yavrusu'],['경찰','polis'],['요리사','aşçı'],['간호사','hemşire'],['배우','oyuncu'],['대학생','üniversite öğrencisi'],['의자','sandalye'],['시계','saat'],['우산','şemsiye'],['연필','kurşun kalem'],['바다','deniz'],['산','dağ'],['빵','ekmek'],['김치','kimçi'],['집','ev'],['엄마','anne'],['아빠','baba'],['한국어','Korece'],['바나나','muz'],['딸기','çilek'],['수박','karpuz'],['컴퓨터','bilgisayar'],['지갑','cüzdan'],['모자','şapka'],['신발','ayakkabı'],['교실','sınıf'],['병원','hastane'],['학교','okul'],['도서관','kütüphane'],['라면','ramen'],['기차','tren'],['비행기','uçak'],['공원','park'],['남편','koca'],['아내','eş (kadın)'],['동생','küçük kardeş'],['나무','ağaç']];
const GRAM=[
 {id:'g1',no:1,ic:'🪪',ko:'이다 · 이에요/예요',tr:'İsim cümlesi (-dır)',sub:{tr:'“-dır / -dir” (olmak); kim, ne olduğunu söyle',ko:'“~이에요/예요”: 무엇인지, 누구인지 말하기'},
  ex:{tr:'Bir ismin sonuna gelir ve “o şeydir” der. <b>Resmi</b> dilde son hecede <b>받침</b>(alt ünsüz) olsun veya olmasın <b>입니다</b>; <b>kibar/saygılı</b> dilde 받침 varsa <b>이에요</b>, yoksa <b>예요</b>; <b>samimi</b> dilde 받침 varsa <b>이야</b>, yoksa <b>야</b> kullanırız.',ko:'명사 뒤에 붙어 “그것이다”를 나타내요. 마지막 글자에 <b>받침</b>이 있으면 <b>이에요</b>, 없으면 <b>예요</b>. 격식체는 둘 다 <b>입니다</b>, 반말은 <b>이야 / 야</b>.'},
  rule:[['받침 ✓','이에요 · 입니다 · 이야'],['받침 ✗','예요 · 입니다 · 야']],
  eg:[['저는 회사원이에요.','Ben şirket çalışanıyım.'],['이건 커피예요.','Bu kahve.']],
  sp:['이에요','예요'],T:['이에요','예요','입니다','이야','야'],
  s:[[['저','~는','학생','~이에요'],'Ben öğrenciyim.'],[['이것','~은','커피','~예요'],'Bu kahve.'],[['제','친구','~는','가수','~예요'],'Arkadaşım şarkıcı.'],[['우리','엄마','~는','의사','~예요'],'Annem doktor.'],[['저','~는','터키','사람','~이에요'],'Ben Türk’üm.'],[['그것','~은','제','가방','~이에요'],'O benim çantam.'],[['여기','~는','병원','~이에요'],'Burası hastane.'],[['저','~는','회사원','~입니다'],'Ben şirket çalışanıyım.'],[['이','사람','~은','제','남편','~입니다'],'Bu kişi benim kocam.'],[['나','~는','대학생','~이야'],'Ben üniversite öğrencisiyim.'],[['이거','~는','내','모자','~야'],'Bu benim şapkam.'],[['오늘','~은','토요일','~이에요'],'Bugün cumartesi.'],[['제','이름','~은','에민','~이에요'],'Benim adım Emin.'],[['제','동생','~은','간호사','~예요'],'Kardeşim hemşire.'],[['저것','~은','시계','~예요'],'Şu bir saat.']]},
 {id:'g2',no:2,ic:'🏷️',ko:'은/는',tr:'Konu eki',sub:{tr:'Cümle “ne hakkında?”',ko:'무엇에 대해 말하는지 알려 주는 조사'},
  ex:{tr:'Bir ismin sonuna gelir ve cümlenin <b>konusunu</b> vurgular: “-a gelince”. Konu tanıtımı, <b>karşılaştırma</b>, <b>zıtlık</b> ve <b>genel bilgi</b> vermek için idealdir. Son hecede <b>받침</b> varsa <b>은</b>, yoksa <b>는</b>.',ko:'명사 뒤에 붙어 문장의 <b>화제</b>를 나타내요: “~로 말하자면”. 화제를 소개하거나 <b>비교</b>, <b>대조</b>, <b>일반적인 사실</b>을 말할 때 써요. <b>받침</b>이 있으면 <b>은</b>, 없으면 <b>는</b>.'},
  rule:[['받침 ✓','은'],['받침 ✗','는']],
  eg:[['저는 터키 사람이에요.','Ben Türk’üm.'],['커피는 좋아요. 우유는 싫어요.','Kahveyi severim. Sütü sevmem.']],
  sp:['은','는'],T:['은','는'],th:{1:'을',0:'를'},
  s:[[['저','~는','학생','~이에요'],'Ben öğrenciyim.'],[['제','이름','~은','아이셰','~예요'],'Benim adım Ayşe.'],[['오늘','~은','월요일','~이에요'],'Bugün pazartesi.'],[['이','책','~은','재미있어요'],'Bu kitap eğlenceli.'],[['사과','~는','맛있어요'],'Elma lezzetli.'],[['서울','~은','커요'],'Seul büyük.'],[['우리','집','~은','작아요'],'Bizim ev küçük.'],[['고양이','~는','귀여워요'],'Kedi sevimli.'],[['커피','~는','뜨거워요'],'Kahve sıcak.'],[['제','친구','~는','한국','사람','~이에요'],'Arkadaşım Koreli.'],[['한국어','~는','재미있어요'],'Korece eğlenceli.'],[['동생','~은','키가','커요'],'Kardeşim uzun boylu.'],[['수박','~은','비싸요'],'Karpuz pahalı.'],[['바다','~는','파래요'],'Deniz mavi.']]},
 {id:'g3',no:3,ic:'🎯',ko:'이/가',tr:'Özne eki',sub:{tr:'“Kim? Ne?” sorusunun cevabı',ko:'“누가? 무엇이?”의 답이 되는 조사'},
  ex:{tr:'Eylemi yapanı ya da durumu belirten <b>özneyi</b> gösterir; <b>yeni bilgi</b> ve “kim?, ne?” sorusunun cevabıdır. <b>있다 / 없다</b> ile çok kullanılır. Son hecede <b>받침</b> varsa <b>이</b>, yoksa <b>가</b>.<br>Dikkat: 저 → <b>제가</b>, 나 → <b>내가</b>, 누구 → <b>누가</b>',ko:'동작을 하는 사람이나 상태의 주체를 나타내요. <b>새 정보</b>, “누가? 무엇이?”의 답이에요. <b>있다 / 없다</b>와 자주 써요. <b>받침</b>이 있으면 <b>이</b>, 없으면 <b>가</b>. 주의: 저 → <b>제가</b>, 나 → <b>내가</b>, 누구 → <b>누가</b>.'},
  rule:[['받침 ✓','이'],['받침 ✗','가'],['저 · 나 · 누구','제가 · 내가 · 누가']],
  eg:[['가방이 있어요.','Çanta var.'],['누가 왔어요? — 민수가 왔어요.','Kim geldi? — Minsu geldi.']],
  tip:{tr:'<b>은/는 mı, 이/가 mı?</b> Cümlenin <b>konusunu</b> vurguluyorsan 은/는, cümlenin <b>öznesini</b> vurguluyorsan 이/가',ko:'<b>은/는? 이/가?</b> 문장의 <b>화제</b>를 강조할 땐 은/는, 문장의 <b>주어</b>를 강조할 땐 이/가.'},
  sp:['이','가'],T:['이','가'],th:{1:'을',0:'를'},
  s:[[['가방','~이','있어요'],'Çanta var.'],[['저기','고양이','~가','있어요'],'Orada bir kedi var.'],[['돈','~이','없어요'],'Param yok.'],[['시간','~이','없어요'],'Vaktim yok.'],[['민수','~가','왔어요'],'Minsu geldi.','누가 왔어요?'],[['비','~가','와요'],'Yağmur yağıyor.'],[['배','~가','고파요'],'Karnım aç.'],[['머리','~가','아파요'],'Başım ağrıyor.'],[['눈','~이','와요'],'Kar yağıyor.'],[['김치','~가','맛있어요'],'Kimçi lezzetli.','뭐가 맛있어요?'],[['다리','~가','아파요'],'Bacağım ağrıyor.','어디가 아파요?'],[['동생','~이','있어요'],'Kardeşim var.'],[['전화','~가','왔어요'],'Telefon geldi (biri aradı).'],[['지갑','~이','없어요'],'Cüzdan yok.']],
  ox:[['저가 할게요.','제가 할게요.','Ben yaparım.'],['나가 먼저 갈게.','내가 먼저 갈게.','Önce ben gideyim.'],['누구가 왔어요?','누가 왔어요?','Kim geldi?']]}
];
if(window.PREM&&Array.isArray(PREM.gram))PREM.gram.forEach(g=>{if(!GRAM.some(x=>x.id===g.id))GRAM.push(Object.assign({ic:'📘',prem:1},g))});
const GR_FREE=3,GR_ACIK=!!(window.SITE_CONFIG&&SITE_CONFIG.gramLive);// 꺼져 있으면 문법 글은 어디에도 안 보임 (홈페이지와 같게)
let GR=null;
function grJoin(tk,hole){let o='';tk.forEach((x,i)=>{const at=x[0]==='~',w=at?x.slice(1):x,v=i===hole?'<i class="grh">?</i>':esc(w);o+=(at||!o?'':' ')+v});return o}
function grTxt(tk){return tk.map((x,i)=>x[0]==='~'?x.slice(1):(i?' ':'')+x).join('')}
function grHole(g,tk){return tk.findIndex(x=>x[0]==='~'&&g.T.includes(x.slice(1)))}
function grPair(g,t){const P={'이에요':'예요','예요':'이에요','이야':'야','야':'이야','은':'는','는':'은','이':'가','가':'이'};return P[t]||null}
function grReg(t){return t==='입니다'?L2('Resmi','격식체'):['이야','야'].includes(t)?L2('Samimi','반말'):L2('Kibar (günlük)','해요체')}
function grStars(n,tot){const r=n/tot;return r>=.9?3:r>=.7?2:r>=.5?1:0}
// ---- soru üreticileri ----
// premium yapılar: genel soru üretici (hız turu yok)
function grQP(g,type){const st=x=>x[0]==='~'?x.slice(1):x;
 if(type==='bl'){const pool=[];g.s.forEach(s=>s[0].forEach((x,h)=>{if(g.T.includes(st(x)))pool.push([s,h])}));
  if(pool.length){const[[tk,tr,ctx],h]=pool[Math.random()*pool.length|0],t=st(tk[h]);const o=shuffle([...new Set(g.T.filter(x=>x!==t))]).slice(0,2);return{type,tk,tr,ctx,h,ok:t,opts:shuffle([t,...o]),reg:''}}
  type='ox'}
 if(type==='ox'){const[bad,good,tr]=g.ox[Math.random()*g.ox.length|0],r=Math.random()<.5;return{type,txt:r?good:bad,good,tr,ok:r}}
 const cand=g.s.filter(s=>s[0].length<=6),[tk,tr,ctx]=(cand.length?cand:g.s)[Math.random()*(cand.length||g.s.length)|0];
 let dis=null;const hi=tk.findIndex(x=>g.T.includes(st(x)));if(hi>=0){const alt=g.T.filter(x=>x!==st(tk[hi]));if(alt.length)dis=(tk[hi][0]==='~'?'~':'')+alt[Math.random()*alt.length|0]}
 const tiles=shuffle(tk.map((x,i)=>({x,i})).concat(dis?[{x:dis,i:-1}]:[]));return{type:'bd',tk,tr,ctx,tiles,pick:[]}}
function grQ(g,type){if(g.prem)return grQP(g,type);
 if(type==='sp'){const[n,tr]=GR_N[Math.random()*GR_N.length|0];return{type,n,tr,ok:GR_J(n)?g.sp[0]:g.sp[1]}}
 if(type==='ox'&&g.ox&&Math.random()<.3){const[bad,good,tr]=g.ox[Math.random()*g.ox.length|0],r=Math.random()<.5;return{type,txt:r?good:bad,good,tr,ok:r}}
 const pool=g.s.filter(s=>{const h=grHole(g,s[0]);if(h<0)return false;const t=s[0][h].slice(1);if(type==='ox'&&!grPair(g,t))return false;if(type==='bd'&&s[0].length>6)return false;return true});
 const[tk,tr,ctx]=pool[Math.random()*pool.length|0],h=grHole(g,tk),t=tk[h].slice(1),prev=tk[h-1]||'';
 if(type==='bl'){const b=GR_J(prev);let o=[t];
  if(g.id==='g1'){const pol=b?'이에요':'예요',cas=b?'이야':'야';if(t==='입니다')o.push(pol,cas);else if(t===pol||t===grPair(g,pol))o.push(grPair(g,t),'입니다');else o.push(grPair(g,t),pol)}
  else{o.push(grPair(g,t),g.th[b?1:0]);if(ctx&&g.id==='g3')o.push(b?'은':'는')}
  o=[...new Set(o.filter(Boolean))];return{type,tk,tr,ctx,h,ok:t,opts:shuffle(o),reg:g.id==='g1'?grReg(t):''}}
 if(type==='ox'){const r=Math.random()<.5,tk2=tk.slice();if(!r)tk2[h]='~'+grPair(g,t);return{type,tk,txt:grTxt(tk2)+'.',good:grTxt(tk)+'.',tr,ctx,ok:r}}
 // bd: cümle kur
 const dis=grPair(g,t)||(GR_J(prev)?'이에요':'예요');const tiles=shuffle(tk.map((x,i)=>({x,i})).concat([{x:'~'+dis,i:-1}]));return{type,tk,tr,ctx,tiles,pick:[]}}
function grSet(g,mode){const n=mode==='mix'?10:8;let types=mode==='mix'?['bl','ox','bd','sp','bl','ox','bd','bl','ox','sp']:Array(n).fill(mode);if(!g.sp)types=types.map((x,i)=>x==='sp'?(i%2?'bd':'bl'):x);
 const qs=[];let last='';types.forEach(ty=>{let q,k=0;do{q=grQ(g,ty);k++}while(k<8&&JSON.stringify(q.tk||q.n||q.txt)===last);last=JSON.stringify(q.tk||q.n||q.txt);qs.push(q)});return mode==='mix'?qs:qs}
// ---- ekranlar ----
function grOpen(id){const g=GRAM.find(x=>x.id===id);if(!g)return;if(!GR_ACIK){show('home');setTab('gram');return}try{JR.gram(g)}catch(e){}GR={g};show('gram');grIntro()}
function grBox(){return $('grBody')}
function grIntro(){const g=GR.g,ko=S.lang==='ko',st=(S.gram&&S.gram[g.id])||{};GR.qs=null;
 $('grTitle').textContent=g.ko;$('grCount').textContent=st.b!=null?'⭐'.repeat(st.st||0)||'':'';$('grProg').style.width='0%';
 const md=(m,i,b,s)=>`<button class="grmode" type="button" data-gm="${m}"><span class="gi">${i}</span><b>${b}</b><small>${s}</small></button>`;
 grBox().innerHTML=`<div class="grcard"><div class="grhead"><span class="grno">${g.no}</span><div><b lang="ko">${esc(g.ko)}</b><small>${esc(ko?g.sub.ko:g.tr)}</small></div></div>
  <p class="grex">${ko?g.ex.ko:g.ex.tr}</p><div class="grrule">${g.rule.map(r=>`<div><span>${esc(r[0])}</span><b lang="ko">${esc(r[1])}</b></div>`).join('')}</div>
  <div class="greg">${g.eg.map(e=>`<div><button class="say sm" type="button" data-say="${esc(e[0])}" aria-label="${esc(t('listen'))}">${SPK}</button><span><b lang="ko">${esc(e[0])}</b><small>${esc(e[1])}</small></span></div>`).join('')}</div>
  ${g.tip?`<p class="grtip">${ko?g.tip.ko:g.tip.tr}</p>`:''}</div>
  <button class="primary grgo" type="button" data-gm="mix">🎲 ${L2('Karışık 10 soru','섞어서 10문제')}<small>${st.b!=null?L2('En iyi: ','최고: ')+st.b+'/10':L2('Yıldız topla','별을 모아 보세요')}</small></button>
  <div class="grmodes">${g.sp?md('sp','⚡',L2('Hızlı tur','스피드 게임'),L2('30 saniye, ek seç','30초 안에 조사 고르기')):''}${md('bl','🧩',L2('Boşluğu doldur','빈칸 채우기'),L2('Doğru eki bul','알맞은 말 찾기'))}${md('bd','🧱',L2('Cümle kur','문장 만들기'),L2('Blokları sırala','블록을 순서대로'))}${md('ox','⭕',L2('Doğru mu?','맞을까요?'),L2('Hatayı yakala','틀린 문장 찾기'))}</div>
  <p class="grcred">${L2('Hazırlayanlar: Jindam Wonju Kim ve Aslıhan Erdoğan','Jindam Wonju Kim · Aslıhan Erdoğan 함께 만들었어요')}</p>`;
 grBox().scrollTop=0}
function grStart(mode){const g=GR.g;GR.mode=mode;GR.i=0;GR.ok=0;GR.lock=false;GR.combo=0;
 if(mode==='sp'){GR.sp={t:30,sc:0,best:((S.gram||{})[g.id]||{}).sp||0};GR.q=grQ(g,'sp');grSpeed();clearInterval(GR.tm);GR.tm=setInterval(()=>{if(!GR||GR.mode!=='sp'){return}GR.sp.t-=.1;if(GR.sp.t<=0){GR.sp.t=0;grSpeedEnd()}else grSpBar()},100);return}
 GR.qs=grSet(g,mode);grAsk()}
function grSpBar(){const b=$('grProg');if(b)b.style.width=(GR.sp.t/30*100)+'%';const c=$('grCount');if(c)c.textContent=''+Math.ceil(GR.sp.t)}
function grSpeed(){const g=GR.g,q=GR.q;grSpBar();
 grBox().innerHTML=`<div class="grsp"><p class="ins">${L2('Hangi ek gelir?','어떤 조사가 올까요?')}</p><div class="grsc"><b>${GR.sp.sc}</b><small>${GR.combo>=3?'🔥 x'+GR.combo:''}</small></div>
  <div class="grword" lang="ko"><span>${esc(q.n)}</span><i>+ ?</i><small>${esc(q.tr)}</small></div>
  <div class="grspb">${g.sp.map((x,j)=>`<button type="button" class="grsb s${j}" data-sp="${esc(x)}" lang="ko">${esc(x)}</button>`).join('')}</div><p class="dqnote">${L2('İpucu: son hecenin altında ünsüz (받침) var mı?','힌트: 마지막 글자에 받침이 있나요?')}</p></div>`}
function grSpHit(x){if(!GR||GR.mode!=='sp'||GR.sp.t<=0)return;const q=GR.q,ok=x===q.ok;try{BGM.sfx(ok?'ok':'no')}catch(e){}
 if(ok){GR.sp.sc++;GR.combo++;if(GR.combo%5===0)GR.sp.t=Math.min(30,GR.sp.t+2)}else{GR.combo=0;GR.sp.t=Math.max(0,GR.sp.t-2)}
 const w=grBox().querySelector('.grword');if(w){w.classList.add(ok?'ok':'no')}
 let nq;do{nq=grQ(GR.g,'sp')}while(nq.n===q.n);GR.q=nq;setTimeout(()=>{if(GR&&GR.mode==='sp'&&GR.sp.t>0)grSpeed()},ok?160:420);if(!ok&&w)w.querySelector('i').textContent='+ '+q.ok}
function grSpeedEnd(){clearInterval(GR.tm);const g=GR.g,sc=GR.sp.sc;S.gram=S.gram||{};const st=S.gram[g.id]=S.gram[g.id]||{};const rec=sc>(st.sp||0);if(rec)st.sp=sc;if(sc)gain(Math.min(sc,20));save();
 grBox().innerHTML=`<div class="grend"><div class="big">${sc}</div><p>${L2('doğru cevap · 30 saniye','개 정답 · 30초')}</p>${rec&&sc?`<p class="grrec">🏆 ${L2('Yeni rekor!','신기록!')}</p>`:`<p class="dqnote">${L2('Rekor: ','최고 기록: ')}${st.sp||0}</p>`}
  <div class="kbtns"><button class="no" type="button" data-gx="back">${L2('Konuya dön','설명으로')}</button><button class="yes" type="button" data-gm="sp">${L2('Tekrar','다시')}</button></div></div>`;adAfter()}
function grAsk(){const q=GR.qs[GR.i],n=GR.qs.length;GR.lock=false;$('grProg').style.width=(GR.i/n*100)+'%';$('grCount').textContent=(GR.i+1)+' / '+n;
 const tr=`<p class="grtr">${esc(q.tr||'')}</p>`,ctx=q.ctx?`<p class="grctx" lang="ko">💬 ${esc(q.ctx)}</p>`:'';let h='';
 if(q.type==='sp')h=`<p class="ins">${L2('Hangi ek gelir?','어떤 조사가 올까요?')}</p><div class="grword" lang="ko"><span>${esc(q.n)}</span><i>+ ?</i><small>${esc(q.tr)}</small></div><div class="grans">${GR.g.sp.map(x=>`<button class="answer" data-a="${esc(x)}" lang="ko"><span>${esc(x)}</span></button>`).join('')}</div>`;
 else if(q.type==='bl')h=`<p class="ins">${L2('Boşluğa ne gelir?','빈칸에 알맞은 말은?')}${q.reg?` <span class="grreg">${esc(q.reg)}</span>`:''}</p>${ctx}<div class="grs" lang="ko">${grJoin(q.tk,q.h)}.</div>${tr}<div class="grans">${q.opts.map(x=>`<button class="answer" data-a="${esc(x)}" lang="ko"><span>${esc(x)}</span></button>`).join('')}</div>`;
 else if(q.type==='ox')h=`<p class="ins">${L2('Bu cümle doğru mu?','이 문장이 맞을까요?')}</p>${ctx}<div class="grs" lang="ko">${esc(q.txt)}</div>${tr}<div class="grox"><button class="answer gro" data-a="1"><span>⭕</span><b>${L2('Doğru','맞아요')}</b></button><button class="answer grx" data-a="0"><span>❌</span><b>${L2('Yanlış','틀려요')}</b></button></div>`;
 else h=`<p class="ins">${L2('Blokları sırayla dokun','블록을 순서대로 누르세요')}</p>${ctx}<p class="grtr big">${esc(q.tr)}</p><div class="grslot" lang="ko"></div><div class="grtiles" lang="ko">${q.tiles.map((x,k)=>`<button type="button" class="grtile${x.x[0]==='~'?' at':''}" data-k="${k}">${esc(x.x[0]==='~'?'-'+x.x.slice(1):x.x)}</button>`).join('')}</div><div class="kbtns"><button class="no" type="button" data-gx="clr">${L2('Temizle','지우기')}</button><button class="yes" type="button" data-gx="chk">${L2('Kontrol et','확인')}</button></div>`;
 grBox().innerHTML=`<div class="grq">${h}</div><div class="grxw"></div>`;grBox().scrollTop=0}
function grBdDraw(){const q=GR.qs[GR.i],tk=q.pick.map(k=>q.tiles[k].x);grBox().querySelector('.grslot').innerHTML=tk.length?tk.map((x,j)=>{const at=x[0]==='~';return `<button type="button" class="grpk${at?' at':''}" data-p="${j}">${esc(at?x.slice(1):x)}</button>`}).join(''):`<span class="grph">${L2('Buraya dokunarak kur…','여기에 문장이 만들어져요…')}</span>`;
 grBox().querySelectorAll('.grtile').forEach(b=>b.classList.toggle('used',q.pick.includes(+b.dataset.k)))}
function grDone(ok,why){const q=GR.qs[GR.i];GR.lock=true;if(ok)GR.ok++;try{BGM.sfx(ok?'ok':'no')}catch(e){}
 const good=q.type==='sp'?q.n+q.ok:q.type==='ox'?q.good:grTxt(q.tk)+'.';
 grBox().querySelector('.grxw').innerHTML=`<div class="dqx grfb ${ok?'ok':'no'}"><b>${ok?L2('Doğru! ✓','정답! ✓'):L2('Olsun, şimdi öğrendin ↻','괜찮아요, 이제 알았어요 ↻')}</b>${why?`<small>${why}</small>`:''}<div class="full"><span lang="ko">${esc(good)}</span><button class="say sm" type="button" data-say="${esc(good)}" aria-label="${esc(t('listen'))}">${SPK}</button></div></div><button class="primary grnext" type="button">${GR.i+1<GR.qs.length?L2('Devam','다음'):L2('Sonuç','결과 보기')}</button>`;
 setTimeout(()=>{const n=grBox().querySelector('.grnext');if(n)n.scrollIntoView({block:'nearest',behavior:'smooth'})},60)}
function grWhy(q){const g=GR.g;if(!q.tk&&q.type!=='sp')return q.type==='ox'?L2('저 → 제가, 나 → 내가, 누구 → 누가','저 → 제가, 나 → 내가, 누구 → 누가'):'';if(q.type==='ox'&&g.ox&&g.ox.some(o=>o[1]===q.good&&!q.ok))return L2('저 → 제가, 나 → 내가, 누구 → 누가','저 → 제가, 나 → 내가, 누구 → 누가');
 const w=q.type==='sp'?q.n:q.tk[(q.h!=null?q.h:grHole(g,q.tk))-1]||'';if(!w)return '';const b=GR_J(w);
 return `<span lang="ko">${esc(w.slice(-1))}</span> → ${b?L2('받침 var','받침 있음'):L2('받침 yok','받침 없음')}`}
function grAnswer(a){if(!GR||GR.lock)return;const q=GR.qs[GR.i];let ok;
 if(q.type==='ox')ok=(a==='1')===q.ok;else ok=a===q.ok;
 grBox().querySelectorAll('.answer').forEach(b=>{b.disabled=true;const v=b.dataset.a,c=q.type==='ox'?((v==='1')===q.ok):v===q.ok;b.classList.add(c?'ok':v===a?'no':'dim')});
 grDone(ok,grWhy(q))}
function grCheck(){const q=GR.qs[GR.i];if(GR.lock||!q.pick.length)return;const s=grTxt(q.pick.map(k=>q.tiles[k].x)),ok=s===grTxt(q.tk);
 grBox().querySelector('.grslot').classList.add(ok?'ok':'no');grBox().querySelectorAll('.grtiles button,.kbtns button').forEach(b=>b.disabled=true);grDone(ok,ok?'':grWhy(Object.assign({},q,{h:grHole(GR.g,q.tk)})))}
function grNext(){GR.i++;if(GR.i<GR.qs.length){grAsk();return}
 const g=GR.g,n=GR.qs.length,k=GR.ok,sr=grStars(k,n);S.gram=S.gram||{};const st=S.gram[g.id]=S.gram[g.id]||{};
 if(GR.mode==='mix'){if(st.b==null||k>st.b)st.b=k;if(sr>(st.st||0))st.st=sr}st.n=(st.n||0)+1;gain(k*2);save();$('grProg').style.width='100%';
 grBox().innerHTML=`<div class="grend"><div class="grstars">${[1,2,3].map(i=>`<span class="${i<=sr?'on':''}">★</span>`).join('')}</div><div class="big">${k} / ${n}</div><p>${sr===3?L2('Mükemmel! Deongi gurur duyuyor 🌱','완벽해요! 덩이가 뿌듯해해요 🌱'):sr?L2('Güzel gidiyorsun!','잘하고 있어요!'):L2('Bir tur daha deneyelim!','한 번 더 해 봐요!')}</p><p class="dqnote">+${k*2} ${L2('besin','영양분')}</p>
  <div class="kbtns"><button class="no" type="button" data-gx="back">${L2('Konuya dön','설명으로')}</button><button class="yes" type="button" data-gm="${GR.mode}">${L2('Tekrar','다시')}</button></div>
  ${GRAM[GRAM.indexOf(g)+1]?`<button class="secondary grnx" type="button" data-go="${GRAM[GRAM.indexOf(g)+1].id}">${L2('Sonraki konu','다음 문법')}: <span lang="ko">${esc(GRAM[GRAM.indexOf(g)+1].ko)}</span> ›</button>`:`<p class="dqnote">${L2('Ücretsiz deneme bitti. Tam paket (234 yapı) yakında!','무료 체험 끝! 전체 팩(문법 234개)은 곧 공개돼요!')}</p>`}</div>`;adAfter()}
function grQuit(){if(GRK){GRK=null;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}show('home');renderHome();return}if(GR){clearInterval(GR.tm);if(GR.qs||GR.mode==='sp'){GR.qs=null;GR.mode=null;grIntro();return}}GR=null;show('home');renderHome();setTab('gram')}
$('grBody').addEventListener('click',e=>{const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 const m=e.target.closest('[data-gm]');if(m){grStart(m.dataset.gm);return}
 const go=e.target.closest('[data-go]');if(go){grOpen(go.dataset.go);return}
 const x=e.target.closest('[data-gx]');if(x){const v=x.dataset.gx;if(v==='back'){GR.qs=null;GR.mode=null;grIntro()}else if(v==='clr'){if(!GR.lock){GR.qs[GR.i].pick=[];grBdDraw()}}else if(v==='chk')grCheck();return}
 const s=e.target.closest('[data-sp]');if(s){grSpHit(s.dataset.sp);return}
 const a=e.target.closest('.answer[data-a]');if(a){grAnswer(a.dataset.a);return}
 const tl=e.target.closest('.grtile');if(tl&&!GR.lock){const q=GR.qs[GR.i],k=+tl.dataset.k;if(!q.pick.includes(k)){q.pick.push(k);grBdDraw()}return}
 const pk=e.target.closest('.grpk');if(pk&&!GR.lock){GR.qs[GR.i].pick.splice(+pk.dataset.p,1);grBdDraw();return}
 if(e.target.closest('.grnext')){grNext();return}});
$('grQuit').onclick=grQuit;
const GR_OPEN={A:true};
function grBagla(el){el.innerHTML=grTab();el.querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>grOpen(b.dataset.gr));el.querySelectorAll('.grgrp>.grsec').forEach(b=>b.onclick=()=>{const d=b.parentNode,o=!d.classList.contains('open');d.classList.toggle('open',o);b.setAttribute('aria-expanded',o);GR_OPEN[d.dataset.grg]=o})}
function grTab(){const ko=S.lang==='ko',st=S.gram||{};
 const card=g=>{const s=st[g.id]||{};return `<button class="mitem grit" type="button" data-gr="${g.id}"><span class="mi">${g.ic}</span><span><b lang="ko">${esc(g.ko)}</b><small>${esc(ko?g.sub.ko:g.tr)}</small></span><span class="tag">${s.st?'⭐'.repeat(s.st):g.prem?'⭐ Premium':'🆓 '+L2('Ücretsiz','무료')}</span></button>`};
 return `<p class="ysub" style="margin:0 2px 6px">${L2('Kısa açıklama, sonra oyun: hızlı tur, boşluk doldurma, cümle kurma, doğru mu?','짧은 설명 뒤에 게임으로: 스피드, 빈칸, 문장 만들기, OX')}</p>
  ${[['A1–A2',/^A/],['B1–B2',/^B/],['C1–C2',/^C/]].map(([nm,rx])=>{const L=GR_LV.filter(l=>rx.test(l[0])),tot=L.reduce((a,l)=>a+l[1],0),free=nm[0]==='A';
   return `<div class="grgrp${GR_OPEN[nm[0]]?' open':''}" data-grg="${nm[0]}"><button type="button" class="msec grsec" aria-expanded="${!!GR_OPEN[nm[0]]}"><b>${nm}</b> · ${tot} ${L2('yapı','개')}<i class="grcv"></i></button><div class="grgbody">${free?`<p class="grfree">${window.PREM?'⭐ '+L2('Premium açık · '+GRAM.length+' yapı','프리미엄 · 문법 '+GRAM.length+'개'):'🆓 '+L2('Ücretsiz deneme · ilk 3 yapı','무료 체험 · 처음 3개')}</p><div class="mlist">${GRAM.map(card).join('')}</div>`:''}<div class="mlist">${L.map(l=>{const n=GR_LV.indexOf(l)?l[1]:l[1]-GRAM.length;return `<div class="mitem lock"><span class="mi grlv">${l[0]}</span><span><b>${l[0]} · ${n} ${L2('yapı','개')}</b><small lang="ko">${esc(l[2])}</small></span><span class="tag">🔒</span></div>`}).join('')}</div></div></div>`}).join('')}
  <p class="grsoon">${window.PREM?'⭐ '+L2('A1 dil bilgisi açık · kalan yapılar yakında','A1 문법 열림 · 나머지는 곧 공개'):'🎁 '+L2('Deneme kodun var mı? Tam paketi aç','무료 체험 코드가 있나요? 전체 팩 열기')}</p>
  <p class="grcred">${L2('Jindam Wonju Kim ve Aslıhan Erdoğan','Jindam Wonju Kim · Aslıhan Erdoğan')}</p>`}
// ---------- 🐱 지붕 고양이 (Çatı Kedisi): 이스탄불 지붕 횡스크롤 러너 + 단어 고르기 ----------
const CR={on:false};
function crTier(id){const L=lvById(id);return(L?L.words:[]).filter(w=>!w.parent&&w.ko.length<=6&&w.tr&&w.tr.length<=40)}
function crWords(){CR.tiers=[crTier('A1-A2'),crTier('B1-B2'),crTier('C1-C2')].filter(t=>t.length>=8);if(!CR.tiers.length)CR.tiers=[ALL.filter(w=>w.ko.length<=6)];return CR.tiers[0]}
function crPool(){const T=CR.tiers||[CR.ws],k=CR.t<25?0:CR.t<50?1:2;return T[Math.min(k,T.length-1)]}
// kısa anlam: parantezli notları at ("(olumsuzla) hiç" → "hiç"), ilk anlamı al; boş kalırsa tamamını göster
const crShort=t=>{const all=String(t||'').trim(),noP=all.replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();let f=(noP.split(/[,;]/)[0]||'').trim();if(!f)f=all.split(/[,;]/)[0].trim()||all;return f.length>22?f.slice(0,21)+'…':f};
// 전체 화면 API는 쓰지 않아요: 안드로이드 Chrome이 '전체 화면 종료' 검은 안내를 계속 띄워서 게임을 가려요. 가로 고정만 시도(안 되면 회전 안내로)
function crLand(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
// 세로 화면이면 게임 화면을 CSS로 90° 돌려 가로로 보여 줘요 (자동 회전이 꺼진 휴대폰도 바로 게임 가능)
function crRot90(){const el=$('catrun');if(!el)return;const p=CR.on&&innerHeight>innerWidth&&!CR.shP;el.classList.toggle('r90',p);el.classList.toggle('r90b',p&&innerWidth>600);if(p){el.style.width=innerHeight+'px';el.style.height=innerWidth+'px'}else{el.style.width='';el.style.height=''}}
function crPortrait(){return false}
function crOrient(){const r=$('crRot');if(!r||!CR.on)return;const p=crPortrait();r.hidden=!(p&&(CR.run||CR.rotP)&&!CR.over);if(p&&CR.run&&!CR.over){CR.run=false;CR.rotP=true;crMus(false)}else if(!p&&CR.rotP&&!CR.resuming){CR.resuming=true;const fresh=CR.t<1.5;
  // dikey başlatıldıysa: yan çevrilince dünyayı yatay ekrana göre sıfırdan kur (dar çatıdan düşmesin)
  setTimeout(()=>{CR.resuming=false;if(!CR.on||crPortrait()){return}CR.rotP=false;crSize();if(fresh)crReset();CR.run=true;CR.cd=3;CR.last=performance.now();crMus(true)},180)}}
setTimeout(()=>window.requestIdleCallback?requestIdleCallback(crImg,{timeout:1500}):crImg(),1200);
function crOpen(){gcOy('cat');crLand();show('catrun');CR.on=true;crRot90();CR.ws=crWords();crSize();crReset();crOverlay('start');crLoop0();setTimeout(crOrient,50)}
function crSize(){const cv=$('crCv'),r={width:cv.parentNode.clientWidth,height:cv.parentNode.clientHeight},d=Math.min(2,devicePixelRatio||1);if(r.width<50||r.height<50)return;const oW=CR.W,oH=CR.H,oS=CR.sc;CR.W=r.width;CR.H=r.height;if(oW===CR.W&&oH===CR.H&&CR.g2)return;cv.width=CR.W*d;cv.height=CR.H*d;cv.style.width='100%';cv.style.height='100%';CR.g2=cv.getContext('2d');CR.g2.setTransform(d,0,0,d,0,0);CR.far=null;CR.bgSky=null;CR.sc=Math.min(1.4,Math.max(.5,CR.H/620));
 // boyut değişince (döndürme, tam ekran) dünyayı yeni yüksekliğe uydur
 if(oH&&CR.roofs&&CR.roofs.length&&oH!==CR.H){const k=CR.H/oH,ks=CR.sc/(oS||CR.sc);CR.roofs.forEach(q=>{q.y*=k});const c=CR.cat;if(c){c.y*=k;c.vy*=k;c.x=CR.W*.28}CR.g=1900*CR.sc;CR.jv=Math.sqrt(2*CR.g*CR.H*.25);CR.cam*=1;CR.pfx=[]}}
function crReset(){const s=CR.sc,H=CR.H;Object.assign(CR,{t:0,cam:0,v:240*Math.min(s,CR.W/520),run:false,over:false,fish:0,ok:0,roofs:[],zoneIn:3,ts:1,next:null,shake:0,zoom:1,cd:0,dCheer:0,dSad:0,dash:0,dashUp:false,hit:0,pat:[],pfx:[],buf:0,coy:0,crow:0,quiz:null,
 cat:{land:null,skip:null,lr:null,sqv:0,tilt:0,af:0,flip:0,x:CR.W*.28,y:H*.66,vy:0,gr:true,ph:0,roof:null,sq:0,teeter:0,dead:false,rot:0,boost:0}});
 CR.g=1900*s;CR.jv=Math.sqrt(2*CR.g*H*.25);
 CR.roofs.push(crRoof(-40,CR.W*.9,H*.66));while(crLast().x+crLast().w<CR.W*2)crGen();$('crQ').hidden=true;$('crP').hidden=true;CR.quiz=null;crHud()}
function crLast(){return CR.roofs[CR.roofs.length-1]}
function crRoof(x,w,y,o={}){const pal=['#ffd98a','#f2a27a','#8fb8ea','#f29aa6','#b9a0e6','#a9d69a','#ffe6bc'],wood=['#d0503f','#eda544','#3f9a90','#a8603a','#dc7a4c','#5a80c8'],q=Math.random(),kind=o.st?'tile':q<.38?'tile':q<.58?'wood':q<.8?'flat':'terrace';return Object.assign({x,w,y,kind,col:kind==='wood'?wood[Math.random()*wood.length|0]:pal[Math.random()*pal.length|0],win:Math.random(),ch:Math.random()<.4?Math.random():-1,dome:kind==='tile'&&Math.random()<.22},o)}
function crGen(){const s=CR.sc,H=CR.H,last=crLast(),air=2*CR.jv/CR.g,maxGap=Math.min(CR.v*air*.82,340*s),gapMin=Math.min(maxGap*.85,(90+CR.t*1.7)*s),gap=gapMin+Math.random()*Math.max(0,maxGap-gapMin);
 const y=Math.min(H*.8,Math.max(H*.46,last.y+(Math.random()-.5)*H*.22));
 const big=last.st?CR.v*(2*1.3*CR.jv/CR.g)*1.45+60*s:gap;const sx2=last.x+last.w+big;
 CR.zoneIn--;
 if(!last.st&&CR.zoneIn<=0&&CR.ws.length>=4&&!CR.pat.length){CR.zoneIn=4+(Math.random()*3|0);CR.roofs.push(crRoof(sx2,Math.max(260*s,CR.v*1.3),Math.min(H*.74,Math.max(H*.56,y)),{st:{done:false,li:Math.random()*4|0},ch:-1,dome:false}));return}
 if(last.st){CR.roofs.push(crRoof(sx2,(190+Math.random()*200)*s,Math.max(H*.5,Math.min(H*.78,last.y+(Math.random()-.5)*H*.1))));return}
 // desenler: merdiven, seke seke kısa çatılar, uzun çatı, iniş
 if(!CR.pat.length&&CR.t>4&&Math.random()<.55){const P=Math.random(),up=last.y>H*.62;
  if(P<.28){const d=(up?-1:1)*H*.075;for(let i=0;i<3;i++)CR.pat.push({w:(150+Math.random()*50)*s,dy:d,gm:up?.75:.95})}
  else if(P<.55){for(let i=0;i<3;i++)CR.pat.push({w:(105+Math.random()*35)*s,dy:(Math.random()-.5)*H*.05,gm:.62})}
  else if(P<.78)CR.pat.push({w:(400+Math.random()*120)*s,dy:(Math.random()-.5)*H*.08,gm:1})
  else CR.pat.push({w:(220+Math.random()*80)*s,dy:Math.min(H*.16,H*.8-last.y),gm:1.12})}
 if(CR.pat.length){const p=CR.pat.shift(),ny=Math.min(H*.8,Math.max(H*.46,last.y+p.dy)),g2=Math.max(60*s,Math.min(maxGap*(ny<last.y?.85:1.1),gap*p.gm));CR.roofs.push(crRoof(last.x+last.w+g2,Math.max(p.w,CR.v*.6,crMinW(g2)),ny));return}
 CR.roofs.push(crRoof(sx2,Math.max((170+Math.random()*230)*s,crMinW(gap)),y))}
// 점프는 항상 끝까지(짧게 눌러도 같은 높이)라서: 가장자리에서 뛰어도 다음 지붕을 넘어가 버리지 않게 지붕을 충분히 넓게 (속도가 빨라지는 것까지 15% 여유)
function crMinW(gap){const air=2*CR.jv/CR.g;return CR.v*1.15*air*1.05-gap+40*CR.sc}
function crJump(){if(!CR.run||CR.over||CR.quiz&&!CR.quiz.done)return;CR.buf=.13}
// 손을 빨리 떼도 점프 높이를 줄이지 않아요: 휴대폰에서 짧게 톡 누르면 낮은 점프가 돼 건물 사이에 떨어지던 문제
function crRelease(){}
function crEnd(){if(CR.endDone)return;CR.endDone=true;gcOy('cat',1);crMus(false);CR.run=false;CR.over=true;$('crQ').hidden=true;const m=Math.floor(CR.cam/(40*CR.sc));
 S.cat=S.cat||{};const rec=m>(S.cat.best||0);if(rec)S.cat.best=m;S.cat.n=(S.cat.n||0)+1;save();
 crOverlay('end',{m,rec})}
function crFree(){if((window.SITE_CONFIG||{}).catDaily===false)return true;const c=S.cat||{};return c.day!==dayNo()}
function crCanAd(){try{return!!(window.Ads&&Ads.canReward())}catch(e){return false}}
function crUse(){S.cat=S.cat||{};S.cat.day=dayNo();save()}
function crPlayBtn(ko,again){return crFree()?`<button class="primary" type="button" id="crGo">${again?(ko?'다시 ↻':'Tekrar ↻'):((window.SITE_CONFIG||{}).catDaily===false?(ko?'시작 ▶':'Başla ▶'):(ko?'시작 ▶ <small>(오늘 무료 1판)</small>':'Başla ▶ <small>(bugün 1 ücretsiz tur)</small>'))}</button>`:crCanAd()?`<button class="primary" type="button" id="crAd">${ko?'광고 보고 한 판 더':'Reklam izle, bir tur daha'}</button>`:`<button class="secondary" type="button" disabled>${ko?'오늘 무료 판을 다 했어요 · 내일 또 만나요!':'Bugünkü ücretsiz turu oynadın · yarın yine gel!'}</button>`}
function crOverlay(k,o){const ko=S.lang==='ko',ov=$('crOv');ov.hidden=false;CR.ovLast=[k,o];if(k==='end'&&o&&o.m)try{JR.max('cat',Math.round(o.m))}catch(e){}{const v=k==='end'?1:0;if(CR.shP!==v){CR.shP=v;crRot90()}}
 if(k==='start')ov.innerHTML=`<div class="crcard"><div class="crcat" style="display:flex;justify-content:center;align-items:flex-end;gap:.2em"><svg viewBox="0 0 40 40" width="1.1em" height="1.1em" style="vertical-align:-.12em"><path d="M26 4A17 17 0 1 0 36 28A14 14 0 1 1 26 4Z" fill="#f6d66b" stroke="#c9a23a" stroke-width="1.5"/><circle cx="16" cy="22" r="2.2" fill="#e8c24f"/><circle cx="22" cy="31" r="1.5" fill="#e8c24f"/></svg><svg viewBox="0 0 44 40" width="1.25em" height="1.15em" style="vertical-align:-.12em"><path d="M6 6L15 13H29L38 6L37 20C40 34 30 38 22 38S4 34 7 20Z" fill="#f0a04b" stroke="#a5602a" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 9L14 13M35 9L30 13" stroke="#f7c9a0" stroke-width="2.4" stroke-linecap="round"/><path d="M19 14L20 19M25 14L24 19M22 14V18" stroke="#c96f2c" stroke-width="1.6" stroke-linecap="round"/><path d="M15 29Q22 35 29 29Q22 31 15 29Z" fill="#fff3e3"/><ellipse cx="16" cy="24" rx="2" ry="2.6" fill="#2b1d12"/><ellipse cx="28" cy="24" rx="2" ry="2.6" fill="#2b1d12"/><path d="M20.5 28.5H23.5L22 30Z" fill="#d9707a"/><path d="M5 27L12 28M5 31L12 30M39 27L32 28M39 31L32 30" stroke="#7a4a2a" stroke-width=".9" stroke-linecap="round"/></svg><span style="display:inline-block;width:1.05em;height:1.15em">${typeof art==='function'?art(1,'').replace(/viewBox="[^"]*"/,'viewBox="58 122 66 76" width="100%" height="100%"'):''}</span></div><h3>${ko?'지붕 고양이 타르친':'Çatı Kedisi Tarçın'}</h3><p>${ko?'노을 진 이스탄불, 고양이 <b>타르친</b>과 <b>덩이</b>의 지붕 위 달빛 산책! 빨랫줄마다 덩이가 기다려요.':'İstanbul\'da akşam: kedi <b>Tarçın</b> ile <b>Deongi</b> çatılarda ay ışığı yürüyüşünde! Deongi her çamaşır ipinde bekliyor.'}</p><p>${ko?'터치하면 점프. 덩이 지붕에서 점프하면 문제가 나와요. 맞히면 덩이가 <b>휙 밀어 줘서</b> 아슬아슬 착지, 틀리면 추락!':'Dokun: zıpla. Deongi\'nin çatısında zıplayınca soru gelir. Bilirsen Deongi seni <b>havada iter</b>, son anda konarsın; bilemezsen düşersin!'}</p>
  ${S.cat&&S.cat.best?`<p class="crbest">${ko?'최고 기록':'Rekor'}: ${S.cat.best} m</p>`:''}${crPlayBtn(ko)}</div>`;
 else ov.innerHTML=`<div class="crcard"><div class="crdg">${typeof art==='function'?art(1,''):''}</div><h3>${o.rec&&o.m?(ko?'신기록!':'Yeni rekor!'):(ko?'끝!':'Oyun bitti!')}</h3><div class="crbig">${o.m} m</div><p>${CR.fish?(ko?`단어 <b>${CR.fish}개</b>를 맞혔어요! 덩이: "오늘 산책 최고였어!"`:`<b>${CR.fish} kelime</b> bildin! Deongi: "Harika bir gece yürüyüşüydü!"`):(ko?'이번엔 단어를 못 맞혔어요. 다시 해 봐요!':'Bu sefer kelime bilemedin. Tekrar dene!')}</p><p class="crbest">${ko?'최고 기록':'Rekor'}: ${S.cat.best||0} m</p>
  ${crPlayBtn(ko,true)}<button class="secondary" type="button" id="crShare">${CRT.share[ko?1:0]}</button><button class="secondary" type="button" id="crHome">${ko?'나가기':'Çık'}</button></div>`;
 const go=()=>{if(CR.shP){CR.shP=0;crRot90();crSize()}crLand();ov.hidden=true;CR.endDone=false;crReset();CR.run=true;CR.cd=3;CR.last=performance.now();crMus(true);crOrient()};
 const sb=$('crShare');if(sb)sb.onclick=e=>{e.stopPropagation();crShareView(o)};
 const gb=$('crGo');if(gb)gb.onclick=e=>{e.stopPropagation();crUse();go()};
 const ab=$('crAd');if(ab)ab.onclick=e=>{e.stopPropagation();ab.disabled=true;Ads.reward('cat_again').then(ok=>{if(ok)go();else ab.disabled=false}).catch(()=>{ab.disabled=false})};
 const h=$('crHome');if(h)h.onclick=e=>{e.stopPropagation();crQuit()}}
const CRT={hd:['Arkadaşına meydan oku!','친구에게 도전장!'],hs:['Skor kartın hazır. Gönder, bakalım seni geçebilecek mi?','점수 카드가 준비됐어요. 친구에게 보내고 누가 더 멀리 가나 겨뤄 봐요!'],share:['Arkadaşınla paylaş','친구에게 공유'],title:['Çatı Kedisi Tarçın','지붕 고양이 타르친'],words:['{n} kelime bildim','단어 {n}개 정답'],beat:['Beni geçebilir misin?','나를 이길 수 있어?'],sub:['Deongi · Korece Öğren & TOPIK','덩이 · 한국어 공부 & TOPIK'],qrWeb:['QR\'ı tara, oyun hemen açılsın','QR을 찍으면 게임이 바로 시작돼요'],qrStore:['QR\'ı tara, Google Play\'den indir','QR을 찍고 Google Play에서 받아요'],go:['Paylaş','공유하기'],save:['Resmi kaydet','이미지 저장'],back:['Geri','뒤로'],txt:['Deongi\'nin Çatı Kedisi oyununda {m} m koştum! Beni geçebilir misin?','덩이 지붕 고양이 게임에서 {m} m 달렸어! 나를 이길 수 있어?'],copied:['Bağlantı kopyalandı, arkadaşına gönder!','링크를 복사했어요. 친구에게 보내세요!'],saved:['Resim kaydedildi.','이미지를 저장했어요.'],fail:['Resim oluşturulamadı.','이미지를 만들지 못했어요.']};
const crT=(k,o)=>{let v=CRT[k][S.lang==='ko'?1:0];for(const q in o||{})v=v.split('{'+q+'}').join(o[q]);return v};
// 공유 링크: Play 공개 출시(playLive) + storeUrl 이 있으면 스토어, 아니면 웹에서 게임 바로 시작(#cat)
function crLink(){const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3Dcat_share':CARD_URL+'#cat'}
async function crCard(m,n){const W=1080,H=1350,SH=1000,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F='Nunito,"Noto Sans KR","Apple SD Gothic Neo",sans-serif',s=SH/400;
 const keep=CR.bgSky;CR.bgSky=null;crSky(g,W,SH);CR.bgSky=keep;
 try{crLayer(g,crFar(SH,s),260*s,W,0);crLayer(g,crMid(SH,s),120*s,W,0)}catch(e){}
 const ry=Math.round(SH*.78);try{const r=crRoof(-40,W+80,ry,{kind:'flat',col:'#e9d6b0',win:.5,ch:-1,dome:false});crBuilding(g,r,r.x,SH+400,s)}catch(e){g.fillStyle='#e9d6b0';g.fillRect(0,ry,W,SH-ry)}
 try{crCat(g,W*.34,ry,s*1.25,{af:0,ph:.9,vy:0,tilt:0,sq:0})}catch(e){}
 try{const d0=CR.dCheer;CR.dCheer=0;crDeongiAt(g,W*.66,ry,s*1.25,'',false);CR.dCheer=d0}catch(e){}
 g.textAlign='center';g.textBaseline='alphabetic';g.shadowColor='rgba(10,10,40,.55)';g.shadowBlur=18;
 g.fillStyle='#fff';g.font=`800 46px ${F}`;g.fillText(crT('title'),W/2,110,W-120);
 g.fillStyle='#fff6d6';g.font=`900 170px ${F}`;g.fillText(m+' m',W/2,290,W-120);
 if(n>0){g.fillStyle='#ffd98a';g.font=`800 48px ${F}`;g.fillText(crT('words',{n:n}),W/2,365,W-120)}g.shadowBlur=0;
 // alt yaprak
 const py=SH-30;g.save();g.shadowColor='rgba(20,20,60,.35)';g.shadowBlur=30;g.fillStyle='#fffaf0';rrect(g,0,py,W,H-py+40,40);g.fill();g.restore();
 g.fillStyle='#e2b75a';g.fillRect(60,py+18,W-120,4);
 let qs=0,qx=W-60;try{const Q=qrMatrix(crLink());if(Q){const N=Q.length,u=Math.floor(270/(N+2));qs=u*(N+2);qx=W-70-qs;const qy=Math.round(py+(H-py-qs)/2+8);
  g.fillStyle='#fff';g.strokeStyle='#0b4da2';g.lineWidth=4;rrect(g,qx-6,qy-6,qs+12,qs+12,14);g.fill();g.stroke();g.fillStyle='#1f2d4a';for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(Q[r][k])g.fillRect(qx+u*(k+1),qy+u*(r+1),u,u)}}catch(e){}
 const lx=70,mw=qx-lx-40,cy=py+(H-py)/2+8;g.textAlign='left';
 g.fillStyle='#b33a2e';g.font=`900 60px ${F}`;g.fillText(crT('beat'),lx,cy-40,mw);
 g.fillStyle='#0b4da2';g.font=`800 34px ${F}`;g.fillText(crT('sub'),lx,cy+16,mw);
 const C=window.SITE_CONFIG||{};g.fillStyle='#a4460f';g.font=`800 30px ${F}`;g.fillText(crT(C.playLive&&C.storeUrl?'qrStore':'qrWeb'),lx,cy+66,mw);
 return await new Promise(r=>c.toBlob(r,'image/png'))}
async function crShareView(o){const ov=$('crOv');if(!ov)return;CR.ovLast=['share',o];CR.shP=1;crRot90();
 ov.innerHTML=`<div class="crcard crsh"><div class="crshi"><img id="crShImg" alt=""></div><div class="crshr"><b class="crsht">${crT('hd')}</b><p class="crshs">${crT('hs')}</p><div class="crshb"><button class="primary" type="button" id="crShGo" disabled>${crT('go')}</button><button class="crshx" type="button" id="crShBack">← ${crT('back')}</button></div><p class="crshm" id="crShMsg"></p></div></div>`;
 $('crShBack').onclick=e=>{e.stopPropagation();crOverlay('end',o)};
 let blob=null;try{blob=await crCard(o.m,CR.fish||0)}catch(e){}
 const msg=$('crShMsg');if(!msg)return;if(!blob){msg.textContent=crT('fail');return}
 const url=URL.createObjectURL(blob),im=$('crShImg');if(im)im.src=url;const f=new File([blob],'deongi-cat.png',{type:'image/png'}),can=!!(navigator.canShare&&navigator.canShare({files:[f]})),link=crLink(),text=crT('txt',{m:o.m});
 const go=$('crShGo');go.disabled=false;go.innerHTML=(can?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>')+'<span>'+(can?crT('go'):crT('save'))+'</span>';
 go.onclick=async e=>{e.stopPropagation();try{navigator.clipboard&&navigator.clipboard.writeText(text+'\n'+link).then(()=>{msg.textContent=crT('copied')}).catch(()=>{})}catch(er){}
  if(can){try{await navigator.share({files:[f],text:text+'\n'+link});return}catch(er){if(er&&er.name==='AbortError')return}}
  if(navigator.share){try{await navigator.share({text,url:link});return}catch(er){if(er&&er.name==='AbortError')return}}
  const a=document.createElement('a');a.href=url;a.download='deongi-cat.png';document.body.appendChild(a);a.click();a.remove();msg.textContent=crT('saved')}}
// 숫자 단어 표시: 이(2)·일(1)·사(4)처럼 다른 뜻과 헷갈리는 숫자 단어 뒤에 (숫자) 를 붙여요
const NUM_KO=new Set('영 일 이 삼 사 오 육 칠 팔 구 십 백 천 만 억 백만 천만 하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열 스물 서른 마흔 쉰 예순 일흔 여든 아흔'.split(' '));
const NUM_RX=/^(sıfır|bir|iki|üç|dört|dörd|beş|altı|yedi|yeddi|sekiz|səkkiz|dokuz|doqquz|on|yirmi|iyirmi|otuz|kırk|qırx|elli|əlli|altmış|yetmiş|seksen|səksən|doksan|doxsan|yüz|bin|min|milyon|milyar)(?=$|[\s(,;])/i;
const isNumW=w=>!!w&&NUM_KO.has(String(w.ko||'').trim())&&NUM_RX.test(String(w.tr||'').trim());
const numTag=w=>isNumW(w)?` <small class="qnum">(${S.lang==='ko'?'숫자':'sayı'})</small>`:'';
// 지붕 고양이 음악도 미리 받아 둠
function crMusYuk(){if(CR.mYuk||CR.mus)return;CR.mYuk=1;fetch('music/catrun.mp3?v=2').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(!CR.mus)CR.mUrl=URL.createObjectURL(b)}).catch(()=>{CR.mYuk=0})}
function crMus(on){try{if(on){if(!S.music)return;if(!CR.mus){CR.mus=new Audio(CR.mUrl||'music/catrun.mp3?v=2');CR.mus.loop=true}CR.mus.volume=Math.min(1,(S.vol/100)*.55);const p=CR.mus.play();if(p&&p.catch)p.catch(()=>{})}else if(CR.mus)CR.mus.pause()}catch(e){}}
// iOS (özellikle ana ekrana eklenmiş uygulama): yatay→dikey dönünce dokunma noktaları kayıyor; görünümü sıfırla
function crFixView(){const f=()=>{try{window.scrollTo(0,1);window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;
  // oyun içindeyken: sabit katmanı yeniden çizdir, açık kart varsa yeniden kur (iOS dokunma kayması)
  if(CR.on&&!$('catrun').hidden){const cr=$('catrun');cr.style.transform=cr.classList.contains('r90')?'rotate(90deg) translateZ(0)':'translateZ(0)';void cr.offsetHeight;cr.style.transform='';return}const ap=document.querySelector('.app');if(ap){ap.style.transform='translateZ(0)';void ap.offsetHeight;ap.style.transform=''}}catch(e){}};[0,80,250,600,1200].forEach(d=>setTimeout(f,d))}
function crRelayout(){try{const ap=$('app'),p=ap&&ap.parentNode;if(!p)return;const n=ap.nextSibling;p.removeChild(ap);void document.body.offsetHeight;p.insertBefore(ap,n);window.scrollTo(0,0)}catch(e){}}
function crQuit(){if(CR.quitting)return;CR.quitting=true;crMus(false);CR.run=false;
 const done=()=>{CR.on=false;CR.quitting=false;CR.shP=0;$('crRot').hidden=true;crRot90();try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock()}catch(e){}try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}$('crOv').hidden=true;show('home');renderHome();CR.qt=Date.now();crRelayout();crFixView()};
 try{hmPortal(innerWidth/2,innerHeight/2,'',done,'cat',true)}catch(e){done()}}
function crLoop0(){CR.last=performance.now();const f=now=>{if(!CR.on)return;{const wr=$('crCv').parentNode,cw=wr.clientWidth,ch=wr.clientHeight;if(cw>50&&ch>50&&(Math.abs(cw-CR.W)>1||Math.abs(ch-CR.H)>1)){crSize();if(!CR.run&&!CR.rotP&&!CR.over&&!$('crOv').hidden)crReset();crOrient()}}const dt=Math.min(.033,(now-CR.last)/1000);CR.last=now;if(CR.cd>0){CR.cd-=dt;if(CR.cd<=0)CR.cd=0}
  const ts=CR.quiz&&!CR.quiz.done?.24:1;if(CR.flash>0)CR.flash-=dt;CR.ts+=(ts-CR.ts)*Math.min(1,dt*6);if(CR.run&&!CR.over&&CR.cd<=0)crStep(dt*CR.ts);crDraw();requestAnimationFrame(f)};requestAnimationFrame(f)}
// ---- çizim ----
// 그림: jump/cr-*.webp (tools/oyun_art.js). 불러오기 전에는 비슷한 색의 하늘만 보임
function crImg(){if(CR.im)return;CR.im={};['gok','uzak','orta'].forEach(n=>{const m=new Image();m.onload=async()=>{try{await m.decode()}catch(e){}CR.im[n]=m;CR.bgSky=CR.far=null;if(CR.on&&!CR.run)requestAnimationFrame(()=>{try{crDraw()}catch(e){}})};m.onerror=()=>{setTimeout(()=>{if(!CR.im[n])m.src='jump/cr-'+n+'.webp?v=12&r=1'},1500)};m.src='jump/cr-'+n+'.webp?v=12'})}
function crSky(g,W,H){if(!CR.bgSky||CR.bgSky.w!==W||CR.bgSky.h!==H){crImg();const d=Math.min(2,devicePixelRatio||1),c=document.createElement('canvas');c.width=W*d;c.height=H*d;const x=c.getContext('2d');x.scale(d,d);
  const gr=x.createLinearGradient(0,0,0,H);[[0,'#0f1238'],[.22,'#262a72'],[.42,'#5a479a'],[.55,'#b46a92'],[.64,'#f0a07c'],[.72,'#ffd39c'],[1,'#ffd39c']].forEach(q=>gr.addColorStop(q[0],q[1]));x.fillStyle=gr;x.fillRect(0,0,W,H);
  const m=CR.im.gok;if(m){const k=Math.max(W/m.width,H/m.height),w=m.width*k,h=m.height*k;x.imageSmoothingQuality='high';x.drawImage(m,W-w+(w-W)*.12,0,w,h)}c.w=W;c.h=H;CR.bgSky=c}
 g.drawImage(CR.bgSky,0,0,W,H)}
// 먼 이스탄불과 가운데 집들: 화면 크기에 맞춰 한 번 그려 두고 천천히 흘려보냄 (가로로 이어짐)
function crTile(n,TW,H,s,y0,alt){const d=Math.min(2,devicePixelRatio||1),w=Math.round(TW*s),c=document.createElement('canvas');c.width=Math.round(w*d);c.height=Math.round(H*d);c.tw=w;c.th=H;const m=CR.im&&CR.im[n];if(!m)return c;const x=c.getContext('2d');x.scale(c.width/w,d);x.imageSmoothingQuality='high';const h=m.height*w/m.width;x.fillStyle=alt;x.fillRect(0,y0+h-1,w,H);x.drawImage(m,0,y0,w,h);if(n==='orta'){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(58,44,110,.34)';x.fillRect(0,0,w,H)}return c}
function crFar(H,s){return crTile('uzak',1400,H,s,H*.62-330*s,'#2a336f')}
function crLayer(g,img,off,W,y){if(!img)return;const tw=img.tw||img.width,th=img.th||img.height;let x=-((off%tw)+tw)%tw;for(;x<W;x+=tw)g.drawImage(img,x,y,tw+.5,th)}
function crRoundRect(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function crBuilding(g,r,X,H,s){const top=r.y,w=r.w,fy=top+14*s;
 if(!r.d){const R=(k)=>{r._k=(r._k||r.win*1000+7)*9301+49297;r._k%=233280;return r._k/233280};
  const sh=['#3f7a5a','#2f5f8f','#8a3b3b','#5a4a7a','#6a8a3a'];r.d={sh:sh[R()*sh.length|0],dish:R()<.3,tank:R()<.25,ant:R()<.35,line:R()<.3,cumba:R()<.4&&w>200*s,pots:R(),lit:R(),arch:R()<.45,bal:R()<.4,plants:R()<.6,lights:R()<.35,cat:R()<.12,pc:R()}}
 const D=r.d;
 // facade
 const K=r.kind||'tile';g.fillStyle=r.col;g.fillRect(X,fy,w,H-fy);if(K==='wood'){g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=1;for(let yy=fy+7*s;yy<H;yy+=7*s){g.beginPath();g.moveTo(X,yy);g.lineTo(X+w,yy);g.stroke()}g.fillStyle='rgba(255,255,255,.18)';g.fillRect(X+3*s,fy,4*s,H-fy);g.fillRect(X+w-7*s,fy,4*s,H-fy)}else if(K==='flat'||K==='terrace'){g.fillStyle='rgba(255,255,255,.12)';for(let xx=X+((r.win*40)|0)%30*s;xx<X+w;xx+=46*s)g.fillRect(xx,fy,2*s,H-fy)}
 {const q=g.createLinearGradient(X,0,X+w,0);q.addColorStop(0,'rgba(255,255,255,.22)');q.addColorStop(.3,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(40,20,90,.34)');g.fillStyle=q;g.fillRect(X,fy,w,H-fy)}{const q=g.createLinearGradient(0,fy,0,fy+16*s);q.addColorStop(0,'rgba(27,23,54,.42)');q.addColorStop(1,'rgba(27,23,54,0)');g.fillStyle=q;g.fillRect(X,fy,w,16*s)}g.lineJoin='round';
 g.strokeStyle='#1b1736';g.lineWidth=1.8*s;g.strokeRect(X,fy,w,H-fy+4);
 // floor bands
 for(let yy=fy+64*s;yy<H;yy+=64*s){g.fillStyle='#fff8ea';g.fillRect(X,yy,w,4*s);g.strokeStyle='#1b1736';g.lineWidth=1*s;g.strokeRect(X,yy,w,4*s)}
 // windows
 const ww=(K==='wood'?17:22)*s,wh=(K==='wood'?38:32)*s,cols=Math.max(1,Math.floor((w-24*s)/(ww+26*s))),gapx=(w-cols*ww)/(cols+1);
 for(let yy=fy+18*s,row=0;yy<H;yy+=64*s,row++)for(let i=0;i<cols;i++){const wx=X+gapx+i*(ww+gapx),lit=((i*7+row*5+D.lit*20)|0)%3===0;
  if((D.cumba||K==='wood'&&cols>1)&&row===0&&i===Math.floor(cols/2)){g.fillStyle=r.col;g.fillRect(wx-8*s,yy-6*s,ww+16*s,wh+14*s);g.strokeRect(wx-8*s,yy-6*s,ww+16*s,wh+14*s)}
  const wp=()=>{g.beginPath();if(D.arch&&K!=='wood'){g.moveTo(wx,yy+wh);g.lineTo(wx,yy+ww/2);g.arc(wx+ww/2,yy+ww/2,ww/2,Math.PI,0);g.lineTo(wx+ww,yy+wh);g.closePath()}else g.rect(wx,yy,ww,wh)};
  g.fillStyle=lit?'#ffd86b':'#4d5a80';wp();g.fill();if(lit){g.save();wp();g.clip();g.fillStyle='#ffefb0';g.fillRect(wx+3*s,yy+3*s,ww*.35,wh*.45);g.fillStyle='rgba(255,140,90,.35)';g.fillRect(wx,yy+wh*.62,ww,wh*.38);g.restore()}
  g.strokeStyle='#1b1736';g.lineWidth=5*s;wp();g.stroke();g.strokeStyle='#fffaf0';g.lineWidth=2.4*s;wp();g.stroke();g.beginPath();g.moveTo(wx+ww/2,yy);g.lineTo(wx+ww/2,yy+wh);g.stroke();
  g.fillStyle=D.sh;g.strokeStyle='#1b1736';g.lineWidth=1.1*s;for(const sx of[wx-9*s,wx+ww+3*s]){g.fillRect(sx,yy,6*s,wh);g.strokeRect(sx,yy,6*s,wh);g.beginPath();for(let q=1;q<5;q++){g.moveTo(sx+1.4*s,yy+wh*q/5);g.lineTo(sx+4.6*s,yy+wh*q/5)}g.stroke()}
  if(D.bal&&row%2===1){g.strokeStyle='#1b1736';g.lineWidth=1.4*s;g.beginPath();g.moveTo(wx-9*s,yy+wh+2*s);g.lineTo(wx+ww+9*s,yy+wh+2*s);g.moveTo(wx-9*s,yy+wh-8*s);g.lineTo(wx+ww+9*s,yy+wh-8*s);for(let bx=wx-9*s;bx<=wx+ww+9*s;bx+=4*s){g.moveTo(bx,yy+wh-8*s);g.lineTo(bx,yy+wh+2*s)}g.stroke()}
  if(((i+row+D.pots*10)|0)%3===0){g.fillStyle='#b5653a';g.fillRect(wx+2*s,yy+wh,ww-4*s,6*s);g.fillStyle='#e8453c';g.beginPath();g.arc(wx+6*s,yy+wh-1*s,3*s,0,7);g.arc(wx+ww-6*s,yy+wh-1*s,3*s,0,7);g.fill();g.fillStyle='#5e9a3c';g.beginPath();g.arc(wx+ww/2,yy+wh-1*s,3*s,0,7);g.fill()}}
 // tiled roof (walkable edge = top)
 const rc=r.zone?(r.rev?(r.ok?'#4f9a5a':'#b8483a'):'#d9663a'):'#c4513b';
 if(K==='flat'||K==='terrace'){g.fillStyle=K==='flat'?'#d8d0c0':'#cdbfa8';g.fillRect(X-3*s,top-6*s,w+6*s,fy-top+6*s);g.strokeStyle='#1b1736';g.lineWidth=2;g.strokeRect(X-3*s,top-6*s,w+6*s,fy-top+6*s);g.fillStyle='#ffffff55';g.fillRect(X-3*s,top-6*s,w+6*s,3*s);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(X-3*s,fy-4*s,w+6*s,4*s);
  if(K==='terrace'){g.strokeStyle='#4a3626';g.lineWidth=1.6*s;g.beginPath();g.moveTo(X+2*s,top-26*s);g.lineTo(X+w-2*s,top-26*s);for(let xx=X+4*s;xx<X+w;xx+=16*s){g.moveTo(xx,top-6*s);g.lineTo(xx,top-26*s)}g.stroke();
   const tn=performance.now()/1000;g.strokeStyle='#1b1736';g.lineWidth=1;g.beginPath();g.moveTo(X+4*s,top-40*s);g.quadraticCurveTo(X+w/2,top-24*s,X+w-4*s,top-40*s);g.stroke();
   for(let i=1;i<9;i++){const t=i/9,u=1-t,lx=u*u*(X+4*s)+2*u*t*(X+w/2)+t*t*(X+w-4*s),ly=u*u*(top-40*s)+2*u*t*(top-24*s)+t*t*(top-40*s),col=['#ffd86b','#ff8a6b','#8ad6ff','#b6f08a'][i%4],gl=.55+.45*Math.sin(tn*3+i);g.fillStyle=col;g.globalAlpha=gl;g.beginPath();g.arc(lx,ly+3*s,3*s,0,7);g.fill();g.globalAlpha=1}
   g.fillStyle='#b5653a';for(const px of [X+w*.22,X+w*.78]){g.fillRect(px-6*s,top-18*s,12*s,12*s);g.fillStyle='#4f8a3a';g.beginPath();g.arc(px,top-22*s,8*s,0,7);g.fill();g.fillStyle='#b5653a'}}}
 else if(K==='wood'){const ec='#8a3a28';g.fillStyle=ec;g.beginPath();g.moveTo(X-18*s,fy+2*s);g.lineTo(X+6*s,top-6*s);g.lineTo(X+w-6*s,top-6*s);g.lineTo(X+w+18*s,fy+2*s);g.closePath();g.fill();g.strokeStyle='#1b1736';g.lineWidth=2;g.stroke();
  g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=1.2*s;for(let yy=top-1*s;yy<fy;yy+=5*s){g.beginPath();g.moveTo(X-10*s,yy);g.lineTo(X+w+10*s,yy);g.stroke()}
  g.fillStyle='#5a2a1c';for(let xx=X;xx<=X+w;xx+=Math.max(30*s,w/6))g.fillRect(xx-2*s,fy+2*s,4*s,7*s);g.fillStyle='#ffffff30';g.fillRect(X+6*s,top-6*s,w-12*s,3*s)}
 else{g.fillStyle=rc;g.beginPath();g.moveTo(X-8*s,fy);g.lineTo(X+2*s,top-6*s);g.lineTo(X+w-2*s,top-6*s);g.lineTo(X+w+8*s,fy);g.closePath();g.fill();g.strokeStyle='#1b1736';g.lineWidth=2;g.stroke();
 g.save();g.beginPath();g.moveTo(X-8*s,fy);g.lineTo(X+2*s,top-6*s);g.lineTo(X+w-2*s,top-6*s);g.lineTo(X+w+8*s,fy);g.closePath();g.clip();g.fillStyle='rgba(0,0,0,.14)';for(let yy=top-2*s,rw=0;yy<fy+4*s;yy+=5*s,rw++)for(let xx=X-8*s+(rw%2)*5*s;xx<X+w+8*s;xx+=10*s){g.beginPath();g.arc(xx,yy,5*s,0,Math.PI);g.fill()}g.fillStyle='rgba(255,255,255,.16)';for(let yy=top-2*s,rw=0;yy<fy;yy+=5*s,rw++)for(let xx=X-8*s+(rw%2)*5*s;xx<X+w+8*s;xx+=10*s)g.fillRect(xx-3*s,yy-1.2*s,6*s,1.2*s);g.restore()
 g.fillStyle='#ffffff30';g.fillRect(X+2*s,top-6*s,w-4*s,3*s)}
 if(K==='terrace')return;
 if(r.zone)return;
 // rooftop props
 if(r.ch>0){const cx=X+w*(.15+r.ch*.6);g.fillStyle='#9a5a3c';g.fillRect(cx,top-30*s,14*s,26*s);g.fillStyle='#7d4630';g.fillRect(cx-2*s,top-33*s,18*s,5*s);g.strokeStyle='#1b1736';g.lineWidth=1.6;g.strokeRect(cx,top-30*s,14*s,26*s)}
 if(r.ch>0){const cx=X+w*(.15+r.ch*.6)+7*s,tn=performance.now()/1000;for(let k2=0;k2<3;k2++){const ph=(tn*.35+k2/3)%1;g.globalAlpha=.32*(1-ph);g.fillStyle='#e9e4f2';g.beginPath();g.arc(cx+ph*14*s+Math.sin(tn+k2)*2*s,top-36*s-ph*34*s,(4+ph*7)*s,0,7);g.fill()}g.globalAlpha=1}
 if(D.plants&&w>150*s){const cols=['#e8453c','#f5c542','#ef7aa0','#ffffff','#b07ad6'];for(let k2=0;k2<3;k2++){const px=X+w*(.5+k2*.07+D.pc*.1),ph=(10+((k2*7)%5))*s;g.fillStyle='#c4683c';g.beginPath();g.moveTo(px-6*s,top-6*s-ph*.0);g.lineTo(px+6*s,top-6*s);g.lineTo(px+4.5*s,top-6*s+0);g.fill();crRoundRect(g,px-6*s,top-15*s,12*s,10*s,2*s);g.fill();g.fillStyle='#a8552e';g.fillRect(px-7*s,top-16*s,14*s,3*s);g.fillStyle='#5e9a3c';g.beginPath();g.arc(px,top-19*s-ph*.3,6*s+ph*.15,0,7);g.arc(px-4*s,top-16*s-ph*.2,4*s,0,7);g.arc(px+4*s,top-16*s-ph*.2,4*s,0,7);g.fill();g.fillStyle=cols[(k2+((D.pc*10)|0))%cols.length];for(let f=0;f<4;f++){g.beginPath();g.arc(px+Math.cos(f*1.7+k2)*5*s,top-20*s-ph*.3+Math.sin(f*1.7+k2)*4*s,1.8*s,0,7);g.fill()}}}
 if(D.lights&&w>200*s){const tn=performance.now()/1000,a1=X+w*.06,a2=X+w*.94,ly=top-30*s;g.strokeStyle='#1b1736';g.lineWidth=1;g.beginPath();g.moveTo(a1,top-6*s);g.lineTo(a1,ly);g.moveTo(a2,top-6*s);g.lineTo(a2,ly);g.moveTo(a1,ly);g.quadraticCurveTo((a1+a2)/2,ly+14*s,a2,ly);g.stroke();for(let k2=1;k2<12;k2++){const t=k2/12,u=1-t,lx=u*u*a1+2*u*t*(a1+a2)/2+t*t*a2,lyy=u*u*ly+2*u*t*(ly+14*s)+t*t*ly,col=['#ffd86b','#ff8a6b','#8ad6ff','#b6f08a'][k2%4];g.globalAlpha=.6+.4*Math.sin(tn*3+k2);g.fillStyle=col;g.beginPath();g.arc(lx,lyy+3*s,2.6*s,0,7);g.fill();g.globalAlpha=.18;g.beginPath();g.arc(lx,lyy+3*s,7*s,0,7);g.fill();g.globalAlpha=1}}
 if(D.cat&&w>180*s){const cx=X+w*.86,cy=top-6*s;g.fillStyle='#3b3433';g.beginPath();g.ellipse(cx,cy-7*s,8*s,7*s,0,0,7);g.fill();g.beginPath();g.arc(cx+6*s,cy-15*s,5*s,0,7);g.fill();g.beginPath();g.moveTo(cx+2*s,cy-18*s);g.lineTo(cx+3*s,cy-24*s);g.lineTo(cx+6*s,cy-19*s);g.moveTo(cx+7*s,cy-19*s);g.lineTo(cx+10*s,cy-24*s);g.lineTo(cx+10.5*s,cy-17*s);g.fill();g.strokeStyle='#3b3433';g.lineWidth=2.4*s;g.beginPath();g.moveTo(cx-7*s,cy-4*s);g.quadraticCurveTo(cx-16*s,cy-6*s,cx-13*s,cy-16*s);g.stroke();g.fillStyle='#ffd86b';g.beginPath();g.arc(cx+4.5*s,cy-15.5*s,1.1*s,0,7);g.arc(cx+8*s,cy-15.5*s,1.1*s,0,7);g.fill()}
 if(D.dish&&w>170*s){const dx=X+w*.78;g.strokeStyle='#1b1736';g.lineWidth=1.6;g.fillStyle='#e6e9ef';g.beginPath();g.ellipse(dx,top-20*s,9*s,12*s,-.5,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(dx,top-8*s);g.lineTo(dx,top-4*s);g.stroke()}
 if(D.tank&&w>200*s){const tx=X+w*.45;g.fillStyle='#d9dde6';crRoundRect(g,tx,top-26*s,22*s,20*s,4*s);g.fill();g.strokeStyle='#1b1736';g.lineWidth=1.6;g.stroke()}
 if(D.ant){const ax=X+w*.3;g.strokeStyle='#1b1736';g.lineWidth=1.4;g.beginPath();g.moveTo(ax,top-6*s);g.lineTo(ax,top-34*s);g.moveTo(ax-8*s,top-28*s);g.lineTo(ax+8*s,top-28*s);g.moveTo(ax-5*s,top-22*s);g.lineTo(ax+5*s,top-22*s);g.stroke()}
 if(D.line&&w>220*s){const l1=X+w*.12,l2=X+w*.6,ly=top-26*s;g.strokeStyle='#1b1736';g.lineWidth=1.2;g.beginPath();g.moveTo(l1,top-6*s);g.lineTo(l1,ly);g.moveTo(l2,top-6*s);g.lineTo(l2,ly);g.moveTo(l1,ly);g.quadraticCurveTo((l1+l2)/2,ly+8*s,l2,ly);g.stroke();
  ['#e8453c','#f5c542','#3f6fa8','#fff'].forEach((c,i)=>{const px=l1+(l2-l1)*(.18+i*.2),py=ly+5*s;g.fillStyle=c;g.fillRect(px,py,9*s,11*s);g.strokeRect(px,py,9*s,11*s)})}
 if(r.dome&&w>200*s){g.fillStyle='#7fa8cf';g.beginPath();g.arc(X+w*.7,top-6*s,20*s,Math.PI,0);g.fill();g.strokeStyle='#1b1736';g.lineWidth=1.6;g.stroke();g.fillStyle='#ffd54a';g.fillRect(X+w*.7-1.5*s,top-34*s,3*s,8*s)}}
function crTerrace(g,r,X,H,s){// yüksek çatı: ahşap teras / sundurma
 const rc=r.rev?(r.ok?'#4f9a5a':'#b8483a'):'#d9663a';g.fillStyle='#7a5238';g.strokeStyle='#1b1736';g.lineWidth=1.6;
 for(const px of [X+10*s,X+r.w*.5,X+r.w-18*s]){g.fillRect(px,r.y,8*s,H*.2-14*s);g.strokeRect(px,r.y,8*s,H*.2-14*s)}
 g.fillStyle='#a8764a';g.fillRect(X-4*s,r.y-4*s,r.w+8*s,8*s);g.strokeRect(X-4*s,r.y-4*s,r.w+8*s,8*s);
 g.fillStyle=rc;g.fillRect(X-6*s,r.y-12*s,r.w+12*s,8*s);g.strokeRect(X-6*s,r.y-12*s,r.w+12*s,8*s);
 g.fillStyle='#ffffff55';for(let xx=X;xx<X+r.w;xx+=18*s)g.fillRect(xx,r.y-12*s,9*s,8*s);
 // fenerler
 g.strokeStyle='#1b1736';for(let xx=X+30*s;xx<X+r.w-20*s;xx+=60*s){g.beginPath();g.moveTo(xx,r.y+4*s);g.lineTo(xx,r.y+12*s);g.stroke();g.fillStyle='#ffd86b';g.beginPath();g.arc(xx,r.y+16*s,4.5*s,0,7);g.fill();g.stroke()}}
function crLabel(g,r,X,s){const t=r.lab,fs=Math.max(13,16*s);g.font=`800 ${fs}px "Nunito","Noto Sans KR",sans-serif`;const tw=g.measureText(t).width+22*s,cx=X+r.w/2,y=r.hi?r.y-40*s:r.y+40*s,h=fs+14*s;
 g.save();g.shadowColor='#0004';g.shadowOffsetY=3;g.fillStyle=r.rev?(r.ok?'#eaf7e3':'#fbe6e1'):'#fffaf0';crRoundRect(g,cx-tw/2,y-h/2,tw,h,9*s);g.fill();g.restore();g.save();g.strokeStyle='#7a5a40';g.lineWidth=1.8;g.globalAlpha=.85;crRoundRect(g,cx-tw/2,y-h/2,tw,h,9*s);g.stroke();g.globalAlpha=.4;g.lineWidth=1;crRoundRect(g,cx-tw/2+.8,y-h/2+.6,tw,h,9*s);g.stroke();g.restore();g.strokeStyle='#7a5a40';
 if(r.hi){g.beginPath();g.moveTo(cx-tw/3,y+h/2);g.lineTo(cx-tw/3,r.y-12*s);g.moveTo(cx+tw/3,y+h/2);g.lineTo(cx+tw/3,r.y-12*s);g.stroke()}
 g.fillStyle='#1f2a44';g.textAlign='center';g.textBaseline='middle';g.fillText(t,cx,y+1)}
// Tarçın: yumuşak çizgili turuncu tekir (ince, renkli kontur + gölgelendirme)
function crCat(g,x,y,s,c){const k=s*1.15,af=c.af||0,air=af>.5,ph=c.ph,sw=Math.sin(ph)*(1-af),bob=Math.abs(Math.cos(ph))*2.2*k*(1-af),st=(c.tilt||0)+(1-af)*Math.sin(ph*2)*.03,now=performance.now()/1000,u=Math.max(-1,Math.min(1,-(c.vy||0)/(CR.jv||1))),e=(u+1)/2,L=(gnd,ai)=>gnd*(1-af)+ai*af;
 const OL='#8a4a1e',F='#f4a052',F2='#e07f30',Dk='#c86a28',Wt='#fff6ea',lw=1.3*k;
 g.save();g.translate(x,y-bob);g.rotate(st);g.lineJoin='round';g.lineCap='round';
 if(af<.99){g.fillStyle=`rgba(20,10,40,${.22*(1-af)})`;g.beginPath();g.ellipse(2*k,bob+1,19*k,3.2*k,0,0,7);g.fill()}
 // kuyruk: yaylı, ucu koyu
 c.tw=(c.tw||0)+((L(Math.sin(ph*.5)*.5,-.3-.5*e))-(c.tw||0))*.12;const tx=-26*k+c.tw*6*k,ty=-46*k-Math.abs(c.tw)*4*k;
 g.strokeStyle=OL;g.lineWidth=7*k;g.beginPath();g.moveTo(-15*k,-20*k);g.bezierCurveTo(-28*k,-22*k,-30*k,-34*k,tx,ty);g.stroke();
 g.strokeStyle=F;g.lineWidth=5.2*k;g.stroke();g.strokeStyle=Dk;g.lineWidth=5.2*k;g.setLineDash([2.5*k,4.5*k]);g.stroke();g.setLineDash([]);
 const leg=(lx,a,col,near)=>{g.save();g.translate(lx,-12*k);g.rotate(a);const lg=g.createLinearGradient(0,0,0,13*k);lg.addColorStop(0,col);lg.addColorStop(1,near?F2:Dk);g.fillStyle=lg;g.strokeStyle=OL;g.lineWidth=lw;crRoundRect(g,-3.2*k,0,6.4*k,12.5*k,3.2*k);g.fill();g.stroke();g.fillStyle=Wt;g.beginPath();g.ellipse(0,12*k,3.8*k,2.4*k,0,0,7);g.fill();g.stroke();g.restore()};
 leg(-11*k,L(Math.sin(ph)*.75,.6+.4*e),Dk,0);leg(12*k,L(-Math.sin(ph)*.75,-.4-.5*e),Dk,0);
 // gövde (koşarken hafif uzama)
 const stretch=L(1+Math.cos(ph*2)*.03,.97+.09*e);g.save();g.scale(stretch,1/stretch);
 const bg=g.createLinearGradient(0,-31*k,0,-9*k);bg.addColorStop(0,'#f8b468');bg.addColorStop(1,F2);g.fillStyle=bg;g.strokeStyle=OL;g.lineWidth=lw;
 g.beginPath();g.moveTo(-18*k,-16*k);g.bezierCurveTo(-20*k,-30*k,10*k,-32*k,18*k,-24*k);g.bezierCurveTo(24*k,-18*k,20*k,-9*k,12*k,-9*k);g.lineTo(-12*k,-9*k);g.bezierCurveTo(-18*k,-9*k,-19*k,-12*k,-18*k,-16*k);g.closePath();g.fill();g.stroke();
 g.fillStyle=Wt;g.beginPath();g.ellipse(5*k,-11*k,10*k,3.2*k,0,0,7);g.fill();
 g.strokeStyle=Dk;g.lineWidth=2.2*k;g.globalAlpha=.85;for(const sx of [-11,-5,1]){g.beginPath();g.moveTo(sx*k,-28.5*k);g.quadraticCurveTo((sx+2)*k,-24*k,sx*k,-20*k);g.stroke()}g.globalAlpha=1;g.restore();
 leg(-6*k,L(-Math.sin(ph)*.85,.7+.45*e),F,1);leg(16*k,L(Math.sin(ph)*.85,-.6-.6*e),F,1);
 // kafa
 g.save();g.translate(22*k,-30*k);g.rotate(L(Math.sin(ph*2)*.035,-.1));const tw2=Math.sin(now*1.3)>.97?.25:0;
 g.fillStyle=F;g.strokeStyle=OL;g.lineWidth=lw;
 g.save();g.rotate(-tw2);g.beginPath();g.moveTo(-8.5*k,-5*k);g.quadraticCurveTo(-9*k,-15*k,-6.5*k,-18*k);g.quadraticCurveTo(-2*k,-13*k,-.5*k,-9*k);g.fill();g.stroke();g.fillStyle='#f7b8c4';g.beginPath();g.moveTo(-6.8*k,-8*k);g.quadraticCurveTo(-7*k,-13*k,-6*k,-15*k);g.quadraticCurveTo(-3.5*k,-11.5*k,-2.6*k,-9.5*k);g.fill();g.restore();
 g.fillStyle=F;g.beginPath();g.moveTo(3*k,-10*k);g.quadraticCurveTo(7*k,-15*k,10*k,-18*k);g.quadraticCurveTo(11.5*k,-12*k,10.5*k,-5*k);g.fill();g.stroke();g.fillStyle='#f7b8c4';g.beginPath();g.moveTo(4.8*k,-10*k);g.quadraticCurveTo(8*k,-13*k,9.3*k,-14.5*k);g.quadraticCurveTo(10*k,-10.5*k,9.3*k,-7.5*k);g.fill();
 const hg=g.createRadialGradient(-2*k,-4*k,2*k,1*k,0,13*k);hg.addColorStop(0,'#fbbf78');hg.addColorStop(1,F2);g.fillStyle=hg;g.beginPath();g.ellipse(1*k,0,12.2*k,10.6*k,0,0,7);g.fill();g.stroke();
 g.fillStyle=Wt;g.beginPath();g.ellipse(4.5*k,4.6*k,7.2*k,5*k,0,0,7);g.fill();
 g.strokeStyle=Dk;g.lineWidth=1.8*k;g.globalAlpha=.8;g.beginPath();g.moveTo(-3*k,-9.5*k);g.lineTo(-2.2*k,-5.5*k);g.moveTo(1*k,-10.4*k);g.lineTo(1.4*k,-6*k);g.moveTo(5*k,-9.8*k);g.lineTo(4.6*k,-5.6*k);g.stroke();g.globalAlpha=1;
 const blink=(now%3.6)<.12||c.flip>0;
 if(blink||c.teeter>0&&false){g.strokeStyle='#3a2414';g.lineWidth=1.5*k;g.beginPath();g.moveTo(-3*k,0);g.quadraticCurveTo(-1*k,1.5*k,1*k,0);g.moveTo(5*k,-.5*k);g.quadraticCurveTo(7*k,1*k,9*k,-.5*k);g.stroke()}
 else{const ey=c.dead?2:0;g.fillStyle='#3a2414';g.beginPath();g.ellipse(-1*k,ey,2*k,2.8*k,0,0,7);g.ellipse(7*k,ey-.5*k,2*k,2.8*k,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-.3*k,ey-1*k,.8*k,0,7);g.arc(7.7*k,ey-1.5*k,.8*k,0,7);g.fill()}
 g.fillStyle='#e8788c';g.beginPath();g.moveTo(3.8*k,3*k);g.quadraticCurveTo(5*k,2.4*k,6.2*k,3*k);g.lineTo(5*k,4.4*k);g.closePath();g.fill();
 g.strokeStyle='#7a3e18';g.lineWidth=1*k;g.beginPath();g.moveTo(5*k,4.4*k);g.quadraticCurveTo(4.2*k,6.2*k,2.8*k,5.5*k);g.moveTo(5*k,4.4*k);g.quadraticCurveTo(5.8*k,6.2*k,7.2*k,5.5*k);g.stroke();
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.7*k;g.beginPath();g.moveTo(9.5*k,3.2*k);g.lineTo(16*k,1.8*k);g.moveTo(9.5*k,5*k);g.lineTo(16*k,5.4*k);g.moveTo(-1*k,4*k);g.lineTo(-6*k,3*k);g.stroke();
 g.fillStyle='rgba(246,140,150,.45)';g.beginPath();g.ellipse(-4*k,4.2*k,2.4*k,1.5*k,0,0,7);g.ellipse(10.5*k,3.4*k,2*k,1.3*k,0,0,7);g.fill();
 g.restore();g.restore()}
// Deongi: yumuşak gölgeli tohum, göz kırpar, filizi sallanır, kollarıyla el sallar
function crDeongiAt(g,X,Y,s,txt,bal){const now=performance.now()/1000,OL='#6b4a2a',lw=1.3*s;g.save();g.translate(X,Y);g.lineJoin='round';g.lineCap='round';
 const cheer=CR.dCheer>0&&!!txt&&txt===CR.cheerTxt,sad=txt.includes('…');
 g.fillStyle='rgba(20,10,40,.22)';g.beginPath();g.ellipse(0,1,17*s,3.5*s,0,0,7);g.fill();
 // Deongi: her zaman Lv1 마음씨 (tohum)
 const SP=CR.seedP||(CR.seedP={o:new Path2D('M91 96C52 107 48 152 67 177C87 201 121 178 126 148C128 124 110 103 91 96Z'),i:new Path2D('M91 100C56 110 53 151 70 174C88 196 117 176 121 148C123 126 107 106 91 100Z'),h:new Path2D('M84 106C66 118 60 140 66 158Q72 130 92 108Z'),sm:new Path2D('M92 108Q71 147 85 174'),ln:new Path2D('M108 126l10 6M104 166l9 -8'),he:new Path2D('M74 145q6 -10 12 0M94 145q6 -10 12 0'),hm:new Path2D('M83 152q7 4 14 0q-1 14-7 14t-7-14'),ht:new Path2D('M86 161q4 -4 8 0'),mo:new Path2D('M86 151Q90 155 94 151'),st:(()=>{try{const m=[...stache(90,144,1).matchAll(/ d="([^"]+)"/g)].map(x=>x[1]);return m.length>1?[new Path2D(m[0]),new Path2D(m[1])]:null}catch(e){return null}})()});
 const k=.72*s,hop=cheer?-Math.abs(Math.sin(now*9))*6*s:0,sq=1+Math.sin(now*4.4)*.025;
 g.save();g.translate(0,hop);g.rotate(Math.sin(now*2.2)*.05);g.scale(k/sq,k*sq);g.translate(-90,-188);
 g.fillStyle='#8a6a40';g.fill(SP.o);g.fillStyle='#b89360';g.fill(SP.i);g.globalAlpha=.8;g.fillStyle='#d4b383';g.fill(SP.h);g.globalAlpha=1;
 g.lineCap='round';g.strokeStyle='#ead3a8';g.lineWidth=4;g.stroke(SP.sm);g.globalAlpha=.6;g.strokeStyle='#8a6a40';g.lineWidth=1.6;g.stroke(SP.ln);g.globalAlpha=1;
 const blink=(now+X*.01)%4<.13,ink='#38442d';
 if(cheer){g.globalAlpha=.8;g.fillStyle='#eaa28d';g.beginPath();g.ellipse(71,153,6,3.5,0,0,7);g.ellipse(109,153,6,3.5,0,0,7);g.fill();g.globalAlpha=1}
 else{g.fillStyle='#aac875';g.beginPath();g.ellipse(72,151,4,2.5,0,0,7);g.ellipse(108,151,4,2.5,0,0,7);g.fill()}
 g.strokeStyle=ink;g.fillStyle=ink;
 if(cheer||blink){g.lineWidth=2.6;g.stroke(SP.he)}else{const r=sad?3.6:3;g.beginPath();g.arc(80,144,r,0,7);g.arc(100,144,r,0,7);g.fill()}
 if(S.stache&&SP.st){g.fillStyle='#3a2a1f';g.fill(SP.st[0]);g.strokeStyle='#6b5140';g.lineWidth=1.2;g.stroke(SP.st[1])}
 if(S.stache&&!cheer&&!sad){g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.moveTo(85,163);g.quadraticCurveTo(90,168,95,163);g.stroke()}
 if(cheer){if(S.stache)g.translate(0,10);g.fillStyle='#79473f';g.fill(SP.hm);g.strokeStyle='#edaaa0';g.lineWidth=3;g.stroke(SP.ht)}
 else if(sad){g.fillStyle='#68483a';g.beginPath();g.ellipse(90,S.stache?165:154,4,5,0,0,7);g.fill()}
 else if(!S.stache){g.strokeStyle=ink;g.lineWidth=2;g.stroke(SP.mo)}
 g.restore();
 if(txt){g.font=`800 ${Math.max(12,13.5*s)}px "Nunito","Noto Sans KR",sans-serif`;const tw=g.measureText(txt).width+18*s,by=-92*s+Math.sin(now*3)*1.5*s;let bo=10*s;const Wd=CR.W||800;if(X+bo-tw/2<8)bo=8-X+tw/2;if(X+bo+tw/2>Wd-8)bo=Wd-8-X-tw/2;g.fillStyle='#fffaf0';g.strokeStyle='#6b4a2a';g.lineWidth=1.4;crRoundRect(g,bo-tw/2,by-15*s,tw,28*s,12*s);g.fill();g.stroke();
  g.beginPath();g.moveTo(4*s,by+13*s);g.lineTo(0,by+21*s);g.lineTo(10*s,by+13*s);g.fill();g.fillStyle='#1f2a44';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,bo,by)}
 g.restore()}
function crMid(H,s){return crTile('orta',900,H,s,H*.72-110*s,'#4a3f7e')}
function crStep(dt){const s=CR.sc,H=CR.H,c=CR.cat;if(CR.hit>0){CR.hit-=dt;dt*=.2}CR.t+=dt;const hs=Math.min(s,CR.W/520);
 CR.v=Math.min(640*hs,(230+CR.t*6.5)*hs);if(c.dead){c.vy+=CR.g*dt*.8;c.y+=c.vy*dt;c.rot+=dt*7;CR.cam+=CR.v*dt*.4;crFx(dt);if(c.y>H+120*s)crEnd();return}
 CR.cam+=(CR.v+(CR.dash||0))*dt;
 while(crLast().x+crLast().w<CR.cam+CR.W*2)crGen();CR.roofs=CR.roofs.filter(r=>r.x+r.w>CR.cam-260*s);
 const wx=CR.cam+c.x;
 CR.buf-=dt;CR.coy-=dt;if(c.gr)CR.coy=.1;
 const qOpen=CR.quiz&&!CR.quiz.done;
 const leap=st=>{st.st.done=true;c.gr=false;c.roof=null;c.lr=null;CR.buf=0;CR.coy=0;crDust(wx,c.y,10);try{BGM.sfx('leap')}catch(er){}c.vy=-CR.jv*1.3;c.sqv=-7;c.skip=st;const ta=CR.jv*1.3/CR.g;CR.dash=Math.max(0,(st.x+st.w+24*s-wx)/ta-CR.v);CR.dashUp=true;CR.next=CR.roofs[CR.roofs.indexOf(st)+1];CR.flash=.35;if(CR.quiz){$('crP').hidden=true;CR.quiz=null}crAsk()};
 if(CR.buf>0&&CR.coy>0&&!qOpen){const rr=c.roof||c.lr,st=rr&&rr.st&&!rr.st.done?rr:null;
  if(st)leap(st);else{CR.buf=0;CR.coy=0;c.gr=false;c.roof=null;c.lr=null;crDust(wx,c.y,4);try{BGM.sfx('jump')}catch(er){}c.vy=-CR.jv;c.sqv=-5}}
 if(CR.dashUp&&c.vy>=0){CR.dash=0;CR.dashUp=false}
 const py=c.y;c.vy+=(c.gl||CR.g)*dt;c.y+=c.vy*dt;c.ph+=dt*CR.v/(30*s)*(1+Math.max(0,c.teeter||0)*2.2);
 if(c.gr){const r=c.roof;if(!r||wx>r.x+r.w+6*s||wx<r.x-6*s){c.gr=false;c.roof=null;c.lr=r;if(r&&r.st&&!r.st.done&&!qOpen){c.y=r.y;c.vy=0;leap(r)}}else{c.y=r.y;c.vy=0}}
 if(!c.gr&&c.vy>=0){for(const r of CR.roofs){if(r===c.skip)continue;const lk=c.land===r&&wx>=r.x-10*s&&wx<=r.x+r.w&&c.y>=r.y-2*s;if(lk||wx>=r.x-18*s&&wx<=r.x+r.w+6*s&&py<=r.y+2&&c.y>=r.y){const wasL=c.land===r;c.land=null;c.skip=null;c.lr=null;if(CR.quiz&&!CR.quiz.done){CR.quiz.done=true;$('crP').hidden=true;CR.quiz=null}try{BGM.sfx('land')}catch(er){}const hard=c.vy>900*s;c.y=r.y;c.vy=0;c.gr=true;c.roof=r;c.gl=0;CR.dash=0;c.sqv=Math.min(11,4+c.vy/(160*s));crDust(wx,r.y,hard?10:6);if(hard)CR.shake=.2;const lc=wasL;if(wx-r.x<(lc?30:20)*s){c.teeter=lc?1:.7;CR.hit=lc?.09:.04;CR.shake=.22;for(let i=0;i<5;i++)CR.pfx.push({k:'peb',x:r.x+Math.random()*6*s,y:r.y-2*s,vx:(-.5-Math.random())*50*s,vy:-Math.random()*80*s,gv:1100*s,t:0,life:1.1,r:(1.5+Math.random()*2)*s});if(lc||wx-r.x<12*s)CR.pfx.push({k:'phew',x:wx+6*s,y:r.y-78*s,vx:0,vy:-22*s,t:0,life:1.2})}break}}}
 // Deongi'nin ipi: balkon kenarında büyük atlayış + soru (zaman akmaya devam eder)
 if(CR.quiz&&!CR.quiz.done){const r=CR.next;if(r&&c.vy>0&&(c.y>r.y+H*.1||c.y>r.y+2*s&&wx>=r.x-14*s))crAnswer(null);else if(r){const q=CR.quiz;q.ap=Math.min(q.ap==null?c.y:q.ap,c.y);const ty=r.y+H*.1,est=q.y0-(CR.jv*1.3)**2/(2*CR.g),tot=(q.y0-est)+(ty-est),used=c.vy<0?(q.y0-c.y):(q.y0-q.ap)+(c.y-q.ap),f=Math.max(0,Math.min(1,1-used/Math.max(1,tot)));const b=$('crPt');if(b){b.style.width=(f*100)+'%';b.classList.toggle('hot',f<.35)}}}
 if(c.y>H+40*s&&!c.dead){if(CR.quiz){CR.quiz.done=true;CR.quiz=null}c.dead=true;c.vy=-200*s;c.rot=0;CR.shake=.4;try{if(!c.fs)BGM.sfx('fall')}catch(e){}$('crP').hidden=true}
 if(!c.gr&&!c.dead&&!c.fs&&c.vy>0&&c.y>H*.86){c.fs=1;try{BGM.sfx('fall')}catch(e){}}
 if(c.teeter>0)c.teeter=Math.max(0,c.teeter-dt/1.1);
 {const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){c.sqv=(c.sqv||0)+(-420*(c.sq||0)-17*(c.sqv||0))*h;c.sq=Math.max(-.45,Math.min(.45,(c.sq||0)+c.sqv*h))}if(Math.abs(c.sq)<.002&&Math.abs(c.sqv)<.05){c.sq=0;c.sqv=0}}
 {const tg=c.gr?0:Math.max(-1,Math.min(1,c.vy/(CR.jv||1)))*.24,k=Math.min(1,dt*10);c.tilt=(c.tilt||0)+(tg-(c.tilt||0))*k;c.af=(c.af||0)+((c.gr?0:1)-(c.af||0))*Math.min(1,dt*16)}
 if(c.flip>0)c.flip=Math.max(0,c.flip-dt);if(c.boost>0)c.boost-=dt;if(CR.dCheer>0)CR.dCheer-=dt;if(CR.dSad>0)CR.dSad-=dt;
 crFx(dt);if((CR.hf=(CR.hf||0)+1)%6===0)crHud()}
function crFx(dt){const s=CR.sc;if(CR.shake>0)CR.shake-=dt;CR.pfx=CR.pfx.filter(p=>{p.t+=dt;if(p.vx!=null){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.gv||0)*dt}return p.t<p.life});
 // baca dumanı
 CR.smT=(CR.smT||0)-dt;if(CR.smT<=0){CR.smT=.18;for(const r of CR.roofs){if(r.ch>0&&!r.st&&Math.random()<.5){const X=r.x+r.w*(.15+r.ch*.6)+7*s;if(X-CR.cam>-40&&X-CR.cam<CR.W+40)CR.pfx.push({k:'smoke',x:X,y:r.y-34*s,vx:-14*s,vy:-26*s,t:0,life:2.4,r:4*s})}}}}
function crDust(x,y,n){const s=CR.sc;for(let i=0;i<n;i++)CR.pfx.push({k:'dust',x:x+(Math.random()-.5)*16*s,y:y-4*s,vx:(Math.random()-.6)*120*s,vy:-Math.random()*90*s,gv:200*s,t:0,life:.45+Math.random()*.25,r:(3+Math.random()*4)*s})}
function crAsk(){const ws=crPool(),w=ws[Math.random()*ws.length|0],opts=[w];
 for(let k=0;k<60&&opts.length<3;k++){const d=ws[Math.random()*ws.length|0];if(!opts.includes(d)&&!opts.some(o=>crShort(o.tr)===crShort(d.tr)))opts.push(d)}
 const list=shuffle(opts.slice());CR.quiz={w,list,done:false,t0:CR.t,y0:CR.cat.y};const p=$('crP');p.hidden=false;
 p.innerHTML=`<div class="crpt"><i id="crPt"></i></div><div class="crqw"><b lang="ko">${esc(w.ko)}${numTag(w)}</b><button class="say sm" type="button" id="crQsay" aria-label="Dinle">${SPK}</button></div>
  <div class="crqo">${list.map((o,i)=>`<button type="button" class="answer" data-i="${i}"><span>${esc(crShort(o.tr))}</span></button>`).join('')}</div>`;
 $('crQsay').onclick=e=>{e.stopPropagation();speak(w.ko,true)};
 p.querySelectorAll('[data-i]').forEach(b=>b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();crAnswer(list[+b.dataset.i])})}
function crAnswer(pick){const q=CR.quiz;if(!q||q.done)return;q.done=true;const ok=pick===q.w,p=$('crP'),c=CR.cat,s=CR.sc;
 p.querySelectorAll('[data-i]').forEach(x=>{const o=q.list[+x.dataset.i];x.disabled=true;x.classList.add(o===q.w?'ok':o===pick?'no':'dim')});
 if(ok){CR.fish++;CR.ok++;try{BGM.sfx('ok')}catch(er){}
  try{BGM.sfx('leap')}catch(er){}const r=CR.next;if(r){const wx=CR.cam+c.x,tx=Math.max(wx+30*s,r.x+Math.max(10*s,Math.min(26*s,r.w*.1))),ya=Math.min(c.y-50*s,r.y-70*s),v0=Math.sqrt(2*CR.g*Math.max(1,c.y-ya)),T=v0/CR.g+Math.sqrt(2*Math.max(1,r.y-ya)/CR.g);CR.dashUp=false;CR.dash=Math.max(-CR.v*.75,(tx-wx)/T-CR.v);c.gl=0;c.vy=-v0;c.land=r}
  c.flip=.7;c.sqv=-7;CR.pfx.push({k:'ring',x:CR.cam+c.x,y:c.y-4*s,vx:0,vy:0,t:0,life:.5});CR.shake=.12
  c.boost=.5;for(let i=0;i<14;i++)CR.pfx.push({k:'spark',x:CR.cam+c.x,y:c.y-30*s,vx:(Math.random()-.5)*260*s,vy:(Math.random()-.8)*220*s,gv:300*s,t:0,life:.8,r:3*s});
  CR.pfx.push({k:'ok',x:CR.cam+c.x,y:c.y-80*s,vx:0,vy:-40*s,t:0,life:1.1});CR.dCheer=1.4}
 else{try{BGM.sfx('no')}catch(er){}c.land=null;c.vy=Math.max(c.vy,260*s);c.gl=CR.g*1.7;CR.dash=0;CR.dashUp=false;CR.dSad=1.6;CR.pfx.push({k:'ans',x:CR.cam+c.x,y:c.y-80*s,vx:0,vy:-30*s,t:0,life:1.6,txt:(pick==null?(S.lang==='ko'?'시간 초과 · ':'Süre bitti · '):'')+'→ '+crShort(q.w.tr)})}
 crHud();setTimeout(()=>{if(CR.quiz===q){p.hidden=true;CR.quiz=null}},ok?650:1100)}
const CR_STAR='<svg viewBox="0 0 24 24" width="1em" height="1em" style="vertical-align:-.14em" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#f5c542" stroke="#a87b12" stroke-width="1.4" stroke-linejoin="round"/></svg>';
function crHud(){$('crDist').textContent=Math.floor(CR.cam/(40*CR.sc))+' m';$('crFish').innerHTML=CR_STAR+' '+CR.fish;$('crHp').hidden=true}
// Deongi: iki bina arasındaki çamaşır ipinde
function crDeongi(g,s){const ko=S.lang==='ko',X0=CR.W*.55-CR.cam,Y0=CR.H*.66-6*s;if(X0>-80*s)crDeongiAt(g,X0,Y0,s,(!CR.run||CR.t<2.6)?(ko?'타르친, 달 보러 가자!':'Tarçın, hadi Ay\'a koşalım!'):'',false);
 for(let i=0;i<CR.roofs.length-1;i++){const r=CR.roofs[i];if(!r.st)continue;const n=CR.roofs[i+1],ax=r.x+r.w-CR.cam,ay=r.y-30*s,bx=n.x-CR.cam,by=n.y-30*s;if(bx<-60||ax>CR.W+60)continue;
  const now=performance.now()/1000,sway=Math.sin(now*1.6)*4*s,mx=(ax+bx)/2,my=Math.max(ay,by)+4*s+sway;
  for(const [px,py] of [[ax,ay],[bx,by]]){crPen(g,'#9a6a45',3.2*s,px,py+30*s,px,py-6*s);crPen(g,'#6e4a33',1.2*s,px+1.1*s,py+29*s,px+.8*s,py-5*s)}
  g.save();g.lineCap='round';[[0,0,'#efe6d2',2.1,.95],[.7,-.6,'#c9b99a',1.1,.6],[-.5,.8,'#fffaf0',.9,.5]].forEach(([ox,oy,c,w,a])=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w*s;g.beginPath();g.moveTo(ax+ox,ay+oy);g.quadraticCurveTo(mx+ox*2,my+24*s+oy,bx+ox,by+oy);g.stroke()});g.restore();
  const pt=t=>{const u=1-t;return[u*u*ax+2*u*t*mx+t*t*bx,u*u*ay+2*u*t*(my+24*s)+t*t*by]};
  [['#e8453c',.2],['#3f8ad6',.32],['#f5c542',.68],['#fff',.8]].forEach(([col,t],k)=>{const [lx,ly]=pt(t),fl=Math.sin(now*3+k)*3*s;const F=()=>{g.beginPath();g.moveTo(lx-8*s,ly);g.lineTo(lx+8*s,ly);g.lineTo(lx+9*s+fl,ly+16*s);g.lineTo(lx-9*s+fl,ly+16*s);g.closePath()};g.save();g.fillStyle=col;F();g.fill();g.globalAlpha=.16;g.fillStyle='#3a2a20';g.beginPath();g.moveTo(lx+2*s,ly);g.lineTo(lx+8*s,ly);g.lineTo(lx+9*s+fl,ly+16*s);g.lineTo(lx+3*s+fl,ly+16*s);g.closePath();g.fill();g.globalAlpha=.55;g.strokeStyle=crDark(col);g.lineWidth=1.1*s;g.lineJoin='round';g.translate(.5*s,.4*s);F();g.stroke();g.restore()});
  const [dx,dy]=pt(.5);const LN=ko?{a:['점프! 맞히면 밀어 줄게!','여기야! 점프!','문제 낼게, 점프해!','같이 날아 보자!'],c:['잘했어!','최고야!','휙~ 날아가!'],d:['앗…!','아이고…!']}:{a:['Zıpla! Bilirsen iterim!','Buraya! Zıpla!','Soru geliyor, zıpla!','Hadi birlikte uçalım!'],c:['Aferin!','Süpersin!','Uç bakalım!'],d:['Eyvah…!','Ah hayır…!']};const li=r.st.li||0;
  let txt='';if(!r.st.done)txt=LN.a[li%LN.a.length];if(CR.dCheer>0&&r.st.done)txt=CR.cheerTxt=LN.c[li%LN.c.length];if(CR.dSad>0&&r.st.done)txt=LN.d[li%LN.d.length];
  const bob=CR.dCheer>0&&r.st.done?Math.abs(Math.sin(now*14))*-10*s:CR.dSad>0&&r.st.done?Math.sin(now*30)*2*s:0;
  crDeongiAt(g,dx,dy+4*s+bob,s*1.1,txt,false)}
 }
// 연필로 그은 듯한 선(두 번 겹쳐 긋기)과 같은 색의 진한 테두리
function crPen(g,c,w,x1,y1,x2,y2){g.save();g.lineCap='round';g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=.9;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.globalAlpha=.45;g.lineWidth=w*.6;g.beginPath();g.moveTo(x1+w*.35,y1+.5);g.lineTo(x2-w*.25,y2);g.stroke();g.restore()}
function crDark(c){const n=parseInt(c.slice(1).padEnd(6,c.slice(1)),16);if(c.length===4){const r=parseInt(c[1]+c[1],16),g=parseInt(c[2]+c[2],16),b=parseInt(c[3]+c[3],16);return`rgb(${r*.62|0},${g*.62|0},${b*.62|0})`}return`rgb(${(n>>16)*.62|0},${(n>>8&255)*.62|0},${(n&255)*.62|0})`}
function crCatPC(g,s,c){crCat(g,0,0,s,c)}
function crDraw(){const g=CR.g2,W=CR.W,H=CR.H,s=CR.sc;if(!g)return;
 // 아주 느린 기기(초당 24프레임 아래가 몇 초 이어질 때)에서만 결을 빼요
 crSky(g,W,H);
 if(!CR.far||CR.farH!==H){CR.far=crFar(H,s);CR.mid=crMid(H,s);CR.farH=H}
 crLayer(g,CR.far,CR.cam*.12,W,0);
 // uçan martılar
 const now=performance.now()/1000;g.strokeStyle='#1f2a5a';g.lineWidth=1.6;for(let i=0;i<4;i++){const bx=((i*311-CR.cam*.22-now*30*(1+i*.2))%(W+200)+W+200)%(W+200)-100,by=H*(.22+i*.06)+Math.sin(now*2+i)*6,f=Math.sin(now*8+i*2)*5*s;g.beginPath();g.moveTo(bx-9*s,by-f);g.quadraticCurveTo(bx-4*s,by-4*s,bx,by);g.quadraticCurveTo(bx+4*s,by-4*s,bx+9*s,by-f);g.stroke()}
 crLayer(g,CR.mid,CR.cam*.35,W,0);
 g.save();
 // kamera: atlayışta hafif yakınlaştırma + sarsıntı
 const want=CR.quiz&&!CR.quiz.done?1.12:1;CR.zoom=(CR.zoom||1)+(want-(CR.zoom||1))*.08;const c=CR.cat,cx=c.x,cy=c.y-30*s;
 if(CR.shake>0){g.translate((Math.random()-.5)*10*s*CR.shake*3,(Math.random()-.5)*10*s*CR.shake*3)}
 g.translate(cx,cy);g.scale(CR.zoom,CR.zoom);g.translate(-cx,-cy);
 {const L=g;
 for(const r of CR.roofs){const X=r.x-CR.cam;if(X>W+40||X+r.w<-40)continue;crBuilding(L,r,X,H,s)}
 for(const p of CR.pfx){if(p.k!=='smoke')continue;const a=1-p.t/p.life;L.fillStyle=`rgba(220,215,235,${a*.45})`;L.beginPath();L.arc(p.x-CR.cam,p.y,p.r*(1+p.t*1.6),0,7);L.fill()}
 crDeongi(L,s)}
 // hız çizgileri
 if(CR.v>380*s||c.boost>0){g.strokeStyle='#ffffff55';g.lineWidth=2;for(let i=0;i<5;i++){const ly=c.y-12*s-i*9*s,len=(30+((now*900+i*37)%40))*s;g.beginPath();g.moveTo(cx-30*s-len,ly);g.lineTo(cx-26*s,ly);g.stroke()}}
 
 for(const p of CR.pfx){if(p.k!=='ring')continue;const a=1-p.t/p.life,R=(10+p.t*90)*s;g.strokeStyle=`rgba(255,240,180,${a})`;g.lineWidth=3*a+1;g.beginPath();g.ellipse(p.x-CR.cam,p.y,R,R*.35,0,0,7);g.stroke()}
 for(const p of CR.pfx){if(p.k!=='dust')continue;const a=1-p.t/p.life;g.fillStyle=`rgba(240,225,200,${a*.8})`;g.beginPath();g.arc(p.x-CR.cam,p.y,p.r*(1+p.t),0,7);g.fill()}
 // kedi: squash & stretch, kenarda sallanma, düşerken dönme
 g.save();g.translate(cx,c.y-6*s);let sx=1,sy=1;if(c.sq>0){sx=1+c.sq*.5;sy=1-c.sq*.5}else if(c.sq<0){sx=1+c.sq*.4;sy=1-c.sq*.6}else if(!c.gr){const st=Math.max(-1,Math.min(1,-c.vy/(CR.jv||1)));sy=1+st*.08;sx=1-st*.06}
 if(c.teeter>0){const t=(1-c.teeter)*1.1,an=-.42*Math.exp(-3.2*t)*Math.cos(9*t),px=16*s;g.translate(px,6*s);g.rotate(an);g.translate(-px,-6*s)}if(c.flip>0){const p=1-c.flip/.7,e=p<.5?2*p*p:1-2*(1-p)*(1-p);g.translate(0,-22*s);g.rotate(-e*Math.PI*2);g.translate(0,22*s)}if(c.dead){g.translate(0,-20*s);g.rotate(c.rot);g.translate(0,20*s)}
 g.scale(sx,sy);crCatPC(g,s,c);g.restore();
 
 for(const p of CR.pfx){if(p.k==='peb'){g.fillStyle='#6b4a3a';g.fillRect(p.x-CR.cam-p.r,p.y-p.r,p.r*2,p.r*2)}
  else if(p.k==='phew'){const a=Math.min(1,(1-p.t/p.life)*2.2),sc=p.t<.15?.4+p.t/.15*.75:1.15-Math.min(.15,(p.t-.15)*.6);g.save();g.globalAlpha=a;g.translate(p.x-CR.cam,p.y);g.scale(sc,sc);g.font=`900 ${Math.max(18,24*s)}px "Nunito","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#2b2018';g.fillStyle='#fff3c4';const T=S.lang==='ko'?'휴~ 간신히!':'Az kalsın!';g.strokeText(T,0,0);g.fillText(T,0,0);g.restore()}
  else if(p.k==='spark'){const a=1-p.t/p.life;g.fillStyle=`rgba(255,213,74,${a})`;g.beginPath();g.arc(p.x-CR.cam,p.y,p.r,0,7);g.fill()}
  else if(p.k==='ok'||p.k==='ans'){const a=1-p.t/p.life;g.globalAlpha=a;g.font=`900 ${p.k==='ok'?26*s:17*s}px "Nunito",sans-serif`;g.textAlign='center';g.fillStyle=p.k==='ok'?'#ffd54a':'#ffb0a0';g.strokeStyle='#2b2018';g.lineWidth=3;const t=p.k==='ok'?'+1':p.txt;let tx=p.x-CR.cam;if(p.k==='ok'){const R=11*s,cx=tx-20*s,cy=p.y-9*s;g.beginPath();for(let i=0;i<10;i++){const an=-Math.PI/2+i*Math.PI/5,rr=i%2?R*.45:R;g.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr)}g.closePath();g.fill();g.stroke();tx+=10*s}g.strokeText(t,tx,p.y);g.fillText(t,tx,p.y);g.globalAlpha=1}}
 g.restore();
 // atlayışta vinyet
 if(CR.zoom>1.01){const a=(CR.zoom-1)/.12*.45,vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(10,10,40,0)');vg.addColorStop(1,`rgba(10,10,40,${a})`);g.fillStyle=vg;g.fillRect(0,0,W,H)}
 if(CR.cd>0){const n=Math.ceil(CR.cd),f=CR.cd-Math.floor(CR.cd);g.save();g.globalAlpha=Math.min(1,f*2);g.font=`900 ${80*s*(1+(1-f)*.4)}px "Nunito",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.strokeStyle='#2b2018';g.lineWidth=6;g.strokeText(n,W/2,H*.4);g.fillText(n,W/2,H*.4);g.restore()}}
// ---- olaylar ----
(()=>{const cv=$('crCv'),wr=cv&&cv.parentNode;if(!wr)return;
 wr.addEventListener('pointerdown',e=>{if(e.target.closest('button,.crov'))return;e.preventDefault();crJump()});
 wr.addEventListener('pointerup',()=>crRelease());wr.addEventListener('pointercancel',()=>crRelease());
 addEventListener('keydown',e=>{if(!CR.on||$('catrun').hidden)return;if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(!e.repeat)crJump()}});
 addEventListener('keyup',e=>{if(CR.on&&(e.code==='Space'||e.code==='ArrowUp'))crRelease()});
 const rz=()=>{if(CR.on&&!$('catrun').hidden){crRot90();crSize();if(!CR.run&&!CR.rotP&&!CR.over&&!$('crOv').hidden)crReset();crOrient()}};addEventListener('resize',rz);{let lo=innerWidth>innerHeight;addEventListener('resize',()=>{const L=innerWidth>innerHeight;if(L!==lo){lo=L;if(CR.on&&!$('catrun').hidden){crFixView();setTimeout(()=>{const ov=$('crOv');if(ov&&!ov.hidden&&CR.ovLast&&CR.over)crOverlay(CR.ovLast[0],CR.ovLast[1])},450)}if(!CR.on||$('catrun').hidden){if(CR.qt&&Date.now()-CR.qt<20000)setTimeout(crRelayout,350);crFixView()}}})}addEventListener('orientationchange',()=>{if(!CR.on||$('catrun').hidden)crFixView()});addEventListener('orientationchange',()=>{setTimeout(rz,120);setTimeout(rz,450);setTimeout(rz,900)});document.addEventListener('fullscreenchange',()=>setTimeout(rz,150));try{new ResizeObserver(rz).observe(wr)}catch(e){}
 document.addEventListener('visibilitychange',()=>{if(!CR.on)return;if(document.hidden){CR.mCal=CR.mus&&!CR.mus.paused&&!CR.run;crMus(false);if(CR.run&&!CR.over){CR.run=false;crOverlayPause()}}else if(CR.mCal)crMus(true)});
 $('crQuit').onclick=crQuit;{const q2=$('crRotQ');if(q2)q2.onclick=e=>{e.stopPropagation();crQuit()}}$('crQs').innerHTML=SPK;$('crQs').onclick=e=>{e.stopPropagation();speak($('crQs').dataset.say,true)}})();
function crOverlayPause(){const ko=S.lang==='ko',ov=$('crOv');ov.hidden=false;ov.innerHTML=`<div class="crcard"><h3>${ko?'일시 정지':'Duraklatıldı'}</h3><button class="primary" type="button" id="crRes">${ko?'계속':'Devam'} ▶</button></div>`;$('crRes').onclick=e=>{e.stopPropagation();ov.hidden=true;CR.run=true;CR.last=performance.now();crMus(true)}}

// Premium yazma konuları: şimdilik yalnızca ücretsiz deneme (3 deyim), gerisi kilitli
const YZT_PF=window.PREM&&PREM.yz?[{id:'sajaF',ic:'四',ko:'사자성어 전체',tr:'Tüm dörtlü deyimler',full:1,w:PREM.yz.saja},{id:'sokF',ic:'속',ko:'속담 전체',tr:'Tüm atasözleri',full:1,long:true,w:PREM.yz.sok},{id:'gwanF',ic:'관',ko:'관용구 전체',tr:'Tüm deyimler',full:1,long:true,w:PREM.yz.gwan}]:[];
const YZT_P=[{id:'saja',pic:'#saja',ko:'사자성어',tr:'Dörtlü deyimler (사자성어)',trial:10,w:[['일석이조','bir taşla iki kuş vurmak','一石二鳥'],['작심삼일','kararında üç gün durabilmek','作心三日'],['동문서답','sorulana alakasız cevap vermek','東問西答'],['대기만성','büyük yetenekler geç olgunlaşır','大器晩成'],['금시초문','ilk kez duyulan şey','今時初聞'],['이심전심','söylemeden anlaşmak, gönülden gönüle','以心傳心'],['견물생심','görünce canı çekmek','見物生心'],['십중팔구','büyük ihtimalle, onda sekiz dokuz','十中八九'],['자업자득','ne ekersen onu biçersin','自業自得'],['오리무중','her şeyin belirsiz olması, sis içinde','五里霧中']]},{id:'sok',ic:'속',long:true,ko:'속담',tr:'Atasözleri (속담)',trial:5,w:[['가는 말이 고와야 오는 말이 곱다','güzel söz söyleyen güzel söz işitir','giden söz güzel olmalı ki gelen söz de güzel olsun'],['금강산도 식후경','aç ayı oynamaz','Geumgang Dağı bile yemekten sonra seyredilir'],['시작이 반이다','başlamak bitirmenin yarısıdır','başlamak yarısıdır'],['티끌 모아 태산','damlaya damlaya göl olur','toz toplaya toplaya dağ olur'],['누워서 떡 먹기','çocuk oyuncağı, çok kolay olmak','yatarak ttok yemek']]},{id:'gwan',ic:'관',long:true,ko:'관용구',tr:'Deyimler (관용구)',trial:5,w:[['발이 넓다','çevresi geniş olmak','ayağı geniş olmak'],['귀가 얇다','her söze kanmak','kulağı ince olmak'],['입이 무겁다','ağzı sıkı olmak','ağzı ağır olmak'],['눈코 뜰 새 없다','başını kaşıyacak vakti olmamak','gözünü burnunu açacak vakti olmamak'],['미역국을 먹다','çuvallamak, başarısız olmak','yosun çorbası içmek']]}];
let YZTAB='free';
// konulara göre yazma kelimeleri
const YZT=[{id:'animals',pic:'강아지',ko:'동물',tr:'Hayvanlar',w:[['강아지','köpek yavrusu'],['고양이','kedi'],['토끼','tavşan'],['호랑이','kaplan'],['사자','aslan'],['코끼리','fil'],['원숭이','maymun'],['곰','ayı'],['여우','tilki'],['거북이','kaplumbağa'],['돼지','domuz'],['소','inek'],['말','at'],['양','koyun'],['닭','tavuk'],['오리','ördek'],['개구리','kurbağa'],['판다','panda'],['기린','zürafa'],['펭귄','penguen']]},
 {id:'food',pic:'#food',ko:'음식',tr:'Yiyecekler',w:[['밥','pilav, pişmiş pirinç'],['빵','ekmek'],['김치','kimçi'],['라면','ramen'],['떡볶이','tteokbokki (acılı pirinç keki)'],['비빔밥','bibimbap'],['김밥','kimbap'],['불고기','bulgogi'],['만두','mantı'],['국수','erişte'],['계란','yumurta'],['고기','et'],['생선','balık'],['우유','süt'],['물','su'],['커피','kahve'],['차','çay'],['주스','meyve suyu'],['케이크','pasta'],['아이스크림','dondurma']]},
 {id:'fruit',pic:'#fruit',ko:'과일·채소',tr:'Meyve ve Sebze',w:[['사과','elma'],['배','armut'],['포도','üzüm'],['딸기','çilek'],['수박','karpuz'],['바나나','muz'],['오렌지','portakal'],['복숭아','şeftali'],['레몬','limon'],['감','Trabzon hurması'],['토마토','domates'],['감자','patates'],['고구마','tatlı patates'],['당근','havuç'],['양파','soğan'],['마늘','sarımsak'],['오이','salatalık'],['배추','Çin lahanası'],['옥수수','mısır'],['버섯','mantar']]},
 {id:'family',pic:'#family',ko:'가족',tr:'Aile',w:[['가족','aile'],['엄마','anne'],['아빠','baba'],['어머니','anne (saygılı)'],['아버지','baba (saygılı)'],['할머니','büyükanne'],['할아버지','büyükbaba'],['형','ağabey (erkek söyler)'],['오빠','ağabey (kız söyler)'],['누나','abla (erkek söyler)'],['언니','abla (kız söyler)'],['동생','küçük kardeş'],['남동생','erkek kardeş (küçük)'],['여동생','kız kardeş (küçük)'],['아들','oğul'],['딸','kız evlat'],['아기','bebek'],['남편','koca'],['아내','eş, karı'],['삼촌','amca, dayı']]},
 {id:'body',pic:'#body',ko:'몸',tr:'Vücut',w:[['몸','vücut'],['머리','baş, kafa'],['머리카락','saç'],['얼굴','yüz'],['눈','göz'],['코','burun'],['입','ağız'],['귀','kulak'],['이','diş'],['목','boyun'],['어깨','omuz'],['팔','kol'],['손','el'],['손가락','parmak'],['배','karın'],['등','sırt'],['허리','bel'],['다리','bacak'],['무릎','diz'],['발','ayak']]},
 {id:'home',pic:'#home',ko:'집',tr:'Ev',w:[['집','ev'],['방','oda'],['문','kapı'],['창문','pencere'],['침대','yatak'],['의자','sandalye'],['책상','çalışma masası'],['식탁','yemek masası'],['소파','kanepe'],['냉장고','buzdolabı'],['텔레비전','televizyon'],['시계','saat'],['거울','ayna'],['컵','bardak'],['접시','tabak'],['숟가락','kaşık'],['젓가락','yemek çubuğu'],['화장실','tuvalet, banyo'],['부엌','mutfak'],['열쇠','anahtar']]},
 {id:'school',pic:'#school',ko:'학교',tr:'Okul',w:[['학교','okul'],['선생님','öğretmen'],['학생','öğrenci'],['친구','arkadaş'],['교실','sınıf'],['수업','ders'],['책','kitap'],['공책','defter'],['연필','kurşun kalem'],['볼펜','tükenmez kalem'],['지우개','silgi'],['가방','çanta'],['숙제','ödev'],['시험','sınav'],['사전','sözlük'],['칠판','yazı tahtası'],['질문','soru'],['대답','cevap'],['한국어','Korece'],['도서관','kütüphane']]},
 {id:'nature',pic:'#nature',ko:'날씨·자연',tr:'Hava ve Doğa',w:[['날씨','hava durumu'],['해','güneş'],['달','ay'],['별','yıldız'],['하늘','gökyüzü'],['구름','bulut'],['비','yağmur'],['눈','kar'],['바람','rüzgâr'],['무지개','gökkuşağı'],['산','dağ'],['바다','deniz'],['강','nehir'],['나무','ağaç'],['꽃','çiçek'],['돌','taş'],['봄','ilkbahar'],['여름','yaz'],['가을','sonbahar'],['겨울','kış']]}];
function startYaz(){YZ=null;show('yaz');$('yBody').hidden=true;$('yEnd').hidden=false;$('yCount').textContent='';$('yProg').style.width='0%';yzTopics($('yEnd'),startYaz)}
// ---------- 한글 글자 쓰기: 가갸거겨… (기본 140 · 쌍자음 50 · 겹모음 209) ----------
const HG_CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',HG_JU='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const HG_SETS={b:{rows:[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'],cols:[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'],tr:'Temel',ko:'기본'},d:{rows:[...'ㄲㄸㅃㅆㅉ'],cols:[...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'],tr:'Çift ünsüz',ko:'쌍자음'},c:{rows:[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'],cols:[...'ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'],tr:'Bileşik ünlü',ko:'겹모음'}};
const hgSyl=(c,v)=>String.fromCharCode(0xAC00+(HG_CH.indexOf(c)*21+HG_JU.indexOf(v))*28);
let HGSET='b';
const hgDone=ch=>!!(S.hgw&&S.hgw[ch]);
function hgCount(k){const s=HG_SETS[k];let n=0,t=0;s.rows.forEach(c=>s.cols.forEach(v=>{t++;if(hgDone(hgSyl(c,v)))n++}));return[n,t]}
function hgAll(){let n=0,t=0;for(const k in HG_SETS){const[a,b]=hgCount(k);n+=a;t+=b}return[n,t]}
function hgBoard(){const ko=S.lang==='ko',s=HG_SETS[HGSET];YZ=null;show('yaz');$('yBody').hidden=true;$('yEnd').hidden=false;$('yCount').textContent='';$('yProg').style.width='0%';
 const[n,t]=hgCount(HGSET);
 $('yEnd').innerHTML=`<div class="hcard hgcard"><h3>${ko?'한글 글자 쓰기':'Hangıl harf yazma'}</h3><p class="ysub">${ko?'줄을 누르면 한 줄씩, 글자를 누르면 그 글자부터 써요':'Bir satıra dokun: satırı yaz · bir harfe dokun: oradan başla'}</p>
  <div class="ytabs hgtabs">${Object.keys(HG_SETS).map(k=>{const[a,b]=hgCount(k);return `<button type="button" data-hgs="${k}" class="${k===HGSET?'on':''}">${ko?HG_SETS[k].ko:HG_SETS[k].tr}<small>${a}/${b}</small></button>`}).join('')}</div>
  <div class="hgwrap"><table class="hgt" lang="ko"><thead><tr><th></th>${s.cols.map(v=>`<th>${v}</th>`).join('')}</tr></thead><tbody>
  ${s.rows.map((c,r)=>{const all=s.cols.every(v=>hgDone(hgSyl(c,v)));return `<tr><th><button type="button" class="hgrow${all?' ok':''}" data-hr="${r}">${c}</button></th>${s.cols.map((v,j)=>{const ch=hgSyl(c,v);return `<td><button type="button" class="hgc${hgDone(ch)?' ok':''}" data-hr="${r}" data-hj="${j}">${ch}</button></td>`}).join('')}</tr>`}).join('')}</tbody></table></div>
  <p class="hgnum">${n} / ${t} ${ko?'자 완료':'harf tamam'}</p>
  <button class="primary" type="button" id="hgGo">✍️ ${ko?'이어서 쓰기':'Kaldığın yerden yaz'}</button></div>`;
 $('yEnd').querySelectorAll('[data-hgs]').forEach(b=>b.onclick=()=>{HGSET=b.dataset.hgs;hgBoard()});
 $('yEnd').querySelectorAll('[data-hr]').forEach(b=>b.onclick=()=>hgStart(HGSET,+b.dataset.hr,b.dataset.hj?+b.dataset.hj:0));
 $('hgGo').onclick=()=>{const r=s.rows.findIndex(c=>!s.cols.every(v=>hgDone(hgSyl(c,v))));if(r<0){hgStart(HGSET,0,0);return}const j=s.cols.findIndex(v=>!hgDone(hgSyl(s.rows[r],v)));hgStart(HGSET,r,Math.max(0,j))}}
function hgStart(k,r,j){const s=HG_SETS[k],c=s.rows[r];
 const list=s.cols.slice(j).map(v=>{const ch=hgSyl(c,v);return{id:'hg_'+ch,ko:ch,tr:c+' + '+v}});
 YZ={list,i:0,stage:0,score:0,topic:{id:'hg_'+k,hg:true,set:k,row:r}};show('yaz');$('yCount').textContent='';$('yProg').style.width='0%';$('yBody').hidden=false;$('yEnd').hidden=true;
 const go=()=>{if(YZ&&YZ.list===list)renderYaz()};try{document.fonts.load('800 80px "Noto Sans KR"').then(go,go)}catch(e){go()}}
function hgEnd(){const ko=S.lang==='ko',tp=YZ.topic,s=HG_SETS[tp.set],nx=tp.row+1<s.rows.length?tp.row+1:-1,sc=YZ.score;if(sc)gain(sc);played=true;save();
 $('yProg').style.width='100%';$('yBody').hidden=true;$('yEnd').hidden=false;yzRot();
 $('yEnd').innerHTML=`<div class="hcard yend done"><div class="rmini">${art()}</div><h3>${ko?'한 줄 완성!':'Satır tamam!'}</h3><div class="ywords">${YZ.list.map(w=>`<span lang="ko">${esc(w.ko)}</span>`).join('')}</div><p>+${sc} ${ko?'양분':'besin'}</p></div>
  <div class="hbtns"><button class="secondary" type="button" id="hgB">${ko?'글자표':'Harf tablosu'}</button>${nx>=0?`<button class="primary" type="button" id="hgN">${ko?'다음 줄':'Sonraki satır'}: <span lang="ko">${s.rows[nx]}</span> →</button>`:''}</div>`;
 $('hgB').onclick=hgBoard;if(nx>=0)$('hgN').onclick=()=>hgStart(tp.set,nx,0)}
function yzTopics(el,again){const ko=S.lang==='ko',tab=el.id==='tabWrite';
 el.innerHTML=`<div class="hcard ytopics${tab?' ytab':''}"><h3${tab?' class="hph"':''}>${tab?(ko?'쓰기':'Yazma'):(ko?'주제 고르기':'Konu seç')}</h3><p class="ysub">${ko?'회색 글씨 위에 단어를 따라 써 보세요':'Kelimeyi gri harflerin üzerinden yaz'}</p>
  <p class="ytip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z"/><path d="M13.5 7l3.5 3.5"/></svg><span>${standalone?(ko?'태블릿·터치펜을 쓰면 더 편하게 쓸 수 있어요':'Tablet ve kalemle daha rahat yazarsın'):(ko?'쓰기를 시작하면 가로 화면으로 바뀌어요. 폰을 옆으로 눕혀서 쓰세요':'Yazma yan ekranda açılır. Telefonunu yan çevirip yaz.')}</span></p>
  <div class="ytabs"><button type="button" data-ytab="free" class="${YZTAB==='free'?'on':''}">${ko?'무료':'Ücretsiz'}</button><button type="button" data-ytab="prem" class="${YZTAB==='prem'?'on':''}">⭐ ${ko?'프리미엄':'Premium'}</button></div>
  ${YZTAB==='free'?`<button class="hgbig" type="button" data-hg="1"><span class="hgi" lang="ko">가</span><span><b>${ko?'한글 글자 쓰기':'Hangıl harf yazma'}</b></span><span class="hgp">${hgAll()[0]}/${hgAll()[1]}</span></button><p class="msec">${ko?'단어 쓰기':'Kelime yazma'}</p><div class="ytgrid">${YZT.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti">${YZPIC[tp.pic]||''}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>${tp.w.length} ${ko?'단어':'kelime'}</small></button>`).join('')}</div>`
  :`<div class="ytgrid">${YZT_P.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti ytsj">${tp.ic||'四'}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>🆓 ${ko?`무료 체험 ${tp.trial}개`:`Ücretsiz deneme · ${tp.trial}`}</small></button>`).join('')}
   ${YZT_PF.length?YZT_PF.map(tp=>`<button class="ytbtn" type="button" data-yt="${tp.id}"><span class="yti ytsj">${tp.ic}</span><b>${esc(ko?tp.ko:tp.tr)}</b><small>⭐ ${tp.w.length} · Premium</small></button>`).join(''):`<div class="ytbtn ylock"><span class="yti ytsj">🔒</span><b>${ko?'사자성어 전체':'Tüm dörtlü deyimler'}</b><small>${ko?'103개 · 체험 코드로 열기':'103 · Deneme koduyla aç'}</small></div>
   <div class="ytbtn ylock"><span class="yti ytsj">🔒</span><b>${ko?'속담 전체':'Tüm atasözleri'}</b><small>${ko?'150개 · 체험 코드로 열기':'150 · Deneme koduyla aç'}</small></div>
   <div class="ytbtn ylock"><span class="yti ytsj">🔒</span><b>${ko?'관용구 전체':'Tüm deyimler'}</b><small>${ko?'250개 · 체험 코드로 열기':'250 · Deneme koduyla aç'}</small></div>`}
   <div class="ytbtn ylock yteach"><span class="yti ytsj">👩‍🏫</span><b>${ko?'선생님 첨삭':'Öğretmen düzeltmesi'}</b><small>${ko?'곧 공개':'Yakında'}</small></div></div>
   <p class="ysub" style="margin-top:8px">${ko?'그림으로 뜻을 익히고 따라 써 보세요':'Resimle anlamını öğren, sonra yaz'}</p><p class="ytip" style="margin-top:6px">📱 ${ko?'사자성어·속담·관용구는 한 번에 가로로 써요. 태블릿 같은 큰 화면에서 하는 걸 추천해요!':'Deyim ve atasözlerini tek seferde, yatay yazarsın. Tablet gibi büyük bir ekranda yapmanı öneririz!'}</p>`}</div>`;
 el.querySelectorAll('[data-ytab]').forEach(b=>b.onclick=()=>{YZTAB=b.dataset.ytab;again()});
 el.querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>startYazTopic(b.dataset.yt));{const h=el.querySelector('[data-hg]');if(h)h.onclick=hgBoard}}
function startYazTopic(id){const tp=YZT.find(x=>x.id===id)||YZT_P.find(x=>x.id===id)||YZT_PF.find(x=>x.id===id);if(!tp)return;
 let list=(tp.trial?(x=>x):shuffle)(tp.w.map(([k,m,hz])=>tp.long?{id:'yz_'+k,ko:k,tr:m,lit:hz}:{id:'yz_'+k,ko:k,tr:m,hz}));if(tp.full)list=list.slice(0,10);
 YZ={list,i:0,stage:0,score:0,topic:tp};show('yaz');$('yCount').textContent='';$('yProg').style.width='0%';const go=()=>{if(YZ&&YZ.list===list)renderYaz()};$('yBody').hidden=false;$('yEnd').hidden=true;try{document.fonts.load('800 80px "Noto Sans KR"').then(go,go)}catch(e){go()}}
function yzSize(){const pad=$('yPad');return{W:Math.max(200,pad.clientWidth),H:Math.max(90,pad.clientHeight)}}
// 쓰기를 시작하면 가로로: 휴대폰이 세로여도 화면을 90° 돌려 칸을 크게 (지붕 고양이와 같은 방식). 폰을 직접 눕히면 그대로 가로
function yzRot(){const el=$('yaz');if(!el)return;const w=!!(YZ&&YZ.list&&!el.hidden&&!$('yBody').hidden),p=w&&innerHeight>innerWidth&&(innerWidth<=600||matchMedia('(any-pointer:coarse)').matches);
 if(w!==!!window.__yzL){window.__yzL=w;if(w)crLand();else try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}}
 el.classList.toggle('r90',p);el.classList.toggle('r90b',p&&innerWidth>600);if(p){el.style.width=innerHeight+'px';el.style.height=innerWidth+'px'}else{el.style.width='';el.style.height=''}}
function renderYaz(){const ko=S.lang==='ko',w=YZ.list[YZ.i],word=sayText(w);
 $('yCount').textContent=`${YZ.i+1} / ${YZ.list.length}`;$('yProg').style.width=(YZ.i/YZ.list.length*100)+'%';
 $('yMean').textContent=w.tr;if(w.lit)$('yMean').insertAdjacentHTML('afterbegin',`<small class="qlit">(${esc(w.lit)})</small>`);if(w.hz)$('yMean').insertAdjacentHTML('beforeend',`<small class="qhz" lang="zh-Hant">${esc(w.hz)}</small>`);if(w.full)$('yMean').innerHTML=`<span class="ysok" lang="ko">${w.full.split(' ').map((x,j)=>j===w.part?`<b>${esc(x)}</b>`:esc(x)).join(' ')}</span>${w.lit?`<small class="qlit">(${esc(w.lit)})</small>`:''}<small>${esc(w.tr)}</small>`;{const big=YZSAJA[word]||(typeof SOKPIC!=='undefined'?SOKPIC[word]:'');$('yPic').innerHTML=big||YZPIC[word]||'';$('yPic').hidden=!(big||YZPIC[word]);$('yPic').classList.toggle('ycomic',!!big);$('yPic').closest('.ymean').classList.toggle('ycol',!!big)}$('yStep').textContent=(yzRowMode()&&Math.min(innerWidth,innerHeight)<600?(ko?'📱 태블릿 같은 큰 화면이나 가로 화면에서 쓰면 더 편해요 · ':'📱 Tablet gibi büyük bir ekranda ya da yatay ekranda yazmak daha rahat · '):'')+(ko?'회색 글씨를 따라 쓰고 「다음」을 눌러요':'Gri harflerin üzerinden yaz, sonra \'Sonraki\'ye bas');
 $('yFb').textContent='';$('yFb').className='hfb';
 $('yClear').textContent=ko?'지우기':'Sil';$('ySkip').textContent=ko?'다음 →':'Sonraki →';
 $('yBody').hidden=false;$('yEnd').hidden=true;$('ySay').innerHTML=SPK;yzRot();
 yvBtn();requestAnimationFrame(()=>{yzSetup(word);if(!YZ.stage)setTimeout(()=>{try{speak(word,true);sayOn($('ySay'))}catch(e){}},200)})}
function yzRowMode(){return!!(YZ&&YZ.topic&&(YZ.topic.long||YZ.topic.id==='saja'))}
function yzSetup(word){const{W,H}=yzSize(),dpr=Math.min(3,window.devicePixelRatio||1),g=$('yGuide'),ink=$('yInk');
 [g,ink].forEach(c=>{c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)});
 // her hece kendi karesinde (Kore yazı defteri gibi): yatayda tek sıra, dikeyde 3+ hecede 2'şerli satırlar
 const chars=[...word],n=chars.length,gap=Math.max(6,Math.min(W,H)*.025);let S,boxes,wrapped=false;
 if(yzRowMode()){// 가로쓰기: 사자성어·속담은 한 번에, 어절 단위로 줄을 나눠 가로로
  const ws=word.split(' '),SP=.45;let best=null;
  for(let R=1;R<=Math.min(5,ws.length);R++){const tot=ws.reduce((s,x)=>s+x.length,0);let cap=Math.ceil(tot/R),lines;
   for(;;){lines=[[]];let u=0;ws.forEach(x=>{if(u&&u+x.length>cap){lines.push([]);u=0}lines[lines.length-1].push(x);u+=x.length});if(lines.length<=R)break;cap++}
   const lu=l=>l.reduce((s,x)=>s+x.length,0)+SP*(l.length-1),mu=Math.max(...lines.map(lu)),cells=Math.max(...lines.map(l=>l.reduce((s,x)=>s+x.length,0)));
   const s=Math.min((W-gap*(cells+1))/mu,(H-gap*(lines.length+1))/lines.length,W*.4);if(!best||s>best.s)best={s,lines}}
  S=best.s;wrapped=best.lines.length>1&&W<H;const L=best.lines,oy=(H-(L.length*S+(L.length-1)*gap))/2;boxes=[];
  L.forEach((l,r)=>{const cells=l.reduce((s,x)=>s+x.length,0),w=cells*S+(cells-1)*gap+(l.length-1)*(S*SP);let x=(W-w)/2;const y=oy+r*(S+gap);
   l.forEach((wd,j)=>{if(j){boxes.push({x,y,s:0,sp:1});x+=S*SP}else if(r)boxes.push({x,y,s:0,sp:1});[...wd].forEach((c,q)=>{boxes.push({x,y,s:S});x+=S+gap})})})}
 else{const cols=(W/H>1.25||n<=2)?n:Math.min(n,2),rows=Math.ceil(n/cols);wrapped=cols<n;S=Math.min((W-gap*(cols+1))/cols,(H-gap*(rows+1))/rows);const oy=(H-(rows*S+(rows-1)*gap))/2;
  boxes=chars.map((ch,k)=>{const r=Math.floor(k/cols),inRow=Math.min(cols,n-r*cols),rx=(W-(inRow*S+(inRow-1)*gap))/2;return{x:rx+(k-r*cols)*(S+gap),y:oy+r*(S+gap),s:S}})}
 const fs=S*.8,font=`800 ${fs}px "Noto Sans KR","Noto Sans CJK KR",sans-serif`,m=document.createElement('canvas').getContext('2d');m.font=font;
 const pos=chars.map((ch,k)=>{const b=boxes[k];if(!b.s)return[b.x,b.y];const mt=m.measureText(ch),asc=mt.actualBoundingBoxAscent||fs*.8,desc=mt.actualBoundingBoxDescent||0;
  return[b.x+(b.s-mt.width)/2,b.y+b.s/2+(asc-desc)/2]});
 YZ.cur={word,chars,fs,font,boxes,pos,W,H,dpr,done:chars.map((ch,k)=>!boxes[k].s),complete:false,lw:Math.max(3.5,fs*.055)};
 ink.getContext('2d').clearRect(0,0,W,H);yvInit();yzDrawGuide();
 if(wrapped&&!standalone&&!S.yzHelp)$('yFb').textContent=L2('Telefonu yan çevirirsen kutular büyür','폰을 가로로 돌리면 칸이 더 커져요')}
// ---------- 획순 도움: heceyi vuruş çizgilerine böler (kutular tools/vurus/fit.py ile Noto Sans KR'den ölçüldü) ----------
const YV_BOX={"ㅘ0":[18,16,56,46,11,50,61,71,74,4,89,86],"ㅘ1":[19,13,55,36,11,41,63,53,75,6,87,62,25,65,75,91],"ㅙ0":[17,16,47,47,10,52,52,70,63,6,81,84],"ㅙ1":[18,14,47,38,11,41,53,53,63,8,81,61,28,66,82,91],"ㅚ0":[20,16,58,47,13,50,64,71,78,11,78,89],"ㅚ1":[21,13,57,36,12,42,65,52,78,10,78,66,28,64,78,91],"ㅝ0":[20,12,57,38,12,55,64,87,52,12,79,90],"ㅝ1":[21,12,56,32,8,45,65,61,54,12,78,68,26,66,79,91],"ㅞ0":[18,15,47,38,9,53,53,83,47,12,81,89],"ㅞ1":[18,12,48,33,11,47,54,58,48,11,81,70,28,68,81,91],"ㅟ0":[21,13,57,39,14,56,63,87,79,11,79,89],"ㅟ1":[21,12,57,34,12,48,66,65,78,10,78,69,26,66,78,91],"ㅢ0":[20,16,58,46,12,70,75,70,78,11,78,88],"ㅢ1":[21,12,56,36,12,52,65,52,78,11,78,66,27,65,78,91],"ㅏ0":[16,16,51,68,74,4,90,83],"ㅏ1":[17,14,52,48,74,6,87,55,26,63,75,91],"ㅐ0":[16,17,44,68,61,4,81,83],"ㅐ1":[17,14,45,48,61,7,81,56,30,63,81,91],"ㅑ0":[16,16,51,68,74,-1,88,88],"ㅑ1":[16,14,51,47,74,1,87,60,26,62,75,91],"ㅒ0":[16,17,44,68,61,1,82,87],"ㅒ1":[17,14,45,48,61,4,81,58,29,64,81,91],"ㅓ0":[17,15,51,69,56,-1,79,82],"ㅓ1":[17,14,51,49,56,6,79,53,29,63,79,91],"ㅔ0":[16,17,44,68,46,2,82,83],"ㅔ1":[17,14,44,49,45,6,81,55,30,63,81,91],"ㅕ0":[17,15,51,69,56,0,79,81],"ㅕ1":[17,13,51,50,56,3,79,58,29,63,79,91],"ㅖ0":[16,17,44,68,48,2,82,83],"ㅖ1":[17,14,45,50,49,5,81,57,30,64,81,91],"ㅗ0":[23,15,77,52,14,57,85,80],"ㅗ1":[23,10,76,35,13,38,86,51,23,64,76,90],"ㅛ0":[23,15,78,52,7,57,93,81],"ㅛ1":[23,9,76,34,7,37,91,52,23,64,76,90],"ㅜ0":[23,10,77,39,13,57,86,88],"ㅜ1":[23,10,76,35,13,49,86,64,23,64,76,90],"ㅠ0":[23,10,77,39,3,57,96,88],"ㅠ1":[23,9,76,35,7,49,93,63,23,64,76,90],"ㅡ0":[23,15,77,53,14,80,85,80],"ㅡ1":[23,9,76,35,14,50,85,50,23,64,76,90],"ㅣ0":[18,16,54,68,78,12,78,88],"ㅣ1":[18,14,53,48,78,9,78,65,28,63,79,91]};
const YV_MIX={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜw','ㅞ':'ㅜW','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'},YV_J2={'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
// ünlünün soluna gelen ㄱ/ㅋ eğik yazılır; w, W = ㅝ/ㅞ içindeki ㅓ/ㅔ (kısa çizgi ㅜ'nun altında)
const YV_X={g:[GK(20,76,24,90,24)],k:[GK(20,76,24,90,24),[[24,54],[72,52]]],G:[GK(8,46,24,88,10),GK(54,92,24,88,56)],w:[[[0,78],[100,78]],[[100,0],[100,100]]],W:[[[0,78],[50,78]],[[50,4],[50,96]],[[100,0],[100,100]]]};
function yvStrokes(ch){const n=ch.charCodeAt(0)-0xAC00;if(!(n>=0&&n<11172))return[];const c=HG_CH[Math.floor(n/588)],v=HG_JU[Math.floor(n%588/28)],j=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'][n%28],b=YV_BOX[v+(j?1:0)],up=x=>x==='ㅎ'||x==='ㅊ'?6:0;
 const side='ㅏㅐㅑㅒㅓㅔㅕㅖㅣ'.includes(v),P=[[side&&c==='ㄱ'?'g':side&&c==='ㅋ'?'k':side&&c==='ㄲ'?'G':c,[b[0],b[1]-up(c),b[2],b[3]+(up(c)?2:0)]],...[...(YV_MIX[v]||v)].map((x,i)=>[x,b.slice(4+4*i,8+4*i)])];
 if(j){const q=b.slice(-4),two=YV_J2[j];if(two){const w=(q[2]-q[0]+6)/2;P.push([two[0],[q[0]-6,q[1],q[0]-6+w,q[3]]],[two[1],[q[2]+6-w,q[1],q[2]+6,q[3]]])}else P.push([j,[q[0],q[1]-up(j)/2,q[2],q[3]+up(j)/2]])}
 return yvMid(P.flatMap(([k,[x0,y0,x1,y1]])=>{const st=YV_X[k]||STK[k],a=st.flat(),lx=Math.min(...a.map(q=>q[0])),ly=Math.min(...a.map(q=>q[1])),w=Math.max(...a.map(q=>q[0]))-lx||1,h=Math.max(...a.map(q=>q[1]))-ly||1;
  return st.map(p=>p.map(([x,y])=>[x0+(x-lx)/w*(x1-x0),y0+(y-ly)/h*(y1-y0)]))}))}
// heceyi karenin tam ortasına al, taşıyorsa küçült (kalın çizgi de kare içinde kalsın)
function yvMid(st){const a=st.flat(),X=a.map(q=>q[0]),Y=a.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),k=Math.min(1,84/Math.max(x1-x0,y1-y0,1));return st.map(p=>p.map(([x,y])=>[50+(x-(x0+x1)/2)*k,50+(y-(y0+y1)/2)*k]))}
const yvPx=(b,p)=>p.map(([x,y])=>[b.x+b.s*(.04+x*.0092),b.y+b.s*(.04+y*.0092)]);
// vuruş sırası her zaman denetlenir; numara ve ok yalnızca yardım açıkken (ya da aynı çizgide 3 yanlıştan sonra) görünür
const yvSee=h=>S.yzHelp||h.miss>=3;
function yvInit(){const c=YZ.cur;c.h={st:c.chars.map((ch,k)=>c.boxes[k].s?yvStrokes(ch):[]),k:0,i:0,acc:[],miss:0},c.done=c.chars.map((ch,k)=>!c.h.st[k].length),yvSkip();yvHint();yvBtn()}
function yvSkip(){const h=YZ.cur.h;while(h.k<h.st.length&&h.i>=h.st[h.k].length){h.k++;h.i=0}}
function yvBtn(){const b=$('yHelpT'),on=!!S.yzHelp;b.setAttribute('aria-pressed',on);$('yaz').classList.toggle('yh',on);b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="4.6"/><path d="M6 11v5a3 3 0 0 0 3 3h10M15.5 15.5 19 19l-3.5 3.5"/></svg><span>${L2('Çizgi sırası','획순 도움')}</span><i></i>`}
function yvHint(){const c=YZ.cur,h=c.h,el=$('yHint');if(!h||h.k>=h.st.length||!yvSee(h)){el.innerHTML='';return}
 const b=c.boxes[h.k];let p=yvPx(b,h.st[h.k][h.i]);const shut=CLOSED(p);if(shut)p=p.slice(0,-4);const L=plen(p),R=Math.max(10,Math.min(17,b.s*.05)),lw=Math.max(2.5,b.s*.016),A=Math.min(lw*3.4,L*.45),e=p[p.length-1],q=p[p.length-2],an=Math.atan2(e[1]-q[1],e[0]-q[0]),s=p[0],a0=Math.atan2(p[1][1]-s[1],p[1][0]-s[0]);
 // kısa vuruşta numara çizgiyi kapatmasın: biraz geriye al
 const bk=shut||L<R*3.2?R+lw*1.5:0,nx=Math.max(R+1,Math.min(c.W-R-1,s[0]-Math.cos(a0)*bk*(shut?-.9:1))),ny=Math.max(R+1,Math.min(c.H-R-1,s[1]-(shut?R*.9:Math.sin(a0)*bk))),hd=[-2.5,2.5].map(t=>[e[0]+A*Math.cos(an+t),e[1]+A*Math.sin(an+t)]);
 el.setAttribute('viewBox',`0 0 ${c.W} ${c.H}`);el.style.width=c.W+'px';el.style.height=c.H+'px';const d=pd(p),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 el.innerHTML=`<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${d}" stroke="#fff" stroke-width="${lw*2.6}" opacity=".85"/><path d="${d}" stroke="#0b4da2" stroke-width="${lw}"/><path d="${pd([hd[0],e,hd[1]])}" stroke="#0b4da2" stroke-width="${lw*1.25}"/></g>${still?'':`<circle r="${lw*1.9}" fill="#d8202f"><animateMotion dur="${(1+L/420).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`}<circle cx="${nx}" cy="${ny}" r="${R}" fill="#d8202f" stroke="#fff" stroke-width="2"/><text x="${nx}" y="${ny}" dy=".36em" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif" font-weight="900" font-size="${R*1.25}">${h.i+1}</text>`}
// parmak çizgisi: noktaların ortasından geçen yumuşak eğri (i: çizilecek parça, son parça uca kadar)
function inkSeg(x,p,i){if(p.length<2)return;const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],n=p.length;x.lineWidth=p[Math.min(i,n-1)][2];x.beginPath();if(i<n){const a=i<2?p[0]:m(p[i-2],p[i-1]),c=p[i-1],b=m(p[i-1],p[i]);x.moveTo(a[0],a[1]);x.quadraticCurveTo(c[0],c[1],b[0],b[1])}else{const a=m(p[n-2],p[n-1]);x.moveTo(a[0],a[1]);x.lineTo(p[n-1][0],p[n-1][1])}x.stroke()}
function yvInk(){const c=YZ.cur,x=$('yInk').getContext('2d');x.clearRect(0,0,c.W,c.H);x.strokeStyle='#2b2b2b';x.lineCap=x.lineJoin='round';c.h.acc.forEach(p=>{for(let i=1;i<=p.length;i++)inkSeg(x,p,i)})}
function yvUp(pts){const c=YZ.cur,h=c.h;if(!h||h.k>=h.st.length)return;const b=c.boxes[h.k],T=h.st[h.k][h.i],U=pts.map(q=>[((q[0]-b.x)/b.s-.04)/.0092,((q[1]-b.y)/b.s-.04)/.0092]),n=h.st[h.k].length,fb=(t,k)=>{$('yFb').textContent=t;$('yFb').className='hfb'+(k?' '+k:'')};
 const D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),tl=b.s<130?30:22,shut=CLOSED(T),E=T[T.length-1],e=U[U.length-1],ok=U.length>1&&(shut||D(U[0],T[0])<tl&&D(e,E)<tl)&&strokeOk(U,T,1,true);
 if(!ok){yvInk();h.miss++;const rev=!shut&&U.length>1&&D(U[0],E)<tl&&D(e,T[0])<tl;
  if(!S.yzHelp){const sira=!rev&&U.length>1&&h.st[h.k].slice(h.i+1).some(V=>(CLOSED(V)||D(U[0],V[0])<tl&&D(e,V[V.length-1])<tl)&&strokeOk(U,V,1,true));if(h.miss===3){yzDrawGuide();yvHint()}
   fb(h.miss>=3?L2('Numaradan başla, oku takip et','숫자에서 시작해 화살표를 따라 써요'):rev?L2('Yön ters! Diğer uçtan başla','방향이 반대예요! 반대쪽 끝에서 시작해요'):sira?L2('Sıra farklı! Önce yazılacak başka bir çizgi var','순서가 달라요! 먼저 쓸 획이 있어요'):L2('Tekrar dene! Gri çizginin üzerinden yaz','다시 한번! 회색 획을 따라 써요'),'no');return}
  fb(rev?L2('Yön ters! Oku takip et','방향이 반대예요! 화살표를 따라가요'):L2('Tekrar dene! Numaradan başla','다시 한번! 숫자에서 시작해요'),'no');return}
 h.acc.push(pts);h.miss=0;h.i++;const k0=h.k;if(h.i>=n)c.done[k0]=true;yvSkip();yzDrawGuide();yvHint();
 if(h.k>=h.st.length){c.complete=true;try{BGM.sfx('ok');speak(c.word,true);sayOn($('ySay'))}catch(x){}fb(L2("Harika! ✨ Şimdi 'Sonraki'ye bas",'잘 썼어요! ✨ 「다음」을 눌러요'),'ok')}
 else if(h.k!==k0){try{BGM.sfx('ok')}catch(x){}fb(L2('Güzel! Sıradaki hece','좋아요! 다음 글자예요'),'ok')}else fb(L2(`Güzel! Sıradaki çizgi (${h.i+1}/${n})`,`좋아요! 다음 획 (${h.i+1}/${n})`))}
function yzDrawGuide(){const c=YZ.cur,g=$('yGuide').getContext('2d');g.clearRect(0,0,c.W,c.H);
 c.boxes.forEach((b,k)=>{if(!b.s)return;const r=Math.min(14,b.s*.08);g.fillStyle='#fff';g.strokeStyle=c.done[k]?'rgba(120,100,60,.55)':'rgba(160,130,80,.45)';g.lineWidth=2;
  g.beginPath();g.roundRect?g.roundRect(b.x,b.y,b.s,b.s,r):g.rect(b.x,b.y,b.s,b.s);g.fill();g.stroke();
  g.strokeStyle='rgba(160,130,80,.25)';g.lineWidth=1.2;g.setLineDash([5,5]);g.beginPath();g.moveTo(b.x+b.s/2,b.y+6);g.lineTo(b.x+b.s/2,b.y+b.s-6);g.moveTo(b.x+6,b.y+b.s/2);g.lineTo(b.x+b.s-6,b.y+b.s/2);g.stroke();g.setLineDash([]);
  if(c.done[k]){g.fillStyle='#3f8a5a';g.font=`900 ${Math.max(14,b.s*.14)}px sans-serif`;g.textBaseline='top';g.fillText('✓',b.x+b.s-b.s*.16,b.y+b.s*.03)}});
 if(c.h){g.lineCap=g.lineJoin='round';c.h.st.forEach((st,k)=>st.forEach((s,i)=>{const b=c.boxes[k],ok=k<c.h.k||k===c.h.k&&i<c.h.i,now=k===c.h.k&&i===c.h.i&&yvSee(c.h);g.strokeStyle=ok?'#cfe8d8':now?'#c3daf6':'#dcdcdc';g.lineWidth=b.s*.082;g.beginPath();yvPx(b,s).forEach((q,z)=>z?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}))}
 // çizgisi olmayan işaretler (rakam, noktalama) yazı tipiyle
 g.font=c.font;g.textBaseline='alphabetic';
 c.chars.forEach((ch,k)=>{if(!c.boxes[k].s||c.h&&c.h.st[k].length)return;g.fillStyle='rgba(70,70,70,.28)';g.fillText(ch,c.pos[k][0],c.pos[k][1])})}
function yzNext(){YZ.stage=0;YZ.i++;if(YZ.i>=YZ.list.length)yzFinish();else renderYaz()}
function yzFinish(){if(YZ.topic&&YZ.topic.hg){hgEnd();return}const ko=S.lang==='ko',n=YZ.list.length,sc=YZ.score;try{JR.add('yz',n)}catch(e){}$('yProg').style.width='100%';
 if(sc)gain(sc);played=true;save();try{gcEv('tr/yaz/'+(YZ.topic?YZ.topic.id:'x'))}catch(e){}try{ONB.onFinish()}catch(e){}
 const st=sc>=n?3:sc>=Math.ceil(n*.6)?2:sc>0?1:0;
 $('yBody').hidden=true;$('yEnd').hidden=false;yzRot();
 $('yEnd').innerHTML=`<div class="hcard yend done"><div class="rmini">${art()}</div><h3>${st>=3?(ko?'완벽해요!':'Mükemmel!'):st>=2?(ko?'아주 잘했어요!':'Çok iyi!'):(ko?'조금 더 연습해요':'Biraz daha pratik yapalım')}</h3>${a0Stars(st)}
  <p>${ko?`${n}개 중 ${sc}개를 썼어요 · +${sc} 양분`:`${n} kelimeden ${sc} tanesini yazdın · +${sc} besin`}</p>
  <div class="ywords">${YZ.list.map(w=>`<span lang="ko">${esc(sayText(w))}</span>`).join('')}</div></div>
  <div class="hbtns"><button class="secondary" type="button" id="yAgain">${ko?'다시 하기':'Yeniden'}</button><button class="secondary" type="button" id="yTopics">${ko?'주제':'Konular'}</button><button class="primary" type="button" id="yHome">${ko?'로비로':'Lobiye dön'}</button></div>`;
 $('yAgain').onclick=()=>startYazTopic(YZ.topic.id);$('yHome').onclick=()=>{YZ=null;show('home');renderHome()};$('yTopics').onclick=()=>{YZ=null;HTAB='write';show('home');renderHome()}}
// X: her zaman doğrudan lobiye (yazılan kelimelerin besini korunur)
$('yQuit').onclick=()=>{if(YZ&&YZ.score&&$('yEnd').hidden){gain(YZ.score);played=true;save()}if(YZ&&YZ.topic&&YZ.topic.hg){hgBoard();return}YZ=null;show('home');renderHome()};
$('yClear').onclick=()=>{if(!YZ||!YZ.cur)return;YZ.cur.inked=false;const c=YZ.cur;$('yInk').getContext('2d').clearRect(0,0,c.W,c.H);c.done=c.chars.map((x,k)=>!c.boxes[k].s);c.complete=false;yvInit();yzDrawGuide();$('yFb').textContent='';$('yFb').className='hfb'};
$('yHelpT').onclick=()=>{S.yzHelp=S.yzHelp?0:1;save();if(!YZ||!YZ.cur){yvBtn();return}YZ.cur.inked=false;yvBtn();$('yFb').className='hfb';$('yFb').textContent=S.yzHelp?L2('Numaradan başla, oku takip et','숫자에서 시작해 화살표를 따라 써요'):'';yzSetup(YZ.cur.word)};
$('ySkip').onclick=()=>{if(!YZ)return;const c=YZ.cur;
 // yarım kalan kelime: bir kez uyar, ikinci basışta puansız geç
 if(c&&!c.complete&&c.h&&c.h.st.flat().length&&c.inked&&!c.warn){c.warn=1;$('yFb').textContent=L2("Henüz bitmedi! Geçmek için 'Sonraki'ye bir daha bas",'아직 다 안 썼어요! 넘어가려면 「다음」을 한 번 더 눌러요');$('yFb').className='hfb no';return}
 if(c&&(c.complete||c.h&&!c.h.st.flat().length)){YZ.score++;if(YZ.topic&&YZ.topic.hg){S.hgw=S.hgw||{};S.hgw[YZ.cur.word]=1}}yzNext()};
window.addEventListener('resize',()=>{yzRot();clearTimeout(window.__yzR);window.__yzR=setTimeout(()=>{yzRot();if(YZ&&YZ.cur&&!$('yaz').hidden&&!YZ.cur.complete){const c=YZ.cur,r=yzSize();if(Math.abs(r.W-c.W)>20||Math.abs(r.H-c.H)>20)yzSetup(c.word)}},250)});
$('ySay').onclick=()=>{if(YZ&&YZ.cur)speak(YZ.cur.word,true)};
// kalem / parmak: basınca kalınlaşan çizgi, kalem kullanılırken avuç içi dokunuşları yok sayılır
{let pid=null,last=null,penAt=0,pts=null;const ink=$('yInk');
 const pos=e=>{const r=ink.getBoundingClientRect();return $('yaz').classList.contains('r90')?[e.clientY-r.top,r.right-e.clientX]:[e.clientX-r.left,e.clientY-r.top]};// 90° 돌린 화면에서는 손끝 좌표도 돌려서 읽음
 const wid=e=>{const c=YZ.cur;return e.pointerType==='pen'?Math.max(2.5,c.lw*(.55+(e.pressure||.5)*.9)):c.lw*1.15};
 ink.addEventListener('pointerdown',e=>{if(!YZ||!YZ.cur||YZ.cur.complete)return;if(e.pointerType==='pen')penAt=Date.now();else if(e.pointerType==='touch'&&Date.now()-penAt<4000)return;
  if(pid!==null)return;pid=e.pointerId;try{ink.setPointerCapture(pid)}catch(_){}last=pos(e);const x=ink.getContext('2d');x.fillStyle='#2b2b2b';x.beginPath();x.arc(last[0],last[1],wid(e)/2,0,7);x.fill();pts=[[...last,wid(e)]];e.preventDefault()});
 ink.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!last)return;const x=ink.getContext('2d');x.strokeStyle='#2b2b2b';x.lineCap=x.lineJoin='round';
  const E=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const v of E.length?E:[e]){const q=pos(v);if(Math.hypot(q[0]-last[0],q[1]-last[1])<1.5)continue;last=[last[0]+(q[0]-last[0])*.7,last[1]+(q[1]-last[1])*.7];pts.push([...last,wid(v)]);inkSeg(x,pts,pts.length-1)}e.preventDefault()});
 const up=e=>{if(e.pointerId!==pid)return;pid=null;if(pts&&last){const q=e.type==='pointerup'?pos(e):last,x=ink.getContext('2d');if(Math.hypot(q[0]-last[0],q[1]-last[1])>.5){pts.push([...q,pts[pts.length-1][2]]);inkSeg(x,pts,pts.length-1)}inkSeg(x,pts,pts.length)}last=null;if(YZ&&YZ.cur){yvUp(pts);YZ.cur.warn=0;if(YZ.cur.h.acc.length)YZ.cur.inked=true}};ink.addEventListener('pointerup',up);ink.addEventListener('pointercancel',up)}

// ---------- sonuç ----------
function finish(){played=true;clearInterval(timer);gcEv('tr/test/'+(state&&state.kind||'normal')+'/'+S.lv);state.phase='done';save();try{ONB.onFinish()}catch(e){}show('result');renderResult();adAfter()}
let lastList=[];
// Deongi'nin övgüsü: Korelilerin sık kullandığı ifadeler
const PRAISE=[['잘했어!','Aferin!'],['최고야!','Sen bir numarasın!'],['대박!','Vay be, harika!'],['짱이야!','Süpersin!'],['멋지다!','Çok havalısın!'],['쓰담쓰담~','(başını okşar) Aferin sana~'],['수고했어!','Emeğine sağlık!'],['역시 너야!','Tabii ki sensin, başka kim!'],['천재 아니야?','Yoksa dâhi misin?'],['오늘도 해냈어!','Bugün de başardın!']],
 CHEERUP=[['괜찮아, 할 수 있어!','Sorun yok, yapabilirsin!'],['조금만 더 힘내!','Biraz daha gayret!'],['천천히 해도 돼.','Yavaş yavaş da olur.'],['다시 해 보자!','Hadi bir daha deneyelim!'],['포기하지 마!','Pes etme!']];
let praiseLast='';
const RSOR=[['topik-takvim/','TOPIK’e nasıl başvurulur, bakalım mı?','TOPIK 접수 방법 보러 갈까?','토픽 접수 방법 보러 갈까?'],['kore-universiteleri/','Kore’de okumayı merak ediyor musun?','한국 유학이 궁금해?','한국 유학이 궁금해?']];let rSorN=Math.floor(Math.random()*2);
// 칭찬이 끝나면 물음을 이어서 읽음(넷째 글이 읽는 글, audio/x1 에 세 목소리). 그 사이 다른 소리를 누르거나 화면을 떠나면 읽지 않음
let rSesT=0;function rSes(p,q){clearInterval(rSesT);speak(p,true);if(!q)return;const ls=lastSpeak,t0=performance.now();let bos=0;
 rSesT=setInterval(()=>{const g=performance.now();if($('result').hidden||document.hidden||lastSpeak!==ls||g-t0>9000){clearInterval(rSesT);return}
  if(g-t0<500||voiceBusy()||document.body.classList.contains('tts-wait')){bos=0;return}if(!bos)bos=g;else if(g-bos>=150){clearInterval(rSesT);speak(q,true)}},50)}
function praiseSay(good){const L=good?PRAISE:CHEERUP;let p;do{p=L[Math.floor(Math.random()*L.length)]}while(L.length>1&&p[0]===praiseLast);praiseLast=p[0];praiseCur=p;
 // 잘했을 때는 말풍선이 이어서 물어봄(번갈아: TOPIK 접수, 한국 유학. 유학을 숨긴 동안은 한 번 걸러 TOPIK 접수만). 칭찬과 물음은 한 말처럼 같은 글씨로. 말풍선을 누르면 다시 들려주고, 오른쪽 '보기 ›'를 누르면 홈페이지
 const q=good&&(rSorN++%2?UNI_AC&&RSOR[1]:RSOR[0])||null;const ko=S.lang==='ko',iki=(a,b)=>`<span>${esc(a)}</span>${b?` <span>${esc(b)}</span>`:''}`;
 $('rPraise').innerHTML=`<div class="rpb"><button type="button" class="rpp" data-pk="${esc(p[0])}"><b lang="ko">${iki(p[0],q&&q[2])}</b>${ko?'':`<small>${iki(p[1],q&&q[1])}</small>`}</button>${q?`<button type="button" class="rpg" data-web="${q[0]}" data-pq="${esc(q[3])}" aria-label="${esc(L2(q[1],q[2]))}">${L2('Bak','보기')}<i aria-hidden="true">›</i></button>`:''}</div>`;if(q)gtPre([p[0],q[3]],2);
 $('rPraise').classList.remove('pop');void $('rPraise').offsetWidth;$('rPraise').classList.add('pop');setTimeout(()=>{if(!$('result').hidden)rSes(p[0],q&&q[3])},650)}
$('rPraise').addEventListener('click',e=>{const g=e.target.closest('.rpb')&&$('rPraise').querySelector('[data-web]');if(g&&e.target.closest('.rpg')){clearInterval(rSesT);webAc(g.dataset.web,'sonuc');return}const k=e.target.closest('.rpb'),b=k&&k.querySelector('[data-pk]');if(b){rSes(b.dataset.pk,g&&g.dataset.pq);try{k.animate([{transform:'scale(1)'},{transform:'scale(1.025)'},{transform:'scale(1)'}],260)}catch(x){}}});
function renderResult(){
 $('rMini').innerHTML=art(S.lvF||S.level);
 if(deck){$('rTitle').textContent=t('cardRes');$('rSub').textContent=t('cardSub',deck.known,deck.list.length);
  $('rCorrect').textContent=deck.known;$('rL1').textContent=t('known');$('rXp').textContent='+'+deck.xp;$('rStreak').textContent=deck.unknown.size;$('rL3').textContent=t('unknown');lastList=[...deck.unknown.values()]}
 else{$('rTitle').textContent=t('resTitle');$('rSub').textContent=t('resSub',state.correct,state.answered);
  $('rCorrect').textContent=state.correct;$('rL1').textContent=t('correct');$('rXp').textContent='+'+state.xp;$('rStreak').textContent=state.mistakes.size;$('rL3').textContent=L2('Tekrar','다시 익히기');lastList=[...state.mistakes.values()]}
 $('rList').innerHTML=lastList.length?lastList.map(e=>`<div class="ritem"><div><strong>${esc(e.ko)}${numTag(e)}</strong><small>${e.lit?`(${esc(e.lit)}) · `:''}${esc(e.tr)}</small></div><button class="say sm" data-s="${esc(e.id)}" aria-label="${esc(t('listen'))}">${SPK}</button></div>`).join(''):`<div class="empty">${esc(t('noMistake'))}</div>`;
 $('rHome').textContent=t('home');$('rRetry').textContent=t('retryWrong');$('rRetry').disabled=!lastList.length;
 {const n=deck?deck.list.length:state.answered,k=deck?deck.known:state.correct;praiseSay(!n||k/n>=.6);shareData={cards:!!deck,a:k,b:n}}
 renderRGoal();renderChal();
 {let q=$('rQuiz');if(deck&&deck.unit){if(!q){q=document.createElement('button');q.id='rQuiz';q.type='button';q.className='primary';q.style.marginBottom='8px';$('rHome').parentNode.parentNode.insertBefore(q,$('rHome').parentNode);q.onclick=()=>{const u=deck&&deck.unit;deck=null;if(u){const[lv,...k]=u.split('|');S.lv=lv;S.unit=k.join('|');save()}start('normal')}}q.hidden=false;q.textContent=deck.done?L2('Şimdi bu bölümün testini çöz ›','이제 이 단원 퀴즈 풀기 ›'):L2(`Kaldığın yer kaydedildi (${deck.off+deck.i}/${deck.tot}) · Teste geç ›`,`여기까지 저장했어요 (${deck.off+deck.i}/${deck.tot}) · 퀴즈 풀기 ›`)}else if(q)q.hidden=true}
}
$('rList').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)speak(sayText(BYID.get(b.dataset.s)),true)});
$('rHome').onclick=()=>{state=null;deck=null;show('home');renderHome();if(played){played=false;if(!S.lvF)setTimeout(waterCheer,350)}};
$('rRetry').onclick=()=>{const list=shuffle(lastList.slice());if(deck)startCards(list);else start('review',list)};
$('bStart').onclick=()=>start('normal');
$('bCards').onclick=()=>startCards();$('bYaz').onclick=()=>startYaz();
$('bReview').onclick=()=>{if(dueIds().length){start('review');return}const d=dayNo(),ds=S.retry.map(id=>(S.rq[id]||{d:0}).d).filter(x=>x>d),m=ds.length?Math.min(...ds):0,c=ds.filter(x=>x===m).length;
 cheer(false,[`오늘 복습은 끝! `+(m?(m===d+1?`내일 ${c}개가 기다려요`:`${m-d}일 뒤에 ${c}개가 기다려요`):''),`Bugünlük tekrar bitti! `+(m?(m===d+1?`Yarın ${c} kelime seni bekliyor.`:`${m-d} gün sonra ${c} kelime seni bekliyor.`):''),'jump'])};

document.addEventListener('keydown',e=>{
 if(!$('mScroll').hidden||!$('mCh').hidden||!$('mDay').hidden||!$('mFb').hidden||!$('mShare').hidden||!$('mSoon').hidden||!$('mSong').hidden||!$('mName').hidden||!$('mLv').hidden||!$('mSet').hidden||!$('mWel').hidden||!$('mNotes').hidden||!$('mBook').hidden||!introDone||!$('review').hidden||!$('guide').hidden)return;
 if(state&&!$('game').hidden){
  if(state.phase==='q'&&/^[1-4]$/.test(e.key))answer(state.options[+e.key-1].id);
  else if(state.phase==='fb'&&e.key==='Enter'&&document.activeElement.tagName!=='BUTTON')$('fNext').click();
 }else if(deck&&!$('cards').hidden){
  if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cardFlip()}
  else if(e.key==='ArrowLeft')cardAnswer(false);else if(e.key==='ArrowRight')cardAnswer(true);
 }
});

// ---------- seviye atlama / evrim ----------
// 레벨이 오르면 하던 공부·게임을 막지 않고 적어 두었다가(S.lvF = 오르기 전 레벨), 첫 화면으로 돌아왔을 때 진화 장면을 보여 줌
let evT=0,evDev=null;
function evBak(ms){clearTimeout(evT);evT=setTimeout(evDene,ms)}
function evDene(){if(!S.lvF||EVRIM.acik())return;if(S.lvF>=S.level){S.lvF=0;save();return}
 if($('home').hidden)return;const e=document.elementFromPoint(innerWidth/2,innerHeight*.45);
 if(!introDone||document.hidden||document.querySelector('.portal,.modal:not([hidden])')||!e||!e.closest('#home')){evBak(700);return}
 const L=S.level,need=(L>=3&&!S.pet)||(L>=10&&!S.route)||(L>=15&&!S.branch),ko=S.lang==='ko',bil=()=>({yeni:art(),ad:growthName()});
 const bitti=()=>{S.lvF=0;save();renderHome();setTimeout(()=>{try{waterCheer()}catch(e){}},300)};
 EVRIM.oyna({eski:art(S.lvF),yeni:art(),ad:growthName(),sahne:MANZARA.ciz(sceneId,'dusk'),soz:ko?['어? 덩이가 이상해요…','무슨 일이 일어나는 걸까요?','곧 나와요!']:['A! Deongi\'ye bir şeyler oluyor…','Acaba altından ne çıkacak?','Çıkıyor!'],baslik:t('lvUp'),alt:t('lvSub',L),dugme:t('great'),ses:evSes,yeniden:bil,sec:need?f=>{evDev=f;levelUp()}:null,bitti})}
// ── 진동(햅틱): 안드로이드에서만. 아이폰은 웹 앱에 진동을 허락하지 않음. 소리와 따로 켜고 끔(S.tit, 기본 켜짐) ──
const TITV=/Android/i.test(navigator.userAgent)&&typeof navigator.vibrate==='function';
const TITK={dok:9,pop:14,ok:22,no:[38,55,38],jump:10,leap:24,land:8,fall:[0,90],bul:[25,50,25,50,70],vur:30,vur2:55,ac:[60,60,40,50,120],
 kon:0,tik:9,lale:9,simit:14,lokum:12,buz:14,kilim:24,zipla:0,super:[20,30,60],davul:[30,40,30],soru:12,dogru:22,yanlis:[38,55,38],dalga:[40,40,70],firtina:[30,40,30,40,60],hizlan:30,dus:120,rekor:[25,50,25,50,70],bitti:40};
let titT=0,titO=0;
function TIT(k){if(!TITV||S.tit===false||document.hidden)return;const v=TITK[k];if(!v)return;const o=Array.isArray(v)?2:1,n=performance.now();if(n<titT&&titO===2)return; // 울리는 긴 진동은 끝까지
 titO=o;titT=n+(o===2?v.reduce((a,b)=>a+b,0):v);try{navigator.vibrate(v)}catch(e){}}
window.TIT=TIT;
if(TITV)document.addEventListener('click',e=>{if(e.target.closest('#tabBar button,.chip'))TIT('dok')},true);
function evSes(k,v){TIT(k==='ac'?'ac':k==='vur'?(v===1?'vur2':'vur'):'');if(k==='ac'){flipSfx();hmSparkle(true);try{BGM.sfx('ok')}catch(e){}return}if(k==='sar'){flipSfx();return}
 if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
  [[110,48,.32,0,'sine'],[330+v*260,500+v*520,.07,.05,'triangle']].forEach(q=>{const o=c.createOscillator(),g=c.createGain(),s=t+q[3];o.type=q[4];o.frequency.setValueAtTime(q[0],s);o.frequency.exponentialRampToValueAtTime(q[1],s+.26);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(q[2]*v,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.34);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+.36)})}catch(e){}}
function levelUp(){
 const L=S.level;const box=$('lvBody');$('mLv').hidden=false;
 const need=L>=3&&!S.pet?'fam':L>=10&&!S.route?'route':L>=15&&!S.branch?'branch':null;
 if(need==='fam'){
  $('lvTitle').textContent=t('pickFam');$('lvSub').textContent=t('pickFamSub');
  box.innerHTML=`<div class="choice c3">${Object.keys(CH.GROWTH).map(p=>`<button class="pick" data-pet="${p}">${art(3,p,'','')}<span>${esc(TX[S.lang].fam[p])}</span></button>`).join('')}</div>`;
 }else if(need==='route'){
  $('lvTitle').textContent=t('pickRoute');$('lvSub').textContent=t('pickRouteSub');
  box.innerHTML=`<div class="choice c3">${CH.GROWTH[S.pet].routes.map(r=>`<button class="pick" data-route="${r.id}">${art(10,S.pet,r.id,'')}<span>${esc(TX[S.lang].route[r.id])}</span></button>`).join('')}</div>`;
 }else if(need==='branch'){
  $('lvTitle').textContent=t('pickBranch');$('lvSub').textContent=t('pickBranchSub');
  const r=CH.GROWTH[S.pet].routes.find(x=>x.id===S.route);
  box.innerHTML=`<div class="choice c2">${r.branches.map((b,i)=>`<button class="pick" data-branch="${b.id}">${art(15,S.pet,S.route,b.id)}<span>${esc(t('way'))} ${i+1}</span></button>`).join('')}</div>`;
 }else{
  $('lvTitle').textContent=t('lvUp');$('lvSub').textContent=t('lvSub',L);
  box.innerHTML=`<div class="rmini">${art()}</div><p style="font-weight:800;margin:4px 0 0">${esc(growthName())}</p><button class="primary" id="lvOk" style="margin-top:12px">${esc(t('great'))}</button>`;
  $('lvOk').onclick=closeLv;
 }
}
function closeLv(){$('mLv').hidden=true;if(evDev){const f=evDev;evDev=null;f();return}renderHome();if(state&&state.phase==='q'&&S.timer)state.deadline=performance.now()+state.secs*1000}
$('lvBody').addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b)return;
 if(b.dataset.pet)S.pet=b.dataset.pet;if(b.dataset.route)S.route=b.dataset.route;if(b.dataset.branch)S.branch=b.dataset.branch;save();
 const L=S.level;if((L>=3&&!S.pet)||(L>=10&&!S.route)||(L>=15&&!S.branch))levelUp();else closeLv();
});

// ---------- ayarlar ----------
function renderSettings(){renderGoalChips();fbLabels();$('bMe').textContent=meLabel();try{$('rvSet').hidden=!(RV.unlocked||Object.keys(RV.items||{}).length)}catch(e){}
 $('sizeChips').innerHTML=[10,20,50].map(n=>`<button class="chip" data-size="${n}" aria-pressed="${n===S.size}">${n}</button>`).join('');
 $('bTimer').textContent=S.timer?t('timerOn'):t('timerOff');$('bTimer').setAttribute('aria-pressed',S.timer);
 $('geceH').textContent=L2('Gece modu','밤 모드');$('geceChips').innerHTML=[['oto',L2('Otomatik (akşam)','자동 (저녁에)')],['gunduz',L2('Kapalı','끄기')],['gece',L2('Açık','켜기')]].map(x=>`<button type="button" class="chip${GECE.mod()===x[0]?' on':''}" data-gece="${x[0]}" aria-pressed="${GECE.mod()===x[0]}">${x[1]}</button>`).join('');
 $('bAuto').textContent=S.auto?t('autoOn'):t('autoOff');$('bSfx').textContent=S.sfx===false?t('sfxOff'):t('sfxOn');$('bSfx').setAttribute('aria-pressed',S.sfx!==false);$('bTit').hidden=!TITV;$('bTit').textContent=S.tit===false?L2('Titreşim: Kapalı','진동: 꺼짐'):L2('Titreşim: Açık','진동: 켜짐');$('bTit').setAttribute('aria-pressed',S.tit!==false);$('bAuto').setAttribute('aria-pressed',S.auto);
 $('bMusic').textContent=S.music?t('musicOn'):t('musicOff');$('bMusic').setAttribute('aria-pressed',S.music);$('vol').value=S.vol;
 $('bStache').textContent=S.stache?t('stacheOn'):t('stacheOff');$('bStache').setAttribute('aria-pressed',S.stache);
 renderVoices();
 $('rateChips').innerHTML=RATES.map(([r,k])=>`<button class="chip" data-rate="${r}" aria-pressed="${S.rate==r}">${t(k)}</button>`).join('');
 $('nameSet').value=S.name;$('bReset').textContent=t('reset');$('bakH').textContent=S.lang==='ko'?'기록 백업':'İlerleme yedeği';$('bBackup').textContent=S.lang==='ko'?'💾 백업 · 불러오기':'💾 Yedekle · Yükle';try{CL.chip()}catch(e){}
}
$('sizeChips').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){S.size=+b.dataset.size;save();renderSettings()}});
$('bTimer').onclick=()=>{S.timer=!S.timer;save();renderSettings()};
$('bStache').onclick=()=>{S.stache=!S.stache;save();renderSettings();renderHome()};
$('bAuto').onclick=()=>{S.auto=!S.auto;save();renderSettings()};
$('geceChips').onclick=e=>{const b=e.target.closest('[data-gece]');if(!b)return;GECE.set(b.dataset.gece);renderSettings();const y=$('geceChips').querySelector('.on');if(y)y.focus()};
$('bSfx').onclick=()=>{S.sfx=S.sfx===false;save();renderSettings();if(S.sfx)BGM.sfx('ok')};
$('bTit').onclick=()=>{S.tit=S.tit===false;save();renderSettings();titT=0;TIT('ok')};
$('bTest').onclick=()=>speak('안녕하세요. 토픽 합격을 응원해요!',true);
$('voiceSel').onchange=e=>{S.voice=e.target.value;save();pickVoice();speak('안녕하세요. 반가워요!',true)};
$('rateChips').addEventListener('click',e=>{const b=e.target.closest('[data-rate]');if(!b)return;S.rate=+b.dataset.rate;save();renderSettings();speak('천천히 따라 읽어 보세요.',true)});
$('nameSet').addEventListener('input',e=>{S.name=e.target.value.trim();S.named=true;save();renderHome();nameIntro=!!S.name});
$('bSet').onclick=()=>{renderSettings();$('mSet').hidden=false};
$('bSetOk').onclick=()=>{$('mSet').hidden=true;if(nameIntro)setTimeout(()=>cheer(),350)};
$('bReset').onclick=()=>{
 if(!confirm(L2('Tüm ilerlemen (seviye, kelimeler, besin) sıfırlanacak. Emin misin?','레벨, 단어, 양분 기록이 모두 초기화돼요. 정말 초기화할까요?')))return;const hadP=!!(window.PREM||window.PREM_K);DBK.put(true);try{localStorage.removeItem('dgPrem')}catch(e){}window.PREM=null;window.PREM_K=null;
 Object.assign(S,{xp:0,level:1,pet:'',route:'',branch:'',mem:{},retry:[],best:0,
  // günün sorusu, 풍선 탄 덩이, seri, günlük hedef, çalışma günleri/süresi ve tekrar takvimi de sıfırlanır (hedef ayarı korunur)
  gq:null,gqn:0,gqp:0,hm:null,hmw:0,days:[],dd:{d:dayNo(),n:0},act:[],tsec:0,since:dayNo(),rq:{},wiped:1,
   // yol da baştan: seviye ve hedef yeniden seçilir
   path:null,pathI:0,pathAsked:0,pathDay:0,pathRun:null,rtnDay:0,obH:0,obDay:0});goalJust=false;
 save();$('mSet').hidden=true;if(hadP){location.reload();return}renderHome();try{CATS.mount($('scene'),2,$('mascot'));HAVA.getir(sceneId)}catch(e){}setTimeout(()=>{try{ONB.pick()}catch(e){}},400)};

// ---------- iletişim bağlantıları ----------
// 홈페이지 열기: 앱의 어느 자리에서 왔는지 주소에 이름표를 붙임(utm_source=app-자리). 세는 곳은 홈페이지 방문 통계(들어온 곳)뿐이고, 앱에서는 따로 세지 않음
function webURL(u,yer){const x=new URL(u,WEB||'https://deongi.com/');if(/(^|\.)deongi\.com$/.test(x.hostname)){if(S.lang==='ko')x.searchParams.set('dil','ko');x.searchParams.set('utm_source','app-'+yer)}return x.href}
function webAc(u,yer){window.open(webURL(u,yer),'_blank','noopener')}
function chromeURL(u){return /Android/i.test(navigator.userAgent)?'intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end':u}
function renderLinks(){
 const h=[];
 if(WEB)h.push(`<a class="lk wb" data-c="${L2('Web sitesi','홈페이지')}" href="${esc(chromeURL(WEB+(S.lang==='ko'?'?dil=ko':'')))}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.5 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/></svg></span><span class="tx"><b>${L2('Web sitesi','홈페이지')}<span class="igs"> · ${L2('Deongi hakkında her şey','덩이 소식과 책')}</span></b><small>${esc(WEB.replace(/^https?:\/\/|\/$/g,''))}</small></span></a>`);
 if(DEO_YT)h.push(`<a class="lk yt" data-c="Deongi" href="${esc(chromeURL(DEO_YT))}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7.5v9l7.5-4.500z" fill="currentColor"/></svg></span><span class="tx"><b>YouTube<span class="igs"> · ${L2('Deongi kanalı','덩이 채널')}</span></b><small>${esc((DEO_YT.match(/@[\w.-]+/)||['YouTube'])[0])}</small></span></a>`);
 if(INSTA)h.push(`<a class="lk ig" data-c="Instagram" href="${esc(chromeURL('https://www.instagram.com/'+encodeURIComponent(INSTA)+'/'))}" target="_blank" rel="noopener"><span class="ic"><svg><use href="#i-ig"/></svg></span><span class="tx"><b>Instagram<span class="igs"> · ${t('igSub')}</span></b><small>@${esc(INSTA)}</small></span></a>`);
 if(ASLI_YT){const hd=(ASLI_YT.match(/@[\w.-]+/)||[''])[0];h.push(`<a class="lk yt as" data-c="${L2('Aslı Hoca','아슬르 쌤')}" href="${esc(chromeURL(ASLI_YT))}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7.5v9l7.5-4.5z" fill="currentColor"/></svg></span><span class="tx"><b>YouTube<span class="igs"> · ${S.lang==='ko'?'아슬르 선생님 채널':'Aslı ile Korece'}</span></b><small>${esc(hd||'YouTube')}</small></span></a>`)}
 if(CONTACT)h.push(`<a class="lk ml" data-c="E-mail" href="${esc('mailto:'+CONTACT+'?subject='+encodeURIComponent('[Deongi TR] '+(S.lang==='ko'?'문의':'Soru')))}" rel="noopener"><span class="ic"><svg><use href="#i-mail"/></svg></span><span class="tx"><b>E-mail</b><small>${esc(CONTACT)}</small></span></a>`);
 ['links','linksW','linksN'].forEach(id=>{const e=$(id);if(e)e.innerHTML=h.join('')});
 if(ASLI_YT&&$('asliYt')){const a=$('asliYt');a.href=chromeURL(ASLI_YT);a.hidden=false;const m=ASLI_YT.match(/@[\w.-]+/);if(m)a.querySelector('span').innerHTML='<i class="ytp">YouTube · </i>'+esc(m[0])}
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const sm=b.querySelector('small');
 try{await navigator.clipboard.writeText(b.dataset.copy);sm.textContent=t('kakaoCopied');sm.classList.add('ok')}catch(err){}
 setTimeout(()=>{sm.textContent='ID · '+b.dataset.copy;sm.classList.remove('ok')},2200)});
// logo: bıyıklı gönül tohumu
function logoSVG(){CH.setProfile({routes:{},branches:{}});const g=CH.plantGeometry('tree',null,1,null),[fx,fy]=g.face;
 const s=CH.creatureSVG('tree',null,1).replace(/viewBox="[^"]*"/,'viewBox="57 119 66 74"');return withStache(s,fx,fy,1)}
document.querySelectorAll('.logo-seed').forEach(el=>el.innerHTML=logoSVG());

// ---------- bitki rehberi (도감) ----------
let bookFam=null;
// 색연필 그림(dogam/, tools/dogam.py): c- = 색, s- = 그림자
const bkImg=(n,lock)=>`<img src="dogam/${lock?'s':'c'}-${n}.webp?v=2" alt="" loading="lazy" decoding="async">`;
const bkAt=(pet,lv,route,branch,lock)=>bkImg(lv<2?'seed':lv<3?'sprout':lv<4?pet+'-3':lv<10?pet+'-6':lv<15?route:lv<20?branch+'-15':branch+'-20',lock);
function renderBook(){
 const L=S.level,stageIdx=L>=20?6:L>=15?5:L>=10?4:L>=4?3:L>=3?2:L>=2?1:0,mins=[1,2,3,4,10,15,20];
 const P=t('path'),IC=['🌰','🌱','🌿','🌳','✨','🔮','👑'];
 $('bkShort').textContent=S.lang==='ko'?'바람을 타고 이스탄불에 온 작은 씨앗. 네가 한국어를 배울수록 덩이가 자라요! 🌱':"Rüzgârla İstanbul'a gelen küçük bir tohum. Sen Korece öğrendikçe Deongi büyür! 🌱";
 $('bkMore').textContent=S.lang==='ko'?'이야기 더 보기 ›':'Hikâyenin devamı ›';
 // her aşamanın gerçek bitki çizimi (ulaşılmamış aşamalar gölge)
 {const f=S.pet||bookFam||Object.keys(CH.GROWTH)[0],rs=CH.GROWTH[f].routes,r=(S.pet===f&&S.route)||rs[0].id,rb=(rs.find(x=>x.id===r)||rs[0]).branches,br=(S.pet===f&&S.branch)||rb[0].id;
  $('bkPath').innerHTML=P.map(([lv],i)=>{const got=L>=mins[i];
   return `<div class="ps${got?' on':''}${i===stageIdx?' now':''}"><i>${bkAt(f,[1,2,3,6,10,15,20][i],r,br,!got)}</i><span>${esc(lv)}</span></div>`}).join('');
  $('bkMascot').innerHTML=!S.stache?art():bkAt(S.pet||f,S.pet||L<3?L:2,r,br,false)}
 {const c=P[stageIdx],nx=P[stageIdx+1];$('bkNow').innerHTML=`<b>${esc(c[1])}</b> · ${esc(c[2])}`+(nx?`<small>${S.lang==='ko'?'다음':'Sonraki'}: ${esc(nx[0])} · ${esc(nx[1])} — ${esc(nx[2])}</small>`:'')}
 const fams=Object.keys(CH.GROWTH);bookFam=bookFam||S.pet||fams[0];
 $('bkFam').innerHTML=fams.map(f=>`<button data-bf="${f}" aria-pressed="${f===bookFam}">${esc(TX[S.lang].fam[f])}${f===S.pet?' ★':''}</button>`).join('');
 const mine=bookFam===S.pet;
 $('bkFamTxt').textContent=t('famTxt',TX[S.lang].fam[bookFam],mine);
 const card=(svg,name,sub,ok,q)=>`<div class="ccard ${ok?'mine':'lock'}${q?' q':''}">${svg}<b>${esc(name)}</b><small>${esc(sub)}</small></div>`;
 const reach=(lv,route,branch)=>mine&&L>=lv&&(!route||S.route===route)&&(!branch||S.branch===branch);
 let h=`<div class="sep">${LVN(3)} · ${LVN(6)}</div>`;
 h+=card(bkAt(bookFam,3,null,null,!reach(3)),TX[S.lang].fam[bookFam],t('lvReq',3),reach(3));
 h+=card(bkAt(bookFam,6,null,null,!reach(6)),t('growing',TX[S.lang].fam[bookFam]),t('lvReq',6),reach(6));
 h+=`<div class="sep">${LVN(10)}</div>`;
 const routes=CH.GROWTH[bookFam].routes;
 routes.forEach(r=>{const ok=reach(10,r.id);h+=card(bkAt(bookFam,10,r.id,null,!ok),TX[S.lang].route[r.id],t('lvReq',10),ok)});
 routes.forEach(r=>{h+=`<div class="sep">${esc(TX[S.lang].route[r.id])} · ${LVN(15)} / ${LVN(20)}</div>`;
  r.branches.forEach((b,i)=>{
   const n15=S.lang==='ko'?b.name:t('magic',TX.tr.route[r.id])+' '+(i+1),n20=S.lang==='ko'?b.final:t('legend',TX.tr.route[r.id])+' '+(i+1);
   const o15=reach(15,r.id,b.id),o20=reach(20,r.id,b.id);
   h+=card(bkAt(bookFam,15,r.id,b.id,!o15),o15?n15:'?',t('lvReq',15),o15,1);
   h+=card(bkAt(bookFam,20,r.id,b.id,!o20),o20?n20:'?',t('lvReq',20),o20,1);
  })});
 $('bkGrid').innerHTML=h;
}
function openBook(){bookFam=S.pet||null;$('mBook').querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));renderBook();$('mBook').hidden=false;$('mBook').querySelector('.box').scrollTop=0}
$('bBook').onclick=openBook;$('mascot').addEventListener('click',()=>{CATS.knock();cheer(true)});$('nameTag').addEventListener('click',openName);
$('bBookX').onclick=()=>{$('mBook').hidden=true};
$('bkFam').addEventListener('click',e=>{const b=e.target.closest('[data-bf]');if(b){bookFam=b.dataset.bf;renderBook()}});

// ---------- kelime kontrolü (editör modu) ----------
let RV={items:{}};try{RV=JSON.parse(localStorage.getItem('deongeoriReview')||'{"items":{}}')}catch(e){}
RV.drafts=RV.drafts||{};
const rvSave=()=>{try{localStorage.setItem('deongeoriReview',JSON.stringify(RV))}catch(e){}};
let rvLv=null,rvUnit='all',rvFilter='all',rvList=[],rvI=0;
// A0 telaffuz ipuçları da kontrol edilebilir (yalnızca Türkçe ipucu metni)
const TIPLV=(()=>{const units=(window.A0||[]).map(G=>({key:G.tr,words:G.letters.map(L=>({id:'tip:'+L.l,lv:'A0-tip',ko:L.l,n:L.n,tr:L.tr,pairs:[],unit:G.tr}))}));return{id:'__TIP',name:'A0 · Telaffuz ipuçları',units,words:units.flatMap(u=>u.words)}})();
const rvL=id=>id==='__TIP'?TIPLV:lvById(id);const rvTip=()=>rvLv==='__TIP';
const NEWSET=new Set(window.NEW_WORDS||[]);const isNew=w=>NEWSET.has(w.id);
// nerede kaldığını hatırla
function rvSavePos(){const w=rvList[rvI];RV.pos={lv:rvLv,unit:rvUnit,filter:rvFilter,id:w?w.id:null};rvSave()}
// yazılan ama kaydedilmeyen değişiklikler (taslak)
function rvDraft(){const w=rvList[rvI];if(!w)return;const v=rvRead(),r=RV.items[w.id]||{},c=rvCur(w);
 if(v.tr===c.tr&&JSON.stringify(v.pairs)===JSON.stringify(c.pairs)&&(v.note||'')===(r.note||''))delete RV.drafts[w.id];else RV.drafts[w.id]=v;rvSave()}
const rvOrig=w=>({tr:w.tr,pairs:w.pairs.map(p=>[p.ko,p.tr])});
function rvCur(w){const r=RV.items[w.id];return r&&r.st!=='del'&&r.tr!=null?{tr:r.tr,pairs:r.pairs}:rvOrig(w)}
function rvBuild(){
 const L=rvL(rvLv);let ws=rvUnit==='all'?L.words:(L.units.find(u=>u.key===rvUnit)||L).words;
 if(rvFilter==='new')ws=ws.filter(isNew);else if(rvFilter!=='all')ws=ws.filter(w=>{const st=(RV.items[w.id]||{}).st;return rvFilter==='todo'?!st:st===rvFilter});
 rvList=ws;if(rvI>=rvList.length)rvI=Math.max(0,rvList.length-1);
}
function rvRender(){
 const L=rvL(rvLv);
 $('rvLv').innerHTML=LEVELS.concat([TIPLV]).map(x=>`<option value="${esc(x.id)}"${x.id===rvLv?' selected':''}>${esc(x.name)}</option>`).join('');
 $('rvUnit').innerHTML=`<option value="all">${esc(t('allUnits'))}</option>`+L.units.map(u=>`<option value="${esc(u.key)}"${u.key===rvUnit?' selected':''}>${esc(t('unitN',u.key))}</option>`).join('');
 $('rvFil').innerHTML=(L.words.some(isNew)?[['new','rvNewF']]:[]).concat([['all','rvAll'],['todo','rvTodo'],['ok','rvOkF'],['edit','rvEditF'],['del','rvDelF']]).map(([k,l])=>`<button data-rf="${k}" aria-pressed="${k===rvFilter}"${k==='new'?' class="rvnew"':''}>${esc(t(l))}${k==='new'?' · '+L.words.filter(isNew).length:''}</button>`).join('');
 const all=rvFilter==='new'?L.words.filter(isNew):L.words,st=all.map(w=>(RV.items[w.id]||{}).st),d=st.filter(Boolean).length;
 $('rvBar').style.width=(d/all.length*100)+'%';
 $('rvStat').textContent=t('rvStat',d,all.length,st.filter(x=>x==='edit').length,st.filter(x=>x==='del').length);
 const w=rvList[rvI];
 ['rvTr','rvNote','rvAdd','rvPairs'].forEach(id=>$(id).hidden=!w);$('rvEmpty').hidden=!!w;
 document.querySelectorAll('#rvCard .rvl,#rvCard .rvhead').forEach(el=>el.hidden=!w);
 if(!w){$('rvOk').disabled=$('rvDel').disabled=true;return}
 $('rvOk').disabled=$('rvDel').disabled=false;
 const r=RV.items[w.id]||{},dr=RV.drafts[w.id],c=dr?{tr:dr.tr,pairs:dr.pairs}:rvCur(w);
 $('rvKo').textContent=w.ko;$('rvKo').insertAdjacentHTML('beforeend',numTag(w));$('rvWhere').textContent=`${L.name} · ${t('unitN',w.unit)} · ${rvI+1}/${rvList.length}`;
 $('rvSt').className='rvst '+(r.st||'');$('rvSt').textContent=r.st?t({ok:'rvStOk',edit:'rvStEdit',del:'rvStDel'}[r.st]):'';
 $('rvTr').value=c.tr;$('rvNote').value=dr?(dr.note||''):(r.note||'');
 $('rvSt').hidden=false;if(dr){$('rvSt').className='rvst edit';$('rvSt').textContent=t('rvDraft')}
 $('rvPairs').innerHTML=c.pairs.map(([k,v],i)=>`<div class="rvpair" data-i="${i}"><input value="${esc(k)}" lang="ko"><input value="${esc(v)}"><button aria-label="sil">✕</button></div>`).join('');
 $('rvDel').textContent=r.st==='del'?t('rvUndel'):t('rvDelBtn');
 const tip=rvTip();$('rvPairs').hidden=$('rvAdd').hidden=tip;const lb=document.querySelectorAll('#rvCard .rvl');if(lb[1])lb[1].hidden=tip;if(lb[0])lb[0].textContent=tip?(S.lang==='ko'?'튀르키예어 발음 팁':'Telaffuz ipucu (Türkçe)'):t('rvMean');$('rvDel').hidden=tip;
 if(tip)$('rvWhere').textContent=`${w.n} · ${w.unit} · ${rvI+1}/${rvList.length}`;
 rvRefreshOk();rvSavePos();
}
function rvRead(){return {tr:$('rvTr').value.trim(),pairs:[...document.querySelectorAll('#rvPairs .rvpair')].map(r=>{const [a,b]=r.querySelectorAll('input');return [a.value.trim(),b.value.trim()]}).filter(p=>p[0]&&p[1]),note:$('rvNote').value.trim()}}
function rvChanged(w,v){const o=rvOrig(w);return v.tr!==o.tr||JSON.stringify(v.pairs)!==JSON.stringify(o.pairs)}
function rvRefreshOk(){const w=rvList[rvI];if(!w)return;$('rvOk').textContent=rvChanged(w,rvRead())?t('rvSaveBtn'):t('rvOkBtn')}
function rvStore(st){const w=rvList[rvI];if(!w)return;const v=rvRead();
 const ch=rvChanged(w,v);const rec={st:st||(ch?'edit':'ok'),lv:w.lv,ko:w.ko,otr:w.tr,note:v.note||undefined};
 if(rec.st==='edit'){rec.tr=v.tr;rec.pairs=v.pairs}
 if(rec.st==='del'&&ch){rec.tr=v.tr;rec.pairs=v.pairs}
 RV.items[w.id]=rec;delete RV.drafts[w.id];RV.updated=new Date().toISOString();rvSave()}
function rvGo(d){rvBuild();rvI=Math.max(0,Math.min(rvList.length-1,rvI+d));rvRender();$('rvCard').scrollTop=0}
// Kontrol modu parolası: burada yalnızca özeti (hash) durur. Doğru parola bu telefonda bir kez sorulur.
const EDK={s:'Qq9XzR3x5+0eniBLHBRHEw==',h:'8fbkU7aCnYKEd5QIRGZs5Zcj3VE7wIPzjA+EU6SLLFU='};let edM=null;
function edKapi(go){try{if(localStorage.getItem('dgEd')===EDK.h.slice(0,16)){go();return}}catch(e){}
 if(edM)edM.remove();const m=edM=document.createElement('div');m.className='modal';m.id='mEd';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','edT');
 m.innerHTML=`<div class="box" style="text-align:center"><h2 id="edT">${L2('Kontrol modu','검수 모드')}</h2><p id="edD" style="margin:4px 0 14px;word-break:keep-all">${L2('Bu bölüm yalnızca editörler için. Lütfen parolayı yaz.','편집자만 쓰는 곳이에요. 비밀번호를 넣어 주세요.')}</p><form id="edF"><div class="field"><input id="edI" type="text" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" aria-label="${L2('Parola','비밀번호')}" aria-describedby="edE" style="text-align:center;letter-spacing:1px"></div><p id="edE" role="alert" style="min-height:1.4em;margin:8px 0;color:#b4231b;font-weight:700"></p><button class="primary" id="edGo" type="submit" style="width:100%">${L2('Aç','열기')}</button><button class="secondary" id="edNo" type="button" style="width:100%;margin-top:10px">${L2('Vazgeç','닫기')}</button></form></div>`;
 (document.querySelector('.app')||document.body).appendChild(m);
 const kapat=()=>{m.remove();if(edM===m)edM=null;if(/^#(kontrol|gramkontrol|metin)$/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
 m.querySelector('#edNo').onclick=kapat;m.onclick=e=>{if(e.target===m)kapat()};m.onkeydown=e=>{if(e.key==='Escape')kapat()};
 m.querySelector('#edF').onsubmit=async e=>{e.preventDefault();const b=m.querySelector('#edGo'),er=m.querySelector('#edE'),v=m.querySelector('#edI').value.trim();if(!v||b.disabled)return;b.disabled=true;er.textContent='';
  try{const u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(v),'PBKDF2',false,['deriveBits']),r=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u(EDK.s),iterations:600000},k,256));
   if(btoa(String.fromCharCode(...r))===EDK.h){try{localStorage.setItem('dgEd',EDK.h.slice(0,16))}catch(e){}m.remove();edM=null;go();return}
   er.textContent=L2('Parola doğru değil.','비밀번호가 달라요.')}catch(e){er.textContent=L2('Bir sorun oldu, tekrar dene.','문제가 생겼어요. 다시 해 보세요.')}
  b.disabled=false;m.querySelector('#edI').select()};
 setTimeout(()=>m.querySelector('#edI')&&m.querySelector('#edI').focus({preventScroll:true}),80)}
function openReview(){edKapi(openReview0)}
function openReview0(){if(!RV.unlocked){RV.unlocked=true;rvSave()}$('rvSet').hidden=false;
 if(NEWSET.size&&RV.newStart!==(window.NEW_BATCH||1)){RV.newStart=window.NEW_BATCH||1;rvSave();const f=[...NEWSET][0];rvLv=f.slice(0,f.indexOf(':'));rvUnit='all';rvFilter='new';rvI=0}
 if(!rvLv&&RV.pos&&(RV.pos.lv==='__TIP'||LEVELS.some(L=>L.id===RV.pos.lv))){const P=RV.pos;rvLv=P.lv;rvUnit=P.unit||'all';rvFilter=P.filter||'all';rvBuild();const i=rvList.findIndex(w=>w.id===P.id);rvI=i>=0?i:0}
 rvLv=rvLv||S.lv;rvBuild();show('review');rvRender()}
$('bReview2').onclick=()=>{$('mSet').hidden=true;openReview()};
window.addEventListener('hashchange',()=>{if(location.hash==='#kontrol'&&introDone)openReview();if(location.hash==='#metin'&&introDone)openMetinReview()});
$('rvQuit').onclick=()=>{show('home');renderHome()};
$('rvLv').onchange=e=>{rvLv=e.target.value;rvUnit='all';rvI=0;if(rvFilter==='new'&&!rvL(rvLv).words.some(isNew))rvFilter='all';rvBuild();rvRender()};
$('rvUnit').onchange=e=>{rvUnit=e.target.value;rvI=0;rvBuild();rvRender()};
$('rvFil').addEventListener('click',e=>{const b=e.target.closest('[data-rf]');if(b){rvFilter=b.dataset.rf;rvI=0;rvBuild();rvRender()}});
$('rvPrev').onclick=()=>rvGo(-1);$('rvNext').onclick=()=>rvGo(1);
$('rvOk').onclick=()=>{const w=rvList[rvI];rvStore();const keep=rvFilter!=='all';rvBuild();if(!keep||rvList[rvI]===w)rvGo(1);else rvRender()};
$('rvDel').onclick=()=>{const w=rvList[rvI];if((RV.items[w.id]||{}).st==='del'){delete RV.items[w.id];delete RV.drafts[w.id];rvSave();rvRender()}else{rvStore('del');rvBuild();if(rvList[rvI]===w)rvGo(1);else rvRender()}};
$('rvAdd').onclick=()=>{const d=document.createElement('div');d.className='rvpair';d.innerHTML='<input lang="ko"><input><button aria-label="sil">✕</button>';$('rvPairs').append(d);d.querySelector('input').focus();rvRefreshOk()};
$('rvPairs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){b.parentElement.remove();rvRefreshOk();rvDraft()}});
$('rvCard').addEventListener('input',()=>{rvRefreshOk();rvDraft()});
addEventListener('pagehide',()=>{if(!$('review').hidden)rvDraft()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('review').hidden)rvDraft()});
$('rvSay').onclick=()=>{const w=rvList[rvI];if(w)speak(w.lv==='A0-tip'?w.n:sayText(w),true)};
// gönderme
function rvPayload(){const items=RV.items;return {app:'덩어리숲',kind:'review',reviewer:S.name||'',updated:RV.updated||new Date().toISOString(),count:Object.keys(items).length,items}}
function rvFileName(ext){const d=new Date();return `deongeori-kontrol-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}.${ext}`}
function rvCSV(){const q=x=>'"'+String(x??'').replace(/"/g,'""')+'"';const rows=[['seviye','korece','eski_anlam','durum','yeni_anlam','yeni_es_kelimeler','not']];
 for(const [id,r] of Object.entries(RV.items))rows.push([r.lv,r.ko,r.otr,r.st,r.tr||'',(r.pairs||[]).map(p=>p.join('=')).join('; '),r.note||'']);
 return '﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')}
function rvDownload(text,name,type){const b=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
$('rvSend').onclick=()=>{const its=Object.values(RV.items);$('rvxStat').textContent=t('rvxStat',its.length,its.filter(x=>x.st==='edit').length,its.filter(x=>x.st==='del').length);$('mRvx').hidden=false};
$('rvxClose').onclick=()=>{$('mRvx').hidden=true};
$('rvxDown').onclick=()=>rvDownload(JSON.stringify(rvPayload(),null,1),rvFileName('json'),'application/json');
$('rvxCsv').onclick=()=>rvDownload(rvCSV(),rvFileName('csv'),'text/csv');
$('rvxShare').onclick=async()=>{const f=new File([JSON.stringify(rvPayload(),null,1)],rvFileName('json'),{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'덩이 kontrol'})}catch(e){}}
 else{alert(t('rvxNoShare'));rvDownload(JSON.stringify(rvPayload(),null,1),rvFileName('json'),'application/json')}};


// ---------- Dil bilgisi kontrolü (Aslı için): #gramkontrol — Türkçe metinleri düzelt, not yaz, JSON gönder ----------
let GRK=null;
function grkItems(){const it=[],strip=h=>h.replace(/<[^>]+>/g,'');
 GRAM.forEach(g=>{const L=g.no+'. '+g.ko;
  it.push({k:g.id+':title',sec:L,ko:g.ko,tr:g.tr,lab:'Başlık'},{k:g.id+':sub',sec:L,ko:g.sub.ko,tr:g.sub.tr,lab:'Alt başlık'},{k:g.id+':ex',sec:L,ko:strip(g.ex.ko),tr:strip(g.ex.tr),lab:'Açıklama',long:1});
  g.rule.forEach((r,i)=>it.push({k:g.id+':rule'+i,sec:L,ko:r[0]+'  →  '+r[1],tr:'',lab:'Kural satırı'}));
  if(g.tip)it.push({k:g.id+':tip',sec:L,ko:strip(g.tip.ko),tr:strip(g.tip.tr),lab:'İpucu',long:1});
  g.eg.forEach((e,i)=>it.push({k:g.id+':eg'+i,sec:L,ko:e[0],tr:e[1],lab:'Örnek cümle',say:1}));
  g.s.forEach((s,i)=>it.push({k:g.id+':s'+i,sec:L,ko:grTxt(s[0])+'.',ctx:s[2]||'',tr:s[1],lab:'Soru cümlesi '+(i+1),say:1}));
  (g.ox||[]).forEach((o,i)=>it.push({k:g.id+':ox'+i,sec:L,ko:o[1],bad:o[0],tr:o[2],lab:'Doğru mu? (yanlış → doğru)',say:1}))});
 GR_N.forEach(([n,tr])=>it.push({k:'n:'+n,sec:'Hızlı tur kelimeleri',ko:n,tr,lab:'',say:1,sm:1}));return it}
function grkLoad(k){try{return JSON.parse(localStorage.getItem(k||'dg_grk')||'{}')}catch(e){return{}}}
function grkSave(){try{localStorage.setItem(GRK.key||'dg_grk',JSON.stringify(GRK.ed))}catch(e){}}
// yeni arayüz metinleri kontrolü (Aslı için): #metin — data/metin.js gerektiğinde yüklenir
function openMetinReview(){edKapi(openMetinReview0)}
function openMetinReview0(){const go=()=>{GRK={ed:grkLoad('dg_mtk'),key:'dg_mtk',type:'deongi-metin-kontrol',title:'Yeni metin kontrolü',sub:'Aslı Hoca için · 12 Aralık güncellemesi',items:(window.MTK||[]).map((x,i)=>({k:'m'+(i+1),sec:x.s,ko:x.ko,tr:x.tr,lab:'#'+(i+1)}))};GR=null;show('gram');$('grCount').textContent='';$('grProg').style.width='0%';grkRender()};if(window.MTK)go();else{const sc=document.createElement('script');sc.src='data/metin.js?v='+((document.querySelector('script[src*="app.js?v="]')||{}).src||'').replace(/.*v=/,'');sc.onload=go;document.head.appendChild(sc)}}
function openGramReview(){edKapi(openGramReview0)}
function openGramReview0(){GRK={ed:grkLoad(),items:grkItems()};GR=null;show('gram');$('grCount').textContent='';$('grProg').style.width='0%';grkRender()}
function grkRender(){const E=GRK.ed,secs=[...new Set(GRK.items.map(x=>x.sec))];let sec='',h=`<div class="grcard"><div class="grhead"><span class="grno">✓</span><div><b>${esc(GRK.title||'Dil bilgisi kontrolü')}</b><small>${esc(GRK.sub||'Aslı Hoca için · ücretsiz 3 konu')}</small></div></div>
  <p class="grex">Her kartta üstte <b>Korece</b>, altta <b>Türkçe</b> var. Türkçe doğruysa <b>✓</b>'ye dokun; değilse <b>✎</b>'ye dokun: Korece ve Türkçe metnin doğrusunu yazabilir, not bırakabilirsin. ${GRK.key==='dg_mtk'?'(Korece: ekranda anlatmak istediğimiz anlam · Türkçe: uygulamada görünen metin. “…” yerine sayı ya da kelime gelir.)':'(Açıklamalar, kurallar ve örnekler dahil her şey burada.)'} Bitince en alttaki <b>Gönder</b>. (Kayıtlar bu telefonda kalır.)</p>
  <div class="grknav">${secs.map((s,i)=>`<button type="button" data-sec="${i}" lang="ko">${esc(s)}</button>`).join('')}</div></div>`;
 GRK.items.forEach(x=>{const e=E[x.k]||{};if(x.sec!==sec){sec=x.sec;h+=`<h3 class="grks" id="grks${secs.indexOf(sec)}" lang="ko">${esc(sec)}</h3>`}
  h+=`<div class="grki${x.sm?' sm':''}${e.ok?' ok':''}${e.tr||e.note||e.ko?' ed':''}" data-k="${esc(x.k)}">${x.lab?`<small class="grkl">${esc(x.lab)}</small>`:''}
   ${x.ctx?`<div class="grkctx" lang="ko">💬 ${esc(x.ctx)}</div>`:''}${x.bad?`<div class="grkbad" lang="ko">✗ ${esc(x.bad)}</div>`:''}
   <div class="grkko${x.long?' long':''}" lang="ko">${x.bad?'✓ ':''}${esc(x.ko)}${x.say?`<button class="say sm" type="button" data-say="${esc(x.ko)}" aria-label="dinle">${SPK}</button>`:''}</div>
   <div class="grkr">${x.tr?`<span class="grktag">TR</span><span class="grko">${esc(x.tr)}</span>`:'<span class="grko"></span>'}<button type="button" class="grkok grked" data-ed="1" aria-label="düzelt">✎</button><button type="button" class="grkok" data-ok="1">✓</button></div>
   <div class="grkfix"${e.tr||e.note||e.ko?'':' hidden'}>${x.long?`<textarea class="grkin ko" data-f="ko" rows="3" lang="ko" placeholder="Düzeltilmiş Korece (gerekirse)">${esc(e.ko||'')}</textarea>`:`<input class="grkin ko" data-f="ko" lang="ko" placeholder="Düzeltilmiş Korece (gerekirse)" value="${esc(e.ko||'')}">`}${!x.tr?'':x.long?`<textarea class="grkin" data-f="tr" rows="3" placeholder="Düzeltilmiş Türkçe (gerekirse)">${esc(e.tr||'')}</textarea>`:`<input class="grkin" data-f="tr" placeholder="Düzeltilmiş Türkçe (gerekirse)" value="${esc(e.tr||'')}">`}
   <input class="grkin" data-f="note" placeholder="Not (Korece cümle, öneri…)" value="${esc(e.note||'')}"></div></div>`});
 const n=GRK.items.length,done=GRK.items.filter(x=>{const e=E[x.k]||{};return e.ok||e.tr||e.note||e.ko}).length;
 h+=`<div class="grend"><p><b>${done} / ${n}</b> satır kontrol edildi</p><button class="primary" type="button" id="grkSend">📤 Gönder (JSON)</button><button class="secondary" type="button" id="grkDown">⬇️ Dosyayı indir</button></div>`;
 grBox().innerHTML=h;
 grBox().querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{const t=$('grks'+b.dataset.sec);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
 grBox().querySelectorAll('.grki').forEach(r=>{const k=r.dataset.k;
  r.querySelector('[data-ok]').onclick=()=>{const e=E[k]=E[k]||{};e.ok=!e.ok;r.classList.toggle('ok',!!e.ok);grkSave()};
  r.querySelector('[data-ed]').onclick=()=>{const f=r.querySelector('.grkfix');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('.grkin').focus()};
  const sp=r.querySelector('[data-say]');if(sp)sp.onclick=()=>speak(sp.dataset.say,true);
  r.querySelectorAll('.grkin').forEach(inp=>inp.oninput=()=>{const e=E[k]=E[k]||{};e[inp.dataset.f]=inp.value.trim();if(!e[inp.dataset.f])delete e[inp.dataset.f];r.classList.toggle('ed',!!(e.tr||e.note||e.ko));grkSave()})});
 const pay=()=>{const d=new Date();return{type:GRK.type||'deongi-gram-kontrol',at:d.toISOString(),items:GRK.items.map(x=>{const e=E[x.k]||{};return{k:x.k,ko:x.ko,eski:x.tr,ok:!!e.ok,yeniKo:e.ko||'',yeni:e.tr||'',not:e.note||''}}).filter(x=>x.ok||x.yeni||x.yeniKo||x.not)}};
 const name=()=>rvFileName('json').replace('kontrol',GRK.key==='dg_mtk'?'metin-kontrol':'gram-kontrol');
 $('grkDown').onclick=()=>rvDownload(JSON.stringify(pay(),null,1),name(),'application/json');
 $('grkSend').onclick=async()=>{const f=new File([JSON.stringify(pay(),null,1)],name(),{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'덩이 gram kontrol'})}catch(e){}}else rvDownload(JSON.stringify(pay(),null,1),name(),'application/json')}}
window.addEventListener('hashchange',()=>{if(location.hash==='#gramkontrol'&&introDone)openGramReview()});

// ---------- İlerleme yedeği: dosya ya da kod ile başka telefona / Play uygulamasına taşı ----------
const BK=(()=>{const ko=()=>S.lang==='ko',T=(a,b)=>ko()?b:a;
 const enc=b=>{let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 const dec=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
 const payload=()=>{const p={app:'deongi-tr',v:1,date:new Date().toISOString(),S};try{if(RV&&Object.keys(RV.items||{}).length)p.RV=RV}catch(e){}return p};
 async function toCode(){const js=JSON.stringify(payload());if(typeof CompressionStream!=='undefined'){try{const b=await new Response(new Blob([js]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();return'DEONGI1.'+enc(b)}catch(e){}}return'DEONGI0.'+enc(new TextEncoder().encode(js))}
 async function fromCode(c){c=(c||'').trim().replace(/\s+/g,'');const m=c.match(/^DEONGI([01])\.(.+)$/);if(!m)throw 0;const u=dec(m[2]);
  if(m[1]==='0')return JSON.parse(new TextDecoder().decode(u));const t=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();return JSON.parse(t)}
 const fname=()=>{const d=new Date();return`deongi-yedek-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.json`};
 function msg(t,ok){const m=$('bkMsg');m.textContent=t;m.style.color=ok?'var(--ok)':'#c8402e'}
 function apply(p){if(!p||p.app!=='deongi-tr'||!p.S||typeof p.S!=='object'){msg(T('Bu bir Deongi yedeği değil.','덩이 백업 파일이 아니에요.'));return}
  const L=p.S.level||1,nm=p.S.name||'Deongi',d=(p.date||'').slice(0,10);
  if(!confirm(T(`Yedek bulundu: ${nm} · Seviye ${L} (${d}).\nBu telefondaki ilerlemenin yerine geçsin mi?`,`백업을 찾았어요: ${nm} · 레벨 ${L} (${d}).\n지금 이 폰의 기록을 이 백업으로 바꿀까요?`)))return;
  try{DBK.put(true);for(const k of ['cu','cv'])if(S[k]==null)delete p.S[k];else p.S[k]=S[k];p.S.ch='';p.S.rev=Math.max(S.rev,+lsGet(SKR)||0,+p.S.rev||0)+1;writeRec(p.S);if(p.RV)localStorage.setItem('deongeoriReview',JSON.stringify(p.RV))}catch(e){msg(T('Kaydedilemedi.','저장하지 못했어요.'));return}
  msg(T('Yüklendi! Uygulama yeniden açılıyor…','불러왔어요! 앱을 다시 열어요…'),true);setTimeout(()=>location.reload(),900)}
 function open(){$('bkT').textContent=T('İlerleme yedeği','기록 백업');$('bkSub').textContent=T('Seviyen, Deongi, yıldızların ve yanlış kelimelerin başka bir telefona ya da Google Play uygulamasına taşınır.','레벨, 덩이, 별, 틀린 단어를 다른 폰이나 Google Play 앱으로 옮길 수 있어요.');
  $('bkOutH').textContent=T('1. Bu telefonda: yedeği al','1. 지금 폰에서: 백업하기');$('bkOutP').textContent=T('Dosyayı kendine gönder (WhatsApp, e-posta…) ya da kodu kopyala.','파일을 나에게 보내거나(카카오톡, WhatsApp, 메일…) 코드를 복사해요.');
  $('bkShare').textContent=T('📤 Yedek dosyası','📤 백업 파일');$('bkCode').textContent=T('🔑 Kod göster','🔑 코드 보기');$('bkCopy').textContent=T('Kopyala','복사');
  $('bkInH').textContent=T('2. Yeni telefonda: yedeği yükle','2. 새 폰에서: 불러오기');$('bkInP').textContent=T('Yedek dosyasını seç ya da kodu buraya yapıştır.','백업 파일을 고르거나 코드를 붙여 넣어요.');
  $('bkFileL').textContent=T('📥 Dosyadan yükle','📥 파일에서 불러오기');$('bkCodeIn').placeholder=T('DEONGI1.… kodunu yapıştır','DEONGI1.… 코드 붙여 넣기');$('bkLoadCode').textContent=T('Kodla yükle','코드로 불러오기');$('bkClose').textContent=T('Kapat','닫기');
  $('bkCodeBox').hidden=true;$('bkMsg').textContent='';$('bkCodeIn').value='';$('mBak').hidden=false}
 // 자동 백업 목록 (이 휴대폰에 저장된 이전 기록)
 async function list(){const box=$('bkAuto');box.hidden=true;const a=await DBK.all();if(!a.length)return;
  $('bkAutoH').textContent=T('Otomatik yedekler (bu telefonda)','자동 백업 (이 휴대폰)');$('bkAutoP').textContent=T('Kaydın kaybolduysa buradan geri yükleyebilirsin.','기록이 사라졌다면 여기서 되돌릴 수 있어요.');
  $('bkAutoL').innerHTML=a.map((x,i)=>`<button class="chip" type="button" data-bk="${i}">↩ ${esc(new Date(x.t).toLocaleDateString(ko()?'ko-KR':'tr-TR',{month:'short',day:'numeric'}))} · ${LVN(+x.level||1)} · ${+x.xp||0} ${T('besin','양분')}</button>`).join('');
  $('bkAutoL').onclick=e=>{const b=e.target.closest('[data-bk]');if(!b)return;const x=a[+b.dataset.bk];try{apply({app:'deongi-tr',date:new Date(x.t).toISOString(),S:JSON.parse(x.js)})}catch(err){msg(T('Yüklenemedi.','불러오지 못했어요.'))}};box.hidden=false}
 $('bBackup').onclick=()=>{open();list()};$('bkClose').onclick=()=>{$('mBak').hidden=true};
 $('bkShare').onclick=async()=>{const js=JSON.stringify(payload()),f=new File([js],fname(),{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Deongi yedek'});return}catch(e){if(e&&e.name==='AbortError')return}}
  rvDownload(js,fname(),'application/json');msg(T('Dosya indirildi (İndirilenler klasörü).','파일을 내려받았어요 (다운로드 폴더).'),true)};
 $('bkCode').onclick=async()=>{$('bkCodeOut').value=await toCode();$('bkCodeBox').hidden=false;$('bkCodeOut').select()};
 $('bkCopy').onclick=async()=>{const v=$('bkCodeOut').value;try{await navigator.clipboard.writeText(v)}catch(e){$('bkCodeOut').select();try{document.execCommand('copy')}catch(_){}}msg(T('Kod kopyalandı! Kendine gönder.','코드를 복사했어요! 나에게 보내 두세요.'),true)};
 $('bkFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const t=await f.text();let p;try{p=JSON.parse(t)}catch(_){p=await fromCode(t)}apply(p)}catch(err){msg(T('Dosya okunamadı.','파일을 읽지 못했어요.'))}};
 $('bkLoadCode').onclick=async()=>{try{apply(await fromCode($('bkCodeIn').value))}catch(e){msg(T('Kod geçersiz. Tamamını kopyaladığından emin ol.','코드가 올바르지 않아요. 전체를 복사했는지 확인해 주세요.'))}};
 return{open:()=>{open();list()}}})();
// ---------- 날짜별 자동 백업 (IndexedDB, 최근 10개) ----------
const DBK=(()=>{let dbp=null;
 const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open('deongiTR',1);r.onupgradeneeded=()=>r.result.createObjectStore('bk',{keyPath:'k'});r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>no(r.error)}));
 const has=()=>S.xp>0||Object.keys(S.mem||{}).length>0;
 const rd=d=>new Promise((ok,no)=>{const r=d.transaction('bk').objectStore('bk').getAll();r.onsuccess=()=>ok(r.result.sort((a,b)=>b.t-a.t));r.onerror=()=>no(r.error)});
 // force: 초기화·불러오기 직전 기록은 따로 남긴다. 평소에는 하루 1개, 양분이 더 적은 기록으로는 바꾸지 않는다
 async function put(force){try{if(!has())return;const now=Date.now(),x={k:force?'r'+now:'d'+dayNo(),t:now,level:S.level,xp:S.xp,js:JSON.stringify(S)};
  const d=await db(),a=await rd(d),old=a.find(o=>o.k===x.k);if(old&&old.xp>x.xp)return;
  const st=d.transaction('bk','readwrite').objectStore('bk');st.put(x);a.filter(o=>o.k!==x.k).slice(9).forEach(o=>st.delete(o.k))}catch(e){}}
 async function all(){try{return await rd(await db())}catch(e){return[]}}
 return{put,all,has}})();
setTimeout(()=>DBK.put(),4000);document.addEventListener('visibilitychange',()=>{if(document.hidden)DBK.put()});
// 브라우저가 저장 공간을 정리할 때 기록을 지우지 않도록 요청 (Chrome 계열은 묻지 않고 처리)
document.addEventListener('click',()=>{try{if(!/Firefox/i.test(navigator.userAgent)&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}},{once:true});
// 기록이 비어 있는데 자동 백업이 있으면 한 번 물어본다 (직접 초기화한 경우는 제외)
async function offerRestore(){try{if(DBK.has()||S.wiped||S.noRest)return;const a=await DBK.all();if(!a.length||DBK.has())return;S.noRest=1;save();
 if(confirm(L2('Bu telefonda eski bir kaydın var. Yedek listesini açalım mı?','이 휴대폰에 이전 기록이 있어요. 백업 목록을 열까요?')))BK.open()}catch(e){}}
// ---------- güncelleme notları ----------
const NOTES=[
 ['12.09','2027-01-02',{tr:['Menü ve Deongi’nin konuşma balonları sadeleşti'],ko:['메뉴와 덩이 말풍선을 간결하게 정리했어요']},609],
 ['12.08','2027-01-02',{tr:['Ders bitince Deongi artık Korece sesli soruyor. Konuşma balonuna dokunursan yeniden dinlersin','Ders sonu ekranında yanlış yaptığın kelimeler daha rahat görünüyor'],ko:['공부를 마치면 덩이가 한국어로 물어봐요. 말풍선을 누르면 다시 들을 수 있어요','끝 화면에서 틀린 단어가 더 많이 보여요']},608],
 ['12.07','2027-01-02',{tr:['Üniversite haritasında won tutarlarının yanında TL ve dolar karşılığı da görünüyor'],ko:['유학 지도의 원화 옆에 리라와 달러가 함께 보여요']},607],
 ['12.06','2027-01-02',{tr:['Deongi kâğıt uçağıyla geliyor! Bayrağa dokun, deongi.com’daki Kore üniversite haritası açılsın','Ders bitince Deongi sana bir şey soruyor: konuşma balonuna dokun, TOPIK başvurusuna ya da Kore’de üniversite bilgilerine bak','TOPIK sekmesinde başvuru adımları artık sınav tarihinin hemen altında'],ko:['덩이가 종이비행기를 타고 와요! 깃발을 누르면 deongi.com의 한국 유학 지도가 열려요','공부를 마치면 덩이가 물어봐요. 말풍선을 누르면 TOPIK 접수 방법이나 유학 정보를 볼 수 있어요','TOPIK 탭에서 접수 방법이 시험 날짜 바로 아래에 있어요']},606],
 ['12.05','2027-01-02',{tr:['Kore’de okumak isteyenlere harita geldi: 33 üniversite, TOPIK bursları ve Türkiye’den giden öğrenci sayısı. Menü, Kore’de Üniversite','Hangıl’ın ilk dersinde artık Türkiye kelimesini de okuyorsun'],ko:['한국 유학 지도가 생겼어요. 대학교 33곳, TOPIK 장학금, 튀르키예 학생 수를 볼 수 있어요. 메뉴 › 한국 유학','한글 첫 수업에서 이제 튀르키예라는 단어도 읽어요']},604],
 ['12.04','2027-01-02',{tr:['Hangıl derslerinde harf sesleri daha net: artık hepsi Sun-hi’nin sesiyle. İlk derste harfe dokununca önce harfi, sonra heceyi duyuyorsun'],ko:['한글 공부의 글자 소리가 더 또렷해졌어요. 이제 모두 선희 목소리예요. 첫 수업에서는 글자 소리가 먼저 나오고 음절 소리가 이어져요']},603],
 ['12.03','2027-01-02',{tr:['Hangıl’ın ilk dersi yenilendi: harflere dokun, blokları birleştir, resmi tamamla. Artık beklemek yok'],ko:['한글 첫 수업이 새로워졌어요. 글자를 눌러 블록을 합치고 그림을 완성해요. 이제 기다리지 않아도 돼요']},602],
 ['12.02','2027-01-02',{tr:['Gizlilik politikası yenilendi: hangi oyunun ve TOPIK çalışmasının kaç kez açıldığını isimsiz olarak sayıyoruz'],ko:['개인정보 처리방침을 고쳤어요. 어떤 게임과 TOPIK 연습을 몇 번 열었는지 이름 없이 세요']},601],
 ['12.01','2027-01-02',{tr:['Uygulama ilk kez açılırken başlangıç ekranı çok daha çabuk geliyor'],ko:['앱을 처음 열 때 시작 화면이 훨씬 빨리 나와요']},600],
 ['12.00','2027-01-01',{tr:['Uygulama artık daha hızlı açılıyor. Yeni sürüm arka planda iniyor','İlk rehberde konuşma balonu düğmelerin üstüne gelmiyor','Hangıl’a yeni başlayanlar ana sayfadan doğrudan harflere geçiyor'],ko:['앱이 더 빨리 열려요. 새 버전은 뒤에서 받아요','첫 안내에서 말풍선이 단추를 가리지 않아요','한글을 처음 배우는 사람은 첫 화면에서 바로 글자로 가요']},599],
 ['11.99','2026-12-31',{tr:['Mutlu yıllar! 2 Ocak’a kadar ana sayfada havai fişekler var. Gökyüzüne dokun, orada da patlasın','31 Aralık’ta İstanbul saatiyle gece yarısına 10 saniye kala geri sayım başlıyor'],ko:['새해 복 많이 받으세요! 1월 2일까지 첫 화면에 불꽃놀이가 나와요. 하늘을 누르면 그 자리에서도 터져요','이스탄불 시간으로 12월 31일 자정 10초 전부터 함께 숫자를 세요']},598],
 ['11.98','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: internet yavaşken büyükannenin sesinin çıkmaması düzeltildi'],ko:['덩이 꽃이 피었습니다: 인터넷이 느릴 때 할머니 말소리가 안 나오던 것을 고쳤어요']},596],
 ['11.97','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: başlangıç ekranı hemen açılıyor, süre “başla” sözüyle birlikte başlıyor'],ko:['덩이 꽃이 피었습니다: 시작 화면이 바로 나오고, 시간은 "시작한다!"부터 흘러요']},595],
 ['11.96','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: hibiskus ağacı artık kocaman'],ko:['덩이 꽃이 피었습니다: 무궁화나무가 아주 커졌어요']},594],
 ['11.95','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: yazılar başlar başlamaz görünüyor'],ko:['덩이 꽃이 피었습니다: 시작하자마자 글자가 바로 보여요']},593],
 ['11.94','2026-12-31',{tr:['Oyun listesindeki resimler artık hemen açılıyor'],ko:['게임 목록의 그림이 이제 바로 나와요']},592],
 ['11.93','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: büyükanneye yaklaştıkça sorular zorlaşıyor','Yazılar artık sesle aynı anda çıkıyor'],ko:['덩이 꽃이 피었습니다: 할머니와 가까워질수록 문제가 어려워져요','글자가 이제 소리와 같은 때에 나와요']},591],
 ['11.92','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: büyükanne artık gerçek oyun ezgisiyle sesleniyor','Hafif, gerilimli bir fon müziği eklendi'],ko:['덩이 꽃이 피었습니다: 할머니가 이제 놀이 가락에 맞춰 외쳐요','조용하고 긴장되는 배경음악이 깔려요']},590],
 ['11.91','2026-12-31',{tr:['Hibiskus Çiçeği Açtı: oyun bitince sonucunu resimli paylaş'],ko:['덩이 꽃이 피었습니다: 게임이 끝나면 기록을 그림으로 공유할 수 있어요']},589],
 ['11.90','2026-12-31',{tr:['Yeni oyun: Hibiskus Çiçeği Açtı! Basılı tut ve koş, büyükanne dönünce dur','Büyükannenin sözünü dinle, doğru resmi seç. 120 yeni söz var'],ko:['새 게임: 덩이 꽃이 피었습니다! 꾹 눌러 달리고, 할머니가 돌아보면 멈춰요','할머니 말을 듣고 맞는 그림을 골라요. 행동 말이 120개 있어요']},588],
 ['11.89','2026-12-31',{tr:['Eksiklerim: sen bırakana kadar sorular devam ediyor','Öğretmenin onayladığı yeni sorular da burada çıkacak'],ko:['약한 유형: 그만할 때까지 문제가 계속 나와요','선생님이 확인한 새 문제도 여기에 나와요']},587],
 ['11.88','2026-12-31',{tr:['TOPIK Ⅰ Seviye Testi açıldı: 15 soruda tahminî puanını gör','6–10. deneme sınavları hazırlanıyor'],ko:['TOPIK Ⅰ 레벨 테스트를 열었어요. 15문제로 예상 점수를 알아봐요','모의고사 6~10회를 준비하고 있어요']},585],
 ['11.87','2026-12-31',{tr:['Deongi Nerede: resmi kaydırırken ya da büyütürken menüler gizleniyor, durunca geri geliyor','İpucuna iki kez dokununca kapanıyor'],ko:['덩이는 어디에: 그림을 움직이거나 키우는 동안 메뉴가 숨고, 멈추면 다시 나와요','힌트를 두 번 누르면 접혀요']},584],
 ['11.86','2026-12-31',{tr:['Telefon artık doğru ve yanlış cevaplarda, oyunlarda ve seviye atlarken hafifçe titriyor (Android)','Ayarlar’dan titreşimi kapatabilirsin'],ko:['정답과 오답, 게임, 레벨 업 때 휴대폰이 살짝 울려요(안드로이드)','설정에서 진동을 끌 수 있어요']},583],
 ['11.85','2026-12-30',{tr:['Deongi Nerede: üç yeni yer! Galata Kulesi, Topkapı Sarayı ve Dolmabahçe Sarayı','Artık 60 bulmaca var, 60 gün boyunca her gün yenisi'],ko:['덩이는 어디에: 새 장소 세 곳! 갈라타 탑, 톱카프 궁전, 돌마바흐체 궁전','이제 60문제예요. 60일 동안 날마다 새 문제가 나와요']},582],
 ['11.84','2026-12-30',{tr:['Deongi Nerede: bonus artık kalabalıktaki 7 Koreli için! Kimleri arayacağını başlamadan önce gör','Deongi’yi kaç saniyede bulduğunu resimli paylaş'],ko:['덩이는 어디에: 이제 사람들 속 한국 사람 7명을 찾으면 보너스를 받아요. 누구를 찾는지 시작 전에 보여 줘요','덩이를 몇 초 만에 찾았는지 그림으로 공유할 수 있어요']},581],
 ['11.83','2026-12-30',{tr:['Deongi Nerede: telefonda büyüteç düğmesi kalktı, resmi iki parmağınla büyütebilirsin'],ko:['덩이는 어디에: 휴대폰에서 돋보기 단추를 없앴어요. 두 손가락으로 키우면 돼요']},580],
 ['11.82','2026-12-30',{tr:['Deongi Nerede: resmin altındaki boş yer kalktı, kalabalık en alta kadar devam ediyor'],ko:['덩이는 어디에: 그림 아래쪽 빈 곳을 없애고 맨 아래까지 사람들로 채웠어요']},579],
 ['11.81','2026-12-30',{tr:['Yeni oyun: Deongi Nerede? İstanbul kalabalığında saklanan Deongi’yi bul. Her gün yeni bir yer','Kedileri, bisikletlileri, hanbok giyenleri de bul, bonus besin kazan','Zorlanırsan ampule dokun, Korece bir ipucu çıkar'],ko:['새 게임: 덩이는 어디에? 이스탄불 사람들 속에 숨은 덩이를 찾아요. 하루에 한 곳씩 열려요','고양이, 자전거 타는 사람, 한복 입은 사람을 찾으면 보너스 양분을 받아요','어려우면 전구를 눌러 한국어 힌트를 봐요']},578],
 ['11.80','2026-12-30',{tr:['TOPIK I 2. Deneme açıldı: 30 dinleme, 40 okuma sorusu, Türkçe açıklamalı','Eksiklerim bölümünde artık iki denemenin soruları birlikte geliyor','Gece görünümünde sarı mesaj balonundaki yazı artık rahat okunuyor'],ko:['TOPIK Ⅰ 모의고사 2회가 열렸어요: 듣기 30문제, 읽기 40문제, 터키어 풀이','약한 유형에 1회와 2회 문제가 함께 나와요','밤 화면에서 노란 말풍선의 글자가 잘 보여요']},577],
['11.79','2026-12-30',{tr:['Eksiklerim sekmesindeki bazı ifadeler, Aslı Hoca’nın önerileriyle düzeltildi.'],ko:['아슬르 선생님 의견으로 약한 유형 탭의 표현을 고쳤어요.']},576],
['11.78','2026-12-30',{tr:['TOPIK bölümündeki dil bilgisi derslerinin tanıtımı ve başlıklar, Aslı Hoca’nın önerileriyle düzeltildi.'],ko:['아슬르 선생님 의견으로 TOPIK 문법 강의 소개와 제목을 고쳤어요.']},575],
['11.77','2026-12-30',{tr:['TOPIK takvimindeki başvuru bilgisi ve dil bilgisi derslerinin tanıtımı, Aslı Hoca’nın önerileriyle düzeltildi.'],ko:['아슬르 선생님 의견으로 TOPIK 접수 안내와 문법 강의 소개를 고쳤어요.']},574],
['11.76','2026-12-30',{tr:['TOPIK takvimindeki Türkçe başlık, Aslı Hoca’nın önerisiyle düzeltildi.'],ko:['아슬르 선생님 의견으로 TOPIK 일정의 터키어 제목을 고쳤어요.']},573],
['11.75','2026-12-30',{tr:['Hazırlanan TOPIK seviye testinde dinleme sorularının metni artık test sırasında gösterilmiyor.'],ko:['준비 중인 TOPIK 레벨 테스트의 듣기에서 글을 볼 수 없게 했어요.']},572],
['11.74','2026-12-30',{tr:['Kelime ekranı yenilendi: Önce konunu seç, sonra kartlarla öğren ya da testi çöz.','Her konunun ne kadarını öğrendiğini çubukta görebilirsin.'],ko:['단어 화면을 새로 바꿨어요. 주제를 그림 칸에서 고르고, 카드나 퀴즈로 공부해요.','주제마다 얼마나 외웠는지 막대로 보여요.']},571],
['11.73','2026-12-30',{tr:['TOPIK dinleme kayıtlarında soru cümlelerinin tonlaması daha doğal oldu.'],ko:['TOPIK 듣기에서 질문 문장의 끝 억양을 더 자연스럽게 고쳤어요.']},570],
['11.72','2026-12-30',{tr:['TOPIK I 1. deneme sınavı açıldı! Alıştırma yapabilir ya da sınav gibi çözebilirsin.','Eksiklerim sekmesinde zorlandığın soru türlerini seçip çözebilirsin.'],ko:['TOPIK Ⅰ 모의고사 1회를 열었어요! 연습하거나 시험처럼 풀 수 있어요.','약한 유형 탭에서 어려운 유형만 골라 풀 수 있어요.']},569],
['11.71','2026-12-30',{tr:['TOPIK deneme sınavları 1’den 5’e kadar kutularla gösteriliyor. Sınavlar hazırlanıyor.'],ko:['TOPIK 모의고사를 1회부터 5회까지 칸으로 보여 줘요. 문제는 준비 중이에요.']},568],
['11.70','2026-12-30',{tr:['Hazırlanan TOPIK deneme sınavında artık alıştırma ya da sınav gibi çözmeyi, tümünü, yalnızca dinlemeyi ya da okumayı seçebileceksin.'],ko:['준비 중인 TOPIK 모의고사에서 연습과 시험처럼 풀기를 고르고, 전체·듣기·읽기로 나눠 풀 수 있게 했어요.']},567],
['11.69','2026-12-30',{tr:['Hazırlanan TOPIK seviye testine Korece ses kayıtları eklendi.'],ko:['준비 중인 TOPIK 레벨 테스트에 한국어 음성을 넣었어요.']},566],
['11.68','2026-12-30',{tr:['TOPIK seviye testi hazırlanıyor: Türkçe çeviri, cevap ve açıklamalar eklendi.','Her soru için 90 saniyelik süre eklendi.'],ko:['준비 중인 TOPIK 레벨 테스트에 번역, 정답, 해설을 넣었어요.','한 문제에 90초씩 시간이 생겼어요.']},565],
['11.67','2026-12-30',{tr:['TOPIK Ⅰ seviye testi hazırlanıyor: 15 soruda 1. ve 2. seviyeye ne kadar yakın olduğunu göreceksin'],ko:['TOPIK Ⅰ 레벨 테스트를 준비하고 있어요: 15문제로 1급과 2급에 얼마나 가까운지 알아봐요']},564],
['11.66','2026-12-30',{tr:['TOPIK sekmesi yenilendi: önce takvim, sonra dil bilgisi, deneme ve eksik konular','Dil bilgisi konularını TOPIK’e göre yeniden hazırlıyoruz'],ko:['TOPIK 탭을 새로 정리했어요: 일정, 문법, 모의고사, 약한 유형 차례예요','문법은 TOPIK에 맞춰 새로 준비하고 있어요']},563],
['11.65','2026-12-30',{tr:['TOPIK sekmesinde yeni Takvim: sınava kaç gün kaldı, sınav tarihleri ve başvuru yerleri','TOPIK kelimeleri Öğren › Kelime bölümünde'],ko:['TOPIK 탭에 일정이 생겼어요: 시험까지 남은 날, 시험 날짜, 접수하는 곳','TOPIK 단어는 배우기 › 단어에 있어요']},562],
['11.64','2026-12-30',{tr:['Yeni TOPIK sekmesi: TOPIK kelimeleri ve sınav bilgisi tek yerde','TOPIK Ⅰ alıştırma soruları yakında burada'],ko:['TOPIK 탭이 생겼어요: TOPIK 단어와 시험 안내를 한곳에','TOPIK Ⅰ 연습문제도 곧 여기서 풀 수 있어요']},561],
['11.63','2026-12-30',{tr:['Google ile girişte politikayı okuma ve onay artık iki ayrı kutu. Gizlilik Politikası da daha ayrıntılı 🔒'],ko:['Google 로그인에서 방침 확인과 동의를 따로 골라요. 개인정보처리방침도 더 자세해졌어요 🔒']}],
['11.62','2026-12-29',{tr:['Kelime öbeği sorularında “Senin cevabın” düğmesi artık seçtiğin öbeği okuyor 🔊'],ko:['짝꿍어휘 문제에서 ‘내가 고른 답’ 버튼을 누르면 이제 고른 표현 그대로 들려요 🔊']}],
['11.61','2026-12-29',{tr:['Yazma tablette de yan ekranda açılıyor ✍️','Yazma artık yan ekranda açılıyor: kutular çok daha büyük ✍️','Bitki arkadaşların yüzleri gövdelerine tam oturdu: gözler ve yanaklar artık ince gövdelerden taşmıyor 🌿'],ko:['태블릿에서도 쓰기가 가로 화면으로 열려요 ✍️','쓰기를 시작하면 화면이 가로로 바뀌어 칸이 훨씬 커져요 ✍️','식물 친구들의 표정이 몸에 꼭 맞게 들어갔어요. 가는 줄기에서도 눈과 볼이 삐져나오지 않아요 🌿']}]
];
// 유학을 숨긴 동안은 새 소식에서도 유학 글을 뺌
if(!UNI_AC)for(let i=NOTES.length;i--;){const n=NOTES[i][2],f=l=>l.filter(x=>!/[Üü]niversite|Kore’de oku|유학/.test(x));n.tr=f(n.tr);n.ko=f(n.ko);if(!n.tr.length)NOTES.splice(i,1)}
const BUILD=((document.querySelector('script[src*="app.js?v="]')||{}).src||'').replace(/.*v=(\d+).*/,'$1');
function renderNotes(acik){// tarihe göre grupla; yalnızca en yeni gün açık, diğerleri kapalı
 const ko=S.lang==='ko',g=[];NOTES.concat(window.ESKI_NOT||[]).forEach(([v,d,n,b])=>{let x=g.find(y=>y.d===d);if(!x)g.push(x={d,v:[],it:[],b:0});x.v.push(v);if(b>x.b)x.b=b;x.it.push(...n[S.lang])});
 const day=(x,i)=>`<details class="nday"${i===0?' open':''}><summary><span>${x.d.replace(/-/g,'.')}${x.b?` · v${x.b}`:''}</span><small>${x.it.length} ${ko?'개':'yenilik'}</small></summary><ul>${x.it.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`;
 const N=3,old=g.slice(N);
 $('notesBody').innerHTML=(BUILD?`<p style="margin:0 0 8px;font-size:13px;opacity:.75;text-align:center">${ko?'지금 버전':'Şu anki sürüm'} v${NOTES[0][0]} · v${BUILD}</p>`:'')+g.slice(0,N).map(day).join('')+`<details class="nold"${acik?' open':''}><summary>${ko?'이전 업데이트 보기':'Daha eski güncellemeler'}${window.ESKI_NOT?ko?` (${old.length}일)`:` (${old.length} gün)`:''}</summary>${old.map((x)=>day(x,1)).join('')}</details>`;
 const d=$('notesBody').querySelector('.nold');if(!window.ESKI_NOT)d.addEventListener('toggle',()=>{if(!d.open||d.dataset.y)return;d.dataset.y=1;const x=document.createElement('script');x.src='data/eski-notlar.js?v='+BUILD;x.onload=()=>renderNotes(true);x.onerror=()=>{x.remove();delete d.dataset.y;d.open=false};document.head.appendChild(x)})}
$('bNotesX').onclick=()=>{$('mNotes').hidden=true};
$('mBook').addEventListener('click',e=>{if(e.target.id==='mBook')$('mBook').hidden=true});
$('bNotes').onclick=()=>{renderNotes();$('mSet').hidden=true;$('mNotes').hidden=false;$('mNotes').querySelector('.box').scrollTop=0};
$('bNotesOk').onclick=()=>{$('mNotes').hidden=true};

// ---------- arka plan müziği (WebAudio ile üretilir) ----------
let lastSpeak=-1e9;
// iOS: web sesi (müzik/efekt) ile cihaz okuması aynı anda çalınca okuma gecikir ve cızırdar
const IOSA=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const BGM=(()=>{
 // Fon müziği: önceden kaydedilmiş halk ezgileri (music/*.mp3), rastgele sırayla.
 // Eskiden müzik cihazda anlık sentezleniyordu; zayıf telefonlarda takılıp susuyordu.
 //  · Kâtibim, Dere Geliyor Dere, Hey Onbeşli, Entarisi Ala Benziyor (Türk) · 아리랑, 밀양아리랑, 도라지타령 (Kore)
 const N=m=>440*Math.pow(2,(m-69)/12);
 const SONGS=['katibim','dere','arirang','miryang','onbesli','entari','doraji'];
 let hushSfx=false,hushOn=false,hushWas=false,hushT=null,studyOn=false,duckWatch=null,ctx=null,master=null,el=null,routed=false,on=false,song=null,lastSong=-1,offT=null;
 // Efekt sesleri ctx'ten (hızlı), müzik ayrı yoldan çalar: telefon meşgulken cızırdamasın.
 // iOS dışında müzik doğrudan <audio> ile (WebAudio'dan geçmez); iOS'ta el.volume değişmediği için büyük tamponlu ayrı bir ctx (mctx) kullanılır.
 let mctx=null,cur=0,tgt=0,rate=1,dk=1,dkT=1,rT=null,sonT=-1,takil=0;
 function init(){ctx=new (window.AudioContext||window.webkitAudioContext)()}
 function uygula(){const v=Math.max(0,Math.min(1,cur*dk));if(routed)master.gain.setTargetAtTime(v,mctx.currentTime,.03);else if(el)el.volume=v}
 function adim(){if(rT)return;let o=performance.now();rT=setInterval(()=>{const n=performance.now(),d=Math.min(.2,(n-o)/1000);o=n;const git=(a,b,r)=>a<b?Math.min(b,a+r*d):Math.max(b,a-r*d);cur=git(cur,tgt,rate);dk=git(dk,dkT,dkT<dk?4:1.2);uygula();if(cur===tgt&&dk===dkT){clearInterval(rT);rT=null}},30)}
 // iOS: <audio> → WebAudio yolu, başka bir ses çalınca sık sık susuyor. Şarkıyı belleğe açıp efektlerle aynı yoldan çalan, <audio> gibi davranan küçük bir çalar
 function tampon(c,out){let buf=null,src=null,off=0,t0=0,url='',want=false,ver=0,bitti=false,yuk=false;const H={},cal=(k)=>(H[k]||[]).forEach(f=>f());
  const bas=()=>{if(!buf||src||!want)return;const x=c.createBufferSource();x.buffer=buf;x.connect(out);x.onended=()=>{if(src!==x)return;src=null;off=0;want=false;bitti=true;cal('ended')};if(off>=buf.duration-.05)off=0;x.start(0,off);t0=c.currentTime;src=x;bitti=false};
  const al=()=>{const v=ver;if(yuk||buf||!url)return;yuk=true;fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,n)=>c.decodeAudioData(a,y,n))).then(b=>{if(v!==ver)return;yuk=false;buf=b;bas()}).catch(()=>{if(v!==ver)return;yuk=false;cal('error')})};
  return{yeni(c2,o2){if(src){off+=c.currentTime-t0;src.onended=null;try{src.stop()}catch(e){}src=null}c=c2;out=o2;bas()},get paused(){return!want},get ended(){return bitti},get loading(){return yuk},get currentTime(){return src?off+c.currentTime-t0:off},get src(){return url},
   set src(u){this.pause();ver++;yuk=false;buf=null;off=0;bitti=false;url=u},addEventListener(k,f){(H[k]=H[k]||[]).push(f)},
   play(){want=true;al();bas();return Promise.resolve()},pause(){want=false;if(!src)return;off+=c.currentTime-t0;const x=src;src=null;x.onended=null;try{x.stop()}catch(e){}}}}
 function mYap(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
   const m=mctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'});m.onstatechange=()=>{if(m===mctx&&on&&m.state!=='running'&&!document.hidden)setTimeout(()=>BGM.wake(),300)};
   master=m.createGain();master.gain.value=Math.max(0,Math.min(1,cur*dk));master.connect(m.destination)}
 // 다른 앱에 다녀오면 아이폰이 소리 장치를 끊어 놓음: 돌아와서 처음 누를 때 새로 만들고, 듣던 곳부터 이어서
 let kirik=false;function tazele(){if(hushOn)return;
  if(kirik){kirik=false;try{if(ctx){const o=ctx;init();o.close().catch(()=>{})}}catch(e){}
   if(routed&&el&&el.yeni)try{const o=mctx;mYap();el.yeni(mctx,master);try{o.onstatechange=null;o.close().catch(()=>{})}catch(e){}sonT=-1;takil=0;if(on&&el.paused)play()}catch(e){}}
  if(on){if(mctx&&mctx.state!=='running')mctx.resume().catch(()=>{});if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});if(el&&el.paused&&!voiceBusy())play()}}
 ['pointerup','touchend','click'].forEach(n=>document.addEventListener(n,()=>{if(el&&(kirik||on&&(mctx&&mctx.state!=='running'||el.paused)))tazele()},true));
 function mkEl(){if(el)return;
  if(IOSA)try{mYap();el=tampon(mctx,master);routed=true}catch(e){mctx=null;el=null;routed=false}
  if(!el){el=new Audio();el.preload='auto';el.setAttribute('playsinline','')}
  el.addEventListener('ended',()=>{if(on){pick();play()}});
  el.addEventListener('error',()=>{if(on)setTimeout(()=>{if(on){pick();play()}},4000)});}
 function pick(){let i;do i=Math.floor(Math.random()*SONGS.length);while(i===lastSong&&SONGS.length>1);lastSong=i;song=SONGS[i];el.src='music/'+song+'.mp3?v=2';try{npShow(song)}catch(e){}}
 function play(){try{const p=el.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 function vol(){return (S.vol/100)*.5}
 function ramp(v,sec){tgt=v;rate=Math.max(.02,Math.abs(v-cur)/sec);adim()}
 return{
  start(fast){if(!S.music)return;if(hushOn){hushWas=true;return}try{if(!ctx)init();mkEl();ctx.resume();if(mctx)mctx.resume();if(on)return;on=true;clearTimeout(offT);if(!song||el.ended)pick();if(el.paused)cur=0;play();
   ramp(vol(),fast?.6:2.5);uygula();try{npShow(song)}catch(e){}}catch(e){}},
  stop(){if(!on)return;on=false;ramp(0,.8);clearTimeout(offT);offT=setTimeout(()=>{if(!on&&el)el.pause()},900)},
  setVol(){if(on)ramp(vol(),.15)},
  // çalışma ekranlarında müzik hep kısık kalır, okuma için açılıp kapanmaz (iOS'ta gecikme olmasın)
  study(v){studyOn=v;clearInterval(duckWatch);dkT=v?.32:1;adim()},
  duck(d){if(!el||studyOn)return;dkT=d?.3:1;adim();
   clearInterval(duckWatch);if(d){let n=0;duckWatch=setInterval(()=>{n++;if(n>2&&!voiceBusy()||n>40)BGM.duck(false)},400)}else this.wake()},
  // okuma (TTS) sürerken ya da yeni bittiyse müziği yeniden başlatma: iOS'ta müzik çalmaya başlayınca okuma yarıda kesilir
  // say: 2,5 saniyede bir gelen denetim. Çalıyor görünüp ilerlemiyorsa (telefon sesi kestiyse) durdurup yeniden başlatır, olmazsa başka türküye geçer
  wake(say){const gec=performance.now()-lastSpeak,anlat=typeof GDA!=='undefined'&&!GDA.paused&&!GDA.ended; // okuma bitti haberi hiç gelmezse 15 sn sonra beklemeyi bırak
   if(hushOn||!on||document.hidden||anlat||gec<2500||gec<15000&&voiceBusy()){sonT=-1;takil=0;return}
   if(mctx&&mctx.state!=='running')try{mctx.resume().catch(()=>{})}catch(e){}
   if(!el)return;if(el.paused){play();return}
   if(say){if(el.loading){takil=0;return}if(el.currentTime===sonT){takil++;if(takil===2||takil===4){el.pause();if(mctx)mctx.suspend().then(()=>mctx.resume()).catch(()=>{});play()}else if(takil>=6){takil=0;pick();play()}}else takil=0;sonT=el.currentTime}},
  sfx(kind){TIT(kind);if(S.sfx===false||hushOn&&hushSfx)return;try{if(!ctx)init();if(ctx.state!=='running'){if(voiceBusy())return;ctx.resume()}
   const t0=ctx.currentTime+.02,out=ctx.createGain();out.gain.value=.9;out.connect(ctx.destination);
   const pl=(m,t,v,len,bright,tri)=>{const f=ctx.createBiquadFilter();f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(bright,t);f.frequency.exponentialRampToValueAtTime(bright*.25,t+len*.6);
    const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+len);
    [[0,tri?'triangle':'sawtooth',.6,1],[5,'triangle',.5,1],[-3,'sine',.25,2]].forEach(([dt,ty,gv,mul])=>{const o=ctx.createOscillator();o.type=ty;o.frequency.value=N(m)*mul;o.detune.value=dt;const og=ctx.createGain();og.gain.value=gv;o.connect(og);og.connect(f);o.start(t);o.stop(t+len+.05)});
    f.connect(g);g.connect(out)};
   const sw=(f1,f2,len,v,ty,tt)=>{tt=tt||t0;const o=ctx.createOscillator(),g=ctx.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f1,tt);o.frequency.exponentialRampToValueAtTime(f2,tt+len*.8);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(v,tt+.008);g.gain.exponentialRampToValueAtTime(.0005,tt+len);o.connect(g);g.connect(out);o.start(tt);o.stop(tt+len+.02)};
   const wh=(len,v,f1,f2)=>{const n=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*len),ctx.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const src=ctx.createBufferSource();src.buffer=n;const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(f1,t0);f.frequency.exponentialRampToValueAtTime(f2,t0+len);const g=ctx.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+len*.3);g.gain.exponentialRampToValueAtTime(.0005,t0+len);src.connect(f);f.connect(g);g.connect(out);src.start(t0);src.stop(t0+len)};
   // 물 주는 소리: 부드러운 물줄기 + 똑똑 떨어지는 방울
   if(kind==='su'){wh(1.5,.09,2300,1700);for(let i=0;i<13;i++){const f=620+Math.random()*900;sw(f,f*1.7,.07,.05,'sine',t0+.12+i*.105+Math.random()*.05)}return}
   if(/^har\d/.test(kind)){const f=523*2**([0,2,4,7,9][kind[3]%5]/12);sw(f*.8,f,.16,.26,'triangle');sw(f*2,f*2.02,.12,.07,'sine');return}// 한글 첫 수업: 글자를 누를 때마다 한 음씩 올라감
   if(kind==='jump'){sw(380,820,.18,.32,'triangle');sw(760,1640,.14,.09,'sine');wh(.14,.1,700,2200);return}
   if(kind==='leap'){sw(300,1150,.34,.32,'triangle');sw(600,2300,.28,.09,'sine',t0+.03);wh(.42,.26,500,2600);return}
   if(kind==='land'){sw(160,70,.12,.32,'sine');wh(.1,.12,900,300);return}
   // 떨어질 때: 내려가는 휘파람 + 바람 소리 + 쿵
   if(kind==='fall'){sw(1100,140,.75,.3,'triangle');sw(2200,280,.7,.07,'sine');wh(.7,.2,2400,300);sw(140,40,.3,.45,'sine',t0+.72);return}
   if(kind==='ok'){[74,75,78,79,81,86].forEach((m,i)=>pl(m,t0+i*.055,i===5?.16:.11,i===5?1.4:.7,6500,true));
    // zil (parmak zili) ışıltısı
    [2637,3520].forEach((fq,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=fq;const tt=t0+.3+i*.02;g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.035,tt+.005);g.gain.exponentialRampToValueAtTime(.0004,tt+1.1);o.connect(g);g.connect(out);o.start(tt);o.stop(tt+1.2)})}
   else{pl(69,t0,.16,.5,2600,false);pl(64,t0+.17,.17,.9,1800,false);
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(110,t0+.17);o.frequency.exponentialRampToValueAtTime(55,t0+.4);g.gain.setValueAtTime(.18,t0+.17);g.gain.exponentialRampToValueAtTime(.001,t0+.45);o.connect(g);g.connect(out);o.start(t0+.17);o.stop(t0+.5)}
  }catch(e){}},
  // iOS Hangıl dersi: müziği ve web sesini tamamen sustur (okuma temiz ve hızlı çıksın), çıkınca geri aç
  hush(v,quiet){hushSfx=!!quiet;if(v===hushOn)return;hushOn=v;clearTimeout(hushT);
   if(v){hushWas=hushWas||on;if(on)this.stop();if(ctx&&quiet)hushT=setTimeout(()=>{try{if(hushOn){ctx.suspend();if(mctx)mctx.suspend()}}catch(e){}},900)}
   else if(hushWas&&S.music){hushWas=false;this.start(true)}},
  kir(){if(IOSA)kirik=true},taze:tazele,durum(){return[on,el&&el.paused,mctx&&mctx.state,el&&el.currentTime]},
  pause(){if(el&&on)el.pause();if(ctx)ctx.suspend();if(mctx)mctx.suspend()},resume(){if(ctx)ctx.resume();if(on){if(mctx)mctx.resume();play()}},
  // kullanıcı kontrolleri: çal/duraklat, sonraki türkü
  playing(){return on},cur(){return song},
  toggle(){if(on){this.stop();try{npShow(song)}catch(e){}}else{S.music=true;save();this.start(true)}return on},
  skip(){try{if(!ctx)init();mkEl();if(on){ramp(0,.35);setTimeout(()=>{if(!on)return;pick();play();ramp(vol(),.8)},380)}else{pick();this.start(true)}}catch(e){}}
 };
})();
$('bMusic').onclick=()=>{S.music=!S.music;save();renderSettings();if(S.music)BGM.start();else{BGM.stop();npShow(null)}};
$('vol').addEventListener('input',e=>{S.vol=+e.target.value;save();BGM.setVol()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){BGM.pause();BGM.kir();try{if(hmAC){hmAC.close();hmAC=null}}catch(e){}}else BGM.resume()});
function voiceBusy(){try{return speechSynthesis.speaking||(!GTcur.paused&&!GTcur.ended)||(typeof GDA!=='undefined'&&!GDA.paused&&!GDA.ended)}catch(err){return false}}
document.addEventListener('pointerdown',()=>setTimeout(()=>BGM.wake(),1500),{capture:true});
// iOS sesi yalnızca dokunma anında yeniden açar: gecikmesiz de dene
['touchend','click'].forEach(k=>document.addEventListener(k,()=>BGM.wake(),{capture:true,passive:true}));
setInterval(()=>{BGM.wake(true);try{if(CR.on&&CR.run&&S.music&&CR.mus&&CR.mus.paused&&!document.hidden)crMus(true)}catch(e){}},2500);

// ---------- şu an çalan türkü (küçük durum çubuğu) ----------
const NP={katibim:["Üsküdar'a Gider İken","Üsküdar'a Gider İken",'tr'],dere:["Dere Geliyor Dere","Dere Geliyor Dere",'tr'],onbesli:["Hey Onbeşli","Hey Onbeşli",'tr'],entari:["Entarisi Ala Benziyor","Entarisi Ala Benziyor",'tr'],
 arirang:["Arirang (아리랑)","아리랑",'ko'],miryang:["Miryang Arirang (밀양아리랑)","밀양아리랑",'ko'],doraji:["Doraji Taryeong (도라지타령)","도라지타령",'ko']};
let npCur=null;
function npShow(n){npCur=n;const e=$('nowPlay');if(!e)return;const d=n&&NP[n];if(!d||!S.music){e.classList.remove('on');if(!$('mSong').hidden)$('mSong').hidden=true;return}
 const ko=S.lang==='ko',org=d[2]==='tr'?(ko?'튀르키예 민요':'Türk halk türküsü'):(ko?'한국 민요':'Kore halk şarkısı'),pl=BGM.playing();
 e.innerHTML=`<i aria-hidden="true">${pl?'♪':'❚❚'}</i><b>${esc(ko?d[1]:d[0])}</b><small>· ${esc(org)}</small>`;e.classList.add('on');e.classList.toggle('paused',!pl);
 e.setAttribute('aria-label',(ko?'곡 정보 보기: ':'Türkü bilgisi: ')+(ko?d[1]:d[0]));
 if(!$('mSong').hidden)renderSong()}
// türkü açıklamaları (kendi sözlerimizle)
const SONG_INFO={
 katibim:{tr:"İstanbul'un en bilinen türkülerinden biri. Üsküdar'a giderken yağmura yakalanan bir kâtibi anlatır. Aynı ezgi Balkanlar'dan Güney Asya'ya kadar pek çok ülkede farklı sözlerle söylenir.",
  ko:"이스탄불을 대표하는 민요예요. 위스퀴다르로 가다가 비를 만난 서기(kâtip)를 노래해요. 같은 가락이 발칸반도부터 남아시아까지 여러 나라에서 다른 가사로 불려요."},
 dere:{tr:"Rumeli (Balkanlar) türküsü. 9/8'lik karşılama ritmiyle oynanan neşeli bir halk havasıdır; Beyâtî makamındadır.",
  ko:"루멜리(발칸반도의 튀르키예 문화권) 민요예요. 9/8박자 카르실라마 리듬에 맞춰 춤추는 흥겨운 곡이고, 베야티 마캄(음계)으로 되어 있어요."},
 onbesli:{tr:"Tokat yöresinin türküsü. Adı, Birinci Dünya Savaşı'nda askere alınan 1315 (1899) doğumlu gençlerden gelir. Kimileri ağıt, kimileri oturak havası olarak bilir.",
  ko:"토카트 지방 민요예요. 제목의 '온베쉴리'는 1차 세계대전 때 징집된 1315년(서기 1899년)생 젊은이들을 가리켜요. 슬픈 애가로 보는 사람도, 흥겨운 노래로 보는 사람도 있어요."},
 entari:{tr:"Rumeli türküsü. Hicaz makamında ve 9/8'lik ritimle söylenen neşeli bir aşk türküsüdür.",
  ko:"루멜리 민요예요. 히자즈 마캄과 9/8박자로 부르는 흥겨운 사랑 노래로, 좋아하는 사람의 붉은 엔타리(긴 겉옷)를 노래해요."},
 arirang:{tr:"Kore'nin en çok bilinen halk şarkısı; 'gayriresmî milli marş' da denir. Yüzlerce bölgesel versiyonu vardır ve 2012'de UNESCO Somut Olmayan Kültürel Miras listesine girmiştir. Bu, Seul bölgesinin 'bonjo' Arirang'ıdır.",
  ko:"한국을 대표하는 민요로 '비공식 국가'라고도 불려요. 지역마다 수많은 아리랑이 있고, 2012년 유네스코 인류무형문화유산에 올랐어요. 이 곡은 서울·경기 지역의 본조 아리랑이에요."},
 miryang:{tr:"Jeongseon ve Jindo Arirang'ıyla birlikte Kore'nin 'üç büyük Arirang'ından biri. Gyeongsang bölgesindeki Miryang şehrinin hızlı ve neşeli şarkısıdır (9/8 semachi ritmi).",
  ko:"정선·진도 아리랑과 함께 3대 아리랑으로 꼽혀요. 경상도 밀양의 노래로, 경쾌한 세마치장단 곡이에요."},
 doraji:{tr:"Gyeonggi bölgesi halk şarkısı. Dağda doraji (balon çiçeği kökü) toplamayı anlatır. Kuzey ve Güney Kore'de, Çin ve Japonya'da da çok sevilir.",
  ko:"경기민요예요. 깊은 산에서 도라지를 캐는 모습을 노래하고, 남북한은 물론 중국·일본에서도 널리 사랑받아요."}};
const IC_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',IC_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1.3" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1.3" fill="currentColor"/></svg>',
 IC_NEXT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6v12l8.5-6z" fill="currentColor"/><path d="M12 6v12l8.5-6z" fill="currentColor" opacity=".55"/></svg>';
function renderSong(){const n=npCur||BGM.cur(),d=NP[n],I=SONG_INFO[n];if(!d||!I)return;const ko=S.lang==='ko',songLang=d[2]==='tr'?'tr':'ko',pl=BGM.playing();
 $('sgNow').textContent=pl?(ko?'지금 나오는 곡':'Şu an çalıyor'):(ko?'일시정지됨':'Duraklatıldı');
 $('sgTitle').textContent=ko?d[1]:d[0];$('sgOrg').textContent=songLang==='tr'?(ko?'튀르키예 민요':'Türk halk türküsü'):(ko?'한국 민요':'Kore halk şarkısı');
 $('sgDesc').textContent=ko?I.ko:I.tr;
 $('sgPlay').innerHTML=pl?IC_PAUSE:IC_PLAY;$('sgPlay').setAttribute('aria-label',pl?(ko?'일시정지':'Duraklat'):(ko?'재생':'Çal'));$('sgNext').innerHTML=IC_NEXT;$('sgNext').setAttribute('aria-label',ko?'다음 곡':'Sonraki türkü');

 $('sgClose').textContent=ko?'닫기':'Kapat'}
function openSong(){renderSong();$('mSong').hidden=false;$('mSong').querySelector('.box').scrollTop=0}
$('nowPlay').addEventListener('click',openSong);
$('sgPlay').onclick=()=>{BGM.toggle();renderSettings&&renderSettings();npShow(BGM.cur());renderSong()};
$('sgNext').onclick=()=>{BGM.skip();setTimeout(()=>{npShow(BGM.cur());renderSong()},500)};
$('sgClose').onclick=()=>{$('mSong').hidden=true};
$('mSong').addEventListener('click',e=>{if(e.target.id==='mSong')$('mSong').hidden=true});
// ---------- 덩이 응원 말풍선 ----------
const CHEERS=[["오늘도 한 걸음!", "Bugün de bir adım!"], ["TOPIK 합격을 응원해요!", "TOPIK'te başarılar dilerim!"], ["천천히 해도 괜찮아요.", "Yavaş gitmek de olur."], ["할 수 있어요!", "Yapabilirsin!"], ["꾸준함이 실력이에요.", "Düzenli çalışmak en büyük güç."], ["틀려도 괜찮아요. 다시 하면 돼요!", "Yanlış yapmak sorun değil, tekrar dene!"], ["오늘은 단어 10개, 어때요?", "Bugün 10 kelimeye ne dersin?"], ["시험 잘 볼 거예요!", "Sınavın çok iyi geçecek!"], ["어제보다 오늘 더 잘하고 있어요.", "Bugün dünden daha iyisin."], ["한국어 실력이 쑥쑥 자라고 있어요!", "Korecen hızla büyüyor!"], ["파이팅!", "Haydi, sen yaparsın!"], ["조금씩, 매일매일.", "Azar azar, her gün."], ["포기하지 마세요!", "Sakın pes etme!"], ["잠깐 쉬어도 괜찮아요.", "Biraz mola vermek de iyidir."], ["열심히 하는 모습이 멋져요!", "Bu kadar çalışman harika!"], ["시험 날까지 같이 가요!", "Sınav gününe kadar birlikteyiz!"], ["단어 하나가 모여 문장이 돼요.", "Kelimeler birleşip cümle olur."], ["오늘의 노력이 내일의 합격!", "Bugünün emeği, yarının başarısı!"], ["{N}도 같이 공부할게요!", "{N} de seninle çalışıyor!"], ["물 한 잔 마시고 시작해요!", "Bir bardak su iç, sonra başlayalım!"]];
const TAPS=[["히히, 간지러워요!", "Hihi, gıdıklanıyorum!", "laugh"], ["불렀어요?", "Beni mi çağırdın?", "jump"], ["같이 공부할까요?", "Birlikte çalışalım mı?", "bounce"], ["{N} 여기 있어요!", "{N} burada!", "wiggle"], ["오늘 기분 어때요?", "Bugün nasılsın?", "squish"], ["한 문제만 더 풀어요!", "Bir soru daha çözelim!", "excited"], ["우와, 반가워요!", "Vay, seni gördüğüme sevindim!", "spin"], ["공부할수록 저도 자라요!", "Sen çalıştıkça ben de büyüyorum!", "jump"], ["데굴데굴~ 구르기 보여 줄게요!", "Bak, sana takla atıyorum!", "roll"], ["콧수염 멋있죠?", "Bıyığım yakışıklı değil mi?", "laugh"]];
const M_ACTS=['jump','spin','wiggle','squish','bounce','roll','laugh','excited'];
let chLast=-1,tpLast=-1,chHide=null,mActT=null;
function mAct(a){const m=$('mascot');clearTimeout(mActT);m.className='mascot';void m.offsetWidth;m.className='mascot happy m-'+a;mActT=setTimeout(()=>m.className='mascot',a==='roll'?1300:1100)}
function cheerY(){const m=$('mascot'),hab=m.parentElement,hr=hab.getBoundingClientRect();
 try{const sv=m.querySelector('svg'),bb=sv.getBBox(),vb=sv.viewBox.baseVal,r=sv.getBoundingClientRect();
  if(vb&&vb.height){const k=Math.min(r.width/vb.width,r.height/vb.height),oy=(r.height-vb.height*k)/2;return Math.max(40,Math.round(hr.bottom-(r.top+oy+(bb.y-vb.y)*k)+18))}}catch(e){}
 return hab.clientHeight-m.offsetTop+4}
// 말풍선이 위로 잘리지 않게
function cheerB(){const c=$('cheer'),h=c.parentElement;return Math.max(40,Math.min(cheerY(),h.clientHeight-c.offsetHeight-8))}
const NM_INTRO=[["안녕! 내 이름은 {N}! 앞으로 잘 부탁해요!", "Merhaba! Benim adım {N}. Tanıştığıma çok sevindim!", "excited"], ["새 이름 {N}, 정말 마음에 들어요!", "Yeni adım {N}, çok beğendim!", "spin"], ["저는 {N}! 같이 쑥쑥 자라요!", "Ben {N}! Birlikte büyüyelim!", "jump"]],NM_TAP=[["저 {N} 여기 있어요!", "Ben {N}, buradayım!", "wiggle"], ["제 이름 기억하죠? {N}!", "Adımı hatırlıyor musun? {N}!", "bounce"], ["{N}도 오늘 열심히 자랄게요!", "{N} de bugün çok çalışıp büyüyecek!", "excited"]];
let nameIntro=false,played=false,wTimer=[];
// bir oyun bitince lobiye dönüşte: sulama + mutlu tepki + konuşma balonu
const WATER=[["시원하다~ 고마워요!", "Oh, ferahladım! Teşekkürler!"], ["물 맛있어요! 꿀꺽꿀꺽", "Su çok lezzetli! Lık lık…"], ["{N} 쑥쑥 자라는 중!", "{N} hızla büyüyor!"], ["오늘도 수고했어요!", "Bugün de çok emek verdin!"], ["한 판 더 할까요?", "Bir el daha oynayalım mı?"], ["덕분에 힘이 나요!", "Senin sayende güçlendim!"], ["온몸이 반짝반짝해졌어요!", "Her yerim pırıl pırıl oldu!"], ["정답 하나하나가 다 양분이에요!", "Her doğru cevap bana besin oldu!"], ["와, 키가 조금 큰 것 같아요!", "Vay, sanki biraz uzadım!"], ["물이 신선하네요~ 더 줄 수 있나요?", "Su çok taze~ Biraz daha verir misin?"]];let wLast=-1;
let wBekle=0,wSu=0;
function waterCheer(){
 const h=$('home'),m=$('mascot');if(!m||h.hidden||document.querySelector('.modal:not([hidden])')||!$('guide').hidden)return;
 const hab=m.parentElement,hr=hab.getBoundingClientRect(),mr=m.getBoundingClientRect();
 if(!mr.width||!hr.width){wBekle=Date.now();return} // başka sekmede (배우기·게임): Deongi görünmüyor, ana sekmeye geçince sula
 wBekle=0;wSu=Date.now();wTimer.forEach(clearTimeout);wTimer=[];SULA.dur();
 $('cheer').classList.remove('show');
 const cx=mr.left+mr.width/2-hr.left,top=hr.height-(cheerY()-18);
 SULA.basla(hab,cx,top);
 wTimer.push(setTimeout(()=>{try{BGM.sfx('su')}catch(e){}},560));
 wTimer.push(setTimeout(()=>{m.classList.add('happy');try{BGM.sfx('ok')}catch(e){}},1100));
 wTimer.push(setTimeout(()=>{let i;do i=Math.floor(Math.random()*WATER.length);while(i===wLast&&WATER.length>1);wLast=i;
  wSu=0;cheer(false,[WATER[i][0],WATER[i][1],Math.random()<.5?'excited':'jump']);hab.querySelectorAll('.wspark').forEach(e=>e.remove());
  const sp=document.createElement('div');sp.className='wspark';sp.style.left=(cx-60)+'px';sp.style.top=(top-10)+'px';sp.innerHTML='<i></i><i></i><i></i><i></i>';hab.append(sp);wTimer.push(setTimeout(()=>sp.remove(),1400))},2650));
}
// 한국 유학: 로비에 두 번째로 말할 때 물어봄. 하루 두 번까지, 유학 화면을 본 뒤에는 사흘 동안 안 물어봄. 아직 한 번도 공부하지 않은 사람에게는 안 물어봄
let uniC=0,uniEv=0;
// 깃발을 단 종이비행기: 첫 화면이 한가할 때 하루 한 번 지나감. 누르면 홈페이지의 유학 지도. 다섯 번 봤거나 누른 뒤에는 사흘에 한 번. 아직 공부하지 않은 사람에게는 안 나옴
let ucOldu=false,ucBos=0;
const ucBosMu=()=>introDone&&!$('intro')&&!document.hidden&&!$('home').hidden&&HTAB==='home'&&$('guide').hidden&&!document.querySelector('.modal:not([hidden])')&&!$('cheer').classList.contains('show')&&Date.now()-wSu>4e3;
function ucGun(){const u=S.uni||{},f=dayNo()-(u.p||-9);return f<0||f>=((u.pn||0)>=5||u.pw?3:1)}
function ucUc(){ucOldu=true;S.uni={...S.uni,p:dayNo(),pn:((S.uni||{}).pn||0)+1,pw:0};save();
 const b=document.createElement('button'),K='stroke="#7fa3d1" stroke-width="1.6" stroke-linejoin="round"';b.type='button';b.id='ucakB';b.className='ucak';
 b.innerHTML=`<span class="uby">${L2('Kore üniversite haritası','한국 유학 지도')} ›</span><i></i><span class="ugv" aria-hidden="true"><svg viewBox="0 0 120 50"><path ${K} d="M118 17 12 3l8 24z" fill="#dce9f8"/><path ${K} d="M118 17 20 27l-3-9z" fill="#b9d0ec"/></svg>${logoSVG()}<svg viewBox="0 0 120 50"><path ${K} d="M118 17 26 27l12 21z" fill="#c3d7f0"/><path ${K} d="M118 17 20 24 1 40z" fill="#fff"/></svg></span>`;
 b.onclick=e=>{e.stopPropagation();S.uni={...S.uni,pw:1};save();b.remove();webAc('kore-universiteleri/','ucak')};
 b.addEventListener('animationend',e=>{if(e.target===b)b.remove()});setTimeout(()=>b.remove(),2e4);$('mascot').parentElement.append(b)}
if(UNI_AC)setInterval(()=>{if(ucOldu||navigator.onLine===false||!(S.obH||S.xp>0))return;if(!ucBosMu()){ucBos=0;return}if(++ucBos>=2){if(ucGun())ucUc();else ucBos=-600}},1000);// 말풍선이 사라진 뒤 2초
function uniDavet(){if(!UNI_AC)return false;const u=S.uni||{},d=dayNo();return introDone&&!ucOldu&&++uniC===2&&!!(S.obH||S.xp>0)&&!(d-(u.t||-9)<3)&&!(u.d===d&&u.n>=2)}
function uniGit(){uniEv=1;setTab('uni')}
function cheer(tap,line){
 if(!tap&&Date.now()-wSu<2900)return; // sulanırken balon çıkmasın
 if(tap)wSu=0;
 const b=$('cheer'),h=$('home'),m=$('mascot');if(!b||h.hidden||(typeof HTAB!=='undefined'&&HTAB!=='home')||document.querySelector('.modal:not([hidden])')||!$('guide').hidden)return;
 let ko,tr,act;const line0=line;
 if(tap){let i;do i=Math.floor(Math.random()*TAPS.length);while(i===tpLast&&TAPS.length>1);tpLast=i;[ko,tr,act]=TAPS[i]}
 else{let i;do i=Math.floor(Math.random()*CHEERS.length);while(i===chLast&&CHEERS.length>1);chLast=i;[ko,tr]=CHEERS[i];act=M_ACTS[Math.floor(Math.random()*M_ACTS.length)]}
 if(nameIntro&&S.name){nameIntro=false;[ko,tr,act]=NM_INTRO[Math.floor(Math.random()*NM_INTRO.length)]}
 else if(tap&&S.name&&Math.random()<.35)[ko,tr,act]=NM_TAP[Math.floor(Math.random()*NM_TAP.length)];
 if(!tap&&!line&&!seaSaid&&SEA_SAY[seaDone]){seaSaid=true;line=SEA_SAY[seaDone]}
 if(!tap&&!line)line=HAVA.soz();
 if(line)[ko,tr,act]=line;
 let inv=false,invH=false,invU=false;if(!tap&&!line0&&uniDavet()){inv=invU=true;const d=dayNo();S.uni={...S.uni,d,n:S.uni&&S.uni.d===d?(S.uni.n||0)+1:1};save();[ko,tr,act]=['한국 유학 가고 싶니? 여기를 눌러 봐!','Kore’de okumak ister misin? Buraya dokun!','excited']}
 else if(!tap&&!line&&dqInviteOn()){inv=true;[ko,tr,act]=['오늘의 퀴즈 풀고 공부 시작해 봐~','Günün sorusunu çöz, sonra derse başlayalım!','excited']}
 else if(!tap&&!line&&hmInviteOn()){inv=invH=true;[ko,tr,act]=['풍선이 날 기다려! 오늘의 풍선 탄 덩이 할래?','Balonlar beni bekliyor! Bugünün Deongi oyununu oynayalım mı?','excited']}
 ko=ko.split('{N}').join(PN());tr=tr.split('{N}').join(PN());
 b.innerHTML=`<b>${esc(ko)}</b>`+(S.lang==='ko'?'':`<small>${esc(tr)}</small>`)+(inv?`<span class="dqgo">${invU?'🎓 '+L2('Üniversite haritası','대학교 지도 보기'):(invH?'🎈 ':'📜 ')+L2('Dokun, başla','눌러서 시작')} ›</span>`:'');b.classList.toggle('dq',inv);b.classList.toggle('hm',invH);b.classList.toggle('uv',invU);
 b.style.bottom=cheerB()+'px';requestAnimationFrame(()=>{b.style.bottom=cheerB()+'px'});
 b.classList.remove('show');void b.offsetWidth;b.classList.add('show');mAct(act);
 clearTimeout(chHide);chHide=setTimeout(()=>b.classList.remove('show'),inv?9500:6000);
}
$('cheer').addEventListener('click',e=>{e.stopPropagation();const c=$('cheer');if(c.classList.contains('uv')){c.classList.remove('show','dq','uv');uniGit();return}if(c.classList.contains('hm')&&!hmDone()){c.classList.remove('show','dq','hm');hmEnter($('cheer'));return}if(c.classList.contains('dq')&&!dqDone()){c.classList.remove('show','dq');openScroll();return}cheer(true)});
setInterval(()=>{if(!document.hidden&&!$('cheer').classList.contains('show')&&!$('ucakB'))cheer()},10000);
window.addEventListener('resize',()=>{const c=$('cheer');if(c&&c.classList.contains('show'))requestAnimationFrame(()=>{c.style.bottom=cheerB()+'px'})});

// ---------- isim etiketi + isim değiştirme ----------
function renderNameTag(){const b=$('nameTag');if(!b)return;$('cName').textContent=PN();b.classList.toggle('new',!S.named);$('ntHint').textContent=t('nmHint');b.setAttribute('aria-label',t('nmEdit')+': '+PN())}
function openName(){const m=$('mName');m.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));$('nmIn').value=S.name;$('nmIn').placeholder='덩이';$('nmArt').innerHTML=art();
 $('cheer').classList.remove('show');m.hidden=false;setTimeout(()=>{try{$('nmIn').focus({preventScroll:true})}catch(e){}},80)}
function saveName(){const n=$('nmIn').value.trim().slice(0,14),changed=n!==S.name;S.name=n;S.named=true;save();$('mName').hidden=true;renderHome();
 if(changed)nameIntro=!!n;setTimeout(()=>cheer(),350)}
$('nmOk').onclick=saveName;$('nmNo').onclick=()=>{$('mName').hidden=true};
$('nmIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveName()}});
$('mName').addEventListener('click',e=>{if(e.target.id==='mName')$('mName').hidden=true});
// ---------- hoş geldin ----------
$('bMsg').onclick=()=>{renderNotices();$('mWel').hidden=false;markNotices()};
$('bWel').onclick=()=>{$('mWel').hidden=true;renderHome();setTimeout(()=>cheer(),400)};

// ---------- ses (kadın sesi öncelikli) ----------
let voice=null,KOV=[],maleReal=null;
const RATES=[[.4,'rSlow2'],[.65,'rSlow'],[1,'rNorm']];
if(!RATES.some(([r])=>r===S.rate))S.rate=S.rate<.6?.4:S.rate<.8?.65:1;
// doğal/kaliteli sesler önce (Windows'taki eski Microsoft Heami sesi robotik ve garip duyulur)
const GOODV=/google|online|natural|premium|enhanced|neural/i;
const FEMALE=/yuna|sora|sunhi|heami|jimin|seoyeon|female|여성|google 한국의|standard-a|wavenet-a|neural2-a/i;
const MALE=/injoon|minsu|hyunsu|bongjin|gookmin|\bmale\b|남성|standard-c|standard-d|wavenet-c|wavenet-d|neural2-c/i;
function pickVoice(){try{if(((window.SITE_CONFIG&&SITE_CONFIG.aiVoice)||'')&&S.voice&&!/^az:/.test(S.voice))S.voice='';// eski ses seçenekleri kaldırıldı
 KOV=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));
 maleReal=KOV.find(v=>MALE.test(v.name))||null;
 const fem=KOV.find(v=>GOODV.test(v.name+' '+v.voiceURI)&&!MALE.test(v.name))||KOV.find(v=>FEMALE.test(v.name))||KOV.find(v=>!MALE.test(v.name))||KOV[0]||null;
 voice=S.voice==='male'?(maleReal||fem):(S.voice&&KOV.find(v=>v.voiceURI===S.voice||v.name===S.voice))||fem}catch(e){}
 if($('mSet')&&!$('mSet').hidden)renderVoices()}
function voiceLabel(v){let n=v.name.replace(/^Microsoft\s+/,'').replace(/\s*\(.*?\)\s*/g,' ').replace(/Online|Natural/g,'').replace(/\s*-\s*Korean.*$/i,'').replace(/\s+/g,' ').trim();
 if(/google/i.test(v.name))n='Google 한국의 (Chrome)';
 if(/premium/i.test(v.voiceURI+v.name))n+=' · '+t('vHQ2');else if(/enhanced/i.test(v.voiceURI+v.name))n+=' · '+t('vHQ');
 return n+(v.localService===false&&!/google/i.test(v.name)?' · '+t('vOnline'):'')}
function renderVoices(){const sel=$('voiceSel');if(!sel)return;
 const seen=new Set(),vs=[...KOV].sort((a,b)=>(/google/i.test(b.name)-/google/i.test(a.name))).filter(v=>{const k=voiceLabel(v);if(seen.has(k))return false;seen.add(k);return true});
 if(AZ.ready){sel.innerHTML=(APPLE&&!noKoVoice()?`<option value="">${L2('Apple sesi (varsayılan)','Apple 음성 (기본)')}</option>`:'')+AZV.map(v=>`<option value="${v[0]}">${L2(v[2]+' · '+(v[3]==='k'?'kadın':'erkek'),v[1]+' · '+(v[3]==='k'?'여성':'남성'))}</option>`).join('');sel.value=AZ.cur();return}
 sel.innerHTML=`<option value="">${esc(t('vAuto'))}</option><option value="low1">${esc(t('vLow1'))}</option><option value="low2">${esc(t('vLow2'))}</option>`+(maleReal?`<option value="male">${esc(t('vMale'))}</option>`:'')+`<option value="gt">${esc(t('vGT'))}</option>`
  +vs.map(v=>`<option value="${esc(v.voiceURI)}">${esc(voiceLabel(v))}</option>`).join('');
 if(S.voice==='male'&&!maleReal)S.voice='low2';
 sel.value=(['gt','low1','low2'].includes(S.voice)||(S.voice==='male'&&maleReal)||vs.some(v=>v.voiceURI===S.voice))?S.voice:''}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice;setTimeout(pickVoice,800)}catch(e){}
// Google Çeviri sesi (internet gerekir; olmazsa cihaz sesine döner)
const GTA=new Audio();GTA.preload='auto';try{GTA.referrerPolicy='no-referrer';GTA.crossOrigin=null}catch(e){}
let gtUnlocked=false;
// Google ses önbelleği: sıradaki sesleri önceden indir, dokununca hemen çal
const GTC=new Map();let GTcur=GTA;
const gtSrc=t=>'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ko&q='+encodeURIComponent(String(t).slice(0,190));
// otomatik modda yalnızca eski/robotik bir Korece ses varsa (ör. Windows Heami) Google sesini kullan
// Windows'ta otomatik mod: Chrome'un çevrimiçi sesi bazen takılıp İngilizce sese düşer → doğrudan Google ses dosyası (daha kararlı)
function weakAuto(){try{return !S.voice&&/Windows/i.test(navigator.userAgent)}catch(e){return false}}
function noKoVoice(){try{return speechSynthesis.getVoices().length>0&&!KOV.length||!('speechSynthesis' in window)}catch(e){return true}}
function gtPre(list,max,v){try{if(AZ.ready&&v||AZ.on()){AZ.pre(list,max,v);return}if((S.voice!=='gt'&&!noKoVoice()&&!weakAuto())||navigator.onLine===false)return;
 [...new Set((list||[]).filter(Boolean).map(String))].slice(0,max||14).forEach((t,i)=>{const src=gtSrc(t);if(GTC.has(src)){const a=GTC.get(src);GTC.delete(src);GTC.set(src,a);return}
  const a=new Audio();a.preload='auto';try{a.referrerPolicy='no-referrer'}catch(e){}GTC.set(src,a);setTimeout(()=>{if(GTC.get(src)!==a||a.src)return;a.src=src;try{a.load()}catch(e){}},i*140);
  while(GTC.size>90){const k=GTC.keys().next().value,o=GTC.get(k);if(o===GTcur)break;GTC.delete(k);try{o.removeAttribute('src');o.load()}catch(e){}}})}catch(e){}}
const SILENT=(()=>{const n=800,b=new ArrayBuffer(44+n),d=new DataView(b),w=(o,t)=>{for(let k=0;k<t.length;k++)d.setUint8(o+k,t.charCodeAt(k))};
 w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);for(let k=0;k<n;k++)d.setUint8(44+k,128);
 return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))})();
document.addEventListener('pointerdown',()=>{if(gtUnlocked)return;gtUnlocked=true;
 try{GTA.src=SILENT;GTA.play().catch(()=>{})}catch(e){}
 try{if(!GDA.src||GDA.src===location.href){GDA.src=SILENT;GDA.play().catch(()=>{})}}catch(e){}},{capture:true});
// iOS ses motorunu önceden ısıt: ilk dokunuşta sessiz kısa okuma (ilk kelimede gecikme olmasın)
let ttsWarm=false;function ttsWarmUp(){if(ttsWarm)return;ttsWarm=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='ko-KR';if(voice)u.voice=voice;speechSynthesis.speak(u)}catch(e){}}
document.addEventListener('pointerdown',()=>ttsWarmUp(),{capture:true,once:true});
// basılan hoparlör düğmesi: ses bitene kadar dalgalar oynar
let sayBtn=null,sayPoll=null;
function sayOn(btn){if(sayBtn)sayBtn.classList.remove('on');sayBtn=btn;btn.classList.add('on');clearInterval(sayPoll);const t0=performance.now();
 sayPoll=setInterval(()=>{const el=performance.now()-t0;if(el>8000||(el>700&&!voiceBusy())){clearInterval(sayPoll);btn.classList.remove('on');if(sayBtn===btn)sayBtn=null}},150)}
document.addEventListener('click',e=>{const b=e.target.closest('.say,.hbigsay,.haud,.hmR');if(b&&!b.disabled)sayOn(b)},true);
let ttsT=null;function ttsWait(on){clearTimeout(ttsT);document.body.classList.toggle('tts-wait',on);if(on)ttsT=setTimeout(()=>document.body.classList.remove('tts-wait'),2500)}
function speakDevice(text,male,noGT){
 const busy=speechSynthesis.speaking||speechSynthesis.pending;if(busy)speechSynthesis.cancel();try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';
 const v=male?(maleReal||voice):voice;if(v)u.voice=v;
 const r=+S.rate||1;u.rate=r;
 u.pitch=male?(maleReal?1:.65):S.voice==='low1'?.8:S.voice==='low2'?.62:(v&&FEMALE.test(v.name)||S.voice)?1:1.15;
 window.__utt=u;BGM.duck(true);ttsWait(true);let started=false;u.onstart=()=>{started=true;ttsWait(false)};
 // cihaz sesi hiç başlamazsa (ör. Korece ses verisi yüklü değil) Google sesine geç
 setTimeout(()=>{if(noGT||started||window.__utt!==u||navigator.onLine===false)return;try{speechSynthesis.cancel()}catch(e){}window.__utt=null;ttsWait(false);try{if(AZ.ready)AZ.say(String(text));else speakGT(text)}catch(e){}},1800);u.onend=u.onerror=()=>{if(window.__utt===u)window.__utt=null;ttsWait(false);BGM.duck(false)};
 if(busy)setTimeout(()=>{if(window.__utt===u)speechSynthesis.speak(u)},IOSA?150:60);else speechSynthesis.speak(u)}
function speakGT(text){
 try{if(speechSynthesis.speaking)speechSynthesis.cancel()}catch(e){}
 const src=gtSrc(text),r=+S.rate||1;let done=false;
 const fail=()=>{if(done)return;done=true;BGM.duck(false);if(noKoVoice())return;try{speakDevice(text,false)}catch(e){}};
 const playOn=(a,onFail)=>{GTcur=a;a.onended=()=>{done=true;BGM.duck(false)};a.onerror=onFail;
  try{a.preservesPitch=true;a.playbackRate=Math.max(.35,r)}catch(e){}try{a.currentTime=0}catch(e){}
  BGM.duck(true);const p=a.play();if(p&&p.catch)p.catch(onFail)};
 const pre=GTC.get(src);
 // önceden indirilmiş ses varsa onu çal (iOS engellerse normal yola dön)
 if(pre&&pre.readyState>=2&&!pre.error){playOn(pre,()=>{if(done)return;pre.onerror=null;GTA.src=src;playOn(GTA,fail)});return}
 if(GTA.src!==src||GTA.readyState<2)GTA.src=src;playOn(GTA,fail)}
// ---------- AI sesleri (önceden üretilmiş Azure mp3'leri): 선희 · 지민 · 인준 ----------
// config.js → aiVoice adresi boşsa seçenekler görünmez. Dosya yapısı: {adres}/{ses}/{00-ff}.bin + .json ({metin:[başlangıç,uzunluk]})
// Adreste /audio/ geçmeli: sw.js bu yolu atlar (Range isteği bozulmasın).
const AZV=[['az:sunhi','선희','Sun-hi','k'],['az:jimin','지민','Ji-min','k'],['az:injoon','인준','In-joon','e']];
const APPLE=IOSA||/Macintosh/.test(navigator.userAgent);
// tam paket sesleri: şifreli (p/a/<ses>/<hash>.j|.b), kuponla açılan anahtarla çözülür
const PAZ=new Map();
async function premAudio(v,h,t){if(!window.PREM||!window.PREM_K)return null;const sub=crypto.subtle;
 const dec=async u=>{const r=await fetch(u);if(!r.ok)throw 0;const x=new Uint8Array(await r.arrayBuffer());const k=await sub.importKey('raw',Uint8Array.from(atob(PREM_K),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);return sub.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12))};
 const ck=v+'/'+h;if(!PAZ.has(ck)){const q=dec('p/a/'+ck+'.j').then(b=>JSON.parse(new TextDecoder().decode(b)));PAZ.set(ck,q);q.catch(()=>PAZ.delete(ck))}
 let ix;try{ix=await PAZ.get(ck)}catch(e){return null}if(!ix||!Object.prototype.hasOwnProperty.call(ix,t))return null;
 const bk=ck+'.b';if(!PAZ.has(bk)){const q=dec('p/a/'+bk);PAZ.set(bk,q);q.catch(()=>PAZ.delete(bk));while(PAZ.size>40)PAZ.delete(PAZ.keys().next().value)}
 let buf;try{buf=await PAZ.get(bk)}catch(e){return null}const[o,n]=ix[t];return new Blob([buf.slice(o,o+n)],{type:'audio/mpeg'})}
const CLOUD_URL='./cloud.js?v=425';
const AZ=(()=>{const base=((window.SITE_CONFIG&&SITE_CONFIG.aiVoice)||'').replace(/\/$/,''),IX=new Map(),BL=new Map();let id=0,url='';
 // seçilen ses; seçilmemişse Apple cihazlarda Apple'ın Korece sesi (''), diğerlerinde 선희
 const cur=()=>!base?'':AZV.some(v=>v[0]===S.voice)?S.voice:APPLE&&!noKoVoice()?'':AZV[0][0],on=()=>!!cur();
 const hash=t=>{let x=2166136261;for(let i=0;i<t.length;i++)x=Math.imul(x^t.charCodeAt(i),16777619)>>>0;return((x^(x>>>8)^(x>>>16)^(x>>>24))&255).toString(16).padStart(2,'0')};
 const idx=p=>{if(!IX.has(p)){const q=fetch(p+'.json').then(r=>{if(!r.ok)throw 0;return r.json()});IX.set(p,q);q.catch(()=>IX.delete(p))}return IX.get(p)};
 // ek ses paketleri (yeni eklenen cümleler): SITE_CONFIG.aiVoiceAdd = ['audio/x1', …]
 const adds=((window.SITE_CONFIG&&SITE_CONFIG.aiVoiceAdd)||[]).map(x=>x.replace(/\/$/,''));
 async function load(v,t){let p=base+'/'+v.slice(3)+'/'+hash(t),key=p+'.bin?t='+encodeURIComponent(t);let c=null;
  try{c=await caches.open('deongi-voice-1');const m=await c.match(key);if(m)return await m.blob()}catch(e){}
  let ix=null;for(const bs of [base].concat(adds)){const pp=bs+'/'+v.slice(3)+'/'+hash(t);let j=null;try{j=await idx(pp)}catch(e){}if(j&&Object.prototype.hasOwnProperty.call(j,t)){p=pp;ix=j;break}}if(!ix){const pb=await premAudio(v.slice(3),hash(t),t);if(pb){try{if(c)await c.put(key,new Response(pb))}catch(e){}return pb}throw 0}const[o,n]=ix[t],r=await fetch(p+'.bin',{headers:{Range:`bytes=${o}-${o+n-1}`}});if(!r.ok)throw 0;
  let b=await r.arrayBuffer();if(r.status!==206)b=b.slice(o,o+n);if(b.byteLength!==n)throw 0;b=new Blob([b],{type:'audio/mpeg'});
  try{if(c)await c.put(key,new Response(b))}catch(e){}return b}
 const get=(t,w)=>{const v=w||cur()||AZV[0][0],k=v+'|'+t;if(!BL.has(k)){const q=load(v,t);BL.set(k,q);q.catch(()=>BL.delete(k));while(BL.size>120)BL.delete(BL.keys().next().value)}return BL.get(k)};
 // ses yoksa ya da internet yoksa telefonun kendi sesi okur
 function say(t,w){const me=++id;try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}window.__utt=null;
  const fail=()=>{if(me!==id)return;id++;BGM.duck(false);ttsWait(false);try{speakDevice(t,false,true)}catch(e){}};
  ttsWait(true);const late=setTimeout(fail,5000);
  get(t,w).then(b=>{clearTimeout(late);if(me!==id)return;ttsWait(false);if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);GTcur=GTA;
   GTA.onended=()=>BGM.duck(false);GTA.onerror=fail;GTA.src=url;try{GTA.preservesPitch=true;GTA.playbackRate=Math.max(.35,+S.rate||1)}catch(e){}
   BGM.duck(true);const p=GTA.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='AbortError')return;fail()})}).catch(()=>{clearTimeout(late);fail()})}
 return{on,cur,say,ready:!!base,stop:()=>{id++},pre:(l,m,w)=>{if(navigator.onLine!==false)[...new Set((l||[]).filter(Boolean).map(String))].slice(0,m||14).forEach(t=>get(t,w).catch(()=>{}))}}})();
// v: bu sesi zorla (ör. 'az:sunhi'); boşsa ayarlarda seçilen ses
function speak(text,force,v){
 if(!S.auto&&!force)return;lastSpeak=performance.now();
 try{try{GTA.pause();if(GTcur!==GTA)GTcur.pause()}catch(e){}
  AZ.stop();if(AZ.ready&&v||AZ.on()){AZ.say(String(text),v);return}
  // cihazda Korece ses yoksa (ör. Windows'ta Firefox) yabancı ses Hangıl'ı garip okur → Google sesine geç
  if((S.voice==='gt'||noKoVoice()||weakAuto())&&navigator.onLine!==false)speakGT(text);else speakDevice(text,S.voice==='male')}catch(e){}
}


// ---------- Duyurular / 공지: hata çözümleri ve haberler (yenisini EN ÜSTE ekle) ----------
// tag: 'fix' (hata çözümü) | 'news' (haber); only: bu kullanıcıya özel göster (ör. Samsung)
const IS_SAMSUNG=/SamsungBrowser/i.test(navigator.userAgent||'');
const NOTICES=[
 {id:'dec12-yol',date:'2026-12-12',tag:'news',
  tr:{t:'Yeni: Kendi yolun ve “Bugün 5 dakika” 🌱',b:`<p>Deongi artık sana <b>özel bir öğrenme yolu</b> hazırlıyor!</p>
<ul><li><b>Seviyeni seç:</b> Hiç bilmiyorum · Hangıl okuyabiliyorum · TOPIK'e hazırlanıyorum (TOPIK Ⅰ / Ⅱ)</li><li><b>Hedefini seç:</b> Dizi, K-pop ya da seyahat. Kelimeler hedefine göre sıralanır.</li><li><b>Bitmeyen yol:</b> Bir adımın kelimelerini <b>%80</b> öğrenince sıradakine geçersin; bitmezse ertesi gün kaldığın yerden devam. Her 7. adımda haftalık tekrar testi.</li><li><b>Hiç bilmeyenler</b> önce Hangıl okumayı bitirir (ünlüler, ünsüzler, hece yapısı), sonra A1'e geçer.</li></ul>
<p>Ana sayfada her gün <b>“Bugün 5 dakika”</b> kartı var: yolunun bugünkü adımı, Günün sorusu ve tekrar. Üçünü bitir, serini koru! 🔥</p>
<p><b>Hiç Korece bilmeyenlere:</b> A0 Hangıl bölümünde Deongi sana <b>3 dakikada Korece okumayı</b> animasyonla anlatıyor (피자, 택시, 크림… ㅡ = ı!). Ayarlar'dan istediğin zaman tekrar izleyebilir, seviyeni ve hedefini değiştirebilirsin.</p>`},
  ko:{t:'새 기능: 나만의 길과 「오늘의 5분」 🌱',b:`<p>이제 덩이가 <b>나만의 공부 길</b>을 만들어 줘요!</p>
<ul><li><b>레벨 고르기:</b> 아무것도 몰라요 · 한글은 읽을 수 있어요 · TOPIK을 준비해요 (TOPIK Ⅰ / Ⅱ)</li><li><b>목표 고르기:</b> 드라마, K-pop, 여행. 목표에 맞춰 단어 순서를 정해요.</li><li><b>끝나지 않는 길:</b> 한 칸의 단어를 <b>80%</b> 익히면 다음 칸으로 가고, 못 끝내면 다음 날 이어서 해요. 7칸마다 주간 복습 테스트.</li><li><b>아무것도 모르는 분</b>은 먼저 한글 읽기(모음, 자음, 글자 구조)를 끝내고 A1으로 가요.</li></ul>
<p>홈에는 매일 <b>「오늘의 5분」</b> 카드가 있어요: 오늘의 길 한 칸, 오늘의 퀴즈, 복습. 셋 다 하고 연속 기록을 이어 가요! 🔥</p>
<p><b>한글을 처음 배우는 분께:</b> A0 한글에서 덩이가 <b>3분 만에 한글 읽는 법</b>을 애니메이션으로 알려 줘요(피자, 택시, 크림… ㅡ = ı!). 설정에서 언제든 다시 보고, 레벨과 목표도 바꿀 수 있어요.</p>`}},
 {id:'dec10-plan',date:'2026-12-10',tag:'news',
  tr:{t:'Yenilikler, ücretli bölümler ve kayıt yedeği 💚',b:`<p>Bugün Deongi'ye <b>dil bilgisi</b>, <b>dört heceli deyimler (사자성어)</b>, <b>yazma pratiği</b> gibi birçok yeni özellik geldi! 🌱</p>
<p>Aslında hepsini ücretsiz sunmak isterdik, ancak Google Play'in komisyon ücretleri nedeniyle bazı özellikleri ücretli yapmak zorunda kalacağız. Bunun için gerçekten özür dileriz. 🙏 Uygulamaya ileride <b>reklam</b> da eklenebilir.</p>
<ul><li><b>A1'den C2'ye ve TOPIK I kelime çalışması ücretsiz kalmaya devam edecek!</b> 💚</li><li>Dil bilgisi, yazma ve deyimlerin bazı bölümlerini ücretsiz deneyebileceksiniz.</li></ul>
<p><b>⚠️ Kaydını şimdi yedekle!</b> Uygulama yakında yeni sürüme geçecek ve bu sırada ilerleme kaydın <b>sıfırlanabilir</b>. Kaybolmaması için:</p>
<ul><li>⚙️ Ayarlar → Hesap → <b>☁️ Google ile kaydet</b> (en kolayı)</li><li>ya da ⚙️ Ayarlar → İlerleme yedeği → <b>💾 Yedekle · Yükle</b> (dosya ya da kod)</li></ul>
<p>Bizi takipte kalın, teşekkür ederiz! 😊</p>`},
  ko:{t:'업데이트, 유료 기능, 기록 백업 안내 💚',b:`<p>오늘 한국어 공부 앱 덩이에 <b>문법</b>, <b>사자성어</b>, <b>쓰기 연습</b> 등 많은 기능이 업데이트되었어요! 🌱</p>
<p>모두 무료로 공개하고 싶지만, 구글 플레이 수수료 문제로 몇몇 기능은 유료로 해야 할 것 같아요. 죄송합니다. 🙏 앞으로 앱에 <b>광고</b>가 들어갈 수도 있어요.</p>
<ul><li><b>A1~C2와 TOPIK Ⅰ 단어 공부는 계속 무료예요!</b> 💚</li><li>문법, 쓰기, 사자성어의 일부는 무료 체험할 수 있어요.</li></ul>
<p><b>⚠️ 지금 기록을 백업해 주세요!</b> 앱이 곧 새 버전으로 바뀌는데, 이때 학습 기록이 <b>초기화될 수 있어요</b>. 기록을 지키려면:</p>
<ul><li>⚙️ 설정 → 계정 → <b>☁️ Google로 기록 저장</b> (가장 쉬워요)</li><li>또는 ⚙️ 설정 → 기록 백업 → <b>💾 백업 · 불러오기</b> (파일 또는 코드)</li></ul>
<p>기대해 주세요. 감사합니다! 😊</p>`}},
 {id:'cloud-save',date:'2026-12-08',tag:'news',only:()=>!!(window.SITE_CONFIG&&SITE_CONFIG.cloudLive),
  tr:{t:'Yeni: Kaydını Google hesabında sakla ☁️',b:`<p>Artık <b>Google hesabınla</b> giriş yapıp kaydını saklayabilirsin. Telefonunu değiştirsen ya da uygulamayı yeniden yüklesen de kaldığın yerden devam edersin.</p><p><b>Nasıl?</b> ⚙️ Ayarlar → Hesap → <b>☁️ Google ile kaydet</b></p><ul><li>Giriş yapmak <b>isteğe bağlıdır</b>; girmeden de her şeyi kullanabilirsin.</li><li>Telefonundaki kayıt silinmez, hesabınla birleşir.</li><li>Hesabını aynı menüden istediğin zaman silebilirsin.</li></ul><p><small>18 yaşından küçüksen önce velinden izin al. Ayrıntılar: <a href="privacy.html" target="_blank" rel="noopener">Gizlilik Politikası</a></small></p>`},
  ko:{t:'새 기능: Google 계정에 기록 저장 ☁️',b:`<p>이제 <b>Google 계정</b>으로 로그인해서 기록을 저장할 수 있어요. 폰을 바꾸거나 앱을 다시 설치해도 이어서 할 수 있어요.</p><p><b>방법:</b> ⚙️ 설정 → 계정 → <b>☁️ Google로 기록 저장</b></p><ul><li>로그인은 <b>선택</b>이에요. 로그인하지 않아도 모든 기능을 쓸 수 있어요.</li><li>폰에 있던 기록은 지워지지 않고 계정 기록과 합쳐져요.</li><li>같은 메뉴에서 언제든지 계정을 삭제할 수 있어요.</li></ul><p><small>18세 미만이면 먼저 보호자에게 허락을 받아 주세요. 자세한 내용: <a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a></small></p>`}},
 {id:'dec7-voice',date:'2026-12-07',tag:'news',
  tr:{t:'Kelime sesleri yenilendi 🔊',b:`<ul><li><b>Android:</b> Sun-hi (kadın) · Ji-min (kadın) · In-joon (erkek)</li><li><b>iPhone:</b> Apple sesi + Sun-hi · Ji-min · In-joon</li></ul><p>Sesi değiştir: ⚙️ Ayarlar → <b>Ses seçimi</b></p><p><small>Sun-hi, Ji-min ve In-joon yapay zekâ sesleridir.</small></p>`},
  ko:{t:'단어 목소리가 새로워졌어요 🔊',b:`<ul><li><b>안드로이드:</b> 선희(여) · 지민(여) · 인준(남)</li><li><b>아이폰:</b> Apple 음성 + 선희 · 지민 · 인준</li></ul><p>목소리 바꾸기: ⚙️ 설정 → <b>목소리 선택</b></p><p><small>선희·지민·인준은 AI 음성이에요.</small></p>`}},
 {id:'dec4-new',date:'2026-12-04',tag:'news',
  tr:{t:"Yeni: Günün Quiz'i, Deongi'yi Kurtar ve daha fazlası 🎉",b:`<p>Deongi'ye bugün birçok yeni şey geldi:</p><ul>
<li><b>📜 Günün Quiz'i</b> — Deongi'nin <b>sağındaki ruloya</b> dokun. Her gün herkese aynı 1 soru: Kore ve Türkiye'nin tarihi, sanatı, kültürü, ünlü kişileri, toplum ve siyaseti üzerine eğlenceli genel kültür. Çözdükten sonra ruloyu açıp açıklamayı tekrar okuyabilirsin.</li>
<li><b>🎈 Deongi'yi Kurtar</b> — Deongi'nin <b>solundaki balonlara</b> dokun. Günün kelimesini harf harf (ㄱ, ㅏ…) bul. Her yanlışta bir balon patlar, Deongi aşağı iner! Son balonda Türkçe ipucu gelir.</li>
<li><b>🎯 Günlük hedef</b> — Sağ üstteki halka bugün testte kaç soru çözdüğünü gösterir. Hedef: günde 20 soru.</li>
<li><b>↺ Akıllı tekrar</b> — Yanlış kelimeler <b>Tekrar</b> listesine gider; yarın ve 3 gün sonra yeniden sorulur, 3 kez doğru bilince listeden çıkar. Zamanı gelen 1–2 kelime normal teste de karışır.</li>
<li><b>⚔️ Meydan oku</b> — Testi <b>10/10</b> bitirirsen aynı 10 kelimeyi bağlantıyla arkadaşına gönder. Kim daha hızlı?</li>
<li><b>🪪 Deongi kartım</b> — Ayarlar'dan ya da hedef halkasından: öğrendiğin kelimeler, çalıştığın günler ve süre tek kartta. Kartta <b>QR kodu</b> var; paylaşınca bağlantı da kopyalanır, Instagram hikâyesinde <b>Bağlantı çıkartmasına</b> yapıştırabilirsin.</li>
<li><b>💬 Görüş bildir</b> — Ayarlar'dan Instagram ya da e-postayla bize yaz. Testte bir kelimede hata görürsen <b>⚑ Bu kelimede hata mı var?</b> ile bildir.</li>
</ul><p>Günün Quiz'i ve Deongi'yi Kurtar <b>bonus oyunlardır</b>: besin vermez, hedefe sayılmaz. Sadece eğlen! 😊</p>`},
  ko:{t:'새 기능: 오늘의 퀴즈, 풍선 탄 덩이 그리고 더 많은 것 🎉',b:`<p>오늘 덩이에 새 기능이 많이 생겼어요:</p><ul>
<li><b>📜 오늘의 퀴즈</b> — 덩이 <b>오른쪽 두루마리</b>를 눌러요. 매일 모두에게 같은 1문제: 한국과 튀르키예의 역사, 예술, 문화, 인물, 사회·정치에 관한 재미있는 상식. 푼 뒤에도 두루마리를 펼쳐 해설을 다시 볼 수 있어요.</li>
<li><b>🎈 풍선 탄 덩이</b> — 덩이 <b>왼쪽 풍선</b>을 눌러요. 오늘의 단어를 자모로 맞혀요. 틀릴 때마다 풍선이 터지고 덩이가 내려가요! 마지막 풍선에서 튀르키예어 힌트가 나와요.</li>
<li><b>🎯 오늘의 목표</b> — 오른쪽 위 동그라미가 오늘 퀴즈를 몇 문제 풀었는지 보여 줘요. 목표는 하루 20문제예요.</li>
<li><b>↺ 똑똑한 복습</b> — 틀린 단어는 <b>복습</b> 목록으로 가고, 내일과 3일 뒤에 다시 나와요. 3번 맞히면 목록에서 빠져요. 때가 된 단어 1~2개는 일반 퀴즈에도 섞여요.</li>
<li><b>⚔️ 도전장</b> — 퀴즈를 <b>10/10</b>으로 끝내면 같은 10문제를 링크로 친구에게 보내 승부해요.</li>
<li><b>🪪 내 덩이 카드</b> — 설정이나 목표 고리에서: 익힌 단어, 공부한 날, 공부 시간을 한 장에. 카드에 <b>QR 코드</b>가 있고, 공유하면 링크도 복사돼서 인스타 스토리 <b>링크 스티커</b>에 붙일 수 있어요.</li>
<li><b>💬 의견 보내기</b> — 설정에서 인스타그램이나 이메일로 보내요. 퀴즈에서 단어 오류를 보면 <b>⚑ 이 단어에 오류가 있나요?</b>로 알려 주세요.</li>
</ul><p>오늘의 퀴즈와 풍선 탄 덩이는 <b>보너스 게임</b>이라 양분과 목표에는 들어가지 않아요. 즐겁게만 해요! 😊</p>`}}
];
function ntcSeen(){return S.ntcSeen||(S.ntcSeen=[])}
function renderNotices(){try{const ko=S.lang==='ko',seen=ntcSeen(),list=NOTICES.filter(n=>!n.only||n.only());
 const unread=list.some(n=>!seen.includes(n.id));$('bMsg').classList.toggle('dot',unread);
 $('ntc').hidden=!list.length;if(!list.length)return;
 $('ntc').innerHTML=`<h3>📢 ${ko?'공지':'Duyurular'}</h3><div class="nl">${list.map((n,i)=>{const L=n[ko?'ko':'tr']||n.tr,open=(n.hot&&n.hot())||(!seen.includes(n.id)&&i===0);
  return `<details${open?' open':''}><summary>${seen.includes(n.id)?'':'<i class="new"></i>'}<span class="tg${n.tag==='fix'?' fix':''}">${n.tag==='fix'?(ko?'해결법':'Çözüm'):(ko?'소식':'Haber')}</span><span>${esc(L.t)}</span></summary><span class="nd">${n.date}</span><div class="nb">${L.b}</div></details>`}).join('')}</div>`}catch(e){}}
function markNotices(){const seen=ntcSeen();let ch=false;NOTICES.filter(n=>!n.only||n.only()).forEach(n=>{if(!seen.includes(n.id)){seen.push(n.id);ch=true}});if(ch)save();$('bMsg').classList.remove('dot')}

// ---------- uygulama içi tarayıcı → Chrome ----------
const URL0='https://jindam1799.github.io/korece_Turkce_TOPIK/';
const ua=navigator.userAgent||'';
const inApp=/KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER|DaumApps|everytimeApp|Twitter|Snapchat|TikTok|musical_ly|WhatsApp|Telegram|; wv\)/i.test(ua);
const isAndroid=/Android/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua);
const bare=URL0.replace(/^https?:\/\//,'');
$('openChrome').href=/KAKAOTALK/i.test(ua)?'kakaotalk://web/openExternal?url='+encodeURIComponent(URL0)
 :isAndroid?'intent://'+bare+'#Intent;scheme=https;package=com.android.chrome;end'
 :isIOS?'googlechromes://'+bare:URL0;
// Uygulama içi tarayıcıdan (KakaoTalk, Instagram…) otomatik olarak Chrome'a geç (bir kez)
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(inApp&&!standalone&&(isAndroid||/KAKAOTALK/i.test(ua))){
 let tried=false;try{tried=sessionStorage.getItem('toChrome')==='1';sessionStorage.setItem('toChrome','1')}catch(e){}
 if(!tried)setTimeout(()=>{location.href=$('openChrome').href},300);
}
// Samsung Internet (web, yüklü uygulama değil): yeni gelen kullanıcıyı bir kez Chrome'a geçir (zorunlu karanlık mod uygulanmasın).
// Kaydı olan kullanıcı geçirilmez (tarayıcı değişince kayıt görünmez); meydan okuma bağlantısıyla gelen de geçirilmez.
{const fresh=!S.xp&&(S.level||1)<=1&&!Object.keys(S.mem||{}).length;
 if(IS_SAMSUNG&&isAndroid&&!standalone&&!inApp&&fresh&&!/^#c/.test(location.hash)){
  let tried=false;try{tried=sessionStorage.getItem('toChromeS')==='1';sessionStorage.setItem('toChromeS','1')}catch(e){}
  if(!tried)setTimeout(()=>{location.href='intent://'+bare+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(URL0)+';end'},400)}}
// Google Play çubuğu: Android'de uygulama yerine web'den (Chrome vb.) açanlara Play Store bağlantısı.
// Yüklü uygulamada (TWA), ana ekran sürümünde ve uygulama içi tarayıcıda görünmez. Yayından önce kapalı:
// config.js → playLive:true yapılınca açılır. Denemek için adresin sonuna ?play=1 eklenebilir.
{const PLAY_ID='com.jindamlab.deongi',live=!!(window.SITE_CONFIG&&SITE_CONFIG.playLive),force=/[?&]play=1/.test(location.search);
 let twa=false,hide=0;try{if(/^android-app:\/\//.test(document.referrer))sessionStorage.setItem('twa','1');twa=sessionStorage.getItem('twa')==='1';hide=+localStorage.getItem('playBarHide')||0}catch(e){}
 if(isAndroid&&!standalone&&!twa&&!inApp&&(live||force)&&(force||Date.now()>hide)){
  const ko=S.lang==='ko',bar=document.createElement('div');bar.className='playbar';bar.setAttribute('translate','no');
  bar.innerHTML=`<img src="icons/icon-192.png?v=3" alt=""><div class="pbt"><b>${ko?'덩이 앱이 나왔어요!':'Deongi uygulaması çıktı!'}</b></div><a class="pbgo" href="https://play.google.com/store/apps/details?id=${PLAY_ID}&referrer=utm_source%3Dweb_bar" target="_blank" rel="noopener">▶ Google Play</a><button class="pbx" type="button" aria-label="${ko?'닫기':'Kapat'}">✕</button>`;
  // yalnızca giriş ekranında (ana sayfa düğmelerini kapatmasın); dokunuş giriş ekranını kapatmasın
  const host=$('intro');if(host&&!host.hidden){host.appendChild(bar);bar.addEventListener('click',e=>e.stopPropagation());requestAnimationFrame(()=>bar.classList.add('on'))}
  bar.querySelector('.pbx').onclick=()=>{bar.classList.remove('on');setTimeout(()=>bar.remove(),300);try{localStorage.setItem('playBarHide',String(Date.now()+7*864e5))}catch(e){}};
 }}
// Resmî olmayan kopya uyarısı (복제 사이트 경고)
{const okHost=['jindam1799.github.io','localhost','127.0.0.1',''];
 if(!okHost.includes(location.hostname)){const ko=S.lang==='ko',d=document.createElement('div');d.className='offc';
  d.innerHTML=(ko?'⚠ 덩이 공식 사이트가 아니에요. 공식 주소: ':"⚠ Burası Deongi'nin resmî sitesi değil. Resmî adres: ")+`<a href="https://deongi.com/">deongi.com</a>`;
  document.body.appendChild(d)}}
// Reklam altyapısı (ads.js): config.js ads.live:false iken hiçbir şey görünmez
function adAfter(){try{if(window.Ads)setTimeout(()=>Ads.afterRound('result'),800)}catch(e){}}
try{window.Ads&&Ads.attach({state:()=>S,save,lang:()=>S.lang,day:dayNo,mute:()=>{try{speechSynthesis.cancel()}catch(e){}try{BGM.hush(true)}catch(e){}}})}catch(e){}
// Ana ekrana ekleme
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;});
renderNotices();

// ---------- başlat ----------
xpGoc(S);S.level=Math.max(S.level,levelOf(S.xp));
applyLang();

/* 첫 화면 풍경은 index.html 이 먼저 그려 둠(window.ILK). 못 그렸을 때만 여기서 */if(!window.ILK){$('iScene').innerHTML=(DSC.turkiye||DSC.istSVG0||DSC.istSVG)('auto');DSC.istFit($('iScene'))}{const sk=S.stache;S.stache=true;const a=art(1);S.stache=sk;if(a!==window.ILK)$('iMascot').innerHTML=a}/* 시작 화면 덩이: 앱의 원래 씨앗 덩이에 콧수염 */if(!window.ILK)try{INTRO_SCENE(DSC.istMode())}catch(e){}
/* ── 오프닝 안내 (덩이의 소개) ── */
const GD={"tr": {"ui": {"skip": "Geç ›", "tap": "dokun ›", "start": "Başla!", "l1": "başlangıç", "l2": "orta", "l3": "ileri", "soon": "yakında!", "sun": "gün · güneş"}, "s": [["hello", "Herkese merhaba! <b>덩이</b>'ye hoş geldiniz!", "jump"], ["wonju", "<b>덩이</b>, Türkiye'de yaşayan ve Korece öğrenmeye gönül vermiş herkes için <b>Wonju</b> tarafından oluşturulmuş bir Korece öğrenme uygulamasıdır.", "wave"], ["roof", "<b>Korece öğrenme yolculuğunuzda ihtiyaç duyabileceğiniz her şey, tek bir çatı altında!</b> Bu mottoyla yola çıkarak uygulamamızdaki içerikleri farklı öğrenme amaçlarına göre kategorilere ayırdık.", "squish"], ["levels", "Koreceye yeni başlayanlar ve hobi olarak öğrenenler için <b>A1-A2, B1-B2</b> ve <b>C1-C2</b> seviyelerinde kelime çalışmaları hazırladık.", "bounce"], ["topik", "TOPIK sınavına hazırlananlar, Kore'de eğitim almak veya iş hayatında Koreceyi kullanmak isteyenler için ise <b>TOPIK I (1-2급)</b> ve <b>TOPIK II (3-6급)</b> kelime kategorilerini oluşturduk.", "jump"], ["hanja", "Ayrıca, ileri seviyede Korece öğrenmek ve TOPIK II'de 5. ve 6. seviyelere ulaşmak isteyenler için <b>Hanja (한자)</b> çalışmalarına da yer verdik.", "wiggle"], ["grow", "Üstelik içeriklerimiz <b>sürekli güncelleniyor</b> ve her geçen gün geliştiriliyor.", "spin"], ["all", "Korece öğrenmek için ihtiyaç duyabileceğiniz bu kadar kapsamlı içeriği daha önce bir arada görmüş müydünüz?", "wave"], ["end", "Şimdi keşfetme sırası sizde! Korece öğrenme yolculuğunuzda yeni yol arkadaşınız: <b>덩이</b>!", "spin"]]}, "ko": {"ui": {"skip": "건너뛰기 ›", "tap": "터치 ›", "start": "시작!", "l1": "입문", "l2": "중급", "l3": "고급", "soon": "곧 출시!", "sun": "날 · 해"}, "s": [["hello", "여러분 안녕하세요. <b>덩이</b>에 오신 것을 환영합니다.", "jump"], ["wonju", "<b>덩이</b>는 튀르키예에 살면서 한국어 공부에 마음을 쏟는 모든 분들을 위해 제가 만든 한국어 학습 앱입니다.", "wave"], ["roof", "<b>한국어 공부 여정에 필요한 모든 것을 한곳에 넣었습니다.</b> 이 모토로 출발해서 앱의 내용을 학습 목적에 따라 나눴어요.", "squish"], ["levels", "한국어를 처음 시작하거나 취미로 배우는 분들을 위해 <b>A1, A2, B1, B2, C1, C2</b> 단어를 준비했습니다.", "bounce"], ["topik", "TOPIK을 준비하거나 한국에서 공부하고 일하고 싶은 분들을 위해 <b>TOPIK Ⅰ</b>과 <b>TOPIK Ⅱ</b> 단어를 만들었어요.", "jump"], ["hanja", "고급 한국어를 배우고 TOPIK Ⅱ 5, 6급을 목표로 하는 분들을 위해 <b>한자</b> 공부도 넣었습니다.", "wiggle"], ["grow", "게다가 내용은 계속 업데이트될 거고요. 날마다 저희가 개선하고 수정하고 있습니다.", "spin"], ["all", "한국어 공부에 필요한 이렇게 풍부한 내용을 한곳에서 보기가 쉽지 않거든요. 특히 튀르키예어로 된 자료는 많이 없을 거예요.", "wave"], ["end", "자, 이제 여러분이 한국어 탐험을 할 차례입니다. 한국어 여정의 친구가 되어 드리겠습니다. <b>덩이!</b>", "spin"]]}};
let gdLang=null;
const gdT=()=>GD[gdLang]||GD[S.lang]||GD[Object.keys(GD)[0]];
/* 음성 나레이션: audio/guide/<언어>/01.mp3 … 09.mp3 를 올린 뒤 해당 언어를 true 로 바꾸세요. */
const GD_VOICE={}/* 사용자 요청으로 음성 뺌 (2026-12-27) */; // tr: Aslı'nın sesi, ko: Wonju'nun sesi (a=6)
const GDA=new Audio();GDA.preload='auto';let gdAuto=null;
function gdStopVoice(){clearTimeout(gdAuto);try{GDA.pause()}catch(e){}GDA.onended=GDA.onerror=GDA.onloadedmetadata=null;BGM.duck(false)}
const GDPRE={};function gdPre(i){const g=gdT();if(i>=g.s.length)return;const src=`audio/guide/${gdLang}/${String(i+1).padStart(2,'0')}.mp3?a=6`;if(!GDPRE[src]){const a=new Audio();a.preload='auto';a.src=src;GDPRE[src]=a}}
function gdVoice(n,len){
 gdStopVoice();if(!GD_VOICE[gdLang]||S.gdMute)return 26;
 GDA.src=`audio/guide/${gdLang}/${String(n+1).padStart(2,'0')}.mp3?a=6`;
 GDA.onended=()=>{BGM.duck(false);const g=gdT();if(gdI===n&&n<g.s.length-1)gdAuto=setTimeout(()=>{if(gdI===n&&!$('guide').hidden){gdFinishType();gdShow(n+1)}},1400)};
 GDA.onerror=()=>BGM.duck(false);
 GDA.onloadedmetadata=()=>{if(isFinite(GDA.duration)&&gdI===n)gdSpeed=Math.max(18,Math.min(90,GDA.duration*1000*.85/Math.max(1,len)))};
 BGM.duck(true);const pr=GDA.play();if(pr&&pr.catch)pr.catch(()=>BGM.duck(false));
 gdPre(n+1);
 return 40;
}
let gdSpeed=26;
let gdI=0,gdTy=null,gdFull='',gdDone=null,gdBusy=false;
function gdAct(kind){
 const m=$('gdM');if(!m)return;const acts=['jump','spin','wiggle','squish','bounce','wave'];
 kind=kind||acts[Math.random()*acts.length|0];
 m.className='gm';void m.offsetWidth;
 if(kind==='jump'||kind==='spin'){m.classList.add('f-lift',kind==='spin'?'a-spin':'a-jump');setTimeout(()=>{m.classList.remove('f-lift');m.classList.add('f-land')},430);setTimeout(()=>{m.classList.remove('f-land');m.classList.add('happy')},620)}
 else{m.classList.add('a-'+kind,'happy')}
 clearTimeout(m._t);m._t=setTimeout(()=>{m.className='gm'+(gdTy?' talk':'')},1500);
}
function gdSparks(n){const ph=$('guide'),H=ph.clientHeight||700,W=Math.min(ph.clientWidth||390,520);for(let k=0;k<n;k++){const s=document.createElement('span'),y=((k*.618+.2)%1-.5)*.94,h=.4+.34*Math.random();s.className='gsp';s.innerHTML='<i>'+['✨','🌱','⭐','🍃'][k%4]+'</i>';s.style.setProperty('--x',(y*W).toFixed(0)+'px');s.style.setProperty('--y',(-h*H).toFixed(0)+'px');s.style.setProperty('--r',(y*160).toFixed(0)+'deg');s.style.animationDelay=(k*.07).toFixed(2)+'s';ph.insertBefore(s,$('gdStage'));setTimeout(()=>s.remove(),3600+k*70)}}
function gdVis(v){
 const g=gdT(),st=$('gdStage');st.innerHTML='<div class="gvis"></div>';const box=st.firstChild;
 const add=(h,d=0)=>{const e=document.createElement('div');e.className='gpop';e.style.animationDelay=d+'s';e.innerHTML=h;box.appendChild(e);return e};
 if(v==='hello')gdSparks(10);
 if(v==='wonju')add(`<div class="gcard gwj"><span class="gheart">💚</span><b>덩이</b><small>JINDAM LANGUAGE LAB</small></div>`);
 if(v==='roof')add(`<div class="groof"><svg viewBox="0 0 250 170"><defs><clipPath id="grc"><path d="M8 74Q30 70 46 54L82 20H168L204 54Q220 70 242 74Q214 82 196 76H54Q36 82 8 74Z"/></clipPath></defs><rect x="30" y="72" width="190" height="94" rx="10" fill="#f3e6cc"/><rect x="30" y="72" width="190" height="94" rx="10" fill="#fffaf0" transform="translate(4 0) scale(.97 1)"/><rect x="36" y="72" width="8" height="94" fill="#9a6a42"/><rect x="206" y="72" width="8" height="94" fill="#9a6a42"/><rect x="30" y="72" width="190" height="8" fill="#7a5034"/><path d="M8 74Q30 70 46 54L82 20H168L204 54Q220 70 242 74Q214 82 196 76H54Q36 82 8 74Z" fill="#3e5a8a"/><g clip-path="url(#grc)">${Array.from({length:34},(_,i)=>`<path d="M${8+i*7} 80L${48+i*4.6} 18" stroke="#5274a8" stroke-width="3"/>`).join('')}</g><path d="M8 74Q30 70 46 54L82 20M242 74Q220 70 204 54L168 20" stroke="#24406a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M78 20H172" stroke="#24406a" stroke-width="9" stroke-linecap="round"/><path d="M80 25H170" stroke="#e9c46a" stroke-width="2"/><path d="M74 18Q68 8 60 10M176 18Q182 8 190 10" stroke="#24406a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="125" cy="48" r="11" fill="#fff6dc" stroke="#e9c46a" stroke-width="3"/><path d="M125 39v18M116 48h18" stroke="#e9c46a" stroke-width="2"/></svg><div class="gin"><span>A1–C2</span><span>TOPIK Ⅰ</span><span>TOPIK Ⅱ</span><span>漢字</span></div></div>`);
 if(v==='levels'){add(`<div class="gcard glv">A1–A2<small>${g.ui.l1}</small></div>`,.1);add(`<div class="gcard glv">B1–B2<small>${g.ui.l2}</small></div>`,.4);add(`<div class="gcard glv">C1–C2<small>${g.ui.l3}</small></div>`,.7)}
 if(v==='topik'){add('<div class="gcard gtk"><b>TOPIK Ⅰ</b><span>1–2급</span></div>',.1);add('<div class="gcard gtk"><b>TOPIK Ⅱ</b><span>3–6급</span></div>',.45)}
 if(v==='hanja')add(`<div class="gflip"><div class="gf"><div>日</div><div class="gb">${g.ui.sun}<small>일 (날, 해)</small></div></div></div>`);
 if(v==='grow'){const pet=S.pet||'petal';add(`<div class="ggrow"><div class="gp">${art(1,pet,'','')}</div><span class="gar">›</span><div class="gp">${art(3,pet,'','')}</div><span class="gar">›</span><div class="gp">${art(7,pet,'','')}</div><span class="gar">›</span><div class="gp gbig">${art(12,pet,S.route||(pet==='petal'?'sunflower':''),'')}</div></div>`);[...box.querySelectorAll('.ggrow>*')].forEach((e,k)=>{e.classList.add('gpop');e.style.animationDelay=(.15+k*.3)+'s'})}
 if(v==='all'){['A1–A2','B1–B2','C1–C2','TOPIK Ⅰ','TOPIK Ⅱ','漢字','짝꿍어휘','🌱'].forEach((x,k)=>add(`<span class="gtag">${x}</span>`,.08*k))}
 if(v==='end')gdSparks(16);
 $('gdGo').hidden=v!=='end';
}
function gdType(h){
 clearInterval(gdTy);const b=$('gdBub'),t=$('gdTxt'),m=$('gdM');b.classList.remove('done');gdFull=h;
 const parts=h.split(/(<[^>]+>)/).filter(Boolean);let out='',pi=0,ci=0;m.classList.add('talk');
 gdTy=setInterval(()=>{
  while(pi<parts.length&&parts[pi].startsWith('<')){out+=parts[pi];pi++}
  if(pi>=parts.length){clearInterval(gdTy);gdTy=null;t.innerHTML=gdFull;b.classList.add('done');m.classList.remove('talk');return}
  out+=parts[pi][ci++];if(ci>=parts[pi].length){pi++;ci=0}
  t.innerHTML=out+'<span class="gcur">▍</span>';
 },gdSpeed);
}
function gdFinishType(){if(gdTy){clearInterval(gdTy);gdTy=null;$('gdTxt').innerHTML=gdFull;$('gdBub').classList.add('done');$('gdM').classList.remove('talk')}}
function sahneDeg(b,id,m){if(!b)return;const kay=['kiz','emi'].includes(id)&&innerWidth<560?-50:0,o=b.cloneNode(true);if(b.firstElementChild){o.removeAttribute('id');o.classList.add('sahcik');b.after(o);setTimeout(()=>o.remove(),700)}b.innerHTML=MANZARA.sahne(id,m||'auto','',kay);DSC.istFit(b)}
const GDY=['ist','gal','car','bal','kiz','emi','gal','car','ist'];
function gdShow(n){if(n!==gdI||!$('gdScene').firstElementChild)sahneDeg($('gdScene'),GDY[n%GDY.length]);
 const g=gdT();gdI=n;[...$('gdDots').children].forEach((d,k)=>d.classList.toggle('on',k===gdI));
 const [v,txt,act]=g.s[gdI];gdVis(v);gdSpeed=gdVoice(gdI,txt.replace(/<[^>]+>/g,'').length);gdType(txt);setTimeout(()=>gdAct(act),120);
}
function gdApplyLang(){const g=gdT();$('gdLang').innerHTML=Object.keys(GD).map(k=>`<button data-gl="${k}" class="${k===gdLang?'on':''}">${k==='ko'?'한':k.toUpperCase()}</button>`).join('');$('gdMute').textContent=S.gdMute?'🔇':'🔊';$('gdMute').hidden=!GD_VOICE[gdLang];$('gdSkip').textContent=g.ui.skip;$('gdNext').textContent=g.ui.tap;$('gdGoB').innerHTML=esc(g.ui.start)+SPROUT;$('gdDots').innerHTML=g.s.map(()=>'<i></i>').join('')}
function openGuide(done){try{document.querySelector('#gdBub .gname').textContent='덩이'}catch(e){}
 gdDone=done||null;gdLang=GD[S.lang]?S.lang:Object.keys(GD)[0];gdI=-1;$('gdScene').innerHTML='';$('gdM').innerHTML=art();gdApplyLang();$('guide').hidden=false;requestAnimationFrame(()=>$('guide').classList.add('in'));gdShow(0);
}
function closeGuide(){
 if($('guide').hidden)return;clearInterval(gdTy);gdTy=null;gdStopVoice();S.guideSeen=true;save();
 $('guide').classList.remove('in');setTimeout(()=>{$('guide').hidden=true;$('gdStage').innerHTML='';const f=gdDone;gdDone=null;if(f)f()},350);
}
$('guide').addEventListener('click',e=>{
 if(e.target.closest('#gdSkip'))return closeGuide();
 const gl=e.target.closest('[data-gl]');if(gl){gdLang=gl.dataset.gl;gdApplyLang();gdShow(gdI);return}
 if(e.target.closest('#gdMute')){S.gdMute=!S.gdMute;save();gdApplyLang();if(S.gdMute)gdStopVoice();else gdShow(gdI);return}
 if(e.target.closest('#gdGo'))return closeGuide();
 if(e.target.closest('#gdMw')){gdAct();return}
 if(gdTy){clearInterval(gdTy);gdTy=null;$('gdTxt').innerHTML=gdFull;$('gdBub').classList.add('done');$('gdM').classList.remove('talk');return}
 clearTimeout(gdAuto);const g=gdT();if(gdI<g.s.length-1)gdShow(gdI+1);
});
document.addEventListener('keydown',e=>{if($('guide').hidden)return;if(e.key==='Escape')closeGuide();else if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();$('guide').click()}});
$('bGuide').onclick=()=>{$('mSet').hidden=true;openGuide(()=>{})};
// ayarlar: sekmeler (kaydırmasız) · tekrar izle penceresi (Daha fazla'dan)
document.querySelectorAll('#mSet [data-st]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#mSet [data-st]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#mSet [data-sp]').forEach(p=>p.hidden=p.dataset.sp!==b.dataset.st)});
$('bSetX').onclick=()=>$('bSetOk').click();
$('mReplay').addEventListener('click',e=>{if(e.target===$('mReplay')||e.target.closest('.rplc,#bRplX'))$('mReplay').hidden=true});
// ================= Öğrenme günlüğü (yalnızca bu cihazda / kendi hesabında) =================
// ---------- 🎁 Kupon: kodla tam paketi aç (쿠폰으로 프리미엄 열기) ----------
const CP=(()=>{
 const norm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,''),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const info=()=>window.PREM_INFO,left=()=>{const i=info();return i?Math.max(0,Math.ceil((i.exp-Date.now())/864e5)):0};
 const fmt=t=>{const d=new Date(t);return d.getDate()+'.'+(d.getMonth()+1)+'.'+d.getFullYear()};
 const full=()=>{const r=norm(($('cpIn')||{}).value);return /^AKADEMI/.test(r)?r:/^DG/.test(r)&&r.length>10?r:'DG'+r};
 async function redeem(code){
  const c=norm(code);if(c.length<8)throw new Error('short');
  const [kr,br]=await Promise.all([fetch('p/keys.json',{cache:'no-store'}),fetch('p/bundle.bin',{cache:'no-store'})]);
  const K=await kr.json(),bin=new Uint8Array(await br.arrayBuffer()),sub=crypto.subtle,enc=new TextEncoder();
  const base=await sub.importKey('raw',enc.encode(c),'PBKDF2',false,['deriveKey']);
  const kek=await sub.deriveKey({name:'PBKDF2',salt:enc.encode(K.salt),iterations:K.it,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  let meta=null;for(const w of K.k){const x=b64(w);try{meta=JSON.parse(new TextDecoder().decode(await sub.decrypt({name:'AES-GCM',iv:x.slice(0,12)},kek,x.slice(12))));break}catch(e){}}
  if(!meta)throw new Error('bad');
  let claimAt=0;if(meta.t==='c'&&!meta.x){const m=await import(CLOUD_URL);if(!m.user())throw new Error('login');const id=Array.from(new Uint8Array(await sub.digest('SHA-256',enc.encode('deongi-claim:'+c))),b=>b.toString(16).padStart(2,'0')).join('');
   let r;try{r=await m.claimCoupon(id)}catch(e){throw new Error('net')}if(r.r==='taken')throw new Error('taken');claimAt=r.at||0}
  const ck=await sub.importKey('raw',b64(meta.k),'AES-GCM',false,['decrypt']);
  const data=new TextDecoder().decode(await sub.decrypt({name:'AES-GCM',iv:bin.slice(0,12)},ck,bin.slice(12)));
  const prev=info();let exp=meta.t==='a'?new Date(meta.u+'T23:59:59').getTime():(claimAt||Date.now())+meta.d*864e5;
  if(prev&&prev.code===c&&prev.exp)exp=Math.min(exp,prev.exp);
  if(exp<=Date.now())throw new Error('exp');
  localStorage.setItem('dgPrem',JSON.stringify({code:c,t:meta.t,at:prev&&prev.code===c?prev.at:Date.now(),exp,k:meta.k,data}));
  try{ev('kupon_'+meta.t)}catch(e){}return exp}
 // ---------- deongi.com Premium üyeliği: sunucu yalnızca Premium üyeye anahtarı verir. 14 gün internetsiz de açık kalır; her gün yeniden sorulur ----------
 const oku=()=>{try{return JSON.parse(localStorage.getItem('dgPrem')||'null')}catch(e){return null}},gun=b=>b.split('-').reverse().map(x=>+x).join('.'),son=b=>/^\d{4}-\d\d-\d\d$/.test(b||'')?new Date(b+'T23:59:59+03:00').getTime():0;
 const uyeMi=()=>{const i=info();return!!(i&&i.t==='u')};
 const kisa=()=>uyeMi()?L2('Premium üye','프리미엄 회원')+(info().bit?' · '+gun(info().bit):''):L2('Premium açık · '+left()+' gün','프리미엄 · '+left()+'일 남음');
 async function uyeAc(uid,w){ // 'ac' yeni açıldı · 'kapat' kapandı · '' değişmedi
  const r=oku(),bugun=Date.now();
  if(!w||w.hata)return'';
  if(w.tur!=='ucretli'||!w.k||(w.bitis&&son(w.bitis)<=bugun)){if(r&&r.t==='u'){localStorage.setItem('dgPrem',JSON.stringify({code:'UYE',t:'u',exp:Math.min(r.exp,bugun),bit:r.bit,wl:1}));return'kapat'}return''}
  if(r&&r.t!=='u'&&r.exp>bugun&&r.data)return''; // çalışan deneme kodu bitince üyelik devreye girer
  const exp=Math.min(bugun+14*864e5,son(w.bitis)||Infinity);
  if(r&&r.t==='u'&&r.data&&r.k===w.k&&r.exp>bugun){r.exp=exp;r.u=uid;r.bit=w.bitis||'';localStorage.setItem('dgPrem',JSON.stringify(r));if(window.PREM_INFO){PREM_INFO.exp=exp;PREM_INFO.bit=r.bit}return''}
  const q=await fetch('p/bundle.bin',{cache:'no-store'});if(!q.ok)throw new Error('net');const x=new Uint8Array(await q.arrayBuffer()),k=await crypto.subtle.importKey('raw',b64(w.k),'AES-GCM',false,['decrypt']);
  const data=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12)));
  localStorage.setItem('dgPrem',JSON.stringify({code:'UYE',t:'u',u:uid,bit:w.bitis||'',at:bugun,exp,k:w.k,chk:bugun,data}));if(S.cpExpSeen){delete S.cpExpSeen;save()}
  try{ev('uye_premium')}catch(e){}return'ac'}
 // çıkış yapılınca ya da hesap silinince üyelikle açılan paket bu cihazdan silinir
 const uyeSil=()=>{const r=oku();if(!r||r.t!=='u')return false;try{localStorage.removeItem('dgPrem')}catch(e){}return!!window.PREM};
 function open(){const ko=S.lang==='ko';
  if(!$('mCp')){const d=document.createElement('div');d.className='modal';d.id='mCp';d.hidden=true;
   d.innerHTML=`<div class="box cpbox"><div class="sthead"><h2 id="cpH"></h2><button class="stclose" id="bCpX" type="button" aria-label="x">✕</button></div><div id="cpBody"></div></div>`;
   (document.querySelector('.modal')||document.body).parentNode.appendChild(d);
   d.addEventListener('click',e=>{if(e.target===d||e.target.closest('#bCpX'))d.hidden=true})}
  const i=info(),on=!!window.PREM;$('cpH').textContent=L2('Ücretsiz deneme kodu','무료 체험 코드');
  $('cpBody').innerHTML=`<div class="cpgift">⭐</div>
   ${on?`<p class="cpst on">⭐ ${L2('Premium açık','프리미엄 사용 중')}<br><small>${uyeMi()?L2('deongi.com Premium üyeliğin','홈페이지 프리미엄 회원')+(i.bit?' · '+L2('Son gün: ','마지막 날: ')+gun(i.bit):''):L2('Son gün: ','마지막 날: ')+fmt(i.exp)+' · '+L2(left()+' gün kaldı',left()+'일 남음')}</small></p>`:i&&i.expired?`<p class="cpst off">${uyeMi()?L2('Premium üyeliğin sona erdi','프리미엄 회원 기간이 끝났어요'):L2('Deneme süren doldu','무료 체험 기간이 끝났어요')} (${fmt(i.exp)})</p>`:''}
   <p class="cpinfo">${L2('Kişisel deneme kodu tek bir Google hesabında kullanılır. ','개인 체험 코드는 Google 계정 1개에서만 쓸 수 있어요. ')}${L2('Kodu gir, tam paket açılsın: <b>150 atasözü · 250 deyim · 103 dörtlü deyim · 150 yansıma sözcük'+(GR_ACIK?' · A1 dil bilgisi':'')+'</b> ve hepsini yazma.','코드를 넣으면 전체 팩이 열려요: <b>속담 150 · 관용구 250 · 사자성어 103 · 의성어·의태어 150'+(GR_ACIK?' · A1 문법':'')+'</b>, 그리고 쓰기까지.')}</p>
   <div class="cprow"><label class="cpfield"><span id="cpPre">DG-</span><input id="cpIn" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" inputmode="text" placeholder="XXXXX-XXXXX" maxlength="20"></label><button id="cpGo" type="button">${L2('Etkinleştir','등록')}</button></div>
   <p class="cpmsg" id="cpMsg"></p>`;
  $('cpGo').onclick=async()=>{const m=$('cpMsg'),b=$('cpGo');b.disabled=true;b.classList.add('bekle');m.className='cpmsg';m.textContent=L2('Kontrol ediliyor…','확인 중…');
   try{if(/^DG/.test(full())){const cm=await import(CLOUD_URL);if(!cm.user()){b.disabled=false;b.classList.remove('bekle');m.textContent='';$('mCp').hidden=true;$('bCloud').click();$('clMsg').textContent=L2('Deneme kodu Google hesabına bağlanır. Önce giriş yap, sonra kodu tekrar gir.','체험 코드는 Google 계정에 연결돼요. 먼저 로그인한 다음 코드를 다시 넣어 주세요.');return}}const exp=await redeem(full());m.className='cpmsg ok';m.textContent=L2('Açıldı! Son gün: ','열렸어요! 마지막 날: ')+fmt(exp);setTimeout(()=>location.reload(),1200)}
   catch(e){b.disabled=false;b.classList.remove('bekle');m.className='cpmsg bad';m.textContent=e.message==='exp'?L2('Bu kodun süresi dolmuş.','기간이 지난 코드예요.'):e.message==='taken'?L2('Bu kod başka bir hesapta kullanıldı.','다른 계정에서 이미 쓴 코드예요.'):e.message==='login'||/popup|auth/i.test(e.message)?L2('Google ile giriş gerekli.','Google 로그인이 필요해요.'):e.message==='net'?L2('Sunucuya ulaşılamadı. Biraz sonra tekrar dene.','서버에 연결할 수 없어요. 잠시 뒤 다시 해 주세요.'):/fetch|network|Failed/i.test(e.message)?L2('İnternet bağlantısı gerekli.','인터넷 연결이 필요해요.'):L2('Kod geçersiz. Tekrar kontrol et.','코드가 맞지 않아요. 다시 확인해 주세요.')}};
  // DG- hazır gelir; küçük harf büyür, tire kendiliğinden eklenir (5-5). Akademi kodu yazılırsa önek gizlenir
  const inp=$('cpIn'),pre=$('cpPre');
  inp.oninput=()=>{let r=norm(inp.value);const ak=/^AKADEMI/.test(r);if(!ak&&/^DG/.test(r)&&r.length>10)r=r.slice(2);
   let v;if(ak){r=r.slice(0,17);v=r.slice(0,7)+(r.length>7?'-'+r.slice(7,12):'')+(r.length>12?'-'+r.slice(12):'')}else{r=r.slice(0,10);v=r.slice(0,5)+(r.length>5?'-'+r.slice(5):'')}
   pre.hidden=ak;inp.maxLength=ak?19:11;if(inp.value!==v)inp.value=v;$('cpMsg').textContent=''};
  inp.onkeydown=e=>{if(e.key==='Enter')$('cpGo').click()};
  $('mCp').hidden=false}
 document.addEventListener('click',e=>{if(e.target.closest('.ylock:not(.yteach),.grsoon,.grgbody .mitem.lock,#trialNote'))open()});
 // paket güncellenince (öğretmen düzeltmeleri) günde bir kez yeni paketi indirip saklar; bir sonraki açılışta geçerli olur
 setTimeout(async()=>{try{if(!window.PREM_K||navigator.onLine===false)return;const rec=JSON.parse(localStorage.getItem('dgPrem')||'null');if(!rec||rec.exp<=Date.now()||(rec.chk||0)>Date.now()-864e5)return;
  const x=new Uint8Array(await (await fetch('p/bundle.bin',{cache:'no-store'})).arrayBuffer()),k=await crypto.subtle.importKey('raw',b64(PREM_K),'AES-GCM',false,['decrypt']);
  const d=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12)));rec.chk=Date.now();if(d!==rec.data)rec.data=d;localStorage.setItem('dgPrem',JSON.stringify(rec))}catch(e){}},8000);
 // kupon açıldıktan sonraki ilk açılışta: hoş geldin penceresi (ne açıldı, nerede)
 function welcome(){const i=info(),ko=S.lang==='ko';open();$('cpH').textContent=L2('Premium açıldı!','프리미엄이 열렸어요!');
  $('cpBody').innerHTML=`<div class="cpgift">⭐</div><p class="cpst on">${uyeMi()?kisa():L2('Son gün: ','마지막 날: ')+fmt(i.exp)+' · '+L2(left()+' gün',left()+'일')}</p>
   <ul class="cpwl"><li>📖 <b>${L2('Kelime','단어')}</b> · ${L2('TOPIK II 3.500 kelime, Hanca 400, 155 atasözü, 250 deyim, 103 dörtlü deyim, 150 yansıma sözcük','TOPIK Ⅱ 3,500단어, 한자 400자, 속담 155, 관용구 250, 사자성어 103, 의성어·의태어 150')}</li>
   <li>✍ <b>${L2('Yazma','쓰기')}</b> · ${L2('Premium sekmesinde tüm atasözleri, deyimler ve dörtlü deyimler','프리미엄 탭에서 속담·관용구·사자성어 전체 쓰기')}</li>
   ${GR_ACIK?`<li>📊 <b>${L2('Dil bilgisi','문법')}</b> · ${L2('A1 dil bilgisi 18 yapı, oyunlarla','A1 문법 18개, 게임으로')}</li>`:''}
   <li>🔊 ${L2('Hepsi yapay zekâ sesiyle','모두 AI 음성으로')}</li></ul>
   <button class="primary" type="button" id="cpOk" style="width:100%">${L2('Hadi başlayalım!','시작해요!')}</button>`;
  $('cpOk').onclick=()=>{$('mCp').hidden=true}}
 try{const rec=JSON.parse(localStorage.getItem('dgPrem')||'null');if(window.PREM&&rec&&!rec.wl){let n=0;const t=setInterval(()=>{try{if(++n>120)return clearInterval(t);const it=$('intro');if($('home').hidden||(it&&!it.hidden&&it.isConnected)||document.querySelector('.modal:not([hidden])')||(window.CR&&CR.on))return;clearInterval(t);rec.wl=1;localStorage.setItem('dgPrem',JSON.stringify(rec));welcome()}catch(e){}},1000)}}catch(e){}
 if(info()&&info().expired&&!S.cpExpSeen){S.cpExpSeen=1;try{save()}catch(e){}setTimeout(()=>{try{open()}catch(e){}},2500)}
 return{open,left,kisa,uyeAc,uyeSil}})();
const JR=(()=>{
 const today=()=>dayNo(),get=d=>{if(!S.jr||typeof S.jr!=='object')S.jr={};return S.jr[d]||(S.jr[d]={})};
 const prune=()=>{const ks=Object.keys(S.jr||{}).map(Number).sort((a,b)=>a-b);while(ks.length>400)delete S.jr[ks.shift()]};
 const word=(id,ok)=>{const r=get(today());r.q=(r.q||0)+1;if(ok){r.ok=(r.ok||0)+1;r.w=r.w||[];if(!r.w.includes(id)&&r.w.length<80)r.w.push(id)}prune()};
 const add=(k,v)=>{const r=get(today());r[k]=(r[k]||0)+(v||1);save()};
 const max=(k,v)=>{const r=get(today());if(!(r[k]>=v)){r[k]=v;save()}};
 const gram=g=>{const r=get(today());r.g=r.g||[];if(!r.g.includes(g.id))r.g.push(g.id);save()};
 let sel=today(),mon=null;
 const dt=d=>new Date(d*864e5),loc=()=>S.lang==='ko'?'ko-KR':'tr-TR';
 const fmt=(d,o)=>dt(d).toLocaleDateString(loc(),Object.assign({timeZone:'UTC'},o));
 const lvl=d=>{const r=(S.jr||{})[d],act=S.act.includes(d),gl=S.days.includes(d);if(gl)return 3;if(r&&(r.q||0)>=10)return 2;if(act||r)return 1;return 0};
 function cal(){const t=dt(mon),y=t.getUTCFullYear(),m=t.getUTCMonth(),first=Date.UTC(y,m,1)/864e5,len=new Date(Date.UTC(y,m+1,0)).getUTCDate(),
  off=(new Date(first*864e5).getUTCDay()+6)%7,td=today();
  const wd=[0,1,2,3,4,5,6].map(i=>fmt(4+i,{weekday:'narrow'}));// 1970-01-05 Pazartesi
  let h=wd.map(w=>`<b>${esc(w)}</b>`).join('')+'<i></i>'.repeat(off);
  for(let i=0;i<len;i++){const d=first+i,l=lvl(d);h+=`<button type="button" data-jd="${d}" class="jl${l}${d===sel?' on':''}${d===td?' td':''}"${d>td?' disabled':''}>${i+1}</button>`}
  return h}
 function day(){const r=(S.jr||{})[sel]||{},ko=S.lang==='ko',chips=[];
  if(r.q)chips.push(`⭕ ${r.ok||0}/${r.q} ${ko?'정답':'doğru'}`);
  if(r.yz)chips.push(`✍ ${ko?'쓰기':'Yazma'} ${r.yz}`);
  if(r.cat)chips.push(`🐱 ${r.cat} m`);
  (r.g||[]).forEach(id=>{const g=GRAM.find(x=>x.id===id);if(g)chips.push(`⭐ ${esc(g.ko)}`)});
  if(!chips.length&&S.act.includes(sel))chips.push(ko?'🌱 공부한 날':'🌱 Çalıştığın gün');
  const ws=(r.w||[]).map(id=>BYID.get(id)).filter(Boolean);
  return `<h3>${esc(fmt(sel,{day:'numeric',month:'long',weekday:'long'}))}</h3>
   ${chips.length?`<div class="jchips">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:r.m?'':`<p class="jnone">${ko?'이날은 기록이 없어요.':'Bu gün için kayıt yok.'}</p>`}
   ${ws.length?`<p class="jlab">${ko?'맞힌 단어':'Bildiğin kelimeler'} · ${ws.length}</p><div class="jws">${ws.slice(0,60).map(w=>`<button type="button" class="jw" data-jw="${esc(w.id)}" lang="ko">${esc(w.ko)}</button>`).join('')}${ws.length>60?`<span>+${ws.length-60}</span>`:''}</div>`:''}
   <div class="jmw"><textarea id="jMemo" rows="2" maxlength="100" placeholder="${ko?'오늘 무엇을 배웠나요? 헷갈린 것, 외운 문장…':'Bugün ne öğrendin? Zorlandığın şey, ezberlediğin cümle…'}">${esc(r.m||'')}</textarea><button type="button" id="jSave">${ko?'저장':'Kaydet'}</button></div><div class="jsv"><small id="jCnt">${(r.m||'').length}/100</small><span id="jOk"></span></div>`}
 function render(){const el=$('jrBody');if(!el)return;const ko=S.lang==='ko',sd=streakDays(),nd=new Set(S.act).size;
  el.innerHTML=`<div class="jtop"><span>🔥 ${sd}${ko?'일 연속':' gün üst üste'}</span><span>🌱 ${ko?'공부한 날':'Çalıştığın gün'} ${nd}</span></div>
   <div class="jmon"><button type="button" data-jm="-1" aria-label="‹">‹</button><b>${esc(fmt(mon,{month:'long',year:'numeric'}))}</b><button type="button" data-jm="1" aria-label="›"${mon+40>today()?' disabled':''}>›</button></div>
   <div class="jcal">${cal()}</div><p class="jleg"><i class="jl1"></i>${ko?'공부함':'Çalıştın'} <i class="jl2"></i>${ko?'10문제+':'10+ soru'} <i class="jl3"></i>${ko?'오늘 목표 달성':'Günlük hedef'}</p>
   <div class="jday">${day()}</div>`;
  const m=$('jMemo');if(m){const cnt=$('jCnt'),ok=$('jOk');m.oninput=()=>{cnt.textContent=m.value.length+'/100';ok.textContent=''};
   $('jSave').onclick=()=>{const r=get(sel),v=m.value.trim().slice(0,100);if(v)r.m=v;else delete r.m;save();render();const k=$('jOk');if(k)k.textContent=L2('Kaydedildi ✓','저장했어요 ✓')}}}
 function open(){const t=dt(today());mon=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),1)/864e5;sel=today();
  if(!$('mJr')){const d=document.createElement('div');d.className='modal';d.id='mJr';d.hidden=true;
   d.innerHTML=`<div class="box jr"><div class="sthead"><h2 id="jrH"></h2><button class="stclose" id="bJrX" type="button" aria-label="x">✕</button></div><div id="jrBody"></div></div>`;
   (document.querySelector('.modal')||document.body).parentNode.appendChild(d);
   d.addEventListener('click',e=>{if(e.target===d||e.target.closest('#bJrX')){save();d.hidden=true;return}
    const b=e.target.closest('[data-jd]');if(b){sel=+b.dataset.jd;render();return}
    const mm=e.target.closest('[data-jm]');if(mm){const t=dt(mon),k=+mm.dataset.jm;mon=Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+k,1)/864e5;render();return}
    const w=e.target.closest('[data-jw]');if(w){const x=BYID.get(w.dataset.jw);if(x)speak(sayText(x))}})}
  $('jrH').textContent=L2('Öğrenme günlüğü','학습 일기');render();$('mJr').hidden=false;try{ev('gunluk')}catch(e){}}
 return{word,add,max,gram,open}})();
function openReplay(){$('mReplay').hidden=false}$('bOnbH').onclick=()=>{$('mSet').hidden=true;ONB.lesson()};$('bOnbP').onclick=()=>{$('mSet').hidden=true;ONB.pick()};

let introDone=false;

// ---------- Deongi'nin hikâyesi (ilk açılışta otomatik, Ayarlar'dan tekrar izlenir) ----------
/* ── 덩이 이야기 (hikâye) · tanıtım rehberiyle aynı stil: sahne + konuşma balonu + TR/KO ── */
const SPROUT='<svg class="bsprout" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 30V16" stroke="#3f7a3a" stroke-width="3" stroke-linecap="round"/><path d="M16 17C10 17 5 13 4 7C10 6 15 10 16 17Z" fill="#5fae54"/><path d="M16 17C11 16 7 12 5.5 8C10 8 14 11 16 17Z" fill="#8cd06a"/><path d="M16 15C17 9 22 5 28 5C28 11 23 15 16 15Z" fill="#6fbe5c"/><path d="M16 15C18 10 22 7 26.5 6.5C25 11 21 14 16 15Z" fill="#a4e07c"/></svg>';
const STUI={tr:{skip:'Geç ›',tap:'dokun ›',start:'Başla!',n:'📖 Hikâye',a:'Aslı',m:'Berk',u:'Haydar Amca',kr:'Kore',ist:'İstanbul'},
 ko:{skip:'건너뛰기 ›',tap:'터치 ›',start:'시작!',n:'📖 이야기',a:'아슬르',m:'베르크',u:'Haydar Amca',kr:'한국',ist:'이스탄불'}};
const STB=[
 [0,'n',"Uzak doğuda, dağların ve çam ağaçlarının arasında <b>Kore</b> diye bir ülke vardı.","먼 동쪽, 산과 소나무 사이에 <b>한국</b>이라는 나라가 있었어요."],
 [0,'n',"Orada iyi kalpli, küçük bir tohum yaşıyordu: <b>Deongi</b>!","그곳에 마음씨 착한 작은 씨앗, <b>덩이</b>가 살고 있었어요!"],
 [0,'d',"<b>안녕하세요!</b> Ben Deongi. Güneşi, yağmuru ve Korece kelimeleri çok severim!","<b>안녕하세요!</b> 저는 덩이예요. 햇살이랑 비, 그리고 한국어 단어를 정말 좋아해요!",'hop'],
 [1,'n',"Ama bir gün… çok güçlü bir rüzgâr esmeye başladı!","그런데 어느 날… 아주 강한 바람이 불기 시작했어요!",'shake'],
 [1,'d',"Aaaa! Uçuyorum! Yardım edin!","으아아! 날아간다~! 살려 주세요!",'fly'],
 [2,'n',"Deongi dağları, çölleri ve denizleri aşıp çok uzaklara uçtu…","덩이는 산과 사막, 바다를 넘어 멀리멀리 날아갔어요…"],
 [3,'n',"…ve İstanbul'a düştü! <b>BUM!</b>","…그리고 이스탄불에 <b>쿵!</b> 떨어졌어요!",'land'],
 [3,'d',"아야야… Burası neresi? Ne kadar güzel bir şehir!","아야야… 여기가 어디지? 정말 아름다운 도시다!",'dizzy'],
 [4,'a',"Aaa, ne tatlı bir tohum! Merhaba küçük!","어머, 귀여운 씨앗이다! 안녕, 꼬마야!",'meet'],
 [4,'d',"<b>물… 물 주세요…</b>","<b>물… 물 주세요…</b>",'thirst'],
 [4,'m',"Ne dedi? Hiçbir şey anlamadım!","뭐라는 거지? 하나도 모르겠어!",'q'],
 [5,'n',"Deongi yalnızca Korece konuşabiliyordu.","덩이는 한국어만 할 줄 알았거든요."],
 [5,'a',"O zaman Korece öğrenelim! Bak, <b>물</b> “su” demekmiş!","그럼 우리가 한국어를 배우자! 봐, <b>물</b>은 튀르키예어로 “su”래!",'idea'],
 [11,'n',"Bir gün Kapalıçarşı'da bıyıklı bir amca, Deongi'ye küçük bir <b>hediye kutusu</b> uzattı.","어느 날 그랜드 바자르에서, 콧수염이 멋진 아저씨가 덩이에게 작은 <b>선물 상자</b>를 내밀었어요.",'kutu'],
 [11,'u',"İstanbul'a hoş geldin küçük! Bu da bizden sana: kocaman bir <b>bıyık</b>!","이스탄불에 온 걸 환영한다, 꼬마야! 우리가 주는 선물이야. 아주 멋진 <b>콧수염</b>!",'biyik'],
 [11,'d',"Vay, <b>콧수염</b>! Bıyığım oldu! <b>고마워요!</b> Artık ben de İstanbulluyum!","우와, <b>콧수염</b>이다! <b>고마워요!</b> 이제 저도 이스탄불 사람이에요!",'bhop'],
 [6,'n',"Deongi'nin özel bir gücü vardı: dostları Korece öğrendikçe o da büyüyordu!","덩이에겐 특별한 힘이 있었어요. 친구들이 한국어를 배울수록 덩이도 쑥쑥 자랐죠!",'grow'],
 [6,'d',"<b>고마워요!</b> Çok teşekkür ederim!","<b>고마워요!</b> 정말 고마워요!",'thanks'],
 [9,'n',"Deongi kısa sürede anladı: onu büyüten tek şey, <b>Korece çalışan İstanbulluların</b> emeğiydi!","덩이는 곧 알게 됐어요. <b>한국어를 공부하는 이스탄불 사람들</b>의 마음만이 덩이의 양분이 된다는 걸요!",'grow'],
 [10,'n',"Yağmur da yağsa, kar da yağsa, gece gündüz demeden onları aradı.","비가 와도 눈이 와도, 낮에도 밤에도 덩이는 그런 사람들을 찾아 이스탄불을 돌아다녔어요."],
 [10,'d',"Bu güzel manzara içimi huzurla dolduruyor. İyi kalpli dostlarım çalıştıkça ben de büyüyorum!","아름다운 풍경을 보면 마음이 편안해져요. 친절한 친구들이 공부해 줘서 저는 쑥쑥 자라요!",'hop'],
 [7,'n',"Dostlarının sevgisiyle, istedikleri şekle doğru büyüyecek ve sonunda <b>efsanevi bir ağaca</b> dönüşecekti!","친구들의 사랑으로 바라는 모습으로 자라서, 마침내 <b>전설의 나무</b>가 될 거예요!",'legend'],
 [8,'d',"Şimdi sıra sende! İsmimi lobide istediğin gibi değiştirebilirsin. Hadi birlikte Korece öğrenelim!","이제 당신 차례예요! 제 이름은 로비에서 마음대로 바꿀 수 있어요. 함께 한국어 공부해요!",'end']
];
const HED=STB.findIndex(x=>x[0]===11);// 콧수염은 이 장면에서 선물받음: 그 전에는 없음
let STR=null,stLang='tr';
function stDeo(L,pet,route,branch,cx,base,w,cls){const sk=S.stache;try{S.stache=true;const h=w*210/180,a=art(L,pet,route,branch);S.stache=sk;
 return `<g class="deo ${cls||''}"><g class="deoin">${a.replace('<svg ',`<svg x="${cx-w/2}" y="${base-h}" width="${w}" height="${h}" overflow="visible" `)}</g></g>`}catch(e){return ''}finally{S.stache=sk}}
const stP=(w,x,pose,flip,s)=>s?DSC.person(w,x,648,s,pose,flip):DSC.person(w,x<500?Math.max(x,385):Math.min(x,615),644,1.18,pose,flip);
const stPop=(x,y,txt,cls,col)=>`<g class="stpop ${cls}" transform="translate(${x} ${y})"><g class="stpopi"><path d="M-26 -22h52a10 10 0 0 1 10 10v16a10 10 0 0 1 -10 10h-18l-8 10 -8 -10h-18a10 10 0 0 1 -10 -10v-16a10 10 0 0 1 10 -10z" fill="#fff" stroke="${col||'#0b4da2'}" stroke-width="3"/><text y="5" text-anchor="middle" font-size="22" font-weight="900" font-family="Nunito,'Noto Sans KR',sans-serif" fill="${col||'#0b4da2'}">${txt}</text></g></g>`;
const stK=()=>innerWidth<560?-62:0,yildiz=(x,y,z,d)=>`<g transform="translate(${x} ${y}) scale(${z})"><path class="pirilti" style="animation-delay:${d}s" d="M0 -13C2 -4 4 -2 13 0C4 2 2 4 0 13C-2 4 -4 2 -13 0C-4 -2 -2 -4 0 -13Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.4"/></g>`;
// 이스탄불 곳곳에서 한국어를 공부하는 사람들
const stOku=(m,k)=>[[322,648,.86,{ust:'#1f9c90',etek:2,ort:'#f0d9b0',desen:'#d8303c',kitap:'#d8303c'}],[404,640,.76,{ust:'#4f7fb0',biyik:1,yaka:'#fffaf0',ayak:'#5a3a2c'}],[596,640,.76,{ust:'#f0a04a',etek:1,uzun:1,sac:'#7a4a2c',yaka:'#fffaf0',ayak:'#d8303c',kitap:'#2f8f5b'}],[678,648,.86,{ust:'#fdf8ee',cizgi:'#2f6fc0',gozluk:1}]].map(q=>DSC.halk(k?1000-q[0]:q[0],q[1],q[2],{...q[3],ters:q[0]>500})).join('');
// 머리 둘레를 도는 별 6개: 가로·세로 움직임을 따로 주어 별 모양은 찌그러지지 않음
const stYildiz=c=>`<g class="dizzy ${c}" transform="translate(500 561)">${[0,1,2,3,4,5].map(i=>{const d=`animation-delay:${(-i*.5).toFixed(2)}s`;return `<g class="yx" style="${d}"><g class="yy" style="animation-delay:${(-i*.5-.75).toFixed(2)}s"><g class="yg" style="${d}"><path d="M0 -10L3 -3.600L10 -3.100L4.700 1.600L6.300 8.500L0 4.800L-6.300 8.500L-4.700 1.600L-10 -3.100L-3 -3.600Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.600" stroke-linejoin="round"/></g></g></g>`}).join('')}</g>`;
const STSC=[
 ()=>({floor:'transparent',uzun:1,bg:DSC.koreaSVG(false,stDeo(1,'','','',500,668,225,'bob')),petals:1}),
 ()=>({floor:'transparent',uzun:1,bg:DSC.koreaSVG(true,`<g class="wind">${[[-60,250,1],[-120,360,1.15],[-40,470,.9],[-160,560,1.05],[-90,150,.8]].map((q,i)=>`<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]})"><path pathLength="100" d="M0 30C160 -6 330 44 520 14C640 -6 660 -66 604 -74C566 -78 560 -34 598 -34" style="animation-delay:${(i*.42).toFixed(2)}s"/></g>`).join('')}</g>`+stDeo(1,'','','',500,668,225,'blow')),petals:2}),
 ()=>({floor:'transparent',uzun:1,cam:1,bg:`<div class="ucus"><canvas></canvas><div class="ucy"><span>${STUI[stLang].kr}</span><em><i></i></em><span>${STUI[stLang].ist}</span><b></b></div><div class="ucb"></div><div class="ucd">${(()=>{try{return art(1,'','','')}catch(e){return ''}})()}</div></div>`}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('ist','day',stYildiz('arka')+stDeo(1,'','','',500,656,225,'fall')+`<g class="toz2">${[[-62,0,15],[-40,-7,11],[44,-8,12],[66,0,16],[-88,4,9],[92,4,9]].map((q,i)=>`<circle cx="${500+q[0]}" cy="${648+q[1]}" r="${q[2]}" style="--x:${q[0]*.7}px;animation-delay:${(1.02+i*.03).toFixed(2)}s"/>`).join('')}</g><g transform="translate(500 505)"><g class="bum"><path d="M0 -66L13 -36L42 -56L37 -23L74 -26L48 -2L80 17L44 20L52 52L22 34L4 66L-12 35L-44 54L-37 21L-76 20L-46 0L-74 -25L-37 -22L-44 -56L-14 -36Z" fill="#ffd54a" stroke="#1b1736" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -46L10 -25L30 -39L26 -15L52 -18L34 -1L56 11L31 14L36 36L15 24L3 46L-9 24L-31 37L-26 14L-52 13L-32 0L-51 -17L-26 -15L-31 -39L-10 -25Z" fill="#fff6cf"/><text y="11" text-anchor="middle" font-size="31" font-weight="900" font-family="Nunito,'Noto Sans KR',sans-serif" fill="#d8303c" stroke="#1b1736" stroke-width="1.2">${stLang==='ko'?'쿵!':'BUM!'}</text></g></g>${stYildiz('on')}`)}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('bal','day',stP('a',372,'wave',0,1.18)+stP('m',628,'stand',1,1.18)+stDeo(1,'','','',500,656,215,'sad')+stPop(500,502,'💧 물…','thirst','#1f6fb4')+stPop(628,412,'?  ?','qm','#c0392b'))}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('emi','day',stP('a',372,'book',0,1.18)+stP('m',628,'book',1,1.18)+stDeo(1,'','','',500,656,215,'bob')+`<g class="hfloat">${['가','나','다','ㄱ','ㅏ','물','ㅎ','라'].map((c,i)=>`<text x="${322+i*51}" y="${420-(i%3)*38}" style="animation-delay:${(i*.45).toFixed(2)}s">${c}</text>`).join('')}</g><g transform="translate(372 398)"><g class="bulb"><circle r="34" fill="#ffe066" opacity=".35"/><path d="M-17 -4A17 17 0 1 1 17 -4C17 6 9 9 8 17H-8C-9 9 -17 6 -17 -4Z" fill="#ffe066" stroke="#1b1736" stroke-width="2.4" stroke-linejoin="round"/><path d="M-6 -2L0 5L6 -2M0 5V16" stroke="#e8862a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-8 17H8V24Q0 30 -8 24Z" fill="#9aa8c4" stroke="#1b1736" stroke-width="2.2" stroke-linejoin="round"/><path d="M-27 -20l-8 -7M27 -20l8 -7M0 -32v-10M-32 -2h-10M32 -2h10" stroke="#f2b134" stroke-width="4" stroke-linecap="round"/></g></g>`,stK())}),
 ()=>({floor:DSC.istFloor('sunset'),bg:MANZARA.sahne('emi','sunset',stP('m',634,'cheer',1,1.1)+`<g class="grow3">${stDeo(1,'','','',500,656,205,'g1')}${stDeo(3,'tree','','',500,656,190,'g2')}${stDeo(7,'tree','','',500,656,225,'g3')}</g>`+stP('a',322,'can',0,1.1)+`<g class="akis">${[[470,502,478],[474,505,487],[478,508,497],[483,511,507],[487,514,518]].map((q,i)=>`<path d="M${q[0]} ${q[1]}Q${q[2]-3} ${q[1]+6} ${q[2]} ${570+[14,3,0,3,14][i]}" style="animation-delay:-${(i*.13).toFixed(2)}s"/>`).join('')}</g><g class="sicra">${[[474,584],[488,573],[506,572],[518,584]].map((q,i)=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="6" ry="2.600" style="animation-delay:-${(i*.23).toFixed(2)}s"/>`).join('')}</g><g class="wdrop">${['물','사랑','친구','하늘','안녕'].map((w,i)=>`<text x="${412+i*44}" y="330" style="animation-delay:${(i*.62).toFixed(2)}s">${w}</text>`).join('')}</g>`+[[430,430,1,0],[570,450,.8,.5],[540,380,1.1,1],[456,500,.7,1.4]].map(q=>yildiz(...q)).join(''),stK())}),
 ()=>({floor:DSC.istFloor('dusk'),bg:MANZARA.sahne('ist','dusk',`<defs><radialGradient id="lgisik"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".55" stop-color="#ffcf6a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs><g transform="translate(500 500)"><g class="rays">${Array.from({length:14},(_,i)=>`<path d="M0 0L${(Math.cos(i/14*6.283)*620).toFixed(0)} ${(Math.sin(i/14*6.283)*620).toFixed(0)}L${(Math.cos((i+.42)/14*6.283)*620).toFixed(0)} ${(Math.sin((i+.42)/14*6.283)*620).toFixed(0)}Z"/>`).join('')}</g></g><circle class="hale" cx="500" cy="505" r="290" fill="url(#lgisik)"/>`+`<g class="leg1">${stDeo(12,'tree','oak','',500,656,265,'')}</g><g class="leg2">${stDeo(20,'tree','oak','elderoak',500,660,345,'')}</g>`+stP('a',322,'cheer',0,.86)+stP('m',678,'cheer',1,.86)+[[372,392,1.2,0],[628,372,1.1,.4],[430,300,1,.9],[572,286,1.3,1.3],[500,226,1.1,.6],[352,470,.9,1.7],[654,462,1,1.1]].map(q=>yildiz(...q)).join(''))}),
 ()=>({floor:DSC.istFloor('sunset'),bg:MANZARA.sahne('kiz','sunset',stP('a',372,'wave',0,1.18)+stP('m',628,'wave',1,1.18)+stDeo(1,'','','',500,656,215,'hello'),stK()+12)}),
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('gal','day','<rect x="-200" y="-1300" width="1400" height="1920" fill="#4a5684" opacity=".34"/>'+[[330,150,1.7],[560,96,2],[760,190,1.6],[470,226,1.3]].map(q=>MANZARA.Y.bulut(q[0],q[1],q[2],'firtina','')).join('')+stOku('day',0)+stDeo(1,'','','',500,656,205,'hello')+`<g class="wdrop">${['비','물','사랑','친구','우산'].map((w,i)=>`<text x="${412+i*44}" y="352" style="animation-delay:${(i*.62).toFixed(2)}s">${w}</text>`).join('')}</g>`+MANZARA.yagis('yagmur',60),stK())}),
 ()=>({floor:DSC.istFloor('dusk'),bg:MANZARA.sahne('kiz','dusk',stOku('dusk',1)+stDeo(2,'','','',500,656,215,'hello')+[[430,470,1,0],[566,452,.8,.6],[500,400,1.1,1.1]].map(q=>yildiz(...q)).join('')+MANZARA.yagis('kar',70),stK()+12)}),
 // 그랜드 바자르: 콧수염 선물
 ()=>({floor:DSC.istFloor('day'),bg:MANZARA.sahne('car','day',DSC.amca(604,652,1.18)+stDeo(1,'','','',438,656,235,'hed')+`<g transform="translate(531 556)"><g class="hkutu"><circle class="hisik" r="54" fill="#ffe9a8"/><path d="M-23 -10H23V24H-23Z" fill="#1f63b8" stroke="#1b1736" stroke-width="2.600" stroke-linejoin="round"/><path d="M-5 -10H5V24H-5Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.800"/><g class="hkapak"><path d="M-27 -20H27V-8H-27Z" fill="#2f7ad6" stroke="#1b1736" stroke-width="2.600" stroke-linejoin="round"/><path d="M-5 -20H5V-8H-5Z" fill="#ffd54a" stroke="#1b1736" stroke-width="1.800"/><path d="M0 -20C-20 -42 -26 -20 0 -20C20 -42 26 -20 0 -20Z" fill="#ffd54a" stroke="#1b1736" stroke-width="2.400" stroke-linejoin="round"/></g></g></g>`+`<g class="hpar">${[[396,500,1,0],[480,478,.9,.5],[420,452,1.2,.9],[506,452,.8,1.3],[366,556,.8,.3]].map(q=>yildiz(...q)).join('')}</g>`)})
];
function stPetals(n){const box=$('stFx');box.innerHTML='';if(!n)return;for(let k=0;k<18;k++){const i=document.createElement('i');i.style.left=(Math.random()*100)+'%';i.style.animationDelay=(-Math.random()*6)+'s';i.style.animationDuration=(n===2?1.6+Math.random():5+Math.random()*4)+'s';box.appendChild(i)}box.className='stfx'+(n===2?' gust':'')}
function stApplyLang(){const U=STUI[stLang];$('stLang').innerHTML=['tr','ko'].map(k=>`<button type="button" data-sl="${k}" class="${k===stLang?'on':''}">${k==='ko'?'한':'TR'}</button>`).join('');$('stSkip').textContent=U.skip;$('stNx').textContent=U.tap;$('stGoB').innerHTML=esc(U.start)+SPROUT;$('stDots').innerHTML=STB.map(()=>'<i></i>').join('')}
// 한국에서 이스탄불까지 날아가는 장면 (ucus.js)
function stMapCam(){const k=$('stBg').querySelector('.ucus');if(k&&window.UCUS)UCUS.basla(k,stLang,()=>STR&&STR.sc===2)}
function stScene(n){const sc=STSC[n](),bg=$('stBg');if(STR.raf)cancelAnimationFrame(STR.raf);STR.sc=n;if(bg.firstElementChild){const o=bg.cloneNode(true);o.id='';o.className='stbgw stcik';bg.after(o);setTimeout(()=>o.remove(),700)}bg.classList.toggle('harita',!!sc.cam);bg.classList.toggle('uzun',!!sc.uzun);bg.innerHTML=sc.bg+(sc.over||'');DSC.istFit(bg);bg.style.background=sc.stage||'';$('stFloor').style.background=sc.floor;stPetals(sc.petals||0);bg.classList.remove('in');void bg.offsetWidth;bg.classList.add('in');if(sc.cam)stMapCam();if(n<2&&window.UCUS)setTimeout(()=>{try{UCUS.hazirla()}catch(e){}},700)}
let stTy=null,stFull='';
function stType(h){clearInterval(stTy);const b=$('stBub'),t=$('stTxt');b.classList.remove('done');stFull=h;const parts=h.split(/(<[^>]+>)/).filter(Boolean);let out='',pi=0,ci=0;
 stTy=setInterval(()=>{while(pi<parts.length&&parts[pi].startsWith('<')){out+=parts[pi];pi++}
  if(pi>=parts.length){clearInterval(stTy);stTy=null;t.innerHTML=stFull;b.classList.add('done');return}
  out+=parts[pi][ci++];if(ci>=parts[pi].length){pi++;ci=0}t.innerHTML=out+'<span class="gcur">▍</span>'},30)}
function stShow(i,force){STR.i=i;const [sc,who,tr,ko,fx]=STB[i],U=STUI[stLang];
 if(force||STR.sc!==sc)stScene(sc);
 const st=$('story');st.className='dstory in fx-'+(fx||'none')+' who-'+who+(i<HED?' bsiz':'');
 $('stName').textContent=who==='d'?'덩이':U[who];const b=$('stBub');b.dataset.who=who;
 stType(stLang==='ko'?ko:tr);[...$('stDots').children].forEach((d,k)=>d.classList.toggle('on',k===i));
 $('stGo').hidden=i!==STB.length-1;
 if(fx==='hop'||fx==='thanks'){try{BGM.sfx('ok')}catch(e){}}}
function openStory(done){stLang=S.lang==='ko'?'ko':'tr';STR={i:0,done,sc:-1};stApplyLang();$('story').hidden=false;requestAnimationFrame(()=>$('story').classList.add('in'));stShow(0)}
function stNext(){if(!STR)return;if(stTy){clearInterval(stTy);stTy=null;$('stTxt').innerHTML=stFull;$('stBub').classList.add('done');return}if(STR.i<STB.length-1)stShow(STR.i+1)}
function stEnd(){if(!STR)return;clearInterval(stTy);stTy=null;const d=STR.done;STR=null;$('story').hidden=true;$('stBg').innerHTML='';$('stFx').innerHTML='';S.storySeen=true;save();try{renderHome()}catch(e){}if(d)d()}
$('story').addEventListener('click',e=>{if(e.target.closest('#stSkip')){stEnd();return}const l=e.target.closest('[data-sl]');if(l){stLang=l.dataset.sl;stApplyLang();stShow(STR.i,true);return}if(e.target.closest('#stGoB')){stEnd();return}stNext()});
document.addEventListener('keydown',e=>{if(!STR||$('story').hidden)return;if(e.key==='Escape')stEnd();else if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();stNext()}});
$('bStory').onclick=()=>{$('mSet').hidden=true;openStory(null)};
// ---------- Yolum (seviye + hedef → bitmeyen yol) · Bugün 5 dakika · Deongi ile Hangıl dersi / 나의 길 · 오늘의 5분 · 덩이와 한글 ----------
const ONB=(()=>{
 const GOALS3=[['dizi','드라마','Dizi','드라마'],['kpop','케이팝','K-pop','K-pop'],['seyahat','여행','Seyahat','여행']];
 const LVS=[['yeni','ㄱㄴㄷ','Hiç bilmiyorum','아무것도 몰라요','Hangıl harflerinden başlayalım','한글 글자부터 시작해요'],['oku','가나다','Hangıl\'ı okuyabilirim','한글은 읽을 수 있어요','Kelime ve temel dil bilgisi','단어와 기초 문법'],['topik','토픽','TOPIK\'e hazırlanıyorum','TOPIK을 준비해요','Sınav kelimeleri ve dil bilgisi','시험 단어와 문법']];
 // hedefe göre öne alınacak A1–A2 bölümleri (bölüm adının başı)
 const PRIO={dizi:['감정','성격','가족','사람','몸','시간','장소','음식','높임말'],kpop:['감정','문화','취미','옷','성격','몸','색깔','사람'],seyahat:['숫자','교통','음식','쇼핑','여행','장소','날씨','시간']};
 // ---- Hangıl dersi verisi ----
 const WB=[
  {k:'피자',r:'pi·ca',m:'pizza',b:[{j:[['ㅍ','p'],['ㅣ','i']],s:'피',r:'pi'},{j:[['ㅈ','c'],['ㅏ','a']],s:'자',r:'ca'}],
   a:['Kore harfleri <b>bloklar gibi</b> birleşir. Aşağıdaki harflere <b>dokun</b>!','한글은 <b>블록처럼</b> 합쳐져요. 아래 글자를 <b>눌러</b> 봐요!'],
   z:['<b>피자 = pi·ca</b> → pizza! İlk Korece kelimeni okudun!','<b>피자 = pi·ca</b> → 피자! 첫 단어를 읽었어요!'],an:'a-jump'},
  {k:'택시',r:'tek·si',m:'taksi',b:[{j:[['ㅌ','t'],['ㅐ','e'],['ㄱ','k',1]],s:'택',r:'tek'},{j:[['ㅅ','s'],['ㅣ','i']],s:'시',r:'si'}],
   a:['Bazen üçüncü harf <b>alta</b> gelir ve en son okunur. Bak bakalım hangisi?','가끔 세 번째 글자는 <b>아래</b>에 붙고 맨 끝에 읽어요. 어떤 글자일까요?'],
   z:['<b>택시 = tek·si</b> → taksi! Alttaki harf kuralını da öğrendin.','<b>택시 = tek·si</b> → 택시! 받침 규칙도 배웠어요.'],an:'a-bounce'},
  {k:'크림',r:'kı·rim',m:'krem',b:[{j:[['ㅋ','k'],['ㅡ','ı']],s:'크',r:'kı'},{j:[['ㄹ','r'],['ㅣ','i'],['ㅁ','m',1]],s:'림',r:'rim'}],
   a:['Şimdi en sevdiğim harf: <b>ㅡ</b>. Bu tam bizim <b>ı</b>!','이제 제가 제일 좋아하는 글자: <b>ㅡ</b>. 튀르키예어 <b>ı</b>와 똑같아요!'],
   z:['<b>크림 = kı·rim</b> → krem! Çoğu yabancı ㅡ sesini zor çıkarır. Sen zaten biliyorsun!','<b>크림 = kı·rim</b> → 크림! 외국인 대부분이 ㅡ를 어려워하는데, 이미 알고 있어요!'],an:'a-spin'}];
 // 글자 하나에 그림 한 조각: 피자 네 쪽, 택시 부품 다섯, 크림 통 다섯. 흐린 그림(gh) 위에 조각(p)이 채워짐
 const PP=(a,base)=>`<svg viewBox="0 0 160 120">${base}<g class="gh">${a.join('')}</g>${a.map(x=>x.replace('<g>','<g class="p">')).join('')}<g class="kv">${[[18,24],[142,20],[10,74],[151,70],[46,8],[116,8]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${i%2?.8:1.1})" d="M0-8Q1-1 8 0Q1 1 0 8Q-1 1-8 0Q-1-1 0-8Z" fill="${i%2?'#ffd45e':'#f2a33a'}"/>`).join('')}</g></svg>`;
 const PIC=[
  PP([0,90,180,270].map((a,i)=>`<g transform="rotate(${a} 80 59)"><g><path d="M82 57V14A43 43 0 0 1 125 57Z" fill="#ffd064"/><path d="M82 12.500A44.500 44.500 0 0 1 126.500 57" fill="none" stroke="#d58f45" stroke-width="8" stroke-linecap="round"/><circle cx="${i%2?96:101}" cy="${i%2?32:40}" r="6.500" fill="#d8452f"/><circle cx="${i%2?109:91}" cy="${i%2?47:27}" r="${i%2?6:4.500}" fill="#d8452f"/><path d="${i%2?'M88 48q5-7 11-4q-3 7-11 4Z':'M104 51q6-6 11-2q-4 6-11 2Z'}" fill="#4f9a4a"/></g></g>`),
   '<ellipse cx="80" cy="112" rx="50" ry="5" fill="#1d2a44" opacity=".16"/><circle cx="80" cy="60" r="55" fill="#b98550"/><circle cx="80" cy="58" r="54" fill="#dcb27c"/><circle cx="80" cy="58" r="47" fill="none" stroke="#c99a63" stroke-width="1.500"/>'),
  PP(['<g><path d="M12 84V69Q12 59 23 57L46 54H116L138 59Q148 61 148 71V84Q148 90 142 90H18Q12 90 12 84Z" fill="#fbc520"/><path d="M12 80H148V84Q148 90 142 90H18Q12 90 12 84Z" fill="#dd9f10"/><path d="M80 57V80" stroke="#dd9f10" stroke-width="1.600"/><path d="M68 64H75M101 64H108" stroke="#b9840a" stroke-width="2.600" stroke-linecap="round"/><path d="M148 66H142Q138 66 138 70T142 74H148Z" fill="#fff6cf"/><path d="M12 66H16Q19 66 19 69.500T16 73H12Z" fill="#d8452f"/></g>',
   '<g><path d="M38 57L53 33Q56 28 62 28H101Q107 28 110 32L128 57Z" fill="#fbc520"/><path d="M48 55L59 37Q60.500 34.500 64 34.500H77V55ZM83 55V34.500H99Q102.500 34.500 104.500 37L117 55Z" fill="#bfe2f6"/><path d="M52 55L62 38L67 38L57 55ZM88 55L95 36H100L93 55Z" fill="#fff" opacity=".55"/></g>',
   '<g><rect x="60" y="13" width="42" height="15" rx="4" fill="#23304d"/><text x="81" y="24.300" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="11" fill="#ffd45e">TAKSİ</text></g>',
   ...[42,118].map(x=>`<g><circle cx="${x}" cy="90" r="14" fill="#2c3447"/><g class="tk"><circle cx="${x}" cy="90" r="7.500" fill="#d6dde9"/><path d="M${x-6} 90H${x+6}M${x} 84V96" stroke="#8d99ae" stroke-width="2"/></g></g>`)],
   '<ellipse cx="80" cy="105" rx="70" ry="5" fill="#1d2a44" opacity=".18"/>'),
  PP(['<g><path d="M36 66H124V98Q124 108 114 108H46Q36 108 36 98Z" fill="#8cc4ec"/><path d="M36 66H46V98Q46 105 50 108H46Q36 108 36 98Z" fill="#6aabd9"/><rect x="33" y="60" width="94" height="9" rx="4.500" fill="#b5daf3"/></g>',
   '<g><rect x="50" y="75" width="60" height="25" rx="8" fill="#fff"/><text x="80" y="93" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#0b4da2">KREM</text></g>',
   '<g><path d="M38 62Q32 46 52 45H108Q128 46 122 62Z" fill="#fff6e4" stroke="#dcc697" stroke-width="1.600" stroke-linejoin="round"/><path d="M38 62Q36 55 42 50Q52 60 80 59T118 50Q124 55 122 62Z" fill="#ecd9b6"/></g>',
   '<g><path d="M52 48Q46 33 62 32H98Q114 33 108 48Q96 54 80 54T52 48Z" fill="#fffaf0" stroke="#dcc697" stroke-width="1.600" stroke-linejoin="round"/><path d="M52 48Q50 42 54 38Q62 46 80 45.500T106 38Q110 43 108 48Q96 54 80 54T52 48Z" fill="#efdfc0"/></g>',
   '<g><path d="M64 35Q58 24 72 22Q82 20 80 7Q98 14 97 26Q97 31 96 35Q88 39 80 39T64 35Z" fill="#fffdf7" stroke="#dcc697" stroke-width="1.600" stroke-linejoin="round"/><path d="M64 35Q62 31 64 28Q74 33 84 28Q94 22 90 12Q98 17 97 26Q97 31 96 35Q88 39 80 39T64 35Z" fill="#f1e3c7"/></g>'],
   '<ellipse cx="80" cy="110" rx="52" ry="5" fill="#1d2a44" opacity=".16"/>')];
 const AB=[['ㅍ','p','프'],['ㅣ','i','이'],['ㅈ','c','즈'],['ㅏ','a','아'],['ㅌ','t','트'],['ㅐ','e','애'],['ㄱ','k','그'],['ㅅ','s','스'],['ㅋ','k','크'],['ㅡ','ı','으'],['ㄹ','r','르'],['ㅁ','m','므']];
 const CH=[{k:'스키',r:'sı·ki',a:'ski (kayak)',o:['ski (kayak)','sigara','sakız']},{k:'스타',r:'sı·ta',a:'star (yıldız, ünlü)',o:['star (yıldız, ünlü)','saat','sıra']},{k:'크리스마스',r:'kı·ri·sı·ma·sı',a:'Christmas (Noel)',o:['Christmas (Noel)','kristal','kırmızı']}];
 // Hangıl okuyabiliyor mu? (kısa kontrol)
 const CK=[{k:'친구',a:'arkadaş',o:['arkadaş','okul','su']},{k:'학교',a:'okul',o:['okul','ekmek','anne']},{k:'사랑해요',a:'Seni seviyorum',o:['Seni seviyorum','Merhaba','Teşekkürler']}];
 const P={dizi:['괜찮아요?','İyi misin?','Dizilerde neredeyse her bölümde duyduğun söz!','드라마에서 거의 매회 듣는 말이에요!'],kpop:['사랑','Aşk','K-pop şarkılarında en çok geçen kelime!','K-pop 노래에 가장 많이 나오는 단어예요!'],seyahat:['화장실이 어디예요?','Tuvalet nerede?','Kore\'de ilk gün mutlaka lazım olacak cümle!','한국에 가면 첫날 꼭 필요한 문장이에요!']};
 let st=null,ty=null,tl=[];const ev=p=>{try{gcEv('tr/'+p)}catch(e){}};
 const css=`#onb{position:fixed;inset:0;z-index:61;background:#fff;display:flex;flex-direction:column;font-family:Nunito,"Noto Sans KR",system-ui,sans-serif;color:var(--ink);overflow:hidden}#onb[hidden]{display:none}
#onb .onbsc{position:relative;flex:none;height:min(36vh,290px);overflow:hidden;background:#f8dfc0}#onb .onbscn{position:absolute;inset:0}#onb .onbscn svg{width:100%;height:100%;display:block}
#onb .onbtop{position:absolute;top:calc(10px + env(safe-area-inset-top));left:12px;right:12px;display:flex;align-items:center;gap:8px;z-index:5}#onb .onbdots{display:flex;gap:5px;flex:1}#onb .onbdots i{flex:1;height:6px;border-radius:9px;background:rgba(31,79,143,.2)}#onb .onbdots i.on{background:var(--green)}#onb .onbskip{width:auto;min-height:0;padding:5px 11px;font:800 13px Nunito,sans-serif;color:var(--green);background:#fffaf0cc;border:0;border-radius:99px}
#onb .onbmw{position:absolute;left:2px;bottom:10px;width:min(36vw,150px);height:min(42vw,175px);z-index:3}#onb .onbmw .gm{width:100%;height:100%}#onb .onbmw .gm svg{transform:scale(1.35);transform-origin:50% 100%}
#onb .onbbub{position:absolute;left:min(36vw,150px);right:12px;bottom:18px;z-index:4;background:#fffaf0;border:2.5px solid var(--green);border-radius:18px;padding:12px 13px 13px;font-size:15px;line-height:1.45;font-weight:700;color:#2b2a35;box-shadow:0 5px 0 rgba(31,79,143,.16);min-height:66px}#onb .onbbub b{color:var(--green)}#onb .onbbub:before{content:"";position:absolute;left:-11px;bottom:22px;width:18px;height:18px;background:#fffaf0;border-left:2.5px solid var(--green);border-bottom:2.5px solid var(--green);transform:rotate(45deg)}#onb .onbbub .onbnm{position:absolute;top:-11px;left:12px;background:var(--green);color:#fff;font:800 11px Nunito,"Noto Sans KR",sans-serif;padding:2px 9px;border-radius:99px}
#onb .onbpn{flex:1;min-height:0;background:#fff;border-radius:24px 24px 0 0;margin-top:-16px;position:relative;z-index:6;box-shadow:0 -4px 14px rgba(30,45,72,.08);display:flex;flex-direction:column;padding:16px 16px calc(14px + env(safe-area-inset-bottom));overflow-y:auto}
#onb .onbct{flex:1;display:flex;flex-direction:column;justify-content:center;gap:11px;max-width:460px;width:100%;margin:0 auto}
#onb h2{margin:0;font-size:20px;line-height:1.25;text-align:center}#onb .onbsub{margin:0;text-align:center;color:var(--muted);font-size:14px;line-height:1.4}
#onb .onbrow{display:flex;align-items:center;gap:12px;width:100%;min-height:72px;border:2px solid var(--line);background:#f1f6fc;border-radius:18px;padding:10px 14px;font:inherit;text-align:left;cursor:pointer;color:var(--ink);animation:onbin .4s both}#onb .onbrow .onbbd{flex:none;min-width:64px;text-align:center;font:900 17px "Noto Sans KR",sans-serif;color:var(--green)}#onb .onbrow b{display:block;font:900 17px Nunito,sans-serif}#onb .onbrow small{color:var(--muted);font-size:13px;font-weight:700}
#onb .onbpic{height:min(17vh,128px);text-align:center}#onb .onbpic svg{height:100%;width:auto;overflow:visible}#onb .onbpic .gh{opacity:.17}#onb .onbpic .p{opacity:0;transform:translate(14px,-16px) scale(.4);transform-box:fill-box;transform-origin:center;transition:transform .32s cubic-bezier(.3,1.6,.5,1),opacity .12s}#onb .onbpic .p.in{opacity:1;transform:none}#onb .onbpic .kv path{opacity:0}#onb .onbpic.ok .kv path{animation:onbkv .9s .1s both}#onb .onbpic.ok .kv path:nth-child(even){animation-delay:.28s}#onb .onbpic .tk{transform-box:fill-box;transform-origin:center}
#onb .onbpic.ok.r0 svg{animation:onbpz .7s cubic-bezier(.3,1.4,.5,1)}#onb .onbpic.ok.r1 svg{animation:onbtk 1.1s cubic-bezier(.4,0,.3,1)}#onb .onbpic.ok.r1 .tk{animation:onbdn 1.1s cubic-bezier(.4,0,.3,1)}#onb .onbpic.ok.r2 svg{transform-origin:50% 92%;animation:onbkr .8s ease-in-out}
#onb .onbbuild{--q:min(116px,16.5vh);display:flex;justify-content:center;gap:14px}#onb .onbblk{display:flex;flex-direction:column;align-items:center;gap:2px}
#onb .onbsq{position:relative;width:var(--q);height:var(--q);border-radius:22px;border:2px solid var(--line);background:#f1f6fc;transition:border-color .2s}#onb .onbblk.mg .onbsq{border-color:var(--green);animation:onbmg .38s cubic-bezier(.3,1.5,.5,1)}
#onb .onbsl{position:absolute;left:9%;top:12%;width:42%;height:74%;border:2px dashed #b4c4da;border-radius:12px;display:flex;align-items:center;justify-content:center}#onb .onbsl.v{left:57%;width:33%}#onb .onbsl.in{border-color:transparent}#onb .onbsl b{font:700 calc(var(--q)*.4)/1 "Noto Sans KR",sans-serif;visibility:hidden}#onb .onbsl.in b{visibility:visible}
#onb .alt3 .onbsl{top:8%;height:46%}#onb .alt3 .onbsl b{font-size:calc(var(--q)*.33)}#onb .alt3 .onbsl.f{left:22%;top:59%;width:56%;height:33%}#onb .yat .onbsl{left:22%;top:8%;width:56%;height:50%}#onb .yat .onbsl.v{left:9%;top:64%;width:82%;height:26%}
#onb .onbsy{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 calc(var(--q)*.68)/1 "Noto Sans KR",sans-serif;opacity:0}#onb .onbblk.mg .onbsy{opacity:1}#onb .onbblk.mg .onbsl{opacity:0}#onb .onbr{font:900 20px/1.3 Nunito,sans-serif;color:var(--orange);opacity:0}#onb .onbblk.mg .onbr{opacity:1}
#onb .onbeq{text-align:center;font:900 24px/1.3 Nunito,sans-serif;color:var(--ok);opacity:0;transform:scale(.7);transition:.3s cubic-bezier(.3,1.6,.5,1)}#onb .onbeq.in{opacity:1;transform:none}
#onb .onbtray{display:flex;justify-content:center;gap:8px;flex:1}#onb .onbh{flex:0 1 62px;min-width:0;min-height:74px;padding:0;border:2px solid var(--line);border-bottom-width:5px;border-radius:16px;background:#fff;color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#onb .onbh b{font:700 31px/1 "Noto Sans KR",sans-serif}#onb .onbh span{font:900 16px/1 Nunito,sans-serif;color:var(--orange)}#onb .onbh.hot{border-color:var(--orange)}#onb .onbh.gt{visibility:hidden}#onb .onbh.ip{animation:onbip 1.1s 1s infinite}#onb .onbbtns.bit{animation:onbin .25s both}#onb .onbbtns.bit{min-height:74px;align-items:center}
@keyframes onbip{0%,55%,100%{transform:none}20%{transform:translateY(-9px) scale(1.06)}38%{transform:translateY(0)}}@keyframes onbmg{0%{transform:scale(.86)}60%{transform:scale(1.07)}}@keyframes onbkv{0%{opacity:0}35%{opacity:1}100%{opacity:0}}@keyframes onbpz{40%{transform:scale(1.13) rotate(-9deg)}70%{transform:scale(1.05) rotate(5deg)}}@keyframes onbtk{0%{transform:none}30%{transform:translateX(-16px)}70%{transform:translateX(20px)}}@keyframes onbdn{to{transform:rotate(360deg)}}@keyframes onbkr{25%{transform:scale(1.1,.88)}55%{transform:scale(.94,1.1)}80%{transform:scale(1.03,.97)}}
@media (prefers-reduced-motion:reduce){#onb .onbpic *,#onb .onbpic svg,#onb .onbsq,#onb .onbh,#onb .onbeq{animation:none!important;transition:none!important}}
#onb .onbab{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#onb .onbab button{border:2px solid var(--line);background:#f1f6fc;border-radius:14px;min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;font-family:inherit;animation:onbin .4s both}#onb .onbab b{font:700 28px/1.1 "Noto Sans KR",sans-serif;color:var(--ink)}#onb .onbab span{font:900 16px Nunito,sans-serif;color:var(--orange)}#onb .onbab .hot{border-color:var(--orange);background:#fff3ea}#onb .onbab .said{border-color:var(--green)}
#onb .onbword{font:800 60px/1.1 "Noto Sans KR",sans-serif;text-align:center;letter-spacing:3px}#onb .onbword.sm{font-size:46px}
#onb .onbopts{display:grid;gap:8px}#onb .onbopts[hidden]{display:none}#onb .onbwr{background:#f1f6fc;border:2px solid var(--line);border-radius:18px;overflow:hidden;touch-action:none}#onb .onbwr canvas{display:block;width:100%;height:auto;touch-action:none}#onb .onbko .onbopt{font:800 26px "Noto Sans KR",sans-serif;min-height:58px}#onb .onbtap{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}#onb .onbtb{width:64px;min-height:88px;border:2px solid var(--line);background:#f1f6fc;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;font-family:inherit}#onb .onbtb b{font:800 36px/1 "Noto Sans KR",sans-serif;color:var(--ink)}#onb .onbtb span{font:900 16px Nunito,sans-serif;color:var(--orange);visibility:hidden}#onb .onbtb.on span{visibility:visible}#onb .onbtb.on{border-color:var(--green);background:#eef4fb}#onb .onbtb.glow{border-color:var(--orange);background:#fff3ea}#onb .onbtap .onbtb:only-child{width:80px}#onb .onbopt{min-height:52px;border:2px solid var(--line);background:#f1f6fc;border-radius:16px;font:800 17px Nunito,sans-serif;color:var(--ink);cursor:pointer}#onb .onbopt.ok{border-color:var(--ok);background:#e5efdc;color:var(--ok)}#onb .onbopt.no{border-color:var(--red);background:#f8e4e0;color:var(--red)}#onb .onbhint{text-align:center;font:900 18px Nunito,sans-serif;color:var(--orange);min-height:24px}
#onb .onbbay{width:132px;aspect-ratio:3/2;margin:0 auto;border-radius:8px;overflow:hidden;position:relative;background:#e6eef8;box-shadow:0 0 0 2px var(--line)}#onb .onbbay svg{display:block;width:100%;height:100%;opacity:0;transform:scale(1.15);transition:opacity .35s,transform .5s cubic-bezier(.3,1.5,.5,1)}#onb .onbbay i{position:absolute;inset:0;display:grid;place-items:center;font:900 46px Nunito,sans-serif;color:var(--green);transition:opacity .25s}#onb .onbbay.ac svg{opacity:1;transform:none}#onb .onbbay.ac i{opacity:0}#onb .onbtap{transition:gap .35s}#onb .onbtap.tek{gap:0}#onb .onbsub b{color:var(--ink)}#onb .onbkor .onbbd{font-size:25px}#onb .onbkor{min-height:62px}#onb .onbab.alti{grid-template-columns:repeat(6,1fr);gap:6px}#onb .onbab.alti button{min-height:62px}#onb .onbab.alti b{font-size:24px}#onb .onbphr{background:#f1f6fc;border:2px solid var(--line);border-radius:20px;padding:16px 14px;text-align:center;display:flex;flex-direction:column;gap:6px;cursor:pointer}#onb .onbphr b{font:800 34px/1.25 "Noto Sans KR",sans-serif}#onb .onbphr span{font-size:19px;font-weight:800;color:var(--orange)}#onb .onbphr small{color:var(--muted);font-size:13px}
#onb .onbbig{font:900 24px/1.2 Nunito,sans-serif;text-align:center;color:var(--green)}#onb .onbplan{display:grid;gap:6px;text-align:left}#onb .onbplan div{display:flex;align-items:center;gap:10px;background:#f1f6fc;border-radius:12px;padding:8px 11px;font-weight:800;font-size:14px;animation:onbin .4s both}#onb .onbplan i{font-style:normal;flex:none;min-width:58px;font:900 12px Nunito;color:var(--green)}#onb .onbplan .wk{background:#fff3ea}#onb .onbplan .wk i{color:var(--orange)}
#onb .onbbtns{display:flex;gap:8px;max-width:460px;width:100%;margin:10px auto 0}#onb .onbgo{flex:1;min-height:52px;border:0;border-radius:16px;background:var(--green);color:#fff;font:900 17px Nunito,sans-serif;cursor:pointer}#onb .onbgo.alt{flex:none;width:auto;padding:0 16px;background:#fff;color:var(--green);border:2px solid var(--line)}#onb .onbgo[disabled]{opacity:.35}
@keyframes onbin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#obDay{display:flex;align-items:center;gap:10px;width:100%;border:2px solid var(--green);background:#fff;border-radius:18px;padding:8px 12px;margin:0 0 8px;font:inherit;text-align:left;cursor:pointer;color:var(--ink);min-height:0}#obDay .odm{flex:none;width:40px;height:40px}#obDay .odm svg,#mDay5 .odm svg{width:100%;height:100%;transform:scale(1.3);transform-origin:50% 90%}#obDay .odt{flex:1;min-width:0}#obDay .odt b{display:flex;align-items:center;gap:4px;font:900 15.5px Nunito,sans-serif}#obDay .odt b .dfl{width:14px;height:17px}#obDay .odt b small{font:900 13px Nunito;color:#d58a1c}#obDay .odt>small{display:block;font-size:12.5px;font-weight:700;color:#a2512b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#obDay .odn{flex:none;display:flex;flex-direction:column;align-items:center;gap:3px;font:900 13px Nunito;color:var(--green)}#obDay .odbar{display:flex;gap:3px}#obDay .odbar i{width:10px;height:10px;border-radius:50%;background:var(--line)}#obDay .odbar i.on{background:var(--ok)}#obDay.all{border-color:var(--ok);background:#f3f8ee}#obDay.all .odt>small{color:var(--ok)}
#mDay5 .box{max-width:420px;font-family:Nunito,"Noto Sans KR",system-ui,sans-serif}#mDay5 .odh{display:flex;align-items:center;gap:8px;margin:2px 0 10px}#mDay5 .odm{flex:none;width:46px;height:46px}#mDay5 .odh b{font:900 19px Nunito,sans-serif;flex:1}#mDay5 .odh .dfl{width:16px;height:19px}#mDay5 .odh small{font:900 13px Nunito;color:#d58a1c}#mDay5 .odh em{font-style:normal;font:900 13px Nunito;color:var(--green);background:#e9eff8;border-radius:99px;padding:2px 9px}#mDay5 .odx{width:34px;height:34px;min-height:0;flex:none;border:0;border-radius:50%;background:#f1f3f6;font:900 15px Nunito;color:var(--muted);cursor:pointer}
#mDay5 .odf{font-size:14px;font-weight:800;color:#a2512b;background:#fff3ea;border-radius:12px;padding:9px 12px;margin:0 0 6px;line-height:1.4}#mDay5 .odf.all{color:var(--ok);background:#e5efdc}
#mDay5 .odi{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;border:0;border-top:1.5px solid var(--line);background:none;padding:8px 2px;font:inherit;text-align:left;cursor:pointer;color:var(--ink)}#mDay5 .odi .ck{flex:none;width:28px;height:28px;border-radius:50%;border:2.5px solid var(--line);display:flex;align-items:center;justify-content:center;font:900 14px Nunito;color:#fff}#mDay5 .odi.ok .ck{background:var(--ok);border-color:var(--ok)}#mDay5 .odi span b{display:block;font-size:15.5px;font-weight:800}#mDay5 .odi span small{color:var(--muted);font-size:12.5px}#mDay5 .odi.ok span b{color:var(--muted);text-decoration:line-through}#mDay5 .odi.more span b{text-decoration:none;color:var(--ok)}#mDay5 .odi .arr{margin-left:auto;color:var(--green);font-size:22px}
#mDay5 .odall{text-align:center;font:900 15px Nunito;color:var(--ok);padding:8px 0 2px}#mDay5 .odp{text-align:center;color:var(--muted);font-size:13px;margin:8px 0 0}
.obHbtn{display:flex;align-items:center;gap:10px;width:100%;border:2px solid var(--green);background:#fff;border-radius:16px;padding:10px 12px;margin:0 0 10px;font:800 15px Nunito,"Noto Sans KR",sans-serif;color:var(--ink);cursor:pointer;text-align:left}.obHbtn i{font-style:normal;flex:none;background:var(--green);color:#fff;border-radius:10px;padding:6px 9px;font:900 14px "Noto Sans KR",sans-serif}`;
 const $o=q=>$('onb').querySelector(q);
 function el(){let d=$('onb');if(d)return d;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);d=document.createElement('div');d.id='onb';d.hidden=true;
  d.innerHTML=`<div class="onbsc"><div class="onbscn"></div><div class="onbtop"><div class="onbdots"></div><button class="onbskip" data-onb="skip"></button></div><div class="onbmw"><div class="gm"></div></div><div class="onbbub"><span class="onbnm">덩이</span><span class="onbtx"></span></div></div><div class="onbpn"><div class="onbct"></div><div class="onbbtns"></div></div>`;
  document.body.appendChild(d);d.addEventListener('click',click);return d}
 const clr=()=>{tl.forEach(clearTimeout);tl=[];clearInterval(ty);ty=null;sqBos()};const at=(ms,f)=>tl.push(setTimeout(()=>{if(st)f()},ms));
 function anim(a){const m=$o('.gm');if(!m||!a)return;m.classList.remove('a-jump','a-spin','a-bounce','a-wiggle','a-wave');void m.offsetWidth;m.classList.add(a)}
 // 말풍선이 위쪽 단추(나중에)와 진행 막대를 가리지 않게: 다 쓴 글로 높이를 먼저 재고, 넘치면 글자를 조금씩 줄임
 function sigdir(t,h){const b=$o('.onbbub'),top=()=>b.getBoundingClientRect().top,alt=$o('.onbtop').getBoundingClientRect().bottom+15;t.innerHTML=h;for(let f=15;f>=11.5;f-=.5){b.style.fontSize=f+'px';if(top()>=alt)break}}
 function talk(tr,ko,a){const h=L2(tr,ko),t=$o('.onbtx'),m=$o('.gm');clearInterval(ty);if(a)anim(a);const plain=h.replace(/<[^>]+>/g,'');let i=0;m.classList.add('talk');sigdir(t,h);t.innerHTML='';
  ty=setInterval(()=>{i+=2;if(i>=plain.length){clearInterval(ty);ty=null;t.innerHTML=h;m.classList.remove('talk');return}t.textContent=plain.slice(0,i)},28)}
 function frame(step,n,body,btns){clr();$o('.onbdots').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('');$o('.onbskip').textContent=st.mode==='pick'?L2('Sonra','나중에'):L2('Kapat','닫기');$o('.onbdots').style.visibility=st.mode==='pay'?'hidden':'';
  $o('.gm').innerHTML=art();$o('.onbct').innerHTML=body;$o('.onbbtns').className='onbbtns';$o('.onbbtns').innerHTML=btns||'';$o('.onbpn').scrollTop=0;const yr=st.mode==='lesson'?['bal','bal','car','kiz','emi'][Math.min(4,st.step)]:st.mode==='pay'?'gal':['ist','gal','emi'][Math.min(2,st.step)],bx=$o('.onbscn');if(bx.dataset.y!==yr){bx.dataset.y=yr;sahneDeg(bx,yr)}}
 function ovl(mode,extra){const d=el();st=Object.assign({mode,step:0,wi:0,ci:0,fast:0},extra||{});d.hidden=false}
 // ================= 1) Yolum: seviye → (kontrol) → hedef / TOPIK Ⅰ·Ⅱ → yol =================
 function pick(){ovl('pick');ev('yol/basla');level()}
 function level(){st.step=0;frame(0,3,`<h2>${L2('Korece bilgin ne düzeyde?','한국어 실력은 어느 정도예요?')}</h2>${LVS.map((x,i)=>`<button class="onbrow" data-onb="lv" data-v="${x[0]}" style="animation-delay:${i*80}ms"><span class="onbbd">${x[1]}</span><span><b>${L2(x[2],x[3])}</b><small>${L2(x[4],x[5])}</small></span></button>`).join('')}`);
  talk('Merhaba! Ben <b>Deongi</b>. Sana özel bir <b>yol</b> hazırlayacağım. Öncelikle, Korece seviyen ne?','안녕! 나는 <b>덩이</b>예요. 나만의 <b>길</b>을 만들어 줄게요. 먼저, 한국어는 어느 정도예요?','a-wave')}
 function goal(){st.step=1;frame(1,3,`<h2>${L2('Koreceyi neden öğrenmek istiyorsun?','한국어를 왜 배우고 싶어요?')}</h2>${GOALS3.map((g,i)=>`<button class="onbrow" data-onb="g" data-g="${g[0]}" style="animation-delay:${i*80}ms"><span class="onbbd">${g[1]}</span><span><b>${L2(g[2],g[3])}</b></span></button>`).join('')}`);
  talk('Güzel! Koreceyi en çok nerede kullanmak istiyorsun? Buna uygun bir yol haritası hazırlayacağım.','좋아요! 한국어를 어디에 제일 쓰고 싶어요? 거기에 맞춰 길을 짜 줄게요.','a-bounce')}
 function topik(){st.step=1;frame(1,3,`<h2>${L2('Hangi sınav?','어떤 시험이에요?')}</h2><button class="onbrow" data-onb="tp" data-v="t1"><span class="onbbd">TOPIK Ⅰ</span><span><b>${L2('1–2. seviye','1–2급')}</b><small>${L2('Temel kelimeler ve dil bilgisi','기초 단어와 문법')}</small></span></button><button class="onbrow" data-onb="tp" data-v="t2" style="animation-delay:80ms"><span class="onbbd">TOPIK Ⅱ</span><span><b>${L2('3–6. seviye','3–6급')}</b><small>${L2('Orta ve ileri düzey kelimeler','중급·고급 단어')}</small></span></button>`);
  talk('Harika bir hedef! Hangi sınava hazırlanıyorsun?','멋진 목표예요! 어떤 시험을 준비해요?','a-jump')}
 function check(){st.step=1;const w=CK[st.ci];st.ans=false;frame(1,3,`<div class="onbword${w.k.length>3?' sm':''}">${w.k}</div><div class="onbopts">${shuffle(w.o.slice()).map(o=>`<button class="onbopt" data-onb="ck" data-o="${o}">${o}</button>`).join('')}</div><p class="onbsub">${st.ci+1} / ${CK.length}</p>`);
  talk(st.ci===0?'Güzel! Kısaca kontrol edelim. Bu kelime ne anlama geliyor?':'Sıradaki!',st.ci===0?'좋아요! 간단히 확인해 볼게요. 이 단어는 무슨 뜻일까요?':'다음!')}
 function checkAns(b){if(st.ans)return;st.ans=true;const w=CK[st.ci],ok=b.dataset.o===w.a;b.classList.add(ok?'ok':'no');if(ok)st.sc=(st.sc||0)+1;try{BGM.sfx(ok?'ok':'no')}catch(e){}try{speak(w.k,true)}catch(e){}
  at(900,()=>{if(st.ci<CK.length-1){st.ci++;check()}else{ev('yol/kontrol/'+(st.sc||0));if((st.sc||0)>=2)goal();else weak()}})}
 function weak(){st.step=1;frame(1,3,`<button class="onbrow" data-onb="lv2" data-v="yeni"><span class="onbbd">ㄱㄴㄷ</span><span><b>${L2('Hangıl\'dan başla','한글부터 시작')}</b><small>${L2('Deongi ile 3 dakikalık ders','덩이와 3분 레슨')}</small></span></button><button class="onbrow" data-onb="lv2" data-v="oku"><span class="onbbd">가나다</span><span><b>${L2('Yine de devam et','그래도 계속하기')}</b><small>${L2('Kelimelerden başla','단어부터 시작')}</small></span></button>`);
  talk('Hmm, Hangıl\'ı biraz tekrar etmek iyi olur. 3 dakikalık dersle başlayalım mı?','음, 한글을 조금 복습하면 좋겠어요. 3분 레슨부터 해 볼까요?','a-wiggle')}
 function summary(){st.step=2;S.path={lv:st.lv,goal:st.goal||'',since:dayNo()};S.pathI=0;S.pathAsked=1;if(!S.obDay)S.obDay=dayNo();save();ev('yol/hazir/'+st.lv+(st.goal?'/'+st.goal:''));
  const pl=path(),wk=pl.slice(0,7);
  frame(2,3,`<div class="onbbig">${L2('Yol haritan hazır!','나만의 길 완성!')}</div><p class="onbsub">${L2(`Toplam ${pl.length} adım · günde 1 adım, 5 dakika`,`모두 ${pl.length}칸 · 하루 1칸, 5분`)}</p><div class="onbplan">${wk.map((x,i)=>`<div class="${x.a==='week'?'wk':''}" style="animation-delay:${i*80}ms"><i>${L2(`${i+1}. adım`,`${i+1}칸`)}</i>${esc(L2(x.t[0],x.t[1]))}</div>`).join('')}</div><p class="onbsub">${L2('Her 7 adımda bir haftalık tekrar testi var.','7칸마다 주간 복습 테스트가 있어요.')}</p>`,
   `<button class="onbgo alt" data-onb="end">${L2('Sonra','나중에')}</button><button class="onbgo" data-onb="run">${L2('İlk adıma başla ›','첫 칸 시작 ›')}</button>`);
  talk('İşte sana özel yol haritan! Ana sayfada seni her gün <b>“Bugün 5 dakika”</b> bekliyor!','이게 나만의 길이에요! 홈에서 매일 <b>「오늘의 5분」</b>이 기다려요!','a-spin')}
 // yol: içerik her açılışta yeniden hesaplanır (yeni bölüm eklenince yol da uzar)
 function uName(L,u){const m=u.key.match(/^(.*?)\s*\((.*)\)\s*$/);if(!m)return[u.key,u.key];const no=(m[1].match(/\s(\d+)$/)||[])[1];return[m[2]+(no?' '+no:''),m[1]]}
 const GL=id=>/^C/.test(id)?'C':/^(B|TOPIK2)/.test(id)?'B':'A';
 function units(id,prio){const L=LEVELS.find(l=>l.id===id);if(!L)return[];let us=L.units.slice();if(prio){const a=[];prio.forEach(k=>us.filter(u=>u.key.startsWith(k)&&!a.includes(u)).forEach(u=>a.push(u)));us=a.concat(us.filter(u=>!a.includes(u)))}
  return us.map(u=>{const n=uName(L,u);return{t:[`${L.name.replace(/ · deneme$/,'')} · ${n[0]}`,`${L.nameKo||L.name} · ${n[1]}`],a:'u:'+id+':'+u.key,g:GL(id)}})}
 function path(){const p=S.path;if(!p)return[];const free=[0,1,2].map(i=>GRAM[i]).filter(Boolean).map((g,i)=>({t:[`Dil bilgisi: ${g.ko.split(' · ').pop()}`,`문법: ${g.ko.split(' · ').pop()}`],a:'g:'+i})).map(x=>GR_ACIK?x:{t:['Dil bilgisi · A aşaması','문법 · A단계'],a:'pay:gram:A'});/* 칸 번호가 밀리지 않게 자리만 바꿈 */
  let v=[],pre=[];const B=['B1-B2','C1-C2'];
  if(p.lv==='yeni'){pre=[{t:['Deongi ile Hangıl (3 dk)','덩이와 한글 (3분)'],a:'lesson'}];A0G.forEach(G=>pre.push({t:[`Hangıl · ${G.tr}`,`한글 · ${G.ko}`],a:'h:'+G.id}));pre.push({t:['Hangıl · Hece yapısı','한글 · 글자 구조'],a:'hs'});pre.push({t:['Hangıl harflerini yaz','한글 글자 쓰기'],a:'hw'})}
  if(p.lv==='yeni'||p.lv==='oku')v=units('A1-A2',PRIO[p.goal]).concat(...B.map(id=>units(id)));
  else if(p.lv==='t1')v=units('TOPIK1').concat(...B.map(id=>units(id)));
  else v=[{t:['TOPIK Ⅱ deneme kelimeleri','TOPIK Ⅱ 체험 단어'],a:'l:TOPIK2',g:'B'}].concat(...B.map(id=>units(id)));
  const gr=p.lv==='t2'?[]:free.slice(),extra=[{t:['Hanca (漢字)','한자'],a:'l:HANJA'}];
  // haftanın atasözü / deyimi: her haftalık testten önce bir tane (dizi hedefinde atasözü daha sık)
  const SK=(LEVELS.find(l=>l.id==='SOKDAM')||{words:[]}).words,SJ=(LEVELS.find(l=>l.id==='SAJA')||{words:[]}).words,SG=(LEVELS.find(l=>l.id==='GWAN')||{words:[]}).words,pat=p.goal==='dizi'?['S','G','S','J']:['S','J','G'];let bi=0,si=0,ji=0,gi=0;
  const bonus=()=>{const k=pat[bi++%pat.length];if(k==='S'){const w=SK[si++];return w?{t:[`Haftanın atasözü: ${w.ko}`,`이번 주의 속담: ${w.ko}`],a:'b:SOKDAM:'+w.id}:{t:['Haftanın atasözü (tam paket)','이번 주의 속담 (전체 팩)'],a:'pay:sokdam'}}if(k==='G'){const w=SG[gi++];return w?{t:[`Haftanın deyimi: ${w.ko}`,`이번 주의 관용구: ${w.ko}`],a:'b:GWAN:'+w.id}:{t:['Haftanın deyimi (tam paket)','이번 주의 관용구 (전체 팩)'],a:'pay:gwan'}}const w=SJ[ji++];return w?{t:[`Haftanın dörtlü deyimi: ${w.ko}`,`이번 주의 사자성어: ${w.ko}`],a:'b:SAJA:'+w.id}:{t:['Haftanın dörtlü deyimi (tam paket)','이번 주의 사자성어 (전체 팩)'],a:'pay:saja'}};
  const seq=pre.slice();let k=0,pk=0;
  for(const x of v){seq.push(x);k++;
   if(k%2===0&&gr.length)seq.push(gr.shift());
   else if(k%3===0){pk++;const tp=p.lv==='t2'&&pk%2===0;seq.push(tp?{t:['TOPIK Ⅱ tam paket','TOPIK Ⅱ 전체 팩'],a:'pay:topik2'}:{t:[`Dil bilgisi · ${x.g||'A'} aşaması`,`문법 · ${x.g||'A'}단계`],a:'pay:gram:'+(x.g||'A')})}
   if(k===22&&extra[0])seq.push(extra.shift())}
  const out=[];let w=0;for(const x of seq){out.push(x);if(out.length%7===5&&!(p.lv==='yeni'&&out.length<9)){out.push(bonus())}if(out.length%7===6){w++;out.push({t:[`${w}. hafta tekrar testi`,`${w}주차 복습 테스트`],a:'week'})}}return out}
 // adım ne kadar tamam? (0..1) · null = bitince geçilir (test / seçim)
 const known=w=>{const m=S.mem[w.id];return !!(m&&m.c>0&&m.c>=m.w)};
 function prog(x){const a=x.a;try{
  if(a==='lesson')return S.obH?1:0;
  if(a.startsWith('h:')){const G=A0G.find(g=>g.id===a.slice(2));if(!G)return 1;S.a0=S.a0||{};return G.letters.filter(L=>(S.a0[L.l]||0)>0).length/G.letters.length}
  if(a==='hs')return Math.min(1,syTabStars()/3);
  if(a==='hw')return Math.min(1,Object.keys(S.hgw||{}).length/10);
  if(a.startsWith('g:'))return(S.gram&&S.gram[(GRAM[+a.slice(2)]||{}).id]||{}).st?1:0;
  if(a.startsWith('u:')||a.startsWith('l:')){const m=a.match(/^[ul]:([^:]+):?(.*)$/),L=LEVELS.find(l=>l.id===m[1]);if(!L)return 1;const ws=m[2]?(L.units.find(u=>u.key===m[2])||{words:[]}).words:L.words;return ws.length?ws.filter(known).length/ws.length:1}
 }catch(e){}return null}
 const PASS=.8;
 const MD={quiz:['Test · ','테스트 · '],card:['Kartlar · ','카드 · '],write:['Yazma · ','쓰기 · ']};
 // ================= 2) Deongi ile Hangıl dersi (A0'dan · Ayarlar'dan) =================
 function lesson(onEnd){ovl('lesson',{onEnd});ev('ilk/basla');word()}
 const LN=6;
 // 글자를 누르면 제자리로 날아가 붙고 그림도 한 조각 채워짐. 차례는 자유, 기다리는 시간 없음
 const jSes=j=>(AB.find(x=>x[0]===j)||[])[2]||j;
 const ses=t=>{sq=[];clearInterval(sqT);sqT=0;speak(t,true,HSES)};
 // sıralı ses: harf → hece → kelime, biri bitince öbürü. Hızlı dokununca bekleyen harfler atlanır, hece ve kelime kalır
 let sq=[],sqT=0;const sqBos=()=>{sq=[];clearInterval(sqT);sqT=0};
 function sira(t,harf,f){if(harf)sq=sq.filter(x=>!x.h);sq.push({t,h:harf,f});if(!sqT)sqCal()}
 function sqCal(){clearInterval(sqT);sqT=0;const x=sq.shift();if(!x||!st)return;try{if(x.f)x.f();speak(x.t,true,HSES)}catch(e){}
  const t0=performance.now();// kaydın sonundaki sessizliği bekleme (림 kaydında 1,2 sn var)
  sqT=setInterval(()=>{const g=performance.now()-t0;if(g>1500||g>320&&!voiceBusy()||g>150&&!GTA.paused&&GTA.currentTime>=Math.min((GTA.duration||9)-.13,.7))sqCal()},25)}
 function word(){st.step=0;st.got=0;const w=WB[st.wi];st.n=w.b.reduce((n,B)=>n+B.j.length,0);
  frame(Math.min(st.wi,2),LN,`<div class="onbpic r${st.wi}" aria-hidden="true">${PIC[st.wi]}</div><div class="onbbuild">${w.b.map(B=>`<div class="onbblk${B.j[2]?' alt3':B.j[1][0]==='ㅡ'?' yat':''}"><div class="onbsq">${B.j.map((j,k)=>`<i class="onbsl ${'cvf'[k]}"><b lang="ko">${j[0]}</b></i>`).join('')}<b class="onbsy" lang="ko">${B.s}</b></div><span class="onbr">${B.r}</span></div>`).join('')}</div><div class="onbeq">${w.r} → ${w.m}!</div>`,
   `<div class="onbtray">${w.b.map((B,bi)=>B.j.map((j,k)=>`<button class="onbh${j[0]==='ㅡ'?' hot':''}" type="button" data-onb="h" data-b="${bi}" data-k="${k}"><b lang="ko">${j[0]}</b><span>${j[1]}</span></button>`).join('')).join('')}</div>`);
  $o('.onbh').classList.add('ip');
  try{AZ.ready&&AZ.pre(w.b.flatMap(B=>[B.s,...B.j.map(j=>jSes(j[0]))]).concat(w.k),0,HSES)}catch(e){}
  talk(w.a[0],w.a[1])}
 function koy(t){if(t.classList.contains('gt'))return;const w=WB[st.wi],B=w.b[+t.dataset.b],q=$('onb').querySelectorAll('.onbblk')[+t.dataset.b],sl=q.querySelectorAll('.onbsl')[+t.dataset.k],x=sl.firstChild,r=t.firstChild.getBoundingClientRect();
  t.classList.add('gt');t.classList.remove('ip');sl.classList.add('in');const z=x.getBoundingClientRect();
  if(x.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)x.animate([{transform:`translate(${r.left+r.width/2-z.left-z.width/2}px,${r.top+r.height/2-z.top-z.height/2}px) scale(${(r.height/z.height).toFixed(2)})`},{transform:'none'}],{duration:210,easing:'cubic-bezier(.3,1.25,.5,1)'});
  const p=$('onb').querySelectorAll('.onbpic .p')[st.got];if(p)p.classList.add('in');try{BGM.sfx('har'+st.got);TIT('dok')}catch(e){}st.got++;
  const nx=$o('.onbh:not(.gt)');if(nx)nx.classList.add('ip');
  sira(jSes(B.j[+t.dataset.k][0]),1);if(q.querySelector('.onbsl:not(.in)'))return;sira(B.s);
  const son=st.got===st.n;if(son)sira(w.k,0,()=>BGM.sfx('ok'));at(460,()=>{q.classList.add('mg');if(son)wOk();else{const m=`${B.j.map(j=>j[0]).join(' + ')} = <b>${B.s} (${B.r})</b>!`;talk(m,m,'a-bounce')}})}
 function wOk(){const w=WB[st.wi],b=$o('.onbbtns');ev('ilk/kelime/'+(st.wi+1));$o('.onbpic').classList.add('ok');$o('.onbeq').classList.add('in');talk(w.z[0],w.z[1],w.an);
  b.innerHTML=`<button class="onbgo alt" data-onb="again" aria-label="${L2('Tekrar','다시')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M4 5v5h5M4.600 10A8 8 0 1 1 4.300 14.500"/></svg></button><button class="onbgo" data-onb="next">${L2('Devam ›','다음 ›')}</button>`;b.classList.add('bit')}
 function abc(){st.step=1;frame(3,LN,`<div class="onbab">${AB.map((x,i)=>`<button class="${x[0]==='ㅡ'?'hot':''}" data-onb="t" data-i="${i}" style="animation-delay:${i*60}ms"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div><p class="onbsub">${L2('Dokun ve dinle','눌러서 들어 봐요')}</p>`,`<button class="onbgo" data-onb="next">${L2('Şimdi sen oku ›','이제 직접 읽기 ›')}</button>`);
  talk('Tebrikler, <b>12 harf</b> öğrendin! Şimdi sana daha önce <b>hiç görmediğin</b> kelimeler göstereceğim. Sadece bu harflerle okuyabilirsin!','축하해요, <b>12글자</b>를 배웠어요! 이제 <b>처음 보는</b> 단어들을 보여 줄게요. 이 글자들만으로 읽을 수 있어요!','a-bounce')}
 // okuma: 1) dinle ve seç (스키) → 2) bloklara dokunarak oku (스타) → 3) sürpriz: 튀르키예
 const LS={k:'스키',o:['스키','크림','택시']},DC={k:'스타',b:[['스','sı'],['타','ta']],a:'star (yıldız, ünlü)',o:['star (yıldız, ünlü)','saat','sıra']},BN={k:'튀르키예',b:[['튀','tü'],['르','rı'],['키','ki'],['예','ye']]};
 const BAY='<svg viewBox="0 0 45 30" aria-hidden="true"><path fill="#e30a17" d="M0 0h45v30H0z"/><path transform="translate(0 15) scale(.0005)" fill="#fff" d="m41750 0 13568-4408-8386 11541V-7133l8386 11541zm925 8021a15000 15000 0 1 1 0-16042 12000 12000 0 1 0 0 16042z"/></svg>';
 // 1) yaz ve dinle: gri harflerin üstünden parmakla yaz, bitince sesi duy
 function read(){st.step=2;st.ans=false;
  frame(4,LN,`<div class="onbwr"><canvas id="onbCv" width="640" height="300"></canvas></div><div class="onbhint" id="onbWh"></div>`,`<button class="onbgo alt" data-onb="wclr">↺</button><button class="onbgo" data-onb="wdone" disabled>${L2('Yazdım, şimdi dinle 🔊','다 썼어요, 듣기 🔊')}</button>`);
  talk('Şimdi elinle yazmayı dene! Gri harflerin üzerinden parmağınla takip ederek yaz. Hepsini yazdıktan sonra sesi dinleyelim.','이제 손으로 써 봐요! 회색 글자 위를 손가락으로 따라 써요. 다 쓰면 소리를 들어요.','a-bounce');
  wInit()}
 function wGuide(c){const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.fillStyle='#f1f6fc';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#e6dcc0';g.setLineDash([10,10]);g.lineWidth=2;g.beginPath();g.moveTo(c.width/2,0);g.lineTo(c.width/2,c.height);g.moveTo(0,c.height/2);g.lineTo(c.width,c.height/2);g.stroke();g.setLineDash([]);
  g.fillStyle='#d5d9e0';g.font='700 250px "Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('스',c.width*.25,c.height*.54);g.fillText('키',c.width*.75,c.height*.54)}
 function wInit(){const c=$('onbCv');if(!c)return;wGuide(c);st.ink=0;const g=c.getContext('2d');let dn=false,lx=0,ly=0;
  const pt=e=>{const r=c.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*c.width/r.width,(t.clientY-r.top)*c.height/r.height]};
  const down=e=>{e.preventDefault();dn=true;[lx,ly]=pt(e)},move=e=>{if(!dn)return;e.preventDefault();const[x,y]=pt(e);g.strokeStyle='#0b4da2';g.lineWidth=22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y);g.stroke();st.ink+=Math.hypot(x-lx,y-ly);lx=x;ly=y;if(st.ink>700){const b=$o('[data-onb=wdone]');if(b)b.disabled=false}},up=()=>{dn=false};
  c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);c.addEventListener('pointerup',up);c.addEventListener('pointerleave',up)}
 function wDone(){if(st.ans)return;st.ans=true;try{BGM.sfx('ok')}catch(e){}try{ses('스키')}catch(e){}$('onbWh').textContent='스키 = sı·ki → ski!';anim('a-jump');
  talk('Bu, az önce yazdığın kelimenin sesi: <b>스키 (kayak) = sı·ki</b> → ski! Hem yazdın hem de okudun!','방금 쓴 단어의 소리예요: <b>스키 = sı·ki</b> → 스키! 쓰고 읽기까지 했어요!');
  $o('.onbbtns').innerHTML=`<button class="onbgo alt" data-onb="hear">🔊</button><button class="onbgo" data-onb="wnext">${L2('Devam ›','다음 ›')}</button>`}
 function blocks(B,tap){return `<div class="onbtap">${B.b.map((x,i)=>`<button class="onbtb" data-onb="${tap}" data-i="${i}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>`}
 function decode(){st.step=2;st.ans=false;st.tap=new Set();
  frame(4,LN,`${blocks(DC,'tb')}<p class="onbsub">${L2('Bloklara tek tek bas','블록을 하나씩 눌러요')}</p><div class="onbopts" hidden>${shuffle(DC.o.slice()).map(o=>`<button class="onbopt" data-onb="dc" data-o="${o}">${o}</button>`).join('')}</div>`,'');
  talk('Bu sefer yeni bir kelime! Bloklara tek tek basıp sesi dinle.','이번엔 새 단어예요! 블록을 하나씩 눌러서 소리를 들어요.','a-bounce')}
 function tapBlock(b,W){const i=+b.dataset.i,x=W.b[i];b.classList.add('on');try{ses(x[0])}catch(e){}st.tap.add(i);
  if(st.tap.size===W.b.length&&W===DC){const o=$o('.onbopts');if(o&&o.hidden){o.hidden=false;at(500,()=>{try{ses(W.k)}catch(e){}});talk(`<b>${W.b.map(y=>y[1]).join('·')}</b>! Acaba ne anlama geliyor?`,`<b>${W.b.map(y=>y[1]).join('·')}</b>! 무슨 뜻일까요?`)}}}
 function dcAns(b){if(st.ans)return;if(b.dataset.o!==DC.a){b.classList.add('no');anim('a-wiggle');try{BGM.sfx('no')}catch(e){}talk('Sesli söyle: <b>sı·ta</b>… İngilizceye benziyor, değil mi?','소리 내어 말해 봐요: <b>sı·ta</b>… 영어 같죠!');return}
  st.ans=true;b.classList.add('ok');try{BGM.sfx('ok')}catch(e){}try{ses(DC.k)}catch(e){}talk('Harika! <b>스타 = star</b>. İlk kez gördüğün bir kelimeyi kendi başına okudun!','최고예요! <b>스타 = star</b>. 처음 보는 단어를 혼자 읽었어요!','a-jump');at(1900,yurt)}
 // sürpriz kelime: öğrencinin kendi ülkesi. Dört blok da okununca birleşir, bayrak çıkar
 function yurt(){st.step=2;st.ans=false;st.tap=new Set();
  frame(4,LN,`<div class="onbbay">${BAY}<i>?</i></div>${blocks(BN,'bb')}<div class="onbhint" lang="ko"></div><p class="onbsub">${L2('Yeni harfler: <b lang="ko">ㅟ</b> = ü, <b lang="ko">ㅖ</b> = ye. Hecenin başındaki <b lang="ko">ㅇ</b> ses vermez.','새 글자: <b>ㅟ</b> = ü, <b>ㅖ</b> = ye. 앞에 오는 <b>ㅇ</b>은 소리가 없어요.')}</p>`,'');
  try{AZ.ready&&AZ.pre(BN.b.map(x=>x[0]),0,HSES)}catch(e){}
  talk('Şimdi sana bir <b>sürprizim</b> var! Bloklara sırayla dokun. Bil bakalım, <b>burası neresi</b>?','깜짝 선물이 있어요! 블록을 차례로 눌러 봐요. <b>여기는 어디</b>일까요?','a-wave')}
 function yurtBlok(b){b.classList.add('on');st.tap.add(+b.dataset.i);if(st.ans){ses(b.firstChild.textContent);return}sira(b.firstChild.textContent);
  if(st.tap.size<BN.b.length)return;st.ans=true;ev('ilk/yurt');
  at(650,()=>{$o('.onbtap').classList.add('tek');$o('.onbbay').classList.add('ac');$o('.onbhint').textContent='튀르키예 = Türkiye!';try{BGM.sfx('ok')}catch(e){}BN.b.forEach(x=>sira(x[0]));
   talk('Burası <b>Türkiye</b>! Ülkenin adını <b>Korece okudun</b>! <b>르</b> içinde yine bizim <b>ı</b> var, gördün mü?','여기는 <b>튀르키예</b>예요! 내 나라 이름을 <b>한국어로 읽었어요</b>! <b>르</b>에 또 우리 <b>ı</b>가 있어요, 봤어요?','a-spin');
   $o('.onbbtns').innerHTML=`<button class="onbgo" data-onb="next">${L2('Devam ›','다음 ›')}</button>`;$o('.onbbtns').classList.add('bit')})}
 function afterRead(){ev('ilk/oku');const g=S.path&&P[S.path.goal];if(g)phrase(g);else fin()}
 function phrase(p){st.step=3;frame(5,LN,`<div class="onbphr" data-onb="say"><b>${p[0]}</b><span>${p[1]}</span><small>${L2(p[2],p[3])}</small><small>${L2('Tekrar dinlemek için dokun','눌러서 다시 듣기')}</small></div>`,`<button class="onbgo" data-onb="next">${L2('Devam ›','다음 ›')}</button>`);st.ph=p;
  talk('Harika! Şimdi hedefine uygun ilk cümle:','최고예요! 이제 목표에 맞는 첫 문장:','a-wave');at(900,()=>{try{ses(p[0])}catch(e){}})}
 function fin(){st.step=4;ev('ilk/bitti');S.obH=1;save();
  frame(5,LN,`<div class="onbbig">${L2('Kore alfabesini okuyabiliyorsun!','한글을 읽을 수 있어요!')}</div><p class="onbsub">${L2('12 harf, 6 kelime, ülkenin adı bile!','12글자, 단어 6개, 내 나라 이름까지!')}</p><button class="onbrow onbkor" type="button" data-onb="kor"><span class="onbbd">한국어</span><span><b>Korece</b><small>${L2('Dokun ve dinle','눌러서 들어 봐요')}</small></span></button><div class="onbab alti">${AB.map(x=>`<button class="${x[0]==='ㅡ'?'hot':''}" data-onb="t" data-i="${AB.indexOf(x)}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>`,
   `<button class="onbgo alt" data-onb="share">${L2('Paylaş','공유')}</button><button class="onbgo" data-onb="end">${L2('Tamam ›','완료 ›')}</button>`);
  talk('Hangıl\'ın temel mantığını öğrendin! Diğer harfler de aynı şekilde çalışıyor. A0 Hangıl bölümünde hepsi var.','한글의 기본 원리를 배웠어요! 다른 글자도 똑같이 움직여요. A0 한글에 모두 있어요.','a-spin')}
 async function share(){ev('ilk/paylas');const u=shareLink('hangul');const tx=L2('3 dakikada Hangıl okumayı başardım: 피자, 택시, 크림, 튀르키예! Sen de dene, ücretsiz:','3분 만에 한글 읽기 성공: 피자, 택시, 크림, 튀르키예! 너도 해 봐, 무료야:');
  try{if(navigator.share){await navigator.share({text:tx,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(tx+' '+u);alert(L2('Bağlantı kopyalandı!','링크를 복사했어요!'))}catch(e){}}
 function close(skip){if(!st)return;clr();const m=st.mode,f=st.onEnd,done=st.step>=4;
  if(m==='pick'){if(skip){ev('yol/sonra/'+st.step);S.pathAsked=1;save()}}else{if(skip)ev('ilk/atla/'+st.step);if(done){S.pathDay=dayNo();adv()}}
  st=null;const d=$('onb');if(d){d.hidden=true;$o('.onbct').innerHTML=''}try{renderHome()}catch(e){}if(f)try{f()}catch(e){}}
 function click(e){const b=e.target.closest('[data-onb]');if(!b||!st)return;const a=b.dataset.onb;
  if(a==='skip')return close(true);
  if(a==='lv'){st.lv=b.dataset.v;ev('yol/seviye/'+st.lv);if(st.lv==='yeni')goal();else if(st.lv==='oku'){st.ci=0;st.sc=0;check()}else topik();return}
  if(a==='lv2'){st.lv=b.dataset.v;goal();return}
  if(a==='ck')return checkAns(b);
  if(a==='tp'){st.lv=b.dataset.v;summary();return}
  if(a==='g'){st.goal=b.dataset.g;ev('yol/hedef/'+st.goal);summary();return}
  if(a==='run'){close(false);setTimeout(()=>run(),250);return}
  if(a==='again')return word();
  if(a==='h')return koy(b);
  if(a==='t'){const x=AB[+b.dataset.i];b.classList.add('said');try{ses(x[2])}catch(e){}return}
  if(a==='next'){if(b.disabled)return;if(st.mode==='lesson'){if(st.step===0){if(st.wi<WB.length-1){st.wi++;word()}else{ev('ilk/harf');abc()}}else if(st.step===1){st.ci=0;st.fast=0;read()}else if(st.step===2){afterRead()}else if(st.step===3){fin()}}return}
  if(a==='hear'){try{ses('스키')}catch(e){}return}
  if(a==='wclr'){wGuide($('onbCv'));st.ink=0;const d=$o('[data-onb=wdone]');if(d)d.disabled=true;return}
  if(a==='wdone'){if(b.disabled)return;ev('ilk/yaz');return wDone()}
  if(a==='wnext')return decode();
  if(a==='tb')return tapBlock(b,DC);
  if(a==='dc')return dcAns(b);
  if(a==='bb')return yurtBlok(b);
  if(a==='kor')return ses('한국어');
  if(a==='say'){try{ses(st.ph[0])}catch(e){}return}
  if(a==='share')return share();
  if(a==='alt'){ev('yol/odeme/alt');close(false);const u=lastUnit();S.pathRun=S.pathI||0;save();setTimeout(()=>{if(dueIds().length)start('review');else if(!u||!quiz(u))start('normal')},200);return}
  if(a==='idisee'){ev('yol/odeme/bak');const id=st.x.a==='pay:sokdam'?'SOKDAM':st.x.a==='pay:gwan'?'GWAN':'SAJA';close(false);S.lv=id;S.unit='all';save();setTab('words');return}
  if(a==='paysee'){ev('yol/odeme/bak');const g=st.x.a.startsWith('pay:gram');close(false);if(g){setTab('gram')}else{S.lv='TOPIK2';S.unit='all';save();setTab('words')}return}
  if(a==='end')return close(false)}
 // ================= 3) yol adımı çalıştır / ilerle =================
 function cur(){const pl=path();return{pl,i:Math.min(S.pathI||0,pl.length),x:pl[S.pathI||0]}}
 function adv(){if(!S.path)return;let n=0;for(;;){const{i,x}=cur();if(!x)break;const p=prog(x);if(p==null||p<PASS)break;S.pathI=i+1;S.pathAct=0;n++;ev('yol/adim/'+(i+1));if(n>200)break}if(n)save()}
 function next(){const{i}=cur();S.pathI=i+1;S.pathRun=null;S.pathAct=0;save();ev('yol/adim/'+(i+1))}
 function lastUnit(){const{pl,i}=cur();for(let k=i-1;k>=0;k--)if(pl[k].a.startsWith('u:')||pl[k].a.startsWith('l:'))return pl[k].a;const f=pl.find(x=>x.a.startsWith('u:'));return f?f.a:null}
 function quiz(a){const m=a.match(/^([ul]):([^:]+):?(.*)$/);if(!m||!LEVELS.some(L=>L.id===m[2]))return false;S.lv=m[2];S.unit=m[1]==='u'?m[3]:'all';save();start('normal');return true}
 function run(){const{x}=cur();if(!x)return;const a=x.a;S.pathRun=S.pathI||0;save();ev('yol/calis/'+a.split(':')[0]);
  if(a==='lesson')return lesson();
  if(a.startsWith('h:')||a==='hs'||a==='hw'){S.pathDay=dayNo();save()}
  if(a.startsWith('h:')||a==='hs'){S.a0tab=a==='hs'?'s':a[2];openHangul();if(a!=='hs')setTimeout(()=>{try{const b=document.querySelector(`[data-gt="${a.slice(2)}"]`);if(b)b.closest('section').scrollIntoView({block:'start'})}catch(e){}},200);return}
  if(a==='hw'){try{hgBoard()}catch(e){startYaz()}return}
  if(a.startsWith('g:')){const g=GRAM[+a.slice(2)];if(g)grOpen(g.id);return}
  if(a.startsWith('pay:'))return payStep(x);
  if(a.startsWith('b:')){const m=a.match(/^b:([^:]+):(.*)$/),w=BYID.get(m[2]);if(w){S.lv=m[1];S.unit='all';save();startCards([w])}else next();return}
  if(a==='week'){if(dueIds().length)start('review');else{const u=lastUnit();if(!u||!quiz(u))start('normal')}return}
  const md=mode(x);if(md==='card')return cards(a);if(md==='write')return write(a);quiz(a)}
 // bugünkü etkinlik: test → kartlar → test → yazma (kelime adımlarında sırayla)
 const ROT=['card','quiz','quiz','write'];
 function mode(x){if(!x||!/^[ul]:/.test(x.a))return'quiz';const r=ROT[(S.pathAct||0)%ROT.length];return r==='write'&&!x.a.startsWith('u:')?'card':r}
 function words(a){const m=a.match(/^([ul]):([^:]+):?(.*)$/),L=m&&LEVELS.find(l=>l.id===m[2]);if(!L)return[];return m[1]==='u'?(L.units.find(u=>u.key===m[3])||{words:[]}).words:L.words}
 function sel(a){const m=a.match(/^([ul]):([^:]+):?(.*)$/);if(!m)return;S.lv=m[2];S.unit=m[1]==='u'?m[3]:'all';save()}
 function cards(a){sel(a);startCards()}
 function write(a){const ws=words(a).filter(w=>!/\s/.test(w.ko)&&w.ko.length<=4),sc=w=>{const m=S.mem[w.id];return(m?m.c*2-m.w:-1)+Math.random()};const list=ws.slice().sort((p,q)=>sc(p)-sc(q)).slice(0,5).map(w=>({id:'yz_'+w.ko,ko:w.ko,tr:w.tr}));if(!list.length)return quiz(a);
  YZ={list,i:0,stage:0,score:0,topic:{id:'yol',w:[]}};show('yaz');$('yCount').textContent='';$('yProg').style.width='0%';$('yBody').hidden=false;$('yEnd').hidden=true;const go=()=>{if(YZ&&YZ.list===list)renderYaz()};try{document.fonts.load('800 80px "Noto Sans KR"').then(go,go)}catch(e){go()}}
 // ücretli adım: paket gelince açılır; istemeyen kelimeyle devam eder
 function payStep(x){ovl('pay',{x});const gram=x.a.startsWith('pay:gram'),ko=S.lang==='ko',idi=x.a==='pay:sokdam'||x.a==='pay:saja'||x.a==='pay:gwan';if(idi)return payIdiom(x);
  frame(0,1,`<div class="onbbig">${esc(L2(x.t[0],x.t[1]))}</div><p class="onbsub">${gram?GR_ACIK?L2('Kısa açıklama + 4 oyun. Tam paket çok yakında!','짧은 설명 + 게임 4가지. 전체 팩이 곧 나와요!'):L2('Dil bilgisi konularını hazırlıyoruz.','문법을 준비하고 있어요.'):L2('TOPIK Ⅱ 3500 kelime. Tam paket çok yakında!','TOPIK Ⅱ 단어 3500개. 전체 팩이 곧 나와요!')}</p>
   <button class="onbrow" data-onb="alt"><span class="onbbd">가나다</span><span><b>${L2('Bugün kelimelerle pekiştirme','오늘은 단어로 다지기')}</b><small>${L2('Bu adımı kelime tekrarıyla geçelim','이 칸을 단어 복습으로 통과해요')}</small></span></button>
   <button class="onbrow" data-onb="paysee" style="animation-delay:80ms"><span class="onbbd">${gram?'문법':'TOPIK'}</span><span><b>${gram?L2('Dil bilgisi bölümüne bak','문법 코너 보기'):L2('TOPIK Ⅱ denemesine bak','TOPIK Ⅱ 체험 보기')}</b><small>${gram&&!GR_ACIK?L2('Neler hazırladığımızı gör','무엇을 준비하는지 보기'):L2('Ücretsiz deneme ve paketler hakkında bilgi','무료 체험과 팩 안내')}</small></span></button>`);
  talk(gram?(GR_ACIK?'Bu adım <b>dil bilgisi</b> dersi. Tam paket yakında geliyor!':'Bu adım <b>dil bilgisi</b>. Konuları hazırlıyoruz!')+' İstersen bugün <b>kelimelerle</b> devam edelim.':'Bu adım <b>TOPIK Ⅱ tam paketi</b>. Çok yakında! İstersen bugün <b>kelimeyle</b> devam edelim.',gram?(GR_ACIK?'이 칸은 <b>문법</b> 수업이에요. 전체 팩이 곧 나와요!':'이 칸은 <b>문법</b>이에요. 지금 준비하고 있어요!')+' 원하면 오늘은 <b>단어</b>로 이어 가요.':'이 칸은 <b>TOPIK Ⅱ 전체 팩</b>이에요. 곧 나와요! 원하면 오늘은 <b>단어</b>로 이어 가요.','a-wave')}
 function payIdiom(x){const sok=x.a==='pay:sokdam',gw=x.a==='pay:gwan';
  frame(0,1,`<div class="onbbig">${esc(L2(x.t[0],x.t[1]))}</div><p class="onbsub">${sok?L2('150 atasözü, resimli ve Türkçe benzerleriyle. Tam paket çok yakında!','속담 150개, 그림과 비슷한 터키 속담까지. 전체 팩이 곧 나와요!'):gw?L2('250 deyim (발이 넓다, 귀가 얇다…), Türkçe karşılıklarıyla. Tam paket çok yakında!','관용구 250개, 비슷한 터키어 표현까지. 전체 팩이 곧 나와요!'):L2('Dört heceli deyimler, resimli. Tam paket çok yakında!','사자성어, 그림과 함께. 전체 팩이 곧 나와요!')}</p>
   <button class="onbrow" data-onb="alt"><span class="onbbd">가나다</span><span><b>${L2('Bugün kelimelerle pekiştirme','오늘은 단어로 다지기')}</b><small>${L2('Bu adımı kelime tekrarıyla geçelim','이 칸을 단어 복습으로 통과해요')}</small></span></button>
   <button class="onbrow" data-onb="idisee" style="animation-delay:80ms"><span class="onbbd">${sok?'속담':gw?'관용':'사자'}</span><span><b>${sok?L2('Atasözlerine bak','속담 보기'):gw?L2('Deyimlere bak','관용구 보기'):L2('Dört heceli deyimlere bak','사자성어 보기')}</b><small>${L2('Ücretsiz deneme ve paketler hakkında bilgi','무료 체험과 팩 안내')}</small></span></button>`);
  talk(sok?'Ücretsiz atasözlerinin hepsini öğrendin, harika! Yeni atasözleri <b>tam pakette</b>! İstersen bugün <b>kelimelerle</b> devam edelim.':'Ücretsiz dört heceli deyimlerin tamamını öğrendin, harika! Yeni dört heceli deyimler <b>tam pakette</b>! İstersen bugün <b>kelimelerle</b> devam edelim.',sok?'무료 속담을 다 배웠어요, 최고! 새 속담은 <b>전체 팩</b>에 나와요. 원하면 오늘은 <b>단어</b>로 이어 가요.':'무료 사자성어를 다 배웠어요, 최고! 새 사자성어는 <b>전체 팩</b>에 나와요. 원하면 오늘은 <b>단어</b>로 이어 가요.','a-wave')}
 // test bitince: başlatılan adım buysa bugünkü adım tamam; ustalık %80'e ulaşınca yol ilerler
 function onFinish(){try{const{x}=cur();if(!x||S.pathRun==null||S.pathRun!==(S.pathI||0))return;S.pathDay=dayNo();S.pathAct=(S.pathAct||0)+1;if(x.a==='week'||x.a.startsWith('pay:')||x.a.startsWith('b:'))next();else{S.pathRun=null;const i0=S.pathI;adv();if(S.pathI!==i0)S.pathAct=0}save()}catch(e){}}
 // ================= 4) Ana sayfa: Bugün 5 dakika =================
 // Deongi'nin günlük sözleri (günde bir tane, gün boyunca aynı)
 const FUN=[['Deongi susadı! Bitkiler her gün su içmeli. 5 dakikalık Korece yağmuruna ihtiyacı var.','덩이가 목이 말라요! 식물은 매일 물을 마셔야 해요. 5분짜리 한국어 비가 필요해요.'],
  ['Deongi saksıda bekliyor. Bugün bir yaprak daha açabilir mi acaba?','덩이가 화분에서 기다리고 있어요. 오늘 잎 하나 더 피울 수 있을까요?'],
  ['Deongi\'nin toprağı kurumaya başladı… Ona sadece bir kelime verirsen hemen canlanır!','덩이의 흙이 마르기 시작했어요… 단어 하나만 주면 바로 살아나요!'],
  ['Günaydın! Deongi yüzünü güneşe döndü. Şimdi sadece 5 dakika yeterli!','좋은 아침! 덩이는 해를 향해 섰어요. 이제 5분만 있으면 돼요.'],
  ['Deongi bugün nedense çok meraklı: Yeni kelimeler öğreneceğiz, değil mi?','덩이가 오늘따라 궁금한 게 많아요: 새 단어 배울 거죠?'],
  ['Bir bardak çay demlenirken Korece! Deongi bardağı hazırladı.','차 한 잔 우러나는 동안 한국어! 덩이가 컵을 준비했어요.'],
  ['Deongi yalnız olduğu için sıkılıyor. Biraz eğlenip biraz öğrenelim mi?','덩이가 혼자라 심심해요. 조금 놀고, 조금 배울까요?'],
  ['Bugün ihmal edersen Deongi küser. Sadece 5 dakikalığına gelirsen çiçek açar!','오늘 안 오면 덩이가 삐져요. 5분만 같이 공부하면 금방 활짝 웃어요!'],
  ['Deongi yapraklarını sallıyor: “Merhaba! 안녕!” Şimdi sıra sende.','덩이가 잎을 흔들어요: “Merhaba! 안녕!” 이제 당신 차례예요.'],
  ['Tarçın çatıda bekliyor, Deongi ise kelime kartlarını hazırladı. Haydi!','타르친은 지붕에서 기다리고, 덩이는 단어 카드를 준비했어요. 가요!']];
 const FUNY=[['Deongi suyunu içti, neşeyle sallanıyor. Yarın yine gel!','덩이가 물을 마시고 신나게 살랑거려요. 내일 또 와요!'],
  ['Harika! Deongi bugün bir yaprak daha açtı.','최고예요! 덩이가 오늘 잎을 하나 더 피웠어요.'],
  ['Deongi\'nin karnı doydu. Şimdi güneşlenme zamanı!','덩이 배가 불러요. 이제 햇볕 쬘 시간!'],
  ['Bugünkü yağmur tamam! Deongi sana teşekkür ediyor!','오늘의 비 완료! 덩이가 고맙대요!']];
 function items(){const d=dayNo(),it=[];
  if(S.path){adv();const{pl,i,x}=cur(),pr=x?prog(x):null,pc=pr==null?'':` · %${Math.round(pr*100)}`,pk=pr==null?'':` · ${Math.round(pr*100)}%`;it.push(x?(S.pathDay===d?{k:'step',ok:true,t:L2('Bugünkü adım tamam','오늘의 한 칸 완료'),s:L2(`Sıradaki: ${MD[mode(x)][0]}${x.t[0]}${pc} · şimdi biraz daha devam edebilirsin`,`다음: ${MD[mode(x)][1]}${x.t[1]}${pk} · 지금 더 해도 돼요`),more:1}:{k:'step',ok:false,t:L2(x.t[0],x.t[1]),s:L2(`${MD[mode(x)][0]}Adım ${i+1}/${pl.length}${pc}`,`${MD[mode(x)][1]}${i+1}/${pl.length}칸${pk}`)}):{k:'done',ok:true,t:L2('Yol haritanı baştan sona tamamladın!','길을 모두 완주했어요!'),s:''})}
  else it.push({k:'pick',ok:false,t:L2('Kendi yol haritanı belirle','나만의 길 정하기'),s:L2('Seviye + hedef = sana özel plan','레벨 + 목표 = 나만의 계획')});
  if(window.DAILY)it.push({k:'daily',ok:dqDone(),t:L2('Günün sorusu','오늘의 퀴즈'),s:L2('Her gün 1 soru','매일 1문제')});
  const due=dueIds().length;it.push(due?{k:'review',ok:false,t:L2(`Tekrar: ${due} kelime`,`복습: ${due}단어`),s:L2('Unutmadan önce','잊기 전에')}:{k:'hman',ok:hmDone(),t:L2("Deongi'yi kurtar",'풍선 탄 덩이'),s:L2('Günün kelime oyunu','오늘의 단어 게임')});
  return it}
 function card(){try{const c=$('hCont');if(!c)return;el();let k=$('obDay');if(!k){k=document.createElement('button');k.type='button';k.id='obDay';c.parentNode.insertBefore(k,c);k.onclick=()=>{ev('rutin/ac');openDay()}}
  const d=dayNo(),it=items(),n=it.filter(x=>x.ok).length,all=n===it.length,sk=streakDays();
  if(all&&S.rtnDay!==d){S.rtnDay=d;save();ev('rutin/tamam')}
  const fx=all?FUNY:FUN,f=fx[(d*7+3)%fx.length];k.className=all?'all':'';
  k.innerHTML=`<span class="odm">${art()}</span><span class="odt"><b>${L2('Bugün 5 dakika','오늘의 5분')}</b><span class="odr"><span class="odbar">${it.map(x=>`<i class="${x.ok?'on':''}"></i>`).join('')}</span>${n}/${it.length}${sk?`<small>${FLAME(true)} ${sk}</small>`:''}</span></span>`;
  const m=$('mDay5');if(m&&!m.hidden)fillDay()}catch(e){}}
 function openDay(){let m=$('mDay5');if(!m){m=document.createElement('div');m.className='modal';m.id='mDay5';m.hidden=true;m.innerHTML='<div class="box" id="mDay5b"></div>';($('mNotes')||document.body).parentNode.appendChild(m);
   m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-odx]')){m.hidden=true;return}dayClick(e)})}
  fillDay();m.hidden=false}
 function fillDay(){const d=dayNo(),it=items(),n=it.filter(x=>x.ok).length,all=n===it.length,sk=streakDays(),fx=all?FUNY:FUN,f=fx[(d*7+3)%fx.length];
  $('mDay5b').innerHTML=`<div class="odh"><span class="odm">${art()}</span><b>${L2('Bugün 5 dakika','오늘의 5분')}</b>${sk?`${FLAME(true)}<small>${L2(sk+' gün','연속 '+sk+'일')}</small>`:''}<em>${n}/${it.length}</em><button class="odx" type="button" data-odx="1" aria-label="x">✕</button></div><div class="odf${all?' all':''}">${esc(L2(f[0],f[1]))}</div>${it.map(x=>`<button class="odi${x.ok?' ok':''}${x.more?' more':''}" type="button" data-od="${x.k}"><span class="ck">${x.ok?'✓':''}</span><span><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span>${x.ok&&!x.more?'':'<span class="arr">›</span>'}</button>`).join('')}${all?`<div class="odall">${L2('Bugün tamam! Yarın görüşürüz','오늘 완료! 내일 또 만나요')}</div>`:`<p class="odp">${L2('Üçünü de yap ve serini devam ettir!','셋 다 하고 연속 기록을 이어 가요!')}</p>`}`}
 function dayClick(e){const b=e.target.closest('[data-od]');if(!b)return;const k=b.dataset.od,c=id=>{const x=$(id);if(x)x.click()};ev('rutin/'+k);const m=$('mDay5');if(m)m.hidden=true;
  if(k==='step')return run();if(k==='pick')return pick();if(k==='daily')return openScroll();if(k==='review')return start('review');if(k==='hman')return hmEnter()}
 // A0 (Hangıl) açılınca: ilk seferde ders + üstte her zaman "Deongi ile Hangıl" düğmesi
 function hangulBtn(){try{const l=$('hList');if(!l)return;el();let b=$('obHbtn');if(!b){b=document.createElement('button');b.id='obHbtn';b.className='obHbtn';b.type='button';l.parentNode.insertBefore(b,l);b.onclick=()=>lesson()}
  b.innerHTML=`<i>▶</i><span>${L2('Deongi ile 3 dakikada Hangıl okuma','덩이와 3분 만에 한글 읽기')}</span>`;if(!S.obH&&!st)setTimeout(()=>{if(!st&&!$('hangul').hidden)lesson()},350)}catch(e){}}
 try{if(S.obDay&&!S.obD1&&dayNo()-S.obDay===1){S.obD1=1;save();setTimeout(()=>ev('ilk/d1'),1500)}else if(S.obDay&&!S.obD7&&dayNo()-S.obDay>=7){S.obD7=1;save();setTimeout(()=>ev('ilk/d7'),1500)}}catch(e){}
 window.addEventListener('hashchange',()=>{if(!introDone)return;const h=location.hash;if(h==='#ilk'||h==='#yol'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}h==='#ilk'?lesson():pick()}});
 setTimeout(()=>{try{card();hContYaz()}catch(e){}},0);
 // 한글을 아직 안 뗀 처음 배우는 사람인지 (첫 화면의 "이어서 공부"를 단어 테스트 대신 한글로)
 const hangulda=()=>{try{return !!S.path&&S.path.lv==='yeni'&&path().slice(0,14).some(x=>/^(h:|hs$)/.test(x.a)&&prog(x)<PASS)}catch(e){return false}};
 return{pick,lesson,card,onFinish,hangulBtn,hangulda,busy:()=>!!st}})();
function closeIntro(){if(introDone)return;introDone=true;$('intro').classList.add('out');try{INTRO_END()}catch(e){}BGM.start();setTimeout(()=>{$('intro').remove();if(location.hash==='#kontrol')openReview();else if(location.hash==='#gramkontrol'){openGramReview();return}else if(location.hash==='#metin'){openMetinReview();return}else if(location.hash==='#cat'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}setTimeout(()=>{try{crEnter()}catch(e){}},200);return}else if(location.hash==='#jump'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}setTimeout(()=>{try{djEnter()}catch(e){}},200);return}else if(location.hash==='#ilk'||location.hash==='#yol'){const h=location.hash;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}h==='#ilk'?ONB.lesson():ONB.pick();return}else if(!S.storySeen&&!(typeof chPending!=='undefined'&&chPending))openStory(()=>{if(!S.pathAsked)ONB.pick()});else if(!S.pathAsked&&!(typeof chPending!=='undefined'&&chPending))setTimeout(()=>{if(!ONB.busy())ONB.pick()},400);offerRestore()},550)}
$('intro').addEventListener('click',closeIntro);
document.addEventListener('keydown',e=>{if(!introDone){e.preventDefault();closeIntro()}},{capture:true});
$('intro').focus();
// lobi alt bilgisi: telif · sürüm · güncelleme tarihi (dokununca yenilikler)
function renderFoot(){if(!NOTES.length)return;const tx=`<span>© 2026 JINDAM LANGUAGE LAB (WONJU)<i> ·</i></span> <span>v${NOTES[0][0]}${BUILD?` (v${BUILD})`:''} · ${NOTES[0][1].replace(/-/g,'.')}${IS_SAMSUNG?' · Samsung':''}</span>`;for(const e of [$('hFoot'),document.querySelector('.icopy')])if(e)e.innerHTML=tx}
renderFoot();$('hFoot').onclick=()=>$('bNotes').click();
// kaydırma, yakınlaştırma ve kopyalama engeli (yazı alanları hariç)
{const ed=el=>el&&el.closest&&el.closest('input,textarea,select,[contenteditable]');
 const scrollable=el=>{for(;el&&el!==document.body;el=el.parentElement){const cs=getComputedStyle(el),o=cs.overflowY,ox=cs.overflowX;if(((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1)||((ox==='auto'||ox==='scroll')&&el.scrollWidth>el.clientWidth+1))return true}return false};
 ['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
 document.addEventListener('touchmove',e=>{if(e.touches.length>1||(!scrollable(e.target)&&!ed(e.target)))e.preventDefault()},{passive:false});
 document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
 ['contextmenu','copy','cut','dragstart','selectstart'].forEach(ev=>document.addEventListener(ev,e=>{if(!ed(e.target))e.preventDefault()}));
 document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key))e.preventDefault()});}

// ---------- 공부 기록: 공부한 날 · 공부 시간 (çalışma günleri ve süresi, 2026-12-03'ten itibaren) ----------
let lastInput=Date.now();['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{lastInput=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(document.hidden||Date.now()-lastInput>60000)return;if(state&&state.kind==='ch'&&!$('game').hidden)return;
 if(['game','cards','hlesson','yaz','daily','hangul','prog','hman','djump','nerede','kkot'].some(id=>{const e=$(id);return e&&!e.hidden})){S.tsec+=5;if(S.tsec%60===0)save()}},5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function bestStreak(){const a=[...new Set(S.days)].sort((x,y)=>x-y);let b=0,c=0,p=null;for(const d of a){c=p!=null&&d===p+1?c+1:1;b=Math.max(b,c);p=d}return b}
function wordsLearned(){return Object.values(S.mem||{}).filter(m=>m&&m.c>0).length}
function fmtTime(sec){const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return h?L2(`${h} sa ${m} dk`,`${h}시간 ${m}분`):L2(`${m} dk`,`${m}분`)}
function fmtDay(d){const x=new Date(d*864e5);return `${String(x.getUTCDate()).padStart(2,'0')}.${String(x.getUTCMonth()+1).padStart(2,'0')}.${x.getUTCFullYear()}`}

// ---------- 오늘의 퀴즈 (Günün Quiz'i): her gün herkese aynı 5 soru ----------
function rng32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function seededShuf(arr,seed){const r=rng32(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=(r()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a}
// her havuz kendi sırasında döner: bir tur bitmeden aynı soru tekrar gelmez, her turda sıra yeniden karışır
function dqPick(key,list,g){const n=list.length,cyc=Math.floor(g/n),perm=seededShuf([...Array(n).keys()],key*7919+cyc*104729+13);return list[perm[g%n]]}

function dqBuild(d){const D=window.DAILY;if(!D)return[];
 // günün konusu tarihe göre rastgele; her konu kendi havuzunda tekrar etmeden döner
 // atasözü/deyim çıkarıldı: yalnızca Kore–Türkiye tarih, sanat, kültür, kişiler, toplum
 const cats=['kr','trkr','hist','art','ppl','soc'].filter(c=>D[c]&&D[c].length),cat=cats[Math.floor(rng32(d*2654435761>>>0)()*cats.length)],key={kr:3,trkr:4,hist:5,art:6,ppl:7,soc:8}[cat],pool=D[cat];
 let g=0;for(let k=20788;k<d;k++)if(cats[Math.floor(rng32(k*2654435761>>>0)()*cats.length)]===cat)g++;// 2026-12-01'den beri bu konunun kaçıncı günü
 const q={cat,p:dqPick(key,pool,g)},s0=d*31;
 if(cat==='prov')q.opts=seededShuf(q.p.o,s0).map(o=>({lab:o,ok:o===q.p.a,ko:1}));
 else if(cat==='idiom'){const oth=seededShuf(D.idiom.filter(x=>x!==q.p),s0).slice(0,3);q.opts=seededShuf([q.p,...oth],s0+1).map(x=>({x,ok:x===q.p}))}
 else q.opts=seededShuf([0,1,2,3],s0).map(j=>({j,ok:j===q.p.a}));
 return [q]}
let DQ=null;
function dqDone(){return !!(S.gq&&S.gq.d===dayNo())}
function dqCatL(c){const x={prov:['Atasözü','속담'],idiom:['Dört heceli deyim · 사자성어','사자성어'],kr:['Kore kültürü','한국 상식'],trkr:['Türkiye ❤ Kore','튀르키예 ❤ 한국'],hist:['Tarih · Kore ve Türkiye','역사 · 한국과 튀르키예'],art:['Sanat ve kültür','예술·문화'],ppl:['Ünlü kişiler','인물'],soc:['Toplum ve siyaset','사회·정치']}[c]||['',''];return L2(x[0],x[1])}
function dqLabel(q,o){if(q.cat==='prov')return o.lab;if(q.cat==='idiom')return L2(o.x.tr,o.x.ko);return (S.lang==='ko'?q.p.ko:q.p.tr).o[o.j]}
function dqStart(){const d=dayNo();DQ={d,qs:dqBuild(d),i:0,ans:[],ms:0};if(!DQ.qs.length)return;
 $('dqTime').textContent='';show('daily');dqAsk()}
function dqBox(){return $(DQ&&DQ.el||'dqBody')}
function dqAsk(){const q=DQ.qs[DQ.i];if(!DQ.el){$('dqCount').textContent=fmtDay(DQ.d);$('dqProg').style.width='0%'}
 let head='';
 if(q.cat==='prov')head=`<p class="ins">${L2('Boşluğa hangi kelime gelir?','빈칸에 들어갈 말은?')}</p><div class="ko" lang="ko">${esc(q.p.q).replace('( )','<i>?</i>')}</div>`;
 else if(q.cat==='idiom')head=`<p class="ins">${L2('Bu deyimin anlamı nedir?','이 사자성어의 뜻은?')}</p><div class="ko" lang="ko">${esc(q.p.k)}<span class="hj">${esc(q.p.h)}</span></div>`;
 else head=`<div class="tx">${esc((S.lang==='ko'?q.p.ko:q.p.tr).q)}</div>`;
 dqBox().innerHTML=`<span class="dqcat ${q.cat}">${esc(dqCatL(q.cat))}</span><div class="dqq">${head}</div><div class="dqans">${q.opts.map((o,j)=>`<button class="answer" data-j="${j}"${q.cat==='prov'?' lang="ko"':''}><span class="n">${j+1}</span><span>${esc(dqLabel(q,o))}</span></button>`).join('')}</div><div class="dqxw"></div>`;
 dqBox().scrollTop=0;DQ.lock=false;DQ.t0=performance.now();
}
function dqAnswer(j,review){if(!DQ||DQ.lock)return;DQ.lock=true;const q=DQ.qs[DQ.i],ok=q.opts[j].ok;if(!review)try{BGM.sfx(ok?'ok':'no')}catch(e){}
 if(!review&&DQ.el&&!DQ.rec){try{BGM.sfx(ok?'ok':'no')}catch(e){}}
 if(!review&&(!DQ.el||DQ.rec)){DQ.ms+=performance.now()-DQ.t0;DQ.ans.push(ok);try{BGM.sfx(ok?'ok':'no')}catch(e){}
  if(!dqDone()){gcOy('soru',1);S.gq={d:DQ.d,sc:ok?1:0,t:Math.round(DQ.ms/100)/10,r:[ok],j};S.gqn=(S.gqn||0)+1;if(ok)S.gqp=(S.gqp||0)+1;save()}}
 if(DQ.el)$('scRes').classList.add(ok?'dogru':'yanlis');dqBox().querySelectorAll('.answer').forEach((b,k)=>{b.disabled=true;b.classList.add(q.opts[k].ok?'ok':k===j?'no':'dim')});
 const ko=S.lang==='ko';let x='';
 if(q.cat==='prov')x=`<div class="full"><span lang="ko">${esc(q.p.full)}</span><button class="say sm" data-say="${esc(q.p.full)}" aria-label="${esc(t('listen'))}">${SPK}</button></div><div>${esc(ko?q.p.ko:q.p.tr)}</div>`+(q.p.eq?`<div class="eq"><b>${L2('Benzer Türk atasözü','비슷한 튀르키예 속담')}</b>${esc(q.p.eq)}</div>`:'');
 else if(q.cat==='idiom')x=`<div class="full"><span lang="ko">${esc(q.p.k)} · ${esc(q.p.h)}</span><button class="say sm" data-say="${esc(q.p.k)}" aria-label="${esc(t('listen'))}">${SPK}</button></div><div>${esc(ko?q.p.ko:q.p.tr)}</div>`;
 else x=`<div>${esc((ko?q.p.ko:q.p.tr).x)}</div>`;
 dqBox().querySelector('.dqxw').innerHTML=`<div class="dqx"><b style="color:${ok?'#3f8a5a':'#b33a2e'}">${ok?L2('Doğru! ✓','정답이에요! ✓'):L2('Olsun, şimdi öğrendin ↻','괜찮아요, 이제 알았어요 ↻')}</b><br>${x}</div><p class="dqnote" style="margin-top:8px">${L2('Yarın yeni bir soru seni bekliyor! 📜','내일 새 문제가 기다려요! 📜')}</p><button class="primary dqok" style="margin-top:6px;width:100%">${esc(t('ok'))}</button>`;if(DQ.el)dqSig();

 setTimeout(()=>{const n=dqBox().querySelector('.dqok');if(n)n.scrollIntoView({block:'nearest',behavior:'smooth'})},80)}
$('dqBody').addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(b){dqAnswer(+b.dataset.j);return}
 const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('.dqok')){DQ=null;show('home');renderHome();return}
 });
// yarıda bırakılırsa: en az bir cevap verildiyse kalanlar yanlış sayılır ve günün kaydı kapanır (soruları görüp yeniden başlamayı önler)
$('dqQuit').onclick=()=>{DQ=null;show('home');renderHome()};
// ---------- 두루마리 (rulo): bugünkü soruyu yeniden aç, tekrar çöz ve açıklamayı oku (kayıt değişmez) ----------
function scrollIcon(ok){return `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="12" width="28" height="24" rx="2" fill="#f7ecd0" stroke="#7a4520" stroke-width="2"/><path d="M15 19h18M15 24h18M15 29h11" stroke="#c9b68a" stroke-width="2.2" stroke-linecap="round"/><rect x="5" y="7" width="38" height="7" rx="3.5" fill="#8a4f26" stroke="#5a3216" stroke-width="1.5"/><rect x="5" y="34" width="38" height="7" rx="3.5" fill="#8a4f26" stroke="#5a3216" stroke-width="1.5"/><circle cx="5" cy="10.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><circle cx="43" cy="10.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><circle cx="5" cy="37.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><circle cx="43" cy="37.5" r="3.4" fill="#e2b75a" stroke="#a97a22"/><path d="M30 33l3 9 3-4 3 4 1-9" fill="#b33a2e"/></svg><span class="ck ${ok==null?'new':ok?'':'no'}">${ok==null?'?':ok?'✓':'✗'}</span>`}
// 첫 화면 단추 네 개의 자리: 식물이 크면 위로 밀지 않고 옆으로 비킴. 위 줄은 노래·목표 표시 아래까지만
// 식물 크기 한도: 높이는 장면의 58%, 너비는 34%까지. 레벨이 오를수록 한도도 조금씩 커져서 자라는 느낌은 남김
function petFit(){try{const m=$('mascot'),sv=m.querySelector('svg'),h=m.parentElement,H=h.clientHeight,W=h.clientWidth;if(!sv||!H||!W)return;const bb=sv.getBBox(),vb=sv.viewBox.baseVal;if(!bb.height||!vb.height)return;
 const w=m.clientWidth,mh=m.clientHeight,k=Math.min(w/vb.width,mh/vb.height),oy=(mh-vb.height*k)/2,g=(.84+.16*Math.min(20,S.level)/20)*(sceneId==='car'?.86:1),s=Math.min(1,.47*H*g/(bb.height*k),(S.level>14?.38:.28)*W*g/(bb.width*k));
 sv.style.transformOrigin='50% '+(oy+(bb.y+bb.height-vb.y)*k).toFixed(1)+'px';sv.style.transform=s<.995?'scale('+s.toFixed(3)+')':'';if(typeof HAVA!=='undefined')HAVA.giy()}catch(e){}}
function sidePos(){petFit();const m=$('mascot'),hab=m.parentElement,hr=hab.getBoundingClientRect(),mr=m.getBoundingClientRect();if(!mr.width||!hr.width)return null;
 let half=0;try{const sv=m.querySelector('svg'),bb=sv.getBBox(),vb=sv.viewBox.baseVal;half=bb.width*Math.abs(sv.getScreenCTM().a)/2}catch(e){}
 const H=hr.height,W=hr.width,dar=H<236;hab.classList.toggle('dar',dar);const cx=mr.left-hr.left+mr.width/2,top=Math.max(64,H-104),low=Math.max(Math.min(64,Math.max(44,top-76)),Math.min(cheerY()-78,top-94)),up=Math.min(top,low+94),off=Math.min(Math.max(52,half+4),W/2-78);
 if(dar)return{low:Math.max(8,H-150),up:Math.max(60,H-96),l:Math.max(6,cx-off-50),r:Math.min(W-56,cx+off)};
 return{low,up,l:Math.max(6,cx-off-50),r:Math.min(W-56,cx+off)}}
function renderScrollBtn(){requestAnimationFrame(petFit)}
window.addEventListener('resize',()=>{if(!$('home').hidden)renderScrollBtn()});
// 문제와 어울리는 풍경 띠: 한국 문제는 궁궐, 나머지는 이스탄불 여섯 곳을 날마다 돌아가며. 덩이가 답에 따라 뛰거나 갸웃함
function dqRes(){const q=DQ.qs[0],kr=['kr','prov','idiom'].includes(q.cat),L=MANZARA.L,yer=L[((DQ.d%L.length)+L.length)%L.length].id,b=$('scRes');b.className='scres';
 const sv=kr?DSC.koreaSVG(true):MANZARA.sahne(yer,sceneMode,'',yer==='ist'||yer==='car'||yer==='bal'?0:-70);
 b.innerHTML=sv.trim().replace(/viewBox="[^"]*"/,'viewBox="130 336 740 330"').replace(/preserveAspectRatio="[^"]*"/,'preserveAspectRatio="xMidYMax slice"')+`<div class="scdeo">${art(S.lvF||S.level)}</div>`;
 try{const s=b.querySelector('.scdeo svg'),x=s.getBBox();if(x.height)s.setAttribute('viewBox',[x.x-3,x.y-3,x.width+6,x.height+6].join(' '));s.setAttribute('preserveAspectRatio','xMidYMax meet')}catch(e){}}
// 스크롤 없이 한눈에: 넘치면 그림과 글자를 조금 줄임
function dqSig(){const w=$('scWrap'),p=w.querySelector('.paper');w.classList.remove('sik');const mh=innerHeight*.82;if(p.scrollHeight>mh)w.classList.add('sik')}
function openScroll(){if(!window.DAILY)return;const done=dqDone(),g=S.gq,d=done?g.d:dayNo();DQ={d,qs:dqBuild(d),i:0,ans:[],ms:0,el:'scBody',rec:!done};if(!DQ.qs.length)return;if(!done)gcOy('soru');
 $('scT').textContent='📜 '+L2("Günün sorusu","오늘의 문제")+' · '+fmtDay(d);
 $('scSub').textContent=done?L2('Bugünkü cevabın: ','오늘 내 답: ')+(g.sc?L2('Doğru ✓','정답 ✓'):L2('Yanlış ✗','오답 ✗'))+L2(' · Tekrar çözebilirsin, kayıt değişmez.',' · 다시 풀어도 기록은 그대로예요.')
  :L2('Herkese aynı soru, günde bir kez. İlk cevabın kaydedilir.','모두에게 같은 문제, 하루 한 번. 첫 답이 기록돼요.');
 dqAsk();$('cheer').classList.remove('show');const w=$('scWrap');w.classList.remove('open');$('mScroll').hidden=false;dqRes();dqSig();void w.offsetWidth;
 try{flipSfx(true)}catch(e){}setTimeout(()=>w.classList.add('open'),60)}
function closeScroll(){const w=$('scWrap');w.classList.remove('open');setTimeout(()=>{$('mScroll').hidden=true;$('scBody').innerHTML='';if(DQ&&DQ.el)DQ=null;if(!$('home').hidden)renderHome()},450)}
$('mScroll').addEventListener('click',e=>{if(e.target.id==='mScroll'||e.target.closest('#scX')||e.target.closest('.rod')){closeScroll();return}
 const b=e.target.closest('[data-j]');if(b){dqAnswer(+b.dataset.j);return}
 const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('.dqok'))closeScroll()});
// ---------- 풍선 탄 덩이 (Deongi'yi Kurtar): harf (자모) tahmin et; her yanlışta bir balon patlar, son balonda Türkçe ipucu ----------
const HM_VS={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'};
const HM_KEYS=[['ㅂ','ㅈ','ㄷ','ㄱ','ㅅ','ㅛ','ㅕ','ㅑ','ㅐ','ㅔ'],['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅗ','ㅓ','ㅏ','ㅣ'],['ㅋ','ㅌ','ㅊ','ㅍ','ㅠ','ㅜ','ㅡ'],['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ','ㅒ','ㅖ']];
const HM_MAX=6,HM_COL=['#e8554e','#f0a030','#ffd54a','#5cb85c','#4aa3df','#9b6bd6'];
let HM=null;
function hmParts(ch){const [c,v,...j]=jamo(ch);return {c,v:[...(HM_VS[v]||v)],j}}
function hmNew(){const W=window.NOUNS||[];if(!W.length)return;const d=dayNo(),n=W.length,g=d-20788,perm=seededShuf([...Array(n).keys()],911+Math.floor(g/n)*104729),k=W[perm[((g%n)+n)%n]];
 HM={d,ko:k[0],tr:k[1],syl:[...k[0]].map(hmParts),got:new Set(),bad:[],done:false,win:false};HM.need=new Set(HM.syl.flatMap(p=>[p.c,...p.v,...p.j]));
 const st=S.hm&&S.hm.d===d?S.hm:null;if(st){HM.got=new Set(st.got||[]);HM.bad=(st.bad||[]).slice();HM.done=!!st.done;HM.win=!!st.win;HM.cont=!!st.cont;HM.gu=!!st.gu;HM.show=HM.done;HM.restored=HM.done}}
function hmSave(){S.hm={d:HM.d,got:[...HM.got],bad:HM.bad.slice(),done:HM.done,win:HM.win,cont:!!HM.cont,gu:!!HM.gu};save()}
// kaybedince önce cevabı göstermeden 'reklam izle, bir şans daha' sorulur
function hmOffer(){try{return !!(HM&&HM.done&&!HM.win&&!HM.cont&&!HM.gu&&window.Ads&&Ads.canReward())}catch(e){return false}}
function hmDone(){return !!(S.hm&&S.hm.d===dayNo()&&S.hm.done)}
function hmOpen(){if(!window.NOUNS)return;hmNew();if(!HM.done)gcOy('balon');$('cheer').classList.remove('show');show('hman');hmRender();if(!HM.done&&!HM.got.size&&!HM.bad.length&&!S.hmNoHow)hmHow(true)}
// oyunun nasıl oynandığı: yeni oyun başlarken çıkar, sağ üstteki ? ile yeniden açılır
function hmHow(on){const p=$('hmHow');if(!on){if(!p.hidden){S.hmNoHow=$('hmNoHow').checked?1:0;save()}p.hidden=true;return}
 const bal=(n,x)=>`<svg viewBox="0 0 ${n*19+4} 34" aria-hidden="true">${HM_COL.slice(0,n).map((c,i)=>i===x?`<g transform="translate(${i*19+11} 14)" stroke="${c}" stroke-width="2.6" stroke-linecap="round"><path d="M-7 0h-2M7 0h2M0-8v-3M0 8v3M-5-5l-2-3M5-5l2-3M-5 5l-2 3M5 5l2 3"/></g>`:`<path d="M${i*19+11} 23v9" stroke="#5b6b85" stroke-width="1.4"/><ellipse cx="${i*19+11}" cy="13" rx="8.4" ry="10.4" fill="${c}" stroke="#1f2d4a" stroke-width="1.4"/><ellipse cx="${i*19+8}" cy="9" rx="2" ry="3" fill="#fff" opacity=".6"/>`).join('')}</svg>`,
 row=(v,a)=>`<li><span class="hwv" aria-hidden="true">${v}</span><p>${a}</p></li>`;
 p.innerHTML=`<div class="hmcard how" role="dialog" aria-modal="true" aria-labelledby="hwT"><b class="hmres" id="hwT">${L2("Deongi'yi Kurtar nasıl oynanır?",'풍선 탄 덩이, 이렇게 해요')}</b>
  <p class="hwp">${L2('Gizli Korece kelimeyi bul, Deongi suya düşmesin!','숨은 한국어 단어를 찾아 덩이를 구해 주세요!')}</p>
  <ol>${row('<i>ㅅ</i><i>ㅏ</i><i>ㄴ</i>',L2('Kelimede olabilecek <b>harflere</b> tek tek dokun.','단어에 들어 있을 것 같은 <b>글자</b>를 하나씩 눌러요.'))}
  ${row('<i class="g">ㅏ</i>',L2('<b>Doğruysa</b> tuş yeşil olur, harf kutudaki yerine geçer.','<b>맞으면</b> 초록색이 되고, 글자가 칸에 들어가요.'))}
  ${row(bal(3,2),L2(`<b>Yanlışsa</b> bir balon patlar. ${HM_MAX} balonun var.`,`<b>틀리면</b> 풍선이 하나 터져요. 풍선은 모두 ${HM_MAX}개예요.`))}
  ${row(bal(1),L2('<b>Son balonda</b> kelimenin Türkçesi ipucu olarak çıkar.','<b>마지막 풍선</b>이 남으면 터키어 뜻을 힌트로 보여 줘요.'))}</ol>
  <p class="hwn">${L2('ㅘ gibi harfleri iki tuşla bul: ㅗ + ㅏ','ㅘ 같은 글자는 ㅗ와 ㅏ를 따로 눌러요.')}<br>${L2('Her gün yeni bir kelime var.','단어는 날마다 새로 나와요.')}</p>
  <button class="primary" id="hwGo" type="button">${HM&&(HM.got.size||HM.bad.length)?L2('Oyuna dön','계속하기'):L2('Başla','시작하기')}</button>
  <label class="hwc"><input type="checkbox" id="hmNoHow"${S.hmNoHow?' checked':''}> ${L2('Oyun başlarken bir daha gösterme','다음부터 시작할 때 보지 않기')}</label></div>`;
 p.hidden=false;$('hwGo').focus({preventScroll:true})}
// sahne: rüzgârda süzülen balon demeti + sepet içinde Deongi (koordinatlar düğüm noktasına göre)
const HMB=[[-62,-58],[-38,-82],[-13,-96],[13,-96],[38,-82],[62,-58]];
let HMA=null;
function hmSceneSVG(){// 크즈 쿨레시 앞바다. 풍선·바구니·물결은 풍경과 같은 먹선 그림체 (덩이에는 테두리 없음)
 const K='#1b1736',Y=MANZARA.Y,kr=Y.karis;
 const bal=HMB.map(([x,y],i)=>{const c=HM_COL[i];return`<g class="hmbal" data-b="${i}" style="animation-delay:${(-i*.37).toFixed(2)}s"><path d="M${x} ${y+20}Q${x*.55} ${y*.45+12} 0 0" stroke="${K}" stroke-width="1.1" fill="none" opacity=".8"/><path d="M${x} ${y-19}C${x+13} ${y-19} ${x+17} ${y-8} ${x+15} ${y+2}C${x+13} ${y+11} ${x+5} ${y+17} ${x} ${y+18.5}C${x-5} ${y+17} ${x-13} ${y+11} ${x-15} ${y+2}C${x-17} ${y-8} ${x-13} ${y-19} ${x} ${y-19}Z" fill="url(#hmb${i})" stroke="${K}" stroke-width="1.2"/><path d="M${x-3.4} ${y+22.5}L${x} ${y+17.5}L${x+3.4} ${y+22.5}Q${x} ${y+21} ${x-3.4} ${y+22.5}Z" fill="${c}" stroke="${K}" stroke-width="1" stroke-linejoin="round"/><path d="M${x-10.5} ${y-3}Q${x-10} ${y-12} ${x-4} ${y-14.5}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"/><circle cx="${x-10}" cy="${y+3}" r="1.3" fill="#fff" opacity=".7"/></g>`}).join('');
 const bd=HM_COL.map((c,i)=>`<radialGradient id="hmb${i}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${kr(c,'#ffffff',.45)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${kr(c,'#3a1c6a',.42)}"/></radialGradient>`).join('');
 const deo=art(1,'','','').replace(/viewBox="[^"]*"/,'viewBox="58 116 66 82"').replace(/^<svg/,'<svg x="-29" y="52" width="58" height="72"');
 const ist=MANZARA.sahne('kiz',sceneMode,'',-92).trim().replace(/^<svg[^>]*>/,'<svg id="hmIst" x="-150" y="-40" width="600" height="420" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice">');
 const sweat=[[-30,62],[33,58],[-38,82],[40,80],[-24,46],[28,44]].map(([x,y],i)=>`<path class="hmsw" data-s="${i}" d="M${x} ${y}c-3 5 -5 8 -5 11a5 5 0 0 0 10 0c0 -3 -2 -6 -5 -11z" fill="#8fd6fb" stroke="${K}" stroke-width="1" style="animation-delay:${(i*.23).toFixed(2)}s"/>`).join('');
 const n=sceneMode==='dusk',g=sceneMode==='sunset',S1=n?['#5a63b4','#39408c','#8fa0ee']:g?['#6f74c4','#4a4f9e','#ffd9b8']:['#62b4ec','#3787d2','#ffffff'],S2=n?['#3f478f','#20265c']:g?['#5058a8','#2c3278']:['#3f8fd8','#1f62b0'];
 const dal=(y,b,adim)=>{let p=`M-120 ${y}`;for(let x=-120,k=0;x<420;x+=adim,k++)p+=`q${adim/2} ${k%2?b:-b} ${adim} 0`;return p};
 let or='';for(let k=0;k<5;k++)or+=`<path d="M${-37+k*1.6} ${113+k*6.3}H${37-k*1.6}" stroke="${K}" stroke-width=".9" opacity=".55"/>`;for(let k=-4;k<=4;k++)or+=`<path d="M${k*8.2} 110L${k*6.6} 143" stroke="#8a4a26" stroke-width="1.6" opacity=".7"/>`;
 return `<svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" class="hmsvg" aria-hidden="true">
  <defs>${bd}<linearGradient id="hmsp"><stop offset="0" stop-color="#f3b46a"/><stop offset=".35" stop-color="#e09a50"/><stop offset="1" stop-color="#9a5638"/></linearGradient><linearGradient id="hmd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S1[0]}"/><stop offset="1" stop-color="${S1[1]}"/></linearGradient><linearGradient id="hmd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${S2[0]}"/><stop offset="1" stop-color="${S2[1]}"/></linearGradient></defs>
  <rect id="hmBg" width="300" height="420" fill="${S1[1]}"/>${ist}
  <g id="hmGrp"><g id="hmRope"><path d="M0 0L-31 110M0 0L31 110M0 0L-12 108M0 0L12 108" stroke="${K}" stroke-width="2.4"/><path d="M0 0L-31 110M0 0L31 110M0 0L-12 108M0 0L12 108" stroke="#d9a35c" stroke-width="1.2"/></g><g id="hmBals">${bal}</g><circle r="3" fill="#ffd45a" stroke="${K}" stroke-width="1"/>
   <g id="hmDeo">${deo}</g>
   <g id="hmBasket"><path d="M-36 108h72l-6 32q-1 5 -6 5h-48q-5 0 -6 -5z" fill="url(#hmsp)" stroke="${K}" stroke-width="1.4" stroke-linejoin="round"/>${or}<path d="M-34 117H34L32.500 126H-32.500Z" fill="#fff" stroke="${K}" stroke-width="1"/>${[-24,-12,0,12,24].map((x,k)=>k%2?`<path d="M${x} 118.500l3 3-3 3-3-3z" fill="#e8303f"/>`:`<path d="M${x} 118l4 3.500-4 3.500-4-3.500z" fill="#1c5fc0"/>`).join('')}<rect x="-40" y="103" width="80" height="8.500" rx="4.200" fill="#c97a45" stroke="${K}" stroke-width="1.4"/><path d="M-35 105.800H28" stroke="#ffd7a0" stroke-width="1.600" stroke-linecap="round" opacity=".8"/></g>
   <g id="hmSweat">${sweat}</g><g id="hmFx"></g></g>
  <g id="hmSplash" opacity="0"><path d="M122 352q-14 -26 -4 -40M178 352q14 -26 4 -40M150 348v-34M134 350q-6 -18 0 -26M166 350q6 -18 0 -26" stroke="#e8f6fd" stroke-width="5" stroke-linecap="round" fill="none"/></g>
  <g class="hmsea"><g class="hmw1"><path d="${dal(350,11,25)}V420H-120Z" fill="url(#hmd1)" stroke="${K}" stroke-width="1.2"/><path d="${dal(353.500,11,25)}" stroke="${S1[2]}" stroke-width="2" fill="none" opacity=".85"/></g>
   <g class="hmw2"><path d="${dal(366,12,30)}V420H-120Z" fill="url(#hmd2)" stroke="${K}" stroke-width="1.2"/><path d="${dal(369.500,12,30)}" stroke="${S1[2]}" stroke-width="2.200" fill="none" opacity=".9"/></g>
   <g class="hmw3" fill="none" stroke="${S1[2]}" stroke-width="1.6" stroke-linecap="round" opacity=".55"><path d="M28 392q6 -3 12 0t12 0M140 400q6 -3 12 0t12 0M238 388q6 -3 12 0t12 0"/></g></g>
 </svg>`}
function hmAnimStart(){cancelAnimationFrame(HMA&&HMA.raf);HMA={t0:performance.now(),last:performance.now(),p:[Math.random()*6,Math.random()*6,Math.random()*6],wx:0,wv:0,y:hmTop+118*Math.min(1,(352-hmTop-16)/262),vy:0,fall:false,raf:0};
 if(HM.restored&&!HM.win){HMA.fall=true;HMA.y=560;HMA.splash=1}
 const step=now=>{if(!HM||$('hman').hidden){HMA.raf=0;return}const dt=Math.min(.05,(now-HMA.last)/1000),t=(now-HMA.t0)/1000;HMA.last=now;
  // rüzgâr: yavaş rastgele yürüyüş + iki sinüs
  HMA.wv+=(Math.random()-.5)*28*dt-HMA.wx*.35*dt;HMA.wv*=.985;HMA.wx=Math.max(-30,Math.min(30,HMA.wx+HMA.wv*dt*8));
  const bad=HM.bad.length,shake=1+bad*.15,x=150+HMA.wx+Math.sin(t*.43+HMA.p[0])*12*shake+Math.sin(t*1.07+HMA.p[1])*5;
  const rot=Math.sin(t*.8+HMA.p[2])*5*shake+HMA.wv*.15;
  const k=Math.min(1,(352-hmTop-16)/262),base=hmTop+118*k,low=352-150*k-14,stepY=Math.max(2,(low-base)/(HM_MAX-1));let target=HM.done&&HM.win?base-4:Math.min(low,base+bad*stepY);HMA.k=k;
  if(HMA.fall){HMA.vy+=520*dt;HMA.y+=HMA.vy*dt}else HMA.y+=(target-HMA.y)*Math.min(1,dt*2.2);
  const bob=HMA.fall?0:Math.sin(t*1.4)*5;
  $('hmGrp').setAttribute('transform',`translate(${x.toFixed(1)} ${(HMA.y+bob).toFixed(1)}) rotate(${(HMA.fall?Math.min(35,HMA.vy*.05):rot).toFixed(2)}) scale(${(HMA.k||1).toFixed(3)})`);
  if(HMA.fall&&HMA.y>255&&!HMA.splash){HMA.splash=1;hmSplashSfx();const s=$('hmSplash');s.setAttribute('transform',`translate(${(x-150).toFixed(0)} 0)`);s.classList.add('on')}
  HMA.raf=requestAnimationFrame(step)};
 HMA.raf=requestAnimationFrame(step)}
function hmSceneUpdate(popIdx){const left=HM_MAX-HM.bad.length;
 document.querySelectorAll('#hmBals .hmbal').forEach(g=>{const i=+g.dataset.b;g.style.display=i<left?'':'none'});
 if(popIdx!=null){const [x,y]=HMB[popIdx],fx=$('hmFx');fx.insertAdjacentHTML('beforeend',`<g class="hmpop" transform="translate(${x} ${y})"><path d="M-16 0h-8M16 0h8M0 -18v-8M-12 -12l-6 -6M12 -12l6 -6M-12 12l-6 6M12 12l6 6" stroke="${HM_COL[popIdx]}" stroke-width="3" stroke-linecap="round"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#b33a2e" font-family="Nunito,sans-serif">POP!</text></g>`);
  const last=fx.lastElementChild;setTimeout(()=>last&&last.remove(),700)}
 const nSw=Math.min(6,HM.bad.length);document.querySelectorAll('#hmSweat .hmsw').forEach(p=>p.classList.toggle('on',+p.dataset.s<nSw&&!(HM.done&&HM.win)));
 $('hmRope').style.display=left>0||HM.win?'':'none';
 $('hmDeo').classList.toggle('happy',HM.done&&HM.win)}
function hmUI(){const left=HM_MAX-HM.bad.length,showHint=!HM.done&&left<=1;
 $('hmTitle').textContent=L2("Deongi'yi Kurtar",'풍선 탄 덩이');$('hmWins').textContent='';
 const sylTxt=[...HM.ko],bx=HM.syl.map((p,i)=>{const all=[p.c,...p.v,...p.j];
  if(all.every(x=>HM.got.has(x)))return `<span class="hmbox full" lang="ko">${esc(sylTxt[i])}</span>`;
  if(HM.done&&HM.show&&!hmOffer())return `<span class="hmbox rev" lang="ko">${esc(sylTxt[i])}</span>`;
  // hece içindeki yerine göre: 초성 sol üst, dikey ünlü sağ, yatay ünlü orta alt, 받침 en alt
  const H='ㅗㅛㅜㅠㅡ',g=x=>HM.got.has(x)?esc(x):'',vh=p.v.filter(x=>H.includes(x)),vv=p.v.filter(x=>!H.includes(x));
  return `<span class="hmbox hmsyl" lang="ko"><i class="c">${g(p.c)}</i><i class="vv">${vv.map(g).join('')}</i><i class="vh${vv.length?'':' w'}">${vh.map(g).join('')}</i><i class="j">${p.j.map(g).join('')}</i></span>`});
 const used=new Set([...HM.got,...HM.bad]);
 const kb=HM_KEYS.map(r=>`<div class="wdkr">${r.map(k=>`<button class="wdk ${HM.got.has(k)?'g':HM.bad.includes(k)?'b':''}" data-k="${k}"${used.has(k)||HM.done?' disabled':''}>${k}</button>`).join('')}</div>`).join('');
 hmPopup();
 $('hmUI').innerHTML=`<div class="hmword">${bx.join('')}</div>`+
  `<div class="hminfo"><span>${L2(`${HM.syl.length} hece`,`${HM.syl.length}글자`)} · 🎈 ${left}/${HM_MAX}</span>${HM.bad.length?`<span class="hmbad">✗ <b lang="ko">${esc(HM.bad.join(' '))}</b></span>`:''}</div>`+
  (showHint?`<div class="hmhint">💡 ${L2('Son balon! İpucu','마지막 풍선! 힌트')}: <b>${esc(HM.tr)}</b></div>`:'')+
  `<div class="wdkb">${kb}</div>`}
// sonuç penceresi: kelime, dinle düğmesi, anlam, eş kelimeler ve örnekler (otomatik okuma yok)
function hmPopup(){const p=$('hmPop');if(!p)return;if(!(HM&&HM.done&&HM.show)){p.hidden=true;return}HMM.stop();
 if(hmOffer()){p.innerHTML=`<div class="hmcard lose"><b class="hmres">${L2('Eyvah, Deongi suya düştü! 💦','앗, 덩이가 물에 빠졌어요! 💦')}</b>
  <p class="dqnote" style="text-align:center;margin:8px 0 4px">${L2('Cevabı görmeden bir şans daha ister misin?','정답을 보기 전에 한 번 더 도전할까요?')}</p>
  <button class="ghost hmad" id="hmAd" style="width:100%;margin-top:8px">🎬 ${L2('Reklam izle, bir şans daha','광고 보고 한 번 더')}</button>
  <button class="primary" id="hmGiveUp" style="width:100%;margin-top:10px">${L2('Cevabı göster','정답 보기')}</button></div>`;p.hidden=false;return}
 let rows='';try{const hit=ALL.find(x=>x.ko===HM.ko);if(hit)rows=(hit.pairs||[]).slice(0,4).map(q=>`<div class="hmex"><span lang="ko">${esc(q.ko)}</span><button class="say sm" data-say="${esc(q.ko)}" aria-label="${esc(t('listen'))}">${SPK}</button><small>${esc(q.tr)}</small></div>`).join('')}catch(e){}
 p.innerHTML=`<div class="hmcard ${HM.win?'win':'lose'}"><b class="hmres">${HM.win?L2('Deongi kurtuldu! 🎈','덩이를 구했어요! 🎈'):L2('Eyvah, Deongi suya düştü! 💦','앗, 덩이가 물에 빠졌어요! 💦')}</b>
  <div class="wdans"><span lang="ko">${esc(HM.ko)}</span><button class="say" data-say="${esc(HM.ko)}" aria-label="${esc(t('listen'))}">${SPK}</button></div><div class="wdtr">${esc(HM.tr)}</div>
  ${rows?`<div class="hmexh">${L2('Eş kelimeler · örnekler','짝꿍어휘 · 예문')}</div><div class="hmexs">${rows}</div>`:''}
  <button class="primary" id="hmHome" style="width:100%;margin-top:10px">${esc(t('home'))}</button><p class="dqnote" style="text-align:center;margin:6px 0 0">${L2('Yarın yeni bir kelimeyle Deongi yine uçacak! 🎈','내일 새 단어로 덩이가 또 날아올라요! 🎈')}</p></div>`;
 p.hidden=false}
// suya düşme sesi: filtreli gürültü (şapırtı) + inen kabarcık tonları
let hmAC=null;function hmSplashSfx(){if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.02;
 const n=c.createBuffer(1,c.sampleRate*.9,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);
 const src=c.createBufferSource();src.buffer=n;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(260,t+.7);
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.55,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.85);src.connect(f);f.connect(g);g.connect(c.destination);src.start(t);
 [0,.12,.22,.36].forEach((dt,i)=>{const o=c.createOscillator(),og=c.createGain(),s0=t+.18+dt,f0=700-i*90;o.type='sine';o.frequency.setValueAtTime(f0,s0);o.frequency.exponentialRampToValueAtTime(f0*1.9,s0+.08);
  og.gain.setValueAtTime(.0001,s0);og.gain.exponentialRampToValueAtTime(.16,s0+.01);og.gain.exponentialRampToValueAtTime(.0001,s0+.11);o.connect(og);og.connect(c.destination);o.start(s0);o.stop(s0+.13)})}catch(e){}}
// 풍선 탄 덩이 müziği: Hicaz makamında saz + darbuka (9/8 aksak), yanlış sayısı arttıkça hızlanır. Sonuç penceresinde susar.
const HMM=(()=>{let c=null,master=null,timer=0,next=0,step=0,on=false;
 const HZ=[0,1,4,5,7,8,10,12,13,16],root=146.83;// D3 tabanlı Hicaz (D Eb F# G A Bb C D Eb F#)
 const MEL=[7,null,8,7,5,null,4,5,4, 2,null,4,5,7,null,5,4,2, 0,2,1,null,0,null,2,4,5, 7,8,9,8,7,5,4,2,1];
 const f=n=>root*Math.pow(2,HZ[((n%10)+10)%10]/12+Math.floor(n/10));
 function nz(t,d,fr,q,g){const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;
  const s=c.createBufferSource();s.buffer=b;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fr;bp.Q.value=q;const gg=c.createGain();
  gg.gain.setValueAtTime(g,t);gg.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bp);bp.connect(gg);gg.connect(master);s.start(t)}
 function doum(t){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(52,t+.18);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g);g.connect(master);o.start(t);o.stop(t+.27)}
 function tek(t,v){nz(t,.05,3200,1.2,.32*v);const o=c.createOscillator(),g=c.createGain();o.frequency.value=780;g.gain.setValueAtTime(.08*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);o.connect(g);g.connect(master);o.start(t);o.stop(t+.05)}
 function saz(t,fr,d){[1,1.004].forEach((k,i)=>{const o=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=fr*k*(i?2:1)/(i?2:1);
  lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(i?.05:.09,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(lp);lp.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)})}
 function drone(t,d){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=root/2;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.05);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
 function sched(){const bpm=150+((HM&&HM.bad.length)||0)*10,e=60/bpm/2;
  while(next<c.currentTime+.12){const s=step%9,bar=Math.floor(step/9)%4;
   if(s===0||s===4)doum(next);if(s===2||s===6||s===7)tek(next,1);if(s===8)tek(next,.5);if(s===0)drone(next,e*9);
   const m=MEL[(bar*9+s)%MEL.length];if(m!=null)saz(next,f(m),e*1.6);
   next+=e;step++}}
 function vol(){return (S.vol/100)*.55}
 ['pointerup','touchend','click'].forEach(n=>document.addEventListener(n,()=>{if(on&&c&&c.state!=='running')c.resume().catch(()=>{})},true));
 return{kir(){if(!IOSA||!c)return;const o=c;c=null;setTimeout(()=>{try{o.close()}catch(e){}},500)},unlock(){try{c=c||new (window.AudioContext||window.webkitAudioContext)();if(c.state!=='running')c.resume();const b=c.createBuffer(1,1,22050),x=c.createBufferSource();x.buffer=b;x.connect(c.destination);x.start(0)}catch(e){}},
  start(){if(!S.music||on)return;try{c=c||new (window.AudioContext||window.webkitAudioContext)({latencyHint:'playback'});if(c.state==='suspended')c.resume();
   master=c.createGain();master.gain.value=0;master.gain.linearRampToValueAtTime(vol(),c.currentTime+.4);master.connect(c.destination);on=true;step=0;next=c.currentTime+.08;timer=setInterval(sched,25);sched()}catch(e){}},
  stop(){if(!on)return;on=false;clearInterval(timer);try{const m=master;m.gain.cancelScheduledValues(c.currentTime);m.gain.setValueAtTime(m.gain.value,c.currentTime);m.gain.linearRampToValueAtTime(0,c.currentTime+.3);setTimeout(()=>{try{m.disconnect()}catch(e){}},400)}catch(e){}}}})();
document.addEventListener('visibilitychange',()=>{if(document.hidden){HMM.stop();HMM.kir()}else if(HM&&!$('hman').hidden&&!HM.done)HMM.start()});
// sahneyi ekran oranına uydur: balonlar ve deniz her zaman görünür
let hmTop=0;
function hmFit(){const sc=document.querySelector('#hman .hmscene');if(!sc)return;const sv=sc.querySelector('svg.hmsvg');const W=sc.clientWidth,H=sc.clientHeight;if(!sv||!W||!H)return;
 const vh=Math.max(250,300*H/W);hmTop=420-vh;sv.setAttribute('viewBox',`0 ${hmTop.toFixed(1)} 300 ${vh.toFixed(1)}`);
 const ist=$('hmIst');if(ist){ist.setAttribute('y',hmTop.toFixed(1));ist.setAttribute('height',(422-hmTop).toFixed(1))}
 const bg=$('hmBg');if(bg){bg.setAttribute('y',(hmTop-10).toFixed(1));bg.setAttribute('height',(440-hmTop).toFixed(1))}}
let hmRO=null;
// balon patlama: keskin 'pat' (yüksek geçiren gürültü) + kısa boğuk vuruş
function hmPopSfx(){TIT('no');if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
 const n=c.createBuffer(1,c.sampleRate*.16,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,5);
 const s=c.createBufferSource();s.buffer=n;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=900;const g=c.createGain();g.gain.value=.9;s.connect(hp);hp.connect(g);g.connect(c.destination);s.start(t);
 const o=c.createOscillator(),og=c.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(55,t+.12);og.gain.setValueAtTime(.5,t);og.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(og);og.connect(c.destination);o.start(t);o.stop(t+.18)}catch(e){}}
// 뾰로롱: yukarı çıkan çan sesleri (doğru harf kısa, kurtarınca uzun)
function hmSparkle(big){TIT(big?'bul':'ok');if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
 const notes=big?[1046.5,1318.5,1568,2093,2637,3136]:[1318.5,1760,2349.3];notes.forEach((f,i)=>{const s0=t+i*(big?.07:.055);[1,2.01].forEach((m,j)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m;
  g.gain.setValueAtTime(.0001,s0);g.gain.exponentialRampToValueAtTime(j?.04:.16,s0+.006);g.gain.exponentialRampToValueAtTime(.0001,s0+(big?.5:.32));o.connect(g);g.connect(c.destination);o.start(s0);o.stop(s0+.55)})})}catch(e){}}
function hmRender(){$('hmBody').innerHTML=`<div class="hmscene">${hmSceneSVG()}</div><div class="hmui" id="hmUI"></div>`;hmFit();hmSceneUpdate();hmUI();hmAnimStart();
 try{if(hmRO)hmRO.disconnect();hmRO=new ResizeObserver(()=>hmFit());hmRO.observe(document.querySelector('#hman .hmscene'))}catch(e){}
 if(!HM.done)HMM.start();else HMM.stop()}
function hmKey(k){if(!HM||HM.done||HM.got.has(k)||HM.bad.includes(k))return;let pop=null;
 if(HM.need.has(k)){HM.got.add(k);hmSparkle(false)}else{HM.bad.push(k);pop=HM_MAX-HM.bad.length;hmPopSfx();
  const sc=document.querySelector('#hman .hmscene');if(sc&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sc.classList.remove('shk');void sc.offsetWidth;sc.classList.add('shk')}}
 const win=[...HM.need].every(x=>HM.got.has(x)),lose=HM.bad.length>=HM_MAX;
 if(win)setTimeout(()=>hmSparkle(true),120);
 if(win||lose){HM.done=true;HM.win=win;gcOy('balon',1);if(win){S.hmw=(S.hmw||0)+1}
  if(lose&&HMA){HMA.fall=true;HMA.vy=-60}
  const cur=HM;setTimeout(()=>{if(HM!==cur)return;HM.show=true;hmUI()},win?250:1600)}
 hmSave();hmSceneUpdate(pop);hmUI()}

$('hmPop').addEventListener('click',e=>{const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('#hmGiveUp')){HM.gu=true;hmSave();hmUI();return}
 const ad=e.target.closest('#hmAd');if(ad){ad.disabled=true;const cur=HM;Ads.reward('hm_continue').then(ok=>{if(HM!==cur)return;if(ok)hmContinue();else ad.disabled=false});return}if(e.target.closest('#hmHome'))hmClose()});
$('hmBody').addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){hmKey(k.dataset.k);return}
 const sp=e.target.closest('[data-say]');if(sp){speak(sp.dataset.say,true);return}
 if(e.target.closest('#hmHome'))hmClose()});
// ödüllü reklamdan sonra: son balonu geri ver, oyuna devam (oyun başına bir kez)
function hmContinue(){if(!HM||HM.win||HM.cont)return;HM.cont=true;HM.done=false;HM.show=false;HM.restored=false;HM.bad.pop();$('hmPop').hidden=true;hmSave();hmRender()}
function hmCloseNow(){HMM.stop();HM=null;$('hmHow').hidden=true;$('hmPop').hidden=true;show('home');renderHome()}
// başka bir dünyaya geçiş: düğmeden açılan gökyüzü çemberi, dönen balon girdabı, başlık
function hmPortal(x,y,title,mid,kind,fix){const app=document.querySelector('.app');if(!app||matchMedia('(prefers-reduced-motion: reduce)').matches){mid();return}
 const o=document.createElement('div');o.className='portal';o.style.setProperty('--px',x+'px');o.style.setProperty('--py',y+'px');
 let b='';for(let i=0;i<30;i++){const a=i*0.62,r=40+i*26,cx=Math.cos(a)*r,cy=Math.sin(a)*r,s=10+i*.9;b+=kind==='lale'?`<g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)}) rotate(${(a*57).toFixed(0)}) scale(${(s/11).toFixed(2)})" stroke="#1f2d4a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"><path d="M0 3V17M0 14Q6 12 7 6" stroke="#2f8f5b" stroke-width="2.6" fill="none"/><path d="M-8 -10L-4 -6L0 -12L4 -6L8 -10Q10 4 0 5Q-10 4 -8 -10Z" fill="${['#d8202f','#fffdf8','#ffd54a'][i%3]}"/></g>`:kind==='cat'?`<g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)}) rotate(${(a*57).toFixed(0)})" fill="${i%3?'#f0a24a':'#fff3c4'}" stroke="#1f2d4a" stroke-width="1.4"><ellipse cy="${s*.25}" rx="${s*.62}" ry="${s*.5}"/><circle cx="${-s*.55}" cy="${-s*.45}" r="${s*.24}"/><circle cx="${-s*.2}" cy="${-s*.75}" r="${s*.24}"/><circle cx="${s*.2}" cy="${-s*.75}" r="${s*.24}"/><circle cx="${s*.55}" cy="${-s*.45}" r="${s*.24}"/></g>`:`<g transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)})"><path d="M0 ${s}v${s*1.4}" stroke="#ffffffaa" stroke-width="1.5"/><ellipse rx="${s*.82}" ry="${s}" fill="${HM_COL[i%6]}" stroke="#1f2d4a" stroke-width="1.5"/><ellipse cx="${-s*.3}" cy="${-s*.35}" rx="${s*.2}" ry="${s*.3}" fill="#fff" opacity=".55"/></g>`}
 o.innerHTML=`<svg class="pswirl" viewBox="-900 -900 1800 1800">${b}</svg><div class="pring"></div>`;
 if(fix){o.style.position='fixed';o.style.zIndex='200';document.body.appendChild(o)}else app.appendChild(o);hmWhoosh();void o.offsetWidth;o.classList.add('in');
 setTimeout(()=>{mid();o.classList.add('out')},780);setTimeout(()=>o.remove(),1500)}
function hmWhoosh(){if(S.sfx===false)return;try{const c=hmAC||(hmAC=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();const t=c.currentTime+.01;
 const n=c.createBuffer(1,c.sampleRate*1.1,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const s=c.createBufferSource();s.buffer=n;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(2400,t+.75);f.frequency.exponentialRampToValueAtTime(900,t+1.05);
 const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+1.05);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);
 [523.3,659.3,784,1046.5].forEach((fr,i)=>{const o=c.createOscillator(),og=c.createGain(),s0=t+.55+i*.06;o.type='sine';o.frequency.value=fr;og.gain.setValueAtTime(.0001,s0);og.gain.exponentialRampToValueAtTime(.08,s0+.01);og.gain.exponentialRampToValueAtTime(.0001,s0+.35);o.connect(og);og.connect(c.destination);o.start(s0);o.stop(s0+.4)})}catch(e){}}
function hmAt(el){try{const a=document.querySelector('.app').getBoundingClientRect(),r=el.getBoundingClientRect();return [r.left-a.left+r.width/2,r.top-a.top+r.height/2]}catch(e){return [innerWidth/2,innerHeight/2]}}
// giriş animasyonu her zaman ekranın ortasından (düğmenin yeri fark etmez)
function crEnter(){if(CR.on&&!$('catrun').hidden)return;S.crIn=(S.crIn||0)+1;try{save()}catch(e){}try{BGM.hush(true);crMus(true)}catch(e){}const a=document.querySelector('.app');hmPortal(a?a.clientWidth/2:innerWidth/2,a?a.clientHeight/2:innerHeight/2,'지붕 고양이',crOpen,'cat')}
function hmEnter(){try{HMM.unlock();if(!hmDone()){BGM.hush(true);HMM.start()}}catch(e){}const a=document.querySelector('.app');hmPortal(a?a.clientWidth/2:innerWidth/2,a?a.clientHeight/2:innerHeight/2,'풍선 탄 덩이 🎈',hmOpen)}
function hmClose(){const a=document.querySelector('.app');hmPortal(a?a.clientWidth/2:innerWidth/2,a?a.clientHeight/2:innerHeight/2,'덩이 🏠',hmCloseNow)}
$('hmQuit').onclick=hmClose;$('hmAsk').onclick=()=>hmHow(true);
$('hmHow').addEventListener('click',e=>{if(e.target===e.currentTarget||e.target.closest('#hwGo'))hmHow(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('hmHow').hidden)hmHow(false)});
// lobide Deongi'nin solunda balon düğmesi
function renderHmBtn(){const b=$('bMnz');if(b){b.textContent=L2('Manzara seç','풍경 고르기');$('mnzSH').textContent=L2('Manzara','풍경')}} // mini oyunlar ilk ekranda değil, Oyunlar sekmesinde
// ---------- 덩이점프: 로비 단추와 여는 곳. 게임은 jump.js (처음 열 때 불러옴) ----------
function djLink(){const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3Djump_share':CARD_URL+'#jump'}
let djL=null;function djYuk(){return djL||(djL=new Promise((ok,no)=>{if(window.DJUMP)return ok();const x=document.createElement('script');x.src='jump.js?v='+BUILD;x.onload=ok;x.onerror=()=>{djL=null;no()};document.head.appendChild(x)}))}
// 첫 화면이 한가할 때 덩이점프 그림을 미리 받아 둠 (데이터 절약 모드면 안 함)
let djOn=false;function djHazir(simdi){if(djOn)return;const c=navigator.connection;if(!simdi&&c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;djOn=true;const go=()=>djYuk().then(()=>{setTimeout(crMusYuk,1500);return DJUMP.load()}).catch(()=>{djOn=false});simdi?go():setTimeout(()=>window.requestIdleCallback?requestIdleCallback(go,{timeout:4000}):go(),2500)}
let djGec=0;function djEnter(){if(djGec||!$('djump').hidden)return;djGec=1;djHazir(1);if(S.music||S.sfx!==false)djYuk().then(()=>DJUMP.uyan()).catch(()=>{});if(window.DJUMP)try{DJUMP.uyan()}catch(e){}try{BGM.hush(true)}catch(e){}try{hmPortal(innerWidth/2,innerHeight/2,'',()=>{djGec=0;djOpen()},'lale',true)}catch(e){djGec=0;djOpen()}}
function djOpen(){if(!$('djump').hidden)return;$('cheer').classList.remove('show','dq','hm');
 const load=djYuk();
 show('djump');gcOy('jump');S.dj=S.dj||{};const lv=LEVELS.find(l=>l.id==='TOPIK1')||LEVELS[0],ws=lv.words.filter(w=>w.ko.length<=12&&w.tr.length<=46);
 const back=()=>{show('home');renderHome()};
 load.then(()=>{if($('djump').hidden)return;DJUMP.open({lang:()=>S.lang,esc,words:()=>ws,units:()=>lv.units.map(u=>({key:u.key,n:ws.filter(w=>w.unit===u.key).length})).filter(u=>u.n>=12),
  unitName:k=>{const m=k.match(/^(.*?)\s*\((.*)\)\s*$/);return m?(S.lang==='ko'?m[1]:m[2]):k},weight:w=>{const m=S.mem[w.id];return(m?m.c*2-m.w:-1)+Math.random()*2},set:()=>S.dj,save,
  speak:t=>{try{speak(t,true)}catch(e){}},sus:()=>{try{AZ.stop();GTA.pause();if(GTcur!==GTA)GTcur.pause();speechSynthesis.cancel();window.__utt=null;ttsWait(false)}catch(e){}},sfx:k=>{try{BGM.sfx(k)}catch(e){}},sesVar:()=>S.sfx!==false,vol:()=>S.music?(S.vol==null?60:S.vol)/100:0,
  mark:(w,ok)=>{const m=S.mem[w.id]||(S.mem[w.id]={c:0,w:0});if(ok)m.c++;else m.w++;attend();try{JR.word(w.id,ok)}catch(e){}if(ok){rqRight(w.id);gain(1)}else{addRetry(w.id);save()}},
  done:m=>{gcOy('jump',1);try{JR.max('dj',m)}catch(e){}save();try{PUAN.oyun()}catch(e){}},magaza:()=>!!((window.SITE_CONFIG||{}).playLive&&(window.SITE_CONFIG||{}).storeUrl),link:djLink,qr:()=>qrMatrix(djLink()),quit:()=>{try{speechSynthesis.cancel()}catch(e){}if(djGec)return;djGec=1;const f=()=>{djGec=0;back()};try{hmPortal(innerWidth/2,innerHeight/2,'',f,'lale',true)}catch(e){f()}}})}).catch(back)}
// ---------- 덩이는 어디에? (nerede/): 하루에 한 곳, 사람들 속에서 덩이 찾기. 그림과 놀이는 iframe 안, 기록·양분·소리는 여기서 ----------
const nrGun=()=>{try{return Math.floor(Date.parse(new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Istanbul'})+'T00:00:00Z')/864e5)}catch(e){return Math.floor(Date.now()/864e5)}};
function nrBitti(){return !!(S.nr&&S.nr.d&&S.nr.g===nrGun())}
let nrGec=0;function nrEnter(){if(nrGec||!$('nerede').hidden)return;nrGec=1;try{BGM.hush(true)}catch(e){}const ac=()=>{nrGec=0;$('cheer').classList.remove('show','dq','hm');show('nerede');S.nr=S.nr||{};if(!nrBitti())gcOy('nerede');
  const f=document.createElement('iframe');f.title=L2('Deongi Nerede?','덩이는 어디에?');f.setAttribute('allow','autoplay; web-share; clipboard-write');f.src='nerede/index.html?v='+BUILD;$('nerede').replaceChildren(f)};
 try{hmPortal(innerWidth/2,innerHeight/2,'',ac,'lale',true)}catch(e){ac()}}
function nrGeri(){const f=$('nerede').querySelector('iframe');try{f.contentWindow.GERI()}catch(e){NRD.quit()}}
const NRD=window.NRD={link:()=>{const C=window.SITE_CONFIG||{};return C.playLive&&C.storeUrl?C.storeUrl+(C.storeUrl.includes('?')?'&':'?')+'referrer=utm_source%3Dnerede_share':CARD_URL},kayit:()=>S.nr||(S.nr={}),sakla:()=>save(),dil:()=>S.lang==='ko'?'ko':'tr',vol:()=>S.music?(S.vol==null?60:S.vol)/100:0,sfx:()=>S.sfx!==false,
 gain:n=>{TIT(n>=5?'bul':'ok');return NRD.gain0(n)},gain0:n=>gain(n),bitti:()=>{gcOy('nerede',1);attend();try{PUAN.oyun()}catch(e){}},
 quit:()=>{if(nrGec||$('nerede').hidden)return;nrGec=1;const f=()=>{nrGec=0;$('nerede').replaceChildren();show('home');renderHome()};try{hmPortal(innerWidth/2,innerHeight/2,'',f,'lale',true)}catch(e){f()}}};
// ---------- 덩이 꽃이 피었습니다 (kkot/): 달리다 멈추고, 할머니 말을 듣고 그림 고르기. 놀이는 iframe 안, 기록·양분·소리 설정은 여기서 ----------
// S.kk = {k:[맞힌 말], g:날짜, n:그날 양분 받은 판, t:모두 이긴 판, r:가장 빠른 초}. 양분은 맞힌 말마다 2 + 이기면 5, 하루 세 판까지
// 게임 탭을 열면 게임 파일을 미리 받아 둠(한 번). 누르는 순간 화면을 뒤에서 먼저 만들고, 넘어가는 그림이 끝나면 보여 줌
let kkAl=0;function kkOn(){if(kkAl)return;kkAl=1;setTimeout(()=>{fetch('kkot/index.html?v='+BUILD).then(r=>r.text()).then(t=>{const v=(t.match(/NV='(\?v=\d+)'/)||[])[1];if(v)['deo.js','ses.js','n-arka.webp','n-bak.webp','n-gul.webp','n-sas.webp','agac.webp','uzak.webp','cicek.webp','c0.webp','c1.webp','c2.webp','c3.webp','yuz.webp','sr.mp3','bgm.mp3','s0.mp3','s1.mp3','s2.mp3','s3.mp3','s4.mp3','s5.mp3','s6.mp3','s7.mp3','s8.mp3','s9.mp3'].reduce((p,f)=>p.then(()=>fetch('kkot/'+f+v).then(r=>r.blob())),Promise.resolve()).catch(()=>{})}).catch(()=>{kkAl=0})},250)}
let kkGec=0;function kkEnter(){if(kkGec||!$('kkot').hidden)return;kkGec=1;try{BGM.hush(true)}catch(e){}const ac=()=>{kkGec=0;$('cheer').classList.remove('show','dq','hm');$('kkot').style.visibility='';show('kkot');gcOy('kkot')};
  const f=document.createElement('iframe');f.title=L2('Hibiskus Çiçeği Açtı','덩이 꽃이 피었습니다');f.setAttribute('allow','autoplay; web-share; clipboard-write');f.src='kkot/index.html?v='+BUILD;$('kkot').style.visibility='hidden';$('kkot').hidden=false;$('kkot').replaceChildren(f);
 try{hmPortal(innerWidth/2,innerHeight/2,'',ac,'lale',true)}catch(e){ac()}}
function kkGeri(){const f=$('kkot').querySelector('iframe');try{f.contentWindow.GERI()}catch(e){MGD.quit()}}
const MGD=window.MGD={link:()=>NRD.link().replace('nerede_share','kkot_share'),kayit:()=>S.kk||(S.kk={}),sakla:()=>save(),dil:()=>S.lang==='ko'?'ko':'tr',vol:()=>S.music?(S.vol==null?60:S.vol)/100:0,sfx:()=>S.sfx!==false,tit:k=>TIT(k),
 bitti:(n,sn)=>{gcOy('kkot',1);const K=MGD.kayit(),g=nrGun();if(K.g!==g){K.g=g;K.n=0}K.t=(K.t||0)+1;K.r=Math.min(K.r||1e9,sn);attend();const v=K.n<3?n*2+5:0;if(v){K.n++;gain(v)}else save();try{PUAN.oyun()}catch(e){}return v},
 quit:()=>{if(kkGec||$('kkot').hidden)return;kkGec=1;const f=()=>{kkGec=0;$('kkot').replaceChildren();show('home');renderHome()};try{hmPortal(innerWidth/2,innerHeight/2,'',f,'lale',true)}catch(e){f()}}};
window.addEventListener('resize',()=>{if(!$('home').hidden)renderHmBtn()});
function hmInviteOn(){try{return !!window.NOUNS&&introDone&&dqDone()&&!hmDone()}catch(e){return false}}
function dqInviteOn(){try{return !!window.DAILY&&introDone&&!dqDone()}catch(e){return false}}

// ---------- 도전장 (meydan okuma): normal testin 10 kelimesi + seçenek sırası bağlantıda ----------
let chIn=null,chRound=null,chPending=/^#ch?=/.test(location.hash);
function seededOpts(e,seed){const R=Math.random;Math.random=rng32(seed);try{return optionsFor(e)}finally{Math.random=R}}
// kısa bağlantı: tohum~puan~soru~süre~kelime sıraları(36 tabanı)~isim  →  #c=...
let CHK=null;const chKeys=()=>CHK||(CHK=Array.from(BYID.keys()));
function b64u(str){const u=new TextEncoder().encode(str);let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function ub64(b){b=b.replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';return new TextDecoder().decode(Uint8Array.from(atob(b),x=>x.charCodeAt(0)))}
function chShort(p){const K=chKeys(),ix=p.ids.map(id=>K.indexOf(id));if(ix.some(i=>i<0))return null;
 return [(p.seed>>>0).toString(36),p.s.toString(36),p.q.toString(36),Math.round(p.t*10).toString(36),ix.map(i=>i.toString(36)).join('.'),p.n&&p.n!=='덩이'?b64u(p.n):''].join('~')}
// 링크로 들어온 값은 믿지 않음: 숫자는 숫자로만, 이름은 짧은 글자로만, 낱말은 앱에 있는 것만
function chTemiz(p){const N=(x,m)=>{x=Number(x);return Number.isFinite(x)?Math.min(m,Math.max(0,x)):0};return{v:2,seed:N(p.seed,4294967295)>>>0,s:Math.round(N(p.s,999)),q:Math.round(N(p.q,999)),t:Math.round(N(p.t,99999)*10)/10,ids:p.ids.slice(0,200).filter(x=>BYID.has(x)),n:typeof p.n==='string'?p.n.replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e]/g,'').slice(0,24):''}}
function chUnshort(c){const [sd,s,q,t,ix,n]=c.split('~');const K=chKeys();return {v:2,seed:parseInt(sd,36),s:parseInt(s,36),q:parseInt(q,36),t:parseInt(t,36)/10,ids:ix.split('.').map(x=>K[parseInt(x,36)]).filter(Boolean),n:n?ub64(n):''}}
async function chEncode(p){const js=JSON.stringify(p);let bytes=new TextEncoder().encode(js),tag='0';
 if(typeof CompressionStream!=='undefined'){try{bytes=new Uint8Array(await new Response(new Blob([js]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());tag='1'}catch(e){}}
 let s='';bytes.forEach(b=>s+=String.fromCharCode(b));return tag+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function chDecode(c){const tag=c[0];let b=c.slice(1).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const u=Uint8Array.from(atob(b),x=>x.charCodeAt(0));
 const tx=tag==='1'?await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(u);return JSON.parse(tx)}
function chScore(st){const f=st.first||[];return {s:f.filter(x=>x.ok).length,q:f.length,t:Math.round((st.fms||0)/100)/10}}
function renderChal(){const b=$('rChal'),c=$('rCh');b.hidden=true;c.hidden=true;chRound=null;
 if(deck||!state||!['normal','ch'].includes(state.kind)||!state.orig||state.orig.length<5)return;
 const me=chScore(state);chRound={...me,seed:state.seed,ids:state.orig.map(w=>w.id)};
 const full=me.q>=10&&me.q>=state.orig.length&&me.s===me.q;// tüm tur (en az 10 soru) eksiksiz ve hepsi doğrub.hidden=false;b.disabled=!full;b.classList.toggle('lock',!full);
 b.textContent=!full?L2(`🔒 ${me.q}/${me.q} yaparsan arkadaşına meydan okuyabilirsin`,`🔒 ${me.q}문제를 모두 맞히면 도전장을 보낼 수 있어요`):state.ch?L2('⚔️ Rövanş için meydan oku','⚔️ 다시 도전장 보내기'):L2('⚔️ Arkadaşına meydan oku','⚔️ 친구에게 도전장 보내기');
 if(state.ch){const o=state.ch,win=me.s>o.s||(me.s===o.s&&me.t<o.t),tie=me.s===o.s&&me.t===o.t;
  c.hidden=false;c.innerHTML=`<div class="p"><b>${me.s}/${me.q}</b><small>${L2('Sen','나')} · ${me.t} ${L2('sn','초')}</small></div><span class="vs">VS</span><div class="p"><b>${+o.s}/${+o.q}</b><small>${esc(o.n||'?')} · ${+o.t} ${L2('sn','초')}</small></div>`+
   `<div class="res">${tie?L2('Berabere! 🤝','무승부! 🤝'):win?L2('Kazandın! 🎉','이겼어요! 🎉'):L2('Bu sefer o kazandı. Rövanş? 💪','이번엔 졌어요. 다시 도전? 💪')}</div>`}}
// 도전장 주소: deongi.com/oyna(앱 열기 화면). 깃허브 주소는 밖으로 보이지 않게
const DAVET='https://deongi.com/oyna/';
$('rChal').onclick=async()=>{if(!chRound||chRound.s!==chRound.q)return;const b=$('rChal'),r=chRound;
 const pl={v:1,n:PN(),s:r.s,q:r.q,t:r.t,seed:r.seed,ids:r.ids},sh=chShort(pl),B=DAVET,url=sh?B+'#c='+sh:B+'#ch='+await chEncode(pl);
 const text=L2(`Deongi'de ${r.q} Korece kelimede ${r.s}/${r.q} yaptım (${r.t} sn). Aynı kelimelerle beni geçebilir misin? ⚔️`,`덩이에서 한국어 단어 ${r.q}문제 중 ${r.s}개 정답 (${r.t}초)! 같은 문제로 나를 이길 수 있을까? ⚔️`);
 if(navigator.share){try{await navigator.share({text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(text+'\n'+url);const o=b.textContent;b.textContent=L2('✓ Bağlantı kopyalandı, arkadaşına gönder!','✓ 링크를 복사했어요. 친구에게 보내세요!');setTimeout(()=>{b.textContent=o},2600)}catch(e){}};
function chReady(){return introDone&&!$('home').hidden&&!document.querySelector('.modal:not([hidden])')&&$('guide').hidden&&(!$('story')||$('story').hidden)}
let chT=0;function chOffer(){if(!chIn)return;clearInterval(chT);const t0=chT=setInterval(()=>{if(!chIn){clearInterval(t0);return}if(!chReady())return;clearInterval(t0);chPending=false;
 const o=chIn;$('chArt').innerHTML=art();$('chT').textContent=L2(`⚔️ ${o.n||'Bir arkadaşın'} sana meydan okudu!`,`⚔️ ${o.n||'친구'}의 도전장이 왔어요!`);
 $('chSub').textContent=L2(`${o.q}/${o.q} · ${o.t} sn. Aynı ${o.q} kelime, aynı sıra. Kabul ediyor musun?`,`${o.q}문제 모두 정답 · ${o.t}초. 같은 ${o.q}문제, 같은 순서예요. 받아들일까요?`);
 $('chGo').textContent=L2('Kabul et ⚔️','받아들이기 ⚔️');$('chNo').textContent=L2('Hayır','다음에');$('mCh').hidden=false},700)}
$('chGo').onclick=()=>{$('mCh').hidden=true;const o=chIn;if(!o)return;const items=(o.ids||[]).map(id=>BYID.get(id)).filter(Boolean);
 if(items.length<3){chIn=null;cheer(false,['이 도전장은 열 수 없어요','Bu bağlantı açılamadı','jump']);return}start('ch',items)};
$('chNo').onclick=()=>{$('mCh').hidden=true;chIn=null};
async function chFromHash(){const m=location.hash.match(/^#c(h?)=([\w.~-]+)/);if(!m)return;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
 try{const p=m[1]?await chDecode(m[2]):chUnshort(m[2]);if(p&&Array.isArray(p.ids)&&p.ids.length){chIn=chTemiz(p);chOffer()}}catch(e){}}
window.addEventListener('hashchange',chFromHash);if(chPending){try{closeIntro()}catch(e){}}chFromHash();
if(location.hash==='#gramkontrol'){try{closeIntro()}catch(e){}}if(location.hash==='#ilk'||location.hash==='#yol'||location.hash==='#metin'){try{closeIntro()}catch(e){}} // Aslı'nın kontrol bağlantısı: giriş ekranı beklemeden doğrudan açılır

// ---------- 내 덩이 카드 (Deongi kartım) ----------
function meLabel(){return L2('🪪 Deongi kartımı paylaş','🪪 내 덩이 카드 자랑하기')}
$('dyMe').onclick=()=>{$('mDay').hidden=true;openShare('me')};
$('bMe').onclick=()=>{$('mSet').hidden=true;openShare('me')};


// Android geri tuşu: önce açık pencereyi kapat, sonra ana sayfaya dön; ana sayfada iki kez basınca çık
{const MCL=[['mShare','shClose'],['mFb','fbClose'],['mCh','chNo'],['mScroll','scX'],['mDay','dyOk'],['mBak','bkClose'],['mCl','clClose'],['mPuan','puNo'],['mAsk','caNo'],['mSet','bSetOk'],['mNotes','bNotesOk'],['mRvx','rvxClose'],['mBook','bBookX'],['mLv',null],['mName','nmNo'],['mSong','sgClose'],['mSoon','soonOk'],['mWel','bWel']];
 const SCR=[['djump','djQn'],['catrun','crQuit'],['result','rHome'],['hman','hmQuit'],['daily','dqQuit'],['review','rvQuit'],['prog','pQuit'],['cards','cQuit'],['yaz','yQuit'],['game','bQuit'],['hlesson','hlBack'],['hangul','hBack']];
 const vis=id=>{const e=$(id);return e&&!e.hidden};
 function backStep(){
  if($('mPic')&&!$('mPic').hidden){picClose();return true}
  if(vis('intro'))return false;
  if(vis('djump')){$('djX').click();return true}
  if(vis('nerede')){nrGeri();return true}
  if(vis('kkot')){kkGeri();return true}
  if(vis('story')){try{stEnd()}catch(e){$('story').hidden=true}return true}
  if(vis('guide')){try{closeGuide()}catch(e){$('guide').hidden=true}return true}
  for(const [m,b] of MCL)if(vis(m)){const bt=b&&$(b);if(bt)bt.click();else $(m).hidden=true;return true}
  if(vis('mBack')){$('mBack').hidden=true;return true}
  if(vis('hman')&&!$('hmHow').hidden){hmHow(false);return true}
  if(vis('home')&&kGeri())return true;
  if(vis('home')&&HTAB==='uni'&&window.UNI&&UNI.geri())return true;
  if(vis('home')&&typeof HTAB!=='undefined'&&HTAB!=='home'){setTab(ustTab());return true}
  if(vis('gram')){$('grQuit').click();return true}
  if(vis('topik')&&window.TOPIK){TOPIK.geri();return true}
  for(const [sc,b] of SCR)if(vis(sc)){const go=()=>{const bt=$(b);if(bt)bt.click();else{show('home');renderHome()}};
   if(sc==='result')go();else askHome(go);return true}
  return false}
 function askHome(go){let m=$('mBack');
  if(!m){m=document.createElement('div');m.className='modal';m.id='mBack';m.innerHTML='<div class="box bkbox"><h2 id="mbT"></h2><div class="btns"><button class="primary" id="mbYes" type="button"></button><button class="secondary" id="mbNo" type="button"></button></div></div>';
   (document.querySelector('.app')||document.body).appendChild(m);m.addEventListener('click',e=>{if(e.target===m)m.hidden=true});$('mbNo').onclick=()=>{m.hidden=true}}
  $('mbT').textContent=L2('Ana sayfaya dönülsün mü?','홈으로 돌아갈까요?');$('mbYes').textContent=L2('Evet, ana sayfa','네, 홈으로');$('mbNo').textContent=L2('Hayır, devam et','아니요, 계속');
  $('mbYes').onclick=()=>{m.hidden=true;go()};m.hidden=false}
 // Chrome, kullanıcı dokunmadan eklenen geçmiş kayıtlarını geri tuşunda atlar: kaydı yalnızca dokunuş/tuş anında ekle
 // her dokunuşta geride 2 kayıt hazır tutulur (ör. geri → "ana sayfa?" sorusu → geri → soruyu kapat)
 let armT=null;const dep=()=>(history.state&&history.state.dg)||0;const arm=()=>{try{let k=dep();while(k<2)history.pushState({dg:++k},'')}catch(e){}};
 // dokunmatikte kullanıcı etkinliği parmak kalkınca (pointerup/touchend) başlar; pointerdown/touchstart'ta eklenen kayıt yine atlanır
 ['pointerup','touchend','click','keydown','mousedown'].forEach(ev=>addEventListener(ev,()=>{if(!navigator.userActivation||navigator.userActivation.isActive)arm()},{capture:true,passive:true}));
 addEventListener('popstate',()=>{
  if(backStep())return;
  // ana sayfa: ilk basışta uyar; 2 sn içinde tekrar basılırsa uygulamadan çıkılır
  if(armT){clearTimeout(armT);armT=null;try{document.querySelector('.bktoast').remove()}catch(e){}history.back();return}
  const tt=document.createElement('div');tt.className='bktoast';tt.textContent=L2('Çıkmak için tekrar geri bas','한 번 더 누르면 종료돼요');document.body.appendChild(tt);
  armT=setTimeout(()=>{armT=null;tt.remove()},2000)});
}
// ---------- Google hesabı ile kayıt (isteğe bağlı) · Google 로그인 기록 저장 ----------
// config.js → cloudLive:true olana kadar gizli. Denemek için adrese ?cloud=1 (kapatmak için ?cloud=0) eklenir; o tarayıcıda kalır.
const CL=(()=>{const G='tr',FL='deongiCloud',T=L2;
 try{const m=location.search.match(/[?&]cloud=([01])/);if(m)localStorage.setItem(FL+'Test',m[1]);const h=location.search.match(/[?&]hesap=([01])/);if(h)localStorage.setItem('dgHesapTest',h[1])}catch(e){}
 const on=()=>!!(window.SITE_CONFIG&&SITE_CONFIG.cloudLive)||lsGet(FL+'Test')==='1',signed=()=>lsGet(FL)==='1',mark=v=>{try{v?localStorage.setItem(FL,'1'):localStorage.removeItem(FL)}catch(e){}};
 // cihaza özel ayarlar ve eşitleme bilgileri buluta karışmaz
 const LOC=['voice','vol','music','rate','sfx','auto','lang','timer','size','lv','unit','gdMute','a0tab','gnMode','gnV','gnC','goal','uni'],META=['rev','cu','cv','ch','noRest'];
 const prog=o=>{const r={};for(const k of Object.keys(o).sort())if(!LOC.includes(k)&&!META.includes(k))r[k]=o[k];return r};
 const sum=o=>{const t=JSON.stringify(prog(o));let x=2166136261,y=5381;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);x=Math.imul(x^c,16777619);y=Math.imul(y,33)+c|0}return(x>>>0).toString(36)+(y>>>0).toString(36)};
 const has=o=>(+o.xp||0)>0||Object.keys(o.mem||{}).length>0||(o.retry||[]).length>0||Object.keys(o.a0||{}).length>0;
 const b64=u=>{let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(t)},un=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
 async function pack(o){const js=JSON.stringify(prog(o));if(typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined')try{return'1'+b64(new Uint8Array(await new Response(new Blob([js]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()))}catch(e){}return'0'+js}
 async function unpack(t){if(t[0]==='0')return JSON.parse(t.slice(1));if(typeof DecompressionStream==='undefined')throw new Error('old-browser');return JSON.parse(await new Response(new Blob([un(t.slice(1))]).stream().pipeThrough(new DecompressionStream('deflate'))).text())}
 // iki cihazdaki kaydı birleştir: hiçbir ilerleme kaybolmaz, aynı kelime iki kez sayılmaz
 function merge(a,b){a=xpGoc({...a});b=xpGoc({...b});const[x,y]=(+b.xp||0)>(+a.xp||0)?[b,a]:[a,b],r={...y,...x},mx=k=>{r[k]=Math.max(+x[k]||0,+y[k]||0)};
  ['xp','level','tsec','best','gqn','gqp','hmw'].forEach(mx);r.level=Math.max(1,r.level);
  r.mem={};for(const o of[y.mem||{},x.mem||{}])for(const k in o){const p=r.mem[k]||{c:0,w:0};r.mem[k]={...p,...o[k],c:Math.max(p.c||0,o[k].c||0),w:Math.max(p.w||0,o[k].w||0)}}
  for(const n of['a0','sy'])if(x[n]||y[n]){const p=x[n],q=y[n];r[n]={...q,...p};for(const k in q||{})if(p&&typeof p[k]==='number'&&typeof q[k]==='number')r[n][k]=Math.max(p[k],q[k])}
  for(const n of['days','act','ntcSeen','retry'])r[n]=[...new Set([...(x[n]||[]),...(y[n]||[])])];r.days.sort((p,q)=>p-q);r.act.sort((p,q)=>p-q);r.retry=r.retry.slice(-200);r.rq={...(y.rq||{}),...(x.rq||{})};
  const late=n=>{const p=x[n],q=y[n];r[n]=!p?q:!q?p:(q.d||0)>(p.d||0)?q:p};['gq','hm','dd'].forEach(late);if(x.dd&&y.dd&&x.dd.d===y.dd.d)r.dd={d:x.dd.d,n:Math.max(x.dd.n,y.dd.n)};
  if(x.hm&&y.hm&&x.hm.d===y.hm.d&&y.hm.done)r.hm=y.hm;r.since=Math.min(x.since||1e9,y.since||1e9);if(r.since===1e9)delete r.since;
  for(const n of['name','pet','route','branch'])r[n]=x[n]||((n==='name'||!x.pet||x.pet===y.pet)?y[n]:'')||'';for(const n of['named','storySeen','guideSeen'])if(x[n]||y[n])r[n]=true;if(x.kk&&y.kk)r.kk={...y.kk,...x.kk,k:[...new Set([...(x.kk.k||[]),...(y.kk.k||[])])],r:Math.min(x.kk.r||1e9,y.kk.r||1e9)};if(r.xp>0)delete r.wiped;return prog(r)}
 function put(p){const keep={};for(const k of[...LOC,...META])if(k in S)keep[k]=S[k];for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(S_DEF),p,keep);if(!S.autoMig){S.auto=false;S.autoMig=1}
  S.retry=(S.retry||[]).filter(id=>BYID.has(id));for(const k of['days','act'])if(!Array.isArray(S[k]))S[k]=[];S.mem=S.mem||{};S.rq=S.rq||{};S.tsec=+S.tsec||0;if(!S.since)S.since=dayNo();S.level=Math.max(S.level||1,levelOf(S.xp))}
 let M=null,mod=null,busy=null,last=0,tm=null,err='',at=0;
 const load=()=>M||(M=import(CLOUD_URL).then(m=>mod=m).catch(e=>{M=null;throw e}));
 // 게임 중에는 화면의 기록을 바꾸지 않는다 (저장만 하고, 홈에 돌아오면 받아 온다)
 const idle=()=>!$('home').hidden&&$('mLv').hidden;
 async function run(force){if(!on()||!signed()||navigator.onLine===false)return;const m=await load(),u=m.user();if(!u){mark(false);ui();return}
  syncRec();
  // 이 폰의 기록이 다른 계정 것이면 섞지 않는다
  if(S.cu&&S.cu!==u.uid){let c=null;await m.tx(G,x=>{c=x;return null});if(has(S))await DBK.put(true);
   const use=!c&&has(S)&&confirm(T('Bu telefondaki kayıt başka bir hesaba ait. Bu hesapta da aynı kayıtla devam edilsin mi?\n(İptal: sıfırdan başla)','이 폰의 기록은 다른 계정의 기록이에요. 이 계정에서도 이어서 쓸까요?\n(취소: 새로 시작)'));
   if(!use)put({storySeen:true,guideSeen:true});S.cu=u.uid;S.cv=0;S.ch=use?'':sum(S);save()}
  const free=idle();let snap,res,adopt=false;
  const out=await m.tx(G,async c=>{snap=sum(S);adopt=false;res=null;const dirty=snap!==S.ch,v=c?+c.v||0:0;
   if(c&&v!==(+S.cv||0)){if(!free&&!force)return null;const p=await unpack(c.data),use=dirty&&has(S);res=use?merge(prog(S),p):p;adopt=true;if(!use||sum(res)===sum(p))return null}
   else if(!dirty&&c)return null;else{if(!c&&!has(S))return null;res=prog(S)}
   return{v:v+1,rev:S.rev,xp:+res.xp||0,level:+res.level||1,data:await pack(res)}}).then(o=>o);
  let v=out?out.v:null;if(v===null&&adopt){let c=null;await m.tx(G,x=>{c=x;return null});if(!c)return;v=c.v;res=await unpack(c.data)}
  if(adopt){if(has(S)&&sum(S)!==sum(res))await DBK.put(true);const same=sum(S)===snap,h=sum(res);put(same?res:merge(prog(S),res));S.ch=h;S.cv=v;S.cu=u.uid;save();try{renderHome()}catch(e){}}
  else if(out){S.ch=snap;S.cv=v;S.cu=u.uid;save()}
  else if(!S.cu){S.cu=u.uid;save()}
  at=Date.now();err=''}
 function sync(force){if(busy)return busy;last=Date.now();clearTimeout(tm);tm=null;return busy=run(force).catch(e=>{err=String(e&&(e.code||e.message)||e)}).finally(()=>{busy=null;ui();webGun()})}
 CL_soon=()=>{if(busy||tm||!on()||!signed())return;tm=setTimeout(()=>{tm=null;if(sum(S)!==S.ch)sync()},Math.max(15e3,last+3e5-Date.now()))};
 document.addEventListener('visibilitychange',()=>{if(!on()||!signed())return;if(document.hidden){if(mod&&Date.now()-last>3e4&&sum(S)!==S.ch)sync()}else if(Date.now()-last>6e4)sync()});
 addEventListener('online',()=>{if(signed())sync()});
 const say=e=>{const c=String(e&&(e.code||e.message)||e);return/popup-closed|cancelled-popup|user-cancelled/.test(c)?T('Giriş tamamlanmadı.','로그인을 마치지 않았어요.'):/popup-blocked/.test(c)?T('Giriş penceresi engellendi. Tekrar dene.','로그인 창이 막혔어요. 다시 눌러 주세요.'):/network|fetch|import/i.test(c)?T('İnternet bağlantını kontrol et.','인터넷 연결을 확인해 주세요.'):T('Bir sorun oluştu: ','문제가 생겼어요: ')+c.slice(0,60)};
 function chip(){$('clSet').hidden=!on();$('clH').textContent=T('Hesap','계정');$('bCloud').textContent=signed()?T('👤 Hesabımı yönet','👤 내 계정 관리'):T('☁️ Google ile kaydet','☁️ Google로 기록 저장');$('bOut').textContent=T('Çıkış yap','로그아웃');$('bDel').textContent=T('Hesabı sil','계정 삭제');$('clSt').textContent=T('☁️ Kaydın Google hesabına kaydediliyor.','☁️ 기록을 Google 계정에 저장하고 있어요.');$('bOut').hidden=$('bDel').hidden=$('clSt').hidden=!signed()}
 function ui(){chip();if($('mCl').hidden)return;webYaz();const u=mod&&mod.user(),s=signed();
  $('clT').textContent=s?T('Hesabım','내 계정'):T('Google ile kaydet','Google로 기록 저장');$('clOut').hidden=s;$('clIn').hidden=!s;
  $('clP').innerHTML=T('Giriş yaparsan kaydın Google hesabına bağlanır. Telefon değiştirsen de kaldığın yerden devam edersin.','로그인하면 기록이 Google 계정에 저장돼요. 폰을 바꿔도 이어서 할 수 있어요.');
  $('clL').innerHTML=T('<li>Bu telefondaki kaydın silinmez, hesabınla birleşir.</li><li>Google\'dan adın, e-postan ve profil fotoğrafı bağlantın alınır; yalnızca giriş için kullanılır.</li><li>Öğrenme kaydın <b>Almanya\'daki</b> Google Firebase sunucusunda saklanır.</li><li>İstediğin zaman hesabını ve kaydını silebilirsin.</li><li>14 yaşından küçükler giriş yapamaz. 14–17 yaşındaysan velinden izin al.</li>','<li>이 폰의 기록은 지워지지 않고 계정 기록과 합쳐져요.</li><li>Google에서 이름, 이메일, 프로필 사진 주소를 받고 로그인에만 써요.</li><li>학습 기록은 <b>독일에 있는</b> Google Firebase 서버에 저장돼요.</li><li>언제든지 계정과 기록을 지울 수 있어요.</li><li>14세 미만은 로그인할 수 없어요. 14~17세는 보호자에게 허락을 받아 주세요.</li>');
  $('clGo').textContent=T('Google ile devam et','Google로 계속하기');$('clRdT').innerHTML=T('<a href="privacy.html#tr" target="_blank" rel="noopener">Gizlilik Politikası</a>\'nı okudum.','<a href="privacy.html#ko" target="_blank" rel="noopener">개인정보처리방침</a>을 읽었어요.');$('clOkT').textContent=T('Adımın, e-postamın, profil fotoğrafı bağlantımın ve öğrenme kaydımın Google Firebase\'in yurt dışındaki sunucularında (kayıt Almanya\'da, giriş ABD dahil başka ülkelerde) işlenmesine açıkça rıza veriyorum.','내 이름, 이메일, 프로필 사진 주소, 학습 기록을 해외에 있는 Google Firebase 서버(기록은 독일, 로그인은 미국 등)에서 처리하는 것에 동의해요.');if(!busyGo)$('clGo').disabled=!mod||!$('clRd').checked||!$('clOk').checked;
  $('clWho').textContent=u?u.email||'':'';$('clAt').textContent=err?T('Son kayıt başarısız. Tekrar denenecek.','마지막 저장에 실패했어요. 다시 시도할게요.')+' ('+err.slice(0,40)+')':at?T('Kaydedildi ✓ ','저장했어요 ✓ ')+new Date(at).toLocaleTimeString(S.lang==='ko'?'ko-KR':'tr-TR',{hour:'2-digit',minute:'2-digit'}):T('Kaydediliyor…','저장하는 중…');
  $('clNow').textContent=T('Şimdi kaydet','지금 저장');$('clBye').textContent=T('Çıkış yap','로그아웃');$('clDel').textContent=T('Hesabı ve buluttaki kaydı sil','계정과 저장된 기록 삭제');$('clClose').textContent=T('Kapat','닫기')}
 // deongi.com üyeliği: aynı Google hesabı → web sitesindeki üyelik türü. Yalnızca hesap penceresi açıkken sorulur
 let web=null,webU='';const webOn=()=>!!((window.SITE_CONFIG||{}).hesapUrl&&((window.SITE_CONFIG||{}).hesapLive||lsGet('dgHesapTest')==='1'));
 async function webSor(){if(!webOn()||!mod||!mod.user())return;webT=Date.now();const u=mod.user().uid;if(webU!==u){web=null;webU=u}webYaz();
  try{const c=new AbortController(),z=setTimeout(()=>c.abort(),9e3),r=await fetch(SITE_CONFIG.hesapUrl,{method:'POST',body:new URLSearchParams({t:await mod.token()}),credentials:'omit',signal:c.signal});clearTimeout(z);const j=r.ok?await r.json():{hata:1};if(mod.user()&&mod.user().uid===u){web=j;if(!j.hata){try{localStorage.setItem('dgUyeSor',u+' '+Date.now())}catch(e){}try{const d=await CP.uyeAc(u,j);if(d)yenile()}catch(e){}}}}catch(e){web={hata:1}}webYaz()}
 // Premium açılınca ya da kapanınca: oyunun ortasında değil, ana ekran boşken yeniden açılır
 let webT=0,yT=0;function yenile(){if(yT)return;yT=setInterval(()=>{const it=$('intro');if(document.hidden||!idle()||(it&&!it.hidden&&it.isConnected)||document.querySelector('.modal:not([hidden]):not(#mCl)')||(window.CR&&CR.on)||busy||busyGo)return;clearInterval(yT);save();location.reload()},1500)}
 // günde bir kez (uygulama açılınca) sessizce sorulur
 const webGun=()=>{if(!webOn()||!signed()||navigator.onLine===false||!mod||!mod.user()||Date.now()-webT<6e5)return;const[a,b]=(lsGet('dgUyeSor')||'').split(' ');if(a===mod.user().uid&&Date.now()-b<20*36e5)return;webSor()};
 function webYaz(){let p=$('clWeb');if(!webOn()||!signed()){if(p)p.hidden=true;return}if(!p){p=document.createElement('p');p.id='clWeb';p.setAttribute('role','status');p.style.cssText='margin:8px 0 12px;font-weight:700';$('clAt').insertAdjacentElement('afterend',p)}p.hidden=false;
  p.textContent=!web?T('deongi.com üyeliğin kontrol ediliyor…','홈페이지 회원 정보를 확인하고 있어요…'):web.hata?T('deongi.com üyeliğin şu an kontrol edilemedi.','지금은 홈페이지 회원 정보를 확인하지 못했어요.'):!web.uye?T('Bu hesapla deongi.com üyeliğin yok.','이 계정으로 가입한 홈페이지 회원이 없어요.'):'deongi.com: '+(web.tur==='ucretli'?T('Premium üye','프리미엄 회원')+(web.bitis?' · '+web.bitis.split('-').reverse().join('.'):''):T('Ücretsiz üye','무료 회원'))}
 var busyGo=0;$('clRd').onchange=$('clOk').onchange=()=>ui();
 const msg=t=>{$('clMsg').textContent=t||''},lock=async(b,f)=>{if(b.disabled)return;b.disabled=true;b.classList.add('bekle');if(b.id==='clGo')busyGo=1;msg('');try{await f()}catch(e){msg(say(e))}finally{b.disabled=!1;b.classList.remove('bekle');busyGo=0;ui()}};
 function open(){$('mCl').hidden=false;msg('');$('clRd').checked=$('clOk').checked=false;ui();load().then(()=>{ui();if(signed()){sync();webSor()}ui()}).catch(e=>msg(say(e)))}
 $('bCloud').onclick=open;
 // 설정에서 바로 로그아웃·계정 삭제. 삭제는 Google 확인 창이 막히지 않게, 준비가 끝났을 때만 누른 자리에서 바로 이어 간다
 $('bOut').onclick=async()=>{open();try{await load()}catch(e){return}if(mod.user())$('clBye').click()};
 $('bDel').onclick=()=>{if(mod&&mod.user()){$('mCl').hidden=false;msg('');ui();$('clDel').click()}else{open();msg(T('Silmek için "Hesabı ve buluttaki kaydı sil" düğmesine dokun.','지우려면 "계정과 저장된 기록 삭제"를 눌러 주세요.'))}};
$('clClose').onclick=()=>{$('mCl').hidden=true};
 $('clGo').onclick=()=>lock($('clGo'),async()=>{const p=mod.signIn(S.lang);await p;mark(true);ui();webSor();await sync(true);renderHome();if(!err)msg(T('Hazır! Kaydın artık hesabında 🌱','완료! 이제 기록이 계정에 저장돼요 🌱'))});
 $('clNow').onclick=()=>lock($('clNow'),()=>sync(true));
 $('clBye').onclick=()=>lock($('clBye'),async()=>{await sync(true);if(err&&!confirm(T('Son ilerlemen hesaba kaydedilemedi. Yine de çıkılsın mı?','마지막 기록을 계정에 저장하지 못했어요. 그래도 로그아웃할까요?')))return;await mod.signOut();mark(false);at=0;if(CP.uyeSil())yenile();msg(T('Çıkış yapıldı. Kaydın bu telefonda duruyor.','로그아웃했어요. 이 폰의 기록은 그대로 있어요.'))});
 $('clDel').onclick=()=>{if(!confirm(T('Hesabın ve buluttaki kaydın kalıcı olarak silinecek. Bu telefondaki kayıt kalır. Silinsin mi?','계정과 서버에 저장된 기록이 완전히 삭제돼요. 이 폰의 기록은 남아요. 삭제할까요?')))return;
  lock($('clDel'),async()=>{if(busy)await busy;mark(false);try{await mod.removeAccount()}catch(e){if(mod.user())mark(true);throw e}if(CP.uyeSil())yenile();delete S.cu;delete S.cv;delete S.ch;save();at=0;msg(T('Hesabın ve buluttaki kaydın silindi.','계정과 저장된 기록을 삭제했어요.'))})};
 if(on()&&signed())setTimeout(()=>sync(),1500);
 // 로그인 권유: 기록이 있는 사람은 앱을 열 때, 새 사용자는 첫 게임을 마치고 홈에 돌아왔을 때. 최대 2번(7일 간격), 언제든 건너뛸 수 있다
 const AK=FL+'Ask',asked=()=>{try{return JSON.parse(lsGet(AK))||{n:0,t:0}}catch(e){return{n:0,t:0}}};
 const canAsk=()=>{const a=asked();return on()&&!signed()&&!inApp&&navigator.onLine!==false&&has(S)&&a.n<2&&(!a.n||Date.now()-a.t>7*864e5)};
 let arm=has(S),calm=0,wasRes=false;
 setInterval(()=>{if(!$('result').hidden){wasRes=true;return}if(wasRes&&!$('home').hidden){wasRes=false;arm=true;calm=0}
  if(!arm||document.hidden)return;if(!chReady()||(typeof chPending!=='undefined'&&chPending)){calm=0;return}if(++calm<3)return;arm=false;if(!canAsk())return;
  const a=asked();try{localStorage.setItem(AK,JSON.stringify({n:a.n+1,t:Date.now()}))}catch(e){return}
  $('caT').textContent=T('Kaydını güvene alalım mı?','기록을 안전하게 저장할까요?');$('caP').textContent=T('Telefon değiştirsen de kaldığın yerden devam edersin.','폰을 바꿔도 이어서 할 수 있어요.');
  $('caGo').textContent=T('Google ile devam et','Google로 계속하기');$('caNo').textContent=T('Daha sonra','나중에 하기');$('caS').textContent=T('İstediğin zaman: Ayarlar → Hesap','언제든지 설정 → 계정에서 할 수 있어요');$('cheer').classList.remove('show');$('mAsk').hidden=false},1000);
 $('caNo').onclick=()=>{$('mAsk').hidden=true};$('caGo').onclick=()=>{$('mAsk').hidden=true;open()};
 return{open,chip,sync,merge,on}})();
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller,t0=Date.now();let pend=false,done=false;const go=()=>{if(done)return;done=true;location.reload()};
 /* 첫 화면에 가만히 있을 때만 새로 엶: 게임·테스트 중이면 기다림 */const bos=()=>{if(!introDone)return true;const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return !!(e&&e.closest('#home'))&&!ONB.busy()};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;if((!introDone&&Date.now()-t0<12000)||(document.hidden&&bos()))go();else pend=true});
 document.addEventListener('visibilitychange',()=>{if(pend&&document.hidden&&bos())go()});
 navigator.serviceWorker.register('sw.js').then(r=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{})}

// ---------- resmi büyüt: 사자성어/속담/관용구 resmine dokununca büyük açılır; sorudaki süre durur ----------
{let zt=0,zs=null;const zc=()=>{const m=$('mPic');if(!m||m.hidden)return;m.hidden=true;m.innerHTML='';if(zs&&zs===state&&state.phase==='zoom'){state.phase='q';state.deadline+=performance.now()-zt}zs=null};window.picClose=zc;
 const zo=(src,ko)=>{if(!src||!src.innerHTML)return;let m=$('mPic');if(!m){m=document.createElement('div');m.className='modal';m.id='mPic';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');(document.querySelector('.app')||document.body).appendChild(m);m.addEventListener('click',e=>{const p=e.target.closest('.pzi');if(!p){zc();return}const q=p.getBoundingClientRect(),fx=(e.clientX-q.left)/q.width,fy=(e.clientY-q.top)/q.height,on=p.classList.toggle('on');p.parentNode.classList.toggle('z2',on);if(on){p.scrollLeft=p.scrollWidth*fx-p.clientWidth/2;p.scrollTop=p.scrollHeight*fy-p.clientHeight/2}})}
  m.setAttribute('aria-label',ko);m.innerHTML=`<div class="pzb"><div class="pzi">${src.innerHTML}</div><b lang="ko">${esc(ko)}</b><small>${L2('Daha da büyütmek için resme bir daha dokun','그림을 한 번 더 누르면 더 커져요')}</small><button type="button" class="pzx" aria-label="${L2('Kapat','닫기')}">×</button></div>`;m.hidden=false;m.querySelector('.pzx').focus({preventScroll:true});
  if(state&&state.phase==='q'&&!$('game').hidden){zs=state;zt=performance.now();state.phase='zoom'}};
 const zb=(id,ok,ko)=>{const el=$(id);el.classList.add('pzt');el.removeAttribute('aria-hidden');el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',L2('Resmi büyüt','그림 크게 보기'));const f=e=>{if(!ok())return;e.stopPropagation();e.preventDefault();zo(el,ko())};el.addEventListener('click',f);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')f(e)})};
 zb('qPic',()=>state&&(state.phase==='q'||state.phase==='fb'),()=>sayText(state.entry));zb('cPic',()=>deck,()=>sayText(deck.list[deck.i]));zb('yPic',()=>YZ&&$('yPic').classList.contains('ycomic'),()=>YZ.cur?YZ.cur.word:'');
 document.addEventListener('keydown',e=>{const m=$('mPic');if(!m||m.hidden)return;if(e.key==='Escape'||e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();zc()}},true)}
// ---------- logoya uzun basınca: balonlu Deongi (sürpriz; tanıtılmaz) ----------
function DEONGI_BALON(o){ // 덩이가 풍선을 타고 날아감 (로고를 길게 누르면)
 if(document.querySelector('.dgegg'))return;
 var still=matchMedia('(prefers-reduced-motion:reduce)').matches,N='http://www.w3.org/2000/svg',d=document.createElement('div');d.className='dgegg';d.setAttribute('aria-hidden','true');
 function bl(x,y,c,k){return '<g transform="translate('+x+' '+y+') rotate('+k+')"><path d="M0 34C-24 14 -26 -24 0 -26C26 -24 24 14 0 34Z" fill="'+c+'"/><path d="M-5 40L0 33L5 40Z" fill="'+c+'"/><path d="M-11 -12Q-9 -19 -3 -20" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/></g>'}
 var A='<path d="M91 96C52 107 48 152 67 177C87 201 121 178 126 148C128 124 110 103 91 96Z" fill="#8a6a40"/><path d="M91 100C56 110 53 151 70 174C88 196 117 176 121 148C123 126 107 106 91 100Z" fill="#b89360"/><path d="M84 106C66 118 60 140 66 158Q72 130 92 108Z" fill="#d4b383" opacity=".8"/><path d="M92 108Q71 147 85 174" stroke="#ead3a8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M108 126l10 6M104 166l9 -8" stroke="#8a6a40" stroke-width="1.6" stroke-linecap="round" opacity=".6"/><g class="dgz"><circle cx="80" cy="144" r="3" fill="#38442d"/><circle cx="100" cy="144" r="3" fill="#38442d"/></g><ellipse cx="70" cy="153" rx="6" ry="3.5" fill="#eaa28d" opacity=".8"/><ellipse cx="110" cy="153" rx="6" ry="3.5" fill="#eaa28d" opacity=".8"/><path d="M82 164q8 11 16 0Z" fill="#79473f"/><g class="dgb"><path d="M90 153C84.2 149 75 149 68.1 153C63.5 156 59 156 56.6 151C54.3 157 59 163 68.1 162C76.2 161 84.2 159 90 158ZM90 153C95.7 149 105 149 111.8 153C116.4 156 121 156 123.3 151C125.6 157 121 163 111.8 162C103.8 161 95.7 159 90 158Z" fill="#3a2a1f"/></g>';
 d.innerHTML='<div class="dgu"><p>'+o.a+'</p><svg xmlns="'+N+'" viewBox="0 0 180 230"><g fill="none" stroke="#7c8aa3" stroke-width="1.6"><path d="M48 72Q60 110 91 130"/><path d="M92 54V130"/><path d="M136 74Q122 110 91 130"/></g>'+bl(48,38,'#d8202f',-10)+bl(136,40,'#0b4da2',10)+bl(92,28,'#f6c94a',0)+'<g transform="translate(0 32)">'+A+'</g></svg></div>';
 for(var i=0;i<(still?0:9);i++){var b=document.createElementNS(N,'svg');b.setAttribute('viewBox','-30 -30 60 76');b.setAttribute('class','dgk');b.innerHTML=bl(0,0,['#d8202f','#0b4da2','#f6c94a','#7ab4e6'][i%4],0);b.style.cssText='left:'+(4+i*11)+'%;width:'+(22+i*7%18)+'px;animation-delay:'+(i*37%10/8)+'s';d.appendChild(b)}
 document.body.appendChild(d);setTimeout(function(){d.remove()},still?2600:6200)}
function DEONGI_UZUN(el,cb){ // 0.65초 동안 누르면 cb. 손가락이 움직이면 취소
 var t=0,p=null,ok=false;function x(){clearTimeout(t);t=0;el.classList.remove('dgbas')}
 el.addEventListener('pointerdown',function(e){if(e.button)return;ok=false;p=[e.clientX,e.clientY];x();el.classList.add('dgbas');t=setTimeout(function(){x();ok=true;cb()},650)});
 el.addEventListener('pointermove',function(e){if(t&&Math.hypot(e.clientX-p[0],e.clientY-p[1])>12)x()});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){el.addEventListener(n,x)});
 el.addEventListener('contextmenu',function(e){e.preventDefault()});el.addEventListener('dragstart',function(e){e.preventDefault()});
 el.addEventListener('click',function(e){if(ok){ok=false;e.preventDefault();e.stopPropagation()}},true)}
DEONGI_UZUN($('brandL'),()=>{try{BGM.sfx('ok')}catch(e){}DEONGI_BALON({a:L2('Sırrımı buldun!','비밀을 찾았네요!')})});
// ---------- 구글 플레이 평가 부탁: 플레이에서 받은 앱에서만, 게임 5판 뒤 첫 화면으로 돌아왔을 때 ----------
// 규칙: 만족도를 먼저 묻지 않고, 별점을 정해 주지 않고, 보상을 주지 않음. 「나중에」는 14일과 5판 뒤 한 번만 더. 시험: 주소 끝에 ?puan=1
const PUAN=(()=>{const K='dgPuan',N=5,GUN=14*864e5,force=/[?&]puan=1/.test(location.search),C=window.SITE_CONFIG||{},url=C.storeUrl||'';
 const get=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}},put=o=>{try{localStorage.setItem(K,JSON.stringify(o));return true}catch(e){return false}};
 const play=()=>{if(force)return true;try{return sessionStorage.getItem('twa')==='1'}catch(e){return false}};
 const oyun=()=>{const o=get();if(o.ok)return;o.g=(o.g||0)+1;put(o)};
 const ready=()=>{const o=get();if(!C.playLive||!url||!play()||o.ok||(o.n||0)>=2||(o.g||0)<N||navigator.onLine===false)return false;if(o.t&&Date.now()-o.t<GUN)return false;
  try{const q=JSON.parse(localStorage.getItem('dgAskSeen')||'0');if(Date.now()-q<6e5)return false}catch(e){}return true};
 let was=false,calm=0,arm=false,m=null;
 let NAT=false;try{const v=+((location.search.match(/[?&]app=(\d+)/)||[])[1]||0);if(v)sessionStorage.setItem('dgApp',v);NAT=play()&&(v||+sessionStorage.getItem('dgApp')||0)>=100}catch(e){}
 const nat=()=>{const o=get();o.n=(o.n||0)+1;o.t=Date.now();o.g=0;if(put(o))PUAN.git('intent://degerlendir#Intent;scheme=deongi;package=com.jindamlab.deongi;end')};
 const kapat=()=>{if(m)m.hidden=true};
 const ac=()=>{const o=get();o.n=(o.n||0)+1;o.t=Date.now();o.g=0;if(!put(o))return;
  if(!m){m=document.createElement('div');m.className='modal';m.id='mPuan';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','puT');(document.querySelector('.app')||document.body).appendChild(m);
   m.addEventListener('click',e=>{if(e.target===m||e.target.closest('#puNo'))kapat();else if(e.target.closest('#puGo')){const q=get();q.ok=1;put(q);kapat();
    const id=(url.match(/[?&]id=([\w.]+)/)||[])[1];if(id&&/Android/i.test(navigator.userAgent))location.href='intent://details?id='+id+'#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url='+encodeURIComponent(url)+';end';else window.open(url,'_blank','noopener')}});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)kapat()})}
  m.innerHTML=`<div class="box" tabindex="-1" style="text-align:center;word-break:keep-all;text-wrap:balance;outline:none"><img src="icons/icon-192.png?v=3" alt="" width="84" height="84" style="border-radius:20px;display:block;margin:2px auto 12px"><h2 id="puT">${L2('Deongi’yi Google Play’de değerlendir','구글 플레이에 평가를 남겨 주세요')}</h2><p style="margin:6px 0 14px">${L2('Düşünceni yazarsan uygulamayı ona göre geliştiririz.','의견을 남겨 주시면 앱을 고치는 데 큰 도움이 돼요.')}</p><button class="primary" id="puGo" type="button">${L2('Google Play’i aç','구글 플레이 열기')}</button><button class="secondary" id="puNo" type="button" style="margin-top:8px">${L2('Daha sonra','나중에')}</button></div>`;
  $('cheer').classList.remove('show');m.hidden=false;m.firstChild.focus({preventScroll:true})};
 setInterval(()=>{let bitti=false;try{bitti=!$('result').hidden||(CR.on&&!$('crOv').hidden&&CR.ovLast&&CR.ovLast[0]==='end')||!!(HM&&HM.done&&HM.show&&!HM.restored)}catch(e){}
  if(bitti&&!was)oyun();was=bitti;if(bitti||$('home').hidden)arm=true;
  if(!$('mAsk').hidden)try{localStorage.setItem('dgAskSeen',''+Date.now())}catch(e){}
  if(NAT){if(!arm||document.hidden||$('home').hidden||bitti||!$('mAsk').hidden)return;arm=false;if(ready()&&navigator.userActivation&&navigator.userActivation.isActive)nat();return} // yeni kurulum dosyası (app=100+): Google'ın kendi değerlendirme penceresi
  if(!arm||document.hidden)return;if(!chReady()||(typeof chPending!=='undefined'&&chPending)){calm=0;return}if(++calm<5)return;calm=0;arm=false;if(ready())ac()},1000);
 return{oyun,ac,get,git:u=>{location.href=u}}})();
/* 앱 준비 끝: 그 전에 시작을 눌러 둔 사람은 여기서 들어감 (index.html 의 ILK_HAZIR) */
if(window.ILK_HAZIR)ILK_HAZIR(closeIntro);
}
