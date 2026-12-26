/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 5 (kinds-p5.js), ga 18 và 19 — ES5, nạp sau kinds-p2.js, trước engine.js.
   Cùng cách viết với kinds-p2.js: { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa, val: chữ để hiện trong Sổ }.
   Dùng lại bảng năm và phép kiểm tra kế hoạch của ga 8 qua W.CDKS_PLAN.
   Bài lưu: aud18 {r} · fin18 {p, own, t} · wip18 {k, w, s} · clear18 · vow18 · sp19 [giây] · pg19 · tk19 {n, r} · qa19.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE5 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay, SRC = W.CDKS_SRC5, DIR = W.CDKS_DIRS, PL = W.CDKS_PLAN;
    var F = '"Be Vietnam Pro","Noto Sans JP",sans-serif', I = 'Inter,' + F, YR = ['Trước khi bay', 'Năm 1', 'Năm 2', 'Năm 3', 'Năm 4', 'Năm 5'], DAY = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function at(b, k) { return b.getAttribute(k); }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
    function has(t) { return !!(t || '').trim(); }
    function src(k) { var x = SRC[k]; return x ? '<a class="srcl" target="_blank" rel="noopener" href="' + x[1] + '">' + esc(x[0]) + '</a>' : ''; }
    function area(l, v, ph, k, m) { return '<label class="fl">' + esc(l) + '<textarea rows="' + (k === 'why' ? 3 : 2) + '" maxlength="' + (m || 220) + '" data-k="' + k + '" placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function dir(v) { return E.find(DIR, v); }
    function plan1() { var p = (d().plan || {}).p || {}, o = {}, k; for (k in p) if (PL.stone(k).t) o[k] = p[k]; return o; } /* đổi ngành sau ga 8 thì có mốc không còn chữ */
    function hasPlan() { return Object.keys(plan1()).length > 0; }
    function noPlan(s) { return head({ h: s.h }) + shinSay('Phần này dùng đến kế hoạch ở ga 8. Bạn xếp kế hoạch xong rồi quay lại đây nhé.') + '<a class="btn btn--soft" href="#/8/2">Đi đến kế hoạch ở ga 8</a>'; }
    /* bản cuối bắt đầu là bản sao của bản đầu */
    function fin() { var x = d().fin18 || (d().fin18 = {}), k; if (!x.p) { x.p = {}; for (k in plan1()) x.p[k] = plan1()[k]; } if (!x.own) x.own = {}; if (!x.t) x.t = {}; for (k in x.p) if (!PL.stone(k).t) delete x.p[k]; return x; }
    function where(p, l) { return l.map(function (k) { return [PL.stone(k), p[k] == null ? 'chưa có' : YR[p[k]]]; }); }
    function abcDir(k) { return ((d().abc16 || {})[k] || {}).v || (k === 'a' ? (d().lean15 || {}).v : '') || ''; }

    /* ================= ga 18 ================= */
    /* mỗi điều học viên đã viết ở ga 9 đến 17 đứng cạnh mốc liên quan trong bản đầu */
    function points() {
      var x = d(), p = plan1(), l = [], ps = (x.pace || {}).set, v = abcDir('a'), s16 = E.stepOf(16, 'st16'), e = x.st16 && x.st16.e != null ? s16.ev[x.st16.e] : null, w = { jp: 0, ng: 0 }, n = 0, y = 1, i, c;
      l.push(['jp', ps ? 'Thi ' + ps.g.toUpperCase() + ' ngày ' + ps.t + ', học ' + String(ps.d).replace('.', ',') + ' giờ mỗi ngày.' : 'Đây là mục tiêu tiếng Nhật bạn đặt ở ga 9.', where(p, ['n3', 'n2'])]);
      if (v) l.push(['dir', dir(v).t + (has((x.lean15 || {}).w) && (x.lean15 || {}).v === v ? '. ' + x.lean15.w.trim() : ''), where(p, { cg: ['b', 'cc1'], ql: ['kem', 'n2'], dc: ['cc1', 'qd'], ve: ['qd', 'kem'], mo: ['quy', 'kem'] }[v])]);
      if (e) l.push(['bad', e.t, where(p, { t: ['quy'], n: ['cc1', 'b'], q: ['kem', 'khach'], nq: ['cc1', 'kem'] }[e.k])]);
      if (x.week14 && x.week14.c) {
        x.week14.c.forEach(function (r, a) { r.forEach(function (z) { if (w[z] != null) w[z] += a < 5 ? 1 : 2; }); });
        for (i = 1; i <= 5; i++) { c = Object.keys(p).filter(function (k) { return p[k] === i; }).length; if (c > n) { n = c; y = i; } }
        l.push(['week', 'Mỗi tuần bạn có: ' + w.jp + ' giờ tiếng Nhật, ' + w.ng + ' giờ học chuyên môn.', where(p, Object.keys(p).filter(function (k) { return p[k] === y; }))]);
      }
      if (x.dk17 && (x.dk17.k || []).length) l.push(['hard', (function (z) { return z.t + '. Cách của bạn là: ' + low(z.k) + '.'; })(E.stepOf(17, 'dk17').items[x.dk17.k[0]]), where(p, Object.keys(p).filter(function (k) { return p[k] === 1; }))]);
      return l;
    }
    K.audit = {
      h: function (s) {
        if (!hasPlan()) return noPlan(s); var x = get(s), r = x.r || (x.r = {}), l = points(), n = 0, fx; while (n < l.length && r[l[n][0]]) n++; fx = l.filter(function (z) { return r[z[0]] && r[z[0]] !== 'keep'; }).length;
        return head(s) + l.map(function (z, i) {
          var m = s.q[z[0]], v = r[z[0]]; if (i > n) return '';
          return '<section class="aud' + (v ? ' is-' + v : '') + '" id="au' + i + '"><header>' + A.pic(m.pic, 38) + '<b>' + esc(m.t) + '</b></header><div class="aud__g"><div><small>Bạn đã viết</small><p>' + esc(z[1]) + '</p></div><div><small>Trong kế hoạch ở ga 8</small>' + (z[2].map(function (k) { return '<p class="aud__m' + (k[1] === 'chưa có' ? ' nil' : '') + '"><b>' + esc(k[0].t) + '</b><i>' + esc(k[1]) + '</i></p>'; }).join('') || '<p class="aud__m nil"><b>Năm này bạn chưa có mốc nào</b></p>') + '</div></div><p class="fr__q">' + esc(m.q) + '</p><div class="aud__o">' + s.o.map(function (o) { return '<button type="button" data-a="' + z[0] + '" data-v="' + o[0] + '" aria-pressed="' + (v === o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div></section>';
        }).join('') + (n >= l.length ? shinSay(fx ? 'Bạn có ' + fx + ' chỗ muốn sửa. Danh sách này sẽ hiện lại ở chặng 2 để bạn không quên.' : 'Bạn giữ nguyên tất cả. Như vậy cũng được. Ở chặng 2, bạn nhìn lại cả 5 năm một lần nữa rồi quyết định nhé.', 'proud') : '');
      },
      w: function (s) { var x = get(s), l = hasPlan() ? points() : []; each('[data-a]', 'click', function (b) { var nw = !x.r[at(b, 'data-a')], n = 0; x.r[at(b, 'data-a')] = at(b, 'data-v'); (d().fin18 || {}).t = {}; redo(); if (!nw) return; while (n < l.length && x.r[l[n][0]]) n++; if (n < l.length) E.into(q('#au' + n), { block: 'start', behavior: 'smooth' }); else E.show('.shin'); }); },
      ok: function (s) { var r = get(s).r || {}; return hasPlan() && points().every(function (z) { return r[z[0]]; }); }
    };

    function todo() { var s = E.stepOf(18, 'aud18'), r = (d().aud18 || {}).r || {}; return points().filter(function (z) { return r[z[0]] && r[z[0]] !== 'keep'; }).map(function (z) { return [z[0], s.q[z[0]].t + ': ' + (r[z[0]] === 'move' ? 'dời sang năm khác' : 'thêm hoặc bỏ mốc')]; }); }
    K.plan6 = {
      h: function (s) {
        if (!hasPlan()) return noPlan(s);
        var x = fin(), o = plan1(), u = E.U(), t = u.t || 'ng', c = PL.scan(x.p), n = Object.keys(x.p).length, g = PL.gaps(x.p), bad = {}, td = todo(), ow = (d().plan || {}).own || {}, tray, html, nw;
        c.wa.forEach(function (z) { bad[z[0]] = ' wa'; }); c.no.forEach(function (z) { bad[z[0]] = ' no'; });
        tray = (t === 'own' ? Object.keys(ow).concat(Object.keys(x.own)) : PL.kset().filter(function (k) { return PL.cat(k) === t; })).filter(function (k) { return x.p[k] == null; });
        nw = Object.keys(x.own).length < 3;
        html = PL.lanesH(YR.map(function (l, i) { return [i, l]; }), x.p, PL.stone, u.m, function (k) { return (bad[k] || '') + (o[k] == null ? ' new' : o[k] !== x.p[k] ? ' mvd m' + o[k] : ''); });
        return head(s) + (td.length ? '<div class="tdo"><small>Đây là những chỗ bạn muốn sửa. Sửa xong việc nào thì bạn bấm vào việc đó.</small>' + td.map(function (z) { return '<button type="button" data-td="' + z[0] + '" aria-pressed="' + !!x.t[z[0]] + '"><i>' + (x.t[z[0]] ? A.ic('check', 14) : '') + '</i>' + esc(z[1]) + '</button>'; }).join('') + '</div>' : '') +
          '<div class="try"><div class="try__t">' + s.tabs.map(function (z) { return '<button type="button" data-tb="' + z[0] + '" aria-pressed="' + (t === z[0]) + '">' + esc(z[1]) + '</button>'; }).join('') + '</div><div class="try__c">' + (tray.map(function (k) { return PL.chip(PL.stone(k), k, u.m); }).join('') || (t === 'own' ? '' : '<p class="cap">Các mốc trong nhóm này, bạn đã xếp hết rồi.</p>')) + (t === 'own' && nw ? '<form id="of"><input type="text" id="oi" maxlength="44" placeholder="Viết một mốc của riêng bạn" aria-label="Mốc tự viết"><button type="submit" class="btn btn--s">Thêm</button></form>' : '') + '</div></div>' +
          (u.m ? '<div class="tip1 on"><b>' + esc(PL.stone(u.m).t) + '</b><span>Bạn bấm vào một năm để đặt mốc này.</span>' + (x.p[u.m] != null ? '<button type="button" id="rm">Bỏ khỏi kế hoạch</button>' : '') + '</div>' : '') + html +
          '<div class="chk" id="ck1">' + c.no.map(function (z) { return '<p class="no">' + esc(z[1]) + '</p>'; }).join('') + c.wa.map(function (z) { return '<p class="wa">' + esc(z[1]) + '</p>'; }).join('') + '</div><ul class="req"><li class="' + (n >= s.min ? 'on' : '') + '">' + (n >= s.min ? 'Đã có ' + n : n + '/' + s.min) + ' mốc</li><li class="' + (g.length ? '' : 'on') + '">' + (g.length ? 'Bạn chưa có mốc cho năm ' + g.join(', ') : 'Năm nào cũng đã có mốc') + '</li><li class="' + (n && !c.no.length ? 'on' : '') + '">' + (c.no.length ? c.no.length + ' chỗ cần sửa' : 'Các mốc không mâu thuẫn với nhau') + '</li></ul>' + btn('rs', 'Lấy lại bản ở ga 8', 'btn--link');
      },
      w: function () {
        if (!hasPlan()) return; var x = fin(), u = E.U();
        function ch() { d().wip18 = {}; if (d().pg19) d().pg19.m = null; redo(); }
        each('[data-tb]', 'click', function (b) { u.t = at(b, 'data-tb'); u.m = null; E.draw(1); });
        each('[data-td]', 'click', function (b) { var k = at(b, 'data-td'); x.t[k] = x.t[k] ? 0 : 1; redo(); });
        PL.lanesW(function (k, y) { x.p[k] = y; u.m = null; ch(); });
        on(q('#rm'), 'click', function () { delete x.p[u.m]; if (x.own[u.m] != null) delete x.own[u.m]; u.m = null; ch(); });
        on(q('#rs'), 'click', function () { d().fin18 = null; fin(); u.m = null; ch(); });
        on(q('#of'), 'submit', function (e) { e.preventDefault(); var t = q('#oi').value.trim(), i; if (!t) return; for (i = 4; i < 7; i++) if (x.own['own' + i] == null) { x.own['own' + i] = t; u.m = 'own' + i; break; } redo(); });
      },
      ok: function (s) { if (!hasPlan()) return false; var x = fin(); return Object.keys(x.p).length >= s.min && !PL.gaps(x.p).length && !PL.scan(x.p).no.length && todo().every(function (z) { return x.t[z[0]]; }); },
      val: function (s, x) { return PL.val(s, x); }
    };

    /* hai bản chồng lên nhau, kéo vạch ở giữa để so */
    function diff() {
      var a = plan1(), b = fin().p, l = []; Object.keys(b).forEach(function (k) { if (a[k] == null) l.push([k, 'add', 'Thêm', YR[b[k]]]); else if (a[k] !== b[k]) l.push([k, 'move', b[k] > a[k] ? 'Dời ra sau' : 'Dời lên sớm hơn', YR[a[k]] + ' sang ' + YR[b[k]].toLowerCase()]); });
      Object.keys(a).forEach(function (k) { if (b[k] == null) l.push([k, 'del', 'Bỏ', 'trước đây ở ' + YR[a[k]].toLowerCase()]); }); return l;
    }
    K.wipe = {
      side: function (p, o, df) { var a = plan1(), b = fin().p, m = {}; df.forEach(function (z) { m[z[0]] = z[1]; }); return YR.map(function (l, y) { var ks = function (r) { return Object.keys(r).filter(function (k) { return r[k] === y; }); }, n = Math.max(1, ks(a).length, ks(b).length); return '<div class="wp__r" style="height:' + (n * 40 + 12) + 'px"><b>' + l + '</b><div>' + ks(p).map(function (k) { return '<span class="' + (m[k] ? 'c-' + m[k] : '') + '">' + A.pic(PL.stone(k).pic, 22) + '<i>' + esc(PL.stone(k).t) + '</i></span>'; }).join('') + '</div></div>'; }).join(''); },
      h: function (s) {
        if (!hasPlan()) return noPlan(s); var x = get(s), df = diff(), v = E.U().v == null ? 50 : E.U().v;
        return head(s) + '<div class="wp__h"><b>Bản đầu, ga 8</b><b>Bản cuối</b></div><div class="wp" id="wp" style="--v:' + v + '%"><div class="wp__b">' + this.side(fin().p, 1, df) + '</div><div class="wp__a" aria-hidden="true">' + this.side(plan1(), 0, df) + '</div><i class="wp__l" aria-hidden="true"></i></div><input type="range" class="wp__i" id="wr" min="0" max="100" value="' + v + '" aria-label="Kéo để so bản đầu với bản cuối">' +
          (x.s ? '<p class="lt" id="wl">' + (df.length ? 'Bạn đã đổi ' + df.length + ' chỗ. Trong đó, thay đổi nào quan trọng nhất?' : 'Hai bản giống hệt nhau.') + '</p>' + (df.length ? '<div class="wpl">' + df.map(function (z) { return '<button type="button" data-c="' + z[0] + '" aria-pressed="' + (x.k === z[0]) + '"><em class="c-' + z[1] + '">' + z[2] + '</em><span><b>' + esc(PL.stone(z[0]).t) + '</b><small>' + esc(z[3].charAt(0).toUpperCase() + z[3].slice(1)) + '</small></span></button>'; }).join('') + '</div>' : '') + (x.k || !df.length ? area(df.length ? 'Vì sao bạn đổi chỗ này?' : 'Vì sao bạn giữ nguyên?', x.w, df.length ? s.ph : 'Ví dụ: Các mốc của mình đã chừa đủ thời gian từ đầu.', 'w') : '') : '');
      },
      w: function (s) {
        if (!hasPlan()) return; var x = get(s), u = E.U(), w = q('#wp'), r = q('#wr'), dn = 0;
        function set(v) { u.v = Math.max(0, Math.min(100, Math.round(v))); w.style.setProperty('--v', u.v + '%'); r.value = u.v; }
        function end() { if (!x.s && u.v != null && Math.abs(u.v - 50) > 8) { x.s = 1; redo(); E.show('#wl'); } }
        on(r, 'input', function () { set(+this.value); }); on(r, 'change', end);
        on(w, 'pointerdown', function (e) { dn = 1; try { w.setPointerCapture(e.pointerId); } catch (er) {} });
        on(w, 'pointermove', function (e) { if (!dn) return; var b = w.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 100); });
        on(w, 'pointerup', function () { if (dn) { dn = 0; end(); } }); on(w, 'pointercancel', function () { dn = 0; });
        each('[data-c]', 'click', function (b) { x.k = at(b, 'data-c'); redo(); E.show('.fl'); }); each('textarea', 'input', function (t) { x.w = t.value; E.save(); E.nav(); });
      },
      ok: function (s) { if (!hasPlan()) return false; var x = get(s); return !!x.s && (!!x.k || !diff().length) && has(x.w); },
      val: function (s, x) { if (!x.w) return ''; var z = diff().filter(function (k) { return k[0] === x.k; })[0]; return (z ? z[2] + ': ' + PL.stone(z[0]).t + ' (' + z[3] + ')' : 'Giữ nguyên kế hoạch') + '\nVì: ' + x.w; }
    };

    K.level2 = {
      h: function (s) {
        var o = E.stepOf(1, 'clear0'), a = d().clear0, v = d()[s.key], n = v == null || a == null ? 0 : v - a;
        return head(s) + '<div class="lvl"><div>' + A.years(v || 0) + '</div><b>' + (v == null ? 'Bạn chưa chọn' : esc(o.lv[v])) + '</b><div class="lvl__x lv2">' + o.lv.map(function (t, i) { return '<button type="button" data-i="' + i + '" class="' + (a === i ? 'was' : '') + '" aria-pressed="' + (v === i) + '" aria-label="' + esc(t) + (a === i ? ', mức mà bạn đã chọn ở ga 1' : '') + '">' + (i + 1) + '</button>'; }).join('') + '</div><div class="lvl__e"><span>Chưa có</span><span>Đã rõ</span></div>' + (a == null ? '' : '<p class="cap">Vòng màu vàng là mức mà bạn đã chọn ở ga 1: ' + esc(low(o.lv[a])) + '.</p>') + '</div>' + (v == null ? '' : a == null ? shinSay('Kế hoạch của bạn đang được lưu trong Sổ tay.') : shinSay(n > 0 ? s.up.replace('{n}', n) : n ? s.dn : s.eq, n > 0 ? 'proud' : 'hi'));
      },
      w: function (s) { each('.lvl__x button', 'click', function (b) { d()[s.key] = +at(b, 'data-i'); redo(); E.show('.shin'); }); },
      ok: function (s) { return d()[s.key] != null; },
      val: function (s, v) { var o = E.stepOf(1, 'clear0').lv, a = d().clear0; return (a == null ? '' : 'Ga 1: mức ' + (a + 1) + ', ' + o[a] + '\n') + 'Bây giờ: mức ' + (v + 1) + ', ' + o[v]; }
    };

    /* tờ giấy đã ký ở ga 1: đóng dấu, rồi hẹn người theo dõi */
    K.vow = {
      h: function (s) {
        var x = get(s), g = d().sign;
        return head(s) + '<div class="vw' + (x.st ? ' on' : '') + '"><p>' + esc(s.txt) + '</p>' + (g ? '<img alt="Chữ ký của bạn" src="' + g + '">' : '<b>' + esc(E.S().name || 'Bạn') + '</b>') + (x.st ? '<span class="vw__s">' + esc(s.st) + '</span>' : '') + '</div>' + (x.st ? '<div id="vwf"><h2>' + esc(s.h2) + '</h2><p class="p">' + esc(s.p2) + '</p>' + src(s.s) + '<label class="fl">' + esc(s.l1) + '<input type="text" maxlength="30" id="vn" value="' + esc(x.n) + '" placeholder="' + esc(s.ph1) + '"></label><p class="lt">' + esc(s.l2) + '</p><div class="vwd">' + DAY.map(function (t, i) { return '<button type="button" data-d="' + i + '" aria-pressed="' + (x.d === i) + '">' + t + '</button>'; }).join('') + '</div><p class="lt">' + esc(s.l3) + '</p><div class="tch">' + s.re.map(function (t, i) { return '<button type="button" data-r="' + i + '" aria-pressed="' + (x.r === i) + '">' + esc(t) + '</button>'; }).join('') + '</div><div id="vwe">' + (this.ok(s) ? shinSay(s.after, 'proud') : '') + '</div></div>' : btn('sl', 'Đóng dấu: ' + s.st.toLowerCase(), 'btn--soft'));
      },
      w: function (s) {
        var x = get(s), me = this;
        function rf() { redo(); if (me.ok(s)) E.show('#vwe .shin'); }
        on(q('#sl'), 'click', function () { x.st = 1; redo(); E.into(q('.vw'), { block: 'start', behavior: 'smooth' }); });
        on(q('#vn'), 'input', function () { x.n = this.value; E.save(); E.nav(); q('#vwe').innerHTML = me.ok(s) ? shinSay(s.after, 'proud') : ''; });
        each('[data-d]', 'click', function (b) { x.d = +at(b, 'data-d'); rf(); }); each('[data-r]', 'click', function (b) { x.r = +at(b, 'data-r'); rf(); });
      },
      ok: function (s) { var x = get(s); return !!x.st && has(x.n) && x.d != null && x.r != null; },
      val: function (s, x) { return x.n && x.d != null && x.r != null ? 'Báo tiến độ cho ' + x.n.trim() + ' vào ' + DAY[x.d] + ' mỗi tuần.\nSẽ mở lại kế hoạch khi: ' + low(s.re[x.r]) + '.' : ''; }
    };

    /* ================= ga 19 ================= */
    function secs() { var v = d().sp19, s = E.stepOf(19, 'sp19'); return Array.isArray(v) && v.length === 5 ? v : s.st.slice(); }
    K.split90 = {
      hear: function (s, v) { var o = {}; s.ps.forEach(function (p, i) { o[p[0]] = v[i]; }); return s.who.map(function (w) { var b = w.r.filter(function (r) { return r[1] === '<' ? o[r[0]] < r[2] : o[r[0]] > r[2]; })[0]; return b ? [0, b[3]] : [1, w.ok]; }); },
      body: function (s, v) { return '<div class="s9b" id="s9b">' + s.ps.map(function (p, i) { return '<i style="width:' + v[i] / .9 + '%;background:' + p[2] + '">' + (v[i] >= 7 ? v[i] : '') + '</i>'; }).join('') + [0, 1, 2, 3].map(function (i) { var t = 0, k; for (k = 0; k <= i; k++) t += v[k]; return '<u data-g="' + i + '" style="left:' + t / .9 + '%"></u>'; }).join('') + '</div>'; },
      ppl: function (s, v) { return this.hear(s, v).map(function (h, i) { return '<div class="s9w' + (h[0] ? ' y' : '') + '">' + A.pic(s.who[i].pic, 40) + '<p><b>' + esc(s.who[i].n) + '</b>' + esc(h[1]) + '</p>' + (h[0] ? A.ic('check', 22) : '') + '</div>'; }).join(''); },
      h: function (s) { var v = secs(); return head(s) + '<div id="s9">' + this.body(s, v) + '</div><div class="s9l">' + s.ps.map(function (p, i) { return '<div style="--p:' + p[2] + '"><span>' + esc(p[1]) + '</span><button type="button" data-i="' + i + '" data-d="-2" aria-label="Bớt 2 giây: ' + esc(p[1]) + '">−</button><b data-s="' + i + '">' + v[i] + '</b><button type="button" data-i="' + i + '" data-d="2" aria-label="Thêm 2 giây: ' + esc(p[1]) + '">+</button></div>'; }).join('') + '</div><div id="s9p">' + this.ppl(s, v) + '</div><p class="cap">Khi bạn thêm giây cho một phần, phần đang dài nhất sẽ bị bớt đi. ' + esc(s.cap) + '</p><div id="s9e">' + (this.ok(s) ? shinSay(s.after, 'proud') : '') + '</div>'; },
      w: function (s) {
        var me = this, v = secs(), ge = -1;
        function rf(full) { d()[s.key] = v.slice(); E.save(); if (full) { q('#s9').innerHTML = me.body(s, v); grab(); } else { qa('#s9b i').forEach(function (e, i) { e.style.width = v[i] / .9 + '%'; e.textContent = v[i] >= 7 ? v[i] : ''; }); qa('#s9b u').forEach(function (e, i) { var t = 0, k; for (k = 0; k <= i; k++) t += v[k]; e.style.left = t / .9 + '%'; }); } qa('[data-s]').forEach(function (e, i) { e.textContent = v[i]; }); q('#s9p').innerHTML = me.ppl(s, v); q('#s9e').innerHTML = me.ok(s) ? shinSay(s.after, 'proud') : ''; E.nav(); }
        function grab() {
          qa('#s9b u').forEach(function (e) {
            on(e, 'pointerdown', function (ev) { ge = +at(e, 'data-g'); try { e.setPointerCapture(ev.pointerId); } catch (er) {} });
            on(e, 'pointermove', function (ev) { if (ge < 0) return; var b = q('#s9b').getBoundingClientRect(), t = (ev.clientX - b.left) / b.width * 90, a = 0, k, sm = v[ge] + v[ge + 1], n; for (k = 0; k < ge; k++) a += v[k]; n = Math.max(2, Math.min(sm - 2, Math.round((t - a) / 2) * 2)); if (n !== v[ge]) { v[ge] = n; v[ge + 1] = sm - n; rf(); } });
            on(e, 'pointerup', function () { ge = -1; }); on(e, 'pointercancel', function () { ge = -1; });
          });
        }
        grab();
        each('[data-d]', 'click', function (b) { var i = +at(b, 'data-i'), n = +at(b, 'data-d'), o = -1; v.forEach(function (z, k) { if (k !== i && (o < 0 || z > v[o])) o = k; }); if (v[i] + n < 2 || v[o] - n < 2) return; v[i] += n; v[o] -= n; rf(); });
      },
      ok: function (s) { return Array.isArray(d()[s.key]) && this.hear(s, secs()).every(function (h) { return h[0]; }); }
    };

    /* trang kế hoạch: sửa ở dưới, ảnh ở trên đổi theo */
    function page() {
      var x = d().pg19 || (d().pg19 = {}), g = d().goal || {}, p, l;
      if (x.why == null) x.why = ((d().lean15 || {}).w || '').trim();
      if (x.now == null) x.now = (g.wk || '').trim();
      if (x.help == null) x.help = '';
      if (!x.c) x.c = '#2149A6';
      if (!x.m) { p = Object.keys(plan1()).length ? fin().p : {}; l = Object.keys(p).sort(function (a, b) { return p[a] - p[b]; }); x.m = ['n3', 'n2', 'a', 'b'].filter(function (k) { return p[k] != null; }); if (x.m.length < 3) x.m = l.slice(0, 4); }
      return x;
    }
    function pdir() { return abcDir('a') || (((d().fair15 || {}).o || [])[0]) || 'cg'; }
    function wrapT(g, t, w, mx) { var l = [], c = ''; String(t).trim().split(/\s+/).forEach(function (k) { if (c && g.measureText(c + ' ' + k).width > w) { l.push(c); c = k; } else c = c ? c + ' ' + k : k; }); if (c) l.push(c); if (l.length > mx) { l = l.slice(0, mx); l[mx - 1] = l[mx - 1].replace(/\s*\S*$/, '…'); } return l; }
    function pagePNG(s) {
      var x = page(), p = hasPlan() ? fin().p : {}, c = document.createElement('canvas'), g = c.getContext('2d'), y, f = E.find(W.CDKS_FIELDS, (d().pf || {}).f || d().field), b = abcDir('b'), j = s.ja[pdir()][x.j || 0], ms, dt = new Date();
      c.width = 1000; c.height = 1414; g.fillStyle = '#fff'; g.fillRect(0, 0, 1000, 1414); g.fillStyle = x.c; g.fillRect(0, 0, 1000, 250);
      function T(t, X, Y, z, w, k) { g.fillStyle = k || '#18203F'; g.font = w + ' ' + z + 'px ' + (w >= 700 ? F : I); g.fillText(t, X, Y); }
      T('Mình của 5 năm sau', 70, 84, 28, 600, 'rgba(255,255,255,.88)'); g.font = '800 56px ' + F; T(wrapT(g, E.S().name || 'Kế hoạch của mình', 860, 1)[0], 70, 156, 56, 800, '#fff'); T((f ? f.t + '. ' : '') + 'Hướng chính: ' + dir(pdir()).t, 70, 208, 26, 600, '#fff');
      y = 316;
      function box(l, t, n) { T(l, 70, y, 23, 700, x.c); y += 42; g.font = '500 29px ' + I; wrapT(g, t || '…', 860, n).forEach(function (z) { T(z, 70, y, 29, 500); y += 40; }); y += 28; }
      box(s.l.why[0], x.why, 3); T('Các mốc chính', 70, y, 23, 700, x.c); y += 30;
      ms = x.m.filter(function (k) { return p[k] != null; }).sort(function (a, e) { return p[a] - p[e]; });
      ms.forEach(function (k, i) { if (i < ms.length - 1) { g.fillStyle = '#CBD3E8'; g.fillRect(87, y + 34, 6, 68); } g.fillStyle = x.c; g.beginPath(); g.arc(90, y + 32, 15, 0, 7); g.fill(); T(YR[p[k]], 130, y + 23, 21, 700, '#4A5275'); g.font = '700 30px ' + F; T(wrapT(g, PL.stone(k).t, 800, 1)[0], 130, y + 60, 30, 700); y += 84; }); y += 44;
      box(s.l.now[0], x.now, 3); box(s.l.help[0], x.help, 2); if (b) box('Nếu không đi được theo hướng chính', dir(b).t, 1);
      g.fillStyle = '#F1F4FC'; g.fillRect(0, 1234, 1000, 180); g.font = '700 28px ' + F; wrapT(g, s.five[2] + low(j[2]), 860, 2).forEach(function (z, i) { T(z, 70, 1278 + i * 36, 28, 700, x.c); }); T(s.five[0] + j[0], 70, 1349, 22, 500, '#4A5275'); T('Career Design cho Kỹ sư, ' + (dt.getMonth() + 1) + '/' + dt.getFullYear(), 70, 1382, 19, 500, '#4A5275');
      return c.toDataURL('image/png');
    }
    K.page = {
      /* những điều chính trên trang kế hoạch, dùng ở vé hoàn thành và báo cáo (finish.js) */
      sum: function () { var x = page(), p = hasPlan() ? fin().p : {}; return { dir: dir(pdir()).t, why: (x.why || '').trim(), now: (x.now || '').trim(), help: (x.help || '').trim(), ms: x.m.filter(function (k) { return p[k] != null; }).sort(function (a, b) { return p[a] - p[b]; }).map(function (k) { return YR[p[k]] + ': ' + PL.stone(k).t; }) }; },
      h: function (s) {
        var x = page(), p = hasPlan() ? fin().p : {}, j = s.ja[pdir()], ks = Object.keys(p).sort(function (a, b) { return p[a] - p[b]; });
        if (!hasPlan()) return noPlan(s);
        return head(s) + '<img class="cardimg pgi" id="pgi" alt="Trang kế hoạch của bạn"><div class="pgc" role="group" aria-label="Màu của trang">' + ['#2149A6', '#137A45', '#A8431C', '#5B3AAE'].map(function (c, i) { return '<button type="button" data-cl="' + c + '" aria-pressed="' + (x.c === c) + '" style="background:' + c + '" aria-label="Màu ' + (i + 1) + '"></button>'; }).join('') + '</div>' +
          area(s.l.why[0], x.why, s.l.why[1], 'why', 130) + '<p class="lt">Bạn chọn ' + s.low + ' hoặc ' + s.max + ' mốc quan trọng nhất</p><div class="sug sug--u pgm">' + ks.map(function (k) { return '<button type="button" data-m="' + k + '" aria-pressed="' + (x.m.indexOf(k) >= 0) + '"><small>' + YR[p[k]] + '</small>' + esc(PL.stone(k).t) + '</button>'; }).join('') + '</div>' + area(s.l.now[0], x.now, s.l.now[1], 'now', 130) + area(s.l.help[0], x.help, s.l.help[1], 'help', 90) +
          '<p class="lt">Chọn câu để nói bằng tiếng Nhật</p><div class="tch">' + j.map(function (z, i) { return '<button type="button" data-j="' + i + '" aria-pressed="' + (x.j === i) + '">' + E.oj(s.five[2] + low(z[2]), s.five[0] + z[0]) + '</button>'; }).join('') + '</div>' + (x.j == null ? '' : '<div id="pgj">' + E.jpH({ ja: s.five[0] + j[x.j][0], yomi: s.five[1] + j[x.j][1], vi: s.five[2] + low(j[x.j][2]) }) + '</div>') +
          '<div id="pge">' + this.end(s) + '</div>';
      },
      end: function (s) { return this.ok(s) ? '<a class="btn btn--soft" id="dl" download="ke-hoach-5-nam.png">Lưu trang này vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh ở đầu trang rồi chọn Lưu vào Ảnh.</p>' + shinSay(s.after, 'proud') : ''; },
      w: function (s) {
        if (!hasPlan()) return; var x = page(), me = this, t = 0;
        function pic() { var i = q('#pgi'), u; if (!i) return; u = pagePNG(s); i.src = u; if (q('#dl')) q('#dl').href = u; }
        function rf() { redo(); }
        pic(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(pic);
        each('textarea', 'input', function (b) { var o = me.ok(s); x[at(b, 'data-k')] = b.value; E.save(); E.nav(); if (o !== me.ok(s)) q('#pge').innerHTML = me.end(s); clearTimeout(t); t = setTimeout(pic, 250); });
        each('[data-cl]', 'click', function (b) { x.c = at(b, 'data-cl'); rf(); });
        each('[data-m]', 'click', function (b) { var k = at(b, 'data-m'), i = x.m.indexOf(k); if (i >= 0) x.m.splice(i, 1); else if (x.m.length >= s.max) { E.say('Trang này chỉ đủ chỗ cho ' + s.max + ' mốc. Bạn bỏ bớt 1 mốc rồi chọn lại nhé.'); return; } else x.m.push(k); rf(); });
        each('[data-j]', 'click', function (b) { var z; x.j = +at(b, 'data-j'); z = s.ja[pdir()][x.j]; rf(); E.speak(s.five[1] + z[1]); E.show('#pgj'); });
      },
      ok: function (s) { if (!hasPlan()) return false; var x = page(), p = fin().p; return has(x.why) && has(x.now) && has(x.help) && x.j != null && x.m.filter(function (k) { return p[k] != null; }).length >= s.low; },
      val: function (s, x) { if (x.j == null || !hasPlan()) return ''; var p = fin().p; return 'Hướng chính: ' + dir(pdir()).t + '\n' + ['why', 'now', 'help'].map(function (k) { return x[k] ? s.l[k][0] + ': ' + x[k] : ''; }).filter(Boolean).join('\n') + '\nMốc: ' + (x.m || []).filter(function (k) { return p[k] != null; }).map(function (k) { return PL.stone(k).t + ' (' + YR[p[k]].toLowerCase() + ')'; }).join('; ') + '\n' + s.five[2] + low(s.ja[pdir()][x.j][2]) + '\n' + s.five[0] + s.ja[pdir()][x.j][0]; }
    };

    /* tập nói: mỗi phần có chữ nhắc và đồng hồ đếm ngược */
    var TK = {}; /* lượt đang chạy, mất khi rời màn */
    K.talk90 = {
      cue: function (s, k) { var x = page(), p = hasPlan() ? fin().p : {}; return k === 'me' ? s.cue.me : k === 'why' ? x.why : k === 'now' ? x.now : k === 'help' ? x.help || s.cue.help : x.m.filter(function (m) { return p[m] != null; }).sort(function (a, b) { return p[a] - p[b]; }).map(function (m) { return YR[p[m]] + ': ' + PL.stone(m).t; }).join('\n'); },
      h: function (s) {
        var x = get(s), sp = E.stepOf(19, 'sp19'), v = secs(), r = x.r, me = this, tot, i = TK.i, w, sg;
        if (TK.on) return '<div class="tk9" style="--p:' + sp.ps[i][2] + '"><small>Phần ' + (i + 1) + '/5</small><h1>' + esc(sp.ps[i][1]) + '</h1><p class="tk9__c">' + esc(this.cue(s, sp.ps[i][0])).replace(/\n/g, '<br>') + '</p><b id="tt">' + v[i] + '</b><div class="tk9__b"><u id="tb"></u></div>' + btn('nx', i < 4 ? 'Sang phần: ' + esc(sp.ps[i + 1][1]) : 'Nói xong', '') + btn('st', 'Dừng, làm lại từ đầu', 'btn--link') + '</div>';
        if (r) { tot = r.reduce(function (a, b) { return a + b; }, 0); w = r.map(function (z, k) { return z - v[k]; }); sg = tot > 97 ? s.long.replace('{p}', sp.ps[w.indexOf(Math.max.apply(null, w))][1].toLowerCase()) : tot < 75 ? s.short.replace('{p}', sp.ps[w.indexOf(Math.min.apply(null, w))][1].toLowerCase()) : s.good; }
        return head(s) + (r ? '<div class="tk9r" id="tkr"><p><b>' + tot + ' giây</b> Lần ' + x.n + '</p>' + r.map(function (z, k) { var m = Math.max(50, Math.max.apply(null, r), Math.max.apply(null, v)); return '<div style="--p:' + sp.ps[k][2] + '"><span>' + esc(sp.ps[k][1]) + '</span><i><u style="width:' + z / m * 100 + '%"></u><s style="left:' + v[k] / m * 100 + '%"></s></i><b>' + z + '</b></div>'; }).join('') + '<small>Vạch đen là số giây mà bạn đã chia ở chặng 1.</small></div>' + shinSay(sg, tot <= 97 && tot >= 75 ? 'proud' : 'hi') : '<ol class="tk9l">' + sp.ps.map(function (p, k) { return '<li style="--p:' + p[2] + '"><b>' + esc(p[1]) + '</b><i>' + v[k] + ' giây</i><p>' + esc(me.cue(s, p[0]) || 'Phần này bạn chưa viết.').replace(/\n/g, '<br>') + '</p></li>'; }).join('') + '</ol>') + btn('go', r ? 'Nói lại lần ' + (x.n + 1) : 'Bắt đầu nói', 'btn--soft');
      },
      w: function (s) {
        var x = get(s), v = secs(), me = this;
        function tick() { var e = q('#tt'), n; if (!e) { stop(); return; } n = (Date.now() - TK.t) / 1000; e.textContent = n > v[TK.i] ? '+' + Math.floor(n - v[TK.i]) : Math.ceil(v[TK.i] - n); e.classList.toggle('late', n > v[TK.i]); q('#tb').style.width = Math.min(100, n / v[TK.i] * 100) + '%'; }
        function stop() { clearInterval(TK.iv); TK = {}; }
        if (TK.on) { clearInterval(TK.iv); TK.iv = setInterval(tick, 200); tick(); }
        on(q('#go'), 'click', function () { TK = { on: 1, i: 0, t: Date.now(), r: [] }; if (W.speechSynthesis) W.speechSynthesis.cancel(); E.draw(); });
        on(q('#nx'), 'click', function () {
          var sum; TK.r.push(Math.max(1, Math.round((Date.now() - TK.t) / 1000))); TK.t = Date.now(); if (TK.i < 4) { TK.i++; E.draw(1); return; }
          sum = TK.r.reduce(function (a, b) { return a + b; }, 0); if (sum < s.low) { stop(); E.draw(); E.say('Bạn mới nói được ' + sum + ' giây. Bạn thử nói thành tiếng, từng phần một nhé.'); return; } x.r = TK.r; x.n = (x.n || 0) + 1; stop(); E.save(); E.draw(); me.shown = 1;
        });
        on(q('#st'), 'click', function () { stop(); E.draw(); });
      },
      rev: function () { return !TK.on; },
      ok: function (s) { return !!get(s).r && !TK.on; },
      val: function (s, x) { return x.r ? 'Bạn đã tập ' + x.n + ' lần. Lần gần nhất: ' + x.r.reduce(function (a, b) { return a + b; }, 0) + ' giây.' : ''; }
    };

    /* bốn câu hỏi lấy từ kế hoạch của học viên */
    function asks() {
      var p = hasPlan() ? fin().p : {}, x = page(), l = x.m.filter(function (k) { return p[k] != null && p[k] > 0; }), k = l.indexOf('n2') >= 0 ? 'n2' : l[l.length - 1], a = dir(pdir()), b = dir(abcDir('b'));
      return [
        ['Cô giáo', 'board', k ? 'Nếu “' + PL.stone(k).t + '” chưa làm được trong ' + YR[p[k]].toLowerCase() + ' thì em sẽ làm gì?' : 'Nếu mốc đầu tiên bị trễ 1 năm thì em sẽ làm gì?'],
        ['Bạn cùng lớp', 'team', b ? 'Bạn chọn “' + low(a.t) + '”. Sao bạn không chọn “' + low(b.t) + '” làm kế hoạch A?' : 'Bạn chọn “' + low(a.t) + '”. Để chọn hướng này, bạn đã phải bỏ hướng nào?'],
        ['Giám đốc người Nhật', 'office', { ve: 'Em định sau này về nước. Vậy trong thời gian ở đây, em làm được gì cho công ty?', dc: 'Em định sau này đổi công ty. Vậy thì vì sao tôi nên dạy việc cho em?', mo: 'Em định mở công ty riêng. Vậy trong thời gian ở đây, em làm được gì cho công ty?' }[a.v] || 'Kế hoạch này tốt cho em. Còn công ty thì được gì?'],
        ['Người nhà', 'house', 'Mỗi ngày con làm gì cho kế hoạch này? Con kể thử hôm qua đã làm gì xem nào.']
      ];
    }
    /* chấm "còn lúng túng" câu nào thì viết câu trả lời cho câu đó; có nhiều câu thì lấy câu chấm sau cùng, bấm để đổi */
    K.askback = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = {}), u = E.U(), l = asks(), n = Object.keys(r).length, hard = l.map(function (z, i) { return i; }).filter(function (i) { return r[i] === 0; });
        return head(s) + '<div class="qbk">' + l.map(function (z, i) { var o = r[i] != null || u['o' + i]; return '<article class="' + (o ? 'on' : '') + (r[i] === 1 ? ' y' : r[i] === 0 ? ' n' : '') + '">' + (o ? '<header>' + A.pic(z[1], 34) + '<small>' + esc(z[0]) + '</small></header><p>' + esc(z[2]) + '</p><div><button type="button" data-i="' + i + '" data-v="1" aria-pressed="' + (r[i] === 1) + '">Trả lời được</button><button type="button" data-i="' + i + '" data-v="0" aria-pressed="' + (r[i] === 0) + '">Còn lúng túng</button></div>' : '<button type="button" class="qbk__f" data-o="' + i + '">' + A.pic(z[1], 44) + '<b>' + esc(z[0]) + '</b><small>Bấm để nghe câu hỏi</small></button>') + '</article>'; }).join('') + '</div>' +
          (n >= 4 ? '<div id="qbw">' + (hard.length ? (hard.length > 1 ? '<p class="lt">Bạn muốn viết câu trả lời cho câu nào trước?</p><div class="tch">' + hard.map(function (i) { return '<button type="button" data-h="' + i + '" aria-pressed="' + (x.h === i) + '">' + esc(l[i][2]) + '</button>'; }).join('') + '</div>' : '') + '<p class="cap">' + esc(s.tip) + '</p>' + area(s.l, x.w, s.ph, 'w', 320) : '') + '</div>' + (this.ok(s) ? shinSay(s.after, 'proud') : '') : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-o]', 'click', function (b) { u['o' + at(b, 'data-o')] = 1; E.draw(1); });
        each('[data-v]', 'click', function (b) { var i = +at(b, 'data-i'), nw = Object.keys(x.r).length, k; x.r[i] = +at(b, 'data-v'); if (!x.r[i]) x.h = i; else if (x.h === i) { x.h = null; for (k in x.r) if (x.r[k] === 0) x.h = +k; } x.q = x.h == null ? '' : asks()[x.h][2]; redo(); if (nw < 4 && Object.keys(x.r).length === 4) E.show(x.h == null ? '.shin' : '#qbw'); });
        each('[data-h]', 'click', function (b) { x.h = +at(b, 'data-h'); x.q = asks()[x.h][2]; redo(); E.show('.fl'); });
        each('textarea', 'input', function (t) { x.w = t.value; E.save(); E.nav(); });
      },
      rev: function (s) { return Object.keys(get(s).r || {}).length >= 4; },
      ok: function (s) { var x = get(s), r = x.r || {}, k = Object.keys(r); return k.length >= 4 && (k.every(function (i) { return r[i]; }) || has(x.w)); },
      val: function (s, x) { return x.w && x.q ? x.q + '\n' + x.w : ''; }
    };
    return K;
  };
})(window);
