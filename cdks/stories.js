/* =========================================================
   CDKS · HÌNH CHO BÀI ĐỌC THÊM (stories.js) — SVG tự vẽ, không dùng ảnh ngoài.
   A.story(tên, lời mô tả) = một cảnh 320×190. Bài đọc gọi bằng i: 'tên', lời mô tả cho máy đọc màn hình ở ia.
   Hình minh họa ý chính của câu chuyện, không phải chân dung của người trong bài.
   fig({x, y, s, ...}) = một người đứng, chân ở (x, y), cao khoảng 130 khi s = 1. Người ngồi: vẽ bàn che phần chân.
   ========================================================= */
(function (W) {
  'use strict';
  var A = W.CDKS_ART, P = A.PIC, H = A.h, ln = H.ln, pa = H.pa, ci = H.ci, re = H.re, tt = H.tt, ST = {};
  var INK = '#18203F', GR = '#4A5275', BL = '#2C5BC4', BM = '#4472D6', BD = '#2149A6', PALE = '#D3E0F6', LINE = '#A9B8DA', YE = '#FFC93C', OR = '#F07F1E', GN = '#1E9E5A', RD = '#C2402C', PU = '#7A55D3', WD = '#C99A62', WE = '#A87B45';
  var S1 = '#F6CFAB', S2 = '#E2B186', S3 = '#C68F62', S4 = '#A9744B';

  function g(x, y, s, t) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s.join ? s.join(' ') : s) + ')">' + t + '</g>'; }
  function pic(n, x, y, s) { return g(x, y, s, P[n]); }
  function box(x, y, w, h, r, c, st, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + c + '" stroke="' + st + '" stroke-width="' + (sw || 2) + '"/>'; }
  /* khung cắt: phần vẽ tràn ra ngoài được giấu đi */
  function cut(x, y, w, h, t) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + t + '</svg>'; }
  function win(x, y, w, h, t) { return cut(x, y, w, h, t) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="none" stroke="#fff" stroke-width="5"/><path d="M' + (x - 5) + ' ' + (y + h + 4) + 'h' + (w + 10) + '" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>'; }
  function room(w, f) { return re(0, 0, 320, 190, 0, w || '#E9F0FC') + re(0, 156, 320, 34, 0, f || '#CBD8F0'); }
  function table(x, y, w, c, h) { return re(x, y, w, 7, 3, c || WD) + re(x + 6, y + 7, w - 12, h || 60, 2, WE); }
  function plant(x, y, s) { return g(x, y, s || 1, pa('M0-14Q-18-26-14-46 2-38 0-14z', GN) + pa('M0-14Q16-24 16-42-2-36 0-14z', '#46B87B') + pa('M0-14Q-4-40 2-54 10-36 0-14z', '#2FAE6C') + pa('M-10-16h20l-3 16H-7z', '#E58B4A')); }
  function bub(x, y, w, h, tx, c) { return re(x, y, w, h, 11, c || '#fff') + pa('M' + (tx - 7) + ' ' + (y + h - 2) + 'h14l' + (tx < x + w / 2 ? -9 : 9) + ' 13z', c || '#fff'); }
  function cloud(x, y, s) { return g(x, y, s, '<g fill="#fff">' + '<circle cx="0" cy="0" r="9"/><circle cx="12" cy="-5" r="12"/><circle cx="26" cy="0" r="9"/><rect x="-2" y="-1" width="30" height="10" rx="5"/></g>'); }
  function mon(x, y, w, h, t) { return re(x + w / 2 - 5, y + h, 10, 10, 0, GR) + re(x + w / 2 - 17, y + h + 8, 34, 5, 2, GR) + re(x - 4, y - 4, w + 8, h + 8, 5, INK) + cut(x, y, w, h, re(0, 0, w, h, 0, '#EEF3FC') + (t || '')); }
  function ok(x, y, r) { return ci(x, y, r, GN) + ln('M' + (x - r * .45) + ' ' + y + 'l' + r * .35 + ' ' + r * .38 + ' ' + r * .6 + ' ' + -r * .72, '#fff', r * .28); }

  var HB = { /* tóc phía sau đầu */
    bob: function (c) { return pa('M-14-113q-1-19 14-19t14 19q1 14-2 18h-24q-3-4-2-18z', c); },
    long: function (c) { return pa('M-14-113q-1-19 14-19t14 19q2 20 4 32h-36q2-12 4-32z', c); },
    bun: function (c) { return ci(-9, -128, 6.500, c) + pa('M-13-112q-1-19 13-19t13 19z', c); },
    curly: function (c) { return [[-11, -118], [-8, -126], [0, -129], [8, -126], [11, -118]].map(function (p) { return ci(p[0], p[1], 6, c); }).join(''); }
  };
  var HF = { /* tóc phía trước */
    short: 'M-12.500-112q-2-18 12.500-18.500 14.500.5 12.500 18.500-1.500-6-4-8.500-8 2.500-16 .5-3.500 2.500-5 8z',
    side: 'M-12.500-111q-3-18 11-20 16-1 14 20-2-7-4-9-10 1-15-3-3 6-6 12z',
    bob: 'M-12.500-109q-2-20 12.500-20.500 14.500.5 12.500 20.500-1-7-4-10.500-12-1-14-4-3 8-7 14.500z',
    curly: 'M-12-113q0-13 12-13.500 12 .5 12 13.500-3-5-5-6-7 2-14 0-3 1.500-5 6z'
  };
  HF.long = HF.bob; HF.bun = HF.short;

  function fig(o) {
    var sk = o.k || S1, d = o.d || 0, hc = o.hc || '#2A2A3A', top = o.c || BL, q = o.q || 'shirt', fx = d * 3.6, hair = o.hair || 'short', t = '', ar = o.a || [], sh = q === 'tee';
    var L = ar[0] || [-20, -68, -19, -48], R = ar[1] || [20, -68, 19, -48];
    function arm(a, sx) {
      var up = 'M' + sx + '-86L' + a[0] + ' ' + a[1], lo = 'M' + a[0] + ' ' + a[1] + 'L' + a[2] + ' ' + a[3], mx = sx + (a[0] - sx) * .7, my = -86 + (a[1] + 86) * .7;
      return ln(up + lo.replace('M', 'L'), 'rgba(24,32,63,.16)', sh ? 9.500 : 11.500) + ci(a[2], a[3], 4.800, sk) + (sh ? ln(up + lo.replace('M', 'L'), sk, 7.500) + ln('M' + sx + '-86L' + mx + ' ' + my, top, 10) : ln(up + 'L' + (a[0] + (a[2] - a[0]) * .82) + ' ' + (a[1] + (a[3] - a[1]) * .82), o.ac || top, 9.500));
    }
    if (HB[hair] && !o.back) t += HB[hair](hc);
    if (!o.half) t += ln(o.l ? o.l[0] : 'M-6.500-50L-7.500-6', o.p || INK, 12) + ln(o.l ? o.l[1] : 'M6.500-50L7.500-6', o.p || INK, 12) + (o.l ? o.l.map(function (z) { var e = z.match(/(-?[\d.]+)(-[\d.]+)$/); return g(+e[1], +e[2], 1, pa('M-6 7q-1-10 6-10 5 0 7 5 7 1 7 5z', '#2B2F45')); }).join('') : pa('M-15 0q0-7 8-7h5v7zM15 0q0-7-8-7h-5v7z', '#2B2F45'));
    if (o.under) t += o.under;
    t += re(-5, -104, 10, 14, 3, sk) + pa('M-5-101h10v4q-5 4-10 0z', 'rgba(120,60,30,.18)');
    t += pa('M-18-84q0-9 9-11l5-1.500h8l5 1.500q9 2 9 11l-3 38h-30z', top);
    if (q === 'suit') t += pa('M-6-97h12l-6 25z', '#fff') + pa('M-1.800-94h3.600l1.600 13-3.400 7-3.400-7z', o.tie || RD) + ln('M-6.500-96L0-71 6.500-96', INK, 1.4) + ln('M0-70v22', 'rgba(24,32,63,.35)', 1.4);
    if (q === 'shirt') t += pa('M-7-97.500l7 8 7-8 2 3-6 9-3-5-3 5-6-9z', '#fff') + ln('M0-86v38', 'rgba(24,32,63,.2)', 1.4);
    if (q === 'work') t += pa('M-8-97l8 7 8-7 1 5-7 6h-4l-7-6z', 'rgba(24,32,63,.28)') + ln('M0-86v38', 'rgba(24,32,63,.35)', 1.6) + re(4, -79, 8, 8, 1, 'rgba(255,255,255,.35)') + re(-13, -79, 8, 3, 1, '#fff');
    if (q === 'tee') t += '<path d="M-6-97q6 7 12 0" fill="' + sk + '"/>';
    if (q === 'vest') t += pa('M-14-93l7-3 7 20 7-20 7 3 2 47h-32z', OR) + re(-15.500, -66, 31, 5, 0, '#FFE98A') + ln('M-10-94l2 46M10-94l-2 46', '#FFE98A', 4);
    if (o.back) t += '<ellipse cx="0" cy="-114" rx="12" ry="14" fill="' + hc + '"/>' + (HB[hair] ? HB[hair](hc) : '');
    else {
      t += ci(-11.500, -112, 2.600, sk) + ci(11.500, -112, 2.600, sk) + '<path d="M-11.500-116q0-13 11.500-13t11.500 13q0 9-4 13.500-4 4-7.500 4t-7.500-4q-4-4.500-4-13.500z" fill="' + sk + '"/>';
      if (o.beard) t += pa('M-11-112q1 6 5 6 6-2 12 0 4 0 5-6 0 8-3.500 11-4 4-7.500 4t-7.500-4q-3.500-3-3.500-11z', hc);
      t += pa(HF[hair], hc);
      t += o.eye === 'shut' ? ln('M' + (fx - 6.500) + '-113q2 2 4 0M' + (fx + 2.500) + '-113q2 2 4 0', INK, 1.500) : ci(fx - 4.400, -113.500, 1.500, INK) + ci(fx + 4.400, -113.500, 1.500, INK);
      t += ln('M' + (fx - 6.800) + '-117.800q2.200-1.600 4.400-.4M' + (fx + 2.400) + '-118.200q2.200-1.200 4.400.4', hc, 1.300);
      t += ln('M' + (fx + d * .8) + '-112l' + (d < 0 ? -1.2 : 1.2) + ' 3.200', 'rgba(140,70,40,.55)', 1.200);
      t += o.m === 'flat' ? ln('M' + (fx - 2.600) + '-105.500h5.200', '#A9503A', 1.600) : o.m === 'open' ? '<ellipse cx="' + fx + '" cy="-105" rx="2.800" ry="2.200" fill="#A9503A"/>' : o.m === 'big' ? pa('M' + (fx - 4) + '-107h8q-1 5-4 5t-4-5z', '#A9503A') : ln('M' + (fx - 3.400) + '-106.500q3.400 3 6.800 0', '#A9503A', 1.600);
      if (o.gl) t += '<g fill="none" stroke="' + INK + '" stroke-width="1.200"><circle cx="' + (fx - 4.400) + '" cy="-113.500" r="3.700"/><circle cx="' + (fx + 4.400) + '" cy="-113.500" r="3.700"/></g>';
    }
    if (o.helm) t += pa('M-14.500-118q0-17 14.500-17t14.500 17z', o.helm) + re(-16.500, -120, 33, 4, 2, o.helm) + ln('M-16-117.500h32', 'rgba(24,32,63,.22)', 1.400) + ln('M0-135v11', 'rgba(24,32,63,.16)', 3);
    if (o.h) t += o.h;
    t += arm(L, -14.500) + arm(R, 14.500) + (o.over || '');
    return g(o.x, o.y, o.f ? [-(o.s || 1), o.s || 1] : o.s || 1, t);
  }

  /* ga 1 · 20 tờ kết quả: 19 tờ trượt, tờ thứ 20 đậu */
  ST.lan20 = function () {
    var t = room('#E6EEFB') + re(20, 16, 190, 124, 6, '#D9B98A') + re(26, 22, 178, 112, 3, '#EBD3AC'), i, x, y;
    for (i = 0; i < 20; i++) { x = 34 + (i % 5) * 34; y = 27 + Math.floor(i / 5) * 26.500; t += '<g transform="rotate(' + [-3, 2, -1, 3, -2][(i * 3) % 5] + ' ' + (x + 12) + ' ' + (y + 11) + ')">' + (i < 19 ? re(x, y, 25, 22, 2, '#F4F6FB') + ln('M' + (x + 4) + ' ' + (y + 5) + 'h17', '#C5CEE2', 2) + ln('M' + (x + 8) + ' ' + (y + 10) + 'l8 8m0-8l-8 8', '#C98A7C', 2.600) : re(x - 2, y - 2, 30, 26, 2, '#fff') + ok(x + 13, y + 11, 9)) + ci(x + 12.500, y + 1, 1.800, i < 19 ? BM : RD) + '</g>'; }
    return t + fig({ x: 238, y: 180, s: 1.12, c: '#2B3A6B', q: 'suit', hair: 'side', m: 'big', d: -1, a: [[-29, -74, -43, -59], [20, -68, 19, -48]], h: '' }) + plant(296, 176, 1);
  };

  /* ga 2 · hỏi vì sao 5 lần, bậc cuối là phiếu kiểm tra có thêm một mục */
  ST.naze = function () {
    var t = re(0, 0, 320, 190, 0, '#E9F0FC'), i, x, y, w, c;
    function hoi(x, y) { return ci(x, y, 11, OR) + tt(x, y + 6, 17, '?', '#fff'); }
    for (i = 0; i < 5; i++) { x = 6 + i * 49; y = 62 + i * 22; w = i === 4 ? 114 : 49.500; c = i < 2 ? BD : '#fff'; t += re(x, y, w, 190 - y, 0, ['#BFD1F2', '#A3BCEB', '#7598DC', '#4F7AD0', BL][i]) + re(x, y, w, 4, 0, 'rgba(255,255,255,.5)') + (i < 4 ? tt(x + 24.500, y + 21, 13, 'なぜ', c) + tt(x + 24.500, y + 35, 11.500, 'Vì sao', c) : tt(x + 50, y + 22, 13, 'なぜ', c) + tt(x + 50, y + 35, 11.500, 'Vì sao', c)); }
    t += re(16, 38, 40, 28, 3, '#8E9BBD') + re(16, 38, 40, 8, 3, '#B9C4DE') + ln('M34 38l5 9-6 6 6 13', RD, 3) + ci(26, 57, 3, '#E9F0FC') + ci(48, 57, 3, '#E9F0FC');
    for (i = 0; i < 4; i++) t += hoi(i < 3 ? 79.500 + i * 49 : 264, 66 + i * 22 + (i < 3 ? 0 : 4)); /* dấu cuối nằm bên phải người, không bị che */
    t += fig({ x: 228, y: 151, s: .98, c: '#5C7FC9', q: 'work', hair: 'bob', d: 1, a: [[-20, -68, 2, -62], [24, -72, 36, -82]] });
    t += re(248, 44, 58, 78, 4, '#fff') + '<rect x="248" y="44" width="58" height="78" rx="4" fill="none" stroke="' + LINE + '" stroke-width="2"/>' + re(266, 39, 22, 9, 3, GR);
    [58, 71, 84].forEach(function (v) { t += re(254, v, 8, 8, 2, GN) + ln('M256 ' + (v + 4) + 'l1.500 2 3-4', '#fff', 1.500) + ln('M268 ' + (v + 4) + 'h30', LINE, 3); });
    return t + re(251, 97, 52, 18, 4, '#FFE9A8') + box(254, 102, 8, 8, 2, '#fff', OR) + tt(283, 109.500, 8.500, 'Độ cứng', '#7A4300');
  };

  /* ga 2 · đổi sản phẩm, mang theo cách thiết kế */
  ST.doi = function () {
    var ex = '', i;
    for (i = 0; i < 9; i++) ex += re(248 + i * 5, 72, 3.600, 74, 1, i % 2 ? '#8FA6D6' : '#B9C8E8');
    return room('#EAF1FC') + pa('M0 156h140l36 34H0z', '#DCE6F7') +
      re(16, 60, 74, 48, 4, INK) + re(20, 64, 66, 40, 1, '#5E8FEA') + pa('M20 104l22-24 16 14 12-10 16 20z', '#BFE0FF') + ci(72, 75, 5, YE) + re(49, 108, 8, 12, 0, GR) + re(36, 119, 34, 4, 2, GR) + re(10, 123, 96, 6, 2, WD) + re(16, 129, 6, 34, 0, WE) + re(94, 129, 6, 34, 0, WE) +
      box(31, 132, 36, 34, 4, '#fff', LINE) + ci(49, 151, 11, '#8FB4F0') + ci(49, 151, 7, PALE) + ci(37, 137, 2, GR) +
      re(234, 64, 12, 92, 2, BD) + re(293, 64, 12, 92, 2, BD) + ex + re(246, 66, 48, 5, 1, GR) + re(246, 147, 48, 5, 1, GR) + ln('M234 80h-14V60M305 138h12v18', RD, 7) + ln('M305 80h12V56M234 138h-12v18', BM, 7) + ci(240, 80, 5, '#fff') + ci(240, 138, 5, '#fff') + ci(299, 80, 5, '#fff') + ci(299, 138, 5, '#fff') +
      '<path d="M104 44q56-34 112 0" fill="none" stroke="' + OR + '" stroke-width="3.500" stroke-dasharray="6 6" stroke-linecap="round"/>' + ln('M207 34l10 11-15 2', OR, 3.500) +
      fig({ x: 160, y: 176, s: 1.02, c: '#3F68C8', q: 'work', hair: 'short', gl: 1, d: 1, l: ['M-5-50L-14-28-19-7', 'M5-50L13-28 15-6'], a: [[-24, -68, -8, -56], [25, -70, 14, -52]], h: g(4, -62, 1, '<g transform="rotate(-24)">' + re(-24, -6, 52, 12, 5, '#fff') + re(-24, -6, 52, 12, 5, 'rgba(68,114,214,.18)') + ci(28, 0, 6, '#fff') + '<circle cx="28" cy="0" r="6" fill="none" stroke="' + BM + '" stroke-width="2"/><circle cx="28" cy="0" r="2.500" fill="none" stroke="' + BM + '" stroke-width="1.500"/></g>') });
  };

  /* ga 3 · nhân viên mới Nhật và Việt cùng học ở xưởng; đoạn ngắn đào tạo, đoạn dài làm chuyên môn */
  ST.xuong = function () {
    return re(0, 0, 320, 190, 0, '#EAF0FA') + ln('M0 24h320M0 44h320', '#DCE5F5', 3) + re(0, 130, 320, 60, 0, '#CBD6EC') +
      re(226, 32, 82, 100, 5, BM) + re(236, 42, 44, 46, 3, PALE) + pa('M250 42h16v14l-8 9-8-9z', GR) + re(244, 74, 28, 8, 1, LINE) + re(286, 42, 15, 20, 2, INK) + ln('M289 48h8M289 54h5', '#7FE0B0', 2) + ci(290, 72, 3, GN) + ci(298, 72, 3, YE) + ci(290, 82, 3, RD) +
      fig({ x: 70, y: 168, s: .98, c: '#7D93BF', q: 'work', hair: 'short', helm: '#fff', d: 1, m: 'big', a: [[-21, -68, -6, -54], [27, -80, 38, -100]] }) +
      fig({ x: 138, y: 168, s: .98, c: '#7D93BF', q: 'work', hair: 'bob', helm: YE, d: 1, a: [[-20, -70, -2, -62], [18, -68, 10, -58]], h: re(-8, -72, 22, 15, 2, '#fff') + ln('M-4-68h13M-4-64h9', LINE, 2) }) +
      fig({ x: 190, y: 168, s: .98, c: '#7D93BF', q: 'work', hair: 'short', helm: YE, d: -1, a: [[-18, -68, -8, -58], [22, -70, 4, -62]], h: re(-13, -72, 22, 15, 2, '#fff') + ln('M-9-68h13M-9-64h9', LINE, 2) }) +
      re(0, 128, 320, 62, 0, '#fff') + re(0, 128, 320, 3, 0, LINE) +
      re(18, 142, 66, 14, 7, OR) + re(80, 142, 222, 14, 7, BL) + re(78, 142, 12, 14, 0, OR) + re(90, 142, 12, 14, 0, BL) + '<circle cx="90" cy="149" r="9" fill="#fff"/>' + ok(90, 149, 6.500) + tt(50, 175, 11, 'Đào tạo', '#9A4B05') + tt(200, 175, 11, 'Công việc chuyên môn', BD);
  };

  /* ga 2 · dồn sức cho phần chuẩn bị: bảng việc, vật liệu xếp sẵn, thanh 8 phần và 2 phần */
  ST.dandori = function () {
    var i, t = re(0, 0, 320, 190, 0, '#EAF0FA') + re(0, 126, 320, 64, 0, '#D6DFF0');
    t += ln('M196 126V52l44-28 44 28v74M196 52h88M240 24v102M196 90h88', WD, 6) + ln('M196 126l44-36 44 36', WE, 4);
    t += re(18, 16, 104, 92, 5, '#fff') + '<rect x="18" y="16" width="104" height="92" rx="5" fill="none" stroke="' + LINE + '" stroke-width="2.500"/>' + re(18, 16, 104, 17, 5, BL) + tt(70, 28.500, 11, 'Chuẩn bị', '#fff');
    for (i = 0; i < 4; i++) t += (i < 3 ? re(27, 41 + i * 16, 10, 10, 2.500, GN) + ln('M29.500 ' + (46 + i * 16) + 'l2 2.500 3.500-5', '#fff', 1.800) : box(27, 41 + i * 16, 10, 10, 2.500, '#fff', OR)) + ln('M45 ' + (46 + i * 16) + 'h' + [62, 50, 66, 44][i], LINE, 4);
    for (i = 0; i < 4; i++) t += re(206, 100 + i * 6.500, 62, 5, 1.500, i % 2 ? '#D9B383' : WD); t += box(272, 104, 26, 22, 2, '#F4DCAB', WE) + ln('M285 104v22', WE, 2);
    t += fig({ x: 154, y: 150, s: 1.02, c: '#5C7FC9', q: 'vest', hair: 'short', helm: '#fff', d: -1, m: 'smile', half: 1, a: [[-28, -74, -40, -86], [22, -70, 8, -60]], h: '' }) + re(0, 128, 320, 62, 0, '#fff') + re(0, 128, 320, 3, 0, LINE);
    return t + re(18, 143, 226, 15, 7, OR) + re(236, 143, 10, 15, 0, OR) + re(250, 143, 52, 15, 7, BL) + re(250, 143, 9, 15, 0, BL) + tt(132, 176, 12, 'Chuẩn bị: 8 phần', '#9A4B05') + tt(274, 176, 12, 'Làm: 2 phần', BD);
  };

  /* ga 3 · ba chữ "hiện": đến nơi, cầm vật thật, ghi số đo */
  ST.tamhien = function () {
    function pan(x, c, ja, vi) { return re(x, 8, 98, 174, 10, c) + tt(x + 49, 154, 15, ja, BD) + tt(x + 49, 171, 10.500, vi, INK); }
    var gear = '', i, a; for (i = 0; i < 8; i++) { a = i * 45; gear += '<rect x="-5.500" y="-29" width="11" height="12" rx="2" fill="#8C97AE" transform="rotate(' + a + ')"/>'; }
    return re(0, 0, 320, 190, 0, '#fff') + pan(8, '#E3ECFB', '現場', 'Đến hiện trường') + pan(111, '#FFF1CF', '現物', 'Xem vật thật') + pan(214, '#E3F5EA', '現実', 'Nắm sự thật') +
      re(8, 116, 98, 20, 0, '#C5D2EA') + re(62, 48, 40, 68, 4, BM) + re(69, 56, 26, 22, 2, PALE) + ci(76, 92, 4, RD) + ci(88, 92, 4, '#8FA6D6') + ln('M66 40l-5-8M82 38v-10M96 41l6-7', RD, 3) + fig({ x: 36, y: 132, s: .74, c: '#5C7FC9', q: 'work', hair: 'short', helm: YE, d: 1, m: 'open', l: ['M-5-50L-16-26-26-10', 'M5-50L14-28 16-6'], a: [[-24, -72, -14, -58], [22, -74, 32, -84]] }) +
      g(131, 95, 1, '<g transform="rotate(14)">' + ln('M-7 4L-3-14M0 6L5-12', S1, 7) + '</g>') + g(157, 60, 1.06, gear + ci(0, 0, 21, '#8C97AE') + ci(0, 0, 21, 'rgba(255,255,255,.18)') + ci(0, 0, 7.500, '#FFF1CF') + ln('M9 6l5 3-1 5 7 4', RD, 3)) +
      /* tay trái đỡ bánh răng, ngón cái ở phía trước; tay phải chỉ vào vết nứt bằng ngón trỏ, ba ngón còn lại nắm lại, ngón cái đè lên */
      cut(111, 8, 98, 128, ln('M4 132Q8 112 18 99', '#5C7FC9', 16) + ln('M19 98l2-3', S1, 13) + ln('M24 92L37 82', S1, 7) +
        '<g transform="translate(68 70) rotate(38)">' + ln('M30 5h34', '#5C7FC9', 18) + re(21, -5, 6, 20, 2, '#fff') + ln('M1-1.500H16', S1, 6.500) + re(7, -5, 17, 20, 6, S1) + re(3, 2.500, 12, 5.400, 2.700, S1) + re(4, 7, 11, 5, 2.500, S1) + re(5.500, 11, 10, 4.600, 2.300, S1) + '<path d="M4.500 7.200h9M5.500 11.600h8M5 2.200h8" stroke="#C98F66" stroke-width="1.100" stroke-linecap="round"/>' + ln('M18-2.500Q13 3 9 5', S2, 5) + '</g>') +
      box(226, 34, 74, 92, 5, '#fff', LINE) + re(226, 34, 74, 10, 4, GN) + ln('M235 104V58M235 104h56', GR, 2.400) + re(241, 86, 9, 18, 1, BM) + re(254, 78, 9, 26, 1, BM) + re(267, 62, 9, 42, 1, OR) + re(280, 82, 9, 22, 1, BM) + ln('M235 114h42', LINE, 3) + ln('M284 116l18-24', YE, 6) + ln('M284 116l3-4', INK, 4) + ci(303, 94, 7.500, S2);
  };

  /* ga 3 · kỹ sư vẽ khớp nối ống bằng CAD, sổ ghi từ chuyên môn, Giám đốc đứng xem */
  ST.son = function () {
    var scr = re(0, 0, 104, 66, 0, '#22305E') + '<g fill="none" stroke="#7FB4FF" stroke-width="2.400"><path d="M14 20h34q18 0 18 18v18M14 38h30q4 0 4 4v14"/><path d="M10 16h8v26h-8zM44 52h26v8H44z" stroke="#fff"/></g>' + ln('M76 20h16M76 28h12M76 36h16', '#7CE0A6', 2.400);
    return room('#EEF3FC', '#D5DFF2') + re(16, 20, 62, 46, 3, '#fff') + '<rect x="16" y="20" width="62" height="46" rx="3" fill="none" stroke="' + LINE + '" stroke-width="2.500"/>' + ln('M24 34h30M24 44h44M24 54h36', LINE, 3) +
      fig({ x: 268, y: 182, s: 1.08, c: '#2B3A6B', q: 'suit', hair: 'side', hc: '#5A5F75', gl: 1, d: -1, m: 'smile', a: [[-24, -70, -14, -54], [22, -68, 16, -50]] }) +
      fig({ x: 104, y: 204, s: 1.06, c: '#6F8BC2', q: 'work', hair: 'short', d: 1, half: 1, m: 'smile', a: [[-18, -66, 4, -50], [24, -66, 40, -52]] }) +
      mon(144, 62, 92, 58, '<g transform="scale(.885)">' + scr + '</g>') + re(20, 146, 214, 8, 3, WD) + re(28, 154, 198, 36, 0, WE) +
      '<g transform="rotate(-4 60 128)">' + box(18, 108, 78, 40, 3, '#FFFEFA', OR) + ln('M50 108v40', '#F2C99A', 2) + tt(34, 124, 10.500, '継手', INK) + tt(73, 124, 8.500, 'khớp nối', INK) + tt(34, 139, 10.500, '公差', INK) + tt(73, 139, 8.500, 'sai số', INK) + '</g>';
  };

  /* ga 3 · kỹ sư thiết kế cầu ra tận nơi xem */
  ST.cau = function () {
    var i, c = '';
    for (i = 1; i < 6; i++) c += ln('M112 34L' + (112 - i * 20) + ' 104M112 34L' + (112 + i * 20) + ' 104M252 34L' + (252 - i * 14) + ' 104M252 34L' + (252 + i * 14) + ' 104', '#7F9CDA', 1.600);
    return re(0, 0, 320, 190, 0, '#D9E9FC') + cloud(26, 34, .9) + cloud(176, 24, .7) + ci(292, 26, 12, YE) + pa('M0 116l40-26 34 18 40-30 52 36 46-24 44 22 64-28v46H0z', '#B5CDEB') +
      c + re(108, 26, 8, 120, 1, BD) + re(248, 26, 8, 120, 1, BD) + re(0, 103, 320, 9, 0, GR) + re(0, 101, 320, 3, 0, LINE) + pa('M0 132q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v58H0z', '#7FB0EC') + ln('M130 150h26M190 144h22M270 154h30M210 166h30', '#CFE4FC', 3) +
      pa('M0 190v-22q60-14 150 22z', '#9CCFA8') +
      fig({ x: 62, y: 196, s: 1.2, c: '#F3F6FC', ac: '#DDE6F6', q: 'vest', hair: 'long', helm: '#fff', d: 1, m: 'smile', a: [[-23, -70, -8, -60], [25, -72, 27, -62]], h: g(12, -66, 1, '<g transform="rotate(-6)">' + re(-20, -15, 42, 29, 2, BL) + '<path d="M-15 4q8-14 17 0M2 4q8-14 15 0M-16 5h34M-6-4v9M10-4v9" fill="none" stroke="#fff" stroke-width="1.500"/></g>') });
  };

  /* ga 4 · lớp tiếng Nhật trong giờ làm: tập nghe điện thoại của khách */
  ST.lop = function () {
    return room('#F1F5FD', '#D5DFF2') + box(84, 14, 128, 74, 4, '#fff', LINE, 3) + tt(150, 38, 12, 'お電話', BD) + tt(150, 56, 11, 'ありがとう', BD) + tt(150, 71, 11, 'ございます', BD) +
      ci(262, 34, 19, '#fff') + '<circle cx="262" cy="34" r="19" fill="none" stroke="' + GR + '" stroke-width="3.500"/>' + ln('M262 34V22', INK, 3) + ln('M262 34l8 6', INK, 3) + ci(262, 34, 2.500, OR) +
      fig({ x: 48, y: 172, s: 1.08, c: '#F3EFE6', q: 'shirt', p: '#5A4B7A', hair: 'bun', hc: '#4A3A35', d: 1, m: 'big', a: [[-21, -68, -12, -54], [27, -84, 38, -98]] }) +
      fig({ x: 138, y: 206, s: 1, c: '#6F8BC2', q: 'work', hair: 'short', d: -1, half: 1, k: S2, m: 'smile', a: [[-20, -66, -14, -52], [20, -66, 6, -54]] }) +
      fig({ x: 206, y: 206, s: 1, c: '#6F8BC2', q: 'work', hair: 'side', d: 1, half: 1, m: 'open', a: [[-20, -66, -4, -54], [25, -78, 14, -104]], over: '<g transform="rotate(14 13 -108)">' + re(10, -119, 5.500, 23, 2.500, INK) + '</g>' }) +
      fig({ x: 270, y: 206, s: 1, c: '#6F8BC2', q: 'work', hair: 'bob', d: -1, half: 1, k: S3, m: 'smile', a: [[-20, -66, -6, -54], [20, -66, 10, -53]] }) +
      re(100, 152, 210, 7, 3, WD) + re(106, 159, 198, 31, 0, WE) + re(118, 147, 26, 5, 1, '#fff') + re(250, 147, 26, 5, 1, '#fff') + re(184, 143, 22, 9, 3, GR) + ln('M206 150q14 4 12-34', GR, 1.600);
  };

  /* ga 5 · ba người, ba thói quen ngoài giờ làm */
  ST.ngoaigio = function () {
    return re(0, 0, 320, 190, 0, '#fff') +
      cut(0, 0, 104, 190, re(0, 0, 104, 190, 0, '#F4E9F8') + re(0, 150, 104, 40, 0, '#E0CDE9') + box(16, 22, 40, 50, 20, '#fff', '#D6BFE2') + ci(36, 46, 11, YE) + plant(90, 154, .8) + re(8, 164, 88, 8, 4, PU) +
        g(52, 166, .98, ln('M-6-28L-32-8 2-5', '#5A3D9A', 11) + ln('M6-28L32-8-2-5', '#5A3D9A', 11) + g(0, 24, 1, fig({ x: 0, y: 0, half: 1, c: '#E0567C', q: 'tee', k: S2, hair: 'bun', eye: 'shut', a: [[-27, -70, -31, -44], [27, -70, 31, -44]] })))) +
      cut(108, 0, 104, 190, re(0, 0, 104, 190, 0, '#D8ECFB') + ci(80, 30, 11, YE) + cloud(14, 30, .7) + pa('M0 96q14-5 26 0t26 0 26 0 26 0v94H0z', '#6FA8E8') + ln('M14 116h22M66 124h22M56 108h16', '#CFE4FC', 2.500) + pa('M0 152h66l8 38H0z', '#B98B55') + ln('M0 163h68M0 175h71', '#99703F', 2) + ln('M56 94L92 54', '#7A4B1E', 2.600) + ln('M92 54q4 40 0 66', '#fff', 1.300) + ci(92, 122, 3.500, RD) +
        fig({ x: 34, y: 160, s: .94, c: '#2FAE6C', q: 'tee', p: '#6B7393', k: S3, hair: 'curly', hc: '#22202A', beard: 1, d: 1, a: [[-16, -66, 14, -66], [24, -72, 24, -72]] }) + re(4, 146, 16, 14, 2, BM) + re(3, 143, 18, 4, 2, '#fff')) +
      cut(216, 0, 104, 190, re(0, 0, 104, 190, 0, '#E3F1FC') + cloud(12, 34, .7) + pa('M10 130L62 44l58 86z', '#8FA6CF') + pa('M62 44l15 22-9-3-7 6-7-7-7 5z', '#fff') + pa('M0 136q30-30 60-14t60-8v76H0z', '#7CC08F') + pa('M0 166q50-26 104-8v32H0z', '#4FA56D') + ln('M83 164V96', '#8A5A2B', 3.500) +
        fig({ x: 52, y: 176, s: .96, c: OR, q: 'tee', p: '#3D4F8A', hair: 'side', hc: '#8A5A34', m: 'big', d: 1, l: ['M-6-50L-9-6', 'M6-50L15-32 13-12'], a: [[-24, -72, -14, -62], [24, -74, 32, -66]], under: re(-24, -92, 16, 38, 6, BD) })) +
      re(104, 0, 4, 190, 0, '#fff') + re(212, 0, 4, 190, 0, '#fff');
  };

  /* ga 5 · trưởng dự án: không chỉ vẽ, còn dẫn cả nhóm */
  ST.truongda = function () {
    return room('#E9F0FC') + re(108, 14, 158, 88, 5, INK) + re(113, 19, 148, 78, 2, '#F6F9FF') + ln('M150 30v60M178 30v60M206 30v60M234 30v60', '#DCE5F5', 1.500) + re(120, 34, 42, 8, 4, BM) + re(150, 48, 44, 8, 4, GN) + re(182, 62, 38, 8, 4, OR) + re(212, 76, 40, 8, 4, PU) + ln('M196 26v66', RD, 2) +
      fig({ x: 66, y: 178, s: 1.14, c: '#3F68C8', q: 'work', hair: 'short', d: 1, m: 'big', a: [[-22, -68, -14, -52], [29, -86, 45, -91]] }) +
      fig({ x: 142, y: 212, s: .98, c: '#8FA0C6', q: 'work', hair: 'side', back: 1, half: 1, hc: '#3A3444' }) + fig({ x: 206, y: 212, s: .98, c: '#8FA0C6', q: 'work', hair: 'bob', back: 1, half: 1 }) + fig({ x: 272, y: 206, s: .98, c: '#8FA0C6', q: 'work', hair: 'short', half: 1, d: -1, gl: 1, m: 'open', hc: '#6B7080', a: [[-26, -78, -28, -92], [20, -66, 8, -52]] }) +
      re(96, 156, 214, 7, 3, WD) + re(102, 163, 202, 27, 0, WE) + g(222, 128, .46, P.robot.replace(re(42, 42, 14, 14, 2, BM), '')) + re(120, 151, 24, 5, 1, '#fff') + re(176, 150, 26, 6, 1, PALE);
  };

  /* ga 6 · được đúng ngành, xa bạn bè */
  ST.doiviec = function () {
    return re(0, 0, 320, 190, 0, '#DDEBFC') + cloud(130, 30, .8) + cloud(280, 22, .6) + pa('M70 112l50-34 40 20 44-30 60 44z', '#B5CDEB') + re(0, 110, 320, 80, 0, '#A8D5A2') + ln('M150 124h170M170 138h150M200 152h120', '#8CC188', 3) + pa('M0 190V172L320 128v18L150 190z', '#8E97AE') + ln('M20 183l34-6M80 173l34-5M140 163l34-5M200 153l34-5M260 144l34-5', '#fff', 2.600) +
      re(8, 48, 62, 84, 3, '#F2E3CB') + re(5, 44, 68, 7, 2, '#B57D55') + [0, 1, 2].map(function (i) { return re(16, 58 + i * 22, 14, 13, 1, '#9CC4F2') + re(46, 58 + i * 22, 14, 13, 1, i === 1 ? YE : '#9CC4F2'); }).join('') +
      fig({ x: 28, y: 166, s: .62, c: OR, q: 'tee', p: GR, hair: 'bob', k: S2, d: 1, a: [[-20, -68, -19, -48], [26, -98, 30, -122]] }) + fig({ x: 60, y: 168, s: .62, c: GN, q: 'tee', p: INK, hair: 'curly', k: S3, d: 1, a: [[-20, -68, -19, -48], [26, -98, 28, -122]] }) +
      re(226, 62, 84, 58, 3, '#fff') + re(226, 62, 84, 9, 2, BL) + re(234, 78, 26, 7, 1, '#BFD1F2') + re(234, 91, 26, 7, 1, '#BFD1F2') + re(238, 104, 18, 16, 1, GR) + g(266, 76, .62, P.chip) + re(296, 42, 6, 20, 0, LINE) +
      g(160, 160, 1, pa('M-46-6q0-14 12-15l12-14q3-4 8-4h26q5 0 8 4l11 14q14 1 14 15v6h-91z', RD) + pa('M-17-22l9-11h11v11zM7-33h9l9 11H7z', '#CFE4FC') + ci(-24, 1, 9, INK) + ci(24, 1, 9, INK) + ci(-24, 1, 4, LINE) + ci(24, 1, 4, LINE) + re(38, -13, 6, 5, 2, YE)) +
      fig({ x: 104, y: 178, s: .82, c: BL, q: 'shirt', hair: 'side', k: S2, d: -1, a: [[-26, -98, -30, -120], [22, -68, 12, -56]], h: '' });
  };

  /* ga 6 · ba năm rưỡi ở công ty đầu tiên: các bậc năm đi lên, có người hướng dẫn đi cùng */
  ST.baruoi = function () {
    var X = [84, 146, 208, 266], H = [26, 46, 66, 86], C = ['#A9C4FA', '#7FA6F0', '#5583E0', '#F5B21E'], t = re(0, 0, 320, 190, 0, '#E3EFFC') + cloud(44, 28, .8) + cloud(150, 18, .6) + re(0, 176, 320, 14, 0, '#B9C6DE'), i;
    for (i = 0; i < 4; i++) t += re(X[i] - 31, 178 - H[i], 62, H[i], 0, C[i]) + tt(X[i], 172, 12, i < 3 ? 'Năm ' + (i + 1) : '3,5 năm', i === 2 ? '#fff' : INK);
    return t + re(262, 34, 3, 58, 1, GR) + pa('M265 35h26l-7 9 7 9h-26z', RD) +
      re(14, 160, 36, 17, 2, WD) + g(8, 112, .75, P.flask) + fig({ x: 84, y: 152, s: .68, c: GN, q: 'shirt', hair: 'side', k: S2, d: 1, a: [[-20, -68, -19, -48], [26, -84, 38, -96]] }) + fig({ x: 146, y: 132, s: .68, c: BL, q: 'shirt', hair: 'bob', d: 1, m: 'smile', a: [[-21, -68, -10, -56], [21, -68, 10, -58]], h: re(-13, -68, 26, 17, 2, BD) + re(-10, -65, 20, 11, 1, PALE) });
  };

  /* ga 7 · làm thử ba bộ phận rồi mới quản lý cả nhà máy */
  ST.phongban = function () {
    var t = re(0, 0, 320, 190, 0, '#E3EFFC') + cloud(40, 26, .8) + cloud(250, 20, .7) + re(0, 160, 320, 30, 0, '#C6D3EA'), L = [['coins', 'Tài chính'], ['team', 'Tổng vụ'], ['doc', 'Hành chính']], i, x;
    for (i = 0; i < 3; i++) { x = 10 + i * 58; t += box(x, 52, 50, 62, 7, '#fff', LINE) + pic(L[i][0], x + 11, 57, .44) + tt(x + 25, 105, 8, L[i][1], INK) + (i < 2 ? ln('M' + (x + 51) + ' 82h6', OR, 3) : ''); }
    t += ln('M178 82h14m-6-6l7 6-7 6', OR, 3) + g(196, 40, 1.85, P.factory);
    return t + '<path d="M35 122v26h140" fill="none" stroke="' + OR + '" stroke-width="3" stroke-dasharray="5 7" stroke-linecap="round" stroke-linejoin="round"/>' + fig({ x: 204, y: 184, s: .66, c: '#2B3A6B', q: 'suit', tie: BM, hair: 'short', d: 1, m: 'smile', a: [[-21, -68, -19, -48], [25, -84, 34, -98]] });
  };

  /* ga 7 · dựng khung thép của nhà máy bằng mô hình 3D */
  ST.khung3d = function () {
    var t = '', i, X = [18, 50, 82, 114];
    for (i = 0; i < 4; i++) t += ln('M' + X[i] + ' 78V32M' + (X[i] + 22) + ' 64V18M' + X[i] + ' 32l22-14M' + X[i] + ' 55l22-14M' + X[i] + ' 78l22-14', i === 3 ? OR : BM, 2.4);
    t += ln('M18 32h96M18 55h96M18 78h96M40 18h96M40 41h96', BD, 2.4) + ln('M18 78l32-23M50 78l32-23M82 78l32-23', '#8FA6D6', 1.6);
    return room('#EAF1FC') + mon(84, 20, 152, 92, t) + re(20, 132, 280, 8, 3, WD) + re(28, 140, 8, 50, 0, WE) + re(284, 140, 8, 50, 0, WE) + re(250, 104, 12, 28, 1, RD) + re(263, 100, 11, 32, 1, GN) + re(275, 106, 13, 26, 1, YE) + re(44, 118, 26, 14, 3, '#fff') + ln('M70 121q7 0 7 5t-7 5', LINE, 2.4) +
      fig({ x: 160, y: 236, s: 1.12, c: '#5C7FC9', q: 'shirt', hair: 'short', back: 1, half: 1, a: [[-27, -70, -30, -90], [27, -70, 30, -90]] });
  };

  /* ga 7 · quản lý cho nhân viên xem hình, bên cạnh máy đóng thuốc */
  ST.chiviec = function () {
    var i, t = room('#EAF1FC', '#D3DEF2') + re(14, 62, 112, 96, 6, BM) + re(22, 70, 96, 40, 4, '#DCEBFF') + re(22, 118, 40, 30, 3, INK) + ln('M27 126h20M27 133h28M27 140h14', '#7FE0B0', 2.4) + ci(80, 126, 5, GN) + ci(96, 126, 5, YE) + ci(112, 126, 5, RD) + re(72, 138, 46, 7, 2, BD) + re(22, 102, 96, 6, 0, GR);
    for (i = 0; i < 5; i++) t += re(29 + i * 18, 84, 10, 18, 2, '#fff') + re(29 + i * 18, 92, 10, 10, 1, '#8FC4F5') + re(31 + i * 18, 79, 6, 5, 1, GR);
    return t + fig({ x: 172, y: 184, s: .98, c: '#fff', ac: '#E6EDF9', q: 'work', hair: 'side', helm: BL, d: 1, m: 'open', a: [[-20, -68, -4, -58], [24, -76, 30, -80]], h: '' }) + g(0, 0, 1, box(194, 82, 34, 25, 3, '#fff', INK, 2.5) + pa('M206 88l12 6.500-12 6.500z', OR)) +
      fig({ x: 252, y: 184, s: .9, c: '#8FC1A9', q: 'work', hair: 'bob', helm: '#fff', d: -1, m: 'smile' }) + fig({ x: 292, y: 184, s: .9, c: '#8FC1A9', q: 'work', hair: 'short', helm: '#fff', k: S2, d: -1, m: 'smile' });
  };

  /* ga 7 · nhóm kỹ sư ở Đà Nẵng */
  ST.danang = function () {
    return room('#EEF3FC', '#D8E2F4') + win(50, 12, 220, 92, re(0, 0, 220, 120, 0, '#CFE6FB') + g(0, 0, 1.1, '' + ci(168, 20, 9, YE) + cloud(22, 20, .6) + pa('M0 46l30-14 28 12 36-18 34 16 40-14 32 14v40H0z', '#A9CBA9') + re(0, 58, 200, 24, 0, '#7FB0EC') + re(0, 54, 200, 5, 0, GR) + ln('M14 56V48q22-30 44 0 22 24 44 0 22-30 44 0 14 14 30-4', '#F2B632', 7) + pa('M172 42q4-12 16-12l8-6-1 9 5 5-10 5q-8 6-16 4z', '#F2B632') + ci(188, 34, 1.500, INK) + ln('M30 59v10M80 59v10M130 59v10M176 59v10', GR, 4))) +
      fig({ x: 92, y: 186, s: .84, c: '#E9A13B', q: 'shirt', hair: 'long', d: 1, m: 'big', a: [[-21, -68, -10, -56], [21, -68, 10, -58]], h: re(-13, -68, 26, 17, 2, BD) + re(-10, -65, 20, 11, 1, PALE) }) +
      fig({ x: 228, y: 186, s: .84, c: '#5FAF7E', q: 'shirt', hair: 'curly', d: -1, k: S2, m: 'smile', a: [[-21, -68, -8, -60], [20, -70, 24, -52]] }) + fig({ x: 272, y: 186, s: .84, c: '#8A74C9', q: 'shirt', hair: 'bob', gl: 1, d: -1, m: 'smile' }) +
      fig({ x: 160, y: 188, s: .94, c: '#2B3A6B', q: 'suit', tie: BM, hair: 'side', d: 0, m: 'big', a: [[-28, -72, -34, -56], [28, -72, 36, -62]] }) +
      fig({ x: 46, y: 186, s: .84, c: '#6E9BE0', q: 'shirt', hair: 'short', d: 1, m: 'smile' });
  };

  /* ga 8 · năm mốc trên kế hoạch 5 năm */
  ST.nammoc = function () {
    var t = room('#E9F0FC') + re(12, 14, 236, 122, 5, '#fff') + '<rect x="12" y="14" width="236" height="122" rx="5" fill="none" stroke="' + LINE + '" stroke-width="2.500"/>', i, X = [36, 81, 126, 171, 216];
    for (i = 0; i < 5; i++) t += (i ? ln('M' + (13.500 + i * 45) + ' 22v106', '#E3EAF7', 2) : '') + tt(X[i], 31, 10, 'Năm ' + [1, 2, 3, 4, 10][i], GR);
    t += re(20, 80, 160, 5, 2.500, BM) + ln('M186 82.500h50', BM, 4).replace('fill', 'stroke-dasharray="3 8" fill');
    X.forEach(function (x, i) { t += ci(x, 82.500, 6, '#fff') + ci(x, 82.500, 4, [OR, GN, RD, PU, BL][i]); });
    [[17, '7'], [38, '12']].forEach(function (c) { t += box(c[0], 46, 18, 22, 3, '#fff', LINE, 1.500) + re(c[0], 46, 18, 7, 3, RD) + tt(c[0] + 9, 64.500, 10, c[1], INK); });
    t += pic('yen', 67, 94, .44) + re(110.500, 48, 31, 21, 3, '#CDEBDD') + ci(118, 56, 3.500, '#7BB79A') + pa('M112 65q0-6 6-6t6 6z', '#7BB79A') + ln('M128 54h9M128 59h9M128 64h6', '#4E9C78', 1.800);
    t += g(171, 118, 1, pa('M-14-8q0-15 14-15t14 15z', YE) + re(-17, -10, 34, 5, 2, '#D99A0B')) + pic('house', 201, 42, .48);
    return t + fig({ x: 280, y: 182, s: 1.1, c: '#5C7FC9', q: 'shirt', hair: 'bob', d: -1, m: 'flat', a: [[-22, -72, -8, -98], [21, -68, 4, -64]], h: '' }) ;
  };

  /* ga 10 · ở nhà với con hay về nước vẫn là người của phòng thiết kế */
  ST.giunguoi = function () {
    return room('#EAF1FC') + box(12, 16, 78, 58, 3, '#fff', LINE) + g(18, 22, 1, pa('M2 26h62l-9 14H12z', BL) + re(18, 14, 26, 12, 1, BM) + re(26, 4, 9, 11, 1, RD) + ln('M0 46h64', LINE, 2) + ci(33, 33, 2, '#fff') + ci(44, 33, 2, '#fff') + ci(22, 33, 2, '#fff')) +
      re(104, 12, 180, 90, 5, INK) + cut(109, 17, 83, 80, re(0, 0, 83, 80, 0, '#FBE9DC') + re(8, 8, 22, 18, 2, '#fff') + ci(19, 17, 5, '#F7B7A6') + fig({ x: 44, y: 128, s: .94, c: '#5FAF9A', q: 'tee', hair: 'long', half: 1, m: 'big', d: -1, a: [[-24, -66, -4, -58], [24, -68, 6, -54]], h: '<ellipse cx="2" cy="-63" rx="17" ry="9" fill="#FFE9A8"/>' + ci(-13, -69, 7.500, S1) + pa('M-20-71q1-7 8-6 6 0 6 6-6-3-14 0z', '#3A3444') + ln('M-16-68q1 1 2 0M-11-68q1 1 2 0', INK, 1.100) })) +
      cut(196, 17, 83, 80, re(0, 0, 83, 80, 0, '#D5EEFA') + re(0, 56, 83, 24, 0, '#A8D5A2') + ln('M68 62q2-26-4-40', '#8A5A2B', 4) + ln('M64 22q-12-6-20 4M64 22q-6-12-16-10M64 22q8-12 18-6M64 22q12 0 16 10', GN, 4.500) + fig({ x: 34, y: 126, s: .92, c: OR, q: 'shirt', hair: 'curly', k: S3, half: 1, m: 'big', d: 1, a: [[-20, -66, -8, -52], [26, -78, 28, -98]] })) +
      fig({ x: 74, y: 212, s: 1.06, c: '#6F8BC2', q: 'work', hair: 'short', half: 1, d: 1, m: 'big', gl: 1, a: [[-20, -66, -10, -54], [28, -84, 33, -106]] }) + fig({ x: 292, y: 212, s: 1.06, c: '#6F8BC2', q: 'work', hair: 'bun', half: 1, d: -1, m: 'smile', a: [[-28, -84, -32, -106], [20, -66, 10, -54]] }) +
      re(20, 154, 292, 7, 3, WD) + re(26, 161, 280, 29, 0, WE) + g(168, 118, .56, P.gear) + re(132, 149, 30, 5, 1, '#fff') + re(212, 149, 30, 5, 1, BM);
  };

  /* ga 11 · ba từ giống nhau, một câu hỏi */
  ST.batu = function () {
    function bd(x, c, w) { return re(x, 74, 34, 76, 3, c) + re(x + 5, 82, 24, 48, 2, '#fff') + w.split('').map(function (z, i) { return tt(x + 17, 97 + i * 14, 12.500, z === 'ー' ? '｜' : z, INK); }).join('') + ci(x + 17, 141, 4, '#fff'); }
    return room('#EAF0FA', '#C9D5EC') + ln('M0 24h320', '#DCE5F5', 3) + bub(66, 12, 44, 36, 76) + tt(88, 38, 24, '？', OR) +
      fig({ x: 48, y: 206, s: 1.14, c: '#7D93BF', q: 'work', k: S4, hair: 'side', hc: '#1E1C26', half: 1, d: 1, m: 'open', a: [[-20, -66, -8, -52], [28, -78, 42, -76]] }) +
      fig({ x: 272, y: 206, s: 1.14, c: '#7D93BF', q: 'work', hair: 'short', hc: '#6B7080', half: 1, d: -1, m: 'smile', gl: 1, a: [[-24, -76, -10, -92], [20, -66, 6, -52]] }) +
      bd(112, '#8FB4F0', '一覧表') + bd(150, '#F3B071', '台帳') + bd(188, '#8FCFAB', 'リスト') +
      re(10, 150, 300, 8, 3, WD) + re(18, 158, 284, 32, 0, WE);
  };

  /* ga 13 · nói còn ít, sản phẩm nói thay */
  ST.sanpham = function () {
    return room('#EEF3FB') + win(232, 18, 66, 50, re(0, 0, 66, 50, 0, '#CFE6FB') + pa('M0 40l20-14 16 10 30-18v34H0z', '#9BD3AE')) + plant(20, 158, 1) +
      fig({ x: 78, y: 208, s: 1.16, c: '#3D7A74', q: 'shirt', k: S1, hair: 'short', half: 1, d: 1, m: 'smile', a: [[-22, -66, -8, -52], [30, -72, 46, -66]] }) +
      fig({ x: 264, y: 208, s: 1.16, c: '#4A5275', q: 'suit', tie: GN, hair: 'side', hc: '#5E6272', half: 1, d: -1, m: 'big', a: [[-26, -74, -16, -94], [22, -66, 6, -52]] }) +
      re(130, 74, 90, 64, 5, INK) + re(135, 79, 80, 54, 2, '#fff') + re(135, 79, 80, 10, 2, BM) + ci(140, 84, 1.800, '#fff') + ci(146, 84, 1.800, YE) + re(140, 94, 34, 22, 2, '#BFE0FF') + pa('M140 116l12-12 8 7 6-5 8 10z', GN) + ln('M180 97h29M180 104h22M180 111h26', LINE, 3) + re(140, 121, 20, 7, 3, OR) + re(164, 121, 20, 7, 3, PALE) + re(188, 121, 20, 7, 3, PALE) + pa('M122 146l8-8h90l8 8z', GR) +
      ln('M126 66l-6-9M175 64V52M224 66l6-9', YE, 4) +
      re(36, 146, 262, 8, 3, WD) + re(44, 154, 246, 36, 0, WE);
  };

  /* ga 16 · ba nơi sống, một chuyên môn */
  ST.banuoc = function () {
    function pn(x, bg, gd, t) { return cut(x, 0, 104, 122, re(0, 0, 104, 122, 0, bg) + re(0, 96, 104, 26, 0, gd) + t); }
    return re(0, 0, 320, 190, 0, '#F6F1E6') +
      pn(0, '#FBEBD2', '#E3C894', ci(82, 24, 10, '#F9C35B') + re(8, 58, 26, 40, 1, '#E8D0A6') + re(38, 44, 22, 54, 1, '#DDBF8E') + re(14, 66, 6, 8, 0, '#A98552') + re(24, 66, 6, 8, 0, '#A98552') + re(44, 54, 6, 8, 0, '#A98552') + re(44, 70, 6, 8, 0, '#A98552') + pa('M0 122l40-26h26l38 26z', '#8E97AE') + ln('M52 100v5M52 110v7', '#fff', 2.600) + '<circle cx="84" cy="92" r="13" fill="#B9C0D0"/><circle cx="84" cy="92" r="8" fill="#5E6680"/>') +
      pn(108, '#DDF0EE', '#A9CFA0', pa('M0 96l26-30 24 18 26-34 40 46z', '#9CC7B4') + re(12, 58, 40, 42, 1, '#fff') + pa('M8 60l24-18 24 18z', RD) + re(20, 68, 9, 10, 1, '#8FB4F0') + re(36, 68, 9, 10, 1, '#8FB4F0') + re(27, 84, 11, 16, 1, WE) + re(62, 30, 30, 70, 1, '#F1E4CF') + [0, 1, 2, 3].map(function (i) { return re(67, 37 + i * 15, 8, 8, 1, '#8FB4F0') + re(80, 37 + i * 15, 8, 8, 1, '#8FB4F0'); }).join('')) +
      pn(216, '#DCE9FC', '#9DB2D8', pa('M0 96l52-54 56 54z', '#B9CCEA') + pa('M52 42l14 15-8-2-6 5-6-5-8 2z', '#fff') + re(30, 30, 46, 62, 1, '#F6F9FF') + ln('M30 30h46v62H30zM30 50.500h46M30 71h46', BD, 3) + ln('M31 50L53 31 75 50M31 70L53 51 75 70M31 91L53 72 75 91', OR, 2.600) + re(26, 92, 54, 4, 1, GR) + re(32, 96, 8, 6, 1, INK) + re(49, 96, 8, 6, 1, INK) + re(66, 96, 8, 6, 1, INK) + ln('M12 110l6-5 6 7 7-8 6 7 7-8 7 8 7-8 7 8 7-7 7 6 8-6', RD, 2)) +
      re(104, 0, 4, 122, 0, '#F6F1E6') + re(212, 0, 4, 122, 0, '#F6F1E6') +
      '<path d="M22 172H300" stroke="' + OR + '" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>' + ln('M292 164l10 8-10 8', OR, 3.500) + ci(52, 172, 6, OR) + ci(268, 172, 6, OR) +
      fig({ x: 160, y: 188, s: 1.06, c: '#3F68C8', q: 'work', k: S2, hair: 'short', hc: '#2B211E', beard: 1, helm: '#fff', d: 1, m: 'smile', l: ['M-5-50L-12-28-17-7', 'M5-50L12-28 14-6'], a: [[-23, -68, -24, -46], [24, -70, 10, -58]], h: '<g transform="rotate(-20 6 -62)">' + re(-14, -68, 42, 11, 5, '#fff') + '<rect x="-14" y="-68" width="42" height="11" rx="5" fill="none" stroke="' + BM + '" stroke-width="1.800"/></g>', under: re(-40, -34, 22, 28, 3, '#8A5A2B') + ln('M-34-34v-8h10v8', '#5E3B18', 2.600) + ci(-35, -4, 3, INK) + ci(-23, -4, 3, INK) });
  };

  /* ga 16 · đường sang Nhật tạm đóng, vẫn làm với máy và vẫn học */
  ST.trongluccho = function () {
    return re(0, 0, 320, 190, 0, '#33416F') + re(0, 156, 320, 34, 0, '#27335C') +
      win(18, 18, 108, 66, re(0, 0, 108, 66, 0, '#1D2749') + ci(18, 14, 1.200, '#fff') + ci(48, 10, 1.200, '#fff') + ci(92, 18, 1.200, '#fff') + ci(70, 26, 1.200, '#fff') + re(0, 50, 108, 16, 0, '#3D4F8A') + g(30, 6, .72, P.plane) + re(6, 48, 96, 6, 2, '#fff') + ln('M12 51h8M28 51h8M44 51h8M60 51h8M76 51h8M92 51h4', RD, 6) + re(14, 54, 4, 12, 0, '#fff') + re(90, 54, 4, 12, 0, '#fff')) +
      pa('M196 26h26l34 122H138z', 'rgba(255,224,138,.17)') + ln('M209 0v14', LINE, 2.500) + pa('M194 28q2-15 15-15t15 15z', YE) +
      re(252, 66, 60, 92, 4, BM) + re(259, 74, 32, 34, 3, '#BFD1F2') + pa('M269 74h12v11l-6 7-6-7z', GR) + re(264, 100, 22, 5, 1, GR) + re(295, 74, 12, 15, 2, INK) + ln('M298 79h6M298 84h4', '#7FE0B0', 1.800) + ci(301, 97, 2.500, GN) + ci(301, 105, 2.500, YE) +
      fig({ x: 186, y: 208, s: 1.16, c: '#7D93BF', q: 'work', k: S3, hair: 'short', half: 1, d: 1, m: 'smile', a: [[-24, -68, -14, -54], [27, -68, 24, -78]], over: re(15, -96, 15, 25, 3, INK) + re(17, -93, 11, 18, 1, '#fff') + tt(22.500, -80, 9, 'あ', PU) }) +
      re(96, 146, 210, 8, 3, WD) + re(104, 154, 194, 36, 0, WE) + g(146, 146, 1, pa('M-30 0l5-9h22l3 9zM30 0l-5-9H3L0 0z', '#fff') + ln('M-22-6h15M-24-3h17M8-6h15M8-3h17', LINE, 1.500)) + g(112, 120, .4, P.gear);
  };

  /* ga 18 · hai kế hoạch đều đổi */
  ST.haire = function () {
    function re2(c) { return '<path d="M10 24h132" stroke="#A9B4CC" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><path d="M10 24h44q14 0 18 12t18 12h34" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' + ln('M116 40l10 8-10 8', c, 5) + ci(10, 24, 5, c); }
    return cut(0, 0, 158, 190, re(0, 0, 158, 190, 0, '#E4EFFC') + re(0, 152, 158, 38, 0, '#D9C29A') + re2(BL) + g(76, 58, 1, ln('M4 98V20h68v78M4 46h68M4 72h68M38 20v78', LINE, 4) + ln('M4 46l34-26M38 72l34-26', LINE, 2.500)) + fig({ x: 48, y: 184, s: .98, c: '#F3F6FC', ac: '#DDE6F6', q: 'vest', k: S3, hair: 'short', helm: '#fff', beard: 1, d: 1, m: 'smile', a: [[-22, -68, -12, -56], [22, -68, 17, -56]], h: re(-13, -80, 31, 26, 2, '#fff') + tt(2.500, -66, 11, '日報', BD) + ln('M-7-60h19', LINE, 2) })) +
      cut(162, 0, 158, 190, re(0, 0, 158, 190, 0, '#F2EDFA') + re(0, 152, 158, 38, 0, '#D8CDEB') + re2(PU) + box(82, 62, 62, 50, 3, '#fff', '#C4B4E4') + tt(113, 77, 10, '防災計画', '#5A3D9A') + pa('M94 104V94l9-8 9 8v10z', RD) + ln('M120 88q5-4 10 0t8 0M120 96q5-4 10 0t8 0M120 104q5-4 10 0t8 0', BM, 2.200) + fig({ x: 48, y: 206, s: 1.04, c: '#5A5F86', q: 'suit', tie: PU, hair: 'side', half: 1, d: 1, m: 'smile', a: [[-21, -66, -6, -52], [28, -78, 37, -90]] }) + re(8, 154, 142, 7, 3, WD) + re(14, 161, 130, 30, 0, WE) + g(112, 154, .9, pa('M-14-6q0-15 14-15t14 15z', YE) + re(-17, -8, 34, 5, 2, '#D99A0B')) + re(26, 149, 30, 5, 1, '#fff')) +
      re(158, 0, 4, 190, 0, '#fff');
  };

  /* ga 19 · nói thẳng kế hoạch của mình với cấp trên */
  ST.noithang = function () {
    return room('#EEF3FB') + win(206, 16, 96, 62, re(0, 0, 96, 62, 0, '#CFE6FB') + g(30, 0, .98, P.crane) + pa('M0 50l22-14 10 8v20H0z', '#A9CBA9')) +
      bub(66, 10, 116, 48, 82) + ln('M80 44h88', PALE, 5) + [0, 1, 2, 3, 4].map(function (i) { return ci(82 + i * 20, 44, 5, i < 4 ? BM : OR); }).join('') + ln('M162 40V20', INK, 2.400) + pa('M162 19h14l-4 5 4 5h-14z', OR) + tt(110, 32, 12, '5 năm', BD) +
      fig({ x: 74, y: 208, s: 1.16, c: '#6F8BC2', q: 'work', k: S1, hair: 'short', half: 1, d: 1, m: 'big', a: [[-22, -66, -8, -52], [28, -72, 36, -60]] }) +
      fig({ x: 236, y: 208, s: 1.16, c: '#6F8BC2', q: 'work', hair: 'short', hc: '#8C90A0', gl: 1, half: 1, d: -1, m: 'smile', a: [[-22, -66, -10, -52], [22, -66, 6, -52]] }) +
      re(26, 146, 264, 8, 3, WD) + re(34, 154, 248, 36, 0, WE) + g(132, 146, 1, re(-7, -12, 14, 12, 2, OR) + '<path d="M7-9q6 0 6 3t-6 3" fill="none" stroke="' + OR + '" stroke-width="2.400"/>' + ln('M-3-16q-2-3 0-6M3-16q-2-3 0-6', LINE, 1.800)) + g(188, 146, 1, re(-7, -12, 14, 12, 2, GN) + '<path d="M-7-9q-6 0-6 3t6 3" fill="none" stroke="' + GN + '" stroke-width="2.400"/>') + pa('M146 145l6-9h26l-4 9z', '#fff');
  };

  /* ga 9 · phòng phỏng vấn, hai người ngồi đối diện, thấy rõ mặt cả hai: ứng viên bên trái, người phỏng vấn bên phải. 2 = hiểu rõ, 1 = đang nghe, muốn hỏi thêm, 0 = lo */
  function hoi(v) {
    var e = v === 2 ? bub(262, 26, 46, 38, 270) + g(285, 46, .95, ci(0, -3, 10, YE) + re(-4.500, 7, 9, 6, 2, GR) + ln('M-16-3h-3M16-3h3M0-19v-1', OR, 2.400)) : v === 1 ? bub(262, 26, 46, 38, 270) + tt(285, 54, 25, '?', BM) : bub(260, 28, 50, 34, 270) + [0, 1, 2].map(function (i) { return ci(273 + i * 12, 45, 3.600, '#8C96B8'); }).join('');
    return room('#EEF3FB', '#D3DDF0') + win(112, 30, 84, 58, re(0, 0, 84, 58, 0, '#CFE6FB') + re(6, 20, 16, 38, 1, '#A8BEE6') + re(25, 30, 14, 28, 1, '#C0D0EE') + re(62, 16, 16, 42, 1, '#A8BEE6') + pa('M42 58V40h18v18z', '#fff') + pa('M38 41l13-10 13 10z', '#3D7A74') + pa('M45 31l6-8 6 8z', '#3D7A74') + re(48, 30, 6, 4, 0, '#fff')) + plant(24, 150, .85) +
      fig({ x: 80, y: 222, s: 1.3, c: '#2B3A6B', q: 'suit', hair: 'short', half: 1, d: 1, m: v === 2 ? 'big' : v === 1 ? 'smile' : 'flat', a: [[-21, -66, -8, -56], [22, -68, 14, -56]] }) +
      fig({ x: 232, y: 222, s: 1.3, c: '#59627F', q: 'suit', tie: BM, hair: 'side', hc: '#8C90A0', gl: 1, half: 1, d: -1, m: v === 2 ? 'big' : v === 1 ? 'smile' : 'flat', a: v === 1 ? [[-22, -66, -10, -55], [25, -76, 11, -97]] : [[-22, -66, -10, -55], [22, -66, 8, -55]] }) + e +
      re(30, 139, 262, 8, 3, WD) + re(38, 147, 246, 43, 0, WE) + pa('M190 138l6-8h26l-4 8z', '#fff') + ln('M198 134h17', LINE, 1.600) + re(140, 127, 32, 12, 2, '#fff') + tt(156, 136.500, 8.500, '面接', BD);
  }
  ST.hoi0 = function () { return hoi(0); }; ST.hoi1 = function () { return hoi(1); }; ST.hoi2 = function () { return hoi(2); };

  A.STORY = ST;
  /* ảnh thẻ trên hồ sơ và thẻ ứng viên: chỉ vẽ từ vai trở lên. o như fig, thêm bg = màu nền */
  A.face = function (o) { return '<svg class="fce" viewBox="0 0 56 64" aria-hidden="true">' + re(0, 0, 56, 64, 0, o.bg || '#DCE8FB') + fig({ x: 28, y: 169, s: 1.24, c: o.c, q: o.q, hair: o.hair, hc: o.hc, k: o.k, gl: o.gl, tie: o.tie, m: 'smile', half: 1, a: [[-19, -66, -19, -40], [19, -66, 19, -40]] }) + '</svg>'; };
  A.fig = fig; /* người vẽ sẵn, kinds-ga3.js dùng lại */
  A.story = function (n, alt) { return ST[n] ? '<svg class="story" viewBox="0 0 320 190" role="img" aria-label="' + String(alt || '').replace(/"/g, '&quot;') + '">' + ST[n]() + '</svg>' : ''; };
})(window);
