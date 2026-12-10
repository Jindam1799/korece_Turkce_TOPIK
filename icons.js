/* 덩이 · 그림 아이콘: 앱 안의 모든 이모지를 직접 그린 SVG로 바꿔요.
 * - 화면(DOM)의 글자 속 이모지 → <span class="ei"><svg>…</svg></span>
 * - 그림을 넣을 수 없는 곳(입력칸, 선택 목록, 캔버스 글자, 공유 문구, 제목 속성) → 이모지만 빼요
 * 새 이모지를 쓰면 아래 IC 에 그림을 추가하세요. 그림이 없는 이모지는 그냥 지워져요.
 */
(function(){
 const O='#4a3a2a';// 윤곽선
 const sv=(b,vb)=>`<svg viewBox="${vb||'0 0 24 24'}" aria-hidden="true" focusable="false">${b}</svg>`;
 const P=(d,f,s,w,x)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||1.5}" stroke-linecap="round" stroke-linejoin="round"`:''}${x||''}/>`;
 const C=(cx,cy,r,f,s,w)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||1.5}"`:''}/>`;
 const E=(cx,cy,rx,ry,f,s,w,t)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||1.5}"`:''}${t?` transform="${t}"`:''}/>`;
 const R=(x,y,w,h,r,f,s,sw)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw||1.5}"`:''}/>`;
 const heart=(f)=>P('M12 20.5C6.5 16.6 3 13.3 3 9.2 3 6.6 5 4.6 7.5 4.6c1.9 0 3.5 1.1 4.5 2.7 1-1.6 2.6-2.7 4.5-2.7 2.5 0 4.5 2 4.5 4.6 0 4.1-3.5 7.4-9 11.3z',f,O,1.4)+P('M7 8.2c.6-1 1.5-1.5 2.4-1.5',null,'#fff',1.4,' opacity=".7"');
 const star=(f,s)=>P('M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z',f||'#f5c542',s||'#a87b12',1.4);
 const leaf=(f,t)=>`<g transform="${t||''}">${P('M5 19C4 11 9 5 19 4c1 9-4 15-14 15z',f||'#7fbe5a',O,1.4)+P('M5.5 18.5C9 14 12 11 16 7.5',null,'#4e7f30',1.2)}</g>`;
 const sprout=P('M12 21v-8',null,'#4e7f30',1.8)+P('M12 13.5C11 9 7.5 7.5 3.8 8.3c.3 3.9 3.6 6.2 8.2 5.2z','#8fcf62',O,1.3)+P('M12 12.5c.6-4.6 4-6.8 8.2-6.3-.1 4.2-3.5 6.9-8.2 6.3z','#a8dc7a',O,1.3)+E(12,21.2,5,1.1,'#8a6a40');
 const seed=P('M12 3.5C6.5 5 5.4 11.8 7.6 16.6c2.3 4.7 8.1 4.9 9.9.2 1.6-4.6.2-11.3-5.5-13.3z','#b89360',O,1.4)+P('M11.6 5.5Q8.4 11.5 10.4 18',null,'#ead3a8',1.6)+C(10,12,.9,O)+C(14.2,12,.9,O)+P('M11 14.6q1.1.9 2.2 0',null,O,1);
 const sparkle=(x,y,r,f)=>P(`M${x} ${y-r}C${x+r*.18} ${y-r*.2} ${x+r*.2} ${y-r*.18} ${x+r} ${y}C${x+r*.2} ${y+r*.18} ${x+r*.18} ${y+r*.2} ${x} ${y+r}C${x-r*.18} ${y+r*.2} ${x-r*.2} ${y+r*.18} ${x-r} ${y}C${x-r*.2} ${y-r*.18} ${x-r*.18} ${y-r*.2} ${x} ${y-r}z`,f||'#f5c542','#a87b12',1);
 const drop=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0-9C3 -4 6-1 6 3a6 6 0 0 1-12 0c0-4 3-7 6-12z',f||'#6fb7e8',O,1.4/s)+P('M-2.6 2.4a3 3 0 0 0 2 2.6',null,'#fff',1.2/s,' opacity=".8"')}</g>`;
 const face=(mouth)=>C(12,12,9,'#ffd45c',O,1.4)+C(9,10.5,1.1,O)+C(15,10.5,1.1,O)+mouth+E(7.2,13.6,1.6,1,'#f29a8a')+E(16.8,13.6,1.6,1,'#f29a8a');
 const arrow=(d)=>P(d,null,'currentColor',2.2);
 const flower=(pc,cc,n)=>{let s='';const k=n||5;for(let i=0;i<k;i++){const a=i*360/k;s+=E(12,6.6,3.4,4.6,pc,O,1.2,`rotate(${a} 12 11)`)}return P('M12 15v7',null,'#4e7f30',1.8)+s+C(12,11,2.6,cc,O,1.2)};
 const IC={
  '⚔':[-40,40].map(a=>`<g transform="rotate(${a} 12 12)">${P('M10.4 2.2h3.2v12.6h-3.2z','#e4ebf3',O,.9)+P('M12 2.2v12.4',null,'#fff',.6)+P('M7.8 15h8.4',null,'#c98a3c',2.2)+P('M12 15.5v4.2',null,'#7a5232',2.2)+C(12,20.6,1.3,'#c98a3c',O,.9)}</g>`).join(''),
  '💚':heart('#5fbf6a'),
  '❤':heart('#e8564f'),
  '🎈':P('M12 3.2c-4 0-6.5 3-6.5 6.6 0 4 3.3 7.3 6.5 7.8 3.2-.5 6.5-3.8 6.5-7.8 0-3.6-2.5-6.6-6.5-6.6z','#e8564f',O,1.4)+P('M10.8 17.6h2.4l-.6 1.2h-1.2z','#c0413b',O,1)+P('M12 18.8c-1.5 1.3 1.5 2 0 3.4',null,O,1)+E(9.3,8,1.2,2.2,'#fff',null,0,'rotate(-25 9.3 8)').replace('/>',' opacity=".55"/>'),
  '🆓':R(3.5,10,17,10.5,1.4,'#5fbf6a',O,1.3)+R(2.5,7,19,4,1.2,'#7fd08a',O,1.3)+P('M12 7v13.5',null,'#f5c542',2.4)+P('M12 7C10 3.5 6.5 3.8 7 6.2 7.4 7.4 10 7 12 7zM12 7c2-3.5 5.5-3.2 5 -.8C16.6 7.4 14 7 12 7z','#f5c542',O,1.1),
  '🔊':P('M4 9.2h3.2L12 5v14l-4.8-4.2H4z','#7fa6d6',O,1.4)+P('M15 9.2a4 4 0 0 1 0 5.6M17.4 6.8a7.4 7.4 0 0 1 0 10.4',null,O,1.5),
  '🔇':P('M4 9.2h3.2L12 5v14l-4.8-4.2H4z','#b9c3d1',O,1.4)+P('M15.5 9.5l5 5M20.5 9.5l-5 5',null,'#c0413b',1.8),
  '📜':R(5,4,13,16,1.5,'#f3e2b8',O,1.3)+P('M5 4a2 2 0 0 0 0 4h2M18 20a2 2 0 0 0 0-4h-2','#e2c98f',O,1.3)+P('M8.5 9h6.5M8.5 12h6.5M8.5 15h4.5',null,'#9a7a4a',1.2),
  '🌱':sprout,
  '🌰':seed,
  '☁':P('M7 18.5h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8-1.4A4.7 4.7 0 0 0 7 18.5z','#eef4fb',O,1.4)+P('M9 15.5h7',null,'#c9d6e6',1.2),
  '💬':P('M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.8V16A2.5 2.5 0 0 1 4 13.5z','#fff',O,1.4)+C(8.6,10,1.1,'#7fa6d6')+C(12,10,1.1,'#7fa6d6')+C(15.4,10,1.1,'#7fa6d6'),
  '⚙':P('M10.4 2.8h3.2l.5 2.4 1.7.7 2-1.4 2.3 2.3-1.4 2 .7 1.7 2.4.5v3.2l-2.4.5-.7 1.7 1.4 2-2.3 2.3-2-1.4-1.7.7-.5 2.4h-3.2l-.5-2.4-1.7-.7-2 1.4-2.3-2.3 1.4-2-.7-1.7-2.4-.5v-3.2l2.4-.5.7-1.7-1.4-2 2.3-2.3 2 1.4 1.7-.7z','#aab6c6',O,1.3)+C(12,12,3,'#eef2f7',O,1.3),
  '🔒':P('M8 10.5V8a4 4 0 0 1 8 0v2.5',null,O,1.8)+R(5.5,10.5,13,10,2.2,'#f5c542',O,1.4)+C(12,15,1.4,O)+P('M12 15.5v2',null,O,1.4),
  '🎉':P('M4 20.5l4.6-12.6 8 8z','#f5c542',O,1.4)+P('M6.4 14.2l3.4 3.4M7.8 10.6l5.6 5.6',null,'#e8564f',1.3)+P('M13 7.5c.5-2 2-3 3.6-2.6M16.5 11c1.8-.6 3.4.1 4 1.4',null,'#3f8ad6',1.5)+C(14.5,3.8,1,'#e8564f')+C(20,8,1,'#5fbf6a')+C(19,3.5,.9,'#f5a742')+C(10.5,4.5,.8,'#9a6ad6'),
  '🪪':R(2.5,5,19,14,2.5,'#e9f1fb',O,1.4)+C(8.2,11,2.3,'#f0c89a',O,1.1)+P('M4.8 16.3c.6-1.8 2-2.7 3.4-2.7s2.8.9 3.4 2.7',null,O,1.1)+P('M13.5 9.5h5M13.5 12.5h5M13.5 15.5h3.5',null,'#7f93ad',1.3),
  '⭐':star(),
  '🏠':P('M3.5 11.5L12 4l8.5 7.5',null,O,1.6)+P('M5.5 10v9.5h13V10L12 4.3z','#f3e2b8',O,1.4)+P('M4 11.2L12 4.2l8 7','none','#c0503c',2.2)+R(10,13.5,4,6,.8,'#b4713e',O,1.1)+R(14.8,11.6,2.4,2.4,.3,'#8fc6ec',O,.9),
  '💾':R(4,4,16,16,2,'#4f74b8',O,1.4)+R(7.5,4,9,5.5,.6,'#dfe7f3',O,1.1)+R(13.2,5,1.8,3.2,.3,'#4f74b8')+R(7,12.5,10,6,1,'#fff',O,1.1),
  '🔥':P('M12 21c-4.2 0-7-2.8-7-6.4 0-3.5 2.4-5.2 3.6-8 .9 1.7 1.6 2.6 2.7 3 .2-3.2 1.6-5.6 4-7.1-.3 3.6 3.7 6.5 3.7 11.5 0 4-2.8 7-7 7z','#f58a3a',O,1.4)+P('M12 21c-2 0-3.3-1.4-3.3-3.2 0-2 1.6-3 2.4-4.8.8 1.3 1.6 1.7 2.4 2 .3-.8.5-1.5.4-2.3 1.4 1.2 1.7 2.6 1.7 4 0 2.4-1.6 4.3-3.6 4.3z','#ffd45c'),
  '📢':P('M3.5 10h3l9-5v14l-9-5h-3z','#f5a742',O,1.4)+P('M6.5 14l1.4 5h2.6l-1.2-5',null,O,1.3)+P('M18 9.5c1.2.6 1.8 1.5 1.8 2.5s-.6 1.9-1.8 2.5',null,O,1.5),
  '🐱':P('M4.5 4.5l4.2 3.7h6.6l4.2-3.7.2 8.5c0 4.4-3.6 7.3-7.7 7.3S4.3 17.4 4.3 13z','#f4a052',O,1.4)+P('M10.7 8.8l.4 2.2M13.3 8.8l-.4 2.2',null,'#c86a28',1.3)+E(9,13,1.1,1.5,'#2b1d12')+E(15,13,1.1,1.5,'#2b1d12')+P('M11.2 15.6h1.6l-.8.9z','#d9707a')+P('M3 14.5l4 .4M3 17l4-.6M21 14.5l-4 .4M21 17l-4-.6',null,'#7a4a2a',.8),
  '🐈':P('M3.5 19.5c0-4 2.6-7.8 7.5-8.3l5.6-.3 1.6-3.4 1.4 2 1.6-2 .2 4.2c0 2.2-1.4 3.5-3.1 3.8l-.3 4h-1.6l-.6-3.3-5.4.3-.6 3.3H7.8l-.2-2.4c-1.1.7-2 1.6-2.3 2.1z','#f4a052',O,1.3)+P('M3.6 19.4c-1.6-1.8-1-4.6.6-6',null,O,1.4)+C(18,11.3,.6,'#2b1d12'),
  '↔':arrow('M3.5 12h17M7 8.5L3.5 12 7 15.5M17 8.5l3.5 3.5-3.5 3.5'),
  '↕':arrow('M12 3.5v17M8.5 7L12 3.5 15.5 7M8.5 17l3.5 3.5 3.5-3.5'),
  '↩':arrow('M9 5L4.5 9.5 9 14M4.8 9.5H14a5.5 5.5 0 0 1 0 11h-3'),
  '⤴':arrow('M4 18h6.5a6 6 0 0 0 6-6V5M12.5 9l4-4 4 4'),
  '⬇':arrow('M12 3.5v14M6.5 12.5L12 18l5.5-5.5M5 21h14'),
  '▶':P('M7 4.5v15l12.5-7.5z','currentColor'),
  '⭕':C(12,12,7.5,'none','#e8564f',3),
  '❌':P('M5.5 5.5l13 13M18.5 5.5l-13 13',null,'#3f6fd1',3.2),
  '📱':R(6.5,2.5,11,19,2.4,'#3a4458',O,1.2)+R(8,5,8,13,.8,'#9fd1f2')+C(12,19.6,.7,'#dfe7f3'),
  '📲':R(7.5,2.5,10,19,2.2,'#3a4458',O,1.2)+R(9,5,7,13,.6,'#9fd1f2')+P('M2.5 11.5h7M6.8 8.6l2.9 2.9-2.9 2.9',null,'#3f8a5a',1.8),
  '✨':sparkle(10,13,7)+sparkle(18.5,5.5,3.4,'#ffe08a'),
  '⚠':P('M12 3.5L21.5 20h-19z','#f5c542',O,1.4)+P('M12 9.5v5',null,O,2)+C(12,17.3,1.1,O),
  '😊':face(P('M8.3 14.5q3.7 3.6 7.4 0',null,O,1.4)),
  '🙂':face(P('M9 15q3 2.2 6 0',null,O,1.4)),
  '💦':drop(9,13,.85)+drop(17.5,7.5,.55),
  '💧':drop(12,12,1.1),
  '📖':P('M12 6.5C9.5 4.8 6.5 4.5 3 5v13.5c3.5-.5 6.5-.2 9 1.5 2.5-1.7 5.5-2 9-1.5V5c-3.5-.5-6.5-.2-9 1.5z','#fff',O,1.4)+P('M12 6.5V20',null,O,1.2)+P('M5.5 8.5c1.8-.2 3.3 0 4.5.6M5.5 11.5c1.8-.2 3.3 0 4.5.6M14 9.1c1.2-.6 2.7-.8 4.5-.6M14 12.1c1.2-.6 2.7-.8 4.5-.6',null,'#9fb0c6',1.1),
  '✉':R(3,5.5,18,13,2,'#fff',O,1.4)+P('M3.6 6.5L12 13l8.4-6.5',null,O,1.3),
  '🎯':C(12,12,9,'#fff',O,1.3)+C(12,12,6.3,'#e8564f')+C(12,12,3.8,'#fff')+C(12,12,1.6,'#e8564f')+P('M12 12l8-8M17.5 3.5l2.5.6.5 2.4',null,O,1.4),
  '⚡':P('M13.5 2.5L5 13.5h6l-1.5 8L19 10h-6.2z','#f5c542',O,1.4),
  '🧩':P('M4 8h4.2a2.3 2.3 0 1 1 4.6 0H17v4.2a2.3 2.3 0 1 1 0 4.6V21H4z','#5fbf6a',O,1.4),
  '🧱':R(3,5,18,14,1.5,'#d0684a',O,1.3)+P('M3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19',null,'#f3d2c2',1.1),
  '✍':P('M14.5 3.5l3 3-8 8-3.7.7.7-3.7z','#f5c542',O,1.3)+P('M4 20c2-1.5 4-.5 5.5-1.5s3-2.5 5-1.6 3 1 5.5.2',null,'#3f6fd1',1.5),
  '✏':P('M15.5 4l4.5 4.5L9 19.5l-5.5 1 1-5.5z','#f5c542',O,1.3)+P('M13.5 6l4.5 4.5',null,O,1.2)+P('M3.5 20.5l1-5.5 4.5 4.5z','#f3d2a8',O,1.1),
  '📤':P('M4 13v5.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V13','#dfe7f3',O,1.4)+P('M12 15V4M7.5 8.5L12 4l4.5 4.5',null,'#3f6fd1',1.8),
  '📥':P('M4 13v5.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V13','#dfe7f3',O,1.4)+P('M12 3.5V15M7.5 10.5L12 15l4.5-4.5',null,'#3f8a5a',1.8),
  '🗑':P('M5.5 7.5h13l-1.2 12.2a1.6 1.6 0 0 1-1.6 1.3H8.3a1.6 1.6 0 0 1-1.6-1.3z','#c9d3df',O,1.4)+P('M4 7.5h16M9.5 7.5V5h5v2.5M10 11v6.5M14 11v6.5',null,O,1.4),
  '💡':P('M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4h5c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z','#ffe08a',O,1.4)+R(9.5,16.2,5,3,1,'#aab6c6',O,1.2)+P('M10.5 21h3',null,O,1.4)+P('M10.4 12.5L12 9.5l1.6 3',null,'#d9a520',1.2),
  '🎬':R(3,8.5,18,12,1.5,'#3a4458',O,1.3)+P('M3 8.5l16.8-4.2.6 2.4L3.6 10.9z','#fff',O,1.2)+P('M6.7 7.6l2.6 1.9M11.5 6.4l2.6 1.9M16.3 5.2l2.6 1.9',null,O,1.2),
  '🏆':P('M7 4h10v5a5 5 0 0 1-10 0z','#f5c542',O,1.4)+P('M7 6H4.3c0 2.8 1.3 4.3 3.4 4.6M17 6h2.7c0 2.8-1.3 4.3-3.4 4.6',null,O,1.4)+P('M12 14v3.5',null,O,1.6)+R(8,17.5,8,3,.8,'#c98a3c',O,1.2),
  '🌳':P('M12 22v-7',null,'#7a5232',2.4)+C(12,9.5,6.5,'#5fae58',O,1.4)+C(7.2,12.8,3.6,'#6fbe62',O,1.2)+C(16.8,12.8,3.6,'#6fbe62',O,1.2)+C(10,7.6,1.4,'#a8dc7a'),
  '🌲':P('M12 2.5l6 8h-3l4 6h-14l4-6h-3z','#3f8a5a',O,1.4)+P('M12 16.5V22',null,'#7a5232',2.2),
  '🌵':P('M10 21V7a2 2 0 0 1 4 0v14z','#5fae58',O,1.3)+P('M10 13H7.5A1.5 1.5 0 0 1 6 11.5V9M14 11h2.5A1.5 1.5 0 0 0 18 9.5V7',null,'#5fae58',2.6)+P('M10 13H7.5A1.5 1.5 0 0 1 6 11.5V9M14 11h2.5A1.5 1.5 0 0 0 18 9.5V7',null,O,.6)+P('M7 21h10',null,O,1.6),
  '🔑':C(7.5,12,4.2,'#f5c542',O,1.4)+C(7.5,12,1.4,'#fff',O,1)+P('M11.7 12H21M18 12v3M15.5 12v2.2',null,O,1.8),
  '💤':`<text x="4" y="18" font-family="Nunito,sans-serif" font-weight="900" font-size="11" fill="#7fa6d6" stroke="${O}" stroke-width=".6">Z</text><text x="12.5" y="11" font-family="Nunito,sans-serif" font-weight="900" font-size="8" fill="#9fbde4" stroke="${O}" stroke-width=".5">z</text><text x="17.6" y="5.8" font-family="Nunito,sans-serif" font-weight="900" font-size="5.6" fill="#bcd2ee">z</text>`,
  '🙏':P('M11.3 4.5c-.9.2-1.5 1-1.5 2l-.4 6.8-3.4 3.8 2.3 3.4L11.3 17z','#f0c89a',O,1.3)+P('M12.7 4.5c.9.2 1.5 1 1.5 2l.4 6.8 3.4 3.8-2.3 3.4L12.7 17z','#f0c89a',O,1.3),
  '🍃':leaf('#7fbe5a','translate(-1 1)')+leaf('#a8dc7a','translate(10.5 1.5) scale(.5)'),
  '🌿':P('M12 21.5C11 16 12.5 9 16.5 3.5',null,'#4e7f30',1.6)+E(9,15,3,1.6,'#7fbe5a',O,1,'rotate(-35 9 15)')+E(16,13.5,3,1.6,'#7fbe5a',O,1,'rotate(30 16 13.5)')+E(10.5,9.5,2.8,1.5,'#8fcf62',O,1,'rotate(-40 10.5 9.5)')+E(17.4,7.6,2.6,1.4,'#8fcf62',O,1,'rotate(25 17.4 7.6)'),
  '🍀':['-1 -1','1 -1','-1 1','1 1'].map(p=>{const [a,b]=p.split(' ').map(Number);return C(12+a*3,11+b*3,3.4,'#5fae58',O,1.2)}).join('')+P('M12 11c.5 4 1.5 7 3.5 10',null,'#4e7f30',1.6),
  '🍓':P('M12 7.5c4.5 0 7 2.4 6.3 6.4C17.6 18 14.7 21 12 21s-5.6-3-6.3-7.1C5 9.9 7.5 7.5 12 7.5z','#e8453c',O,1.4)+P('M8 6.5l2.4 1.4L12 5l1.6 2.9L16 6.5l-1 2.4H9z','#5fae58',O,1.2)+[[9.5,11.5],[14.5,11.5],[12,14],[9.5,16.5],[14.5,16.5],[12,18.6]].map(([x,y])=>E(x,y,.5,.8,'#ffe08a')).join(''),
  '🌷':P('M12 14v8',null,'#4e7f30',1.8)+P('M12 20c-2-3-5-3.5-6.5-3 1 2.6 3.8 3.6 6.5 3zM12 19c2-3 5-3.5 6.5-3-1 2.6-3.8 3.6-6.5 3z','#7fbe5a',O,1.1)+P('M6.5 4.5l2.7 2.6L12 3.5l2.8 3.6 2.7-2.6v4.8c0 3-2.4 5.2-5.5 5.2S6.5 12.3 6.5 9.3z','#f07a9a',O,1.4),
  '☀':Array.from({length:8},(_,i)=>`<path d="M12 2.2v2.6" stroke="#e8a21a" stroke-width="1.8" stroke-linecap="round" transform="rotate(${i*45} 12 12)"/>`).join('')+C(12,12,5,'#ffd45c',O,1.4),
  '🌹':P('M12 14v8',null,'#4e7f30',1.8)+P('M12 18.5c2-2 4.5-2 5.5-1.5-1 2-3.5 2.5-5.5 1.5z','#7fbe5a',O,1)+C(12,9,5.6,'#d9324a',O,1.4)+P('M12 6.2c-1.8 0-2.8 1.3-2.6 2.8.3 1.7 2.1 2.4 3.4 1.6M12 6.2c1.6.2 2.6 1.4 2.4 3',null,'#8f1c2e',1.2),
  '🌺':flower('#f0607a','#ffd45c',5),
  '🍄':P('M3.5 12.5C3.5 7.6 7.3 4 12 4s8.5 3.6 8.5 8.5z','#e8453c',O,1.4)+P('M9 12.5h6v6.3a1.8 1.8 0 0 1-1.8 1.8h-2.4A1.8 1.8 0 0 1 9 18.8z','#f6ead2',O,1.3)+C(8,8.8,1.4,'#fff')+C(13,6.8,1.2,'#fff')+C(16.3,9.6,1.3,'#fff'),
  '🔶':P('M12 3l8.5 9-8.5 9-8.5-9z','#f5a742',O,1.4),
  '🟠':C(12,12,8,'#f58a3a',O,1.4),
  '🪴':P('M12 13.5C10.5 9 7 7.5 4 8.5c.8 3.6 4 5.6 8 5z','#7fbe5a',O,1.2)+P('M12 13c1.2-5 4.5-7 8-6.5-.4 4-3.8 6.8-8 6.5z','#8fcf62',O,1.2)+P('M12 13V8.5',null,'#4e7f30',1.4)+P('M6 13.5h12l-1.6 7.5H7.6z','#c9744a',O,1.4),
  '🔮':C(12,10.5,7,'#a98ae0',O,1.4)+E(9.6,8.2,2,1.2,'#fff',null,0,'rotate(-35 9.6 8.2)').replace('/>',' opacity=".7"/>')+P('M6.5 20.5h11l-1.8-3.6H8.3z','#8a6142',O,1.3),
  '👑':P('M3.5 8l4.5 4.5L12 5l4 7.5L20.5 8 19 18.5H5z','#f5c542',O,1.4)+C(12,14.5,1.3,'#e8564f')+C(7.8,15.2,1,'#3f8ad6')+C(16.2,15.2,1,'#5fbf6a'),
  '🐾':E(12,15.5,4,3.4,'#8a6440')+C(6.8,10.8,1.8,'#8a6440')+C(10,7.5,1.8,'#8a6440')+C(14,7.5,1.8,'#8a6440')+C(17.2,10.8,1.8,'#8a6440'),
  '🐞':E(12,13.5,6.5,7,'#e8453c',O,1.4)+P('M12 6.5v14',null,O,1.2)+C(12,6,3,'#3a3a3a',O,1.2)+C(9.3,11.5,1.2,'#2b2b2b')+C(14.7,11.5,1.2,'#2b2b2b')+C(9,16,1.3,'#2b2b2b')+C(15,16,1.3,'#2b2b2b')+P('M10.5 3.5L9.5 2M13.5 3.5l1-1.5',null,O,1.1),
  '📊':R(3.5,3.5,17,17,2,'#fff',O,1.3)+R(6.5,12,2.6,6,.4,'#3f8ad6')+R(10.7,8,2.6,10,.4,'#5fbf6a')+R(14.9,10,2.6,8,.4,'#f5a742'),
  '🔍':C(10,10,5.8,'#dff0fb',O,1.6)+P('M14.4 14.4l5.8 5.8',null,O,2.4)+P('M7.4 8.6a3 3 0 0 1 2.2-1.8',null,'#fff',1.3),
  '🏷':P('M3.5 4.5v6.6l9.4 9.4 7.6-7.6-9.4-9.4H4.5z','#f5c542',O,1.4)+C(8,8,1.4,'#fff',O,1.1),
  '🎲':R(4,4,16,16,3.6,'#fff',O,1.5)+C(8.5,8.5,1.4,'#e8564f')+C(15.5,15.5,1.4,'#3a3a3a')+C(15.5,8.5,1.4,'#3a3a3a')+C(8.5,15.5,1.4,'#3a3a3a')+C(12,12,1.4,'#3a3a3a'),
  '💪':P('M5 19.5c-1.2-3 .2-6.4 2.2-8.4L9 7.5 7.8 5.6 9.3 4l3.4 2 .3 3.8-2.3 1.5c1.8.7 3.4.3 5-.7 2.4-1.4 5.4.4 5.3 3.3-.1 3-2.8 5.6-6.6 5.6z','#f0c89a',O,1.3)+P('M11 15.5c1.2 1 3.4 1 4.6-.4',null,'#c98a5a',1.1),
  '🤝':P('M2.5 9.5l4-2.5 4.5 2 2.8-1.6 2.5.8 5.2 1.8-1 5.5-3.8 3.6c-1 .9-2.4.6-3.3-.3l-5.5-5.4-3.9.3z','#f0c89a',O,1.3)+P('M11 9l-3 2.6c-.7.6-.1 1.8.9 1.6l3.6-1.8',null,O,1.2)+P('M12.8 13.6l2.3 2.3M11 15.3l2.2 2.2',null,O,1)
 };
 IC['👩‍🏫']=R(2.5,3,19,11,1.5,'#3f7a5a',O,1.3)+P('M5.5 7h7M5.5 10h5',null,'#e9f3ec',1.2)+C(16.5,14.2,2.8,'#f0c89a',O,1.2)+P('M12 22c.4-3 2.2-4.6 4.5-4.6S20.6 19 21 22z','#e86a8a',O,1.2)+P('M13.8 13.4c.2-2.4 1.4-3.6 2.8-3.6 1.6 0 2.8 1.4 2.6 3.8',null,'#5a3a22',1.6);
 IC['🏫']=P('M3 10.5L12 5l9 5.5V21H3z','#f3e2b8',O,1.3)+R(10,14.5,4,6.5,.6,'#b4713e',O,1.1)+P('M12 5V2.5h3.5v2H12',null,O,1.1);
 IC['👩']=C(12,10,4.2,'#f0c89a',O,1.3)+P('M5 21c.6-3.6 3.4-5.8 7-5.8s6.4 2.2 7 5.8z','#e86a8a',O,1.3)+P('M7.6 10.5c-.4-4 1.8-6.5 4.4-6.5 2.8 0 5 2.4 4.4 6.5',null,'#5a3a22',1.8);
 // 이모지 찾기: ZWJ 묶음과 변형 선택자(FE0F)까지 한 덩어리로
 const RX=/(?:\p{Extended_Pictographic}|\u{1F193}|[\u{1F1E6}-\u{1F1FF}])️?(?:‍\p{Extended_Pictographic}️?)*|️/gu;
 const KEEP=new Set(['©','®','™']);
 const key=e=>e.replace(/️/g,'');
 const isEmo=e=>!KEEP.has(key(e))&&key(e)!=='';
 const strip=s=>typeof s==='string'?s.replace(RX,m=>KEEP.has(key(m))?m:'').replace(/ {2,}/g,' '):s;
 const iconHTML=e=>{const k=key(e);let b=IC[k];if(!b&&k.includes('‍')){const parts=k.split('‍');b=IC[parts[parts.length-1]]||IC[parts[0]]}return b?sv(b):''};
 window.DG_ICON=(e)=>{const h=iconHTML(e);return h?`<span class="ei" aria-hidden="true">${h}</span>`:''};
 window.DG_STRIP=strip;
 const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','OPTION','TITLE','NOSCRIPT','SELECT']);
 function convText(n){const s=n.nodeValue;if(!s)return;RX.lastIndex=0;if(!RX.test(s))return;RX.lastIndex=0;
  const p=n.parentNode;if(!p)return;
  if(SKIP.has(p.nodeName)||p.closest&&p.closest('svg,[contenteditable="true"]')){const t=strip(s);if(t!==s)n.nodeValue=t;return}
  const frag=document.createDocumentFragment();let last=0,m,changed=false;RX.lastIndex=0;
  while((m=RX.exec(s))){const e=m[0];if(KEEP.has(key(e)))continue;changed=true;
   let pre=s.slice(last,m.index);const h=iconHTML(e);
   if(pre)frag.appendChild(document.createTextNode(pre));
   if(h){const sp=document.createElement('span');sp.className='ei';sp.setAttribute('aria-hidden','true');sp.innerHTML=h;frag.appendChild(sp)}
   last=m.index+e.length}
  if(!changed)return;const rest=s.slice(last);if(rest)frag.appendChild(document.createTextNode(rest));
  p.replaceChild(frag,n)}
 const ATTR=['title','aria-label','placeholder','alt'];
 function convAttr(el){for(const a of ATTR){const v=el.getAttribute&&el.getAttribute(a);if(v){const t=strip(v);if(t!==v)el.setAttribute(a,t)}}}
 function walk(root){if(!root)return;if(root.nodeType===3){convText(root);return}if(root.nodeType!==1&&root.nodeType!==11)return;
  if(root.nodeType===1){if(root.classList&&root.classList.contains('ei'))return;convAttr(root);if(root.nodeName==='SELECT'||root.nodeName==='OPTION'){root.querySelectorAll?.('option').forEach(o=>{const t=strip(o.textContent);if(t!==o.textContent)o.textContent=t});if(root.nodeName==='OPTION'){const t=strip(root.textContent);if(t!==root.textContent)root.textContent=t}return}}
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null);const texts=[],els=[];let x=tw.nextNode();
  while(x){if(x.nodeType===3)texts.push(x);else{if(x.classList&&x.classList.contains('ei')){x=tw.nextSibling()||nextOut(tw);continue}els.push(x)}x=tw.nextNode()}
  els.forEach(e=>{convAttr(e);if(e.nodeName==='OPTION'){const t=strip(e.textContent);if(t!==e.textContent)e.textContent=t}});texts.forEach(convText)}
 function nextOut(tw){let n=null;while(tw.parentNode()){n=tw.nextSibling();if(n)return n}return null}
 let busy=false;
 const mo=new MutationObserver(list=>{if(busy)return;busy=true;try{for(const r of list){
  if(r.type==='characterData')convText(r.target);
  else if(r.type==='attributes')convAttr(r.target);
  else r.addedNodes.forEach(walk)}}finally{busy=false;mo.takeRecords()}});
 function start(){walk(document.body);try{if(document.title)document.title=strip(document.title)}catch(e){}
  mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})}
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
 // 캔버스 글자: 그림을 넣을 수 없으니 이모지만 빼요
 try{const CP=CanvasRenderingContext2D.prototype;['fillText','strokeText','measureText'].forEach(f=>{const o=CP[f];CP[f]=function(t,...a){return o.call(this,strip(String(t)),...a)}})}catch(e){}
 // 공유·복사 문구
 try{if(navigator.share){const o=navigator.share.bind(navigator);navigator.share=d=>o(d&&typeof d==='object'?Object.assign({},d,d.text!=null?{text:strip(d.text)}:{},d.title!=null?{title:strip(d.title)}:{}):d)}}catch(e){}
 try{if(navigator.clipboard&&navigator.clipboard.writeText){const o=navigator.clipboard.writeText.bind(navigator.clipboard);navigator.clipboard.writeText=t=>o(strip(String(t)))}}catch(e){}
 try{const oa=window.alert,oc=window.confirm,op=window.prompt;window.alert=t=>oa(strip(String(t??'')));window.confirm=t=>oc(strip(String(t??'')));window.prompt=(t,d)=>op(strip(String(t??'')),d)}catch(e){}
})();
