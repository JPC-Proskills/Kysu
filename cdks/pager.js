/* =========================================================
   CDKS · CHIA MỘT MÀN THÀNH NHIỀU TRANG NGẮN (pager.js), từ bản 0.18.0 — ES5.
   Mỗi phần tử con của .scr là một khối. Mỗi lần chỉ hiện vừa một màn hình, phần còn lại chờ học viên bấm Tiếp.
   Khối đi liền với khối sau: h1, h2, .lt, .gk, .gkb (banner Góc kỹ năng), .pgk. Khối đi liền với khối trước: .cap, .pgt.
   .pgb = luôn bắt đầu trang mới. .pgs = hộp bọc, từng phần tử bên trong được tính là một khối.
   Người học bấm một lựa chọn mà nhận xét nằm ở trang sau: nút Tiếp sáng lên. Bấm nút lớn (.btn) thì tự mở trang có kết quả.
   ========================================================= */
(function (W, D) {
  'use strict';
  /* những cặp phải nằm cùng một trang: chỗ kéo, bấm và chỗ xem kết quả */
  var KEEP = '.cap:not(.ctl+.cap):not(.wk+.cap),.pgt,.lab+.lt,.seg2+.ntw,.ntw+.ctl,.seg2+.pcb,.pcb+.ctl,#sb+.ctl,.wkp+.wk,.abt+.abp,#s9+.s9l,#s9p,.cvw+.cvt,.cvt+.cvb,.b3+.b3n,.b3n+.b3q,.rdr+.rdl,.g5+.btn,.g5p+.btn,.yb+#cm,.plc+.btn';
  W.CDKS_PAGER = function (o) { /* o = { app, bar, on(): màn này có chia trang không, paint(): vẽ lại nút và tiến độ, turned(phần): vừa sang phần sau, rm } */
    var B = [], a = 0, end = 0, hist = [], sg = [], pa = -1, big = 0, vw = W.innerWidth, HT = [], fl = -1; /* fl: đang bấm Tiếp thì trang mới phải nằm sau khối này, để không bao giờ đứng yên một chỗ */
    function m(e, s) { try { return e.matches(s); } catch (x) { return false; } }
    function list() {
      var s = o.app.querySelector('.scr'), l = []; if (!s) return l;
      (function add(p) { [].forEach.call(p.children, function (e) { if (m(e, '.ah,#out,.ov,#pgx')) return; if (m(e, '.sub,.pgs')) add(e); else l.push(e); }); })(s); return l;
    }
    function sig(e) { return e.tagName + '.' + (e.getAttribute('class') || '').split(' ')[0] + '#' + e.id; }
    function height(e) { var r = e.getBoundingClientRect().height, c; if (!r) return 0; c = W.getComputedStyle(e); return (e.offsetHeight || r) + Math.max(parseFloat(c.marginTop) || 0, parseFloat(c.marginBottom) || 0); }
    function head(e) { return m(e, 'h1,h2,.lt,.gk,.gkb,.pgk'); }
    function groupStart(i) { while (i > 0 && (head(B[i - 1]) || m(B[i], KEEP)) && !m(B[i], '.pgb')) i--; return i; }
    function groupEnd(i, H) { var j = i; while (j < B.length - 1 && (head(B[j]) || !H[j])) j++; j++; while (j < B.length && (!H[j] || m(B[j], KEEP) || head(B[j - 1])) && !m(B[j], '.pgb')) j++; return j; }
    function room() { var h = o.app.querySelector('.ah'); return Math.max(380, Math.min(680, W.innerHeight - (h ? h.offsetHeight + 28 : 16) - 92)); }
    /* từ khối a0 thì một trang chứa được đến khối nào (chiều cao các khối nằm ở HT) */
    function pack(a0) {
      var i = a0, j, y, g, h = 0, R = room();
      while (i < B.length) {
        j = groupEnd(i, HT); for (g = 0, y = i; y < j; y++) g += HT[y];
        if (i > a0 && (m(B[i], '.pgb') || !(h + g <= R || (a0 === 0 && h < 230 && h + g <= R * 1.03)))) break;
        h += g; i = j;
      }
      return i;
    }
    /* số trang còn lại, tính cả trang đang xem */
    function left() { var i = end, k = 1; while (i < B.length && k < 40) { if (!B.slice(i).some(function (e, x) { return HT[i + x]; })) break; i = Math.max(i + 1, pack(i)); while (i < B.length && m(B[i], KEEP) && !m(B[i], '.pgb')) i++; k++; } return k; }
    function layout(mode) {
      var H, i, j; if (!o.on()) { B = []; end = 0; return; }
      B = list(); if (mode === 'new') { a = 0; hist = []; pa = -1; }
      B.forEach(function (e) { e.classList.remove('pgh'); }); [].forEach.call(o.app.querySelectorAll('.sub.pgh,.pgs.pgh'), function (e) { e.classList.remove('pgh'); });
      H = B.map(height); if (a >= B.length) a = B.length ? B.length - 1 : 0; i = groupStart(a); a = i > fl ? i : a; fl = -1;
      HT = H; i = pack(a);
      /* đang xem mà chữ dài thêm thì không giấu khối vừa hiện */
      if (mode !== 'new' && a === pa) for (j = i; j < end && j < B.length && sig(B[j]) === sg[j]; j++) i = j + 1;
      while (i > a && i < B.length && m(B[i], KEEP) && !m(B[i], '.pgb')) i++;
      end = i; pa = a; sg = B.map(sig);
      B.forEach(function (e, k) { e.classList.toggle('pgh', k < a || k >= end); });
      [].forEach.call(o.app.querySelectorAll('.sub,.pgs'), function (e) { if (![].some.call(e.children, function (c) { return !c.classList.contains('pgh'); })) e.classList.add('pgh'); });
      o.paint();
    }
    function turn(to, back) { var s; if (!back) { hist.push(a); if (to > a) fl = a; } a = to; layout('turn'); if (!back && o.turned) o.turned({ h: hist.slice(), a: a }); W.scrollTo(0, 0); s = o.app.querySelector('.scr'); if (s && !o.rm) { s.classList.remove('pgin', 'pgin--b'); void s.offsetWidth; s.classList.add(back ? 'pgin--b' : 'pgin'); } }
    function at(e) { for (var i = 0; i < B.length; i++) if (B[i].contains(e)) return i; return -1; }
    function more() { return o.on() && end < B.length && B.slice(end).some(function (e) { return e.childNodes.length && !e.hidden; }); }
    /* cho thấy một phần tử; nếu nó ở trang khác thì mở trang đó hoặc nhắc bấm Tiếp */
    function into(e, opt) {
      var i, n; if (!e) return; i = at(e);
      if (i >= 0 && B[i].classList.contains('pgh')) { if (big || i < a) turn(groupStart(i)); else if ((n = o.bar.querySelector('#nxt'))) { n.classList.remove('pulse'); void n.offsetWidth; n.classList.add('pulse'); } return; }
      e.scrollIntoView(opt || { block: 'nearest', behavior: o.rm ? 'auto' : 'smooth' });
    }
    D.addEventListener('click', function (e) { big = !!(e.target.closest && e.target.closest('.btn,.dots button')); }, true);
    o.bar.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#nxt') && more()) { e.stopPropagation(); e.preventDefault(); turn(end); } }, true);
    W.addEventListener('resize', function () { var f = D.activeElement; if (W.innerWidth === vw && f && /INPUT|TEXTAREA/.test(f.tagName) && f.type !== 'range') return; vw = W.innerWidth; if (o.on() && B.length) { pa = -1; layout('size'); } });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { if (o.on() && B.length && a === 0) layout('size'); });
    return {
      /* trang đang xem chỉ có lời dẫn, phần làm bài nằm ở trang sau */
      intro: function () { return a === 0 && more() && B.slice(0, end).every(function (e) { return m(e, 'h1,p,.gkb') || !e.offsetHeight; }); },
      /* mở lại đúng phần đã ghi trong lịch sử của máy; st = { h: các phần đã qua, a: khối đầu của phần này } */
      restore: function (st, anim) { var b = st.a < a; hist = st.h.slice(); if (anim && st.a !== a) { if (b) turn(st.a, 1); else { a = st.a; layout('turn'); W.scrollTo(0, 0); } } else { a = st.a; layout('turn'); } },
      prev: function () { if (a <= 0) return false; turn(hist.length ? hist.pop() : 0, 1); return true; },
      last: function () { for (var k = 0; k < 30 && more(); k++) { hist.push(a); a = end; layout('turn'); } },
      layout: layout, more: more, into: into, first: function () { return a === 0; },
      at: function () { return hist.length; }, left: left,
      open: function (s) { var e = o.app.querySelector(s), i = e ? at(e) : -1; if (i > 0) turn(groupStart(i)); }
    };
  };
})(window, document);
