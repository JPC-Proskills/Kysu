/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 4 (kinds-p4.js), ga 14 đến 17 và màn tries ở ga 13 — ES5, nạp trước engine.js.
   Cùng cách viết với kinds-p2.js: { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa, val: chữ để hiện trong Sổ }.
   Bài lưu: gn14 · week14 {c: 7 ngày × 4 ô, sat} · shock14 · bin14 · low14 · fair15 {o: vé, r: lựa chọn} · lack15 · lean15 · cr16 · abc16 · st16 · sig16 · dk17 · ph17 · kit17 · try13.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE4 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay, SRC = W.CDKS_SRC4, DIR = W.CDKS_DIRS;
    var DAY = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'], DS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function at(b, k) { return b.getAttribute(k); }
    function has(t) { return !!(t || '').trim(); }
    function num(n) { return String(n).replace('.', ','); }
    function fld() { return d().field || (d().pf || {}).f || 'ck'; }
    function dir(v) { return E.find(DIR, v); }
    function area(l, v, ph, k) { return '<label class="fl">' + esc(l) + '<textarea rows="2" maxlength="260" data-k="' + k + '" placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function typing(o) { each('textarea', 'input', function (t) { o[at(t, 'data-k')] = t.value; E.save(); E.nav(); }); }
    function src(k) { var x = k && (SRC[k] || W.CDKS_SRC[k]); return x ? '<a class="srcl" target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>' : ''; }

    /* ================= ga 13 ================= */
    /* ba lần phỏng vấn: đoán vì sao trượt, vì sao đậu */
    K.tries = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0; while (n < s.st.length && r[n] != null) n++;
        return head(s) + '<ol class="ltr">' + s.st.map(function (z, i) {
          var o = r[i]; if (i > n) return '<li class="off"><i></i><b>' + esc(z.y) + '</b></li>';
          return '<li class="' + (o == null ? 'cur' : 'dn') + '"><i>' + (o == null ? '' : A.ic('check', 16)) + '</i><b>' + esc(z.y) + '<em class="rsl ' + (z.ok ? 'y' : 'n') + '">' + (z.ok ? 'Đậu' : 'Trượt') + '</em></b><p>' + esc(z.p) + '</p><p class="lt">' + esc(z.q) + '</p><div class="tch">' + z.o.map(function (t, k) { return '<button type="button" data-i="' + i + '" data-k="' + k + '" aria-pressed="' + (o === k) + '"' + (o == null ? '' : ' disabled') + ' class="' + (o == null ? '' : k === z.a ? 'yes' : o === k ? 'non' : '') + '">' + esc(t) + '</button>'; }).join('') + '</div>' + (o == null ? '' : '<p class="ltr__w">' + esc(z.w) + '</p>') + '</li>';
        }).join('') + '</ol>' + (n >= s.st.length ? shinSay(s.after, 'proud') + src(s.s) : '');
      },
      w: function (s) { var x = get(s); each('.tch button', 'click', function (b) { x.r[+at(b, 'data-i')] = +at(b, 'data-k'); redo(); E.show(q('.cur') ? '.cur' : '.shin'); }); },
      ok: function (s) { var r = get(s).r || {}; return s.st.every(function (z, i) { return r[i] != null; }); }
    };

    /* ================= ga 14 ================= */
    /* đoán ba con số, mỗi lần một số */
    K.gnum = {
      a: function (z) { return fld() === 'xd' && z.ax ? z.ax : z.a; },
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0, me = this; while (n < s.items.length && r[n] != null) n++;
        return head(s) + s.items.map(function (z, i) {
          var v = r[i], a = me.a(z); if (i > n) return '';
          return '<section class="gnm" id="gn' + i + '"><header>' + A.pic(z.pic, 42) + '<b>' + esc(z.t) + '</b></header><p>' + esc(z.q.replace('{ng}', fld() === 'xd' ? 'xây dựng' : 'sản xuất')) + '</p>' +
            (v == null ? '<strong id="gv">? ' + z.u + '</strong><input type="range" id="gr" min="0" max="' + z.max + '" step="' + (z.st || 1) + '" value="0" aria-label="' + esc(z.t) + '">' + btn('gg', 'Chốt', 'btn--soft') :
              '<div class="gnm__b"><span>Bạn đoán</span><i><u class="me" style="width:' + v / z.max * 100 + '%"></u></i><b>' + v + '</b><span>Thực tế</span><i><u style="width:' + a / z.max * 100 + '%"></u></i><b>' + num(a) + '</b></div><p class="gnm__w">' + esc(z.w) + '</p>' + src(z.s)) + '</section>';
        }).join('') + (n >= s.items.length ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) {
        var x = get(s), n = 0, u = E.U(); while (n < s.items.length && x.r[n] != null) n++;
        on(q('#gr'), 'input', function () { q('#gv').textContent = this.value + ' ' + s.items[n].u; u.m = 1; });
        on(q('#gg'), 'click', function () { if (!u.m) { E.say('Bạn kéo thanh để đoán nhé.'); return; } x.r[n] = +q('#gr').value; u.m = 0; redo(); q('#gn' + n).scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      },
      ok: function (s) { var r = get(s).r || {}; return s.items.every(function (z, i) { return r[i] != null; }); }
    };

    /* xếp tuần: 7 ngày, ngày thường 4 ô 1 giờ, ngày nghỉ 4 ô 2 giờ */
    function wk() { var x = d().week14 || (d().week14 = {}), i; if (!x.c) { x.c = []; for (i = 0; i < 7; i++) x.c.push([0, 0, 0, 0]); x.sat = fld() === 'xd' ? 1 : 0; } return x; }
    function hr(i) { return i < 5 ? 1 : 2; }
    function off(x, i, k) { return i === 5 && x.sat && k < 3; }
    function sum(c) { var t = { jp: 0, ng: 0, nha: 0, ngh: 0, goi: 0, n: 0 }; c.forEach(function (r, i) { r.forEach(function (v) { if (v) { t[v] += hr(i); t.n++; } }); }); return t; }
    function grid(s, x, c, o) {
      var P = {}; s.forEach(function (z) { P[z[0]] = z; });
      return '<div class="wk">' + c.map(function (r, i) {
        var a = i === 0 ? '<div class="wk__h"><span></span><span>6–7</span><span></span><span>19–20</span><span>20–21</span><span>21–22</span></div>' : i === 5 ? '<div class="wk__h"><span></span><span>Sáng</span><span></span><span>Trưa</span><span>Chiều</span><span>Tối</span></div>' : '';
        return a + '<div class="wk__r"><b>' + DS[i] + '</b>' + r.map(function (v, k) {
          var z = v && P[v], w = k === 0 && i < 5 ? '<i class="wk__w" title="Giờ làm và đi lại">làm</i>' : k === 0 ? '<i></i>' : '', l = DAY[i] + ', ô ' + (k + 1) + ': ' + (z ? z[1] : 'trống');
          if (off(x, i, k)) return '<span class="wk__o">làm</span>' + w;
          return (o ? '<span class="wk__c' + (o(i, k) ? ' hit' : '') + '" style="' + (z ? '--p:' + z[3] : '') + '">' + (z ? A.pic(z[2], 24) : '') + '</span>' : '<button type="button" class="wk__c' + (z ? ' on' : '') + '" data-i="' + i + '" data-c="' + k + '" style="' + (z ? '--p:' + z[3] : '') + '" aria-label="' + esc(l) + '">' + (z ? A.pic(z[2], 24) : '') + '</button>') + w;
        }).join('') + '</div>';
      }).join('') + '</div>';
    }
    K.week = {
      chk: function (x) {
        var t = sum(x.c), free = x.sat ? 25 : 28, l = [], full = t.n >= free - 4, st = 0, hv = 0;
        x.c.forEach(function (r) { var a = r.filter(function (v) { return v === 'jp' || v === 'ng'; }).length; if (!a) st = 1; if (a > 3) hv = 1; });
        if (!full) l.push(['in', 'Còn ' + (free - t.n) + ' ô trống. Bạn có thể để trống tối đa 4 ô.']);
        else {
          if (t.jp < 5) l.push(['no', 'Tiếng Nhật mới có ' + t.jp + ' giờ. Ít hơn 5 giờ mỗi tuần thì rất khó tiến.']);
          if (t.nha < 3) l.push(['no', 'Việc nhà mới có ' + t.nha + ' giờ. Ai nấu ăn và giặt đồ?']);
          if (t.ngh < 6) l.push(['no', 'Nghỉ và vận động mới có ' + t.ngh + ' giờ. Lịch này khó giữ quá 1 tháng.']);
          if (!t.goi) l.push(['no', 'Cả tuần chưa có lúc nào để nói chuyện với gia đình, bạn bè.']);
          if (hv) l.push(['no', 'Có ngày học cả 4 ô. Bạn bớt ra.']);
          if (!t.ng) l.push(['wa', 'Chưa có giờ học nghề. Muốn thi bằng cấp thì cần có.']);
          if (!st) l.push(['wa', 'Ngày nào cũng học. Bạn thử để 1 ngày không học.']);
        }
        return { t: t, l: l, full: full };
      },
      h: function (s) {
        var x = wk(), u = E.U(), c = this.chk(x), on1 = u.p || (u.p = 'jp');
        return head(s) + '<div class="wkp" role="group" aria-label="Chọn việc">' + s.pal.map(function (z) { return '<button type="button" data-p="' + z[0] + '" aria-pressed="' + (on1 === z[0]) + '" style="--p:' + z[3] + '">' + A.pic(z[2], 28) + '<b>' + esc(z[1]) + '</b><i>' + c.t[z[0]] + ' giờ</i></button>'; }).join('') + '</div>' +
          grid(s.pal, x, x.c) + '<p class="cap">Ngày thường mỗi ô 1 giờ. Thứ Bảy, Chủ Nhật mỗi ô 2 giờ. Bấm lại vào ô để xóa.</p><div class="row">' + btn('cp', 'Chép thứ Hai sang các ngày thường', 'btn--soft btn--s') + btn('sa', x.sat ? 'Thứ Bảy được nghỉ' : 'Thứ Bảy đi làm', 'btn--soft btn--s') + '</div><div class="chk">' + c.l.map(function (z) { return '<p class="' + z[0] + '">' + esc(z[1]) + '</p>'; }).join('') + '</div>' + (this.ok(s) ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) {
        var x = wk(), u = E.U();
        function ch() { d().shock14 = {}; redo(); }
        each('[data-p]', 'click', function (b) { u.p = at(b, 'data-p'); redo(); });
        each('[data-c]', 'click', function (b) { var r = x.c[+at(b, 'data-i')], k = +at(b, 'data-c'); r[k] = r[k] === u.p ? 0 : u.p; ch(); });
        on(q('#cp'), 'click', function () { if (!x.c[0].some(Boolean)) { E.say('Bạn xếp thứ Hai trước nhé.'); return; } for (var i = 1; i < 5; i++) x.c[i] = x.c[0].slice(); ch(); });
        on(q('#sa'), 'click', function () { x.sat = x.sat ? 0 : 1; if (x.sat) x.c[5] = [0, 0, 0, x.c[5][3]]; ch(); });
      },
      ok: function () { var c = this.chk(wk()); return c.full && !c.l.some(function (z) { return z[0] === 'no'; }); },
      val: function (s) { var t = sum(wk().c); return s.pal.map(function (z) { return z[1] + ': ' + t[z[0]] + ' giờ'; }).join('\n'); }
    };

    /* tuần bận: ba chuyện lấy mất ô, mỗi chuyện chọn một cách */
    var HOW = [['mv', 'Dời giờ học, lấy bớt giờ nghỉ'], ['sh', 'Học bản ngắn 15 phút'], ['no', 'Tuần này bỏ phần đó']];
    K.shock = {
      calc: function (s, x) {
        var c = wk().c, t = sum(c), a = t.jp + t.ng, keep = a, rest = t.ngh, ls = [];
        s.ev.forEach(function (e, i) {
          var h = 0, f = 0, days = {}, r = (x.r || {})[i]; e.l.forEach(function (p) { var v = c[p[0]][p[1]]; if (v === 'jp' || v === 'ng') { h += hr(p[0]); days[p[0]] = 1; } if (v === 'ngh') f += hr(p[0]); });
          ls.push({ h: h, f: f }); if (r == null || r === 'st') return; if (!e.soc && i !== 1) rest -= f; keep -= h; if (r === 'mv') { keep += h; rest -= h; } if (r === 'sh') keep += .25 * Object.keys(days).length;
        });
        return { a: a, keep: Math.max(0, keep), rest: Math.max(0, rest), ls: ls };
      },
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), P = E.stepOf(14, 'week14').pal, w = wk(), n = 0, c, pct, hit; while (n < s.ev.length && r[n] != null) n++;
        if (!sum(w.c).n) return head({ h: s.h, p: 'Bạn chưa xếp lịch tuần. Quay lại màn trước để xếp nhé.' });
        c = this.calc(s, x); pct = c.a ? Math.round(c.keep / c.a * 100) : 0;
        hit = function (i, k) { return s.ev.slice(0, n + 1).some(function (e, j) { return r[j] !== 'st' && e.l.some(function (p) { return p[0] === i && p[1] === k; }); }); };
        return head(s) + grid(P, w, w.c, hit) + '<div class="shk">' + s.ev.map(function (e, i) {
          if (i > n) return ''; var z = c.ls[i], o = r[i];
          return '<section class="shk__e' + (i === n ? ' new' : '') + '"><header>' + A.pic(e.pic, 36) + '<b>' + esc(e.t) + '</b></header><p>' + (z.h ? 'Mất ' + z.h + ' giờ học trong lịch của bạn.' : 'Lúc đó bạn không xếp giờ học, nên không mất giờ học nào.') + '</p><div class="tch">' + (!z.h ? e.soc ? [['no', 'Đi chơi với mọi người'], ['st', 'Xin hẹn lần sau']] : [['no', 'Tốt, xem chuyện tiếp theo']] : e.soc ? [['mv', 'Đi, rồi học bù vào giờ nghỉ khác'], ['sh', 'Đi, tối về học 15 phút'], ['no', 'Đi, bỏ phần học hôm đó'], ['st', 'Xin hẹn lần sau, học như lịch']] : HOW).map(function (h) { return '<button type="button" data-i="' + i + '" data-h="' + h[0] + '" aria-pressed="' + (o === h[0]) + '">' + h[1] + '</button>'; }).join('') + '</div></section>';
        }).join('') + '</div>' + (n >= s.ev.length ? '<div class="shk__s" id="sks"><div><small>Giờ học giữ được</small><b>' + pct + '%</b><span>' + num(c.keep) + ' trên ' + c.a + ' giờ</span></div><div><small>Giờ nghỉ còn lại</small><b>' + num(c.rest) + '</b><span>giờ trong tuần</span></div></div>' + shinSay(c.rest < 4 ? 'Bạn giữ được giờ học, nhưng giờ nghỉ còn rất ít. Một tuần thì được, bốn tuần liền thì dễ ốm. Bạn thử đổi một lựa chọn xem.' : pct < 60 ? 'Bạn mất nhiều giờ học, nhưng còn sức. Tuần sau quay lại lịch cũ là được. Điều cần tránh là bỏ luôn tuần sau nữa.' : 'Lịch này chịu được một tuần bận: việc học không đứt, và bạn vẫn có lúc nghỉ.', pct >= 60 && c.rest >= 4 ? 'proud' : 'hi') + '<p class="cap">' + (r[2] === 'st' ? 'Từ chối một lần thì không sao. Nếu lần nào cũng từ chối, mọi người sẽ ít rủ bạn hơn.' : 'Buổi đi chơi này cũng là lúc bạn nói tiếng Nhật nhiều nhất trong tuần.') + '</p>' : '');
      },
      w: function (s) { var x = get(s), t = s.ev.length; each('[data-h]', 'click', function (b) { var f = !q('#sks'); x.r[+at(b, 'data-i')] = at(b, 'data-h'); redo(); if (f && q('#sks')) E.show('#sks'); else E.show('.shk__e.new'); }); },
      ok: function (s) { var r = get(s).r || {}; return !!sum(wk().c).n && s.ev.every(function (e, i) { return r[i] != null; }); }
    };

    /* xếp từng câu hỏi vào 3 nhóm */
    K.bins = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0, z; while (n < s.items.length && r[n] != null) n++; z = s.items[n];
        function nm(v) { return s.bins.filter(function (b) { return b[0] === v; })[0][1]; }
        return head(s) + (z ? '<div class="bnq"><small>' + (n + 1) + '/' + s.items.length + '</small><p>' + esc(z.t) + '</p></div><div class="bnb">' + s.bins.map(function (b) { return '<button type="button" data-b="' + b[0] + '">' + A.pic(b[2], 36) + '<b>' + esc(b[1]) + '</b></button>'; }).join('') + '</div>' : '') +
          s.items.slice(0, n).map(function (y, i) { var g = r[i] === y.a; return '<article class="bna' + (g ? '' : ' no') + '"><b>' + esc(y.t) + '</b><span>' + esc(nm(y.a)) + (g ? '' : '<small>Bạn chọn: ' + esc(nm(r[i])) + '</small>') + '</span><p>' + esc(y.w) + '</p></article>'; }).reverse().join('') + (z ? '' : shinSay(s.after, 'proud') + btn('re', 'Làm lại', 'btn--link'));
      },
      w: function (s) { var x = get(s), n = Object.keys(x.r).length; each('[data-b]', 'click', function (b) { x.r[n] = at(b, 'data-b'); redo(); q('h1').scrollIntoView({ block: 'start' }); }); on(q('#re'), 'click', function () { x.r = {}; redo(); }); },
      ok: function (s) { return Object.keys(get(s).r || {}).length >= s.items.length; }
    };

    /* ================= ga 15 ================= */
    K.fair = {
      h: function (s) {
        var x = get(s), o = x.o || (x.o = []), r = x.r || (x.r = {}), u = E.U(), v = u.v, z = v && s.d[v], m = v && dir(v), all = this.ok(s), g, e;
        if (z) {
          g = r[v]; return '<button type="button" class="btn btn--link fr__b" id="bk">' + A.ic('back', 18) + ' Năm hướng đi</button><article class="fr" style="--p:' + m.c + '"><header>' + A.pic(m.pic, 46) + '<div><small>' + esc(m.t) + '</small><h1>' + esc(z.n) + '</h1><p>' + (z.jn ? '<span lang="ja">' + esc(z.jn) + '</span>. ' : '') + esc(z.r) + '</p></div></header><ol class="fr__p">' + z.p.map(function (k) { return '<li><b>' + esc(k[0]) + '</b><span>' + esc(k[1]) + '</span></li>'; }).join('') + '</ol><p class="fr__q">' + esc(z.q) + '</p><div class="tch">' + z.o.map(function (t, i) { return '<button type="button" data-o="' + i + '" aria-pressed="' + (g === i) + '"' + (g == null ? '' : ' disabled') + ' class="' + (g != null && z.a.indexOf(i) >= 0 ? 'yes' : '') + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
            (g == null ? '' : '<div id="frw"><p class="fr__w"><small>Chuyện thật</small>' + esc(z.w) + '</p>' + src(z.s) + src(z.s2) + '<div class="fr__g"><p class="y"><small>Được</small>' + esc(z.y) + '</p><p class="n"><small>Mất</small>' + esc(z.x) + '</p></div><p class="fr__c"><small>Cần biết trước</small>' + esc(z.c) + (z.cs ? src(z.cs) : '') + '</p><div class="fr__e"><small>Thêm một người nữa</small><b>' + esc(z.e.n) + '</b><p>' + esc(z.e.p) + '</p>' + src(z.e.s) + '</div>' + btn('ok', 'Xem xong, về 5 hướng', 'btn--soft') + '</div>') + '</article>';
        }
        e = Math.max(0, s.max - o.length);
        return head(s) + '<p class="tkt" aria-label="Còn ' + e + ' vé">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < e ? '' : 'u') + '">Vé ' + (i + 1) + '</i>'; }).join('') + '</p><div class="frl">' + DIR.map(function (m) {
          var op = o.indexOf(m.v) >= 0, dn = r[m.v] != null, w = s.d[m.v], lk = !op && !e && !all;
          return '<button type="button" data-v="' + m.v + '" style="--p:' + m.c + '" class="' + (dn ? 'dn' : '') + '"' + (lk ? ' disabled' : '') + '>' + A.pic(m.pic, 44) + '<span><b>' + esc(m.t) + '</b><small>' + (dn || op ? esc(w.n) : all ? 'Đọc thêm, không mất vé' : esc(w.r.split(',')[0]) + ' kể chuyện') + '</small></span>' + (dn ? A.ic('check', 22) : A.ic('next', 22)) + '</button>';
        }).join('') + '</div>' + (all ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        function top() { redo(); W.scrollTo(0, 0); }
        each('[data-v]', 'click', function (b) { var v = at(b, 'data-v'); if (x.o.indexOf(v) < 0 && x.o.length < s.max) x.o.push(v); u.v = v; top(); });
        each('[data-o]', 'click', function (b) { x.r[u.v] = +at(b, 'data-o'); redo(); E.show('.fr__w'); });
        on(q('#bk'), 'click', function () { u.v = null; top(); }); on(q('#ok'), 'click', function () { u.v = null; top(); });
      },
      ok: function (s) { var x = get(s); return (x.o || []).length >= s.max && x.o.every(function (v) { return (x.r || {})[v] != null; }); }
    };
    function seen() { var o = (d().fair15 || {}).o || []; return o.length ? o : ['cg', 'dc', 've']; }
    K.lack = {
      h: function (s) { var x = get(s); return head(s) + seen().map(function (v) { var m = dir(v), l = x[v] || []; return '<section class="lck" style="--p:' + m.c + '"><h2>' + A.pic(m.pic, 32) + esc(m.t) + '</h2><div class="sug sug--u">' + s.o.map(function (z) { return '<button type="button" data-v="' + v + '" data-k="' + z[0] + '" aria-pressed="' + (l.indexOf(z[0]) >= 0) + '">' + esc(z[1]) + '</button>'; }).join('') + '</div></section>'; }).join('') + this.say(s, x); },
      say: function (s, x) { if (!this.ok(s)) return ''; var n = {}, b; seen().forEach(function (v) { x[v].forEach(function (k) { n[k] = (n[k] || 0) + 1; }); }); b = s.o.filter(function (z) { return n[z[0]] > 1; }).sort(function (a, c) { return n[c[0]] - n[a[0]]; })[0]; return shinSay(b ? '“' + b[1] + '” thiếu ở ' + n[b[0]] + ' hướng. Bạn lo điều này trước thì sau này chọn hướng nào cũng dùng được.' : 'Mỗi hướng bạn thiếu một thứ khác nhau. Vì vậy, chọn hướng sớm sẽ giúp bạn biết nên chuẩn bị gì.', 'proud'); },
      w: function (s) { var x = get(s); each('.lck button', 'click', function (b) { var v = at(b, 'data-v'), k = at(b, 'data-k'), l = x[v] || (x[v] = []), i = l.indexOf(k); if (i >= 0) l.splice(i, 1); else if (l.length >= 2) { E.say('Mỗi hướng chọn tối đa 2 điều. Bạn bỏ bớt 1 điều nhé.'); return; } else l.push(k); redo(); }); },
      ok: function (s) { var x = get(s); return seen().every(function (v) { return (x[v] || []).length; }); },
      val: function (s, x) { return seen().map(function (v) { return x[v] && x[v].length ? dir(v).t + ': ' + x[v].map(function (k) { return s.o.filter(function (z) { return z[0] === k; })[0][1]; }).join(', ') : ''; }).filter(Boolean).join('\n'); }
    };
    K.lean = {
      h: function (s) { var x = get(s); return head(s) + '<div class="frl">' + seen().map(function (v) { var m = dir(v); return '<button type="button" data-v="' + v + '" aria-pressed="' + (x.v === v) + '" style="--p:' + m.c + '">' + A.pic(m.pic, 44) + '<span><b>' + esc(m.t) + '</b></span>' + (x.v === v ? A.ic('check', 22) : '') + '</button>'; }).join('') + '</div>' + (x.v ? '<div id="lnw">' + area(s.l1, x.w, s.p1, 'w') + area(s.l2, x.c, s.p2, 'c') + '</div>' : ''); },
      w: function (s) { var x = get(s); each('[data-v]', 'click', function (b) { x.v = at(b, 'data-v'); redo(); E.show('#lnw'); }); typing(x); },
      ok: function (s) { var x = get(s); return !!x.v && has(x.w) && has(x.c); },
      val: function (s, x) { return x.v ? dir(x.v).t + '\nVì: ' + (x.w || '') + '\nSẽ đổi ý nếu: ' + (x.c || '') : ''; }
    };

    /* ================= ga 16 ================= */
    K.cross = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), n = 0; while (n < s.st.length && r[n] != null) n++;
        return head(s) + '<div class="crs">' + s.st.map(function (z, i) {
          var o = r[i]; if (i > n) return '';
          return '<section id="cr' + i + '"><header>' + A.pic(z.pic, 44) + '<b>' + esc(z.y) + '</b></header><p>' + esc(z.p) + '</p><p class="fr__q">' + esc(z.q) + '</p><div class="tch">' + z.o.map(function (t, k) { return '<button type="button" data-i="' + i + '" data-k="' + k + '" aria-pressed="' + (o === k) + '"' + (o == null ? '' : ' disabled') + ' class="' + (o != null && k === z.a ? 'yes' : '') + '">' + esc(t) + '</button>'; }).join('') + '</div>' + (o == null ? '' : '<p class="gnm__w">' + esc(z.w) + '</p>') + '</section>';
        }).join('') + (n >= s.st.length ? '<section class="end"><header>' + A.pic('house', 44) + '<b>Yamaguchi, Nhật Bản</b></header></section>' : '') + '</div>' + (n >= s.st.length ? shinSay(s.after, 'proud') + src(s.s) : '');
      },
      w: function (s) { var x = get(s); each('.tch button', 'click', function (b) { var i = +at(b, 'data-i'); x.r[i] = +at(b, 'data-k'); redo(); E.show('#cr' + i + ' .gnm__w'); }); },
      ok: function (s) { var r = get(s).r || {}; return s.st.every(function (z, i) { return r[i] != null; }); }
    };
    var PL = ['a', 'b', 'c'], CO = { t: '#D99A0B', n: '#2C5BC4', q: '#7A55D3' };
    function plans() { var x = d().abc16 || (d().abc16 = {}), l = (d().lean15 || {}).v; PL.forEach(function (p, i) { if (!x[p]) x[p] = { v: i ? '' : l || '', t: 0, n: 0, q: 0 }; }); return x; }
    function tot(p) { return p.t + p.n + p.q; }
    function bar(p) { return '<div class="cns" role="img" aria-label="Tiền ' + p.t + ', tay nghề ' + p.n + ', người quen ' + p.q + '">' + ['t', 'n', 'q'].map(function (k) { var o = '', i; for (i = 0; i < p[k]; i++) o += '<i style="background:' + CO[k] + '"></i>'; return o; }).join('') + new Array(Math.max(0, 10 - tot(p)) + 1).join('<i class="e"></i>') + '</div>'; }
    K.abc = {
      h: function (s) {
        var x = plans(), u = E.U(), p = u.p || (u.p = PL.filter(function (k) { return !x[k].v || tot(x[k]) < 10; })[0] || 'a'), y = x[p], us = PL.map(function (k) { return x[k].v; });
        return head(s) + '<div class="abt" role="tablist">' + PL.map(function (k) { var z = x[k]; return '<button type="button" role="tab" data-p="' + k + '" aria-selected="' + (k === p) + '" class="' + (z.v && tot(z) === 10 ? 'dn' : '') + '"><b>' + k.toUpperCase() + '</b><small>' + (z.v ? esc(dir(z.v).t) : 'Chưa chọn') + '</small></button>'; }).join('') + '</div><section class="abp"><p class="lt">Kế hoạch ' + p.toUpperCase() + ' đi hướng nào?</p><div class="sug sug--u">' + DIR.map(function (m) { var o = us.indexOf(m.v); return '<button type="button" data-v="' + m.v + '" aria-pressed="' + (y.v === m.v) + '"' + (o >= 0 && PL[o] !== p ? ' disabled' : '') + '>' + esc(m.t) + '</button>'; }).join('') + '</div><p class="lt">Còn ' + (10 - tot(y)) + ' đồng để chia</p>' + bar(y) + s.c.map(function (c) { return '<div class="abc__r" style="--p:' + CO[c[0]] + '">' + A.pic(c[2], 34) + '<p><b>' + c[1] + '</b><small>' + c[3] + '</small></p><button type="button" data-c="' + c[0] + '" data-d="-1"' + (y[c[0]] ? '' : ' disabled') + ' aria-label="Bớt ' + c[1] + '">−</button><i>' + y[c[0]] + '</i><button type="button" data-c="' + c[0] + '" data-d="1"' + (tot(y) < 10 ? '' : ' disabled') + ' aria-label="Thêm ' + c[1] + '">+</button></div>'; }).join('') + (y.v && tot(y) === 10 && p !== 'c' ? btn('nx', 'Sang kế hoạch ' + PL[PL.indexOf(p) + 1].toUpperCase(), 'btn--soft') : '') + '</section>';
      },
      w: function () {
        var x = plans(), u = E.U();
        function ch() { d().st16 = {}; redo(); }
        each('[data-p]', 'click', function (b) { u.p = at(b, 'data-p'); redo(); }); each('[data-v]', 'click', function (b) { x[u.p].v = at(b, 'data-v'); ch(); });
        each('[data-c]', 'click', function (b) { x[u.p][at(b, 'data-c')] += +at(b, 'data-d'); ch(); }); on(q('#nx'), 'click', function () { u.p = PL[PL.indexOf(u.p) + 1]; redo(); E.show('.abt'); });
      },
      ok: function () { var x = plans(); return PL.every(function (k) { return x[k].v && tot(x[k]) === 10; }); },
      val: function () { var x = plans(); return PL.map(function (k) { var p = x[k]; return p.v ? k.toUpperCase() + ': ' + dir(p.v).t + ' (tiền ' + p.t + ', tay nghề ' + p.n + ', người quen ' + p.q + ')' : ''; }).filter(Boolean).join('\n'); }
    };
    K.storm = {
      f: function (e, p) { return (e.k === 'nq' ? p.n + p.q : p[e.k]) >= e.m; },
      h: function (s) {
        var x = get(s), P = plans(), me = this, sc, mx, good;
        if (!PL.every(function (k) { return tot(P[k]) === 10; })) return head({ h: s.h, p: 'Bạn chưa chia đủ đồng xu ở màn trước. Quay lại chia nhé.' });
        sc = PL.map(function (k) { return s.ev.filter(function (e) { return me.f(e, P[k]); }).length; }); mx = Math.max.apply(null, sc); good = x.g != null && sc[x.g] === mx;
        return head(s) + '<div class="stg">' + PL.map(function (k, i) { return '<button type="button" data-g="' + i + '" aria-pressed="' + (x.g === i) + '"' + (x.o ? ' disabled' : '') + '><b>' + k.toUpperCase() + '</b><small>' + esc(P[k].v ? dir(P[k].v).t : '') + '</small>' + bar(P[k]) + '</button>'; }).join('') + '</div>' + (x.g != null && !x.o ? btn('go', 'Xem kết quả', 'btn--soft') : '') +
          (x.o ? '<div id="sto"><table class="stt"><thead><tr><th>Chuyện không may</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>' + s.ev.map(function (e) { return '<tr><th>' + esc(e.t) + '<small>Cần: ' + esc(e.l) + '</small></th>' + PL.map(function (k) { var y = me.f(e, P[k]); return '<td class="' + (y ? 'y' : 'n') + '">' + (y ? A.ic('check', 20) + '<span class="vh">Chịu được</span>' : '<b aria-label="Chưa chịu được">✕</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '<tr class="t"><th>Chịu được</th>' + sc.map(function (n) { return '<td><b>' + n + '/5</b></td>'; }).join('') + '</tr></tbody></table><p class="cap">' + esc(s.note) + '</p>' + shinSay((Math.min.apply(null, sc) === mx ? 'Ba kế hoạch chịu được như nhau. ' : good ? 'Bạn đoán đúng. ' : 'Bạn đoán ' + PL[x.g].toUpperCase() + ', nhưng ' + PL.filter(function (k, i) { return sc[i] === mx; }).map(function (k) { return k.toUpperCase(); }).join(' và ') + ' chịu được nhiều hơn. ') + s.after) + '<p class="lt">Kế hoạch A chưa lo được chuyện nào? Bạn chọn 1 chuyện sẽ lo thêm.</p><div class="sug sug--u">' + s.ev.map(function (e, i) { return me.f(e, P.a) ? '' : '<button type="button" data-e="' + i + '" aria-pressed="' + (x.e === i) + '">' + esc(e.t) + '</button>'; }).join('') + '</div></div>' : '');
      },
      w: function (s) { var x = get(s); each('[data-g]', 'click', function (b) { x.g = +at(b, 'data-g'); redo(); E.show('#go'); }); on(q('#go'), 'click', function () { x.o = 1; redo(); E.show('.stt'); }); each('[data-e]', 'click', function (b) { x.e = +at(b, 'data-e'); redo(); }); },
      ok: function (s) { var x = get(s); return !!x.o && x.e != null; },
      val: function (s, x) { return x.e == null ? '' : s.ev[x.e].t; }
    };

    /* ================= ga 17 ================= */
    K.deck = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), kp = x.k || (x.k = []), u = E.U(), i = u.i, z = i != null && s.items[i], g, n = Object.keys(r).length;
        if (z) {
          g = r[i]; return '<button type="button" class="btn btn--link fr__b" id="bk">' + A.ic('back', 18) + ' Các thẻ</button><article class="dkc"><header>' + A.pic(z.pic, 48) + '<div><h1>' + esc(z.t) + '</h1><small>' + esc(z.who) + '</small></div></header><p>' + esc(z.p) + '</p><p class="fr__q">Bạn sẽ làm gì?</p><div class="dko">' + z.o.map(function (o, k) { return '<button type="button" data-o="' + k + '" aria-pressed="' + (g === k) + '"' + (g == null ? '' : ' disabled') + '><b>' + esc(o[0]) + '</b>' + (g == null ? '' : '<small>' + esc(o[1]) + '</small>') + '</button>'; }).join('') + '</div>' +
            (g == null ? '' : '<div id="dkr"><p class="fr__w"><small>' + (z.a < 0 ? 'Họ nghĩ gì' : 'Người đó đã làm gì') + '</small>' + esc(z.r) + '</p>' + src(z.s) + src(z.s2) + '<div class="dkk"><small>Cách rút ra</small><b>' + esc(z.k) + '</b><button type="button" id="kp" aria-pressed="' + (kp.indexOf(i) >= 0) + '">' + (kp.indexOf(i) >= 0 ? 'Đã giữ' : 'Giữ cách này') + '</button></div>' + btn('ok', n < s.items.length ? 'Rút thẻ khác' : 'Về các thẻ', 'btn--soft') + '</div>') + '</article>';
        }
        return head(s) + '<p class="cap">Đã rút ' + n + ' thẻ. Đã giữ ' + kp.length + ' cách.</p><div class="dkg">' + s.items.map(function (y, k) { var o = r[k] != null; return '<button type="button" data-i="' + k + '" class="' + (o ? 'dn' : '') + '">' + (o ? A.pic(y.pic, 40) + '<b>' + esc(y.t) + '</b>' + (kp.indexOf(k) >= 0 ? '<em>Đã giữ</em>' : '') : '<i>?</i><b>Thẻ ' + (k + 1) + '</b>') + '</button>'; }).join('') + '</div>' + (this.ok(s) ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        function top() { redo(); W.scrollTo(0, 0); }
        each('[data-i]', 'click', function (b) { u.i = +at(b, 'data-i'); top(); }); each('[data-o]', 'click', function (b) { x.r[u.i] = +at(b, 'data-o'); redo(); E.show('.fr__w'); });
        on(q('#kp'), 'click', function () { var k = x.k.indexOf(u.i); if (k >= 0) x.k.splice(k, 1); else x.k.push(u.i); redo(); });
        on(q('#ok'), 'click', function () { u.i = null; top(); }); on(q('#bk'), 'click', function () { u.i = null; top(); });
      },
      ok: function (s) { var x = get(s); return Object.keys(x.r || {}).length >= s.min && (x.k || []).length >= s.keep; },
      val: function (s, x) { return (x.k || []).map(function (i) { return s.items[i].t + ': ' + s.items[i].k; }).join('\n'); }
    };

    K.phone = {
      h: function (s) {
        var x = get(s), dn = x.d || (x.d = []), u = E.U(), a = u.a, all = dn.length === s.items.length;
        return head(s) + (all ? '' : '<div class="phq">' + s.items.map(function (z, i) { return dn.indexOf(i) >= 0 ? '' : '<button type="button" data-a="' + i + '" aria-pressed="' + (a === i) + '">' + A.pic(z.pic, 34) + '<span>' + esc(z.t) + '</span></button>'; }).join('') + '</div><p class="lt" id="phl">Nơi cần gọi hoặc nói</p><div class="phb">' + s.ord.map(function (i) { var z = s.items[i]; return dn.indexOf(i) >= 0 ? '' : '<button type="button" data-b="' + i + '" class="' + (u.bad === i ? 'bad' : '') + '">' + esc(z.n) + '</button>'; }).join('') + '</div>' + (u.bad != null ? '<div class="qbox qbox--n"><p>' + esc(s.items[a].no) + ' Bạn chọn lại nhé.</p></div>' : '')) +
          (dn.length ? '<div class="phc">' + dn.map(function (i) { var z = s.items[i]; return '<article><small>' + esc(z.t) + '</small><b>' + esc(z.n) + '</b><strong' + (/^\d/.test(z.num) ? '' : ' lang="ja"') + '>' + esc(z.num) + '</strong><p>' + esc(z.h) + '</p>' + src(z.s) + '</article>'; }).join('') + '</div>' : '') + (all ? shinSay(s.after, 'proud') + btn('im', 'Tạo ảnh để lưu', 'btn--soft') + '<div id="io"></div>' : '');
      },
      w: function (s) {
        var x = get(s), u = E.U(), me = this;
        each('[data-a]', 'click', function (b) { u.a = +at(b, 'data-a'); u.bad = null; E.draw(1); E.show('#phl'); });
        each('[data-b]', 'click', function (b) { var i = +at(b, 'data-b'); if (u.a == null) { E.say('Bạn chọn một chuyện ở trên trước nhé.'); return; } if (i === u.a) { x.d.push(i); u.a = u.bad = null; redo(); E.show('.phc article:last-child'); } else { u.bad = i; E.draw(1); E.show('.qbox--n'); } });
        on(q('#im'), 'click', function () { var p = me.png(s); q('#io').innerHTML = '<img class="cardimg" alt="Số điện thoại cần gọi ở Nhật" src="' + p + '"><a class="btn btn--soft" download="so-can-goi.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); });
      },
      png: function (s) {
        var c = document.createElement('canvas'), g = c.getContext('2d'), F = '"Be Vietnam Pro","Noto Sans JP",sans-serif', y = 170; c.width = 900; c.height = 1200;
        function wr(t, w, h) { var l = ''; t.split(' ').forEach(function (k) { if (g.measureText(l + k).width > w) { g.fillText(l, 80, y); y += h; l = ''; } l += k + ' '; }); g.fillText(l, 80, y); y += h; }
        g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 1200); g.fillStyle = '#fff'; g.fillRect(36, 36, 828, 1128); g.fillStyle = '#18203F'; g.font = '800 38px ' + F; g.fillText('Số cần gọi khi ở Nhật', 80, 108);
        s.items.forEach(function (z) { g.fillStyle = '#4A5275'; g.font = '600 23px ' + F; wr(z.n, 740, 46); g.fillStyle = '#2149A6'; g.font = '800 40px ' + F; g.fillText(z.num, 80, y); y += 36; g.fillStyle = '#18203F'; g.font = '500 21px ' + F; wr(z.h, 740, 30); y += 28; });
        g.fillStyle = '#4A5275'; g.font = '600 19px ' + F; g.fillText('Kiểm tra lại giờ nghe máy trước khi bay. Career Design cho Kỹ sư, 12/2026', 80, 1136); return c.toDataURL('image/png');
      },
      ok: function (s) { return (get(s).d || []).length === s.items.length; }
    };

    K.kit = {
      h: function (s) {
        var x = get(s), D = E.stepOf(17, 'dk17'), k = (d().dk17 || {}).k || [], w = (d().feel || {}).worry;
        return head(s) + (has(w) ? '<div class="qbox"><small>Ở ga 5, bạn viết điều mình lo nhất</small><p>' + esc(w) + '</p></div>' : '') + s.f.map(function (f) { return area(f.l, x[f.k], f.ph, f.k); }).join('') + (k.length ? '<p class="lt">Cách bạn đã giữ lại</p><div class="kts">' + k.map(function (i) { var z = D.items[i]; return '<div>' + A.pic(z.pic, 34) + '<p><small>' + esc(z.t) + '</small><b>' + esc(z.k) + '</b></p></div>'; }).join('') + '</div>' : '');
      },
      w: function (s) { typing(get(s)); },
      ok: function (s) { var x = get(s); return s.f.every(function (f) { return has(x[f.k]); }); },
      val: function (s, x) { return s.f.map(function (f) { return x[f.k] ? f.l + ': ' + x[f.k] : ''; }).filter(Boolean).join('\n'); }
    };
    return K;
  };
})(window);
