/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 2 (kinds-p2.js), ga 6 đến 9 — ES5, nạp trước engine.js.
   engine.js gọi CDKS_MORE(E) và nhận thêm kiểu màn; E là các hàm dùng chung của bộ máy.
   Mỗi kiểu: { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa, val: chữ để hiện trong Sổ }.
   Bài lưu: top (ba vòng tròn: r = 5 lần chọn, o = thứ tự ưu tiên) · grow6 · thu6 · sign6 · cam6 · match, q72 · cover · clash · plan (mốc → năm) · slip, guard8 · clear9 · pace · goal · ask9.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay, P2 = W.CDKS_P2;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function V(k) { return P2.values[k]; }
    function top3() { var t = d().top; return t && t.o || []; } /* thứ tự ưu tiên ba vòng tròn ở ga 6 */
    function area(l, v, ph, k) { return '<label class="fl">' + esc(l) + '<textarea rows="2" maxlength="220"' + (k ? ' data-k="' + k + '"' : '') + ' placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function typing(o, k) { each('textarea', 'input', function (t) { o[t.getAttribute('data-k') || k] = t.value; E.save(); E.nav(); }); }

    /* ================= ga 6 (0.30.0): ba vòng tròn ================= */
    /* hình ba vòng tròn giao nhau, mỗi vòng một màu, phần chung ở giữa màu vàng nhạt có ngôi sao. z = {vui, manh, thu}: độ lớn từ 98 (vừa chạm nhau) đến 176.
       o.s: bản nhỏ chỉ có hình · o.b: mỗi vòng là một nút, data-c · o.on: vòng đang chọn · o.off: vòng đang thiếu (nét đứt, phần chung mất đi) · o.up: các vòng vừa lớn lên · o.mid: dòng chú thích có ngôi sao ở dưới hình */
    var C3 = ['vui', 'manh', 'thu'], VX = { vui: [150, 90], manh: [96, 178], thu: [204, 178] }, VC = { vui: ['#FFC078', '#F2A654'], manh: ['#A9C4FA', '#86A9F0'], thu: ['#A5DFB4', '#74C48D'] }, VL = [['vui', 'manh', '#DCC3E8'], ['vui', 'thu', '#E3E08A'], ['manh', 'thu', '#8CD3D8']], VO = { vui: [0, -.36], manh: [-.06, .06], thu: [.2, .02] }, VN = 0, VS = 'M0-12l3.6 7.600 8.300 1-6.100 5.700 1.600 8.200L0 6.500l-7.400 4 1.600-8.200-6.100-5.700 8.300-1z'; /* VX tâm, VC màu nền và viền, VL màu phần chung của hai vòng, VO chữ lệch ra phía ngoài */
    function ven(z, o) {
      o = o || {}; var up = o.up || [], id = 'vn' + (++VN), R = {}, off = o.off;
      C3.forEach(function (c) { R[c] = 53 + (z[c] - 98) * .44; });
      function ci(c, x) { return '<circle cx="' + VX[c][0] + '" cy="' + VX[c][1] + '" r="' + R[c].toFixed(1) + '"' + (x || '') + '/>'; }
      function cl(c, s) { return '<g clip-path="url(#' + id + c + ')">' + s + '</g>'; }
      return '<div class="vn' + (o.s ? ' vn--s' : '') + '"' + (o.s ? ' aria-hidden="true"' : '') + '><svg viewBox="0 0 300 268" aria-hidden="true"><defs>' + C3.map(function (c) { return '<clipPath id="' + id + c + '">' + ci(c) + '</clipPath>'; }).join('') + '</defs>' +
        C3.map(function (c) { return ci(c, (up.indexOf(c) >= 0 ? ' class="vup"' : '') + (off === c ? ' fill="#fff"' : ' fill="' + VC[c][0] + '"')); }).join('') +
        '<g' + (up.length ? ' class="vln"' : '') + '>' + VL.map(function (l) { return off === l[0] || off === l[1] ? '' : cl(l[0], ci(l[1], ' fill="' + l[2] + '"')); }).join('') + (off ? '' : cl('vui', cl('manh', ci('thu', ' fill="#FFF4CC"')))) +
        C3.map(function (c) { return ci(c, ' fill="none" stroke="' + VC[c][1] + '" stroke-width="' + (o.s ? 3 : 1.3) + '"' + (off === c ? ' stroke-dasharray="7 6"' : '')); }).join('') + '</g>' +
        (o.s || off ? '' : '<path transform="translate(150 151)" d="' + VS + '" fill="#F2A516"/>') + '</svg>' +
        (o.b ? C3.map(function (c) { return '<button type="button" data-c="' + c + '" aria-pressed="' + (o.on === c) + '" aria-label="' + esc(V(c).t) + '" class="vn__c" style="left:' + (VX[c][0] / 3).toFixed(1) + '%;top:' + (VX[c][1] / 2.68).toFixed(1) + '%;width:' + (R[c] / 1.5).toFixed(1) + '%"></button>'; }).join('') : '') +
        C3.map(function (c) { return '<span class="vn__t' + (off === c ? ' off' : '') + '" style="left:' + ((VX[c][0] + VO[c][0] * R[c]) / 3).toFixed(1) + '%;top:' + ((VX[c][1] + VO[c][1] * R[c]) / 2.68).toFixed(1) + '%">' + A.pic(V(c).pic, o.s ? 26 : 36) + (o.s ? '' : '<b>' + esc(V(c).t).replace('Điểm mạnh', 'Điểm<br>mạnh').replace('Cơ hội phát triển ', 'Cơ hội<br>phát triển<br>') + '</b>') + '</span>'; }).join('') + '</div>' + (o.mid ? '<p class="vn__m"><svg viewBox="-9 -13 18 24" width="17" height="20" aria-hidden="true"><path d="' + VS + '" fill="#F2A516"/></svg>' + esc(o.mid) + '</p>' : '');
    }
    /* một tình huống = một trang: hình có ba vòng tròn ở góc, câu hỏi, 3 cách */
    function sit(x, i, z, up, body, dn) { return '<section class="dq pgb' + (dn ? ' dq--o' : '') + '" id="st' + i + '"><div class="scn">' + A.scene(x.bg, []).replace('<svg class="scene"', '<svg class="scene scn__b" preserveAspectRatio="none"').replace(/<circle[^>]*>/g, '') + A.scene(x.bg, x.sc).replace('<svg', dn ? '<svg' : '<svg preserveAspectRatio="xMaxYMid"') + '<div class="scn__v">' + ven(z, { s: 1, up: up }) + '</div></div><h2>' + esc(x.n) + '</h2><p class="dq__t">' + esc(word6(x.t)) + '</p><div class="opts opts--1">' + body + '</div></section>'; }
    function word6(t) { return t.replace('{X}', { it: 'phần mềm', rd: 'số liệu thí nghiệm' }[(d().pf || {}).f] || 'bản vẽ'); }
    function sizes(n) { var z = {}; C3.forEach(function (c) { z[c] = 98 + Math.min(5, n[c] || 0) * 15; }); return z; }
    function count(r, to) { var n = {}; r.slice(0, to == null ? r.length : to).forEach(function (c) { if (c) n[c] = (n[c] || 0) + 1; }); return n; }

    /* chặng 1: xem ba vòng tròn, rồi 5 lần chọn. Không hỏi thẳng “bạn ưu tiên gì” mà đếm từ các lần chọn. Lưu top = { m: vòng đã xem, r: vòng được chọn ở từng lần, o: thứ tự ưu tiên } */
    K.ven = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = []), m = x.m || (x.m = {}), u = E.U(), c = u.c, all = this.ok(s), n, w, g, me = this, left = C3.filter(function (k) { return !m[k]; }).length;
        return head(s) + '<section class="pgj" id="vn0">' + ven({ vui: 158, manh: 158, thu: 158 }, { b: 1, on: c, off: c }) + '<div class="vn__d" id="vnd" role="status">' + (c ? '<b>' + esc(V(c).t) + '</b><em>' + esc(V(c).s) + '</em><p>' + esc(V(c).mean) + '</p><p class="vn__l"><strong>Nếu thiếu:</strong> ' + esc(V(c).loss) + '</p>' : '<p>' + (left ? 'Bạn chạm vào từng vòng tròn để xem nó là gì, và nếu thiếu nó thì sao nhé.' : 'Bạn đã xem cả ba. Muốn xem lại thì bạn chạm vào vòng tròn nhé.') + '</p>') + '</div></section>' +
          s.sit.map(function (y, i) {
            var z = sizes(count(r, i + 1)), v = r[i];
            return sit(y, i, z, u.up === i ? [v] : [], y.o.map(function (a) { var on = v === a.v; return '<button type="button" class="opt opt--q' + (on ? ' pk6' : '') + '" data-q="' + i + '" data-v="' + a.v + '" aria-pressed="' + on + '">' + (on ? '<small class="mk">Bạn đang ưu tiên: ' + esc(V(v).t) + '</small>' : '') + '<b>' + esc(a.t) + '</b></button>'; }).join(''), 0);
          }).join('') + (all ? me.sum(s, x) : '<section class="pgb dqx">&nbsp;</section>');
      },
      sum: function (s, x) {
        var n = count(x.r), a = x.o[0], b = x.o[1], tie = n[a] === n[b];
        return '<section class="pgb vnr" id="vnr"><h2>' + (tie ? 'Bạn đang ưu tiên hai điều gần như ngang nhau' : 'Ở công việc đầu tiên, bạn đang ưu tiên ' + esc(V(a).l)) + '</h2>' + ven(sizes(n)) + '<p class="vnr__n">' + x.o.map(function (c) { return esc(V(c).t) + ': <b>' + (n[c] || 0) + '/5 lần</b>'; }).join('<br>') + '</p></section>' +
          '<section class="pgb" id="vng"><h2>' + (tie ? 'Nếu bạn nghiêng về ' + esc(V(a).l) : 'Ưu tiên như vậy thì được gì, mất gì?') + '</h2><div class="gls"><div class="gls__g"><b>' + A.ic('check', 18) + 'Được</b><ul>' + V(a).g.map(li).join('') + '</ul></div><div class="gls__l"><b><i></i>Có thể mất</b><ul>' + V(a).d.map(li).join('') + '</ul></div></div>' + shinSay(s.say, 'hi') + btn('ra', 'Chọn lại từ đầu', 'btn--link') + '</section>';
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('.vn__c[data-c]', 'click', function (b) { var c = b.getAttribute('data-c'); u.c = c; x.m[c] = 1; E.snd('tick'); redo(); });
        each('.dq .opt', 'click', function (b) {
          var i = +b.getAttribute('data-q'), n; x.r[i] = b.getAttribute('data-v'); u.up = i; n = count(x.r);
          x.o = K.ven.ok(s) ? C3.slice().sort(function (a, b) { return (n[b] || 0) - (n[a] || 0) || x.r.lastIndexOf(b) - x.r.lastIndexOf(a); }) : null;
          E.snd('tick'); redo(); u.up = null; E.show('#st' + i + ' .opts');
        });
        on(q('#ra'), 'click', function () { x.r = []; x.o = null; redo(); E.open('#st0'); });
      },
      hold: function (s) { var x = get(s), m = x.m || {}; return [['#vn0', C3.every(function (c) { return m[c]; }), 'Bạn chạm vào cả ba vòng tròn nhé.', 0]].concat(s.sit.map(function (y, i) { return ['#st' + i, !!(x.r || [])[i], 'Bạn chọn một câu nhé.', 0]; })); },
      ok: function (s) { var r = get(s).r || []; return s.sit.every(function (y, i) { return !!r[i]; }); },
      val: function (s, x) { var n = count(x.r || []); return x.o ? x.o.map(function (c, i) { return (i + 1) + '. ' + V(c).t + ' (' + (n[c] || 0) + '/5 lần)'; }).join('\n') : ''; }
    };
    function li(t) { return '<li>' + esc(t) + '</li>'; }

    /* chặng 2: 4 thời điểm trong năm đầu. Chọn cách hợp lý nhất (b) thì vòng tròn trong up lớn lên */
    K.grow = {
      z: function (s, r, to) { var z = { vui: 98, manh: 98, thu: 98 }; s.sit.slice(0, to).forEach(function (y, i) { var k; if (r[i] === y.b) for (k in y.up) z[k] += y.up[k]; }); return z; },
      h: function (s) {
        var r = get(s).r || (get(s).r = []), u = E.U(), me = this, g = s.sit.filter(function (y, i) { return r[i] === y.b; }).length;
        return head(s) + s.sit.map(function (y, i) {
          var c = r[i], o = c != null, ok = c === y.b;
          return sit(y, i, me.z(s, r, i + 1), u.up === i && ok ? Object.keys(y.up) : [], y.o.map(function (a, k) {
            var b = k === y.b; if (o && !b && k !== c) return '';
            return '<button type="button" class="opt opt--q' + (!o ? '' : b ? ' yes' : ' non') + '" data-q="' + i + '" data-i="' + k + '"' + (o ? ' disabled' : '') + '>' + (o ? '<small class="mk">' + (b ? (ok ? 'Bạn chọn đúng' : 'Nên làm') : 'Bạn chọn, nhưng chưa nên làm') + '</small>' : '') + '<b>' + esc(word6(a.t)) + '</b>' + (o ? '<span>' + esc(b ? y.y : a.r) + '</span>' : '') + '</button>';
          }).join(''), o);
        }).join('') + (this.ok(s) ? '<section class="pgb vnr" id="gr1"><h2>' + esc(g === 4 ? s.rt[0] : s.rt[1].replace('{n}', g)) + '</h2>' + ven(this.z(s, r, 4), { up: C3, mid: g > 2 ? 'Phần chung ở giữa: việc hợp với bạn' : '' }) + (g > 2 ? '<p class="kna__q">' + esc(s.kq) + '</p>' : '<p class="cap">' + esc(s.rp) + '</p>') + (g < 4 ? btn('ra', 'Làm lại từ đầu', 'btn--link') : '') + '</section>' +
          '<section class="pgb kna" id="gr2"><div class="kna__b"><b>Khả năng của bạn gồm ba phần</b>' + s.kn.map(function (k) { return '<div>' + A.pic(k[0], 36) + '<p><b>' + esc(k[1]) + '</b><small>' + esc(k[2]) + '</small></p></div>'; }).join('') + '</div><p class="kna__e"><small>Nói đơn giản:</small><b>“Phải làm thì mới biết!”</b><small>khả năng của mình đến đâu.</small></p></section>' : '<section class="pgb dqx">&nbsp;</section><section class="pgb dqx">&nbsp;</section>');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('.dq .opt', 'click', function (b) { var i = +b.getAttribute('data-q'); x.r[i] = +b.getAttribute('data-i'); u.up = i; if (x.r[i] === s.sit[i].b) E.snd('ting'); redo(); u.up = null; E.show('#st' + i + ' .opts'); });
        on(q('#ra'), 'click', function () { x.r = []; redo(); E.open('#st0'); });
      },
      rev: function (s) { return this.ok(s); },
      hold: function (s) { var r = get(s).r || []; return s.sit.map(function (y, i) { return ['#st' + i, r[i] != null, 'Bạn chọn một cách nhé.', 0]; }); },
      ok: function (s) { var r = get(s).r || []; return s.sit.every(function (y, i) { return r[i] != null; }); }
    };

    /* cơ hội phát triển thu nhập: đoán năm lương công ty B vượt công ty A, rồi xem hai cách để lên mức lương cao hơn */
    K.path = {
      ch: function (s, o) { /* biểu đồ đường: trục ngang năm 1 đến 6, trục dọc 20 đến 28 man */
        function X(i) { return 34 + i * 46; } function Y(v) { return 112 - (v - 20) * 11.5; } var n = s.a.length, h = '', v; function pl(l) { return l.map(function (k, i) { return X(i) + ',' + Y(k).toFixed(1); }).join(' '); }
        for (v = 20; v <= 28; v += 4) h += '<path d="M28 ' + Y(v) + 'h246" stroke="#E3E8F2"/><text x="22" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>';
        s.a.forEach(function (k, i) { h += '<text x="' + X(i) + '" y="130" text-anchor="middle">Năm ' + (i + 1) + '</text>'; });
        function end(l, c, t, d) { var k = l[n - 1]; return '<text x="' + X(n - 1) + '" y="' + (Y(k) + d) + '" text-anchor="end" class="b" fill="' + c + '">' + t + ' ' + String(k).replace('.', ',') + '</text>'; }
        return '<svg class="pth" viewBox="0 0 284 137" role="img" aria-label="' + esc(o ? s.alt : 'Lương năm đầu: công ty A 24 man, công ty B 21 man') + '"><text x="2" y="11">Lương tháng (man)</text>' + h + (o ? '<polyline class="ln" pathLength="1" points="' + pl(s.a) + '" stroke="#8A5A00"/><polyline class="ln ln2" pathLength="1" points="' + pl(s.b) + '" stroke="#1B7F4B"/><circle cx="' + X(s.at) + '" cy="' + Y(s.b[s.at]) + '" r="8" fill="none" stroke="#18203F" stroke-width="2"/>' + end(s.a, '#8A5A00', 'A', 17) + end(s.b, '#1B7F4B', 'B', -9) : '<text x="' + (X(0) + 12) + '" y="' + (Y(s.a[0]) + 4) + '" class="b" fill="#8A5A00">Công ty A: 24</text><text x="' + (X(0) + 12) + '" y="' + (Y(s.b[0]) + 4) + '" class="b" fill="#1B7F4B">Công ty B: 21</text>') + '<circle cx="' + X(0) + '" cy="' + Y(s.a[0]) + '" r="5" fill="#8A5A00"/><circle cx="' + X(0) + '" cy="' + Y(s.b[0]) + '" r="5" fill="#1B7F4B"/></svg>';
      },
      h: function (s) {
        var x = get(s), o = x.g != null, w = x.w || (x.w = {}), t = 22, both = w.cm && w.ql, bar = '<i style="flex:22">Lương 22</i>';
        s.ways.forEach(function (k) { if (w[k.k]) { t += k.n; bar += '<i class="' + k.k + '" style="flex:' + k.n + '"></i>'; } });
        return head(s) + '<section class="pgj" id="pt1"><div class="pthb">' + this.ch(s, o) + '</div>' + (o ? '<div class="qbox qbox--' + (x.g === s.ok ? 'y' : 'n') + '" id="ptr"><p><b>' + (x.g === s.ok ? 'Bạn đoán đúng rồi. ' : 'Là ' + s.gs[s.ok].toLowerCase() + '. ') + '</b>' + esc(s.why) + '</p></div>' : '<div class="ptc">' + s.co.map(function (c) { return '<div><b>' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>'; }).join('') + '</div><p class="lt">' + esc(s.q) + '</p><div class="yrs">' + s.gs.map(function (g, i) { return '<button type="button" class="opt" data-g="' + i + '">' + esc(g) + '</button>'; }).join('') + '</div>') + '</section>' +
          '<section class="pgb" id="pt2"><h2>' + esc(s.h2) + '</h2><p class="p">' + esc(s.p2) + '</p><div class="ptb" role="status"><b>' + String(Math.round(t * 100) / 100).replace('.', ',') + ' man</b><small>mỗi tháng</small><div>' + bar + '</div></div><div class="ptw">' + s.ways.map(function (k) { return '<button type="button" class="opt" data-w="' + k.k + '" aria-pressed="' + !!w[k.k] + '">' + A.pic(k.pic, 44) + '<b>' + esc(k.t) + '</b><small>' + esc(w[k.k] ? k.d : 'Bấm để xem') + '</small></button>'; }).join('') + '</div><p class="cap">' + esc(s.c2) + '</p></section>' +
          (both ? '<section class="pgb" id="pt3"><h2>' + esc(s.h3) + '</h2><div class="ptl">' + s.lv.map(function (l) { return '<div><span>' + esc(l[0]) + (l[2] ? '<small>' + l[2] + '</small>' : '') + '</span><u style="width:' + (l[1] / 64 * 100).toFixed(0) + '%"></u><b>' + String(l[1]).replace('.', ',') + ' man</b></div>'; }).join('') + '</div><p class="cap">' + esc(s.cap) + '</p>' + shinSay(s.say, 'proud') + '</section>' : '<section class="pgb dqx">&nbsp;</section>');
      },
      w: function (s) {
        var x = get(s); each('[data-g]', 'click', function (b) { x.g = +b.getAttribute('data-g'); if (x.g === s.ok) E.snd('ting'); redo(); E.show('#ptr'); });
        each('[data-w]', 'click', function (b) { var k = b.getAttribute('data-w'); x.w[k] = x.w[k] ? 0 : 1; x.s = x.s || {}; x.s[k] = 1; if (x.s.cm && x.s.ql && !x.fin) { x.fin = 1; } E.snd('tick'); redo(); E.show('.ptw'); });
      },
      hold: function (s) { var x = get(s), w = x.w || {}; return [['#pt1', x.g != null, 'Bạn đoán một năm nhé.', 0], ['#pt2', w.cm && w.ql, 'Bạn bấm cả hai cách nhé.', 0]]; },
      ok: function (s) { var x = get(s), w = x.w || {}; return x.g != null && !!(w.cm && w.ql); }
    };

    /* nhìn vào đâu để biết công ty có điều này: mỗi vòng tròn một trang, theo thứ tự ưu tiên của học viên */
    K.sign3 = {
      h: function (s) {
        var x = get(s), o = top3();
        if (!o.length) return head(s) + shinSay('Bạn trả lời 5 tình huống ở chặng 1 trước, rồi quay lại đây nhé.');
        return head(s) + o.map(function (v, i) {
          var g = V(v), c = x[v];
          return '<section class="sg ' + (i ? 'pgb' : 'pgj') + '" id="sg' + i + '"><header>' + A.pic(g.pic, 40) + '<b>' + esc(g.t) + '</b></header><div class="opts opts--1">' + g.sign.map(function (z, k) { return c != null && !z[2] && k !== c ? '' : '<button type="button" class="opt opt--q' + (c == null ? '' : z[2] ? ' yes' : ' non') + '" data-v="' + v + '" data-i="' + k + '"' + (c == null ? '' : ' disabled') + '>' + (c != null && (z[2] || k === c) ? '<small class="mk">' + (z[2] ? (k === c ? 'Bạn chọn đúng rồi' : 'Chỗ này nên xem lại') : 'Bạn chọn') + '</small>' : '') + '<b>' + esc(z[0]) + '</b>' + (c == null || !(z[2] || k === c) ? '' : '<span>' + esc(z[1]) + '</span>') + '</button>'; }).join('') + '</div>' + (c == null ? '' : '<div class="qa"><small class="lab">Câu bạn nên hỏi công ty</small>' + E.jpH(g.ask) + '</div>') + '</section>';
        }).join('') + (this.ok(s) ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.sg .opt', 'click', function (b) { var v = b.getAttribute('data-v'); x[v] = +b.getAttribute('data-i'); if (V(v).sign[x[v]][2]) E.snd('ting'); redo(); E.show('#' + q('.sg [data-v="' + v + '"]').closest('.sg').id + ' .opts'); }); },
      hold: function (s) { var x = get(s); return top3().map(function (v, i) { return ['#sg' + i, x[v] != null, 'Bạn chọn một thông tin nhé.', 0]; }); },
      ok: function (s) { var x = get(s), o = top3(); return o.length && o.every(function (v) { return x[v] != null; }); },
      val: function () { return top3().map(function (v) { return V(v).ask.vi + '\n' + V(v).ask.ja; }).join('\n'); }
    };

    /* cam kết: chọn một việc nhỏ để vòng tròn nhỏ nhất lớn lên trong 6 tháng đầu */
    K.camk = {
      txt: function (x) { return x.i == null ? '' : x.i === 3 ? (x.t || '').trim() : V(x.v).act[x.i]; },
      h: function (s) {
        var x = get(s), o = top3(), v = o[2], n, z; if (!v) return head({ h: 'Làm vòng tròn nhỏ nhất lớn lên' }) + shinSay('Bạn trả lời 5 tình huống ở chặng 1 trước, rồi quay lại đây nhé.');
        if (x.v !== v) { x.v = v; x.i = null; } n = count(d().top.r || []); z = sizes(n); if (x.i != null) z[v] += 32;
        return head({ h: s.h.replace('{v}', V(v).t) }) + '<section class="pgj" id="ck1"><div class="ckv">' + ven(z, { s: 1, up: E.U().up === 1 ? [v] : [] }) + '<p>' + esc(s.p) + '</p></div><div class="opts opts--1">' + V(v).act.concat(s.own).map(function (t, i) { return '<button type="button" class="opt' + (x.i === i ? ' pk6' : '') + '" data-i="' + i + '" aria-pressed="' + (x.i === i) + '">' + esc(t) + '</button>'; }).join('') + '</div>' + (x.i === 3 ? area(s.ol, x.t || '', s.oh, 't') : '') + '</section>' + (this.ok(s) ? '<div id="ckz">' + shinSay(s.after, 'proud') + '</div>' : '');
      },
      w: function (s) { var x = get(s), u = E.U(); each('#ck1 .opt', 'click', function (b) { var f = x.i == null; x.i = +b.getAttribute('data-i'); u.up = f ? 1 : 0; E.snd('tick'); redo(); u.up = 0; E.show(x.i === 3 ? 'textarea' : '#ckz'); }); typing(x, 't'); },
      hold: function (s) { return [['#ck1', !!this.txt(get(s)), get(s).i === 3 ? 'Bạn viết việc mình sẽ làm nhé.' : 'Bạn chọn một việc nhé.', 0]]; },
      ok: function (s) { return !!this.txt(get(s)); },
      val: function (s, x) { var t = this.txt(x); return t ? V(x.v).t + ': ' + t : ''; }
    };

    /* ================= ga 7 ================= */
    /* mỗi người một trang: đường thời gian có mốc đầu và một mốc “?”, đoán đúng thì các mốc hiện dần. Trang cuối: bốn con đường cạnh nhau rồi một câu hỏi. Lưu x.d = những người đã đoán đúng */
    K.match = {
      h: function (s) {
        var x = get(s), u = E.U(), dn = x.d || (x.d = []);
        return head(dn.indexOf(0) >= 0 ? { h: s.h } : s) + s.who.map(function (w, i) {
          var ok = dn.indexOf(i) >= 0, bad = (u.bad || {})[i];
          return '<section class="rd rd--' + i + (i ? ' pgb' : ' pgj') + '" id="rd' + i + '"><header class="rd__h"><b>' + esc(w.n) + '</b><small>' + esc(w.r) + '</small>' + (ok ? '<em>' + A.ic('check', 18) + 'Đúng rồi</em>' : '') + '</header><ol class="tl' + (u.go === i ? ' tl--go' : '') + '">' + (ok ? w.p.map(function (z, k) {
            return '<li class="' + (k === w.at ? 'tl__e' : '') + '"><i>' + (k === w.at ? A.pic(w.ep, 36) : k ? '<u></u>' : A.pic(w.pic, 28)) + '</i><div><b>' + esc(z[0]) + '</b><span>' + esc(z[1]) + '</span></div></li>'; }).join('') :
            '<li class="tl__d"><i>' + A.pic(w.pic, 28) + '</i><div><b>' + esc(w.y) + '</b><span>' + esc(w.s) + '</span></div></li><li class="tl__c"><i><u></u></i><div><b>Manh mối</b><ul>' + w.c.map(li).join('') + '</ul></div></li>') + '</ol>' + (ok ? E.reads([w.rd]) : '') +
            (ok ? '' : '<p class="tlq"><i>?</i>Bây giờ, họ làm gì?</p><div class="tlo">' + w.op.map(function (k) { return '<button type="button" data-w="' + i + '" data-k="' + k + '"' + (bad === k ? ' class="bad"' : '') + '>' + A.pic(s.who[k].ep, 34) + '<span>' + esc(s.who[k].e) + '</span></button>'; }).join('') + '</div>' + (bad != null ? '<p class="rd__n" role="status">' + esc(w.no) + '</p>' : '')) + '</section>';
        }).join('') + (dn.length === s.who.length ? '<section class="pgb" id="rdz"><h2>Bốn người, bốn con đường</h2><div class="tls">' + s.who.map(function (w, i) { return '<div class="rd--' + i + '"><small>' + esc(w.n) + '</small><span>' + esc(w.a) + '</span><i></i><span>' + esc(w.b) + '</span></div>'; }).join('') + '</div></section><section class="pgb"><p class="lt" id="mq1">' + esc(s.quiz.q) + '</p>' + E.opts(s.quiz) + '</section>' : '<section class="pgb dqx">&nbsp;</section><section class="pgb dqx">&nbsp;</section>');
      },
      w: function (s) {
        var x = get(s), u = E.U(); E.optsW(s.quiz);
        each('[data-w]', 'click', function (b) {
          var i = +b.getAttribute('data-w'), k = +b.getAttribute('data-k'); u.bad = u.bad || {};
          if (k === i) { x.d.push(i); delete u.bad[i]; u.go = i; E.snd('ting'); redo(); u.go = null; window.scrollTo(0, 0); } else { u.bad[i] = k; E.draw(1); E.show('#rd' + i + ' .rd__n'); }
        });
      },
      hold: function (s) { var x = get(s); return s.who.map(function (w, i) { return ['#rd' + i, (x.d || []).indexOf(i) >= 0, 'Bạn đoán xem sau này người này làm gì nhé.', 0]; }); },
      ok: function (s) { return (get(s).d || []).length === s.who.length && d()[s.quiz.key] != null; }
    };

    /* bìa tạp chí: một bố cục dùng chung cho hình trên màn (SVG) và ảnh lưu về (canvas) */
    var F = '"Be Vietnam Pro",sans-serif', I = 'Inter,' + F, MC = document.createElement('canvas').getContext('2d');
    function lines(t, sz, wt, w, mx) { var l = [], c = ''; MC.font = wt + ' ' + sz + 'px ' + (wt >= 700 ? F : I); t.split(/\s+/).forEach(function (k) { if (c && MC.measureText(c + ' ' + k).width > w) { l.push(c); c = k; } else c = c ? c + ' ' + k : k; }); if (c) l.push(c); return l.slice(0, mx); }
    function yr10() { return new Date().getFullYear() + 10; }
    function role(s, c) { return c.r === 'own' ? { t: (c.ro || '').trim() || 'Vị trí bạn tự viết', pic: 'pen' } : E.find(s.roles, c.r) || s.roles[0]; }
    function layout(s, c) {
      var co = s.colors[c.c || 0], pl = E.find(s.places, c.p) || s.places[0], r = role(s, c), t = [], y, hl = (c.h || '').trim() || s.heads[0], o = top3();
      function T(x, y, z, w, f, tx, a) { t.push({ x: x, y: y, z: z, w: w, f: f, t: tx, a: a || 'start' }); }
      T(16, 50, 42, 800, '#fff', 'KỸ SƯ'); T(284, 34, 20, 800, co[1], String(yr10()), 'end'); T(284, 50, 10.5, 600, '#fff', 'Số đặc biệt', 'end');
      /* mỗi khối một chỗ riêng: dòng chữ lớn · tên và vị trí · vạch · con số · hai điều quan trọng, nên chữ dài mấy cũng không chồng nhau */
      var z = 23, hs = lines(hl, z, 800, 268, 9), nx, us; if (hs.length > 2) { z = 19; hs = lines(hl, z, 800, 268, 3); } y = 252;
      hs.forEach(function (k) { T(16, y, z, 800, '#fff', k); y += z + 4; });
      T(16, y - 2, 13, 700, co[1], E.S().name || 'Bạn'); lines(r.t, 12.5, 500, 268, 1).forEach(function (k) { T(16, y + 14, 12.5, 500, '#fff', k); });
      T(16, 370, 32, 800, co[1], String(c.n || 1)); MC.font = '800 32px ' + F; nx = 24 + MC.measureText(String(c.n || 1)).width; us = lines(c.u || s.units[0], 12.5, 600, 284 - nx, 2);
      us.forEach(function (k, i) { T(nx, us.length > 1 ? 357 + i * 15 : 369, 12.5, 600, '#fff', k); });
      if (o.length) T(16, 389, 11, 600, '#fff', lines(o.slice(0, 2).map(function (v) { return V(v).t; }).join(', '), 11, 600, 268, 1)[0]);
      return { t: t, art: '<rect width="300" height="400" fill="' + co[0] + '"/>' + A.scene(pl.bg, pl.sc).replace('<svg class="scene"', '<svg x="0" y="64" width="300" height="141"') + '<circle cx="252" cy="196" r="33" fill="' + co[1] + '"/><circle cx="252" cy="196" r="29" fill="#fff"/><svg x="232" y="176" width="40" height="40" viewBox="0 0 64 64">' + (A.PIC[r.pic] || '') + '</svg><path d="M16 339h268" stroke="' + co[1] + '" stroke-width="1.5" opacity=".7"/>' };
    }
    function coverSVG(s, c, cl) { var l = layout(s, c); return '<svg class="cv ' + (cl || '') + '" viewBox="0 0 300 400" role="img" aria-label="Trang bìa của bạn">' + l.art + l.t.map(function (x) { return '<text x="' + x.x + '" y="' + x.y + '" font-size="' + x.z + '" font-weight="' + x.w + '" fill="' + x.f + '" text-anchor="' + x.a + '">' + esc(x.t) + '</text>'; }).join('') + '</svg>'; }
    function coverPNG(s, c, cb) {
      var l = layout(s, c), im = new Image(), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = 900; cv.height = 1200;
      im.onload = function () { g.drawImage(im, 0, 0, 900, 1200); g.scale(3, 3); l.t.forEach(function (x) { g.fillStyle = x.f; g.font = x.w + ' ' + x.z + 'px ' + (x.w >= 700 ? F : I); g.textAlign = x.a === 'end' ? 'right' : 'left'; g.fillText(x.t, x.x, x.y); }); cb(cv.toDataURL('image/png')); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 300 400">' + l.art + '</svg>');
    }
    K.cover = {
      png: function (cb) { coverPNG(E.stepOf(7, 'cover'), d().cover, cb); }, /* dùng ở phần Trước khi đến lớp */
      h: function (s) {
        var c = get(s), t = E.U().t || 'p'; if (c.c == null) { c.c = 0; c.n = 1; }
        var tabs = [['p', 'Nơi làm'], ['r', 'Vị trí'], ['h', 'Dòng chữ lớn'], ['n', 'Con số'], ['c', 'Màu']], has = { p: c.p, r: c.r && (c.r !== 'own' || (c.ro || '').trim()), h: (c.h || '').trim(), n: c.u, c: 1 }, b = '';
        if (t === 'p') b = '<div class="cvg">' + s.places.map(function (x) { return '<button type="button" class="cvp" data-p="' + x.v + '" aria-pressed="' + (c.p === x.v) + '">' + A.scene(x.bg, x.sc) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>';
        if (t === 'r') b = '<div class="cvg cvg--r">' + s.roles.concat([{ v: 'own', t: 'Tự viết', pic: 'pen' }]).map(function (x) { return '<button type="button" class="opt opt--i" data-r="' + x.v + '" aria-pressed="' + (c.r === x.v) + '">' + A.pic(x.pic, 36) + '<span>' + esc(x.t) + '</span></button>'; }).join('') + '</div>' + (c.r === 'own' ? '<label class="fl">Công việc của bạn năm ' + yr10() + '<input type="text" maxlength="34" data-t="ro" value="' + esc(c.ro) + '"></label>' : '');
        if (t === 'h') b = '<label class="fl">Dòng chữ lớn, viết về bạn<input type="text" maxlength="52" data-t="h" value="' + esc(c.h) + '" placeholder="Bạn tự viết hoặc chọn một câu bên dưới"></label><div class="sug">' + s.heads.map(function (x, i) { return '<button type="button" data-h="' + i + '">' + esc(x) + '</button>'; }).join('') + '</div>';
        if (t === 'n') b = '<div class="stp2"><button type="button" data-n="-1" aria-label="Bớt">−</button><input type="number" inputmode="numeric" min="1" max="999" value="' + c.n + '" data-num aria-label="Con số"><button type="button" data-n="1" aria-label="Thêm">+</button></div><div class="sug sug--u">' + s.units.map(function (x) { return '<button type="button" data-un="' + esc(x) + '" aria-pressed="' + (c.u === x) + '">' + esc(x) + '</button>'; }).join('') + '</div>';
        if (t === 'c') b = '<div class="cvc">' + s.colors.map(function (x, i) { return '<button type="button" data-c="' + i + '" aria-pressed="' + (c.c === i) + '" aria-label="' + esc(x[2]) + '" style="background:' + x[0] + '"><i style="background:' + x[1] + '"></i></button>'; }).join('') + '</div>';
        return head(s) + '<div class="cvw">' + coverSVG(s, c) + '</div><div class="cvt" role="group" aria-label="Phần của trang bìa">' + tabs.map(function (x) { return '<button type="button" data-tb="' + x[0] + '" aria-pressed="' + (t === x[0]) + '">' + (has[x[0]] ? A.ic('check', 13) : '') + x[1] + '</button>'; }).join('') + '</div><div class="cvb">' + b + '</div>' + (this.ok(s) ? btn('im', 'Tạo ảnh để lưu', 'btn--soft') + '<div id="io"></div>' : '');
      },
      w: function (s) {
        var c = get(s), u = E.U(); function rf() { q('.cvw').innerHTML = coverSVG(s, c); E.save(); E.nav(); }
        each('[data-tb]', 'click', function (b) { u.t = b.getAttribute('data-tb'); E.draw(1); });
        each('[data-p]', 'click', function (b) { c.p = b.getAttribute('data-p'); redo(); }); each('[data-r]', 'click', function (b) { c.r = b.getAttribute('data-r'); redo(); });
        each('[data-t]', 'input', function (b) { c[b.getAttribute('data-t')] = b.value; rf(); });
        each('[data-h]', 'click', function (b) { c.h = s.heads[+b.getAttribute('data-h')]; redo(); });
        each('[data-n]', 'click', function (b) { c.n = Math.max(1, Math.min(999, c.n + +b.getAttribute('data-n'))); q('[data-num]').value = c.n; rf(); });
        each('[data-num]', 'input', function (b) { var v = parseInt(b.value, 10); if (v > 0) { c.n = Math.min(999, v); rf(); } });
        each('[data-un]', 'click', function (b) { c.u = b.getAttribute('data-un'); redo(); }); each('[data-c]', 'click', function (b) { c.c = +b.getAttribute('data-c'); redo(); });
        on(q('#im'), 'click', function () { coverPNG(s, c, function (p) { var o = q('#io'); if (!o) return; o.innerHTML = '<img class="cardimg" alt="Trang bìa của bạn" src="' + p + '"><a class="btn btn--soft" download="trang-bia-' + yr10() + '.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); }); });
      },
      /* bấm Tiếp thì mở thẻ còn thiếu */
      hold: function (s) {
        var c = get(s), u = E.U(), t = !c.p ? 'p' : !c.r || (c.r === 'own' && !(c.ro || '').trim()) ? 'r' : !(c.h || '').trim() ? 'h' : !c.u ? 'n' : '', m = { p: 'Bạn chọn nơi làm nhé.', r: 'Bạn chọn vị trí của mình nhé.', h: 'Bạn viết dòng chữ lớn, hoặc chọn một câu có sẵn nhé.', n: 'Bạn chọn con số và đơn vị nhé.' }[t];
        if (!t || !E.vis(q('.cvt'))) return []; if ((u.t || 'p') !== t) { u.t = t; E.draw(1); } return [['.cvb', 0, m]];
      },
      ok: function (s) { var c = get(s); return c.p && c.r && (c.r !== 'own' || (c.ro || '').trim()) && (c.h || '').trim() && c.u; },
      val: function (s, c) { return c.h ? c.h + '\n' + role(s, c).t + '\n' + c.n + ' ' + (c.u || '') : ''; }
    };

    /* ================= ga 8 ================= */
    /* bảng năm (ga 18 dùng): mỗi năm một hàng; kéo cả thẻ (trên điện thoại thì giữ thẻ một chút rồi kéo), hoặc bấm thẻ rồi bấm năm */
    function chip(m, id, sel, cl) { return '<div class="mc' + (sel === id ? ' sel' : '') + (cl || '') + '" data-m="' + id + '"><button type="button" class="mc__b">' + A.pic(m.pic, 26) + '<b>' + esc(m.t) + '</b></button><i class="mc__g" aria-hidden="true"></i></div>'; }
    function lanesH(ls, pos, name, sel, cl) { return '<div class="yb' + (sel ? ' pick1' : '') + '">' + ls.map(function (l) { var in_ = Object.keys(pos).filter(function (k) { return pos[k] === l[0]; }); return '<div class="yl" data-y="' + l[0] + '"><button type="button" class="yl__n"' + (sel ? '' : ' tabindex="-1"') + '>' + esc(l[1]) + '</button><div class="yl__c">' + in_.map(function (k) { return chip(name(k), k, sel, cl ? cl(k) : ''); }).join('') + '</div></div>'; }).join('') + '</div>'; }
    function lanesW(put) {
      var u = E.U();
      each('.mc', 'click', function (el, e) { e.stopPropagation(); if (el._mv) return; var k = el.getAttribute('data-m'); u.m = u.m === k ? null : k; E.draw(1); });
      each('.yl', 'click', function (el) { if (u.m) put(u.m, +el.getAttribute('data-y')); });
      qa('.mc').forEach(function (el) { E.drag(el, { hold: 1, move: function (x, y) { qa('.yl').forEach(function (l) { l.classList.toggle('over', E.inside(l, x, y)); }); }, done: function (x, y) { var l = qa('.yl').filter(function (z) { z.classList.remove('over'); return E.inside(z, x, y); })[0]; if (l) { put(el.getAttribute('data-m'), +l.getAttribute('data-y')); return 1; } } }); });
    }

    /* timeline dọc dùng ở ga 8: ls = [[năm, tên]] · cards(năm) = các thẻ · go = bấm được vào từng năm */
    function t8(ls, cards, go) { return '<ol class="t8">' + ls.map(function (l) { var c = cards(l[0]); return '<li class="t8__y' + (c ? '' : ' nil') + '" data-y="' + l[0] + '">' + (go ? '<button type="button" class="t8__n">' + esc(l[1]) + '</button>' : '<b class="t8__n">' + esc(l[1]) + '</b>') + '<div class="t8__c">' + c + '</div></li>'; }).join('') + '</ol>'; }
    function t8c(m, cl) { return '<span class="t8c' + (cl || '') + '">' + A.pic(m.pic, 22) + '<b>' + esc((m.st || m.t).replace(/ \([^)]*\)/, '')) + '</b>' + (/ok/.test(cl) ? A.ic('check', 15) : '') + '</span>'; }
    /* lời Shin nằm gọn trong một khung: st = ok, no, wa, hoặc trống */
    function note(t, st, id) { return '<div class="y8m' + (st ? ' y8m--' + st : '') + '"' + (id ? ' id="' + id + '"' : '') + ' role="status">' + A.shin(st === 'ok' ? 'proud' : st ? 'think' : 'hi') + '<p>' + esc(t) + '</p></div>'; }

    /* chặng 1: xếp kế hoạch cho Minh. 4 mốc có sẵn, 5 thẻ còn lại hiện lần lượt từng thẻ: kéo vào timeline hoặc bấm vào năm. Lưu clash = { z: { mốc: năm } } */
    K.clash = {
      st: function (s) { var x = get(s); if (!x.z) { x.z = {}; if ((x.f || []).length > 3 && x.p) s.items.forEach(function (m) { if (m.fix) x.z[m.id] = x.p[m.id]; }); } return x; }, /* bài làm trước bản 0.33.0 vẫn được tính */
      left: function (s) { var x = this.st(s); return s.items.filter(function (m) { return m.fix && x.z[m.id] == null; }); },
      h: function (s) {
        var x = this.st(s), u = E.U(), l = this.left(s), m = l[0], all = s.items.filter(function (z) { return z.fix; }).length;
        return head(s) + '<section class="c8" id="c8"><div class="' + (m ? 'c8__t' : 'c8__e') + '">' + (u.n || m ? note(u.n ? u.n[1] : s.tip, u.n ? (u.n[0] ? 'ok' : 'no') : '', 'cm') : '') + (m ? '' : note(s.after, '')) +
          (m ? '<div class="c8__k' + (u.n && !u.n[0] ? ' shk' : ' in') + '" id="c8k">' + A.pic(m.pic, 34) + '<p><small>Thẻ ' + (all - l.length + 1) + '/' + all + '</small><b>' + esc(m.t) + '</b></p><i class="d3" aria-hidden="true"></i></div>' : '') + '</div>' +
          t8(s.lanes, function (y) { return s.items.filter(function (z) { return z.fix ? x.z[z.id] === y : z.at === y; }).map(function (z) { return t8c(z, z.fix ? ' ok' + (u.go === z.id ? ' in' : '') : ''); }).join(''); }, !!m) + '</section>';
      },
      w: function (s) {
        var x = this.st(s), u = E.U(), m = this.left(s)[0], k = q('#c8k'), me = this, ls = qa('.t8__y'); if (!m) return;
        function put(y) {
          var ok = m.fix.indexOf(y) >= 0 && !(m.aft && y < x.z[m.aft[0]] + m.aft[1]);
          if (ok) { x.z[m.id] = y; u.n = [1, m.why]; u.go = m.id; E.snd(me.left(s).length ? 'ting' : 'tada'); } else u.n = [0, m.hint];
          redo(); u.go = null; if (!me.left(s).length) W.scrollTo(0, 0);
        }
        each('.t8__y', 'click', function (e) { put(+e.getAttribute('data-y')); });
        E.drag(k, { move: function (a, b) { ls.forEach(function (e) { e.classList.toggle('over', E.inside(e, a, b)); }); if (b > W.innerHeight - 120) W.scrollBy(0, 8); }, done: function (a, b) { var e = ls.filter(function (z) { z.classList.remove('over'); return E.inside(z, a, b); })[0]; if (e) { put(+e.getAttribute('data-y')); return 1; } } });
      },
      ok: function (s) { return !this.left(s).length; }
    };

    /* kế hoạch của mình */
    var MS = P2.stones;
    function fld() { return (d().pf || {}).f || d().field || 'ck'; }
    function stone(k) { var m = MS[k], f = P2.field[fld()], p = d().plan || {}; if (m && (p.tx || {})[k]) return { t: p.tx[k], pic: 'pen', c: m.c }; if (/^own/.test(k)) return { t: ((p.own || {})[k] || ((d().fin18 || {}).own || {})[k] || '').trim() || 'Mốc tự viết', pic: 'pen', c: 'ts' }; if (!m && !/^[ab]$/.test(k)) return { t: '', pic: 'pen', c: 'ts' }; return { t: k === 'a' ? f[0] : k === 'b' ? f[1] : k === 'cc1' ? f[2] : k === 'cc2' ? f[3] : k === 'ht' ? (m.byf || {})[fld()] || m.t : m.t, pic: k === 'a' || k === 'b' ? E.find(W.CDKS_FIELDS, fld()).pic : m.pic, c: m.c }; }
    function kset() { return Object.keys(MS).filter(function (k) { return k !== 'cc2' || P2.field[fld()][3]; }); }
    function scan(p) { /* no = không làm được, wa = nên xem lại */
      var no = [], wa = [], y, n, k; Object.keys(p).forEach(function (k) {
        var m = MS[k], v = p[k]; if (!m) return; if (v === 0 && !m.z) no.push([k, 'Mốc “' + stone(k).t + '” chỉ làm được sau khi bạn đã sang Nhật.']);
        (m.r || []).forEach(function (r) { if (r[0] === 'min') { if (v < r[1]) wa.push([k, r[2]]); } else if (r[0] === 'max') { if (v > r[1]) wa.push([k, r[2]]); } else if (p[r[0]] == null) { if (r[3] < 3) (r[3] === 2 ? no : wa).push([k, r[4] || r[2]]); } else if (v < p[r[0]] + r[1] && (v || p[r[0]])) (r[3] > 1 ? no : wa).push([k, r[2]]); });
      });
      for (y = 1; y <= 5; y++) { n = Object.keys(p).filter(function (z) { return p[z] === y; }).length; if (n > 3) wa.push([null, 'Năm ' + y + ' có ' + n + ' mốc. Vì bạn còn đi làm cả tuần, nên mỗi năm bạn chỉ giữ 3 mốc thôi nhé.']); } return { no: no, wa: wa };
    }
    function low1(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
    function gaps(p) { var l = [], y; for (y = 1; y <= 5; y++) if (!Object.keys(p).some(function (k) { return p[k] === y; })) l.push(y); return l; }
    function planVal(s, x) { var p = (x || d().plan || {}).p || {}, h = [], y; for (y = 0; y <= 5; y++) { var l = Object.keys(p).filter(function (k) { return p[k] === y; }).map(function (k) { return stone(k).t; }); if (l.length) h.push((y ? 'Năm ' + y : 'Trước khi bay') + ': ' + l.join('; ')); } return h.join('\n'); }
    W.CDKS_PLAN = { stone: stone, kset: kset, scan: scan, gaps: gaps, chip: chip, lanesH: lanesH, lanesW: lanesW, val: planVal, cat: function (k) { return (MS[k] || {}).c; } }; /* ga 18 và 19 dùng lại */
    /* chặng 2 (0.34.0): mỗi năm một trang, học viên tự viết là chính. Bên dưới có 2 gợi ý, bấm mới hiện thêm; chạm hoặc kéo gợi ý thì gợi ý vào năm đó.
       Chưa hợp lý thì vẫn vào, Shin nhắc nhẹ (vàng). Không làm được thì không vào, Shin nhắc mạnh hơn (đỏ). Trang cuối là cả kế hoạch.
       Câu tự viết mà trùng ý một mốc có sẵn (N2, gửi tiền về nhà...) thì lưu thành mốc đó, chữ của học viên ở plan.tx, để vẫn kiểm tra được; còn lại lưu ở plan.own */
    var YN = ['Trước khi bay', 'Năm 1', 'Năm 2', 'Năm 3', 'Năm 4', 'Năm 5'], TY = { tu: 0, n3: .1, noi: .2, n4: .3, on: .4, quy: .8, ht: 1, bc: 1.1, cc1: 1.6, gui: 1.9, a: 2, n2: 2.1, tham: 2.4, vs: 2.8, kem: 3, b: 4, khach: 4.1, qd: 4.7, cc2: 5, gd: 5.1 }; /* TY: năm thường gặp, để gợi ý gần nhất hiện trước */
    var AL = [['n2', /(^|[^a-z0-9])n2([^0-9]|$)/], ['n3', /(^|[^a-z0-9])n3([^0-9]|$)/], ['n4', /(^|[^a-z0-9])n4([^0-9]|$)/], ['quy', /(để dành|tiết kiệm|dành dụm).*(3|ba) tháng/], ['gui', /gửi.*(tiền|man).*(nhà|bố|ba|mẹ|gia đình)|gửi về nhà/], ['tham', /về (thăm|chơi)|về quê (chơi|thăm|ăn tết)/], ['gd', /(đón|đưa|bảo lãnh).*(vợ|chồng|con( |$)|gia đình)/], ['khach', /(họp|làm việc|gặp|trao đổi|đàm phán|nói chuyện).*khách/], ['kem', /(hướng dẫn|đào tạo|kèm|dạy|chỉ việc).*(người mới|nhân viên mới|kỹ sư mới|bạn mới|đàn em)/], ['vs', /gia hạn visa/], ['cc2', /(quản lý thi công|施工).*kỳ 2|kỳ 2.*(quản lý thi công|施工)/]];
    var PRE = /^(tìm hiểu|hỏi|đọc|ôn|luyện|chuẩn bị|học|bắt đầu học|tập)/; /* mới chỉ là chuẩn bị thì không cần nhắc */
    /* [mẫu chữ, từ năm, đến năm, 1 = không làm được, lời nhắc] */
    var RX = [
      [/(đón|đưa|bảo lãnh).*(bố|mẹ|cha).*(ở|sống|định cư)/, 0, 5, 1, 'Visa Gia đình chỉ dành cho vợ, chồng và con. Bố mẹ chưa sang ở lâu dài theo cách này được, nhưng có thể sang chơi ngắn ngày.'],
      [/vĩnh trú|永住|quốc tịch|nhập tịch|gia hạn visa|phú sĩ|trưởng phòng|trưởng nhóm|quản lý công trường/, 0, 0, 1, 'Việc này chỉ làm được sau khi bạn đã sang Nhật.'],
      [/vĩnh trú|永住/, 1, 5, 0, 'Thông thường, phải ở Nhật đủ 10 năm mới xin được vĩnh trú. Chỉ một số ít người có visa nhân lực trình độ cao mới xin được sớm hơn.'],
      [/quốc tịch|nhập tịch/, 1, 5, 0, 'Muốn vào quốc tịch Nhật thì phải sống ở Nhật liên tục nhiều năm. Bạn nên tìm hiểu kỹ điều kiện trước.'],
      [/trưởng phòng|trưởng nhóm|giám đốc|(lên|làm) quản lý|chỉ huy/, 1, 2, 0, 'Vị trí này thường cần nhiều năm kinh nghiệm. Có công ty xây dựng ở Nhật phải đến năm thứ 5 mới cho kỹ sư làm phụ tá chỉ huy công trường.'],
      [/(đổi|chuyển|nhảy|nghỉ) (việc|công ty|chỗ làm)/, 1, 2, 0, 'Mới làm 1 đến 2 năm thì kinh nghiệm chưa nhiều, đổi chỗ là phải làm quen lại từ đầu. Bạn hỏi người hướng dẫn và cố gắng thêm trước đã nhé.'],
      [/(^|[^a-z0-9])n1([^0-9]|$)/, 0, 2, 0, 'N1 khó hơn N2 nhiều. Người chưa biết chữ Hán thường phải học từ 3.000 giờ trở lên mới đậu N1.'],
      [/mua (nhà|căn hộ|chung cư)/, 0, 3, 0, 'Muốn vay tiền mua nhà ở Nhật, ngân hàng thường xét số năm đi làm và loại visa của bạn. Bạn nên tìm hiểu trước.']
    ];
    K.plan5 = {
      /* các mốc xếp theo năm, dùng ở phần Trước khi đến lớp: [{ n: năm, t: tên, l: [mốc] }] */
      list: function () { var p = (d().plan || {}).p || {}; return [0, 1, 2, 3, 4, 5].map(function (n) { return { n: n, t: YN[n], l: Object.keys(p).filter(function (k) { return p[k] === n; }).map(function (k) { return stone(k).t; }) }; }).filter(function (y) { return y.l.length; }); },
      st: function (s) { var x = get(s); if (!x.p) x.p = {}; if (!x.own) x.own = {}; if (!x.tx) x.tx = {}; return x; },
      of: function (x, y) { return Object.keys(x.p).filter(function (k) { return x.p[k] === y && stone(k).t; }); }, /* đổi ngành thì có mốc không còn chữ */
      /* gợi ý của một năm: mốc chưa dùng, làm được ở năm đó, gần năm thường gặp nhất đứng trước */
      sug: function (x, y) { var a = scan(x.p).no.length; return kset().filter(function (k) { var z = {}, i; if (x.p[k] != null || (!y && TY[k] > 1.9)) return 0; for (i in x.p) z[i] = x.p[i]; z[k] = y; return scan(z).no.length <= a && (k !== 'quy' || y < 3); }).sort(function (a, b) { return Math.abs(TY[a] - y) - Math.abs(TY[b] - y); }).slice(0, 8); },
      h: function (s) {
        var x = this.st(s), u = E.U(), me = this, c = scan(x.p), bad = {};
        Object.keys(x.own).forEach(function (k) { var z = x.p[k] != null && me.rx(x.own[k], x.p[k]); if (z) c.wa.push([k, z[4]]); });
        c.wa.forEach(function (z) { bad[z[0]] = ' wa'; }); c.no.forEach(function (z) { bad[z[0]] = ' no'; });
        return head(s) + YN.map(function (t, y) {
          var l = me.of(x, y), n = u.n && u.n[0] === y ? u.n : null, r = me.sug(x, y), all = u.all === y, m = all ? r : r.slice(0, 2), v = (u.tx || {})[y] || '';
          return '<section class="y8 ' + (y ? 'pgb' : 'pgj') + '" id="yr' + y + '"><h2>' + t + '</h2><p class="cap">' + esc(s.yr[y]) + '</p><div class="y8b">' + l.map(function (k) { return '<button type="button" class="y8c' + (bad[k] || '') + (u.go === k ? ' in' : '') + '" data-out="' + k + '" aria-label="Bỏ mốc ' + esc(stone(k).t) + '">' + A.pic(stone(k).pic, 26) + '<b>' + esc(stone(k).t) + '</b><i aria-hidden="true"></i></button>'; }).join('') +
            '<form class="y8f" data-y="' + y + '"><input type="text" maxlength="60" enterkeyhint="done" value="' + esc(v) + '" placeholder="' + esc(l.length ? 'Viết thêm một việc' : s.eg[y]) + '" aria-label="Việc bạn muốn làm: ' + t + '"><button type="submit" class="btn btn--s">Thêm</button></form></div>' +
            note(n ? n[2] : l.length ? 'Bạn có thể viết thêm. Muốn bỏ việc nào thì bạn chạm vào việc đó.' : 'Bạn viết 1 đến 3 việc nhé. Nếu chưa nghĩ ra thì bạn xem gợi ý ở dưới.', n ? n[1] : '') +
            (r.length ? '<p class="y8s">Gợi ý</p><div class="y8g">' + m.map(function (k) { return '<button type="button" class="y8t" data-in="' + k + '" data-y="' + y + '">' + A.pic(stone(k).pic, 26) + '<b>' + esc(stone(k).t) + '</b></button>'; }).join('') + '</div>' + (r.length > 2 ? '<div class="y8l"><button type="button" data-all="' + (all ? -1 : y) + '">' + (all ? 'Thu gọn' : 'Xem thêm ' + (r.length - 2) + ' gợi ý') + '</button></div>' : '') : '') + '</section>';
        }).join('') + '<section class="pgb" id="yrz"><h2>Kế hoạch 5 năm của bạn</h2><p class="cap">Muốn sửa năm nào thì bạn chạm vào năm đó.</p>' + t8(YN.map(function (t, y) { return [y, t]; }), function (y) { return me.of(x, y).map(function (k) { return t8c(stone(k), bad[k] || ''); }).join(''); }, 1) +
          (c.no.length || c.wa.length ? '<div class="chk" id="ck1">' + c.no.concat(c.wa).map(function (z, i) { return '<p class="' + (i < c.no.length ? 'no' : 'wa') + '">' + (z[0] ? '<b>' + esc(stone(z[0]).t) + '.</b> ' : '') + esc(z[1]) + '</p>'; }).join('') + '</div>' : '') +
          (this.ok(s) ? shinSay(c.wa.length ? 'Kế hoạch này làm được. Chỗ màu vàng là chỗ bạn nên xem lại. Nếu có lý do thì bạn cứ giữ nhé.' : 'Bạn đã xong bản kế hoạch đầu tiên. Ở chặng 3, mình cùng xem mốc nào không được trễ nhé.', 'proud') : '') + '</section>';
      },
      /* đọc câu học viên tự viết: k = mốc có sẵn trùng ý, no / wa = lời nhắc */
      rx: function (t, y) { t = t.toLowerCase().normalize('NFC'); return PRE.test(t) ? null : RX.filter(function (e) { return y >= e[1] && y <= e[2] && e[0].test(t); })[0]; },
      read: function (x, t, y) {
        var l = t.toLowerCase().normalize('NFC'), r = {}, i, e;
        if (l.replace(/[^a-zà-ỹđ0-9\u3040-\u9fff]/g, '').length < 4 && !/n[1-5]/.test(l)) return { no: 'Bạn viết rõ hơn một chút để sau này đọc lại vẫn hiểu nhé.' };
        if (/từ vựng.*(chuyên ngành|kỹ thuật)/.test(l)) return { k: x.p.tu == null ? 'tu' : null }; if (PRE.test(l)) return r;
        if ((e = this.rx(t, y))) { r[e[3] ? 'no' : 'wa'] = e[4]; return r; }
        for (i = 0; i < AL.length; i++) if (AL[i][1].test(l)) { e = AL[i][0]; if (e === 'cc2' && !P2.field[fld()][3]) return r; if (x.p[e] == null) r.k = e; else if (/^n\d/.test(e)) r.wa = 'Bạn đã có mốc này ở ' + low1(YN[x.p[e]]) + ' rồi.'; return r; }
        return r;
      },
      w: function (s) {
        var x = this.st(s), u = E.U(), me = this; u.tx = u.tx || {};
        function done(k, y, st, t) { u.n = [y, st, t]; u.go = st === 'no' ? null : k; d().slip = null; redo(); u.go = null; }
        /* đặt mốc k vào năm y; tx = chữ học viên tự viết; wn = lời nhắc nhẹ có sẵn. Trả về 0 nếu không làm được */
        function put(k, y, tx, wn) {
          var a = scan(x.p), z = {}, b, i, nw; function dif(p, q) { return q.filter(function (e) { return !p.some(function (f) { return f[0] === e[0] && f[1] === e[1]; }); })[0]; }
          for (i in x.p) z[i] = x.p[i]; z[k] = y; b = scan(z); nw = dif(a.no, b.no);
          if (nw) { done(k, y, 'no', 'Chưa đưa vào năm này được. ' + (nw[0] === k || nw[0] == null ? '' : 'Bạn đã đặt “' + stone(nw[0]).t + '” ở ' + low1(YN[z[nw[0]]]) + '. ') + nw[1]); return 0; }
          if (tx) (MS[k] ? x.tx : x.own)[k] = tx; x.p[k] = y; E.snd('ting'); nw = wn || (dif(a.wa, b.wa) || [])[1]; i = k === 'cc1' ? P2.cert[fld()] || '' : (MS[k] || {}).i || '';
          if (nw) done(k, y, 'wa', nw + (nw.length < 120 ? ' Nếu có lý do thì bạn cứ giữ nhé.' : '')); else done(k, y, i ? 'in' : 'ok', i || (me.of(x, y).length < 3 ? 'Đã thêm. Bạn viết thêm một việc nữa, hoặc bấm Tiếp nhé.' : 'Năm này đã có 3 việc, vừa sức rồi. Bạn bấm Tiếp nhé.')); return 1;
        }
        function out(k) {
          var y = x.p[k], g = [], t = stone(k).t, b; function del(k) { delete x.p[k]; delete x.tx[k]; if (/^own/.test(k)) delete x.own[k]; }
          b = scan(x.p).no.map(function (z) { return z[0]; }); del(k); scan(x.p).no.forEach(function (z) { if (z[0] && b.indexOf(z[0]) < 0 && x.p[z[0]] != null) { g.push(stone(z[0]).t); del(z[0]); } });
          done(null, y, g.length ? 'wa' : '', g.length ? '“' + g.join('”, “') + '” cần có “' + t + '” trước, nên mình cũng bỏ ra luôn.' : 'Mình đã bỏ “' + t + '” ra.');
        }
        /* thẻ bay từ chỗ đang nằm vào ô của năm */
        function fly(b, f) {
          var a = b.getBoundingClientRect(), t = b.closest('.y8').querySelector('.y8f').getBoundingClientRect(), c; if (E.RM || !b.animate) return f();
          c = b.cloneNode(true); c.classList.add('y8fly'); c.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px'; b.closest('.scr').appendChild(c); b.style.visibility = 'hidden';
          c.animate([{ transform: 'none' }, { transform: 'translate(' + (t.left - a.left) + 'px,' + (t.top - a.top - 4) + 'px)' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.3,1)' }).onfinish = function () { if (c.parentNode) c.parentNode.removeChild(c); f(); };
        }
        each('[data-in]', 'click', function (b) { if (u.fl || b._mv) return; u.fl = 1; fly(b, function () { u.fl = 0; put(b.getAttribute('data-in'), +b.getAttribute('data-y')); }); });
        qa('.y8t').forEach(function (b) { var o = b.closest('.y8').querySelector('.y8b'); E.drag(b, { hold: 1, move: function (a, c) { o.classList.toggle('over', E.inside(o, a, c)); }, done: function (a, c) { o.classList.remove('over'); if (!E.inside(o, a, c)) return 0; put(b.getAttribute('data-in'), +b.getAttribute('data-y')); return 1; } }); });
        each('[data-out]', 'click', function (b) { out(b.getAttribute('data-out')); });
        each('[data-all]', 'click', function (b) { u.all = +b.getAttribute('data-all'); E.draw(1); });
        each('.y8f input', 'input', function (i) { u.tx[i.parentNode.getAttribute('data-y')] = i.value; });
        each('.y8f', 'submit', function (f, e) {
          e.preventDefault(); var i = q('input', f), t = i.value.trim().replace(/\s+/g, ' '), y = +f.getAttribute('data-y'), r, k, n; if (!t) { i.focus(); return; } r = me.read(x, t, y);
          if (r.no) { done(null, y, 'no', (/^Bạn viết/.test(r.no) ? '' : 'Chưa đưa vào năm này được. ') + r.no); return; } k = r.k; for (n = 1; !k; n++) if ((n < 4 || n > 6) && x.own['own' + n] == null) k = 'own' + n; /* own4 đến own6 dành cho ga 18 */
          u.tx[y] = ''; if (!put(k, y, t.charAt(0).toUpperCase() + t.slice(1), r.wa)) { u.tx[y] = t; E.draw(1); }
        });
        each('#yrz .t8__y', 'click', function (b) { E.open('#yr' + b.getAttribute('data-y')); });
      },
      hold: function (s) {
        var x = this.st(s), me = this, u = E.U(), l = []; YN.forEach(function (t, y) { if (((u.tx || {})[y] || '').trim()) l.push(['#yr' + y + ' .y8b', 0, 'Bạn bấm Thêm để đưa câu vừa viết vào kế hoạch nhé.', 0]); l.push(['#yr' + y + ' .y8b', me.of(x, y).length, 'Bạn viết hoặc chọn ít nhất một việc cho trang này nhé.', 0]); }); return l;
      },
      ok: function (s) { var x = this.st(s); return !gaps(x.p).length && !scan(x.p).no.length; },
      val: planVal
    };

    /* chặng 3 (0.33.0): mỗi trang một câu “mốc này trễ thì mốc khác có phải dời theo không?”, trả lời xong thì các chấm tự dời. Sau đó chọn mốc phải giữ đúng hạn, rồi viết việc của 3 tháng tới.
       Lưu slip = { q: { mốc: 1 có, 0 không }, c: mốc đã chọn } và guard8 */
    function delay(p, k, by) { var z = {}, ch = 1, m; for (m in p) z[m] = p[m]; z[k] += by || 1; while (ch) { ch = 0; for (m in z) ((MS[m] || {}).r || []).forEach(function (r) { if (z[r[0]] != null && r[0] !== 'min' && r[0] !== 'max' && !(z[m] === 0 && z[r[0]] === 0) && z[m] < z[r[0]] + r[1]) { z[m] = z[r[0]] + r[1]; ch = 1; } }); } return { p: z, mv: Object.keys(p).filter(function (m) { return m !== k && z[m] !== p[m]; }) }; }
    K.slip = {
      best: function (p, by) { var b = 0; Object.keys(p).forEach(function (k) { b = Math.max(b, delay(p, k, by).mv.length); }); return b; },
      /* ba mốc để hỏi: mốc kéo theo nhiều nhất, một mốc không kéo theo gì, và một mốc nữa */
      cs: function () {
        var o = (d().plan || {}).p || {}, p = {}, by, l; Object.keys(o).forEach(function (k) { if (stone(k).t) p[k] = o[k]; }); by = this.best(p, 1) ? 1 : 2; l = Object.keys(p).filter(function (k) { return p[k] < 5; }).map(function (k) { return [k, delay(p, k, by).mv.length]; }).sort(function (a, b) { return b[1] - a[1] || p[a[0]] - p[b[0]]; }); var z = l.filter(function (e) { return !e[1]; }), a = l[0], b, c;
        b = z.filter(function (e) { return e !== a && ['tham', 'gui', 'vs', 'qd'].indexOf(e[0]) >= 0; })[0] || z.filter(function (e) { return e !== a; })[0] || l[l.length - 1]; c = l.filter(function (e) { return e !== a && e !== b; })[0];
        return { p: p, by: by, b: a ? a[1] : 0, l: [a, b, c].filter(function (e, i, r) { return e && r.indexOf(e) === i; }).map(function (e) { return e[0]; }) };
      },
      st: function (s) { var x = get(s), c; if (!x.q) { x.q = {}; if (x.g && (x.s || []).length > 2) { c = this.cs(); c.l.forEach(function (k) { x.q[k] = delay(c.p, k, c.by).mv.length ? 1 : 0; }); x.c = c.l[0]; } } return x; }, /* bài làm trước bản 0.33.0 vẫn được tính */
      /* mỗi mốc một hàng, chấm nằm ở năm của mốc; on = đã trả lời thì chấm trượt sang năm mới */
      gan: function (c, k, on, go) {
        var r = delay(c.p, k, c.by), rs = [k].concat(r.mv), o = Object.keys(c.p).filter(function (m) { return rs.indexOf(m) < 0 && stone(m).t; }).sort(function (a, b) { return c.p[a] - c.p[b]; }); rs = rs.concat(o.slice(0, Math.max(1, 4 - rs.length))).sort(function (a, b) { return a === k ? -1 : b === k ? 1 : c.p[a] - c.p[b]; });
        function at(y) { return ((Math.min(y, 6) + .5) / 7 * 100).toFixed(2) + '%'; }
        return '<div class="g8"><div class="g8__h" aria-hidden="true">' + ['Bay', '1', '2', '3', '4', '5', '6+'].map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' + rs.map(function (m) { var a = c.p[m], b = m === k || on ? r.p[m] : a, mv = b !== a; return '<div class="g8__r' + (m === k ? ' me' : mv ? ' mv' : '') + '"><b>' + esc(stone(m).t) + '</b>' + (mv ? '<small>' + (b > 5 ? 'sau năm 5' : 'năm ' + b) + '</small>' : '') + '<p>' + (mv ? '<i class="g8__o" style="left:' + at(a) + '"></i><u style="left:' + at(a) + ';width:' + ((Math.min(b, 6) - a) / 7 * 100).toFixed(2) + '%"></u>' : '') + '<i class="g8__d' + (mv && go ? ' go' : '') + '" style="left:' + at(b) + ';--a:' + at(a) + '"></i></p></div>'; }).join('') + '</div>';
      },
      h: function (s) {
        var c = this.cs(), x = this.st(s), u = E.U(), me = this, n = c.l.filter(function (k) { return x.q[k] != null; }).length, by = c.by + ' năm', g = (d()[s.gk] || {}).a, t;
        if (c.l.length < 3) return head(s) + shinSay('Bạn xếp kế hoạch ở chặng 2 trước nhé.') + '<a class="btn btn--soft" href="#/8/2">Đi đến kế hoạch của bạn</a>';
        return head(s) + c.l.map(function (k, i) {
          var r = delay(c.p, k, c.by), v = x.q[k], y = r.mv.length;
          return '<section class="' + (i ? 'pgb' : 'pgj') + '" id="sp' + i + '"><h2>“' + esc(stone(k).t) + '” trễ ' + by + ' thì có mốc nào phải dời theo không?</h2>' + me.gan(c, k, v != null, u.go === k) + (v == null ? '<div class="s8o"><button type="button" class="opt" data-k="' + k + '" data-v="1"><b>Có, phải dời theo</b></button><button type="button" class="opt" data-k="' + k + '" data-v="0"><b>Không, vẫn giữ được</b></button></div>' :
            note((v === (y ? 1 : 0) ? 'Đúng rồi. ' : 'Chưa đúng. ') + (y ? 'Có ' + y + ' mốc phải dời theo, vì phải xong “' + stone(k).t + '” trước thì mới làm được.' : 'Các mốc khác vẫn giữ được đúng năm, vì ' + (Object.keys(c.p).some(function (m) { return ((MS[m] || {}).r || []).some(function (e) { return e[0] === k; }); }) ? 'bạn đã chừa sẵn thời gian.' : 'không mốc nào phải chờ mốc này.')), v === (y ? 1 : 0) ? 'ok' : 'wa')) + '</section>';
        }).join('') + '<section class="pgb" id="sp9"><h2>' + esc(s.h2) + '</h2><div class="opts opts--1">' + c.l.map(function (k) { var y = delay(c.p, k, c.by).mv.length, on = x.c === k, ok = y === c.b; return '<button type="button" class="opt" data-c="' + k + '" aria-pressed="' + on + '">' + A.pic(stone(k).pic, 30) + '<b>' + esc(stone(k).t) + '</b></button>'; }).join('') + '</div>' +
          (x.c ? note((t = delay(c.p, x.c, c.by).mv.length) === c.b ? (c.b ? 'Đúng rồi. Mốc này trễ thì kéo theo ' + c.b + ' mốc khác, nên bạn hãy bắt đầu sớm nhất.' : 'Các mốc của bạn không phụ thuộc vào nhau, nên bạn giữ mốc nào mà mình thấy quan trọng nhất là được.') : (t ? 'Mốc này chỉ kéo theo ' + t + ' mốc.' : 'Mốc này trễ thì các mốc khác vẫn giữ được.') + ' Có một mốc kéo theo nhiều hơn, bạn chọn lại nhé.', t === c.b ? 'ok' : 'no') : '') + '</section>' +
          '<section class="pgb" id="sp10"><h2>' + esc(s.gl) + '</h2><p class="cap">Bạn chọn một câu, rồi sửa lại theo ý mình cũng được.</p><div class="s8s">' + this.act(s, x.c || c.l[0]).map(function (z) { return '<button type="button" class="cp" data-a="' + esc(z) + '" aria-pressed="' + (g === z) + '">' + esc(z) + '</button>'; }).join('') + '</div>' + area('Việc bạn sẽ làm', g, s.gp, 'a') + '</section>';
      },
      act: function (s, k) { return s.act[k === 'n3' || k === 'n2' ? 'jp' : /^cc/.test(k) ? 'cc' : (MS[k] || {}).c || 'ts']; },
      w: function (s) {
        var x = this.st(s), u = E.U(), g8 = d()[s.gk] || (d()[s.gk] = {}), c = this.cs(); typing(g8, 'a');
        each('[data-v]', 'click', function (b) { var k = b.getAttribute('data-k'), i = c.l.indexOf(k); x.q[k] = +b.getAttribute('data-v'); E.snd('ting'); u.go = k; redo(); u.go = null; E.show('#sp' + i + ' .y8m'); });
        each('[data-c]', 'click', function (b) { x.c = b.getAttribute('data-c'); redo(); E.show('#sp9 .y8m'); });
        each('[data-a]', 'click', function (b) { g8.a = b.getAttribute('data-a'); redo(); });
      },
      right: function (s) { var x = this.st(s), c = this.cs(); return !!x.c && c.p[x.c] != null && delay(c.p, x.c, c.by).mv.length === c.b; },
      hold: function (s) { var x = this.st(s); return this.cs().l.map(function (k, i) { return ['#sp' + i, x.q[k] != null, 'Bạn chọn Có hoặc Không nhé.', 0]; }).concat([['#sp9', this.right(s), 'Bạn chọn mốc kéo theo nhiều mốc khác nhất nhé.', 0]]); },
      ok: function (s) { var x = this.st(s), c = this.cs(); return c.l.length > 2 && c.l.every(function (k) { return x.q[k] != null; }) && this.right(s) && !!((d()[s.gk] || {}).a || '').trim(); },
      val: function (s) { var c = this.cs(), x = d()[s.key] || {}, a = ((d()[s.gk] || {}).a || '').trim(); return (x.c && c.p[x.c] != null ? stone(x.c).t : c.l[0] ? stone(c.l[0]).t : '') + (a ? '\nTrong 3 tháng tới: ' + a : ''); }
    };

    /* ================= ga 9 (0.35.0) ================= */
    function mark(t) { return esc(t).replace(/\{([^}]*)\}/g, '<mark>$1</mark>'); }
    function plain(t) { return t.replace(/[{}]/g, ''); }
    /* chữ đầu câu thành chữ thường khi ghép vào giữa câu, trừ tên như N3, CAD */
    function lo(t) { t = (t || '').trim().replace(/[.!\s]+$/, ''); return /^\S?[A-ZĐ0-9]/.test(t.slice(1)) ? t : t.charAt(0).toLowerCase() + t.slice(1); }
    var F9 = [['Bạn', { c: '#2C5BC4', q: 'shirt', hair: 'short' }], ['Leader', { c: '#4A5275', q: 'suit', hair: 'side', hc: '#5E6272' }], ['Thầy Cô', { c: '#1E8A5A', q: 'shirt', hair: 'bob' }]];

    /* chặng 1: 4 cặp câu, bấm câu nào cũng thấy ngay ba người hiểu giống hay khác nhau, rồi chữa một câu cho Minh. Không có chỗ nào chặn lại khi chọn sai. Lưu clear9 = { a: lựa chọn từng cặp, f: lựa chọn của ba chỗ trống } */
    K.clear9 = {
      st: function (s) { var x = get(s); if (!x.a) x.a = []; if (!x.f) x.f = []; return x; },
      pair: function (s, x, r, i) {
        var a = x.a[i], up = E.U().up === i;
        return '<section class="pgb c9" id="cl' + i + '"><h2>' + (i + 1) + '. Câu nào rõ ràng hơn?</h2><div class="c9__o' + (up ? ' in' : '') + '">' + r.o.map(function (t, k) {
          var z = a == null ? '' : k === r.a ? ' ok' : ' no';
          return '<button type="button" class="c9__b' + z + '" data-c="' + i + '" data-i="' + k + '" aria-pressed="' + (a === k) + '"><span>' + (a == null ? esc(plain(t)) : mark(t)) + '</span></button>' + (z === ' no' ? '<ul class="c9__h">' + r.h.map(function (h, n) { return '<li>' + A.face(F9[n][1]) + '<p>' + esc(h) + '</p></li>'; }).join('') + '</ul>' : '');
        }).join('') + '</div>' + (a == null ? '' : note((a === r.a ? 'Đúng rồi. ' : 'Câu kia rõ hơn. ') + r.w, a === r.a ? 'ok' : 'wa')) + '</section>';
      },
      fix: function (s, x) {
        var z = s.fix, up = E.U().up, cur = z.b.map(function (b, i) { return x.f[i] == null; }).indexOf(true), n = z.b.filter(function (b, i) { return x.f[i] != null && !b.o[x.f[i]][1]; }).length, last = E.U().fx;
        if (E.U().ed != null) cur = E.U().ed;
        return '<section class="pgb c9" id="clf"><h2>' + esc(z.h) + '</h2><p class="cap">Câu của Minh: “' + esc(z.v) + '”</p><p class="c9__s">' + z.t.split(/\{(\d)\}/).map(function (t, k) { var o; if (k % 2 === 0) return esc(t); o = z.b[+t].o[x.f[+t]]; return '<button type="button" data-e="' + t + '" class="' + (o ? o[1] ? 'ok' : 'wa' : 'nil') + (cur === +t ? ' on' : '') + '">' + (o ? esc(o[0]) : esc(z.b[+t].l)) + '</button>'; }).join('') + '</p>' +
          (cur >= 0 ? '<p class="lt">' + esc(z.b[cur].q) + '</p><div class="opts opts--1">' + z.b[cur].o.map(function (o, i) { return '<button type="button" class="opt" data-f="' + cur + '" data-i="' + i + '" aria-pressed="' + (x.f[cur] === i) + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>' : '') +
          (last != null && x.f[last] != null ? '<div class="c9__l">' + A.face(F9[1][1]) + '<p><b>Leader của Minh</b>' + esc(z.b[last].o[x.f[last]][1] ? z.b[last].k : z.b[last].o[x.f[last]][2]) + '</p></div>' : '') +
          (cur < 0 ? note(n ? 'Còn ' + n + ' chỗ leader phải hỏi lại. Bạn có thể bấm vào chỗ màu vàng để đổi, hoặc đi tiếp cũng được.' : s.after, n ? 'wa' : 'ok') : '') + '</section>';
      },
      h: function (s) { var x = this.st(s), me = this; return head(s) + s.items.map(function (r, i) { return me.pair(s, x, r, i).replace('pgb', i ? 'pgb' : 'pgj'); }).join('') + this.fix(s, x); },
      w: function (s) {
        var x = this.st(s), u = E.U();
        each('.c9__b', 'click', function (b) { var i = +b.getAttribute('data-c'), k = +b.getAttribute('data-i'), f = x.a[i] == null; x.a[i] = k; u.up = f ? i : null; if (f) E.snd(k === s.items[i].a ? 'ting' : 'tick'); redo(); u.up = null; E.show('#cl' + i + ' .y8m'); });
        each('[data-f]', 'click', function (b) { var i = +b.getAttribute('data-f'), k = +b.getAttribute('data-i'); x.f[i] = k; u.fx = i; u.ed = null; E.snd(s.fix.b[i].o[k][1] ? 'ting' : 'tick'); redo(); E.show('#clf > :last-child'); });
        each('[data-e]', 'click', function (b) { u.ed = +b.getAttribute('data-e'); redo(); });
      },
      hold: function (s) { var x = this.st(s); return s.items.map(function (r, i) { return ['#cl' + i, x.a[i] != null, 'Bạn chọn một câu nhé.', 0]; }).concat([['#clf', this.full(s, x), 'Bạn điền đủ 3 chỗ trống nhé.', 0]]); },
      full: function (s, x) { return s.fix.b.every(function (b, i) { return x.f[i] != null; }); },
      ok: function (s) { var x = this.st(s); return s.items.every(function (r, i) { return x.a[i] != null; }) && this.full(s, x); }
    };

    /* chặng 2: trang 1 chọn cấp và kỳ thi, trang 2 kéo 3 thanh, các cột giờ học chạy theo. Kỳ thi JLPT: Chủ nhật đầu tiên của tháng 7 và tháng 12.
       pace = { h: giờ đã học, d: giờ mỗi ngày, w: ngày mỗi tuần, g: cấp, t: ngày thi, set: bản đã chọn (ga 13, 18 dùng) } */
    function nf(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.'); }
    function exams() { var l = [], n = new Date(), y = n.getFullYear(), i, t; for (i = 0; l.length < 4; i++) { t = new Date(y + Math.floor(i / 2), i % 2 ? 11 : 6, 1); t.setDate(1 + (7 - t.getDay()) % 7); if (t - n > 14 * 864e5) l.push(t); } return l; }
    function dt(e) { return e.getDate() + '/' + (e.getMonth() + 1) + '/' + e.getFullYear(); }
    function weeks(e) { return Math.floor((e - new Date()) / 6048e5); }
    K.pace = {
      st: function (s) {
        var x = get(s); if (x.h == null) { x.h = 400; x.d = 2; x.w = 5; }
        if (x.e != null) { if (x.set) { x.t = x.set.t; x.g = x.set.g; } else x.g = null; delete x.e; } /* bài làm trước bản 0.35.0 lưu số thứ tự của kỳ thi */
        return x;
      },
      ex: function (x) { return exams().filter(function (e) { return dt(e) === x.t; })[0]; },
      calc: function (s, x, e) {
        var wk = weeks(e), b = s.hrs[x.g], pw = x.d * x.w, t = Math.round(x.h + pw * wk), wn = Math.max(0, (b[0] - x.h) / pw);
        return { wk: wk, b: b, pw: pw, t: t, k: t < b[0] ? 'no' : t < b[0] * 1.1 || pw > 45 ? 'wa' : 'ok', at: new Date(Date.now() + wn * 6048e5), be: Math.floor((wk - wn) / 4.35) };
      },
      lv: function (h) { return h < 325 ? 'dưới mức N5' : h < 575 ? 'khoảng N5' : h < 950 ? 'khoảng N4' : 'khoảng N3'; },
      lab: function (k, x) { return k === 'h' ? nf(x.h) + ' giờ, ' + this.lv(x.h) : k === 'd' ? String(x.d).replace('.', ',') + ' giờ' : x.w + ' ngày'; },
      say: function (s, x, c) {
        return c.k === 'no' ? 'Bạn còn thiếu khoảng ' + nf(c.b[0] - c.t) + ' giờ. Bạn thử một trong các cách này nhé.' : c.pw > 45 ? 'Mỗi tuần ' + String(c.pw).replace('.', ',') + ' giờ là rất nhiều. Bạn xem lại mình có còn đủ giờ ngủ không nhé.' : c.k === 'wa' ? 'Vừa đủ thôi, nên chỉ cần ốm một hai tuần là thiếu giờ. Bạn học thêm một chút cho chắc nhé.' : x.h >= c.b[0] ? 'Bạn đã học đủ số giờ tối thiểu rồi. Từ giờ, bạn làm đề thi thử nhiều hơn nhé.' : 'Khoảng tháng ' + (c.at.getMonth() + 1) + '/' + c.at.getFullYear() + ' là bạn đủ giờ' + (c.be > 0 ? ', trước ngày thi ' + c.be + ' tháng. Thời gian còn lại, bạn làm đề thi thử nhé.' : '. Thời gian còn lại, bạn làm đề thi thử nhé.');
      },
      /* những cách để kịp giờ khi đang thiếu */
      ways: function (s, x, c) {
        var l = [], me = this, d, z = {}, k, e; if (c.k !== 'no') return l; for (k in x) z[k] = x[k];
        for (d = x.d + .5; d <= 6; d += .5) { z.d = d; if (me.calc(s, z, me.ex(x)).k === 'ok') { l.push(['d', d, 'Học ' + String(d).replace('.', ',') + ' giờ mỗi ngày']); break; } } z.d = x.d;
        exams().some(function (n) { if (n <= me.ex(x)) return 0; if (me.calc(s, z, n).t >= s.hrs[x.g][0]) { l.push(['t', dt(n), 'Thi kỳ ' + (n.getMonth() + 1) + '/' + n.getFullYear()]); return 1; } return 0; });
        if (!l.length || (l.length < 2 && x.g !== 'n4')) { k = { n2: 'n3', n3: 'n4' }[x.g]; if (k) l.push(['g', k, 'Thi ' + k.toUpperCase() + ' trước']); } return l;
      },
      cols: function (s, x, c) { var n = Math.max(3, Math.min(24, Math.round(c.wk / 4.35))), mx = c.b[0] * 1.65, l = [], i, v; for (i = 0; i <= n; i++) { v = x.h + c.pw * c.wk * i / n; l.push([Math.min(100, v / mx * 100), v >= c.b[0]]); } return { l: l, y: 100 / 1.65 }; },
      txt: function (s, x, c) { return { no: 'Chưa kịp', wa: c.pw > 45 ? 'Kịp, nhưng hơi nhiều' : 'Vừa sát giờ', ok: 'Kịp' }[c.k] + (c.k === 'wa' && c.pw > 45 ? ': ' : '. Đến ngày thi có ') + '<b>' + nf(c.t) + ' giờ</b>'; },
      foot: function (s, x, c) { return note(this.say(s, x, c), c.k) + this.ways(s, x, c).map(function (z) { return '<button type="button" class="pcw" data-w="' + z[0] + '" data-v="' + z[1] + '">' + esc(z[2]) + '</button>'; }).join(''); },
      keep: function (x) { if (x.g && x.t) x.set = { g: x.g, t: x.t, d: x.d, w: x.w }; E.save(); },
      h: function (s) {
        var x = this.st(s), me = this, ex = exams(), e = me.ex(x), v = s.rd9[0], c, C;
        if (!x.set && x.t && !e) x.t = null; if (e && x.g) { c = me.calc(s, x, e); C = me.cols(s, x, c); }
        return head(s) + '<section class="pgj" id="pc1"><p class="lt">Bạn muốn đậu cấp nào?</p><div class="pcl">' + Object.keys(s.hrs).map(function (g) { return '<button type="button" class="cp" data-g="' + g + '" aria-pressed="' + (x.g === g) + '"><b>' + g.toUpperCase() + '</b><small>' + esc(s.lv[g]) + '</small></button>'; }).join('') + '</div><p class="lt">Bạn thi vào kỳ nào?</p><div class="pce">' + ex.map(function (z) { return '<button type="button" class="cp" data-t="' + dt(z) + '" aria-pressed="' + (x.t === dt(z)) + '"><b>Tháng ' + (z.getMonth() + 1) + '/' + z.getFullYear() + '</b><small>' + dt(z).replace(/\/\d+$/, '') + ', còn ' + weeks(z) + ' tuần</small></button>'; }).join('') + '</div>' +
          (c ? '<div class="pct' + (E.U().up ? ' in' : '') + '"><b>' + x.g.toUpperCase() + '</b><p><small>Mục tiêu của ' + esc(E.S().name || 'bạn') + '</small>Đậu ' + x.g.toUpperCase() + ', ngày ' + dt(e) + '</p></div>' : '') + '</section>' +
          (!c ? '<section class="pgb dqx">&nbsp;</section>' : '<section class="pgb" id="pc2"><h2>Bạn học bao nhiêu thì kịp?</h2><p class="cap">Bạn kéo 3 thanh, tính cả giờ học trên lớp nhé.</p><div class="ctl">' + [['h', 'Đã học', 0, 1500, 25], ['d', 'Mỗi ngày', .5, 8, .5], ['w', 'Mỗi tuần', 1, 7, 1]].map(function (r) { return '<label><span class="ctl__l"><b>' + r[1] + '</b><i data-l="' + r[0] + '">' + me.lab(r[0], x) + '</i></span><input type="range" min="' + r[2] + '" max="' + r[3] + '" step="' + r[4] + '" value="' + x[r[0]] + '" data-k="' + r[0] + '"></label>'; }).join('') + '</div><div class="pcb pcb--' + c.k + '" id="pcb"><p id="pcv">' + me.txt(s, x, c) + '</p><div class="hcx" role="img" aria-label="Số giờ học tăng dần từ hôm nay đến ngày thi"><u style="bottom:' + C.y.toFixed(1) + '%"><b>' + x.g.toUpperCase() + ' cần từ ' + nf(c.b[0]) + ' giờ</b></u>' + C.l.map(function (z) { return '<i class="' + (z[1] ? 'on' : '') + '" style="height:' + z[0].toFixed(1) + '%"></i>'; }).join('') + '</div><footer><span>Hôm nay</span><span>Ngày thi, ' + dt(e) + '</span></footer></div><div id="pcf">' + me.foot(s, x, c) + '</div><details class="more"><summary>Số giờ này lấy từ đâu?</summary><p>' + esc(s.src) + '</p></details></section>') +
          '<h2 class="pgb" id="pc3">Anh Sang đậu N2 sau 1 năm ở Nhật</h2>' + E.clip(v, '');
      },
      w: function (s) {
        var x = this.st(s), me = this, u = E.U();
        function pick(k, v) { var f = !(x.g && x.t); x[k] = v; me.keep(x); u.up = f && x.g && x.t; E.snd('tick'); redo(); u.up = 0; }
        function ref() { var e = me.ex(x), c = me.calc(s, x, e), C = me.cols(s, x, c); q('#pcb').className = 'pcb pcb--' + c.k; q('#pcv').innerHTML = me.txt(s, x, c); qa('.hcx i').forEach(function (i, n) { i.style.height = C.l[n][0].toFixed(1) + '%'; i.className = C.l[n][1] ? 'on' : ''; }); q('#pcf').innerHTML = me.foot(s, x, c); ways(); }
        function ways() { each('[data-w]', 'click', function (b) { var k = b.getAttribute('data-w'), v = b.getAttribute('data-v'); x[k] = k === 'd' ? +v : v; me.keep(x); if (k === 'd') { q('.ctl [data-k="d"]').value = x.d; q('[data-l="d"]').textContent = me.lab('d', x); ref(); } else redo(); }); }
        each('[data-g]', 'click', function (b) { pick('g', b.getAttribute('data-g')); if (x.t) E.show('.pct'); }); each('.pce [data-t]', 'click', function (b) { pick('t', b.getAttribute('data-t')); if (x.g) E.show('.pct'); });
        each('.ctl input', 'input', function (b) { var k = b.getAttribute('data-k'); x[k] = +b.value; q('[data-l="' + k + '"]').textContent = me.lab(k, x); me.keep(x); ref(); }); ways();
      },
      hold: function (s) { var x = this.st(s); return [['#pc1', !!(x.g && x.t), x.g ? 'Bạn chọn kỳ thi nhé.' : 'Bạn chọn cấp muốn đậu nhé.', 0]]; },
      ok: function (s) { return !!get(s).set; },
      val: function (s, x) { var z = x.set; return z ? 'Thi ' + z.g.toUpperCase() + ' ngày ' + z.t + ', học ' + String(z.d).replace('.', ',') + ' giờ mỗi ngày, ' + z.w + ' ngày mỗi tuần' : ''; }
    };

    /* chặng 3: viết mục tiêu, mỗi trang một phần. Shin nhắc ngay khi đang gõ, nhưng chưa đủ dấu xanh vẫn đi tiếp được */
    K.goal = {
      months: function () { var l = [], n = new Date(), i, t; for (i = 1; i <= 14; i++) { t = new Date(n.getFullYear(), n.getMonth() + i, 1); l.push((t.getMonth() + 1) + '/' + t.getFullYear()); } return l; },
      set: function () { return (d().pace || {}).set; },
      /* mốc để bắt đầu: kỳ thi vừa chọn ở chặng 2, rồi đến các mốc của năm đầu trong kế hoạch */
      from: function () { var z = this.set(), p = (d().plan || {}).p || {}, l = Object.keys(p).filter(function (k) { return p[k] <= 1 && stone(k).t && !/^n[234]$/.test(k); }).slice(0, 3); l.unshift(z ? z.g : 'n3'); return l.length > 1 ? l : l.concat(['ht', 'quy']); },
      eg: function (s, x) { var m = /^n[234]$/.test(x.m || ''), z = m && x.m.toUpperCase(); return m ? ['Đậu ' + z + ', được từ ' + { n4: 90, n3: 95, n2: 90 }[x.m] + ' điểm trở lên', 'Làm đề thi thử ' + z + ' được từ ' + { n4: 110, n3: 115, n2: 110 }[x.m] + ' điểm trở lên'] : s.eg[x.m] || s.eg.x; },
      egw: function (s, x) { var z = this.set(); return /^n[234]$/.test(x.m || '') ? [z ? 'Học ' + String(z.d).replace('.', ',') + ' giờ mỗi ngày, ' + z.w + ' ngày mỗi tuần' : 'Học 2 giờ mỗi ngày, 5 ngày mỗi tuần', 'Mỗi ngày học 20 từ, mỗi tuần làm 1 đề thi thử'] : s.egw; },
      test: function (s, x) {
        var g = (x.g || '').trim(), n = g.replace(/N[1-5]/gi, ''), v = g.match(/giỏi hơn|tốt hơn|nhiều hơn|cố gắng|chăm hơn|cải thiện|sớm nhất|thành thạo/i), i = this.months().indexOf(x.dl), how = E.find(s.how, x.how);
        return [[/\d/.test(n), /\d/.test(n) ? 'Có con số' : n !== g ? 'N3, N2 chỉ là tên kỳ thi. Bạn thêm một con số nữa nhé, ví dụ 95 điểm.' : 'Bạn thêm một con số nhé, ví dụ số điểm, số giờ hoặc số lần.'], [g && !v, v ? 'Chữ “' + v[0] + '” thì mỗi người hiểu một kiểu. Bạn thay bằng một con số nhé.' : 'Không có từ nào dễ bị hiểu sai'], [i >= 0 && i < 12, i < 0 ? 'Chưa có hạn' : i < 12 ? 'Hạn trong 12 tháng' : 'Hạn còn hơn 12 tháng thì dễ để đó rồi quên. Bạn chọn một mốc gần hơn nhé.'], [how && !how.no, how && how.no ? 'Nếu chỉ có mình tự thấy thì người khác không kiểm tra giúp được.' : how ? 'Người khác kiểm tra được' : 'Chưa có cách kiểm tra'], [/\d/.test(x.wk || ''), /\d/.test(x.wk || '') ? 'Việc mỗi tuần đếm được' : 'Việc mỗi tuần nên có số lần hoặc số giờ.']];
      },
      /* lời Shin ở từng trang: a = các dấu cần xem, e = trang này đã có gì chưa, h = lời mời lúc còn trống, k = lời khen */
      tip: function (s, x, a, e, h, k) { var t = this.test(s, x), b = a.filter(function (i) { return !t[i][0]; })[0]; return e ? b == null ? note(k, 'ok') : note(t[b][1], 'wa') : note(h); },
      t1: function (s, x) { return this.tip(s, x, [0, 1], (x.g || '').trim(), 'Bạn viết sao cho người khác đọc xong là biết khi nào thì đạt nhé.', 'Rõ rồi. Người khác đọc là hiểu ngay.'); },
      t2: function (s, x) { return this.tip(s, x, [2, 3], x.dl && x.how, 'Có hạn và cách kiểm tra thì bạn mới biết mình đã làm xong hay chưa.', 'Vậy là đến hạn, ai cũng kiểm tra được.'); },
      t3: function (s, x) { return this.tip(s, x, [4], (x.wk || '').trim(), 'Đây là phần quan trọng nhất, vì tuần này bạn làm được ngay.', 'Việc này đếm được, nên cuối tuần bạn biết mình đã làm đủ chưa.'); },
      full: function (x) { return ['g', 'dl', 'by', 'how', 'wk'].every(function (k) { return (x[k] || '').trim(); }); },
      card: function (s, x) {
        var t = this.test(s, x), n = t.filter(function (z) { return z[0]; }).length;
        return '<div class="gc9"><small>Mục tiêu của ' + esc(E.S().name || 'mình') + '</small><h2>' + esc(x.g.trim()) + '</h2><dl><dt>Hạn</dt><dd>Tháng ' + esc(x.dl) + '</dd><dt>Kiểm tra</dt><dd>' + esc(E.find(s.how, x.how).t) + '</dd><dt>Người giúp</dt><dd>' + esc(x.by.trim()) + '</dd><dt>Mỗi tuần</dt><dd>' + esc(x.wk.trim()) + '</dd></dl></div>' + (n < 5 ? '<ul class="req req--v">' + t.filter(function (z) { return !z[0]; }).map(function (z) { return '<li>' + esc(z[1]) + '</li>'; }).join('') + '</ul>' : '') + note(n < 5 ? 'Mục tiêu này dùng được rồi. Sửa thêm chỗ ở trên thì người khác sẽ dễ giúp bạn hơn.' : 'Mục tiêu của bạn có đủ con số, hạn, cách kiểm tra và việc làm mỗi tuần.', n < 5 ? 'wa' : 'ok') + E.tkBtn(x.wk.trim(), 9) + btn('im', 'Tạo ảnh để dán ở bàn học', 'btn--soft') + '<div id="io"></div>';
      },
      h: function (s) {
        var x = get(s), me = this; if (!x.m) x.m = this.from()[0];
        function sg(k, l) { return '<p class="y8s">Gợi ý</p><div class="sug g9s">' + l.map(function (t) { return '<button type="button" data-sg="' + k + '">' + esc(t) + '</button>'; }).join('') + '</div>'; }
        return head(s) + '<section class="pgj" id="go1"><p class="lt">Bạn muốn bắt đầu từ mốc nào?</p><div class="sug sug--u">' + this.from().map(function (k) { return '<button type="button" data-m="' + k + '" aria-pressed="' + (x.m === k) + '">' + esc(stone(k).t) + '</button>'; }).join('') + '</div>' + area('Mục tiêu của bạn', x.g, s.phg, 'g') + '<div id="gt1">' + me.t1(s, x) + '</div>' + sg('g', me.eg(s, x)) + '</section>' +
          '<section class="pgb" id="go2"><h2>Khi nào xong, và kiểm tra bằng gì?</h2><div class="row"><label class="fl">Hạn<select data-s="dl"><option value="">Chọn tháng</option>' + this.months().map(function (m) { return '<option value="' + m + '"' + (x.dl === m ? ' selected' : '') + '>Tháng ' + m + '</option>'; }).join('') + '</select></label><label class="fl">Ai kiểm tra giúp?<input type="text" maxlength="30" data-t="by" value="' + esc(x.by) + '" placeholder="Tên một người"></label></div><p class="lt">Kiểm tra bằng gì?</p><div class="opts opts--1">' + s.how.map(function (o) { return '<button type="button" class="opt" data-hw="' + o.v + '" aria-pressed="' + (x.how === o.v) + '">' + esc(o.t) + '</button>'; }).join('') + '</div><div id="gt2">' + me.t2(s, x) + '</div></section>' +
          '<section class="pgb" id="go3"><h2>Mỗi tuần, bạn làm gì để đạt được?</h2>' + area('Việc bạn làm mỗi tuần', x.wk, s.phw, 'wk') + '<div id="gt3">' + me.t3(s, x) + '</div>' + sg('wk', me.egw(s, x)) + '</section>' +
          '<section class="pgb" id="go4">' + (me.full(x) ? me.card(s, x) : '&nbsp;') + '</section>';
      },
      w: function (s) {
        var x = get(s), me = this;
        function rf() { E.save(); q('#gt1').innerHTML = me.t1(s, x); q('#gt2').innerHTML = me.t2(s, x); q('#gt3').innerHTML = me.t3(s, x); q('#go4').innerHTML = me.full(x) ? me.card(s, x) : '&nbsp;'; img(); E.nav(); }
        function img() { E.tkW(); on(q('#im'), 'click', function () { var p = me.png(s, x); q('#io').innerHTML = '<img class="cardimg" alt="Mục tiêu của bạn" src="' + p + '"><a class="btn btn--soft" download="muc-tieu.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); }); }
        each('[data-m]', 'click', function (b) { x.m = b.getAttribute('data-m'); redo(); });
        each('[data-sg]', 'click', function (b) { var k = b.getAttribute('data-sg'), z = me.set(), m; x[k] = b.textContent; if (k === 'g' && /^n[234]$/.test(x.m)) { m = z && z.g === x.m && z.t.split('/').slice(1).join('/'); if (!x.dl && m && me.months().indexOf(m) >= 0) x.dl = m; if (!x.how) x.how = /thi thử/.test(x.g) ? 'thu' : 'giay'; } E.snd('tick'); redo(); });
        each('textarea,[data-t]', 'input', function (b) { x[b.getAttribute('data-k') || b.getAttribute('data-t')] = b.value; rf(); });
        each('[data-s]', 'change', function (b) { x.dl = b.value; rf(); });
        each('[data-hw]', 'click', function (b) { x.how = b.getAttribute('data-hw'); qa('[data-hw]').forEach(function (z) { z.setAttribute('aria-pressed', z === b); }); rf(); }); img();
      },
      hold: function (s) { var x = get(s); function t(k) { return (x[k] || '').trim(); } return [['#go1', !!t('g'), 'Bạn viết mục tiêu của mình nhé.', 0], ['#go2', !!(x.dl && t('by') && x.how), !x.dl ? 'Bạn chọn hạn nhé.' : !t('by') ? 'Bạn viết tên người kiểm tra giúp nhé.' : 'Bạn chọn cách kiểm tra nhé.', 0], ['#go3', !!t('wk'), 'Bạn viết việc sẽ làm mỗi tuần nhé.', 0]]; },
      ok: function (s) { return this.full(get(s)); },
      png: function (s, x) {
        var c = document.createElement('canvas'), g = c.getContext('2d'), y = 150; c.width = 900; c.height = 1000;
        g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 1000); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 920); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 22);
        function b(l, t, z, w, f) { g.fillStyle = '#4A5275'; g.font = '600 26px ' + I; g.fillText(l, 90, y); y += z + 14; g.fillStyle = f || '#18203F'; g.font = w + ' ' + z + 'px ' + (w >= 700 ? F : I); lines(t, z, w, 720, 4).forEach(function (k) { g.fillText(k, 90, y); y += z * 1.28; }); y += 30; }
        b('Mục tiêu của ' + (E.S().name || 'mình'), x.g.trim(), 46, 800, '#2149A6'); b('Hạn', x.dl, 40, 700); b('Kiểm tra bằng', E.find(s.how, x.how).t + '. Người kiểm tra giúp: ' + x.by.trim(), 32, 600); b('Mỗi tuần', x.wk.trim(), 32, 600);
        g.fillStyle = '#4A5275'; g.font = '600 24px ' + I; g.fillText('Career Design cho Kỹ sư', 90, 920); return c.toDataURL('image/png');
      },
      val: function (s, x) { return x.g ? [x.g.trim(), x.dl && 'Hạn: ' + String(x.dl).replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$3/$2/$1'), x.how && 'Kiểm tra bằng: ' + E.find(s.how, x.how).t, x.wk && 'Mỗi tuần: ' + x.wk, x.by && 'Người kiểm tra giúp: ' + x.by].filter(Boolean).join('\n') : ''; }
    };

    /* chặng 4: người phỏng vấn hỏi về mục tiêu. Bấm câu nào cũng nghe được người phỏng vấn nghĩ gì, thử lại thoải mái. Lưu ask9 = { a: lựa chọn từng câu, y, g, w: ba phần của câu trả lời tự viết } */
    K.ask9 = {
      st: function (s) {
        var x = get(s), g = d().goal || {}, p = (d().plan || {}).p || {}, k; if (!x.a) x.a = [];
        if (x.y == null) { k = ['b', 'khach', 'kem', 'cc1', 'a'].filter(function (z) { return p[z] >= 2 && stone(z).t; }).sort(function (a, b) { return p[b] - p[a]; })[0]; x.y = k ? lo(stone(k).t.replace(/ \([^)]*\)/, '')) : ''; }
        if (x.g == null && g.g) x.g = lo(g.g); if (x.w == null && g.wk) x.w = lo(g.wk); return x;
      },
      f: function (t) { var z = (d().pace || {}).set || { g: 'n3', t: '', d: 2 }, m = z.t.split('/'), f = P2.field[fld()]; return t.replace('{a}', lo(f[0])).replace('{b}', lo(f[1])).replace('{n}', z.g.toUpperCase()).replace('{m}', m[1] ? 'Tháng ' + m[1] + '/' + m[2] : 'Tháng 7 tới').replace('{d}', String(z.d).replace('.', ',')); },
      q: function (s, x, r, i) {
        var a = x.a[i], o = a != null && r.o[a], me = this, up = E.U().up === i;
        return '<section class="' + (i ? 'pgb' : 'pgj') + ' a9' + (o ? ' a9--r' : '') + '" id="as' + i + '"><div class="a9__s' + (up ? ' in' : '') + '">' + A.story('hoi' + (o ? o[1] : 1), 'Ứng viên và người phỏng vấn ngồi đối diện nhau').replace('0 0 320 190', '0 22 320 124') + '<p>“' + esc(r.q) + '”' + E.jl(r.ja, r.yo) + '</p></div>' + (o ? '<div class="a9__t a9__t--' + o[1] + '"><b>Người phỏng vấn nghĩ</b><p>' + esc(me.f(o[2])) + '</p></div>' : '<p class="lt">Bạn sẽ trả lời câu nào?</p>') + '<div class="opts opts--1">' + r.o.map(function (z, k) { return '<button type="button" class="opt a9__o' + (a === k ? ' a9__o--' + z[1] : '') + '" data-q="' + i + '" data-i="' + k + '" aria-pressed="' + (a === k) + '">' + esc(me.f(z[0])) + '</button>'; }).join('') + '</div>' + (o ? '<p class="cap a9__c">' + (o[1] === 2 ? 'Bạn bấm thử cả hai câu còn lại nhé.' : 'Bạn bấm câu khác để thử lại nhé.') + '</p>' : '') + '</section>';
      },
      txt: function (x) { var y = lo(x.y), g = lo(x.g), w = lo(x.w); return 'Sau 5 năm, em muốn ' + (y || '…') + '. Trước mắt, mục tiêu của em là ' + (g || '…') + '. Hiện giờ, em ' + (w || '…') + ' ạ.'; },
      tip: function (x) {
        var y = x.y || ''; return /(về nước|về việt nam)|mở (công ty|xưởng|quán)|khởi nghiệp|kinh doanh riêng/i.test(y) ? note('Bạn nghĩ như vậy cũng được. Nhưng công ty sẽ muốn biết trong 5 năm đó, bạn làm được gì ở chỗ họ. Bạn viết thêm nhé.', 'wa') : /(đổi|chuyển|nhảy) (việc|công ty)|kiếm (thật )?nhiều tiền/i.test(y) ? note('Nghe câu này, công ty sẽ lo bạn không gắn bó lâu. Bạn thử nói về công việc mình muốn làm nhé.', 'wa') : this.has(x) ? note('Câu trả lời có đủ ba phần rồi. Bạn đọc to thử một lần nhé.', 'ok') : note('Bạn viết ngắn thôi, mỗi ô một ý.');
      },
      has: function (x) { return ['y', 'g', 'w'].every(function (k) { return (x[k] || '').trim(); }); },
      h: function (s) {
        var x = this.st(s), me = this, n = E.S().name;
        return head(s) + s.items.map(function (r, i) { return me.q(s, x, r, i); }).join('') + '<section class="pgb" id="asw"><h2>Vì sao công ty hỏi về mục tiêu?</h2><ul class="a9__w">' + s.why.map(function (z) { return '<li>' + A.pic(z[0], 40) + '<p><b>' + esc(z[1]) + '</b>' + esc(z[2]) + '</p></li>'; }).join('') + '</ul><p class="cap">Nguồn: <a target="_blank" rel="noopener" href="' + s.src9[1] + '">' + esc(s.src9[0]) + '</a></p></section>' +
          '<section class="pgb" id="asm"><h2>Đến lượt bạn: “5 năm nữa, em muốn mình như thế nào?”</h2>' + s.f.map(function (z) { return '<label class="fl">' + esc(z[1]) + '<textarea rows="2" maxlength="140" data-k="' + z[0] + '" placeholder="' + esc(z[2]) + '">' + esc(x[z[0]]) + '</textarea></label>'; }).join('') + '<div id="ast">' + me.tip(x) + '</div></section>' +
          '<section class="pgb" id="asn"><h2>' + (n ? esc(n) + ' nói thử nhé' : 'Bạn nói thử nhé') + '</h2><div class="a9__s">' + A.story('hoi2', '').replace('0 0 320 190', '0 22 320 124') + '</div><p class="a9__q" id="asq">“' + esc(me.txt(x)) + '”</p><div class="a9__r" id="asr"><i></i></div>' + btn('asb', 'Bắt đầu nói, 20 giây', 'btn--soft') + '<div class="a9__e">' + note(s.after, 'ok') + '</div>' + '</section>';
      },
      w: function (s) {
        var x = this.st(s), me = this, u = E.U();
        each('.a9__o', 'click', function (b) { var i = +b.getAttribute('data-q'), k = +b.getAttribute('data-i'); x.a[i] = k; u.up = i; E.snd(s.items[i].o[k][1] === 2 ? 'ting' : 'tick'); redo(); u.up = null; });
        each('#asm textarea', 'input', function (b) { x[b.getAttribute('data-k')] = b.value; E.save(); q('#ast').innerHTML = me.tip(x); q('#asq').textContent = '“' + me.txt(x) + '”'; E.nav(); });
        on(q('#asb'), 'click', function () { var b = this, r = q('#asr'); if (r.className.indexOf('go') >= 0) return; r.className = 'a9__r go'; b.textContent = 'Bạn đang nói…'; W.setTimeout(function () { if (!r.parentNode || !W.document.body.contains(r)) return; r.className = 'a9__r'; b.textContent = 'Nói lại lần nữa'; E.say('Hết 20 giây rồi. Nếu chưa nói xong, bạn bỏ bớt một ý rồi thử lại nhé.'); }, 20000); });
      },
      hold: function (s) { var x = this.st(s); return s.items.map(function (r, i) { return ['#as' + i, x.a[i] != null, 'Bạn chọn một câu trả lời nhé.', 0]; }).concat([['#asm', this.has(x), 'Bạn viết đủ cả 3 ô nhé.', 0]]); },
      ok: function (s) { var x = this.st(s); return s.items.every(function (r, i) { return x.a[i] != null; }) && this.has(x); },
      val: function (s, x) { return this.has(x) ? this.txt(x) : ''; }
    };
    return K;
  };
})(window);
