/* =========================================================
   CDKS · CÁCH CHƠI CỦA GÓC KỸ NĂNG, MÀN THÓI QUEN, PHẦN TRƯỚC KHI ĐẾN LỚP (kinds-skill.js) — ES5, nạp trước engine.js, từ bản 0.17.0.
   strict = đoán chuyện rồi phân loại (ga 1) · plan3 = xếp 3 việc, có việc gấp chen vào (ga 2) · room = sửa đồ vật trong phòng chờ (ga 3)
   worry = lật thẻ, đổi nỗi lo thành câu hỏi (ga 4) · point = xem ảnh thật, kiểm tra từng điểm trước khi gửi bản vẽ (ga 5) · habit = thói quen, nối Shin-routine khi ở trên Oden Hub.
   W.CDKS_LOP = phần Trước khi đến lớp trong Đúc kết và ảnh để mang lên lớp. Chữ nằm ở content-skill.js.
   ========================================================= */
(function (W, D) {
  'use strict';
  function no2(n) { return (n < 10 ? '0' : '') + n; }
  function hm(m) { return Math.floor(m / 60) + ':' + no2(m % 60); }

  W.CDKS_MORE6 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo(sel) { E.save(); E.draw(1); if (sel) E.show(sel); }
    function to(sel) { var e = q(sel); if (e) E.into(e, { block: 'start', behavior: E.RM ? 'auto' : 'smooth' }); }
    function src(l) { l = !l ? [] : typeof l[0] === 'string' ? [l] : l; return l.length ? '<p class="cap">Nguồn: ' + l.map(function (x) { return '<a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }).join('; ') + '.</p>' : ''; }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

    /* ---------- ga 1: đoán 2 câu trong chuyện thật, rồi phân loại 6 tình huống ---------- */
    K.strict = {
      h: function (s) {
        var x = get(s), g = x.g || [], n = g.length, c = x.c || [], m = c.length, me = this, all = m === s.c.length;
        return E.top(s) + E.photo(s.ph) + s.g.slice(0, n + 1).map(function (z, i) {
          var v = g[i]; return '<section class="gs1" id="gs' + i + '"><p class="lt">' + esc(z.q) + '</p><div class="opts opts--1">' + z.o.map(function (o, k) { return '<button type="button" class="opt' + (v == null ? '' : k === z.ok ? ' yes' : k === v ? ' non' : ' oth') + '" data-g="' + k + '"' + (v == null ? '' : ' disabled') + '>' + esc(o) + '</button>'; }).join('') + '</div>' +
            (v == null ? '' : '<blockquote class="gqt"><small>' + (v === z.ok ? 'Bạn đoán đúng rồi.' : 'Chuyện thật thì khác.') + ' Ông Fukui kể:</small><p>' + esc(z.vi) + '</p>' + E.jaBox(z.ja) + '</blockquote>') + '</section>';
        }).join('') + (n < s.g.length ? '' : E.voiceH(s.end) + shinSay(s.why) + '<section class="srt pgs" id="srt"><h2 class="pgb" id="srh">' + esc(s.st) + '</h2>' + (all ? '' : '<p class="cap">' + esc(s.sp) + '</p>') + (m ? '<div class="srt__r" id="srr">' + me.fb(s, c, m - 1) + '</div>' : '') +
          (all ? '<div class="srt__e">' + [0, 1].map(function (k) { return '<div class="k' + k + '"><b>' + esc(s.l[k]) + '</b><ul>' + s.c.filter(function (z) { return z[2] === k; }).map(function (z) { return '<li>' + esc(z[1]) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div><p class="cap">Bạn phân loại đúng ' + s.c.filter(function (z, i) { return c[i] === z[2]; }).length + '/' + s.c.length + ' tình huống.</p>' + shinSay(s.after, 'proud') + src(s.src) + btn('re', 'Phân loại lại', 'btn--link') :
            '<div class="srt__s"><article class="srt__c" id="sc">' + A.pic(s.c[m][0], 46) + '<p>' + esc(s.c[m][1]) + '</p><small>' + (m + 1) + '/' + s.c.length + '</small></article></div><div class="row srt__b pgt">' + [0, 1].map(function (k) { return '<button type="button" class="btn btn--soft btn--s k' + k + '" data-c="' + k + '">' + esc(s.l[k]) + '</button>'; }).join('') + '</div>') + '</section>');
      },
      fb: function (s, c, i) { var z = s.c[i], ok = c[i] === z[2]; return '<div class="qbox' + (ok ? ' qbox--y' : ' qbox--n') + '"><small>' + esc(z[1]) + '</small><p><b>' + esc(s.l[z[2]]) + '.</b> ' + esc(z[3]) + '</p></div>'; },
      w: function (s) {
        var x = get(s), c;
        each('[data-g]', 'click', function (b) { (x.g = x.g || []).push(+b.getAttribute('data-g')); redo(); to('#gs' + (x.g.length - 1) + ' .gqt'); });
        function put(k) { (x.c = x.c || []).push(k); redo(); E.open('#srh'); }
        each('[data-c]', 'click', function (b) { put(+b.getAttribute('data-c')); });
        c = q('#sc'); if (c) E.drag(c, { lockY: 1, move: function (a, b, dx) { c.classList.toggle('l', dx < -50); c.classList.toggle('r', dx > 50); }, done: function (a, b, dx) { c.classList.remove('l', 'r'); if (Math.abs(dx) > 70) { put(dx > 0 ? 1 : 0); return 1; } } });
        on(q('#re'), 'click', function () { x.c = []; redo(); E.open('#srh'); });
      },
      ok: function (s) { var x = get(s); return (x.g || []).length === s.g.length && (x.c || []).length === s.c.length; }
    };

    /* ---------- ga 2: chọn 3 việc theo thứ tự, xem giờ xong so với hạn, rồi xử lý việc gấp ---------- */
    K.plan3 = {
      line: function (s, l) { var t = 480; return l.map(function (v) { var z = E.find(s.t, v), a = t; t += z.m; return { z: z, a: a, b: t, late: !!z.by && t > z.by }; }); },
      h: function (s) {
        var x = get(s), l = x.l || [], L = this.line(s, l), nd = s.t.filter(function (z) { return z.by; }), mis = nd.filter(function (z) { return l.indexOf(z.v) < 0; }), lt = L.filter(function (y) { return y.late; }), good = !mis.length && !lt.length, u = s.ur;
        return E.top(s) + (x.r ? '<ol class="pln" id="pln">' + L.map(function (y) { return '<li class="' + (y.late ? 'no' : y.z.by ? 'ok' : '') + '"><b>' + hm(y.a) + ' đến ' + hm(y.b) + '</b><p>' + esc(y.z.t) + '<small>' + (y.late ? 'Trễ hạn. ' : y.z.by ? 'Kịp hạn. ' : '') + esc(y.z.bt) + '</small></p></li>'; }).join('') + '</ol>' +
          (good ? '' : '<div class="qbox qbox--n"><small>Đến 11 giờ thì chuyện gì xảy ra?</small>' + mis.concat(lt.map(function (y) { return y.z; })).map(function (z) { return '<p>' + esc(z.x) + '</p>'; }).join('') + '</div>') + shinSay(good ? s.good : mis.length ? s.bad : s.late, good ? 'proud' : 'think') + btn('re', 'Xếp lại 3 việc', good ? 'btn--link' : 'btn--soft') +
          (good || x.n > 1 || x.u != null ? (x.go || x.u != null ? '<section class="urg pgb" id="urg"><small>' + A.ic('phone', 16) + esc(u.h) + '</small><p class="urg__t">“' + esc(u.t) + '”</p><p>' + esc(u.now) + '</p><div class="opts opts--1">' + u.o.map(function (o, i) { var sel = x.u === i; if (x.u != null && !sel) return ''; return '<button type="button" class="opt' + (sel ? (o[1] ? ' yes' : ' non') : '') + '" data-u="' + i + '" aria-pressed="' + sel + '">' + esc(o[0]) + '</button>' + (sel ? '<p class="urg__r">' + esc(o[2]) + '</p>' : ''); }).join('') + '</div>' + (x.u == null ? '' : btn('ua', 'Xem các cách khác', 'btn--link')) + '</section>' + (x.u == null ? '' : shinSay(s.after, 'proud') + this.wd(s)) : btn('gu', 'Đi tiếp đến 8 giờ 40', 'btn--go')) : '') :
          '<div class="tsk">' + s.t.map(function (z) { var i = l.indexOf(z.v); return '<button type="button" class="tsk1" data-t="' + z.v + '" aria-pressed="' + (i >= 0) + '">' + A.pic(z.pic, 34) + '<span><b>' + esc(z.t) + '</b><small>' + (z.m < 60 ? z.m + ' phút' : z.m === 60 ? '1 tiếng' : '1 tiếng rưỡi') + '. ' + esc(z.bt) + '</small></span><i>' + (i >= 0 ? i + 1 : '') + '</i></button>'; }).join('') + '</div>' + (l.length === 3 ? btn('ck', 'Xem buổi sáng diễn ra thế nào', 'btn--soft') : ''));
      },
      wd: function (s) { return s.word ? E.word(s.word) : ''; },
      w: function (s) {
        var x = get(s);
        each('[data-t]', 'click', function (b) { var v = b.getAttribute('data-t'), l = (x.l || []).slice(), i = l.indexOf(v); if (i >= 0) l.splice(i, 1); else { if (l.length === 3) { E.say('Bạn đã chọn đủ 3 việc. Muốn đổi thì bạn bỏ bớt một việc trước nhé.'); return; } l.push(v); } x.l = l; redo(l.length === 3 ? '#ck' : ''); });
        on(q('#ck'), 'click', function () { x.r = 1; x.n = (x.n || 0) + 1; redo(); to('#pln'); });
        on(q('#re'), 'click', function () { x.r = 0; x.l = []; redo(); to('.tsk'); });
        on(q('#gu'), 'click', function () { x.go = 1; redo(); to('#urg'); });
        each('[data-u]', 'click', function (b) { x.u = +b.getAttribute('data-u'); redo(); });
        on(q('#ua'), 'click', function () { x.u = null; redo(); });
      },
      ok: function (s) { var x = get(s); return x.r && x.u != null; },
      rev: function (s) { return this.ok(s); }
    };

    /* ---------- ga 3: tám món đồ trong phòng chờ, bấm vào món cần sửa thì hình đổi sang cách đúng; xong thì xếp 4 việc theo giờ ---------- */
    function clk(h, m, c) { function p(a, r) { a = a * Math.PI / 180; return (60 + Math.sin(a) * r).toFixed(1) + ' ' + (45 - Math.cos(a) * r).toFixed(1); } var t = '', i; for (i = 0; i < 12; i++) t += 'M' + p(i * 30, 29) + 'L' + p(i * 30, 33); return '<circle cx="60" cy="45" r="38" fill="#fff" stroke="#4A5275" stroke-width="5"/><path d="' + t + '" stroke="#9AA6C8" stroke-width="2.500"/><path d="M60 45L' + p(h * 30 + m / 2, 18) + '" stroke="#18203F" stroke-width="5.500" stroke-linecap="round"/><path d="M60 45L' + p(m * 6, 28) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="45" r="3.500" fill="#18203F"/>'; }
    var CHAIR = '<path d="M28 58h64v8H28zM34 66v20M86 66v20" fill="#6E7BA6" stroke="#6E7BA6" stroke-width="5" stroke-linecap="round"/><path d="M28 18v42" stroke="#6E7BA6" stroke-width="7" stroke-linecap="round"/>';
    var RM3 = {
      clock: function (o) { return o ? clk(9, 55, '#1E9E5A') : clk(9, 25, '#C2402C'); },
      coat: function (o) { return o ? '<path d="M8 74h104" stroke="#24335F" stroke-width="13" stroke-linecap="round"/><circle cx="110" cy="74" r="8" fill="#FCE0C4"/><path d="M30 16q0-5 5-5h50q5 0 5 5v52H30z" fill="#B98B5E"/><path d="M30 16v52h13V11h-8q-5 0-5 5zM90 16v52H77V11h8q5 0 5 5z" fill="#A67A4F"/><path d="M46 11h28L60 34z" fill="#fff"/><path d="M46 11l-5 9 13 13 6 1zM74 11l5 9-13 13-6 1z" fill="#D6AE84"/><path d="M60 34v34" stroke="#8C6239" stroke-width="2.500"/><path d="M66 44h.01M66 56h.01" stroke="#5A3418" stroke-width="5" stroke-linecap="round"/>' : CHAIR + '<path d="M36 20q10-10 24-6 18-6 27 6 8 14 13 40 3 16-7 18-6 0-8-11-8 11-20 3-12 8-22-1-6 10-13 5-7-8-3-24z" fill="#B98B5E"/><path d="M52 15l8 13 9-14" fill="#D6AE84"/><path d="M60 28q3 20-1 40M42 34q-3 16-2 30M82 32q6 14 5 30" stroke="#8C6239" stroke-width="2.600" fill="none"/>'; },
      phone: function (o) { return '<rect x="41" y="6" width="38" height="78" rx="8" fill="#18203F"/><rect x="45" y="13" width="30" height="60" rx="2" fill="' + (o ? '#39425F' : '#fff') + '"/><path d="M55 79h10" stroke="#8A94B8" stroke-width="3" stroke-linecap="round"/>' + (o ? '<path d="M53 40v6h5l7 6V34l-7 6zM69 38l-20 16" fill="#C6D2F2" stroke="#C6D2F2" stroke-width="2.600" stroke-linecap="round"/>' : '<circle cx="60" cy="29" r="8" fill="#C6D2F2"/><path d="M46 73v-22q0-9 14-9t14 9v22z" fill="#DCE8FF"/><circle cx="52" cy="62" r="5.500" fill="#C2402C"/><circle cx="68" cy="62" r="5.500" fill="#1E9E5A"/><path d="M31 26q-9 17 0 36M22 20q-13 24 0 48M89 26q9 17 0 36M98 20q13 24 0 48" stroke="#E5842A" stroke-width="4" fill="none" stroke-linecap="round"/>'); },
      cup: function (o) { return '<path d="M6 80h108" stroke="#A8753F" stroke-width="7" stroke-linecap="round"/>' + (o ? '<path d="M40 40l14 14 27-28" stroke="#1E9E5A" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<rect x="12" y="50" width="60" height="26" rx="5" fill="#C8442F"/><rect x="16" y="44" width="52" height="17" rx="3" fill="#fff"/><circle cx="29" cy="52" r="3.500" fill="#C2402C"/><path d="M44 46h20v13H44z" fill="#FFC93C"/><path d="M18 41l54-11M20 36l52-11" stroke="#8A5A2B" stroke-width="3" stroke-linecap="round"/><path d="M82 38h24l-4 38H86z" fill="#F4DCAB"/><path d="M80 38h28" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M96 36l5-24 8-2" stroke="#2C5BC4" stroke-width="3.500" fill="none" stroke-linecap="round"/>'); },
      cv: function (o) { return o ? '<rect x="28" y="10" width="64" height="72" rx="5" fill="#2C5BC4"/><rect x="35" y="4" width="50" height="66" rx="2" fill="#fff" stroke="#A9B8DA" stroke-width="2"/><rect x="41" y="11" width="13" height="16" fill="#C6D2F2"/><path d="M60 14h18M60 22h14M41 36h37M41 44h37M41 52h24" stroke="#A9B8DA" stroke-width="3" stroke-linecap="round"/><path d="M28 62h64v15q0 5-5 5H33q-5 0-5-5z" fill="#2149A6"/>' : '<g transform="rotate(-9 60 45)"><path d="M32 6q16 5 28 0t28 2l-3 24 4 22-15 28q-20-5-40-1l-4-30 4-20z" fill="#fff" stroke="#A9B8DA" stroke-width="2.600"/><path d="M74 82l15-28-19 7z" fill="#C8D2EA" stroke="#A9B8DA" stroke-width="2"/><rect x="40" y="14" width="13" height="16" fill="#C6D2F2"/><path d="M59 17h18M59 25h14M40 39h36M40 48h30" stroke="#A9B8DA" stroke-width="3" stroke-linecap="round"/><path d="M34 34l18 6-7 11M80 30l-14 6" stroke="#C8D2EA" stroke-width="2.500" fill="none"/><circle cx="50" cy="60" r="12" fill="none" stroke="#B57D45" stroke-width="4" opacity=".75"/><circle cx="67" cy="66" r="3" fill="#B57D45" opacity=".75"/></g>'; },
      shoe: function (o) { var c = o ? '#1D2440' : '#6B5136', w = o ? '#0F1630' : '#A98352'; return '<path d="M14 24q2-6 9-5 14 4 26 0 5-1 7 4 6 13 21 18l20 6q13 4 13 19v5H14z" fill="' + c + '"/><path d="M12 70h98q2 0 2 3v6q0 3-3 3H15q-3 0-3-3z" fill="' + w + '"/><path d="M14 70h22v12H15q-3 0-3-3v-7z" fill="' + w + '"/>' + (o ? '<path d="M52 33l11-7M58 42l11-8M67 49l10-9" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/><path d="M90 56q9 3 12 9" stroke="#fff" stroke-width="3.400" fill="none" opacity=".65" stroke-linecap="round"/>' : '<path d="M14 71q4-13 13-8 7-10 16-1 9-9 17 0 9-8 17 0 8-7 15 1 10-5 17 8z" fill="#A98352"/><circle cx="26" cy="42" r="4.500" fill="#A98352"/><circle cx="40" cy="48" r="3" fill="#A98352"/><circle cx="84" cy="54" r="3.500" fill="#A98352"/><path d="M52 33l11-7M58 42l11-8" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/><path d="M63 26q14-14 22-6 5 7-9 11M69 34q17 0 19 10 1 9 9 10" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M63 26q14-14 22-6 5 7-9 11M69 34q17 0 19 10" stroke="#8A94B8" stroke-width="1" fill="none"/>'); },
      note: function () { return '<rect x="24" y="8" width="58" height="74" rx="5" fill="#FFC93C"/><path d="M36 8v74" stroke="#B57D05" stroke-width="3"/><path d="M24 20h-6M24 34h-6M24 48h-6M24 62h-6" stroke="#7A5A10" stroke-width="4" stroke-linecap="round"/><rect x="43" y="17" width="32" height="40" rx="2" fill="#fff"/><path d="M48 26h.01M48 37h.01M48 48h.01" stroke="#2C5BC4" stroke-width="5" stroke-linecap="round"/><path d="M55 26h15M55 37h15M55 48h11" stroke="#8A94B8" stroke-width="3" stroke-linecap="round"/><path d="M84 74l18-38 8 4-18 38-10 6z" fill="#2C5BC4"/><path d="M84 74l8 4-10 6z" fill="#FCE0C4"/>'; },
      bag: function () { return '<path d="M4 84h112" stroke="#B9C5E2" stroke-width="4" stroke-linecap="round"/><path d="M44 28v-9q0-7 7-7h18q7 0 7 7v9" stroke="#5A3418" stroke-width="6" fill="none"/><rect x="18" y="28" width="84" height="54" rx="7" fill="#7A4A25"/><path d="M18 50h84" stroke="#5A3418" stroke-width="4"/><rect x="52" y="44" width="16" height="13" rx="2" fill="#FFC93C"/>'; }
    };
    K.room = {
      h: function (s) {
        var x = get(s), f = x.r3 || {}, bad = s.s.filter(function (z) { return z[2]; }).length, n = s.s.filter(function (z) { return z[2] && f[z[0]]; }).length, u = E.U(), z = u.k == null ? null : s.s[u.k], all = n === bad, o = x.o || [], fin = all && o.length === s.o.length;
        return E.top({ h: s.h, tg: s.tg, ic: s.ic }) + '<div class="rmt pgk" role="status">' + (z ? '<div class="qbox qbox--y" id="rq"><small>' + esc(z[4] ? 'Sửa thế này nhé: ' + low(z[4]) : 'Chỗ này ổn rồi') + '</small><p>' + esc(z[3]) + '</p></div>' : '<p class="p">' + esc(s.p) + '</p>') + '</div><div class="rm3" role="group" aria-label="Đồ vật trong phòng chờ">' + s.s.map(function (y, i) { var v = f[y[0]]; return '<button type="button" class="' + (v ? (y[2] ? 'fx' : 'fn') : '') + (u.k === i ? ' at' : '') + '" data-k="' + i + '"><svg viewBox="0 0 120 90" aria-hidden="true">' + RM3[y[0]](v && y[2]) + '</svg><b>' + esc(v && y[4] || y[1]) + '</b>' + (v ? '<i>' + A.ic('check', 14) + '</i>' : '') + '</button>'; }).join('') + '<p class="rm3__n" role="status"><b>' + n + '/' + bad + '</b>chỗ đã sửa</p></div>' +
          (all ? '<section id="ro" class="pgb"><h2>' + esc(s.ot) + '</h2><p class="cap">' + esc(s.op) + '</p><div class="opts opts--1 ord">' + (fin ? s.o.map(function (z, i) { return i; }) : s.sh).map(function (i) { var k = o.indexOf(i); return '<button type="button" class="opt" data-o="' + i + '"' + (k >= 0 ? ' disabled' : '') + '><i>' + (k >= 0 ? s.o[k][1] : '') + '</i><span>' + esc(s.o[i][0]) + '</span></button>'; }).join('') + '</div></section>' : '') + (fin ? shinSay(s.after, 'proud') + E.word(this.nm(s.word)) + src(s.src) : '');
      },
      nm: function (w) { var n = E.S().name || '', o = {}, k; for (k in w) o[k] = w[k].replace(/\[Tên\]/g, n); return o; },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-k]', 'click', function (b) { var i = +b.getAttribute('data-k'); (x.r3 = x.r3 || {})[s.s[i][0]] = 1; u.k = i; redo('#rq'); });
        each('[data-o]', 'click', function (b) { var i = +b.getAttribute('data-o'), o = x.o || (x.o = []); if (i !== o.length) { b.classList.remove('sh'); void b.offsetWidth; b.classList.add('sh'); E.say('Chưa đến lượt việc này. Bạn thử nghĩ xem việc nào phải xong trước đó nhé.'); return; } o.push(i); redo(o.length === s.o.length ? '.shin' : ''); });
      },
      ok: function (s) { return (get(s).o || []).length === s.o.length; }
    };

    /* ---------- ga 4: lật thẻ nỗi lo, chọn câu hỏi, chọn người để hỏi. Lưu x.q[thẻ] = người, x.k = thẻ mang lên lớp, x.t = câu đã sửa ---------- */
    K.worry = {
      one: function (s, x) { var z = E.find(s.c, x.k); return z ? { t: z.t, q: x.t || this.best(z), w: s.who[x.q[x.k]][0] } : null; },
      /* người quản lý Nhật nghĩ gì: đoán trước, rồi đọc lời thật của hai công ty */
      mg: function (s, x) {
        var m = s.mg, v = x.mg; return '<section class="pgb" id="wm"><h2>' + esc(m.h) + '</h2><p>' + esc(m.p) + '</p><div class="opts opts--1">' + m.o.map(function (o, i) { return '<button type="button" class="opt' + (v == null ? '' : i === m.ok ? ' yes' : i === v ? ' non' : ' oth') + '" data-mg="' + i + '"' + (v == null ? '' : ' disabled') + '>' + esc(o) + '</button>'; }).join('') + '</div></section>' + (v == null ? '' : '<div id="wv" class="pgb">' + E.voiceH(m.v[0]) + '</div>' + E.voiceH(m.v[1]) + shinSay(m.s));
      },
      best: function (z) { return z.o.filter(function (o) { return o[1]; })[0][0]; },
      h: function (s) {
        var x = get(s), Q = x.q || {}, u = E.U(), op = E.find(s.c, u.c), n = Object.keys(Q).length, me = this;
        return E.top(s) + '<div class="wrs">' + s.c.map(function (z) { var o = u.c === z.v, dn = Q[z.v]; return '<button type="button" class="wr' + (o ? ' on' : '') + (dn ? ' dn' : '') + '" data-w="' + z.v + '" aria-expanded="' + o + '"><span class="wr__i"><span class="wr__f">' + A.pic(z.pic, 44) + '<b>' + esc(z.t) + '</b></span><span class="wr__k">' + (dn ? A.ic('check', 18) + '<b>' + esc(me.best(z)) + '</b>' : '<b>Bạn chọn câu hỏi ở dưới nhé</b>') + '</span></span></button>'; }).join('') + '</div>' + src(s.src) +
          (op ? '<section class="wrq pgb" id="wq"><p class="lt">' + esc(op.t) + '. Câu nào giúp bạn biết phải làm gì tiếp theo?</p><div class="opts opts--1">' + op.o.map(function (o, i) { var sel = u.a === i; if (!sel && u.a != null && op.o[u.a][1]) return ''; return '<button type="button" class="opt' + (sel ? (o[1] ? ' yes' : ' non') : '') + '" data-a="' + i + '">“' + esc(o[0]) + '”</button>' + (sel ? '<p class="urg__r">' + esc(o[2]) + '</p>' : ''); }).join('') + '</div>' +
            (u.a != null && op.o[u.a][1] ? '<p class="lt" id="ww">Bạn nên hỏi ai?</p><div class="pick pick--w">' + Object.keys(s.who).map(function (k) { return '<button type="button" class="pk" data-p="' + k + '">' + A.pic(s.who[k][1]) + '<b>' + esc(s.who[k][0]) + '</b></button>'; }).join('') + '</div>' : '') + '</section>' : '') +
          (n >= 2 && !op ? '' + me.mg(s, x) + (x.mg == null ? '' : '<section id="wk" class="pgb"><h2>' + esc(s.keep) + '</h2><p class="cap">' + esc(s.kp) + '</p><div class="opts opts--1">' + s.c.filter(function (z) { return Q[z.v]; }).map(function (z) { return '<button type="button" class="opt" data-m="' + z.v + '" aria-pressed="' + (x.k === z.v) + '">' + esc(me.best(z)) + '<small> Hỏi: ' + esc(s.who[Q[z.v]][0]) + '</small></button>'; }).join('') + '</div>' + (x.k ? '<textarea id="wt" rows="3" maxlength="200" aria-label="Câu hỏi của bạn">' + esc(x.t) + '</textarea>' + shinSay(s.after, 'proud') : '') + '</section>') : n === 1 && !op ? '<p class="lt c">Bạn lật thêm một thẻ nữa nhé.</p>' : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-w]', 'click', function (b) { var v = b.getAttribute('data-w'); u.a = null; u.c = u.c === v ? null : v; E.draw(1); if (u.c) E.open('#wq'); });
        each('[data-a]', 'click', function (b) { u.a = +b.getAttribute('data-a'); E.draw(1); E.show(E.find(s.c, u.c).o[u.a][1] ? '.pick--w' : '.urg__r'); });
        each('[data-p]', 'click', function (b) {
          var k = b.getAttribute('data-p'), z = E.find(s.c, u.c); if (z.w.indexOf(k) < 0) { E.say('Người này khó trả lời rõ câu hỏi này. Bạn chọn người biết việc này hơn nhé.'); b.disabled = true; return; }
          (x.q = x.q || {})[u.c] = k; u.c = u.a = null; redo(); E.open(Object.keys(x.q).length >= 2 ? '#wm' : '.wrs');
        });
        each('[data-mg]', 'click', function (b) { x.mg = +b.getAttribute('data-mg'); redo('#wv'); });
        each('[data-m]', 'click', function (b) { x.k = b.getAttribute('data-m'); x.t = K.worry.best(E.find(s.c, x.k)); redo('#wt'); });
        on(q('#wt'), 'input', function () { x.t = this.value; E.save(); E.nav(); });
      },
      ok: function (s) { var x = get(s); return !!x.k && !!(x.t || '').trim(); },
      val: function (s, x) { var o = this.one(s, x); return o ? 'Nỗi lo: ' + o.t + '\nCâu hỏi: ' + o.q + '\nSẽ hỏi: ' + o.w : ''; }
    };

    /* ---------- ga 5: đoán việc trong ảnh thật, soát thư gửi bản vẽ 2 lần (nhìn lướt, rồi chạm từng điểm), chọn chỗ dùng.
       Lưu x.p = câu đoán, x.g = số chỗ thấy khi nhìn lướt, x.m = { điểm: 1 khớp, 0 chưa khớp }, x.w = nơi sẽ dùng ---------- */
    K.point = {
      mail: function (s, at, m) {
        return '<div class="pmail pgt"><p class="pmail__h">' + A.pic('doc', 26) + '<b>' + esc(s.mt) + '</b></p>' + s.c.map(function (z, i) { var v = m ? m[i] : null; return '<p class="' + (at === i ? 'at' : '') + (v == null ? '' : z[3] ? ' ok' : ' no') + '"><small>' + esc(z[0]) + '</small><b>' + esc(z[2]) + '</b>' + (v == null ? '' : '<i>' + (z[3] ? A.ic('check', 16) : 'Sai') + '</i>') + '</p>'; }).join('') + '</div>';
      },
      ask: function (s) { return '<figure class="pask"><figcaption>' + A.pic('board', 26) + esc(s.lt) + '</figcaption><p>' + esc(s.l) + '</p></figure>'; },
      h: function (s) {
        var x = get(s), m = x.m || {}, n = Object.keys(m).length, N = s.c.length, bad = s.c.filter(function (z) { return !z[3]; }), i = n, g = E.U().pt, h;
        h = E.top(s) + E.photo(s.ph) + '<section class="pgt"><p class="lt">' + esc(s.q) + '</p><div class="opts opts--1">' + s.o.map(function (o, k) { return '<button type="button" class="opt' + (x.p == null ? '' : k === s.ok ? ' yes' : k === x.p ? ' non' : ' oth') + '" data-p="' + k + '"' + (x.p == null ? '' : ' disabled') + '>' + esc(o) + '</button>'; }).join('') + '</div></section>';
        if (x.p == null) return h;
        h += '<div id="pw">' + shinSay((x.p === s.ok ? 'Đúng rồi. ' : 'Bạn xem kỹ hướng tay nhé. ') + s.w, 'hi') + '</div>';
        /* lượt 1 */
        h += '<h2 class="pgb" id="p1">' + esc(n < N && x.g != null ? s.t2h : n < N ? s.t1 : s.t3h) + '</h2>' + this.ask(s) + (n < N && x.g != null ? '' : this.mail(s, -1, n === N ? m : 0)) +
          (n === N ? '' : x.g == null ? '<div class="pgt"><p class="lt">' + esc(s.q1) + '</p><div class="pnm">' + s.a1.map(function (t, k) { return '<button type="button" class="cp" data-n="' + k + '">' + esc(t) + '</button>'; }).join('') + '</div></div>' : '');
        /* lượt 2 */
        if (x.g != null && !n && !g) h += '<div id="p2">' + shinSay(s.t2, 'think') + btn('pg', 'Kiểm tra từng điểm', 'btn--go') + '</div>';
        if (x.g != null && n < N && (n || g)) h += '<div class="pone pgt" id="po"><small>Điểm ' + (i + 1) + '/' + N + ' · ' + esc(s.c[i][0]) + '</small><p>' + esc(s.c[i][2]) + '</p><div class="row"><button type="button" class="btn btn--soft btn--s" data-y="1">' + A.ic('check', 18) + 'Khớp</button><button type="button" class="btn btn--soft btn--s" data-y="0">' + A.ic('close', 18) + 'Chưa khớp</button></div>' + (g && g.f != null ? '<p class="pone__f">' + esc(g.f) + '</p>' : '') + '</div>';
        if (n < N) return h;
        h += '<div id="pr">' + shinSay('Nhìn lướt thì bạn thấy ' + low(s.a1[x.g]) + '. Kiểm tra từng điểm thì có ' + bad.length + ' chỗ sai' + (x.e ? ', và bạn đoán nhầm ' + x.e + ' điểm' : '') + '.', 'proud') + '</div>' +
          '<section><h2>' + esc(s.bt) + '</h2><ul class="yu">' + bad.map(function (z) { return '<li>' + A.pic(z[5], 40) + '<div><b>' + esc(z[0]) + '</b><p>' + esc(z[4]) + '</p></div></li>'; }).join('') + '</ul></section>' +
          '<h2 class="pgb">' + esc(s.ct) + '</h2>' + E.chart(s.ch) + '<p class="cap">Nguồn: <a target="_blank" rel="noopener" href="' + s.src[1] + '">' + esc(s.src[0]) + '</a>.</p>' + shinSay(s.quiet) +
          '<section class="pgb" id="pu"><h2>' + esc(s.ut) + '</h2><p class="cap">' + esc(s.up) + '</p><div class="opts opts--1">' + s.use.map(function (u, k) { return '<button type="button" class="opt opt--i" data-u="' + k + '" aria-pressed="' + (x.w === k) + '">' + A.pic(u[0], 40) + '<span><b>' + esc(u[1]) + '</b><small>' + esc(u[2]) + '</small></span></button>'; }).join('') + '</div></section>' + (x.w == null ? '' : shinSay(s.after, 'proud') + E.word(s.word)) + btn('re', 'Làm lại bài kiểm tra', 'btn--link');
        return h;
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-p]', 'click', function (b) { x.p = +b.getAttribute('data-p'); redo('#pw .shin'); });
        each('[data-n]', 'click', function (b) { x.g = +b.getAttribute('data-n'); x.m = {}; x.e = 0; redo('#p2 .btn'); });
        on(q('#pg'), 'click', function () { u.pt = {}; E.draw(1); E.into(q('#p1'), { block: 'start' }); });
        each('[data-y]', 'click', function (b) { var i = Object.keys(x.m).length, z = s.c[i], v = +b.getAttribute('data-y'), ok = v === z[3]; if (!ok) x.e = (x.e || 0) + 1; x.m[i] = v; u.pt = { f: (ok ? 'Đúng rồi. ' : 'Bạn xem lại nhé. ') + z[0] + ': ' + z[1] }; redo(); E.show(i === s.c.length - 1 ? '#pr .shin' : '#po'); });
        each('[data-u]', 'click', function (b) { x.w = +b.getAttribute('data-u'); redo('.shin'); });
        on(q('#re'), 'click', function () { x.g = null; x.m = {}; x.e = 0; u.pt = 0; E.save(); E.draw(1); E.open('#p1'); });
      },
      ok: function (s) { var x = get(s); return Object.keys(x.m || {}).length === s.c.length && x.w != null; }
    };

    /* ---------- thói quen: vì sao cần, câu "Khi…, tôi sẽ…", rồi rèn ngay hoặc để sau. Lưu { w, a, go, n: ga, id, t0 } ---------- */
    K.habit = {
      ph: function () { return W.PS && W.PS.routineOn && W.PS.routineOn(); },
      /* thói quen lên mức khó hơn: nhắc lại câu đã viết ở ga trước (s.up) */
      old: function (s) { var o = E.S().d['hb' + s.up]; return '<p class="tip">' + (o && o.w && o.a ? 'Ở ga ' + s.up + ', bạn đã viết: “' + esc(this.say(o)) + '” ' : '') + esc(s.ut) + '</p>'; },
      /* câu tự viết: bỏ chữ “Khi”, “Tôi sẽ” học viên gõ lại, và chữ hoa mà bàn phím điện thoại tự thêm */
      low: function (t, r) { var z = String(t || '').replace(r, ''), a = z.split(' ')[0]; return !a || a.slice(1) !== a.slice(1).toLowerCase() || /\d/.test(a) || /^(Thầy|Cô|Shin|Oden|Nhật|Việt|Tết|Esuhai|Chủ nhật|Thứ (Hai|Ba|Tư|Năm|Sáu|Bảy))( |$)/.test(z) ? z : z.charAt(0).toLowerCase() + z.slice(1); },
      say: function (x) { return 'Khi ' + this.low(x.w, /^khi\s+/i) + ', tôi sẽ ' + this.low(x.a, /^(tôi|mình|em)\s+sẽ\s+|^sẽ\s+/i) + '.'; },
      hub: function (s, x) {
        if (!x.go) return '';
        return this.ph() ? '<a class="btn btn--soft" href="' + esc(s.id ? W.PS.routineURL(s.id, 'cdks') : W.PS.url('routine/index.html')) + '">Đánh dấu mỗi ngày trong Shin-routine</a>' : '<p class="tip">Bạn đánh dấu mỗi ngày trong Shin-routine trên Oden Hub. ' + (s.id ? 'Tên thẻ là “' + esc(s.hc || s.h) + '”.' : 'Bạn chọn mẫu “' + esc(s.h) + '”.') + '</p>';
      },
      h: function (s) {
        var x = get(s), full = x.w && x.a, me = this;
        ['w', 'a'].forEach(function (k) { if (x[k]) x[k] = x[k].replace(/thầy cô/g, 'Thầy Cô'); }); /* bài lưu trước 0.20.15 viết chữ thường */
        function chips(k, l) { return '<div class="hbc">' + l.map(function (t, i) { return '<button type="button" class="cp" data-h="' + k + '" data-i="' + i + '" aria-pressed="' + (x[k] === t) + '">' + esc(t) + '</button>'; }).join('') + '</div><input type="text" maxlength="90" data-hi="' + k + '" value="' + esc(l.indexOf(x[k]) < 0 ? x[k] : '') + '" placeholder="Hoặc bạn tự viết" aria-label="' + (k === 'w' ? 'Khi nào' : 'Sẽ làm gì') + '">'; }
        return E.top(s) + (s.up ? this.old(s) : '') + '<div class="hbw"><h2>Vì sao kỹ sư cần thói quen này?</h2><div class="hbw__h">' + E.shinDo('hbw__s', 'cheer', ['hop wink', 'wave love', 'hat tongue', 'dance wink', 'spin wave'][+s.key.slice(2) % 5]) + '<p>' + esc(s.sh) + '</p></div></div>' + E.photo(s.ph) + '<section class="hbw">' + s.why.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</section>' +
          '<div class="hbf pgb"><p class="lt">Khi…</p>' + chips('w', s.w) + '</div><div class="hbf"><p class="lt">Tôi sẽ…</p>' + chips('a', s.a) + '</div>' +
          '<figure class="hbs pgb' + (full ? '' : ' off') + '" id="hs"><figcaption>Công thức của ' + esc(E.S().name || 'bạn') + '</figcaption><p id="hp">' + (full ? esc(this.say(x)) : 'Khi …, tôi sẽ …') + '</p></figure><div id="hg">' + this.go(s, x) + '</div>';
      },
      go: function (s, x) {
        if (!x.w || !x.a) return ''; return '<div class="row hbg"><button type="button" class="cp" data-go="1" aria-pressed="' + (x.go === 1) + '">Mình rèn từ hôm nay</button><button type="button" class="cp" data-go="0" aria-pressed="' + (x.go === 0) + '">Mình để sau</button></div>' +
          (x.go == null ? '' : shinSay(x.go ? s.note || 'Mỗi ga một thói quen nhỏ là vừa sức. Hôm nào bận quá, bạn làm phiên bản ngắn nhất cũng được, miễn là không bỏ hẳn.' : 'Không sao. Bạn đang rèn thói quen khác thì cứ làm cho quen đã. Khi nào sẵn sàng, bạn quay lại đây chọn “Mình rèn từ hôm nay”.', x.go ? 'proud' : 'hi') + (x.go && s.nsrc ? src(s.nsrc) : '') + this.hub(s, x));
      },
      w: function (s) {
        var x = get(s), me = this;
        function up() { x.n = s.ga; x.id = s.id || ''; E.save(); var f = x.w && x.a; q('#hs').classList.toggle('off', !f); q('#hp').textContent = f ? me.say(x) : 'Khi …, tôi sẽ …'; q('#hg').innerHTML = me.go(s, x); bind(); E.nav(); }
        function bind() { each('[data-go]', 'click', function (b) { x.go = +b.getAttribute('data-go'); if (x.go && !x.t0) x.t0 = Date.now(); redo(); E.show('.hbg ~ .shin, .hbg ~ .btn, .hbg ~ .tip'); }); }
        each('[data-h]', 'click', function (b) { var k = b.getAttribute('data-h'), had = x.w && x.a; x[k] = s[k][+b.getAttribute('data-i')]; qa('[data-h="' + k + '"]').forEach(function (e) { e.setAttribute('aria-pressed', e === b); }); q('[data-hi="' + k + '"]').value = ''; up(); if (!had && x.w && x.a) E.show('.hbg'); });
        each('[data-hi]', 'input', function (b) { var k = b.getAttribute('data-hi'); x[k] = b.value.trim().replace(/[.\s]+$/, ''); qa('[data-h="' + k + '"]').forEach(function (e) { e.setAttribute('aria-pressed', false); }); up(); });
        bind();
      },
      ok: function (s) { var x = get(s); return !!x.w && !!x.a && x.go != null; },
      val: function (s, x) { return x.w && x.a ? this.say(x) + (x.go ? '' : ' (để sau)') : ''; }
    };
    return K;
  };

  /* ================= trang Trước khi đến lớp =================
     Mỗi kiểu trang có form (phần học viên điền), blocks (nội dung đưa vào ảnh), ok (đã đủ để mang đi chưa). Bài lưu ở S.d.lop[ga]. */
  W.CDKS_LOP = function (E) {
    var A = E.A, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, C = W.CDKS_CLASS, L = {}, NB = 'Mình không bỏ ngày nào';
    function d() { return E.S().d; }
    function box(n) { var l = d().lop || (d().lop = {}); return l[n] || (l[n] = {}); }
    function ta(k, l, v, ph, rows) { return '<label class="fl"><span>' + esc(l) + '</span><textarea data-f="' + k + '" rows="' + (rows || 2) + '" maxlength="180" placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function has(v) { return !!String(v == null ? '' : v).trim(); }
    function miss(t, h) { return '<a class="lnk lnk--s" href="' + h + '"><span class="lnk__t"><b>' + esc(t) + '</b></span>' + A.ic('next', 20) + '</a>'; }

    /* ga 1: hai lý do, lời nhắn đã ký, một câu để kể */
    L.loi = {
      form: function (c, x) { return ta('s', c.q, x.s, c.ph); },
      blocks: function (c, x) { var y = E.val(1, 'why').split('; ').filter(has); return [{ l: 'Hai lý do lớn nhất', li: y }, { l: 'Câu mình sẽ kể', t: x.s, big: 1 }, { l: 'Lời nhắn cho chính mình', t: d().letter }, { img: d().sign }]; },
      ok: function (x) { return has(x.s); }
    };
    /* ga 2: số liệu ghi trong 3 ngày */
    L.so3 = {
      form: function (c, x) {
        var p = (d().prob || {}), k, o = ''; for (k in p) if (has(p[k])) { o = p[k]; break; }
        return (o ? '<p class="tip">Vấn đề bạn đã viết ở chặng 3: “' + esc(o) + '”</p>' : '') + ta('w', c.q, x.w, c.ph) + '<p class="lt">' + esc(c.u) + '</p><div class="d3">' + [1, 2, 3].map(function (i) { return '<label><span>Ngày ' + i + '</span><input type="number" inputmode="decimal" min="0" step="any" data-f="d' + i + '" value="' + esc(x['d' + i]) + '"></label>'; }).join('') + '</div>' + ta('r', c.q2, x.r, c.ph2);
      },
      blocks: function (c, x) { return [{ l: 'Mình đếm hoặc đo', t: x.w }, { l: c.u, bar: [1, 2, 3].map(function (i) { return ['Ngày ' + i, has(x['d' + i]) ? +x['d' + i] : null]; }) }, { l: 'Mình thấy', t: x.r }]; },
      ok: function (x) { return has(x.w) && has(x.d1) && has(x.d2) && has(x.d3) && has(x.r); }, need: 'Bạn ghi đủ số liệu 3 ngày nhé. Chưa đủ 3 ngày thì mai bạn quay lại ghi tiếp.'
    };
    /* ga 3: ba câu hỏi để hỏi công ty, đánh dấu câu đã đọc trôi chảy */
    L.hoi3 = {
      qs: function () { return E.stepOf(3, 'itv3').qs; },
      form: function (c, x) { return '<p class="lt">' + esc(c.q) + '</p>' + this.qs().map(function (z, i) { return '<div class="qa">' + E.jpH(z) + '<label class="ck1"><input type="checkbox" data-c="c' + i + '"' + (x['c' + i] ? ' checked' : '') + '><span>Mình đọc trôi chảy câu này rồi</span></label></div>'; }).join(''); },
      blocks: function (c, x) { return this.qs().map(function (z, i) { return { l: 'Câu ' + (i + 1) + (x['c' + i] ? ' (đọc trôi chảy)' : ' (đang tập)'), ja: z.ja, yo: z.yomi, t: z.vi }; }); },
      ok: function (x) { return x.c0 || x.c1 || x.c2; }, need: 'Bạn đọc trôi chảy ít nhất một câu rồi đánh dấu nhé.'
    };
    /* ga 4: nỗi lo, câu hỏi, người để hỏi */
    L.lo1 = {
      one: function () { var s = E.stepOf(4, 'sk4'), x = d().sk4; return x && E.K.worry.one(s, x); },
      form: function (c, x) { var o = this.one(); return o ? ta('r', c.q, x.r, c.ph) : miss('Bạn làm phần Đổi nỗi lo thành câu hỏi trước nhé', '#/4/6'); },
      blocks: function (c, x) { var o = this.one() || {}; return [{ l: 'Điều mình đang lo', t: o.t }, { l: 'Câu hỏi của mình', t: o.q, big: 1 }, { l: 'Mình sẽ hỏi', t: o.w }, { l: 'Câu trả lời', t: x.r || '', line: 2 }]; },
      ok: function () { return !!this.one(); }
    };
    /* ga 5: báo cáo thói quen cuối Học phần 1. x = { h: khóa thói quen, n: số ngày, c: thay đổi, y: lý do, f: cách sửa } */
    L.bao = {
      hb: function () { return [1, 2, 3, 4, 5].map(function (n) { var k = 'hb' + n, v = d()[k]; return v && (v.go || ((d().hk || {})[5] || { l: [] }).l.indexOf(n) >= 0) ? { k: k, v: v, s: E.stepOf(n, k) } : null; }).filter(Boolean); },
      one: function (x) { return this.hb().filter(function (z) { return z.k === x.h; })[0]; },
      form: function (c, x) {
        var l = this.hb(), z, i, dots = '', y = E.find(c.h.map(function (o) { return { v: o[0], o: o[1] }; }), x.y); if (!l.length) return '<p class="tip">' + esc(c.none) + '</p>' + miss('Mở thói quen “Chuẩn bị cho ngày mai”', '#/1/8');
        if (!this.one(x)) x.h = l.length === 1 ? l[0].k : null; z = this.one(x);
        if (x.n === 21) x.y = NB; else if (x.n === 0 && x.y === NB) x.y = x.f = null; y = E.find(c.h.map(function (o) { return { v: o[0], o: o[1] }; }), x.y); if (y && y.o.indexOf(x.f) < 0) x.f = null; /* đủ 21 ngày thì không hỏi lý do nghỉ */
        for (i = 1; i <= 21; i++) dots += '<button type="button" data-dd="' + i + '" class="' + (x.n >= i ? 'on' : '') + '" aria-label="' + i + ' ngày">' + i + '</button>';
        return '<p class="lt">' + esc(c.pick) + '</p><div class="opts opts--1">' + l.map(function (o) { return '<button type="button" class="opt opt--i" data-s="h" data-v="' + o.k + '" aria-pressed="' + (x.h === o.k) + '">' + A.pic(o.s.ic, 38) + '<span>' + esc(o.s.h) + '<small>' + esc(E.K.habit.say(o.v)) + '</small></span></button>'; }).join('') + '</div>' +
          (z ? '<p class="lt">' + esc(c.days) + '</p><div class="dy"><b id="dyn">' + (x.n == null ? 'Bạn bấm vào số ngày' : x.n + '/21 ngày') + '</b><div class="dy__d" id="dyd" role="group" aria-label="Số ngày làm được">' + dots + '</div><button type="button" class="dy__0" data-dd="0" aria-pressed="' + (x.n === 0) + '">Mình chưa làm được ngày nào</button></div><p class="cap">' + esc(c.dn) + '</p>' + ta('c', c.ch, x.c, c.cp) +
            (x.n === 21 ? '' : '<p class="lt">' + esc(c.hd) + '</p><div class="hbc">' + c.h.filter(function (o) { return x.n !== 0 || o[0] !== NB; }).map(function (o) { return '<button type="button" class="cp" data-s="y" data-v="' + esc(o[0]) + '" aria-pressed="' + (x.y === o[0]) + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>') +
            (y ? '<p class="lt">' + esc(x.y === NB ? 'Từ tuần sau, bạn sẽ làm thế nào?' : c.fx) + '</p><div class="opts opts--1" id="fx">' + y.o.map(function (t) { return '<button type="button" class="opt" data-s="f" data-v="' + esc(t) + '" aria-pressed="' + (x.f === t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') : '');
      },
      blocks: function (c, x) { var z = this.one(x); return z ? [{ l: 'Thói quen mình đang rèn', t: z.s.h, big: 1 }, { t: E.K.habit.say(z.v) }, { l: 'Số ngày làm được', dots: x.n || 0 }, { l: 'Điều đã thay đổi', t: x.c }, { l: 'Chỗ khó', t: x.y }, { l: 'Từ tuần sau, mình sẽ', t: x.f }] : []; },
      ok: function (x) { return !!this.one(x) && x.n != null && has(x.c) && has(x.y) && has(x.f); }, need: 'Bạn điền đủ 5 phần của báo cáo nhé.',
      low: function (t) { return t.charAt(0).toLowerCase() + t.slice(1); },
      say: function (c, x) {
        var z = this.one(x), f = this.low(x.f), h = x.y === NB ? '' : 'Những ngày không làm được thường là vì: ' + this.low(x.y) + '.'; if (!this.ok(x)) return '';
        return '<section class="spk1 pgb"><h2>' + esc(c.sp) + '</h2><p class="cap">' + esc(c.sh) + '</p><ol class="ls">' + ['Xin chào mọi người, mình là ' + E.S().name + '.', 'Thói quen mình đang rèn là ' + this.low(z.s.h) + '. ' + E.K.habit.say(z.v), (x.n === 21 ? 'Trong 21 ngày gần đây, ngày nào mình cũng làm.' : x.y === NB ? 'Mình mới bắt đầu được ' + x.n + ' ngày, và chưa bỏ ngày nào.' : 'Trong 21 ngày gần đây, mình làm được ' + x.n + ' ngày.') + ' Điều mình thấy thay đổi: ' + String(x.c).trim().replace(/[.\s]+$/, '') + '.', h, 'Từ tuần sau, mình sẽ ' + (x.y === NB ? '' : 'sửa như sau: ') + f + '. Cảm ơn mọi người đã nghe.'].filter(Boolean).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol><button type="button" class="btn btn--soft" id="tm"><span id="tmt">Bấm giờ 1 phút</span></button></section>';
      }
    };

    if (W.CDKS_LOP2) W.CDKS_LOP2(E, L, { ta: ta, has: has, miss: miss });
    if (W.CDKS_LOP3) W.CDKS_LOP3(E, L, { ta: ta, has: has, miss: miss });

    /* ---------- vẽ ảnh: chạy hai lượt, lượt đầu đo chiều cao, lượt sau vẽ thật ---------- */
    function wrap(g, t, x, y, w, lh) { var l = ''; String(t).split('\n').forEach(function (p) { (/[぀-ヿ一-龯]/.test(p) ? p.split('') : p.split(/ +/).map(function (k) { return k + ' '; })).forEach(function (k) { if (g.measureText(l + k).width > w && l) { g.fillText(l.trim(), x, y); y += lh; l = ''; } l += k; }); g.fillText(l.trim(), x, y); y += lh; l = ''; }); return y; }
    function page(c, n, bl, sig) {
      var cv = D.createElement('canvas'), g = cv.getContext('2d'), F = '"Be Vietnam Pro",sans-serif', I = 'Inter,' + F, J = '"Noto Sans JP","Hiragino Sans",sans-serif';
      function run() {
        var y = 116; g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, cv.height); g.fillStyle = '#fff'; g.fillRect(36, 36, 828, cv.height - 72); g.fillStyle = '#FFC93C'; g.fillRect(36, 36, 828, 20); g.textAlign = 'left';
        g.fillStyle = '#7A5200'; g.font = '700 27px ' + F; g.fillText(c.ses, 84, y); y += 62; g.fillStyle = '#2149A6'; g.font = '800 46px ' + F; y = wrap(g, c.t, 84, y, 732, 58) + 14;
        bl.forEach(function (b) {
          if (b.pic) { var pw = b.cv ? 330 : 380, hh = pw * b.pic.height / b.pic.width; if (hh > 440) { pw = pw * 440 / hh; hh = 440; } g.drawImage(b.pic, 84, y - 26, pw, hh); y += hh + 22; return; }
          if (b.img) { if (sig && sig.width) { g.drawImage(sig, 470, y - 24, 340, 340 * sig.height / sig.width); y += 340 * sig.height / sig.width; } return; }
          if (b.l) { g.fillStyle = '#4A5275'; g.font = '700 26px ' + F; g.fillText(b.l, 84, y); y += 46; }
          if (b.ja) { g.fillStyle = '#18203F'; g.font = '700 33px ' + F; y = wrap(g, b.t, 84, y + 2, 732, 46); g.fillStyle = '#4A5275'; g.font = '400 26px ' + J; y = wrap(g, b.ja, 84, y - 2, 732, 40); g.font = '400 23px ' + J; y = wrap(g, b.yo, 84, y - 4, 732, 36) + 4; }
          if (b.jl) { g.fillStyle = '#18203F'; g.font = '500 29px ' + J; y = wrap(g, b.jl, 84, y + 2, 732, 45); }
          if (b.li) b.li.forEach(function (t, i) { g.fillStyle = '#2C5BC4'; g.beginPath(); g.arc(104, y - 11, 21, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 25px ' + F; g.textAlign = 'center'; g.fillText(i + 1, 104, y - 2); g.textAlign = 'left'; g.fillStyle = '#18203F'; g.font = '600 32px ' + I; y = wrap(g, t, 144, y, 670, 44) + 8; });
          if (b.t && !b.ja) { g.fillStyle = '#18203F'; g.font = (b.big ? '700 39px ' : '500 31px ') + (b.big ? F : I); y = wrap(g, b.t, 84, y, 732, b.big ? 52 : 44); }
          if (b.line && !b.t) { g.strokeStyle = '#CBD3E8'; g.lineWidth = 3; for (var i = 0; i < b.line; i++) { g.beginPath(); g.moveTo(84, y + 14); g.lineTo(816, y + 14); g.stroke(); y += 58; } }
          if (b.bar) { var m = Math.max.apply(null, b.bar.map(function (z) { return z[1] || 0; })) || 1; b.bar.forEach(function (z) { g.fillStyle = '#18203F'; g.font = '600 28px ' + I; g.fillText(z[0], 84, y + 6); g.fillStyle = '#E9F0FC'; g.fillRect(210, y - 24, 470, 40); g.fillStyle = '#2C5BC4'; g.fillRect(210, y - 24, 470 * Math.max(0, z[1] || 0) / m, 40); g.fillStyle = '#18203F'; g.font = '700 30px ' + F; g.fillText(z[1] == null ? '' : String(z[1]).replace('.', ','), 700, y + 6); y += 58; }); }
          if (b.dots != null) { for (i = 0; i < 21; i++) { g.beginPath(); g.arc(106 + i % 7 * 58, y + Math.floor(i / 7) * 54, 21, 0, 7); g.fillStyle = i < b.dots ? '#1E9E5A' : '#E3E7F5'; g.fill(); } g.fillStyle = '#18203F'; g.font = '800 70px ' + F; g.fillText(b.dots + '/21', 540, y + 78); y += 176; }
          y += 24;
        });
        g.fillStyle = '#4A5275'; g.font = '600 25px ' + I; g.fillText((E.S().name || '') + ' · Career Design cho Kỹ sư', 84, y + 26); return y + 96;
      }
      cv.width = 900; cv.height = 40; var h = run(); cv.width = 900; cv.height = Math.ceil(h); run(); return cv.toDataURL('image/png');
    }
    function img(n, cb) {
      var c = C[n], x = box(n), bl = L[c.k].blocks(c, x).filter(function (b) { return b.img || b.cv || b.ph || b.jl || b.t || b.li || b.bar || b.ja || b.line || b.dots != null; }), s = bl.filter(function (b) { return b.img; })[0], m;
      function out() { cb(page(c, n, bl.filter(function (b) { return !(b.cv || b.ph) || b.pic; }), m)); }
      /* ảnh đi kèm: b.cv = trang bìa ở ga 7, b.ph = ảnh học viên chụp */
      function pics(next) {
        var l = bl.filter(function (b) { return b.cv || b.ph; }); (function one() { var b = l.shift(), i; if (!b) { next(); return; } function load(u) { i = new Image(); i.onload = function () { b.pic = i; one(); }; i.onerror = one; i.src = u; } if (b.cv) { if (E.val(7, 'cover')) E.K.cover.png(load); else one(); } else load(b.ph); })();
      }
      function go() { if (!s) { out(); return; } m = new Image(); m.onload = out; m.onerror = function () { m = null; out(); }; m.src = s.img; }
      if (D.fonts && D.fonts.load) Promise.all(['400', '500', '600', '700', '800'].map(function (w) { return D.fonts.load(w + ' 30px ' + (w >= 700 ? '"Be Vietnam Pro"' : 'Inter'), 'Aạđ').catch(function () {}); }).concat(['500', '700'].map(function (w) { return D.fonts.load(w + ' 30px "Noto Sans JP"', 'はジ' + JSON.stringify(bl.map(function (b) { return b.jl || ''; }))).catch(function () {}); }))).then(function () { pics(go); }); else pics(go);
    }
    function page0(c, bl, cb) { function go() { cb(page(c, 0, bl)); } if (D.fonts && D.fonts.load) Promise.all(['500', '600', '700', '800'].map(function (w) { return D.fonts.load(w + ' 30px ' + (w >= 700 ? '"Be Vietnam Pro"' : 'Inter'), 'Aạđ').catch(function () {}); })).then(go); else go(); }
    var TI = 0;
    return {
      card: function (c, bl, cb) { page0(c, bl, cb); }, /* vẽ một trang báo cáo cùng kiểu */
      has: function (n) { return !W.CDKS_CLASS_OFF && !!C[n]; }, ok: function (n) { var x = (d().lop || {})[n]; return !!C[n] && L[C[n].k].ok(x || {}); },
      need: function (n) { return L[C[n].k].need || 'Bạn điền xong phần còn trống nhé.'; },
      h: function (n) {
        var c = C[n], x = box(n), l = L[c.k];
        return '<p class="gk gk--l pgb" id="lpf">' + A.ic('flag', 16) + 'Trước khi đến lớp · ' + esc(c.ses) + '</p><h1>' + esc(c.t) + '</h1>' + l.form(c, x) + '<div class="pgs" id="lpi">' + this.pic(n) + '</div>';
      },
      pic: function (n) { var c = C[n], x = box(n), l = L[c.k]; return l.ok(x) ? (l.say ? l.say(c, x) : '') + '<h2 class="pgb">Trang của bạn</h2><img class="cardimg" id="li" alt="' + esc(c.t) + '"><a class="btn btn--soft" id="ld" download="' + (n === 5 ? 'bao-cao-thoi-quen' : 'mang-len-lop-ga-' + n) + '.png">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh. Bạn cũng có thể mở trang này ngay tại lớp.</p>' : ''; },
      w: function (n, ch) {
        var c = C[n], x = box(n), l = L[c.k], me = this, T = 0; W.clearInterval(TI);
        function shot() { if (q('#li')) img(n, function (u) { if (q('#li')) { q('#li').src = u; q('#ld').href = u; } }); }
        function tm() { on(q('#tm'), 'click', function () { var t = 60; W.clearInterval(TI); q('#tmt').textContent = 'Còn 60 giây'; TI = W.setInterval(function () { t--; if (!q('#tmt')) { W.clearInterval(TI); return; } q('#tmt').textContent = t > 0 ? 'Còn ' + t + ' giây' : 'Hết 1 phút. Bấm để nói lại'; if (t <= 0) { W.clearInterval(TI); E.snd('chime'); } }, 1000); }); }
        function up() { E.save(); ch(); W.clearTimeout(T); T = W.setTimeout(function () { if (!q('#lpi')) return; W.clearInterval(TI); q('#lpi').innerHTML = me.pic(n); shot(); tm(); ch(); }, 500); }
        each('[data-f]', 'input', function (b) { x[b.getAttribute('data-f')] = b.value; up(); });
        each('[data-c]', 'change', function (b) { x[b.getAttribute('data-c')] = +b.checked; up(); });
        each('[data-s]', 'click', function (b) { var k = b.getAttribute('data-s'); if (k === 'y' && x.y !== b.getAttribute('data-v')) x.f = null; x[k] = b.getAttribute('data-v'); E.save(); E.draw(1); if (k === 'y') E.show('#fx'); });
        each('[data-dd]', 'click', function (b) { var o = x.n; x.n = +b.getAttribute('data-dd'); if (o == null || (o === 21) !== (x.n === 21) || (o === 0) !== (x.n === 0)) { if (o === 21) x.y = x.f = null; E.save(); E.draw(1); return; } q('#dyn').textContent = x.n + '/21 ngày'; qa('#dyd button').forEach(function (e, i) { e.classList.toggle('on', i < x.n); }); q('.dy__0').setAttribute('aria-pressed', x.n === 0); up(); });
        if (l.w) l.w(x, function () { E.save(); E.draw(1); });
        shot(); tm();
      }
    };
  };
})(window, document);
