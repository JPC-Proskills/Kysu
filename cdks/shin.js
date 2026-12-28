/* =========================================================
   CDKS · SHIN (shin.js): nét vẽ chép từ Career Design 01, lớn dần theo số ga đã qua.
   0 trứng (nứt dần theo từng chặng của ga 1) · 1 gà con · 2 gà lớn · 3 đại bàng.
   CDKS_SHIN.at = số ga cần qua để sang từng giai đoạn. Muốn Shin lớn nhanh hay chậm hơn thì sửa ở đây.
   ========================================================= */
(function (W) {
'use strict';
function shinEyes(m,x1,x2,y,r){
  var K="#2A2118";
  function arc(x){ return 'M'+(x-r)+' '+(y+1)+'q'+r+' '+(-r*1.5)+' '+(2*r)+' 0'; }
  function eye(x,R,ox,oy,pr){ return '<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="#fff" stroke="'+K+'" stroke-width="1.2"/><circle cx="'+(x+ox)+'" cy="'+(y+oy)+'" r="'+(R*(pr||.6))+'" fill="'+K+'"/><circle cx="'+(x+ox-R*.22)+'" cy="'+(y+oy-R*.25)+'" r="'+(R*.22)+'" fill="#fff"/>'; }
  if(m==="cheer"||m==="party"||m==="touched") return '<path d="'+arc(x1)+arc(x2)+'" stroke="'+K+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+(m==="touched"?'<path d="M'+(x2+r+1)+' '+(y+3)+'q2 4 0 6q-2-2 0-6z" fill="#7FC4FF"/><path d="M'+(x1-r-1)+' '+(y+3)+'q2 4 0 6q-2-2 0-6z" fill="#7FC4FF"/>':'');
  function shut(x){ return 'M'+(x-r)+' '+(y+.6)+'q'+r+' '+(r*.9)+' '+(2*r)+' 0'; }
  if(m==="blink"||m==="sleep") return '<path d="'+shut(x1)+shut(x2)+'" stroke="'+K+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if(m==="squint") return '<path d="M'+(x1-r*.8)+' '+(y-r*.7)+'l'+(r*1.6)+' '+(r*.8)+'l'+(-r*1.6)+' '+(r*.8)+'M'+(x2+r*.8)+' '+(y-r*.7)+'l'+(-r*1.6)+' '+(r*.8)+'l'+(r*1.6)+' '+(r*.8)+'" stroke="'+K+'" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  if(m==="lookL"||m==="lookR"){ var d=m==="lookL"?-1.7:1.7; return eye(x1,r,d,.2)+eye(x2,r,d,.2); }
  if(m==="love"){ return [x1,x2].map(function(x){ return '<path d="M'+x+' '+(y+r*1.1)+'c'+(-r*2.1)+' '+(-r*1.3)+' '+(-r*1.2)+' '+(-r*2.8)+' 0 '+(-r*1.2)+'c'+(r*1.2)+' '+(-r*1.6)+' '+(r*2.1)+' '+(-r*.1)+' 0 '+(r*1.2)+'z" fill="#F0476F"/>'; }).join(''); }
  if(m==="encourage"||m==="wink"||m==="tongue") return '<path d="'+arc(x1)+'" stroke="'+K+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+eye(x2,r,0,.3);
  if(m==="surprise") return eye(x1,r*1.3,0,0,.34)+eye(x2,r*1.3,0,0,.34)+'<path d="M'+(x1-r)+' '+(y-r*2)+'q'+r+' -3 '+(2*r)+' 0M'+(x2-r)+' '+(y-r*2)+'q'+r+' -3 '+(2*r)+' 0" stroke="'+K+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  if(m==="sad") return eye(x1,r,0,1.4)+eye(x2,r,0,1.4)+'<path d="M'+(x1-r)+' '+(y-r-1)+'l'+(2*r)+' -2.5M'+(x2+r)+' '+(y-r-1)+'l'+(-2*r)+' -2.5" stroke="'+K+'" stroke-width="1.8" stroke-linecap="round"/><path d="M'+(x2+2)+' '+(y+r+2)+'q2.4 4.5 0 7q-2.4-2.5 0-7z" fill="#7FC4FF"/>';
  if(m==="pout") return eye(x1,r,1.3,.3)+eye(x2,r,1.3,.3)+'<path d="M'+(x1-r)+' '+(y-r-3)+'l'+(2*r)+' 2.6M'+(x2+r)+' '+(y-r-3)+'l'+(-2*r)+' 2.6" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';
  var R=m==="miss"?r*1.18:r, ox=m==="think"?1.2:0, oy=m==="think"?-1.4:.4;
  return eye(x1,R,ox,oy)+eye(x2,R,ox,oy);
}
function shinCap(x,y,rot,sc){ return '<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+(sc||1)+')"><g class="hat"><path d="M-13 0L13 0L10-11Q0-15-10-11Z" fill="#1F3A8A"/><rect x="-13" y="-3.4" width="26" height="3.6" fill="#F2C230"/><ellipse cx="3" cy="1.6" rx="15" ry="3.2" fill="#13203B"/><circle cx="0" cy="-7.6" r="2.6" fill="#F2C230"/></g></g>'; }
/* mắt, má và mỏ: phần đổi theo biểu cảm */
function shinFace(mood,stg){
  var o=mood==="cheer"||mood==="party"||mood==="surprise"||mood==="encourage"||mood==="love"||mood==="tongue"||mood==="sing", T='<path d="M47 65.500h6v4.500a3 3 0 0 1-6 0z" fill="#F0607F"/><path d="M50 66v4" stroke="#C93A5B" stroke-width=".9"/>';
  if(stg===0) return shinEyes(mood,42,58,58,4.2)+'<circle cx="35" cy="66" r="3.4" fill="#F7A1B5" opacity=".6"/><circle cx="65" cy="66" r="3.4" fill="#F7A1B5" opacity=".6"/>'+
    (mood==="tongue"?'<g transform="translate(0 1)">'+T+'</g>':'')+(o?'<path d="M46 66q4 5 8 0z" fill="#FF9F1C"/>':'<path d="M47 66q3 2 6 0" stroke="#2A2118" stroke-width="1.8" fill="none" stroke-linecap="round"/>');
  if(stg===1) return shinEyes(mood,41,59,55,4.4)+'<circle cx="34" cy="63" r="3.6" fill="#FF9FB0" opacity=".6"/><circle cx="66" cy="63" r="3.6" fill="#FF9FB0" opacity=".6"/>'+
    (mood==="tongue"?T+'<path d="M44.500 61h11l-5.500 5z" fill="#FF9F1C"/>':o?'<path d="M45 61h10l-5 4z" fill="#FF9F1C"/><path d="M46 66h8l-4 4z" fill="#F07F1E"/>':'<path d="M45 62h10l-5 6z" fill="#FF9F1C" stroke="#E07B10" stroke-width="1"/>');
  if(stg===2) return shinEyes(mood,42,58,55,4.3)+'<circle cx="35" cy="63" r="3.4" fill="#FF9FB0" opacity=".55"/><circle cx="65" cy="63" r="3.4" fill="#FF9FB0" opacity=".55"/>'+
    (mood==="tongue"?T+'<path d="M44.500 61h11.500l-5 5z" fill="#F2A20F"/>':o?'<path d="M45 61h11l-4 4z" fill="#F2A20F"/><path d="M46 66h8l-3 3z" fill="#D9850A"/>':'<path d="M45 61h11q-1 5-6 7z" fill="#F2A20F" stroke="#C47A0A" stroke-width="1"/>');
  return shinEyes(mood,43,57,42,3.8)+(mood==="think"?'<path d="M39 36l7 2M61 36l-7 2" stroke="#2A2118" stroke-width="1.8" stroke-linecap="round"/>':'')+
    (mood==="tongue"?'<g transform="translate(1 -13)">'+T+'</g><path d="M45 48h12q3 2 0 5h-12z" fill="#F2B21B"/>':o?'<path d="M45 48h12q3 2 0 5h-12z" fill="#F2B21B"/><path d="M46 54h9l-3 3z" fill="#D9960A"/>':'<path d="M45 47h12q5 2 1 8q-2-3-13-3z" fill="#F2B21B" stroke="#C48A0A" stroke-width="1"/>');
}
/* hình nhỏ quanh Shin: dấu hỏi, trái tim, nốt nhạc... */
function shinEx(mood){
  var ex="";
  if(mood==="think") ex='<text x="84" y="22" font-size="20" font-weight="700" fill="#1D5FD1" font-family="Be Vietnam Pro,sans-serif">?</text>';
  if(mood==="party") ex='<rect x="8" y="10" width="5" height="9" rx="1.5" fill="#F2B21B" transform="rotate(-20 10 14)"/><rect x="86" y="8" width="5" height="9" rx="1.5" fill="#E0567F" transform="rotate(25 88 12)"/><circle cx="92" cy="34" r="3" fill="#22A05E"/><circle cx="6" cy="36" r="3" fill="#7A55D3"/>';
  if(mood==="hi") ex='<path d="M86 22l4-6M90 30l7-2M82 15v-6" stroke="#F2B21B" stroke-width="2.5" stroke-linecap="round"/>';
  if(mood==="surprise") ex='<text x="82" y="26" font-size="24" font-weight="800" fill="#E0453A" font-family="Be Vietnam Pro,sans-serif">!</text><path d="M14 22l-5-5M12 32l-7-1" stroke="#E0453A" stroke-width="2.4" stroke-linecap="round"/>';
  if(mood==="touched") ex='<path class="hrt h1" d="M84 26c-2-3-7-1-5 3l5 5 5-5c2-4-3-6-5-3z" fill="#FF6F9C"/><path class="hrt h2" d="M14 34c-1.6-2.4-5.6-.8-4 2.4l4 4 4-4c1.6-3.2-2.4-4.8-4-2.4z" fill="#FF9CBA"/>';
  if(mood==="encourage") ex='<path d="M84 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#22A05E"/><path d="M14 26l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#F2B21B"/>';
  if(mood==="pout") ex='<path d="M80 14l4 4M88 12l-2 6M92 20l-6 1M84 24l2-3" stroke="#E0453A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="22" cy="70" rx="5" ry="3" fill="#FF9FB0" opacity=".8"/><ellipse cx="78" cy="70" rx="5" ry="3" fill="#FF9FB0" opacity=".8"/>';
  if(mood==="sad") ex='<path d="M10 14h16a5 5 0 0 0-5-6 6 6 0 0 0-11 2 3 3 0 0 0 0 4z" fill="#C9D3E6"/><path d="M14 18l-1 4M19 18l-1 4M24 18l-1 4" stroke="#7FA4D8" stroke-width="1.6" stroke-linecap="round"/>';
  if(mood==="sing") ex='<g class="nt"><path d="M84 30V16l9-2v13" stroke="#7A55D3" stroke-width="2.2" fill="none" stroke-linejoin="round"/><ellipse cx="81.500" cy="30" rx="3" ry="2.300" fill="#7A55D3"/><ellipse cx="90.500" cy="27" rx="3" ry="2.300" fill="#7A55D3"/></g><g class="nt nt2"><path d="M14 30V17q5 1 5 6" stroke="#E0567F" stroke-width="2.200" fill="none" stroke-linecap="round"/><ellipse cx="11.500" cy="30" rx="3" ry="2.300" fill="#E0567F"/></g>';
  if(mood==="love") ex='<path class="hrt h1" d="M84 26c-2-3-7-1-5 3l5 5 5-5c2-4-3-6-5-3z" fill="#FF6F9C"/><path class="hrt h2" d="M14 34c-1.6-2.400-5.600-.8-4 2.400l4 4 4-4c1.600-3.200-2.400-4.800-4-2.400z" fill="#FF9CBA"/>';
  if(mood==="wink"||mood==="tongue") ex='<path class="tw" d="M85 24l2.400 6 6 2.400-6 2.400-2.400 6-2.400-6-6-2.400 6-2.400z" fill="#F2B21B"/>';
  if(mood==="sleep") ex='<g class="zz" fill="#5B7BC9" font-family="Be Vietnam Pro,sans-serif" font-weight="800"><text x="76" y="32" font-size="13">z</text><text x="84" y="20" font-size="17">Z</text></g>';
  if(mood==="stamp") ex='<g class="hk"><path d="M10 34q0-7 7-7t7 7l-2 16H12z" fill="#A5683A"/><path d="M12.500 34q0-4.500 4.500-4.500" stroke="#D9A06C" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="6" y="49" width="22" height="8" rx="2" fill="#C2402C"/></g>';
  if(mood==="sneeze") ex='<path d="M60 74l12 6M58 78l8 9M62 70l13 0" stroke="#8FC1F2" stroke-width="2.600" stroke-linecap="round"/>';
  return ex;
}
function shin(mood,stg,cr){
  var b="", F='<g class="fc">'+shinFace(mood,stg)+'</g>';
  if(stg===0){
    b='<ellipse cx="50" cy="60" rx="28" ry="33" fill="#FFF4D6" stroke="#E3C98F" stroke-width="2.5"/><circle cx="36" cy="74" r="3" fill="#F3D9A0"/><circle cx="64" cy="70" r="2.4" fill="#F3D9A0"/><circle cx="60" cy="84" r="2" fill="#F3D9A0"/>'+
      (cr>0?'<path d="M30 46l6 4 5-5 6 5" stroke="#C9A35E" stroke-width="2" fill="none" stroke-linejoin="round"/>':'')+(cr>1?'<path d="M56 44l5 5 5-3 5 5" stroke="#C9A35E" stroke-width="2" fill="none" stroke-linejoin="round"/>':'')+(cr>2?'<path d="M38 88l4-5 5 4 4-5" stroke="#C9A35E" stroke-width="2" fill="none"/>':'')+
      F+shinCap(50,29,-10,.9);
  } else if(stg===1){
    b='<g class="sw sw-l"><ellipse cx="22" cy="64" rx="7" ry="12" fill="#FFC93C" stroke="#E8B92E" stroke-width="1.5" transform="rotate(25 22 64)"/></g><g class="sw sw-r"><ellipse cx="78" cy="64" rx="7" ry="12" fill="#FFC93C" stroke="#E8B92E" stroke-width="1.5" transform="rotate(-25 78 64)"/></g>'+
      '<circle cx="50" cy="60" r="29" fill="#FFD84D" stroke="#E8B92E" stroke-width="2"/><ellipse cx="50" cy="70" rx="17" ry="13" fill="#FFE98A"/>'+
      '<path d="M42 89l-3 5M42 89l0 5M42 89l3 5M58 89l-3 5M58 89l0 5M58 89l3 5" stroke="#FF9F1C" stroke-width="2.2" stroke-linecap="round"/>'+
      F+
      '<path d="M48 31q2-6 5-1M52 31q3-5 5 0" stroke="#E8B92E" stroke-width="2" fill="none" stroke-linecap="round"/>'+shinCap(50,34,-9,.85);
  } else if(stg===2){
    b='<g class="sw sw-l"><path d="M28 56Q4 38 6 64Q14 70 30 68Z" fill="#E09A3A" stroke="#B87420" stroke-width="1.5"/><path d="M12 56l6 4M10 62l7 3" stroke="#B87420" stroke-width="1.3"/></g><g class="sw sw-r"><path d="M72 56Q96 38 94 64Q86 70 70 68Z" fill="#E09A3A" stroke="#B87420" stroke-width="1.5"/><path d="M88 56l-6 4M90 62l-7 3" stroke="#B87420" stroke-width="1.3"/></g>'+
      '<ellipse cx="50" cy="62" rx="25" ry="28" fill="#F5B04C" stroke="#C8862A" stroke-width="2"/><ellipse cx="50" cy="72" rx="14" ry="13" fill="#FFE2A8"/>'+
      '<path d="M42 89l-3 6M42 89l3 6M58 89l-3 6M58 89l3 6" stroke="#F2A20F" stroke-width="2.4" stroke-linecap="round"/>'+
      F+
      '<path d="M46 34q2-7 6-2M51 33q4-6 7-1" stroke="#C8862A" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+shinCap(50,36,-8,.85);
  } else {
    b='<g class="sw sw-l"><path d="M32 60Q4 30 2 66Q12 66 16 74Q22 66 32 72Z" fill="#5A361F" stroke="#3E2414" stroke-width="1.5"/><path d="M8 58l8 6M6 66l9 3M12 72l7-2" stroke="#3E2414" stroke-width="1.3"/></g><g class="sw sw-r"><path d="M68 60Q96 30 98 66Q88 66 84 74Q78 66 68 72Z" fill="#5A361F" stroke="#3E2414" stroke-width="1.5"/><path d="M92 58l-8 6M94 66l-9 3M88 72l-7-2" stroke="#3E2414" stroke-width="1.3"/></g>'+
      '<ellipse cx="50" cy="68" rx="20" ry="24" fill="#6B4226" stroke="#3E2414" stroke-width="2"/><path d="M42 90l8 6 8-6" fill="#fff" stroke="#E5E5E5" stroke-width="1"/>'+
      '<circle cx="50" cy="44" r="18" fill="#FFFFFF" stroke="#DADADA" stroke-width="2"/>'+
      '<path d="M44 92l-2 5M47 92l1 5M53 92l-1 5M56 92l2 5" stroke="#F2B21B" stroke-width="2.4" stroke-linecap="round"/>'+
      F+shinCap(50,28,-8,.8);
  }
  return '<svg class="shn st'+stg+'"'+(mood==="still"?'':' data-m="'+mood+'"')+' data-s="'+stg+'" viewBox="0 0 100 100" aria-hidden="true"><g class="mv"><g class="bob">'+b+'</g></g><g class="ex">'+shinEx(mood)+'</g></svg>';
}
var AT = [0, 1, 7, 14];
/* tên biểu cảm trong khóa → biểu cảm của Shin */
var MD = { proud: 'party', welcome: 'hi', wow: 'surprise', curious: 'think' };
/* ---------- Shin cử động (từ bản 0.25.0) ----------
   Mỗi hành động: [tên, số mili giây, biểu cảm, hình quanh Shin, chữ]. Tên là lớp a-… trong cdks.css.
   ST: theo tâm trạng, lúc vừa hiện ra Shin làm gì trước. Sau đó cứ vài giây Shin lại làm một việc trong IDLE, không lặp lại việc vừa làm.
   Trong cùng một lúc chỉ có vài Shin trên màn hình, và Shin nào không nhìn thấy thì đứng yên. */
var AC = {
  wave: [1500, 'cheer', 'hi'], hop: [1100, 'cheer', 'encourage'], look: [1900, 'lookL', ''], wink: [1200, 'wink', 'wink'], tongue: [1500, 'tongue', 'tongue'], dance: [2200, 'sing', 'sing'], flap: [1100, 'party', 'party'],
  tilt: [1700, 'think', 'think'], hat: [1600, 'cheer', ''], love: [1700, 'love', 'love'], nap: [3000, 'sleep', 'sleep'], wake: [900, 'surprise', 'surprise'], sneeze: [1300, 'squint', 'sneeze'], spin: [1000, 'cheer', ''], hide: [2300, 'lookR', ''], jolt: [900, 'surprise', 'surprise'], blink: [170, 'blink', null]
};
var ST = { hi: 'wave', party: 'flap', surprise: 'jolt', think: 'tilt', touched: 'love', encourage: 'hop', cheer: 'hop' };
var IDLE = ['look', 'wink', 'tongue', 'dance', 'hop', 'tilt', 'hat', 'love', 'nap', 'sneeze', 'spin', 'wave', 'flap'], EGG = ['look', 'wink', 'tongue', 'dance', 'hop', 'tilt', 'nap', 'sneeze', 'hat'];
/* mỗi ga Shin vào ga một kiểu, xoay vòng */
var ARR = [['toot', 'wave', 'hop'], ['doze', 'wake', 'wave'], ['hide', 'jolt', 'tongue'], ['dance', 'hat', 'wink'], ['look', 'flap', 'love'], ['toot', 'sneeze', 'hat'], ['hide', 'spin', 'wave']];
AC.toot = [1500, 'sing', 'sing']; AC.doze = [1700, 'sleep', 'sleep']; AC.stamp = [1000, 'cheer', 'stamp'];
var RMQ = W.matchMedia && W.matchMedia('(prefers-reduced-motion:reduce)').matches, last = '', seen = {};
function find(e, c) { return e.querySelector(c); }
function face(e, m, x) { var f = find(e, '.fc'), g = find(e, '.ex'); if (f) f.innerHTML = shinFace(m, +e.getAttribute('data-s')); if (g && x != null) g.innerHTML = shinEx(x); }
function act(e, k, then) { /* làm một việc rồi trở về nét mặt ban đầu */
  var a = AC[k], m = e.getAttribute('data-m'); if (e._c) e.classList.remove(e._c); clearTimeout(e._f); e._c = 'a-' + k; void e.getBoundingClientRect(); e.classList.add(e._c); face(e, a[1], a[2]);
  if (k === 'look') e._f = setTimeout(function () { face(e, 'lookR'); }, a[0] / 2);
  if (k === 'hide') e._f = setTimeout(function () { face(e, 'tongue', 'tongue'); }, a[0] * .62);
  if (k === 'sneeze') e._f = setTimeout(function () { face(e, 'surprise', ''); }, a[0] * .7);
  e._a = setTimeout(function () { e.classList.remove(e._c); e._c = ''; face(e, m, k === 'blink' ? null : m); if (then) then(); }, a[0]);
}
function shown(e) { var r = e.getBoundingClientRect(); return !document.hidden && r.width > 0 && r.bottom > 0 && r.top < W.innerHeight; }
function pick(l) { var k; do k = l[Math.floor(Math.random() * l.length)]; while (k === last); return (last = k); }
function live(e) {
  var m = e.getAttribute('data-m'), egg = e.getAttribute('data-s') === '0', seq = e.getAttribute('data-q'), n = 0;
  function wait(t) { e._w = setTimeout(turn, t); }
  function turn() {
    if (!document.documentElement.contains(e)) return; if (!shown(e)) { wait(900); return; }
    n++; if (n % 2) act(e, 'blink', function () { wait(500 + Math.random() * 700); }); else act(e, pick(egg ? EGG : IDLE), function () { wait(900 + Math.random() * 900); });
  }
  if (seq && e.hasAttribute('data-o')) { if (Date.now() - (seen[seq] || 0) < 15000) seq = ''; else seen[seq] = Date.now(); } /* data-o: màn vẽ lại thì không diễn lại */
  if (seq) { seq = seq.split(' '); (function nxt() { if (!document.documentElement.contains(e)) return; if (!seq.length) { n = 1; wait(900); return; } act(e, seq.shift(), function () { e._w = setTimeout(nxt, 260); }); })(); }
  /* màn vẽ lại vì học viên vừa bấm thì Shin không chào lại từ đầu */
  else if (ST[m] && !(Date.now() - (seen[m] || 0) < 15000)) { seen[m] = Date.now(); e._w = setTimeout(function () { if (shown(e)) act(e, ST[m], function () { wait(900); }); else wait(900); }, 450); } else wait(1000);
  /* bấm vào Shin thì Shin làm ngay một trò */
  e.addEventListener('click', function () { clearTimeout(e._w); clearTimeout(e._a); act(e, pick(egg ? EGG : IDLE), function () { wait(1500); }); });
}
if (!RMQ && W.MutationObserver) {
  var scan = function (x) { if (x.nodeType !== 1) return; var l = x.matches && x.matches('.shn[data-m]') ? [x] : [].slice.call(x.querySelectorAll ? x.querySelectorAll('.shn[data-m]') : []); l.forEach(function (e) { if (!e._on) { e._on = 1; live(e); } }); };
  new W.MutationObserver(function (l) { l.forEach(function (r) { [].forEach.call(r.addedNodes, scan); }); }).observe(document.documentElement, { childList: true, subtree: true });
}
W.CDKS_SHIN = {
  at: AT, names: ['Shin trứng', 'Shin gà con', 'Shin gà lớn', 'Shin đại bàng'],
  up: ['', 'Vỏ trứng nứt ra rồi, Shin đã nở thành gà con!', 'Bạn học đều nên Shin cũng lớn nhanh. Giờ Shin là gà lớn rồi!', 'Shin đã thành đại bàng! Chặng cuối này, Shin bay cùng bạn.'],
  stage: function (n) { var s = 0; AT.forEach(function (x, i) { if (n >= x) s = i; }); return s; },
  svg: function (mood, stg, cr) { return shin(MD[mood] || mood || 'hi', stg, cr || 0); },
  arr: function (n) { return ARR[n % ARR.length].join(' '); }
};
})(window);
