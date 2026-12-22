/* =========================================================
   CDKS · BỘ MÁY (engine.js) — ES5, không thư viện.
   Mỗi màn có một kiểu (k). K[k] = { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa }.
   Thêm kiểu mới: thêm một mục vào K, không đụng các kiểu khác.
   Địa chỉ: #/ trang chính · #/so Sổ của bạn · #/3/2 hoạt động 3 màn 2 (nút quay lại của máy dùng được).
   ========================================================= */
(function (W, D) {
  'use strict';
  var A = W.CDKS_ART, ST = W.CDKS_STORE, ACTS = W.CDKS_ACTS, PARTS = W.CDKS_PARTS, TOTAL = 19;
  var S = ST.load(), APP = D.getElementById('app'), cur = { v: 'home' }, U = {}; /* U = trạng thái tạm của màn, mất khi rời màn */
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
  function show(sel) { var l = qa(sel, APP), e = l[l.length - 1], r; if (!e) return; r = e.getBoundingClientRect(); if (r.bottom > W.innerHeight - 90) e.scrollIntoView({ block: r.height > W.innerHeight - 170 ? 'start' : 'end', behavior: 'smooth' }); }
  function voiceH(v) { return v ? '<figure class="voice"><figcaption>Góc nhìn công ty</figcaption><p lang="ja">「' + esc(v.ja) + '」</p><p>“' + esc(v.vi) + '”</p><small>' + esc(v.who) + '. ' + esc(v.d) + '. <a target="_blank" rel="noopener" href="' + v.u + '">Bài gốc</a></small></figure>' : ''; }
  function readsH(l) { return (l || []).map(function (r) { return '<details class="read"><summary><i>' + A.ic('book', 20) + '</i><span><small>Đọc thêm, ' + r.m + ' phút</small><b>' + esc(r.t) + '</b></span></summary><div>' + r.p.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + (r.q ? '<p class="read__q">' + esc(r.q) + '</p>' : '') + (r.s ? '<p class="cap">Nguồn: <a target="_blank" rel="noopener" href="' + r.s[1] + '">' + esc(r.s[0]) + '</a></p>' : '') + '</div></details>'; }).join(''); }
  function extra(s) { var k = K[s.k]; return !k.rev || k.rev(s) ? voiceH(s.voice) + readsH(s.reads) : ''; }
  function speak(t) {
    var sy = W.speechSynthesis; if (!sy || !W.SpeechSynthesisUtterance) { say('Máy này chưa đọc được tiếng Nhật.'); return; }
    var u = new W.SpeechSynthesisUtterance(t), v = (sy.getVoices() || []).filter(function (x) { return /^ja/i.test(x.lang); })[0];
    u.lang = 'ja-JP'; u.rate = .85; if (v) u.voice = v; sy.cancel(); sy.speak(u);
  }
  /* kéo một phần tử; done(x, y) trả về true nếu thả đúng chỗ. Không kéo mà chỉ bấm thì gọi tap(). */
  function drag(el, o) {
    on(el, 'pointerdown', function (e) {
      if (e.button) return; var x0 = e.clientX, y0 = e.clientY, mv = 0;
      try { el.setPointerCapture(e.pointerId); } catch (er) {}
      function m(v) { var dx = v.clientX - x0, dy = v.clientY - y0; if (!mv && Math.abs(dx) + Math.abs(dy) < 7) return; mv = 1; el.classList.add('drag'); el.style.transform = 'translate(' + dx + 'px,' + (o.lockY ? 0 : dy) + 'px)'; if (o.move) o.move(v.clientX, v.clientY, dx, dy); }
      function u(v) {
        el.removeEventListener('pointermove', m); el.removeEventListener('pointerup', u); el.removeEventListener('pointercancel', c);
        el.classList.remove('drag'); if (!mv) return; el._mv = 1; setTimeout(function () { el._mv = 0; }, 60);
        if (!o.done(v.clientX, v.clientY, v.clientX - x0, v.clientY - y0)) el.style.transform = '';
      }
      function c() { el.removeEventListener('pointermove', m); el.removeEventListener('pointerup', u); el.removeEventListener('pointercancel', c); el.classList.remove('drag'); el.style.transform = ''; }
      el.addEventListener('pointermove', m); el.addEventListener('pointerup', u); el.addEventListener('pointercancel', c);
    });
    if (o.tap) on(el, 'click', function () { if (!el._mv) o.tap(); });
  }
  function inside(el, x, y) { var r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }

  /* ================= các kiểu màn ================= */
  var K = {};

  K.read = { h: function (s) { return head(s) + listH(s) + word(s.word) + shinSay(s.note); } };

  /* ---------- kiểu màn cho phần khó hơn (0.2.0) ---------- */
  function gl(o) { return '<span class="gl"><i class="g">Được</i>' + esc(o.g) + '</span><span class="gl"><i class="l">Mất</i>' + esc(o.l) + '</span>'; }
  function exp() { return (S.d.pf || {}).e; }

  K.profile = {
    h: function (s) { var d = S.d[s.key] || {}, o = find(s.opts, d.e); return head(s) + '<div class="opts opts--1">' + s.opts.map(function (x) { return '<button type="button" class="opt" data-v="' + x.v + '" aria-pressed="' + (d.e === x.v) + '">' + esc(x.t) + '</button>'; }).join('') + '</div>' + fieldSel(s.fl, d.f) + (o ? shinSay(o.rep) : ''); },
    w: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); each('.opt', 'click', function (b) { d.e = b.getAttribute('data-v'); save(); draw(1); }); on(q('#fs'), 'change', function () { d.f = this.value; if (!S.d.field) S.d.field = d.f; save(); nav(); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return d.e && d.f; }
  };
  function fieldSel(l, v) { return '<label class="fl">' + esc(l) + '<select id="fs"><option value="">Chọn ngành</option>' + W.CDKS_FIELDS.map(function (x) { return '<option value="' + x.v + '"' + (x.v === v ? ' selected' : '') + '>' + esc(x.t) + '</option>'; }).join('') + '</select></label>'; }

  /* chọn 1 trong các cách, cách nào cũng có được và mất, rồi viết lý do */
  K.trade = {
    h: function (s) {
      var d = S.d[s.key] || {}, o = find(s.opts, d.v);
      return head({ h: s.h, p: (s.pBy && s.pBy[exp()]) || s.p }) + '<div class="opts opts--1">' + s.opts.map(function (x) { return '<button type="button" class="opt opt--t" data-v="' + x.v + '" aria-pressed="' + (d.v === x.v) + '"><b>' + esc(x.t) + '</b>' + (x.d ? '<span>' + esc(x.d) + '</span>' : '') + gl(x) + '</button>'; }).join('') + '</div>' + (s.src ? '<p class="cap">' + esc(s.src) + '</p>' : '') +
        (o ? '<div class="qbox" id="qb"><small>' + esc(s.ql || 'Bạn tự hỏi thêm') + '</small><p>' + esc(o.q) + '</p></div><label class="fl">' + esc(s.ph) + '<textarea rows="3" maxlength="300">' + esc(d.w) + '</textarea></label>' : '');
    },
    w: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); each('.opt', 'click', function (b) { d.v = b.getAttribute('data-v'); save(); draw(1); show('#qb'); }); on(q('textarea', APP), 'input', function () { d.w = this.value; save(); nav(); }); },
    rev: function (s) { return (S.d[s.key] || {}).v; },
    ok: function (s) { var d = S.d[s.key] || {}; return d.v && (d.w || '').trim(); }
  };

  /* câu có đáp án: chọn xong thì hiện lý do của mọi câu */
  K.quiz = {
    h: function (s) {
      var v = S.d[s.key], o = v != null, t = s.table;
      return head(s) + (t ? '<div class="tb"><table><thead><tr>' + t.h.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + t.r.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '') +
        '<p class="lt">' + esc(s.q) + '</p><div class="opts opts--1">' + s.opts.map(function (x, i) { return '<button type="button" class="opt opt--q' + (o ? (x.ok ? ' yes' : v === i ? ' non' : ' oth') : '') + '" data-i="' + i + '"' + (o ? ' disabled' : '') + '>' + (o && (x.ok || v === i) ? '<small class="mk">' + (x.ok ? (v === i ? 'Bạn chọn đúng' : 'Đáp án') : 'Bạn chọn') + '</small>' : '') + '<b>' + esc(x.t) + '</b>' + (o ? '<span>' + esc(x.w) + '</span>' : '') + '</button>'; }).join('') + '</div>' + (o ? shinSay(s.after, s.opts[v].ok ? 'proud' : 'hi') : '');
    },
    w: function (s) { each('.opt', 'click', function (b) { S.d[s.key] = +b.getAttribute('data-i'); save(); draw(1); }); },
    rev: function (s) { return S.d[s.key] != null; }, ok: function (s) { return S.d[s.key] != null; }
  };

  /* tự viết trước, rồi mới xem câu mẫu và tự kiểm tra */
  K.write = {
    h: function (s) {
      var o = flag(), c = S.d[s.key + 'C'] || [];
      return head(s) + '<textarea id="ta" rows="5" maxlength="400" placeholder="' + esc(s.ph) + '" aria-label="' + esc(s.h) + '">' + esc(S.d[s.key]) + '</textarea>' + (o ? '<div class="qbox"><small>Một câu mẫu</small><p>' + esc(s.sample) + '</p></div><p class="lt">Bài của bạn đã có những gì?</p>' + s.checks.map(function (x, i) { return '<label class="ck1"><input type="checkbox" data-i="' + i + '"' + (c.indexOf(i) >= 0 ? ' checked' : '') + '><span>' + esc(x) + '</span></label>'; }).join('') + '<p class="cap">Thiếu mục nào, bạn sửa thẳng vào bài ở trên.</p>' + word(s.word) : btn('go', s.btn, 'btn--soft'));
    },
    w: function (s) {
      on(q('#ta'), 'input', function () { S.d[s.key] = this.value; save(); nav(); });
      on(q('#go'), 'click', function () { if ((S.d[s.key] || '').trim().length < 20) { say('Bạn viết ít nhất một câu đầy đủ trước nhé.'); return; } flag(1); draw(1); show('.qbox'); });
      each('.ck1 input', 'change', function (b) { S.d[s.key + 'C'] = qa('.ck1 input').map(function (x, i) { return x.checked ? i : -1; }).filter(function (i) { return i >= 0; }); save(); });
    }, rev: function () { return flag(); }, ok: function (s) { return flag() && (S.d[s.key] || '').trim(); }
  };

  /* từng cặp hồ sơ: chọn hồ sơ được duyệt, rồi chọn điểm quyết định */
  K.pairs = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = s.items.length, i = U.i, c, x, done, all = this.ok(s), nm = { a: 'Hồ sơ A', b: 'Hồ sơ B' };
      if (i == null) { i = 0; while (i < n - 1 && d[i] && d[i].d != null) i++; U.i = i; } x = s.items[i]; c = d[i] || {}; done = c.d != null;
      var card = function (k) { return '<button type="button" class="opt opt--f' + (done ? (x.ok === k ? ' yes' : ' oth') : '') + '" data-p="' + k + '" aria-pressed="' + (c.p === k) + '"' + (done ? ' disabled' : '') + '><small class="mk">' + nm[k] + (done ? (x.ok === k ? ', được duyệt' : ', bị từ chối') : '') + '</small><span>' + esc(x[k]) + '</span></button>'; };
      return head(s) + '<div class="dots">' + s.items.map(function (z, k) { return '<button type="button" data-i="' + k + '" class="' + (k === i ? 'cur ' : '') + (d[k] && d[k].d != null ? 'has' : '') + '" aria-label="Cặp ' + (k + 1) + '">' + (k + 1) + '</button>'; }).join('') + '</div><div class="opts opts--1">' + card('a') + card('b') + '</div><p class="cap">' + (x.made ? 'Ví dụ do khóa đặt ra, dựa trên quy định.' : 'Ví dụ do Cục Xuất nhập cảnh Nhật công bố, viết gọn lại.') + '</p>' +
        (c.p ? '<p class="lt" id="qd">Điểm nào quyết định?</p><div class="opts opts--1">' + x.d.map(function (t, k) { return '<button type="button" class="opt' + (done ? (x.r === k ? ' yes' : c.d === k ? ' non' : ' oth') : '') + '" data-d="' + k + '"' + (done ? ' disabled' : '') + '>' + esc(t) + '</button>'; }).join('') + '</div>' : '') +
        (done ? '<div class="qbox" id="qw"><small>' + (c.p === x.ok ? (c.d === x.r ? 'Bạn đúng cả hai phần' : 'Bạn chọn đúng hồ sơ, chưa đúng lý do') : 'Bạn chọn hồ sơ bị từ chối') + '</small><p>' + esc(x.why) + '</p></div>' + (all ? '' : btn('nx', 'Cặp tiếp theo', 'btn--soft')) : '') +
        (all ? shinSay('Bạn đúng cả hồ sơ lẫn lý do ở ' + s.items.filter(function (z, k) { return d[k].p === z.ok && d[k].d === z.r; }).length + ' trên ' + n + ' cặp. Cặp nào chưa đúng, bạn bấm số để đọc lại.', 'proud') : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = {});
      each('.dots button', 'click', function (b) { U.i = +b.getAttribute('data-i'); draw(1); });
      each('[data-p]', 'click', function (b) { d[U.i] = { p: b.getAttribute('data-p') }; save(); draw(1); show('.opts:last-of-type'); });
      each('[data-d]', 'click', function (b) { d[U.i].d = +b.getAttribute('data-d'); save(); draw(1); show('#nx,#qw'); });
      on(q('#nx'), 'click', function () { for (var k = 0; k < s.items.length; k++) if (!d[k] || d[k].d == null) { U.i = k; break; } draw(); });
    }, ok: function (s) { var d = S.d[s.key] || {}; return s.items.every(function (x, i) { return d[i] && d[i].d != null; }); }
  };

  /* phỏng vấn thử: mỗi lượt chọn một câu, xem được và mất của cả ba */
  K.talk = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = s.turns.length, i = U.i, t, o, all = this.ok(s);
      if (i == null) { i = 0; while (i < n - 1 && d[i] != null) i++; U.i = i; } t = s.turns[i]; o = d[i] != null;
      return head(s) + '<div class="dots">' + s.turns.map(function (z, k) { return '<button type="button" data-i="' + k + '" class="' + (k === i ? 'cur ' : '') + (d[k] != null ? 'has' : '') + '" aria-label="Lượt ' + (k + 1) + '">' + (k + 1) + '</button>'; }).join('') + '</div><p class="cap">' + esc(t.ctx) + '</p><div class="boss"><button type="button" class="spk" data-say="' + esc(t.ja) + '" aria-label="Nghe câu của ' + esc(s.who) + '">' + A.ic('sound') + '</button><div><b lang="ja">' + esc(t.ja) + '</b><span lang="ja">' + esc(t.yomi) + '</span><em>' + esc(t.vi) + '</em></div></div>' +
        '<p class="lt">Bạn nói câu nào?</p><div class="opts opts--1">' + t.o.map(function (x, k) { return '<button type="button" class="opt opt--t" data-o="' + k + '" aria-pressed="' + (d[i] === k) + '"><b lang="ja">' + esc(x.ja) + '</b><small lang="ja">' + esc(x.yomi) + '</small><span>' + esc(x.vi) + '</span>' + (o ? gl(x) : '') + '</button>'; }).join('') + '</div>' + (all ? shinSay(s.after, 'proud') : o ? btn('nx', 'Lượt tiếp theo', 'btn--soft') : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = {});
      each('.dots button', 'click', function (b) { U.i = +b.getAttribute('data-i'); draw(1); });
      each('[data-o]', 'click', function (b) { var k = b.getAttribute('data-o'); d[U.i] = +k; save(); speak(s.turns[U.i].o[k].ja); draw(1); show('#nx'); });
      on(q('#nx'), 'click', function () { for (var k = 0; k < s.turns.length; k++) if (d[k] == null) { U.i = k; break; } draw(); });
    }, ok: function (s) { var d = S.d[s.key] || {}; return s.turns.every(function (x, i) { return d[i] != null; }); }
  };

  /* đọc lời mời làm việc, bấm vào dòng cần hỏi lại */
  K.offer = {
    h: function (s) {
      var l = S.d[s.key] || [], o = flag(), hot = s.rows.filter(function (r) { return r.hot; }).length, hit = s.rows.filter(function (r, i) { return r.hot && l.indexOf(i) >= 0; }).length;
      return head(s) + '<div class="offer"><h2>' + esc(s.head) + '</h2>' + s.rows.map(function (r, i) { var p = l.indexOf(i) >= 0; return '<button type="button" class="ofr' + (o ? (r.hot ? ' hot' : ' norm') : '') + '" data-i="' + i + '" aria-pressed="' + p + '"' + (o ? ' disabled' : '') + '><small>' + esc(r.l) + '</small><b>' + esc(r.v) + '</b>' + (o ? '<span><i>' + (r.hot ? 'Nên hỏi lại' : 'Thường gặp') + (p ? ', bạn đã chọn' : '') + '</i>' + esc(r.w) + '</span>' : '') + '</button>'; }).join('') + '</div>' + (o ? shinSay('Bạn tìm được ' + hit + ' trên ' + hot + ' dòng nên hỏi lại. ' + s.after) + btn('re', 'Làm lại', 'btn--link') : btn('go', 'Xem nhận xét', 'btn--soft'));
    },
    w: function (s) {
      each('.ofr', 'click', function (b) { var l = (S.d[s.key] || []).slice(), i = +b.getAttribute('data-i'), k = l.indexOf(i); if (k >= 0) l.splice(k, 1); else l.push(i); S.d[s.key] = l; save(); b.setAttribute('aria-pressed', k < 0); });
      on(q('#go'), 'click', function () { if ((S.d[s.key] || []).length < 3) { say(s.need); return; } flag(1); draw(); }); on(q('#re'), 'click', function () { S.d[s.key] = []; flag(0); draw(); });
    }, ok: function () { return flag(); }
  };

  K.stamp = {
    h: function (s) {
      var l = S.d[s.key] || [], last = find(s.opts, U.last || l[l.length - 1]);
      return head(s) + '<div class="paper"><small>Lý do của ' + tx('[Tên]') + '</small><div class="seals">' + [0, 1].map(function (i) { var o = find(s.opts, l[i]); return '<span class="seal' + (o ? ' in' : '') + '">' + (o ? esc(o.t) : i + 1) + '</span>'; }).join('') + '</div></div>' +
        '<div class="opts">' + s.opts.map(function (o) { return '<button type="button" class="opt" aria-pressed="' + (l.indexOf(o.v) >= 0) + '" data-v="' + o.v + '">' + esc(o.t) + '</button>'; }).join('') + '</div>' +
        (l.indexOf('khac') >= 0 ? '<label class="fl">Lý do của bạn<input id="own" maxlength="80" value="' + esc(S.d.whyOwn) + '" placeholder="Viết ngắn gọn"></label>' : '') + (last && l.length ? shinSay(last.rep) : '');
    },
    w: function (s) {
      each('.opt', 'click', function (b) { var v = b.getAttribute('data-v'), l = (S.d[s.key] || []).slice(), i = l.indexOf(v); if (i >= 0) l.splice(i, 1); else { if (l.length >= s.max) l.shift(); l.push(v); U.last = v; } if (i >= 0) U.last = null; S.d[s.key] = l; save(); draw(1); });
      on(q('#own'), 'input', function () { S.d.whyOwn = this.value; save(); nav(); });
    }, ok: function (s) { var l = S.d[s.key] || []; return l.length === s.max && (l.indexOf('khac') < 0 || (S.d.whyOwn || '').trim()); }
  };

  K.level = {
    h: function (s) { var v = S.d[s.key]; return head(s) + '<div class="lvl"><b id="lt">' + (v == null ? 'Bạn chưa chọn' : esc(s.lv[v])) + '</b><input type="range" id="rg" min="0" max="4" step="1" value="' + (v == null ? 0 : v) + '" aria-label="' + esc(s.h) + '"><div class="lvl__x">' + s.lv.map(function (t, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (v === i) + '" aria-label="' + esc(t) + '">' + (i + 1) + '</button>'; }).join('') + '</div></div><div id="rep">' + (v == null ? '' : shinSay(s.rep[v])) + '</div>'; },
    w: function (s) { function set(v) { S.d[s.key] = v; save(); q('#lt').textContent = s.lv[v]; q('#rg').value = v; q('#rep').innerHTML = shinSay(s.rep[v]); qa('.lvl__x button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === v); }); nav(); }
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
      function up() { if (dn === 2) keep(); dn = 0; } on(c, 'pointerup', up); on(c, 'pointercancel', up);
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
      if (s.ext) return head(s) + '<a class="vidx" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + s.yt + '&t=' + s.start + 's"><i>' + A.ic('play', 34) + '</i><b>Xem trên YouTube</b><span>' + esc(s.ext) + '</span></a>' + (s.from ? '<p class="cap">' + esc(s.from) + '</p>' : '') + (s.subs ? '<p class="tip">' + esc(W.CDKS_SUBS.vi) + '</p>' : '') + '<p class="lt">Nếu chưa xem được, bạn đọc ý chính ở đây:</p><ul class="ls">' + s.gist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      return head(s) + '<div class="vid"><iframe src="' + src + '" title="' + esc(s.title) + '" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
        (s.from ? '<p class="cap">' + esc(s.from) + '</p>' : '') + (s.subs ? '<p class="tip">' + esc(W.CDKS_SUBS.vi) + '</p>' : '') +
        '<details class="more"><summary>Ý chính của clip</summary><ul class="ls">' + s.gist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' +
        '<p class="cap">Clip không chạy? <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + s.yt + (s.start ? '&t=' + s.start + 's' : '') + '">Mở trên YouTube</a></p>';
    }
  };

  K.two = {
    h: function (s) { var d = S.d[s.key] || {}; return head(s) + s.f.map(function (f) { return '<label class="fl">' + esc(f.l) + '<textarea rows="2" maxlength="160" data-k="' + f.k + '" placeholder="' + esc(f.ph) + '">' + esc(d[f.k]) + '</textarea></label>'; }).join(''); },
    w: function (s) { each('textarea', 'input', function (t) { var d = S.d[s.key] || {}; d[t.getAttribute('data-k')] = t.value; S.d[s.key] = d; save(); nav(); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return s.f.every(function (f) { return (d[f.k] || '').trim(); }); }
  };

  K.ask = {
    h: function (s) {
      var d = S.d[s.key] || [];
      return head(s) + s.qs.map(function (x, i) { var o = d.indexOf(i) >= 0; return '<div class="qa"><div class="qa__q"><button type="button" class="spk" data-say="' + x.ja + '" aria-label="Nghe câu ' + (i + 1) + '">' + A.ic('sound') + '</button><div><b lang="ja">' + x.ja + '</b><span lang="ja">' + x.yomi + '</span><em>' + esc(x.vi) + '</em></div></div>' +
        (o ? '<div class="qa__a"><button type="button" class="spk" data-say="' + x.a.ja + '" aria-label="Nghe câu trả lời">' + A.ic('sound') + '</button><div><b lang="ja">' + x.a.ja + '</b><span lang="ja">' + x.a.yomi + '</span><em>' + esc(x.a.vi) + '</em></div></div><p class="cap">' + esc(x.n) + '</p>' : '<button type="button" class="btn btn--soft btn--s" data-q="' + i + '">Hỏi</button>') + '</div>'; }).join('');
    },
    w: function (s) { each('[data-q]', 'click', function (b) { var d = S.d[s.key] || []; d.push(+b.getAttribute('data-q')); S.d[s.key] = d; save(); draw(1); }); },
    ok: function (s) { return (S.d[s.key] || []).length; }
  };

  K.person = { h: function (s) { return head(s) + '<blockquote>“' + esc(s.quote) + '”<cite>' + esc(s.who) + '</cite></blockquote>' + shinSay(s.after); } };

  K.pair = { h: function (s) { var c = function (x, k) { return '<div class="pr"><div class="pr__i">' + A.job(k) + '</div><b>' + esc(x.t) + '</b><p>' + esc(x.d) + '</p></div>'; }; return head(s) + '<div class="pair">' + c(s.a, 'cnc') + c(s.b, 'clean') + '</div>' + shinSay(s.after, 'curious'); } };

  K.card3 = {
    h: function (s) { var l = S.d[s.key] || []; return head(s) + '<div class="opts opts--1">' + s.opts.map(function (t, i) { return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="' + (l.indexOf(i) >= 0) + '">' + esc(t) + '</button>'; }).join('') + '</div>' + (l.length === s.max ? '<img class="cardimg" id="ci" alt="' + esc(s.head + ': ' + l.map(function (i) { return s.opts[i]; }).join(', ')) + '"><a class="btn btn--soft" id="dl" download="truoc-khi-ky.png">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>' + shinSay(s.after, 'proud') : ''); },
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

  K.day = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = 0, b = this.sum(s, d), all = this.ok(s), i, x, last;
      while (n < s.slots.length && d[n] != null) n++; last = U.last; i = last != null ? last : n;
      x = s.slots[Math.min(i, s.slots.length - 1)]; var low = s.bars.slice().sort(function (m, w) { return b[m[0]] - b[w[0]]; })[0], end = all ? shinSay('Chỉ số thấp nhất của bạn là ' + low[1] + '. ' + s.after, 'proud') + btn('rs', 'Làm lại ngày này', 'btn--link') : ''; var at = last != null || U.at === n || all, h = at ? x.h : (n ? s.slots[n - 1].h : s.from);
      return '<div class="bars">' + s.bars.map(function (k) { var df = last != null ? (x.o[d[last]].e[k[0]] || 0) : 0; return '<div><span>' + k[1] + (df ? ' <i>' + (df > 0 ? '+' : '') + df + '</i>' : '') + '</span><div class="bar bar--' + k[0] + '"><u style="width:' + b[k[0]] * 10 + '%"></u></div></div>'; }).join('') + '</div>' +
        '<h1>' + h + ' giờ' + (at ? '' : ', chuẩn bị đến ' + x.h + ' giờ') + '</h1><div class="ckbox">' + A.clock(h, at ? h : x.h) + '</div>' +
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

  K.field = {
    h: function (s) {
      var v = S.d[s.key], f = find(W.CDKS_FIELDS, v), y = U.y || (flag() ? 6 : 1);
      return head(s) + fieldSel('Ngành', v) + (f ? '<div class="yr"><b id="yn">Năm ' + y + '</b><input type="range" id="rg" min="1" max="6" value="' + y + '" aria-label="Năm làm việc"><div class="yr__x"><span>Năm 1</span><span>Năm 6</span></div><p id="yt"></p><p id="ym"></p></div>' : '') + '<p class="cap">' + esc(s.src) + '</p>';
    },
    w: function (s) {
      var f = find(W.CDKS_FIELDS, S.d[s.key]); on(q('#fs'), 'change', function () { S.d[s.key] = this.value; U.y = 1; flag(0); draw(1); });
      function sh() { var y = +q('#rg').value, b = y > 3; U.y = y; q('#yn').textContent = 'Năm ' + y; q('#yt').textContent = b ? f.b : f.a; q('#ym').textContent = 'Lương khoảng ' + (b ? (f.lb || s.lb) : (f.la || s.la) + (y > 1 ? ' lúc mới vào' : '')); if (y === 6 && !flag()) flag(1); nav(); }
      if (f) { on(q('#rg'), 'input', sh); sh(); }
    }, ok: function (s) { return S.d[s.key] && flag(); }
  };

  /* ================= khung màn hình ================= */
  function steps() { return ACTS[cur.a].steps; }
  function step() { return steps()[cur.s - 1]; }
  function okNow() { var s = step(), k = K[s.k]; return !k.ok || !!k.ok(s); }
  function nav() { var b = q('#nxt'); if (b) b.classList.toggle('wait', !okNow()); }
  function go(h) { if (W.location.hash === h) route(); else W.location.hash = h; }

  function drawAct() {
    var a = ACTS[cur.a], s = step(), n = steps().length;
    D.title = a.t + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<header class="top"><a href="#/" class="ib" aria-label="Về trang chính">' + A.ic('close') + '</a><div class="top__m"><small>Hoạt động ' + cur.a + '. ' + esc(a.t) + '</small><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + cur.s + '"><u style="width:' + cur.s / n * 100 + '%"></u></div></div><span class="top__n">' + cur.s + '/' + n + '</span></header>' +
      '<section class="scr k-' + s.k + '">' + K[s.k].h(s) + extra(s) + '</section><footer class="bot">' + btn('prv', A.ic('back'), 'btn--soft btn--i') + btn('nxt', cur.s === n ? 'Xong' : 'Tiếp') + '</footer>';
    q('#prv').setAttribute('aria-label', 'Quay lại');
    on(q('#prv'), 'click', function () { go(cur.s > 1 ? '#/' + cur.a + '/' + (cur.s - 1) : '#/'); });
    on(q('#nxt'), 'click', function () { if (!okNow()) { say(s.need || 'Bạn làm xong màn này nhé.'); return; } if (cur.s < n) go('#/' + cur.a + '/' + (cur.s + 1)); else { S.done[cur.a] = Date.now(); save(); go('#/' + cur.a + '/xong'); } });
    if (K[s.k].w) K[s.k].w(s); nav();
  }
  /* bản lưu của một mục → chữ để hiện ở màn kết thúc và Sổ của bạn */
  function val(a, key) {
    var s = stepOf(a, key), v = S.d[key]; if (v == null || v === '') return '';
    if (key === 'why') return v.map(function (x) { return x === 'khac' ? (S.d.whyOwn || 'Lý do khác') : find(s.opts, x).t; }).join('; ');
    if (key === 'clear0') return 'Mức ' + (v + 1) + ' trên 5: ' + s.lv[v];
    if (key === 'pf') return [(find(s.opts, v.e) || {}).t, (find(W.CDKS_FIELDS, v.f) || {}).t].filter(Boolean).join('\n');
    if (s.k === 'trade') return v.v ? find(s.opts, v.v).t + (v.w ? '\nVì: ' + v.w : '') : '';
    if (s.k === 'talk') return s.turns.map(function (x, i) { return v[i] == null ? '' : x.ja + '\n→ ' + x.o[v[i]].ja; }).filter(Boolean).join('\n');
    if (s.k === 'offer') return v.map(function (i) { return s.rows[i].l + ': ' + s.rows[i].v; }).join('\n');
    if (s.k === 'two') return s.f.map(function (f) { return v[f.k] ? f.l + ': ' + v[f.k] : ''; }).filter(Boolean).join('\n');
    if (key === 'asked') return s.qs.map(function (x) { return x.ja + '\n' + x.vi; }).join('\n');
    if (key === 'card') return v.map(function (i) { return s.opts[i]; }).join('\n');
    if (key === 'day') return s.slots.map(function (x, i) { return v[i] == null ? '' : x.h + ' giờ: ' + x.o[v[i]].t; }).filter(Boolean).join('\n');
    if (key === 'field') return (find(W.CDKS_FIELDS, v) || {}).t || '';
    return String(v);
  }
  function savedH(a) { return (ACTS[a].saved || []).map(function (x) { var v = val(a, x[0]); return v ? '<div class="sv"><small>' + esc(x[1]) + '</small><p>' + esc(v).replace(/\n/g, '<br>') + '</p></div>' : ''; }).join(''); }
  function drawEnd() {
    var a = ACTS[cur.a], nx = ACTS[cur.a + 1], has = nx && nx.steps;
    D.title = 'Xong hoạt động ' + cur.a + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr end"><div class="end__s">' + A.shin('cheer') + '</div><h1>Xong hoạt động ' + cur.a + '</h1><p class="p">Shin đã lưu những điều này vào Sổ của bạn.</p>' + savedH(cur.a) +
      (a.src ? '<details class="more"><summary>Nguồn của hoạt động này</summary><ul class="ls">' + a.src.map(function (x) { return '<li>' + (x[1] ? '<a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>' : esc(x[0])) + '</li>'; }).join('') + '</ul></details>' : '') + '</section>' +
      '<footer class="bot"><a class="btn btn--soft btn--i" href="#/" aria-label="Về trang chính">' + A.ic('home') + '</a><a class="btn" href="' + (has ? '#/' + (cur.a + 1) + '/1' : '#/') + '">' + (has ? 'Hoạt động ' + (cur.a + 1) : 'Về trang chính') + '</a></footer>';
  }
  function drawHome() {
    D.title = 'Career Design cho Kỹ sư · Proskills';
    var H = W.CDKS_HOME, n = Object.keys(S.done).length, nx = 0, i;
    if (!S.name) {
      APP.innerHTML = '<section class="hero hero--n"><div class="hero__s">' + A.shin('welcome') + '</div><h1>' + esc(H.title) + '</h1><form id="nf"><label for="nm">' + esc(H.askName) + '</label><input id="nm" maxlength="24" autocomplete="given-name" placeholder="Tên của bạn"><button class="btn btn--go">Bắt đầu</button></form></section>';
      on(q('#nf'), 'submit', function (e) { e.preventDefault(); var v = q('#nm').value.trim(); if (!v) { say('Bạn gõ tên để Shin gọi nhé.'); return; } S.name = v; save(); draw(); }); return;
    }
    for (i = 1; i <= TOTAL; i++) if (ACTS[i].steps && !S.done[i]) { nx = i; break; }
    APP.innerHTML = '<div class="home"><div class="hero__t"><span>Proskills · Học phần 2</span><a href="#/so" class="ib" aria-label="Sổ của bạn">' + A.ic('book') + '</a></div><section class="hero"><div class="hero__b"><p class="hero__l">' + esc(H.lab) + '</p><div class="hero__g"><div><h1>' + esc(H.title) + '</h1><p>' + tx(H.hi) + '</p></div><div class="hero__s">' + A.shin(n ? 'cheer' : 'hi') + '</div></div><ol>' + H.qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><div class="prog"><u style="width:' + n / TOTAL * 100 + '%"></u></div><p class="hero__p">Đã xong ' + n + ' trên ' + TOTAL + ' hoạt động</p></div><div class="hero__f">' +
      (nx ? '<a class="btn btn--go" href="#/' + nx + '/' + Math.min(S.pos[nx] || 1, ACTS[nx].steps.length) + '">' + (n || S.pos[nx] ? 'Học tiếp hoạt động ' : 'Bắt đầu hoạt động ') + nx + '</a>' : '<a class="btn btn--go" href="#/so">Xem Sổ của bạn</a>') + '</div></section></div><div class="map">' +
      PARTS.map(function (p) { return '<h2>' + esc(p.t) + '</h2><ol class="acts">' + p.acts.map(function (k) { var a = ACTS[k], r = !!a.steps, dn = S.done[k], c = '<i>' + (dn ? A.ic('check', 20) : k) + '</i><span><b>' + esc(a.t) + '</b><small>' + esc(a.sub) + (r ? ' ·&nbsp;' + a.min + '&nbsp;phút' + (a.lv ? ' ·&nbsp;' + a.lv : '') : '') + '</small></span>'; return '<li class="' + (dn ? 'dn' : '') + (k === nx ? ' cur' : '') + (r ? '' : ' off') + '">' + (r ? '<a href="#/' + k + '/1">' + c + '</a>' : '<div>' + c + '<em>' + esc(H.soon) + '</em></div>') + '</li>'; }).join('') + '</ol>'; }).join('') +
      '</div><p class="foot">Bản chạy thử ' + W.CDKS_VER + '. Bài làm chỉ lưu trên máy này.</p>';
  }
  function drawBook() {
    D.title = 'Sổ của bạn · Career Design cho Kỹ sư'; var t = '', rd = '', i, x;
    for (i = 1; i <= TOTAL; i++) if (ACTS[i].steps) { if (S.done[i]) rd += ACTS[i].steps.map(function (z) { return readsH(z.reads); }).join(''); x = savedH(i); if (x) t += '<h2>Hoạt động ' + i + '. ' + esc(ACTS[i].t) + '</h2>' + x; }
    if (rd) rd = '<h2>Bài đọc thêm</h2>' + rd;
    APP.innerHTML = '<header class="top"><a href="#/" class="ib" aria-label="Về trang chính">' + A.ic('back') + '</a><div class="top__m"><b>Sổ của bạn</b></div></header><section class="scr book">' + (t ? '<p class="p">Những điều ' + tx('[Tên]') + ' đã viết và chọn.</p>' + t + rd : shinSay('Sổ còn trống. Làm xong hoạt động 1, câu trả lời của bạn sẽ nằm ở đây.')) + '<div class="danger">' + btn('wipe', U.w ? 'Bấm lần nữa để xóa hết' : 'Xóa bài làm và học lại từ đầu', 'btn--link') + '</div></section>';
    on(q('#wipe'), 'click', function () { if (!U.w) { U.w = 1; draw(1); return; } S = ST.clear(); S.d.rev = 2; S.d.f = {}; go('#/'); });
  }
  function lastShin() { var l = qa('.scr:not(.k-card3) > .shin, .scr:not(.k-card3) > div > .shin', APP); return l[l.length - 1]; }
  function draw(keep) {
    var y = W.pageYOffset, o = keep && lastShin(), t = o ? o.textContent : '', n, od = keep ? qa('details[open] > summary', APP).map(function (x) { return x.textContent; }) : []; hush();
    cur.v === 'act' ? drawAct() : cur.v === 'end' ? drawEnd() : cur.v === 'so' ? drawBook() : drawHome(); if (od.length) qa('details > summary', APP).forEach(function (x) { if (od.indexOf(x.textContent) >= 0) x.parentNode.open = true; }); W.scrollTo(0, keep ? y : 0);
    /* câu trả lời mới của Shin nằm dưới thanh nút thì cuộn cho thấy */
    n = keep && lastShin(); if (n && n.textContent !== t && n.getBoundingClientRect().bottom > W.innerHeight - 84) n.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }
  function route() {
    var p = (W.location.hash || '#/').slice(2).split('/'), a = +p[0]; U = {}; if (W.speechSynthesis) W.speechSynthesis.cancel();
    if (p[0] === 'so') cur = { v: 'so' };
    else if (ACTS[a] && ACTS[a].steps && S.name) { if (p[1] === 'xong') cur = { v: 'end', a: a }; else { cur = { v: 'act', a: a, s: Math.max(1, Math.min(ACTS[a].steps.length, +p[1] || 1)) }; S.pos[a] = cur.s; save(); } }
    else cur = { v: 'home' };
    draw();
  }
  on(D, 'click', function (e) { var b = e.target.closest && e.target.closest('[data-say]'); if (b) speak(b.getAttribute('data-say')); });
  on(W, 'hashchange', route); route();
})(window, document);
