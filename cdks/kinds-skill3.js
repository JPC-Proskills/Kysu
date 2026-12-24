/* =========================================================
   CDKS · CÁCH CHƠI CỦA GÓC KỸ NĂNG GA 14, 17, 18, 19 VÀ PHẦN TRƯỚC KHI ĐẾN LỚP CỦA HỌC PHẦN 3 (kinds-skill3.js) — ES5, nạp trước engine.js, từ bản 0.20.0.
   quad = hỏi đúng người để điền bản vẽ lắp (ga 14) · four = chọn điều cần nói cho bốn người nghe (ga 17)
   kzn = tìm chỗ mất công trong hình xưởng, rồi viết phiếu đề xuất (ga 18) · qcd = chỉnh chất lượng, chi phí, ngày giao (ga 19)
   W.CDKS_LOP3 = bốn trang Trước khi đến lớp: tuan (ga 15), dau (ga 17), hai (ga 18), mot (ga 19). Chữ nằm ở content-skill3.js.
   ========================================================= */
(function (W) {
  'use strict';
  function has(v) { return !!String(v == null ? '' : v).trim(); }
  function vn(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }

  W.CDKS_MORE8 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, on = E.on, each = E.each, btn = E.btn, shinSay = E.shinSay;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo(sel) { E.save(); E.draw(1); if (sel) E.show(sel); }
    /* câu hỏi thử được nhiều lần: l = [[câu, đúng?, chuyện xảy ra]], at = tên để lưu ở x, câu đã chọn sai để ở U */
    function ask(at, h, l, x, two) {
      var u = E.U(), no = u['n' + at] || {}, dn = x[at] != null, la = u['l' + at];
      return '<p class="lt">' + esc(h) + '</p><div class="opts' + (two ? ' ask2' : ' opts--1') + '">' + l.map(function (o, i) { var y = dn && x[at] === i, n = !y && no[i]; return '<button type="button" class="opt' + (y ? ' yes' : n ? ' non' : dn ? ' oth' : '') + '" data-ask="' + at + '" data-n="' + i + '"' + (dn || n ? ' disabled' : '') + '>' + esc(o[0]) + '</button>' + (y || (n && !dn && la === i) ? '<p class="' + (y ? 'urg__r' : 'fxr') + '" id="r' + at + '">' + esc(o[2]) + '</p>' : ''); }).join('') + '</div>';
    }
    function askW(x, get1) {
      each('[data-ask]', 'click', function (b) { var at = b.getAttribute('data-ask'), i = +b.getAttribute('data-n'), u = E.U(); if (get1(at)[i][1]) x[at] = i; else { (u['n' + at] = u['n' + at] || {})[i] = 1; u['l' + at] = i; } redo('#r' + at); });
    }
    function face(n, c) { return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="' + c + '" opacity=".16"/><path d="M8 46c1-10 7-14 16-14s15 4 16 14a24 24 0 0 1-32 0z" fill="' + c + '"/><circle cx="24" cy="21" r="10.5" fill="#F6D3B3"/>' + ['<path d="M13 20c0-9 5-12 11-12s11 3 11 12c-3-1-5-4-6-6-4 3-11 5-16 6z" fill="#2B2F45"/>', '<path d="M12 31c-2-14 2-23 12-23s14 9 12 23c-3-1-3-6-3-10-4-1-7-3-9-6-2 3-5 5-9 6 0 4 0 9-3 10z" fill="#3A2B2B"/>', '<path d="M12 19c0-8 5-12 12-12s12 4 12 12z" fill="#F2B632"/><path d="M10 18h28v3H10z" fill="#D99A0B"/>'][n] + '<circle cx="20" cy="23" r="1.4" fill="#18203F"/><circle cx="28" cy="23" r="1.4" fill="#18203F"/><path d="M21 27q3 2.4 6 0" fill="none" stroke="#18203F" stroke-width="1.5" stroke-linecap="round"/></svg>'; }

    /* ---------- ga 14. Lưu x.v = { chỗ trống đã điền: 1 }, x.a = số lần hỏi, x.b, x.c, x.d = ba câu trả lời ---------- */
    K.quad = {
      /* hình bản vẽ: bên trái nhìn từ trên xuống, bên phải nhìn ngang, máy ảnh gắn trên tấm đứng */
      pic: function (s, x, now) {
        var v = x.v || {}, c = '#2149A6', ho = x.c != null; function T(xx, yy, t, a, z, k) { return '<text x="' + xx + '" y="' + yy + '" text-anchor="' + (a || 'middle') + '" font-size="' + (z || 12) + '" font-weight="600" fill="' + (k || '#18203F') + '">' + t + '</text>'; }
        function M(i, xx, yy, a) { var on = now === i, w = 46; if (v[i]) { w = esc(s.b[i].v); return '<g><rect x="' + (xx - 27) + '" y="' + (yy - 11) + '" width="54" height="22" rx="7" fill="#E3F5EA" stroke="#1E9E5A"/>' + T(xx, yy + 4.5, w, 'middle', 12, '#0F6237') + '</g>'; } return '<g data-b="' + i + '" class="qdm' + (on ? ' on' : '') + '"><circle cx="' + xx + '" cy="' + yy + '" r="22" fill="transparent"/><circle cx="' + xx + '" cy="' + yy + '" r="13" fill="' + (on ? '#A9543A' : '#FFC93C') + '" stroke="#fff" stroke-width="2"/>' + T(xx, yy + 5, i + 1, 'middle', 14, on ? '#fff' : '#3A2B00') + '</g>'; }
        return '<svg class="qd" viewBox="0 0 344 214" role="img" aria-label="Bản vẽ giá đỡ máy ảnh, nhìn từ trên và nhìn ngang"><rect x="1" y="1" width="342" height="212" rx="12" fill="#FBFCFF" stroke="#CBD3E8" stroke-width="2"/><g fill="none" stroke="#E3E7F5"><path d="M0 40h344M0 80h344M0 120h344M0 160h344M40 0v214M80 0v214M120 0v214M160 0v214M200 0v214M240 0v214M280 0v214M320 0v214"/></g>' +
          T(72, 22, 'Nhìn từ trên', 'middle', 11.5, '#4A5275') + T(246, 22, 'Nhìn ngang', 'middle', 11.5, '#4A5275') +
          '<rect x="14" y="66" width="116" height="66" rx="5" fill="#DCE6FB" stroke="' + c + '" stroke-width="2.4"/><path d="M24 66v66" stroke="' + c + '" stroke-width="1.6"/><g fill="#fff" stroke="' + c + '" stroke-width="2"><circle cx="50" cy="99" r="8"/><circle cx="106" cy="99" r="8"/></g>' +
          '<g stroke="' + (ho ? '#C2402C' : '#4A5275') + '" stroke-width="1.3" fill="none"><path d="M50 90V47M106 90V47M52 52h52M57 49l-6 3 6 3M99 49l6 3-6 3"/></g>' + (ho ? '<rect x="62" y="37" width="32" height="17" rx="5" fill="#FDEBE6"/>' : '<rect x="66" y="40" width="24" height="12" fill="#FBFCFF"/>') + T(78, 50, ho ? s.p1 : s.p0, 'middle', 13, ho ? '#94291A' : '#18203F') +
          '<path d="M106 107l-14 44" stroke="#4A5275" stroke-width="1.2"/>' + M(1, 88, 158) + '<path d="M36 124l-4 48" stroke="#4A5275" stroke-width="1.2"/>' + M(3, 38, 188) +
          /* nhìn ngang */
          '<path d="M172 142h150v26H172z" fill="#D9DEEA" stroke="#4A5275" stroke-width="2"/><g stroke="#A9B2C8" stroke-width="1.4"><path d="M178 168l16-26M196 168l16-26M214 168l16-26M232 168l10-16M276 168l16-26M294 168l16-26"/></g>' +
          '<path d="M190 34h13v94h97v13H190z" fill="#7FA2EC" stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<rect x="203" y="42" width="12" height="16" fill="#8F99B3"/><rect x="215" y="36" width="44" height="29" rx="5" fill="#2B3040"/><rect x="259" y="42" width="13" height="17" rx="3" fill="#4A5275"/><path d="M272 44l6-3v19l-6-3z" fill="#9FC3F5"/><circle cx="224" cy="43" r="2.6" fill="#FF7A66"/>' +
          '<g><rect x="244" y="112" width="26" height="13" rx="2" fill="#C9CFDC" stroke="#4A5275" stroke-width="1.8"/><rect x="240" y="124.500" width="34" height="4" fill="#8F99B3"/><rect x="251" y="128" width="12" height="' + (x.b == null ? 62 : 66) + '" fill="#C9CFDC" stroke="#4A5275" stroke-width="1.6"/><path d="M251 184h12M251 188h12" stroke="#4A5275"/><rect x="243" y="169" width="28" height="13" rx="2" fill="#AEB7CC" stroke="#4A5275" stroke-width="1.8"/></g>' +
          '<path d="M300 134.500h10" stroke="#4A5275" stroke-width="1.2"/>' + M(0, 312, 116) + '<path d="M296 168v16" stroke="#4A5275" stroke-width="1.2"/>' + M(2, 304, 192) + (x.b == null ? '' : T(216, 194, 'M8 × 30', 'middle', 12, '#0F6237')) + '</svg>';
      },
      h: function (s) {
        var x = get(s), v = x.v || {}, u = E.U(), n = Object.keys(v).length, i = u.b == null || v[u.b] && !u.k ? null : u.b, z = i == null ? null : s.b[i], h, me = this;
        h = E.top(s) + '<section class="pgb" id="qd1"><p class="cap">' + esc(s.tp) + '</p>' + this.pic(s, x, n < 4 ? i : null) + '<div class="qdq">' + s.b.map(function (b, k) { return '<button type="button" data-b="' + k + '" class="' + (v[k] ? 'ok' : '') + '" aria-pressed="' + (i === k) + '"><i>' + (v[k] ? A.ic('check', 13) : k + 1) + '</i>' + esc(b.n.replace(/\?$/, '')) + (v[k] ? ': ' + esc(b.v) : '?') + '</button>'; }).join('') + '</div>' +
          (n < 4 ? '<div class="qdw' + (z && u.w != null ? ' sm' : '') + '" role="group" aria-label="Người để hỏi">' + s.who.map(function (w, k) { return '<button type="button" data-w="' + k + '"' + (i == null || v[i] ? ' disabled' : '') + '>' + face(k, w[2]) + '<b>' + esc(w[0]) + '</b><small>' + esc(w[1]) + '</small></button>'; }).join('') + '</div>' : '') +
          (z && u.w != null ? '<div class="qda" id="qda" role="status">' + face(u.w, s.who[u.w][2]) + '<p' + (z.r === u.w ? ' class="y"' : '') + '><b>' + esc(s.who[u.w][0]) + '</b>' + esc(z.a[u.w]) + '</p></div>' : '') + '</section>';
        if (n < 4) return h;
        h += '<section class="pgb" id="qd2"><h2>' + esc(s.bt) + '</h2><p class="cap">' + esc(s.bp) + '</p><table class="qds"><tbody>' + s.sum.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + vn(r[1]) + ' mm</td></tr>'; }).join('') + '<tr><th>' + esc(s.tot) + '</th><th>' + vn(s.sum.reduce(function (a, r) { return a + r[1]; }, 0)) + ' mm</th></tr></tbody></table>' + ask('b', s.bq, s.bo, x, 1) + '</section>';
        if (x.b == null) return h;
        h += '<div class="pgt">' + shinSay(s.bw, 'proud') + '</div><section class="pgb" id="qd3">' + ask('c', s.cq, s.co, x) + '</section>'; if (x.c == null) return h;
        h += '<section class="pgb" id="qd4">' + this.pic(s, x, null) + '<p class="cap">Khoảng cách hai lỗ đã được sửa từ ' + s.p0 + ' thành ' + s.p1 + ' mm.</p>' + ask('d', s.dq, s.dl, x) + '</section>'; if (x.d == null) return h;
        return h + '<div class="pgb" id="qd5">' + shinSay(s.why, 'proud') + '</div>' + E.voiceH(s.v) + '<h2 class="pgb">' + esc(s.jt) + '</h2>' + s.j.map(E.jpH).join('') + E.word(s.word) + '<div class="pgb">' + shinSay(s.after, 'proud') + '</div>' + btn('re', 'Làm lại từ đầu', 'btn--link');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-b]', 'click', function (b) { var i = +b.getAttribute('data-b'); if ((x.v || {})[i]) return; u.b = i; u.w = null; u.k = 0; redo('.qdw'); });
        each('[data-w]', 'click', function (b) { u.w = +b.getAttribute('data-w'); x.a = (x.a || 0) + 1; if (s.b[u.b].r === u.w) { (x.v = x.v || {})[u.b] = 1; u.k = 1; } redo('#qda'); });
        askW(x, function (a) { return { b: s.bo, c: s.co, d: s.dl }[a]; });
        on(q('#re'), 'click', function () { x.v = {}; delete x.b; delete x.c; delete x.d; ['nb', 'nc', 'nd', 'b', 'w'].forEach(function (k) { delete u[k]; }); redo(); E.open('#qd1'); });
      },
      ok: function (s) { var x = get(s); return Object.keys(x.v || {}).length === 4 && x.d != null; },
      val: function (s, x) { return x.d == null ? '' : 'Câu mình sẽ hỏi trước khi chốt: “Còn điều gì mà mình chưa biết không?”'; }
    };

    /* ---------- ga 17. Lưu x.f = người báo đầu tiên, x.n = số tin đã gửi đúng; tin đang chọn để ở U ---------- */
    K.four = {
      h: function (s) {
        var x = get(s), u = E.U(), n = x.n || 0, h, i;
        h = E.top(s) + '<section class="pgb" id="fo1">' + ask('f', s.fq, s.fo, x) + '</section>'; if (x.f == null) return h;
        for (i = 0; i <= n && i < s.to.length; i++) h += (function (z, k) {
          var dn = k < n, p = dn ? z.y : u.p || [], r = !dn && u.r;
          return '<section class="pgb" id="fr' + k + '"><div class="fow">' + A.pic(z.pic, 46) + '<p><small>Tin ' + (k + 1) + '/4 · ' + esc(z.w) + '</small><b>' + esc(z.n) + '</b>' + esc(z.s) + '</p></div>' + (k || dn ? '' : '<p class="cap">' + esc(s.sp) + '</p>') +
            '<div class="foc">' + z.o.filter(function (c) { return !dn || p.indexOf(c) >= 0; }).map(function (c) { return '<button type="button" data-c="' + c + '" aria-pressed="' + (p.indexOf(c) >= 0) + '"' + (dn ? ' disabled' : '') + '><i>' + A.ic('check', 14) + '</i>' + esc(s.c[c]) + '</button>'; }).join('') + '</div>' +
            (dn ? '' : '<button type="button" class="btn btn--soft" id="fgo"' + (p.length === 3 ? '' : ' disabled') + '>' + (p.length === 3 ? 'Gửi tin này' : 'Đã chọn ' + p.length + '/3') + '</button>') +
            (r ? '<div class="for" id="frr" role="status">' + z.y.filter(function (c) { return r.indexOf(c) < 0; }).slice(0, 1).map(function (c) { return '<p><small>Còn thiếu, nên ' + esc(k === 1 ? 'bạn ấy' : 'người nghe') + ' hỏi lại</small>' + esc(z.m[c]) + '</p>'; }).join('') + r.filter(function (c) { return z.y.indexOf(c) < 0; }).slice(0, 1).map(function (c) { return '<p><small>Câu “' + esc(s.c[c]) + '” thì chưa cần</small>' + esc(z.z[c]) + '</p>'; }).join('') + '</div>' : '') +
            (dn ? '<div class="for y" id="fok' + k + '"><p><small>' + esc(z.n) + ' trả lời</small>' + esc(z.ok) + '</p></div>' + '<p class="lt">Mở đầu bằng tiếng Nhật</p>' + E.jpH(z.j) : '') + '</section>';
        })(s.to[i], i);
        return n < s.to.length ? h : h + '<div class="pgb" id="foe">' + shinSay(s.why, 'proud') + '</div>' + E.voiceH(s.v) + '<div class="pgb">' + shinSay(s.after, 'proud') + '</div>' + E.word(s.word) + btn('re', 'Gửi lại bốn tin', 'btn--link');
      },
      w: function (s) {
        var x = get(s), u = E.U(); askW(x, function () { return s.fo; });
        each('[data-c]', 'click', function (b) { var c = b.getAttribute('data-c'), p = u.p || (u.p = []), i = p.indexOf(c); if (i >= 0) p.splice(i, 1); else if (p.length < 3) p.push(c); else { E.say('Bạn bỏ bớt một điều rồi chọn điều khác nhé.'); return; } u.r = null; redo(); });
        on(q('#fgo'), 'click', function () { var k = x.n || 0, z = s.to[k], p = u.p || []; if (z.y.every(function (c) { return p.indexOf(c) >= 0; })) { x.n = k + 1; u.p = []; u.r = null; redo('#fok' + k); } else { x.e = (x.e || 0) + 1; u.r = p.slice(); redo('#frr'); } });
        on(q('#re'), 'click', function () { x.n = 0; u.p = []; u.r = null; redo(); E.open('#fr0'); });
      },
      ok: function (s) { var x = get(s); return x.f != null && x.n === s.to.length; }
    };

    /* ---------- ga 18. Lưu x.s = { chỗ đã tìm: 1 }, x.p = đề xuất đã duyệt, x.t = { v, w, a, b } phiếu của mình ---------- */
    function man(x, y, c, p, fl) { /* p: 0 đứng, 1 đi, 2 cúi. Chân ở (x, y), cao khoảng 62 */
      var h = '<circle cx="0" cy="-52" r="7.500" fill="#F6D3B3"/><path d="M-8.500-53a8.500 8.500 0 0 1 17 0z" fill="#F2B632"/><path d="M-8.500-54h20v2.600h-20z" fill="#D99A0B"/>', b;
      if (p === 2) b = '<path d="M-5-25L-8 0M3-25L4 0" stroke="#3A4468" stroke-width="7" stroke-linecap="round"/><path d="M-1-29L19-41" stroke="' + c + '" stroke-width="15" stroke-linecap="round"/><path d="M20-40L25-20L33-22" stroke="' + c + '" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g transform="translate(33 -45) rotate(38) translate(0 52)">' + h + '</g>';
      else b = (p ? '<path d="M-1-24L-10-2M1-24L10-3" stroke="#3A4468" stroke-width="7" stroke-linecap="round"/><path d="M4-38L13-28" stroke="' + c + '" stroke-width="5.500" stroke-linecap="round"/><path d="M-4-38L-12-27" stroke="' + c + '" stroke-width="5.500" stroke-linecap="round"/>' : '<path d="M-4-24V-2M4-24V-2" stroke="#3A4468" stroke-width="7" stroke-linecap="round"/><path d="M-6-38L-9-22L2-26M6-38L9-24" stroke="' + c + '" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/>') + '<rect x="-8" y="-45" width="16" height="24" rx="6" fill="' + c + '"/>' + h;
      return '<g transform="translate(' + x + ' ' + y + ')' + (fl ? ' scale(-1 1)' : '') + '">' + b + '</g>';
    }
    function spanner(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M-2.500-8h5v18h-5z" fill="#6B7592"/><path d="M-6-14l3 5h6l3-5q3 7-3 10h-6q-6-3-3-10z" fill="#6B7592"/></g>'; }
    function box(x, y, w, h) { return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#D9A766" stroke="#8A5B24" stroke-width="1.500"/><path d="M' + (x + w / 2 - 3) + ' ' + y + 'h6v' + h * .45 + 'h-6z" fill="#F0D3A4"/></g>'; }
    function stepsP(x0, x1, y) { var o = '', i = 0, x; for (x = x0; x <= x1; x += 13, i++) o += '<ellipse cx="' + x + '" cy="' + (y + (i % 2 ? 4 : -3)) + '" rx="4.500" ry="2.200" fill="#A9543A" opacity=".55"/>'; return o; }
    K.kzn = {
      /* vùng bấm: [khóa, x, y, rộng, cao] trong khung 360 × 330 */
      Z: [['doi', 4, 40, 128, 122], ['di', 134, 40, 222, 122], ['du', 4, 176, 92, 148], ['tim', 100, 176, 122, 148], ['cui', 226, 176, 130, 148]],
      pic: function (s, f) {
        var me = this, i, o = '';
        for (i = 0; i < 9; i++) o += '<circle cx="' + (140 + i * 8.2) + '" cy="' + (232 + (i * 7) % 5) + '" r="' + (3 + i % 3 * 1.3) + '" fill="' + ['#8F99B3', '#C9CFDC', '#B98B4A'][i % 3] + '" stroke="#4A5275"/>';
        return '<div class="kz"><svg viewBox="0 0 360 330" role="img" aria-label="Một xưởng nhỏ có máy, tủ dụng cụ, bàn làm việc và các thùng hàng"><rect width="360" height="330" rx="14" fill="#F3F6FC"/><path d="M0 150h360v166a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill="#E1E6F1"/><path d="M0 172h360" stroke="#F2C94C" stroke-width="5" stroke-dasharray="22 8"/>' +
          /* tường: bảng an toàn, đồng hồ */
          '<rect x="142" y="12" width="76" height="24" rx="4" fill="#1E9E5A"/><text x="180" y="28.500" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">AN TOÀN</text><circle cx="248" cy="24" r="12" fill="#fff" stroke="#4A5275" stroke-width="2"/><path d="M248 17v7l5 3" stroke="#18203F" stroke-width="1.800" fill="none" stroke-linecap="round"/>' +
          /* máy đang chạy và người đợi */
          '<rect x="12" y="62" width="70" height="92" rx="6" fill="#5C82D6" stroke="#2149A6" stroke-width="2"/><rect x="20" y="72" width="40" height="42" rx="4" fill="#DDF0FA" stroke="#2149A6"/><path d="M36 72h8v14h-8zM38 86h4v10h-4z" fill="#6B7592"/><rect x="28" y="100" width="24" height="7" fill="#C9CFDC"/><rect x="66" y="74" width="10" height="20" rx="2" fill="#18203F"/><circle cx="71" cy="102" r="3" fill="#7BE0A3"/><path d="M71 62V50" stroke="#4A5275" stroke-width="2.500"/><circle cx="71" cy="48" r="5" fill="#7BE0A3" stroke="#1E9E5A"/><rect x="20" y="124" width="52" height="6" rx="3" fill="#2149A6" opacity=".5"/>' + man(104, 156, '#7FA2EC', 0, 1) +
          '<g><rect x="84" y="64" width="44" height="22" rx="8" fill="#fff" stroke="#CBD3E8" stroke-width="1.500"/><path d="M100 85l3 7 5-7z" fill="#fff"/><text x="106" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#18203F">3 phút</text></g>' +
          /* tủ dụng cụ ở xa */
          stepsP(144, 292, 160) + man(206, 156, '#E08A3C', 1) + '<rect x="302" y="54" width="48" height="100" rx="4" fill="#8F99B3" stroke="#4A5275" stroke-width="2"/><rect x="307" y="60" width="38" height="52" fill="#F4F6FE"/>' + spanner(317, 84, 0) + spanner(334, 84, 0) + '<path d="M307 118h38M307 134h38" stroke="#4A5275" stroke-width="1.500"/><circle cx="326" cy="126" r="2" fill="#18203F"/><circle cx="326" cy="142" r="2" fill="#18203F"/><text x="240" y="98" text-anchor="middle" font-size="11.500" font-weight="700" fill="#85402B">20 bước</text><path d="M222 106h46M262 102l7 4-7 4" stroke="#A9543A" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          /* hàng làm dư */
          box(10, 282, 38, 34) + box(50, 282, 38, 34) + box(12, 247, 36, 33) + box(51, 247, 36, 33) + box(28, 212, 38, 33) + '<g transform="rotate(-6 50 198)"><rect x="17" y="188" width="66" height="19" rx="4" fill="#fff" stroke="#C2402C" stroke-width="1.500"/><text x="50" y="201.500" text-anchor="middle" font-size="11" font-weight="700" fill="#94291A">Chưa ai cần</text></g>' +
          /* bàn và thùng ốc lộn xộn */
          '<path d="M106 262h110v8H106z" fill="#B98B4A"/><path d="M114 270v46M208 270v46" stroke="#8A5B24" stroke-width="6"/><path d="M132 226h84l-8 36h-68z" fill="#E9EDF6" stroke="#4A5275" stroke-width="2"/>' + o + '<path d="M134 236h80" stroke="#4A5275" stroke-width="1.200" opacity=".5"/><g><circle cx="174" cy="204" r="13" fill="#fff" stroke="#CBD3E8" stroke-width="1.500"/><text x="174" y="210" text-anchor="middle" font-size="16" font-weight="800" fill="#A9543A">?</text></g>' + '<text x="174" y="255" text-anchor="middle" font-size="11" font-weight="700" fill="#18203F">M4 M6 M8</text>' +
          /* thùng dưới sàn, người đang cúi */
          man(258, 312, '#4FA37A', 2) + '<path d="M286 286h58v30h-58z" fill="#D9A766" stroke="#8A5B24" stroke-width="2"/><path d="M286 286l-5-8M344 286l5-8" stroke="#8A5B24" stroke-width="3" stroke-linecap="round"/><g fill="#8F99B3" stroke="#4A5275"><rect x="298" y="278" width="14" height="9"/><rect x="316" y="277" width="14" height="10"/></g>' +
          '<path d="M318 214q12 14 4 32M317 240l5 7 5-7" stroke="#A9543A" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          this.Z.map(function (z) { return f[z[0]] ? '<rect x="' + (z[1] + 2) + '" y="' + (z[2] + 2) + '" width="' + (z[3] - 4) + '" height="' + (z[4] - 4) + '" rx="12" fill="rgba(30,158,90,.08)" stroke="#1E9E5A" stroke-width="2.500"/><circle cx="' + (z[1] + z[3] - 15) + '" cy="' + (z[2] + z[4] - 15) + '" r="10" fill="#1E9E5A"/><path d="M' + (z[1] + z[3] - 20) + ' ' + (z[2] + z[4] - 15) + 'l4 4 7-8" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : ''; }).join('') + '</svg>' +
          me.Z.map(function (z) { return '<button type="button" data-z="' + z[0] + '" aria-label="' + esc(f[z[0]] ? me.one(s, z[0]).n : 'Một góc trong xưởng') + '" style="left:' + z[1] / 3.6 + '%;top:' + z[2] / 3.3 + '%;width:' + z[3] / 3.6 + '%;height:' + z[4] / 3.3 + '%"></button>'; }).join('') + '<button type="button" data-z="" aria-label="Bảng an toàn và đồng hồ" style="left:36%;top:0;width:40%;height:12%"></button></div>';
      },
      one: function (s, k) { return s.s.filter(function (z) { return z.k === k; })[0]; },
      hrs: function (t) { return Math.round(((+t.a || 0) - (+t.b || 0)) * 365 / 60); },
      sav: function (s, t) { if (t.a == null || t.b == null) return esc(s.sv0); return +t.b >= +t.a ? esc(s.svn) : esc(s.sv).replace('{h}', '<b>' + this.hrs(t) + '</b>'); },
      rg: function (s, t, k) { var i = k === 'a' ? 0 : 1; return '<label class="kzr"><span>' + esc(s.mn[i]) + '</span><b id="kn' + k + '">' + (t[k] == null ? '…' : t[k]) + '</b><small>' + esc(s.mn[2]) + '</small><input type="range" min="0" max="30" value="' + (t[k] == null ? 10 : t[k]) + '" data-r="' + k + '" aria-label="' + esc(s.mn[i] + ', ' + s.mn[2]) + '"></label>'; },
      h: function (s) {
        var x = get(s), f = x.s || {}, u = E.U(), n = Object.keys(f).length, z = u.z && this.one(s, u.z), t = x.t || (x.t = {}), h;
        h = E.top(s) + '<section class="pgb" id="kz1"><p class="lt">' + esc(s.tp) + '</p>' + this.pic(s, f) + '<div class="kzt" id="kzt" role="status">' + (z ? '<b>' + esc(z.n) + '</b>' + esc(z.d) : '<b>Đã tìm ' + n + '/5</b>') + '</div></section>';
        if (n < 4) return h;
        h += '<section class="pgb" id="kz2"><p class="lt">' + esc(s.pq) + '</p><div class="opts opts--1">' + s.po.map(function (p, i) { var dn = x.p != null, no = (u.np || {})[i], y = dn && p.ok; return '<button type="button" class="opt opt--k' + (y ? ' yes' : no ? ' non' : dn ? ' oth' : '') + '" data-p="' + i + '"' + (dn || no ? ' disabled' : '') + '>' + esc(p.t) + '<span>' + p.q.map(function (e) { return '<i>' + esc(e) + '</i>'; }).join('') + '</span></button>' + (y || (no && !dn && u.lp === i) ? '<p class="' + (y ? 'urg__r' : 'fxr') + '" id="kzp">' + esc(p.w) + '</p>' : ''); }).join('') + '</div></section>';
        if (x.p == null) return h;
        h += '<div class="pgt">' + shinSay(s.cal, 'proud') + '</div><div class="pgb">' + E.voiceH(s.v2) + '</div>' +
          '<section class="pgb" id="kz3"><h2>' + esc(s.mt) + '</h2><p class="cap">' + esc(s.mp) + '</p><div class="hbc">' + s.sg.map(function (g) { return '<button type="button" class="cp" data-sg="' + esc(g) + '">' + esc(g) + '</button>'; }).join('') + '</div><label class="fl"><span>' + esc(s.f.v[0]) + '</span><input type="text" maxlength="70" data-t="v" value="' + esc(t.v) + '" placeholder="' + esc(s.f.v[1]) + '"></label></section>' +
          '<section class="pgb" id="kz4"><label class="fl"><span>' + esc(s.f.w[0]) + '</span><textarea rows="2" maxlength="160" data-t="w" placeholder="' + esc(s.f.w[1]) + '">' + esc(t.w) + '</textarea></label><div class="kzq">' + this.rg(s, t, 'a') + this.rg(s, t, 'b') + '<p id="kzs">' + this.sav(s, t) + '</p></div></section>';
        return h + (this.full(t) ? '<div class="pgb" id="kze">' + E.voiceH(s.v) + '</div>' + shinSay(s.after, 'proud') + E.word(s.word) : '');
      },
      full: function (t) { return has(t.v) && has(t.w) && t.a != null && t.b != null && +t.b < +t.a; },
      w: function (s) {
        var x = get(s), u = E.U(), me = this, t = x.t || (x.t = {});
        each('[data-z]', 'click', function (b) { var k = b.getAttribute('data-z'); if (!k) { E.say(s.no); return; } u.z = k; (x.s = x.s || {})[k] = 1; redo('#kzt'); });
        each('[data-p]', 'click', function (b) { var i = +b.getAttribute('data-p'); if (s.po[i].ok) x.p = i; else { (u.np = u.np || {})[i] = 1; u.lp = i; } redo('#kzp'); });
        each('[data-sg]', 'click', function (b) { t.v = b.getAttribute('data-sg'); q('[data-t=v]').value = t.v; E.save(); fin(); });
        function fin() { E.nav(); if (me.full(t) !== !!q('#kze')) W.setTimeout(function () { if (q('#kz3')) redo(); }, 0); } /* đợi ô đang gõ rời ra rồi mới vẽ lại */
        each('[data-t]', 'input', function (b) { t[b.getAttribute('data-t')] = b.value; E.save(); E.nav(); }); each('[data-t]', 'change', fin);
        each('[data-r]', 'input', function (b) { var k = b.getAttribute('data-r'); t[k] = +b.value; q('#kn' + k).textContent = b.value; q('#kzs').innerHTML = me.sav(s, t); E.save(); E.nav(); }); each('[data-r]', 'change', function (b) { t[b.getAttribute('data-r')] = +b.value; fin(); });
      },
      ok: function (s) { var x = get(s); return Object.keys(x.s || {}).length >= 4 && x.p != null && this.full(x.t || {}); },
      val: function (s, x) { var t = x.t || {}; return this.full(t) ? t.v.trim() + '\nĐề xuất: ' + t.w.trim() + '\nTừ ' + t.a + ' phút còn ' + t.b + ' phút mỗi ngày, mỗi năm bớt khoảng ' + this.hrs(t) + ' giờ' : ''; }
    };

    /* ---------- ga 19. Lưu x.r = câu trả lời khách, x.l = { ot, ex, in, sp } cách làm đang chọn, x.n = số lần đổi, x.a = đã hỏi khách, x.w = đã tìm ra cách, x.m = điều hay làm khi bị giục ---------- */
    K.qcd = {
      calc: function (l) { /* giả định: 10 ngày, mỗi buổi làm thêm bớt nửa ngày, thuê ngoài bớt 2 ngày, bớt kiểm tra bớt 1 hoặc 2 ngày */
        var full = 10 - l.ot * .5 - l.ex * 2 - l['in'], one = 7.5 - l.ot * .5 - l.ex - l['in'] * .5;
        return { d: l.sp ? one : full, c: l.ot * 40 + l.ex * 180 + l.sp * 15, b: [0, 3, 9][l['in']] };
      },
      see: function (s, l) {
        var r = this.calc(l), S = s.say, k = r.d > 7 ? 'k0' : r.b ? 'k1' : !l.sp ? 'k3' : r.d < 6 ? 'k4' : 'k2', g = r.c > 120 ? 'g0' : 'g1', o = l.ot > 2 ? 'x0' : 'x1';
        return { r: r, y: [k === 'k2' || k === 'k3', g === 'g1', o === 'x1'], t: [S[k], S[g], S[o]] };
      },
      seg: function (s, k, l, lock) { var o = s.l[k]; return '<div class="qcl"><b>' + esc(o[0]) + '</b><div>' + (k === 'ot' ? '<button type="button" data-st="-1" aria-label="Bớt một buổi"' + (l.ot ? '' : ' disabled') + '>−</button><span>' + l.ot + ' ' + esc(o[1]) + '</span><button type="button" data-st="1" aria-label="Thêm một buổi"' + (l.ot < 4 ? '' : ' disabled') + '>+</button>' : o[1].map(function (t, i) { return '<button type="button" data-l="' + k + '" data-v="' + i + '" aria-pressed="' + (l[k] === i) + '"' + (lock ? ' disabled' : '') + '>' + esc(t) + '</button>'; }).join('')) + '</div></div>'; },
      h: function (s) {
        var x = get(s), l = x.l || (x.l = { ot: 0, ex: 0, 'in': 0, sp: 0 }), h, z, me = this;
        h = E.top(s) + '<section class="pgb" id="qc1">' + ask('r', s.rq, s.ro, x) + '</section>'; if (x.r == null) return h;
        z = this.see(s, l);
        h += '<section class="pgb" id="qc2">' + ((x.n || 0) < 3 || x.w ? '<h2>' + esc(s.st) + '</h2>' : '') + ((x.n || 0) < 1 ? '<p class="cap">' + esc(s.sp) + '</p>' : '') + ['ot', 'ex', 'in'].map(function (k) { return me.seg(s, k, l); }).join('') + (x.a ? this.seg(s, 'sp', l) : '') +
          '<div class="qcg">' + [[(l.sp ? '100 cái đầu: ' : '') + vn(z.r.d) + ' ngày', z.r.d <= 7], [z.r.c ? (z.r.c * 1000).toString().replace(/\B(?=(\d{3})+$)/g, '.') + ' yên' : '0 yên', z.r.c <= 120], [z.r.b ? 'Khoảng ' + z.r.b + ' cái' : '0 cái', !z.r.b]].map(function (r, i) { return '<p class="' + (r[1] ? 'y' : 'n') + '"><small>' + esc(s.g[i]) + '</small><b>' + esc(r[0]) + '</b></p>'; }).join('') + '</div>' +
          '<ul class="qcf" id="qcf" aria-live="polite">' + s.f.map(function (f, i) { return '<li class="' + (z.y[i] ? 'y' : '') + '"><i>' + A.ic(z.y[i] ? 'check' : 'close', 14) + '</i><p><b>' + esc(f[0]) + '</b>' + esc(z.t[i]) + '</p></li>'; }).join('') + '</ul>' +
          (!x.a && (x.n || 0) >= 3 ? '<div class="qca" id="qca"><p>' + esc(s.askt) + '</p><button type="button" class="btn btn--soft" id="qas">' + esc(s.ask) + '</button></div>' : '') + (x.a && !x.w ? '<p class="qbox" id="qad">' + esc(s.asked) + '</p>' : '') + '</section>';
        if (!x.w) return h;
        return h + '<div class="pgb" id="qcw">' + shinSay(s.win, 'proud') + '</div>' + E.voiceH(s.v) +
          '<section class="pgb" id="qcm"><p class="lt">' + esc(s.mq) + '</p><div class="opts opts--1">' + s.mo.map(function (o, i) { return '<button type="button" class="opt" data-m="' + i + '" aria-pressed="' + (x.m === i) + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>' + (x.m == null ? '' : '<div id="qmr">' + shinSay(s.mo[x.m][1], 'hi') + '</div>') + '</section>' +
          (x.m == null ? '' : '<h2 class="pgb">Hai câu để dùng khi bị giục</h2>' + s.j.map(E.jpH).join('') + E.word(s.word) + '<div class="pgb">' + shinSay(s.after, 'proud') + '</div>') ;
      },
      w: function (s) {
        var x = get(s), l = x.l, me = this; askW(x, function () { return s.ro; });
        function go() { var z = me.see(s, l), w = x.w; x.n = (x.n || 0) + 1; if (z.y[0] && z.y[1] && z.y[2]) x.w = 1; redo(x.w && !w ? '#qcw' : x.n === 3 && !x.a ? '#qca' : ''); }
        each('[data-st]', 'click', function (b) { l.ot = Math.max(0, Math.min(4, l.ot + +b.getAttribute('data-st'))); go(); });
        each('[data-l]', 'click', function (b) { var k = b.getAttribute('data-l'), v = +b.getAttribute('data-v'); if (l[k] === v) return; l[k] = v; go(); });
        on(q('#qas'), 'click', function () { x.a = 1; redo('#qad'); });
        each('[data-m]', 'click', function (b) { x.m = +b.getAttribute('data-m'); redo('#qmr'); });
      },
      ok: function (s) { var x = get(s); return !!x.w && x.m != null; },
      val: function (s, x) { return x.m == null ? '' : s.mo[x.m][0] + '.\n' + s.mo[x.m][1]; }
    };
    return K;
  };

  /* ================= bốn trang Trước khi đến lớp của Học phần 3; H = { ta, has, miss } lấy từ CDKS_LOP ================= */
  W.CDKS_LOP3 = function (E, L, H) {
    var esc = E.esc, ta = H.ta, miss = H.miss; function d() { return E.S().d; }
    /* chữ học viên đã viết ở một màn nhiều ô (kiểu two): trả về [ô a, ô b] */
    function two(k) { var x = d()[k] || {}; return [x.a, x.b]; }
    /* ga 15: lịch một tuần */
    L.tuan = {
      pre: function () { return (E.val(14, 'week14') ? '' : miss('Bạn xếp lịch một tuần ở ga 14 trước nhé', '#/14/2')) + (H.has(two('low14')[0]) ? '' : miss('Bạn viết hai điều vẫn giữ ở ga 14 trước nhé', '#/14/3')); },
      form: function (c, x) { return this.pre() + ta('q', c.q, x.q, c.ph) + ta('g', c.q2, x.g, c.ph2); },
      blocks: function (c, x) { var t = two('low14'); return [{ l: 'Một tuần của mình', t: E.val(14, 'week14') }, { l: 'Tuần bận nhất, mình vẫn giữ', t: [t[0], t[1]].filter(H.has).join('\n') }, { l: 'Chỗ mình khó tự làm một mình', t: x.q, big: 1 }, { l: 'Mình giúp được các bạn', t: x.g }]; },
      ok: function (x) { return !this.pre() && H.has(x.q) && H.has(x.g); }, need: 'Bạn trả lời hai câu hỏi nhé.'
    };
    /* ga 17: dấu hiệu cần đổi kế hoạch và một sự cố */
    L.dau = {
      pre: function () { return H.has(two('sig16')[0]) ? '' : miss('Bạn viết dấu hiệu đổi kế hoạch ở ga 16 trước nhé', '#/16/3'); },
      form: function (c, x) { return this.pre() + ta('s', c.q, x.s, c.ph) + '<p class="lt">' + esc(c.oq) + '</p><div class="hbc">' + c.o.map(function (t) { return '<button type="button" class="cp" data-s="w" data-v="' + esc(t) + '" aria-pressed="' + (x.w === t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' + ta('m', c.q2, x.m, c.ph2); },
      blocks: function (c, x) { var t = two('sig16'); return [{ l: 'Khi nào thì mình đổi kế hoạch', t: t[0], big: 1 }, { l: 'Người mình sẽ nói chuyện trước', t: t[1] }, { l: 'Sự cố để tập báo cáo', t: x.s }, { l: 'Mình báo cho', t: x.w }, { l: 'Câu đầu tiên', t: x.m }]; },
      ok: function (x) { return !this.pre() && H.has(x.s) && H.has(x.w) && H.has(x.m); }, need: 'Bạn viết sự cố, chọn người để báo và viết câu đầu tiên nhé.'
    };
    /* ga 18: thay đổi trong kế hoạch và phiếu cải tiến */
    L.hai = {
      pre: function () { return (E.val(18, 'wip18') ? '' : miss('Bạn so hai bản kế hoạch trước nhé', '#/18/3')) + (E.val(18, 'sk18') ? '' : miss('Bạn viết phiếu đề xuất trước nhé', '#/18/5')); },
      form: function (c, x) { return this.pre() + ta('q', c.q, x.q, c.ph); },
      blocks: function (c, x) { return [{ l: 'Thay đổi quan trọng nhất trong kế hoạch', t: E.val(18, 'wip18') }, { l: 'Phiếu đề xuất của mình', t: E.val(18, 'sk18') }, { l: 'Ở lớp, mình muốn cải tiến', t: x.q, big: 1 }]; },
      ok: function (x) { return !this.pre() && H.has(x.q); }, need: 'Bạn viết một điều muốn cải tiến ở lớp nhé.'
    };
    /* ga 19: kế hoạch 1 trang */
    L.mot = {
      pre: function () { return E.val(19, 'pg19') ? '' : miss('Bạn làm Trang kế hoạch trước nhé', '#/19/2'); },
      form: function (c, x) { return this.pre() + ta('q', c.q, x.q, c.ph); },
      blocks: function (c, x) { var p = E.K.page.sum(); return [{ l: 'Hướng chính', t: p.dir, big: 1 }, { l: 'Vì sao mình chọn', t: p.why }, { l: 'Các mốc', t: (p.ms || []).join('\n') }, { l: 'Mục tiêu đầu tiên', t: E.val(9, 'goal').split('\n').slice(0, 2).join('\n') }, { l: 'Việc đang làm mỗi tuần', t: p.now }, { l: 'Mình cần được giúp', t: p.help }, { l: 'Câu hỏi mình thấy khó nhất', t: E.val(19, 'qa19') }, { l: 'Điều mình muốn mọi người nhớ', t: x.q, big: 1 }]; },
      ok: function (x) { return !this.pre() && H.has(x.q); }, need: 'Bạn viết điều muốn người nghe nhớ nhất nhé.'
    };
  };
})(window);
