/* =========================================================
   CDKS · PHÓNG TO (zoom.js): xem một vật từ ngoài vào trong qua vài mức, ở phần Khởi động.
   Ga nào có: trường zoom của tech trong trip.js. Đang thử ở ga 3 (cảm biến ảnh).
   zoom: t tiêu đề, ph các khóa ảnh trong CDKS_PHOTO.k để ghi tên người chụp,
   l: từng mức { s kích thước, h tên, p giải thích, ph khóa ảnh hoặc d tên hình vẽ, at [ngang, dọc] % chỗ bấm để vào mức sau, go chữ trên chỗ bấm }.
   Bài lưu: S.d.zm[ga] = mức sâu nhất đã xem.
   ========================================================= */
var CDKS_ZOOM = function (E) {
  'use strict';
  var W = window, esc = E.esc, k = 0, kind = 1, step = null, last = 0;
  function all() { var d = E.S().d; return d.zm || (d.zm = {}); }
  function tx(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="13" font-weight="600" fill="' + (c || '#18203F') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; }
  /* một điểm ảnh cắt dọc. b = 0: dây dẫn nằm trên lớp bắt sáng (kiểu cũ), b = 1: dây dẫn nằm ở phía sau */
  var DRAW = {
    pixel: function (b) {
      var i, h = '<rect width="300" height="300" fill="#EEF3FD"/>', L = b ? 132 : 188, R = b ? 214 : 132;
      function wires(y) { var r = '<rect x="30" y="' + y + '" width="160" height="52" fill="#DCE1EE"/>'; [[36, 8], [146, 8], [36, 30], [128, 30]].forEach(function (z, j) { r += '<rect x="' + z[0] + '" y="' + (y + z[1]) + '" width="' + (j === 3 ? 56 : j === 2 ? 52 : 38) + '" height="11" rx="2" fill="#C9822B"/>'; }); return r; }
      h += '<path d="M30 92Q110 34 190 92Z" fill="#BFD6FA" stroke="#7FA5E6" stroke-width="2"/><rect x="30" y="92" width="160" height="38" fill="#4DB878"/>' + wires(R) +
        '<rect x="30" y="' + L + '" width="160" height="80" fill="#5C7FC9"/><rect x="30" y="' + L + '" width="160" height="80" fill="none" stroke="#3E62AE" stroke-width="2"/>';
      /* tia sáng: kiểu cũ có hai tia đập vào dây dẫn rồi dội lại */
      [46, 78, 110, 142, 174].forEach(function (x, j) {
        var stop = !b && (j === 0 || j === 4), y = stop ? 139 : L + 40;
        h += '<path class="zm__ray" d="M' + x + ' 14V' + y + (stop ? 'l' + (j ? 9 : -9) + '-13' : '') + '" fill="none" stroke="#FFB300" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + (stop ? '' : '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#FFE08A"/>');
      });
      function lb(y, t, u) { return '<path d="M192 ' + y + 'h10" stroke="#4A5275" stroke-width="2"/>' + tx(206, y + (u ? -3 : 5), t) + (u ? tx(206, y + 13, u) : ''); }
      return '<svg viewBox="0 0 300 300" role="img" aria-label="Một điểm ảnh cắt dọc, ' + (b ? 'dây dẫn nằm dưới lớp bắt sáng, cả năm tia sáng đều tới nơi' : 'dây dẫn nằm trên lớp bắt sáng, hai trong năm tia sáng bị dây chặn lại') + '">' + h + tx(196, 52, 'Ánh sáng') +
        lb(80, 'Thấu kính') + lb(111, 'Lọc màu') + lb(R + 26, 'Dây dẫn') + lb(L + 40, 'Lớp', 'bắt sáng') + '</svg>';
    }
  };
  function lens(z, l, n) {
    var x = z.l[l], d = x.d ? DRAW[x.d](kind) : W.CDKS_PHOTO.thumb(x.ph);
    return '<div class="zm__p" role="' + (x.ph ? 'img' : 'group') + '"' + (x.ph ? ' aria-label="' + esc(W.CDKS_PHOTO.k[x.ph].alt) + '"' : '') + '>' + d + '</div>' +
      (l < z.l.length - 1 ? '<button type="button" class="zm__t' + (x.at[1] < 40 ? ' zm__t--d' : '') + '" data-z="' + (l + 1) + '" style="left:' + x.at[0] + '%;top:' + x.at[1] + '%"><i></i><span>' + esc(x.go) + '</span></button>' : '');
  }
  function side(z, d) { var t = k + d; return '<button type="button" class="zm__b" data-z="' + t + '"' + (z.l[t] ? '' : ' disabled') + ' aria-label="' + (d < 0 ? 'Thu nhỏ' : 'Phóng to') + '">' + (d < 0 ? '−' : '+') + '</button>'; }
  function body(z, n) {
    var x = z.l[k];
    return '<ol class="zm__s" aria-label="Mức ' + (k + 1) + ' trên ' + z.l.length + '">' + z.l.map(function (y, i) { return '<li class="' + (i < k ? 'on' : i === k ? 'on at' : '') + '"></li>'; }).join('') + '</ol>' +
      (x.v ? '<div class="zm__k" role="group" aria-label="Kiểu cảm biến">' + x.v.map(function (y, i) { return '<button type="button" data-k="' + i + '" aria-pressed="' + (kind === i) + '">' + esc(y[0]) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="zm__x" role="status"><small>Mức ' + (k + 1) + '/' + z.l.length + ' · ' + esc(x.s) + '</small><h3>' + esc(x.h) + '</h3><p>' + esc(x.v ? x.v[kind][1] : x.p) + '</p></div>';
  }
  return {
    clear: function (n) { delete all()[n]; },
    h: function (n, z) {
      k = 0; kind = 1;
      return '<section class="zm pgb" id="zm"><h2>' + esc(z.t) + '</h2><div class="zm__w"><span>' + side(z, -1) + '</span><div class="zm__f" id="zmf">' + lens(z, 0, n) + '</div><span>' + side(z, 1) + '</span></div><div id="zmb">' + body(z, n) + '</div>' +
        '<details class="more zm__n"><summary>Nguồn ảnh</summary><p>' + esc(z.note) + '</p>' + W.CDKS_PHOTO.by(z.ph) + '</details></section>';
    },
    /* lần đầu xem thì nút Tiếp mở từng mức, xem đến mức cuối rồi mới sang trang sau */
    nxl: function () { return step && step.max() < last ? 'Tiếp: mức ' + (k + 2) + '/' + (last + 1) : ''; },
    next: function () { if (!this.nxl()) return 0; step.go(k + 1); return 1; },
    w: function (n, z, snd, paint) {
      var f = E.q('#zmf'), b = E.q('#zmb'), busy = 0; step = null; if (!f) return; last = z.l.length - 1; step = { go: go, max: function () { return all()[n] || 0; } };
      function wire() {
        E.qa('.zm__w>span').forEach(function (e, i) { e.innerHTML = side(z, i ? 1 : -1); });
        E.qa('[data-z]', E.q('#zm')).forEach(function (e) { e.onclick = function () { go(+e.getAttribute('data-z')); }; });
        E.qa('[data-k]', b).forEach(function (e) { e.onclick = function () { kind = +e.getAttribute('data-k'); f.innerHTML = lens(z, k, n); b.innerHTML = body(z, n); wire(); }; });
      }
      /* lớp cũ phóng ra quanh chỗ bấm rồi mờ đi, lớp mới hiện lên từ đúng chỗ đó; thu nhỏ thì ngược lại */
      function go(t) {
        if (busy || t < 0 || t >= z.l.length || t === k) return;
        var up = t > k, at = z.l[up ? k : t].at, o = f.innerHTML, a = D('zm__l'), c = D('zm__l'), og = at[0] + '% ' + at[1] + '%';
        k = t; all()[n] = Math.max(all()[n] || 0, t); E.save(); snd('tick'); b.innerHTML = body(z, n); paint();
        if (E.RM) { f.innerHTML = lens(z, k, n); wire(); return; }
        busy = 1; a.innerHTML = o; c.innerHTML = lens(z, k, n); f.innerHTML = ''; f.appendChild(a); f.appendChild(c); f.classList.add('go');
        a.style.transformOrigin = c.style.transformOrigin = og; c.style.opacity = 0; c.style.transform = 'scale(' + (up ? .22 : 4) + ')';
        c.getBoundingClientRect(); a.style.transform = 'scale(' + (up ? 4 : .22) + ')'; a.style.opacity = 0; c.style.transform = 'none'; c.style.opacity = 1; wire();
        W.setTimeout(function () { busy = 0; if (E.q('#zmf') !== f) return; f.classList.remove('go'); f.innerHTML = lens(z, k, n); wire(); }, 720);
      }
      function D(c) { var e = document.createElement('div'); e.className = c; return e; }
      wire();
    }
  };
};
