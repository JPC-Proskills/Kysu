/* =========================================================
   CDKS · BỘ MÁY (engine.js) — ES5, không thư viện.
   Mỗi màn có một kiểu (k). K[k] = { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa }.
   Thêm kiểu mới: thêm một mục vào K, không đụng các kiểu khác.
   Địa chỉ: #/ bản đồ · #/ga/3/lop phần Trước khi đến lớp trong Đúc kết ga 3 · #/ga/3 trang ga 3 · #/ga/3/tham thăm ga 3 · #/ga/3/dk đúc kết ga 3 · #/3/2 màn 2 của ga 3 · #/tg kỹ thuật · #/so Sổ.
   Nút quay lại của máy luôn về một cấp: trong bài → trang ga → bản đồ (xem go()).
   Thanh đáy (bar) nằm ngoài #app, gộp điều hướng và tiến độ như Career Design 01.
   ========================================================= */
(function (W, D) {
  'use strict';
  var A = W.CDKS_ART, ST = W.CDKS_STORE, ACTS = W.CDKS_ACTS, PARTS = W.CDKS_PARTS, TR = W.CDKS_TRIP, GA = W.CDKS_GA, AP = W.CDKS_APP, TOTAL = 19;
  var S = ST.load(), APP = D.getElementById('app'), BAR = D.getElementById('bar'), cur = { v: 'home' }, U = {}; /* U = trạng thái tạm của màn, mất khi rời màn */
  if (S.d.rev !== 2) { S.d = { rev: 2, f: {} }; S.done = {}; S.pos = {}; } /* bài từ 0.2.0 khác bản cũ, nên bắt đầu lại, chỉ giữ tên */
  if (!S.d.f) S.d.f = {}; /* cờ "đã làm" của từng màn: f['ga.khóa lưu'], ví dụ f['4.offer4'] */
  cut11(); cut22(); cut21(); cut30();
  /* 0.11.0 bớt màn nên số thứ tự màn đổi: giữ mọi câu trả lời, ga chưa xong thì đi lại từ chặng 1 */
  function cut11() {
    var o = { '2.1': '2.age', '3.3': '3.sim3', '4.4': '4.offer4', '5.5': '5.field' }, k, n; if (S.d.cut === 11) return;
    for (k in o) if (S.d.f[k]) { S.d.f[o[k]] = S.d.f[k]; delete S.d.f[k]; }
    for (n in S.pos) if (!S.done[n]) delete S.pos[n];
    for (n in S.d.pt || {}) if (!S.done[n]) delete S.d.pt[n];
    if (S.d.duelA && S.d.duelA.r && typeof S.d.duelA.r[0] === 'number') { delete S.d.duelA; delete S.d.duelB; } /* ga 6 đổi cách lưu các cặp */
    S.d.cut = 11;
  }

  /* 0.30.0 ga 6 làm lại theo ba vòng tròn: bài cũ (so cặp, 3 điều, mức bù) cất ở d.old6. Ga đã xong thì vẫn tính là xong, đang học dở thì học lại từ chặng 1 */
  function cut30() {
    var t = S.d.top; if (!(t && (t.cut || t.l)) && !S.d.duelA) return; S.d.old6 = { duelA: S.d.duelA, top: t, price: S.d.price, sign6: S.d.sign6 };
    ['duelA', 'top', 'price', 'sign6'].forEach(function (k) { delete S.d[k]; }); if (!S.done[6]) { delete S.pos[6]; if (S.d.pt) delete S.d.pt[6]; }
  }

  /* 0.20.21 tách một số chặng làm hai, nên số thứ tự chặng trong S.d.pt đổi: chặng cũ đã xong thì cả hai phần mới đều là xong. Bài làm giữ nguyên */
  function cut21() {
    var P = S.d.pt, n, l, i, k, o, m, r; if (S.d.pv >= 21) return; S.d.pv = 22; if (!P) return;
    for (n in GA.parts) {
      l = GA.parts[n]; if (!P[n] && !(S.pos[n] > 1)) continue; o = P[n] || {}; m = {}; k = 0;
      for (i = 0; i < l.length; i++) { /* k: số thứ tự của chặng này ở bản cũ */
        r = (+n === 3 && i === 1) || (+n === 4 && i === 1) || (+n === 19 && i === 3) || (i && l[i][5] === 2 && l[i - 1][5] === 1); if (i && !r) k++;
        if (o[k]) m[i] = o[k]; else if (S.pos[n] > l[i][3] && l[i + 1] && S.pos[n] === l[i + 1][3] && ((+n === 4 && !i) || (+n === 19 && i === 2) || (l[i][5] === 1 && l[i + 1][5] === 2))) m[i] = Date.now(); /* đang học dở nửa sau của chặng cũ */
      }
      P[n] = m;
    }
  }

  /* 0.22.0: ga 3 có thêm chặng 2 (tiếng Nhật và hiện trường) và thêm một màn, nên số thứ tự màn từ màn 4 trở đi và chặng từ chặng 2 trở đi đều lùi một. Ba điều hỏi công ty cũng đổi, chỉ còn câu trả lời "bao lâu" là dùng lại được */
  function cut22() {
    var P = S.d.pt, o, x = S.d.itv3; if (S.d.pv === 22) return;
    if (S.pos[3] > 3) S.pos[3]++;
    if (S.d.pgp && String(S.d.pgp.s).indexOf('3/') === 0) delete S.d.pgp;
    if (x && x.i) x.i = x.i.t ? { t: x.i.t } : {};
    if (S.d.pv === 21) { S.d.pv = 22; if ((o = P && P[3])) { P[3] = {}; [0, 0, 1, 2, 3].forEach(function (k, i) { if (o[k] && !(i === 1 && !o[1])) P[3][i] = o[k]; }); } }
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tx(s) { return esc(s).replace(/\[Tên\]/g, esc(S.name || 'bạn')); }
  function save() { S.at = Date.now(); if (!ST.save(S, TOTAL)) say('Trình duyệt không cho lưu bài. Bạn thử tắt chế độ ẩn danh nhé.'); }
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function on(el, ev, fn, o) { if (el) el.addEventListener(ev, fn, o); }
  function each(s, ev, fn) { qa(s, APP).forEach(function (el) { on(el, ev, function (e) { fn(el, e); }); }); }
  /* lời nhắc nổi lên ở mọi phần: Shin ló ra sau khung chữ */
  var sayT, sayN = 0; function say(t) { var el = D.getElementById('say'); el.innerHTML = '<i>' + A.shin('hi').replace('<svg', '<svg data-q="' + ['wave', 'tilt', 'hop'][sayN++ % 3] + '"') + '</i><span>' + esc(t) + '</span>'; el.className = 'on'; clearTimeout(sayT); sayT = setTimeout(function () { el.className = ''; }, 3200); }
  function hush() { clearTimeout(sayT); D.getElementById('say').className = ''; }
  function fk() { return cur.a + '.' + (step().key || cur.s); }
  function flag(v) { if (v === undefined) return S.d.f[fk()]; S.d.f[fk()] = v; save(); }
  function find(l, v) { for (var i = 0; i < l.length; i++) if (l[i].v === v) return l[i]; return null; }
  /* bước có thể có phần nối tiếp trong cùng màn (sub): làm xong phần trên thì phần dưới hiện ra */
  function stepOf(a, key) { var o; ACTS[a].steps.forEach(function (s) { if (s.key === key) o = s; else if (s.sub && s.sub.key === key) o = s.sub; }); return o; }

  /* ---------- khối dùng chung ---------- */
  /* Shin đứng riêng, diễn lần lượt các việc trong q (tên trong shin.js) rồi tự làm trò như thường */
  function shinDo(cl, mood, q) { return '<span class="' + cl + '">' + A.shin(mood).replace('<svg', '<svg data-q="' + q + '" data-o="1"') + '</span>'; }
  /* Shin ngồi trên mép câu hỏi: 0 đang nghĩ cùng, 1 trả lời đúng, 2 trả lời chưa đúng */
  function shinQ(v, cl) { return shinDo(cl || 'gq__s', ['think', 'party', 'encourage'][v], ['tilt look', 'flap dance', 'jolt wave'][v]); }
  function shinSay(t, mood) { return t ? '<div class="shin">' + A.shin(mood || 'hi') + '<p>' + tx(t) + '</p></div>' : ''; }
  /* banner nhỏ của Góc kỹ năng và màn thói quen, cùng kiểu với banner ở Đúc kết. s.tg = dòng nhỏ, s.ic = hình */
  function topH(s) { return '<div class="kpm gkb"><i class="kpm__p">' + A.pic(s.ic, 40) + '</i><div><small>' + esc(s.tg || 'Thói quen cần rèn') + '</small><h1>' + esc(s.h) + '</h1></div></div>' + (s.p ? '<p class="p">' + tx(s.p) + '</p>' : ''); }
  /* chữ Nhật chỉ là chú thích, luôn nằm dưới câu tiếng Việt (0.23.0). jl: bấm vào thì hiện cách đọc; oj: chú thích trong nút chọn */
  function jl(ja, yo) { var k = function (t) { return String(t || '').replace(/\s/g, ''); }; return '<span class="jl' + (yo && k(yo) !== k(ja) ? ' jl--y" role="button" tabindex="0" data-yo="' + esc(yo) + '" title="Xem cách đọc' : '') + '" lang="ja">' + esc(ja) + '</span>'; }
  function oj(vi, ja) { return '<b class="ob">' + esc(vi) + '</b><small class="oj" lang="ja">' + esc(ja) + '</small>'; }
  function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function jaBox(t) { return '<details class="vj"><summary>Xem câu tiếng Nhật</summary><p lang="ja">「' + esc(t) + '」</p></details>'; }
  function word(w) { return w ? '<div class="word"><small>Từ hôm nay</small><button type="button" class="spk" data-say="' + esc(w.ja) + '" aria-label="Nghe từ ' + esc(w.vi) + '">' + A.ic('sound') + '</button><b>' + esc(cap1(w.vi)) + '</b>' + (w.ja.length > 12 || w.ja === w.yomi ? jl(w.ja, w.yomi) : '<span class="jl" lang="ja">' + esc(w.ja) + ' (' + esc(w.yomi) + ')</span>') + (w.note ? '<p>' + esc(w.note) + '</p>' : '') + '</div>' : ''; }
  function listH(s) { return (s.lt ? '<p class="lt">' + tx(s.lt) + '</p>' : '') + (s.list ? '<ul class="ls">' + s.list.map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ul>' : ''); }
  function head(s) { return '<h1>' + tx(s.h) + '</h1>' + (s.p ? '<p class="p">' + tx(s.p) + '</p>' : ''); }
  function btn(id, t, c) { return '<button type="button" class="btn ' + (c || '') + '" id="' + id + '">' + t + '</button>'; }
  /* cuộn cho thấy phần vừa hiện ra nếu nó nằm khuất */
  function show(sel) { var l = qa(sel, APP), e = l[l.length - 1], r; if (!e) return; r = e.getBoundingClientRect(); if (!e.offsetParent || r.bottom > W.innerHeight - 96) PG.into(e, { block: r.height > W.innerHeight - 170 ? 'start' : 'end', behavior: 'smooth' }); }
  /* Bài học (0.29.0): tờ giấy chỉ có tên, chạm vào thì chữ mới hiện ra. Chữ giữ sẵn chỗ nên trang không bị xô. S.d.vo[mã] = 1: đã mở */
  function voK(v) { var h = 7, i; for (i = 0; i < v.vi.length; i++) h = (h * 31 + v.vi.charCodeAt(i)) % 999983; return h; }
  function voiceH(v) { var k = v && voK(v), o = v && (S.d.vo || {})[k]; return v ? '<figure class="voice' + (o ? '' : ' voice--c') + '"><figcaption>Bài học</figcaption>' + (o ? '' : '<button type="button" class="voice__o" data-vo="' + k + '"><span>' + A.ic('hand', 20) + 'Chạm vào đây để đọc</span></button>') + '<p>“' + esc(v.vi) + '”</p>' + (v.n ? '<p class="voice__n">' + esc(v.n) + '</p>' : '') + '<small>' + esc(v.who) + '. ' + esc(v.d) + '. <a target="_blank" rel="noopener" href="' + v.u + '">Bài gốc</a></small>' + jaBox(v.ja) + '</figure>' : ''; }
  on(D, 'click', function (e) {
    var b = e.target.closest && e.target.closest('[data-vo]'), f; if (!b) return; f = b.parentNode; (S.d.vo = S.d.vo || {})[b.getAttribute('data-vo')] = 1; save();
    f.removeChild(b); f.classList.remove('voice--c'); f.classList.add('voice--on'); f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); snd('tick');
  });
  /* bài đọc dạng trò chuyện (0.21.0): học viên bấm câu hỏi, câu trả lời hiện ra. S.d.tc[bài] = số câu đã hỏi */
  function tcOf(i) { var r, n; for (n in ACTS) (ACTS[n].steps || []).forEach(function (s) { (s.reads || s.rd9 || s.rd10 || []).concat(s.itv || [], s.by ? Object.keys(s.by).map(function (k) { return s.by[k]; }) : []).forEach(function (x) { x = x.itv || x; if (x.i === i && x.chat) r = x; }); }); return r; }
  /* chat.w = [[tên, gương mặt A.face]]: nhiều người cùng trả lời thì câu trả lời thứ tư (x[3]) là số thứ tự người nói */
  function tcW(r, x) { var w = r.chat.w[(x && x[3]) || 0]; return '<i class="tc__a">' + (w[1].pic ? A.pic(w[1].pic, 40) : A.face(w[1]).replace('0 0 56 64', '4 3 48 48')) + '</i>'; }
  function tcA(r, x) { return r.chat.w ? tcW(r, x) : '<i class="tc__a">' + (r.i === 'waka' ? A.waka() : PH.r[r.i] ? photo(PH.r[r.i]) : A.story(r.i, '').replace('0 0 320 190', r.chat.av).replace(' role="img" aria-label=""', ' aria-hidden="true"')) + '</i>'; }
  function tcM(t) { return '<p class="tc__m">' + esc(t) + '</p>'; }
  function tcL(x) { return [].concat(x[1]); } /* một câu trả lời có thể là nhiều tin nhắn; hình chỉ nằm cạnh tin cuối */
  function tcB(r, x, k) { var l = tcL(x), z = k === l.length - 1, w = r.chat.w; return (w && w.length > 1 && !k ? '<p class="tc__w">' + esc(w[x[3] || 0][0]) + '</p>' : '') + '<div class="tc__r' + (z ? '' : ' tc__r--m') + '">' + (z ? tcA(r, x) : '') + '<p>“' + esc(l[k]) + '”</p></div>' + (z && x[2] ? '<p class="tc__n">' + esc(x[2]) + '</p>' : ''); }
  function tcR(r, x) { return tcL(x).map(function (y, k) { return tcB(r, x, k); }).join(''); }
  function tcN(r, n) { var x = r.chat.l[n]; return x ? '<div class="tc__q"><small>' + (n ? 'Bạn hỏi tiếp nhé' : 'Bạn bấm vào câu hỏi để bắt đầu nhé') + '</small><button type="button" data-tcq="' + n + '"><span>' + esc(x[0]) + '</span>' + A.ic('next', 18) + '</button></div>' : r.q ? '<p class="read__q">' + esc(r.q) + '</p>' : ''; }
  function tcH(r) { var n = r.chat.all ? r.chat.l.length : (S.d.tc || {})[r.i] || 0; /* chat.all: hiện sẵn cả bài, không cần bấm từng câu */ return '<header>' + (r.chat.w && r.chat.w.length > 1 ? '<span class="tc__g">' + r.chat.w.map(function (w, k) { return tcW(r, [0, 0, 0, k]); }).join('') + '</span>' : tcA(r)) + '<p><b>' + esc(r.chat.n) + '</b><small>' + esc(r.chat.r) + '</small></p></header><div class="tc__l" role="log">' + r.chat.l.slice(0, n).map(function (x) { return tcM(x[0]) + tcR(r, x); }).join('') + '</div>' + tcN(r, n); }
  /* phỏng vấn nằm ngay trong chặng (0.21.4), cùng kiểu trò chuyện; nguyên văn và nguồn nằm trong mục gập */
  /* phỏng vấn dựng từ lời trong clip (0.29.0) không có ja, chỉ có một dòng ghi chú; inr: nằm trong thẻ Xem thêm nên không tách trang */
  function itvH(r, inr) { return r ? '<section class="itv' + (inr ? ' itv--r' : ' pgb') + '"><h2>' + esc(r.h) + '</h2><p>' + esc(r.p) + '</p><div class="tc" data-tc="' + r.i + '">' + tcH(r) + '</div>' + (r.ja ? '' : '<p class="cap">' + esc(r.c || 'Lời trong clip, có biên tập nhẹ cho dễ đọc. Gương mặt là hình vẽ.') + '</p>') + '</section>' + (!r.ja ? '' : '<details class="more"><summary>Nguyên văn tiếng Nhật và nguồn</summary><p>Lời của cô được dịch từ hai bài phỏng vấn. Hình cô là hình vẽ.</p><ul class="ls" lang="ja">' + r.ja.map(function (x) { return '<li>「' + esc(x) + '」</li>'; }).join('') + '</ul><p class="cap">Nguồn: ' + r.s.map(function (x) { return '<a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }).join('; ') + '</p></details>') : ''; }
  on(D, 'click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tcq]'), w, r, n, x, g; if (!b) return; w = b.closest('[data-tc]'); r = tcOf(w.getAttribute('data-tc')); n = +b.getAttribute('data-tcq'); x = r.chat.l[n];
    (S.d.tc = S.d.tc || {})[r.i] = n + 1; save(); b = b.parentNode; b.parentNode.removeChild(b); g = q('.tc__l', w); g.insertAdjacentHTML('beforeend', tcM(x[0]));
    function see(z) { z.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }
    (function next(k) { /* từng tin hiện ra lần lượt, trước mỗi tin có dấu đang gõ */
      g.insertAdjacentHTML('beforeend', '<div class="tc__r tc__t">' + tcA(r, x) + '<p aria-label="Đang gõ"><u></u><u></u><u></u></p></div>'); see(g.lastChild);
      W.setTimeout(function () { if (!D.body.contains(w)) return; g.removeChild(q('.tc__t', g)); g.insertAdjacentHTML('beforeend', tcB(r, x, k)); if (k + 1 < tcL(x).length) next(k + 1); else { w.insertAdjacentHTML('beforeend', tcN(r, n + 1)); see(w.lastChild); } }, RM ? 0 : k ? 1300 : 900);
    })(0);
  });
  /* bài đọc; có yt thì phần mở ra là một đoạn clip, chỉ tải khi học viên mở. p: mỗi đoạn là một câu chữ, hoặc [chữ Nhật, cách gọi, lời giải thích] thì thành một hàng có chữ Nhật lớn. s: một nguồn, hoặc danh sách nhiều nguồn */
  function readsH(l) { return (l || []).map(function (r) { return r.yt ? '<details class="read read--v"><summary><i>' + A.ic('play', 20) + '</i><span><small>Xem thêm, ' + esc(r.m) + '</small><b>' + esc(r.t) + '</b></span></summary><div>' + K.video.clip(r, '', 1) + (r.q && !r.itv ? '<p class="read__q">' + esc(r.q) + '</p>' : '') + '</div></details>' : '<details class="read"><summary><i>' + A.ic('book', 20) + '</i><span><small>Đọc thêm, ' + r.m + ' phút</small><b>' + esc(r.t) + '</b></span></summary><div>' + (r.ch ? chartH(r.ch) : PH.r[r.i] ? photo(PH.r[r.i]) : A.story(r.i, r.ia)) + (r.chat ? '<div class="tc" data-tc="' + r.i + '">' + tcH(r) + '</div>' : r.p.map(function (x) { return x.join ? '<p class="gw"><b>' + esc(x[1]) + '</b><small>' + esc(x[0]) + '</small><span>' + esc(x[2]) + '</span></p>' : '<p>' + esc(x) + '</p>'; }).join('') + (r.q ? '<p class="read__q">' + esc(r.q) + '</p>' : '')) + (r.s ? '<p class="cap">Nguồn: ' + (r.s[0].join ? r.s : [r.s]).map(function (y) { return y[1] ? '<a target="_blank" rel="noopener" href="' + y[1] + '">' + esc(y[0]) + '</a>' : esc(y[0]); }).join('; ') + '</p>' : '') + '</div></details>'; }).join(''); }
  function extra(s) { var k = K[s.k]; return !k.rev || k.rev(s) ? voiceH(s.voice) + readsH(s.reads) + tikH(s.tik) : ''; }
  /* mời đọc bài gốc trên Tikme: [tên bài, địa chỉ, bài có gì] */
  function tikH(t) { return t ? '<a class="tik" target="_blank" rel="noopener" href="' + t[1] + '"><span><small>Bài gốc trên <img src="img/tikme.webp" width="76" height="22" alt="Tikme"></small><b>' + esc(t[0]) + '</b><em>' + esc(t[2]) + '</em></span>' + A.ic('out', 18) + '</a>' : ''; }
  /* biểu đồ thanh ngang trong bài đọc: { t: tên, u: đơn vị, r: [lý do, số, 1 = tô đậm], k: ý nghĩa của màu đậm, n: ghi chú } */
  function chartH(c) { var m = Math.max.apply(null, c.r.map(function (x) { return x[1]; })); return '<figure class="cht"><figcaption><b>' + esc(c.t) + '</b><small>' + esc(c.u) + '</small></figcaption><ul>' + c.r.map(function (x) { return '<li class="' + (x[2] ? 'hi' : '') + '"><span>' + esc(x[0]) + '</span><p><i style="width:' + x[1] / m * 100 + '%"></i><b>' + String(x[1]).replace('.', ',') + '</b></p></li>'; }).join('') + '</ul><p class="cht__k"><i></i>' + esc(c.k) + '</p><p class="cap">' + esc(c.n) + '</p></figure>'; }
  function speak(t, rt) {
    var sy = W.speechSynthesis; if (!sy || !W.SpeechSynthesisUtterance) { say('Máy của bạn chưa đọc được tiếng Nhật.'); return; }
    var u = new W.SpeechSynthesisUtterance(t), v = (sy.getVoices() || []).filter(function (x) { return /^ja/i.test(x.lang); })[0];
    u.lang = 'ja-JP'; u.rate = rt || .85; if (v) u.voice = v; sy.cancel(); sy.speak(u);
  }
  /* kéo một phần tử; done(x, y) trả về true nếu thả đúng chỗ. Không kéo mà chỉ bấm thì gọi tap(). */
  function drag(el, o) {
    var hd = o.h || el, act = 1, tm; /* o.h = tay nắm: chỉ kéo được từ đó, chỗ khác vẫn cuộn trang. o.hold = kéo cả phần tử: trên điện thoại giữ yên một chút rồi kéo, vuốt nhanh thì vẫn cuộn trang */
    if (o.hold) hd.addEventListener('touchmove', function (e) { if (act && el._hd && e.cancelable) e.preventDefault(); }, { passive: false });
    on(hd, 'pointerdown', function (e) {
      if (e.button) return; var x0 = e.clientX, y0 = e.clientY, mv = 0;
      act = !(o.hold && e.pointerType === 'touch'); el._hd = 1; clearTimeout(tm);
      if (act) try { hd.setPointerCapture(e.pointerId); } catch (er) {} else tm = setTimeout(function () { act = 1; el.classList.add('lift'); }, 180);
      function m(v) { var dx = v.clientX - x0, dy = v.clientY - y0; if (!act) { if (Math.abs(dx) + Math.abs(dy) > 9) clearTimeout(tm); return; } if (!mv && Math.abs(dx) + Math.abs(dy) < 7) return; mv = 1; el.classList.add('drag'); el.style.transform = 'translate(' + dx + 'px,' + (o.lockY ? 0 : dy) + 'px)'; if (o.move) o.move(v.clientX, v.clientY, dx, dy); }
      function u(v) {
        hd.removeEventListener('pointermove', m); hd.removeEventListener('pointerup', u); hd.removeEventListener('pointercancel', c);
        end(); if (!mv) return; el._mv = 1; setTimeout(function () { el._mv = 0; }, 60);
        if (!o.done(v.clientX, v.clientY, v.clientX - x0, v.clientY - y0)) el.style.transform = '';
      }
      function c() { hd.removeEventListener('pointermove', m); hd.removeEventListener('pointerup', u); hd.removeEventListener('pointercancel', c); end(); el.style.transform = ''; }
      function end() { clearTimeout(tm); el._hd = 0; el.classList.remove('drag', 'lift'); }
      hd.addEventListener('pointermove', m); hd.addEventListener('pointerup', u); hd.addEventListener('pointercancel', c);
    });
    if (o.tap) on(el, 'click', function () { if (!el._mv) o.tap(); });
  }
  function inside(el, x, y) { var r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }

  /* ================= các kiểu màn ================= */
  var K = {};

  K.read = { h: function (s) { return head(s) + tilesH(s.tiles) + rowsH(s.rows) + listH(s) + word(s.word) + shinSay(s.note); } };

  /* ---------- kiểu màn cho phần khó hơn (0.2.0) ---------- */
  function rowsH(l) { return l ? '<ol class="how">' + l.map(function (x) { return '<li>' + A.pic(x[0], 44) + '<div><b>' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></div></li>'; }).join('') + '</ol>' : ''; }
  function tilesH(l) { return l ? '<div class="tiles">' + l.map(function (x) { return '<div>' + A.pic(x[0]) + '<b>' + esc(x[1]) + '</b></div>'; }).join('') + '</div>' : ''; }
  function whyBox(s, o, w) { return '<div class="qbox" id="qb"><small>' + esc(s.ql || 'Bạn tự hỏi mình thêm') + '</small><p>' + esc(o.q) + '</p></div><label class="fl">' + esc(s.ph) + '<textarea rows="3" maxlength="300">' + esc(w) + '</textarea></label>'; }
  function fields(v) { return '<div class="flds">' + W.CDKS_FIELDS.map(function (x) { return '<button type="button" class="fld" data-f="' + x.v + '" aria-pressed="' + (x.v === v) + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>'; }
  function jpH(x) { return '<div class="jp"><button type="button" class="spk" data-say="' + esc(x.ja) + '" aria-label="Nghe câu này bằng tiếng Nhật">' + A.ic('sound') + '</button><div><b>' + esc(x.vi) + '</b>' + jl(x.ja, x.yomi) + '</div></div>'; }

  /* cái được và cái mất của một cách, đặt cạnh nhau. o.g, o.l là danh sách câu ngắn */
  function gl(o) { return '<div class="gls">' + [['g', 'Được', o.g], ['l', 'Mất', o.l]].map(function (x) { return '<div class="gls__' + x[0] + '"><b>' + (x[0] === 'g' ? A.ic('check', 18) : '<i></i>') + x[1] + '</b><ul>' + x[2].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>'; }
  function exp() { return (S.d.pf || {}).e; }

  /* câu có đáp án: chọn xong thì hiện lý do của mọi câu */
  /* từng cặp hồ sơ: chọn hồ sơ được duyệt, rồi chọn điểm quyết định */
  /* đọc lời mời làm việc, bấm vào dòng cần hỏi lại */
  K.profile = {
    h: function (s) { var d = S.d[s.key] || {}, o = find(s.opts, d.e); return head(s) + '<div class="pick pick--r">' + s.opts.map(function (x) { return '<button type="button" class="pk" data-v="' + x.v + '" aria-pressed="' + (d.e === x.v) + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>' + (o ? shinSay(o.rep) : '') + '<p class="lt">' + esc(s.fl) + '</p>' + fields(d.f); },
    w: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); each('.pk', 'click', function (b) { d.e = b.getAttribute('data-v'); save(); draw(1); }); each('.fld', 'click', function (b) { d.f = b.getAttribute('data-f'); S.d.field = d.f; save(); draw(1); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return d.e && d.f; },
    hold: function (s) { var d = S.d[s.key] || {}; return [['.pick', d.e, 'Bạn chọn số năm đi làm nhé.'], ['.flds', d.f, 'Bạn chọn ngành của mình nhé.']]; }
  };

  /* 4 cách, mỗi cách một hình; bấm để xem được và mất; chọn rồi viết lý do */
  /* đổi từ cho đúng nghề của học viên: l là danh sách [từ cũ, từ mới] */
  function swap(o, l) { var t = JSON.stringify(o); l.forEach(function (z) { t = t.split(z[0]).join(z[1]); }); return JSON.parse(t); }
  function mySub(s) { var l = (s.byf || {})[myField()]; return l ? swap({ k: s.k, key: s.key, h: s.h, p: s.p, pBy: s.pBy, opts: s.opts, ph: s.ph, ql: s.ql, need: s.need }, l) : s; }
  K.trade = {
    h: function (s) {
      s = mySub(s);
      var d = S.d[s.key] || {}, k = U.k || d.v, o = find(s.opts, k), c = find(s.opts, d.v);
      return head({ h: s.h, p: (s.pBy && s.pBy[exp()]) || s.p }) + '<div class="pick">' + s.opts.map(function (x) { return '<button type="button" class="pk' + (d.v === x.v ? ' sel' : '') + '" data-v="' + x.v + '" aria-pressed="' + (k === x.v) + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>' +
        (o ? '<div class="det" id="det"><b class="det__t">' + esc(o.t) + '</b>' + gl(o) + (d.v === k ? '<p class="picked">' + A.ic('check', 20) + 'Bạn đã chọn cách này</p>' : btn('pk', 'Mình chọn cách này', 'btn--soft')) + '</div>' : '') + (c ? whyBox(s, c, d.w) : '');
    },
    w: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); each('.pk', 'click', function (b) { U.k = b.getAttribute('data-v'); draw(1); show('#det'); }); on(q('#pk'), 'click', function () { d.v = U.k; save(); draw(1); show('.fl'); }); on(q('textarea', APP), 'input', function () { d.w = this.value; save(); nav(); }); },
    rev: function (s) { return (S.d[s.key] || {}).v; },
    ok: function (s) { var d = S.d[s.key] || {}; return d.v && (d.w || '').trim(); }
  };

  /* câu có đáp án: chọn xong thì hiện lý do của mọi câu */
  function optsH(s) {
    var v = S.d[s.key], o = v != null, mx = 60;
    if (!o && s.opts[0].pic) return '<div class="pick">' + s.opts.map(function (x, i) { return '<button type="button" class="pk opt" data-i="' + i + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>';
    return '<div class="opts opts--1">' + s.opts.map(function (x, i) { return '<button type="button" class="opt opt--q' + (o ? (x.ok ? ' yes' : v === i ? ' non' : ' oth') : '') + '" data-i="' + i + '"' + (o ? ' disabled' : '') + '>' + (o && (x.ok || v === i) ? '<small class="mk">' + (x.ok ? (v === i ? 'Bạn chọn đúng' : 'Đáp án') : 'Bạn chọn') + '</small>' : '') + '<b>' + esc(x.t) + '</b>' + (o && x.n ? '<span class="hb"><u style="width:' + x.n / mx * 100 + '%"></u><i>' + String(x.n).replace('.', ',') + '%</i></span>' : '') + (o ? '<span>' + esc(x.w) + '</span>' : '') + '</button>'; }).join('') + '</div>' + (o ? crowdH(s.crowd) + shinSay(s.after, s.opts[v].ok ? 'proud' : 'hi') : '');
  }
  function crowdH(c) {
    if (!c) return ''; var g = function (x) { var t = '', i; for (i = 0; i < 100; i++) t += '<rect x="' + (i % 10) * 12 + '" y="' + Math.floor(i / 10) * 12 + '" width="9" height="9" rx="2" fill="' + (i < x[1] ? '#2C5BC4' : '#D3E0F6') + '"/>'; return '<div><b>' + esc(x[2]) + '</b><svg viewBox="0 0 117 117" aria-hidden="true">' + t + '</svg><span>' + esc(x[0]) + '</span></div>'; };
    return '<div class="crowd"><p>' + esc(c.t) + '</p><div>' + g(c.a) + g(c.b) + '</div></div>';
  }
  function optsW(s) { each('.opt', 'click', function (b) { S.d[s.key] = +b.getAttribute('data-i'); save(); draw(1); }); }
  K.quiz = { h: function (s) { return head(s) + '<p class="lt">' + esc(s.q) + '</p>' + optsH(s); }, w: function (s) { if (S.d[s.key] == null) optsW(s); }, ok: function (s) { return S.d[s.key] != null; } };

  /* tự lọc số liệu trên hình xưởng, so các lần lọc với nhau, rồi mới kết luận */
  K.lab = {
    cut: function (s, ca, lo) { var p = 0, e = 0; ['d', 'n'].forEach(function (c) { ['A', 'B'].forEach(function (l) { if ((ca === 'all' || ca === c) && (lo === 'all' || lo === l)) { p += s.data[c + l][0]; e += s.data[c + l][1]; } }); }); return { p: p, e: e, r: e / p * 100 }; },
    nm: function (ca, lo) { return (ca === 'all' ? 'Cả hai ca' : ca === 'd' ? 'Ca ngày' : 'Ca đêm') + ', ' + (lo === 'all' ? 'cả hai lô' : 'lô ' + lo); },
    h: function (s) {
      var me = this, d = S.d.labV || (S.d.labV = ['all|all']), ca = U.ca || 'all', lo = U.lo || 'all', x = this.cut(s, ca, lo), n = Math.round(x.r * 4), t = '', i, bad = {}, z = 37, pc = function (r) { return (Math.round(r * 10 + 1e-6) / 10).toFixed(1).replace('.', ',') + '%'; }, chip = function (g, v, l, cur) { return '<button type="button" class="cp" data-g="' + g + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + l + '</button>'; };
      for (i = 0; i < n; i++) { z = (z * 73 + 41) % 400; while (bad[z]) z = (z + 1) % 400; bad[z] = 1; }
      for (i = 0; i < 400; i++) t += '<rect x="' + (i % 40) * 8 + '" y="' + Math.floor(i / 40) * 8 + '" width="6" height="6" rx="1" fill="' + (bad[i] ? '#C2402C' : '#C3CEE6') + '"/>';
      return head(s) + photo(s.ph) + '<div class="lab">' + A.press(ca, lo) + '<p class="lab__h">' + esc(s.how) + '</p><div class="lab__c"><div>' + chip('ca', 'all', 'Cả hai ca', ca) + chip('ca', 'd', 'Ngày', ca) + chip('ca', 'n', 'Đêm', ca) + '</div><div>' + chip('lo', 'all', 'Cả hai lô', lo) + chip('lo', 'A', 'Lô A', lo) + chip('lo', 'B', 'Lô B', lo) + '</div></div>' +
        '<div class="lab__r"><b>' + pc(x.r) + ' lỗi</b><span>' + x.e + ' trong ' + String(x.p).replace(/\B(?=(\d{3})+$)/g, '.') + ' sản phẩm bị lỗi</span></div><svg class="lab__d" viewBox="0 0 318 78" role="img" aria-label="Khoảng ' + n + ' trong số 400 sản phẩm bị lỗi">' + t + '</svg></div>' +
        '<p class="lt">Những lần bạn đã xem</p><div class="cmp">' + d.map(function (k) { var a = k.split('|'), y = me.cut(s, a[0], a[1]); return '<div' + (k === ca + '|' + lo ? ' class="cur"' : '') + '><span>' + me.nm(a[0], a[1]) + '</span><i><u style="width:' + y.r / 4 * 100 + '%"></u></i><b>' + pc(y.r) + '</b></div>'; }).join('') + '</div>' +
        (d.length < s.views && S.d[s.key] == null ? '<p class="cap">Bạn xem thêm ' + (s.views - d.length) + ' cách lọc nữa thì câu hỏi sẽ mở ra.</p>' : '<p class="lt" id="lq">' + esc(s.q) + '</p>' + optsH(s));
    },
    w: function (s) {
      function set(g, v) { U[g] = v; var k = (U.ca || 'all') + '|' + (U.lo || 'all'), l = S.d.labV; if (l.indexOf(k) < 0) { l.push(k); save(); } draw(1); }
      each('.cp', 'click', function (b) { set(b.getAttribute('data-g'), b.getAttribute('data-v')); });
      each('.tg', 'click', function (g) { var k = g.getAttribute('data-tg'), l = k === 'ca' ? ['all', 'd', 'n'] : ['all', 'A', 'B']; set(k, l[(l.indexOf(U[k] || 'all') + 1) % 3]); });
      if (S.d[s.key] == null) optsW(s);
    }, rev: function (s) { return S.d[s.key] != null; }, ok: function (s) { return S.d[s.key] != null; }
  };

  /* ghép tin nhắn từ 3 mảnh rồi gửi. Chưa đủ ý thì người nhận hỏi lại, Shin hỏi có muốn báo cáo lại không; không muốn thì vẫn đi tiếp được (0.21.4). d.re = đang báo cáo lại */
  K.msg = {
    h: function (s) {
      var d = S.d[s.key] || { c: [], log: [] }, me = '', ask = !d.ok && d.log.length && !d.re;
      d.log.slice(-1).forEach(function (x) { me += '<div class="bb bb--me">' + x.c.map(function (i, k) { return esc(s.parts[k].o[i][0]); }).join(' ') + '</div>' + (x.r ? '<div class="bb">' + esc(x.r) + '</div>' : ''); });
      return head(s) + '<div class="chat"><div class="chat__h">' + A.pic('talk', 26) + '<b>' + esc(s.who) + '</b></div><div class="chat__b">' + (me || '<p class="cap c">Trưởng phòng đang chờ tin của bạn.</p>') + (d.ok ? '<div class="bb">' + jpH(s.done) + '</div>' : '') + '</div>' +
        (d.ok || ask ? '' : '<div class="chat__w">' + s.parts.map(function (p, k) { var at = U.mk == null ? s.parts.reduce(function (z, y, j) { return z < 0 && d.c[j] == null ? j : z; }, -1) : U.mk; if (k !== at) return d.c[k] == null ? '<p class="pc0">' + (k + 1) + '. ' + esc(p.t) + '</p>' : '<button type="button" class="pcx" data-mk="' + k + '"><small>' + (k + 1) + '. ' + esc(p.t) + '</small>' + esc(p.o[d.c[k]][0]) + '<i>Đổi</i></button>'; return '<fieldset><legend>' + (k + 1) + '. ' + esc(p.t) + '</legend>' + p.o.map(function (x, i) { return '<button type="button" class="pc" data-k="' + k + '" data-i="' + i + '" aria-pressed="' + (d.c[k] === i) + '">' + esc(x[0]) + '</button>'; }).join('') + '</fieldset>'; }).join('') + btn('sd', 'Gửi') + '</div>') + '</div>' + (ask ? '<div class="ask2 pgj">' + shinSay(s.ask, 'think') + '<div class="ask2__b">' + btn('ag', 'Báo cáo lại', 'btn--soft') + btn('gn', 'Không, đi tiếp', 'btn--soft') + '</div></div>' : '') + (d.ok || ask ? '<div class="pgb lat">' + (d.ok ? shinSay(s.after, 'proud') : shinSay(s.skip)) + '</div>' : '') + (d.log.length && !d.re ? word(s.word) : '') + (d.ok ? btn('re', 'Viết lại', 'btn--link') : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = { c: [], log: [] });
      each('.pc', 'click', function (b) { var k = b.getAttribute('data-k'); d.c[k] = +b.getAttribute('data-i'); U.mk = null; save(); draw(1); show('.chat__w'); });
      each('[data-mk]', 'click', function (b) { U.mk = +b.getAttribute('data-mk'); draw(1); });
      on(q('#sd'), 'click', function () {
        var i, r = ''; for (i = 0; i < s.parts.length; i++) if (d.c[i] == null) { say('Bạn chọn đủ cả 3 mảnh nhé.'); return; }
        for (i = 0; i < s.parts.length && !r; i++) r = s.parts[i].o[d.c[i]][1];
        d.log.push({ c: d.c.slice(), r: r }); d.re = 0; if (!r) d.ok = 1; U.mk = null; save(); draw(1); var c = q('.chat'); PG.into(c, { block: 'start', behavior: 'smooth' });
      });
      on(q('#ag'), 'click', function () { /* mở sẵn phần mà Trưởng phòng vừa hỏi */
        for (var i = 0; i < s.parts.length; i++) if (s.parts[i].o[d.c[i]][1]) { U.mk = i; break; }
        d.re = 1; save(); draw(1); PG.into(q('.chat__w'), { block: 'end', behavior: 'smooth' });
      });
      on(q('#gn'), 'click', function () { q('#nxt').click(); });
      on(q('#re'), 'click', function () { S.d[s.key] = null; save(); draw(); });
    }, rev: function (s) { var d = S.d[s.key] || {}; return (d.log || []).length && !d.re; }, ok: function (s) { return ((S.d[s.key] || {}).log || []).length; }
  };

  /* hai hồ sơ giấy: đóng dấu cho phép lên một hồ sơ, rồi tô dòng quyết định. Mỗi lượt là hai hồ sơ; x.n = tên lượt, hiện ở nút xem lại */
  K.pairs = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = s.items.length, i = U.i, x, c, all = this.ok(s), k;
      if (i == null) { i = 0; while (i < n - 1 && d[i] && d[i].r) i++; U.i = i; } x = s.items[i]; c = d[i] || {}; k = U.k || (c.p ? (x.ok === 'a' ? 'b' : 'a') : 'a');
      var dos = function (z) {
        var col = z === 'a' ? 2 : 3;
        return '<article class="dos" data-z="' + z + '"><header><span>Xét hồ sơ visa <small lang="ja">在留資格審査</small></span><b>Hồ sơ ' + z.toUpperCase() + '</b></header><div class="dos__t"><div class="dos__p">' + A.face(z === 'a' ? x.pa : x.pb) + '</div><p><small>Tên</small><i></i><small>Xin visa</small><b>Kỹ sư (技人国)</b></p></div><div class="dos__r">' + x.rows.map(function (r) { return '<button type="button" class="rw' + (c.r === r[0] || (c.r && x.r.indexOf(r[0]) >= 0) ? ' mark' : '') + '" data-r="' + r[0] + '"' + (c.p && !c.r ? '' : ' disabled') + '><small>' + esc(r[1]) + '</small><b><span>' + esc(r[col]) + '</span></b></button>'; }).join('') + '</div>' +
          (c.p ? '<span class="stp stp--' + (x.ok === z ? 'ok' : 'no') + '" lang="ja">' + (x.ok === z ? '許可' : '不許可') + '</span>' : '<button type="button" class="dos__s" data-p="' + z + '">Đóng dấu vào hồ sơ ' + z.toUpperCase() + '</button>') + '</article>';
      };
      return head(s) + '<div class="dots">' + s.items.map(function (z, m) { return '<button type="button" data-i="' + m + '" class="' + (m === i ? 'cur ' : '') + (d[m] && d[m].r ? 'has' : '') + '" aria-label="Lượt ' + (m + 1) + '">' + (m + 1) + '</button>'; }).join('') + '</div>' +
        (c.p ? '' : '<div class="kit"><span class="hanko" lang="ja" id="hk">許可</span><p>Bạn kéo con dấu lên hồ sơ được duyệt, hoặc bấm nút trên hồ sơ.</p></div>') +
        (c.p && !c.r ? '<div class="qbox' + (U.n ? ' qbox--n' : '') + '" id="qd"><small>' + (U.n ? 'Chưa phải dòng này' : c.p === x.ok ? 'Bạn chọn đúng hồ sơ' : 'Cục Xuất nhập cảnh quyết định ngược lại') + '</small><p>' + (U.n ? esc(U.n) : 'Hồ sơ ' + (x.ok === 'a' ? 'B' : 'A') + ' bị từ chối. Bạn bấm vào dòng trên hồ sơ mà bạn cho là lý do nhé.') + '</p></div>' : '') +
        '<div class="desk" data-on="' + k + '"><div class="desk__t">' + ['a', 'b'].map(function (z) { return '<button type="button" data-k="' + z + '" aria-pressed="' + (k === z) + '">Hồ sơ ' + z.toUpperCase() + '</button>'; }).join('') + '</div><div class="desk__b">' + dos('a') + dos('b') + '</div></div>' +
        (c.r ? '<div class="qbox" id="qw"><small>' + (c.p === x.ok && !c.x ? 'Bạn đúng cả hai phần' : 'Điểm quyết định') + '</small><p>' + esc(x.why) + '</p></div>' + (all ? '' : btn('nx', 'Xem hai hồ sơ tiếp theo')) : '') +
        '<p class="cap">Nội dung dựa theo ví dụ mà Cục Xuất nhập cảnh Nhật công bố. Khóa học viết gọn lại vào mẫu giấy tự vẽ.</p>' +
        (all ? shinSay('Bạn trả lời đúng ngay lần đầu ' + s.items.filter(function (z, m) { return d[m].p === z.ok && !d[m].x; }).length + '/' + n + ' lượt. Muốn xem lại lượt nào, bạn bấm vào nút bên dưới nhé.', 'proud') + '<div class="rvw pgj">' + s.items.map(function (z, m) { return '<button type="button" class="btn btn--soft" data-i="' + m + '"><i>' + (m + 1) + '</i><span>' + esc(z.n) + '</span>' + A.ic('next', 18) + '</button>'; }).join('') + '</div>' : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = {}), x = s.items[U.i], c = d[U.i], busy = 0;
      /* dấu của bạn hiện trên hồ sơ trước, một lúc sau mới tới kết quả của Cục Xuất nhập cảnh */
      function put(z) {
        if (busy) return; busy = 1; var i = U.i, h = q('#hk'), e = q('.dos[data-z="' + z + '"]', APP), m = D.createElement('span');
        m.className = 'stp stp--me'; m.lang = 'ja'; m.textContent = '許可'; e.appendChild(m); if (h) h.style.visibility = 'hidden'; if (navigator.vibrate) try { navigator.vibrate(30); } catch (er) {}
        W.setTimeout(function () { if (!D.body.contains(m)) return; d[i] = { p: z }; U.n = ''; U.k = x.ok === 'a' ? 'b' : 'a'; save(); draw(1); PG.into(q('#qd'), { block: 'center', behavior: 'smooth' }); }, RM ? 500 : 1100);
      }
      each('.dots button,.rvw button', 'click', function (b) { U.i = +b.getAttribute('data-i'); U.k = U.n = ''; draw(1); PG.into(q('.dots'), { block: 'nearest' }); });
      each('.desk__t button', 'click', function (b) { U.k = b.getAttribute('data-k'); draw(1); });
      each('.dos__s', 'click', function (b) { put(b.getAttribute('data-p')); });
      if (q('#hk')) drag(q('#hk'), { move: function (a, b) { qa('.dos').forEach(function (e) { e.classList.toggle('over', !!e.offsetWidth && inside(e, a, b)); }); }, done: function (a, b) { var h = qa('.dos').filter(function (e) { e.classList.remove('over'); return e.offsetWidth && inside(e, a, b); })[0]; if (h) { put(h.getAttribute('data-z')); return 1; } }, tap: function () { say('Bạn kéo con dấu lên hồ sơ, hoặc bấm nút trên hồ sơ nhé.'); } });
      /* lướt chuột hoặc ngón tay tới dòng nào thì gạch dưới dòng đó */
      function hv(e) { var t = D.elementFromPoint(e.clientX, e.clientY), r = t && t.closest && t.closest('.rw:not(:disabled)'); qa('.rw.hv', APP).forEach(function (y) { if (y !== r) y.classList.remove('hv'); }); if (r) r.classList.add('hv'); }
      ['pointerdown', 'pointermove'].forEach(function (v) { on(q('.desk__b'), v, hv, { passive: true }); }); ['pointerleave', 'pointercancel'].forEach(function (v) { on(q('.desk__b'), v, function () { qa('.rw.hv', APP).forEach(function (y) { y.classList.remove('hv'); }); }); });
      each('.rw', 'click', function (b) {
        var k = b.getAttribute('data-r'); if (!c || c.r) return;
        if (x.r.indexOf(k) >= 0) { c.r = k; U.n = ''; save(); draw(1); show('#nx,#qw'); } else { c.x = 1; U.n = x.near[k] || 'Dòng này không phải là chỗ khác nhau quan trọng giữa hai hồ sơ. Bạn so lại các dòng khác nhé.'; save(); draw(1); PG.into(q('#qd'), { block: 'center', behavior: 'smooth' }); }
      });
      on(q('#nx'), 'click', function () { for (var k = 0; k < s.items.length; k++) if (!d[k] || !d[k].r) { U.i = k; break; } U.k = U.n = ''; draw(); });
    }, ok: function (s) { var d = S.d[s.key] || {}; return s.items.every(function (x, i) { return d[i] && d[i].r; }); }
  };

  /* phỏng vấn thử như một cuộc gọi video: câu trả lời đổi theo câu bạn nói, có giới hạn lượt */
  K.talk = {
    h: function (s) {
      var d = S.d[s.key], t = U.t, me = this;
      if (!t) { if (d && d.done) return head({ h: 'Kết quả phỏng vấn thử' }) + this.res(s, d) + btn('go', 'Phỏng vấn lại', 'btn--soft'); return head(s) + s.qs.map(function (x) { return '<div class="qa">' + jpH(x) + '</div>'; }).join('') + '<div class="call">' + A.boss('hi') + '</div>' + btn('go', 'Vào phỏng vấn', 'btn--soft'); }
      var x = s.n[t.at], over = t.end || t.n >= s.max, o = x.o || s.hub.filter(function (y) { return y.end || !t.i[y.g]; });
      return '<div class="call call--on">' + A.boss(x.face || 'hi') + '<span class="call__n">' + esc(s.who) + '</span><span class="call__m" role="img" aria-label="Không khí ' + t.m + '/5">' + [1, 2, 3, 4, 5].map(function (k) { return '<i' + (k <= t.m ? ' class="on"' : '') + '></i>'; }).join('') + '<small>Không khí</small></span><span class="call__u">' + esc((S.name || 'B').trim().charAt(0).toUpperCase()) + '</span>' + jpH(x) + '</div>' + this.goals(s, t.i).replace('"goals"', '"goals goals--s pgj"') +
        (over ? '<p class="cap c">' + (t.end ? 'Cuộc phỏng vấn đã kết thúc.' : 'Bạn đã nói đủ ' + s.max + ' lượt.') + '</p>' + btn('fi', 'Xem kết quả') : '<div class="pgj"><p class="lt">Bạn sẽ nói gì? <small>Còn ' + (s.max - t.n) + ' lượt</small></p><div class="opts opts--1">' + o.map(function (y, k) { return '<button type="button" class="opt say1" data-o="' + k + '">' + oj(y.vi, y.ja) + '</button>'; }).join('') + '</div></div>');
    },
    goals: function (s, i) { return '<div class="goals">' + s.goals.map(function (g) { var v = i[g[0]]; return '<div class="' + (v ? (v[1] > 1 ? 'yes' : 'may') : '') + '">' + A.pic(g[2]) + '<b>' + esc(g[1]) + '</b><small>' + (v ? esc(v[0]) : 'Chưa biết') + '</small></div>'; }).join('') + '</div>'; },
    res: function (s, d) { var full = s.goals.every(function (g) { return d.i[g[0]]; }), soft = s.goals.some(function (g) { return d.i[g[0]] && d.i[g[0]][1] === 1; }); return '<div class="call call--r">' + A.boss(d.m > 3 ? 'smile' : 'hi') + '</div>' + this.goals(s, d.i).replace('"goals"', '"goals pgj"') + shinSay((full ? s.res.full : s.res.part) + (soft ? ' ' + s.res.soft : ''), full ? 'proud' : 'curious'); },
    w: function (s) {
      var t = U.t;
      function keep() { (U.hs = U.hs || []).push(JSON.stringify(U.t || null)); }
      on(q('#go'), 'click', function () { keep(); U.t = { at: 'start', n: 0, m: s.mood, i: {} }; draw(); speak(s.n.start.ja); });
      each('.say1', 'click', function (b) {
        var x = s.n[t.at], o = (x.o || s.hub.filter(function (y) { return y.end || !t.i[y.g]; }))[+b.getAttribute('data-o')], y;
        keep(); t.n++; t.m = Math.max(1, Math.min(5, t.m + (o.m || 0))); if (o.end) { t.end = 1; draw(); return; }
        t.at = o.to; y = s.n[o.to]; if (y.i) t.i[y.i[0]] = [y.i[1], y.i[2]]; draw(); speak(y.ja);
      });
      on(q('#fi'), 'click', function () { keep(); S.d[s.key] = { done: 1, i: t.i, m: t.m }; U.t = null; save(); draw(); });
    },
    rev: function (s) { return this.ok(s); },
    pre: function () { return U.t ? 2 : U.hs && U.hs.length ? 3 : 0; }, /* số bước đã qua trước lần vẽ này, để thanh bước không lùi lại */
    undo: function () { if (!U.hs || !U.hs.length) return 0; U.t = JSON.parse(U.hs.pop()); return 1; }, /* nút lùi: về lượt nói ngay trước đó */ ok: function (s) { return !U.t && (S.d[s.key] || {}).done; }
  };

  /* tờ giấy mời làm việc: tô dòng cần hỏi, rồi bấm từng dòng để xem nhận xét */
  K.offer = {
    h: function (s) {
      var l = S.d[s.key] || [], o = flag(), hot = s.rows.filter(function (r) { return r.hot; }).length, hit = s.rows.filter(function (r, i) { return r.hot && l.indexOf(i) >= 0; }).length;
      if (o && U.o == null) { U.o = 0; s.rows.some(function (r, i) { if (r.hot && l.indexOf(i) < 0) { U.o = i; return 1; } }); }
      return head(s) + (o ? '<p class="sent">Bạn tìm được ' + hit + '/' + hot + ' dòng nên hỏi lại công ty. Bạn bấm vào từng dòng để xem vì sao nhé.</p>' + shinSay(s.after) : '') + '<div class="offer"><header><b>' + esc(s.head) + '</b><span lang="ja">労働条件通知書</span><small>' + esc(s.job) + '</small></header>' + s.rows.map(function (r, i) { var p = l.indexOf(i) >= 0; return '<button type="button" class="ofr' + (o ? (r.hot ? ' hot' : ' norm') + (r.bad ? ' bad' : '') : '') + '" data-i="' + i + '" aria-pressed="' + p + '"><small>' + esc(r.l) + '</small><b><mark>' + esc(r.v) + '</mark></b>' + (o ? '<i class="ofr__m">' + (r.bad ? '!' : r.hot ? '?' : A.ic('check', 16)) + '</i>' : '') + (o && r.bad ? '<em class="ofr__b">' + esc(r.bad) + '</em>' : '') + (o && U.o === i ? '<span>' + esc(r.w) + '</span>' : '') + '</button>'; }).join('') + '<footer><span>Ký tên</span><i></i></footer></div><p class="cap">' + esc(s.made) + '</p>' + (o ? btn('re', 'Làm lại', 'btn--link') : btn('go', 'Xem nhận xét', 'btn--soft'));
    },
    w: function (s) {
      each('.ofr', 'click', function (b) { var i = +b.getAttribute('data-i'), l, k; if (flag()) { U.o = i; draw(1); return; } l = (S.d[s.key] || []).slice(); k = l.indexOf(i); if (k >= 0) l.splice(k, 1); else l.push(i); S.d[s.key] = l; save(); b.setAttribute('aria-pressed', k < 0); });
      on(q('#go'), 'click', function () { if ((S.d[s.key] || []).length < 3) { say(s.need); return; } flag(1); draw(); }); on(q('#re'), 'click', function () { S.d[s.key] = []; U.o = null; flag(0); draw(); });
    }, ok: function () { return flag(); }
  };

  /* nút cộng, trừ thay cho thanh trượt. k = tên giá trị. Bấm thì đổi 1, giữ thì đổi liên tục.
     pmW(step, end): step(k, ±1, nút) đổi giá trị ngay trên màn; end() chạy khi học viên nhả tay */
  function pmH(k, t, l) { return '<div class="pm" role="group" aria-label="' + esc(l) + '"><button type="button" data-pm="' + k + '" data-by="-1" aria-label="Bớt">−</button><b data-pv="' + k + '" aria-live="polite">' + esc(t) + '</b><button type="button" data-pm="' + k + '" data-by="1" aria-label="Thêm">+</button></div>'; }
  function pmW(step, end) {
    qa('[data-pm]', APP).forEach(function (b) {
      var t = 0, held = 0, k = b.getAttribute('data-pm'), by = +b.getAttribute('data-by');
      function stop() { clearTimeout(t); t = 0; }
      on(b, 'pointerdown', function () { stop(); held = 0; t = W.setTimeout(function run() { if (!D.contains(b)) return; held = 1; step(k, by, b); t = W.setTimeout(run, 90); }, 420); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (e) { on(b, e, function () { stop(); if (held && e !== 'pointerup') { held = 0; end(k); } }); });
      on(b, 'contextmenu', function (e) { e.preventDefault(); });
      on(b, 'click', function () { stop(); if (held) held = 0; else step(k, by, b); end(k); });
    });
  }
  /* ga 5: timeline 6 năm chia ba giai đoạn. Kéo từng thẻ việc vào đúng giai đoạn, hoặc bấm vào giai đoạn đó.
     S.d.fl6 = { f: ngành, n: số thẻ đã xếp đúng }. OD = thứ tự đưa thẻ ra, ZN = thẻ thứ mấy thuộc giai đoạn nào */
  var OD = [3, 1, 0, 4, 2], ZN = [0, 1, 1, 2, 2];
  K.field = {
    at: function (s) { var d = S.d.fl6 || {}; return flag() ? 5 : d.f === this.f(s) ? d.n || 0 : 0; },
    f: function (s) { return S.d[s.key] || myField(); },
    h: function (s) {
      var v = this.f(s), f = find(W.CDKS_FIELDS, v), n, dn; if (!f || U.ch) return head({ h: s.h, p: s.p0 }) + fields(v); n = this.at(s); dn = n > 4;
      return head({ h: s.h, p: n ? '' : s.p }) + '<div class="tml pgj"><p class="tml__f">' + A.pic(f.pic, 30) + '<b>' + esc(f.t) + '</b><button type="button" class="lk" id="chf">Đổi ngành</button></p>' +
        (dn ? '' : '<div class="tcard" id="tc" data-n="' + n + '"><small>Thẻ ' + (n + 1) + '/5</small><b>' + esc(f.tl[OD[n]]) + '</b>' + A.ic('hand', 24) + '</div>') +
        '<div class="tzs">' + s.z.map(function (z, k) {
          var l = f.tl.filter(function (t, i) { return ZN[i] === k && OD.indexOf(i) < n; });
          return '<button type="button" class="tz" data-z="' + k + '"' + (dn ? ' disabled' : '') + '><i>' + A.pic(['plane', 'wrench', 'docpen'][k], 30) + '</i><span><b>' + esc(z) + '</b>' + l.map(function (t) { return '<em' + (t === f.tl[OD[n - 1]] && U.nw ? ' class="tz__n"' : '') + '>' + esc(t) + '</em>'; }).join('') + (dn && k ? '<small>' + esc(k > 1 ? 'Khoảng ' + (f.lb || s.lb) : 'Lúc mới vào: ' + (f.la || s.la)) + '</small>' : '') + '</span></button>';
        }).join('') + '</div></div>' + (dn ? shinSay(s.done, 'proud') + '<p class="cap">' + esc(s.src) + '</p>' : '');
    },
    w: function (s) {
      var me = this, n, c = q('#tc');
      each('.fld', 'click', function (b) { var v = b.getAttribute('data-f'); if (v !== me.f(s)) { flag(0); S.d.fl6 = null; } S.d[s.key] = v; U.ch = 0; save(); draw(1); });
      on(q('#chf'), 'click', function () { U.ch = 1; draw(1); }); if (!c) return; n = me.at(s); U.nw = 0;
      function put(z) {
        var k = ZN[OD[n]]; if (z !== k) { c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); q('small', c).textContent = s.no[z > k ? 0 : 1]; return false; }
        S.d[s.key] = me.f(s); S.d.fl6 = { f: me.f(s), n: n + 1 }; U.nw = 1; if (n === 4) flag(1); save(); snd('ting'); draw(1); return true;
      }
      drag(c, { move: function (x, y) { qa('.tz', APP).forEach(function (e) { e.classList.toggle('ov1', inside(e, x, y)); }); }, done: function (x, y) { var z = -1; qa('.tz', APP).forEach(function (e, i) { e.classList.remove('ov1'); if (inside(e, x, y)) z = i; }); return z >= 0 && put(z); } });
      each('.tz', 'click', function (b) { put(+b.getAttribute('data-z')); });
    },
    ok: function (s) { return this.f(s) && flag(); },
    hold: function (s) { return [['.flds', this.f(s) && !U.ch, 'Bạn chọn ngành của mình nhé.'], ['#tc', 0, s.need]]; }
  };

  K.stamp = {
    h: function (s) {
      var l = S.d[s.key] || [], last = find(s.opts, U.last || l[l.length - 1]);
      return head(s) + '<div class="paper"><small>Lý do của ' + tx('[Tên]') + '</small><div class="seals">' + [0, 1].map(function (i) { var o = find(s.opts, l[i]); return '<span class="seal' + (o ? ' in' : '') + '">' + (o ? esc(o.t) : i + 1) + '</span>'; }).join('') + '</div></div>' +
        '<div class="opts">' + s.opts.map(function (o) { return '<button type="button" class="opt opt--i" aria-pressed="' + (l.indexOf(o.v) >= 0) + '" data-v="' + o.v + '">' + (o.pic ? A.pic(o.pic, 38) : '') + '<span>' + esc(o.t) + '</span></button>'; }).join('') + '</div>' +
        (l.indexOf('khac') >= 0 ? '<label class="fl">Lý do của bạn<input id="own" maxlength="80" value="' + esc(S.d.whyOwn) + '" placeholder="Bạn viết ngắn gọn nhé"></label>' : '') + (last && l.length ? shinSay(last.rep) : '');
    },
    w: function (s) {
      each('.opt', 'click', function (b) { var v = b.getAttribute('data-v'), l = (S.d[s.key] || []).slice(), i = l.indexOf(v); if (i >= 0) l.splice(i, 1); else { if (l.length >= s.max) l.shift(); l.push(v); U.last = v; } if (i >= 0) U.last = null; S.d[s.key] = l; save(); draw(1); });
      on(q('#own'), 'input', function () { S.d.whyOwn = this.value; save(); nav(); });
    }, ok: function (s) { var l = S.d[s.key] || []; return l.length === s.max && (l.indexOf('khac') < 0 || (S.d.whyOwn || '').trim()); }
  };

  K.level = {
    h: function (s) { var v = S.d[s.key]; return head(s) + '<div class="lvl">' + (s.art ? '<div id="la">' + A[s.art](v || 0) + '</div>' : '') + '<b id="lt">' + (v == null ? 'Bạn chưa chọn' : esc(s.lv[v])) + '</b><div class="lvl__x">' + s.lv.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (v === i) + '" aria-label="' + esc(t) + '">' + (i + 1) + '</button>'; }).join('') + '</div><div class="lvl__e"><span>Chưa có</span><span>Đã rõ</span></div></div><div id="rep">' + (v == null ? '' : shinSay(s.rep[v])) + '</div>'; },
    w: function (s) { function set(v) { S.d[s.key] = v; save(); q('#lt').textContent = s.lv[v]; if (s.art) q('#la').innerHTML = A[s.art](v); q('#rep').innerHTML = shinSay(s.rep[v]); qa('.lvl__x button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === v); }); nav(); }
      each('.lvl__x button', 'click', function (b) { set(+b.getAttribute('data-i')); }); },
    ok: function (s) { return S.d[s.key] != null; }
  };

  K.sign = {
    /* rời màn này lần đầu, hoặc sau khi sửa lời nhắn, thì cất lời nhắn vào phong thư (letter.js), xong mới đi tiếp */
    leave: function (s, next) { if (!s.let || S.d.sealed) return 0; if (!q('.lmg', APP)) LT.open({ text: S.d[s.let], sign: S.d[s.key], name: S.name || 'bạn', snd: snd, done: function () { S.d.sealed = Date.now(); save(); next(); } }); return 1; },
    h: function (s) { return head(s) + (s.let ? '<div class="ltp"><p class="ltp__h">Gửi mình,</p><textarea id="ta" rows="4" maxlength="240" placeholder="' + esc(s.ph) + '" aria-label="' + esc(s.h) + '">' + esc(S.d[s.let]) + '</textarea><p class="ltp__v">' + esc(s.vow) + '</p>' : '') + '<div class="signbox"><canvas id="cv" width="640" height="200" aria-label="Ô ký tên"></canvas><span>Ký vào đây</span></div><div class="row">' + btn('nm', 'Dùng tên của mình', 'btn--soft btn--s') + btn('cl', 'Ký lại', 'btn--link') + '</div>' + (s.let ? '</div>' : '') + word(s.word); },
    w: function (s) {
      var c = q('#cv'), g = c.getContext('2d'), dn = 0, img; on(q('#ta'), 'input', function () { S.d[s.let] = this.value; S.d.sealed = 0; save(); nav(); }); g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#1A3A85'; g.fillStyle = '#1A3A85';
      if (S.d[s.key]) { img = new Image(); img.onload = function () { var k = Math.min(1, 200 / (img.height || 200)); g.drawImage(img, 320 - 320 * k, 0, 640 * k, img.height * k); }; img.src = S.d[s.key]; c.parentNode.className += ' has'; }
      function pt(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; }
      function keep() { S.d[s.key] = c.toDataURL('image/png'); S.d.sealed = 0; save(); nav(); }
      on(c, 'pointerdown', function (e) { dn = 1; try { c.setPointerCapture(e.pointerId); } catch (er) {} var p = pt(e); g.beginPath(); g.moveTo(p[0], p[1]); c.parentNode.classList.add('has'); });
      on(c, 'pointermove', function (e) { if (!dn) return; var p = pt(e); g.lineTo(p[0], p[1]); g.stroke(); dn = 2; });
      ['pointerup', 'pointercancel'].forEach(function (k) { on(c, k, function () { if (dn === 2) keep(); else if (dn && !S.d[s.key]) c.parentNode.classList.remove('has'); dn = 0; }); }); /* nhấc tay là lưu chữ ký */
      on(q('#cl'), 'click', function () { g.clearRect(0, 0, 640, 200); S.d[s.key] = ''; save(); c.parentNode.classList.remove('has'); nav(); });
      /* tên viết bằng font chữ viết tay, hơi nghiêng lên; chờ font tải xong rồi mới vẽ, mạng chậm quá thì vẽ bằng font có sẵn */
      on(q('#nm'), 'click', function () {
        var t = S.name || 'Tên', F = '"Dancing Script","Segoe Script","Snell Roundhand",cursive', go = 0;
        function put() { if (go || !D.body.contains(c)) return; go = 1; g.clearRect(0, 0, 640, 200); g.save(); var z = 112; do { g.font = '600 ' + z + 'px ' + F; z -= 6; } while (g.measureText(t).width > 560 && z > 30); g.translate(320, 128); g.rotate(-.06); g.textAlign = 'center'; g.fillText(t, 0, 0); g.restore(); c.parentNode.classList.add('has'); keep(); }
        if (D.fonts && D.fonts.load) { D.fonts.load('600 90px "Dancing Script"', t).then(put, put); W.setTimeout(put, 2500); } else put();
      });
    }, ok: function (s) { return S.d[s.key] && (!s.let || (S.d[s.let] || '').trim()); },
    hold: function (s) { return [['#ta', (S.d[s.let] || '').trim(), 'Bạn viết lời nhắn trước nhé.'], ['.signbox', S.d[s.key], 'Bạn ký tên vào ô này nhé.']]; }
  };

  /* clip; có o thì học viên trả lời một câu mở đầu trước (không có đáp án sai), trả lời xong clip mới hiện. by: clip đổi theo nơi làm việc đã chọn ở ga 5 */
  K.video = {
    h: function (s) {
      var v; if (s.by) { v = s.by[K.day.ver(stepOf(5, 'day6'))]; return this.clip(v, head(v), 0, 1); }
      if (s.o) {
        v = S.d[s.key];
        if (v == null) return head(s) + '<div class="pick pick--r pgt" role="group" aria-label="' + esc(s.h) + '">' + s.o.map(function (x, i) { return '<button type="button" class="pk" data-o="' + i + '">' + A.pic(x[0], 42) + '<b>' + esc(x[1]) + '</b></button>'; }).join('') + '</div>';
        return head({ h: s.h }) + '<p class="p">Bạn chọn: <b>' + esc(s.o[v][1]) + '</b>.</p>' + shinSay(s.after, 'wow') + A.game() + '<p class="p pgk pgb">' + tx(s.p2) + '</p>' + this.clip(s, '');
      }
      return this.clip(s, head(s));
    },
    /* flat: clip nằm trong phần xem thêm, ý chính hiện luôn vì học viên đã bấm mở một lần. nx: ý chính luôn ở ngay dưới clip, cùng một trang.
       Ý chính là câu thường, hoặc [tên người, lời người đó nói trong clip]. Clip phỏng vấn thì có itv (0.29.0): học viên hỏi, người trong clip trả lời, thay cho ý chính */
    clip: function (s, hd, flat, nx) {
      var gl = !s.gist ? '' : s.gist[0].pop ? '<div class="spq">' + s.gist.map(function (x, i) { return (i && s.gist[i - 1][0] === x[0] ? '' : '<b>' + esc(x[0]) + '</b>') + '<p>“' + esc(x[1]) + '”</p>'; }).join('') + '<small>Lời trong clip, có biên tập nhẹ cho dễ đọc.</small></div>' : '<ul class="ls">' + s.gist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      var src = 'https://www.youtube-nocookie.com/embed/' + s.yt + '?rel=0&playsinline=1&hl=vi' + (s.start ? '&start=' + s.start : '') + (s.end ? '&end=' + s.end : '') + (s.subs ? '&cc_load_policy=1&cc_lang_pref=vi' : '');
      if (s.ext) return hd + tilesH(s.tiles) + '<a class="vidx" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + s.yt + '&t=' + s.start + 's"><i>' + A.ic('play', 34) + '</i><b>Xem trên YouTube</b><span>' + esc(s.ext) + '</span></a>' + (s.from ? '<p class="cap">' + esc(s.from) + '</p>' : '') + (s.subs ? '<p class="tip">' + esc(W.CDKS_SUBS.vi) + '</p>' : '') + (gl ? '<details class="more"><summary>Ý chính của clip</summary>' + gl + '</details>' : '') + itvH(s.itv, flat);
      return hd + tilesH(s.tiles) + '<div class="vid' + (s.o ? ' pgj' : '') + '"><iframe loading="lazy" src="' + src + '" title="' + esc(s.title) + '" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
        (s.from ? '<p class="cap">' + esc(s.from) + '</p>' : '') + (s.subs ? '<p class="tip' + (s.o ? ' pgj' : '') + '">' + esc(W.CDKS_SUBS.vi) + '</p>' : '') +
        (!gl ? '' : flat ? '<p class="lt">Ý chính của clip</p>' + gl : '<details class="more' + (nx ? ' pgj' : '') + '"><summary>Ý chính của clip</summary>' + gl + '</details>') +
        '<p class="cap">Clip không chạy? Bạn <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + s.yt + (s.start ? '&t=' + s.start + 's' : '') + '">mở trên YouTube</a> nhé.</p>' + itvH(s.itv, flat) + shinSay(s.note);
    },
    w: function (s) { if (s.o) each('[data-o]', 'click', function (b) { S.d[s.key] = +b.getAttribute('data-o'); save(); draw(); }); },
    ok: function (s) { return !s.o || S.d[s.key] != null; },
    hold: function (s) { return s.o ? [['.pick--r', S.d[s.key] != null, 'Bạn chọn một câu nhé.']] : []; }
  };

  K.two = {
    h: function (s) { var d = S.d[s.key] || {}; return head(s) + s.f.map(function (f) { return '<label class="fl' + (f.pic ? ' fl--i' : '') + '">' + (f.pic ? A.pic(f.pic, 44) : '') + '<span>' + esc(f.l) + '</span><textarea rows="' + (s.f.length > 1 ? 2 : 4) + '" maxlength="' + (s.f.length > 1 ? 160 : 260) + '" data-k="' + f.k + '" placeholder="' + esc(f.ph) + '">' + esc(d[f.k]) + '</textarea></label>'; }).join(''); },
    w: function (s) { each('textarea', 'input', function (t) { var d = S.d[s.key] || {}; d[t.getAttribute('data-k')] = t.value; S.d[s.key] = d; save(); nav(); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return s.f.every(function (f) { return (d[f.k] || '').trim(); }); }
  };

  K.card3 = {
    got: function (s) { return (S.d[s.key] || []).filter(function (i) { return (s.skip || []).indexOf(i) < 0; }); },
    h: function (s) { var l = this.got(s); return head(s) + '<div class="opts">' + s.opts.map(function (t, i) { return (s.skip || []).indexOf(i) >= 0 ? '' : '<button type="button" class="opt opt--i" data-i="' + i + '" aria-pressed="' + (l.indexOf(i) >= 0) + '">' + (s.pics ? A.pic(s.pics[i], 38) : '') + '<span>' + esc(t) + '</span></button>'; }).join('') + '</div>' + (l.length === s.max ? '<img class="cardimg" id="ci" alt="' + esc(s.head + ': ' + l.map(function (i) { return s.opts[i]; }).join(', ')) + '"><a class="btn btn--soft" id="dl" download="truoc-khi-ky.png">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>' + shinSay(s.after, 'proud') : ''); },
    w: function (s) { var me = this; each('.opt', 'click', function (b) { var l = me.got(s), i = +b.getAttribute('data-i'), k = l.indexOf(i); if (k >= 0) l.splice(k, 1); else { if (l.length >= s.max) { say('Bạn đã chọn đủ 3 điều rồi. Nếu muốn đổi, bạn bỏ bớt một điều trước nhé.'); return; } l.push(i); } S.d[s.key] = l; save(); draw(1); }); if (q('#ci')) { var u = cardPNG(s); q('#ci').src = u; q('#dl').href = u; } },
    ok: function (s) { return this.got(s).length === s.max; }
  };
  function wrap(g, t, x, y, w, lh) { var l = ''; t.split(' ').forEach(function (k) { if (g.measureText(l + k).width > w && l) { g.fillText(l.trim(), x, y); y += lh; l = ''; } l += k + ' '; }); g.fillText(l.trim(), x, y); return y + lh; }
  function cardPNG(s) {
    var c = D.createElement('canvas'), g, y, F = '"Be Vietnam Pro",sans-serif', I = 'Inter,' + F; c.width = 900; c.height = 900; g = c.getContext('2d');
    g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 900); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 820); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 22);
    g.fillStyle = '#2149A6'; g.font = '800 50px ' + F; y = wrap(g, s.head, 90, 160, 720, 62) + 50;
    K.card3.got(s).forEach(function (i, n) { g.fillStyle = '#2C5BC4'; g.beginPath(); g.arc(118, y - 14, 30, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 32px ' + F; g.textAlign = 'center'; g.fillText(n + 1, 118, y - 3); g.textAlign = 'left'; g.fillStyle = '#18203F'; g.font = '600 40px ' + I; y = wrap(g, s.opts[i], 172, y, 640, 52) + 46; });
    g.fillStyle = '#4A5275'; g.font = '600 28px ' + I; g.fillText((S.name || '') + ' · Career Design cho Kỹ sư', 90, 815); return c.toDataURL('image/png');
  }

  /* ga 5: một ngày làm việc. Mỗi tình huống một trang: hình, câu hỏi, 3 cách. Bấm một cách thì hiện ngay cách hợp lý nhất và lý do.
     S.d[key] = { số tình huống: số cách đã chọn }. Trang #dqr đếm chữ p của các cách đã chọn để nói học viên đang ưu tiên điều gì, trang #dqe cho xem lại từng giờ */
  K.day = {
    ver: function (s) { return S.d.dayV || s.vers.by[(S.d.pf || {}).f] || 'xg'; },
    slots: function (s) { var v = this.ver(s), l = ((s.vers.byf || {})[myField()] || {})[v]; return l ? swap(s.vers[v].slots, l) : s.vers[v].slots; },
    val: function (s, v) { return this.slots(s).map(function (x, i) { return v[i] == null ? '' : x.h + ' giờ: ' + x.o[v[i]].t; }).filter(Boolean).join('\n'); },
    h: function (s) {
      var l = this.slots(s), d = S.d[s.key] || {}, v = this.ver(s), all = this.ok(s), me = this;
      return head(s) + '<div class="plc plc--p pgj">' + ['ct', 'xg', 'vp'].map(function (k) { var x = s.vers[k]; return '<button type="button" class="cp" data-w="' + k + '" aria-pressed="' + (v === k) + '">' + PH.thumb(k) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>' + PH.by(['ct', 'xg', 'vp']) +
        l.map(function (x, i) {
          var c = d[i], o = c != null, ok = c === x.b;
          return '<section class="dq pgb' + (o ? ' dq--o' : '') + '" id="dq' + i + '"><div class="scn">' + A.scene(x.bg, []).replace('<svg class="scene"', '<svg class="scene scn__b" preserveAspectRatio="none"').replace(/<circle[^>]*>/g, '') + A.scene(x.bg, x.sc).replace('<svg', o ? '<svg' : '<svg preserveAspectRatio="xMaxYMid"') + '<div class="scn__c">' + A.clock(x.h, x.h) + '</div>' + (o ? shinQ(ok ? 1 : 2, 'dq__s') : '') + '</div><h2>' + x.h + ' giờ, ' + esc(x.n) + '</h2><p class="dq__t">' + esc(x.t) + '</p>' +
            '<div class="opts opts--1">' + x.o.map(function (a, k) {
              var b = k === x.b; if (o && !b && k !== c) return '';
              return '<button type="button" class="opt opt--q' + (!o ? '' : b ? ' yes' : ' non') + '" data-q="' + i + '" data-i="' + k + '"' + (o ? ' disabled' : '') + '>' + (o ? '<small class="mk">' + (b ? (ok ? 'Bạn chọn đúng' : 'Nên làm') : 'Bạn chọn, nhưng chưa nên làm') + '</small>' : '') + '<b>' + esc(a.t) + '</b>' + (o ? '<span>' + esc(b ? x.y : a.r) + '</span>' : '') + '</button>';
            }).join('') + '</div></section>';
        }).join('') + (all ? me.sum(s, l, d) : '<section class="pgb dqx">&nbsp;</section><section class="pgb dqx">&nbsp;</section>');
    },
    sum: function (s, l, d) {
      var n = {}, m = 0, top, g = 0; l.forEach(function (x, i) { var p = x.o[d[i]].p; n[p] = (n[p] || 0) + 1; if (d[i] === x.b) g++; });
      top = Object.keys(s.pri).filter(function (k) { m = Math.max(m, n[k] || 0); return 1; }).filter(function (k) { return n[k] === m; });
      return '<section class="pgb dqr" id="dqr"><h2>' + esc(s.rt) + '</h2><div class="pri">' + Object.keys(s.pri).map(function (k) { return '<div' + (top.length < 3 && top.indexOf(k) >= 0 ? ' class="on"' : '') + '>' + A.pic(s.pri[k].pic, 38) + '<b>' + esc(s.pri[k].t) + '</b><small>' + (n[k] || 0) + ' lần</small></div>'; }).join('') + '</div>' +
        shinSay(top.length > 2 ? s.even : top.map(function (k) { return s.pri[k].g; }).concat(top.length < 2 ? s.pri[top[0]].l : []).join(' '), 'wow') +
        '</section><section class="pgb dqr" id="dqe"><h2>Bạn chọn cách hợp lý nhất ở ' + g + '/' + l.length + ' tình huống</h2><div class="dqs">' + l.map(function (x, i) { var ok = d[i] === x.b; return '<button type="button" class="' + (ok ? 'ok' : 'no') + '" data-dq="' + i + '" aria-label="Xem lại lúc ' + x.h + ' giờ, ' + (ok ? 'đúng' : 'chưa đúng') + '">' + (ok ? A.ic('check', 18) : '<i>!</i>') + x.h + ' giờ</button>'; }).join('') + '</div>' +
        shinSay(s.say[g === l.length ? 0 : 1], g === l.length ? 'proud' : 'hi') + btn('rs', 'Làm lại ngày này', 'btn--link') + '</section>';
    },
    rev: function (s) { return this.ok(s); },
    w: function (s) {
      each('[data-w]', 'click', function (b) { var v = b.getAttribute('data-w'); if (v !== K.day.ver(s)) S.d[s.key] = {}; S.d.dayV = v; save(); draw(1); PG.open('#dq0'); });
      each('.dq .opt', 'click', function (b) { var d = S.d[s.key] = S.d[s.key] || {}, i = +b.getAttribute('data-q'), k = +b.getAttribute('data-i'); d[i] = k; save(); if (K.day.slots(s)[i].b === k) snd('ting'); draw(1); show('#dq' + i + ' .opts'); });
      each('[data-dq]', 'click', function (b) { PG.open('#dq' + b.getAttribute('data-dq')); });
      on(q('#rs'), 'click', function () { S.d[s.key] = {}; save(); draw(); });
    },
    ok: function (s) { var d = S.d[s.key] || {}; return this.slots(s).every(function (x, i) { return d[i] != null; }); },
    hold: function (s) { var d = S.d[s.key] || {}; return this.slots(s).map(function (x, i) { return ['#dq' + i, d[i] != null, 'Bạn chọn một cách nhé.', 0]; }); }
  };

  /* kiểu màn của các phần sau nằm ở tệp riêng, dùng chung hàm của bộ máy */
  var EH = { rest: function () { return '<p class="rst">' + A.ic('clock', 18) + '<span>Bạn đã xem được một nửa Góc kỹ năng này rồi. Muốn nghỉ thì bạn cứ thoát ra, lần sau sẽ học tiếp từ trang này.</span></p>'; }, speak: speak, pmH: pmH, pmW: pmW, voice: function () { return !!(W.speechSynthesis && W.SpeechSynthesisUtterance); }, A: A, S: function () { return S; }, U: function () { return U; }, RM: !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches), esc: esc, q: function (s, r) { return q(s, r || APP); }, qa: function (s, r) { return qa(s, r || APP); }, on: on, each: each, find: find, head: head, top: topH, btn: btn, shinDo: shinDo, shinSay: shinSay, jpH: jpH, jl: jl, oj: oj, jaBox: jaBox, cap1: cap1, save: save, draw: function (k) { draw(k); }, nav: function () { nav(); }, show: show, into: function (x, o) { PG.into(x, o); }, open: function (x) { PG.open(x); }, photo: photo, say: say, drag: drag, inside: inside, stepOf: stepOf, voiceH: voiceH, opts: optsH, optsW: optsW, reads: readsH, clip: function (s, hd, flat) { return K.video.clip(s, hd, flat); }, tkBtn: tkBtn, tkW: tkW, word: word, chart: chartH, val: function (a, k) { return val(a, k); }, snd: function (k) { snd(k); }, K: K };
  [W.CDKS_MORE1, W.CDKS_MORE, W.CDKS_MORE3, W.CDKS_MORE4, W.CDKS_MORE5, W.CDKS_MORE6, W.CDKS_MORE7, W.CDKS_MORE8, W.CDKS_MORE9].forEach(function (F) { var m = F && F(EH), k; for (k in m) K[k] = m[k]; });
  var LT = W.CDKS_LETTER(EH), PZ = W.CDKS_PUZZLE(EH), ZO = W.CDKS_ZOOM(EH), SH = W.CDKS_SHIN, PH = W.CDKS_PHOTO, LP = W.CDKS_LOP(EH), FN;
  EH.TOTAL = TOTAL; EH.parts = partsOf; EH.lopCard = LP.card; EH.lopN = function () { var i, a = 0, b = 0; for (i = 1; i <= TOTAL; i++) if (LP.has(i)) { b++; if (LP.ok(i)) a++; } return [a, b]; }; EH.gaOn = gaOn; EH.vis = vis; EH.doneN = doneN; EH.snd = snd; EH.say = say; var SET = EH.set = W.CDKS_SET(EH); SET.font(); FN = W.CDKS_FINISH(EH);

  /* ================= khung màn hình ================= */
  function steps() { return ACTS[cur.a].steps; }
  function step() { return steps()[cur.s - 1]; }
  function okS(s) { var k = K[s.k]; return !k.ok || !!k.ok(s); }
  function okNow() { var s = step(); return okS(s) && (!s.sub || okS(s.sub)); }
  function needNow() { var s = step(), t = s.sub && okS(s) ? s.sub : s; return t.need || 'Bạn làm xong phần này nhé.'; }
  function subH(s) { return s.sub && okS(s) ? '<section class="sub" id="sub">' + K[s.sub.k].h(s.sub).replace(/<(\/?)h1>/g, '<$1h2>') + '</section>' : ''; }
  var RDY = [1, ''], PGD = 0, PG = W.CDKS_PAGER({ app: APP, bar: BAR, hold: hold, on: function () { return cur.v === 'act' || cur.v === 'tham' || cur.v === 'dk' || cur.v === 've'; }, paint: function () { paint(); }, turned: function (p) { stk = stk.concat(hs() + '|' + p.h.length); keepAt(hs(), 1, p); if (cur.v !== 've') { S.d.pgp = { s: pgk(), h: p.h, a: p.a }; if (U.lp) S.d.pgp.lp = 1; save(); } }, rm: !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches) }); /* PGD = màn đang hiện đã chia trang xong */
  /* ---------- bấm Tiếp khi trang đang xem còn việc chưa làm (0.21.0). K.x.hold(s) trả về các việc [chỗ làm, đã xong chưa, lời nhắc, 1 = viền cả khung bao ngoài]:
     việc nào chưa xong mà nằm trên trang này thì cuộn tới, viền sáng và nhắc, không chuyển trang. Trả về 1 là đã tự mở mục kế tiếp. K.x.nxl(s) = chữ trên nút lúc đó ---------- */
  function vis(e) { return !!e && !!e.offsetHeight && !(e.closest && e.closest('.pgh')); }
  function hold() {
    var s, l, i, e; if (cur.v === 'dk') l = [['.kpl', (S.d.kp || {})[cur.a] != null, 'Bạn chọn một điều nhé.']];
    else if (cur.v === 'act') { s = step(); l = K[s.k].hold ? K[s.k].hold(s) : []; if (l === 1) return 1; } else return cur.v === 'tham' && vis(q('#zm', APP)) ? ZO.next() : 0;
    for (i = 0; i < l.length; i++) if (!l[i][1] && vis(e = q(l[i][0], APP))) { if (l[i][3]) e = e.parentNode; e.classList.remove('hld'); void e.offsetWidth; e.classList.add('hld'); e.scrollIntoView({ block: e.offsetHeight > W.innerHeight - 220 ? 'start' : 'center', behavior: RM ? 'auto' : 'smooth' }); say(l[i][2]); return 1; }
    return 0;
  }
  function nav() { if (!q('#nxt') || cur.v !== 'act') return; ready1(okNow(), needNow()); if (PG && PGD) PG.layout('sync'); }
  /* o = làm xong chưa; chưa xong thì nút mờ, bấm vào nút thì hiện lời nhắc */
  function ready1(o, t) { RDY = [o, t]; paint(); }
  /* còn trang sau thì nút là Tiếp, hết trang mới là nút đi tiếp của màn */
  function paint() {
    var b = q('#nxt'), m = PG.more(), k = cur.v === 'act' && K[step().k], z = k && k.nxl ? k.nxl(step()) : cur.v === 'tham' && vis(q('#zm', APP)) ? ZO.nxl() : '', o = m || z || RDY[0], h, x; if (!b) return;
    b.textContent = z ? z : m ? 'Tiếp' : b.getAttribute('data-l'); b.classList.toggle('wait', !o); q('#sst').classList.toggle('miss', !o); q('#sst').textContent = o ? '' : RDY[1];
    stp(); if (cur.v === 'act' && (x = q('#rdo', APP))) x.hidden = !(RDY[0] && hasWork(cur.a, cur.s));
    x = q('#pgx', APP); if (cur.v === 'act' && PG.intro()) { if (!x) { x = D.createElement('div'); x.id = 'pgx'; x.innerHTML = A.shin('hi'); q('.scr', APP).appendChild(x); } } else if (x) x.parentNode.removeChild(x);
    if (cur.v === 'act' && (h = q('.ah b', APP))) h.textContent = PG.first() ? partsOf(cur.a)[partAt(cur.a, cur.s)][0] : tx(step().h).replace(/<[^>]+>/g, ''); /* trang sau vẫn thấy tên màn */
  }
  /* thanh bước ở đầu màn, như Career Design 01: mỗi đoạn là một lần bấm Tiếp, đoạn đã qua màu chính, đoạn đang xem màu vàng.
     Chặng có nhiều hoạt động thì giữa hai hoạt động có khoảng cách rộng hơn. PN = số bước đã biết của từng màn trong lần học này. */
  var PN = {};
  function stp() {
    var e = q('#stp', APP), v = cur.v, k, i, j, c, p, x, h = '', no = 0, tot = 0, ok = RDY[0] && !PG.more(), tb = (GA.pg || {})[cur.a] || []; if (!e || !PGD) return;
    x = v === 'act' && ACTS[cur.a].steps[cur.s - 1]; k = PG.at() + (x && K[x.k].pre ? K[x.k].pre(x) : 0); x = k + PG.left(); U.T = Math.max(U.T || (v === 'act' && !okNow() ? tb[cur.s - 1] : 0) || 0, x); if (ok) k = U.T - 1;
    p = v === 'act' ? partsOf(cur.a)[partAt(cur.a, cur.s)] : [0, 0, 1, 1]; if (v === 'act') PN[cur.a + '/' + cur.s] = U.T;
    for (j = p[2]; j <= p[3]; j++) {
      x = v !== 'act' || j === cur.s; c = x ? U.T : PN[cur.a + '/' + j] || tb[j - 1] || 1; if (x) no = tot + k + 1; tot += c;
      h += '<span style="flex:' + c + '">'; for (i = 0; i < c; i++) h += '<i class="' + (x ? (i < k ? 'on' : i === k ? 'cur' : '') : j < cur.s ? 'on' : '') + '"></i>'; h += '</span>';
    }
    if (e._h !== h) { e.innerHTML = e._h = h; e.setAttribute('aria-label', 'Bước ' + no + '/' + tot); }
  }
  /* ---------- làm lại một màn hoặc cả chặng: chỉ xóa câu trả lời của phần đó, con dấu và tiến độ vẫn giữ ---------- */
  var XK = { why: ['whyOwn'], sign: ['letter', 'sealed'], q21: ['labV'], day6: ['dayV'], field: ['fl6'], slip: [stepOf(8, 'slip').gk] }; /* những khóa lưu thêm của vài màn */
  function keysAt(n, i) { var s = ACTS[n].steps[i - 1], l = [s, s.sub, s.quiz].map(function (x) { return x && x.key; }).filter(Boolean); l.slice().forEach(function (k) { l = l.concat(XK[k] || []); }); return l; }
  function full(v) { return v != null && v !== '' && v !== 0 && v !== false && (typeof v !== 'object' || Object.keys(v).some(function (k) { return full(v[k]) || v[k] === 0; })); }
  function hasWork(n, i) { var f = S.d.f; return !!f[n + '.' + i] || keysAt(n, i).some(function (k) { return f[n + '.' + k] || S.d[k] === 0 || full(S.d[k]); }); }
  function wipeAt(n, i) { delete S.d.pgp; delete S.d.f[n + '.' + i]; keysAt(n, i).forEach(function (k) { delete S.d[k]; delete S.d.f[n + '.' + k]; }); }
  /* bấm lần đầu thì hỏi lại, bấm lần nữa trong 4 giây mới xóa */
  function twice(b, t, fn, st) { if (b._t) { clearTimeout(b._t); b._t = 0; fn(); return; } function set(o) { b.classList.toggle('ask', !!o); if (st) st(o); else if (o) say(t); } set(1); b._t = W.setTimeout(function () { b._t = 0; set(0); }, 4000); }
  function no2(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- chặng của ga ---------- */
  function partsOf(n) { return GA.parts[n] || []; }
  function partAt(n, s) { var l = partsOf(n), i; for (i = 0; i < l.length; i++) if (s <= l[i][3]) return i; return 0; }
  /* p[5] = 1: chặng Góc kỹ năng thêm ở bản 0.17.0; ga đã đóng dấu từ trước thì chặng này vẫn hiện là chưa làm */
  function ptDone(n, i) { return !!((S.d.pt[n] || {})[i] || (S.done[n] && !partsOf(n)[i][5] && !partsOf(n)[i][6])); } /* p[6] = 1: chặng thường thêm sau, cũng hiện là chưa làm */
  function ptCount(n) { return partsOf(n).filter(function (x, i) { return ptDone(n, i); }).length; }
  function ptHref(n, i) { var p = partsOf(n)[i], s = S.pos[n] || 1; return '#/' + n + '/' + (!ptDone(n, i) && s >= p[2] && s <= p[3] ? s : p[2]); }
  function canKeep(n) { return !!GA.keep[n] && (S.done[n] || demo() || ptCount(n) === partsOf(n).length); }

  /* ---------- học theo thứ tự (0.21.0): xong ga này mới mở ga sau, xong Khởi động rồi xong từng chặng mới mở phần tiếp theo.
     Tên có chữ "oden" là chế độ demo cho Thầy Cô: mở hết ga và chặng ---------- */
  function demo() { return /(^|\s)oden(\s|$)/i.test(S.name || ''); }
  function exOk(n) { return !!((S.d.ex || {})[n] || S.done[n] || ptCount(n)); }
  function gaOn(n) { return demo() || !!S.done[n] || n <= stopNow(); }
  function ptOn(n, i) { var k; if (demo() || ptDone(n, i)) return true; if (!gaOn(n) || !exOk(n)) return false; for (k = 0; k < i; k++) if (!ptDone(n, k)) return false; return true; }
  function ptName(n, i) { var p = partsOf(n)[i][5]; return p === 2 ? 'Thói quen' : p ? 'Góc kỹ năng' : 'chặng ' + (i + 1); }
  /* địa chỉ h đang khóa thì trả về [lời nhắc, địa chỉ mở thay], không khóa thì trả về null */
  function lockOf(h) {
    var m = /^#\/(ga\/)?(\d+)(?:\/(\w+))?/.exec(h), n, i; if (!m || !S.name || !TR.stops[n = +m[2]]) return null;
    if (!gaOn(n)) return ['Bạn làm xong ga ' + (n - 1) + ' thì ga này sẽ mở nhé.', '#/'];
    if (m[1]) return (m[3] === 'dk' || m[3] === 'lop') && !canKeep(n) ? ['Bạn làm xong các chặng ở trên thì Đúc kết sẽ mở nhé.', '#/ga/' + n] : null;
    if (m[3] === 'xong' || !ACTS[n].steps) return null; i = partAt(n, +m[3] || 1); if (ptOn(n, i)) return null;
    return [!exOk(n) ? 'Bạn làm Khởi động trước nhé.' : 'Bạn làm xong ' + ptName(n, i - 1) + ' thì ' + (partsOf(n)[i][5] ? 'phần' : 'chặng') + ' này sẽ mở nhé.', '#/ga/' + n];
  }
  /* bài từ bản trước chưa có chặng: chặng nào đã đi qua thì tính là xong */
  if (!S.d.pt) { S.d.pt = {}; Object.keys(S.pos).forEach(function (n) { S.d.pt[n] = {}; partsOf(n).forEach(function (p, i) { if (S.pos[n] > p[3]) S.d.pt[n][i] = 1; }); }); }

  /* ---------- đi giữa các màn: mỗi mục lịch sử giữ đường đi (s) và phần đang xem (p). Trong bài, mỗi lần bấm Tiếp là một mục,
     nên Back của máy và nút lùi ở thanh đáy đều về đúng bước ngay trước đó. Phần thứ k của một màn ghi trong stk là '#/14/5|k' ---------- */
  /* GEN: mỗi lần một màn tự vẽ lại từ đầu (ví dụ vào phỏng vấn) thì tăng một. Số trang ghi trong lịch sử trước đó là của lần vẽ cũ, không dùng cho lần vẽ mới được */
  var GEN = (W.history.state || {}).g || 0;
  var stk = [], pend = null, dir = '', RP = null; /* RP = phần cần mở lại sau khi vẽ màn */
  function hs() { return W.location.hash || '#/'; }
  function dep(h) { return h === '#/' ? 0 : h === '#/tg' ? 10 : h === '#/so' ? 9 : /^#\/ga\/\d+$/.test(h) ? 2 : 3; }
  function keepAt(h, push, p) { try { W.history[push ? 'pushState' : 'replaceState']({ s: stk, p: p, g: GEN }, '', h); } catch (e) {} }
  function base(h) { return String(h || '').split('|')[0]; }
  function stepBack() {
    var n = stk.length; if (n > 1 && dep(stk[n - 2]) === 3) { dir = 'back'; W.history.back(); return; }
    if (PG.prev()) return; /* phần trước không có trong lịch sử, ví dụ mở thẳng một địa chỉ */
    if (cur.v === 'act' && cur.s > partsOf(cur.a)[partAt(cur.a, cur.s)][2]) { var h = '#/' + cur.a + '/' + (cur.s - 1); dir = 'back'; stk = stk.slice(0, -1).concat(h); keepAt(h); route(); PG.last(); return; }
    go(cur.v === 've' ? '#/' : '#/ga/' + cur.a);
  }
  function go(h) {
    var i = stk.lastIndexOf(h), n = stk.length, j = 0;
    if (i === n - 1) { W.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    dir = i >= 0 || (dep(h) < dep(stk[n - 1]) && stk[n - 1] !== '#/tg') ? 'back' : 'fwd';
    if (i >= 0) { W.history.go(i - n + 1); return; }
    if (dep(stk[n - 1]) === 3 && dep(h) === 3) { stk = stk.concat(h); keepAt(h, 1); route(); return; } /* bước này sang bước khác: giữ lại bước cũ để lùi về */
    j = stk.lastIndexOf('#/tg') + 1; /* từ trang kỹ thuật vào ga thì nút lùi trở lại trang kỹ thuật */
    while (j < n && dep(stk[j]) < dep(h)) j++;
    if (j === n) { stk = stk.concat(h); keepAt(h, 1); route(); return; }
    if (j === n - 1) { stk = stk.slice(0, j).concat(h); keepAt(h); route(); return; }
    pend = h; W.history.go(j - n + 1);
  }

  /* ---------- thanh đáy: ở bản đồ và ga là các ô, trong bài là nút về ga và tiến độ ---------- */
  function me() { return '<span class="nv__me">' + esc((S.name || 'B').trim().charAt(0).toUpperCase()) + (SET.due() ? '<b class="nv__due" aria-label="Đến hạn sao lưu">!</b>' : '') + '</span>'; }
  function bar() {
    var v = cur.v, g, t;
    if (!S.name || U.full || v === 'so') { BAR.innerHTML = ''; return; }
    if (v === 'act' || v === 'tham' || v === 'dk' || v === 've') return; /* thanh của màn học do sbar() vẽ */
    g = v === 'ga' ? cur.a : stopNow(); t = function (h, i, x, o) { return '<a class="nv__b' + (o ? ' on' : '') + '" href="' + h + '"' + (o ? ' aria-current="page"' : '') + '><i>' + i + '</i><small>' + esc(x) + '</small></a>'; };
    BAR.innerHTML = '<nav class="nv" aria-label="Điều hướng"><div class="nv__in">' + t('#/', A.ic('map', 24), 'Bản đồ', v === 'home') + t('#/ga/' + g, A.ic('train', 24), 'Ga ' + TR.stops[g].ga, v === 'ga') + t('#/so', me(), 'Sổ tay', v === 'tg') + '</div></nav>';
  }
  /* cuộn xuống thì thanh ẩn, cuộn lên thì hiện lại */
  (function () { var y0 = 0; on(W, 'scroll', function () { var n = BAR.firstChild, y = W.pageYOffset, h = D.documentElement.scrollHeight; if (!n) return; if (n.classList.contains('nv--act') || Date.now() - T0 < 600) n.classList.remove('hide'); else if (y > y0 + 6 && y > 80 && y + W.innerHeight < h - 60) n.classList.add('hide'); else if (y < y0 - 6 || y < 80 || y + W.innerHeight >= h - 60) n.classList.remove('hide'); y0 = y; }, { passive: true }); })();
  var T0 = 0;
  function snd(k) { if (SET.hub() ? W.PS.soundOn() : S.d.snd !== 0) AP.sound(k); }

  /* thanh đáy trong lúc học: nút lùi một bước (#prv), Sổ tay, nút đi tiếp. Trả về nút ra ngoài, đặt ở góc trên. */
  function sbar(b) {
    var v = cur.v;
    BAR.innerHTML = '<nav class="nv nv--act" aria-label="Điều hướng"><p class="nv__st" id="sst" role="status"></p><div class="nv__in"><button type="button" class="nv__bk" id="prv" aria-label="Quay lại bước trước">' + A.ic('back', 22) + '</button><a class="nv__ic" href="#/so" aria-label="Sổ tay">' + me() + '</a><button type="button" class="btn" id="nxt" data-l="' + esc(b) + '">' + esc(b) + '</button></div></nav>';
    on(D.getElementById('prv'), 'click', stepBack);
    return '<a id="out" href="' + (v === 've' ? '#/' : '#/ga/' + cur.a) + '">' + A.ic(v === 've' ? 'map' : 'train', 16) + (v === 've' ? 'Bản đồ' : 'Trang ga') + '</a>';
  }
  function ah(l, t, r) { return '<header class="ah' + (r ? ' ah--r' : '') + '"><small>' + esc(l) + '</small><b>' + esc(t) + '</b>' + (r ? '<button type="button" id="rdo" aria-label="Làm lại phần này"' + (r === 2 ? '' : ' hidden') + '>' + A.ic('redo', 20) + '</button>' : '') + '<div class="sgb" id="stp" role="img"></div></header>'; }
  function drawAct() {
    var n = cur.a, s = step(), i = partAt(n, cur.s), p = partsOf(n)[i], last = cur.s === p[3];
    D.title = p[0] + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr k-' + s.k + '">' + ah('Ga ' + no2(n) + ' · ' + (s.k === 'habit' ? 'Thói quen' : p[5] ? 'Góc kỹ năng' : 'Chặng ' + (i + 1)), p[0], 1) + K[s.k].h(s) + subH(s) + extra(s) + sbar(s.nx && !S.d.sealed ? s.nx : last ? (p[5] === 2 ? 'Xong phần này' : p[5] ? 'Xong góc này' : 'Xong chặng ' + (i + 1)) : 'Tiếp tục') + '</section>';
    function next() {
      if (!last) { go('#/' + n + '/' + (cur.s + 1)); return; }
      var was = ptDone(n, i); (S.d.pt[n] = S.d.pt[n] || {})[i] = Date.now(); save();
      if (!was && canKeep(n)) { go('#/ga/' + n + '/dk'); return; }
      go('#/ga/' + n); if (!was) snd('stamp');
    }
    on(q('#nxt'), 'click', function () { if (!okNow()) { say(needNow()); return; } if (!K[s.k].leave || !K[s.k].leave(s, next)) next(); });
    on(q('#rdo'), 'click', function () { twice(this, 'Bạn bấm lần nữa để xóa câu trả lời cũ và làm lại phần này nhé.', function () { wipeAt(n, cur.s); save(); U = {}; draw(); say('Bạn làm lại từ đầu phần này nhé.'); }); });
    if (K[s.k].w) K[s.k].w(s); if (q('#sub') && K[s.sub.k].w) K[s.sub.k].w(s.sub); nav();
  }
  /* bản lưu của một mục → chữ để hiện ở màn kết thúc và Sổ của bạn */
  function val(a, key) {
    var s = stepOf(a, key), v = S.d[key]; if (v == null || v === '') return '';
    if (K[s.k].val) return K[s.k].val(s, v);
    if (key === 'why') return v.map(function (x) { return x === 'khac' ? (S.d.whyOwn || 'Lý do khác') : find(s.opts, x).t; }).join('; ');
    if (key === 'clear0') return 'Mức ' + (v + 1) + '/5: ' + s.lv[v];
    if (key === 'pf') return [(find(s.opts, v.e) || {}).t, (find(W.CDKS_FIELDS, v.f) || {}).t].filter(Boolean).join('\n');
    if (s.k === 'trade') return v.v ? find(mySub(s).opts, v.v).t + (v.w ? '\nVì: ' + v.w : '') : '';
    if (s.k === 'talk') return v.done ? s.goals.map(function (g) { return g[1] + ' ' + (v.i[g[0]] ? v.i[g[0]][0] : 'Chưa biết'); }).join('\n') : '';
    if (s.k === 'msg') return v.log && v.log.length ? v.log[v.log.length - 1].c.map(function (i, k) { return s.parts[k].o[i][0]; }).join(' ') : '';
    if (s.k === 'offer') return v.map(function (i) { return s.rows[i].l + ': ' + s.rows[i].v; }).join('\n');
    if (s.k === 'two') return s.f.map(function (f) { return v[f.k] ? f.l + ': ' + v[f.k] : ''; }).filter(Boolean).join('\n');
    if (key === 'card') return v.map(function (i) { return s.opts[i]; }).join('\n');
    if (key === 'field') return (find(W.CDKS_FIELDS, v) || {}).t || '';
    return String(v);
  }
  /* ---------- việc đang làm: nhiều nhất 3 việc một lúc. S.d.tk = [{ t: việc, n: ga, d: lúc xong }] ---------- */
  function tks() { return S.d.tk || (S.d.tk = []); }
  function tkOpen() { return tks().filter(function (x) { return !x.d; }); }
  function tkAdd(t, n) { if (tkOpen().length >= 3) { say('Bạn đang có 3 việc rồi. Bạn làm xong một việc trong Sổ tay rồi hãy thêm nhé.'); return 0; } tks().push({ t: t, n: n }); save(); say('Đã thêm vào mục Việc đang làm trong Sổ tay.'); return 1; }
  function tkBtn(t, n) { var x = tks().filter(function (z) { return z.t === t; })[0]; return x ? '<p class="picked">' + A.ic('check', 20) + (x.d ? 'Bạn đã làm xong việc này' : 'Việc này đang có trong Việc đang làm') + '</p>' : '<button type="button" class="btn btn--soft btn--s" data-tk="' + esc(t) + '" data-ga="' + n + '">Thêm vào Việc đang làm</button>'; }
  function tkW(cb) { each('[data-tk]', 'click', function (b) { if (tkAdd(b.getAttribute('data-tk'), +b.getAttribute('data-ga'))) { if (cb) cb(b); else draw(1); } }); }
  function tkH() {
    var o = tkOpen(), dn = tks().filter(function (x) { return x.d; });
    return '<h2>Việc đang làm</h2><p class="cap">Cùng một lúc, bạn chỉ nên có tối đa 3 việc. Làm xong việc nào thì bấm vào ô tròn của việc đó.</p><div class="tks">' + tks().map(function (x, i) { return x.d ? '' : '<div class="tk1"><button type="button" class="tk1__c" data-dn="' + i + '" aria-label="Đánh dấu đã xong"></button><p>' + esc(x.t) + '<small>' + (x.n ? 'Ga ' + esc(TR.stops[x.n].ga) : 'Bạn tự thêm') + '</small></p><button type="button" class="ib" data-rm="' + i + '" aria-label="Bỏ việc này">' + A.ic('close', 16) + '</button></div>'; }).join('') + '</div>' +
      (o.length < 3 ? '<form id="tkf" class="tkf"><input type="text" maxlength="90" id="tki" placeholder="' + (o.length ? 'Thêm một việc' : 'Viết một việc bạn sẽ làm trong tuần này') + '" aria-label="Thêm một việc"><button class="btn btn--s btn--soft">Thêm</button></form>' : '') +
      (dn.length ? '<details class="more"><summary>Đã xong ' + dn.length + ' việc</summary><ul class="ls">' + dn.map(function (x) { return '<li>' + esc(x.t) + '</li>'; }).join('') + '</ul></details>' : '');
  }
  function tkBookW() {
    each('[data-dn]', 'click', function (b) { b.classList.add('on'); tks()[+b.getAttribute('data-dn')].d = Date.now(); save(); snd('stamp'); W.setTimeout(function () { if (cur.v === 'so') draw(1); }, RM ? 0 : 350); });
    each('[data-rm]', 'click', function (b) { tks().splice(+b.getAttribute('data-rm'), 1); save(); draw(1); });
    on(q('#tkf'), 'submit', function (e) { e.preventDefault(); var t = q('#tki').value.trim(); if (t && tkAdd(t, 0)) draw(1); });
  }
  function savedH(a) { return (ACTS[a].saved || []).map(function (x) { var v = val(a, x[0]); return v ? '<div class="sv"><small>' + esc(x[1]) + '</small><p>' + esc(v).replace(/\n/g, '<br>') + '</p></div>' : ''; }).join(''); }
  /* ---------- hành trình: bản đồ, trang ga, đi tàu, đóng dấu (hình và lời ở trip.js) ---------- */
  var LF = '', RM = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches), MR = null, MV = null, MT = 0, X = TR.txt; /* MR = vùng đang xem (-1 là cả nước), MV = khung nhìn hiện tại, MT = đợt chuyển động đang chạy, PK = hình trên bản đồ (k kỹ thuật, p địa điểm), LF = ngành đang lọc ở dòng thời gian */
  function artOf(n) { return TR.art(n); }
  function myField() { return (S.d.pf || {}).f; }
  function fchips(l) { var m = myField(); return l.map(function (f) { return '<li class="' + (f === m ? 'me' : '') + '">' + esc(find(W.CDKS_FIELDS, f).t) + '</li>'; }).join(''); }
  function ready(n) { return !!(ACTS[n] && ACTS[n].steps); }
  function stopNow() { for (var i = 1; i <= TOTAL; i++) if (!S.done[i]) return i; return TOTAL; }
  function partOf(n) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].acts.indexOf(n) >= 0) return i; return 0; }
  function doneN() { return Object.keys(S.done).length; }
  function stampH(n) { return TR.stamp(n, (S.d.st || {})[n] || S.done[n]); }
  function pct(v, p) { return 'left:' + ((p[0] - v[0]) / v[2] * 100).toFixed(2) + '%;top:' + ((p[1] - v[1]) / v[3] * 100).toFixed(2) + '%'; }
  function pinOf(n) { return gaOn(n) ? artOf(n) : A.ic('lock', 22); }
  function bySea() { var n = stopNow(); return n < 2 || (n === 2 && !(S.d.av || {})[2]); } /* từ Okinawa sang Kagoshima đi bằng tàu thủy, vào ga Kagoshima rồi mới lên tàu hỏa */
  function mapH(c) {
    var i, h = '<div class="nb" id="nb"><div class="nb__m"></div>';
    for (i = 1; i <= TOTAL; i++) h += '<a class="pn pn--' + TR.stops[i].lb + (S.done[i] ? ' dn' : '') + (i === c ? ' cur' : '') + (gaOn(i) ? '' : ' lk') + '" data-n="' + i + '" href="#/ga/' + i + '" aria-label="Ga ' + i + (gaOn(i) ? ', ' + esc(TR.stops[i].at) : ', chưa mở') + '"><i>' + pinOf(i) + '</i>' + (S.done[i] ? '<u>' + A.ic('check', 13) + '</u>' : '') + '<b>' + (gaOn(i) ? esc(TR.stops[i].ga) : 'Ga ' + i) + '</b></a>';
    return h + TR.parts.map(function (t, k) { var l = PARTS[k].acts, z = l.filter(function (x) { return S.done[x]; }).length; return '<button type="button" class="rg' + (l.indexOf(c) >= 0 ? ' rg--c' : '') + '" data-rg="' + k + '" aria-label="' + esc(t) + ', xong ' + z + '/' + l.length + ' ga"><b>' + esc(t) + '</b>' + (z === l.length ? A.ic('check', 13) : '') + '</button>'; }).join('') + '<div class="nb__t" aria-hidden="true"><b>19 ga kỹ thuật Nhật Bản</b><span lang="ja">日本技術の旅</span></div><span class="trn" id="trn">' + (bySea() ? TR.ship : TR.train) + '</span><button type="button" class="nb__z" id="nbz">' + A.ic('back', 16) + esc(X.all) + '</button></div>';
  }
  function place(v, m) { /* m = lớp hình bản đồ cần đổi khung nhìn */
    MV = v; q('.nb__s', m || q('#nb')).setAttribute('viewBox', v.join(' ')); qa('.pn', APP).forEach(function (e) { e.style.cssText = pct(v, TR.xy(+e.getAttribute('data-n'))); });
    qa('.rg', APP).forEach(function (e, k) { e.style.cssText = pct(v, TR.rg[k]); }); var t = q('#trn'); if (t) { t.style.cssText = pct(v, TR.xy(stopNow())); t.classList.toggle('dw', TR.stops[stopNow()].lb === 't'); t.classList.toggle('sea', stopNow() === 2 && bySea()); }
  }
  function sides(v) { qa('.pn--r', APP).forEach(function (e) { e.classList.toggle('flip', (1 - (TR.xy(+e.getAttribute('data-n'))[0] - v[0]) / v[2]) * q('#nb').clientWidth < 116); }); } /* tên ga sát mép phải thì chuyển xuống dưới */
  function ratio() { var e = q('#nb'); return e.clientHeight && e.clientWidth ? e.clientWidth / e.clientHeight : 1; }
  /* phóng bản đồ (0.21.1): hai lớp hình chồng nhau, L[0] vẽ cả nước, L[1] vẽ vùng gần. Hai lớp cùng phóng to và mờ dần sang nhau. Chỉ đổi transform và opacity, tính sẵn các mốc rồi giao cho trình duyệt chạy, nên không phải vẽ lại bản đồ ở từng khung hình */
  var ZM = null; /* lần phóng đang chạy; gọi ZM() thì kết thúc ngay */
  function trnAt() { var c = W.getComputedStyle(q('#trn svg')); return [c.left, c.top, c.width].map(parseFloat); } /* chỗ đặt đầu tàu so với ga: hai mức phóng khác nhau */
  function zoom(k, a, b, t0) {
    var e = q('#nb'), wd = e.clientWidth, inn = k >= 0, far = inn ? a : b, near = inn ? b : a, r = near[2] / far[2], M = 28, ms = inn ? 900 : 780, i, V = [], P = [], L, m = q('.nb__m'), nm = m.cloneNode(true), rl, l;
    function rp(x, p, z) { return Math.max(0, Math.min(1, (x - p) / (z - p))); }
    for (i = 0; i <= M; i++) { l = i / M; l = l * l * l * (l * (6 * l - 15) + 10); if (!inn) l = 1 - l; P.push(l); l = (1 - Math.pow(r, l)) / (1 - r); V.push(far.map(function (v, j) { return v + (near[j] - v) * l; })); } /* bề rộng khung nhìn đổi theo cùng một tỷ lệ ở mỗi mốc, nên mắt thấy tốc độ phóng đều */
    function run(x, f) { return x.animate(V.map(f), { duration: ms, fill: 'both' }); }
    function pin(x, p, t, op) { return run(x, function (v, j) { var o = { transform: 'translate3d(' + ((p[0] - v[0]) / v[2] - (p[0] - b[0]) / b[2]) * wd + 'px,' + ((p[1] - v[1]) / v[2] - (p[1] - b[1]) / b[2]) * wd + 'px,0)' + (typeof t === 'function' ? t(P[j]) : t) }; if (op) o.opacity = op(P[j]); return o; }); }
    q('.nb__s', nm).setAttribute('viewBox', b.join(' ')); q('.nb__s', nm).setAttribute('class', 'nb__s' + (inn ? '' : ' nb__s--d')); m.parentNode.insertBefore(nm, inn ? m.nextSibling : m); L = inn ? [m, nm] : [nm, m];
    /* đường tàu của lớp cả nước nằm riêng một lớp và mờ đi sớm, để không bị phóng thành nét quá dày */
    rl = L[0].cloneNode(true); qa('.nb__s > :not(.nb__r)', rl).forEach(function (x) { x.parentNode.removeChild(x); }); L[0].classList.add('nb__m--l'); m.parentNode.insertBefore(rl, L[1]); L.push(rl);
    place(b, nm); var A2 = L.map(function (x, y) { var s = y === 1 ? near : far; return run(x, function (v, j) { return { transform: 'translate3d(' + (s[0] - v[0]) / v[2] * wd + 'px,' + (s[1] - v[1]) / v[2] * wd + 'px,0) scale(' + s[2] / v[2] + ')', opacity: y === 1 ? rp(P[j], .15, .5) : 1 - (y ? rp(P[j], .25, .5) : rp(P[j], .82, 1)) }; }); });
    qa('.pn', APP).forEach(function (x) {
      var n = +x.getAttribute('data-n'), big = !x.classList.contains('pn--d'); A2.push(pin(x, TR.xy(n), '', big ? null : function (p) { return 1 - rp(p, 0, .5); }));
      if (big) { A2.push(run(q('i', x), function (v, j) { return { transform: 'scale(' + (.214 + .786 * P[j]) + ')' }; })); [q('b', x), q('u', x)].forEach(function (y) { if (y) A2.push(run(y, function (v, j) { return { opacity: rp(P[j], .7, 1) }; })); }); }
    });
    qa('.rg', APP).forEach(function (x, y) { A2.push(pin(x, TR.rg[y], ' translate(-50%,-50%)', function (p) { return 1 - rp(p, 0, .3); })); }); t0 = (function (s, t1) { return [t0[0] - s * t1[0], t0[1] - s * t1[1], s]; })(t0[2] / trnAt()[2], trnAt());
    A2.push(pin(q('#trn'), TR.xy(stopNow()), function (l) { l = inn ? 1 - l : l; return ' translate(' + t0[0] * l + 'px,' + t0[1] * l + 'px) scale(' + (1 + (t0[2] - 1) * l) + ')'; }));
    ZM = function () { ZM = null; [m, rl].forEach(function (x) { x.parentNode.removeChild(x); }); nm.classList.remove('nb__m--l'); e.classList.remove('nb--go'); if (!inn) dots(-1); A2.forEach(function (x) { x.onfinish = null; x.cancel(); }); };
    A2[0].onfinish = function () { if (ZM) ZM(); };
  }
  function dots(k) { qa('.pn', APP).forEach(function (x) { x.classList.toggle('pn--d', k < 0 || PARTS[k].acts.indexOf(+x.getAttribute('data-n')) < 0); }); } /* ga ngoài vùng đang xem chỉ là một chấm */
  function anim(ms, fn, end) { var id = ++MT, t0 = 0; function f(t) { if (id !== MT) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / ms); fn(k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); if (k < 1) W.requestAnimationFrame(f); else if (end) end(); } if (RM) { fn(1); if (end) end(); } else W.requestAnimationFrame(f); }
  function region(k, quick) {
    if (ZM) ZM(); var e = q('#nb'), a = MV, b = TR.view(k < 0 ? null : PARTS[k].acts, ratio()), o = MR, go = !quick && a && !RM && e.animate && (o < 0) !== (k < 0), t0 = go && trnAt(); MR = k; sides(b);
    e.className = 'nb' + (k < 0 ? ' nb--all' : '') + (go ? ' nb--go' : ''); qa('.pn', APP).forEach(function (x) { var i = k < 0 || PARTS[k].acts.indexOf(+x.getAttribute('data-n')) >= 0; x.classList.toggle('far', !i); x.tabIndex = k >= 0 && i ? 0 : -1; });
    if (go) { dots(k < 0 ? o : k); return zoom(k, a, b, t0); }
    MT++; dots(k); q('.nb__s').setAttribute('class', 'nb__s' + (k < 0 ? ' nb__s--d' : '')); place(b);
  }
  /* danh sách các Phần, thu gọn. OPN = những Phần đang mở; mở Phần nào thì Phần đang mở tự thu lại. Lúc đầu mở sẵn Mở đầu và Phần 1, từ Phần 2 thì mở sẵn Phần đang học */
  var OPN = null, OPC = -1;
  function opn() { var k = partOf(stopNow()); if (!OPN || OPC !== k) { OPC = k; OPN = k < 2 ? [0, 1] : [k]; } return OPN; }
  function partH(k) {
    var c = stopNow(), H = W.CDKS_HOME, l = PARTS[k].acts, z = l.filter(function (n) { return S.done[n]; }).length, on1 = opn().indexOf(k) >= 0;
    return '<section class="pt' + (on1 ? ' on' : '') + (gaOn(l[0]) ? '' : ' pt--lk') + '"><h2><button type="button" data-pt="' + k + '" aria-expanded="' + on1 + '"><b>' + esc(PARTS[k].t) + '</b><small>' + (z === l.length ? A.ic('check', 15) : '') + (gaOn(l[0]) ? z + '/' : '') + l.length + ' ga</small><i>' + A.ic('down', 18) + '</i></button></h2><ol class="acts"' + (on1 ? '' : ' hidden') + '>' + l.map(function (n) {
      var a = ACTS[n], r = ready(n), dn = S.done[n]; if (!gaOn(n)) return '<li class="lk"><a href="#/ga/' + n + '" aria-label="Ga ' + n + ', chưa mở"><i class="th">' + A.ic('lock', 20) + '</i><span><b>Ga ' + n + '</b></span></a></li>';
      return '<li class="' + (dn ? 'dn' : '') + (n === c ? ' cur' : '') + (r ? '' : ' off') + '"><a href="#/ga/' + n + '"><i class="th">' + artOf(n) + (dn ? '<u>' + A.ic('check', 13) + '</u>' : '') + '</i><span><b>Ga ' + n + ' - ' + esc(TR.stops[n].ga) + '</b><small>' + esc(a.t) + '</small></span>' + (r ? '<em class="pip" aria-label="Xong ' + (ptCount(n) + (dn ? 1 : 0)) + '/' + (partsOf(n).length + 1) + ' chặng">' + partsOf(n).concat([0]).map(function (x, i) { return '<i class="' + ((x ? ptDone(n, i) : dn) ? 'on' : '') + '"></i>'; }).join('') + '</em>' : '<em class="soon">' + esc(H.soon) + '</em>') + '</a></li>';
    }).join('') + '</ol></section>';
  }
  function parts(k) { /* k = Phần vừa bấm; bấm lại Phần đang mở thì thu gọn */
    var o = opn(); if (k != null) OPN = o.indexOf(k) >= 0 ? o.filter(function (x) { return x !== k; }) : [k];
    qa('.pt', APP).forEach(function (e, i) { var y = OPN.indexOf(i) >= 0; e.classList.toggle('on', y); q('[data-pt]', e).setAttribute('aria-expanded', y); q('.acts', e).hidden = !y; });
    if (k != null && OPN.length) { o = qa('.pt', APP)[k]; if (o.getBoundingClientRect().top < 8) o.scrollIntoView({ block: 'start', behavior: 'auto' }); }
  }
  /* in vé (0.21.0): vé chạy ra từ khe máy in khi vừa có tên và mỗi khi qua thêm một ga. S.d.tkp = số ga đã in trên vé */
  function printTk() {
    var p = q('#prt'); if (!p) return; S.d.tkp = doneN(); save(); snd('print');
    function end() { if (!p.classList.contains('prt--on')) return; p.classList.add('prt--end'); p.classList.remove('prt--on'); AP.quiet(); if (cur.v === 'home') snd('ting'); W.setTimeout(function () { p.classList.remove('prt--end'); tour(); }, 700); }
    on(q('.tkf', p), 'animationend', function (e) { if (e.animationName === 'prt') end(); }); on(p, 'pointerdown', function () { if (p.classList.contains('prt--on')) end(); });
  }
  function speakB(x) { return '<button type="button" class="spk" data-say="' + esc(x[5] || x[4]) + '" aria-label="Nghe ' + esc(x[6]) + '">' + A.ic('sound') + '</button>'; }
  /* trang ga: banner, khởi động, các chặng chính, đúc kết */
  var RIDE = 0; /* bấm "Lên tàu đến ga…" thì luôn có cảnh tàu chạy, kể cả khi đã từng vào ga đó */
  var NW = 0; /* vừa xong Khởi động của ga này: các hộp chặng hiện ra lần lượt */
  D.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ride]'); if (b) RIDE = +b.getAttribute('data-ride'); }, true);
  function drawGa() {
    var n = cur.a, s = TR.stops[n], a = ACTS[n], r = ready(n), l = partsOf(n), dn = !!S.done[n], tot = l.length + 1, c = ptCount(n) + (dn ? 1 : 0), nxt = -1, ex = (S.d.ex || {})[n], ck = canKeep(n), nx = TR.stops[n + 1], mn = 0, op = demo() || exOk(n), nw = NW === n, pz = GA.puz.indexOf(n) >= 0 && !PZ.done(n);
    if (RIDE === n) U.arr = 1; RIDE = 0; NW = 0;
    if (U.arr || (!(S.d.av = S.d.av || {})[n] && !dn)) { if (!RM && n > 1 && S.done[n - 1] && !U.ride) drawRide(n); else drawArr(n); return; }
    l.some(function (x, i) { if (!ptDone(n, i)) { nxt = i; return 1; } }); l.forEach(function (x, i) { if (!ptDone(n, i)) mn += x[4]; }); if (!dn) mn += 3 + (op ? 0 : s.tech.length * 2 + 1); /* số phút còn lại: thêm Khởi động (2 phút cho mỗi câu chuyện kỹ thuật, 1 phút cho địa điểm và câu đoán) và Đúc kết 3 phút */
    D.title = 'Ga ' + s.ga + ' · Career Design cho Kỹ sư';
    function row(h, cl, ic, t, d, m) { return (h ? '<a href="' + h + '"' : '<div') + ' class="ach' + cl + '"><span class="ach__n">' + ic + '</span><span class="ach__m"><b>' + esc(t) + '</b>' + (d ? '<small>' + esc(d) + '</small>' : '') + (m ? '<span class="ach__x">' + m + '</span>' : '') + '</span></' + (h ? 'a>' : 'div>'); }
    /* chặng đã xong: bấm vào thì mở ra hai nút, xem lại để sửa hoặc làm lại từ đầu */
    function rowD(i) { return function (h, cl, ic, t, d, m) { var w = 0, k; for (k = l[i][2]; k <= l[i][3]; k++) if (hasWork(n, k)) w = 1; return '<div class="achd' + (U.rd === i ? ' on' : '') + '">' + row('', cl, ic, t, d, m).replace(/^<div/, '<button type="button" data-rd="' + i + '" aria-expanded="' + (U.rd === i) + '"').replace(/<\/div>$/, '<span class="ach__v">' + A.ic('down', 18) + '</span></button>') + '<div class="achd__b"' + (U.rd === i ? '' : ' hidden') + '><a class="btn btn--soft btn--s" href="' + h + '">' + (w ? 'Xem lại, sửa' : 'Xem lại') + '</a>' + (w ? '<button type="button" class="btn btn--soft btn--s" data-rw="' + i + '">' + A.ic('redo', 18) + '<span>Làm lại từ đầu</span></button><p class="cap" hidden>Câu trả lời cũ của chặng này sẽ bị xóa. Con dấu và tiến độ vẫn giữ nguyên.</p>' : '') + '</div>' + '</div>'; }; }
    APP.innerHTML = '<section class="scr gp1"><section class="banner"><div class="banner__v">' + TR.wide(n) + '</div><button type="button" class="banner__r" id="rpl" aria-label="Xem lại tàu vào ga">' + A.ic('train', 20) + '</button><div class="banner__top"><div class="kanji k' + Math.min(4, s.jp.length) + '" lang="ja">' + s.jp + '</div><div><div class="banner__lab">GA ' + no2(n) + '</div><h1>' + esc(s.ga) + '</h1><div class="banner__ro"><span lang="ja">' + s.kana + '</span><button type="button" class="say-btn" data-say="' + s.kana + '" aria-label="Nghe tên ga">' + A.ic('sound', 16) + '</button></div></div>' + (dn ? '<span class="banner__s">' + stampH(n) + '</span>' : '') + '</div>' +
      (r ? '<div class="banner__bar" role="img" aria-label="' + c + '/' + tot + ' chặng xong"><i style="width:' + Math.round(c / tot * 100) + '%"></i></div><div class="banner__meta">' + (mn ? '<span aria-label="Còn ' + mn + ' phút">' + A.ic('clock', 15) + mn + ' phút</span>' : '') + '</div>' : '') + '</section>' +
      (c ? '<h2 class="gp1__t">' + esc(a.t) + '</h2>' : '<div class="shin">' + A.shin('hi') + '<p><b>' + esc(a.t) + '</b><br>' + esc(a.sub) + (/[?!.]$/.test(a.sub) ? '' : '.') + '</p></div>') +
      '<a class="warm' + (exOk(n) ? ' warm--done' : '') + '" href="#/ga/' + n + '/tham"><i>' + (pz ? A.pic('jig', 40) : TR.tart(s.tech[0].v)) + '</i><span><b>Khởi động · Thăm ga</b><small>' + (pz ? 'Ghép 12 mảnh hình để biết một thành tựu kỹ thuật Nhật Bản' : s.tech.map(function (x) { return esc(x.t); }).join('; ')) + '</small><em class="warm__m">' + A.ic('clock', 13) + (s.tech.length * 2 + 1) + ' phút</em></span>' + (exOk(n) ? A.ic('check', 20) : A.ic('next', 20)) + '</a>' +
      (!op ? '' : '<div class="achs' + (nw ? ' achs--in' : '') + '">' + (r ? l.map(function (p, i) { var o = ptDone(n, i), x = i === nxt; return !ptOn(n, i) ? row(ptHref(n, i), ' ach--lock ach--s', A.ic('lock', 18), ptName(n, i).replace(/^c/, 'C')) : (o ? rowD(i) : row)(ptHref(n, i), (o ? ' ach--done' : '') + (x ? ' ach--next' : ' ach--s') + (p[5] === 2 ? ' ach--hb' : p[5] ? ' ach--gk' : ''), o ? A.ic('check', 20) : p[5] ? A.ic('gear', 22) : i + 1, (p[5] === 2 ? 'Thói quen' : p[5] ? 'Góc kỹ năng' : 'Chặng ' + (i + 1)) + ' · ' + p[0], x ? p[1] : '', A.ic('clock', 13) + p[4] + ' phút' + (x ? '<i class="chip-go">Tiếp theo</i>' : o ? '<i class="chip-ok">Xong</i>' : '')); }).join('') : row('', ' ach--lock', A.ic('lock', 18), 'Các chặng của ga này', 'Phần này đang làm. Bạn vẫn vào thăm ga được nhé.')) +
      row('#/ga/' + n + '/dk', ck ? (dn ? ' ach--done ach--s' : nxt < 0 ? ' ach--next' : ' ach--s') : ' ach--lock ach--s', dn ? A.ic('check', 20) : ck ? A.ic('flag', 20) : A.ic('lock', 18), ck ? 'Đúc kết của ga' : 'Đúc kết', dn || !ck || nxt >= 0 ? '' : LP.has(n) ? 'Ba điều chính, ghi chú, và phần Trước khi đến lớp' : 'Ba điều chính, ghi chú, và con dấu của ga', ck ? (dn && LP.has(n) && !LP.ok(n) ? '' : A.ic('clock', 13) + '3 phút') + (dn ? (LP.has(n) && !LP.ok(n) ? '<i class="chip-go">Chuẩn bị cho lớp</i>' : '<i class="chip-ok">Xong</i>') : nxt < 0 ? '<i class="chip-go">Tiếp theo</i>' : '') : '') + '</div>') +
      (dn && nx ? '<a class="btn btn--go" data-ride="' + (n + 1) + '" href="#/ga/' + (n + 1) + '">' + A.ic('train', 20) + 'Lên tàu đến ga ' + esc(nx.ga) + '</a>' : '') + '</section>';
    on(q('#rpl'), 'click', function () { U.arr = 1; draw(); });
    each('[data-rd]', 'click', function (b) { var i = +b.getAttribute('data-rd'); U.rd = U.rd === i ? null : i; qa('.achd', APP).forEach(function (e) { var o = q('[data-rd]', e), y = +o.getAttribute('data-rd') === U.rd; e.classList.toggle('on', y); o.setAttribute('aria-expanded', y); q('.achd__b', e).hidden = !y; if (y) q('.achd__b', e).scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }); });
    each('[data-rw]', 'click', function (b) { twice(b, '', function () { var p = l[+b.getAttribute('data-rw')], k; for (k = p[2]; k <= p[3]; k++) wipeAt(n, k); save(); go('#/' + n + '/' + p[2]); }, function (o) { var c = q('.cap', b.parentNode); q('span', b).textContent = o ? 'Bấm lần nữa nhé' : 'Làm lại từ đầu'; c.hidden = !o; if (o) c.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }); });
  }
  /* khởi động: địa điểm, văn hóa, chuyện kỹ thuật, câu đoán */
  /* ảnh thật trong phần dẫn giải: cách tải nằm ở photos.js */
  function photo(x) { return PH.fig(x); }
  /* hình kỹ thuật có chuyển động: biểu tượng dừng, chạy và bốn nút dưới hình (nút đầu nói máy hoạt động thế nào) */
  var MVK = W.CDKS_MOVE; function mvIc(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + (p ? 'M8 5l11 7-11 7z' : 'M7 5h4v14H7zM13 5h4v14h-4z') + '"/></svg>'; } function mvSt(x) { return [['Hoạt động', MVK.say(x.v)]].concat(x.st); }
  function drawTham() {
    RDY = [1, '']; var n = cur.a, s = TR.stops[n], sn = (S.d.gs = S.d.gs || {})[n] || {}, g = (S.d.gq = S.d.gq || {})[n], h = U.h == null || s.hot[U.h][0] === 'T' ? null : s.hot[U.h], k = s.ask, c = Object.keys(sn).length, hid = GA.puz.indexOf(n) >= 0 && !PZ.done(n); /* hid = còn trò ghép hình, chưa cho thấy tên và câu đoán */
    /* câu đoán đi liền với nội dung nó hỏi: k.v = 't' hỏi về chuyện kỹ thuật vừa đọc thì đứng ngay sau bài đó; 'p' hỏi về địa điểm, 'x' hỏi chuyện khác trong vùng thì đứng cuối, có ảnh và lời dẫn riêng */
    function gq() { return hid ? '' : '<section class="gqs pgb' + (g != null && k.v === 't' && MVK.has(s.tech[0].v + '2') ? ' gqs--mv' : '') + '"><p class="p">' + esc(k.lead) + '</p>' + (k.v === 't' ? '' : photo(k.v === 'p' ? PH.p[n] : (PH.q || {})[n])) + '<div class="gq"><small>' + esc(X.ask) + '</small><h2>' + esc(k.q) + '</h2>' + k.o.map(function (o, i) { return '<button type="button" class="gqo' + (g == null ? '' : i === k.a ? ' ok' : i === g ? ' no' : ' dim') + '" data-g="' + i + '"' + (g == null ? '' : ' disabled') + '>' + esc(o) + (g != null && i === k.a ? A.ic('check', 20) : '') + '</button>'; }).join('') + (g == null ? '' : (k.v === 't' && MVK.has(s.tech[0].v + '2') ? '<div data-mw><div class="tk__p tk__p--a">' + MVK.h(s.tech[0].v + '2') + MVK.b(mvIc) + '</div></div>' : '') + '<p class="gq__w"><b>' + (g === k.a ? 'Bạn đoán đúng rồi.' : 'Đáp án đúng là: ' + esc(k.o[k.a]) + '.') + '</b> ' + esc(k.w) + '</p>') + '</div></section>'; }
    /* câu hỏi lại kiến thức của ga trước, đứng riêng trang đầu */
    function rcl() { var z = W.CDKS_RECALL[n], v = (S.d.rq || {})[n]; return !z ? '' : '<section class="gqs rcl"><div class="gq gq--s">' + shinQ(v == null ? 0 : v === z.a ? 1 : 2) + '<small>Bạn còn nhớ không? · Ga ' + z.n + '</small><h2>' + esc(z.q) + '</h2>' + z.o.map(function (o, i) { return '<button type="button" class="gqo' + (v == null ? '' : i === z.a ? ' ok' : i === v ? ' no' : ' dim') + '" data-rq="' + i + '"' + (v == null ? '' : ' disabled') + '><span>' + esc(o) + '</span>' + (v != null && i === z.a ? A.ic('check', 20) : '') + '</button>'; }).join('') + (v == null ? '' : '<p class="gq__w" role="status"><b>' + (v === z.a ? 'Bạn nhớ đúng rồi.' : 'Chưa đúng. Đáp án là câu có dấu tích.') + '</b> ' + esc(z.w) + '</p>') + '</div></section>'; }
    D.title = 'Thăm ga ' + s.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr ga">' + ah('Ga ' + no2(n) + ' · Khởi động', s.at, g != null || (GA.puz.indexOf(n) >= 0 && !hid) ? 2 : 0) + rcl() +
      '<div class="gsw' + (W.CDKS_RECALL[n] ? ' pgb' : '') + '">' + TR.scene(n) + s.hot.map(function (x, i) { return '<button type="button" class="gp' + (i ? '' : ' gp--l') + (x[0] === 'T' ? ' gp--t' : '') + (sn[i] ? ' on' : '') + (U.h === i ? ' at' : '') + '" data-h="' + i + '" style="left:' + x[1] / 3.2 + '%;top:' + (i ? x[2] / 2 : x[2] / 2 - 6) + '%" aria-label="' + esc(x[0] === 'T' ? (hid ? 'Trò chơi ghép hình' : s.tech[x[3]].t) : x[6]) + '"><i></i></button>'; }).join('') + '</div>' +
      (h ? '<div class="gc" role="status"><div class="gc__h">' + speakB(h) + '<div><b>' + esc(h[6]) + '</b><small lang="ja">' + h[4] + (h[5] ? ' (' + h[5] + ')' : '') + '</small></div></div><p>' + esc(h[7]) + '</p>' + (h[0] === 'L' ? photo(PH.p[n]) : '') + '</div>' : '<p class="gt">' + esc(X.tap) + '</p>') +
      '<div class="gd" aria-label="Đã xem ' + c + '/3">' + [0, 1, 2].map(function (i) { return '<i class="' + (sn[i] ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      s.tech.map(function (x, i) { if (hid && !i) return PZ.h(n, TR.tart(x.v)); var m = x.f.indexOf(myField()) >= 0, z = (U.tk || {})[i] || 0; return '<article class="tk pgb' + (U.won && !i ? ' tk--won' : '') + '" id="tk' + i + '" data-mw><div class="tk__p">' + MVK.h(x.v) + '</div><div class="tk__b"><small>' + esc(X.tk) + ' <span>' + x.y + '</span>' + (m ? '<em>' + esc(X.mine) + '</em>' : '') + '</small><h2>' + esc(x.t) + '</h2><div class="tk__j"><button type="button" class="spk" data-say="' + (x.kana || x.jp) + '" aria-label="Nghe ' + esc(x.t) + '">' + A.ic('sound') + '</button><p><b>' + esc(x.at) + '</b><span lang="ja">' + x.jp + '</span></p>' + MVK.b(mvIc) + '</div><div class="tk__s" role="group" aria-label="Các bước">' + mvSt(x).map(function (y, j) { return '<button type="button" data-t="' + i + '" data-j="' + j + '" aria-pressed="' + (j === z) + '">' + esc(y[0]) + '</button>'; }).join('') + '</div><p class="tk__t" role="status">' + esc(mvSt(x)[z][1]) + '</p></div></article>' + (k.v === 't' && !i ? gq() : '') + '<div class="tkx">' + photo(PH.t[x.v]) + '<p class="lt">Ngành liên quan</p><ul class="tk__f">' + fchips(x.f) + '</ul></div>' + (x.zoom ? ZO.h(n, x.zoom) : ''); }).join('') +
      (k.v === 't' ? '' : gq()) +
      '<details class="more pgt"><summary>Tài liệu tham khảo của ga này</summary><ul class="ls">' + s.src.map(function (x) { return '<li><a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a></li>'; }).join('') + '</ul></details>' + sbar('Xong phần khởi động') + '</section>';
    on(q('#rdo'), 'click', function () { twice(this, 'Bạn bấm lần nữa để làm lại phần khởi động này nhé.', function () { delete S.d.gq[n]; delete S.d.gs[n]; delete (S.d.rq || {})[n]; delete S.d.pgp; PZ.clear(n); ZO.clear(n); save(); U = {}; draw(); }); });
    on(q('#nxt'), 'click', function () { if (!exOk(n)) NW = n; (S.d.ex = S.d.ex || {})[n] = Date.now(); save(); go('#/ga/' + n); });
    each('.gp', 'click', function (e) { U.h = +e.getAttribute('data-h'); sn[U.h] = 1; S.d.gs[n] = sn; save(); draw(1); var x = s.hot[U.h]; if (x[0] === 'T') PG.open(hid ? '#pz' : '#tk' + x[3]); else show('.gc'); });
    each('.tk__s button', 'click', function (e) { var i = +e.getAttribute('data-t'), j = +e.getAttribute('data-j'), c = q('#tk' + i); (U.tk = U.tk || {})[i] = j; qa('.tk__s button', c).forEach(function (b, k) { b.setAttribute('aria-pressed', k === j); }); q('.tk__t', c).textContent = mvSt(s.tech[i])[j][1]; });
    MVK.w(APP, mvIc);
    s.tech.forEach(function (x) { if (x.zoom && !hid) ZO.w(n, x.zoom, snd, paint); });
    if (hid) PZ.w(n, TR.tart(s.tech[0].v), snd, function (won) { U.won = won; draw(1); PG.into(q('#tk0'), { block: 'start', behavior: RM ? 'auto' : 'smooth' }); });
    each('[data-rq]', 'click', function (e) { (S.d.rq = S.d.rq || {})[n] = +e.getAttribute('data-rq'); save(); draw(1); show('.rcl .gq__w'); });
    each('.gqo[data-g]', 'click', function (e) { S.d.gq[n] = +e.getAttribute('data-g'); save(); draw(1); show('.gqs:not(.rcl) .gq__w'); });
  }
  /* tàu chạy từ ga trước tới ga này, mỗi chặng chỉ chạy một lần */
  function drawRide(n) {
    var a = TR.stops[n - 1], b = TR.stops[n], v, p, L, t;
    function end() { MT++; U.ride = 1; drawArr(n); }
    U.full = 1; bar();
    D.title = 'Đi đến ga ' + b.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="ride" id="ride"><p>' + esc(n === 2 ? X.ship : X.from) + ' <b>' + esc(a.ga) + '</b> ' + esc(X.to) + '</p><h1>' + esc(b.ga) + '</h1><div class="nb nb--r" id="nb"><div class="nb__m"></div>' + [n - 1, n].map(function (i) { return '<span class="pn pn--' + TR.stops[i].lb + (i === n ? ' cur' : ' dn') + '" data-n="' + i + '"><i>' + TR.art(i) + '</i><b>' + esc(TR.stops[i].ga) + '</b></span>'; }).join('') + '<span class="trn" id="trn">' + (n === 2 ? TR.ship : TR.train) + '</span></div><button type="button" class="btn btn--link">' + esc(X.skip) + '</button></section>';
    v = TR.view([n - 1, n], ratio()); q('.nb__m').innerHTML = TR.svg(v, n - 1); place(v); sides(v);
    p = D.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', TR.leg(n)); p.setAttribute('class', 'nb__r nb__r--g'); q('.nb__s').appendChild(p); L = p.getTotalLength(); t = q('#trn');
    function at(z) { var o = p.getPointAtLength(L * z), w = p.getPointAtLength(Math.min(L, L * z + 4)); p.style.strokeDasharray = L * z + ' ' + L; t.style.cssText = pct(v, [o.x, o.y]); t.classList.toggle('back', w.x < o.x - .5); }
    at(0); on(q('#ride'), 'click', end); anim(1900, at, function () { var id = MT; W.setTimeout(function () { if (id === MT && cur.v === 'ga') end(); }, 250); });
  }
  /* tàu vào ga: biển tên ga, địa điểm, tàu dừng lại, Shin nói một câu (theo Career Design 01) */
  function drawArr(n) {
    var s = TR.stops[n], sh = n === 2, was = U.arr; U.full = 1; bar(); W.scrollTo(0, 0); var m = D.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', '#4472D6');
    D.title = 'Đến ga ' + s.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="arv" id="arv"><div class="arv__in"><div class="arv__sign"><i></i><i></i><div class="arv__bd"><small>' + (n === TOTAL ? 'Ga cuối' : 'Ga ' + no2(n)) + '</small><b lang="ja">' + s.jp + '</b><span lang="ja">' + s.kana + '</span><em>' + esc(s.ga) + '</em></div></div><div class="arv__v">' + TR.wide(n) + '<div class="arv__t">' + (sh ? TR.waves : TR.rail()) + '<span class="arv__w"><span class="arv__sp"><i></i><i></i><i></i></span>' + (sh ? TR.bigShip(n) : TR.bigTrain(n)) + '</span></div></div>' +
      '<div class="shin">' + A.shin('hi') + '<p>' + esc(GA.arr[n]) + '</p></div>' + btn('in', 'Vào ga thôi!', 'btn--go') + '</div></section>';
    snd(RM || sh ? 'chime' : 'train');
    on(q('#in'), 'click', function () { S.d.av[n] = 1; save(); U = {}; dir = 'fwd'; draw(); });
  }
  function dmy(t) { var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  /* đúc kết: chọn điều sẽ dùng ngay, xem việc trong tuần, đóng dấu ga */
  function drawKeep() {
    var n = cur.a, s = TR.stops[n], a = ACTS[n], g = GA.keep[n], v = (S.d.kp = S.d.kp || {})[n], dn = !!S.done[n], nx = TR.stops[n + 1], sv = savedH(n), gr = SH.stage(doneN()), one = LP.has(n) && W.CDKS_CLASS[n].one, hbUp = LP.has(n) && !one && !HPK[n] && hbKeep(n).replace(' pgb', ''); /* hbUp = thẻ thói quen đi liền ba điều, để không phải đứng riêng một trang */ /* one = việc trong tuần chính là phần chuẩn bị đến lớp, gộp vào một ô */ S.d.kpd = S.d.kpd || {}; if (v != null && !S.d.kpd[n]) S.d.kpd[n] = S.done[n] || Date.now();
    D.title = 'Đúc kết ga ' + s.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr kp lop">' + ah('Ga ' + no2(n) + ' · Đúc kết', a.t) +
      '<div class="kpw"><div class="kpm"><div><small>Bạn đã đi hết ga ' + esc(s.ga) + '</small><h1>Ba điều bạn mang về</h1></div></div>' + shinDo('kpw__s', 'cheer', ['hop wink', 'wave love', 'hat tongue', 'spin wave'][n % 4]) + '</div>' +
      '<p class="p kph">' + (v != null ? 'Muốn đổi thì bạn bấm điều khác nhé.' : n < 3 ? 'Bạn đọc chậm từng điều, rồi bấm vào điều mà mình muốn áp dụng ngay.' : 'Bạn muốn áp dụng điều nào ngay?') + '</p>' +
      '<div class="kpl">' + g.k.map(function (x, i) { return '<button type="button" class="kpc" data-i="' + i + '" aria-pressed="' + (v === i) + '"><i aria-hidden="true">' + (i + 1) + '</i><span>' + esc(x) + '</span><u>' + A.ic('check', 18) + '</u></button>'; }).join('') + '</div>' + (v == null ? '' : hbUp || '') +
      (v == null ? '' : '<figure class="kpn pgb" id="kd"><figcaption>Ghi nhận của mình</figcaption><blockquote>' + esc(g.k[v]) + '</blockquote>' + shinDo('kpn__s', 'touched', 'love wink') + '<p><span>' + esc(S.name) + '<small>Ga ' + esc(s.ga) + ', <span>ngày ' + dmy(S.d.kpd[n]) + '</span></small></span><b aria-hidden="true">' + esc((S.name || 'B').trim().charAt(0).toUpperCase()) + '</b></p></figure>' +
        '<label class="fl nte"><span>Ghi chú của bạn <small>(không bắt buộc)</small></span><textarea id="nte" rows="3" maxlength="600" placeholder="Điều gì ở ga này làm bạn nhớ nhất? Còn chỗ nào bạn muốn hỏi thêm?">' + esc((S.d.nt || {})[n]) + '</textarea></label>' +
        (one ? '' : '<div class="qbox"><small>Một việc để làm trong tuần này</small><p>' + esc(g.do) + '</p>' + tkBtn(g.do, n) + '</div>') + (hbPick(n) || (hbUp ? '' : hbKeep(n)) + hbCheck(n)) + lopH(n, one ? g.do : '')) +
      '<details class="more pgt dkm"><summary><span>Xem lại ga này<small>Câu chuyện kỹ thuật và bài làm của bạn</small></span></summary><div class="kpe"><i>' + TR.tart(s.tech[0].v) + '</i><p><small>Từ câu chuyện kỹ thuật ở ga này</small>' + esc(g.eng) + '</p></div>' + (sv ? '<h3>Những gì bạn đã chọn và viết ở ga này</h3>' + sv : '') + '</details>' + (a.src ? '<details class="more pgt"><summary>Tài liệu tham khảo của ga này</summary><ul class="ls">' + a.src.map(function (x) { return '<li>' + (x[1] ? '<a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>' : esc(x[0])) + '</li>'; }).join('') + '</ul></details>' : '') +
      sbar(dn ? 'Về trang ga' : 'Đóng dấu ga') + '</section>' +
      (U.st ? '<div class="ov" role="dialog" aria-modal="true" aria-label="Hoàn thành ga"><div class="ov__b ov__b--k"><div class="ov__w"><div class="ov__s">' + stampH(n) + '</div>' + (U.up ? '' : shinDo('ov__sh', 'cheer', 'stamp ' + ['flap hop', 'dance love', 'spin flap'][n % 3])) + '</div><span class="chip-n">Con dấu ' + doneN() + '/' + TOTAL + '</span><h2>Hoàn thành ga ' + esc(s.ga) + '!</h2>' + (U.up ? '<div class="up"><i class="up__a">' + A.shin('surprise', gr - 1) + '</i>' + A.ic('next', 20) + '<i class="up__b">' + A.shin('cheer', gr) + '</i><p>' + esc(SH.up[gr]) + '</p></div>' : '') + '<p>' + (nx ? (LP.has(n) && !LP.ok(n) ? 'Trước ' + esc(low(W.CDKS_CLASS[n].ses)) + ', bạn nhớ làm phần “Trước khi đến lớp” nhé. Phần này nằm ở Đúc kết và trong Sổ tay.' : 'Con dấu này và phần đúc kết đã được lưu vào Sổ tay.') : (doneN() === TOTAL ? 'Bạn đã đi hết 19 ga, từ Okinawa đến Sapporo, và đã có một bản kế hoạch của riêng mình. Vé hoàn thành của bạn đã sẵn sàng.' : 'Đây là ga cuối, nhưng bạn còn ' + (TOTAL - doneN()) + ' ga chưa đóng dấu. Qua đủ 19 ga thì bạn sẽ nhận được vé hoàn thành.')) + '</p>' + (nx ? '<a class="btn btn--go" data-ride="' + (n + 1) + '" href="#/ga/' + (n + 1) + '">' + A.ic('train', 20) + 'Lên tàu đến ga ' + esc(nx.ga) + '</a>' : (doneN() === TOTAL ? '<a class="btn btn--go" href="#/ve">Nhận vé hoàn thành</a><a class="btn btn--soft" href="#/19/2">Xem trang kế hoạch</a>' : '<a class="btn btn--go" href="#/ga/' + stopNow() + '">Đến ga ' + esc(TR.stops[stopNow()].ga) + '</a>')) + '<a class="btn btn--link" href="#/ga/' + n + '">Về trang ga</a></div></div>' : '');
    ready1(dn || v != null, 'Bạn chọn một điều nhé.');
    tkW(); each('.kpc', 'click', function (b) { S.d.kp[n] = +b.getAttribute('data-i'); S.d.kpd[n] = Date.now(); save(); draw(1); if (v == null) show('#kd'); });
    each('[data-hc]', 'click', function (b) { (S.d.hc = S.d.hc || {})[n] = +b.getAttribute('data-hc'); save(); draw(1); show('#hcr'); });
    each('[data-hk]', 'click', function (b) {
      var i = +b.getAttribute('data-hk'), z = (S.d.hk = S.d.hk || {})[n] || (S.d.hk[n] = { l: hbList(n), k: [] }), j = z.k.indexOf(i);
      if (j < 0 && z.k.length > 1) { say('Bạn giữ nhiều nhất 2 thói quen nhé. Bạn bỏ chọn một cái trước.'); return; }
      if (j < 0) z.k.push(i); else z.k.splice(j, 1);
      z.l.forEach(function (m) { var v = hbOf(m); if (v) v.go = !z.k.length || z.k.indexOf(m) >= 0 ? 1 : 0; }); save(); draw(1);
    });
    on(q('#nte'), 'input', function () { (S.d.nt = S.d.nt || {})[n] = this.value; save(); });
    on(q('#lpo'), 'click', function () { U.lp = 1; draw(1); PG.open('#lpf'); });
    if (q('#lpf')) LP.w(n, function () { PG.layout('sync'); });
    on(q('#nxt'), 'click', function () { if (dn) { go('#/ga/' + n); return; } if (v == null) { say('Bạn chọn một điều nhé.'); return; } S.done[n] = (S.d.st = S.d.st || {})[n] = Date.now(); save(); U.st = 1; U.up = SH.stage(doneN()) > gr; draw(1); snd('stamp'); W.setTimeout(function () { snd('done'); }, 350); });
  }
  function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  /* phần Trước khi đến lớp nằm trong Đúc kết: lúc đầu chỉ là một ô, bấm mới mở các trang chuẩn bị */
  function lopH(n, hw) { /* hw = việc cần làm ở nhà, khi việc trong tuần được gộp vào đây */
    if (!LP.has(n)) return ''; var c = W.CDKS_CLASS[n], o = LP.ok(n);
    return U.lp ? '<div class="pgs">' + LP.h(n) + '</div>' : '<section class="lpc pgb"><p class="gk gk--l">' + A.ic('flag', 16) + 'Trước khi đến lớp</p><h2>' + esc(c.t) + '</h2><p>' + esc(c.d) + '.</p>' + (hw ? '<div class="qbox"><small>Việc cần làm ở nhà trong tuần này</small><p>' + esc(hw) + '</p>' + tkBtn(hw, n) + '</div>' : '') + '<p class="lpc__s"><b>' + esc(c.ses) + '</b>' + esc(c.at) + '</p>' + btn('lpo', o ? 'Mở lại để xem hoặc sửa' : 'Chuẩn bị bây giờ', o ? 'btn--soft' : 'btn--go') + '<p class="cap">' + (o ? 'Bạn đã chuẩn bị xong phần này.' : 'Bạn có thể đóng dấu ga trước, rồi làm phần này sau.') + '</p></section>';
  }
  /* thói quen của ga, hiện ở Đúc kết và ở Sổ */
  function hbOf(n) { var v = S.d['hb' + n]; return v && v.w && v.a ? v : null; }
  function hbKeep(n) { var v = hbOf(n), s = v && stepOf(n, 'hb' + n); return v && v.go ? '<div class="hbs pgb"><figcaption>Thói quen của ga: ' + esc(s.h) + '</figcaption><p>' + esc(K.habit.say(v)) + '</p></div>' : ''; }
  /* cuối Học phần 1 (ga 5) và Học phần 2 (ga 13): đang rèn từ 3 thói quen trở lên thì chọn 1 hoặc 2 cái muốn giữ, những cái còn lại chuyển sang để sau.
     Lưu S.d.hk[ga] = { l: [ga của các thói quen đang rèn lúc đó], k: [ga của thói quen giữ lại] } */
  var HPK = { 5: 'Học phần 2', 13: 'Học phần 3' };
  function hbList(n) { var l = [], i, v; for (i = 1; i <= n; i++) { v = hbOf(i); if (v && v.go) l.push(i); } return l; }
  function hbPick(n) {
    var z = (S.d.hk || {})[n], l; if (!HPK[n]) return ''; l = (z ? z.l : hbList(n)).filter(hbOf); if (l.length < 3) return ''; z = z ? z.k : [];
    return '<section class="hck hpk pgb"><h2>Bạn giữ thói quen nào?</h2><p>Bạn đang rèn ' + l.length + ' thói quen. Bạn chọn 1 hoặc 2 thói quen muốn giữ trong ' + HPK[n] + '. Những thói quen còn lại vẫn nằm trong Sổ tay, lúc nào mở lại cũng được.</p><div class="opts opts--1">' + l.map(function (i) { var s = stepOf(i, 'hb' + i); return '<button type="button" class="opt opt--i" data-hk="' + i + '" aria-pressed="' + (z.indexOf(i) >= 0) + '">' + A.pic(s.ic, 30) + '<span>' + esc(s.h) + '</span></button>'; }).join('') + '</div></section>';
  }
  /* ga không có thói quen mới thì hỏi thăm thói quen đang rèn gần nhất. Lưu S.d.hc[ga] = 0, 1 hoặc 2 */
  function hbCheck(n) {
    var i, v, s, r = (S.d.hc || {})[n], T = W.CDKS_HCHK; if (!T || ACTS[n].steps.some(function (x) { return x.k === 'habit'; })) return '';
    for (i = n; i > 0; i--) { v = hbOf(i); if (v && v.go) break; } if (!i) return ''; s = stepOf(i, 'hb' + i);
    return '<section class="hck pgb"><h2>' + esc(T.h) + '</h2><div class="hbs"><figcaption>' + esc(s.h) + '</figcaption><p>' + esc(K.habit.say(v)) + '</p></div><div class="opts opts--1">' + T.o.map(function (x, k) { return '<button type="button" class="opt" data-hc="' + k + '" aria-pressed="' + (r === k) + '">' + esc(x[0]) + '</button>'; }).join('') + '</div></section>' + (r == null ? '' : '<div id="hcr" class="pgt">' + shinSay(T.o[r][1], r ? 'hi' : 'proud') + '</div>') + (T.x[n] ? '<p class="tip">' + esc(T.x[n]) + '</p>' : '');
  }
  function hbBook() {
    var h = '', z = '', t, i, v, s; for (i = 1; i <= TOTAL; i++) if ((v = hbOf(i))) { s = stepOf(i, 'hb' + i); t = '<a class="lnk lnk--h' + (v.go ? '' : ' off') + '" href="#/' + i + '/' + (ACTS[i].steps.indexOf(s) + 1) + '"><i>' + A.pic(s.ic, 40) + '</i><span class="lnk__t"><b>' + esc(s.h) + '</b><small>' + esc(K.habit.say(v)) + '</small></span>' + A.ic('next', 20) + '</a>'; if (v.go) h += t; else z += t; }
    return (h ? '<h2>Thói quen đang rèn</h2><p class="cap">' + (K.habit.ph() ? 'Bạn đánh dấu mỗi ngày trong Shin-routine.' : 'Bạn đánh dấu mỗi ngày trong Shin-routine trên Oden Hub.') + '</p>' + h : '') + (z ? '<h2>Thói quen để sau</h2><p class="cap">Khi nào sẵn sàng, bạn bấm vào một thói quen để bắt đầu rèn.</p>' + z : '');
  }
  function lopBook() { var h = '', i; for (i = 1; i <= TOTAL; i++) if (LP.has(i) && canKeep(i)) h += '<a class="lnk lnk--h" href="#/ga/' + i + '/lop"><i>' + A.pic('doc', 40) + '</i><span class="lnk__t"><b>' + esc(W.CDKS_CLASS[i].t) + '</b><small>' + esc(W.CDKS_CLASS[i].ses) + (LP.ok(i) ? '. Đã sẵn sàng' : '. Chưa điền xong') + '</small></span>' + A.ic('next', 20) + '</a>'; return h; }
  /* dòng thời gian: mọi thành tựu theo năm, lọc theo ngành */
  function drawLine() {
    var m = myField(), l = TR.line().filter(function (z) { return !LF || z.x.f.indexOf(LF) >= 0; }), fs = W.CDKS_FIELDS.slice().sort(function (a, b) { return (b.v === m) - (a.v === m); });
    D.title = X.line + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr tml"><a class="btn btn--soft btn--s bkb" href="#/so">' + A.ic('back', 18) + 'Sổ tay</a><h1>' + esc(X.line) + '</h1><div class="rgs" role="group" aria-label="Chọn ngành"><button type="button" data-f="" aria-pressed="' + !LF + '">Tất cả</button>' + fs.map(function (f) { return '<button type="button" data-f="' + f.v + '" aria-pressed="' + (LF === f.v) + '">' + esc(f.t) + (f.v === m ? ' (ngành của bạn)' : '') + '</button>'; }).join('') + '</div><p class="gt">' + l.length + ' thành tựu. ' + esc(X.lineP) + '</p><ol>' +
      l.map(function (z) { return '<li><a href="#/ga/' + z.n + '"><b class="tl__y">' + z.x.y + '</b><i>' + TR.tart(z.x.v) + '</i><span><b>' + esc(z.x.t) + '</b><small>Ga ' + (gaOn(z.n) ? esc(TR.stops[z.n].ga) : z.n + ', chưa mở') + '</small></span></a></li>'; }).join('') + '</ol></section>';
    each('.rgs button', 'click', function (e) { var x = q('.rgs').scrollLeft; LF = e.getAttribute('data-f'); draw(1); q('.rgs').scrollLeft = x; });
  }
  /* phần cần học tiếp ở ga đang học dở: [địa chỉ, tên trên nút]. Ga chưa học gì thì trả về null, nút ở trang đầu sẽ mở trang ga */
  function nextUp(c) {
    var l = partsOf(c), i, p = S.d.pgp, t = '#/ga/' + c + '/'; if (S.done[c]) return null;
    if (!exOk(c)) return p && p.s === 'ga/' + c + '/tham' ? [t + 'tham', 'Khởi động'] : null;
    for (i = 0; i < l.length; i++) if (!ptDone(c, i)) return [ptHref(c, i), l[i][5] === 2 ? 'Thói quen' : l[i][5] ? 'Góc kỹ năng' : 'chặng ' + (i + 1)];
    return [t + 'dk', 'Đúc kết'];
  }
  /* hướng dẫn học ở lần đầu mở khóa, theo cách của CD01: làm sáng từng phần của trang và Shin giải thích. S.d.tour = 1 là đã xem. Lời ở CDKS_TOUR trong content.js */
  var TI = -1;
  function tour(again) { if (TI >= 0 || cur.v !== 'home' || !S.name || (S.d.tour && !again)) return; TI = 0; var e = D.createElement('div'); e.id = 'tour'; e.innerHTML = '<i class="tr__h"></i><div class="tr__b" role="dialog" aria-modal="true" aria-label="Hướng dẫn học"></div>'; D.body.appendChild(e); region(-1, 1); tourAt(); }
  function tourEl() { var e = q(W.CDKS_TOUR[TI][0], D); return e && e.offsetWidth ? e : q('#lst h2', D); } /* nhóm ga đang đóng thì chỉ vào tên nhóm */
  function tourAt() {
    var T = W.CDKS_TOUR, x = T[TI], b = q('.tr__b', D), end = TI === T.length - 1; if (!x) { tourEnd(); return; }
    b.innerHTML = '<div class="tr__c">' + shinDo('tr__s', 'hi', ['wave', 'look tilt', 'hop', 'wink love'][TI % 4]) + '<p>' + tx(x[1]) + '</p></div><div class="tr__f"><span>' + (TI + 1) + '/' + T.length + '</span>' + (end ? '' : '<button type="button" class="lk" id="trx">Bỏ qua</button>') + '<button type="button" class="btn btn--s" id="trn1">' + (end ? 'Bắt đầu học' : 'Đã hiểu') + '</button></div>';
    var el = tourEl(); if (!el) { tourEnd(); return; } W.scrollTo(0, el.closest('nav') ? 0 : Math.max(0, el.getBoundingClientRect().top + W.pageYOffset - (el.closest('#lst') ? 160 : 14))); if (BAR.firstChild) BAR.firstChild.classList.remove('hide'); tourPos(); W.setTimeout(tourPos, 380);
    on(q('#trx', D), 'click', tourEnd); on(q('#trn1', D), 'click', function () { TI++; tourAt(); }); q('#trn1', D).focus({ preventScroll: true });
  }
  /* đặt khung sáng quanh phần đang nói, hộp lời nằm ở phía còn trống */
  function tourPos() {
    if (TI < 0) return; var el = tourEl(), h = q('.tr__h', D), b = q('.tr__b', D), r, u; if (!el) return; r = el.getBoundingClientRect();
    h.style.cssText = 'left:' + (r.left - 5) + 'px;top:' + (r.top - 5) + 'px;width:' + (r.width + 10) + 'px;height:' + (r.height + 10) + 'px'; u = r.top > W.innerHeight / 2;
    b.style.cssText = u ? 'bottom:' + (W.innerHeight - r.top + 18) + 'px' : 'top:' + Math.min(r.bottom + 18, W.innerHeight - b.offsetHeight - 12) + 'px';
  }
  function tourEnd() { var e = D.getElementById('tour'), was = TI >= 0; TI = -1; if (e) e.parentNode.removeChild(e); if (was) { S.d.tour = 1; save(); W.scrollTo(0, 0); } }
  on(W, 'resize', tourPos);
  function drawHome() {
    D.title = 'Career Design cho Kỹ sư · Proskills';
    var H = W.CDKS_HOME, n = doneN(), c = stopNow(), s = TR.stops[c], nu = n < TOTAL ? nextUp(c) : null;
    if (!S.name) {
      APP.innerHTML = '<section class="hero hero--n"><div class="hero__s">' + A.shin('welcome') + '</div><h1>' + esc(H.title) + '</h1><form id="nf"><label for="nm">' + esc(H.askName) + '</label><input id="nm" maxlength="24" autocomplete="given-name" placeholder="Tên của bạn"><button class="btn btn--go">Bắt đầu</button></form></section>';
      on(q('#nf'), 'submit', function (e) { e.preventDefault(); var v = q('#nm').value.trim(); if (!v) { say('Bạn gõ tên của mình để Shin biết cách gọi nhé.'); return; } S.name = v; save(); draw(); }); return;
    }
    var pr = !RM && S.d.tkp !== n; if (RM) S.d.tkp = n;
    APP.innerHTML = '<div class="home"><p class="hero__t">Proskills · Học phần 1, 2, 3' + (demo() ? '<span class="dmo">Chế độ demo</span>' : '') + '</p><div class="prt' + (pr ? ' prt--on' : '') + '" id="prt"><div class="prt__h"><span>Đang in vé của ' + esc(S.name) + '</span><i></i></div><div class="prt__w"><div class="tkf' + '" id="tkf0"><div class="tkf__i"><section class="hero vtk"><div class="hero__b">' + TR.ticket + '<div class="vtk__h"><p><b>Vé hành trình</b><small lang="ja">乗車券</small></p><i lang="ja" aria-hidden="true">匠</i></div><p class="hero__l">' + esc(H.lab) + '</p><div class="hero__g"><div><h1>' + esc(H.title) + '</h1></div><div class="hero__s">' + A.shin(n ? 'cheer' : 'hi') + '</div></div><div class="vtk__w"><p><b lang="ja">沖縄</b><small>Okinawa</small></p><div class="vtk__l"><s></s><u style="clip-path:inset(0 ' + (100 - n / TOTAL * 100) + '% 0 0)"></u><i style="left:' + n / TOTAL * 100 + '%">' + TR.train + '</i></div><p><b lang="ja">北海道</b><small>Hokkaido</small></p></div></div><div class="hero__f">' +
      '<a class="btn btn--go"' + (n && n < TOTAL && !nu ? ' data-ride="' + c + '"' : '') + ' href="' + (n === TOTAL ? '#/ve' : nu ? nu[0] : '#/ga/' + c) + '">' + (n === TOTAL ? 'Xem vé hoàn thành' : nu ? 'Học tiếp: ' + esc(s.ga) + ', ' + nu[1] : n ? 'Lên tàu đến ga ' + esc(s.ga) : 'Bắt đầu ở ga ' + esc(s.ga)) + '</a></div></section>' + FN.back(n, TOTAL) + '</div></div></div></div>' + insH() + '</div>' +
      '<section class="trip"><h2>' + esc(X.title) + '</h2>' + mapH(c) + '</section><div class="map" id="lst">' + PARTS.map(function (p, i) { return partH(i); }).join('') + '</div><p class="foot">Bản ' + W.CDKS_VER + ' cập nhật lúc ' + W.CDKS_AT + '</p>';
    FN.flipW(); MV = null; q('.nb__m').innerHTML = TR.svg(TR.view(null, ratio()), c, 1);
    region(MR == null ? -1 : MR, 1); if (pr) printTk(); else W.setTimeout(tour, 500); insW(); each('[data-pt]', 'click', function (e) { parts(+e.getAttribute('data-pt')); }); on(q('#nbz'), 'click', function (e) { e.stopPropagation(); region(-1); });
    each('.rg', 'click', function (e, ev) { ev.stopPropagation(); region(+e.getAttribute('data-rg')); });
    on(q('#nb'), 'click', function (e) { if (MR >= 0) return; e.preventDefault(); var b = this.getBoundingClientRect(), x = MV[0] + (e.clientX - b.left) / b.width * MV[2], y = MV[1] + (e.clientY - b.top) / b.height * MV[3], m = 1e12, k = 0, i, p, d; for (i = 1; i <= TOTAL; i++) { p = TR.xy(i); d = (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y); if (d < m) { m = d; k = i; } } region(partOf(k)); });
  }
  on(W, 'resize', function () { if (q('#nb') && cur.v === 'home' && MR != null) { if (ZM) ZM(); MT++; place(TR.view(MR < 0 ? null : PARTS[MR].acts, ratio())); } });
  /* mời cài lên màn hình chính: Android hỏi ngay, iPhone thì chỉ cách */
  function insH(all) { if (!AP.offer() || (!all && S.d.ino)) return ''; return '<div class="ins"><i>' + A.ic('phone', 24) + '</i><p><b>Cài khóa học lên điện thoại</b><small>' + (AP.ios ? 'Trong Safari, bạn bấm nút Chia sẻ, rồi chọn Thêm vào MH chính.' : AP.canAsk() ? 'Khóa học sẽ mở toàn màn hình như một ứng dụng, và xem được cả khi mất mạng.' : 'Trong Chrome, bạn bấm nút ⋮ ở góc trên, rồi chọn Thêm vào màn hình chính.') + '</small></p>' + (AP.canAsk() ? btn('insb', 'Cài', 'btn--s') : '') + (all ? '' : '<button type="button" class="ib" id="insx" aria-label="Ẩn lời mời này">' + A.ic('close', 18) + '</button>') + '</div>'; }
  function insW() { on(q('#insb'), 'click', function () { AP.install(function (ok) { if (ok) say('Đang cài. Lát nữa, bạn mở khóa học từ màn hình chính nhé.'); draw(1); }); }); on(q('#insx'), 'click', function () { S.d.ino = 1; save(); draw(1); }); }
  AP.onask = function () { if (cur.v === 'home' && S.name) draw(1); };
  function keepH(n) { var g = GA.keep[n], v = (S.d.kp || {})[n]; return g && v != null ? '<div class="sv sv--k"><small>Điều bạn muốn áp dụng</small><p>' + esc(g.k[v]) + '</p></div>' : ''; }
  /* Sổ tay: cùng cách trình bày với Sổ tay của CD01, CD02 (trang riêng có nút đóng, bốn thẻ, ô số, ô mục tiêu) để sau này ghép vào Oden Hub */
  function savedBox() {
    if (W.PS && W.PS.savedHTML) return W.PS.savedHTML('cdks'); var t = new Date(S.at || Date.now()), m = t.getMinutes();
    return '<div class="svb"><i>' + A.ic('check', 18) + '</i><p><b>Bài làm đã lưu trên máy này</b><small>Lần lưu gần nhất: ' + t.getHours() + ':' + (m < 10 ? '0' : '') + m + ', ngày ' + dmy(t) + '</small><small>Sao lưu gần nhất: ' + (S.d.bu ? dmy(S.d.bu) : 'chưa có') + '</small></p></div>';
  }
  function bookSum() {
    var i, a = 0, b = 0, h = 0, g = (S.d.goal || {}).g, v, m, y; for (i = 1; i <= TOTAL; i++) { a += ptCount(i); b += partsOf(i).length; v = hbOf(i); if (v && v.go) h++; }
    function t(ic, x, l, k) { return '<div class="nbl nbl--' + k + '">' + SET.ic(ic, 18) + '<b>' + x + '</b><small>' + l + '</small></div>'; }
    m = SET.mins(); y = Object.keys(SET.days()).length;
    return '<div class="tiles">' + t('stamp', doneN() + '/' + TOTAL, 'Con dấu', 's') + t('check', a + '/' + b, 'Chặng đã xong', 'c') + t('flame', SET.streak(), 'Chuỗi ngày học', 'f') + t('shield', h, 'Thói quen đang rèn', 'h') + '</div>' +
      '<div class="goalbox"><small>MỤC TIÊU CỦA BẠN</small><p>' + (g ? esc(g) : 'Bạn sẽ viết mục tiêu đầu tiên ở ga 9.') + '</p></div><div class="goalbox slg slg--l"><small>CÂU SLOGAN CỦA BẠN</small><div id="slg">' + FN.slgH() + '</div></div>' +
      '<p class="nbs">Bạn đã học khoảng <b>' + (m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + m % 60 + ' phút' : '')) + '</b>' + (y > 1 ? ', trong <b>' + y + ' ngày</b>' : '') + '.</p><p class="nbg"><button type="button" id="trg">Xem lại hướng dẫn</button>' + (EH.RM ? '' : '<button type="button" id="prg">In lại vé</button>') + '</p>' +
      (doneN() === TOTAL ? '<a class="btn btn--go" href="#/ve">Xem vé hoàn thành và gửi báo cáo</a>' : '') + tkH() + hbBook() + savedBox();
  }
  /* đầu thẻ Bài làm: thẻ xanh như Bản Career Design của CD01, mỗi chấm là một phần của khóa */
  function bookTop() {
    var n = doneN(), c = stopNow(), L = ['Mở đầu', 'Phần 1', 'Phần 2', 'Phần 3', 'Phần 4', 'Tổng kết'];
    return '<section class="wkc"><div class="wkc__t"><p><small>BÀI LÀM CỦA</small><b>' + esc((S.d.hv || {}).n || S.name) + '</b></p><span><b>' + n + '</b>/' + TOTAL + ' ga</span></div><ol>' + PARTS.map(function (p, i) {
      var k = p.acts.filter(function (x) { return S.done[x]; }).length, f = k === p.acts.length; return '<li class="' + (f ? 'on' : p.acts.indexOf(c) >= 0 ? 'at' : '') + '" aria-label="' + esc(p.t) + ', đã qua ' + k + '/' + p.acts.length + ' ga"><i>' + (f ? A.ic('check', 15) : k + '/' + p.acts.length) + '</i><small>' + L[i] + '</small></li>';
    }).join('') + '</ol><a href="' + (n === TOTAL ? '#/ve' : '#/ga/' + c) + '">' + (n === TOTAL ? 'Xem vé hoàn thành' : 'Đang học: ga ' + esc(TR.stops[c].ga)) + A.ic('next', 16) + '</a></section>';
  }
  function bookWork() {
    var t = '', nt = '', i, x; for (i = 1; i <= TOTAL; i++) {
      if ((S.d.nt || {})[i]) nt += '<a class="lnk lnk--h" href="#/ga/' + i + '/dk"><i>' + A.pic('docpen', 40) + '</i><span class="lnk__t"><b>Ghi chú ở ga ' + esc(TR.stops[i].ga) + '</b><small>' + esc(S.d.nt[i]) + '</small></span></a>';
      x = keepH(i) + savedH(i); if (x) t += '<details class="more bkg"><summary><i>' + i + '</i><span><b>Ga ' + esc(TR.stops[i].ga) + '</b><small>' + esc(ACTS[i].t) + '</small></span></summary>' + x + '</details>';
    }
    function sec(l, s, x, o) { return x ? '<details class="more bkg bks"' + (o ? ' open' : '') + '><summary><span><b>' + l + '</b><small>' + s + '</small></span></summary>' + x + '</details>' : ''; }
    var lp = lopBook(), c = EH.lopN(), a = 0, b = 0; for (i = 1; i <= TOTAL; i++) { if (S.done[i]) a++; if ((S.d.nt || {})[i]) b++; }
    return bookTop() + sec(esc(X.stamps), a + '/' + TOTAL + ' ga', '<div class="sts">' + stampsH() + '</div>', 1) + sec('Trước khi đến lớp', 'Đã chuẩn bị ' + c[0] + '/' + c[1] + ' buổi', lp) + sec('Bài làm theo ga', 'Những gì bạn đã chọn và viết', t) + sec('Ghi chú của bạn', b + ' ghi chú', nt) + sec('Shin lớn cùng bạn', esc(SH.names[SH.stage(a)]), growH());
  }
  function bookRead() { var rd = '', i; for (i = 1; i <= TOTAL; i++) if (S.done[i]) rd += ACTS[i].steps.map(function (z) { return readsH((z.reads || z.rd9 || z.rd10 || []).concat((z.who || []).map ? (z.who || []).map(function (w) { return w.rd; }).filter(Boolean) : [])); }).join(''); return lineH() + (rd ? '<h2>Bài đọc thêm</h2>' + rd : shinSay('Mỗi ga có một bài đọc thêm. Bạn qua ga nào thì bài của ga đó sẽ nằm ở đây.')); }
  function drawBook() {
    D.title = 'Sổ tay · Career Design cho Kỹ sư';
    var T = [['Tổng quan', bookSum], ['Bài làm', bookWork], ['Đọc thêm', bookRead], ['Cài đặt', SET.h]], g = S.d.bk || 0, bk = stk[stk.length - 2] || '#/'; if (!T[g]) g = 0;
    APP.innerHTML = '<section class="scr book"><div class="nbt"><h1>Sổ tay</h1><a class="nbx" href="' + bk + '" aria-label="Đóng sổ tay">' + A.ic('close', 20) + '</a></div><div class="tabs" role="tablist">' + T.map(function (x, k) { return '<button type="button" role="tab" data-bk="' + k + '" aria-selected="' + (k === g) + '">' + x[0] + '</button>'; }).join('') + '</div><div class="bkp" role="tabpanel">' + T[g][1]() + '</div></section>';
    each('[data-bk]', 'click', function (b) { S.d.bk = +b.getAttribute('data-bk'); save(); draw(1); W.scrollTo(0, 0); });
    tkBookW(); FN.slgW(); if (g === 3) SET.w(q('.bkp'), { wipe: wipe, redraw: function () { draw(1); } });
    on(q('#trg'), 'click', function () { S.d.tour = 0; save(); go('#/'); }); on(q('#prg'), 'click', function () { S.d.tkp = -1; save(); go('#/'); });
  }
  /* xóa bài làm, giữ thông tin học viên, âm thanh, cỡ chữ và nhật ký ngày học như CD01 */
  function wipe() {
    var o = S; S = ST.clear(); S.name = o.name; ['hv', 'snd', 'fs', 'dy'].forEach(function (k) { if (o.d[k] != null) S.d[k] = o.d[k]; });
    S.d.rev = 2; S.d.f = {}; S.d.pt = {}; S.d.cut = 11; S.d.pv = 22; MR = null; OPN = null; save(); say('Đã xóa bài làm. Bạn bắt đầu lại từ ga 1 nhé.'); if (stk.length > 1) go('#/'); else draw();
  }
  /* vé hoàn thành, sau khi qua đủ 19 ga */
  function drawVe() {
    D.title = 'Vé hoàn thành · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr ve">' + ah('Hoàn thành hành trình', 'Từ Okinawa đến Hokkaido') + FN.h() + sbar('Về bản đồ') + '</section>'; ready1(1, ''); FN.w(); on(q('#nxt'), 'click', function () { go('#/'); });
    if (!S.d.vs) { S.d.vs = 1; save(); snd('done'); }
  }
  /* Shin lớn dần: các giai đoạn đã qua, đang ở, và còn mấy ga nữa thì lớn tiếp */
  function growH() {
    var n = doneN(), g = SH.stage(n), nx = SH.at[g + 1];
    return '<div class="grw"><ol>' + SH.names.map(function (x, i) { return '<li class="' + (i > g ? 'far' : i === g ? 'at' : '') + '">' + A.shin('still', i) + '<b>' + esc(x.replace('Shin ', '')) + '</b></li>'; }).join('') + '</ol><p>' + (nx ? 'Bạn qua thêm ' + (nx - n) + ' ga nữa thì Shin sẽ lớn thành ' + esc(SH.names[g + 1].replace('Shin ', '')) + '.' : 'Shin đã lớn thành đại bàng rồi.') + '</p></div>';
  }
  function lineH() { var l = TR.line(); return '<h2>Tìm hiểu thêm</h2><a class="lnk" href="#/tg"><span class="lnk__p">' + [1, 9, 15, 21].map(function (i) { return '<i>' + TR.tart(l[i].x.v) + '</i>'; }).join('') + '</span><span class="lnk__t"><b>' + esc(X.line) + '</b><small>' + l.length + ' thành tựu, xem được theo từng ngành</small></span>' + A.ic('next', 20) + '</a>'; }
  function stampsH() { var h = '', i; for (i = 1; i <= TOTAL; i++) h += '<a href="#/ga/' + i + '" aria-label="Ga ' + i + (gaOn(i) ? ', ' + esc(TR.stops[i].at) + (S.done[i] ? ', đã qua' : '') : ', chưa mở') + '">' + (S.done[i] ? stampH(i) : '<span>' + (gaOn(i) ? i : A.ic('lock', 18)) + '</span>') + '<b>' + (gaOn(i) ? esc(TR.stops[i].ga) : 'Ga ' + i) + '</b></a>'; return h; }
  /* ---------- cuộn đến đâu nội dung hiện ra đến đó. RV = màn: [phần tử, nhịp giữa hai phần tử (mili giây)]. Máy tắt chuyển động hoặc trình duyệt cũ thì hiện hết ngay ---------- */
  var RO = null, RV = { home: ['.prt:not(.prt--on) .tkf, .tkh, .ins, .trip > *, .pt, .foot', 25], tg: ['.tml > *:not(ol), .tml li', 20], dk: ['.kp > *:not(.ah)', 40], ve: ['.ve > *:not(.ah)', 40], ga: ['.gp1 > *:not(.achs), .achs:not(.achs--in) .ach', 25], tham: ['.ga > *:not(.ah)', 30], act: ['.scr > *:not(.ah)', 20], so: ['.bkp > *', 20] };
  function reveal(sel, gap) {
    if (RM || !W.IntersectionObserver || U.full) return;
    if (!RO) RO = new W.IntersectionObserver(function (l) {
      l.filter(function (x) { return x.isIntersecting; }).sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; }).forEach(function (x, i) {
        var e = x.target, d = Math.min(i, 6) * (e._gap || 25); RO.unobserve(e); e.style.transitionDelay = d + 'ms'; e.classList.add('rv--in');
        W.setTimeout(function () { e.classList.remove('rv', 'rv--in'); e.style.transitionDelay = ''; }, d + 300);
      });
    }, { rootMargin: '9999px 0px 0px 0px' });
    qa(sel, APP).forEach(function (e) { e._gap = gap; e.classList.add('rv'); RO.observe(e); });
  }
  function lastShin() { var l = qa('.scr:not(.k-card3) > .shin, .scr:not(.k-card3) > div:not(.lat) > .shin', APP); return l[l.length - 1]; }
  /* mỗi loại màn một màu nền; thanh trạng thái của điện thoại lấy đúng màu đó */
  function tone() {
    var k = cur.v === 'act' && step().k, c = k === 'habit' ? 'hbx' : k && partsOf(cur.a)[partAt(cur.a, cur.s)][5] ? 'skl' : '', m = D.querySelector('meta[name="theme-color"]'); D.documentElement.className = D.documentElement.className.replace(/ ?\b(hbx|skl)\b/g, '') + (c ? ' ' + c : '');
    if (m) m.setAttribute('content', c === 'hbx' ? '#F0F9F3' : c === 'skl' ? '#FAF9F5' : '#F4F6FE');
  }
  /* keep: vẽ lại tại chỗ. rt = 1: vừa vào màn này nên mở lại trang đang học dở; 2: đang lùi. Không có cả hai là màn tự vẽ lại từ đầu, luôn bắt đầu ở trang 1 */
  function draw(keep, rt) {
    if (!keep && !rt) { if (cur.a && S.d.pgp && S.d.pgp.s === pgk()) delete S.d.pgp; if (cur.v === 'act' && K[step().k].undo) { GEN++; stk = stk.concat(hs() + '|g' + GEN); keepAt(hs(), 1); } }
    if (!keep) AP.quiet(); if (TI >= 0 && !(keep && cur.v === 'home')) tourEnd();
    APP.className = (cur.v === 'act' && step().wide ? 'wide' : '') + (/^(act|tham|dk|ve)$/.test(cur.v) ? ' pgd' : '') + (keep ? '' : ' in-' + (dir || 'fwd')); dir = ''; if (!keep) { T0 = Date.now(); U.full = 0; } PGD = 0; tone();
    /* tải trước ảnh của ga này, để lật tới là có ngay */
    if (!keep && S.name) { if (cur.a) PH.pre(cur.a); else W.setTimeout(function () { PH.pre(stopNow()); }, 800); }
    A.grow = [SH.stage(doneN()), S.done[1] ? 0 : ptCount(1)]; if (!keep && RO) RO.disconnect();
    var y = W.pageYOffset, o = keep && lastShin(), t = o ? o.textContent : '', n, od = keep ? qa('details[open] > summary', APP).map(function (x) { return x.textContent; }) : []; hush();
    cur.v === 'act' ? drawAct() : cur.v === 'tham' ? drawTham() : cur.v === 'dk' ? drawKeep() : cur.v === 'ga' ? drawGa() : cur.v === 'tg' ? drawLine() : cur.v === 'so' ? drawBook() : cur.v === 've' ? drawVe() : drawHome(); if (!U.full) bar(); if (od.length) qa('details > summary', APP).forEach(function (x) { if (od.indexOf(x.textContent) >= 0) x.parentNode.open = true; }); PGD = 1; if (rt === 1 && !RP) resume(); PG.layout(keep ? 'draw' : 'new'); if (RP) { if (!keep) PG.restore(RP); RP = null; } if (U.op) { PG.open(U.op); U.op = 0; } W.scrollTo(0, keep ? y : 0); if (!keep && RV[cur.v]) reveal(RV[cur.v][0], RV[cur.v][1]);
    /* câu trả lời mới của Shin nằm dưới thanh nút thì cuộn cho thấy */
    n = keep && lastShin(); if (n && n.textContent !== t && (!n.offsetParent || n.getBoundingClientRect().bottom > W.innerHeight - 96)) PG.into(n, { block: 'end', behavior: 'smooth' });
  }
  /* màn, Khởi động hay Đúc kết học dở: lần sau vào lại thì mở đúng trang đang xem. S.d.pgp = { s: 'ga/màn' hoặc 'ga/số/tham', 'ga/số/dk', h, a, lp: đang mở phần Trước khi đến lớp } của màn chia trang gần nhất. Dựng lại lịch sử từng trang để nút lùi vẫn về trang ngay trước đó */
  function pgk() { return cur.v === 'act' ? cur.a + '/' + cur.s : 'ga/' + cur.a + '/' + cur.v; }
  /* phần đã xong thì mở lại từ đầu để xem lại; trang Trước khi đến lớp điền dở thì vẫn mở tiếp dù ga đã đóng dấu */
  function pgOff(p) { return cur.v === 'act' ? ptDone(cur.a, partAt(cur.a, cur.s)) && okNow() : cur.v === 'tham' ? (S.d.ex || {})[cur.a] : cur.v === 'dk' ? S.done[cur.a] && !(p.lp && !LP.ok(cur.a)) : 1; }
  function resume() {
    var p = S.d.pgp, i, n; if (!cur.a || !p || p.s !== pgk() || !p.h.length || U.op || pgOff(p)) return; n = p.h.length;
    keepAt(hs(), 0, { h: [], a: p.h[0] }); for (i = 1; i <= n; i++) { stk = stk.concat(hs() + '|' + i); keepAt(hs(), 1, { h: p.h.slice(0, i), a: i < n ? p.h[i] : p.a }); }
    RP = { h: p.h.slice(), a: p.a };
  }
  function route() {
    var x = lockOf(hs()), p, a; if (x) { say(x[0]); stk = stk.slice(0, -1).concat(x[1]); keepAt(x[1]); } /* gõ tay hoặc mở lại một địa chỉ còn khóa */
    p = (W.location.hash || '#/').slice(2).split('/'); a = +p[0]; U = {}; if (W.speechSynthesis) W.speechSynthesis.cancel();
    MT++; pend = null; if (p[0] === 'so') cur = { v: 'so' }; else if (p[0] === 've' && S.name && doneN() === TOTAL) cur = { v: 've', a: TOTAL };
    else if (p[0] === 'tg' && S.name) cur = { v: 'tg' };
    else if (p[0] === 'ga' && TR.stops[+p[1]] && S.name) cur = { v: p[2] === 'tham' ? 'tham' : p[2] === 'dk' && canKeep(+p[1]) ? 'dk' : p[2] === 'lop' && canKeep(+p[1]) ? 'dk' : 'ga', a: +p[1] };
    else if (ACTS[a] && ACTS[a].steps && S.name) { if (p[1] === 'xong') cur = { v: canKeep(a) ? 'dk' : 'ga', a: a }; else { cur = { v: 'act', a: a, s: Math.max(1, Math.min(ACTS[a].steps.length, +p[1] || 1)) }; S.pos[a] = cur.s; save(); } }
    else cur = { v: 'home' };
    if (cur.v === 'dk' && p[2] === 'lop') { U.lp = 1; U.op = '#lpf'; } else if (cur.v === 'dk' && S.d.pgp && S.d.pgp.lp && S.d.pgp.s === 'ga/' + cur.a + '/dk' && !pgOff(S.d.pgp)) U.lp = 1;
    if (/^(act|tham|dk)$/.test(cur.v)) SET.mark(); draw(0, 1);
  }
  function yoT(b) { var o = b.classList.toggle('op'), i = q('i', b); if (o && !i) { i = D.createElement('i'); i.textContent = b.getAttribute('data-yo'); b.appendChild(i); } if (i) i.hidden = !o; }
  on(D, 'keydown', function (e) { var b = (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.jl--y'); if (b) { e.preventDefault(); yoT(b); } });
  on(D, 'click', function (e) { var y = e.target.closest && e.target.closest('.jl--y'); if (y) yoT(y); });
  on(D, 'click', function (e) { var b = e.target.closest && e.target.closest('a[href^="#/"]'); if (b && !e.defaultPrevented && !e.ctrlKey && !e.metaKey) { e.preventDefault(); var x = lockOf(b.getAttribute('href')); if (x) say(x[0]); else go(b.getAttribute('href')); return; } b = e.target.closest && e.target.closest('[data-say]'); if (b) speak(b.getAttribute('data-say')); b = e.target.closest && e.target.closest('.mean'); if (b) { var m = D.createElement('em'); m.textContent = b.getAttribute('data-m'); b.parentNode.replaceChild(m, b); } });
  on(W, 'popstate', function (e) {
    var h = hs(), x; if (pend) { stk = (e.state && e.state.s || stk).slice(0, -1).concat(pend); h = pend; pend = null; keepAt(h); route(); return; }
    if (e.state && e.state.s) { if (!dir) dir = e.state.s.length < stk.length ? 'back' : 'fwd'; x = stk[stk.length - 1]; stk = e.state.s; if (base(x) === base(stk[stk.length - 1]) && dep(x) === 3 && !q('.ov')) { dir = ''; x = K[cur.v === 'act' && step().k]; if ((e.state.g || 0) === GEN || !x || !x.undo) { PG.restore(e.state.p || { h: [], a: 0 }, 1); return; } if (e.state.g > GEN) { GEN = e.state.g; return; } GEN = e.state.g || 0; if (!x.undo()) { W.history.back(); return; } dir = 'back'; RP = e.state.p; draw(0, 2); return; } RP = e.state.p; } else { stk = stk.concat(h); keepAt(h); } /* địa chỉ gõ tay */
    route();
  });
  /* mở thẳng một màn sâu thì dựng sẵn các cấp phía trên cho nút quay lại */
  (function () { var o = W.history.state, h = hs(), m = /^#\/(?:ga\/)?(\d+)/.exec(h), l; if (o && o.s) { stk = o.s; RP = o.p; return; } l = ['#/']; if (m && dep(h) === 3) l.push('#/ga/' + m[1]); if (h !== '#/') l.push(h); l.forEach(function (x, i) { stk = l.slice(0, i + 1); keepAt(x, i); }); })();
  route();
})(window, document);
