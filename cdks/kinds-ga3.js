/* =========================================================
   CDKS · HAI KIỂU MÀN CỦA GA 3 (kinds-ga3.js), từ bản 0.22.0 — ES5, nạp trước engine.js.
   jpw = một ngày làm việc bằng tiếng Nhật: nghe chỉ thị, dùng phần mềm CAD, đọc bản vẽ. Mỗi việc một trang, chọn sai vẫn đi tiếp được.
   site = xem cùng một bản vẽ trên máy rồi ở hiện trường, sau đó nói ý kiến của mình.
   Bài lưu: jw3 = { a: câu đã chọn, b: số câu đã xong ở việc 2, c: ở việc 3, bs, cs: những nút, ô đã bấm } · si3 = { v: đã ra hiện trường, o: ý kiến, w: lý do }.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE9 = function (E) {
    var A = E.A, K = {}, H = A.h, ln = H.ln, pa = H.pa, ci = H.ci, re = H.re, tt = H.tt, F = A.fig, esc = E.esc, q = E.q, on = E.on, each = E.each;
    var INK = '#18203F', GR = '#4A5275', BL = '#2C5BC4', LINE = '#A9B8DA', YE = '#FFC93C', OR = '#F07F1E', GN = '#1E9E5A', RD = '#C2402C';
    function get(s) { var d = E.S().d; return d[s.key] || (d[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function num(b, k) { return +b.getAttribute(k); }
    function svg(h, t, l) { return '<svg class="jw__v" viewBox="0 0 320 ' + h + '" role="img" aria-label="' + esc(l) + '">' + t + '</svg>'; }
    function bolt(x, y) { return ci(x, y, 5, '#8C97AE') + ci(x, y, 2, GR); }
    /* tấm thép có lỗ ở giữa. m: 0 lỗ cũ, 1 lỗ 8 mm, 2 tám lỗ, 3 đang đo lại */
    function plate(x, y, m) {
      var t = re(x + 4, y + 5, 128, 84, 6, 'rgba(24,32,63,.16)') + re(x, y, 128, 84, 6, '#B9C5DD') + re(x, y, 128, 5, 3, '#DCE4F2') + [[12, 14], [116, 14], [12, 72], [116, 72]].map(function (p) { return bolt(x + p[0], y + p[1]); }).join(''), i, cx = x + 64, cy = y + 43;
      if (m === 2) { for (i = 0; i < 8; i++) t += ci(x + 31 + (i % 4) * 22, y + 32 + (i > 3 ? 24 : 0), 7, INK); return t; }
      t += ci(cx, cy, m === 1 ? 17 : 11, INK);
      if (m === 1) t += ln('M' + (cx - 17) + ' ' + (cy + 27) + 'h34M' + (cx - 17) + ' ' + (cy + 22) + 'v10M' + (cx + 17) + ' ' + (cy + 22) + 'v10', RD, 2) + re(cx + 21, cy + 18, 34, 17, 4, '#fff') + tt(cx + 38, cy + 31, 12, '8 mm', RD);
      if (m === 3) t += re(cx - 34, cy - 30, 78, 9, 2, YE) + ln('M' + (cx - 28) + ' ' + (cy - 30) + 'v5m8-5v5m8-5v5m8-5v5m8-5v5m8-5v5m8-5v5m8-5v5', '#7A5A10', 1.6) + pa('M' + (cx - 16) + ' ' + (cy - 21) + 'h7v24h-7zM' + (cx + 9) + ' ' + (cy - 21) + 'h7v24h-7z', '#D99A0B');
      return t;
    }
    function leader(m) { return re(0, 0, 320, 150, 0, '#EAF0FA') + ln('M0 26h320', '#DCE5F5', 3) + re(0, 116, 320, 34, 0, '#CBD6EC') + re(150, 112, 158, 8, 3, '#C99A62') + re(158, 120, 142, 30, 2, '#A87B45') + plate(164, 22, m) + F({ x: 78, y: 160, s: 1.06, c: '#7D93BF', q: 'work', hair: 'short', helm: '#fff', d: 1, m: 'open', half: 1, a: [[-21, -68, -8, -54], [30, -78, 56, -86]] }); }
    /* màn hình CAD. m: 0 lỗ chưa có kích thước, l đường thẳng thừa, c đường tròn thừa, x mất lỗ, d có kích thước, s đã lưu */
    function cad(m) {
      var t = re(0, 0, 320, 132, 0, INK), i; for (i = 1; i < 16; i++) t += ln('M' + i * 20 + ' 0v132', '#232C52', 1); for (i = 1; i < 7; i++) t += ln('M0 ' + i * 20 + 'h320', '#232C52', 1);
      t += '<rect x="96" y="22" width="128" height="84" rx="4" fill="none" stroke="#7FB4FF" stroke-width="2.500"/>' + [[108, 34], [212, 34], [108, 94], [212, 94]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="none" stroke="#7FB4FF" stroke-width="2"/>'; }).join('');
      if (m !== 'x') t += '<circle cx="160" cy="64" r="17" fill="none" stroke="#fff" stroke-width="2.500"/>' + ln('M160 42v44M138 64h44', '#FF9A8A', 1);
      if (m === 'x') t += '<circle cx="160" cy="64" r="17" fill="none" stroke="#56608A" stroke-width="2" stroke-dasharray="4 5"/>';
      if (m === 'l') t += ln('M40 116L280 14', YE, 3); if (m === 'c') t += '<circle cx="262" cy="64" r="22" fill="none" stroke="' + YE + '" stroke-width="3"/>';
      if (m === 'd' || m === 's') t += ln('M172 52L236 40h34', '#7CE0A6', 2.4) + pa('M172 52l8-6 1 6z', '#7CE0A6') + tt(253, 35, 12, 'φ8', '#7CE0A6');
      if (m === 's') t += re(84, 44, 152, 44, 8, '#fff') + ci(106, 66, 10, GN) + ln('M101 66l4 4 7-8', '#fff', 2.6) + tt(172, 64, 14, 'Đã lưu', INK) + tt(172, 80, 11, '保存しました', GR);
      return t;
    }
    function prog(n, t) { return '<p class="jw__q"><small>Câu ' + n + '</small>' + esc(t) + '</p>'; }
    function note(id, ok, t) { return '<div class="qbox ' + (ok ? 'qbox--y' : 'qbox--n') + '" id="' + id + '" role="status"><p>' + t + '</p></div>'; }
    function top(z, i) { return '<h2><i>' + i + '</i>' + esc(z.h) + '<small>' + esc(z.tm) + '</small></h2>'; }
    /* w = [chữ Nhật, cách đọc, nghĩa, số ghi trên bản vẽ]; trong câu thì nghĩa đứng trước */
    function yo(w) { return '<b>' + E.cap1(esc(w[2])) + '</b> (<span lang="ja">' + esc(w[0]) + ', ' + esc(w[1]) + '</span>)'; }

    K.jpw = {
      h: function (s) {
        var x = get(s), a = s.a, b = s.b, c = s.c, bn = x.b || 0, cn = x.c || 0, cs = x.cs || [], u = E.U(), d1 = x.a != null, d2 = bn >= b.q.length, d3 = cn >= c.q.length, bq = b.q[bn], cq = c.q[cn], m, bl = u.b;
        m = d2 ? 's' : bl === 3 ? 'x' : bn ? (bl === 0 ? 'd' : 'd') : bl === 0 ? 'l' : bl === 1 ? 'c' : 0;
        return E.head(s) + '<section class="jw" id="jwa">' + top(a, 1) + '<div class="jw__c">' + svg(150, leader(d1 ? [2, 1, 3][x.a] : 0), 'Leader đội mũ trắng chỉ vào một tấm thép có lỗ ở giữa') + E.jpH(a) + '</div></section>' +
          '<div class="pgj"><p class="lt">' + esc(a.q) + '</p><div class="opts opts--1" id="jwo">' + a.o.map(function (o, i) { return '<button type="button" class="opt' + (d1 ? (i === a.ok ? ' yes' : i === x.a ? ' non' : ' oth') : '') + '" data-a="' + i + '"' + (d1 ? ' disabled' : '') + '>' + esc(o[0]) + '</button>'; }).join('') + '</div>' + (d1 ? note('jwr', x.a === a.ok, '<svg viewBox="0 0 140 96" aria-hidden="true">' + plate(4, 3, [2, 1, 3][x.a]) + '</svg>' + esc(a.o[x.a][1])) : '') + '</div>' +
          (d1 ? '<section class="jw pgb" id="jwb">' + top(b, 2) + '<p>' + esc(b.p) + '</p><div class="jw__c jw__c--k"><div class="cadb" role="group" aria-label="Các nút trong phần mềm">' + b.bt.map(function (w, i) { return '<button type="button" data-b="' + i + '"' + (d2 ? ' disabled' : '') + ' class="' + (bl === i ? 'at' : '') + '"><b>' + E.cap1(esc(w[2])) + '</b><small lang="ja">' + esc(w[0]) + '</small></button>'; }).join('') + '</div>' + svg(132, cad(m), 'Bản vẽ tấm thép có lỗ tròn trên phần mềm CAD') + '</div>' +
            (d2 ? note('jwt', 1, esc(b.done)) : prog((bn + 1) + '/' + b.q.length, bq.t) + (bl != null && bl !== bq.a && bq.w[bl] ? note('jwt', 0, yo(b.bt[bl]) + ': ' + esc(bq.w[bl])) : bn && bl == null ? note('jwt', 1, 'Đúng rồi. Số 8 đã hiện trên bản vẽ.') : '')) + '</section>' : '') +
          (d1 && d2 ? '<section class="jw pgb" id="jwd">' + top(c, 3) + '<p>' + esc(c.p) + '</p><div class="jw__c jw__p">' + svg(112, re(0, 0, 320, 112, 0, '#FFFEFA') + '<g transform="translate(26 6)"><rect x="0" y="6" width="150" height="88" rx="4" fill="none" stroke="' + INK + '" stroke-width="2.200"/><circle cx="75" cy="50" r="17" fill="none" stroke="' + INK + '" stroke-width="2.200"/>' + [[14, 20], [136, 20], [14, 80], [136, 80]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.500" fill="none" stroke="' + INK + '" stroke-width="1.800"/>'; }).join('') + ln('M75 24v52M49 50h52', RD, 1) + ln('M87 38l9-9h22', GN, 1.8) + tt(107, 26, 11.5, 'φ8', GN) + '</g><g transform="translate(222 12)"><rect width="13" height="88" fill="#DCE4F2" stroke="' + INK + '" stroke-width="2.200"/>' + ln('M0 34h13M0 54h13', INK, 1.4) + '</g>' + ln('M262 14v84M256 14h12M256 98h12', LINE, 1.6) + tt(284, 60, 11.5, '60', GR), 'Bản vẽ kỹ thuật của tấm thép') +
            '<div class="ttb" role="group" aria-label="Khung tên của bản vẽ">' + c.bx.map(function (w, i) { return '<button type="button" data-c="' + i + '" class="' + (cs.indexOf(i) >= 0 ? 'op' : '') + (u.c === i && !d3 ? ' at' : '') + '"><em lang="ja">' + esc(w[0]) + '</em><b>' + esc(w[3]) + '</b><small>' + (cs.indexOf(i) >= 0 ? E.cap1(esc(w[2])) : '<i aria-label="Bấm để xem nghĩa">?</i>') + '</small></button>'; }).join('') + '</div></div>' +
            (d3 ? note('jwu', 1, esc(c.done)) : prog((cn + 1) + '/' + c.q.length, '“' + cq.t + '”') + (u.c != null && u.c !== cq.a ? note('jwu', 0, 'Ô này ghi ' + esc(c.bx[u.c][2]) + '. Bạn tìm ô khác nhé.') : cn && u.c == null ? note('jwu', 1, 'Đúng rồi. ' + yo(c.bx[c.q[cn - 1].a]) + ': ' + esc(c.bx[c.q[cn - 1].a][3]) + '.') : '')) + '</section>' : '') +
          (d1 && d2 && d3 ? E.shinSay(s.after, 'proud') + E.word(s.word) : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-a]', 'click', function (b) { x.a = num(b, 'data-a'); redo(); E.show('#jwr'); });
        function pick(k, z, id) { return function (b) { var i = num(b, 'data-' + k), n = x[k] || 0, l = x[k + 's'] || (x[k + 's'] = []); if (l.indexOf(i) < 0) l.push(i); if (!z.q[n]) { redo(); return; } if (i === z.q[n].a) { x[k] = n + 1; u[k] = null; } else u[k] = i; redo(); E.show(id); }; }
        each('[data-b]', 'click', pick('b', s.b, '#jwt')); each('[data-c]', 'click', pick('c', s.c, '#jwu'));
      },
      hold: function (s) { var x = get(s); return [['#jwo', x.a != null, 'Bạn chọn một câu nhé.'], ['.cadb', (x.b || 0) >= s.b.q.length, 'Bạn bấm vào một nút trong phần mềm nhé.'], ['.ttb', (x.c || 0) >= s.c.q.length, 'Bạn bấm vào một ô trên bản vẽ nhé.']]; },
      ok: function (s) { var x = get(s); return x.a != null && (x.b || 0) >= s.b.q.length && (x.c || 0) >= s.c.q.length; },
      rev: function (s) { return this.ok(s); }
    };

    /* con ốc sát thành máy: trên máy tính thì gọn gàng, ở xưởng thì cờ lê không quay được */
    function site(v) {
      if (!v) return re(0, 0, 320, 176, 0, '#E9F0FC') + re(34, 14, 252, 132, 8, INK) + re(42, 22, 236, 116, 3, '#22305E') + re(140, 146, 40, 12, 0, GR) + re(112, 157, 96, 7, 3, GR) +
        '<g fill="none" stroke="#7FB4FF" stroke-width="2.500"><path d="M84 116V38h16v62h136v16z"/><path d="M116 88h22v12h-22zM121 80h12v8h-12z" stroke="#fff"/></g>' + ln('M100 70h27M100 65v10M127 65v10', '#7CE0A6', 2) + tt(114, 60, 11.5, '20', '#7CE0A6') + ln('M127 74v-4', '#7CE0A6', 1.4) + ci(236, 48, 15, GN) + ln('M229 48l5 6 10-12', '#fff', 3.4);
      return re(0, 0, 320, 176, 0, '#EAF0FA') + ln('M0 22h320', '#DCE5F5', 3) + re(0, 150, 320, 26, 0, '#CBD6EC') + pa('M24 150V26h30v96h176v28z', '#8FA6D6') + pa('M54 122h176v6H54zM24 26h6v124h-6z', '#B9C8E8') + re(68, 104, 34, 18, 3, '#7C86A8') + re(75, 92, 20, 12, 2, GR) +
        '<g opacity=".4">' + ln('M85 98L55 72', '#7C86A8', 11) + '</g>' + ln('M85 97L148 74', '#C5CEE2', 11) + ci(85, 98, 12, '#C5CEE2') + ci(85, 98, 6.5, GR) +
        pa('M46 54l5 9 10-4-4 10 9 5-10 4 3 10-9-5-6 8-1-10-10-1 8-7-6-8 10 1z', RD) + F({ x: 222, y: 158, s: 1.02, c: '#5C7FC9', q: 'work', hair: 'bob', helm: YE, d: -1, m: 'open', a: [[-30, -72, -46, -82], [22, -68, 12, -56]], h: re(2, -64, 22, 16, 2, '#fff') + ln('M6-59h13M6-54h9', LINE, 2) });
    }
    /* mặt cắt con đường ở Hadano: hồ sơ ghi có ống nước sát hố cáp; đào lên thì không có, lại gặp một ống khác nằm giữa hố. Vẽ lại theo tài liệu gốc, không đúng tỉ lệ */
    function road(v) {
      var box = '<rect x="150" y="62" width="92" height="92" rx="3" fill="' + (v ? 'none' : '#fff') + '" stroke="' + INK + '" stroke-width="2.500" stroke-dasharray="7 5"/>';
      function pipe(x, y, r, c, d) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (d ? 'none' : '#fff') + '" stroke="' + c + '" stroke-width="' + (d ? 2.4 : 6) + '"' + (d ? ' stroke-dasharray="4 4"' : '') + '/>'; }
      if (!v) return re(0, 0, 320, 176, 0, '#FFFEFA') + ln('M0 46h320', INK, 3) + ln('M0 40h70M250 40h70', LINE, 2) + box + tt(196, 104, 13, 'Hố cáp', INK) + tt(196, 121, 13, 'sắp làm', INK) + pipe(132, 122, 17, '#2C7BE5') + tt(62, 120, 13, 'Ống nước', '#1F5FB8') + tt(62, 136, 12, '(theo hồ sơ)', GR) + ln('M96 118h12', '#1F5FB8', 1.6) + tt(160, 26, 13, 'Mặt đường', GR);
      return re(0, 0, 320, 176, 0, '#EAF0FA') + re(0, 46, 320, 130, 0, '#C79A6B') + re(0, 46, 320, 13, 0, '#6B7192') + pa('M112 46h146l-8 116H120z', '#EBD3B4') + box + pipe(136, 122, 17, '#1F5FB8', 1) + tt(136, 127, 14, '✕', '#1F5FB8') + tt(56, 104, 12.5, 'Không có', '#fff') + tt(56, 120, 12.5, 'ống nước', '#fff') + pipe(196, 108, 19, RD) + tt(196, 115, 20, '?', RD) + tt(196, 146, 12.5, 'Ống lạ', RD);
    }
    function real(s, r) {
      var z = s.real, v = E.U().r || 0; if (!z) return '';
      return '<section class="pgb" id="st1"><h2>' + esc(z.h) + '</h2><p>' + esc(z.p) + '</p><div class="stv"><div class="seg2" role="group">' + z.v.map(function (y, i) { return '<button type="button" data-r="' + i + '" aria-pressed="' + (v === i) + '">' + esc(y[0]) + '</button>'; }).join('') + '</div>' + (z.v[v][2] ? E.photo(z.v[v][2]) : svg(176, road(v), z.v[v][1])) + '<p role="status">' + esc(z.v[v][1]) + '</p></div><p class="cap">' + esc(z.made) + '</p>' +
        '</section>' + (r ? '<section class="pgb" id="st1b"><h2>' + esc(z.h2) + '</h2>' + (z.ph ? E.photo(z.ph) : '') + '<ol class="how">' + z.rows.map(function (y) { return '<li>' + A.pic(y[0], 44) + '<div><b>' + esc(y[1]) + '</b><p>' + esc(y[2]) + '</p></div></li>'; }).join('') + '</ol></section>' : '');
    }

    K.site = {
      h: function (s) {
        var x = get(s), u = E.U(), v = u.v == null ? (x.v ? 1 : 0) : u.v, o = x.o;
        return E.head(s) + '<div class="stv pgk"><div class="seg2" role="group">' + s.v.map(function (z, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + (v === i) + '">' + esc(z[0]) + '</button>'; }).join('') + '</div>' + svg(176, site(v), s.v[v][1]) + '<p role="status">' + esc(s.v[v][1]) + '</p></div><p class="cap">' + esc(s.made) + '</p>' +
          (x.v ? real(s, x.r) + '<section class="pgb" id="st2"><h2>' + esc(s.h2) + '</h2><p>' + esc(s.p2) + '</p><ol class="how">' + s.rows.map(function (r) { return '<li>' + A.pic(r[0], 44) + '<div><b>' + esc(r[1]) + '</b><p>' + esc(r[2]) + '</p></div></li>'; }).join('') + '</ol></section>' +
            '<section class="pgb" id="st3"><p class="lt">' + esc(s.q) + '</p><div class="opts opts--1" id="sto">' + s.o.map(function (z, i) { return '<button type="button" class="opt" data-o="' + i + '" aria-pressed="' + (o === i) + '">' + esc(z[0]) + '</button>'; }).join('') + '</div><label class="fl"><textarea rows="2" maxlength="220" data-w placeholder="' + esc(s.ph) + '" aria-label="Lý do của bạn">' + esc(x.w) + '</textarea></label></section>' + (o != null ? E.shinSay(s.o[o][1], 'proud') : '') : '');
      },
      w: function (s) {
        var x = get(s);
        each('[data-v]', 'click', function (b) { E.U().v = num(b, 'data-v'); if (E.U().v) x.v = 1; redo(); });
        each('[data-r]', 'click', function (b) { E.U().r = num(b, 'data-r'); if (E.U().r) x.r = 1; redo(); });
        each('[data-o]', 'click', function (b) { x.o = num(b, 'data-o'); redo(); });
        on(q('[data-w]'), 'input', function () { x.w = this.value; E.save(); });
      },
      hold: function (s) { var x = get(s); return [['.stv .seg2', x.v, 'Bạn bấm “Ra hiện trường” để xem nhé.'], ['#st1 .seg2', !s.real || x.r || x.o != null, 'Bạn bấm “' + (s.real ? s.real.v[1][0] : '') + '” để xem nhé.'], ['#sto', x.o != null, 'Bạn chọn một ý kiến nhé.']]; },
      ok: function (s) { var x = get(s); return !!x.v && x.o != null; },
      rev: function (s) { return this.ok(s); },
      val: function (s, x) { return x.o == null ? '' : s.o[x.o][0] + ((x.w || '').trim() ? '\nVì: ' + x.w.trim() : ''); }
    };
    return K;
  };
})(window);
