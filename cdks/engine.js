/* =========================================================
   CDKS · BỘ MÁY (engine.js) — ES5, không thư viện.
   Mỗi màn có một kiểu (k). K[k] = { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa }.
   Thêm kiểu mới: thêm một mục vào K, không đụng các kiểu khác.
   Địa chỉ: #/ bản đồ · #/ga/3 trang ga 3 · #/ga/3/tham thăm ga 3 · #/ga/3/dk đúc kết ga 3 · #/3/2 màn 2 của ga 3 · #/tg kỹ thuật · #/so Sổ.
   Nút quay lại của máy luôn về một cấp: trong bài → trang ga → bản đồ (xem go()).
   Thanh đáy (bar) nằm ngoài #app, gộp điều hướng và tiến độ như Career Design 01.
   ========================================================= */
(function (W, D) {
  'use strict';
  var A = W.CDKS_ART, ST = W.CDKS_STORE, ACTS = W.CDKS_ACTS, PARTS = W.CDKS_PARTS, TR = W.CDKS_TRIP, GA = W.CDKS_GA, AP = W.CDKS_APP, TOTAL = 19;
  var S = ST.load(), APP = D.getElementById('app'), BAR = D.getElementById('bar'), cur = { v: 'home' }, U = {}; /* U = trạng thái tạm của màn, mất khi rời màn */
  if (S.d.rev !== 2) { S.d = { rev: 2, f: {} }; S.done = {}; S.pos = {}; } /* bài từ 0.2.0 khác bản cũ, nên bắt đầu lại, chỉ giữ tên */
  if (!S.d.f) S.d.f = {}; /* cờ "đã làm" của từng màn: f['3.2'] */

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tx(s) { return esc(s).replace(/\[Tên\]/g, esc(S.name || 'bạn')).replace(/\{day17\}/g, function () { return esc(day17()); }); }
  function save() { if (!ST.save(S, TOTAL)) say('Máy không cho lưu bài. Bạn thử tắt chế độ ẩn danh nhé.'); }
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function on(el, ev, fn, o) { if (el) el.addEventListener(ev, fn, o); }
  function each(s, ev, fn) { qa(s, APP).forEach(function (el) { on(el, ev, function (e) { fn(el, e); }); }); }
  var sayT; function say(t) { var el = D.getElementById('say'); el.textContent = t; el.className = 'on'; clearTimeout(sayT); sayT = setTimeout(function () { el.className = ''; }, 3200); }
  function hush() { clearTimeout(sayT); D.getElementById('say').className = ''; }
  function fk() { return cur.a + '.' + cur.s; }
  function flag(v) { if (v === undefined) return S.d.f[fk()]; S.d.f[fk()] = v; save(); }
  function find(l, v) { for (var i = 0; i < l.length; i++) if (l[i].v === v) return l[i]; return null; }
  function stepOf(a, key) { return ACTS[a].steps.filter(function (s) { return s.key === key; })[0]; }
  function day17() { var s = stepOf(5, 'day'), d = S.d.day || {}, r = ''; s.slots.forEach(function (x, i) { if (x.h === 17 && d[i] != null) r = x.o[d[i]].t; }); return r || 'chưa chọn'; }

  /* ---------- khối dùng chung ---------- */
  function shinSay(t, mood) { return t ? '<div class="shin">' + A.shin(mood || 'hi') + '<p>' + tx(t) + '</p></div>' : ''; }
  function word(w) { return w ? '<div class="word"><small>Từ hôm nay</small><button type="button" class="spk" data-say="' + esc(w.ja) + '" aria-label="Nghe từ ' + esc(w.vi) + '">' + A.ic('sound') + '</button><b lang="ja">' + esc(w.ja) + '</b><span lang="ja">' + esc(w.yomi) + '</span><em>' + esc(w.vi) + '</em>' + (w.note ? '<p>' + esc(w.note) + '</p>' : '') + '</div>' : ''; }
  function listH(s) { return (s.lt ? '<p class="lt">' + tx(s.lt) + '</p>' : '') + (s.list ? '<ul class="ls">' + s.list.map(function (x) { return '<li>' + tx(x) + '</li>'; }).join('') + '</ul>' : ''); }
  function head(s) { return '<h1>' + tx(s.h) + '</h1>' + (s.p ? '<p class="p">' + tx(s.p) + '</p>' : ''); }
  function btn(id, t, c) { return '<button type="button" class="btn ' + (c || '') + '" id="' + id + '">' + t + '</button>'; }
  /* cuộn cho thấy phần vừa hiện ra nếu nó nằm khuất */
  function show(sel) { var l = qa(sel, APP), e = l[l.length - 1], r; if (!e) return; r = e.getBoundingClientRect(); if (r.bottom > W.innerHeight - 96) e.scrollIntoView({ block: r.height > W.innerHeight - 170 ? 'start' : 'end', behavior: 'smooth' }); }
  function voiceH(v) { return v ? '<figure class="voice"><figcaption>' + esc(v.cap || 'Góc nhìn công ty') + '</figcaption><p lang="ja">「' + esc(v.ja) + '」</p><p>“' + esc(v.vi) + '”</p><small>' + esc(v.who) + '. ' + esc(v.d) + '. <a target="_blank" rel="noopener" href="' + v.u + '">Bài gốc</a></small></figure>' : ''; }
  function readsH(l) { return (l || []).map(function (r) { return '<details class="read"><summary><i>' + A.ic('book', 20) + '</i><span><small>Đọc thêm, ' + r.m + ' phút</small><b>' + esc(r.t) + '</b></span></summary><div>' + r.p.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + (r.q ? '<p class="read__q">' + esc(r.q) + '</p>' : '') + (r.s ? '<p class="cap">Nguồn: ' + (r.s[1] ? '<a target="_blank" rel="noopener" href="' + r.s[1] + '">' + esc(r.s[0]) + '</a>' : esc(r.s[0])) + '</p>' : '') + '</div></details>'; }).join(''); }
  function extra(s) { var k = K[s.k]; return !k.rev || k.rev(s) ? voiceH(s.voice) + readsH(s.reads) : ''; }
  function speak(t, rt) {
    var sy = W.speechSynthesis; if (!sy || !W.SpeechSynthesisUtterance) { say('Máy này chưa đọc được tiếng Nhật.'); return; }
    var u = new W.SpeechSynthesisUtterance(t), v = (sy.getVoices() || []).filter(function (x) { return /^ja/i.test(x.lang); })[0];
    u.lang = 'ja-JP'; u.rate = rt || .85; if (v) u.voice = v; sy.cancel(); sy.speak(u);
  }
  /* kéo một phần tử; done(x, y) trả về true nếu thả đúng chỗ. Không kéo mà chỉ bấm thì gọi tap(). */
  function drag(el, o) {
    var hd = o.h || el; /* o.h = tay nắm: chỉ kéo được từ đó, chỗ khác vẫn cuộn trang */
    on(hd, 'pointerdown', function (e) {
      if (e.button) return; var x0 = e.clientX, y0 = e.clientY, mv = 0;
      try { hd.setPointerCapture(e.pointerId); } catch (er) {}
      function m(v) { var dx = v.clientX - x0, dy = v.clientY - y0; if (!mv && Math.abs(dx) + Math.abs(dy) < 7) return; mv = 1; el.classList.add('drag'); el.style.transform = 'translate(' + dx + 'px,' + (o.lockY ? 0 : dy) + 'px)'; if (o.move) o.move(v.clientX, v.clientY, dx, dy); }
      function u(v) {
        hd.removeEventListener('pointermove', m); hd.removeEventListener('pointerup', u); hd.removeEventListener('pointercancel', c);
        el.classList.remove('drag'); if (!mv) return; el._mv = 1; setTimeout(function () { el._mv = 0; }, 60);
        if (!o.done(v.clientX, v.clientY, v.clientX - x0, v.clientY - y0)) el.style.transform = '';
      }
      function c() { hd.removeEventListener('pointermove', m); hd.removeEventListener('pointerup', u); hd.removeEventListener('pointercancel', c); el.classList.remove('drag'); el.style.transform = ''; }
      hd.addEventListener('pointermove', m); hd.addEventListener('pointerup', u); hd.addEventListener('pointercancel', c);
    });
    if (o.tap) on(el, 'click', function () { if (!el._mv) o.tap(); });
  }
  function inside(el, x, y) { var r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }

  /* ================= các kiểu màn ================= */
  var K = {};

  K.read = { h: function (s) { return head(s) + tilesH(s.tiles) + listH(s) + word(s.word) + shinSay(s.note); } };

  /* ---------- kiểu màn cho phần khó hơn (0.2.0) ---------- */
  function tilesH(l) { return l ? '<div class="tiles">' + l.map(function (x) { return '<div>' + A.pic(x[0]) + '<b>' + esc(x[1]) + '</b></div>'; }).join('') + '</div>' : ''; }
  function meters(names, m) { return '<div class="mts">' + names.map(function (n, i) { return '<div><span>' + esc(n) + '</span><i class="mt" role="img" aria-label="' + m[i] + ' trên 5">' + [1, 2, 3, 4, 5].map(function (k) { return '<u' + (k <= m[i] ? ' class="on"' : '') + '></u>'; }).join('') + '</i></div>'; }).join('') + '</div>'; }
  function whyBox(s, o, w) { return '<div class="qbox" id="qb"><small>' + esc(s.ql || 'Bạn tự hỏi thêm') + '</small><p>' + esc(o.q) + '</p></div><label class="fl">' + esc(s.ph) + '<textarea rows="3" maxlength="300">' + esc(w) + '</textarea></label>'; }
  function fields(v) { return '<div class="flds">' + W.CDKS_FIELDS.map(function (x) { return '<button type="button" class="fld" data-f="' + x.v + '" aria-pressed="' + (x.v === v) + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>'; }
  function jpH(x, hide) { return '<div class="jp"><button type="button" class="spk" data-say="' + esc(x.ja) + '" aria-label="Nghe câu này">' + A.ic('sound') + '</button><div><b lang="ja">' + esc(x.ja) + '</b><span lang="ja">' + esc(x.yomi) + '</span>' + (hide ? '<button type="button" class="mean" data-m="' + esc(x.vi) + '">Xem nghĩa</button>' : '<em>' + esc(x.vi) + '</em>') + '</div></div>'; }

  function gl(o) { return '<span class="gl"><i class="g">Được</i>' + esc(o.g) + '</span><span class="gl"><i class="l">Mất</i>' + esc(o.l) + '</span>'; }
  function exp() { return (S.d.pf || {}).e; }

  /* câu có đáp án: chọn xong thì hiện lý do của mọi câu */
  /* từng cặp hồ sơ: chọn hồ sơ được duyệt, rồi chọn điểm quyết định */
  /* đọc lời mời làm việc, bấm vào dòng cần hỏi lại */
  K.profile = {
    h: function (s) { var d = S.d[s.key] || {}, o = find(s.opts, d.e); return head(s) + '<div class="pick">' + s.opts.map(function (x) { return '<button type="button" class="pk" data-v="' + x.v + '" aria-pressed="' + (d.e === x.v) + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>' + (o ? shinSay(o.rep) : '') + '<p class="lt">' + esc(s.fl) + '</p>' + fields(d.f); },
    w: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); each('.pk', 'click', function (b) { d.e = b.getAttribute('data-v'); save(); draw(1); }); each('.fld', 'click', function (b) { d.f = b.getAttribute('data-f'); S.d.field = d.f; save(); draw(1); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return d.e && d.f; }
  };

  /* chọn theo mức quan trọng: kéo thanh, thứ hạng đổi ngay; chọn khác thứ hạng cũng được nhưng phải nói lý do */
  K.weigh = {
    fit: function (s, wt) { var sum = 0; s.w.forEach(function (x) { sum += wt[x[0]]; }); return s.opts.map(function (o) { var t = 0; s.w.forEach(function (x) { t += wt[x[0]] * o.m[x[0]]; }); return sum ? Math.round(t / sum * 20) : 0; }); },
    wt: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); if (!d.wt) { d.wt = {}; s.w.forEach(function (x) { d.wt[x[0]] = 1; }); } return d.wt; },
    h: function (s) {
      var d = S.d[s.key] || {}, wt = this.wt(s), f = this.fit(s, wt), k = U.k || d.v || s.opts[0].v, o = find(s.opts, k), c = find(s.opts, d.v), top = f.indexOf(Math.max.apply(0, f));
      return head(s) + '<div class="wts">' + s.w.map(function (x) { return '<label>' + A.pic(x[2]) + '<span><b>' + esc(x[1]) + '</b><i data-l="' + x[0] + '">' + s.lv[wt[x[0]]] + '</i><input type="range" min="0" max="3" step="1" value="' + wt[x[0]] + '" data-w="' + x[0] + '"></span></label>'; }).join('') + '</div>' +
        '<div class="ranks">' + s.opts.map(function (x, i) { return '<button type="button" class="rk" data-k="' + x.v + '" aria-pressed="' + (x.v === k) + '"><b>' + esc(x.t) + '</b><span class="rk__b"><u style="width:' + f[i] + '%"></u></span><i>' + f[i] + '%</i></button>'; }).join('') + '</div>' +
        '<div class="co">' + A.scene(o.bg, o.sc) + '<div class="co__b"><h2>' + esc(o.t) + '</h2><ul class="chips">' + o.f.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><span class="gl"><i class="l">Mất</i>' + esc(o.l) + '</span>' + (d.v === k ? '<p class="picked">' + A.ic('check', 20) + 'Bạn đã chọn công ty này</p>' : btn('pk', 'Chọn ' + esc(o.t), 'btn--soft')) + '</div></div>' +
        (c ? shinSay(c === s.opts[top] ? 'Lựa chọn này khớp với những gì bạn vừa kéo.' : 'Theo 4 thanh bạn kéo thì ' + s.opts[top].t + ' hợp hơn. Bạn chọn khác, vậy còn điều gì quan trọng mà 4 thanh chưa có?', 'curious') + whyBox(s, c, d.w) : '') + '<p class="cap">' + esc(s.src) + '</p>';
    },
    w: function (s) {
      var me = this, d = S.d[s.key];
      each('[data-w]', 'input', function (r) { var wt = me.wt(s), k = r.getAttribute('data-w'), f; wt[k] = +r.value; q('[data-l="' + k + '"]').textContent = s.lv[wt[k]]; f = me.fit(s, wt); qa('.rk').forEach(function (b, i) { q('u', b).style.width = f[i] + '%'; q('i', b).textContent = f[i] + '%'; }); save(); });
      each('[data-w]', 'change', function () { if (d.v) draw(1); });
      each('.rk', 'click', function (b) { U.k = b.getAttribute('data-k'); draw(1); });
      on(q('#pk'), 'click', function () { d.v = U.k || d.v || s.opts[0].v; save(); draw(1); show('#qb'); });
      on(q('textarea', APP), 'input', function () { d.w = this.value; save(); nav(); });
    }, ok: function (s) { var d = S.d[s.key] || {}; return d.v && (d.w || '').trim(); }
  };

  /* 4 cách, mỗi cách một hình; bấm để xem chỉ số, được và mất; chọn rồi viết lý do */
  K.trade = {
    h: function (s) {
      var d = S.d[s.key] || {}, k = U.k || d.v, o = find(s.opts, k), c = find(s.opts, d.v);
      return head({ h: s.h, p: (s.pBy && s.pBy[exp()]) || s.p }) + '<div class="pick">' + s.opts.map(function (x) { return '<button type="button" class="pk' + (d.v === x.v ? ' sel' : '') + '" data-v="' + x.v + '" aria-pressed="' + (k === x.v) + '">' + A.pic(x.pic) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>' +
        (o ? '<div class="det" id="det"><b class="det__t">' + esc(o.t) + '</b>' + meters(s.ms, o.m) + gl(o) + (d.v === k ? '<p class="picked">' + A.ic('check', 20) + 'Bạn đã chọn cách này</p>' : btn('pk', 'Chọn cách này', 'btn--soft')) + '</div>' : '') + (c ? whyBox(s, c, d.w) : '');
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
  K.quiz = {
    h: function (s) { return head(s) + '<p class="lt">' + esc(s.q) + '</p>' + optsH(s); }, w: optsW,
    rev: function (s) { return S.d[s.key] != null; }, ok: function (s) { return S.d[s.key] != null; }
  };

  /* tự lọc số liệu trên hình xưởng, so các lần lọc với nhau, rồi mới kết luận */
  K.lab = {
    cut: function (s, ca, lo) { var p = 0, e = 0; ['d', 'n'].forEach(function (c) { ['A', 'B'].forEach(function (l) { if ((ca === 'all' || ca === c) && (lo === 'all' || lo === l)) { p += s.data[c + l][0]; e += s.data[c + l][1]; } }); }); return { p: p, e: e, r: e / p * 100 }; },
    nm: function (ca, lo) { return (ca === 'all' ? 'Cả hai ca' : ca === 'd' ? 'Ca ngày' : 'Ca đêm') + ', ' + (lo === 'all' ? 'cả hai lô' : 'lô ' + lo); },
    h: function (s) {
      var me = this, d = S.d.labV || (S.d.labV = ['all|all']), ca = U.ca || 'all', lo = U.lo || 'all', x = this.cut(s, ca, lo), n = Math.round(x.r * 4), t = '', i, bad = {}, z = 37, pc = function (r) { return r.toFixed(1).replace('.', ',') + '%'; }, chip = function (g, v, l, cur) { return '<button type="button" class="cp" data-g="' + g + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + l + '</button>'; };
      for (i = 0; i < n; i++) { z = (z * 73 + 41) % 400; while (bad[z]) z = (z + 1) % 400; bad[z] = 1; }
      for (i = 0; i < 400; i++) t += '<rect x="' + (i % 40) * 8 + '" y="' + Math.floor(i / 40) * 8 + '" width="6" height="6" rx="1" fill="' + (bad[i] ? '#C2402C' : '#C3CEE6') + '"/>';
      return head(s) + '<div class="lab">' + A.press(ca, lo) + '<div class="lab__c"><div>' + chip('ca', 'all', 'Cả hai ca', ca) + chip('ca', 'd', 'Ngày', ca) + chip('ca', 'n', 'Đêm', ca) + '</div><div>' + chip('lo', 'all', 'Cả hai lô', lo) + chip('lo', 'A', 'Lô A', lo) + chip('lo', 'B', 'Lô B', lo) + '</div></div>' +
        '<div class="lab__r"><b>' + pc(x.r) + ' lỗi</b><span>' + x.e + ' trên ' + x.p + ' sản phẩm</span></div><svg class="lab__d" viewBox="0 0 318 78" role="img" aria-label="Khoảng ' + n + ' trên 400 sản phẩm bị lỗi">' + t + '</svg></div>' +
        '<p class="lt">Những lần bạn đã xem</p><div class="cmp">' + d.map(function (k) { var a = k.split('|'), y = me.cut(s, a[0], a[1]); return '<div' + (k === ca + '|' + lo ? ' class="cur"' : '') + '><span>' + me.nm(a[0], a[1]) + '</span><i><u style="width:' + y.r / 4 * 100 + '%"></u></i><b>' + pc(y.r) + '</b></div>'; }).join('') + '</div>' +
        (d.length < s.views && S.d[s.key] == null ? '<p class="cap">Xem thêm ' + (s.views - d.length) + ' cách lọc nữa để mở câu hỏi.</p>' : '<p class="lt" id="lq">' + esc(s.q) + '</p>' + optsH(s));
    },
    w: function (s) {
      function set(g, v) { U[g] = v; var k = (U.ca || 'all') + '|' + (U.lo || 'all'), l = S.d.labV; if (l.indexOf(k) < 0) { l.push(k); save(); } draw(1); }
      each('.cp', 'click', function (b) { set(b.getAttribute('data-g'), b.getAttribute('data-v')); });
      each('.tg', 'click', function (g) { var k = g.getAttribute('data-tg'), l = k === 'ca' ? ['all', 'd', 'n'] : ['all', 'A', 'B']; set(k, l[(l.indexOf(U[k] || 'all') + 1) % 3]); });
      if (S.d[s.key] == null) optsW(s);
    }, rev: function (s) { return S.d[s.key] != null; }, ok: function (s) { return S.d[s.key] != null; }
  };

  /* ghép tin nhắn từ 3 mảnh, gửi, người nhận hỏi lại đến khi đủ ý */
  K.msg = {
    h: function (s) {
      var d = S.d[s.key] || { c: [], log: [] }, me = '';
      d.log.slice(-3).forEach(function (x) { me += '<div class="bb bb--me">' + x.c.map(function (i, k) { return esc(s.parts[k].o[i][0]); }).join(' ') + '</div>' + (x.r ? '<div class="bb">' + esc(x.r) + '</div>' : ''); });
      return head(s) + '<div class="chat"><div class="chat__h">' + A.pic('talk', 26) + '<b>' + esc(s.who) + '</b></div><div class="chat__b">' + (me || '<p class="cap c">Trưởng phòng đang chờ tin của bạn.</p>') + (d.ok ? '<div class="bb">' + jpH(s.done) + '</div>' : '') + '</div>' +
        (d.ok ? '' : '<div class="chat__w">' + s.parts.map(function (p, k) { return '<fieldset><legend>' + (k + 1) + '. ' + esc(p.t) + '</legend>' + p.o.map(function (x, i) { return '<button type="button" class="pc" data-k="' + k + '" data-i="' + i + '" aria-pressed="' + (d.c[k] === i) + '">' + esc(x[0]) + '</button>'; }).join('') + '</fieldset>'; }).join('') + btn('sd', 'Gửi') + '</div>') + '</div>' + (d.ok ? shinSay(s.after, 'proud') + word(s.word) + btn('re', 'Viết lại', 'btn--link') : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = { c: [], log: [] });
      each('.pc', 'click', function (b) { var k = b.getAttribute('data-k'); d.c[k] = +b.getAttribute('data-i'); save(); qa('.pc[data-k="' + k + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
      on(q('#sd'), 'click', function () {
        var i, r = ''; for (i = 0; i < s.parts.length; i++) if (d.c[i] == null) { say('Bạn chọn đủ 3 mảnh nhé.'); return; }
        for (i = 0; i < s.parts.length && !r; i++) r = s.parts[i].o[d.c[i]][1];
        d.log.push({ c: d.c.slice(), r: r }); if (!r) d.ok = 1; save(); draw(1); var c = q('.chat'); c.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      on(q('#re'), 'click', function () { S.d[s.key] = null; save(); draw(); });
    }, rev: function (s) { return (S.d[s.key] || {}).ok; }, ok: function (s) { return (S.d[s.key] || {}).ok; }
  };

  /* hai hồ sơ giấy: đóng dấu cho phép lên một hồ sơ, rồi tô dòng quyết định */
  K.pairs = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = s.items.length, i = U.i, x, c, all = this.ok(s), k, st;
      if (i == null) { i = 0; while (i < n - 1 && d[i] && d[i].r) i++; U.i = i; } x = s.items[i]; c = d[i] || {}; k = U.k || (c.p ? (x.ok === 'a' ? 'b' : 'a') : 'a');
      var dos = function (z) {
        var col = z === 'a' ? 2 : 3;
        return '<article class="dos" data-z="' + z + '"><header><span lang="ja">在留資格審査</span><b>Hồ sơ ' + z.toUpperCase() + '</b></header><div class="dos__t"><div class="dos__p">' + A.pic(z === 'a' ? x.pa : x.pb) + '</div><p><small>Tên</small><i></i><small>Xin visa</small><b>Kỹ sư (技人国)</b></p></div><div class="dos__r">' + x.rows.map(function (r) { return '<button type="button" class="rw' + (c.r === r[0] || (c.r && x.r.indexOf(r[0]) >= 0) ? ' mark' : '') + '" data-r="' + r[0] + '"' + (c.p && !c.r ? '' : ' disabled') + '><small>' + esc(r[1]) + '</small><b>' + esc(r[col]) + '</b></button>'; }).join('') + '</div>' +
          (c.p ? '<span class="stp stp--' + (x.ok === z ? 'ok' : 'no') + '" lang="ja">' + (x.ok === z ? '許可' : '不許可') + '</span>' : '<button type="button" class="dos__s" data-p="' + z + '">Đóng dấu vào hồ sơ ' + z.toUpperCase() + '</button>') + '</article>';
      };
      return head(s) + '<div class="dots">' + s.items.map(function (z, m) { return '<button type="button" data-i="' + m + '" class="' + (m === i ? 'cur ' : '') + (d[m] && d[m].r ? 'has' : '') + '" aria-label="Cặp ' + (m + 1) + '">' + (m + 1) + '</button>'; }).join('') + '</div>' +
        (c.p ? '' : '<div class="kit"><span class="hanko" lang="ja" id="hk">許可</span><p>Kéo con dấu lên hồ sơ được duyệt, hoặc bấm nút trên hồ sơ.</p></div>') +
        (c.p && !c.r ? '<div class="qbox" id="qd"><small>' + (c.p === x.ok ? 'Đúng hồ sơ' : 'Cục quyết định ngược lại') + '</small><p>Hồ sơ ' + (x.ok === 'a' ? 'B' : 'A') + ' bị từ chối. Bạn bấm vào dòng quyết định.</p></div>' : '') + (U.n ? '<div class="qbox qbox--n"><p>' + esc(U.n) + '</p></div>' : '') +
        '<div class="desk" data-on="' + k + '"><div class="desk__t">' + ['a', 'b'].map(function (z) { return '<button type="button" data-k="' + z + '" aria-pressed="' + (k === z) + '">Hồ sơ ' + z.toUpperCase() + '</button>'; }).join('') + '</div><div class="desk__b">' + dos('a') + dos('b') + '</div></div>' +
        (c.r ? '<div class="qbox" id="qw"><small>' + (c.p === x.ok && !c.x ? 'Bạn đúng cả hai phần' : 'Điểm quyết định') + '</small><p>' + esc(x.why) + '</p></div>' + (all ? '' : btn('nx', 'Cặp tiếp theo')) : '') +
        '<p class="cap">' + (x.made ? 'Ví dụ do khóa đặt ra, dựa trên quy định.' : 'Nội dung theo ví dụ Cục Xuất nhập cảnh Nhật công bố, viết gọn vào mẫu giấy do khóa vẽ.') + '</p>' +
        (all ? shinSay('Bạn đúng ngay từ đầu ' + s.items.filter(function (z, m) { return d[m].p === z.ok && !d[m].x; }).length + ' trên ' + n + ' cặp. Bấm số ở trên để xem lại.', 'proud') : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = {}), x = s.items[U.i], c = d[U.i];
      function put(z) { d[U.i] = { p: z }; U.n = ''; U.k = x.ok === 'a' ? 'b' : 'a'; save(); draw(1); var e = q('#qd'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      each('.dots button', 'click', function (b) { U.i = +b.getAttribute('data-i'); U.k = U.n = ''; draw(1); });
      each('.desk__t button', 'click', function (b) { U.k = b.getAttribute('data-k'); draw(1); });
      each('.dos__s', 'click', function (b) { put(b.getAttribute('data-p')); });
      if (q('#hk')) drag(q('#hk'), { move: function (a, b) { qa('.dos').forEach(function (e) { e.classList.toggle('over', !!e.offsetWidth && inside(e, a, b)); }); }, done: function (a, b) { var h = qa('.dos').filter(function (e) { e.classList.remove('over'); return e.offsetWidth && inside(e, a, b); })[0]; if (h) { put(h.getAttribute('data-z')); return 1; } }, tap: function () { say('Kéo con dấu lên hồ sơ, hoặc bấm nút trên hồ sơ.'); } });
      each('.rw', 'click', function (b) {
        var k = b.getAttribute('data-r'); if (!c || c.r) return;
        if (x.r.indexOf(k) >= 0) { c.r = k; U.n = ''; save(); draw(1); show('#nx,#qw'); } else { c.x = 1; U.n = x.near[k] || 'Dòng này không tạo ra khác biệt giữa hai hồ sơ. Bạn so lại các dòng khác.'; save(); draw(1); var e = q('.qbox--n'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      });
      on(q('#nx'), 'click', function () { for (var k = 0; k < s.items.length; k++) if (!d[k] || !d[k].r) { U.i = k; break; } U.k = U.n = ''; draw(); });
    }, ok: function (s) { var d = S.d[s.key] || {}; return s.items.every(function (x, i) { return d[i] && d[i].r; }); }
  };

  /* chỉnh thời gian và điều kiện đào tạo, đèn đổi màu theo quy định */
  K.sim = {
    st: function (s) { return S.d[s.key] || (S.d[s.key] = JSON.parse(JSON.stringify(s.start))); },
    ev: function (s, d) { return !d.jp ? ['no', s.r.jp] : d.t / 12 / d.n > .5 ? ['no', s.r.big] : d.t > 12 && !d.pl ? ['wa', s.r.pl] : ['ok', s.r.ok]; },
    ms: function (t) { var y = Math.floor(t / 12), m = t % 12; return !t ? 'Không có' : (y ? y + ' năm ' : '') + (m ? m + ' tháng' : ''); },
    body: function (s) { var d = this.st(s), e = this.ev(s, d), w = Math.min(100, d.t / 12 / d.n * 100); return '<div class="tl"><div class="tl__p">' + A.pic('wrench', 40) + A.pic('cad', 40) + '</div><div class="tl__b"><u style="width:' + w + '%"></u></div><div class="tl__x"><span>' + this.ms(d.t) + '</span><span>' + d.n + ' năm</span></div></div><div class="lamp lamp--' + e[0] + '"><i></i><b>' + ({ no: 'Khó được duyệt', wa: 'Còn thiếu giấy tờ', ok: 'Có cơ sở để được duyệt' })[e[0]] + '</b><span>' + esc(e[1]) + '</span></div>'; },
    h: function (s) { var d = this.st(s); return head(s) + '<div id="sb">' + this.body(s) + '</div><div class="ctl"><label><b>' + esc(s.l.t) + '</b><input type="range" min="0" max="36" step="3" value="' + d.t + '" data-k="t"></label><label><b>' + esc(s.l.n) + '</b><input type="range" min="1" max="10" step="1" value="' + d.n + '" data-k="n"></label>' + ['jp', 'pl'].map(function (k) { return '<label class="ck1"><input type="checkbox" data-k="' + k + '"' + (d[k] ? ' checked' : '') + '><span>' + esc(s.l[k]) + '</span></label>'; }).join('') + '</div><div id="sa">' + (flag() ? shinSay(s.after, 'proud') : '') + '</div>'; },
    w: function (s) { var me = this; each('.ctl input', 'input', function (b) { var d = me.st(s), k = b.getAttribute('data-k'); d[k] = b.type === 'checkbox' ? +b.checked : +b.value; q('#sb').innerHTML = me.body(s); if (me.ev(s, d)[0] === 'ok' && !flag()) { flag(1); q('#sa').innerHTML = shinSay(s.after, 'proud'); } save(); nav(); }); },
    ok: function () { return flag(); }
  };

  /* ghép câu tiếng Nhật từ các mảnh */
  K.build = {
    h: function (s) {
      var d = S.d[s.key] || [], i = 0; while (i < s.qs.length && d.indexOf(i) >= 0) i++; U.q = i; U.p = U.p || [];
      return head(s) + s.qs.map(function (x, k) {
        if (k < i) return '<div class="qa">' + jpH(x) + '</div>'; if (k > i) return '';
        var od = x.w.map(function (w, n) { return n; }).sort(function (a, b) { return (a * 7 + 3) % 5 - (b * 7 + 3) % 5; }), tile = function (n, c) { return '<button type="button" class="wd' + c + '" data-n="' + n + '" lang="ja"><small>' + (esc(x.w[n][1]) || '&nbsp;') + '</small>' + esc(x.w[n][0]) + '</button>'; };
        return '<div class="bld"><div class="bld__v">' + A.pic(x.pic, 56) + '<p>' + esc(x.vi) + '</p></div><div class="bld__s" id="bs">' + (U.p.map(function (n) { return tile(n, ' in'); }).join('') || '<span>Câu của bạn</span>') + '</div><div class="bld__t">' + od.filter(function (n) { return U.p.indexOf(n) < 0; }).map(function (n) { return tile(n, ''); }).join('') + '</div></div>';
      }).join('') + (i >= s.qs.length ? shinSay('Cả 3 câu đã nằm trong Sổ của bạn. Bạn sẽ dùng ngay ở màn sau.', 'proud') : '<p class="cap">Câu ' + (i + 1) + ' trên ' + s.qs.length + '</p>');
    },
    w: function (s) {
      each('.wd', 'click', function (b) {
        var n = +b.getAttribute('data-n'), k = U.p.indexOf(n), x = s.qs[U.q], d;
        if (k >= 0) U.p.splice(k, 1); else U.p.push(n);
        if (U.p.length === x.w.length) { if (U.p.every(function (v, i) { return v === i; })) { d = (S.d[s.key] || []).slice(); d.push(U.q); S.d[s.key] = d; U.p = []; save(); speak(x.ja); draw(1); return; } draw(1); q('#bs').classList.add('bad'); say('Chưa đúng thứ tự. Bấm mảnh để lấy ra.'); return; }
        draw(1);
      });
    }, ok: function (s) { return (S.d[s.key] || []).length >= s.qs.length; }
  };

  /* phỏng vấn thử như một cuộc gọi video: câu trả lời đổi theo câu bạn nói, có giới hạn lượt */
  K.talk = {
    h: function (s) {
      var d = S.d[s.key], t = U.t, me = this;
      if (!t) { if (d && d.done) return head(s) + this.res(s, d) + btn('go', 'Phỏng vấn lại', 'btn--soft'); return head(s) + '<div class="call">' + A.boss('hi') + '</div>' + this.goals(s, {}) + btn('go', 'Vào phỏng vấn'); }
      var x = s.n[t.at], over = t.end || t.n >= s.max, o = x.o || s.hub.filter(function (y) { return y.end || !t.i[y.g]; });
      return '<div class="call">' + A.boss(x.face || 'hi') + '<span class="call__n">' + esc(s.who) + '</span><span class="call__m" role="img" aria-label="Không khí ' + t.m + ' trên 5">' + [1, 2, 3, 4, 5].map(function (k) { return '<i' + (k <= t.m ? ' class="on"' : '') + '></i>'; }).join('') + '<small>Không khí</small></span><span class="call__u">' + esc((S.name || 'B').trim().charAt(0).toUpperCase()) + '</span>' + jpH(x, 1) + '</div>' + this.goals(s, t.i) +
        (over ? '<p class="cap c">' + (t.end ? 'Bạn đã kết thúc cuộc phỏng vấn.' : 'Bạn đã dùng hết ' + s.max + ' lượt.') + '</p>' + btn('fi', 'Xem kết quả') : '<p class="lt">Bạn nói gì? <small>Còn ' + (s.max - t.n) + ' lượt</small></p><div class="opts opts--1">' + o.map(function (y, k) { return '<button type="button" class="opt say1" data-o="' + k + '"><b lang="ja">' + esc(y.ja) + '</b><small lang="ja">' + esc(y.yomi) + '</small><span>' + esc(y.vi) + '</span></button>'; }).join('') + '</div>');
    },
    goals: function (s, i) { return '<div class="goals">' + s.goals.map(function (g) { var v = i[g[0]]; return '<div class="' + (v ? (v[1] > 1 ? 'yes' : 'may') : '') + '">' + A.pic(g[2]) + '<b>' + esc(g[1]) + '</b><small>' + (v ? esc(v[0]) : 'Chưa biết') + '</small></div>'; }).join('') + '</div>'; },
    res: function (s, d) { var full = s.goals.every(function (g) { return d.i[g[0]]; }), soft = s.goals.some(function (g) { return d.i[g[0]] && d.i[g[0]][1] === 1; }); return '<div class="call">' + A.boss(d.m > 3 ? 'smile' : 'hi') + '</div>' + this.goals(s, d.i) + shinSay((full ? s.res.full : s.res.part) + (soft ? ' ' + s.res.soft : ''), full ? 'proud' : 'curious'); },
    w: function (s) {
      var t = U.t;
      on(q('#go'), 'click', function () { U.t = { at: 'start', n: 0, m: s.mood, i: {} }; draw(); speak(s.n.start.ja); });
      each('.say1', 'click', function (b) {
        var x = s.n[t.at], o = (x.o || s.hub.filter(function (y) { return y.end || !t.i[y.g]; }))[+b.getAttribute('data-o')], y;
        t.n++; t.m = Math.max(1, Math.min(5, t.m + (o.m || 0))); if (o.end) { t.end = 1; draw(1); show('#fi'); return; }
        t.at = o.to; y = s.n[o.to]; if (y.i) t.i[y.i[0]] = [y.i[1], y.i[2]]; draw(); speak(y.ja);
      });
      on(q('#fi'), 'click', function () { S.d[s.key] = { done: 1, i: t.i, m: t.m }; U.t = null; save(); draw(); });
    }, ok: function (s) { return !U.t && (S.d[s.key] || {}).done; }
  };

  K.path = {
    h: function (s) { var u = U.o || (U.o = s.who.map(function () { return 0; })); return head(s) + s.who.map(function (w, i) { return '<div class="pth"><b>' + esc(w.t) + '</b><small>' + esc(w.sub) + '</small><div class="pth__l">' + w.n.map(function (x, k) { return '<button type="button" data-w="' + i + '" data-n="' + k + '" aria-pressed="' + (u[i] === k) + '" aria-label="' + esc(x[1]) + '">' + A.pic(x[0]) + '</button>'; }).join('') + '</div><p><b>' + esc(w.n[u[i]][1]) + '.</b> ' + esc(w.n[u[i]][2]) + '</p></div>'; }).join('') + shinSay(s.after); },
    w: function () { each('.pth__l button', 'click', function (b) { U.o[+b.getAttribute('data-w')] = +b.getAttribute('data-n'); draw(1); }); }
  };

  /* tờ giấy mời làm việc: tô dòng cần hỏi, rồi bấm từng dòng để xem nhận xét */
  K.offer = {
    h: function (s) {
      var l = S.d[s.key] || [], o = flag(), hot = s.rows.filter(function (r) { return r.hot; }).length, hit = s.rows.filter(function (r, i) { return r.hot && l.indexOf(i) >= 0; }).length;
      if (o && U.o == null) { U.o = 0; s.rows.some(function (r, i) { if (r.hot && l.indexOf(i) < 0) { U.o = i; return 1; } }); }
      return head(s) + (o ? '<p class="sent">Bạn tìm được ' + hit + ' trên ' + hot + ' dòng nên hỏi lại. Bấm từng dòng để xem vì sao.</p>' : '') + '<div class="offer"><header><span lang="ja">労働条件通知書</span><b>' + esc(s.head) + '</b><small>' + esc(s.job) + '</small></header>' + s.rows.map(function (r, i) { var p = l.indexOf(i) >= 0; return '<button type="button" class="ofr' + (o ? (r.hot ? ' hot' : ' norm') : '') + '" data-i="' + i + '" aria-pressed="' + p + '"><small>' + esc(r.l) + '</small><b><mark>' + esc(r.v) + '</mark></b>' + (o ? '<i class="ofr__m">' + (r.hot ? '?' : A.ic('check', 16)) + '</i>' : '') + (o && U.o === i ? '<span>' + esc(r.w) + '</span>' : '') + '</button>'; }).join('') + '<footer><span>Ký tên</span><i></i></footer></div><p class="cap">' + esc(s.made) + '</p>' + (o ? shinSay(s.after) + btn('re', 'Làm lại', 'btn--link') : btn('go', 'Xem nhận xét', 'btn--soft'));
    },
    w: function (s) {
      each('.ofr', 'click', function (b) { var i = +b.getAttribute('data-i'), l, k; if (flag()) { U.o = i; draw(1); return; } l = (S.d[s.key] || []).slice(); k = l.indexOf(i); if (k >= 0) l.splice(k, 1); else l.push(i); S.d[s.key] = l; save(); b.setAttribute('aria-pressed', k < 0); });
      on(q('#go'), 'click', function () { if ((S.d[s.key] || []).length < 3) { say(s.need); return; } flag(1); draw(); }); on(q('#re'), 'click', function () { S.d[s.key] = []; U.o = null; flag(0); draw(); });
    }, ok: function () { return flag(); }
  };

  K.guard = {
    h: function (s) { var v = S.d[s.key]; return head(s) + '<div class="pick">' + s.opts.map(function (x) { return '<button type="button" class="pk" data-v="' + x[0] + '" aria-pressed="' + (v === x[0]) + '">' + A.pic(x[2]) + '<b>' + esc(x[1]) + '</b></button>'; }).join('') + '</div>' + shinSay(s.note); },
    w: function (s) { each('.pk', 'click', function (b) { S.d[s.key] = b.getAttribute('data-v'); save(); draw(1); }); }, ok: function (s) { return S.d[s.key]; }
  };

  K.field = {
    h: function (s) { var v = S.d[s.key], f = find(W.CDKS_FIELDS, v), y = U.y || (flag() ? 6 : 1); return head(s) + fields(v) + (f ? '<div class="yr" id="yr"><div class="yr__h">' + A.pic(f.pic, 64) + '<b id="yn">Năm ' + y + '</b></div><input type="range" id="rg" min="1" max="6" value="' + y + '" aria-label="Năm làm việc"><div class="yr__x"><span>Năm 1</span><span>Năm 6</span></div><p id="yt"></p><p id="ym"></p></div>' : '') + '<p class="cap">' + esc(s.src) + '</p>'; },
    w: function (s) {
      var f = find(W.CDKS_FIELDS, S.d[s.key]); each('.fld', 'click', function (b) { S.d[s.key] = b.getAttribute('data-f'); U.y = 1; flag(0); draw(1); show('#yr'); });
      function sh() { var y = +q('#rg').value, b = y > 3; U.y = y; q('#yn').textContent = 'Năm ' + y; q('#yt').textContent = b ? f.b : f.a; q('#ym').textContent = 'Lương khoảng ' + (b ? (f.lb || s.lb) : (f.la || s.la) + (y > 1 ? ' lúc mới vào' : '')); if (y === 6 && !flag()) flag(1); nav(); }
      if (f) { on(q('#rg'), 'input', sh); sh(); }
    }, ok: function (s) { return S.d[s.key] && flag(); }
  };

  K.stamp = {
    h: function (s) {
      var l = S.d[s.key] || [], last = find(s.opts, U.last || l[l.length - 1]);
      return head(s) + '<div class="paper"><small>Lý do của ' + tx('[Tên]') + '</small><div class="seals">' + [0, 1].map(function (i) { var o = find(s.opts, l[i]); return '<span class="seal' + (o ? ' in' : '') + '">' + (o ? esc(o.t) : i + 1) + '</span>'; }).join('') + '</div></div>' +
        '<div class="opts">' + s.opts.map(function (o) { return '<button type="button" class="opt opt--i" aria-pressed="' + (l.indexOf(o.v) >= 0) + '" data-v="' + o.v + '">' + (o.pic ? A.pic(o.pic, 38) : '') + '<span>' + esc(o.t) + '</span></button>'; }).join('') + '</div>' +
        (l.indexOf('khac') >= 0 ? '<label class="fl">Lý do của bạn<input id="own" maxlength="80" value="' + esc(S.d.whyOwn) + '" placeholder="Viết ngắn gọn"></label>' : '') + (last && l.length ? shinSay(last.rep) : '');
    },
    w: function (s) {
      each('.opt', 'click', function (b) { var v = b.getAttribute('data-v'), l = (S.d[s.key] || []).slice(), i = l.indexOf(v); if (i >= 0) l.splice(i, 1); else { if (l.length >= s.max) l.shift(); l.push(v); U.last = v; } if (i >= 0) U.last = null; S.d[s.key] = l; save(); draw(1); });
      on(q('#own'), 'input', function () { S.d.whyOwn = this.value; save(); nav(); });
    }, ok: function (s) { var l = S.d[s.key] || []; return l.length === s.max && (l.indexOf('khac') < 0 || (S.d.whyOwn || '').trim()); }
  };

  K.level = {
    h: function (s) { var v = S.d[s.key]; return head(s) + '<div class="lvl">' + (s.art ? '<div id="la">' + A[s.art](v || 0) + '</div>' : '') + '<b id="lt">' + (v == null ? 'Bạn chưa chọn' : esc(s.lv[v])) + '</b><input type="range" id="rg" min="0" max="4" step="1" value="' + (v == null ? 0 : v) + '" aria-label="' + esc(s.h) + '"><div class="lvl__x">' + s.lv.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (v === i) + '" aria-label="' + esc(t) + '">' + (i + 1) + '</button>'; }).join('') + '</div></div><div id="rep">' + (v == null ? '' : shinSay(s.rep[v])) + '</div>'; },
    w: function (s) { function set(v) { S.d[s.key] = v; save(); q('#lt').textContent = s.lv[v]; if (s.art) q('#la').innerHTML = A[s.art](v); q('#rg').value = v; q('#rep').innerHTML = shinSay(s.rep[v]); qa('.lvl__x button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === v); }); nav(); }
      on(q('#rg'), 'input', function () { set(+this.value); }); each('.lvl__x button', 'click', function (b) { set(+b.getAttribute('data-i')); }); },
    ok: function (s) { return S.d[s.key] != null; }
  };

  K.seal = {
    h: function (s) { return flag() ? '<h1>Đã cất lời nhắn</h1><div class="envbox">' + A.env('sealed') + '</div>' + shinSay(s.after, 'proud') + btn('re', 'Viết lại', 'btn--link') : head(s) + '<textarea id="ta" rows="4" maxlength="240" placeholder="' + esc(s.ph) + '" aria-label="' + esc(s.h) + '">' + esc(S.d[s.key]) + '</textarea>' + btn('go', s.btn, 'btn--soft'); },
    w: function (s) { on(q('#ta'), 'input', function () { S.d[s.key] = this.value; save(); }); on(q('#go'), 'click', function () { if (!(S.d[s.key] || '').trim()) { say('Bạn viết một câu trước nhé.'); return; } flag(1); draw(); }); on(q('#re'), 'click', function () { flag(0); draw(); }); },
    ok: function () { return flag(); }
  };

  K.sign = {
    h: function (s) { return head(s) + '<div class="signbox"><canvas id="cv" width="640" height="260" aria-label="Ô ký tên"></canvas><span>Ký vào đây</span></div><div class="row">' + btn('nm', 'Dùng tên của mình', 'btn--soft btn--s') + btn('cl', 'Ký lại', 'btn--link') + '</div>' + word(s.word); },
    w: function (s) {
      var c = q('#cv'), g = c.getContext('2d'), dn = 0, img; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#1A3A85'; g.fillStyle = '#1A3A85';
      if (S.d[s.key]) { img = new Image(); img.onload = function () { g.drawImage(img, 0, 0); }; img.src = S.d[s.key]; c.parentNode.className += ' has'; }
      function pt(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; }
      function keep() { S.d[s.key] = c.toDataURL('image/png'); save(); nav(); }
      on(c, 'pointerdown', function (e) { dn = 1; try { c.setPointerCapture(e.pointerId); } catch (er) {} var p = pt(e); g.beginPath(); g.moveTo(p[0], p[1]); c.parentNode.classList.add('has'); });
      on(c, 'pointermove', function (e) { if (!dn) return; var p = pt(e); g.lineTo(p[0], p[1]); g.stroke(); dn = 2; });
          on(q('#cl'), 'click', function () { g.clearRect(0, 0, 640, 260); S.d[s.key] = ''; save(); c.parentNode.classList.remove('has'); nav(); });
      on(q('#nm'), 'click', function () { g.clearRect(0, 0, 640, 260); var z = 90; do { g.font = 'italic 600 ' + z + 'px "Be Vietnam Pro",sans-serif'; z -= 6; } while (g.measureText(S.name || 'Tên').width > 580 && z > 24); g.textAlign = 'center'; g.fillText(S.name || 'Tên', 320, 160); c.parentNode.classList.add('has'); keep(); });
    }, ok: function (s) { return S.d[s.key]; }
  };

  K.age = {
    h: function (s) {
      var v = S.d[s.key] == null ? 30 : S.d[s.key], o = flag(), df = Math.abs(v - s.ans);
      return head(s) + A.game() + '<div class="lvl"><b class="big" id="lt">' + v + ' tuổi</b><input type="range" id="rg" min="' + s.min + '" max="' + s.max + '" value="' + v + '" aria-label="Tuổi bạn đoán"' + (o ? ' disabled' : '') + '></div>' + (o ? shinSay(s.after + ' ' + (df ? 'Bạn đoán lệch ' + df + ' tuổi.' : 'Bạn đoán đúng!'), 'wow') : btn('go', 'Xem đáp án', 'btn--soft'));
    },
    w: function (s) { on(q('#rg'), 'input', function () { S.d[s.key] = +this.value; q('#lt').textContent = this.value + ' tuổi'; save(); }); on(q('#go'), 'click', function () { if (S.d[s.key] == null) S.d[s.key] = 30; flag(1); draw(1); }); },
    ok: function () { return flag(); }
  };

  K.video = {
    h: function (s) {
      var src = 'https://www.youtube-nocookie.com/embed/' + s.yt + '?rel=0&playsinline=1&hl=vi' + (s.start ? '&start=' + s.start : '') + (s.end ? '&end=' + s.end : '') + (s.subs ? '&cc_load_policy=1&cc_lang_pref=vi' : '');
      if (s.ext) return head(s) + tilesH(s.tiles) + '<a class="vidx" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + s.yt + '&t=' + s.start + 's"><i>' + A.ic('play', 34) + '</i><b>Xem trên YouTube</b><span>' + esc(s.ext) + '</span></a>' + (s.from ? '<p class="cap">' + esc(s.from) + '</p>' : '') + (s.subs ? '<p class="tip">' + esc(W.CDKS_SUBS.vi) + '</p>' : '') + '<p class="lt">Nếu chưa xem được, bạn đọc ý chính ở đây:</p><ul class="ls">' + s.gist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      return head(s) + tilesH(s.tiles) + '<div class="vid"><iframe src="' + src + '" title="' + esc(s.title) + '" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
        (s.from ? '<p class="cap">' + esc(s.from) + '</p>' : '') + (s.subs ? '<p class="tip">' + esc(W.CDKS_SUBS.vi) + '</p>' : '') +
        '<details class="more"><summary>Ý chính của clip</summary><ul class="ls">' + s.gist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' +
        '<p class="cap">Clip không chạy? <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + s.yt + (s.start ? '&t=' + s.start + 's' : '') + '">Mở trên YouTube</a></p>' + shinSay(s.note);
    }
  };

  K.two = {
    h: function (s) { var d = S.d[s.key] || {}; return head(s) + s.f.map(function (f) { return '<label class="fl' + (f.pic ? ' fl--i' : '') + '">' + (f.pic ? A.pic(f.pic, 44) : '') + '<span>' + esc(f.l) + '</span><textarea rows="2" maxlength="160" data-k="' + f.k + '" placeholder="' + esc(f.ph) + '">' + esc(d[f.k]) + '</textarea></label>'; }).join(''); },
    w: function (s) { each('textarea', 'input', function (t) { var d = S.d[s.key] || {}; d[t.getAttribute('data-k')] = t.value; S.d[s.key] = d; save(); nav(); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return s.f.every(function (f) { return (d[f.k] || '').trim(); }); }
  };

  K.pair = { h: function (s) { var c = function (x, k) { return '<div class="pr"><div class="pr__i">' + A.job(k) + '</div><b>' + esc(x.t) + '</b><p>' + esc(x.d) + '</p></div>'; }; return head(s) + '<div class="pair">' + c(s.a, 'cnc') + c(s.b, 'clean') + '</div>' + shinSay(s.after, 'curious'); } };

  K.card3 = {
    h: function (s) { var l = S.d[s.key] || []; return head(s) + '<div class="opts">' + s.opts.map(function (t, i) { return '<button type="button" class="opt opt--i" data-i="' + i + '" aria-pressed="' + (l.indexOf(i) >= 0) + '">' + (s.pics ? A.pic(s.pics[i], 38) : '') + '<span>' + esc(t) + '</span></button>'; }).join('') + '</div>' + (l.length === s.max ? '<img class="cardimg" id="ci" alt="' + esc(s.head + ': ' + l.map(function (i) { return s.opts[i]; }).join(', ')) + '"><a class="btn btn--soft" id="dl" download="truoc-khi-ky.png">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>' + shinSay(s.after, 'proud') : ''); },
    w: function (s) { each('.opt', 'click', function (b) { var l = (S.d[s.key] || []).slice(), i = +b.getAttribute('data-i'), k = l.indexOf(i); if (k >= 0) l.splice(k, 1); else { if (l.length >= s.max) { say('Bạn đã chọn 3 điều. Bỏ một điều nếu muốn đổi.'); return; } l.push(i); } S.d[s.key] = l; save(); draw(1); }); if (q('#ci')) { var u = cardPNG(s); q('#ci').src = u; q('#dl').href = u; } },
    ok: function (s) { return (S.d[s.key] || []).length === s.max; }
  };
  function wrap(g, t, x, y, w, lh) { var l = ''; t.split(' ').forEach(function (k) { if (g.measureText(l + k).width > w && l) { g.fillText(l.trim(), x, y); y += lh; l = ''; } l += k + ' '; }); g.fillText(l.trim(), x, y); return y + lh; }
  function cardPNG(s) {
    var c = D.createElement('canvas'), g, y, F = '"Be Vietnam Pro",sans-serif'; c.width = 900; c.height = 900; g = c.getContext('2d');
    g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 900); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 820); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 22);
    g.fillStyle = '#2149A6'; g.font = '800 50px ' + F; y = wrap(g, s.head, 90, 160, 720, 62) + 50;
    S.d[s.key].forEach(function (i, n) { g.fillStyle = '#2C5BC4'; g.beginPath(); g.arc(118, y - 14, 30, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 32px ' + F; g.textAlign = 'center'; g.fillText(n + 1, 118, y - 3); g.textAlign = 'left'; g.fillStyle = '#18203F'; g.font = '600 40px ' + F; y = wrap(g, s.opts[i], 172, y, 640, 52) + 46; });
    g.fillStyle = '#4A5275'; g.font = '600 28px ' + F; g.fillText((S.name || '') + ' · Career Design cho Kỹ sư', 90, 815); return c.toDataURL('image/png');
  }

  function guardSay(s, b) { var g = S.d.guard, n = g && s.bars.filter(function (x) { return x[0] === g; })[0]; return n ? 'Bạn muốn giữ ' + n[1] + ': đầu ngày ' + s.start[g] + ', cuối ngày ' + b[g] + ' trên 10. ' : ''; }

  K.day = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = 0, b = this.sum(s, d), all = this.ok(s), i, x, last;
      while (n < s.slots.length && d[n] != null) n++; last = U.last; i = last != null ? last : n;
      x = s.slots[Math.min(i, s.slots.length - 1)]; var low = s.bars.slice().sort(function (m, w) { return b[m[0]] - b[w[0]]; })[0], end = all ? shinSay(guardSay(s, b) + 'Chỉ số thấp nhất của bạn là ' + low[1] + '. ' + s.after, 'proud') + btn('rs', 'Làm lại ngày này', 'btn--link') : ''; var at = last != null || U.at === n || all, h = at ? x.h : (n ? s.slots[n - 1].h : s.from);
      return '<div class="bars">' + s.bars.map(function (k) { var df = last != null ? (x.o[d[last]].e[k[0]] || 0) : 0; return '<div><span>' + (k[2] ? A.pic(k[2], 20) : '') + '<em>' + k[1] + '</em>' + (df ? ' <i>' + (df > 0 ? '+' : '') + df + '</i>' : '') + '</span><div class="bar bar--' + k[0] + '"><u style="width:' + b[k[0]] * 10 + '%"></u></div></div>'; }).join('') + '</div>' +
        '<h1>' + h + ' giờ' + (at ? '' : ', chuẩn bị đến ' + x.h + ' giờ') + '</h1>' + (at && x.bg ? '<div class="scn">' + A.scene(x.bg, x.sc) + '<div class="scn__c">' + A.clock(h, h) + '</div></div>' : '<div class="ckbox">' + A.clock(h, at ? h : x.h) + '</div>') +
        (!at ? '<p class="p c">' + esc(s.drag) + ' ' + x.h + ' giờ, hoặc bấm nút.</p>' + btn('mv', 'Đến ' + x.h + ' giờ', 'btn--soft') :
          '<p class="sent">' + esc(x.t) + '</p>' + (last != null ? '<p class="cap">Bạn chọn: ' + esc(x.o[d[last]].t) + '</p>' + shinSay(x.o[d[last]].r) + (all ? end : btn('nx', 'Đi tiếp trong ngày')) :
            all ? end : '<div class="opts opts--1">' + x.o.map(function (o, k) { return '<button type="button" class="opt" data-i="' + k + '">' + esc(o.t) + '</button>'; }).join('') + '</div>'));
    },
    sum: function (s, d) { var b = {}; for (var z in s.start) b[z] = s.start[z]; s.slots.forEach(function (x, i) { if (d[i] != null) for (var k in x.o[d[i]].e) b[k] = Math.max(0, Math.min(10, b[k] + x.o[d[i]].e[k])); }); return b; },
    w: function (s) {
      var d = S.d[s.key] || {}, n = 0; while (n < s.slots.length && d[n] != null) n++;
      function go() { U.at = n; draw(1); }
      on(q('#mv'), 'click', go);
      each('.opt', 'click', function (b) { d[n] = +b.getAttribute('data-i'); S.d[s.key] = d; U.last = n; save(); draw(1); });
      on(q('#nx'), 'click', function () { U.last = null; U.at = null; draw(); });
      on(q('#rs'), 'click', function () { S.d[s.key] = {}; U = {}; save(); draw(); });
      if (q('#mv')) { var ck = q('#ck'), hd = q('#ckh'), T = (s.slots[n].h % 12) * 30, dn = 0;
        ck.style.touchAction = 'none'; ck.style.cursor = 'grab';
        on(ck, 'pointerdown', function (e) { dn = 1; try { ck.setPointerCapture(e.pointerId); } catch (er) {} });
        on(ck, 'pointermove', function (e) { if (!dn) return; var r = ck.getBoundingClientRect(), a = (Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI + 360) % 360, df = Math.abs(a - T); hd.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' 110 110)'); if (Math.min(df, 360 - df) < 9) { dn = 0; go(); } });
        on(ck, 'pointerup', function () { dn = 0; }); }
    }, ok: function (s) { var d = S.d[s.key] || {}; return s.slots.every(function (x, i) { return d[i] != null; }); }
  };

  /* kiểu màn của các phần sau nằm ở tệp riêng, dùng chung hàm của bộ máy */
  [W.CDKS_MORE, W.CDKS_MORE3, W.CDKS_MORE4, W.CDKS_MORE5].forEach(function (F) {
    var m = F && F({ speak: speak, voice: function () { return !!(W.speechSynthesis && W.SpeechSynthesisUtterance); }, A: A, S: function () { return S; }, U: function () { return U; }, RM: !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches), esc: esc, q: function (s, r) { return q(s, r || APP); }, qa: function (s, r) { return qa(s, r || APP); }, on: on, each: each, find: find, head: head, btn: btn, shinSay: shinSay, jpH: jpH, save: save, draw: function (k) { draw(k); }, nav: function () { nav(); }, show: show, say: say, drag: drag, inside: inside, stepOf: stepOf }), k;
    for (k in m) K[k] = m[k];
  });

  /* ================= khung màn hình ================= */
  function steps() { return ACTS[cur.a].steps; }
  function step() { return steps()[cur.s - 1]; }
  function okNow() { var s = step(), k = K[s.k]; return !k.ok || !!k.ok(s); }
  function nav() { var b = q('#nxt'), t = q('#sst'), o; if (!b) return; o = okNow(); b.classList.toggle('wait', !o); t.classList.toggle('miss', !o); t.textContent = o ? 'Sẵn sàng!' : step().need || 'Bạn làm xong màn này nhé.'; }
  function no2(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- chặng của ga ---------- */
  function partsOf(n) { return GA.parts[n] || []; }
  function partAt(n, s) { var l = partsOf(n), i; for (i = 0; i < l.length; i++) if (s <= l[i][3]) return i; return 0; }
  function ptDone(n, i) { return !!(S.done[n] || (S.d.pt[n] || {})[i]); }
  function ptCount(n) { return partsOf(n).filter(function (x, i) { return ptDone(n, i); }).length; }
  function ptHref(n, i) { var p = partsOf(n)[i], s = S.pos[n] || 1; return '#/' + n + '/' + (!ptDone(n, i) && s >= p[2] && s <= p[3] ? s : p[2]); }
  function canKeep(n) { return !!GA.keep[n] && (S.done[n] || ptCount(n) === partsOf(n).length); }
  /* bài từ bản trước chưa có chặng: chặng nào đã đi qua thì tính là xong */
  if (!S.d.pt) { S.d.pt = {}; Object.keys(S.pos).forEach(function (n) { S.d.pt[n] = {}; partsOf(n).forEach(function (p, i) { if (S.pos[n] > p[3]) S.d.pt[n][i] = 1; }); }); }

  /* ---------- đi giữa các màn: mỗi mục lịch sử giữ đường đi (s), nên Back của máy luôn về đúng cấp ---------- */
  var stk = [], pend = null, dir = '';
  function hs() { return W.location.hash || '#/'; }
  function dep(h) { return h === '#/' ? 0 : h === '#/tg' ? 1 : h === '#/so' ? 9 : /^#\/ga\/\d+$/.test(h) ? 2 : 3; }
  function keepAt(h, push) { try { W.history[push ? 'pushState' : 'replaceState']({ s: stk }, '', h); } catch (e) {} }
  function go(h) {
    var i = stk.lastIndexOf(h), n = stk.length, j = 0;
    if (i === n - 1) { W.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    dir = dep(h) < dep(stk[n - 1]) || (i >= 0) ? 'back' : 'fwd';
    if (i >= 0) { W.history.go(i - n + 1); return; }
    while (j < n && dep(stk[j]) < dep(h)) j++;
    if (j === n) { stk = stk.concat(h); keepAt(h, 1); route(); return; }
    if (j === n - 1) { stk = stk.slice(0, j).concat(h); keepAt(h); route(); return; }
    pend = h; W.history.go(j - n + 1);
  }

  /* ---------- thanh đáy: ở bản đồ và ga là các ô, trong bài là nút về ga và tiến độ ---------- */
  function me() { return '<span class="nv__me">' + esc((S.name || 'B').trim().charAt(0).toUpperCase()) + '</span>'; }
  function bar() {
    var v = cur.v, h = '', i, p, a, b, g, t;
    if (!S.name || U.full) { BAR.innerHTML = ''; return; }
    if (v === 'act' || v === 'tham' || v === 'dk') {
      if (v === 'act') { p = partsOf(cur.a)[partAt(cur.a, cur.s)]; a = cur.s - p[2] + 1; b = p[3] - p[2] + 1; for (i = 1; i <= b; i++) h += '<em class="' + (i < a ? 'dn' : i === a ? 'cu' : '') + '"></em>'; h += '<small>' + a + '/' + b + '</small>'; }
      else h = '<small>' + (v === 'tham' ? 'Khởi động' : 'Đúc kết') + '</small>';
      BAR.innerHTML = '<nav class="nv nv--act" aria-label="Điều hướng"><div class="nv__in"><a class="nv__bk" href="#/ga/' + cur.a + '" aria-label="Về ga ' + esc(TR.stops[cur.a].ga) + '">' + A.ic('back', 18) + '<span>Ga ' + esc(TR.stops[cur.a].ga) + '</span></a><div class="nv__pg" aria-label="Tiến độ ' + (a ? a + ' trên ' + b : '') + '">' + h + '</div><a class="nv__ic" href="#/so" aria-label="Sổ của bạn">' + me() + '</a></div></nav>'; return;
    }
    g = v === 'ga' ? cur.a : stopNow(); t = function (h, i, x, o) { return '<a class="nv__b' + (o ? ' on' : '') + '" href="' + h + '"' + (o ? ' aria-current="page"' : '') + '><i>' + i + '</i><small>' + esc(x) + '</small></a>'; };
    BAR.innerHTML = '<nav class="nv" aria-label="Điều hướng"><div class="nv__in">' + t('#/', A.ic('map', 24), 'Bản đồ', v === 'home') + t('#/ga/' + g, A.ic('train', 24), 'Ga ' + TR.stops[g].ga, v === 'ga') + t('#/tg', A.ic('gear', 24), 'Kỹ thuật', v === 'tg') + t('#/so', me(), 'Sổ', v === 'so') + '</div></nav>';
  }
  /* cuộn xuống thì thanh ẩn, cuộn lên thì hiện lại */
  (function () { var y0 = 0; on(W, 'scroll', function () { var n = BAR.firstChild, y = W.pageYOffset; if (!n) return; if (Date.now() - T0 < 600) n.classList.remove('hide'); else if (y > y0 + 6 && y > 80 && y + W.innerHeight < D.documentElement.scrollHeight - 60) n.classList.add('hide'); else if (y < y0 - 6 || y < 80 || y + W.innerHeight >= D.documentElement.scrollHeight - 60) n.classList.remove('hide'); y0 = y; }, { passive: true }); })();
  var T0 = 0;
  function snd(k) { if (S.d.snd !== 0) AP.sound(k); }

  function sbar(t, b, prev) { return '<div class="sbar"><p class="sbar__st" id="sst" role="status">' + esc(t) + '</p><button type="button" class="btn" id="nxt">' + esc(b) + '</button></div>' + (prev ? btn('prv', 'Xem lại màn trước', 'btn--link') : ''); }
  function ah(l, t) { return '<header class="ah"><small>' + esc(l) + '</small><b>' + esc(t) + '</b></header>'; }
  function drawAct() {
    var n = cur.a, s = step(), i = partAt(n, cur.s), p = partsOf(n)[i], last = cur.s === p[3];
    D.title = p[0] + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr k-' + s.k + '">' + ah('Ga ' + no2(n) + ' · Chặng ' + (i + 1), p[0]) + K[s.k].h(s) + extra(s) + sbar('', last ? 'Xong chặng ' + (i + 1) : 'Tiếp tục', cur.s > p[2]) + '</section>';
    on(q('#prv'), 'click', function () { dir = 'back'; go('#/' + n + '/' + (cur.s - 1)); });
    on(q('#nxt'), 'click', function () {
      if (!okNow()) { say(s.need || 'Bạn làm xong màn này nhé.'); return; }
      if (!last) { go('#/' + n + '/' + (cur.s + 1)); return; }
      var was = ptDone(n, i); (S.d.pt[n] = S.d.pt[n] || {})[i] = Date.now(); save();
      if (!was && canKeep(n)) { go('#/ga/' + n + '/dk'); return; }
      go('#/ga/' + n); if (!was) snd('stamp');
    });
    if (K[s.k].w) K[s.k].w(s); nav();
  }
  /* bản lưu của một mục → chữ để hiện ở màn kết thúc và Sổ của bạn */
  function val(a, key) {
    var s = stepOf(a, key), v = S.d[key]; if (v == null || v === '') return '';
    if (K[s.k].val) return K[s.k].val(s, v);
    if (key === 'why') return v.map(function (x) { return x === 'khac' ? (S.d.whyOwn || 'Lý do khác') : find(s.opts, x).t; }).join('; ');
    if (key === 'clear0') return 'Mức ' + (v + 1) + ' trên 5: ' + s.lv[v];
    if (key === 'pf') return [(find(s.opts, v.e) || {}).t, (find(W.CDKS_FIELDS, v.f) || {}).t].filter(Boolean).join('\n');
    if (s.k === 'trade' || s.k === 'weigh') return v.v ? find(s.opts, v.v).t + (v.w ? '\nVì: ' + v.w : '') : '';
    if (s.k === 'talk') return v.done ? s.goals.map(function (g) { return g[1] + ' ' + (v.i[g[0]] ? v.i[g[0]][0] : 'Chưa biết'); }).join('\n') : '';
    if (s.k === 'msg') return v.ok ? v.c.map(function (i, k) { return s.parts[k].o[i][0]; }).join(' ') : '';
    if (s.k === 'offer') return v.map(function (i) { return s.rows[i].l + ': ' + s.rows[i].v; }).join('\n');
    if (s.k === 'two') return s.f.map(function (f) { return v[f.k] ? f.l + ': ' + v[f.k] : ''; }).filter(Boolean).join('\n');
    if (key === 'asked') return s.qs.map(function (x) { return x.ja + '\n' + x.vi; }).join('\n');
    if (key === 'card') return v.map(function (i) { return s.opts[i]; }).join('\n');
    if (key === 'day') return s.slots.map(function (x, i) { return v[i] == null ? '' : x.h + ' giờ: ' + x.o[v[i]].t; }).filter(Boolean).join('\n');
    if (key === 'field') return (find(W.CDKS_FIELDS, v) || {}).t || '';
    return String(v);
  }
  function savedH(a) { return (ACTS[a].saved || []).map(function (x) { var v = val(a, x[0]); return v ? '<div class="sv"><small>' + esc(x[1]) + '</small><p>' + esc(v).replace(/\n/g, '<br>') + '</p></div>' : ''; }).join(''); }
  /* ---------- hành trình: bản đồ, trang ga, đi tàu, đóng dấu (hình và lời ở trip.js) ---------- */
  var PK = 'k', LF = '', RM = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches), MR = null, MV = null, MT = 0, X = TR.txt; /* MR = vùng đang xem (-1 là cả nước), MV = khung nhìn hiện tại, MT = đợt chuyển động đang chạy, PK = hình trên bản đồ (k kỹ thuật, p địa điểm), LF = ngành đang lọc ở dòng thời gian */
  function artOf(n) { return PK === 'k' ? TR.tart(TR.stops[n].tech[0].v) : TR.art(n); }
  function myField() { return (S.d.pf || {}).f; }
  function fchips(l) { var m = myField(); return l.map(function (f) { return '<li class="' + (f === m ? 'me' : '') + '">' + esc(find(W.CDKS_FIELDS, f).t) + '</li>'; }).join(''); }
  function ready(n) { return !!(ACTS[n] && ACTS[n].steps); }
  function stopNow() { for (var i = 1; i <= TOTAL; i++) if (!S.done[i]) return i; return TOTAL; }
  function partOf(n) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].acts.indexOf(n) >= 0) return i; return 0; }
  function doneN() { return Object.keys(S.done).length; }
  function stampH(n) { return TR.stamp(n, (S.d.st || {})[n] || S.done[n]); }
  function pct(v, p) { return 'left:' + ((p[0] - v[0]) / v[2] * 100).toFixed(2) + '%;top:' + ((p[1] - v[1]) / v[3] * 100).toFixed(2) + '%'; }
  function mapH(c) {
    var i, h = '<div class="nb" id="nb"><div class="nb__m"></div>';
    for (i = 1; i <= TOTAL; i++) h += '<a class="pn pn--' + TR.stops[i].lb + (S.done[i] ? ' dn' : '') + (i === c ? ' cur' : '') + '" data-n="' + i + '" href="#/ga/' + i + '" aria-label="Ga ' + i + ', ' + esc(TR.stops[i].at) + '"><i>' + artOf(i) + '</i><u>' + (S.done[i] ? A.ic('check', 13) : i) + '</u><b>' + esc(TR.stops[i].ga) + '</b></a>';
    return h + TR.parts.map(function (t, k) { return '<button type="button" class="rg" data-rg="' + k + '">' + esc(t) + '</button>'; }).join('') + '<span class="trn" id="trn">' + TR.train + '</span></div>';
  }
  function place(v) {
    MV = v; q('.nb__s').setAttribute('viewBox', v.join(' ')); qa('.pn', APP).forEach(function (e) { e.style.cssText = pct(v, TR.xy(+e.getAttribute('data-n'))); });
    qa('.rg', APP).forEach(function (e, k) { e.style.cssText = pct(v, TR.rg[k]); }); var t = q('#trn'); if (t) { t.style.cssText = pct(v, TR.xy(stopNow())); t.classList.toggle('dw', TR.stops[stopNow()].lb === 't'); }
  }
  function sides(v) { qa('.pn--r', APP).forEach(function (e) { e.classList.toggle('flip', (1 - (TR.xy(+e.getAttribute('data-n'))[0] - v[0]) / v[2]) * q('#nb').clientWidth < 116); }); } /* tên ga sát mép phải thì chuyển xuống dưới */
  function ratio() { var e = q('#nb'); return e.clientWidth / e.clientHeight; }
  function anim(ms, fn, end) { var id = ++MT, t0 = 0; function f(t) { if (id !== MT) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / ms); fn(k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); if (k < 1) W.requestAnimationFrame(f); else if (end) end(); } if (RM) { fn(1); if (end) end(); } else W.requestAnimationFrame(f); }
  function region(k, quick) {
    var e = q('#nb'), a = MV, b = TR.view(k < 0 ? null : PARTS[k].acts, ratio()); MR = k; sides(b);
    e.className = 'nb' + (k < 0 ? ' nb--all' : ''); qa('.pn', APP).forEach(function (x) { var i = k < 0 || PARTS[k].acts.indexOf(+x.getAttribute('data-n')) >= 0; x.classList.toggle('far', !i); x.tabIndex = k >= 0 && i ? 0 : -1; });
    qa('.rgs button', APP).forEach(function (x) { var o = +x.getAttribute('data-r') === k; x.setAttribute('aria-pressed', o); if (o && x.parentNode.scrollTo) x.parentNode.scrollTo({ left: x.offsetLeft - x.parentNode.clientWidth / 2 + x.offsetWidth / 2, behavior: quick ? 'auto' : 'smooth' }); });
    q('#nbh').textContent = k < 0 ? X.hint : X.zoom; q('#lst').innerHTML = k < 0 ? PARTS.map(function (p, i) { return partH(i); }).join('') : partH(k);
    if (quick || !a) { MT++; place(b); } else anim(650, function (z) { place(a.map(function (v, i) { return v + (b[i] - v) * z; })); });
  }
  function partH(k) {
    var c = stopNow(), H = W.CDKS_HOME;
    return '<h2>' + esc(PARTS[k].t) + '</h2><ol class="acts">' + PARTS[k].acts.map(function (n) { var a = ACTS[n], r = ready(n), dn = S.done[n]; return '<li class="' + (dn ? 'dn' : '') + (n === c ? ' cur' : '') + (r ? '' : ' off') + '"><a href="#/ga/' + n + '"><i class="th">' + artOf(n) + '<u>' + (dn ? A.ic('check', 13) : n) + '</u></i><span><em>Ga ' + no2(n) + '</em><b>' + esc(TR.stops[n].ga) + '</b><small>' + esc(a.t) + '</small><small class="tkl">' + A.pic('gear', 16) + TR.stops[n].tech.map(function (x) { return esc(x.t); }).join('; ') + '</small></span>' + (r ? '<em class="pip" aria-label="Xong ' + (ptCount(n) + (dn ? 1 : 0)) + ' trên ' + (partsOf(n).length + 1) + ' chặng">' + partsOf(n).concat([0]).map(function (x, i) { return '<i class="' + ((x ? ptDone(n, i) : dn) ? 'on' : '') + '"></i>'; }).join('') + '</em>' : '<em class="soon">' + esc(H.soon) + '</em>') + '</a></li>'; }).join('') + '</ol>';
  }
  function speakB(x) { return '<button type="button" class="spk" data-say="' + esc(x[5] || x[4]) + '" aria-label="Nghe ' + esc(x[6]) + '">' + A.ic('sound') + '</button>'; }
  /* trang ga: banner, khởi động, các chặng chính, đúc kết */
  function drawGa() {
    var n = cur.a, s = TR.stops[n], a = ACTS[n], r = ready(n), l = partsOf(n), dn = !!S.done[n], tot = l.length + 1, c = ptCount(n) + (dn ? 1 : 0), nxt = -1, ex = (S.d.ex || {})[n], ck = canKeep(n), nx = TR.stops[n + 1], mn = 0;
    if (U.arr || (!(S.d.av = S.d.av || {})[n] && !dn)) { if (!RM && n > 1 && S.done[n - 1] && !U.ride) drawRide(n); else drawArr(n); return; }
    l.some(function (x, i) { if (!ptDone(n, i)) { nxt = i; return 1; } }); l.forEach(function (x) { mn += x[4]; });
    D.title = 'Ga ' + s.ga + ' · Career Design cho Kỹ sư';
    function row(h, cl, ic, t, d, m) { return (h ? '<a href="' + h + '"' : '<div') + ' class="ach' + cl + '"><span class="ach__n">' + ic + '</span><span class="ach__m"><b>' + esc(t) + '</b><small>' + esc(d) + '</small>' + (m ? '<span class="ach__x">' + m + '</span>' : '') + '</span></' + (h ? 'a>' : 'div>'); }
    APP.innerHTML = '<section class="scr gp1"><section class="banner"><div class="banner__v">' + TR.wide(n) + '</div><button type="button" class="banner__r" id="rpl" aria-label="Xem lại tàu vào ga">' + A.ic('train', 20) + '</button><div class="banner__top"><div class="kanji k' + Math.min(4, s.jp.length) + '" lang="ja">' + s.jp + '</div><div><div class="banner__lab">GA ' + no2(n) + '</div><h1>' + esc(s.ga) + '</h1><div class="banner__ro"><span lang="ja">' + s.kana + '</span><button type="button" class="say-btn" data-say="' + s.kana + '" aria-label="Nghe tên ga">' + A.ic('sound', 16) + '</button></div></div>' + (dn ? '<span class="banner__s">' + stampH(n) + '</span>' : '') + '</div>' +
      (r ? '<div class="banner__bar"><i style="width:' + Math.round(c / tot * 100) + '%"></i></div><div class="banner__meta"><span>' + c + '/' + tot + ' chặng xong</span><span>' + (mn + 2) + ' phút</span></div>' : '') + '</section>' +
      '<div class="shin">' + A.shin(dn ? 'proud' : 'hi') + '<p><b>' + esc(a.t) + '</b><br>' + esc(a.sub) + (/[?!.]$/.test(a.sub) ? '' : '.') + '</p></div>' +
      '<a class="warm' + (ex ? ' warm--done' : '') + '" href="#/ga/' + n + '/tham"><i>' + TR.tart(s.tech[0].v) + '</i><span><b>Khởi động · Thăm ga</b><small>' + s.tech.map(function (x) { return esc(x.t); }).join('; ') + '</small></span>' + (ex ? A.ic('check', 20) : A.ic('next', 20)) + '</a>' +
      '<div class="achs">' + (r ? l.map(function (p, i) { var o = ptDone(n, i), x = i === nxt; return row(ptHref(n, i), (o ? ' ach--done' : '') + (x ? ' ach--next' : ''), o ? A.ic('check', 20) : i + 1, 'Chặng ' + (i + 1) + ' · ' + p[0], p[1], A.ic('clock', 13) + p[4] + ' phút' + (x ? '<i class="chip-go">Tiếp theo</i>' : o ? '<i class="chip-ok">Xong</i>' : '')); }).join('') : row('', ' ach--lock', A.ic('lock', 18), 'Các chặng của ga này', 'Đang làm. Bạn vẫn thăm ga được.')) +
      row(ck ? '#/ga/' + n + '/dk' : '', ck ? (dn ? ' ach--done' : ' ach--next') : ' ach--lock', dn ? A.ic('check', 20) : ck ? A.ic('flag', 20) : A.ic('lock', 18), 'Đúc kết của ga', ck ? 'Ba điều chính, một việc trong tuần, con dấu ga' : r ? 'Xong ' + l.length + ' chặng để mở' : 'Mở khi các chặng làm xong', ck ? A.ic('clock', 13) + '2 phút' + (dn ? '<i class="chip-ok">Xong</i>' : '<i class="chip-go">Tiếp theo</i>') : '') + '</div>' +
      (dn && nx ? '<a class="btn btn--go" href="#/ga/' + (n + 1) + '">' + A.ic('train', 20) + 'Lên tàu đến ga ' + esc(nx.ga) + '</a>' : '') + '</section>';
    on(q('#rpl'), 'click', function () { U.arr = 1; draw(); });
  }
  /* khởi động: địa điểm, văn hóa, chuyện kỹ thuật, câu đoán */
  function drawTham() {
    var n = cur.a, s = TR.stops[n], sn = (S.d.gs = S.d.gs || {})[n] || {}, g = (S.d.gq = S.d.gq || {})[n], h = U.h == null || s.hot[U.h][0] === 'T' ? null : s.hot[U.h], k = s.ask, c = Object.keys(sn).length;
    D.title = 'Thăm ga ' + s.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr ga">' + ah('Ga ' + no2(n) + ' · Khởi động', s.at) +
      '<div class="gsw">' + TR.scene(n) + s.hot.map(function (x, i) { return '<button type="button" class="gp' + (i ? '' : ' gp--l') + (x[0] === 'T' ? ' gp--t' : '') + (sn[i] ? ' on' : '') + (U.h === i ? ' at' : '') + '" data-h="' + i + '" style="left:' + x[1] / 3.2 + '%;top:' + (i ? x[2] / 2 : x[2] / 2 - 6) + '%" aria-label="' + esc(x[0] === 'T' ? s.tech[x[3]].t : x[6]) + '"><i></i></button>'; }).join('') + '</div>' +
      (h ? '<div class="gc" role="status"><div class="gc__h">' + speakB(h) + '<div><b lang="ja">' + h[4] + '</b>' + (h[5] ? '<small lang="ja">' + h[5] + '</small>' : '') + '</div><em>' + esc(h[6]) + '</em></div><p>' + esc(h[7]) + '</p></div>' : '<p class="gt">' + esc(X.tap) + '</p>') +
      '<div class="gd" aria-label="Đã xem ' + c + ' trên 3">' + [0, 1, 2].map(function (i) { return '<i class="' + (sn[i] ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      s.tech.map(function (x, i) { var m = x.f.indexOf(myField()) >= 0, z = (U.tk || {})[i] || 0; return '<article class="tk" id="tk' + i + '"><div class="tk__p">' + TR.tart(x.v) + '<span>' + (x.y) + '</span>' + (m ? '<em>' + esc(X.mine) + '</em>' : '') + '</div><div class="tk__b"><small>' + esc(X.tk) + '</small><h2>' + esc(x.t) + '</h2><div class="tk__j"><button type="button" class="spk" data-say="' + (x.kana || x.jp) + '" aria-label="Nghe ' + esc(x.t) + '">' + A.ic('sound') + '</button><p><b lang="ja">' + x.jp + '</b><span>' + esc(x.at) + '</span></p></div><div class="tk__s" role="group" aria-label="Các bước">' + x.st.map(function (y, j) { return '<button type="button" data-t="' + i + '" data-j="' + j + '" aria-pressed="' + (j === z) + '">' + esc(y[0]) + '</button>'; }).join('') + '</div><p class="tk__t" role="status">' + esc(x.st[z][1]) + '</p><ul class="tk__f" aria-label="Ngành liên quan">' + fchips(x.f) + '</ul></div></article>'; }).join('') +
      '<div class="gq"><small>' + esc(X.ask) + '</small><h2>' + esc(k.q) + '</h2>' + k.o.map(function (o, i) { return '<button type="button" class="gqo' + (g == null ? '' : i === k.a ? ' ok' : i === g ? ' no' : ' dim') + '" data-g="' + i + '"' + (g == null ? '' : ' disabled') + '>' + esc(o) + (g != null && i === k.a ? A.ic('check', 20) : '') + '</button>'; }).join('') + (g == null ? '' : '<p class="gq__w"><b>' + (g === k.a ? 'Bạn đoán đúng.' : 'Đáp án: ' + esc(k.o[k.a]) + '.') + '</b> ' + esc(k.w) + '</p>') + '</div>' +
      '<details class="more"><summary>Nguồn của ga này</summary><ul class="ls">' + s.src.map(function (x) { return '<li><a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a></li>'; }).join('') + '</ul></details>' + sbar(c < 3 ? 'Đã xem ' + c + ' trên 3 chỗ' : g == null ? 'Bạn thử đoán một câu' : 'Sẵn sàng!', 'Xong') + '</section>';
    on(q('#nxt'), 'click', function () { (S.d.ex = S.d.ex || {})[n] = Date.now(); save(); go('#/ga/' + n); });
    each('.gp', 'click', function (e) { U.h = +e.getAttribute('data-h'); sn[U.h] = 1; S.d.gs[n] = sn; save(); draw(1); var x = s.hot[U.h]; if (x[0] === 'T') q('#tk' + x[3]).scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); else show('.gc'); });
    each('.tk__s button', 'click', function (e) { var i = +e.getAttribute('data-t'), j = +e.getAttribute('data-j'), c = q('#tk' + i); (U.tk = U.tk || {})[i] = j; qa('.tk__s button', c).forEach(function (b, k) { b.setAttribute('aria-pressed', k === j); }); q('.tk__t', c).textContent = s.tech[i].st[j][1]; });
    each('.gqo', 'click', function (e) { S.d.gq[n] = +e.getAttribute('data-g'); save(); draw(1); show('.gq__w'); });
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
    var s = TR.stops[n], sh = n === 2, was = U.arr; U.full = 1; bar(); W.scrollTo(0, 0);
    D.title = 'Đến ga ' + s.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="arv" id="arv"><div class="arv__in"><div class="arv__sign"><i></i><i></i><div class="arv__bd"><small>' + (n === TOTAL ? 'Ga cuối' : 'Ga ' + no2(n)) + '</small><b lang="ja">' + s.jp + '</b><span lang="ja">' + s.kana + '</span><em>' + esc(s.ga) + '</em></div></div><div class="arv__v">' + TR.wide(n) + '<div class="arv__t">' + (sh ? TR.waves : TR.rail()) + '<span class="arv__w"><span class="arv__sp"><i></i><i></i><i></i></span>' + (sh ? TR.bigShip : TR.bigTrain()) + '</span></div></div>' +
      '<div class="shin">' + A.shin('hi') + '<p>' + esc(GA.arr[n]) + '</p></div>' + btn('in', 'Vào ga thôi!', 'btn--go') + '</div></section>';
    snd(RM || sh ? 'chime' : 'train');
    on(q('#in'), 'click', function () { S.d.av[n] = 1; save(); U = {}; dir = 'fwd'; draw(); });
  }
  /* đúc kết: chọn điều sẽ dùng ngay, xem việc trong tuần, đóng dấu ga */
  function drawKeep() {
    var n = cur.a, s = TR.stops[n], a = ACTS[n], g = GA.keep[n], v = (S.d.kp = S.d.kp || {})[n], dn = !!S.done[n], nx = TR.stops[n + 1], sv = savedH(n);
    D.title = 'Đúc kết ga ' + s.ga + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr kp">' + ah('Ga ' + no2(n) + ' · Đúc kết', a.t) + '<h1>Ba điều bạn mang về từ ' + esc(s.ga) + '</h1><p class="p">Bấm vào điều bạn muốn dùng ngay.</p>' +
      g.k.map(function (x, i) { return '<button type="button" class="kpc" data-i="' + i + '" aria-pressed="' + (v === i) + '"><i>' + (v === i ? A.ic('check', 18) : i + 1) + '</i><span>' + esc(x) + '</span></button>'; }).join('') +
      (v == null ? '' : '<div class="qbox" id="kd"><small>Việc trong tuần này</small><p>' + esc(g.do) + '</p></div><div class="kpe"><i>' + TR.tart(s.tech[0].v) + '</i><p><small>Từ chuyện kỹ thuật ở ga này</small>' + esc(g.eng) + '</p></div>') +
      (sv ? '<details class="more"><summary>Những điều bạn đã chọn và viết ở ga này</summary>' + sv + '</details>' : '') +
      (a.src ? '<details class="more"><summary>Nguồn của ga này</summary><ul class="ls">' + a.src.map(function (x) { return '<li>' + (x[1] ? '<a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>' : esc(x[0])) + '</li>'; }).join('') + '</ul></details>' : '') +
      sbar(dn ? 'Ga này đã có dấu' : v == null ? 'Bạn chọn một điều nhé' : 'Sẵn sàng!', dn ? 'Về trang ga' : 'Đóng dấu ga') + '</section>' +
      (U.st ? '<div class="ov" role="dialog" aria-modal="true" aria-label="Hoàn thành ga"><div class="ov__b"><div class="ov__s">' + stampH(n) + '</div><span class="chip-n">Con dấu ' + doneN() + '/' + TOTAL + '</span><h2>Hoàn thành ga ' + esc(s.ga) + '!</h2><p>' + (nx ? 'Dấu này và phần đúc kết đã vào Sổ của bạn.' : 'Đây là ga cuối. Từ Okinawa đến Sapporo, bạn đã qua ' + doneN() + ' ga và có một bản kế hoạch của riêng mình. ' + esc(S.name) + ' trình bày thật tốt nhé!') + '</p>' + (nx ? '<a class="btn btn--go" href="#/ga/' + (n + 1) + '">' + A.ic('train', 20) + 'Lên tàu đến ga ' + esc(nx.ga) + '</a>' : '<a class="btn btn--go" href="#/19/2">Xem trang kế hoạch của bạn</a><a class="btn btn--soft" href="#/so">Mở Sổ của bạn</a>') + '<a class="btn btn--link" href="#/ga/' + n + '">Về trang ga</a></div></div>' : '');
    q('#nxt').classList.toggle('wait', !dn && v == null); q('#sst').classList.toggle('miss', !dn && v == null);
    each('.kpc', 'click', function (b) { S.d.kp[n] = +b.getAttribute('data-i'); save(); draw(1); if (v == null) show('#kd'); });
    on(q('#nxt'), 'click', function () { if (dn) { go('#/ga/' + n); return; } if (v == null) { say('Bạn chọn một điều nhé.'); return; } S.done[n] = (S.d.st = S.d.st || {})[n] = Date.now(); save(); U.st = 1; draw(1); snd('stamp'); W.setTimeout(function () { snd('done'); }, 350); });
  }
  /* dòng thời gian: mọi thành tựu theo năm, lọc theo ngành */
  function drawLine() {
    var m = myField(), l = TR.line().filter(function (z) { return !LF || z.x.f.indexOf(LF) >= 0; }), fs = W.CDKS_FIELDS.slice().sort(function (a, b) { return (b.v === m) - (a.v === m); });
    D.title = X.line + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr tml"><h1>' + esc(X.line) + '</h1><div class="rgs" role="group" aria-label="Chọn ngành"><button type="button" data-f="" aria-pressed="' + !LF + '">Tất cả</button>' + fs.map(function (f) { return '<button type="button" data-f="' + f.v + '" aria-pressed="' + (LF === f.v) + '">' + esc(f.t) + (f.v === m ? ' (ngành của bạn)' : '') + '</button>'; }).join('') + '</div><p class="gt">' + l.length + ' thành tựu. ' + esc(X.lineP) + '</p><ol>' +
      l.map(function (z) { return '<li><a href="#/ga/' + z.n + '"><b class="tl__y">' + z.x.y + '</b><i>' + TR.tart(z.x.v) + '</i><span><b>' + esc(z.x.t) + '</b><small>Ga ' + esc(TR.stops[z.n].ga) + '</small></span></a></li>'; }).join('') + '</ol></section>';
    each('.rgs button', 'click', function (e) { var x = q('.rgs').scrollLeft; LF = e.getAttribute('data-f'); draw(1); q('.rgs').scrollLeft = x; });
  }
  function drawHome() {
    D.title = 'Career Design cho Kỹ sư · Proskills';
    var H = W.CDKS_HOME, n = doneN(), c = stopNow(), s = TR.stops[c], first = MR == null, r;
    if (!S.name) {
      APP.innerHTML = '<section class="hero hero--n"><div class="hero__s">' + A.shin('welcome') + '</div><h1>' + esc(H.title) + '</h1><form id="nf"><label for="nm">' + esc(H.askName) + '</label><input id="nm" maxlength="24" autocomplete="given-name" placeholder="Tên của bạn"><button class="btn btn--go">Bắt đầu</button></form></section>';
      on(q('#nf'), 'submit', function (e) { e.preventDefault(); var v = q('#nm').value.trim(); if (!v) { say('Bạn gõ tên để Shin gọi nhé.'); return; } S.name = v; save(); draw(); }); return;
    }
    APP.innerHTML = '<div class="home"><p class="hero__t">Proskills · Học phần 2</p><section class="hero"><div class="hero__b"><p class="hero__l">' + esc(H.lab) + '</p><div class="hero__g"><div><h1>' + esc(H.title) + '</h1>' + (n ? '' : '<p>' + tx(H.hi) + '</p>') + '</div><div class="hero__s">' + A.shin(n ? 'cheer' : 'hi') + '</div></div>' + (n ? '' : '<ol>' + H.qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>') + '<div class="prog"><u style="width:' + n / TOTAL * 100 + '%"></u></div><p class="hero__p">Đã qua ' + n + ' trên ' + TOTAL + ' ga</p></div><div class="hero__f">' +
      '<a class="btn btn--go" href="' + (n === TOTAL ? '#/19/2' : '#/ga/' + c) + '">' + (n === TOTAL ? 'Xem trang kế hoạch của bạn' : ptCount(c) ? 'Học tiếp ở ga ' + esc(s.ga) : n ? 'Lên tàu đến ga ' + esc(s.ga) : 'Bắt đầu ở ga ' + esc(s.ga)) + '</a></div></section>' + insH() + '</div>' +
      '<section class="trip"><h2>' + esc(X.title) + '</h2><div class="rgs" role="group" aria-label="Chọn vùng">' + [X.all].concat(TR.parts).map(function (t, i) { return '<button type="button" data-r="' + (i - 1) + '" aria-pressed="false">' + esc(t) + '</button>'; }).join('') + '</div>' + mapH(c) + '<div class="pks" role="group" aria-label="Hình trên bản đồ">' + ['k', 'p'].map(function (k) { return '<button type="button" data-p="' + k + '" aria-pressed="' + (PK === k) + '">' + esc(k === 'k' ? X.pinK : X.pinP) + '</button>'; }).join('') + '</div><p class="nb__h" id="nbh"></p></section><div class="map" id="lst"></div><p class="foot">' + esc(X.note) + '<br>Bản chạy thử ' + W.CDKS_VER + '. Bài làm chỉ lưu trên máy này.</p>';
    MV = null; q('.nb__m').innerHTML = TR.svg(TR.view(null, ratio()), c);
    /* lần đầu mở: cho thấy cả nước rồi phóng tới vùng đang học */
    if (first) { r = partOf(c); region(-1, 1); if (RM) region(r, 1); else (function (id) { W.setTimeout(function () { if (cur.v === 'home' && MR === -1 && id === MT && q('#nb')) region(r); }, 1300); })(MT); } else region(MR, 1);
    insW(); each('.rgs button', 'click', function (e) { region(+e.getAttribute('data-r')); });
    each('.pks button', 'click', function (e) { PK = e.getAttribute('data-p'); qa('.pks button', APP).forEach(function (b) { b.setAttribute('aria-pressed', b === e); }); qa('.pn', APP).forEach(function (b) { q('i', b).innerHTML = artOf(+b.getAttribute('data-n')); }); region(MR, 1); });
    each('.rg', 'click', function (e, ev) { ev.stopPropagation(); region(+e.getAttribute('data-rg')); });
    on(q('#nb'), 'click', function (e) { if (MR >= 0) return; e.preventDefault(); var b = this.getBoundingClientRect(), x = MV[0] + (e.clientX - b.left) / b.width * MV[2], y = MV[1] + (e.clientY - b.top) / b.height * MV[3], m = 1e12, k = 0, i, p, d; for (i = 1; i <= TOTAL; i++) { p = TR.xy(i); d = (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y); if (d < m) { m = d; k = i; } } region(partOf(k)); });
  }
  on(W, 'resize', function () { if (q('#nb') && cur.v === 'home' && MR != null) { MT++; place(TR.view(MR < 0 ? null : PARTS[MR].acts, ratio())); } });
  /* mời cài lên màn hình chính: Android hỏi ngay, iPhone thì chỉ cách */
  function insH(all) { if (!AP.offer() || (!all && S.d.ino)) return ''; return '<div class="ins"><i>' + A.ic('phone', 24) + '</i><p><b>Cài khóa học lên điện thoại</b><small>' + (AP.ios ? 'Trong Safari, bấm nút Chia sẻ, rồi chọn Thêm vào MH chính.' : AP.canAsk() ? 'Mở toàn màn hình như một ứng dụng, xem được cả khi mất mạng.' : 'Trong Chrome, bấm nút ⋮ ở góc trên, rồi chọn Thêm vào màn hình chính.') + '</small></p>' + (AP.canAsk() ? btn('insb', 'Cài', 'btn--s') : '') + (all ? '' : '<button type="button" class="ib" id="insx" aria-label="Ẩn lời mời này">' + A.ic('close', 18) + '</button>') + '</div>'; }
  function insW() { on(q('#insb'), 'click', function () { AP.install(function (ok) { if (ok) say('Đang cài. Bạn mở khóa học từ màn hình chính nhé.'); draw(1); }); }); on(q('#insx'), 'click', function () { S.d.ino = 1; save(); draw(1); }); }
  AP.onask = function () { if (cur.v === 'home' && S.name) draw(1); };
  function keepH(n) { var g = GA.keep[n], v = (S.d.kp || {})[n]; return g && v != null ? '<div class="sv sv--k"><small>Điều bạn mang về</small><p>' + esc(g.k[v]) + '</p><small>Việc trong tuần</small><p>' + esc(g.do) + '</p></div>' : ''; }
  function drawBook() {
    D.title = 'Sổ của bạn · Career Design cho Kỹ sư'; var t = '', rd = '', i, x;
    for (i = 1; i <= TOTAL; i++) if (ACTS[i].steps) { if (S.done[i]) rd += ACTS[i].steps.map(function (z) { return readsH(z.reads); }).join(''); x = keepH(i) + savedH(i); if (x) t += '<h2>Ga ' + esc(TR.stops[i].ga) + '. ' + esc(ACTS[i].t) + '</h2>' + x; }
    if (rd) rd = '<h2>Bài đọc thêm</h2>' + rd;
    var bk = stk[stk.length - 2] || '#/'; APP.innerHTML = '<section class="scr book">' + (dep(bk) === 3 ? '<a class="btn btn--soft btn--s" href="' + bk + '">' + A.ic('back', 18) + 'Quay lại bài đang làm</a>' : '') + '<h1>Sổ của ' + esc(S.name || 'bạn') + '</h1>' + '<h2 class="h2--t">' + esc(X.stamps) + '</h2><div class="sts">' + stampsH() + '</div>' + (t ? '<p class="p">Những điều ' + tx('[Tên]') + ' đã viết và chọn.</p>' + t + rd : shinSay('Sổ còn trống. Làm xong ga đầu tiên, câu trả lời của bạn sẽ nằm ở đây.')) + '<h2>Cài đặt</h2><label class="set"><span><b>Âm thanh</b><small>Tiếng tàu vào ga, tiếng đóng dấu</small></span><input type="checkbox" id="snd"' + (S.d.snd === 0 ? '' : ' checked') + '></label>' + insH(1) + '<div class="danger">' + btn('wipe', U.w ? 'Bấm lần nữa để xóa hết' : 'Xóa bài làm và học lại từ đầu', 'btn--link') + '</div></section>';
    insW(); on(q('#snd'), 'change', function () { S.d.snd = +this.checked; save(); if (this.checked) snd('chime'); });
    on(q('#wipe'), 'click', function () { if (!U.w) { U.w = 1; draw(1); return; } S = ST.clear(); S.d.rev = 2; S.d.f = {}; S.d.pt = {}; MR = null; if (stk.length > 1) go('#/'); else draw(); });
  }
  function stampsH() { var h = '', i; for (i = 1; i <= TOTAL; i++) h += '<a href="#/ga/' + i + '" aria-label="Ga ' + i + ', ' + esc(TR.stops[i].at) + (S.done[i] ? ', đã qua' : '') + '">' + (S.done[i] ? stampH(i) : '<span>' + i + '</span>') + '<b>' + esc(TR.stops[i].ga) + '</b></a>'; return h; }
  function lastShin() { var l = qa('.scr:not(.k-card3) > .shin, .scr:not(.k-card3) > div > .shin', APP); return l[l.length - 1]; }
  function draw(keep) {
    APP.className = (cur.v === 'act' && step().wide ? 'wide' : '') + (keep ? '' : ' in-' + (dir || 'fwd')); dir = ''; if (!keep) { T0 = Date.now(); U.full = 0; }
    var y = W.pageYOffset, o = keep && lastShin(), t = o ? o.textContent : '', n, od = keep ? qa('details[open] > summary', APP).map(function (x) { return x.textContent; }) : []; hush();
    cur.v === 'act' ? drawAct() : cur.v === 'tham' ? drawTham() : cur.v === 'dk' ? drawKeep() : cur.v === 'ga' ? drawGa() : cur.v === 'tg' ? drawLine() : cur.v === 'so' ? drawBook() : drawHome(); if (!U.full) bar(); if (od.length) qa('details > summary', APP).forEach(function (x) { if (od.indexOf(x.textContent) >= 0) x.parentNode.open = true; }); W.scrollTo(0, keep ? y : 0);
    /* câu trả lời mới của Shin nằm dưới thanh nút thì cuộn cho thấy */
    n = keep && lastShin(); if (n && n.textContent !== t && n.getBoundingClientRect().bottom > W.innerHeight - 96) n.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }
  function route() {
    var p = (W.location.hash || '#/').slice(2).split('/'), a = +p[0]; U = {}; if (W.speechSynthesis) W.speechSynthesis.cancel();
    MT++; pend = null; if (p[0] === 'so') cur = { v: 'so' };
    else if (p[0] === 'tg' && S.name) cur = { v: 'tg' };
    else if (p[0] === 'ga' && TR.stops[+p[1]] && S.name) cur = { v: p[2] === 'tham' ? 'tham' : p[2] === 'dk' && canKeep(+p[1]) ? 'dk' : 'ga', a: +p[1] };
    else if (ACTS[a] && ACTS[a].steps && S.name) { if (p[1] === 'xong') cur = { v: canKeep(a) ? 'dk' : 'ga', a: a }; else { cur = { v: 'act', a: a, s: Math.max(1, Math.min(ACTS[a].steps.length, +p[1] || 1)) }; S.pos[a] = cur.s; save(); } }
    else cur = { v: 'home' };
    draw();
  }
  on(D, 'click', function (e) { var b = e.target.closest && e.target.closest('a[href^="#/"]'); if (b && !e.defaultPrevented && !e.ctrlKey && !e.metaKey) { e.preventDefault(); go(b.getAttribute('href')); return; } b = e.target.closest && e.target.closest('[data-say]'); if (b) speak(b.getAttribute('data-say')); b = e.target.closest && e.target.closest('.mean'); if (b) { var m = D.createElement('em'); m.textContent = b.getAttribute('data-m'); b.parentNode.replaceChild(m, b); } });
  on(W, 'popstate', function (e) {
    var h = hs(); if (pend) { stk = (e.state && e.state.s || stk).slice(0, -1).concat(pend); h = pend; pend = null; keepAt(h); route(); return; }
    if (e.state && e.state.s) { if (!dir) dir = e.state.s.length < stk.length ? 'back' : 'fwd'; stk = e.state.s; } else { stk = stk.concat(h); keepAt(h); } /* địa chỉ gõ tay */
    route();
  });
  /* mở thẳng một màn sâu thì dựng sẵn các cấp phía trên cho nút quay lại */
  (function () { var o = W.history.state, h = hs(), m = /^#\/(?:ga\/)?(\d+)/.exec(h), l; if (o && o.s) { stk = o.s; return; } l = ['#/']; if (m && dep(h) === 3) l.push('#/ga/' + m[1]); if (h !== '#/') l.push(h); l.forEach(function (x, i) { stk = l.slice(0, i + 1); keepAt(x, i); }); })();
  route();
})(window, document);
