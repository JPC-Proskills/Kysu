/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 3 (kinds-p3.js), ga 10 đến 13 — ES5, nạp trước engine.js.
   Cùng cách viết với kinds-p2.js: { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa, val: chữ để hiện trong Sổ }.
   Bài lưu: g10 · pn10 · boss10 · lt10 · ev10 · ear11 · jg11 · ec11 · jp11 · mk12 · mail12 · low12 · tr13 · pr13 · rc13 (chỉ số giây và tự chấm, không lưu tiếng) · aq13.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE3 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay, SRC = W.CDKS_SRC;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function at(b, k) { return b.getAttribute(k); }
    function pc(n) { return String(n).replace('.', ',') + '%'; }
    function fld() { return (d().pf || {}).f || d().field || 'ck'; }
    function area(l, v, ph, k, n) { return '<label class="fl">' + esc(l) + '<textarea rows="' + (n || 2) + '" maxlength="' + (n > 3 ? 500 : 260) + '"' + (k ? ' data-k="' + k + '"' : '') + ' placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function typing(o, k) { each('textarea', 'input', function (t) { o[at(t, 'data-k') || k] = t.value; E.save(); E.nav(); }); }
    function src(k) { var x = SRC[k]; return '<a class="srcl" target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }
    function spk(t, l) { return '<button type="button" class="spk" data-say="' + esc(t) + '" aria-label="' + esc(l || 'Nghe câu này') + '">' + A.ic('sound') + '</button>'; }
    function has(t) { return !!(t || '').trim(); }
    function low(t) { return /^Tiếng Nhật/.test(t) ? 'tiếng Nhật' : t.charAt(0).toLowerCase() + t.slice(1); }

    /* ================= ga 10 ================= */
    /* đoán thứ tự 5 điều rồi so với khảo sát. s.items xếp theo thứ tự thật, s.ord = thứ tự hiện lên màn. Lưu x.l = các điều theo thứ tự học viên đã bấm, x.o = 1 khi đã xem kết quả */
    K.guess5 = {
      h: function (s) {
        var x = get(s), l = x.l || (x.l = []), o, far, hit;
        if (x.o && l.length < s.items.length) x.o = 0; /* bài lưu của bản cũ (đoán bằng thanh trượt) thì xếp lại */
        o = x.o; function off(z) { return Math.abs(l.indexOf(z[0]) - s.items.indexOf(z)); }
        if (o) { far = s.items.slice().sort(function (a, b) { return off(b) - off(a); })[0]; hit = s.items.filter(function (z) { return !off(z); }).length; }
        return head(o ? { h: s.h } : s) + (o ? '<div class="g5 g5--o">' + s.items.map(function (z, i) {
          var k = l.indexOf(z[0]) + 1; return '<div class="g5__r">' + A.pic(z[0], 36) + '<div><p><b>' + (i + 1) + '. ' + esc(z[1]) + '</b><i class="' + (k === i + 1 ? 'y' : '') + '">' + (k === i + 1 ? 'Bạn xếp đúng' : 'Bạn xếp thứ ' + k) + '</i></p><div class="g5__b" role="img" aria-label="' + pc(z[2]) + ' công ty chọn"><u style="width:' + z[2] / s.max * 100 + '%"></u></div><strong>' + pc(z[2]) + '</strong></div></div>';
        }).join('') + '</div>' + shinSay((off(far) ? 'Bạn xếp đúng chỗ ' + hit + '/' + s.items.length + ' điều. Lệch nhiều nhất là ' + low(far[1]) + ': bạn xếp thứ ' + (l.indexOf(far[0]) + 1) + ', thực tế đứng thứ ' + (s.items.indexOf(far) + 1) + '. ' : 'Bạn xếp đúng cả ' + s.items.length + ' điều! ') + s.after, 'wow') + '<div class="qbox" id="g5c"><small>' + esc(s.cmp.t) + '</small><p>' + esc(s.cmp.p) + '</p></div><p class="cap">' + esc(s.src) + '</p>' + btn('re', 'Xếp lại', 'btn--link') :
          '<div class="g5p">' + s.ord.map(function (i) { var z = s.items[i], k = l.indexOf(z[0]) + 1; return '<button type="button" data-k="' + z[0] + '" aria-pressed="' + (k > 0) + '"><i>' + (k || '') + '</i>' + A.pic(z[0], 36) + '<span><b>' + esc(z[1]) + '</b></span></button>'; }).join('') + '</div>' + btn('go', 'Xem kết quả', 'btn--soft'));
      },
      w: function (s) {
        var x = get(s);
        each('.g5p button', 'click', function (b) { var k = at(b, 'data-k'), i = x.l.indexOf(k); if (i >= 0) x.l.splice(i, 1); else x.l.push(k); redo(); });
        on(q('#go'), 'click', function () { if (x.l.length < s.items.length) { E.say(s.need); return; } x.o = 1; E.save(); E.draw(); });
        on(q('#re'), 'click', function () { x.o = 0; x.l = []; E.save(); E.draw(); });
      },
      ok: function (s) { var x = get(s); return !!x.o && (x.l || []).length === s.items.length; }
    };

    /* đọc ít nhất s.min công ty: đọc lời, chọn điều họ nhìn vào trước */
    /* (0.36.0) mỗi công ty một trang, chọn xong thì tự sang công ty tiếp theo. Lời giải thích dồn về trang tổng kết. x.r[i] = điều học viên chọn, x.m = 1 khi muốn nghe thêm các công ty còn lại */
    K.panel = {
      n: function (s, x) { return x.m || s.who.some(function (w, i) { return i >= s.min && x.r[i]; }) ? s.who.length : s.min; },
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), me = this, m = this.n(s, x), u = E.U(), dn = s.who.filter(function (w, i) { return r[i]; }).length >= s.min, tag = function (t) { return s.tags.filter(function (z) { return z[0] === t; })[0]; }, sh = function (z) { return esc(z.n.replace(/^(Xưởng đóng tàu|Công ty) /, '')); }, li = function (a, b) { return '<ul class="co10l">' + s.who.map(function (w, i) { return i >= a && i < b && r[i] ? '<li>' + A.pic(tag(w.t)[2], 34) + '<p><b>' + sh(w) + ': ' + esc(tag(w.t)[1].toLowerCase().replace('tiếng nhật', 'tiếng Nhật')) + '</b>' + esc(w.w) + '</p></li>' : ''; }).join('') + '</ul>'; };
        return head(s) + s.who.slice(0, m).map(function (w, i) {
          var v = r[i];
          return '<section class="' + (i ? 'pgb' : 'pgj') + ' co10" id="pn' + i + '"><article class="pnl"><header><i>' + A.pic(w.pic, 40) + '</i><p><b>' + esc(w.n) + '</b><span lang="ja">' + esc(w.jn) + '</span><small>' + esc(w.r) + '</small></p><em>' + (i + 1) + '/' + m + '</em></header><blockquote><p>“' + esc(w.vi.replace(/[“”]/g, function (c) { return c === '“' ? '‘' : '’'; })) + '”</p>' + E.jaBox(w.ja.replace(/^「(.+?)」/, '『$1』')) + '</blockquote>' +
            '<p class="lt">' + (!v ? 'Họ để ý điều gì trước?' : v === w.t ? 'Đúng rồi.' : 'Họ để ý phần ' + esc(tag(w.t)[1].toLowerCase().replace('tiếng nhật', 'tiếng Nhật')) + ' trước.') + '</p><div class="pnl__q">' + s.tags.map(function (z) { return '<button type="button" data-p="' + i + '" data-t="' + z[0] + '"' + (v ? ' disabled' : '') + ' class="' + (v && z[0] === w.t ? 'ok' : v === z[0] ? 'no' : '') + '">' + A.pic(z[2], 32) + '<b>' + esc(z[1]) + '</b></button>'; }).join('') + '</div>' + (u.p === i ? '<div class="co10b"><i style="animation-duration:' + (v === w.t ? 1.5 : 2.2) + 's"></i></div>' : '') + '</article></section>';
        }).join('') + (!dn ? '<section class="pgb dqx">&nbsp;</section>' : '<section class="pgb co10" id="pnz"><h2>Mỗi công ty để ý một điều khác nhau</h2>' + li(0, s.min) + (m < s.who.length ? btn('mr', 'Nghe thêm ' + (s.who.length - m) + ' công ty nữa', 'btn--soft') : '</section><section class="pgb co10" id="pny"><h2>Các công ty nghe thêm</h2>' + li(s.min, m)) + '<p class="cap">Lời các công ty lấy từ: ' + s.who.map(function (w, i) { return r[i] ? w.s : ''; }).filter(function (k, i, l) { return k && l.indexOf(k) === i; }).map(function (k) { return '<a target="_blank" rel="noopener" href="' + W.CDKS_SRC[k][1] + '">' + esc(W.CDKS_SRC[k][0]) + '</a>'; }).join('; ') + '</p></section>' +
          '<section class="pgb co10" id="pnq"><h2>' + esc(s.q) + '</h2><p class="cap">' + esc(s.after) + '</p><div class="sug sug--u">' + s.who.map(function (z, k) { return !r[k] ? '' : '<button type="button" data-h="' + k + '" aria-pressed="' + (x.h === k) + '">' + esc(z.n) + '</button>'; }).join('') + '</div>' + (x.h != null ? area(s.wl, x.w, s.ph, 'w', 3) : '') + '</section>');
      },
      w: function (s) {
        var x = get(s), u = E.U(), r = x.r, me = this;
        each('.pnl__q button', 'click', function (b) {
          var i = +at(b, 'data-p'), ok = at(b, 'data-t') === s.who[i].t, m, k; if (r[i]) return; r[i] = at(b, 'data-t'); E.snd(ok ? 'ting' : 'tick'); u.p = i; redo(); u.p = null; m = me.n(s, x);
          for (k = i + 1; k < m && r[k]; k++); /* công ty tiếp theo còn chưa chọn, hết thì sang trang tổng kết */
          W.setTimeout(function () { var e = q('#pn' + i), z = q('.co10b'); if (!e || !z || e.classList.contains('pgh') || get(s) !== x) return; E.open(k < m ? '#pn' + k : i < s.min ? '#pnz' : '#pny'); }, ok ? 1500 : 2200);
        });
        on(q('#mr'), 'click', function () { x.m = 1; redo(); for (var k = 0; k < s.who.length && r[k]; k++); E.open('#pn' + k); });
        each('[data-h]', 'click', function (b) { x.h = +at(b, 'data-h'); redo(); E.show('.fl'); }); typing(x, 'w');
      },
      hold: function (s) { var x = get(s), r = x.r || {}, i, l = [], dn = Object.keys(r).length >= s.min; for (i = 0; i < s.min; i++) l.push(['#pn' + i, dn || !!r[i], 'Bạn chọn một điều nhé.', 0]); l.push(['#pnq', x.h != null && has(x.w), x.h == null ? 'Bạn chọn một công ty nhé.' : 'Bạn viết 1 câu nhé.', 0]); return l; },
      ok: function (s) { var x = get(s); return Object.keys(x.r || {}).length >= s.min && x.h != null && has(x.w); },
      val: function (s, x) { return x.h == null ? '' : s.who[x.h].n + '\nCần chuẩn bị: ' + (x.w || ''); }
    };

    /* làm Giám đốc: 3 lượt hỏi, cả 3 ứng viên cùng trả lời */
    K.boss3 = {
      h: function (s) {
        var x = get(s), l = x.q || (x.q = []), full = l.length >= s.max, u = E.U(), z = l[l.length - 1];
        var ppl = '<div class="b3">' + s.who.map(function (w, i) { return '<' + (full ? 'button type="button" data-v="' + i + '" aria-pressed="' + (x.v === i) + '"' : 'div') + ' class="b3c" style="--p:' + w.c + '"><i>' + A.face(w.fc) + '</i><b>' + esc(w.n) + '</b>' + w.f.map(function (f, k) { return '<span' + (k === 2 ? ' class="lv"' : '') + '>' + esc(f) + '</span>'; }).join('') + '</' + (full ? 'button' : 'div') + '>'; }).join('') + '</div>';
        return head(s) + '<p class="cap">' + esc(s.note) + '</p>' + ppl + (x.v != null ? '' : '<p class="b3n">' + (full ? 'Bạn đã hỏi hết số lượt. Bây giờ bạn đọc lại các câu trả lời, rồi chọn 1 người nhé.' : 'Còn ' + (s.max - l.length) + ' lượt hỏi. Bạn sẽ hỏi câu nào?') + '</p>') +
          (full ? '' : '<div class="b3q">' + s.qs.map(function (y, i) { return l.indexOf(i) >= 0 ? '' : '<button type="button" data-q="' + i + '">' + esc(y.q) + '</button>'; }).join('') + '</div>') +
          l.slice().reverse().map(function (i) { var y = s.qs[i]; return '<section class="b3a' + (i === z && !full ? ' new' : '') + '"><h2>' + esc(y.q) + '</h2>' + s.who.map(function (w, k) { return '<p style="--p:' + w.c + '"><b>' + esc(w.n) + '</b>' + esc(y.a[k]) + '</p>'; }).join('') + '<small>' + esc(y.w) + '</small></section>'; }).join('') +
          (full ? '<p class="lt">Bạn chọn ai?</p><div class="b3v">' + s.who.map(function (w, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + (x.v === i) + '">' + esc(w.n) + '</button>'; }).join('') + '</div>' : '') +
          (x.v != null ? '<div id="b3w">' + area('Vì sao bạn chọn ' + s.who[x.v].n + '?', x.w, s.ph, 'w') + (x.o ? '' : btn('se', 'Xem sau này có thể xảy ra chuyện gì', 'btn--soft')) + '</div>' : '') +
          (x.o ? '<div id="b3o"><p class="lt">Vài năm sau, chuyện có thể diễn ra thế này</p>' + s.who.map(function (w, i) { return { w: w, i: i }; }).sort(function (a, b) { return (b.i === x.v) - (a.i === x.v); }).map(function (k) { var me = k.i === x.v, t = '<p class="y">' + esc(s.end[k.i][0]) + '</p><p class="n">' + esc(s.end[k.i][1]) + '</p>'; return me ? '<article class="b3e me" style="--p:' + k.w.c + '"><b>' + esc(k.w.n) + '<em>Bạn chọn</em></b>' + t + '</article>' : '<details class="more b3e" style="--p:' + k.w.c + '"><summary><span>Nếu bạn chọn ' + esc(k.w.n) + '</span></summary>' + t + '</details>'; }).join('') + shinSay(s.after, 'proud') + '<div class="qbox"><small>Ba câu mà bạn chưa hỏi</small><p>' + s.qs.filter(function (y, i) { return l.indexOf(i) < 0; }).map(function (y) { return esc(y.q); }).join('<br>') + '</p></div>' + btn('re', 'Làm lại với câu hỏi khác', 'btn--link') + '</div>' : '');
      },
      w: function (s) {
        var x = get(s);
        each('[data-q]', 'click', function (b) { x.q.push(+at(b, 'data-q')); redo(); E.into(q('.b3a'), { block: 'center', behavior: 'smooth' }); });
        each('[data-v]', 'click', function (b) { var v = +at(b, 'data-v'); if (v !== x.v) x.o = 0; x.v = v; redo(); E.show('#b3w'); });
        on(q('#se'), 'click', function () { if (!has(x.w)) { E.say('Bạn viết lý do trước nhé.'); return; } x.o = 1; redo(); E.into(q('#b3o'), { block: 'start', behavior: 'smooth' }); });
        on(q('#re'), 'click', function () { d()[s.key] = {}; redo(); W.scrollTo(0, 0); }); typing(x, 'w');
      },
      ok: function (s) { var x = get(s); return !!x.o && has(x.w); },
      val: function (s, x) { return x.v == null ? '' : s.who[x.v].n + '. ' + (x.w || '') + '\nCâu đã hỏi: ' + x.q.map(function (i) { return s.qs[i].q; }).join(' '); }
    };

    /* bốn mốc sau khi vào công ty: mỗi mốc một câu đoán, một con số và một người thật */
    K.later = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0; while (n < s.st.length && r[n] != null) n++;
        return head(s) + '<ol class="ltr pgs">' + s.st.map(function (z, i) {
          var o = r[i], b = ''; if (i > n) return '<li class="off"><i></i><b>' + esc(z.y) + '</b></li>';
          if (z.k === 'num') b = o == null ? '<div class="pn4 pn4--3" role="group" aria-label="Bạn đoán bao nhiêu phần trăm">' + z.n.map(function (v) { return '<button type="button" data-g="' + v + '">' + v + '%</button>'; }).join('') + '</div>' : '<div class="ltr__n"><span><em>Lúc tuyển</em><u style="width:' + z.b + '%"></u><b>' + z.b + '%</b></span><span><em>Sau khi vào làm</em><u class="hi" style="width:' + z.a + '%"></u><b>' + pc(z.a) + '</b></span><span><em>Bạn đoán</em><u class="me" style="width:' + o + '%"></u><b>' + o + '%</b></span></div>';
          else b = '<div class="ltr__o">' + z.o.map(function (y, k) { return '<button type="button" data-n="' + i + '" data-o="' + k + '" aria-pressed="' + (o === k) + '"' + (o != null && z.k !== 'dir' ? ' disabled' : '') + ' class="' + (o == null || z.k === 'dir' ? '' : k === z.a ? 'yes' : o === k ? 'non' : '') + '">' + (y[2] ? A.pic(y[2], 34) : '') + '<b>' + esc(y[0]) + '</b>' + (o != null && y[1] ? '<span><u style="width:' + y[1] + '%"></u></span><small>' + pc(y[1]) + ' công ty</small>' : '') + '</button>'; }).join('') + '</div>';
          return '<li class="' + (o == null ? 'cur' : 'dn') + '"><i>' + (o == null ? '' : A.ic('check', 16)) + '</i><b>' + esc(z.y) + '</b><h2>' + esc(z.t) + '</h2><p>' + esc(z.q) + '</p>' + b + (o == null ? '' : '<p class="ltr__w">' + esc(z.w) + '</p>' + src(z.s) + '<details class="more ltr__d"><summary><span>Chuyện thật<small>' + esc(z.p[0]) + '</small></span></summary><p>' + esc(z.p[1]) + '</p>' + src(z.p[2]) + '</details>') + '</li>';
        }).join('') + '</ol>' + (n >= s.st.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) {
        var x = get(s), n = 0; while (n < s.st.length && x.r[n] != null) n++;
        function go(i, v) { x.r[i] = v; redo(); E.show('.dn .ltr__p'); }
        each('[data-g]', 'click', function (b) { go(n, +at(b, 'data-g')); });
        each('[data-o]', 'click', function (b) { go(+at(b, 'data-n'), +at(b, 'data-o')); });
      },
      ok: function (s) { var r = get(s).r || {}; return s.st.every(function (z, i) { return r[i] != null; }); },
      val: function (s, x) { var i = s.st.length - 1, v = (x.r || {})[i]; return v == null ? '' : s.st[i].o[v][0]; }
    };

    /* tự chấm 5 điều theo bằng chứng, viết 1 chuyện thật */
    K.proof = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), all = s.items.every(function (z) { return r[z[0]] != null; }), low = all && s.items.filter(function (z) { return !r[z[0]]; })[0];
        return head(s) + '<div class="prf pgs">' + s.items.map(function (z) { var v = r[z[0]]; return '<div>' + A.pic(z[0], 38) + '<p><b>' + esc(z[1]) + '</b><small>' + esc(z[2]) + '</small></p><span>' + s.lv.map(function (t, i) { return '<button type="button" data-k="' + z[0] + '" data-i="' + i + '" aria-pressed="' + (v === i) + '">' + esc(t) + '</button>'; }).join('') + '</span></div>'; }).join('') + '</div>' +
          (all ? '<section class="pgb" id="pfw">' + area(s.l, x.w, s.ph, 'w', 6) + '<ul class="req req--v" id="rq">' + this.chk(x) + '</ul>' + (low ? '<p class="cap">Bạn chưa có chuyện để kể về phần “' + esc(low[1]) + '”. Bạn chuẩn bị phần này trước nhé, ví dụ: ' + esc(low[2].charAt(0).toLowerCase() + low[2].slice(1)) + '.</p>' : '') + '</section><section class="pgb" id="pfr">' + shinSay(s.after) + '<h2>Hai bài đọc thêm</h2>' + E.reads(s.rd10) + '</section>' : '');
      },
      chk: function (x) { var t = x.w || ''; return [[/\d/.test(t), 'Có con số'], [t.trim().length >= 40, 'Có đủ 3 ý: việc gì, bạn làm phần nào, kết quả ra sao'], [has(t) && !/chăm chỉ|hòa đồng|hoà đồng|nhiệt tình|cầu tiến|cố gắng/i.test(t), 'Không dùng những từ chung chung như chăm chỉ, hòa đồng']].map(function (z) { return '<li class="' + (z[0] ? 'on' : '') + '">' + z[1] + '</li>'; }).join(''); },
      w: function (s) { var x = get(s), me = this; each('.prf button', 'click', function (b) { var n = !q('#pfw'); x.r[at(b, 'data-k')] = +at(b, 'data-i'); redo(); if (n && q('#pfw')) E.show('#pfw'); }); each('textarea', 'input', function (t) { x.w = t.value; q('#rq').innerHTML = me.chk(x); E.save(); E.nav(); }); },
      hold: function (s) { var r = get(s).r || {}; return s.items.map(function (z, i) { return ['.prf>div:nth-child(' + (i + 1) + ')', r[z[0]] != null, 'Bạn chọn một mức cho mục “' + z[1] + '” nhé.']; }); },
      ok: function (s) { var x = get(s); return s.items.every(function (z) { return (x.r || {})[z[0]] != null; }) && has(x.w) && /\d/.test(x.w); },
      val: function (s, x) { return x.w || ''; }
    };

    /* ================= ga 11 ================= */
    /* nhận việc rồi làm theo: chọn chỗ đứng, chọn số, xếp thứ tự, chọn câu trả lời */
    function its(s) { return W.CDKS_EAR[fld()].concat(s.items); }
    function floor(v, pic) {
      function z(i, x, w, t) { return '<g data-z="' + i + '" role="button" tabindex="0" aria-label="' + t + '" class="spt' + (v === i ? ' on' : '') + '"><rect x="' + x + '" y="0" width="' + w + '" height="180" fill="transparent"/><circle cx="' + (x + w / 2) + '" cy="138" r="19" fill="' + (v === i ? '#2C5BC4' : '#fff') + '" stroke="#2C5BC4" stroke-width="3"/><text x="' + (x + w / 2) + '" y="144" font-size="16" font-weight="800" text-anchor="middle" fill="' + (v === i ? '#fff' : '#2C5BC4') + '">' + (i + 1) + '</text></g>'; }
      return '<svg class="flr" viewBox="0 0 340 180"><rect width="340" height="180" rx="16" fill="#E7EDF8"/><rect width="150" height="180" fill="#FBE7E1"/><g transform="translate(26 14) scale(1.5)">' + A.pic(pic, 64).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><rect x="150" width="14" height="180" fill="#FFC93C"/><path d="M150 0h14M150 30l14-14M150 60l14-14M150 90l14-14M150 120l14-14M150 150l14-14M150 180l14-14" stroke="#18203F" stroke-width="2" opacity=".35"/><g transform="translate(226 16) scale(1.2)">' + A.pic('board', 64).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>' + z(0, 0, 122, 'Trong khu nguy hiểm') + z(1, 128, 58, 'Trên vạch vàng') + z(2, 192, 148, 'Ngoài vạch vàng') + '</svg>';
    }
    /* (0.23.0) lời giao việc bằng tiếng Việt: đọc một lần, bấm "Mình nhớ rồi", làm theo; quên thì hỏi lại. Nghe tiếng Nhật là phần thử thêm ở cuối.
       x.r[i] = { h: số lần hỏi lại, e: số lần sai }; máy học bản cũ còn trường n (số lần nghe), không dùng nữa */
    K.ear = {
      h: function (s) {
        var x = get(s), l = its(s), r = x.r || (x.r = []), u = E.U(), n = r.length, i, z, w, b = '', rd;
        if (u.i == null) u.i = Math.min(n, l.length); i = u.i; z = l[i]; w = u.w;
        if (!z) return head({ h: 'Bạn đã xong cả 4 tình huống', p: s.after }) + l.map(function (y) { return y.k === 'spot' ? E.photo(s.ph) : ''; }).join('') + '<h2 class="pgb">Thử nghe bằng tiếng Nhật</h2><p class="cap">Phần này không bắt buộc. Bạn bấm loa để nghe 4 câu vừa rồi, bấm vào chữ Nhật để xem cách đọc.</p><div class="pgj">' + l.map(function (y, k) { var q = r[k] || {}, m = [q.h ? 'hỏi lại ' + q.h + ' lần' : '', q.e ? 'sai ' + q.e + ' lần' : ''].filter(Boolean).join(', '); return '<div class="erd"><small>' + esc(y.t) + (m ? ', ' + m : '') + '</small>' + E.jpH(y) + '</div>' + (k === 1 ? '</div><div class="pgb">' : ''); }).join('') + '</div>' + btn('re', 'Làm lại từ đầu', 'btn--link');
        rd = u.rd || u.ok || z.k === 'rep';
        if (z.k === 'spot') b = floor(w, z.pic); else if (z.k === 'num') b = '<div class="enm' + (z.o[0].length > 6 ? ' enm--t' : '') + '">' + z.o.map(function (o, k) { return '<button type="button" data-p="' + k + '" aria-pressed="' + (w === k) + '">' + o + (z.u ? '<small>' + z.u + '</small>' : '') + '</button>'; }).join('') + '</div>';
        else if (z.k === 'seq') { u.s = u.s || []; b = '<div class="esq">' + z.o.map(function (o, k) { var m = u.s.indexOf(k); return '<button type="button" data-q="' + k + '" aria-pressed="' + (m >= 0) + '">' + A.pic(o[0], 44) + '<b>' + esc(o[1]) + '</b><i>' + (m < 0 ? '' : m + 1) + '</i></button>'; }).join('') + '</div>'; }
        else b = '<div class="opts opts--1">' + z.o.map(function (o, k) { return '<button type="button" class="opt" data-p="' + k + '" aria-pressed="' + (w === k) + '">' + E.oj(o[1], o[0]) + '</button>'; }).join('') + '</div>';
        return head(i || rd ? { h: s.h } : s) + '<div class="stp3">' + l.map(function (y, k) { return '<i class="' + (k < i ? 'dn' : k === i ? 'on' : '') + '"></i>'; }).join('') + '</div><section class="ear"><small>Tình huống ' + (i + 1) + ': ' + esc(z.t) + '</small>' +
          (!rd || z.k === 'rep' ? '<div class="ear__t">' + E.jpH(z) + '</div>' : u.ok ? '' : '<p class="ear__g">Cấp trên dặn xong rồi. Giờ bạn làm theo nhé.</p>') + (rd ? (u.ok || z.k === 'rep' ? '' : '<button type="button" class="cp" id="ea">Hỏi lại</button>') : '') + '</section>' +
          (rd ? '<p class="lt">' + esc(z.q) + '</p>' + b : btn('er', 'Mình nhớ rồi')) +
          (u.ok ? '<div class="qbox qbox--y pgj" id="eo"><p>' + (z.k === 'rep' ? esc(z.o[z.a][2]) : 'Đúng rồi. Bạn nhắc lại để xác nhận: “' + esc(z.rp) + '”') + '</p></div>' + btn('en', i + 1 < l.length ? 'Tình huống tiếp theo' : 'Xem lại cả 4 câu', 'btn--soft pgj') : u.no ? '<div class="qbox qbox--n pgj" id="eo"><p>' + esc(u.no) + '</p></div>' : '');
      },
      w: function (s) {
        var x = get(s), u = E.U(), l = its(s), z = l[u.i];
        function clr() { u.n = u.e = 0; u.ok = u.w = u.no = u.s = u.rd = null; }
        on(q('#re'), 'click', function () { x.r = []; u.i = 0; clr(); redo(); }); if (!z) return;
        function done(v) { var a = z.k === 'seq' ? v.join() === z.a.join() : v === z.a; u.ok = a; if (a) { x.r[u.i] = { h: u.n || 0, e: u.e || 0 }; u.no = null; } else { u.e = (u.e || 0) + 1; u.no = z.k === 'rep' ? z.o[v][2] : typeof z.no === 'string' ? z.no : z.no[v]; } redo(); E.show(a ? '#en' : '#eo'); }
        function pick(v) { if (u.ok) return; u.w = v; done(v); }
        on(q('#er'), 'click', function () { u.rd = 1; E.draw(1); }); on(q('#ea'), 'click', function () { u.rd = null; u.n = (u.n || 0) + 1; u.no = u.w = u.s = null; E.draw(1); });
        each('[data-p]', 'click', function (b) { pick(+at(b, 'data-p')); }); each('[data-z]', 'click', function (b) { pick(+at(b, 'data-z')); }); each('[data-z]', 'keydown', function (b, e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+at(b, 'data-z')); } });
        each('[data-q]', 'click', function (b) { var k = +at(b, 'data-q'), m = u.s.indexOf(k); if (u.ok) return; if (m >= 0) u.s.splice(m); else u.s.push(k); u.no = null; if (u.s.length === z.o.length) { var o = u.s; done(o); if (!u.ok) { u.s = []; E.draw(1); } } else E.draw(1); });
        on(q('#en'), 'click', function () { u.i++; clr(); redo(); E.into(q('h1'), { block: 'start' }); });
      },
      ok: function (s) { return its(s).every(function (z, i) { return (get(s).r || [])[i]; }); }
    };

    /* từ quen, nghĩa lạ: theo ngành của học viên */
    K.jarg = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), l = W.CDKS_JARGON[fld()], n = 0; if (x.f !== fld()) { x.f = fld(); r = x.r = {}; } while (n < l.length && r[n] != null) n++;
        return head(s) + l.map(function (z, i) {
          var v = r[i]; if (i > n) return '';
          return '<article class="jg" id="jg' + i + '"><header>' + spk(z[0]) + '<p><b>“' + esc(z[2]) + '”</b></p><small lang="ja">' + esc(z[0]) + ' (' + esc(z[1]) + ')</small></header><div class="jg__s">' + spk(z[4]) + '<p><b>' + esc(z[8]) + '</b>' + E.jl(z[3], z[4]) + '</p></div><div class="jg__o">' + z[5].map(function (o, k) { return '<button type="button" data-i="' + i + '" data-k="' + k + '"' + (v == null ? '' : ' disabled class="' + (k === z[6] ? 'yes' : k === v ? 'non' : '') + '"') + '>' + esc(o) + '</button>'; }).join('') + '</div>' + (v == null ? '' : '<p class="jgn">' + (v === z[6] ? 'Bạn đoán đúng rồi. ' : '') + esc(z[7]) + '</p>') + '</article>';
        }).join('') + (n >= l.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.jg__o button', 'click', function (b) { var i = +at(b, 'data-i'); x.r[i] = +at(b, 'data-k'); redo(); E.show(q('#jg' + (i + 1)) ? '#jg' + (i + 1) : '.shin'); }); },
      ok: function (s) { var x = get(s), l = W.CDKS_JARGON[fld()]; return x.f === fld() && l.every(function (z, i) { return (x.r || {})[i] != null; }); },
      val: function (s, x) { return x.f ? W.CDKS_JARGON[x.f].map(function (z) { return '“' + z[2] + '” (' + z[0] + ', ' + z[1] + '): ' + z[5][z[6]]; }).join('\n') : ''; }
    };

    /* nghe giao việc rồi ghép câu nhắc lại */
    K.echo = {
      h: function (s) {
        var x = get(s), dn = x.n || 0, u = E.U(), c = u.c || (u.c = []);
        return head(s) + s.items.map(function (z, i) {
          if (i > dn) return ''; var ok = i < dn, l = ok ? z.a : c;
          return '<section class="ech"><small>Lần ' + (i + 1) + '</small><div class="ech__b">' + A.boss(ok ? 'smile' : 'hi') + '<div class="ech__m">' + E.jpH(z) + '</div></div>' +
            (ok ? '' : '<div class="ech__p">' + z.v.map(function (o, k) { return '<div>' + o.map(function (t, m) { return '<button type="button" data-k="' + k + '" data-m="' + m + '" aria-pressed="' + (c[k] === m) + '">' + esc(t) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>') +
            '<div class="ech__y"><p>' + z.v.map(function (o, k) { return l[k] == null ? '<i></i>' : esc(o[l[k]]); }).join(z.end ? ', ' : ' ') + z.ve + (ok ? '<small lang="ja">' + esc(z.p.map(function (o, k) { return o[l[k]]; }).join(z.end ? '、' : ' ') + z.end) + '</small>' : '') + '</p>' + (ok ? spk(z.p.map(function (o, k) { return o[l[k]]; }).join('、') + z.end) : '') + '</div>' +
            (ok ? '<div class="ech__r"><b>' + esc(z.okv) + '</b><span lang="ja">' + esc(z.ok) + '</span></div>' : (u.no ? '<div class="qbox qbox--n" id="ecn"><p>' + esc(u.no) + '</p></div>' : '') + btn('ec', 'Nói lại câu này', 'btn--soft')) + '</section>';
        }).join('') + (dn >= s.items.length ? shinSay(s.after, 'proud') + this.wd(s.word) : '');
      },
      wd: function (w) { return E.word(w); },
      w: function (s) {
        var x = get(s), u = E.U(), z = s.items[x.n || 0]; if (!z) return;
        each('.ech__p button', 'click', function (b) { u.c[+at(b, 'data-k')] = +at(b, 'data-m'); u.no = null; E.draw(1); });
        on(q('#ec'), 'click', function () {
          var bad = z.p.filter(function (o, k) { return u.c[k] !== z.a[k]; }), part = ['bản vẽ', 'số lượng', 'giờ']; if (z.p.some(function (o, k) { return u.c[k] == null; })) { E.say('Bạn chọn đủ các phần nhé.'); return; }
          if (bad.length) u.no = z.no || 'Cấp trên nói: “Không phải đâu.” (いいえ、違います。) Bạn xem lại ' + (bad.length === z.p.length ? 'cả câu' : z.p.map(function (o, k) { return u.c[k] !== z.a[k] ? 'phần “' + part[k] + '”' : ''; }).filter(Boolean).join(' và ')) + ' nhé.'; else { x.n = (x.n || 0) + 1; u.c = []; u.no = null; E.speak(z.ok); }
          redo(); E.show(bad.length ? '#ecn' : '.ech:last-of-type');
        });
      },
      ok: function (s) { return (get(s).n || 0) >= s.items.length; }
    };

    /* tự chấm 5 việc, vẽ thành hình 5 cạnh */
    K.radar = {
      svg: function (s, r) {
        var n = s.items.length, P = function (i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [(160 + Math.cos(a) * v).toFixed(1), (112 + Math.sin(a) * v).toFixed(1)]; }, ring = function (v) { return s.items.map(function (z, i) { return P(i, v).join(','); }).join(' '); };
        return '<svg class="rdr" viewBox="0 0 320 226" role="img" aria-label="Hình thể hiện điểm bạn tự chấm cho 5 việc">' + [84, 63, 42, 21].map(function (v, i) { return '<polygon points="' + ring(v) + '" fill="' + (i % 2 ? '#fff' : '#EEF3FC') + '" stroke="#C3CEE6"/>'; }).join('') + '<polygon points="' + s.items.map(function (z, i) { return P(i, r[z.v] == null ? 0 : 21 + r[z.v] * 21).join(','); }).join(' ') + '" fill="#2C5BC4" fill-opacity=".28" stroke="#2C5BC4" stroke-width="3" stroke-linejoin="round"/>' + s.items.map(function (z, i) { var p = P(i, 100); return '<g transform="translate(' + (p[0] - 14) + ' ' + (p[1] - 14) + ') scale(.44)">' + A.pic(z.pic, 64).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>'; }).join('') + '</svg>';
      },
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), all = s.items.every(function (z) { return r[z.v] != null; }), mn = all && Math.min.apply(null, s.items.map(function (z) { return r[z.v]; })), p = x.p && E.find(s.items, x.p);
        return head(s) + this.svg(s, r) + '<div class="rdl">' + s.items.map(function (z) { var v = r[z.v]; return '<div>' + A.pic(z.pic, 34) + '<p><b>' + esc(z.t) + '</b><small>' + (v == null ? 'Bạn bấm vào số để chấm nhé' : esc(s.lv[v])) + '</small></p><span>' + s.lv.map(function (t, i) { return '<button type="button" data-v="' + z.v + '" data-i="' + i + '" aria-pressed="' + (v === i) + '" aria-label="' + esc(z.t + ': ' + t) + '">' + (i + 1) + '</button>'; }).join('') + '</span></div>'; }).join('') + '</div>' +
          (all ? '<p class="lt" id="rq5">' + esc(s.q) + '</p><div class="sug sug--u">' + s.items.map(function (z) { return '<button type="button" data-p="' + z.v + '" aria-pressed="' + (x.p === z.v) + '">' + esc(z.t) + '</button>'; }).join('') + '</div>' + (p ? '<div class="qbox" id="rp5"><small>Cách tập</small><p>' + esc(p.d) + '</p></div>' + shinSay(r[p.v] > mn ? 'Bạn chọn việc này, dù có việc khác bạn tự chấm thấp hơn. Nếu việc này gần với công việc của bạn hơn thì chọn như vậy là hợp lý. ' + s.after : s.after) : '') : '');
      },
      w: function (s) { var x = get(s); each('.rdl button', 'click', function (b) { x.r[at(b, 'data-v')] = +at(b, 'data-i'); redo(); }); each('[data-p]', 'click', function (b) { x.p = at(b, 'data-p'); redo(); E.show('#rp5'); }); },
      ok: function (s) { var x = get(s); return !!x.p && s.items.every(function (z) { return (x.r || {})[z.v] != null; }); },
      rev: function (s) { return !!get(s).p; },
      val: function (s, x) { var p = x.p && E.find(s.items, x.p); return p ? p.t + '\nCách tập: ' + p.d : ''; }
    };

    /* ================= ga 12 ================= */
    K.marks = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0, me = s; while (n < s.items.length && r[n] != null) n++;
        return head(s) + s.items.map(function (z, i) {
          if (i > n) return ''; var t = z.p[0] + z.p[1] + z.p[2], ok = t >= me.sum && z.p.every(function (v) { return v >= me.min; }), v = r[i];
          return '<article class="mk3' + (v == null ? '' : ' dn') + '" id="mk' + i + '"><header><small>Kỳ thi năng lực tiếng Nhật N3</small><b>' + esc(z.n) + '</b>' + (v == null ? '' : '<em class="' + (ok ? 'y' : 'n') + '">' + (ok ? 'ĐẬU' : 'TRƯỢT') + '</em>') + '</header><div class="mk3__p">' + z.p.map(function (p, k) { return '<div><small>' + esc(me.cols[k]) + '</small><i><u style="width:' + p / 60 * 100 + '%"' + (v != null && p < me.min ? ' class="lo"' : '') + '></u></i><b>' + p + '<small>/60</small></b></div>'; }).join('') + '</div>' +
            (v == null ? '<div class="mk3__b"><button type="button" data-i="' + i + '" data-v="1">Đậu</button><button type="button" data-i="' + i + '" data-v="0">Trượt</button></div>' : '<p>' + (!!v === ok ? 'Bạn chấm đúng rồi. ' : 'Bạn chấm chưa đúng. ') + esc(z.w || 'Tổng vừa đúng 95 điểm, và phần nào cũng từ 19 điểm trở lên. Vậy là đủ điều kiện đậu.') + '</p>') + '</article>';
        }).join('') + (n >= s.items.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.mk3__b button', 'click', function (b) { var i = +at(b, 'data-i'); x.r[i] = +at(b, 'data-v'); redo(); E.show(q('#mk' + (i + 1)) ? '#mk' + (i + 1) : '.shin'); }); },
      ok: function (s) { var r = get(s).r || {}; return s.items.every(function (z, i) { return r[i] != null; }); }
    };

    /* mở lại lời nhắn viết ở ga 1 */
    K.mail = {
      h: function (s) {
        var x = get(s), t = d().letter, w = (d().why || []).map(function (v) { var f = E.stepOf(1, 'why'), o = f && f.opts && E.find(f.opts, v); return o ? o.t : v === 'khac' ? d().whyOwn : ''; }).filter(Boolean);
        if (!has(t)) { x.o = 1; return head({ h: s.h, p: 'Ở ga 1, bạn chưa viết lời nhắn. Không sao, bạn viết ngay ở đây nhé.' }) + area('Lời nhắn cho mình vào lúc nản', x.w, s.ph, 'w'); }
        if (!x.o) return head(s) + '<button type="button" class="mlb" id="mo">' + A.env('sealed') + '<b>Bấm để mở</b></button>';
        return head(s) + '<div class="mlp"><small>Lời nhắn bạn viết ở ga 1</small><p>' + esc(t) + '</p>' + (w.length ? '<small>Lý do bạn chọn đi Nhật</small><p class="mlp__w">' + w.map(esc).join('<br>') + '</p>' : '') + '<i>' + esc(E.S().name) + '</i></div>' + area(s.l, x.w, s.ph, 'w');
      },
      w: function (s) { var x = get(s); on(q('#mo'), 'click', function () { x.o = 1; redo(); q('.mlp').classList.add('in'); }); typing(x, 'w'); },
      ok: function (s) { var x = get(s); return !!x.o && has(x.w); },
      val: function (s, x) { return x.w || ''; }
    };

    /* khi ... thì ... và nhắn ... ; lưu thành ảnh */
    K.ifthen = {
      ok: function (s) { var x = get(s); return x.a != null && x.b != null && has(x.n) && !this.no(s, x); },
      hold: function (s) { var x = get(s); return [['[data-a]', x.a != null, 'Bạn chọn một dấu hiệu nhé.', 1], ['[data-b]', x.b != null, 'Bạn chọn một việc nhỏ nhé.', 1], ['#ifi', has(x.n), 'Bạn viết tên một người để nhắn nhé.']]; },
      no: function (s, x) { return x.a != null && x.b != null && (s.bad[x.a] || []).indexOf(x.b) >= 0 ? s.badt[x.a] : ''; },
      card: function (s, x) { return '<div class="ift"><small>Khi</small><p' + (x.a == null ? ' class="e"' : '') + '>' + (x.a == null ? '…' : esc(s.a[x.a].replace(/^Mình/, 'mình').replace(/^Điểm/, 'điểm'))) + '</p><small>thì mình sẽ</small><p' + (x.b == null ? ' class="e"' : '') + '>' + (x.b == null ? '…' : esc(s.b[x.b])) + '</p><small>và nhắn cho</small><p id="ifn"' + (has(x.n) ? '' : ' class="e"') + '>' + (esc(x.n) || '…') + '</p></div>'; },
      h: function (s) {
        var x = get(s), n = this.no(s, x), g = function (l, k) { return '<div class="sug sug--u">' + l.map(function (t, i) { return '<button type="button" data-' + k + '="' + i + '" aria-pressed="' + (x[k] === i) + '">' + esc(t.charAt(0).toUpperCase() + t.slice(1)) + '</button>'; }).join('') + '</div>'; };
        return head(s) + this.card(s, x) + '<p class="lt">1. Bạn hay gặp dấu hiệu nào nhất?</p>' + g(s.a, 'a') + '<p class="lt">2. Một việc nhỏ mà bạn làm được ngay</p>' + g(s.b, 'b') + (n ? '<div class="qbox qbox--n" id="ifb"><p>' + esc(n) + '</p></div>' : '') + '<label class="fl">3. ' + esc(s.l) + '<input type="text" maxlength="30" id="ifi" value="' + esc(x.n) + '" placeholder="' + esc(s.ph) + '"></label><div id="ifg">' + (this.ok(s) ? this.end(s) : '') + '</div><div id="io"></div>';
      },
      end: function (s) { return shinSay(s.after, 'proud') + btn('im', 'Tạo ảnh để gửi', 'btn--soft'); },
      w: function (s) {
        var x = get(s), me = this;
        function img() { on(q('#im'), 'click', function () { var p = me.png(s, x); q('#io').innerHTML = '<img class="cardimg" alt="Kế hoạch cho ngày nản" src="' + p + '"><a class="btn btn--soft" download="ngay-nan.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); }); }
        each('[data-a]', 'click', function (b) { x.a = +at(b, 'data-a'); redo(); }); each('[data-b]', 'click', function (b) { x.b = +at(b, 'data-b'); redo(); if (me.no(s, x)) E.show('#ifb'); });
        on(q('#ifi'), 'input', function () { var o = !!q('#im'); x.n = this.value; q('#ifn').textContent = x.n || '…'; q('#ifn').className = has(x.n) ? '' : 'e'; E.save(); if (me.ok(s) !== o) { q('#ifg').innerHTML = o ? '' : me.end(s); img(); } E.nav(); }); img();
      },
      png: function (s, x) {
        var c = document.createElement('canvas'), g = c.getContext('2d'), F = '"Be Vietnam Pro",sans-serif', I = 'Inter,' + F, y = 190; c.width = 900; c.height = 900;
        g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 900); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 820); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 20); g.fillStyle = '#4A5275'; g.font = '600 26px ' + I; g.fillText('Kế hoạch cho ngày nản của ' + (E.S().name || 'mình'), 90, 122);
        function b(l, t) { var w = t.split(' '), ln = ''; g.fillStyle = '#2149A6'; g.font = '700 28px ' + F; g.fillText(l, 90, y); y += 54; g.fillStyle = '#18203F'; g.font = '700 42px ' + F; w.forEach(function (k) { if (g.measureText(ln + k).width > 700) { g.fillText(ln, 90, y); y += 54; ln = ''; } ln += k + ' '; }); g.fillText(ln, 90, y); y += 78; }
        b('Khi', s.a[x.a]); b('thì mình sẽ', s.b[x.b]); b('và nhắn cho', x.n.trim()); g.fillStyle = '#4A5275'; g.font = '600 22px ' + I; g.fillText('Career Design cho Kỹ sư', 90, 826); return c.toDataURL('image/png');
      },
      val: function (s, x) { return x.b == null || x.a == null ? '' : 'Khi: ' + s.a[x.a] + '\nThì: ' + s.b[x.b] + '\nNhắn cho: ' + (x.n || ''); }
    };

    /* ================= ga 13 ================= */
    K.trim = {
      st: function (s) { var x = get(s), c = x.c || (x.c = {}), t = 0, k = {}; s.items.forEach(function (z, i) { if (!c[i]) { t += z.s; if (z.k) k[z.k] = 1; } }); return { t: t, k: k, miss: s.keys.filter(function (y) { return !k[y[0]]; }) }; },
      ok: function (s) { var a = this.st(s); return a.t <= s.max && !a.miss.length; },
      h: function (s) {
        var x = get(s), a = this.st(s), c = x.c, u = E.U(), z = u.l != null && c[u.l] && s.items[u.l], ok = this.ok(s), mx = 100;
        return head(s) + '<div class="trm"><div class="trm__t' + (a.t > s.max ? ' no' : ' ok') + '"><b>' + a.t + ' giây</b><span><u style="width:' + Math.min(100, a.t / mx * 100) + '%"></u><em style="left:' + s.max / mx * 100 + '%"></em></span></div><ul>' + s.keys.map(function (y) { return '<li class="' + (a.k[y[0]] ? 'on' : '') + '">' + esc(y[1]) + '</li>'; }).join('') + '</ul></div>' + '<div class="trl pgs">' + s.items.map(function (y, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + !!c[i] + '" class="' + (c[i] ? 'cut' : '') + '"><span>' + esc(y.t) + '</span><i>' + (c[i] ? 'Đã bỏ' : y.s + ' giây') + '</i></button>' + (z && u.l === i ? '<p class="trl__w ' + (y.k && !a.k[y.k] ? 'no' : '') + '">' + esc(y.k ? (a.k[y.k] ? 'Bỏ câu này được, vì vẫn còn một câu khác nói về ý này.' : s.miss[y.k]) : y.w) + '</p>' : ''); }).join('') + '</div>' + (ok ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s), me = this; each('.trl button', 'click', function (b) { var i = +at(b, 'data-i'), o = me.ok(s); x.c[i] = x.c[i] ? 0 : 1; E.U().l = i; redo(); if (!o && me.ok(s)) E.show('.shin'); }); }
    };

    /* bài tự giới thiệu tiếng Nhật */
    var YR = { 1: ['1年', 'いちねん', '1 năm'], 2: ['2年', 'にねん', '2 năm'], 3: ['3年', 'さんねん', '3 năm'], 4: ['4年', 'よねん', '4 năm'], 5: ['5年', 'ごねん', '5 năm'] };
    function yopt() { var e = (d().pf || {}).e; return e === 'new' ? [] : e === 'y2' ? [1, 2] : [3, 4, 5]; }
    function yrs() { var l = yopt(), y = (d().pr13 || {}).y; return l.length ? YR[l.indexOf(y) >= 0 ? y : l[0]] : null; }
    /* kỳ thi đã chọn ở ga 9; chưa chọn thì là N3 tháng 7 */
    function exam(t) {
      var z = (d().pace || {}).set || {}, q = String(z.t || '').split('/'), m = +q[1] === 12, n2 = z.g === 'n2';
      return t.replace('{m}', m ? '12月' : '7月').replace('{mk}', m ? 'じゅうにがつ' : 'しちがつ').replace('{mv}', 'Tháng ' + (m ? 12 : 7) + (q[2] ? '/' + q[2] : ' này')).replace('{gk}', n2 ? 'エヌに' : z.g === 'n4' ? 'エヌよん' : 'エヌさん').replace('{g}', n2 ? 'N2' : z.g === 'n4' ? 'N4' : 'N3');
    }
    /* chuyên ngành đã chọn ở bài giới thiệu; phần tử thứ tư là ngành để lấy câu mẫu */
    function major(s) { var f = s.field[fld()], x = d()[s.key] || {}; return f[3] ? f[3][x.m] || f[3][0] : f; }
    /* câu riêng cho học viên từng là Teamleader, rồi đến câu riêng cho ngành; giá trị là chuỗi thì dùng chung câu với ngành đó */
    function mine(o, s) { var m = o && o[3], v; if (!m) return o; v = (d().pf || {}).e === 'lead' && m.lead || m[major(s)[3] || fld()]; return (typeof v === 'string' ? m[v] : v) || o; }
    function introLines(s) {
      var x = d()[s.key] || {}, f = major(s), y = yrs() || ['1年', 'いちねん', '1 năm'], n = E.S().name || 'ミン', l = [{ ja: 'はじめまして。' + n + 'と 申します。', yomi: 'はじめまして。' + n + 'と もうします。', vi: 'Rất vui được gặp anh chị. Em tên là ' + n + '.' }, { ja: '専門は ' + f[0] + 'です。', yomi: 'せんもんは ' + f[1] + 'です。', vi: 'Chuyên ngành của em là ' + f[2] + '.' }];
      s.parts.forEach(function (p, i) { var o = mine(p.o[(x.p || {})[i]], s); if (o) l.push({ ja: exam(o[0].replace('{y}', y[0])), yomi: exam(o[1].replace('{yk}', y[1])), vi: exam(o[2].replace('{yv}', y[2])) }); });
      l.push({ ja: 'どうぞ よろしく お願いします。', yomi: 'どうぞ よろしく おねがいします。', vi: 'Rất mong được anh chị giúp đỡ.' }); return l;
    }
    function secs(l) { return Math.round(l.reduce(function (n, z) { return n + z.yomi.replace(/[\s、。]/g, '').length / 4.2 + .8; }, 0)); }
    K.intro = {
      ok: function (s) { var p = get(s).p || {}; return s.parts.every(function (z, i) { return p[i] != null; }); },
      h: function (s) {
        var x = get(s), p = x.p || (x.p = {}), u = E.U(), y = yrs(), l = introLines(s), me = this, ev = (d().ev10 || {}).w, a = u.a; if (a == null) { for (a = 0; a < s.parts.length && p[a] != null; a++); u.a = a; }
        return head(s) + (has(ev) ? '<div class="qbox"><small>Chuyện thật bạn đã viết ở ga 10</small><p>' + esc(ev) + '</p></div>' : '') + (s.field[fld()][3] ? '<div class="yrs"><span>Chuyên ngành</span>' + s.field[fld()][3].map(function (z, i) { return '<button type="button" class="cp" style="width:auto;padding:0 14px" data-mj="' + i + '" aria-pressed="' + (z === major(s)) + '">' + esc(z[2].charAt(0).toUpperCase() + z[2].slice(1)) + '</button>'; }).join('') + '</div>' : '') + (yopt().length ? '<div class="yrs"><span>Bạn đã đi làm mấy năm?</span>' + yopt().map(function (k) { return '<button type="button" class="cp" data-y="' + k + '" aria-pressed="' + (y === YR[k]) + '">' + k + (k === 5 ? '+' : '') + '</button>'; }).join('') + '</div>' : '') + s.parts.map(function (z, i) {
          var o = mine(z.o[p[i]], s); if (i !== a) return '<button type="button" class="inr' + (o ? ' dn' : '') + '" data-a="' + i + '"><i>' + (o ? A.ic('check', 16) : i + 1) + '</i><span><b>' + esc(z.t) + '</b>' + (o ? '<small>' + esc(exam(o[2].replace('{yv}', y ? y[2] : '1 năm'))) + '</small>' : '') + '</span></button>';
          return '<section class="ino" id="ino"><h2>' + (i + 1) + '. ' + esc(z.t) + '</h2>' + z.o.map(function (o, k) { o = mine(o, s); if (/\{y\}/.test(o[0]) && !y) return ''; return '<button type="button" data-i="' + i + '" data-k="' + k + '" aria-pressed="' + (p[i] === k) + '"><b>' + esc(exam(o[2].replace('{yv}', y ? y[2] : ''))) + '</b></button>'; }).join('') + '</section>';
        }).join('') + (me.ok(s) ? '<div class="ins13" id="scr13"><header><b>Bài của bạn</b><em>khoảng ' + secs(l) + ' giây</em></header>' + l.map(function (z) { return '<p>' + esc(z.vi) + '</p>'; }).join('') + '</div>' + shinSay(s.warn, 'curious') + '<div class="ins13 ins13--j pgb"><header><b>Bản tiếng Nhật để tập đọc</b></header>' + l.map(function (z) { return '<div class="jp">' + spk(z.yomi) + '<div><b lang="ja">' + esc(z.ja) + '</b><span lang="ja">' + esc(z.yomi) + '</span></div></div>'; }).join('') + '</div>' + btn('all', A.ic('sound', 18) + 'Nghe cả bài', 'btn--soft') : '');
      },
      w: function (s) {
        var x = get(s), u = E.U(), me = this;
        each('[data-a]', 'click', function (b) { u.a = +at(b, 'data-a'); E.draw(1); }); each('[data-y]', 'click', function (b) { x.y = +at(b, 'data-y'); redo(); }); each('[data-mj]', 'click', function (b) { x.m = +at(b, 'data-mj'); redo(); });
        each('[data-k]', 'click', function (b) { var i = +at(b, 'data-i'); x.p[i] = +at(b, 'data-k'); for (u.a = 0; u.a < s.parts.length && x.p[u.a] != null; u.a++); redo(); E.show(me.ok(s) ? '#scr13' : '#ino'); });
        on(q('#all'), 'click', function () { E.speak(introLines(s).map(function (z) { return z.yomi; }).join(' ')); });
      },
      val: function (s, x) { return x.p && s.parts.every(function (z, i) { return x.p[i] != null; }) ? introLines(s).map(function (z) { return z.vi; }).join('\n') + '\n\n' + introLines(s).map(function (z) { return z.ja; }).join('\n') : ''; }
    };

    /* thu âm: tiếng chỉ nằm trong bộ nhớ của trang, không lưu và không gửi đi */
    var R = { url: {}, mr: null, st: null, t: 0, iv: null };
    function quit() { clearInterval(R.iv); R.iv = null; if (R.mr && R.mr.state !== 'inactive') { R.mr.onstop = null; R.mr.stop(); } if (R.st) R.st.getTracks().forEach(function (t) { t.stop(); }); R.mr = R.st = R.on = null; }
    W.addEventListener('hashchange', function () { quit(); ['a', 'b'].forEach(function (k) { if (R.url[k]) W.URL.revokeObjectURL(R.url[k]); }); R.url = {}; });
    K.rec = {
      ok: function (s) { var x = get(s); return !!(x.a && x.fix != null && x.b); },
      h: function (s) {
        var x = get(s), f = E.stepOf(13, 'pr13'), l = introLines(f), n = R.on || (!x.a ? 'a' : !x.b ? 'b' : ''), u = E.U(), me = this;
        function take(k) { var c = x['c' + k] || (x['c' + k] = {}); return '<section class="tak" id="tk' + k + '"><header><b>Lần ' + (k === 'a' ? 1 : 2) + '</b><em>' + x[k] + ' giây</em></header>' + (R.url[k] ? '<audio controls src="' + R.url[k] + '"></audio>' : '<p class="cap">' + (x.no ? 'Lần này bạn nói mà không thu âm.' : 'Bản thu sẽ bị xóa khi bạn chuyển sang phần khác.') + '</p>') + '<div class="tak__c">' + s.chk.map(function (t, i) { return '<label class="ck1"><input type="checkbox" data-t="' + k + '" data-i="' + i + '"' + (c[i] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>'; }).join('') + '</div></section>'; }
        return head(s) + '<div class="prm' + (u.hd ? ' hd' : '') + '">' + l.map(function (z) { return '<p>' + esc(z.vi) + '<small lang="ja">' + esc(z.ja) + '</small></p>'; }).join('') + '<button type="button" class="cp" id="hd" aria-pressed="' + !!u.hd + '">' + (u.hd ? 'Hiện chữ' : 'Che chữ') + '</button></div>' +
          (R.on ? '<div class="rcb on"><b id="rt">0</b><span>giây, tối đa ' + s.max + '</span>' + btn('sp', 'Dừng', '') + '</div>' : '') + (x.a && R.on !== 'a' ? take('a') + '<p class="lt" id="fx">Ở lần 2, bạn muốn sửa điểm nào?</p><div class="sug sug--u">' + s.fix.map(function (t, i) { return '<button type="button" data-f="' + i + '" aria-pressed="' + (x.fix === i) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') +
          (n && !R.on && (n === 'a' || x.fix != null) ? '<div class="rcb" id="rcb"><button type="button" class="rcb__m" id="go" aria-label="Bắt đầu lần ' + (n === 'a' ? 1 : 2) + '"><i></i></button><span>Bấm để ' + (x.no ? 'nói' : 'thu') + ' lần ' + (n === 'a' ? 1 : 2) + '</span></div>' : '') + (x.b && R.on !== 'b' ? take('b') + this.cmp(s, x) + shinSay(s.after, 'proud') + btn('re', 'Thu lại từ đầu', 'btn--link') : '') +
          (x.a || R.on ? '' : '<p class="cap">' + esc(s.priv) + '</p>' + (x.no ? '' : btn('nm', 'Không thu âm được? Bạn cứ nói mà không cần thu', 'btn--link')));
      },
      cmp: function (s, x) { var c = function (k) { return s.chk.filter(function (t, i) { return (x['c' + k] || {})[i]; }).length; }; return '<div class="cmp3" id="cmp"><div><small>Lần 1</small><b>' + c('a') + '/' + s.chk.length + '</b><span>' + x.a + ' giây</span></div><div><small>Lần 2</small><b>' + c('b') + '/' + s.chk.length + '</b><span>' + x.b + ' giây</span></div></div>'; },
      w: function (s) {
        var x = get(s), me = this;
        function end(k) { var n = Math.max(1, Math.round((Date.now() - R.t) / 1000)); if (n < 5) { quit(); redo(); E.say('Hơi ngắn quá. Bạn thử lại nhé.'); return; } function fin() { quit(); x[k] = Math.min(n, s.max); redo(); E.show('#tk' + k); } clearInterval(R.iv); if (R.mr && R.mr.state !== 'inactive') { R.mr.onstop = function () { R.url[k] = W.URL.createObjectURL(new W.Blob(R.ch, { type: R.mr.mimeType || 'audio/webm' })); fin(); }; R.mr.stop(); } else fin(); }
        function run(k) { R.on = k; R.t = Date.now(); E.draw(1); R.iv = setInterval(function () { var e = q('#rt'), n = Math.floor((Date.now() - R.t) / 1000); if (!e) { quit(); return; } e.textContent = n; if (n >= s.max) end(k); }, 250); }
        on(q('#go'), 'click', function () {
          var k = x.a ? 'b' : 'a', md = W.navigator.mediaDevices; if (W.speechSynthesis) W.speechSynthesis.cancel(); if (x.no) { run(k); return; }
          function none() { x.no = 1; redo(); E.say('Máy chưa cho phép dùng micro. Bạn vẫn tập nói được, chỉ là không có bản thu để nghe lại.'); }
          if (!md || !md.getUserMedia || !W.MediaRecorder) { none(); return; }
          md.getUserMedia({ audio: true }).then(function (st) { if (!q('#go')) { st.getTracks().forEach(function (t) { t.stop(); }); return; } R.st = st; R.ch = []; R.mr = new W.MediaRecorder(st); R.mr.ondataavailable = function (e) { if (e.data && e.data.size) R.ch.push(e.data); }; R.mr.start(); run(k); }, none);
        });
        on(q('#sp'), 'click', function () { end(R.on); }); on(q('#nm'), 'click', function () { x.no = 1; redo(); }); on(q('#hd'), 'click', function () { E.U().hd = !E.U().hd; var p = q('.prm'); p.classList.toggle('hd', E.U().hd); this.textContent = E.U().hd ? 'Hiện chữ' : 'Che chữ'; });
        each('[data-f]', 'click', function (b) { x.fix = +at(b, 'data-f'); redo(); E.show('#rcb'); });
        each('[data-t]', 'change', function (b) { x['c' + at(b, 'data-t')][at(b, 'data-i')] = b.checked ? 1 : 0; E.save(); if (q('#cmp')) q('#cmp').outerHTML = me.cmp(s, x); });
        on(q('#re'), 'click', function () { d()[s.key] = x.no ? { no: 1 } : {}; R.url = {}; redo(); W.scrollTo(0, 0); });
      },
      rev: function (s) { return !!get(s).b; },
      val: function (s, x) { return x.b ? 'Lần 1: ' + x.a + ' giây. Lần 2: ' + x.b + ' giây.\nĐiểm đã sửa: ' + s.fix[x.fix] : ''; }
    };

    /* chọn câu hỏi lại công ty: lấy từ 3 điều ở ga 4 và 3 vòng tròn ở ga 6, tối đa 4 câu, thêm 1 câu chung */
    K.askend = {
      list: function (s) {
        var V = W.CDKS_P2.values, t = d().top || {}, a = [], b = [], l = [];
        (d().card || []).forEach(function (i) { var c = s.card[i]; if (c) a.push({ ja: c[0], yomi: c[1], vi: c[2], w: s.fc + (c[3] ? s.pay : '') }); });
        (t.o || []).forEach(function (v) { var k = V[v].ask; b.push({ ja: k.ja, yomi: k.yomi, vi: k.vi, w: s.own + V[v].t + '.' + (v === 'thu' ? s.pay : '') }); });
        while ((a.length || b.length) && l.length < 4) [a, b].forEach(function (z) { var y = z.shift(); if (y && l.length < 4 && !l.some(function (k) { return k.ja === y.ja; })) l.push(y); });
        return l.concat(s.more);
      },
      on: function (s, l) { var t = get(s).t; return t ? l.filter(function (y) { return y.ja === t[0]; })[0] : null; },
      h: function (s) { var l = this.list(s), z = this.on(s, l); return head(s) + '<div class="ech__b">' + A.boss(z ? 'smile' : 'hi') + '<div class="ech__m">' + E.jpH(s.lead) + '</div></div><p class="lt">Bạn hỏi lại</p><div class="opts opts--1">' + l.map(function (y, i) { return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="' + (y === z) + '">' + E.oj(y.vi, y.ja) + '</button>'; }).join('') + '</div>' + (z ? '<div id="aqz">' + E.jpH(z) + '<div class="qbox"><p>' + esc(z.w) + '</p></div>' + shinSay(s.after, 'proud') + '</div>' : ''); },
      w: function (s) { var x = get(s), l = this.list(s); each('.opt', 'click', function (b) { var y = l[+at(b, 'data-i')]; x.t = [y.ja, y.vi]; redo(); E.speak(y.yomi); E.show('#aqz'); }); },
      ok: function (s) { return !!this.on(s, this.list(s)); },
      val: function (s, x) { return x.t ? x.t[1] + '\n' + x.t[0] : ''; }
    };
    return K;
  };
})(window);
