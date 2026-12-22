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

  K.open = {
    h: function (s) { var o = flag(); return head(s) + '<div class="envbox" id="env">' + A.env(o ? 'open' : 'closed') + '<b class="envto">Gửi ' + tx('[Tên]') + '</b></div>' + (o ? shinSay('Bấm Tiếp để đọc thư nhé.', 'welcome') : btn('go', s.btn, 'btn--soft')); },
    w: function () {
      function open() { if (!flag()) { flag(1); draw(); } }
      on(q('#go'), 'click', open); var x0 = null, el = q('#env');
      on(el, 'pointerdown', function (e) { x0 = e.clientX; try { el.setPointerCapture(e.pointerId); } catch (er) {} }); on(el, 'pointermove', function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 70) { x0 = null; open(); } }); on(el, 'pointerup', function () { x0 = null; });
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
    h: function (s) { return flag() ? '<h1>Đã dán thư</h1><div class="envbox">' + A.env('sealed') + '</div>' + shinSay(s.after, 'proud') + btn('re', 'Viết lại', 'btn--link') : head(s) + '<textarea id="ta" rows="4" maxlength="240" placeholder="' + esc(s.ph) + '" aria-label="' + esc(s.h) + '">' + esc(S.d[s.key]) + '</textarea>' + btn('go', s.btn, 'btn--soft'); },
    w: function (s) { on(q('#ta'), 'input', function () { S.d[s.key] = this.value; save(); }); on(q('#go'), 'click', function () { if (!(S.d[s.key] || '').trim()) { say('Bạn viết một câu trước nhé.'); return; } flag(1); draw(); }); on(q('#re'), 'click', function () { flag(0); draw(); }); },
    ok: function () { return flag(); }
  };

  K.sign = {
    h: function (s) { return head(s) + '<div class="signbox"><canvas id="cv" width="640" height="260" aria-label="Ô ký tên"></canvas><span>Ký vào đây</span></div><div class="row">' + btn('nm', 'Dùng tên của mình', 'btn--soft btn--s') + btn('cl', 'Ký lại', 'btn--link') + '</div>' + word(s.word); },
    w: function (s) {
      var c = q('#cv'), g = c.getContext('2d'), dn = 0, img; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#13343D'; g.fillStyle = '#13343D';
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

  K.flip = {
    h: function (s) { var f = flag() || []; return head(s) + '<div class="flips">' + s.cards.map(function (c, i) { var o = f.indexOf(i) >= 0; return '<button type="button" class="flip' + (o ? ' on' : '') + '" data-i="' + i + '" aria-expanded="' + o + '"><b>' + esc(c.a) + '</b><span>' + (o ? esc(c.b) : 'Bấm để đọc') + '</span></button>'; }).join('') + '</div>' + (f.length === s.cards.length ? shinSay(s.after) : ''); },
    w: function () { each('.flip', 'click', function (b) { var f = (flag() || []).slice(), i = +b.getAttribute('data-i'); if (f.indexOf(i) < 0) f.push(i); flag(f); draw(1); }); },
    ok: function (s) { return (flag() || []).length === s.cards.length; }
  };

  K.join = {
    h: function (s) { var o = flag(), t = function (x, c) { return '<div class="half ' + c + '"><b lang="ja">' + x.ja + '</b><strong>' + esc(x.vi) + '</strong><small>' + esc(x.t) + '</small></div>'; }; return head(s) + '<div class="join' + (o ? ' on' : '') + '" id="jb">' + t(s.a, 'ha') + t(s.b, 'hb') + '</div>' + (o ? shinSay(s.after, 'proud') : btn('go', s.btn, 'btn--soft')); },
    w: function () { if (flag()) return; function g() { flag(1); draw(1); } on(q('#go'), 'click', g); drag(q('.hb'), { lockY: 1, done: function (x, y, dx) { if (dx < -45) { g(); return 1; } }, move: function (x, y, dx) { if (dx < -90) return; } }); },
    ok: function () { return flag(); }
  };

  K.reel = {
    h: function (s) {
      var i = U.r || S.d[s.key + 'I'] || [0, 0, 0]; U.r = i;
      return head(s) + '<div class="reel">' + s.cols.map(function (c, k) { return '<div class="reel__c"><small>' + esc(c.t) + '</small><div class="reel__r"><button type="button" data-k="' + k + '" data-d="-1" aria-label="Trước">' + A.ic('back', 20) + '</button><b data-c="' + k + '">' + esc(c.o[i[k]]) + '</b><button type="button" data-k="' + k + '" data-d="1" aria-label="Sau">' + A.ic('next', 20) + '</button></div></div>'; }).join('') + '</div>' +
        '<p class="sent" id="snt">' + esc(this.t(s, i)) + '</p><div class="row">' + btn('rd', A.ic('dice', 20) + 'Đổi ngẫu nhiên', 'btn--soft btn--s') + btn('kp', 'Giữ câu này', 'btn--s') + '</div><div id="rep">' + (S.d[s.key] ? '<p class="cap">Câu đã giữ: ' + esc(S.d[s.key]) + '</p>' + shinSay(s.after) : '') + '</div>';
    },
    t: function (s, i) { return 'Mình muốn làm ra ' + s.cols[0].o[i[0]] + ' giúp ' + s.cols[1].o[i[1]] + ' bớt ' + s.cols[2].o[i[2]].replace(/^phải /, 'phải ') + '.'; },
    w: function (s) {
      var me = this, tm; function show() { s.cols.forEach(function (c, k) { q('[data-c="' + k + '"]').textContent = c.o[U.r[k]]; }); q('#snt').textContent = me.t(s, U.r); }
      each('.reel__r button', 'click', function (b) { var k = +b.getAttribute('data-k'), n = s.cols[k].o.length; U.r = U.r.slice(); U.r[k] = (U.r[k] + +b.getAttribute('data-d') + n) % n; show(); });
      on(q('#rd'), 'click', function () { var n = 0; clearInterval(tm); tm = setInterval(function () { if (!q('#snt')) { clearInterval(tm); return; } U.r = s.cols.map(function (c) { return Math.floor(Math.random() * c.o.length); }); show(); if (++n > 9) clearInterval(tm); }, 80); });
      on(q('#kp'), 'click', function () { clearInterval(tm); S.d[s.key] = me.t(s, U.r); S.d[s.key + 'I'] = U.r; save(); draw(1); });
    }, ok: function (s) { return S.d[s.key]; }
  };

  K.two = {
    h: function (s) { var d = S.d[s.key] || {}; return head(s) + s.f.map(function (f) { return '<label class="fl">' + esc(f.l) + '<textarea rows="2" maxlength="160" data-k="' + f.k + '" placeholder="' + esc(f.ph) + '">' + esc(d[f.k]) + '</textarea></label>'; }).join(''); },
    w: function (s) { each('textarea', 'input', function (t) { var d = S.d[s.key] || {}; d[t.getAttribute('data-k')] = t.value; S.d[s.key] = d; save(); nav(); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return s.f.every(function (f) { return (d[f.k] || '').trim(); }); }
  };

  K.files = {
    h: function (s) {
      var d = S.d[s.key] || { a: {}, m: [] }, n = s.files.length, i = U.i; if (i == null) { i = 0; while (i < n && d.a[i]) i++; U.i = i = Math.min(i, n - 1); }
      var f = s.files[i], left = s.asks - d.m.length, op = d.m.indexOf(i) >= 0, a = d.a[i], all = this.ok(s);
      return head(s) + '<div class="dots">' + s.files.map(function (x, k) { return '<button type="button" data-i="' + k + '" class="' + (k === i ? 'cur ' : '') + (d.a[k] ? 'has' : '') + '" aria-label="Hồ sơ ' + (k + 1) + '">' + (k + 1) + '</button>'; }).join('') + '</div>' +
        '<div class="file"><small>Hồ sơ ' + (i + 1) + '</small><p>' + esc(f.t) + '</p>' + (op ? '<p class="file__m">' + esc(f.more) + '</p>' : btn('mo', 'Hỏi thêm (còn ' + left + ' lần)', 'btn--soft btn--s')) + (a ? '<span class="stp stp--' + a + '">' + esc(s.opts.filter(function (o) { return o[0] === a; })[0][1]) + '</span>' : '') + '</div>' +
        '<div class="row3">' + s.opts.map(function (o) { return '<button type="button" class="opt" data-v="' + o[0] + '" aria-pressed="' + (a === o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>' +
        (a && !all ? btn('nx', 'Hồ sơ tiếp theo', 'btn--soft') : '') + (all ? shinSay('Bạn đã xét xong 6 hồ sơ. Bấm Tiếp để xem kết quả.', 'proud') : '');
    },
    w: function (s) {
      var d = S.d[s.key] || (S.d[s.key] = { a: {}, m: [] });
      each('.dots button', 'click', function (b) { U.i = +b.getAttribute('data-i'); draw(1); });
      on(q('#mo'), 'click', function () { if (d.m.length >= s.asks) { say('Bạn đã dùng hết 3 lần hỏi thêm.'); return; } d.m.push(U.i); save(); draw(1); });
      each('.row3 .opt', 'click', function (b) { d.a[U.i] = b.getAttribute('data-v'); save(); draw(1); });
      on(q('#nx'), 'click', function () { for (var k = 0; k < s.files.length; k++) if (!d.a[k]) { U.i = k; break; } draw(1); });
    }, ok: function (s) { return Object.keys((S.d[s.key] || { a: {} }).a).length === s.files.length; }
  };

  K.results = {
    h: function (s) {
      var f = stepOf(cur.a, 'files'), d = (S.d.files || { a: {} }).a, nm = function (v) { return f.opts.filter(function (o) { return o[0] === v; })[0]; }, same = f.files.filter(function (x, i) { return d[i] === x.r; }).length;
      return head(s) + '<p class="sent">Bạn quyết định giống ' + same + ' trên 6 hồ sơ.</p>' + f.files.map(function (x, i) { return '<details class="more res"><summary><span class="tag tag--' + x.r + '">' + esc(nm(x.r)[1]) + '</span>' + esc(x.t) + '</summary><p>' + esc(x.more) + '</p><p><b>Lý do:</b> ' + esc(x.why) + '</p><p class="cap">Bạn chọn: ' + (d[i] ? esc(nm(d[i])[1]) : 'chưa chọn') + '</p></details>'; }).join('');
    }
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

  K.pair = { h: function (s) { var c = function (x, col, k) { return '<div class="pr"><div class="pr__i">' + A.people(col, k) + '</div><b>' + esc(x.t) + '</b><p>' + esc(x.d) + '</p></div>'; }; return head(s) + '<div class="pair">' + c(s.a, '#0B6E7F', 'eng') + c(s.b, '#7B8A92', 'cl') + '</div>' + shinSay(s.after, 'curious'); } };

  K.sort = {
    h: function (s) {
      var d = S.d[s.key] || {}, all = this.ok(s), chip = function (x) { return '<button type="button" class="chip' + (U.p === x.v ? ' on' : '') + '" data-v="' + x.v + '">' + esc(x.t) + '</button>'; }, rest = s.items.filter(function (x) { return !d[x.v]; }); if (!U.p && rest.length) U.p = rest[0].v;
      return head(s) + (rest.length ? '<div class="tray"><small>Còn ' + rest.length + ' thẻ</small>' + chip(rest[0]) + '</div>' : '') +
        s.zones.map(function (z) { return '<div class="zone' + (U.p ? ' ready' : '') + '" data-z="' + z[0] + '" role="button" tabindex="0"><b>' + esc(z[1]) + '</b><div>' + s.items.filter(function (x) { return d[x.v] === z[0]; }).map(chip).join('') + '</div></div>'; }).join('') +
        (all ? shinSay(s.after) + '<details class="more" open><summary>Gợi ý của Shin</summary><ul class="ls">' + s.items.map(function (x) { return '<li><b>' + esc(x.t) + ':</b> ' + esc(x.why) + '</li>'; }).join('') + '</ul></details>' : '');
    },
    w: function (s) {
      function put(v, z) { var d = S.d[s.key] || {}; d[v] = z; S.d[s.key] = d; U.p = null; save(); draw(1); }
      qa('.chip', APP).forEach(function (c) { var v = +c.getAttribute('data-v'); drag(c, { tap: function () { U.p = v; draw(1); }, move: function (x, y) { qa('.zone').forEach(function (z) { z.classList.toggle('over', inside(z, x, y)); }); }, done: function (x, y) { var hit = qa('.zone').filter(function (z) { z.classList.remove('over'); return inside(z, x, y); })[0]; if (hit) { put(v, hit.getAttribute('data-z')); return 1; } } }); });
      each('.zone', 'click', function (z, e) { if (e.target.closest('.chip') || !U.p) return; put(U.p, z.getAttribute('data-z')); });
      each('.zone', 'keydown', function (z, e) { if (e.target === z && (e.key === 'Enter' || e.key === ' ') && U.p) { e.preventDefault(); put(U.p, z.getAttribute('data-z')); } });
    }, ok: function (s) { return Object.keys(S.d[s.key] || {}).length === s.items.length; }
  };

  K.change = {
    h: function (s) { var d = S.d[s.key] || {}, it = stepOf(cur.a, s.from).items.filter(function (x) { return s.only.indexOf(x.v) >= 0; }); return head(s) + '<div class="opts opts--1">' + it.map(function (x) { return '<button type="button" class="opt" data-v="' + x.v + '" aria-pressed="' + (d.v === x.v) + '">' + esc(x.t) + '</button>'; }).join('') + '</div><label class="fl">' + esc(s.ph) + '<textarea rows="2" maxlength="200">' + esc(d.w) + '</textarea></label>'; },
    w: function (s) { var d = S.d[s.key] || (S.d[s.key] = {}); each('.opt', 'click', function (b) { d.v = +b.getAttribute('data-v'); d.t = b.textContent; save(); draw(1); }); on(q('textarea', APP), 'input', function () { d.w = this.value; save(); nav(); }); },
    ok: function (s) { var d = S.d[s.key] || {}; return d.v && (d.w || '').trim(); }
  };

  K.win = {
    h: function (s) { var v = S.d[s.key] || 0, o = flag(), i, t = ''; for (i = 1; i <= s.n; i++) t += '<button type="button" data-i="' + i + '" class="' + (i <= (o ? s.ans : v) ? 'on' : '') + '" aria-label="' + i + ' công ty"' + (o ? ' disabled' : '') + '></button>'; return head(s) + '<div class="win">' + t + '</div><p class="sent">' + (o ? 'Bạn đoán ' + v + '. ' : 'Bạn đoán: ' + v + ' công ty') + (o ? esc(s.after) : '') + '</p>' + (o ? '' : btn('go', 'Xem đáp án', 'btn--soft')); },
    w: function (s) { each('.win button', 'click', function (b) { var i = +b.getAttribute('data-i'); S.d[s.key] = S.d[s.key] === i ? i - 1 : i; save(); draw(1); }); on(q('#go'), 'click', function () { if (!S.d[s.key]) { say('Bạn bấm vào ô để đoán trước nhé.'); return; } flag(1); draw(1); }); },
    ok: function () { return flag(); }
  };

  K.card3 = {
    h: function (s) { var l = S.d[s.key] || []; return head(s) + '<div class="opts opts--1">' + s.opts.map(function (t, i) { return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="' + (l.indexOf(i) >= 0) + '">' + esc(t) + '</button>'; }).join('') + '</div>' + (l.length === s.max ? '<img class="cardimg" id="ci" alt="' + esc(s.head + ': ' + l.map(function (i) { return s.opts[i]; }).join(', ')) + '"><a class="btn btn--soft" id="dl" download="truoc-khi-ky.png">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>' + shinSay(s.after, 'proud') : '') + '<details class="more"><summary>' + esc(s.more.t) + '</summary><p>' + esc(s.more.d) + '</p></details>'; },
    w: function (s) { each('.opt', 'click', function (b) { var l = (S.d[s.key] || []).slice(), i = +b.getAttribute('data-i'), k = l.indexOf(i); if (k >= 0) l.splice(k, 1); else { if (l.length >= s.max) { say('Bạn đã chọn 3 điều. Bỏ một điều nếu muốn đổi.'); return; } l.push(i); } S.d[s.key] = l; save(); draw(1); }); if (q('#ci')) { var u = cardPNG(s); q('#ci').src = u; q('#dl').href = u; } },
    ok: function (s) { return (S.d[s.key] || []).length === s.max; }
  };
  function wrap(g, t, x, y, w, lh) { var l = ''; t.split(' ').forEach(function (k) { if (g.measureText(l + k).width > w && l) { g.fillText(l.trim(), x, y); y += lh; l = ''; } l += k + ' '; }); g.fillText(l.trim(), x, y); return y + lh; }
  function cardPNG(s) {
    var c = D.createElement('canvas'), g, y, F = '"Be Vietnam Pro",sans-serif'; c.width = 900; c.height = 900; g = c.getContext('2d');
    g.fillStyle = '#0B5F70'; g.fillRect(0, 0, 900, 900); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 820); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 22);
    g.fillStyle = '#0B5F70'; g.font = '800 50px ' + F; y = wrap(g, s.head, 90, 160, 720, 62) + 50;
    S.d[s.key].forEach(function (i, n) { g.fillStyle = '#0B6E7F'; g.beginPath(); g.arc(118, y - 14, 30, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 32px ' + F; g.textAlign = 'center'; g.fillText(n + 1, 118, y - 3); g.textAlign = 'left'; g.fillStyle = '#16232B'; g.font = '600 40px ' + F; y = wrap(g, s.opts[i], 172, y, 640, 52) + 46; });
    g.fillStyle = '#51636C'; g.font = '600 28px ' + F; g.fillText((S.name || '') + ' · Career Design cho Kỹ sư', 90, 815); return c.toDataURL('image/png');
  }

  K.day = {
    h: function (s) {
      var d = S.d[s.key] || {}, n = 0, b = this.sum(s, d), all = this.ok(s), i, x, last;
      while (n < s.slots.length && d[n] != null) n++; last = U.last; i = last != null ? last : n;
      x = s.slots[Math.min(i, s.slots.length - 1)]; var at = last != null || U.at === n || all, h = at ? x.h : (n ? s.slots[n - 1].h : s.from);
      return '<div class="bars">' + s.bars.map(function (k) { var df = last != null ? (x.o[d[last]].e[k[0]] || 0) : 0; return '<div><span>' + k[1] + (df ? ' <i>' + (df > 0 ? '+' : '') + df + '</i>' : '') + '</span><div class="bar bar--' + k[0] + '"><u style="width:' + b[k[0]] * 10 + '%"></u></div></div>'; }).join('') + '</div>' +
        '<h1>' + h + ' giờ' + (at ? '' : ', chuẩn bị đến ' + x.h + ' giờ') + '</h1><div class="ckbox">' + A.clock(h, at ? h : x.h) + '</div>' +
        (!at ? '<p class="p c">' + esc(s.drag) + ' ' + x.h + ' giờ, hoặc bấm nút.</p>' + btn('mv', 'Đến ' + x.h + ' giờ', 'btn--soft') :
          '<p class="sent">' + esc(x.t) + '</p>' + (last != null ? '<p class="cap">Bạn chọn: ' + esc(x.o[d[last]].t) + '</p>' + shinSay(x.o[d[last]].r) + (all ? shinSay(s.after, 'proud') + btn('rs', 'Làm lại ngày này', 'btn--link') : btn('nx', 'Đi tiếp trong ngày')) :
            all ? shinSay(s.after, 'proud') + btn('rs', 'Làm lại ngày này', 'btn--link') : '<div class="opts opts--1">' + x.o.map(function (o, k) { return '<button type="button" class="opt" data-i="' + k + '">' + esc(o.t) + '</button>'; }).join('') + '</div>'));
    },
    sum: function (s, d) { var b = { t: s.start.t, n: s.start.n, s: s.start.s }; s.slots.forEach(function (x, i) { if (d[i] != null) for (var k in x.o[d[i]].e) b[k] = Math.max(0, Math.min(10, b[k] + x.o[d[i]].e[k])); }); return b; },
    w: function (s) {
      var d = S.d[s.key] || {}, n = 0; while (n < s.slots.length && d[n] != null) n++;
      function go() { U.at = n; draw(1); }
      on(q('#mv'), 'click', go);
      each('.opt', 'click', function (b) { d[n] = +b.getAttribute('data-i'); S.d[s.key] = d; U.last = n; save(); draw(1); });
      on(q('#nx'), 'click', function () { U.last = null; U.at = null; draw(); });
      on(q('#rs'), 'click', function () { S.d[s.key] = {}; U = {}; S.d.keep = null; save(); draw(); });
      if (q('#mv')) { var ck = q('#ck'), hd = q('#ckh'), T = (s.slots[n].h % 12) * 30, dn = 0;
        ck.style.touchAction = 'none'; ck.style.cursor = 'grab';
        on(ck, 'pointerdown', function (e) { dn = 1; try { ck.setPointerCapture(e.pointerId); } catch (er) {} });
        on(ck, 'pointermove', function (e) { if (!dn) return; var r = ck.getBoundingClientRect(), a = (Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI + 360) % 360, df = Math.abs(a - T); hd.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' 110 110)'); if (Math.min(df, 360 - df) < 9) { dn = 0; go(); } });
        on(ck, 'pointerup', function () { dn = 0; }); }
    }, ok: function (s) { var d = S.d[s.key] || {}; return s.slots.every(function (x, i) { return d[i] != null; }); }
  };

  K.keep = {
    h: function (s) { var st = stepOf(5, 'day'), i = st.slots.map(function (x) { return x.h; }).indexOf(s.slot), c = (S.d.day || {})[i], k = S.d[s.key]; return head(s) + '<div class="opts opts--1">' + st.slots[i].o.map(function (o, n) { return '<button type="button" class="opt" data-n="' + n + '" data-s="' + i + '" aria-pressed="' + (k != null && c === n) + '">' + esc(o.t) + (n === (S.d.keep0 == null ? c : S.d.keep0) ? ' <small>(bạn đã chọn)</small>' : '') + '</button>'; }).join('') + '</div>' + (k != null ? shinSay(st.slots[i].o[c].r) : '') + word(s.word); },
    w: function (s) { each('.opt', 'click', function (b) { var i = +b.getAttribute('data-s'), d = S.d.day || (S.d.day = {}); if (S.d.keep0 == null || S.d[s.key] == null) S.d.keep0 = d[i] == null ? +b.getAttribute('data-n') : d[i]; d[i] = +b.getAttribute('data-n'); S.d[s.key] = 1; save(); draw(1); }); },
    ok: function (s) { return S.d[s.key] != null; }
  };

  K.field = {
    h: function (s) {
      var v = S.d[s.key], f = find(s.f, v), y = U.y || (flag() ? 6 : 1);
      return head(s) + '<label class="fl">Ngành<select id="fs"><option value="">Chọn ngành</option>' + s.f.map(function (x) { return '<option value="' + x.v + '"' + (x.v === v ? ' selected' : '') + '>' + esc(x.t) + '</option>'; }).join('') + '</select></label>' + (f ? '<div class="yr"><b id="yn">Năm ' + y + '</b><input type="range" id="rg" min="1" max="6" value="' + y + '" aria-label="Năm làm việc"><div class="yr__x"><span>Năm 1</span><span>Năm 6</span></div><p id="yt"></p><p id="ym"></p></div>' : '') + '<p class="cap">' + esc(s.src) + '</p>';
    },
    w: function (s) {
      var f = find(s.f, S.d[s.key]); on(q('#fs'), 'change', function () { S.d[s.key] = this.value; U.y = 1; flag(0); draw(1); });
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
      '<section class="scr k-' + s.k + '">' + K[s.k].h(s) + '</section><footer class="bot">' + btn('prv', A.ic('back'), 'btn--soft btn--i') + btn('nxt', cur.s === n ? 'Xong' : 'Tiếp') + '</footer>';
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
    if (key === 'want' || key === 'feel') return s.f.map(function (f) { return v[f.k] ? f.l.replace('…', '') + (key === 'feel' ? ': ' : ' ') + v[f.k] : ''; }).filter(Boolean).join('\n');
    if (key === 'asked') return s.qs.map(function (x) { return x.ja + '\n' + x.vi; }).join('\n');
    if (key === 'change') return v.t ? v.t + (v.w ? '\nVì: ' + v.w : '') : '';
    if (key === 'card') return v.map(function (i) { return s.opts[i]; }).join('\n');
    if (key === 'day') return s.slots.map(function (x, i) { return v[i] == null ? '' : x.h + ' giờ: ' + x.o[v[i]].t; }).filter(Boolean).join('\n');
    if (key === 'field') return (find(s.f, v) || {}).t || '';
    return String(v);
  }
  function savedH(a) { return (ACTS[a].saved || []).map(function (x) { var v = val(a, x[0]); return v ? '<div class="sv"><small>' + esc(x[1]) + '</small><p>' + esc(v).replace(/\n/g, '<br>') + '</p></div>' : ''; }).join(''); }
  function drawEnd() {
    var a = ACTS[cur.a], nx = ACTS[cur.a + 1], has = nx && nx.steps;
    D.title = 'Xong hoạt động ' + cur.a + ' · Career Design cho Kỹ sư';
    APP.innerHTML = '<section class="scr end"><div class="end__s">' + A.shin('cheer') + '</div><h1>Xong hoạt động ' + cur.a + '</h1><p class="p">Shin đã lưu những điều này vào Sổ của bạn.</p>' + savedH(cur.a) +
      (a.src ? '<details class="more"><summary>Nguồn của hoạt động này</summary><ul class="ls">' + a.src.map(function (x) { return '<li><a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a></li>'; }).join('') + '</ul></details>' : '') + '</section>' +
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
    APP.innerHTML = '<section class="hero"><div class="hero__t"><span>Proskills · Học phần 2</span><a href="#/so" class="ib" aria-label="Sổ của bạn">' + A.ic('book') + '</a></div><div class="hero__g"><div><h1>' + esc(H.title) + '</h1><p>' + tx(H.hi) + '</p></div><div class="hero__s">' + A.shin(n ? 'cheer' : 'hi') + '</div></div><ol>' + H.qs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      (nx ? '<a class="btn btn--go" href="#/' + nx + '/' + Math.min(S.pos[nx] || 1, ACTS[nx].steps.length) + '">' + (n || S.pos[nx] ? 'Học tiếp hoạt động ' : 'Bắt đầu hoạt động ') + nx + '</a>' : '<a class="btn btn--go" href="#/so">Xem Sổ của bạn</a>') + '<p class="hero__p">Đã xong ' + n + ' trên ' + TOTAL + ' hoạt động</p></section><div class="map">' +
      PARTS.map(function (p) { return '<h2>' + esc(p.t) + '</h2><ol class="acts">' + p.acts.map(function (k) { var a = ACTS[k], r = !!a.steps, dn = S.done[k], c = '<i>' + (dn ? A.ic('check', 20) : k) + '</i><span><b>' + esc(a.t) + '</b><small>' + esc(a.sub) + (r ? ' ·&nbsp;' + a.min + '&nbsp;phút' : '') + '</small></span>'; return '<li class="' + (dn ? 'dn' : '') + (k === nx ? ' cur' : '') + (r ? '' : ' off') + '">' + (r ? '<a href="#/' + k + '/1">' + c + '</a>' : '<div>' + c + '<em>' + esc(H.soon) + '</em></div>') + '</li>'; }).join('') + '</ol>'; }).join('') +
      '</div><p class="foot">Bản chạy thử ' + W.CDKS_VER + '. Bài làm chỉ lưu trên máy này.</p>';
  }
  function drawBook() {
    D.title = 'Sổ của bạn · Career Design cho Kỹ sư'; var t = '', i, x;
    for (i = 1; i <= TOTAL; i++) if (ACTS[i].steps) { x = savedH(i); if (x) t += '<h2>Hoạt động ' + i + '. ' + esc(ACTS[i].t) + '</h2>' + x; }
    APP.innerHTML = '<header class="top"><a href="#/" class="ib" aria-label="Về trang chính">' + A.ic('back') + '</a><div class="top__m"><b>Sổ của bạn</b></div></header><section class="scr book">' + (t ? '<p class="p">Những điều ' + tx('[Tên]') + ' đã viết và chọn.</p>' + t : shinSay('Sổ còn trống. Làm xong hoạt động 1, câu trả lời của bạn sẽ nằm ở đây.')) + '<div class="danger">' + btn('wipe', U.w ? 'Bấm lần nữa để xóa hết' : 'Xóa bài làm và học lại từ đầu', 'btn--link') + '</div></section>';
    on(q('#wipe'), 'click', function () { if (!U.w) { U.w = 1; draw(1); return; } S = ST.clear(); S.d.f = {}; go('#/'); });
  }
  function lastShin() { var l = qa('.scr:not(.k-card3) > .shin, .scr:not(.k-card3) > div > .shin', APP); return l[l.length - 1]; }
  function draw(keep) {
    var y = W.pageYOffset, o = keep && lastShin(), t = o ? o.textContent : '', n; hush();
    cur.v === 'act' ? drawAct() : cur.v === 'end' ? drawEnd() : cur.v === 'so' ? drawBook() : drawHome(); W.scrollTo(0, keep ? y : 0);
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
