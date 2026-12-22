/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 3 (kinds-p3.js), ga 10 đến 13 — ES5, nạp trước engine.js.
   Cùng cách viết với kinds-p2.js: { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa, val: chữ để hiện trong Sổ }.
   Bài lưu: g10 · pn10 · boss10 · lt10 · ev10 · ear11 · jg11 · ec11 · jp11 · mk12 · mix12 · mail12 · low12 · tr13 · pr13 · rc13 (chỉ số giây và tự chấm, không lưu tiếng) · aq13.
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
    function fld() { return d().field || (d().pf || {}).f || 'ck'; }
    function area(l, v, ph, k) { return '<label class="fl">' + esc(l) + '<textarea rows="2" maxlength="260"' + (k ? ' data-k="' + k + '"' : '') + ' placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function typing(o, k) { each('textarea', 'input', function (t) { o[at(t, 'data-k') || k] = t.value; E.save(); E.nav(); }); }
    function src(k) { var x = SRC[k]; return '<a class="srcl" target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }
    function spk(t, l) { return '<button type="button" class="spk" data-say="' + esc(t) + '" aria-label="' + esc(l || 'Nghe câu này') + '">' + A.ic('sound') + '</button>'; }
    function has(t) { return !!(t || '').trim(); }

    /* ================= ga 10 ================= */
    /* đoán 5 con số rồi so với khảo sát */
    K.guess5 = {
      h: function (s) {
        var x = get(s), g = x.g || (x.g = {}), o = x.o, far;
        if (o) far = s.items.slice().sort(function (a, b) { return Math.abs(g[b[0]] - b[2]) - Math.abs(g[a[0]] - a[2]); })[0];
        return head(s) + '<div class="g5' + (o ? ' g5--o' : '') + '">' + s.items.map(function (z) {
          var v = g[z[0]]; return '<div class="g5__r">' + A.pic(z[0], 36) + '<div><p><b>' + esc(z[1]) + '</b><small lang="ja">' + esc(z[3]) + '</small><i data-l="' + z[0] + '">' + (v == null ? 'chưa đoán' : v + '%') + '</i></p>' +
            (o ? '<div class="g5__b" role="img" aria-label="Bạn đoán ' + v + '%, thực tế ' + pc(z[2]) + '"><u style="width:' + z[2] / s.max * 100 + '%"></u><em style="left:' + Math.min(v, s.max) / s.max * 100 + '%"></em></div><strong>' + pc(z[2]) + '</strong>' : '<input type="range" min="0" max="' + s.max + '" step="1" value="' + (v == null ? 0 : v) + '" data-k="' + z[0] + '" aria-label="' + esc(z[1]) + '">') + '</div></div>';
        }).join('') + '</div>' + (o ? '<p class="cap g5__k"><u></u> Công ty trả lời <em></em> Bạn đoán</p>' + shinSay('Bạn đoán lệch nhiều nhất ở ' + far[1] + ': bạn đoán ' + g[far[0]] + '%, thực tế là ' + pc(far[2]) + '. ' + s.after, 'wow') + '<div class="qbox" id="g5c"><small>' + esc(s.cmp.t) + '</small><p>' + esc(s.cmp.p) + '</p></div><p class="cap">' + esc(s.src) + '</p>' + btn('re', 'Đoán lại', 'btn--link') : btn('go', 'Xem kết quả', 'btn--soft'));
      },
      w: function (s) {
        var x = get(s), g = x.g;
        each('[data-k]', 'input', function (b) { var k = at(b, 'data-k'); g[k] = +b.value; q('[data-l="' + k + '"]').textContent = b.value + '%'; E.save(); });
        on(q('#go'), 'click', function () { if (s.items.some(function (z) { return g[z[0]] == null; })) { E.say(s.need); return; } x.o = 1; redo(); });
        on(q('#re'), 'click', function () { x.o = 0; x.g = {}; redo(); });
      },
      ok: function (s) { return !!get(s).o; }
    };

    /* sáu công ty: đọc lời, chọn điều họ nhìn vào trước */
    K.panel = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), u = E.U(), n = s.who.filter(function (w, i) { return r[i]; }).length, i, c, all = n === s.who.length, w, tag;
        if (u.i == null) { for (i = 0; i < s.who.length && r[i]; i++); u.i = all ? -1 : i; } i = u.i; w = s.who[i]; tag = function (t) { return s.tags.filter(function (z) { return z[0] === t; })[0]; };
        c = '<div class="pnl__t">' + s.who.map(function (z, k) { return '<button type="button" data-i="' + k + '" aria-pressed="' + (k === i) + '" class="' + (r[k] ? 'dn' : '') + '" aria-label="' + esc(z.n) + '">' + A.pic(z.pic, 34) + (r[k] ? '<em>' + A.pic(tag(z.t)[2], 18) + '</em>' : '') + '</button>'; }).join('') + '</div>';
        if (w) return head(s) + c + '<article class="pnl"><header><b>' + esc(w.n) + '</b><span lang="ja">' + esc(w.jn) + '</span><small>' + esc(w.r) + '</small></header><blockquote><p lang="ja">「' + esc(w.ja.replace(/^「(.+?)」/, '『$1』')) + '」</p>' + spk(w.ja) + '<p>“' + esc(w.vi.replace(/[“”]/g, function (m) { return m === '“' ? '‘' : '’'; })) + '”</p></blockquote>' +
          (r[i] ? '<div class="pnl__a" id="pa"><b>' + A.pic(tag(w.t)[2], 26) + esc(tag(w.t)[1]) + (r[i] === w.t ? '' : '<small>Bạn chọn: ' + esc(tag(r[i])[1]) + '</small>') + '</b><p>' + esc(w.w) + '</p>' + src(w.s) + '</div>' + btn('nx', all ? 'Xem cả 6 công ty' : 'Công ty tiếp theo', 'btn--soft') :
            '<p class="lt">Họ nhìn vào điều gì trước?</p><div class="pnl__q">' + s.tags.map(function (z) { return '<button type="button" data-t="' + z[0] + '">' + A.pic(z[2], 32) + '<b>' + esc(z[1]) + '</b></button>'; }).join('') + '</div>') + '</article>';
        return head({ h: 'Bạn khớp với công ty nào?', p: s.after }) + c + '<div class="pnl__s">' + s.tags.map(function (z) { return '<div><b>' + A.pic(z[2], 26) + esc(z[1]) + '</b>' + s.who.map(function (k) { return k.t === z[0] ? '<span>' + esc(k.n.replace(/^(Ông|Xưởng đóng tàu|Công ty) /, '')) + '</span>' : ''; }).join('') + '</div>'; }).join('') + '</div><p class="lt">' + esc(s.q) + '</p><div class="sug sug--u">' + s.who.map(function (z, k) { return '<button type="button" data-h="' + k + '" aria-pressed="' + (x.h === k) + '">' + esc(z.n) + '</button>'; }).join('') + '</div>' + (x.h != null ? area(s.wl, x.w, s.ph, 'w') : '');
      },
      w: function (s) {
        var x = get(s), u = E.U(), r = x.r;
        each('[data-i]', 'click', function (b) { u.i = +at(b, 'data-i'); redo(); });
        each('[data-t]', 'click', function (b) { r[u.i] = at(b, 'data-t'); redo(); E.show('#nx'); });
        on(q('#nx'), 'click', function () { var k = 0; while (k < s.who.length && r[k]) k++; u.i = k < s.who.length ? k : -1; redo(); q('h1').scrollIntoView({ block: 'start' }); });
        each('[data-h]', 'click', function (b) { x.h = +at(b, 'data-h'); redo(); E.show('.fl'); }); typing(x, 'w');
      },
      ok: function (s) { var x = get(s); return s.who.every(function (w, i) { return (x.r || {})[i]; }) && x.h != null && has(x.w); },
      val: function (s, x) { return x.h == null ? '' : s.who[x.h].n + '\nCần chuẩn bị: ' + (x.w || ''); }
    };

    /* làm Giám đốc: 3 lượt hỏi, cả 3 ứng viên cùng trả lời */
    K.boss3 = {
      h: function (s) {
        var x = get(s), l = x.q || (x.q = []), full = l.length >= s.max, u = E.U(), z = l[l.length - 1];
        var ppl = '<div class="b3">' + s.who.map(function (w, i) { return '<' + (full ? 'button type="button" data-v="' + i + '" aria-pressed="' + (x.v === i) + '"' : 'div') + ' class="b3c" style="--p:' + w.c + '"><i>' + A.pic(w.pic, 44) + '</i><b>' + esc(w.n) + '</b>' + w.f.map(function (f, k) { return '<span' + (k === 2 ? ' class="lv"' : '') + '>' + esc(f) + '</span>'; }).join('') + '</' + (full ? 'button' : 'div') + '>'; }).join('') + '</div>';
        return head(s) + '<p class="cap">' + esc(s.note) + '</p>' + ppl + (x.v != null ? '' : '<p class="b3n">' + (full ? 'Hết lượt hỏi. Đọc lại câu trả lời, rồi chọn 1 người.' : 'Còn ' + (s.max - l.length) + ' lượt hỏi. Bạn hỏi câu nào?') + '</p>') +
          (full ? '' : '<div class="b3q">' + s.qs.map(function (y, i) { return l.indexOf(i) >= 0 ? '' : '<button type="button" data-q="' + i + '">' + esc(y.q) + '</button>'; }).join('') + '</div>') +
          l.slice().reverse().map(function (i) { var y = s.qs[i]; return '<section class="b3a' + (i === z && !full ? ' new' : '') + '"><h2>' + esc(y.q) + '</h2>' + s.who.map(function (w, k) { return '<p style="--p:' + w.c + '"><b>' + esc(w.n) + '</b>' + esc(y.a[k]) + '</p>'; }).join('') + '<small>' + esc(y.w) + '</small></section>'; }).join('') +
          (full ? '<p class="lt">Bạn chọn ai?</p><div class="b3v">' + s.who.map(function (w, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + (x.v === i) + '">' + esc(w.n) + '</button>'; }).join('') + '</div>' : '') +
          (x.v != null ? '<div id="b3w">' + area('Vì sao bạn chọn ' + s.who[x.v].n + '?', x.w, s.ph, 'w') + (x.o ? '' : btn('se', 'Xem chuyện gì có thể xảy ra', 'btn--soft')) + '</div>' : '') +
          (x.o ? '<div id="b3o"><p class="lt">Vài năm sau, có thể thế này</p>' + s.who.map(function (w, i) { return { w: w, i: i }; }).sort(function (a, b) { return (b.i === x.v) - (a.i === x.v); }).map(function (k) { return '<article class="b3e' + (k.i === x.v ? ' me' : '') + '" style="--p:' + k.w.c + '"><b>' + esc(k.w.n) + (k.i === x.v ? '<em>Bạn chọn</em>' : '') + '</b><p class="y">' + esc(s.end[k.i][0]) + '</p><p class="n">' + esc(s.end[k.i][1]) + '</p></article>'; }).join('') + shinSay(s.after, 'proud') + '<div class="qbox"><small>Ba câu bạn chưa hỏi</small><p>' + s.qs.filter(function (y, i) { return l.indexOf(i) < 0; }).map(function (y) { return esc(y.q); }).join('<br>') + '</p></div>' + btn('re', 'Làm lại với câu hỏi khác', 'btn--link') + '</div>' : '');
      },
      w: function (s) {
        var x = get(s);
        each('[data-q]', 'click', function (b) { x.q.push(+at(b, 'data-q')); redo(); q('.b3a').scrollIntoView({ block: 'center', behavior: 'smooth' }); });
        each('[data-v]', 'click', function (b) { var v = +at(b, 'data-v'); if (v !== x.v) x.o = 0; x.v = v; redo(); E.show('#b3w'); });
        on(q('#se'), 'click', function () { if (!has(x.w)) { E.say('Bạn viết lý do trước nhé.'); return; } x.o = 1; redo(); q('#b3o').scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        on(q('#re'), 'click', function () { d()[s.key] = {}; redo(); W.scrollTo(0, 0); }); typing(x, 'w');
      },
      ok: function (s) { var x = get(s); return !!x.o && has(x.w); },
      val: function (s, x) { return x.v == null ? '' : s.who[x.v].n + '. ' + (x.w || '') + '\nCâu đã hỏi: ' + x.q.map(function (i) { return s.qs[i].q; }).join(' '); }
    };

    /* bốn mốc sau khi vào công ty: mỗi mốc một câu đoán, một con số và một người thật */
    K.later = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0; while (n < s.st.length && r[n] != null) n++;
        return head(s) + '<ol class="ltr">' + s.st.map(function (z, i) {
          var o = r[i], b = ''; if (i > n) return '<li class="off"><i></i><b>' + esc(z.y) + '</b></li>';
          if (z.k === 'num') b = o == null ? '<div class="ltr__g"><b id="ln">' + z.b + '%</b><input type="range" min="' + z.b + '" max="100" value="' + z.b + '" id="lr" aria-label="Bạn đoán bao nhiêu phần trăm">' + btn('lg', 'Chốt con số này', 'btn--soft') + '</div>' : '<div class="ltr__n"><span><em>Lúc tuyển</em><u style="width:' + z.b + '%"></u><b>' + z.b + '%</b></span><span><em>Sau khi vào</em><u class="hi" style="width:' + z.a + '%"></u><b>' + pc(z.a) + '</b></span><span><em>Bạn đoán</em><u class="me" style="width:' + o + '%"></u><b>' + o + '%</b></span></div>';
          else b = '<div class="ltr__o">' + z.o.map(function (y, k) { return '<button type="button" data-n="' + i + '" data-o="' + k + '" aria-pressed="' + (o === k) + '"' + (o != null && z.k !== 'dir' ? ' disabled' : '') + ' class="' + (o == null || z.k === 'dir' ? '' : k === z.a ? 'yes' : o === k ? 'non' : '') + '">' + (y[2] ? A.pic(y[2], 34) : '') + '<b>' + esc(y[0]) + '</b>' + (o != null && y[1] ? '<span><u style="width:' + y[1] + '%"></u></span><small>' + pc(y[1]) + ' công ty</small>' : '') + '</button>'; }).join('') + '</div>';
          return '<li class="' + (o == null ? 'cur' : 'dn') + '"><i>' + (o == null ? '' : A.ic('check', 16)) + '</i><b>' + esc(z.y) + '</b><h2>' + esc(z.t) + '</h2><p>' + esc(z.q) + '</p>' + b + (o == null ? '' : '<p class="ltr__w">' + esc(z.w) + '</p>' + src(z.s) + '<div class="ltr__p"><b>' + esc(z.p[0]) + '</b><p>' + esc(z.p[1]) + '</p>' + src(z.p[2]) + '</div>') + '</li>';
        }).join('') + '</ol>' + (n >= s.st.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) {
        var x = get(s), n = 0; while (n < s.st.length && x.r[n] != null) n++;
        function go(i, v) { x.r[i] = v; redo(); E.show('.dn .ltr__p'); }
        on(q('#lr'), 'input', function () { q('#ln').textContent = this.value + '%'; E.U().m = 1; });
        on(q('#lg'), 'click', function () { if (!E.U().m) { E.say('Bạn kéo thanh để đoán nhé.'); return; } go(n, +q('#lr').value); });
        each('[data-o]', 'click', function (b) { go(+at(b, 'data-n'), +at(b, 'data-o')); });
      },
      ok: function (s) { var r = get(s).r || {}; return s.st.every(function (z, i) { return r[i] != null; }); },
      val: function (s, x) { var i = s.st.length - 1, v = (x.r || {})[i]; return v == null ? '' : s.st[i].o[v][0]; }
    };

    /* tự chấm 5 điều theo bằng chứng, viết 1 chuyện thật */
    K.proof = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), all = s.items.every(function (z) { return r[z[0]] != null; }), low = all && s.items.filter(function (z) { return !r[z[0]]; })[0];
        return head(s) + '<div class="prf">' + s.items.map(function (z) { var v = r[z[0]]; return '<div>' + A.pic(z[0], 38) + '<p><b>' + esc(z[1]) + '</b><small>' + esc(z[2]) + '</small></p><span>' + s.lv.map(function (t, i) { return '<button type="button" data-k="' + z[0] + '" data-i="' + i + '" aria-pressed="' + (v === i) + '">' + esc(t) + '</button>'; }).join('') + '</span></div>'; }).join('') + '</div>' +
          (all ? '<div id="pfw">' + area(s.l, x.w, s.ph, 'w') + '<ul class="req req--v" id="rq">' + this.chk(x) + '</ul>' + (low ? '<p class="cap">Điều cần chuẩn bị trước: ' + esc(low[1]) + '. ' + esc(low[2]) + '.</p>' : '') + shinSay(s.after) + '</div>' : '');
      },
      chk: function (x) { var t = x.w || ''; return [[/\d/.test(t), 'Có con số'], [t.trim().length >= 40, 'Đủ chi tiết: việc gì, phần của bạn, kết quả'], [has(t) && !/chăm chỉ|hòa đồng|hoà đồng|nhiệt tình|cầu tiến|cố gắng/i.test(t), 'Không dùng từ chung như chăm chỉ, hòa đồng']].map(function (z) { return '<li class="' + (z[0] ? 'on' : '') + '">' + z[1] + '</li>'; }).join(''); },
      w: function (s) { var x = get(s), me = this; each('.prf button', 'click', function (b) { var n = !q('#pfw'); x.r[at(b, 'data-k')] = +at(b, 'data-i'); redo(); if (n && q('#pfw')) E.show('#pfw'); }); each('textarea', 'input', function (t) { x.w = t.value; q('#rq').innerHTML = me.chk(x); E.save(); E.nav(); }); },
      ok: function (s) { var x = get(s); return s.items.every(function (z) { return (x.r || {})[z[0]] != null; }) && has(x.w) && /\d/.test(x.w); },
      val: function (s, x) { return x.w || ''; }
    };

    /* ================= ga 11 ================= */
    /* nghe rồi làm: chọn chỗ đứng, chọn số, xếp thứ tự, chọn câu trả lời */
    function floor(v) {
      function z(i, x, w, t) { return '<g data-z="' + i + '" role="button" tabindex="0" aria-label="' + t + '" class="spt' + (v === i ? ' on' : '') + '"><rect x="' + x + '" y="0" width="' + w + '" height="180" fill="transparent"/><circle cx="' + (x + w / 2) + '" cy="138" r="19" fill="' + (v === i ? '#2C5BC4' : '#fff') + '" stroke="#2C5BC4" stroke-width="3"/><text x="' + (x + w / 2) + '" y="144" font-size="16" font-weight="800" text-anchor="middle" fill="' + (v === i ? '#fff' : '#2C5BC4') + '">' + (i + 1) + '</text></g>'; }
      return '<svg class="flr" viewBox="0 0 340 180"><rect width="340" height="180" rx="16" fill="#E7EDF8"/><rect width="150" height="180" fill="#FBE7E1"/><g transform="translate(26 14) scale(1.5)">' + A.pic('robot', 64).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g><rect x="150" width="14" height="180" fill="#FFC93C"/><path d="M150 0h14M150 30l14-14M150 60l14-14M150 90l14-14M150 120l14-14M150 150l14-14M150 180l14-14" stroke="#18203F" stroke-width="2" opacity=".35"/><g transform="translate(226 16) scale(1.2)">' + A.pic('board', 64).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>' + z(0, 0, 122, 'Trong khu robot') + z(1, 128, 58, 'Trên vạch vàng') + z(2, 192, 148, 'Ngoài vạch vàng') + '</svg>';
    }
    K.ear = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = []), u = E.U(), n = r.length, i, z, w, b = '', no;
        if (u.i == null) u.i = Math.min(n, s.items.length); i = u.i; z = s.items[i]; w = u.w;
        if (!z) return head({ h: 'Xong cả 4 tình huống', p: s.after }) + s.items.map(function (y, k) { return '<div class="erd"><small>' + esc(y.t) + ', nghe ' + (r[k] || {}).n + ' lần' + ((r[k] || {}).e ? ', sai ' + r[k].e + ' lần' : '') + '</small>' + E.jpH(y) + '</div>'; }).join('') + btn('re', 'Làm lại từ đầu', 'btn--link');
        u.n = u.n || 0; no = !E.voice() || u.t;
        if (z.k === 'spot') b = floor(w); else if (z.k === 'num') b = '<div class="enm">' + z.o.map(function (o, k) { return '<button type="button" data-p="' + k + '" aria-pressed="' + (w === k) + '">' + o + '<small>mm</small></button>'; }).join('') + '</div>';
        else if (z.k === 'seq') { u.s = u.s || []; b = '<div class="esq">' + z.o.map(function (o, k) { var m = u.s.indexOf(k); return '<button type="button" data-q="' + k + '" aria-pressed="' + (m >= 0) + '">' + A.pic(o[0], 44) + '<b>' + esc(o[1]) + '</b><i>' + (m < 0 ? '' : m + 1) + '</i></button>'; }).join('') + '</div>'; }
        else b = '<div class="opts opts--1">' + z.o.map(function (o, k) { return '<button type="button" class="opt" data-p="' + k + '" aria-pressed="' + (w === k) + '"><b lang="ja">' + esc(o[0]) + '</b>' + (w === k || u.ok ? '<span>' + esc(o[1]) + '</span>' : '') + '</button>'; }).join('') + '</div>';
        return head(s) + '<div class="stp3">' + s.items.map(function (y, k) { return '<i class="' + (k < i ? 'dn' : k === i ? 'on' : '') + '"></i>'; }).join('') + '</div><section class="ear"><small>Tình huống ' + (i + 1) + ': ' + esc(z.t) + '</small><div class="ear__b"><button type="button" class="ear__p" id="ep" aria-label="Nghe">' + A.ic('sound', 34) + '</button><div><button type="button" class="cp" id="es">Nghe chậm</button><button type="button" class="cp" id="et"' + (u.n < 2 && !u.ok ? ' disabled' : '') + '>' + (u.n < 2 && !u.ok ? 'Xem chữ sau 2 lần nghe' : 'Xem chữ') + '</button></div></div>' + (no || u.ok ? '<div class="ear__t">' + (u.ok ? E.jpH(z) : '<b lang="ja">' + esc(z.ja) + '</b><span lang="ja">' + esc(z.yomi) + '</span>') + '</div>' : '') + (E.voice() ? '' : '<p class="cap">Máy này chưa đọc được tiếng Nhật, nên bạn đọc chữ nhé.</p>') + '</section><p class="lt">' + esc(z.q) + '</p>' + b +
          (u.ok ? '<div class="qbox qbox--y" id="eo"><p>' + (z.k === 'rep' ? esc(z.o[z.a][2]) : 'Đúng rồi.') + '</p></div>' + btn('en', i + 1 < s.items.length ? 'Tình huống tiếp theo' : 'Xem lại cả 4 câu', 'btn--soft') : u.no ? '<div class="qbox qbox--n" id="eo"><p>' + esc(u.no) + '</p></div>' : '');
      },
      w: function (s) {
        var x = get(s), u = E.U(), z = s.items[u.i];
        on(q('#re'), 'click', function () { x.r = []; u.i = 0; u.n = 0; u.ok = u.w = u.no = u.s = u.t = null; redo(); }); if (!z) return;
        function hear(r) { E.speak(z.say || z.yomi, r); u.n++; if (u.n === 2) { E.draw(1); } }
        function done(v) { var a = z.k === 'seq' ? v.join() === z.a.join() : v === z.a; u.ok = a; if (a) { x.r[u.i] = { n: Math.max(1, u.n), e: u.e || 0 }; u.no = null; } else { u.e = (u.e || 0) + 1; u.no = z.k === 'rep' ? z.o[v][2] : typeof z.no === 'string' ? z.no : z.no[v]; } redo(); E.show(a ? '#en' : '#eo'); }
        function pick(v) { if (u.ok) return; if (!u.n && E.voice()) { E.say('Bạn bấm nút loa để nghe trước nhé.'); return; } u.w = v; done(v); }
        on(q('#ep'), 'click', function () { hear(.95); }); on(q('#es'), 'click', function () { hear(.65); }); on(q('#et'), 'click', function () { u.t = 1; E.draw(1); });
        each('[data-p]', 'click', function (b) { pick(+at(b, 'data-p')); }); each('[data-z]', 'click', function (b) { pick(+at(b, 'data-z')); }); each('[data-z]', 'keydown', function (b, e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+at(b, 'data-z')); } });
        each('[data-q]', 'click', function (b) { var k = +at(b, 'data-q'), m = u.s.indexOf(k); if (u.ok) return; if (!u.n && E.voice()) { E.say('Bạn bấm nút loa để nghe trước nhé.'); return; } if (m >= 0) u.s.splice(m); else u.s.push(k); u.no = null; if (u.s.length === z.o.length) { var l = u.s; done(l); if (!u.ok) { u.s = []; E.draw(1); } } else E.draw(1); });
        on(q('#en'), 'click', function () { u.i++; u.n = 0; u.e = 0; u.ok = u.w = u.no = u.s = u.t = null; redo(); q('h1').scrollIntoView({ block: 'start' }); });
      },
      ok: function (s) { return s.items.every(function (z, i) { return (get(s).r || [])[i]; }); }
    };

    /* từ quen, nghĩa lạ: theo ngành của học viên */
    K.jarg = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), l = W.CDKS_JARGON[fld()], n = 0; if (x.f !== fld()) { x.f = fld(); r = x.r = {}; } while (n < l.length && r[n] != null) n++;
        return head(s) + l.map(function (z, i) {
          var v = r[i]; if (i > n) return '';
          return '<article class="jg" id="jg' + i + '"><header>' + spk(z[0]) + '<p><b lang="ja">' + esc(z[0]) + '</b><span lang="ja">' + esc(z[1]) + '</span></p><small>Thường dùng: ' + esc(z[2]) + '</small></header><div class="jg__s">' + spk(z[4]) + '<p><b lang="ja">' + esc(z[3]) + '</b><span lang="ja">' + esc(z[4]) + '</span></p></div><div class="jg__o">' + z[5].map(function (o, k) { return '<button type="button" data-i="' + i + '" data-k="' + k + '"' + (v == null ? '' : ' disabled class="' + (k === z[6] ? 'yes' : k === v ? 'non' : '') + '"') + '>' + esc(o) + '</button>'; }).join('') + '</div>' + (v == null ? '' : '<p class="jgn">' + (v === z[6] ? 'Bạn đoán đúng. ' : '') + esc(z[7]) + '</p>') + '</article>';
        }).join('') + (n >= l.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.jg__o button', 'click', function (b) { var i = +at(b, 'data-i'); x.r[i] = +at(b, 'data-k'); redo(); E.show(q('#jg' + (i + 1)) ? '#jg' + (i + 1) : '.shin'); }); },
      ok: function (s) { var x = get(s), l = W.CDKS_JARGON[fld()]; return x.f === fld() && l.every(function (z, i) { return (x.r || {})[i] != null; }); },
      val: function (s, x) { return x.f ? W.CDKS_JARGON[x.f].map(function (z) { return z[0] + ' (' + z[1] + '): ' + z[5][z[6]]; }).join('\n') : ''; }
    };

    /* nghe giao việc rồi ghép câu nhắc lại */
    K.echo = {
      h: function (s) {
        var x = get(s), dn = x.n || 0, u = E.U(), c = u.c || (u.c = []);
        return head(s) + s.items.map(function (z, i) {
          if (i > dn) return ''; var ok = i < dn, l = ok ? z.a : c;
          return '<section class="ech"><small>Lần ' + (i + 1) + '</small><div class="ech__b">' + A.boss(ok ? 'smile' : 'hi') + '<div class="ech__m">' + E.jpH(z, !ok) + '</div></div>' +
            (ok ? '' : '<div class="ech__p">' + z.p.map(function (o, k) { return '<div>' + o.map(function (t, m) { return '<button type="button" lang="ja" data-k="' + k + '" data-m="' + m + '" aria-pressed="' + (c[k] === m) + '">' + esc(t) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>') +
            '<div class="ech__y"><p lang="ja">' + (z.p.map(function (o, k) { return l[k] == null ? '<i></i>' : esc(o[l[k]]); }).join(z.end ? '、' : ' ') + z.end) + '</p>' + (ok ? spk(z.p.map(function (o, k) { return o[l[k]]; }).join('、') + z.end) : '') + '</div>' +
            (ok ? '<div class="ech__r"><b lang="ja">' + esc(z.ok) + '</b><span>' + esc(z.okv) + '</span></div>' : (u.no ? '<div class="qbox qbox--n" id="ecn"><p>' + esc(u.no) + '</p></div>' : '') + btn('ec', 'Nói lại câu này', 'btn--soft')) + '</section>';
        }).join('') + (dn >= s.items.length ? shinSay(s.after, 'proud') + this.wd(s.word) : '');
      },
      wd: function (w) { return '<div class="word"><small>Từ hôm nay</small>' + spk(w.ja, 'Nghe từ ' + w.vi) + '<b lang="ja">' + esc(w.ja) + '</b><span lang="ja">' + esc(w.yomi) + '</span><em>' + esc(w.vi) + '</em><p>' + esc(w.note) + '</p></div>'; },
      w: function (s) {
        var x = get(s), u = E.U(), z = s.items[x.n || 0]; if (!z) return;
        each('.ech__p button', 'click', function (b) { u.c[+at(b, 'data-k')] = +at(b, 'data-m'); u.no = null; E.draw(1); });
        on(q('#ec'), 'click', function () {
          var bad = z.p.filter(function (o, k) { return u.c[k] !== z.a[k]; }), part = ['bản vẽ nào', 'số lượng', 'giờ']; if (z.p.some(function (o, k) { return u.c[k] == null; })) { E.say('Bạn chọn đủ các phần nhé.'); return; }
          if (bad.length) u.no = z.no || 'Cấp trên nói: いいえ、違います。Bạn nghe lại phần ' + z.p.map(function (o, k) { return u.c[k] !== z.a[k] ? part[k] : ''; }).filter(Boolean).join(' và ') + ' nhé.'; else { x.n = (x.n || 0) + 1; u.c = []; u.no = null; E.speak(z.ok); }
          redo(); E.show(bad.length ? '#ecn' : '.ech:last-of-type');
        });
      },
      ok: function (s) { return (get(s).n || 0) >= s.items.length; }
    };

    /* tự chấm 5 việc, vẽ thành hình 5 cạnh */
    K.radar = {
      svg: function (s, r) {
        var n = s.items.length, P = function (i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [(160 + Math.cos(a) * v).toFixed(1), (112 + Math.sin(a) * v).toFixed(1)]; }, ring = function (v) { return s.items.map(function (z, i) { return P(i, v).join(','); }).join(' '); };
        return '<svg class="rdr" viewBox="0 0 320 226" role="img" aria-label="Hình tự chấm 5 việc">' + [84, 63, 42, 21].map(function (v, i) { return '<polygon points="' + ring(v) + '" fill="' + (i % 2 ? '#fff' : '#EEF3FC') + '" stroke="#C3CEE6"/>'; }).join('') + '<polygon points="' + s.items.map(function (z, i) { return P(i, r[z.v] == null ? 0 : 21 + r[z.v] * 21).join(','); }).join(' ') + '" fill="#2C5BC4" fill-opacity=".28" stroke="#2C5BC4" stroke-width="3" stroke-linejoin="round"/>' + s.items.map(function (z, i) { var p = P(i, 100); return '<g transform="translate(' + (p[0] - 14) + ' ' + (p[1] - 14) + ') scale(.44)">' + A.pic(z.pic, 64).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>'; }).join('') + '</svg>';
      },
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), all = s.items.every(function (z) { return r[z.v] != null; }), mn = all && Math.min.apply(null, s.items.map(function (z) { return r[z.v]; })), p = x.p && E.find(s.items, x.p);
        return head(s) + this.svg(s, r) + '<div class="rdl">' + s.items.map(function (z) { var v = r[z.v]; return '<div>' + A.pic(z.pic, 34) + '<p><b>' + esc(z.t) + '</b><small>' + (v == null ? 'Bấm số để chấm' : esc(s.lv[v])) + '</small></p><span>' + s.lv.map(function (t, i) { return '<button type="button" data-v="' + z.v + '" data-i="' + i + '" aria-pressed="' + (v === i) + '" aria-label="' + esc(z.t + ': ' + t) + '">' + (i + 1) + '</button>'; }).join('') + '</span></div>'; }).join('') + '</div>' +
          (all ? '<p class="lt" id="rq5">' + esc(s.q) + '</p><div class="sug sug--u">' + s.items.map(function (z) { return '<button type="button" data-p="' + z.v + '" aria-pressed="' + (x.p === z.v) + '">' + esc(z.t) + '</button>'; }).join('') + '</div>' + (p ? '<div class="qbox" id="rp5"><small>Cách tập</small><p>' + esc(p.d) + '</p></div>' + shinSay(r[p.v] > mn ? 'Bạn chọn việc này dù có việc khác bạn chấm thấp hơn. Nếu việc này gần với công việc của bạn hơn thì chọn vậy là hợp lý. ' + s.after : s.after) : '') : '');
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
          return '<article class="mk3' + (v == null ? '' : ' dn') + '" id="mk' + i + '"><header><small>日本語能力試験 N3</small><b>' + esc(z.n) + '</b>' + (v == null ? '' : '<em class="' + (ok ? 'y' : 'n') + '">' + (ok ? 'ĐẬU' : 'TRƯỢT') + '</em>') + '</header><div class="mk3__p">' + z.p.map(function (p, k) { return '<div><small>' + esc(me.cols[k]) + '</small><i><u style="width:' + p / 60 * 100 + '%"' + (v != null && p < me.min ? ' class="lo"' : '') + '></u></i><b>' + p + '<small>/60</small></b></div>'; }).join('') + '</div>' +
            (v == null ? '<div class="mk3__b"><button type="button" data-i="' + i + '" data-v="1">Đậu</button><button type="button" data-i="' + i + '" data-v="0">Trượt</button></div>' : '<p>' + (!!v === ok ? 'Bạn chấm đúng. ' : 'Bạn chấm khác. ') + esc(z.w || 'Tổng đúng 95 điểm, và phần nào cũng trên 19.') + '</p>') + '</article>';
        }).join('') + (n >= s.items.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.mk3__b button', 'click', function (b) { var i = +at(b, 'data-i'); x.r[i] = +at(b, 'data-v'); redo(); E.show(q('#mk' + (i + 1)) ? '#mk' + (i + 1) : '.shin'); }); },
      ok: function (s) { var r = get(s).r || {}; return s.items.every(function (z, i) { return r[i] != null; }); }
    };

    /* chia giờ học trong tuần */
    K.split = {
      hrs: function () { var p = (d().pace || {}).set; return p && p.d && p.w ? Math.max(5, Math.round(p.d * p.w)) : 14; },
      bad: function (s, r, H) {
        var n = 0, l = []; s.items.forEach(function (z) { n += r[z[0]] || 0; });
        s.items.forEach(function (z) { var v = r[z[0]] || 0; if (z[3] && !v && n >= H * .7) l.push(['no', z[1] + ' chưa có giờ nào. Phần thi dưới 19 điểm là trượt.']); else if (v > H * .5) l.push(['no', z[1] + ' chiếm hơn một nửa. Các phần khác sẽ thiếu giờ.']); });
        if (!r.noi && n >= H * .7) l.push(['wa', 'N3 không thi nói. Nhưng phỏng vấn thì nói từ đầu đến cuối.']); if (n < H) l.unshift(['in', 'Còn ' + (H - n) + ' giờ chưa chia.']); return { n: n, l: l };
      },
      h: function (s) {
        var x = get(s), H = this.hrs(), r = x.r, b, C = ['#2C5BC4', '#7A55D3', '#1E9E5A', '#F6963F', '#C2402C']; if (!r || x.h !== H) { x.h = H; r = x.r = {}; } b = this.bad(s, r, H);
        return head({ h: s.h, p: s.p.replace('{h}', H) }) + ((d().pace || {}).set ? '<p class="cap">Số giờ này lấy từ mức bạn chọn ở ga 9.</p>' : '') + '<div class="spb" role="img" aria-label="Đã chia ' + b.n + ' trên ' + H + ' giờ">' + s.items.map(function (z, i) { var v = r[z[0]] || 0; return v ? '<u style="flex:' + v + ';background:' + C[i] + '">' + v + '</u>' : ''; }).join('') + (b.n < H ? '<u class="e" style="flex:' + (H - b.n) + '"></u>' : '') + '</div><div class="spl">' + s.items.map(function (z, i) { var v = r[z[0]] || 0; return '<div style="--p:' + C[i] + '">' + A.pic(z[2], 36) + '<b>' + esc(z[1]) + '</b><button type="button" data-k="' + z[0] + '" data-d="-1"' + (v ? '' : ' disabled') + ' aria-label="Bớt giờ ' + esc(z[1]) + '">−</button><i>' + v + ' giờ</i><button type="button" data-k="' + z[0] + '" data-d="1"' + (b.n < H ? '' : ' disabled') + ' aria-label="Thêm giờ ' + esc(z[1]) + '">+</button></div>'; }).join('') + '</div><div class="chk">' + b.l.map(function (z) { return '<p class="' + z[0] + '">' + esc(z[1]) + '</p>'; }).join('') + '</div>' + (this.ok(s) ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.spl button', 'click', function (b) { var k = at(b, 'data-k'); x.r[k] = Math.max(0, (x.r[k] || 0) + +at(b, 'data-d')); redo(); }); },
      ok: function (s) { var x = get(s), b = x.r && this.bad(s, x.r, this.hrs()); return !!b && b.n >= this.hrs() && !b.l.some(function (z) { return z[0] === 'no'; }); },
      val: function (s, x) { return x.r ? s.items.map(function (z) { return z[1] + ': ' + (x.r[z[0]] || 0) + ' giờ'; }).join('\n') : ''; }
    };

    /* mở lại lời nhắn viết ở ga 1 */
    K.mail = {
      h: function (s) {
        var x = get(s), t = d().letter, w = (d().why || []).map(function (v) { var f = E.stepOf(1, 'why'), o = f && f.opts && E.find(f.opts, v); return o ? o.t : v === 'khac' ? d().whyOwn : ''; }).filter(Boolean);
        if (!has(t)) { x.o = 1; return head({ h: s.h, p: 'Bạn chưa viết lời nhắn ở ga 1. Không sao, bạn viết ngay ở đây.' }) + area('Lời nhắn cho mình lúc nản', x.w, s.ph, 'w'); }
        if (!x.o) return head(s) + '<button type="button" class="mlb" id="mo">' + A.env('sealed') + '<b>Bấm để mở</b></button>';
        return head(s) + '<div class="mlp"><small>Bạn viết ở ga 1</small><p>' + esc(t) + '</p>' + (w.length ? '<small>Lý do bạn chọn Nhật</small><p class="mlp__w">' + w.map(esc).join('<br>') + '</p>' : '') + '<i>' + esc(E.S().name) + '</i></div>' + area(s.l, x.w, s.ph, 'w');
      },
      w: function (s) { var x = get(s); on(q('#mo'), 'click', function () { x.o = 1; redo(); q('.mlp').classList.add('in'); }); typing(x, 'w'); },
      ok: function (s) { var x = get(s); return !!x.o && has(x.w); },
      val: function (s, x) { return x.w || ''; }
    };

    /* khi ... thì ... và nhắn ... ; lưu thành ảnh */
    K.ifthen = {
      ok: function (s) { var x = get(s); return x.a != null && x.b != null && has(x.n) && !this.no(s, x); },
      no: function (s, x) { return x.a != null && x.b != null && (s.bad[x.a] || []).indexOf(x.b) >= 0 ? s.badt[x.a] : ''; },
      card: function (s, x) { return '<div class="ift"><small>Khi</small><p' + (x.a == null ? ' class="e"' : '') + '>' + (x.a == null ? '…' : esc(s.a[x.a].replace(/^Mình/, 'mình').replace(/^Điểm/, 'điểm'))) + '</p><small>thì mình sẽ</small><p' + (x.b == null ? ' class="e"' : '') + '>' + (x.b == null ? '…' : esc(s.b[x.b])) + '</p><small>và nhắn cho</small><p id="ifn"' + (has(x.n) ? '' : ' class="e"') + '>' + (esc(x.n) || '…') + '</p></div>'; },
      h: function (s) {
        var x = get(s), n = this.no(s, x), g = function (l, k) { return '<div class="sug sug--u">' + l.map(function (t, i) { return '<button type="button" data-' + k + '="' + i + '" aria-pressed="' + (x[k] === i) + '">' + esc(t.charAt(0).toUpperCase() + t.slice(1)) + '</button>'; }).join('') + '</div>'; };
        return head(s) + this.card(s, x) + '<p class="lt">1. Dấu hiệu nào hay gặp nhất ở bạn?</p>' + g(s.a, 'a') + '<p class="lt">2. Một việc nhỏ làm được ngay</p>' + g(s.b, 'b') + (n ? '<div class="qbox qbox--n" id="ifb"><p>' + esc(n) + '</p></div>' : '') + '<label class="fl">3. ' + esc(s.l) + '<input type="text" maxlength="30" id="ifi" value="' + esc(x.n) + '" placeholder="' + esc(s.ph) + '"></label><div id="ifg">' + (this.ok(s) ? this.end(s) : '') + '</div><div id="io"></div>';
      },
      end: function (s) { return shinSay(s.after, 'proud') + btn('im', 'Tạo ảnh để gửi', 'btn--soft'); },
      w: function (s) {
        var x = get(s), me = this;
        function img() { on(q('#im'), 'click', function () { var p = me.png(s, x); q('#io').innerHTML = '<img class="cardimg" alt="Kế hoạch cho ngày nản" src="' + p + '"><a class="btn btn--soft" download="ngay-nan.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); }); }
        each('[data-a]', 'click', function (b) { x.a = +at(b, 'data-a'); redo(); }); each('[data-b]', 'click', function (b) { x.b = +at(b, 'data-b'); redo(); if (me.no(s, x)) E.show('#ifb'); });
        on(q('#ifi'), 'input', function () { var o = !!q('#im'); x.n = this.value; q('#ifn').textContent = x.n || '…'; q('#ifn').className = has(x.n) ? '' : 'e'; E.save(); if (me.ok(s) !== o) { q('#ifg').innerHTML = o ? '' : me.end(s); img(); } E.nav(); }); img();
      },
      png: function (s, x) {
        var c = document.createElement('canvas'), g = c.getContext('2d'), F = '"Be Vietnam Pro",sans-serif', y = 190; c.width = 900; c.height = 900;
        g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 900); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 820); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 20); g.fillStyle = '#4A5275'; g.font = '600 26px ' + F; g.fillText('Kế hoạch cho ngày nản của ' + (E.S().name || 'mình'), 90, 122);
        function b(l, t) { var w = t.split(' '), ln = ''; g.fillStyle = '#2149A6'; g.font = '700 28px ' + F; g.fillText(l, 90, y); y += 54; g.fillStyle = '#18203F'; g.font = '700 42px ' + F; w.forEach(function (k) { if (g.measureText(ln + k).width > 700) { g.fillText(ln, 90, y); y += 54; ln = ''; } ln += k + ' '; }); g.fillText(ln, 90, y); y += 78; }
        b('Khi', s.a[x.a]); b('thì mình sẽ', s.b[x.b]); b('và nhắn cho', x.n.trim()); g.fillStyle = '#4A5275'; g.font = '600 22px ' + F; g.fillText('Career Design cho Kỹ sư', 90, 826); return c.toDataURL('image/png');
      },
      val: function (s, x) { return x.b == null || x.a == null ? '' : 'Khi: ' + s.a[x.a] + '\nThì: ' + s.b[x.b] + '\nNhắn cho: ' + (x.n || ''); }
    };

    /* ================= ga 13 ================= */
    K.trim = {
      st: function (s) { var x = get(s), c = x.c || (x.c = {}), t = 0, k = {}; s.items.forEach(function (z, i) { if (!c[i]) { t += z.s; if (z.k) k[z.k] = 1; } }); return { t: t, k: k, miss: s.keys.filter(function (y) { return !k[y[0]]; }) }; },
      ok: function (s) { var a = this.st(s); return a.t <= s.max && !a.miss.length; },
      h: function (s) {
        var x = get(s), a = this.st(s), c = x.c, u = E.U(), z = u.l != null && c[u.l] && s.items[u.l], ok = this.ok(s), mx = 100;
        return head(s) + '<div class="trm"><div class="trm__t' + (a.t > s.max ? ' no' : ' ok') + '"><b>' + a.t + ' giây</b><span><u style="width:' + Math.min(100, a.t / mx * 100) + '%"></u><em style="left:' + s.max / mx * 100 + '%"></em></span></div><ul>' + s.keys.map(function (y) { return '<li class="' + (a.k[y[0]] ? 'on' : '') + '">' + esc(y[1]) + '</li>'; }).join('') + '</ul></div>' + '<div class="trl">' + s.items.map(function (y, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + !!c[i] + '" class="' + (c[i] ? 'cut' : '') + '"><span>' + esc(y.t) + '</span><i>' + (c[i] ? 'Đã bỏ' : y.s + ' giây') + '</i></button>' + (z && u.l === i ? '<p class="trl__w ' + (y.k && !a.k[y.k] ? 'no' : '') + '">' + esc(y.k ? (a.k[y.k] ? 'Bỏ được, vì còn một câu khác nói về ý này.' : s.miss[y.k]) : y.w) + '</p>' : ''); }).join('') + '</div>' + (ok ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s), me = this; each('.trl button', 'click', function (b) { var i = +at(b, 'data-i'), o = me.ok(s); x.c[i] = x.c[i] ? 0 : 1; E.U().l = i; redo(); if (!o && me.ok(s)) E.show('.shin'); }); }
    };

    /* bài tự giới thiệu tiếng Nhật */
    var YR = { 1: ['1年', 'いちねん', '1 năm'], 2: ['2年', 'にねん', '2 năm'], 3: ['3年', 'さんねん', '3 năm'], 4: ['4年', 'よねん', '4 năm'], 5: ['5年', 'ごねん', '5 năm'] };
    function yopt() { var e = (d().pf || {}).e; return e === 'new' ? [] : e === 'y2' ? [1, 2] : [3, 4, 5]; }
    function yrs() { var l = yopt(), y = (d().pr13 || {}).y; return l.length ? YR[l.indexOf(y) >= 0 ? y : l[0]] : null; }
    function introLines(s) {
      var x = d()[s.key] || {}, f = s.field[fld()], y = yrs() || ['1年', 'いちねん', '1 năm'], n = E.S().name || 'ミン', l = [{ ja: 'はじめまして。' + n + 'と 申します。', yomi: 'はじめまして。' + n + 'と もうします。', vi: 'Rất vui được gặp. Em tên là ' + n + '.' }, { ja: '専門は ' + f[0] + 'です。', yomi: 'せんもんは ' + f[1] + 'です。', vi: 'Chuyên ngành của em là ' + f[2] + '.' }];
      s.parts.forEach(function (p, i) { var o = p.o[(x.p || {})[i]]; if (o) l.push({ ja: o[0].replace('{y}', y[0]), yomi: o[1].replace('{yk}', y[1]), vi: o[2].replace('{yv}', y[2]) }); });
      l.push({ ja: 'どうぞ よろしく お願いします。', yomi: 'どうぞ よろしく おねがいします。', vi: 'Rất mong được anh chị giúp đỡ.' }); return l;
    }
    function secs(l) { return Math.round(l.reduce(function (n, z) { return n + z.yomi.replace(/[\s、。]/g, '').length / 4.2 + .8; }, 0)); }
    K.intro = {
      ok: function (s) { var p = get(s).p || {}; return s.parts.every(function (z, i) { return p[i] != null; }); },
      h: function (s) {
        var x = get(s), p = x.p || (x.p = {}), u = E.U(), y = yrs(), l = introLines(s), me = this, ev = (d().ev10 || {}).w, a = u.a; if (a == null) { for (a = 0; a < s.parts.length && p[a] != null; a++); u.a = a; }
        return head(s) + (has(ev) ? '<div class="qbox"><small>Chuyện thật của bạn ở ga 10</small><p>' + esc(ev) + '</p></div>' : '') + (yopt().length ? '<div class="yrs"><span>Bạn đã đi làm mấy năm?</span>' + yopt().map(function (k) { return '<button type="button" class="cp" data-y="' + k + '" aria-pressed="' + (y === YR[k]) + '">' + k + (k === 5 ? '+' : '') + '</button>'; }).join('') + '</div>' : '') + s.parts.map(function (z, i) {
          var o = z.o[p[i]]; if (i !== a) return '<button type="button" class="inr' + (o ? ' dn' : '') + '" data-a="' + i + '"><i>' + (o ? A.ic('check', 16) : i + 1) + '</i><span><b>' + esc(z.t) + '</b>' + (o ? '<small lang="ja">' + esc(o[0].replace('{y}', y ? y[0] : '1年')) + '</small>' : '') + '</span></button>';
          return '<section class="ino" id="ino"><h2>' + (i + 1) + '. ' + esc(z.t) + '</h2>' + z.o.map(function (o, k) { if (/\{y\}/.test(o[0]) && !y) return ''; return '<button type="button" data-i="' + i + '" data-k="' + k + '" aria-pressed="' + (p[i] === k) + '"><b lang="ja">' + esc(o[0].replace('{y}', y ? y[0] : '')) + '</b><small>' + esc(o[2].replace('{yv}', y ? y[2] : '')) + '</small></button>'; }).join('') + '</section>';
        }).join('') + (me.ok(s) ? '<div class="ins13" id="scr13"><header><b>Bài của bạn</b><em>khoảng ' + secs(l) + ' giây</em></header>' + l.map(function (z) { return E.jpH(z); }).join('') + '</div>' + btn('all', A.ic('sound', 18) + 'Nghe cả bài', 'btn--soft') + shinSay(s.warn, 'curious') : '');
      },
      w: function (s) {
        var x = get(s), u = E.U(), me = this;
        each('[data-a]', 'click', function (b) { u.a = +at(b, 'data-a'); E.draw(1); }); each('[data-y]', 'click', function (b) { x.y = +at(b, 'data-y'); redo(); });
        each('[data-k]', 'click', function (b) { var i = +at(b, 'data-i'); x.p[i] = +at(b, 'data-k'); for (u.a = 0; u.a < s.parts.length && x.p[u.a] != null; u.a++); redo(); E.show(me.ok(s) ? '#scr13' : '#ino'); });
        on(q('#all'), 'click', function () { E.speak(introLines(s).map(function (z) { return z.yomi; }).join(' ')); });
      },
      val: function (s, x) { return x.p && s.parts.every(function (z, i) { return x.p[i] != null; }) ? introLines(s).map(function (z) { return z.ja; }).join('\n') : ''; }
    };

    /* thu âm: tiếng chỉ nằm trong bộ nhớ của trang, không lưu và không gửi đi */
    var R = { url: {}, mr: null, st: null, t: 0, iv: null };
    function quit() { clearInterval(R.iv); R.iv = null; if (R.mr && R.mr.state !== 'inactive') { R.mr.onstop = null; R.mr.stop(); } if (R.st) R.st.getTracks().forEach(function (t) { t.stop(); }); R.mr = R.st = R.on = null; }
    W.addEventListener('hashchange', function () { quit(); ['a', 'b'].forEach(function (k) { if (R.url[k]) W.URL.revokeObjectURL(R.url[k]); }); R.url = {}; });
    K.rec = {
      ok: function (s) { var x = get(s); return !!(x.a && x.fix != null && x.b); },
      h: function (s) {
        var x = get(s), f = E.stepOf(13, 'pr13'), l = introLines(f), n = R.on || (!x.a ? 'a' : !x.b ? 'b' : ''), u = E.U(), me = this;
        function take(k) { var c = x['c' + k] || (x['c' + k] = {}); return '<section class="tak" id="tk' + k + '"><header><b>Lần ' + (k === 'a' ? 1 : 2) + '</b><em>' + x[k] + ' giây</em></header>' + (R.url[k] ? '<audio controls src="' + R.url[k] + '"></audio>' : '<p class="cap">' + (x.no ? 'Lần này bạn nói không thu âm.' : 'Bản thu đã xóa khi bạn rời màn.') + '</p>') + '<div class="tak__c">' + s.chk.map(function (t, i) { return '<label class="ck1"><input type="checkbox" data-t="' + k + '" data-i="' + i + '"' + (c[i] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>'; }).join('') + '</div></section>'; }
        return head(s) + '<div class="prm' + (u.hd ? ' hd' : '') + '">' + l.map(function (z) { return '<p lang="ja">' + esc(z.ja) + '</p>'; }).join('') + '<button type="button" class="cp" id="hd" aria-pressed="' + !!u.hd + '">' + (u.hd ? 'Hiện chữ' : 'Che chữ') + '</button></div>' +
          (R.on ? '<div class="rcb on"><b id="rt">0</b><span>giây, tối đa ' + s.max + '</span>' + btn('sp', 'Dừng', '') + '</div>' : '') + (x.a && R.on !== 'a' ? take('a') + '<p class="lt" id="fx">Bạn sửa một điểm nào ở lần 2?</p><div class="sug sug--u">' + s.fix.map(function (t, i) { return '<button type="button" data-f="' + i + '" aria-pressed="' + (x.fix === i) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') +
          (n && !R.on && (n === 'a' || x.fix != null) ? '<div class="rcb" id="rcb"><button type="button" class="rcb__m" id="go" aria-label="Bắt đầu lần ' + (n === 'a' ? 1 : 2) + '"><i></i></button><span>Bấm để ' + (x.no ? 'nói' : 'thu') + ' lần ' + (n === 'a' ? 1 : 2) + '</span></div>' : '') + (x.b && R.on !== 'b' ? take('b') + this.cmp(s, x) + shinSay(s.after, 'proud') + btn('re', 'Thu lại từ đầu', 'btn--link') : '') +
          (x.a || R.on ? '' : '<p class="cap">' + esc(s.priv) + '</p>' + (x.no ? '' : btn('nm', 'Không thu được? Nói không cần thu', 'btn--link')));
      },
      cmp: function (s, x) { var c = function (k) { return s.chk.filter(function (t, i) { return (x['c' + k] || {})[i]; }).length; }; return '<div class="cmp3" id="cmp"><div><small>Lần 1</small><b>' + c('a') + '/' + s.chk.length + '</b><span>' + x.a + ' giây</span></div><div><small>Lần 2</small><b>' + c('b') + '/' + s.chk.length + '</b><span>' + x.b + ' giây</span></div></div>'; },
      w: function (s) {
        var x = get(s), me = this;
        function end(k) { var n = Math.max(1, Math.round((Date.now() - R.t) / 1000)); if (n < 5) { quit(); redo(); E.say('Ngắn quá. Bạn thử lại nhé.'); return; } function fin() { quit(); x[k] = Math.min(n, s.max); redo(); E.show('#tk' + k); } clearInterval(R.iv); if (R.mr && R.mr.state !== 'inactive') { R.mr.onstop = function () { R.url[k] = W.URL.createObjectURL(new W.Blob(R.ch, { type: R.mr.mimeType || 'audio/webm' })); fin(); }; R.mr.stop(); } else fin(); }
        function run(k) { R.on = k; R.t = Date.now(); E.draw(1); R.iv = setInterval(function () { var e = q('#rt'), n = Math.floor((Date.now() - R.t) / 1000); if (!e) { quit(); return; } e.textContent = n; if (n >= s.max) end(k); }, 250); }
        on(q('#go'), 'click', function () {
          var k = x.a ? 'b' : 'a', md = W.navigator.mediaDevices; if (W.speechSynthesis) W.speechSynthesis.cancel(); if (x.no) { run(k); return; }
          function none() { x.no = 1; redo(); E.say('Máy chưa cho dùng micro. Bạn vẫn tập nói được, chỉ không có bản thu.'); }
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

    /* chọn câu hỏi lại công ty: 3 câu theo 3 điều ở ga 6, và 2 câu chung */
    K.askend = {
      list: function (s) { var V = W.CDKS_P2.values, t = d().top || {}; return (t.cut && t.o || []).map(function (v) { return { ja: V[v].ask.ja, yomi: V[v].ask.yomi, vi: V[v].ask.vi, w: s.own + V[v].t + '.' }; }).concat(s.more); },
      h: function (s) { var x = get(s), l = this.list(s), z = l[x.v]; return head(s) + '<div class="ech__b">' + A.boss(z ? 'smile' : 'hi') + '<div class="ech__m">' + E.jpH(s.lead) + '</div></div><p class="lt">Bạn hỏi lại</p><div class="opts opts--1">' + l.map(function (y, i) { return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="' + (x.v === i) + '"><b lang="ja">' + esc(y.ja) + '</b><span>' + esc(y.vi) + '</span></button>'; }).join('') + '</div>' + (z ? '<div id="aqz">' + E.jpH(z) + '<div class="qbox"><p>' + esc(z.w) + '</p></div>' + shinSay(s.after, 'proud') + '</div>' : ''); },
      w: function (s) { var x = get(s), l = this.list(s); each('.opt', 'click', function (b) { x.v = +at(b, 'data-i'); x.t = [l[x.v].ja, l[x.v].vi]; redo(); E.speak(l[x.v].yomi); E.show('#aqz'); }); },
      ok: function (s) { var v = get(s).v; return v != null && !!this.list(s)[v]; },
      val: function (s, x) { return x.t ? x.t.join('\n') : ''; }
    };
    return K;
  };
})(window);
