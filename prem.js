/* © 2026 JINDAM LANGUAGE LAB (WONJU) · Kupon ile açılan tam paket (쿠폰으로 여는 전체 팩) */
/* Kod girilince şifreli paket çözülür ve bu cihazda saklanır; süre bitince kendiliğinden kapanır */
(function(){
 var KEY='dgPrem',now=Date.now(),rec=null;
 try{rec=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 window.PREM_INFO=rec?{t:rec.t,exp:rec.exp,code:rec.code,bit:rec.bit||'',expired:rec.exp<=now}:null;
 if(!rec||rec.exp<=now||!rec.data)return;
 var P;try{P=JSON.parse(rec.data)}catch(e){return}
 // eski paketlerdeki resimler artık ayrı dosyada: yer açmak için sil
 if(P.pics){delete P.pics;try{rec.data=JSON.stringify(P);localStorage.setItem(KEY,JSON.stringify(rec))}catch(e){}}
 window.PREM=P;window.PREM_K=rec.k||null;
 var names={SAJA:['Dörtlü deyimler (사자성어)','사자성어'],SOKDAM:['Atasözleri (속담)','속담'],GWAN:['Deyimler (관용구)','관용구'],ONO:['Yansıma sözler (의성어·의태어)','의성어·의태어'],TOPIK1:['TOPIK Ⅰ','TOPIK Ⅰ'],TOPIK2:['TOPIK Ⅱ','TOPIK Ⅱ'],HANJA:['Hanca (漢字)','한자 (漢字)']};
 (window.LEVELS||[]).forEach(function(L){if(P.lv&&P.lv[L.id]){L.text=P.lv[L.id];L.trial=false;L.prem=true;if(names[L.id]){L.name=names[L.id][0];L.nameKo=names[L.id][1]}}});
})();
