/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 한국 이야기 배경도 풍경(manzara.js)과 같은 그림체로.
 * 캐릭터(덩이·식물·고양이·사람)에는 검은 테두리를 두르지 않음: 너무 두껍다고 사용자가 빼기로 함(2026-12-27) */
(function(){if(!window.DSC||!window.MANZARA)return;
 var kor=DSC.koreaSVG;DSC.koreaSVG=function(w,ek){var v=MANZARA.murekkep(kor.call(DSC,w,'')),j=v.lastIndexOf('</svg>');return v.slice(0,j)+(ek||'')+v.slice(j)}})();
