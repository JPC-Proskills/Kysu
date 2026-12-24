/* =========================================================
   CDKS · CÁCH CHƠI CỦA GÓC KỸ NĂNG, MÀN THÓI QUEN, TRANG MANG LÊN LỚP (kinds-skill.js) — ES5, nạp trước engine.js, từ bản 0.17.0.
   strict = đoán chuyện rồi phân loại (ga 1) · plan3 = xếp 3 việc, có việc gấp chen vào (ga 2) · room = tìm chỗ chưa ổn trong hình (ga 3)
   worry = lật thẻ, đổi nỗi lo thành câu hỏi (ga 4) · yoshi = bấm nút 2 lượt, so số lần nhầm (ga 5) · habit = thói quen, nối Shin-routine khi ở trên Oden Hub.
   W.CDKS_LOP = trang Mang lên lớp và ảnh của trang đó. Chữ nằm ở content-skill.js.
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
    function to(sel) { var e = q(sel); if (e) e.scrollIntoView({ block: 'start', behavior: E.RM ? 'auto' : 'smooth' }); }
    function src(l) { l = !l ? [] : typeof l[0] === 'string' ? [l] : l; return l.length ? '<p class="cap">Nguồn: ' + l.map(function (x) { return '<a target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }).join('; ') + '.</p>' : ''; }
    function tag() { return '<p class="gk">' + A.ic('gear', 16) + 'Góc kỹ năng</p>'; }

    /* ---------- ga 1: đoán 2 câu trong chuyện thật, rồi phân loại 6 tình huống ---------- */
    K.strict = {
      h: function (s) {
        var x = get(s), g = x.g || [], n = g.length, c = x.c || [], m = c.length, me = this, all = m === s.c.length;
        return tag() + head(s) + s.g.slice(0, n + 1).map(function (z, i) {
          var v = g[i]; return '<section class="gs1" id="gs' + i + '"><p class="lt">' + esc(z.q) + '</p><div class="opts opts--1">' + z.o.map(function (o, k) { return '<button type="button" class="opt' + (v == null ? '' : k === z.ok ? ' yes' : k === v ? ' non' : ' oth') + '" data-g="' + k + '"' + (v == null ? '' : ' disabled') + '>' + esc(o) + '</button>'; }).join('') + '</div>' +
            (v == null ? '' : '<blockquote class="gqt"><small>' + (v === z.ok ? 'Bạn đoán đúng rồi.' : 'Chuyện thật thì khác.') + ' Ông Fukui kể:</small><p lang="ja">「' + esc(z.ja) + '」</p><p>' + esc(z.vi) + '</p></blockquote>') + '</section>';
        }).join('') + (n < s.g.length ? '' : E.voiceH(s.end) + shinSay(s.why) + '<section class="srt" id="srt"><h2>' + esc(s.st) + '</h2>' + (all ? '' : '<p class="cap">' + esc(s.sp) + '</p>') + (m ? '<div class="srt__r" id="srr">' + me.fb(s, c, m - 1) + '</div>' : '') +
          (all ? '<div class="srt__e">' + [0, 1].map(function (k) { return '<div class="k' + k + '"><b>' + esc(s.l[k]) + '</b><ul>' + s.c.filter(function (z) { return z[2] === k; }).map(function (z) { return '<li>' + esc(z[1]) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div><p class="cap">Bạn phân loại đúng ' + s.c.filter(function (z, i) { return c[i] === z[2]; }).length + '/' + s.c.length + ' tình huống.</p>' + shinSay(s.after, 'proud') + src(s.src) + btn('re', 'Phân loại lại', 'btn--link') :
            '<div class="srt__s"><article class="srt__c" id="sc">' + A.pic(s.c[m][0], 46) + '<p>' + esc(s.c[m][1]) + '</p><small>' + (m + 1) + '/' + s.c.length + '</small></article></div><div class="row srt__b">' + [0, 1].map(function (k) { return '<button type="button" class="btn btn--soft btn--s k' + k + '" data-c="' + k + '">' + esc(s.l[k]) + '</button>'; }).join('') + '</div>') + '</section>');
      },
      fb: function (s, c, i) { var z = s.c[i], ok = c[i] === z[2]; return '<div class="qbox' + (ok ? ' qbox--y' : ' qbox--n') + '"><small>' + esc(z[1]) + '</small><p><b>' + esc(s.l[z[2]]) + '.</b> ' + esc(z[3]) + '</p></div>'; },
      w: function (s) {
        var x = get(s), c;
        each('[data-g]', 'click', function (b) { (x.g = x.g || []).push(+b.getAttribute('data-g')); redo(); to('#gs' + (x.g.length - 1) + ' .gqt'); });
        function put(k) { (x.c = x.c || []).push(k); redo(); to('#srt'); }
        each('[data-c]', 'click', function (b) { put(+b.getAttribute('data-c')); });
        c = q('#sc'); if (c) E.drag(c, { lockY: 1, move: function (a, b, dx) { c.classList.toggle('l', dx < -50); c.classList.toggle('r', dx > 50); }, done: function (a, b, dx) { c.classList.remove('l', 'r'); if (Math.abs(dx) > 70) { put(dx > 0 ? 1 : 0); return 1; } } });
        on(q('#re'), 'click', function () { x.c = []; redo(); to('#srt'); });
      },
      ok: function (s) { var x = get(s); return (x.g || []).length === s.g.length && (x.c || []).length === s.c.length; }
    };

    /* ---------- ga 2: chọn 3 việc theo thứ tự, xem giờ xong so với hạn, rồi xử lý việc gấp ---------- */
    K.plan3 = {
      line: function (s, l) { var t = 480; return l.map(function (v) { var z = E.find(s.t, v), a = t; t += z.m; return { z: z, a: a, b: t, late: !!z.by && t > z.by }; }); },
      h: function (s) {
        var x = get(s), l = x.l || [], L = this.line(s, l), nd = s.t.filter(function (z) { return z.by; }), mis = nd.filter(function (z) { return l.indexOf(z.v) < 0; }), lt = L.filter(function (y) { return y.late; }), good = !mis.length && !lt.length, u = s.ur;
        return tag() + head(s) + (x.r ? '<ol class="pln" id="pln">' + L.map(function (y) { return '<li class="' + (y.late ? 'no' : y.z.by ? 'ok' : '') + '"><b>' + hm(y.a) + ' đến ' + hm(y.b) + '</b><p>' + esc(y.z.t) + '<small>' + (y.late ? 'Trễ hạn. ' : y.z.by ? 'Kịp hạn. ' : '') + esc(y.z.bt) + '</small></p></li>'; }).join('') + '</ol>' +
          (good ? '' : '<div class="qbox qbox--n"><small>Đến 11 giờ thì chuyện gì xảy ra?</small>' + mis.concat(lt.map(function (y) { return y.z; })).map(function (z) { return '<p>' + esc(z.x) + '</p>'; }).join('') + '</div>') + shinSay(good ? s.good : mis.length ? s.bad : s.late, good ? 'proud' : 'think') + btn('re', 'Xếp lại 3 việc', good ? 'btn--link' : 'btn--soft') +
          (good || x.n > 1 || x.u != null ? (x.go || x.u != null ? '<section class="urg" id="urg"><small>' + A.ic('phone', 16) + esc(u.h) + '</small><p class="urg__t">“' + esc(u.t) + '”</p><p>' + esc(u.now) + '</p><div class="opts opts--1">' + u.o.map(function (o, i) { var sel = x.u === i; return '<button type="button" class="opt' + (sel ? (o[1] ? ' yes' : ' non') : '') + '" data-u="' + i + '" aria-pressed="' + sel + '">' + esc(o[0]) + '</button>' + (sel ? '<p class="urg__r">' + esc(o[2]) + '</p>' : ''); }).join('') + '</div></section>' + (x.u == null ? '' : shinSay(s.after, 'proud') + this.wd(s)) : btn('gu', 'Đi tiếp đến 8 giờ 40', 'btn--go')) : '') :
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
      },
      ok: function (s) { var x = get(s); return x.r && x.u != null; }
    };

    /* ---------- ga 3: hình phòng chờ, bấm vào chỗ chưa ổn; xong thì xếp 4 việc theo giờ ---------- */
    K.room = {
      art: function (f) {
        function F(i, a, b) { return f[i] ? b : a; }
        return '<svg viewBox="0 0 320 240" aria-hidden="true"><rect width="320" height="240" fill="#EEF2FB"/><rect y="186" width="320" height="54" fill="#D5DDF0"/><path d="M0 186h320" stroke="#B9C5E2" stroke-width="3"/>' +
          '<rect x="198" y="20" width="96" height="70" rx="4" fill="#fff" stroke="#B9C5E2" stroke-width="3"/><path d="M246 20v70M198 55h96" stroke="#B9C5E2" stroke-width="3"/><path d="M200 78q20-18 44 4v6h-44zM248 72q22-14 44 6v10h-44z" fill="#BFE3CC"/>' +
          /* đồng hồ: 9:25 (vào quá sớm), sửa xong thì 9:57 */
          '<circle cx="158" cy="30" r="22" fill="#fff" stroke="#4A5275" stroke-width="4"/>' + F(0, '<path d="M158 30L144.300 27" stroke="#18203F" stroke-width="4" stroke-linecap="round"/><path d="M158 30L166.500 44.700" stroke="#C2402C" stroke-width="3" stroke-linecap="round"/>', '<path d="M158 30L145.700 23.300" stroke="#18203F" stroke-width="4" stroke-linecap="round"/><path d="M158 30L152.700 13.800" stroke="#1E9E5A" stroke-width="3" stroke-linecap="round"/>') +
          '<rect x="72" y="26" width="58" height="34" rx="4" fill="#2C5BC4"/><text x="101" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">面接</text><text x="101" y="54" text-anchor="middle" font-size="10" fill="#fff">10:00</text>' +
          '<path d="M12 112h22l-4 26H16z" fill="#C98A4B"/><path d="M23 112q-16-20-14-40 12 8 14 30 0-30 10-46 8 22-6 50" fill="#3E9A68"/>' +
          /* bàn */
          '<rect x="2" y="168" width="124" height="9" rx="3" fill="#A8753F"/><path d="M14 177v44M114 177v44" stroke="#8A5A2B" stroke-width="6"/>' +
          F(4, '<g transform="rotate(-7 18 158)"><path d="M6 146h24l-2 22H8z" fill="#fff" stroke="#A9B8DA" stroke-width="2"/><path d="M30 146l-8 1 7 7z" fill="#C8D2EA"/><path d="M11 153h12M11 158h9" stroke="#A9B8DA" stroke-width="2"/><circle cx="20" cy="162" r="4" fill="#C9A878" opacity=".6"/></g>', '<rect x="4" y="150" width="30" height="18" rx="2" fill="#2C5BC4"/><path d="M9 156h18" stroke="#fff" stroke-width="3"/>') +
          F(2, '<rect x="50" y="150" width="17" height="18" rx="3" fill="#18203F"/><rect x="52.500" y="153" width="12" height="11" fill="#7FE0B0"/><path d="M45 148q-4 6 0 12M72 148q4 6 0 12M41 145q-6 9 0 18M76 145q6 9 0 18" stroke="#E5842A" stroke-width="2.600" fill="none" stroke-linecap="round"/>', '') +
          F(3, '<rect x="84" y="156" width="22" height="12" rx="2" fill="#C8442F"/><path d="M84 160h22" stroke="#fff" stroke-width="2"/><path d="M110 150h11l-2 18h-7z" fill="#F4DCAB"/><path d="M115 150l3-10" stroke="#8A5A2B" stroke-width="2"/>', '') +
          /* hai ghế */
          '<path d="M136 176h62v8h-62zM142 184v38M192 184v38M232 176h72v8h-72zM240 184v38M296 184v38" fill="#6E7BA6" stroke="#6E7BA6" stroke-width="4"/><path d="M140 120v56M300 120v56" stroke="#6E7BA6" stroke-width="7" stroke-linecap="round"/>' +
          /* người ngồi chờ */
          '<path d="M152 176v-36q0-20 22-20t22 20v36z" fill="#2A3A6B"/><path d="M168 121l6 14 6-14z" fill="#fff"/><path d="M174 126l3 5-3 14-3-14z" fill="#C2402C"/><circle cx="174" cy="103" r="15" fill="#FCE0C4"/><path d="M159 103q-2-19 15-19t15 19q-5-9-15-9t-15 9z" fill="#2A2118"/><path d="M168 105h.01M180 105h.01" stroke="#2A2118" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M152 170h42v14h-8v32h-12v-30h-6v30h-12v-34q0-6-4-12z" fill="#1D294F"/><path d="M155 140q-4 16 10 20M193 140q4 16-10 20" stroke="#24335F" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M160 146l14 4 14-4v16l-14 4-14-4z" fill="#FFC93C"/><path d="M174 150v16" stroke="#B57D05" stroke-width="2"/>' +
          F(5, '<path d="M146 214h20v11h-26q0-7 6-11zM174 214h14q10 3 10 11h-24z" fill="#4A3524"/><path d="M144 222h10M184 222h12" stroke="#A98352" stroke-width="4" stroke-linecap="round"/><path d="M154 214q-8-8-10 2M156 215q4-9 10-3" stroke="#fff" stroke-width="2.200" fill="none"/>', '<path d="M146 214h20v11h-26q0-7 6-11zM174 214h14q10 3 10 11h-24z" fill="#18203F"/><path d="M152 217h8M180 217h8" stroke="#fff" stroke-width="2"/>') +
          '<rect x="104" y="196" width="32" height="28" rx="4" fill="#7A4A25"/><path d="M113 196v-5h14v5" stroke="#5A3418" stroke-width="3" fill="none"/><path d="M104 208h32" stroke="#5A3418" stroke-width="2"/>' +
          F(1, '<path d="M236 176q-2-16 14-20 12-8 26 0 22 2 24 14 8 12-2 26-6 10-12-4-8 14-18-2-16 8-22-4-10 2-10-10z" fill="#B98B5E"/><path d="M252 158q10 12 8 22M280 160q-4 10 4 24" stroke="#8C6239" stroke-width="3" fill="none"/>', '<path d="M152 160h44v11h-44z" fill="#B98B5E"/><path d="M152 165h44" stroke="#8C6239" stroke-width="2"/>') + '</svg>';
      },
      h: function (s) {
        var x = get(s), f = x.f || {}, bad = s.s.filter(function (z) { return z[6]; }).length, n = s.s.filter(function (z, i) { return z[6] && f[i]; }).length, u = E.U(), z = u.k == null ? null : s.s[u.k], all = n === bad, o = x.o || [], me = this, fin = all && o.length === s.o.length;
        return tag() + head(s) + '<div class="rom" role="group" aria-label="Phòng chờ phỏng vấn">' + this.art(f) + s.s.map(function (y, i) { return '<button type="button" class="' + (f[i] ? (y[6] ? 'fx' : 'fn') : '') + (u.k === i ? ' at' : '') + '" data-k="' + i + '" style="left:' + y[2] + '%;top:' + y[3] + '%;width:' + y[4] + '%;height:' + y[5] + '%" aria-label="' + esc(y[1]) + '">' + (f[i] ? A.ic('check', 14) : '') + '</button>'; }).join('') + '</div><p class="rom__n" role="status">Đã tìm được <b>' + n + '/' + bad + '</b> chỗ</p>' +
          (z ? '<div class="qbox' + (z[6] ? '' : ' qbox--y') + '" id="rq"><small>' + esc(z[1]) + '</small><p>' + esc(z[7]) + '</p></div>' : '') + (all || !x.m ? '' : btn('hi', 'Gợi ý một chỗ', 'btn--link')) +
          (all ? '<section id="ro"><h2>' + esc(s.ot) + '</h2><p class="cap">' + esc(s.op) + '</p><div class="opts opts--1 ord">' + (fin ? s.o.map(function (z, i) { return i; }) : s.sh).map(function (i) { var k = o.indexOf(i); return '<button type="button" class="opt" data-o="' + i + '"' + (k >= 0 ? ' disabled' : '') + '><i>' + (k >= 0 ? s.o[k][1] : '') + '</i><span>' + esc(s.o[i][0]) + '</span></button>'; }).join('') + '</div></section>' : '') + (fin ? shinSay(s.after, 'proud') + E.word(this.nm(s.word)) + src(s.src) : '');
      },
      nm: function (w) { var n = E.S().name || '', o = {}, k; for (k in w) o[k] = w[k].replace(/\[Tên\]/g, n); return o; },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-k]', 'click', function (b) { var i = +b.getAttribute('data-k'); (x.f = x.f || {})[i] = 1; x.m = 1; u.k = i; redo(s.s.every(function (z, j) { return !z[6] || x.f[j]; }) && !(x.o || []).length ? '#ro' : '#rq'); });
        on(q('#hi'), 'click', function () { var i, e; for (i = 0; i < s.s.length; i++) if (s.s[i][6] && !x.f[i]) { e = q('[data-k="' + i + '"]'); e.classList.add('hint'); e.scrollIntoView({ block: 'center', behavior: E.RM ? 'auto' : 'smooth' }); return; } });
        each('[data-o]', 'click', function (b) { var i = +b.getAttribute('data-o'), o = x.o || (x.o = []); if (i !== o.length) { b.classList.remove('sh'); void b.offsetWidth; b.classList.add('sh'); E.say('Chưa đến lượt việc này. Bạn thử nghĩ xem việc nào phải xong trước đó nhé.'); return; } o.push(i); redo(o.length === s.o.length ? '.shin' : ''); });
      },
      ok: function (s) { return (get(s).o || []).length === s.o.length; }
    };

    /* ---------- ga 4: lật thẻ nỗi lo, chọn câu hỏi, chọn người để hỏi. Lưu x.q[thẻ] = người, x.k = thẻ mang lên lớp, x.t = câu đã sửa ---------- */
    K.worry = {
      one: function (s, x) { var z = E.find(s.c, x.k); return z ? { t: z.t, q: x.t || this.best(z), w: s.who[x.q[x.k]][0] } : null; },
      best: function (z) { return z.o.filter(function (o) { return o[1]; })[0][0]; },
      h: function (s) {
        var x = get(s), Q = x.q || {}, u = E.U(), op = E.find(s.c, u.c), n = Object.keys(Q).length, me = this;
        return tag() + head(s) + '<div class="wrs">' + s.c.map(function (z) { var o = u.c === z.v, dn = Q[z.v]; return '<button type="button" class="wr' + (o ? ' on' : '') + (dn ? ' dn' : '') + '" data-w="' + z.v + '" aria-expanded="' + o + '"><span class="wr__i"><span class="wr__f">' + A.pic(z.pic, 44) + '<b>' + esc(z.t) + '</b></span><span class="wr__k">' + (dn ? A.ic('check', 18) + '<b>' + esc(me.best(z)) + '</b>' : '<b>Bạn chọn câu hỏi ở dưới nhé</b>') + '</span></span></button>'; }).join('') + '</div>' + src(s.src) +
          (op ? '<section class="wrq" id="wq"><p class="lt">' + esc(op.t) + '. Câu nào giúp bạn biết phải làm gì tiếp theo?</p><div class="opts opts--1">' + op.o.map(function (o, i) { var sel = u.a === i; return '<button type="button" class="opt' + (sel ? (o[1] ? ' yes' : ' non') : '') + '" data-a="' + i + '">“' + esc(o[0]) + '”</button>' + (sel ? '<p class="urg__r">' + esc(o[2]) + '</p>' : ''); }).join('') + '</div>' +
            (u.a != null && op.o[u.a][1] ? '<p class="lt" id="ww">Bạn nên hỏi ai?</p><div class="pick pick--w">' + Object.keys(s.who).map(function (k) { return '<button type="button" class="pk" data-p="' + k + '">' + A.pic(s.who[k][1]) + '<b>' + esc(s.who[k][0]) + '</b></button>'; }).join('') + '</div>' : '') + '</section>' : '') +
          (n >= 2 && !op ? '<section id="wk"><h2>' + esc(s.keep) + '</h2><p class="cap">' + esc(s.kp) + '</p><div class="opts opts--1">' + s.c.filter(function (z) { return Q[z.v]; }).map(function (z) { return '<button type="button" class="opt" data-m="' + z.v + '" aria-pressed="' + (x.k === z.v) + '">' + esc(me.best(z)) + '<small> Hỏi: ' + esc(s.who[Q[z.v]][0]) + '</small></button>'; }).join('') + '</div>' + (x.k ? '<textarea id="wt" rows="3" maxlength="200" aria-label="Câu hỏi của bạn">' + esc(x.t) + '</textarea>' + shinSay(s.after, 'proud') : '') + '</section>' : n === 1 && !op ? '<p class="lt c">Bạn lật thêm một thẻ nữa nhé.</p>' : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-w]', 'click', function (b) { var v = b.getAttribute('data-w'); u.a = null; u.c = u.c === v ? null : v; E.draw(1); if (u.c) to('#wq'); });
        each('[data-a]', 'click', function (b) { u.a = +b.getAttribute('data-a'); E.draw(1); E.show(E.find(s.c, u.c).o[u.a][1] ? '.pick--w' : '.urg__r'); });
        each('[data-p]', 'click', function (b) {
          var k = b.getAttribute('data-p'), z = E.find(s.c, u.c); if (z.w.indexOf(k) < 0) { E.say('Người này khó trả lời câu này cho rõ. Bạn chọn người biết việc này hơn nhé.'); b.disabled = true; return; }
          (x.q = x.q || {})[u.c] = k; u.c = u.a = null; redo(); to(Object.keys(x.q).length >= 2 ? '#wk' : '.wrs');
        });
        each('[data-m]', 'click', function (b) { x.k = b.getAttribute('data-m'); x.t = K.worry.best(E.find(s.c, x.k)); redo('#wt'); });
        on(q('#wt'), 'input', function () { x.t = this.value; E.save(); E.nav(); });
      },
      ok: function (s) { var x = get(s); return !!x.k && !!(x.t || '').trim(); },
      val: function (s, x) { var o = this.one(s, x); return o ? 'Nỗi lo: ' + o.t + '\nCâu hỏi: ' + o.q + '\nSẽ hỏi: ' + o.w : ''; }
    };

    /* ---------- ga 5: hai lượt, 8 lệnh mỗi lượt. Lượt 1 có giới hạn giờ, lượt 2 phải chạm bảng lệnh trước. Lưu x.r = [[nhầm, giây], [nhầm, giây]] ---------- */
    var YT = 0; /* đồng hồ của lượt đang chơi */
    K.yoshi = {
      mk: function () { var p = [['6', '9'], ['1', '7'], ['3', '8'], ['2', '5']], l = [], i, a, o, t; for (i = 0; i < 8; i++) { a = p[i % 4]; o = [[a[0], 'MỞ'], [a[0], 'ĐÓNG'], [a[1], 'MỞ'], [a[1], 'ĐÓNG']].sort(function () { return Math.random() - .5; }); t = o[Math.floor(Math.random() * 4)]; l.push({ o: o, t: t }); } return l.sort(function () { return Math.random() - .5; }); },
      h: function (s) {
        var x = get(s), r = x.r || [], u = E.U(), g = u.g, z, i = r.length, two = r.length > 1;
        if (g) {
          z = g.l[g.i]; return tag() + '<h1>' + esc(s.r[g.r][0]) + '</h1><div class="yo yo--' + (g.r ? 'b' : 'a') + (g.p ? ' yo--p' : '') + '"><div class="yo__t"><span>Lệnh ' + (g.i + 1) + '/8</span><span>Nhầm: ' + g.e + '</span></div><' + (g.r && !g.p ? 'button type="button" id="yp"' : 'div') + ' class="yo__b"><small>' + (g.r ? (g.p ? 'Bạn đã chỉ và đọc. Bây giờ bấm nút.' : 'Chạm vào đây và đọc to') : 'Lệnh') + '</small><b>' + z.t[1] + ' van ' + z.t[0] + '</b>' + (g.p ? '<em lang="ja">よし!</em>' : '') + '</' + (g.r && !g.p ? 'button' : 'div') + '>' + (g.r || x.slow ? '' : '<div class="yo__k"><i id="yk"></i></div>') + '<div class="yo__g">' + z.o.map(function (o, k) { return '<button type="button" data-y="' + k + '"' + (g.r && !g.p ? ' disabled' : '') + '><b>' + o[0] + '</b><span>' + o[1] + '</span></button>'; }).join('') + '</div></div>';
        }
        return tag() + head(s) + s.r.map(function (y, k) { var v = r[k]; return '<div class="yr1' + (v ? ' dn' : k === i ? ' cu' : '') + '"><i>' + (v ? A.ic('check', 18) : k + 1) + '</i><div><b>' + esc(y[0]) + '</b><p>' + (v ? 'Bấm nhầm ' + v[0] + '/8 lần, mất ' + v[1] + ' giây.' : esc(y[1])) + '</p></div></div>'; }).join('') +
          (two ? this.cmp(s, r) + btn('re', 'Chơi lại cả 2 lượt', 'btn--link') : btn('go', i ? 'Bắt đầu lượt 2' : 'Bắt đầu lượt 1', 'btn--go') + (i ? '' : '<label class="ck1"><input type="checkbox" id="sl"' + (x.slow ? ' checked' : '') + '><span>Chơi lượt 1 không tính giờ</span></label>'));
      },
      cmp: function (s, r) {
        var a = r[0], b = r[1], t = b[0] < a[0] ? 'Lượt 2 bạn nhầm ít hơn ' + (a[0] - b[0]) + ' lần.' : a[0] === b[0] ? (a[0] ? 'Hai lượt bạn nhầm bằng nhau.' : 'Cả hai lượt bạn đều không nhầm lần nào. Bạn tập trung rất tốt!') : 'Lượt 2 bạn nhầm nhiều hơn. Trò chơi ngắn nên có khi như vậy.', m = Math.round((b[1] - a[1]) / 8 * 10) / 10;
        return '<div id="yc">' + shinSay(t + (m > 0 ? ' Mỗi lệnh chỉ lâu thêm khoảng ' + String(m).replace('.', ',') + ' giây.' : '') + ' Bây giờ bạn xem kết quả của thí nghiệm thật nhé.', b[0] <= a[0] ? 'proud' : 'think') + '</div>' + E.chart(s.ch) + src(s.src) + '<h2>' + esc(s.ut) + '</h2><ul class="yu">' + s.use.map(function (u) { return '<li>' + A.pic(u[0], 40) + '<div><b>' + esc(u[1]) + '</b><p>' + esc(u[2]) + '</p></div></li>'; }).join('') + '</ul>' + shinSay(s.after) + E.word(s.word);
      },
      w: function (s) {
        var x = get(s), u = E.U(), me = this, g = u.g;
        W.clearTimeout(YT);
        function step(ok) { g.e += ok ? 0 : 1; g.i++; g.p = 0; if (g.i < 8) { E.draw(1); return; } (x.r = x.r || [])[g.r] = [g.e, Math.round((Date.now() - g.t0) / 1000)]; u.g = null; E.save(); E.draw(1); if (g.r) to('#yc'); else W.scrollTo(0, 0); }
        on(q('#sl'), 'change', function () { x.slow = +this.checked; E.save(); });
        on(q('#go'), 'click', function () { u.g = { r: (x.r || []).length, i: 0, e: 0, p: 0, l: me.mk(), t0: Date.now() }; E.draw(1); W.scrollTo(0, 0); });
        on(q('#re'), 'click', function () { x.r = []; E.save(); E.draw(1); W.scrollTo(0, 0); });
        if (!g) return;
        on(q('#yp'), 'click', function () { g.p = 1; E.draw(1); });
        each('[data-y]', 'click', function (b) { var o = g.l[g.i].o[+b.getAttribute('data-y')], ok = o === g.l[g.i].t; W.clearTimeout(YT); b.className = ok ? 'yes' : 'non'; qa('[data-y]').forEach(function (e) { e.disabled = true; }); W.setTimeout(function () { if (E.U() === u && u.g === g) step(ok); }, 240); });
        if (!g.r && !x.slow) { var k = q('#yk'); k.style.transitionDuration = '2500ms'; void k.offsetWidth; k.style.width = '0'; YT = W.setTimeout(function () { if (E.U() === u && u.g === g) step(0); }, 2500); }
      },
      ok: function (s) { return !E.U().g && (get(s).r || []).length > 1; }
    };

    /* ---------- thói quen: vì sao cần, câu "Khi…, tôi sẽ…", rồi rèn ngay hoặc để sau. Lưu { w, a, go, n: ga, id, t0 } ---------- */
    K.habit = {
      ph: function () { return W.PS && W.PS.routineOn && W.PS.routineOn(); },
      say: function (x) { return 'Khi ' + x.w + ', tôi sẽ ' + x.a + '.'; },
      hub: function (s, x) {
        if (!x.go) return '';
        return this.ph() ? '<a class="btn btn--soft" href="' + esc(s.id ? W.PS.routineURL(s.id, 'cdks') : W.PS.url('routine/index.html')) + '">Đánh dấu mỗi ngày trong Shin-routine</a>' : '<p class="tip">Bạn đánh dấu thói quen này mỗi ngày trong Shin-routine trên Oden Hub. ' + (s.id ? 'Tên thẻ là “' + esc(s.h) + '”.' : 'Bạn chọn mẫu “' + esc(s.h) + '”.') + '</p>';
      },
      h: function (s) {
        var x = get(s), full = x.w && x.a, me = this;
        function chips(k, l) { return '<div class="hbc">' + l.map(function (t, i) { return '<button type="button" class="cp" data-h="' + k + '" data-i="' + i + '" aria-pressed="' + (x[k] === t) + '">' + esc(t) + '</button>'; }).join('') + '</div><input type="text" maxlength="90" data-hi="' + k + '" value="' + esc(l.indexOf(x[k]) < 0 ? x[k] : '') + '" placeholder="Hoặc bạn tự viết" aria-label="' + (k === 'w' ? 'Khi nào' : 'Sẽ làm gì') + '">'; }
        return '<p class="gk gk--h">' + A.ic('check', 16) + 'Thói quen của ga ' + s.ga + '</p><div class="hbt">' + A.pic(s.ic, 64) + '<h1>' + esc(s.h) + '</h1></div>' + (s.p ? '<p class="p">' + esc(s.p) + '</p>' : '') + '<h2>Vì sao kỹ sư cần thói quen này?</h2>' + s.why.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
          '<div class="hbf"><p class="lt">Khi…</p>' + chips('w', s.w) + '<p class="lt">Tôi sẽ…</p>' + chips('a', s.a) + '</div>' +
          '<figure class="hbs' + (full ? '' : ' off') + '" id="hs"><figcaption>Công thức của ' + esc(E.S().name || 'bạn') + '</figcaption><p id="hp">' + (full ? esc(this.say(x)) : 'Khi …, tôi sẽ …') + '</p></figure><div id="hg">' + this.go(s, x) + '</div>';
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

  /* ================= trang Mang lên lớp =================
     Mỗi kiểu trang có form (phần học viên điền), blocks (nội dung đưa vào ảnh), ok (đã đủ để mang đi chưa). Bài lưu ở S.d.lop[ga]. */
  W.CDKS_LOP = function (E) {
    var A = E.A, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, C = W.CDKS_CLASS, L = {};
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
    /* ga 3: ba câu hỏi bằng tiếng Nhật, đánh dấu câu đã đọc trôi chảy */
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
      hb: function () { return [1, 2, 3, 4, 5].map(function (n) { var k = 'hb' + n, v = d()[k]; return v && v.go ? { k: k, v: v, s: E.stepOf(n, k) } : null; }).filter(Boolean); },
      one: function (x) { return this.hb().filter(function (z) { return z.k === x.h; })[0]; },
      form: function (c, x) {
        var l = this.hb(), z, i, dots = '', y = E.find(c.h.map(function (o) { return { v: o[0], o: o[1] }; }), x.y); if (!l.length) return '<p class="tip">' + esc(c.none) + '</p>' + miss('Mở thói quen “Chuẩn bị cho ngày mai”', '#/1/8');
        if (!this.one(x)) x.h = l.length === 1 ? l[0].k : null; z = this.one(x);
        for (i = 1; i <= 21; i++) dots += '<i class="' + (x.n >= i ? 'on' : '') + '"></i>';
        return '<p class="lt">' + esc(c.pick) + '</p><div class="opts opts--1">' + l.map(function (o) { return '<button type="button" class="opt opt--i" data-s="h" data-v="' + o.k + '" aria-pressed="' + (x.h === o.k) + '">' + A.pic(o.s.ic, 38) + '<span>' + esc(o.s.h) + '<small>' + esc(E.K.habit.say(o.v)) + '</small></span></button>'; }).join('') + '</div>' +
          (z ? '<p class="lt">' + esc(c.days) + '</p><div class="dy"><b id="dyn">' + (x.n == null ? 'Bạn kéo thanh ở dưới' : x.n + '/21 ngày') + '</b><div class="dy__d" id="dyd" aria-hidden="true">' + dots + '</div><input type="range" min="0" max="21" value="' + (x.n || 0) + '" id="dyr" aria-label="Số ngày làm được"></div><p class="cap">' + esc(c.dn) + '</p>' + ta('c', c.ch, x.c, c.cp) +
            '<p class="lt">' + esc(c.hd) + '</p><div class="hbc">' + c.h.map(function (o) { return '<button type="button" class="cp" data-s="y" data-v="' + esc(o[0]) + '" aria-pressed="' + (x.y === o[0]) + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>' +
            (y ? '<p class="lt">' + esc(c.fx) + '</p><div class="opts opts--1" id="fx">' + y.o.map(function (t) { return '<button type="button" class="opt" data-s="f" data-v="' + esc(t) + '" aria-pressed="' + (x.f === t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') : '');
      },
      blocks: function (c, x) { var z = this.one(x); return z ? [{ l: 'Thói quen mình đang rèn', t: z.s.h, big: 1 }, { t: E.K.habit.say(z.v) }, { l: 'Số ngày làm được', dots: x.n || 0 }, { l: 'Điều đã thay đổi', t: x.c }, { l: 'Chỗ khó', t: x.y }, { l: 'Từ tuần sau, mình sẽ', t: x.f }] : []; },
      ok: function (x) { return !!this.one(x) && x.n != null && has(x.c) && has(x.y) && has(x.f); }, need: 'Bạn điền đủ 5 phần của báo cáo nhé.',
      low: function (t) { return t.charAt(0).toLowerCase() + t.slice(1); },
      say: function (c, x) {
        var z = this.one(x), f = this.low(x.f), h = x.y === 'Mình không bỏ ngày nào' ? 'Trong thời gian đó, mình không bỏ ngày nào.' : 'Những ngày không làm được thường là vì: ' + this.low(x.y) + '.'; if (!this.ok(x)) return '';
        return '<section class="spk1"><h2>' + esc(c.sp) + '</h2><p class="cap">' + esc(c.sh) + '</p><ol class="ls">' + ['Xin chào mọi người, mình là ' + E.S().name + '.', 'Thói quen mình đang rèn là ' + this.low(z.s.h) + '. ' + E.K.habit.say(z.v), 'Trong 21 ngày gần đây, mình làm được ' + x.n + ' ngày. Điều mình thấy thay đổi: ' + x.c, h, 'Từ tuần sau, mình sẽ sửa như sau: ' + f + '. Cảm ơn mọi người đã nghe.'].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol><button type="button" class="btn btn--soft" id="tm"><span id="tmt">Bấm giờ 1 phút</span></button></section>';
      }
    };

    /* ---------- vẽ ảnh: chạy hai lượt, lượt đầu đo chiều cao, lượt sau vẽ thật ---------- */
    function wrap(g, t, x, y, w, lh) { var l = ''; String(t).split('\n').forEach(function (p) { (/[぀-ヿ一-龯]/.test(p) ? p.split('') : p.split(/ +/).map(function (k) { return k + ' '; })).forEach(function (k) { if (g.measureText(l + k).width > w && l) { g.fillText(l.trim(), x, y); y += lh; l = ''; } l += k; }); g.fillText(l.trim(), x, y); y += lh; l = ''; }); return y; }
    function page(c, n, bl, sig) {
      var cv = D.createElement('canvas'), g = cv.getContext('2d'), F = '"Be Vietnam Pro",sans-serif', J = '"Noto Sans JP","Hiragino Sans",sans-serif';
      function run() {
        var y = 116; g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, cv.height); g.fillStyle = '#fff'; g.fillRect(36, 36, 828, cv.height - 72); g.fillStyle = '#FFC93C'; g.fillRect(36, 36, 828, 20); g.textAlign = 'left';
        g.fillStyle = '#7A5200'; g.font = '700 27px ' + F; g.fillText(c.ses, 84, y); y += 62; g.fillStyle = '#2149A6'; g.font = '800 46px ' + F; y = wrap(g, c.t, 84, y, 732, 58) + 14;
        bl.forEach(function (b) {
          if (b.img) { if (sig && sig.width) { g.drawImage(sig, 470, y - 24, 340, 340 * sig.height / sig.width); y += 340 * sig.height / sig.width; } return; }
          if (b.l) { g.fillStyle = '#4A5275'; g.font = '700 26px ' + F; g.fillText(b.l, 84, y); y += 46; }
          if (b.ja) { g.fillStyle = '#18203F'; g.font = '700 36px ' + J; y = wrap(g, b.ja, 84, y + 4, 732, 50); g.fillStyle = '#4A5275'; g.font = '400 25px ' + J; y = wrap(g, b.yo, 84, y - 4, 732, 38) + 4; }
          if (b.li) b.li.forEach(function (t, i) { g.fillStyle = '#2C5BC4'; g.beginPath(); g.arc(104, y - 11, 21, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 25px ' + F; g.textAlign = 'center'; g.fillText(i + 1, 104, y - 2); g.textAlign = 'left'; g.fillStyle = '#18203F'; g.font = '600 32px ' + F; y = wrap(g, t, 144, y, 670, 44) + 8; });
          if (b.t) { g.fillStyle = '#18203F'; g.font = (b.big ? '700 39px ' : '500 31px ') + F; y = wrap(g, b.t, 84, y, 732, b.big ? 52 : 44); }
          if (b.line && !b.t) { g.strokeStyle = '#CBD3E8'; g.lineWidth = 3; for (var i = 0; i < b.line; i++) { g.beginPath(); g.moveTo(84, y + 14); g.lineTo(816, y + 14); g.stroke(); y += 58; } }
          if (b.bar) { var m = Math.max.apply(null, b.bar.map(function (z) { return z[1] || 0; })) || 1; b.bar.forEach(function (z) { g.fillStyle = '#18203F'; g.font = '600 28px ' + F; g.fillText(z[0], 84, y + 6); g.fillStyle = '#E9F0FC'; g.fillRect(210, y - 24, 470, 40); g.fillStyle = '#2C5BC4'; g.fillRect(210, y - 24, 470 * Math.max(0, z[1] || 0) / m, 40); g.fillStyle = '#18203F'; g.font = '700 30px ' + F; g.fillText(z[1] == null ? '' : String(z[1]).replace('.', ','), 700, y + 6); y += 58; }); }
          if (b.dots != null) { for (i = 0; i < 21; i++) { g.beginPath(); g.arc(106 + i % 7 * 58, y + Math.floor(i / 7) * 54, 21, 0, 7); g.fillStyle = i < b.dots ? '#1E9E5A' : '#E3E7F5'; g.fill(); } g.fillStyle = '#18203F'; g.font = '800 70px ' + F; g.fillText(b.dots + '/21', 540, y + 78); y += 176; }
          y += 24;
        });
        g.fillStyle = '#4A5275'; g.font = '600 25px ' + F; g.fillText((E.S().name || '') + ' · Career Design cho Kỹ sư', 84, y + 26); return y + 96;
      }
      cv.width = 900; cv.height = 40; var h = run(); cv.width = 900; cv.height = Math.ceil(h); run(); return cv.toDataURL('image/png');
    }
    function img(n, cb) {
      var c = C[n], x = box(n), bl = L[c.k].blocks(c, x).filter(function (b) { return b.img || b.t || b.li || b.bar || b.ja || b.line || b.dots != null; }), s = bl.filter(function (b) { return b.img; })[0], m;
      function out() { cb(page(c, n, bl, m)); }
      function go() { if (!s) { out(); return; } m = new Image(); m.onload = out; m.onerror = function () { m = null; out(); }; m.src = s.img; }
      if (D.fonts && D.fonts.load) Promise.all(['700 30px "Be Vietnam Pro"', '700 30px "Noto Sans JP"'].map(function (f) { return D.fonts.load(f, 'ạ現').catch(function () {}); })).then(go); else go();
    }
    var TI = 0;
    return {
      has: function (n) { return !!C[n]; }, ok: function (n) { var x = (d().lop || {})[n]; return !!C[n] && L[C[n].k].ok(x || {}); },
      need: function (n) { return L[C[n].k].need || 'Bạn điền xong phần còn trống nhé.'; },
      h: function (n) {
        var c = C[n], x = box(n), l = L[c.k];
        return '<p class="gk gk--l">' + A.ic('flag', 16) + esc(c.ses) + '</p><h1>' + esc(c.t) + '</h1><div class="qbox"><small>Ở lớp bạn sẽ làm gì?</small><p>' + esc(c.at) + '</p></div>' + l.form(c, x) + '<div id="lpi">' + this.pic(n) + '</div>';
      },
      pic: function (n) { var c = C[n], x = box(n), l = L[c.k]; return l.ok(x) ? (l.say ? l.say(c, x) : '') + '<h2>Trang của bạn</h2><img class="cardimg" id="li" alt="' + esc(c.t) + '"><a class="btn btn--soft" id="ld" download="' + (n === 5 ? 'bao-cao-thoi-quen' : 'mang-len-lop-ga-' + n) + '.png">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh. Bạn cũng có thể mở trang này ngay tại lớp.</p>' : ''; },
      w: function (n, ch) {
        var c = C[n], x = box(n), l = L[c.k], me = this, T = 0; W.clearInterval(TI);
        function shot() { if (q('#li')) img(n, function (u) { if (q('#li')) { q('#li').src = u; q('#ld').href = u; } }); }
        function tm() { on(q('#tm'), 'click', function () { var t = 60; W.clearInterval(TI); q('#tmt').textContent = 'Còn 60 giây'; TI = W.setInterval(function () { t--; if (!q('#tmt')) { W.clearInterval(TI); return; } q('#tmt').textContent = t > 0 ? 'Còn ' + t + ' giây' : 'Hết 1 phút. Bấm để nói lại'; if (t <= 0) { W.clearInterval(TI); E.snd('chime'); } }, 1000); }); }
        function up() { E.save(); ch(); W.clearTimeout(T); T = W.setTimeout(function () { if (!q('#lpi')) return; W.clearInterval(TI); q('#lpi').innerHTML = me.pic(n); shot(); tm(); }, 500); }
        each('[data-f]', 'input', function (b) { x[b.getAttribute('data-f')] = b.value; up(); });
        each('[data-c]', 'change', function (b) { x[b.getAttribute('data-c')] = +b.checked; up(); });
        each('[data-s]', 'click', function (b) { var k = b.getAttribute('data-s'); if (k === 'y' && x.y !== b.getAttribute('data-v')) x.f = null; x[k] = b.getAttribute('data-v'); E.save(); E.draw(1); if (k === 'y') E.show('#fx'); });
        on(q('#dyr'), 'input', function () { x.n = +this.value; q('#dyn').textContent = x.n + '/21 ngày'; qa('#dyd i').forEach(function (e, i) { e.classList.toggle('on', i < x.n); }); up(); });
        shot(); tm();
      }
    };
  };
})(window, document);
