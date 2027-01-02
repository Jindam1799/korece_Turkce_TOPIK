/* 사이트 설정 · Site ayarları
 * contact: 비즈니스 협업 이메일 (따옴표 안에 직접 넣어 주세요)
 * kakaoOpen: 카카오톡 오픈채팅 주소 (있으면 ID 대신 이 링크로 연결)
 * asliYoutube: 아슬르 유튜브 채널 주소
 * kakao: 카카오톡 ID · instagram: 인스타그램 아이디 (@ 없이)
 */
window.SITE_CONFIG = {
  owner: 'JINDAM LANGUAGE LAB (WONJU)',
  contact: 'info@deongi.com',
  kakao: 'wj5298',
  kakaoOpen: 'https://open.kakao.com/o/szRGcEYi',
  instagram: 'deongikorece',
  youtube: 'https://www.youtube.com/@deongi-korece',   // 덩이 공식 채널
  web: 'https://deongi.com/',                          // 덩이 홈페이지
  asliYoutube: 'https://www.youtube.com/@gumguri_korean',
  // Google Play'de herkese açık yayın başlayınca true yapın: Android'de web'den açanlara "Google Play'de indir" çubuğu görünür
  // 공유 카드 QR/링크: playLive:true 이고 storeUrl 이 있으면 Google Play 페이지로, 아니면 웹에서 고양이 게임 바로 시작(#cat)
  storeUrl: 'https://play.google.com/store/apps/details?id=com.jindamlab.deongi',
  playLive: true,
  // 지붕 고양이: true = 하루 1판 무료(그다음은 광고 보고 한 판 더). 테스트 중에는 false (무제한)
  catDaily: false,
  // AI 음성(선희·지민·인준) mp3 주소. 비워 두면 선택지가 보이지 않아요. 주소에 /audio/ 가 들어가야 해요
  aiVoice: 'audio/v1',
  aiVoiceAdd: ['audio/x1','audio/x2'],   // yeni eklenen cümlelerin sesi (tools/make_audio_add.py)
  // Google 로그인 기록 저장: true로 바꾸면 모두에게 보여요. 그 전에는 주소 뒤에 ?cloud=1을 붙여 연 브라우저에서만 보여요
  cloudLive: true,
  // 홈페이지 회원과 잇기: true면 로그인한 사람의 계정 창에 deongi.com 회원 등급이 보여요. 그 전에는 주소 뒤에 ?hesap=1을 붙여 연 브라우저에서만
  hesapLive: false,
  hesapUrl: 'https://deongi.com/wp-json/deongi/v1/uyelik',
  // TOPIK 연습문제 1회: 아슬르 선생님 검수가 끝나면 true. 그 전에는 '준비 중'으로 보이고, 주소 뒤에 ?topik=1 을 붙여 연 브라우저에서만 풀 수 있음
  topikLive: true,
  // 앱에 공개한 모의고사 회차. 회차를 더 열려면 topik/번호/ 폴더를 넣고 여기에 번호를 더함 (저장소가 공개라서 유료로 할 회차는 넣지 않기)
  topikAcik: [1, 2],
  // 배우기 > 문법: A1 18개 무료(설명과 미니게임). A2부터는 나중에 유료라 준비 중으로만 보임. false 면 문법 칸이 사라짐. TOPIK 탭의 문법은 이와 따로 강의 소개
  gramA1: true,
  // 한국 유학 지도(메뉴): 일단 숨김. 말풍선은 TOPIK 이야기만. 다시 보이려면 true. 홈페이지는 덩이 설정의 '한국 유학 보이기'
  uniLive: false,
  // 레벨 테스트(15문제): 아슬르 선생님 확인이 끝나면 true. 그 전에는 '준비 중'
  seviyeLive: true,
  // 선생님이 deongi.com 검수 화면에서 고친 글을 읽어 오는 곳 (뒤에 회차 번호가 붙음)
  topikUrl: 'https://deongi.com/wp-json/deongi/v1/topik-duzelt/',
  // 첫 화면 날씨(이스탄불): 홈페이지가 30분마다 받아 둔 것을 읽음
  havaUrl: 'https://deongi.com/wp-json/deongi/v1/hava',
  // 광고: live:true로 바꾸기 전에는 아무것도 안 보여요. 켤 때는 Play Console '광고 포함'도 '예'로 바꾸세요
  //  provider: 'h5'(웹·지금 Play 앱, AdSense client 필요) 또는 'admob'(Capacitor 앱, 광고 단위 ID 필요)
  //  every: 몇 판마다 1번(1=매판) · dailyCap: 하루 최대(0=제한 없음) · graceDays: 처음 며칠은 없음 · minGapSec: 최소 간격(초) · testMode: 시험 광고
  ads: { live: false, provider: 'h5', client: '', admob: { interstitial: '', rewarded: '' }, every: 1, dailyCap: 0, graceDays: 0, minGapSec: 0, testMode: true }
};
