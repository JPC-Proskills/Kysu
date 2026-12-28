/* =========================================================
   CDKS · CHIA MỘT MÀN THÀNH NHIỀU TRANG NGẮN (pager.js), từ bản 0.18.0 — ES5.
   Mỗi phần tử con của .scr là một khối. Mỗi lần chỉ hiện vừa một màn hình, phần còn lại chờ học viên bấm Tiếp.
   Khối đi liền với khối sau: h1, h2, .lt, .gk, .gkb (banner Góc kỹ năng), .pgk. Khối đi liền với khối trước: .cap, .pgt.
   .pgb = nên bắt đầu trang mới, trừ khi trang đó quá ngắn (từ 0.20.8). .pgj = đi liền khối trước. .pgs = hộp bọc, từng phần tử bên trong được tính là một khối.
   Người học bấm một lựa chọn mà nhận xét nằm ở trang sau: nút Tiếp sáng lên. Bấm nút lớn (.btn) thì tự mở trang có kết quả.
   ========================================================= */
(function (W, D) {
  'use strict';
  /* những cặp phải nằm cùng một trang: chỗ kéo, bấm và chỗ xem kết quả */
  var KEEP = '.kpw+.kph,.kph+.kpl,#qd+.desk,.cap:not(.ctl+.cap):not(.wk+.cap),.pgt,.lab+.lt,.seg2+.ntw,.ntw+.ctl,.seg2+.pcb,.pcb+.ctl,#sb+.ctl,.wkp+.wkr,.wkr+.wk,.wk+.chk,.try+.yb,.try+.tip1,.tip1+.yb,.abt+.abp,#s9+.s9l,#s9p,.cvw+.cvt,.cvt+.cvb,.b3+.b3n,.b3n+.b3q,.rdr+.rdl,.g5+.btn,.g5p+.btn,.yb+#cm,.plc+.btn,.pgj,.paper+.opts,.cardimg+.btn,.cardimg+.pgc,.hbs+.tip,.hbf+.hbf,.seg2+.sl,.wp__h+.wp,.wp+.wp__i,.ino~.inr,.cap+.cll,.k-plan6 .yb+.chk,.k-plan6 .chk+.req,.k-plan6 .req+.btn,.kit+.desk,.jg__s+.jg__s';
  W.CDKS_PAGER = function (o) { /* o = { app, bar, on(): màn này có chia trang không, paint(): vẽ lại nút và tiến độ, turned(phần): vừa sang phần sau, rm } */
    var B = [], a = 0, end = 0, hist = [], sg = [], pa = -1, big = 0, vw = W.innerWidth, HT = [], fl = -1; /* fl: đang bấm Tiếp thì trang mới phải nằm sau khối này, để không bao giờ đứng yên một chỗ */
    function m(e, s) { try { return e.matches(s); } catch (x) { return false; } }
    function list() {
      var s = o.app.querySelector('.scr'), l = []; if (!s) return l;
      (function add(p) { [].forEach.call(p.children, function (e) { if (m(e, '.ah,#out,.ov,#pgx')) return; if (m(e, '.sub,.pgs')) add(e); else l.push(e); }); })(s); return l;
    }
    function sig(e) { return e.tagName + '.' + (e.getAttribute('class') || '').split(' ')[0] + '#' + e.id; }
    function height(e) { var r = e.getBoundingClientRect().height, c; if (m(e, 'img.cardimg') && !e.naturalHeight && !e.hidden) return e.parentNode.clientWidth; if (!r) return 0; c = W.getComputedStyle(e); return (e.offsetHeight || r) + Math.max(parseFloat(c.marginTop) || 0, parseFloat(c.marginBottom) || 0); }
    function head(e) { return m(e, 'h1,h2,.lt,.gk,.gkb,.pgk'); }
    function talk(e) { return m(e, '.shin,.cap,p,.btn--link') || (e.children.length > 0 && !m(e, '.cll,section') && [].every.call(e.children, function (c) { return m(c, '.shin,.cap,p,.btn--link'); })); } /* chỉ là lời Shin hay một dòng chú thích: không để đứng một mình một trang */
    function groupStart(i) { while (i > 0 && (head(B[i - 1]) || m(B[i], KEEP)) && !m(B[i], '.pgb')) i--; return i; }
    function room() { var h = o.app.querySelector('.ah'); return Math.max(380, Math.min(680, W.innerHeight - (h ? h.offsetHeight + 28 : 16) - 92)); }
    /* Chia từ khối a0 đến hết: thử mọi cách ngắt rồi lấy cách có tổng điểm trừ nhỏ nhất, để không còn trang chỉ có một dòng
       hay lời dẫn nằm riêng một trang, tách khỏi chỗ làm bài. Trả về [khối bắt đầu trang sau, số trang]. Chiều cao các khối nằm ở HT. */
    function split(a0) {
      var n = B.length, R = room(), best = [], i, j, h, top, seen, lead, only, c, f, l, soft, brk = [], x, last;
      for (i = a0, last = null; i <= n; i++) { /* brk[i]: điểm trừ khi sang trang mới ngay trước khối i; -1 là không được ngắt */
        x = B[i]; if (i === n) { brk[i] = 0; break; }
        brk[i] = !HT[i] || (last && head(last)) || (m(x, KEEP) && !m(x, '.pgb,.pgt')) ? -1 : m(x, '.pgb,h1,h2,.lt,.gk,section') ? 0 : m(x, '.pgt') ? 60 : m(x, '.btn,.shin,.tik,.read,.off') ? 50 : last && m(last, 'p,.shin') && !m(x, 'p') ? 40 : 15;
        if (HT[i]) last = x;
      }
      best[n] = [0, n, 0];
      for (i = n - 1; i >= a0; i--) {
        if (i > a0 && brk[i] < 0) continue;
        h = 0; top = R; soft = 0; seen = 0; only = true; lead = i === 0; best[i] = null;
        for (j = i + 1; j <= n; j++) {
          x = HT[j - 1]; h += x; if (x > top) top = x;
          if (seen && x && m(B[j - 1], '.pgb')) soft += 70;
          if (x) { seen = 1; if (!m(B[j - 1], 'h1,h2,p,.kpm,.kpw,.qbox,.tip')) lead = false; if (!talk(B[j - 1])) only = false; }
          if (j < n && (brk[j] < 0 || !best[j])) continue;
          if (!seen) { c = 0; f = 0; } else { f = h / top; l = Math.max(0, h / R - 1.5); c = 45 + soft + (lead && j < n ? 500 : 0) + (only && i ? 420 : 0) + (f > 1 ? 2500 * (f - 1) * (f - 1) : 0) + 900 * l * l + (h < .45 * R ? 400 * (.45 - h / R) : 0); }
          c += best[j][0] + (j < n && best[j][2] ? brk[j] : 0);
          if (!best[i] || c < best[i][0]) best[i] = [c, j, best[j][2] + (seen ? 1 : 0)];
          if (h > 2.4 * top) break;
        }
      }
      return best[a0] ? [best[a0][1], best[a0][2]] : [n, 0];
    }
    function pack(a0) { return split(a0)[0]; }
    /* số trang còn lại, tính cả trang đang xem */
    function left() { return 1 + (end < B.length ? split(end)[1] : 0); }
    function layout(mode) {
      var H, i, j, P0 = HT; if (!o.on()) { B = []; end = 0; return; }
      B = list(); if (mode === 'new') { a = 0; hist = []; pa = -1; }
      B.forEach(function (e) { e.classList.remove('pgh'); }); [].forEach.call(o.app.querySelectorAll('.sub.pgh,.pgs.pgh'), function (e) { e.classList.remove('pgh'); });
      H = B.map(height); if (a >= B.length) a = B.length ? B.length - 1 : 0; i = groupStart(a); a = i > fl ? i : a; fl = -1;
      HT = H; i = pack(a);
      /* đang xem mà chữ dài thêm thì không giấu khối vừa hiện */
      if (mode !== 'new' && a === pa) for (j = i; j < end && j < B.length && sig(B[j]) === sg[j] && !(!P0[j] && H[j] && m(B[j], '.pgb')); j++) i = j + 1; /* khối .pgb lúc nãy còn trống mà giờ có nội dung thì sang trang mới */
      while (i > a && i < B.length && m(B[i], KEEP) && !m(B[i], '.pgb')) i++;
      end = i; pa = a; sg = B.map(sig);
      B.forEach(function (e, k) { e.classList.toggle('pgh', k < a || k >= end); });
      [].forEach.call(o.app.querySelectorAll('.sub,.pgs'), function (e) { if (![].some.call(e.children, function (c) { return !c.classList.contains('pgh'); })) e.classList.add('pgh'); });
      o.paint();
    }
    function turn(to, back) { var s, n = o.bar.querySelector('#nxt'); if (n) n.classList.remove('pulse'); if (!back) { if (to > a) { hist.push(a); fl = a; } else while (hist.length && hist[hist.length - 1] >= to) hist.pop(); /* mở lại trang trước đó thì thanh tiến độ không dài thêm */ } a = to; layout('turn'); if (!back && o.turned) o.turned({ h: hist.slice(), a: a }); W.scrollTo(0, 0); s = o.app.querySelector('.scr'); if (s && !o.rm) { s.classList.remove('pgin', 'pgin--b'); void s.offsetWidth; s.classList.add(back ? 'pgin--b' : 'pgin'); } }
    function at(e) { for (var i = 0; i < B.length; i++) if (B[i].contains(e)) return i; return -1; }
    function more() { return o.on() && end < B.length && B.slice(end).some(function (e) { return e.childNodes.length && !e.hidden; }); }
    /* cho thấy một phần tử; nếu nó ở trang khác thì mở trang đó hoặc nhắc bấm Tiếp */
    function into(e, opt) {
      var i, n; if (!e) return; i = at(e);
      if (i >= 0 && B[i].classList.contains('pgh')) { if (big || i < a) turn(groupStart(i)); else if ((n = o.bar.querySelector('#nxt'))) { n.classList.remove('pulse'); void n.offsetWidth; n.classList.add('pulse'); } return; }
      e.scrollIntoView(opt || { block: 'nearest', behavior: o.rm ? 'auto' : 'smooth' });
    }
    D.addEventListener('click', function (e) { big = !!(e.target.closest && e.target.closest('.btn,.dots button')); }, true);
    o.bar.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#nxt') && o.hold && o.hold()) { e.stopPropagation(); e.preventDefault(); return; } if (e.target.closest && e.target.closest('#nxt') && more()) { e.stopPropagation(); e.preventDefault(); turn(end); } }, true);
    W.addEventListener('resize', function () { var f = D.activeElement; if (W.innerWidth === vw && f && /INPUT|TEXTAREA/.test(f.tagName) && f.type !== 'range') return; vw = W.innerWidth; if (o.on() && B.length) { pa = -1; layout('size'); } });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { if (o.on() && B.length && a === 0) layout('size'); });
    return {
      /* trang đang xem chỉ có lời dẫn, phần làm bài nằm ở trang sau */
      intro: function () { return a === 0 && more() && B.slice(0, end).every(function (e) { return m(e, 'h1,p,.gkb,.dots') || !e.offsetHeight; }); },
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
