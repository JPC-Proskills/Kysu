/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 1 (kinds-p1.js) thêm từ bản 0.11.0 — ES5, nạp trước engine.js.
   road = đường đến ngày bay (ga 1) · news = tin báo Nhật (ga 4, chữ ở news.js) · net = tiền còn lại mỗi tháng (ga 4).
   Các kiểu màn khác của ga 1 đến 5 nằm trong engine.js.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE1 = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function src(s) { return s ? ' Nguồn: <a target="_blank" rel="noopener" href="' + s[1] + '">' + esc(s[0]) + '</a>.' : ''; }

    /* ---------- ga 1: chọn mức tiếng Nhật, thấy số tháng, rồi chọn bước cần cố nhiều nhất ---------- */
    K.road = {
      mon: function (n) { var t = new Date(); t = new Date(t.getFullYear(), t.getMonth() + n, 1); return (t.getMonth() + 1) + '/' + t.getFullYear(); },
      h: function (s) {
        var x = get(s), o = E.find(s.opts, x.v), u = E.U(), op = u.o == null ? x.b || 0 : u.o, me = this; if (o) (x.sn = x.sn || {})[op] = 1; /* x.sn = các bước đã xem */
        return head(s) + '<div class="rdo">' + s.opts.map(function (z) { return '<button type="button" class="cp" data-v="' + z.v + '" aria-pressed="' + (x.v === z.v) + '"><b>' + esc(z.t) + '</b>' + (z.d ? '<small>' + esc(z.d) + '</small>' : '') + '</button>'; }).join('') + '</div>' +
          (o ? '<div class="rdm" id="rdm"><b>' + o.m[0] + ' đến ' + o.m[1] + ' tháng</b><span>Nếu bắt đầu học từ hôm nay, bạn sẽ học xong vào khoảng tháng ' + me.mon(o.m[0]) + ' đến tháng ' + me.mon(o.m[1]) + '.</span></div><p class="cap">' + esc(s.cap) + src(s.src) + '</p>' +
            (x.b == null ? '<p class="rdt">Bạn bấm <b>Tiếp</b> để xem từng bước, xem đủ ' + s.stops.length + ' bước rồi chọn bước khó nhất nhé.</p>' : '') + '<ol class="rds">' + s.stops.map(function (z, i) {
              var on1 = op === i; return '<li class="' + (i < o.at ? 'dn' : i === o.at ? 'at' : '') + (on1 ? ' on' : '') + '"><button type="button" data-i="' + i + '" aria-expanded="' + on1 + '"><i>' + A.pic(z[0], 40) + '</i><span><b>' + esc(z[1]) + '</b>' + (i === o.at ? '<em>Bạn đang ở đây</em>' : i < o.at ? '<em class="k">Đã xong</em>' : '') + (x.b === i ? '<em class="b">Mình cần cố nhiều nhất</em>' : '') + '</span></button>' +
                (on1 ? '<div class="rds__b"><p>' + esc(z[2]) + '</p></div>' : '') + '</li>';
            }).join('') + '</ol>' + '<section class="rdq pgb"><h2>' + esc(s.ask) + '</h2><div class="opts opts--1">' + s.stops.map(function (z, i) { return i < o.at ? '' : '<button type="button" class="opt opt--i" data-b="' + i + '" aria-pressed="' + (x.b === i) + '">' + A.pic(z[0], 30) + '<span>' + esc(z[1]) + '</span></button>'; }).join('') + '</div></section>' + (x.b == null ? '' : shinSay(s.stops[x.b][3], 'proud')) : '');
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-v]', 'click', function (b) { x.v = b.getAttribute('data-v'); u.o = null; if (x.b != null && x.b < E.find(s.opts, x.v).at) x.b = null; redo(); });
        each('[data-i]', 'click', function (b) { u.o = +b.getAttribute('data-i'); E.draw(1); });
        each('[data-b]', 'click', function (b) { x.b = +b.getAttribute('data-b'); redo(); E.show('.shin'); });
      },
      /* bấm Tiếp thì mở bước kế tiếp, xem đủ 5 bước mới sang phần chọn */
      nx: function (s) { var x = get(s), i; if (!x.v || x.b != null || !E.vis(q('.rds'))) return -1; for (i = 0; i < s.stops.length; i++) if (!(x.sn || {})[i]) return i; return -1; },
      nxl: function (s) { var i = this.nx(s); return i < 0 ? '' : 'Tiếp: bước ' + (i + 1) + '/' + s.stops.length; },
      hold: function (s) { var x = get(s), i = this.nx(s), e; if (i >= 0) { E.U().o = i; redo(); e = q('.rds .on'); if (e) e.scrollIntoView({ block: 'nearest', behavior: E.RM ? 'auto' : 'smooth' }); return 1; } return [['.rdo', x.v, 'Bạn chọn trình độ tiếng Nhật của mình nhé.'], ['.rdq', x.b != null, 'Bạn chọn một bước nhé.']]; },
      ok: function (s) { var x = get(s); return x.v && x.b != null; },
      val: function (s, x) { var o = E.find(s.opts, x.v); return o ? 'Tiếng Nhật: ' + o.t + '. Thời gian đào tạo: ' + o.m[0] + ' đến ' + o.m[1] + ' tháng' + (x.b == null ? '' : '\nBước cần cố nhiều nhất: ' + s.stops[x.b][1]) : ''; }
    };

    /* ---------- ga 4: tin báo bị che một chỗ, đoán rồi mở ---------- */
    K.news = {
      h: function (s) {
        var x = get(s), L = W.CDKS_NEWS, n = 0; while (n < L.length && x[n] != null) n++;
        return head(s) + L.map(function (z, i) {
          var v = x[i]; if (i > n) return '';
          return '<article class="nw' + (v == null ? '' : ' nw--o') + '" id="nw' + i + '"><header>' + A.pic(z.pic, 34) + '<p><b>' + esc(z.s) + '</b><small>' + esc(z.d) + '</small></p></header><p class="nw__t">' + esc(z.a) + ' <mark>' + (v == null ? '?' : esc(z.full)) + '</mark>' + (/^[,.]/.test(z.b) || !z.b ? '' : ' ') + esc(z.b) + (z.b ? '' : '.') + '</p>' +
            (v == null ? '<div class="nw__o">' + z.o.map(function (t, k) { return '<button type="button" class="cp" data-n="' + i + '" data-k="' + k + '">' + esc(t) + '</button>'; }).join('') + '</div>' :
              '<p class="nw__r' + (v === z.ok ? ' yes' : '') + '">' + (v === z.ok ? 'Bạn đoán đúng rồi.' : 'Bạn đoán: ' + esc(z.o[v]) + '.') + '</p><p>' + esc(z.w) + '</p><div class="nw__m"><small>Điều này có nghĩa gì với bạn?</small><p>' + esc(z.me) + '</p></div><a class="nw__u" target="_blank" rel="noopener" href="' + z.u + '">Đọc bài gốc</a>') + '</article>';
        }).join('');
      },
      w: function (s) { var x = get(s); each('[data-k]', 'click', function (b) { var i = +b.getAttribute('data-n'); x[i] = +b.getAttribute('data-k'); redo(); E.into(q('#nw' + i), { block: 'start', behavior: E.RM ? 'auto' : 'smooth' }); }); },
      rev: function (s) { return this.ok(s); },
      ok: function (s) { var x = get(s); return W.CDKS_NEWS.every(function (z, i) { return x[i] != null; }); }
    };

    /* ---------- ga 4: lương trừ dần còn bao nhiêu ----------
       Tỷ lệ lấy từ bảng của axxis cho lương 230.000 yên: bảo hiểm và thuế thu nhập 37.515 yên, thuế cư trú 8.741 yên (từ tháng 6 năm thứ hai). */
    var R1 = 37515 / 230000, R2 = 8741 / 230000, PT = [['t', 'Thuế, bảo hiểm', '#8C97BD'], ['h', 'Tiền nhà', '#7A55D3'], ['a', 'Ăn uống, đi lại', '#2C5BC4'], ['g', 'Gửi về nhà', '#F0A11F'], ['r', 'Còn lại', '#1E9E5A']];
    function mn(v) { return (Math.round(v * 10) / 10).toString().replace('.', ',') + ' man'; }
    /* cách tính thuế cư trú, có một ví dụ; dữ liệu ở tax của bước net */
    function taxH(t) {
      if (!t) return ''; function ps(l) { return l.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join(''); }
      return '<details class="more txr"><summary>' + esc(t.t) + '</summary>' + ps(t.p) + '<p class="txr__h">' + esc(t.h) + '</p><ul class="txr__l">' + t.rows.map(function (r) { return '<li class="' + (r[3] || '') + '"><span>' + esc(r[0]) + (r[2] ? '<small lang="ja">' + r[2] + '</small>' : '') + '</span><b>' + esc(r[1]) + '</b></li>'; }).join('') + '</ul>' + ps(t.p2) + '<p class="cap">' + esc(t.s) + src(t.src) + '</p></details>';
    }
    K.net = {
      st: function (s) { var x = get(s), k; if (x.l == null) for (k in s.start) x[k] = s.start[k]; return x; },
      calc: function (x, y) { var t = x.l * (R1 + (y ? R2 : 0)); return { t: t, h: x.h, a: x.a, g: x.g, r: Math.round((x.l - t - x.h - x.a - x.g) * 10) / 10 }; },
      body: function (s, x) {
        var c = this.calc(x, x.y), neg = c.r < 0, sum = Math.max(x.l, x.l - c.r), k = neg ? 'no' : c.r < 1.5 ? 'wa' : 'ok', o = this.calc(x, 0);
        return '<div class="ntb" role="img" aria-label="Còn lại ' + mn(c.r) + '">' + PT.map(function (p) { var v = Math.max(0, c[p[0]]); return v ? '<i style="flex:' + (v / sum * 100).toFixed(1) + ';background:' + p[2] + '"></i>' : ''; }).join('') + '</div><ul class="ntl">' + PT.map(function (p) { return '<li class="' + (p[0] === 'r' ? 'r r--' + k : '') + '"><i style="background:' + (p[0] === 'r' && neg ? '#C2402C' : p[2]) + '"></i><span>' + p[1] + '</span><b>' + mn(c[p[0]]) + '</b></li>'; }).join('') + '</ul>' +
          '<div class="lamp lamp--' + k + '"><i></i><b>' + (neg ? 'Tiêu nhiều hơn số tiền nhận về' : k === 'wa' ? 'Còn lại rất ít' : 'Mỗi tháng còn ' + mn(c.r)) + '</b><span>' + (neg ? 'Bạn thử giảm số tiền gửi về, tìm nhà rẻ hơn, hoặc tính lại mức lương mà mình cần nhé.' : k === 'wa' ? 'Chỉ cần một lần đi khám hoặc một tấm vé máy bay là hết. Mỗi tháng, bạn nên chừa lại ít nhất 1,5 man.' : 'Nếu giữ được như vậy, sau 12 tháng bạn để dành được khoảng ' + Math.round(c.r * 12) + ' man.') + (x.y ? ' Trong năm đầu, số còn lại mỗi tháng là ' + mn(o.r) + '.' : '') + '</span></div>';
      },
      h: function (s) {
        var x = this.st(s);
        return head(s) + '<div class="seg2"><div>' + ['Năm đầu', 'Từ tháng 6 năm thứ hai'].map(function (t, i) { return '<button type="button" class="cp" data-y="' + i + '" aria-pressed="' + (+!!x.y === i) + '">' + t + '</button>'; }).join('') + '</div></div><div class="ntw" id="nb1">' + this.body(s, x) + '</div><div class="ctl">' + ['l', 'h', 'a', 'g'].map(function (k) { var r = s.l[k]; return '<label><span class="ctl__l"><b>' + esc(r[0]) + '</b><i data-l="' + k + '">' + mn(x[k]) + '</i></span><input type="range" min="' + r[1] + '" max="' + r[2] + '" step="' + (k === 'l' ? 1 : .5) + '" value="' + x[k] + '" data-k="' + k + '"></label>'; }).join('') + '</div>' +
          (x.y2 ? shinSay('Từ tháng 6 của năm thứ hai, lương sẽ bị trừ thêm thuế cư trú. Vì vậy, dù lương không đổi thì số còn lại vẫn ít đi. Nếu định hứa với gia đình về số tiền gửi về, bạn nên tính theo năm thứ hai.', 'proud') + taxH(s.tax) : '<p class="lt">Bạn bấm cả nút “Từ tháng 6 năm thứ hai” ở đầu phần này, để xem số còn lại thay đổi thế nào nhé.</p>') + '<p class="cap">' + esc(s.cap) + src(s.src) + '</p>';
      },
      w: function (s) {
        var x = this.st(s), me = this;
        each('[data-y]', 'click', function (b) { x.y = +b.getAttribute('data-y'); if (x.y) x.y2 = 1; redo(); });
        each('.ctl input', 'input', function (b) { var k = b.getAttribute('data-k'); x[k] = +b.value; q('[data-l="' + k + '"]').textContent = mn(x[k]); q('#nb1').innerHTML = me.body(s, x); E.save(); E.nav(); });
      },
      ok: function (s) { var x = this.st(s); return x.y2 && this.calc(x, 1).r >= 0; },
      hold: function (s) { return [['[data-y="1"]', this.st(s).y2, 'Bạn bấm thêm nút “Từ tháng 6 năm thứ hai” để so sánh nhé.']]; },
      val: function (s, x) { return x.y2 ? 'Lương ' + mn(x.l) + ', gửi về nhà ' + mn(x.g) + ', còn lại ' + mn(this.calc(x, 1).r) + ' mỗi tháng (tính từ năm thứ hai)' : ''; }
    };
    return K;
  };
})(window);
