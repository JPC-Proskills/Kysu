/* =========================================================
   CDKS · HÌNH KỸ THUẬT CÓ CHUYỂN ĐỘNG (move.js), ES5, nạp sau trip.js. Từ 0.31.0.
   Chỉ dùng ở thẻ “Kỹ thuật Nhật Bản” trong Khởi động; hình nhỏ ở chỗ khác vẫn là K[v] trong trip.js.
   V[v] = hình khung 240×120, chuyển động bằng SMIL nên dừng, chạy được bằng pauseAnimations. W[v] = một, hai câu nói máy hoạt động thế nào. ST[v] = giây đứng hình khi máy bật chế độ giảm chuyển động.
   Mỗi hình chỉ cho thấy một nguyên lý. Kích thước không theo tỷ lệ thật.
   ========================================================= */
(function (W) {
  'use strict';
  var h = W.CDKS_ART.h, ln = h.ln, pa = h.pa, ci = h.ci, re = h.re, V = {}, C = {}, ST = {}, N = Math, PI = Math.PI;
  function f(n) { return String(+n.toFixed(2)); }
  /* chữ trong hình, có viền sáng cho dễ đọc. c = màu, a = neo, s = cỡ, k = màu viền ('' là không viền) */
  function tx(x, y, s, c, a, z, k, x2) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 9) + '" fill="' + (c || '#18203F') + '" text-anchor="' + (a || 'middle') + '"' + (k === '' ? '' : ' stroke="' + (k || '#fff') + '" stroke-width="2.6" paint-order="stroke" stroke-linejoin="round"') + '>' + s + (x2 || '') + '</text>'; }
  /* chuyển động. v = các giá trị, d = giây một vòng, k = mốc thời gian 0 đến 1, e = 1 là tăng giảm tốc cho mềm, b = lệch giờ */
  function tm(v, d, k, e, b) { var n = v.split(';').length - 1, i, s = ''; if (e) { for (i = 0; i < n; i++) s += (i ? ';' : '') + '.4 0 .6 1'; } return ' values="' + v + '" dur="' + d + 's"' + (k ? ' keyTimes="' + k + '"' : '') + (e ? ' calcMode="spline" keySplines="' + s + '"' : '') + (b ? ' begin="' + b + 's"' : '') + ' repeatCount="indefinite"/>'; }
  function an(a, v, d, k, e, b) { return '<animate attributeName="' + a + '"' + tm(v, d, k, e, b); }
  function mv(v, d, k, e, b) { return '<animateTransform attributeName="transform" type="translate"' + tm(v, d, k, e, b); }
  function ro(v, d, k, e, b) { return '<animateTransform attributeName="transform" type="rotate"' + tm(v, d, k, e, b); }
  function g(s, m, a) { return '<g' + (a ? ' ' + a : '') + '>' + s + (m || '') + '</g>'; }
  function el(s, m) { return s.replace(/\/>$/, '>') + m + s.replace(/^<(\w+)[\s\S]*$/, '</$1>'); } /* thêm chuyển động vào một hình đơn */
  function sh(k0, k1, o) { return '0;0;1;1;0;0'; }
  /* hiện trong khoảng a đến b của vòng (0 đến 1), mờ dần hai đầu */
  function on(a, b, d) { var q = .02, l = [0, N.max(a - q, .001), a + q * .5, b - q * .5, N.min(b + q, .999), 1]; return an('opacity', sh(), d, l.map(f).join(';')); }
  function show(s, a, b, d) { return g(s, on(a, b, d), 'opacity="0"'); }
  function path(p, d, kp, kt, r) { return '<animateMotion path="' + p + '" dur="' + d + 's"' + (r ? ' rotate="auto"' : '') + (kp ? ' keyPoints="' + kp + '" keyTimes="' + kt + '" calcMode="linear"' : '') + ' repeatCount="indefinite"/>'; }
  function arr(x, y, dx, dy, c, w) { var l = N.sqrt(dx * dx + dy * dy), u = dx / l, v = dy / l, s = 5; return ln('M' + f(x) + ' ' + f(y) + 'L' + f(x + dx - u * 3) + ' ' + f(y + dy - v * 3), c, w || 3) + pa('M' + f(x + dx) + ' ' + f(y + dy) + 'L' + f(x + dx - u * s - v * s * .8) + ' ' + f(y + dy - v * s + u * s * .8) + 'L' + f(x + dx - u * s + v * s * .8) + ' ' + f(y + dy - v * s - u * s * .8) + 'z', c); }
  function bg(c) { return re(0, 0, 240, 120, 0, c); }
  function rep(n, fn) { var s = '', i; for (i = 0; i < n; i++) s += fn(i); return s; }

  /* 1 · tấm acrylic: dán nhiều tấm thành một, rồi chịu lực nước */
  ST.acrylic = ST.acrylic2 = 6.4; C.acrylic = 'Nước trong bể đẩy rất mạnh. Tấm kính dày 60 cm chịu được lực đó, nên khách đứng ngay bên ngoài vẫn an toàn.';
  C.acrylic2 = 'Từng tấm mỏng được dán lại thành một tấm dày 60 cm, rồi mới cho nước vào bể.';
  function acr(S) {
    var D = 9, sheet = rep(6, function (i) { var o = -(5 - i) * 13 - 14; return g(re(116 + i * 5, 14, 4.7, 90, 0, i % 2 ? '#9CCBEE' : '#B4DAF5') + ln('M' + (117.5 + i * 5) + ' 18v82', '#E6F4FF', .8), S ? '' : mv(o + ' 0;0 0;0 0;' + o + ' 0', D, '0;.3;.95;1', 1)); });
    return bg('#EEF3FB') + el(re(0, 104, 116, 0, 0, '#3E8FD0'), an('y', '104;104;14;14;104;104', D, '0;.34;.48;.93;.98;1', 1) + an('height', '0;0;90;90;0;0', D, '0;.34;.48;.93;.98;1', 1)) +
      show(g(pa('M6 58q14-14 40-9 9 1 16 6l12-8-3 12 5 10-14-5q-24 12-46 3-8-3-10-9z', '#23507F') + pa('M10 62q22 9 46 2-24 10-40 3z', '#D3E0F6') + ci(14, 57, 1.5, '#fff') + rep(5, function (i) { return ci(24 + i * 8, 53 + (i % 2) * 4, 1.2, '#BFE0FF'); }), '<animateTransform attributeName="transform" type="translate"' + tm('-14 -8;-14 -8;22 4;22 4', D, '0;.5;.92;1')), .5, .92, D) +
      re(0, 104, 240, 16, 0, '#B9C3DA') + sheet +
      show([32, 60, 88].map(function (y) { return arr(88, y, 24, 0, '#FFC93C', 4); }).join('') + tx(58, 98, 'Nước đẩy rất mạnh', '#fff', 'middle', 9, '#1D4F80'), .54, .92, D) +
      (S ? '' : show(tx(60, 11, 'Dán từng tấm mỏng', '#18203F'), .02, .32, D)) + show(ln('M116 109v6M146 109v6M116 112h30', '#18203F', 1.2) + tx(151, 116, 'dày 60 cm', '#18203F', 'start', 9, '#B9C3DA'), .32, .94, D) +
      ci(196, 66, 7, '#FFE0C7') + pa('M189 65q0-8 7-8t7 8q-6-4-14 0z', '#18203F') + pa('M185 104V82q0-8 11-8t11 8v22z', '#C2402C') + ci(218, 80, 5.5, '#FFE0C7') + pa('M212.5 79q0-6 5.5-6t5.5 6q-5-3-11 0z', '#18203F') + pa('M209 104V92q0-6 9-6t9 6v12z', '#2C5BC4') + tx(204, 50, 'Khách xem', '#18203F');
  }
  V.acrylic = acr(1); V.acrylic2 = acr(0);

  /* 2 · Hayabusa2: đi, lấy đất đá, về */
  ST.rocket = 5.6; C.rocket = 'Tàu bay hơn 3 năm mới tới tiểu hành tinh Ryugu. Tàu chạm nhẹ xuống đất, lấy đất đá, rồi mang hộp mẫu về Trái Đất.';
  V.rocket = (function () {
    var D = 12, o = 'M56 52Q116 2 176 38', b = 'M178 44Q124 116 60 78', ship = re(-12, -2.5, 8, 5, 1, '#4472D6') + re(4, -2.5, 8, 5, 1, '#4472D6') + re(-4.5, -4.5, 9, 9, 1.5, '#FFC93C') + pa('M-2.5 4.500h5v4h-5z', '#D7DBE6');
    return bg('#1B2350') + [[14, 16], [70, 104], [104, 60], [226, 98], [150, 12], [222, 14], [90, 20], [140, 70]].map(function (z, i) { return el(ci(z[0], z[1], 1.1, '#FFE9A8'), an('opacity', '1;.3;1', 2 + i % 3)); }).join('') +
      ln(o, '#5F6FA8', 1.2).replace('/>', ' stroke-dasharray="3 4"/>') + ln(b, '#5F6FA8', 1.2).replace('/>', ' stroke-dasharray="3 4"/>') +
      ci(36, 64, 21, '#2C7FC4') + pa('M22 54q8-9 16-6 2 7-5 9-3 7-9 5zM40 66q9-4 13 2-2 9-9 11-6-5-4-13z', '#6FBF7A') + tx(36, 98, 'Trái Đất', '#fff', 'middle', 9, '#1B2350') +
      pa('M200 26l20 14-2 22-18 14-18-14-2-22z', '#8C97AE') + pa('M200 26l20 14-20 8z', '#A9B4CC') + ci(204, 58, 3, '#6B7690') + ci(192, 50, 2, '#6B7690') + tx(200, 90, 'Ryugu', '#fff', 'middle', 9, '#1B2350') +
      g(ship, path(o, D, '0;1;1', '0;.36;1') + an('opacity', '1;1;0;0', D, '0;.37;.375;1')) +
      g(g(ship, mv('176 38;176 38;184 41;184 41;177 40;177 40', D, '0;.4;.47;.53;.6;1', 1)), an('opacity', '0;0;1;1;0;0', D, '0;.37;.375;.63;.635;1'), 'opacity="0"') +
      rep(6, function (i) { return show(el(ci(188 + (i % 3) * 2, 44 + i, 1.5, '#E9D3A8'), mv('0 0;0 0;' + [-9, -4, -11, 3, -7, -2][i] + ' ' + [-6, -10, -2, -9, -11, -5][i] + ';' + [-9, -4, -11, 3, -7, -2][i] + ' ' + [-6, -10, -2, -9, -11, -5][i], D, '0;.48;.56;1')), .48, .56, D); }) +
      g(ship, path(b, D, '0;0;1;1', '0;.63;.9;1') + an('opacity', '0;0;1;1;0;0', D, '0;.63;.635;.9;.91;1'), 'opacity="0"') +
      show(g(ln('M9-3L3-1', '#F59A23', 2.6) + ci(0, 0, 3, '#fff'), mv('60 78;60 78;46 70;46 70', D, '0;.9;.96;1')), .9, .985, D) +
      show(tx(118, 60, 'Bay hơn 3 năm', '#FFE08A', 'middle', 10, '#1B2350'), .03, .37, D) + show(tx(118, 60, 'Chạm đất, lấy mẫu', '#FFE08A', 'middle', 10, '#1B2350'), .41, .61, D) + show(tx(118, 60, 'Mang mẫu về', '#FFE08A', 'middle', 10, '#1B2350'), .65, .97, D);
  })();

  /* 3 · cảm biến: dây dẫn nằm trên thì che sáng, chuyển xuống dưới thì không che nữa */
  ST.sensor = 1.4; C.sensor = 'Ở kiểu cũ, dây dẫn nằm phía trước nên che bớt ánh sáng. Kiểu mới đặt dây dẫn ở phía sau, nên chỗ tối chụp vẫn rõ.';
  V.sensor = (function () {
    var D = 2.4;
    function wires(x, y) { return re(x, y, 104, 27, 0, '#D5DCEA') + [4, 38, 72].map(function (a) { return re(x + a, y + 4, 26, 5, 1, '#D98E1F'); }).join(''); }
    function diode(x, y, k) { return el(re(x, y, 104, 25, 0, '#2C4A8C'), an('fill', k ? '#2C4A8C;#2C4A8C;#F5B21E;#F5B21E;#2C4A8C;#2C4A8C' : '#2C4A8C;#2C4A8C;#4F6AA8;#4F6AA8;#2C4A8C;#2C4A8C', D, '0;.35;.55;.8;.98;1')); }
    function ray(x, y1, hit, i) { /* hit: 1 là tới nơi, 0 là dội ra */ var c = '#F2A516'; return g(ln('M' + x + ' 0v9', c, 2.6), '<animateTransform attributeName="transform" type="translate"' + (hit ? tm('0 18;0 ' + (y1 - 9) + ';0 ' + (y1 - 9), D, '0;.55;1', 0, -i * .16) : tm('0 18;0 ' + (y1 - 9) + ';' + (i % 2 ? 9 : -9) + ' ' + (y1 - 26) + ';' + (i % 2 ? 9 : -9) + ' ' + (y1 - 26), D, '0;.4;.62;1', 0, -i * .16)) + an('opacity', hit ? '1;1;0;0' : '1;1;0;0', D, hit ? '0;.53;.58;1' : '0;.42;.62;1', 0, -i * .16)); }
    return bg('#FFF8E6') + wires(10, 46) + diode(10, 74, 0) + diode(126, 46, 1) + wires(126, 72) + re(10, 99, 104, 4, 0, '#8C97AE') + re(126, 99, 104, 4, 0, '#8C97AE') +
      [[17, 50, 0], [27, 50, 0], [43, 74, 1], [55, 50, 0], [65, 50, 0], [77, 74, 1], [89, 50, 0], [98, 50, 0], [110, 74, 1]].map(function (z, i) { return ray(z[0], z[1], z[2], i); }).join('') + rep(9, function (i) { return ray(133 + i * 11.3, 46, 1, i); }) +
      [[62, 68, 'Dây dẫn', '#5B3A00', '#D5DCEA'], [178, 94, 'Dây dẫn', '#5B3A00', '#D5DCEA'], [62, 90, 'Phần nhận sáng', '#fff', '#1D3266'], [178, 62, 'Phần nhận sáng', '#fff', '#1D3266']].map(function (z) { return tx(z[0], z[1], z[2], z[3], 'middle', 9, z[4]); }).join('') + tx(62, 13, 'Kiểu cũ') + tx(178, 13, 'Kiểu mới', '#0F6237') + tx(62, 115, 'Nhận ít ánh sáng', '#94291A', 'middle', 9, '#FFF8E6') + tx(178, 115, 'Nhận nhiều ánh sáng', '#0F6237', 'middle', 9, '#FFF8E6');
  })();

  /* 4 · cần trục búa: xe con chạy trên cần, đối trọng giữ thăng bằng */
  ST.cranebig = 5.4; C.cranebig = 'Một xe nhỏ chạy dọc theo cần để đưa hàng từ bờ ra tàu. Khối nặng ở đầu kia giữ cho cần trục không bị lật.';
  V.cranebig = (function () {
    var D = 12, load = re(-10, 0, 20, 12, 1.5, '#F07F1E') + ln('M-10 4h20M-4 0v12M4 0v12', '#B5560C', 1), K = '0;.1;.16;.3;.36;.54;.6;.74;.82;.92;1';
    return bg('#D9ECFB') + re(140, 102, 100, 18, 0, '#4C8FD6') + ln('M146 112h14M180 114h20M212 110h16', '#BFE0FF', 1.6) + re(0, 100, 142, 20, 0, '#A9B4CC') +
      ln('M84 100L90 38M112 100L106 38M87 74h22M88 56h20M86 98l23-24M110 98L87 74M88 74l19-18M108 74L89 56M90 56l15-18M106 56L91 38', '#2E8B6B', 2.6) + re(84, 32, 28, 7, 1, '#1E7A5A') +
      re(24, 22, 200, 5, 1, '#2E8B6B') + re(24, 31, 200, 3, 1, '#2E8B6B') + ln('M26 31l8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 6 4', '#2E8B6B', 1.2) + re(28, 34, 26, 16, 1.5, '#4A5275') + tx(41, 62, 'Khối nặng', '#18203F') + tx(41, 72, 'giữ thăng bằng', '#18203F', 'middle', 8) +
      pa('M156 84h74l-9 22h-56z', '#C2402C') + re(208, 70, 16, 14, 1, '#fff') + re(211, 73, 10, 4, 0, '#4C8FD6') + re(214, 60, 6, 10, 1, '#FFC93C') +
      g(load, an('opacity', '1;1;0;0;1', D, '0;.155;.16;.985;1'), 'transform="translate(134 88)"') + g(load, an('opacity', '0;0;1;1;0', D, '0;.739;.74;.95;.97') .replace('.95;.97"', '.96;1"'), 'opacity="0" transform="translate(184 72)"') +
      g(re(-9, 32, 18, 5, 1.5, '#18203F') + ci(-5, 37.5, 2, '#8C97AE') + ci(5, 37.5, 2, '#8C97AE') +
        '<path d="M0 38V46" stroke="#18203F" stroke-width="1.4">' + an('d', 'M0 38V46;M0 38V84;M0 38V84;M0 38V50;M0 38V50;M0 38V50;M0 38V50;M0 38V68;M0 38V68;M0 38V46;M0 38V46', D, K, 1) + '</path>' +
        g(ln('M0 0v3M-3 3h6', '#18203F', 2) + g(load, an('opacity', '0;0;1;1;0;0', D, '0;.155;.16;.739;.74;1'), 'opacity="0" transform="translate(0 4)"'), mv('0 46;0 84;0 84;0 50;0 50;0 50;0 50;0 68;0 68;0 46;0 46', D, K, 1)),
        mv('134 0;134 0;134 0;134 0;134 0;184 0;184 0;184 0;184 0;184 0;134 0', D, K, 1)) + tx(168, 15, 'Xe nhỏ chạy dọc theo cần', '#18203F') + tx(190, 116, 'Tàu', '#fff', 'middle', 9, '#2C6BB0') + tx(60, 114, 'Nâng được 150 tấn', '#18203F', 'middle', 9, '#A9B4CC');
  })();

  /* 5 · cánh tay robot: góc khớp tính từ điểm cần hàn */
  ST.arm = 1.4; C.arm = 'Mỗi khớp có một động cơ điện riêng. Các khớp cùng xoay để đưa đầu hàn đến đúng điểm, lần nào cũng như lần nào.';
  V.arm = (function () {
    var D = 8, S = [70, 74], L = [46, 48], T = [[150, 62], [164, 78], [140, 82], [146, 42]], A = [], B = [], k = [0, .06, .24, .3, .48, .54, .72, .8, .94, 1], a1, a2;
    function ik(p) { var x = p[0] - S[0], y = p[1] - S[1], r = N.min(N.sqrt(x * x + y * y), 93.9), e = N.acos((r * r - L[0] * L[0] - L[1] * L[1]) / (2 * L[0] * L[1])), t = N.atan2(y, x) - N.atan2(L[1] * N.sin(e), L[0] + L[1] * N.cos(e)); return [t * 180 / PI, e * 180 / PI]; }
    [0, 0, 1, 1, 2, 2, 3, 3, 3, 0].forEach(function (i) { a1 = ik(T[i]); A.push(f(a1[0])); B.push(f(a1[1])); }); k = [0, .16, .24, .4, .48, .64, .72, .8, .9, 1];
    function spark(p, a, b) { return show(g([0, 45, 90, 135].map(function (r) { return '<path d="M-8 0h16" stroke="#FFC93C" stroke-width="2.2" stroke-linecap="round" transform="rotate(' + r + ')"/>'; }).join('') + ci(0, 0, 3, '#fff'), ro('0;40;0;50;0', .3), '') , a, b, D).replace('<g opacity="0">', '<g opacity="0" transform="translate(' + p[0] + ' ' + p[1] + ')">'); }
    return bg('#EAF0FB') + re(0, 100, 240, 20, 0, '#C9D3E8') + g(pa('M124 96q2-16 18-18l12-16h44l18 17q14 2 14 17z', '#C2402C') + pa('M158 66h16v12h-24zM179 66h16l12 12h-28z', '#D3E0F6') + ci(146, 97, 9, '#18203F') + ci(146, 97, 4, '#A9B4CC') + ci(210, 97, 9, '#18203F') + ci(210, 97, 4, '#A9B4CC'), mv('0 0;0 0;130 0;-0 0', D, '0;.7;.9;.901').replace('keyTimes="0;.7;.9;.901"', 'keyTimes="0;.7;.92;1"').replace('130 0;-0 0', '0 0;0 0')) +
      re(48, 90, 44, 12, 2, '#4A5275') + pa('M56 90q0-14 14-14t14 14z', '#2149A6') +
      '<g transform="translate(' + S[0] + ' ' + S[1] + ')">' + g(ln('M0 0H' + L[0], '#4472D6', 11) + '<g transform="translate(' + L[0] + ' 0)">' + g(ln('M0 0H' + (L[1] - 12), '#6F93E6', 8) + pa('M' + (L[1] - 14) + '-4h7l7 4-7 4h-7z', '#18203F') + ci(0, 0, 7, '#2149A6') + ln('M-4 0h8M0-4v8', '#FFC93C', 1.8), ro(B.join(';'), D, k.join(';'), 1)) + '</g>' + ci(0, 0, 8.5, '#2149A6') + ln('M-5 0h10M0-5v10', '#FFC93C', 2), ro(A.join(';'), D, k.join(';'), 1)) + '</g>' +
      spark(T[0], .03, .15) + spark(T[1], .27, .39) + spark(T[2], .51, .63) + tx(6, 16, 'Mỗi khớp có', '#18203F', 'start') + tx(6, 27, 'một động cơ điện', '#18203F', 'start') + ln('M40 32l20 34', '#4A5275', 1) + tx(182, 34, 'Hàn thân xe') + tx(70, 114, 'Robot', '#18203F', 'middle', 9, '#C9D3E8');
  })();

  /* 6 · động cơ quay: rô-to lăn trong vỏ hình số 8. Tâm đi một vòng thì rô-to xoay 1/3 vòng, mỗi vòng của trục có một lần đốt */
  ST.rotary = .3; C.rotary = 'Khối tam giác vừa lăn vừa quay. Ba khoang quanh nó lần lượt hút khí, nén, đốt, xả, và làm trục quay liên tục.';
  V.rotary = (function () {
    var D = 4.5, e = 3.7, R = 25.5, M = 48, t0 = -PI / 2 + .35, p = [], i, a, q, hou, rot, X, Y, apx = [0, 1, 2].map(function (j) { return t0 + j * 2 * PI / 3; });
    function pt(r, z) { return f(r * N.cos(z)) + ' ' + f(r * N.sin(z)); }
    for (i = 0; i < M; i++) { a = i / M * 2 * PI; X = e * N.cos(3 * a) + R * N.cos(a); Y = e * N.sin(3 * a) + R * N.sin(a); q = N.sqrt(X * X + Y * Y); p.push(f(X * (q + 1) / q) + ' ' + f(Y * (q + 1) / q)); } hou = 'M' + p.join('L') + 'z';
    rot = 'M' + pt(R, apx[0]) + apx.map(function (z) { return 'Q' + pt(22.4, z + PI / 3) + ' ' + pt(R, z + 2 * PI / 3); }).join('') + 'z';
    function gear(r, n) { return 'M' + rep(n * 4, function (j) { var z = j / (n * 4) * 2 * PI; return (j ? 'L' : '') + pt(j % 4 < 2 ? r + .8 : r - .8, z); }) + 'z'; }
    return bg('#FFF1CF') + '<g transform="translate(120 62) scale(1.32)">' +
      pa('M8-42h12v16H8zM-20-42h12v16h-12z', '#8C97AE') + re(10, -42, 8, 18, 0, '#A9CDF5') + re(-18, -42, 8, 18, 0, '#CFC6C6') +
      re(-43, -30, 86, 64, 9, '#8C97AE') + re(-43, -30, 86, 4, 2, '#A9B4CC') + '<path d="' + hou + '" fill="#E3DADA"/>' + '<path d="M0 0V-24Q30-30 31 0z" fill="#CFE4FB"/><path d="M0 0H31Q30 29 4 25z" fill="#8DB8EE"/><path d="M0 0L4 25Q-30 30-31 0z" fill="#FFB765"/>' +
      '<path d="M-44-31h88v66h-88zM' + p.join('L') + 'z" fill="#8C97AE" fill-rule="evenodd"/><path d="' + hou + '" fill="none" stroke="#5B6684" stroke-width="2.4"/>' + re(10, -34, 8, 11, 0, '#A9CDF5') + re(-18, -34, 8, 11, 0, '#CFC6C6') +
      [[-38, -25], [38, -25], [-38, 29], [38, 29]].map(function (z) { return ci(z[0], z[1], 2.6, '#4A5275') + ci(z[0], z[1], 1, '#C9D3E8'); }).join('') +
      [-6, 6].map(function (x) { return re(x - 2, 25, 4, 9, 1, '#fff') + re(x - 3, 31, 6, 4, 1, '#D99A0B') + ln('M' + x + ' 25v-2.5', '#4A5275', 1.4); }).join('') +
      show(pa('M0 14l3 6 6-2-3 5 5 4-7 0-4 4-4-4-7 0 5-4-3-5 6 2z', '#FFE14D'), .76, .9, D) +
      g('<g transform="translate(' + pt(e, 3 * t0) + ')">' + g('<path d="' + rot + '" fill="#DDE3EE" stroke="#4A5275" stroke-width="1.5" stroke-linejoin="round"/>' + apx.map(function (z) { q = pt(17.6, z).split(' '); return ci(q[0], q[1], 2.1, '#8E9AB5'); }).join('') + '<path d="' + gear(11.1, 18) + '" fill="#5B6684"/>', ro('0;-360', D * 1.5)) + '</g>', ro('0;360', D)) +
      '<path d="' + gear(7.4, 12) + '" fill="#E9B44C"/>' + ci(0, 0, 3.2, '#4A5275') + '</g>' +
      rep(3, function (j) { return el(ci(138.5, 6, 2, '#2C6BD0'), mv('0 0;0 26', 1.2, '', 0, -j * .4)) + el(ci(101.5, 32, 2, '#7A6F6F'), mv('0 0;0 -26', 1.2, '', 0, -j * .4)); }) +
      tx(188, 34, '1. Hút khí', '#1D4F9A', 'start', 10, '#FFF1CF') + tx(188, 86, '2. Nén', '#1D4F9A', 'start', 10, '#FFF1CF') + tx(52, 86, '3. Đốt', '#9A4A00', 'end', 10, '#FFF1CF') + tx(52, 34, '4. Xả', '#5B5151', 'end', 10, '#FFF1CF');
  })();

  /* 7 · LED: electron và lỗ trống gặp nhau thì phát sáng */
  ST.led = 1.9; C.led = 'Khi có điện, electron và lỗ trống từ hai lớp chạy lại gặp nhau. Mỗi lần gặp, chúng phát ra một tia sáng.';
  V.led = (function () {
    var D = 2.4;
    function dot(x, y, s, dx, b) { return g(ci(x, y, 5, s > 0 ? '#C2402C' : '#2C5BC4') + ln('M' + (x - 2.5) + ' ' + y + 'h5' + (s > 0 ? 'M' + x + ' ' + (y - 2.5) + 'v5' : ''), '#fff', 1.6), mv('0 0;' + dx + ' 0;' + dx + ' 0', D, '0;.6;1', 0, b) + an('opacity', '0;1;1;0;0', D, '0;.1;.58;.63;1', 0, b)); }
    return bg('#18203F') + el('<ellipse cx="120" cy="40" rx="62" ry="36" fill="#3D7BFF"/>', an('opacity', '.18;.42;.18', 1.2)) + re(36, 42, 80, 40, 3, '#BFD1F7') + re(124, 42, 80, 40, 3, '#F7CBC2') + re(114, 42, 12, 40, 0, '#4F8DFF') +
      ln('M36 62H20v44h84M204 62h16v44H124', '#8C97AE', 2.6) + re(100, 96, 14, 20, 2, '#8C97AE') + re(114, 96, 16, 20, 2, '#1E9E5A') + re(130, 101, 3, 10, 0, '#D7DBE6') + tx(108, 109, '−', '#fff', 'middle', 11, '') + tx(122, 109, '+', '#fff', 'middle', 11, '') +
      rep(3, function (i) { var y = 50 + i * 12, b = -i * .8; return dot(48, y, -1, 66, b) + dot(192, y, 1, -66, b) + g(ln('M' + (112 + i * 8) + ' 40q-4-4 0-8t0-8 0-8', '#7FB0FF', 2.6), mv('0 4;0 4;0 -26;0 -26', D, '0;.58;.95;1', 0, b) + an('opacity', '0;0;1;0;0', D, '0;.58;.64;.95;1', 0, b)); }) +
      tx(58, 36, 'Electron', '#CFE0FF', 'middle', 9, '#18203F') + tx(184, 36, 'Lỗ trống', '#FFD3CA', 'middle', 9, '#18203F') + tx(235, 14, 'Ánh sáng xanh dương', '#CFE0FF', 'end', 9, '#18203F') + tx(160, 109, 'Pin', '#fff', 'middle', 9, '');
  })();

  /* 8 · cầu treo: xe đè lên mặt cầu, lực đi qua dây treo, cáp chính, tháp, mố neo */
  ST.bridge2 = 3.6; C.bridge2 = 'Xe đi tới đâu, dây treo ở đó kéo mặt cầu lên. Lực truyền qua cáp chính xuống hai tháp và hai khối neo ở đầu cầu.';
  V.bridge2 = (function () {
    var D = 8, X1 = 72, X2 = 168; function cy(x) { var t; if (x < X1) { t = x / X1; return 84 - t * 62; } if (x > X2) { t = (240 - x) / X1; return 84 - t * 62; } t = (x - X1) / (X2 - X1); return 22 * (1 - t) * (1 - t) + 2 * t * (1 - t) * 112 + 22 * t * t; }
    var hg = rep(21, function (i) { var x = 20 + i * 10, k; if (N.abs(x - X1) < 5 || N.abs(x - X2) < 5 || cy(x) > 80) return ''; k = (x + 20) / 280; return ln('M' + x + ' ' + f(cy(x)) + 'V84', '#8C97AE', 1) + show(ln('M' + x + ' 84V' + f(cy(x)), '#F07F1E', 2.2), N.max(.02, k - .035), k + .035, D); });
    function pul(p, b) { return g(ci(0, 0, 2.6, '#F07F1E'), path(p, 2.4).replace('repeatCount', 'begin="' + b + 's" repeatCount')); }
    return bg('#DDEEFB') + re(0, 98, 240, 22, 0, '#4C8FD6') + ln('M96 110h16M130 106h20M150 114h12', '#BFE0FF', 1.6) + pa('M0 78h22l6 42H0zM240 78h-22l-6 42h28z', '#A9A396') +
      [X1, X2].map(function (x) { return re(x - 6, 20, 3.5, 90, 0, '#5B6684') + re(x + 2.5, 20, 3.5, 90, 0, '#5B6684') + ln('M' + (x - 4) + ' 34h8M' + (x - 4) + ' 54h8M' + (x - 4) + ' 74h8', '#5B6684', 2.6) + re(x - 9, 106, 18, 8, 1, '#8C97AE'); }).join('') + hg +
      ln('M4 84L' + X1 + ' 22Q120 112 ' + X2 + ' 22L236 84', '#2B3565', 2.8) + re(0, 84, 240, 5, 0, '#6B7690') +
      [0, -.8, -1.6].map(function (b) { return pul('M120 67Q96 67 72 22L10 80', b) + pul('M120 67Q144 67 168 22L230 80', b); }).join('') +
      g(re(-13, -11, 17, 11, 1, '#C2402C') + pa('M5-8h5l4 4v4H5z', '#FFC93C') + ci(-8, 0, 2.4, '#18203F') + ci(8, 0, 2.4, '#18203F'), mv('-20 82;260 82', D)) +
      tx(120, 54, 'Cáp chính') + tx(X1, 14, 'Tháp') + tx(X2, 14, 'Tháp') + tx(26, 112, 'Khối neo', '#18203F', 'middle', 9, '#D5CFC2') + tx(214, 112, 'Khối neo', '#18203F', 'middle', 9, '#D5CFC2') + tx(120, 98, 'Dây treo kéo mặt cầu lên', '#18203F', 'middle', 9, '#DDEEFB');
  })();

  /* 9 · mộng gỗ: đầu này có mấu, đầu kia có rãnh, đặt từ trên xuống thì khớp và kéo không rời */
  ST.kongo = 4.6; C.kongo = 'Thợ đục một đầu gỗ thành mấu, đầu kia thành rãnh vừa khít, rồi ghép lại. Không cần đinh mà kéo cũng không rời.';
  V.kongo = (function () {
    var D = 8, wood = '#D9A766', dk = '#B98242';
    function gr(x, y, w) { return ln('M' + x + ' ' + y + 'q' + w / 4 + '-3 ' + w / 2 + ' 0t' + w / 2 + ' 0', dk, 1); }
    var L = pa('M8 38H112V50L140 44V76L112 70V82H8z', wood) + gr(14, 48, 88) + gr(14, 60, 110) + gr(14, 73, 88) + ln('M112 38V50L140 44V76L112 70V82', '#7A5226', 1.6), Rr = '<path d="M232 38H112V50L140 44V76L112 70V82H232z" fill="#E9BF85"/>' + gr(148, 48, 76) + gr(148, 60, 76) + gr(148, 73, 76) + ln('M112 38V50L140 44V76L112 70V82', '#7A5226', 1.6);
    return bg('#FBF3E4') + g(L, mv('0 0;0 0;-2 0;0 0;-2 0;0 0;0 0', D, '0;.55;.6;.66;.72;.78;1')) +
      g(g('<path d="M232 38H112V50L140 44V76L112 70V82H232z" fill="#18203F" opacity=".16"/>', mv('6 26;6 26;0 0;0 0;6 26', D, '0;.12;.36;.94;1', 1)) + g(Rr, mv('6 -30;6 -30;0 0;0 0;2 0;0 0;2 0;0 0;0 0;6 -30', D, '0;.12;.36;.55;.6;.66;.72;.78;.94;1')), '') +
      show(arr(36, 98, -26, 0, '#C2402C', 4) + arr(204, 98, 26, 0, '#C2402C', 4) + tx(120, 102, 'Kéo mạnh cũng không rời', '#94291A', 'middle', 10, '#FBF3E4'), .54, .93, D) + show(tx(56, 28, 'Đầu có mấu') + tx(120, 102, 'Đặt từ trên xuống', '#18203F', 'middle', 10, '#FBF3E4'), .02, .35, D) + show(tx(120, 28, 'Khớp nhau, không cần đinh', '#0F6237', 'middle', 10, '#FBF3E4'), .38, .93, D);
  })();

  /* 10 · tháp năm tầng: các tầng lắc lệch nhau quanh cột giữa */
  ST.pagoda = .65; C.pagoda = 'Các tầng chồng lên nhau chứ không gắn cứng vào nhau. Khi có động đất, mỗi tầng nghiêng lệch nhau một chút quanh cột giữa, nên tháp uốn nhẹ mà không đổ.';
  V.pagoda = (function () {
    /* mỗi tầng nằm trong nhóm của tầng dưới và xoay quanh đúng chân của mình, nên các tầng luôn chạm nhau, không trượt rời ra. a = góc của mỗi tầng so với tầng dưới: phần dưới nghiêng một bên, phần trên nghiêng bên kia, đỉnh tháp vẫn ở giữa */
    var D = 2.4, a = [2.2, .3, -2.9, -2.2, .4];
    function wall(i) { var w = 46 - i * 5.5, y = 101 - i * 17; return re(120 - w * .52, y - 12, w * 1.04, 12.5, 0, '#E9D9BC') + ln('M' + f(120 - w * .52) + ' ' + y + 'v-11M' + f(120 + w * .52) + ' ' + y + 'v-11M' + f(120 - w * .25) + ' ' + y + 'v-11M' + f(120 + w * .25) + ' ' + y + 'v-11', '#8A4B2C', 2); }
    function roof(i) { var w = 46 - i * 5.5, y = 101 - i * 17; return pa('M' + f(120 - w) + ' ' + (y - 9) + 'q' + f(w * .3) + '-2 ' + f(w * .45) + '-8h' + f(w * 1.1) + 'q' + f(w * .15) + ' 6 ' + f(w * .45) + ' 8z', '#3F4C66'); }
    function tower(fn, top) { var s = top || '', i, c; for (i = 4; i >= 0; i--) { c = ' 120 ' + (101 - i * 17); s = g(fn(i) + s, ro('0' + c + ';' + a[i] + c + ';0' + c + ';' + -a[i] + c + ';0' + c, D, '', 1)); } return s; }
    return bg('#E4F0F4') + g(re(-4, 104, 248, 16, 0, '#B79B76') + ln('M20 112h26M80 114h30M150 111h22M196 114h28', '#8A6B43', 1.6), mv('0 0;1.2 0;-1.2 0;.8 0;0 0', .5)) + re(66, 100, 108, 6, 1, '#A9A396') +
      tower(wall) + re(118, 26, 4, 75, 0, '#C2402C') + tower(roof, ln('M120 18V6', '#C2402C', 3.4) + ln('M116 10h8M116.5 14h7', '#D99A0B', 1.8)) +
      tx(42, 46, 'Mỗi tầng') + tx(42, 56, 'nghiêng một chút') + tx(200, 44, 'Cột giữa', '#94291A') + ln('M180 41L123 30', '#94291A', 1) + tx(120, 116, 'Mặt đất rung', '#18203F', 'middle', 9, '#D9C6A8');
  })();

  /* 11 · khối phổ laser: nhẹ bay nhanh, nặng bay chậm */
  ST.nobel = 3.6; C.nobel = 'Laser làm các phân tử protein bay lên. Phân tử nhẹ tới nơi trước, nặng tới sau. Đo thời gian bay là biết khối lượng.';
  V.nobel = (function () {
    var D = 6;
    function mol(y, r, c, t) { return show(g(ci(0, 0, r, c) + ci(r * .9, -r * .5, r * .6, c) + ci(-r * .7, r * .6, r * .55, c), mv('34 ' + y + ';34 ' + y + ';196 ' + y + ';196 ' + y, D, '0;.16;' + t + ';1')), .14, t, D); }
    function peak(x, H, t, c) { return el(re(x - 3, 112 - 0, 6, 0, 0, c), an('height', '0;0;' + H + ';' + H + ';0', D, '0;' + t + ';' + (t + .03) + ';.97;1') + an('y', '112;112;' + (112 - H) + ';' + (112 - H) + ';112', D, '0;' + t + ';' + (t + .03) + ';.97;1')); }
    return bg('#EEF1FB') + re(40, 24, 160, 56, 4, '#DCE3F6') + re(22, 26, 9, 52, 1.5, '#6B7690') + re(31, 34, 4, 36, 1, '#C98644') + re(200, 26, 10, 52, 1.5, '#2B3565') + re(66, 2, 28, 11, 2, '#7A55D3') + show(ln('M66 12L36 50', '#A855F7', 3.2) + ci(36, 51, 6, '#F1D8FF'), .06, .16, D) +
      mol(36, 3.2, '#2C7FC4', .4) + mol(52, 5, '#1E9E5A', .6) + mol(69, 7.5, '#F07F1E', .86) + tx(98, 11, 'Laser', '#4B2A9A', 'start') + tx(26, 90, 'Mẫu') + tx(212, 90, 'Máy đo') + ln('M48 112h150', '#6B7690', 1.4) + peak(84, 14, .4, '#2C7FC4') + peak(124, 14, .6, '#1E9E5A') + peak(168, 14, .86, '#F07F1E') + tx(102, 110, 'nhẹ', '#1D4F80', 'middle', 8.5, '#EEF1FB') + tx(187, 110, 'nặng', '#9A4A00', 'middle', 8.5, '#EEF1FB') + tx(120, 90, 'Thời gian bay', '#18203F');
  })();

  /* 12 · ô nhớ flash: nạp electron, tắt điện vẫn còn */
  ST.flash = 4.4; C.flash = 'Mỗi ô nhớ giữ electron trong một lớp được bọc kín. Tắt điện, electron vẫn nằm đó, nên ảnh trong máy không bị mất.';
  V.flash = (function () {
    var D = 9, k = '0;.1;.26;.74;.9;1';
    return bg('#EAF6F0') + re(66, 82, 108, 26, 2, '#A9B4CC') + tx(120, 104, 'Đế silic', '#18203F', 'middle', 9, '#C4CDDF') + re(78, 40, 84, 42, 0, '#F3E3B5') + re(82, 48, 76, 20, 3, '#8FD0B0') + re(78, 20, 84, 20, 2, '#6B7690') + show(re(78, 20, 84, 20, 2, '#F07F1E'), .06, .3, D) + show(re(78, 20, 84, 20, 2, '#7A55D3'), .7, .92, D) + tx(120, 33, 'Cổng điện', '#fff', 'middle', 9, '') +
      rep(5, function (i) { var x = 90 + i * 15; return g(ci(x, 0, 4.6, '#2C5BC4') + ln('M' + (x - 2.3) + ' 0h4.6', '#fff', 1.5), mv('0 90;0 90;0 58;0 58;0 90;0 90', D, k, 1, i * -.05)); }) +
      ln('M162 58h14', '#1E7A5A', 1) + tx(179, 56, 'Lớp giữ', '#0F6237', 'start') + tx(179, 66, 'electron', '#0F6237', 'start') +
      show(tx(8, 38, 'Có điện', '#9A4A00', 'start', 10) + tx(8, 50, 'Ghi dữ liệu', '#18203F', 'start') + arr(64, 86, 0, -26, '#F07F1E'), .06, .3, D) + show(tx(8, 38, 'Tắt điện', '#0F6237', 'start', 10) + tx(8, 50, 'Vẫn còn', '#18203F', 'start') + tx(8, 61, 'dữ liệu', '#18203F', 'start'), .33, .67, D) + show(tx(8, 38, 'Đổi chiều', '#4B2A9A', 'start', 10) + tx(8, 50, 'Xóa dữ liệu', '#18203F', 'start') + arr(64, 60, 0, 26, '#7A55D3'), .7, .92, D) +
      re(196, 78, 28, 28, 6, '#18203F') + show(tx(210, 99, '0', '#FFE08A', 'middle', 20, ''), .27, .75, D) + g(tx(210, 99, '1', '#FFE08A', 'middle', 20, ''), an('opacity', '1;1;0;0;1;1', D, '0;.25;.27;.86;.88;1'));
  })();

  /* 13 · máy dệt tự dừng */
  ST.loom = 6.9; C.loom = 'Con thoi mang sợi ngang chạy qua lại, chiếc lược dập sợi cho khít. Khi một sợi dọc bị đứt, máy tự dừng ngay.';
  V.loom = (function () {
    var D = 10, st = .56, warp = '', i, x, com = '0;.14;.17;.2;.34;.37;.4;1', cv = '0 0;0 0;0 24;0 0;0 0;0 24;0 0;0 0';
    for (i = 0; i < 14; i++) { x = 66 + i * 8; warp += i === 9 ? g(ln('M' + x + ' 6V84', '#C2402C', 2), an('opacity', '1;1;0;0;1', D, '0;' + st + ';' + (st + .005) + ';.96;1')) + show(ln('M' + x + ' 6v18q2 6-3 10M' + x + ' 84v-16q3-5 7-5', '#C2402C', 2), st, .97, D) : ln('M' + x + ' 6V84', '#B9A27A', 1.5); }
    function weft(y, a) { return el(ln('M62 ' + y + 'H174', '#2C5BC4', 2.6), an('opacity', '0;0;1;1;0', D, '0;' + a + ';' + (a + .01) + ';.97;1')); }
    return bg('#FBF6EA') + re(52, 2, 8, 112, 1, '#8A5A3A') + re(176, 2, 8, 112, 1, '#8A5A3A') + re(52, 2, 132, 5, 1, '#8A5A3A') + warp + re(62, 82, 112, 28, 0, '#7FA3E6') + rep(5, function (j) { return ln('M62 ' + (86 + j * 5) + 'h112', '#4472D6', 1.4); }) + rep(14, function (j) { return ln('M' + (66 + j * 8) + ' 82v28', '#E9E0C8', 1); }) +
      weft(80, .16) + weft(77, .36) + g(re(58, 40, 120, 5, 1, '#6B4A2C') + rep(15, function (j) { return ln('M' + (62 + j * 8) + ' 45v8', '#6B4A2C', 1.2); }), mv(cv, D, com)) +
      g(pa('M-14 0q14-9 28 0-14 9-28 0z', '#E2502F') + re(-6, -2, 12, 4, 1, '#FFE08A'), mv('40 64;40 64;198 64;198 64;40 64;40 64;128 64;128 64;40 64', D, '0;.02;.14;.22;.34;.42;' + st + ';.98;1')) +
      ci(212, 20, 8, '#1E9E5A') + show(ci(212, 20, 8, '#E2301F') + el('<circle cx="212" cy="20" r="8" fill="none" stroke="#E2301F" stroke-width="2"/>', an('r', '8;15', 1) + an('opacity', '1;0', 1)), st + .01, .97, D) + g(tx(212, 42, 'Đang chạy', '#0F6237'), an('opacity', '1;1;0;0;1', D, '0;' + st + ';' + (st + .01) + ';.96;1')) + show(tx(212, 42, 'Tự dừng', '#94291A'), st + .01, .97, D) +
      show(tx(24, 24, 'Sợi dọc', '#94291A') + tx(24, 34, 'bị đứt', '#94291A'), st + .01, .97, D) + tx(22, 82, 'Con thoi') + tx(210, 100, 'Vải');
  })();

  /* 14 · bể nước: neutrino va vào nước, tạo nón ánh sáng xanh, cảm biến ghi lại */
  ST.neutrino = 3.2; C.neutrino = 'Rất hiếm khi một hạt neutrino va vào nước. Lúc đó, một chùm sáng xanh lóe lên và các cảm biến quanh bể ghi lại.';
  V.neutrino = (function () {
    var D = 6, sn = '', i, y, lit;
    for (i = 0; i < 9; i++) { y = 20 + i * 10; lit = i >= 2 && i <= 7; sn += ci(66, y, 3.6, '#D9A93B') + ci(190, y, 3.6, '#D9A93B') + (lit ? show(ci(190, y, 5, '#FFF3B0') + ci(190, y, 3, '#FFC93C'), .56, .9, D) : ''); } for (i = 0; i < 11; i++) sn += ci(74 + i * 11, 108, 3.6, '#D9A93B');
    return bg('#5B5348') + ln('M8 20l14 8M20 60l16-6M210 30l18 8M214 84l14-6M12 98l18 4', '#7A7064', 2) + re(60, 12, 136, 102, 6, '#8C97AE') + re(65, 15, 126, 94, 3, '#123A66') + ln('M66 24h124', '#3D72AE', 1.2) + sn +
      show(ln('M2 30L102 54', '#fff', 1.2).replace('/>', ' stroke-dasharray="3 4"/>'), .02, .34, D) + show(g(ci(0, 0, 3.2, '#fff'), mv('2 30;102 54;102 54', D, '0;.28;1')), .01, .29, D) +
      show(ci(102, 54, 8, '#fff') + ci(102, 54, 5, '#BFE0FF'), .27, .36, D) + g('<path d="M0 0L84-20Q92 9 84 42z" fill="#4FA3FF" opacity=".55"/>' + ln('M0 0L84-20M0 0L84 42M0 0L86 10', '#BFE0FF', 1.2), '<animateTransform attributeName="transform" type="scale"' + tm('0;0;1;1;1', D, '0;.3;.56;.9;1') + an('opacity', '0;0;1;1;0;0', D, '0;.3;.32;.74;.86;1')).replace(/^<g>/, '<g>').replace(/^([\s\S]*)$/, '<g transform="translate(102 54)">$1</g>') +
      tx(28, 20, 'Neutrino', '#fff', 'middle', 9, '#4A4338') + tx(118, 92, 'Nước siêu sạch', '#CFE4FF', 'middle', 9, '#123A66') + show(tx(116, 34, 'Ánh sáng xanh', '#BFE0FF', 'middle', 9, '#123A66'), .34, .88, D) + tx(218, 58, 'Cảm', '#FFE08A', 'middle', 9, '#4A4338') + tx(218, 68, 'biến', '#FFE08A', 'middle', 9, '#4A4338');
  })();

  /* 15 · động cơ 4 kỳ kéo bánh sau. Trục khuỷu quay 2 vòng thì đốt một lần */
  ST.cub = .7; C.cub = 'Pít-tông lên xuống bốn lần thì đốt xăng một lần. Trục bên dưới đổi chuyển động đó thành quay tròn, và xích kéo bánh sau.';
  V.cub = (function () {
    var D = 4.8, cx = 66, cy = 88, r = 11, L = 34, n = 32, i, a, py = [], rod = [], y; for (i = 0; i <= n; i++) { a = i / n * 4 * PI; y = cy - r * N.cos(a) - N.sqrt(L * L - N.pow(r * N.sin(a), 2)); py.push('0 ' + f(y)); rod.push('M' + cx + ' ' + f(y + 4) + 'L' + f(cx + r * N.sin(a)) + ' ' + f(cy - r * N.cos(a))); }
    function gas(c, a, b) { return show(re(52, 22, 28, 46, 0, c), a, b, D); }
    function lab(i, t) { var a = i * .25; return tx(126, 14 + i * 12, t, '#8A93AB', 'start', 9.5, '#EAF6EF') + show(tx(126, 14 + i * 12, t, i === 2 ? '#B5400C' : '#18203F', 'start', 9.5, '#FFE08A'), a + .005, a + .245, D); }
    return bg('#EAF6EF') + re(0, 112, 240, 8, 0, '#B9C3DA') + re(46, 14, 40, 60, 3, '#8C97AE') + re(52, 22, 28, 52, 0, '#F4F7FC') + gas('#BFE0FF', .005, .25) + gas('#7FB4EE', .25, .49) + gas('#FFA93C', .5, .74) + gas('#CFC9C9', .75, .99) + rep(4, function (j) { return ln('M43 ' + (28 + j * 9) + 'h-5M89 ' + (28 + j * 9) + 'h5', '#6B7690', 3); }) + ci(cx, cy, 19, '#A9B4CC') +
      g(re(52, 0, 28, 13, 1.5, '#5B6684') + ln('M53 4h26M53 8h26', '#C9D3E8', 1), mv(py.join(';'), D)) + '<path d="' + rod[0] + '" stroke="#2B3565" stroke-width="5" stroke-linecap="round">' + an('d', rod.join(';'), D) + '</path>' + g(ln('M' + cx + ' ' + cy + 'v-' + r, '#C2402C', 6) + ci(cx, cy - r, 4, '#2B3565'), ro('0 66 88;360 66 88', D / 2)) + ci(cx, cy, 5, '#C2402C') +
      re(82, 14, 22, 7, 1, '#BFE0FF') + re(26, 14, 22, 7, 1, '#CFC9C9') + g(ln('M73 12v8M69 20h8', '#18203F', 2), mv('0 0;0 5;0 0;0 0', D, '0;.12;.25;1')) + g(ln('M59 12v8M55 20h8', '#18203F', 2), mv('0 0;0 0;0 5;0 0', D, '0;.75;.87;1')) + show(pa('M66 20l3 6 6-1-4 5 4 5-6-1-3 6-3-6-6 1 4-5-4-5 6 1z', '#FFF07A'), .5, .58, D) +
      '<path d="M66 82L196 78M66 94L196 98" stroke="#4A5275" stroke-width="2.2" stroke-dasharray="4 3">' + an('stroke-dashoffset', '14;0', .4) + '</path>' + ci(196, 88, 26, '#18203F') + ci(196, 88, 20, '#EAF6EF') + g(rep(6, function (j) { return ln('M196 88l' + f(20 * N.cos(j * PI / 3)) + ' ' + f(20 * N.sin(j * PI / 3)), '#8C97AE', 1.8); }) + ln('M196 88V69', '#C2402C', 2.6), ro('0 196 88;360 196 88', D)) + ci(196, 88, 10, '#6B7690') + ci(196, 88, 3, '#fff') +
      lab(0, '1. Hút khí và xăng') + lab(1, '2. Nén') + lab(2, '3. Đốt, đẩy xuống') + lab(3, '4. Xả khí') + tx(132, 108, 'Xích', '#18203F') + tx(204, 58, 'Bánh sau', '#18203F');
  })();

  /* 16a · Shinkansen: lò xo và giảm chấn giữ rung lại ở phần bánh xe */
  ST.shinkansen = .5; C.shinkansen = 'Bánh xe vẫn rung, nhưng lò xo (màu cam) và ống giảm chấn (màu xanh) giữ bớt rung động lại, nên khách ngồi bên trên vẫn êm.';
  V.shinkansen = (function () {
    var D = 1, y = '0 0;0 -5;0 1;0 -3;0 0', x = '0 0;3 -5;-3 1;2 -4;0 0';
    function car(o, m) { return g(re(o + 8, 20, 88, 42, 9, '#fff') + re(o + 8, 44, 88, 6, 0, '#2C5BC4') + re(o + 16, 27, 20, 13, 2, '#BFE0FF') + re(o + 42, 27, 20, 13, 2, '#BFE0FF') + re(o + 68, 27, 20, 13, 2, '#BFE0FF') + ci(o + 26, 35, 3.6, '#FFE0C7') + ci(o + 52, 35, 3.6, '#FFE0C7') + ci(o + 78, 35, 3.6, '#FFE0C7') + '<rect x="' + (o + 8) + '" y="20" width="88" height="42" rx="9" fill="none" stroke="#A9B4CC" stroke-width="1.6"/>', m ? mv(m, D) : ''); }
    function bogie(o) { return g(re(o + 24, 80, 56, 6, 2, '#5B6684') + [34, 70].map(function (a) { return ci(o + a, 90, 9, '#4A5275') + ci(o + a, 90, 3.5, '#C9D3E8'); }).join(''), mv(y, D)); }
    function zig(a, t) { var i, s = 'M' + a + ' 62'; for (i = 1; i < 6; i++) s += 'L' + (a + (i % 2 ? 5 : -5)) + ' ' + f(62 + (t - 62) * i / 6); return s + 'L' + a + ' ' + t; }
    function spr(a) { return '<path d="' + zig(a, 80) + '" fill="none" stroke="#F07F1E" stroke-width="2.6" stroke-linejoin="round">' + an('d', [80, 75, 81, 77, 80].map(function (t) { return zig(a, t); }).join(';'), D) + '</path>'; }
    return bg('#E3F0F8') + car(6, x) + g(re(38, 60, 8, 21, 1, '#6B7690') + re(66, 60, 8, 21, 1, '#6B7690'), mv(x, D)) + bogie(6) + car(130, '') + spr(162) + spr(202) + g(re(178, 70, 8, 12, 1, '#1E9E5A'), mv(y, D)) + re(180, 60, 4, 14, 1, '#0F6237') + bogie(130) +
      '<path d="M-20 100H260" stroke="#8A6B43" stroke-width="3"/><path d="M-20 105H260" stroke="#6B5236" stroke-width="5" stroke-dasharray="8 8">' + an('stroke-dashoffset', '0;64', D) + '</path>' + re(118, 6, 1.6, 94, 0, '#A9B4CC') + tx(58, 14, 'Gắn cứng: rung theo', '#94291A', 'middle', 9, '#E3F0F8') + tx(182, 14, 'Có lò xo: êm', '#0F6237', 'middle', 9, '#E3F0F8') + tx(237, 74, 'Lò xo', '#9A4A00', 'end', 8.5, '#E3F0F8') + tx(120, 118, 'Bánh xe rung khi chạy nhanh', '#18203F', 'middle', 9, '#E3F0F8');
  })();

  /* 16b · Walkman: băng từ chạy qua đầu đọc */
  ST.walkman = 1.2; C.walkman = 'Âm thanh được ghi thành từ tính trên cuộn băng. Băng chạy qua đầu đọc, đầu đọc đổi từ tính thành tín hiệu điện, và tai nghe phát ra tiếng nhạc.';
  V.walkman = (function () {
    var D = 3, tp = 'M60 48L48 82L96 88L150 82L138 48';
    function reel(x, r, d) { return ci(x, 50, r, '#5B3A24') + ci(x, 50, 9, '#fff') + g(rep(6, function (i) { return ln('M' + x + ' 50m' + f(5 * N.cos(i * PI / 3)) + ' ' + f(5 * N.sin(i * PI / 3)) + 'l' + f(3.5 * N.cos(i * PI / 3)) + ' ' + f(3.5 * N.sin(i * PI / 3)), '#18203F', 2.2); }) + ci(x, 50, 3.5, '#8C97AE'), ro('0 ' + x + ' 50;360 ' + x + ' 50', d)); }
    return bg('#E9F0FC') + re(20, 14, 156, 92, 10, '#2C5BC4') + re(28, 20, 140, 72, 6, '#C9D8F6') + reel(66, 22, 3.6) + reel(130, 15, 2.6) + ln('M45 56L42 80L98 86L154 80L144 56', '#5B3A24', 2.6) + '<path d="M45 56L42 80L98 86L154 80L144 56" fill="none" stroke="#FFC93C" stroke-width="2.6" stroke-dasharray="3 9">' + an('stroke-dashoffset', '24;0', 1.2) + '</path>' + re(88, 85, 20, 11, 2, '#18203F') + re(96, 83, 4, 4, 0, '#C9D3E8') +
      ln('M108 91H158Q184 91 184 66', '#18203F', 2) + g(ci(0, 0, 2.6, '#FFC93C'), path('M108 91H158Q184 91 184 66', 1)) + pa('M192 60a20 20 0 0 1 40 0v10h-6V60a14 14 0 0 0-28 0v10h-6z', '#18203F') + re(188, 62, 11, 20, 4, '#F07F1E') + re(225, 62, 11, 20, 4, '#F07F1E') +
      rep(3, function (i) { return g(ln('M204 64q4 8 0 16M220 64q-4 8 0 16', '#C2402C', 2), an('opacity', '0;1;0', 1.2, '', 0, -i * .4) + mv(i + ' 0;' + (i + 1) + ' 0', 1.2)); }).replace(/M204 64q4 8 0 16M220/, 'M204 64q4 8 0 16M220') +
      tx(98, 34, 'Băng từ', '#18203F', 'middle', 9, '#C9D8F6') + tx(98, 103, 'Đầu đọc', '#fff', 'middle', 9, '#2C5BC4') + tx(212, 98, 'Tai nghe');
  })();

  /* 17 · động cơ điện: các cuộn dây bật lần lượt, từ trường quay kéo rô-to quay theo */
  ST.motor = .6; C.motor = 'Các cuộn dây được bật điện lần lượt, tạo ra từ trường quay tròn. Từ trường kéo phần giữa quay theo mà không cần chạm vào.';
  V.motor = (function () {
    var D = 3, x = 88, y = 60, s = '', i, a, b;
    for (i = 0; i < 6; i++) { a = i * PI / 3 - PI / 2; b = i / 6; s += '<g transform="translate(' + f(x + 38 * N.cos(a)) + ' ' + f(y + 38 * N.sin(a)) + ') rotate(' + (i * 60) + ')">' + re(-9, -7, 18, 14, 2, '#C98644') + g(re(-9, -7, 18, 14, 2, '#FFD23C') , an('opacity', '1;.15;0;0;0;.15;1', D, '', 0, f(-D + b * D)), 'opacity="0"') + ln('M-9-3h18M-9 1h18M-9 5h18', '#7A4A1E', 1) + '</g>'; }
    return bg('#FFF6E1') + ci(x, y, 54, '#5B6684') + ci(x, y, 47, '#D5DCEA') + s + g(ci(x, y, 24, '#8C97AE') + rep(12, function (i) { var a = i * PI / 6; return ci(f(x + 20 * N.cos(a)), f(y + 20 * N.sin(a)), 2.6, i ? '#D98E1F' : '#C2402C'); }) + pa('M' + x + ' ' + (y - 15) + 'l5 8h-10z', '#C2402C'), ro('0 ' + x + ' ' + y + ';360 ' + x + ' ' + y, 3.6)) + ci(x, y, 6, '#2B3565') + ci(x, y, 2.2, '#C9D3E8') +
      '<g transform="translate(' + x + ' ' + y + ')">' + g('<path d="M-10-28A30 30 0 0 1 14-27" fill="none" stroke="#F07F1E" stroke-width="3" stroke-linecap="round"/>' + pa('M20-23l-9-1 5-8z', '#F07F1E'), ro('-15;345', D)) + '</g>' +
      tx(150, 26, 'Cuộn dây', '#9A4A00', 'start') + tx(150, 37, 'bật lần lượt', '#9A4A00', 'start') + tx(150, 60, 'Từ trường', '#C2560C', 'start') + tx(150, 71, 'quay tròn', '#C2560C', 'start') + tx(150, 94, 'Rô-to', '#18203F', 'start') + tx(150, 105, 'quay theo', '#18203F', 'start') + ln('M147 23L132 34M147 92L100 74', '#6B7690', 1);
  })();

  /* 18 · hầm Seikan: hầm chui dưới đáy biển, nước ngấm được bơm ra */
  ST.tunnel = ST.tunnel2 = 4.6; C.tunnel = 'Tàu xuống dốc, chạy dưới đáy biển, rồi lên dốc sang bờ bên kia. Lúc nào cũng có nước biển ngấm qua đá vào hầm.';
  C.tunnel2 = 'Nước ngấm vào hầm chảy về chỗ thấp nhất rồi được bơm lên, khoảng 20 tấn mỗi phút.';
  function tun(S) {
    var D = 9, p = 'M-40 34L44 78Q60 88 80 90H160Q180 88 196 78L280 34';
    return bg('#DDEEFB') + pa('M0 40H46Q62 62 84 64h72q22-2 38-24h46v80H0z', '#B79B76') + pa('M46 40Q62 62 84 64h72q22-2 38-24z', '#3E8FD0') + '<path d="M46 40q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 4 0" fill="none" stroke="#BFE0FF" stroke-width="2.4">' + '</path>' + pa('M0 40h46l-6 6H0zM194 40h46v6h-40z', '#6FA77A') + ln('M20 58l10 4M210 64l10-4M20 104h14M214 100h12', '#8A6B43', 1.6) +
      g(pa('M92 34h30l-5 6H97z', '#fff') + re(102, 28, 10, 6, 1, '#C2402C'), mv('0 0;24 0;0 0', 14)) +
      ln(p, '#4A5275', 12).replace('stroke-linecap="round"', '') + ln(p, '#FFF3D0', 8).replace('stroke-linecap="round"', '') +
      rep(4, function (i) { return g(re(-7, -3.2, 14, 6.4, i ? 1 : 2.6, '#1E9E5A') + re(-5.5, -1.8, 11, 2, .5, '#fff'), path(p, D, f(.2 - i * .05 < 0 ? 0 : .15 - i * .05) + ';' + f(1 - i * .05), '0;1', 1)); }) +
      (S ? '' : ln('M73 88L40 36', '#6B7690', 6) + rep(3, function (i) { return el(ci(73, 88, 2.2, '#BFE0FF'), mv('0 0;-33 -52', 1.5, '', 0, -i * .5)); }) + re(33, 27, 14, 10, 1, '#4A5275') + pa('M31 28l9-6 9 6z', '#C2402C')) + rep(4, function (i) { return el(ci(96 + i * 18, 66, 1.5, '#2C7FC4'), mv('0 0;0 18', 1.6, '', 0, -i * .4) + an('opacity', '1;1;0', 1.6, '', 0, -i * .4)); }) +
      ln('M176 41V84M172 41h8M172 84h8', '#94291A', 1.4) + tx(180, 106, 'Sâu nhất 240 m', '#94291A', 'middle', 9, '#E3D2B4') + tx(132, 54, 'Biển', '#fff', 'middle', 9, '#2C6BB0') + (S ? '' : tx(40, 15, 'Bơm nước lên', '#1D4F80', 'middle', 9, '#DDEEFB')) + tx(78, 112, 'Hầm dưới đáy biển', '#18203F', 'middle', 9, '#E3D2B4') + tx(S ? 20 : 2, 34, 'Aomori', '#18203F', S ? 'middle' : 'start', S ? 8.5 : 8, '#DDEEFB') + tx(S ? 216 : 184, 32, 'Hokkaido', '#18203F', 'middle', 8.5, '#DDEEFB');
  }
  V.tunnel = tun(1); V.tunnel2 = tun(0);

  /* 19 · bóng bán dẫn 2 nm: cổng bọc cả bốn phía, bật thì electron chạy, tắt thì dừng */
  ST.fab = 1.9; C.fab = 'Đây là công tắc siêu nhỏ. Ở loại 2 nm, cổng bọc cả bốn phía của đường dẫn, nên bật là điện chạy, tắt là dừng hẳn.';
  V.fab = (function () {
    var D = 6, ys = [42, 60, 78];
    return bg('#EEF1FB') + re(24, 98, 192, 14, 1, '#A9B4CC') + re(28, 30, 38, 68, 2, '#4472D6') + re(174, 30, 38, 68, 2, '#4472D6') + tx(47, 26, 'Vào') + tx(193, 26, 'Ra') +
      re(98, 28, 44, 70, 3, '#8C97AE') + show(re(98, 28, 44, 70, 3, '#FFC93C'), .06, .52, D) + ys.map(function (y) { return re(66, y - 5, 108, 10, 1, '#BFE3D0') + '<rect x="98" y="' + (y - 5) + '" width="44" height="10" fill="none" stroke="#18203F" stroke-width="1.2"/>'; }).join('') +
      show(ys.map(function (y, j) { return rep(5, function (i) { return el(ci(0, y, 3, '#2C5BC4'), mv('50 0;190 0', 1.5, '', 0, f(-i * .3 - j * .1))); }); }).join(''), .08, .52, D) +
      show(ys.map(function (y) { return rep(4, function (i) { return ci(60 + i * 9, y, 3, '#2C5BC4'); }); }).join('') + ln('M92 34v52', '#C2402C', 3), .55, .985, D) +
      show(tx(120, 15, 'Bật: dòng điện chạy', '#0F6237', 'middle', 10, '#EEF1FB'), .06, .52, D) + show(tx(120, 15, 'Tắt: dòng điện dừng', '#94291A', 'middle', 10, '#EEF1FB'), .55, .985, D) + tx(120, 109, 'Cổng bọc cả bốn phía', '#18203F', 'middle', 9, '#C4CDDF');
  })();

  var RM = !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  W.CDKS_MOVE = {
    ST: ST, has: function (v) { return !!V[v]; }, say: function (v) { return C[v] || ''; },
    /* h = hình, b = nút dừng, chạy; cả hai nằm trong một khối có data-mw. Máy bật giảm chuyển động thì đứng hình, học viên bấm mới chạy */
    h: function (v) { return '<svg class="mvs" data-mv="' + v + '" viewBox="0 0 240 120" role="img" aria-label="' + C[v].replace(/"/g, '') + '">' + V[v] + '</svg>'; },
    b: function (ic) { return '<button type="button" class="mvb" data-mb aria-pressed="' + RM + '" aria-label="' + (RM ? 'Cho hình chạy' : 'Dừng hình') + '">' + ic(RM) + '</button>'; },
    w: function (root, ic) {
      [].forEach.call(root.querySelectorAll('.mvs'), function (s) {
        var b = s; while (!b.hasAttribute('data-mw')) b = b.parentNode; b = b.querySelector('[data-mb]'); function set(p) { b.setAttribute('aria-pressed', p); b.setAttribute('aria-label', p ? 'Cho hình chạy' : 'Dừng hình'); b.innerHTML = ic(p); if (s.pauseAnimations) s[p ? 'pauseAnimations' : 'unpauseAnimations'](); }
        if (RM && s.pauseAnimations) { s.pauseAnimations(); s.setCurrentTime(ST[s.getAttribute('data-mv')] || 1); } b.addEventListener('click', function () { set(b.getAttribute('aria-pressed') !== 'true'); });
        /* hình chạy lại từ đầu khi học viên vừa mở tới, và nghỉ khi hình không ở trên trang đang xem */
        if (W.IntersectionObserver && s.pauseAnimations) { var seen = 0; new IntersectionObserver(function (l) { var on = l[l.length - 1].isIntersecting; if (b.getAttribute('aria-pressed') === 'true') return; if (on && !seen) { seen = 1; s.setCurrentTime(0); } s[on ? 'unpauseAnimations' : 'pauseAnimations'](); }, { threshold: .2 }).observe(s); }
      });
    }
  };
})(window);
