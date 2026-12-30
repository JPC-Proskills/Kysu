/* =========================================================
   CDKS · VÉ HÀNH TRÌNH, VÉ HOÀN THÀNH, BÁO CÁO CHO THẦY CÔ (finish.js)
   front/back/w : vé ở trang chủ, bấm thì lật sang mặt sau (các ga đã qua, slogan)
   h/wv         : màn #/ve sau khi qua đủ 19 ga: vé hoàn thành, nhắc lại mục tiêu, báo cáo
   ev           : dịch bài làm sang khuôn chung PS.evidence của Oden Hub (để trang giáo viên đọc được)
   Lưu: S.d.slg = slogan, S.d.rp = { m: lời nhắn, t: lúc gửi }
   ========================================================= */
(function (W, D) {
  'use strict';
  W.CDKS_FINISH = function (E) {
    var A = E.A, TR = W.CDKS_TRIP, esc = E.esc, q = E.q, on = E.on, each = E.each, F = '"Be Vietnam Pro",sans-serif', I = 'Inter,' + F, J = '"Noto Sans JP","Hiragino Sans",sans-serif';
    function S() { return E.S(); } function d() { return S().d; }
    function has(t) { return !!(t && String(t).trim()); }
    function dmy(t) { var x = new Date(t); return x.getDate() + '/' + (x.getMonth() + 1) + '/' + x.getFullYear(); }
    function low(t) { t = String(t || ''); return t.charAt(0).toLowerCase() + t.slice(1); }

    /* ---------- vé ở trang chủ ---------- */
    function slgH(ed) {
      var t = (d().slg || '').trim();
      return ed ? '<form class="slg__f" id="slf"><input type="text" id="sli" maxlength="60" value="' + esc(t) + '" placeholder="Ví dụ: Chậm mà chắc, đi là tới" aria-label="Câu slogan của bạn"><button class="btn btn--go btn--s">Lưu</button></form>' :
        t ? '<p class="slg__q">“' + esc(t) + '”</p><button type="button" class="slg__e" id="sle">Sửa câu này</button>' : '<button type="button" class="slg__a" id="sle">Thêm câu slogan của bạn<small>không bắt buộc</small></button>';
    }
    function slgW(re) {
      on(q('#sle'), 'click', function () { q('#slg').innerHTML = slgH(1); slgW(re); q('#sli').focus(); });
      on(q('#slf'), 'submit', function (e) { e.preventDefault(); d().slg = q('#sli').value.trim(); E.save(); q('#slg').innerHTML = slgH(); slgW(re); if (re) re(); });
    }
    function back(n, tot) {
      var h = '', i; for (i = 1; i <= tot; i++) h += '<li class="' + (S().done[i] ? 'on' : '') + '"><i>' + (S().done[i] ? A.ic('check', 14) : i) + '</i>' + (E.gaOn(i) ? esc(TR.stops[i].ga) : 'Ga ' + i) + '</li>';
      return '<section class="hero vtk vtk--b" aria-label="Mặt sau vé"><div class="hero__b"><div class="vtk__h"><p><b>Các ga đã qua</b><small lang="ja">旅の記録</small></p><span>' + n + '/' + tot + '</span></div><ul class="vst">' + h + '</ul></div><div class="hero__f slg" id="slg">' + slgH() + '</div></section>';
    }
    function flipW() {
      var t = q('#tkf0'), f; if (!t) return; f = t.querySelectorAll('.vtk');
      function own(e) { return e.target.closest('a,button:not(.vtk__t),input,form'); }
      function set() { var o = t.classList.contains('flip'); f[0].inert = o; f[1].inert = !o; }
      set(); on(t, 'pointerdown', function (e) { if (!own(e)) t.classList.add('dn'); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { on(t, k, function () { t.classList.remove('dn'); }); });
      on(t, 'click', function (e) { if (own(e)) return; t.classList.toggle('flip'); set(); E.snd('tick'); }); slgW();
    }

    /* ---------- dữ liệu cho vé hoàn thành và báo cáo ---------- */
    function sum() {
      var g = d().goal || {}, p = E.K.page.sum(), i, v, hb = [], t = [], x;
      for (i = 1; i <= E.TOTAL; i++) { v = d()['hb' + i]; if (v && v.w && v.a && v.go) hb.push(E.K.habit.say(v)); x = S().done[i]; if (x > 1e6) t.push(x); }
      t.sort(function (a, b) { return a - b; });
      return { goal: (g.g || '').trim(), goalFull: E.val(9, 'goal'), dl: g.dl, p: p, hb: hb, t0: t[0] || Date.now(), t1: t[t.length - 1] || Date.now(), lop: E.lopN(), slg: (d().slg || '').trim(), ask: ((d().rp || {}).m || '').trim() };
    }
    function fonts(cb) { var l = ['500', '600', '700', '800'].map(function (w) { return w + ' 30px "Be Vietnam Pro"'; }); if (D.fonts && D.fonts.load) Promise.all(l.concat('500 30px Inter', '600 30px Inter').map(function (f) { return D.fonts.load(f, 'Aạđ').catch(function () {}); }).concat(D.fonts.load('700 30px "Noto Sans JP"', '修了記念乗車券匠首里札幌').catch(function () {}))).then(cb); else cb(); }
    function lines(g, t, w, mx) { var l = [], c = ''; String(t).trim().split(/\s+/).forEach(function (k) { if (c && g.measureText(c + ' ' + k).width > w) { l.push(c); c = k; } else c = c ? c + ' ' + k : k; }); if (c) l.push(c); if (l.length > mx) { l = l.slice(0, mx); l[mx - 1] = l[mx - 1].replace(/\s*\S*$/, '…'); } return l; }
    /* tấm vé hoàn thành, 1000 × 1430 */
    function ticket() {
      var x = sum(), c = D.createElement('canvas'), g = c.getContext('2d'), gr, y, i, z, a, X; c.width = 1000; c.height = 1430;
      gr = g.createLinearGradient(0, 0, 600, 1430); gr.addColorStop(0, '#3E70D6'); gr.addColorStop(.42, '#2149A6'); gr.addColorStop(1, '#132C68');
      g.fillStyle = gr; g.beginPath(); g.moveTo(40, 0); g.lineTo(960, 0); g.quadraticCurveTo(1000, 0, 1000, 40); g.lineTo(1000, 1160); g.arc(1000, 1190, 30, -Math.PI / 2, Math.PI / 2, true); g.lineTo(1000, 1390); g.quadraticCurveTo(1000, 1430, 960, 1430); g.lineTo(40, 1430); g.quadraticCurveTo(0, 1430, 0, 1390); g.lineTo(0, 1220); g.arc(0, 1190, 30, Math.PI / 2, -Math.PI / 2, true); g.lineTo(0, 40); g.quadraticCurveTo(0, 0, 40, 0); g.fill();
      g.strokeStyle = '#FFD666'; g.lineWidth = 4; g.strokeRect(28, 28, 944, 1130); g.lineWidth = 2; g.globalAlpha = .6; g.strokeRect(40, 40, 920, 1106); g.globalAlpha = 1;
      g.setLineDash([16, 14]); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(44, 1190); g.lineTo(956, 1190); g.stroke(); g.setLineDash([]);
      function T(t, xx, yy, s, w, k, f, al) { g.fillStyle = k; g.font = w + ' ' + s + 'px ' + (f || (w >= 700 ? F : I)); g.textAlign = al || 'center'; g.fillText(t, xx, yy); }
      T('修了記念乗車券', 500, 122, 44, 700, '#FFE9B0', J); T('Vé hoàn thành hành trình', 500, 170, 30, 600, '#fff');
      T('Ghi nhận bạn', 500, 252, 28, 500, '#DCE6FB'); z = 84; do { g.font = '800 ' + z + 'px ' + F; z -= 4; } while (z > 40 && g.measureText(S().name || 'Bạn').width > 840); T(S().name || 'Bạn', 500, 338, z + 4, 800, '#fff');
      T('đã đi hết 19 ga của khóa', 500, 402, 30, 500, '#DCE6FB'); T('Career Design cho Kỹ sư', 500, 452, 42, 700, '#FFD666');
      /* đường tàu 19 ga */
      y = 548; g.strokeStyle = '#FFC93C'; g.lineWidth = 6; g.beginPath(); g.moveTo(140, y); g.lineTo(860, y); g.stroke();
      for (i = 0; i < 19; i++) { X = 140 + i * 40; g.fillStyle = '#FFC93C'; g.beginPath(); g.arc(X, y, i % 18 ? 9 : 16, 0, 7); g.fill(); g.fillStyle = '#1B3C8A'; g.beginPath(); g.arc(X, y, i % 18 ? 4 : 8, 0, 7); g.fill(); }
      T('沖縄', 140, 516, 30, 700, '#fff', J); T('北海道', 860, 516, 30, 700, '#fff', J); T('Okinawa', 140, 598, 24, 500, '#DCE6FB'); T('Hokkaido', 860, 598, 24, 500, '#DCE6FB'); T(dmy(x.t0) + ' đến ' + dmy(x.t1), 500, 598, 24, 600, '#fff');
      /* mục tiêu */
      g.fillStyle = 'rgba(255,255,255,.96)'; g.beginPath();
      var H, B = [['Mục tiêu quan trọng của mình', x.goal || 'Đi theo kế hoạch 5 năm mà mình đã viết', 38, 700, 2], ['Hướng đi trong 5 năm tới', x.p.dir, 31, 600, 1], ['Việc đang làm mỗi tuần', x.p.now, 31, 600, 2], ['Thói quen đang rèn', x.slg ? '' : x.hb[x.hb.length - 1], 31, 600, 2]].filter(function (b) { return has(b[1]); });
      var M = x.slg ? 370 : 480; /* chỗ trống cho ô mục tiêu; dài quá thì bỏ bớt mục ở cuối */
      B.forEach(function (b) { g.font = b[3] + ' ' + b[2] + 'px ' + (b[3] >= 700 ? F : I); b.l = lines(g, b[1], 760, b[4]); });
      function tall() { return B.reduce(function (n, b) { return n + b[2] + 8 + b.l.length * (b[2] + 12) + 22; }, 52) - 18 - B[B.length - 1][2] + 12; }
      while (B.length > 1 && tall() > M) B.pop(); H = tall(); z = (M - H) / 2;
      a = [80, 642 + z, 840, H]; if (g.roundRect) g.roundRect(a[0], a[1], a[2], a[3], 24); else g.rect(a[0], a[1], a[2], a[3]); g.fill();
      y = a[1] + 52; B.forEach(function (b) { T(b[0], 120, y, 24, 700, '#7A5200', F, 'left'); y += b[2] + 8; b.l.forEach(function (t) { T(t, 120, y, b[2], b[3], '#18203F', F, 'left'); y += b[2] + 12; }); y += 22; });
      if (x.slg) { g.font = '700 34px ' + F; a = lines(g, '“' + x.slg + '”', 820, 2); y = a.length > 1 ? 1066 : 1090; a.forEach(function (t) { T(t, 500, y, 34, 700, '#FFE9B0'); y += 46; }); }
      /* cuống vé */
      T('19/19', 80, 1330, 96, 800, '#FFC93C', F, 'left'); T('ga đã qua', 84, 1376, 26, 500, '#fff', F, 'left'); T('Proskills', 500, 1312, 30, 700, '#fff', F, 'left'); T('Học phần 1, 2, 3', 500, 1352, 25, 500, '#DCE6FB', F, 'left');
      g.save(); g.translate(864, 1312); g.rotate(-.07); g.fillStyle = '#B8372A'; g.fillRect(-58, -58, 116, 116); g.strokeStyle = 'rgba(255,235,221,.75)'; g.lineWidth = 3; g.strokeRect(-49, -49, 98, 98); T('匠', 0, 25, 70, 700, '#FFEBDD', J); g.restore();
      return c.toDataURL('image/png');
    }

    /* ---------- báo cáo: các mục giống nhau ở chữ và ở ảnh ---------- */
    function rep() {
      var x = sum(), p = x.p;
      return [{ l: 'Học viên', t: (d().hv || {}).n || (d().hv || {}).cls || (d().hv || {}).id ? E.set.me() : '' }, { l: 'Thầy Cô hướng dẫn', t: (d().hv || {}).t }, { l: 'Kết quả', t: 'Đã qua 19/19 ga, từ ' + dmy(x.t0) + ' đến ' + dmy(x.t1) + '.' + (x.lop[1] ? '\nTrước khi đến lớp: đã chuẩn bị ' + x.lop[0] + '/' + x.lop[1] + ' buổi.' : '') }, { l: 'Mục tiêu đầu tiên', t: x.goalFull || x.goal }, { l: 'Hướng đi trong 5 năm tới', t: p.dir + (p.why ? '\nVì sao: ' + p.why : '') }, { l: 'Các mốc chính', t: p.ms.join('\n') }, { l: 'Việc đang làm mỗi tuần', t: p.now }, { l: 'Thói quen đang rèn', t: x.hb.slice(-3).join('\n') }, { l: 'Điều em cần được giúp', t: p.help }, { l: 'Lời nhắn cho Thầy Cô', t: x.ask }].filter(function (b) { return has(b.t); });
    }
    function txt() { return 'BÁO CÁO HOÀN THÀNH KHÓA CAREER DESIGN CHO KỸ SƯ\n' + (E.set.me() === S().name ? 'Học viên: ' + S().name + '\n' : '') + '\n' + rep().map(function (b) { return b.l + ':\n' + b.t; }).join('\n\n'); }
    function repPNG(cb) { E.lopCard({ ses: 'Báo cáo gửi Thầy Cô', t: 'Hoàn thành khóa Career Design' }, rep(), cb); }

    function h() {
      var x = sum(), hub = !!(W.PS && W.PS.evidence), r = d().rp || {};
      function row(ic, l, t, a) { return has(t) ? '<a class="gcd" href="' + a + '"><i>' + A.pic(ic, 38) + '</i><span><small>' + esc(l) + '</small><b>' + esc(t).replace(/\n/g, '<br>') + '</b></span>' + A.ic('next', 18) + '</a>' : ''; }
      return '<img class="cardimg vei" id="vei" alt="Vé hoàn thành hành trình của ' + esc(S().name) + '"><a class="btn btn--soft pgt" id="ved" download="ve-hoan-thanh.png">Lưu vé vào máy</a>' +
        '<h2 class="pgb">Mục tiêu bạn sẽ mang theo</h2><p class="cap">Đây là những điều quan trọng nhất bạn đã viết trong khóa. Bấm vào nếu bạn muốn sửa.</p>' + row('plan', 'Mục tiêu đầu tiên' + (x.dl ? ', hạn ' + dmy(x.dl) : ''), x.goal, '#/9/3') + row('plane', 'Hướng đi trong 5 năm tới', x.p.dir, '#/15/2') + row('calendar', 'Việc đang làm mỗi tuần', x.p.now, '#/19/2') + row('clock', 'Thói quen gần đây nhất', x.hb[x.hb.length - 1], '#/so') +
        '<div class="slg slg--l pgt"><small>Câu slogan của bạn</small><div id="slg">' + slgH() + '</div></div>' +
        '<h2 class="pgb" id="rpt">Gửi báo cáo cho Thầy Cô</h2><p class="cap">' + (hub ? 'Báo cáo được gửi qua Oden Hub. Bạn xem lại trước khi gửi nhé.' : 'Khóa học không tự gửi gì cả. Bạn xem lại, rồi tự gửi cho Thầy Cô qua ứng dụng nhắn tin.') + '</p>' +
        '<label class="fl"><span>Lời nhắn cho Thầy Cô <small>(không bắt buộc)</small></span><textarea id="rpm" rows="3" maxlength="400" placeholder="Ví dụ: Em chưa chắc về mốc N2 ở năm 3, em muốn được Thầy Cô góp ý.">' + esc(r.m) + '</textarea></label>' +
        '<details class="more"><summary>Xem nội dung báo cáo</summary><div id="rpv">' + repH() + '</div></details>' +
        '<button type="button" class="btn btn--go" id="rps">' + (hub ? 'Gửi trên Oden Hub' : 'Gửi báo cáo') + '</button><div class="row rp2 pgt"><button type="button" class="btn btn--soft" id="rpc">Chép chữ</button><a class="btn btn--soft" id="rpd" download="bao-cao-career-design.png">Lưu ảnh</a></div><p class="cap" id="rpo" role="status">' + (r.t ? 'Lần gửi gần nhất: ' + dmy(r.t) + '.' : '') + '</p>';
    }
    function repH() { return rep().map(function (b) { return '<div class="sv"><small>' + esc(b.l) + '</small><p>' + esc(b.t).replace(/\n/g, '<br>') + '</p></div>'; }).join(''); }
    function w() {
      var T = 0, png = '';
      function vt() { fonts(function () { var u; if (!q('#vei')) return; u = ticket(); q('#vei').src = u; q('#ved').href = u; }); }
      function rp() { if (!q('#rpv')) return; q('#rpv').innerHTML = repH(); repPNG(function (u) { png = u; if (q('#rpd')) q('#rpd').href = u; }); }
      function sent() { (d().rp = d().rp || {}).t = Date.now(); E.save(); if (q('#rpo')) q('#rpo').textContent = 'Lần gửi gần nhất: hôm nay.'; }
      function copy(cb) { var t = txt(), a; function old() { a = D.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; D.body.appendChild(a); a.select(); try { D.execCommand('copy'); } catch (e) {} a.remove(); cb(); } if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(cb, old); else old(); }
      vt(); rp(); slgW(vt);
      on(q('#rpm'), 'input', function () { (d().rp = d().rp || {}).m = this.value; E.save(); W.clearTimeout(T); T = W.setTimeout(rp, 400); });
      on(q('#rpc'), 'click', function () { copy(function () { E.say('Đã chép. Bạn mở ứng dụng nhắn tin và dán vào nhé.'); }); });
      on(q('#rps'), 'click', function () {
        if (W.PS && W.PS.evidence) { E.save(); W.PS.evidence('cdks', ev()); sent(); if (W.PSCourseReports) W.PS.sendReport(); else if (W.PS.url) W.location.href = W.PS.url(''); return; }
        function text() { if (navigator.share) navigator.share({ title: 'Báo cáo Career Design cho Kỹ sư', text: txt() }).then(sent, function () {}); else copy(function () { sent(); E.say('Đã chép báo cáo. Bạn dán vào tin nhắn gửi Thầy Cô nhé.'); }); }
        try { var b = W.atob(png.split(',')[1]), u = new Uint8Array(b.length), i, f; for (i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); f = new File([u], 'bao-cao-career-design.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: txt() }).then(sent, function () {}); return; } } catch (e) {}
        text();
      });
    }

    /* ---------- khuôn chung của Oden Hub ---------- */
    function ev() {
      var U = [], ac = [], it = [], x = sum(), n; function own(a, l, v) { if (has(v)) it.push({ a: a, q: l, k: 'write', own: String(v) }); }
      for (n = 1; n <= E.TOTAL; n++) (function (n) {
        var P = E.parts(n), ks = {}; U.push(['g' + n, 'Ga ' + n + ' · ' + TR.stops[n].ga]); function id(k) { return n + '.' + (k + 1); }
        P.forEach(function (p, i) { var k; ac.push({ id: id(i), t: p[0], u: 'g' + n, warm: 0, done: ((d().pt || {})[n] || {})[i] || 0, redo: 0, mins: p[4] || 0 }); for (k = p[2]; k <= p[3]; k++) { ks[W.CDKS_ACTS[n].steps[k - 1].key] = id(i); if (W.CDKS_ACTS[n].steps[k - 1].sub) ks[W.CDKS_ACTS[n].steps[k - 1].sub.key] = id(i); } });
        (W.CDKS_ACTS[n].saved || []).forEach(function (s) { own(ks[s[0]] || id(0), s[1], E.val(n, s[0])); }); if (d()['hb' + n] && d()['hb' + n].w) own(ks['hb' + n] || id(P.length - 1), 'Thói quen của ga', E.K.habit.say(d()['hb' + n]));
        own(id(P.length - 1), 'Ghi chú của bạn', (d().nt || {})[n]);
      })(n);
      return { v: 1, ver: W.CDKS_VER, units: U, acts: ac, items: it, facts: [['goal', 'Mục tiêu đầu tiên', x.goal], ['dir', 'Hướng đi trong 5 năm tới', x.p.dir], ['why', 'Vì sao chọn hướng này', x.p.why], ['ms', 'Các mốc chính', x.p.ms.join(' | ')], ['now', 'Việc đang làm mỗi tuần', x.p.now], ['help', 'Điều cần được giúp', x.p.help], ['habit', 'Thói quen đang rèn', x.hb.join(' | ')], ['motto', 'Slogan', x.slg], ['ask', 'Lời nhắn cho Thầy Cô', x.ask]].filter(function (r) { return has(r[2]); }) };
    }
    return { back: back, flipW: flipW, h: h, w: w, ev: ev, slgH: slgH, slgW: slgW, sum: sum, rep: rep, txt: txt };
  };
})(window, document);
