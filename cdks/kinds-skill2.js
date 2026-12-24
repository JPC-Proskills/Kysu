/* =========================================================
   CDKS · CÁCH CHƠI CỦA GÓC KỸ NĂNG GA 7, 8, 11, 13 VÀ PHẦN TRƯỚC KHI ĐẾN LỚP CỦA HỌC PHẦN 2 (kinds-skill2.js) — ES5, nạp trước engine.js, từ bản 0.19.0.
   look = viết thử hai cây bút, trả lời ba câu, rồi quan sát một món đồ của mình (ga 7) · late = chọn lúc báo trễ, sửa một cuộc gọi (ga 8)
   hint = kéo thanh đoán ý thật của câu nói, sửa câu của mình (ga 11) · peer = thử ba cách góp ý, xem bạn mình sửa bài (ga 13)
   W.CDKS_LOP2 = bốn trang Trước khi đến lớp: bia (ga 7), kh5 (ga 9), tin3 (ga 11), gt60 (ga 13). Chữ nằm ở content-skill2.js.
   ========================================================= */
(function (W, D) {
  'use strict';
  function has(v) { return !!String(v == null ? '' : v).trim(); }

  W.CDKS_MORE7 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, btn = E.btn, shinSay = E.shinSay;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo(sel) { E.save(); E.draw(1); if (sel) E.show(sel); }
    /* câu hỏi chọn một: at = data-..., v = đã chọn, ok = câu đúng */
    function pick(at, z, v) {
      return '<p class="lt">' + esc(z.q) + '</p><div class="opts opts--1">' + z.o.map(function (o, k) { return '<button type="button" class="opt' + (v == null ? '' : k === z.ok ? ' yes' : k === v ? ' non' : ' oth') + '" data-' + at + '="' + k + '"' + (v == null ? '' : ' disabled') + '>' + esc(o) + '</button>'; }).join('') + '</div>';
    }
    function said(z, v) { return shinSay((v === z.ok ? 'Đúng rồi. ' : 'Chưa đúng. ') + z.w, v === z.ok ? 'proud' : 'think'); }

    /* ---------- ga 7. Lưu x.n = số nét đã viết, x.a, x.b, x.o = ba câu trả lời, x.t = { v, a, b, c } món đồ của mình, x.im = ảnh thu nhỏ ---------- */
    var NN = 20; /* viết ít nhất 20 nét, tức là ruột chì xoay nửa vòng */
    function tip(k, n) { /* k = 0: bút thường, mòn một bên. k = 1: Kuru Toga, ruột chì xoay */
      var w = Math.min(n, 40) / 40, c = 9 * w; if (!k) return '<svg viewBox="0 0 130 74" aria-hidden="true"><path d="M44 0h42l-6 26H50z" fill="#C9CFDC"/><path d="M53 26h24v14H53z" fill="#8F99B3"/><path d="M57 40h16v' + (24 - c * 1.2).toFixed(1) + 'l-' + (4 + c).toFixed(1) + ' ' + (4 + c * .5).toFixed(1) + 'q-' + (3 - w * 2).toFixed(1) + ' 1-' + (12 - c).toFixed(1) + '-' + (4 - c * .4 + 2).toFixed(1) + 'z" fill="#2B3040"/></svg>';
      return '<svg viewBox="0 0 130 74" aria-hidden="true"><path d="M44 0h42l-6 26H50z" fill="#BFE3F2"/><path d="M53 26h24v14H53z" fill="#8F99B3"/><path d="M57 40h16v18l-8 12-8-12z" fill="#2B3040"/><g transform="translate(65 13)"><ellipse rx="13" ry="6" fill="#E08A3C"/><g transform="scale(1 .46)"><g class="ktg" transform="rotate(' + n * 9 + ')"><path d="M0 0V-12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M-10 0h.01M10 0h.01M0 10h.01" stroke="#A85C1C" stroke-width="5" stroke-linecap="round"/></g></g></g></svg>';
    }
    K.look = {
      h: function (s) {
        var x = get(s), n = x.n || 0, t = x.t || (x.t = {}), h, me = this;
        h = E.top(s) + E.photo(s.ph) +
          '<section class="pgb" id="lk1"><h2>' + esc(s.wt) + '</h2><p class="cap">' + esc(s.wp) + '</p><div class="ktw">' + [0, 1].map(function (k) { return '<div class="ktb"><b>' + esc(s.pn[k]) + '</b><div id="tp' + k + '">' + tip(k, n) + '</div><svg class="ktb__p" data-pad="' + k + '" viewBox="0 0 130 96" role="img" aria-label="Giấy viết thử: ' + esc(s.pn[k]) + '"><g id="pp' + k + '" fill="none" stroke="#2B3040" stroke-linecap="round" stroke-linejoin="round"></g></svg><small id="ts' + k + '">' + me.st(s, k, n) + '</small></div>'; }).join('') + '</div>' +
          '<button type="button" class="btn btn--soft" id="w10">' + esc(s.wb) + '</button><p class="cap">' + esc(s.wn) + '</p></section>';
        if (n < NN) return h;
        h += '<section class="pgb" id="lq1">' + pick('a', s.q1, x.a) + '</section>'; if (x.a == null) return h;
        h += '<div class="pgt">' + said(s.q1, x.a) + '</div><section class="pgb" id="lq2">' + pick('b', s.q2, x.b) + '</section>'; if (x.b == null) return h;
        h += '<div class="pgt">' + said(s.q2, x.b) + '</div><div class="pgb">' + E.voiceH(s.v) + '</div>' +
          '<section class="pgb"><h2>' + esc(s.kt) + '</h2><ol class="k3">' + s.k3.map(function (z, i) { return '<li><i>' + (i + 1) + '</i><div><b>' + esc(z[0]) + '</b><p>' + esc(z[1]) + '</p></div></li>'; }).join('') + '</ol></section>' +
          '<h2 class="pgb" id="lq3">' + esc(s.q3.t) + '</h2>' + (x.o == null ? E.photo(s.q3.ph) : '') + '<section class="pgt">' + pick('o', s.q3, x.o) + '</section>'; if (x.o == null) return h;
        return h + '<div class="pgt">' + said(s.q3, x.o) + '</div>' +
          '<section class="pgb" id="lk4"><h2>' + esc(s.mt) + '</h2><p class="cap">' + esc(s.mp) + '</p><div class="hbc">' + s.sg.map(function (z) { return '<button type="button" class="cp" data-sg="' + esc(z) + '">' + esc(z) + '</button>'; }).join('') + '</div>' + this.fl(s.f[0], t) + '</section><section class="pgb">' + s.f.slice(1).map(function (z) { return me.fl(z, t); }).join('') + '</section>' +
          '<div class="pgt" id="lim">' + this.im(s, x) + '</div>' + (this.ok(s) ? '<div id="lae">' + shinSay(s.after, 'proud') + '</div>' : '');
      },
      st: function (s, k, n) { var g = n * 9; return k ? (n ? esc(s.pt[1][1]).replace('{d}', '<b>' + g + '</b>') + (n >= 40 ? ', đủ một vòng' : '') : esc(s.pt[1][0])) : esc(s.pt[0][n >= 8 ? 1 : 0]); },
      fl: function (z, t) { return '<label class="fl"><span>' + esc(z[1]) + '</span>' + (z[0] === 'v' ? '<input type="text" maxlength="60" data-t="v" value="' + esc(t.v) + '" placeholder="' + esc(z[2]) + '">' : '<textarea rows="2" maxlength="180" data-t="' + z[0] + '" placeholder="' + esc(z[2]) + '">' + esc(t[z[0]]) + '</textarea>') + '</label>'; },
      im: function (s, x) { return (x.im ? '<img class="phi" src="' + x.im + '" alt="Ảnh món đồ của bạn">' + btn('imx', 'Bỏ ảnh này', 'btn--link') : '<label class="btn btn--soft pick1"><input type="file" accept="image/*" id="imf">' + A.ic('image', 18) + esc(s.im) + '</label>'); },
      w: function (s) {
        var x = get(s), me = this, ln = [];
        function lay(p, w) { /* thêm một nét vào cả hai tờ; nét của bút thường dày dần */
          ln.push([p, w]); if (ln.length > 9) ln.shift();
          [0, 1].forEach(function (k) { q('#pp' + k).innerHTML = ln.map(function (z, i) { return '<path d="' + z[0] + '" stroke-width="' + (k ? 1.7 : z[1]) + '" opacity="' + (.35 + .65 * (i + 1) / ln.length).toFixed(2) + '"/>'; }).join(''); });
        }
        function add() { x.n = Math.min(80, (x.n || 0) + 1); [0, 1].forEach(function (k) { q('#tp' + k).innerHTML = tip(k, x.n); q('#ts' + k).innerHTML = me.st(s, k, x.n); }); }
        function wd() { return (1.7 + Math.min(x.n || 0, 40) * .115).toFixed(2); }
        function done() { E.save(); if (x.n >= NN && !q('#lq1')) { redo(); again(); } E.nav(); }
        function again() { var l = ln; ln = []; l.forEach(function (z) { lay(z[0], z[1]); }); }
        function auto(m) { var i = x.n || 0, a = 12 + i % 3 * 38, y = 14 + Math.floor(i / 3) % 6 * 14; lay('M' + a + ' ' + (y + 5) + 'q8-11 15-2t15-3', wd()); add(); if (m > 1 && q('#pp0')) W.setTimeout(function () { if (q('#pp0')) auto(m - 1); }, E.RM ? 0 : 70); else done(); }
        qa('[data-pad]').forEach(function (g) {
          var p = null, l = 0, lx, ly; function xy(e) { var r = g.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 130, (e.clientY - r.top) / r.height * 96]; }
          on(g, 'pointerdown', function (e) { var z = xy(e); try { g.setPointerCapture(e.pointerId); } catch (er) {} p = 'M' + z[0].toFixed(1) + ' ' + z[1].toFixed(1); l = 0; lx = z[0]; ly = z[1]; e.preventDefault(); });
          on(g, 'pointermove', function (e) { if (!p) return; var z = xy(e), m = Math.abs(z[0] - lx) + Math.abs(z[1] - ly); if (m < 2) return; l += m; p += 'L' + z[0].toFixed(1) + ' ' + z[1].toFixed(1); lx = z[0]; ly = z[1]; });
          function up() { if (p && l > 5) { lay(p, wd()); add(); done(); } p = null; } on(g, 'pointerup', up); on(g, 'pointercancel', function () { p = null; });
        });
        if (q('#pp0')) auto0(); function auto0() { var c = x.n || 0, i; for (i = Math.max(0, c - 8); i < c; i++) { var a = 12 + i % 3 * 38, y = 14 + Math.floor(i / 3) % 6 * 14; lay('M' + a + ' ' + (y + 5) + 'q8-11 15-2t15-3', (1.7 + Math.min(i, 40) * .115).toFixed(2)); } }
        on(q('#w10'), 'click', function () { if (this.disabled) return; this.disabled = true; var b = this; auto(10); W.setTimeout(function () { b.disabled = false; }, E.RM ? 0 : 760); });
        [['a', '#lq1 ~ .pgt .shin'], ['b', ''], ['o', '']].forEach(function (z) { each('[data-' + z[0] + ']', 'click', function (b) { x[z[0]] = +b.getAttribute('data-' + z[0]); redo(); var e = q('#' + { a: 'lq1', b: 'lq2', o: 'lq3' }[z[0]]); while (e && !(e.classList.contains('pgt') && e.querySelector('.shin'))) e = e.nextElementSibling; if (e) E.into(e); }); });
        each('[data-sg]', 'click', function (b) { x.t.v = b.getAttribute('data-sg') + ' '; var i = q('[data-t=v]'); i.value = x.t.v; E.save(); E.nav(); i.focus(); });
        each('[data-t]', 'input', function (b) { x.t[b.getAttribute('data-t')] = b.value; E.save(); E.nav(); });
        each('[data-t]', 'change', function () { if (me.ok(s) && !q('#lae')) redo(); });
        on(q('#imx'), 'click', function () { delete x.im; redo(); });
        on(q('#imf'), 'change', function () {
          var f = this.files && this.files[0], r, u; if (!f) return; r = new W.FileReader(); r.onload = function () { u = new W.Image(); u.onload = function () { var m = Math.min(1, 440 / Math.max(u.width, u.height)), c = D.createElement('canvas'); c.width = Math.round(u.width * m); c.height = Math.round(u.height * m); c.getContext('2d').drawImage(u, 0, 0, c.width, c.height); x.im = c.toDataURL('image/jpeg', .7); redo('.phi'); }; u.onerror = function () { E.say('Khóa học chưa mở được ảnh này. Bạn thử ảnh khác nhé.'); }; u.src = r.result; }; r.readAsDataURL(f);
        });
      },
      ok: function (s) { var x = get(s), t = x.t || {}; return x.n >= NN && x.a != null && x.b != null && x.o != null && has(t.v) && has(t.a) && has(t.b); },
      val: function (s, x) { var t = x.t || {}; return has(t.v) ? t.v.trim() + (has(t.a) ? '\nGiúp bớt khó chịu: ' + t.a : '') + (has(t.b) ? '\nChi tiết: ' + t.b : '') + (has(t.c) ? '\nPhải chịu: ' + t.c : '') : ''; }
    };

    /* ---------- ga 8. Lưu x.s = { lúc đã xem: 1 }, x.c = cuộc gọi đã chọn, x.f = số câu đã sửa đúng, x.e = số lần chọn nhầm ---------- */
    K.late = {
      chat: function (l) { return l.map(function (z) { return '<p class="' + z[0] + '">' + esc(z[1]) + '</p>'; }).join(''); },
      h: function (s) {
        var x = get(s), S = x.s || {}, u = E.U(), n = Object.keys(S).length, t = u.t == null ? null : s.t[u.t], f = x.f || 0, h, me = this, L;
        h = E.top(s) + '<section class="pgb" id="lt1"><p class="lt">' + esc(s.tp) + '</p><div class="tln" role="group" aria-label="Lúc báo tin">' + s.t.map(function (z, i) { return '<button type="button" data-t="' + i + '" class="' + (S[i] ? 'sn' : '') + '" aria-pressed="' + (u.t === i) + '"><i></i><b>' + esc(z[0]) + '</b>' + esc(z[1]) + '</button>'; }).join('') + '</div>' +
          '<ul class="wys" aria-live="polite">' + s.y.map(function (y, i) { var o = !t || i < t[2]; return '<li class="' + (o ? '' : 'x') + '"><i>' + A.ic(o ? 'check' : 'close', 14) + '</i>' + esc(y) + '</li>'; }).join('') + '</ul>' + (t ? '<p class="qbox" id="ltw">' + esc(t[3]) + '</p>' : '') + '</section>';
        if (n < 3) return h;
        h += '<div class="pgb" id="lt2">' + shinSay(s.why, 'proud') + '</div>' + E.voiceH(s.v) +
          '<h2 class="pgb" id="lc1">' + esc(s.ct) + '</h2><p class="cap">' + esc(s.cp) + '</p>' + s.c.map(function (c) { return '<div class="cll"><small>' + A.ic('phone', 16) + esc(c.n) + '</small>' + me.chat(c.l) + '</div>'; }).join('') +
          '<section class="pgt" id="lcq"><p class="lt">' + esc(s.cq) + '</p><div class="row">' + s.c.map(function (c, i) { return '<button type="button" class="opt' + (x.c == null ? '' : i === s.ck ? ' yes' : i === x.c ? ' non' : ' oth') + '" data-c="' + i + '"' + (x.c == null ? '' : ' disabled') + '>' + esc(c.n) + '</button>'; }).join('') + '</div></section>';
        if (x.c == null) return h;
        L = f < s.f.length ? s.f[f] : null;
        h += '<div id="lcw">' + shinSay((x.c === s.ck ? 'Đúng rồi. ' : 'Bạn đọc lại hai cuộc gọi nhé. ') + s.cw[1], x.c === s.ck ? 'proud' : 'think') + '<p class="qbox qbox--n">' + esc(s.cw[0]) + '</p></div>' +
          '<h2 class="pgb" id="lf1">' + esc(s.ft) + '</h2><p class="cap">' + esc(s.fp) + '</p><div class="cll" id="lfc"><small>' + A.ic('phone', 16) + 'Cuộc gọi của An, bản mới</small>' + s.f.slice(0, f).map(function (z) { var o = z[1].filter(function (y) { return y[1]; })[0]; return '<p class="me">' + esc(o[0].replace(/[“”]/g, '')) + '</p><p>' + esc(o[2].replace(/[“”]/g, '')) + '</p>'; }).join('') + (L ? '<p class="me go">' + esc(L[0]) + '…</p>' : '') + '</div>' +
          (L ? '<div class="opts opts--1 pgt" id="lfo">' + L[1].map(function (o, i) { var no = (u.no || {})[i]; return '<button type="button" class="opt' + (no ? ' non' : '') + '" data-f="' + i + '"' + (no ? ' disabled' : '') + '>' + esc(o[0]) + '</button>' + (no && u.la === i ? '<p class="fxr">' + esc(o[2]) + '</p>' : ''); }).join('') + '</div>' : '');
        if (L) return h;
        return h + '<div id="lfe">' + shinSay(s.after, 'proud') + '</div><h2 class="pgb">' + esc(s.jt) + '</h2><p class="cap">' + esc(s.jp) + '</p>' + s.j.map(E.jpH).join('') + E.word(s.word) + '<div class="pgb">' + E.voiceH(s.v2) + '</div>' + btn('re', 'Sửa lại cuộc gọi từ đầu', 'btn--link');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-t]', 'click', function (b) { var i = +b.getAttribute('data-t'); (x.s = x.s || {})[i] = 1; u.t = i; redo('#ltw'); });
        each('[data-c]', 'click', function (b) { x.c = +b.getAttribute('data-c'); redo('#lcw .shin'); });
        each('[data-f]', 'click', function (b) { var i = +b.getAttribute('data-f'), o = s.f[x.f || 0][1][i]; if (o[1]) { x.f = (x.f || 0) + 1; u.no = {}; u.la = null; redo(x.f < s.f.length ? '#lfo' : '#lfe .shin'); } else { x.e = (x.e || 0) + 1; (u.no = u.no || {})[i] = 1; u.la = i; redo('.fxr'); } });
        on(q('#re'), 'click', function () { x.f = 0; u.no = {}; redo(); E.open('#lf1'); });
      },
      ok: function (s) { var x = get(s); return Object.keys(x.s || {}).length >= 3 && x.c != null && x.f === s.f.length; }
    };

    /* ---------- ga 11. Lưu x.g = [số đã kéo cho từng câu], x.b = [câu đã chọn đúng] ---------- */
    K.hint = {
      h: function (s) {
        var x = get(s), g = x.g || [], b = x.b || [], u = E.U(), h, i;
        h = E.top(s);
        h += s.t.slice(0, g.length + 1).map(function (z, k) {
          var v = g[k], o = v != null, hit = o && v >= z.r[0] - 8 && v <= z.r[1] + 8;
          return '<section class="pgb" id="hn' + k + '"><p class="gau__k">Câu ' + (k + 1) + '/' + s.t.length + '</p><div class="hnt"><small>' + esc(z.s) + '</small><div class="hnt__j"><button type="button" class="spk" data-say="' + esc(z.ja) + '" aria-label="Nghe câu này">' + A.ic('sound') + '</button><div><b lang="ja">' + esc(z.ja) + '</b><span lang="ja">' + esc(z.yomi) + '</span><em>' + esc(z.vi) + '</em></div></div></div><p class="lt">' + esc(z.q) + '</p>' +
            '<div class="gau' + (z.u ? ' gau--u' : '') + '"><div class="gau__t">' + (o ? '<u style="left:' + z.r[0] + '%;right:' + (100 - z.r[1]) + '%"></u><s style="left:' + v + '%"></s>' : '') + '</div>' + (o ? '<div style="height:12px"></div>' : '<input type="range" min="0" max="100" value="50" id="gr" aria-label="' + esc(z.q) + '">') + '<div class="gau__l"><span>' + esc(z.l[0]) + '</span><span>' + esc(z.l[1]) + '</span></div></div>' +
            (o ? '<p class="cap">Vạch đậm là chỗ bạn đoán, khung là ý thật.</p>' : btn('gx', 'Xem ý thật', 'btn--soft')) + '</section>' + (o ? '<div class="pgt" id="hr' + k + '">' + shinSay((hit ? 'Bạn đoán khá sát. ' : '') + z.m, hit ? 'proud' : 'think') + '</div><div><p class="lt">Bạn nên hỏi hoặc nói tiếp</p>' + E.jpH(z.d) + '<p class="cap">' + esc(z.w) + '</p></div>' : '');
        }).join('');
        if (g.length < s.t.length) return h;
        for (i = 0; i <= b.length && i < s.b.length; i++) h += (function (z, k) {
          var dn = b[k] != null; return '<section class="pgb" id="hb' + k + '">' + (k ? '' : '<h2>' + esc(s.bt) + '</h2><p class="cap">' + esc(s.bp) + '</p>') + '<div class="hnt"><small>Leader hỏi</small><div class="hnt__j"><button type="button" class="spk" data-say="' + esc(z.q.ja) + '" aria-label="Nghe câu này">' + A.ic('sound') + '</button><div><b lang="ja">' + esc(z.q.ja) + '</b><span lang="ja">' + esc(z.q.yomi) + '</span><em>' + esc(z.q.vi) + '</em></div></div></div><p class="qbox">' + esc(z.y) + '</p><p class="fxr">' + esc(z.h) + '</p></section>' +
            '<section class="pgj" id="ho' + k + '"><p class="lt">' + esc(z.oq) + '</p><div class="opts opts--1">' + z.o.map(function (o, j) { var no = !dn && (u.no || {})[j]; return dn && !o[2] ? '' : '<button type="button" class="opt' + (dn ? ' yes' : no ? ' non' : '') + '" data-b="' + j + '"' + (dn || no ? ' disabled' : '') + '><span lang="ja">' + esc(o[0]) + '</span><br><small>' + esc(o[1]) + '</small></button>' + (dn || (no && u.la === j) ? '<p class="' + (dn ? 'urg__r' : 'fxr') + '">' + esc(o[3]) + '</p>' : ''); }).join('') + '</div></section>';
        })(s.b[i], i);
        return h + (b.length < s.b.length ? '' : '<div class="pgb" id="hae">' + shinSay(s.after, 'proud') + '</div>' + E.word(s.word) + '<div class="pgb">' + E.voiceH(s.v) + '</div>' + btn('re', 'Đoán lại 4 câu', 'btn--link'));
      },
      w: function (s) {
        var x = get(s), u = E.U();
        on(q('#gr'), 'input', function () { u.gv = +this.value; });
        on(q('#gx'), 'click', function () { var k = (x.g = x.g || []).length; x.g.push(+q('#gr').value); redo('#hr' + k + ' .shin'); });
        each('[data-b]', 'click', function (b) { var j = +b.getAttribute('data-b'), k = (x.b = x.b || []).length; if (s.b[k].o[j][2]) { x.b.push(j); u.no = {}; u.la = null; redo('#ho' + k + ' .urg__r'); } else { (u.no = u.no || {})[j] = 1; u.la = j; redo('.fxr:not(section>.qbox+.fxr)'); } });
        on(q('#re'), 'click', function () { x.g = []; redo(); E.open('#hn0'); });
      },
      ok: function (s) { var x = get(s); return (x.g || []).length === s.t.length && (x.b || []).length === s.b.length; }
    };

    /* ---------- ga 13. Lưu x.r = lời góp ý có ích đã chọn, x.i = câu đang góp ý, x.y = { cách đã thử: 1 }, x.g = [câu góp ý, câu nhận góp ý] ---------- */
    K.peer = {
      h: function (s) {
        var x = get(s), u = E.U(), g = x.g || [], z = x.i == null ? null : s.s[x.i], y = x.y || {}, n = Object.keys(y).length, h, rk = s.r.map(function (r) { return r[1]; }).indexOf(1);
        h = E.top(s) + '<section class="pgb" id="pe1"><p class="lt">' + esc(s.rq) + '</p><div class="opts opts--1">' + s.r.map(function (r, i) { var a = (x.rs || {})[i] || x.r != null; return '<button type="button" class="opt' + (a ? (r[1] ? ' yes' : ' non') : '') + '" data-r="' + i + '"' + (a ? ' disabled' : '') + '>' + esc(r[0]) + '</button>' + (a && (x.r != null || u.r === i) ? '<p class="urg__r">' + esc(r[2]) + '</p>' : ''); }).join('') + '</div></section>';
        if (x.r !== rk) return h;
        h += '<section class="pgb" id="pe2"><h2>' + esc(s.st) + '</h2><p class="cap">' + esc(s.sp) + '</p><div class="sen">' + s.s.map(function (t, i) { return '<button type="button" data-i="' + i + '" class="' + (x.i === i ? 'on' : '') + '" aria-pressed="' + (x.i === i) + '"><i>' + (i + 1) + '</i><span>' + esc(t.t) + '</span></button>'; }).join('') + '</div></section>';
        if (!z) return h;
        h += '<section class="pgb" id="pe3"><p class="qbox"><b>Câu của ' + esc(s.nm) + ':</b> ' + esc(z.t) + '</p><p class="lt">' + esc(s.xq) + '</p><div class="opts opts--1">' + z.x.map(function (v, i) { return '<button type="button" class="opt" data-x="' + i + '" aria-pressed="' + (u.x === i) + '">' + (y[i] ? '<i class="okk">' + A.ic('check', 15) + '</i>' : '') + esc(v[0]) + '</button>'; }).join('') + '</div></section>' +
          (u.x == null ? '' : '<div class="v2 pgt" id="pv" role="status"><div class="b"><small>' + esc(s.xl[0]) + '</small>' + esc(z.x[u.x][1]) + '</div><div class="b ' + (u.x === 2 ? 'y' : 'n') + '"><small>' + esc(s.xl[1]) + '</small>' + esc(z.x[u.x][2]) + '</div></div>');
        if (n < 3) return h;
        return h + '<div class="pgb" id="pw2">' + shinSay(s.why, 'proud') + '</div>' + E.voiceH(s.v) +
          '<section class="pgb" id="pe4"><h2>' + esc(s.gt) + '</h2><p class="cap">' + esc(s.gp) + '</p>' + s.g.map(function (l, k) { return '<p class="lt">' + esc(l[0]) + '</p><div class="hbc">' + l[1].map(function (t, i) { return '<button type="button" class="cp" data-g="' + k + '" data-n="' + i + '" aria-pressed="' + (g[k] === i) + '">' + esc(t) + '</button>'; }).join('') + '</div>'; }).join('') + '</section>' +
          (this.ok(s) ? '<div id="pae">' + shinSay(s.after, 'proud') + '</div>' + E.word(s.word) : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-r]', 'click', function (b) { var i = +b.getAttribute('data-r'); if (s.r[i][1]) x.r = i; else (x.rs = x.rs || {})[i] = 1; u.r = i; redo('#pe1 .urg__r'); });
        each('[data-i]', 'click', function (b) { var i = +b.getAttribute('data-i'); if (s.s[i].no) { E.say(s.s[i].no); return; } if (x.i !== i) { x.i = i; x.y = {}; } u.x = null; redo(); E.open('#pe3'); if (!q('#pe3') || q('#pe3').classList.contains('pgh')) E.into(q('#pe3')); });
        each('[data-x]', 'click', function (b) { u.x = +b.getAttribute('data-x'); (x.y = x.y || {})[u.x] = 1; redo('#pv'); });
        each('[data-g]', 'click', function (b) { var h = K.peer.ok(s); (x.g = x.g || [])[+b.getAttribute('data-g')] = +b.getAttribute('data-n'); redo(!h && K.peer.ok(s) ? '#pae .shin' : ''); });
      },
      ok: function (s) { var x = get(s), g = x.g || []; return x.i != null && Object.keys(x.y || {}).length >= 3 && g[0] != null && g[1] != null; },
      val: function (s, x) { var g = x.g || []; return s.g.map(function (l, k) { return g[k] == null ? '' : l[0] + ': ' + l[1][g[k]]; }).filter(Boolean).join('\n'); }
    };
    return K;
  };

  /* ================= bốn trang Trước khi đến lớp của Học phần 2; h = { ta, has, miss, box } lấy từ CDKS_LOP ================= */
  W.CDKS_LOP2 = function (E, L, H) {
    var esc = E.esc, ta = H.ta, miss = H.miss; function d() { return E.S().d; }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
    /* ga 7: trang bìa và món đồ */
    L.bia = {
      pre: function () { return (E.val(7, 'cover') ? '' : miss('Bạn làm trang bìa trước nhé', '#/7/2')) + (E.val(7, 'sk7') ? '' : miss('Bạn làm phần Nhìn đồ Nhật như một kỹ sư trước nhé', '#/7/4')); },
      form: function (c, x) { return this.pre() + ta('s', c.q, x.s, c.ph); },
      blocks: function (c, x) { var t = (d().sk7 || {}).t || {}; return [{ cv: 1 }, { l: c.ap, t: x.s, big: 1 }, { l: 'Món đồ mình đã quan sát', t: t.v, big: 1 }, { ph: (d().sk7 || {}).im }, { l: 'Giúp bớt khó chịu ở chỗ nào', t: t.a }, { l: 'Chi tiết làm được việc đó', t: t.b }, { l: 'Phải chịu điều gì', t: t.c }]; },
      ok: function (x) { return H.has(x.s) && !this.pre(); }, need: 'Bạn làm xong trang bìa, món đồ và viết tiếp một câu nhé.'
    };
    /* ga 9: kế hoạch 5 năm, bản đầu */
    L.kh5 = {
      ms: function () { return E.K.plan5.list(); },
      form: function (c, x) {
        var l = this.ms(), o = []; if (!l.length) return miss('Bạn lập kế hoạch 5 năm ở ga 8 trước nhé', '#/8/2'); l.forEach(function (y) { if (y.n) o = o.concat(y.l); });
        return '<p class="lt">' + esc(c.q) + '</p><div class="hbc">' + o.map(function (t) { return '<button type="button" class="cp" data-s="m" data-v="' + esc(t) + '" aria-pressed="' + (x.m === t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' + ta('h', c.q2, x.h, c.ph2);
      },
      blocks: function (c, x) { return this.ms().map(function (y) { return { l: y.t, t: y.l.join('\n') }; }).concat([{ l: 'Mục tiêu đầu tiên', t: E.val(9, 'goal') }, { l: 'Chỗ mình thấy khó nhất', t: x.m, big: 1 }, { l: 'Câu mình muốn hỏi', t: x.h }]); },
      ok: function (x) { return this.ms().length && H.has(x.m) && H.has(x.h); }, need: 'Bạn chọn mốc khó nhất và viết một câu hỏi nhé.'
    };
    /* ga 11: ba điều, mỗi điều một chuyện thật. x = { o: [tên điều], w0, w1, w2 } */
    L.tin3 = {
      form: function (c, x) {
        var o = x.o || (x.o = []), ev = E.val(10, 'ev10'); if (ev && x.w0 == null) x.w0 = ev;
        return '<p class="cap">' + esc(c.p) + '</p>' + [0, 1, 2].map(function (i) { return '<section class="' + (i ? 'pgb' : '') + '"><p class="lt">Điều thứ ' + ['nhất', 'hai', 'ba'][i] + '</p><div class="hbc hbc--w">' + c.o.map(function (t) { var u = o.indexOf(t), k = u >= 0 && u !== i; return '<button type="button" class="cp" data-m3="' + i + '" data-v="' + esc(t) + '" aria-pressed="' + (o[i] === t) + '"' + (k ? ' disabled' : '') + '>' + esc(t) + '</button>'; }).join('') + '</div>' + ta('w' + i, 'Chuyện thật của bạn', x['w' + i], c.ph[i]) + '</section>'; }).join('');
      },
      blocks: function (c, x) { return [0, 1, 2].map(function (i) { return { l: (i + 1) + '. ' + ((x.o || [])[i] || ''), t: x['w' + i] }; }); },
      w: function (x, dr) { E.each('[data-m3]', 'click', function (b) { (x.o = x.o || [])[+b.getAttribute('data-m3')] = b.getAttribute('data-v'); dr(); }); },
      ok: function (x) { return [0, 1, 2].every(function (i) { return (x.o || [])[i] && H.has(x['w' + i]); }); }, need: 'Bạn chọn đủ 3 điều và viết 3 chuyện nhé.'
    };
    /* ga 13: bài giới thiệu 60 giây và mục tiêu đầu tiên */
    L.gt60 = {
      pre: function () { return (E.val(13, 'pr13') ? '' : miss('Bạn soạn bài giới thiệu trước nhé', '#/13/3')) + (E.val(9, 'goal') ? '' : miss('Bạn viết mục tiêu đầu tiên ở ga 9 trước nhé', '#/9/3')); },
      form: function (c, x) { return this.pre() + '<p class="lt">' + esc(c.q) + '</p><div class="opts opts--1">' + c.o.map(function (t) { return '<button type="button" class="opt" data-s="g" data-v="' + esc(t) + '" aria-pressed="' + (x.g === t) + '">' + esc(t) + '</button>'; }).join('') + '</div>'; },
      blocks: function (c, x) { return [{ l: 'Bài giới thiệu 60 giây', jl: E.val(13, 'pr13') }, { l: 'Mục tiêu đầu tiên', t: E.val(9, 'goal') }, { l: 'Mình muốn được góp ý về', t: x.g, big: 1 }]; },
      ok: function (x) { return H.has(x.g) && !this.pre(); }, need: 'Bạn chọn điều muốn được góp ý nhé.'
    };
  };
})(window, document);
