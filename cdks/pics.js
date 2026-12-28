/* =========================================================
   CDKS · BỘ HÌNH (pics.js) — SVG tự vẽ, không dùng ảnh ngoài.
   PIC.tên = hình trong khung 64×64. A.pic(tên) = một hình. A.scene(nền, [[tên, x, y, cỡ]]) = ghép hình thành cảnh 320×150.
   Không vẽ người theo kiểu chỉ có nam: nhóm người là hình khối, Giám đốc trong màn phỏng vấn là nữ.
   Màu: xanh #2C5BC4 #4472D6 #D3E0F6 · đậm #18203F · xám #A9B8DA · vàng #FFC93C · cam #F07F1E · lá #1E9E5A · đỏ #C2402C · tím #7A55D3
   ========================================================= */
(function (W) {
  'use strict';
  var A = W.CDKS_ART, P = {};
  function ln(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#18203F') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function pa(d, c) { return '<path d="' + d + '" fill="' + c + '"/>'; }
  function ci(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'; }
  function re(x, y, w, h, r, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + c + '"/>'; }
  function tt(x, y, s, t, c) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-weight="700" text-anchor="middle" fill="' + (c || '#fff') + '" font-family="Noto Sans JP,Hiragino Sans,sans-serif">' + t + '</text>'; }
  A.h = { ln: ln, pa: pa, ci: ci, re: re, tt: tt };
  var paper = re(14, 7, 36, 50, 4, '#fff') + '<rect x="14" y="7" width="36" height="50" rx="4" fill="none" stroke="#A9B8DA" stroke-width="2"/>';

  /* kinh nghiệm */
  P.cap = pa('M32 14L60 26 32 38 4 26z', '#2C5BC4') + pa('M16 32v12q16 10 32 0V32l-16 7z', '#4472D6') + ln('M54 29v15', '#D99A0B') + ci(54, 47, 3.5, '#FFC93C');
  P.laptop = re(12, 14, 40, 28, 4, '#18203F') + re(16, 18, 32, 20, 2, '#D3E0F6') + ln('M21 25h12M21 31h18', '#2C5BC4') + pa('M6 44h52l-4 7H10z', '#A9B8DA');
  P.blueprint = re(8, 12, 48, 40, 4, '#2C5BC4') + '<path d="M14 18h36v28H14z" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>' + '<circle cx="26" cy="32" r="8" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="26" cy="32" r="2.5" fill="#FFC93C"/>' + ln('M38 24h8M38 32h8M38 40h5', '#fff', 2.4);
  P.team = ci(14, 26, 7, '#FFC93C') + pa('M2 52q0-17 12-17t12 17z', '#FFC93C') + ci(50, 26, 7, '#7A55D3') + pa('M38 52q0-17 12-17t12 17z', '#7A55D3') + ci(32, 21, 9, '#2C5BC4') + pa('M16 56q0-22 16-22t16 22z', '#2C5BC4') + ln('M27 45l4 4 7-8', '#fff', 3);

  /* ngành */
  P.crane = re(12, 14, 6, 42, 1, '#D99A0B') + pa('M6 14h52v5H6z', '#FFC93C') + ln('M15 14l6-8 26 8', '#D99A0B', 2) + ln('M46 19v13', '#18203F', 2) + re(39, 32, 14, 9, 1, '#C2402C') + re(28, 44, 30, 12, 1, '#A9B8DA') + ln('M36 44v12M44 44v12M52 44v12', '#fff', 1.6) + re(6, 55, 54, 3, 1, '#4A5275');
  P.bridge = pa('M2 38h60v6H2z', '#4A5275') + re(16, 12, 5, 42, 1, '#2C5BC4') + re(43, 12, 5, 42, 1, '#2C5BC4') + ln('M2 36L18 14 32 34 46 14 62 36', '#4472D6', 2.6) + ln('M10 26v12M26 26v12M38 26v12M54 26v12', '#A9B8DA', 2) + pa('M0 54q8-5 16 0t16 0 16 0 16 0v6H0z', '#9CC4F2');
  P.gear = pa('M28 6h8l2 7 6 3 7-4 5 6-4 6 2 6 6 3v7l-7 2-2 6 3 7-6 5-6-4-6 2-3 6h-7l-2-7-6-2-7 3-5-6 4-6-2-6-6-3v-7l7-2 2-6-3-7 6-5 6 4 5-2z', '#4472D6') + ci(32, 35, 11, '#fff') + ci(32, 35, 5, '#FFC93C');
  P.chip = re(16, 16, 32, 32, 4, '#1E9E5A') + re(23, 23, 18, 18, 2, '#18203F') + ln('M22 16V8M32 16V8M42 16V8M22 56v-8M32 56v-8M42 56v-8M16 22H8M16 32H8M16 42H8M56 22h-8M56 32h-8M56 42h-8', '#D99A0B', 3) + tt(32, 36, 10, 'IC', '#7FE0B0');
  P.aircon = re(6, 12, 52, 20, 5, '#fff') + '<rect x="6" y="12" width="52" height="20" rx="5" fill="none" stroke="#A9B8DA" stroke-width="2"/>' + re(12, 25, 40, 3, 1, '#A9B8DA') + ci(50, 18, 2, '#1E9E5A') + ln('M18 38q-4 6 0 11M32 38q-4 8 0 16M46 38q-4 6 0 11', '#4472D6', 3.4);
  P.water = pa('M26 6q18 22 18 33a18 18 0 01-36 0Q8 28 26 6z', '#4472D6') + ln('M18 38a9 9 0 008 9', '#fff', 3) + pa('M38 54q2-22 22-24 1 22-22 24z', '#1E9E5A') + ln('M40 52l12-14', '#fff', 2);
  P.flask = pa('M25 8h14v14l15 28q2 7-5 7H15q-7 0-5-7l15-28z', '#D3E0F6') + pa('M18 38h28l8 13q1 6-5 6H15q-6 0-5-6z', '#7A55D3') + re(22, 6, 20, 5, 2, '#4A5275') + ci(27, 47, 3, '#fff') + ci(37, 43, 2, '#fff') + ci(36, 51, 2, '#fff');
  P.code = re(6, 10, 52, 44, 5, '#18203F') + pa('M6 15a5 5 0 015-5h42a5 5 0 015 5v4H6z', '#4472D6') + ci(12, 14.5, 1.8, '#fff') + ci(18, 14.5, 1.8, '#FFC93C') + ln('M22 28l-8 8 8 8M42 28l8 8-8 8', '#7FE0B0') + ln('M35 26l-6 20', '#FFC93C');

  /* lý do, tiền, đi lại */
  P.robot = re(8, 50, 30, 7, 2, '#4A5275') + re(16, 42, 14, 9, 2, '#18203F') + ln('M23 42L14 24 38 12', '#F07F1E', 8) + ci(14, 24, 6, '#18203F') + ci(38, 12, 5, '#18203F') + ln('M38 14l8 12', '#F07F1E', 6) + ln('M46 26l-6 8M46 26l8 6', '#4A5275', 3.4) + re(42, 42, 14, 14, 2, '#4472D6');
  P.coins = pa('M6 40v10q12 8 24 0V40z', '#D99A0B') + '<ellipse cx="18" cy="40" rx="12" ry="5" fill="#FFC93C"/>' + pa('M30 26v24q13 8 27 0V26z', '#D99A0B') + ln('M30 34q13 7 27 0M30 42q13 7 27 0', '#FFC93C', 2.4) + '<ellipse cx="43.500" cy="26" rx="13.5" ry="6" fill="#FFC93C"/>' + tt(43.5, 30, 11, '¥', '#7A5200');
  P.yen = ci(32, 32, 25, '#FFC93C') + '<circle cx="32" cy="32" r="20" fill="none" stroke="#D99A0B" stroke-width="2.4"/>' + ln('M23 19l9 13 9-13M32 32v15M24 34h16M24 40h16', '#7A5200', 3.6);
  P.house = pa('M46 13h6v12h-6z', '#A5683A') + pa('M12 30L32 13l20 17v23q0 3-3 3H15q-3 0-3-3z', '#FFF1CF') + ln('M6 32L32 10l26 22', '#2C5BC4', 6) + pa('M27 56V43q0-5 5-5t5 5v13z', '#F07F1E') + ci(34.500, 48, 1.300, '#fff') + re(17, 37, 7, 8, 1.500, '#79AEE6') + re(40, 37, 7, 8, 1.500, '#79AEE6') + ln('M20.500 37v8M43.500 37v8', '#fff', 1.400) + ci(9, 52, 6, '#1E9E5A') + ci(56, 53, 5, '#1E9E5A') + re(3, 56, 58, 3, 1.500, '#A9B8DA');
  /* cửa mở, trước khi ra khỏi nhà */
  P.door = re(12, 6, 32, 50, 3, '#2C5BC4') + re(16, 10, 24, 46, 1, '#FFE9A8') + pa('M16 10l17 6v44L16 56z', '#F07F1E') + pa('M20 18l9 3v12l-9-2z', '#FFB26B') + ci(29, 40, 2, '#fff') + re(6, 56, 44, 3, 1.500, '#A9B8DA') + '<circle cx="51" cy="25" r="5" fill="none" stroke="#D99A0B" stroke-width="3.400"/>' + ln('M51 30v14M51 38h4M51 43h5', '#D99A0B', 3.200);
  P.plane = pa('M6 36l8-3 9 5 14-6L20 12l6-2 25 16 7-3q5 0 4 4-1 3-6 5L24 47q-3 1-6-2z', '#4472D6') + ln('M8 56h48', '#A9B8DA') + pa('M30 38l6 14-5 1-9-12z', '#2149A6');
  /* gia đình: hai người lớn và một em nhỏ */
  P.family = ci(19, 18, 8, '#2C5BC4') + pa('M5 54V40q0-12 14-12t14 12v14z', '#2C5BC4') + ci(46, 20, 7.500, '#F07F1E') + pa('M33 54V41q0-11 13-11t13 11v13z', '#F07F1E') + ci(32, 35, 7, '#fff') + pa('M20 58v-5q0-11 12-11t12 11v5z', '#fff') + ci(32, 35, 5.500, '#FFC93C') + pa('M22 58v-4q0-9.500 10-9.500T42 54v4z', '#FFC93C');
  P.tea = pa('M12 26h32v16q0 12-12 12h-8q-12 0-12-12z', '#1E9E5A') + '<path d="M44 30h5q6 0 6 6t-6 6h-6" fill="none" stroke="#1E9E5A" stroke-width="4"/>' + pa('M12 26h32v5H12z', '#7FE0B0') + ln('M22 20q-3-4 0-7t0-7M34 20q-3-4 0-7t0-7', '#A9B8DA', 3) + re(8, 55, 40, 3.500, 1.700, '#A9B8DA');
  P.thumb = re(6, 28, 12, 28, 3, '#2C5BC4') + pa('M21 30l10-20q7 0 7 7l-1 9h14q6 0 5 6l-4 18q-1 5-6 5H28q-4 0-7-3z', '#FFC93C') + ln('M43 35h12M42 43h11M41 51h9', '#D99A0B', 2);
  P.smile = ci(32, 32, 25, '#FFC93C') + ci(23, 28, 3.400, '#7A5200') + ci(41, 28, 3.400, '#7A5200') + ln('M20 38q12 12 24 0', '#7A5200', 3.600);
  P.worry = ci(31, 34, 24, '#FFC93C') + ci(23, 33, 3.200, '#7A5200') + ci(39, 33, 3.200, '#7A5200') + ln('M17 26l8-3M45 26l-8-3', '#7A5200', 2.800) + ln('M22 47q9-7 18 0', '#7A5200', 3.400) + pa('M54 8q7 9 7 13a7 7 0 01-14 0q0-4 7-13z', '#4472D6');
  P.listen = '<path d="M10 38V32a22 22 0 0144 0v6" fill="none" stroke="#18203F" stroke-width="5"/>' + re(5, 33, 13, 20, 5, '#2C5BC4') + re(46, 33, 13, 20, 5, '#2C5BC4') + ln('M52 53q-2 6-12 6', '#18203F', 3) + ci(38, 59, 3.500, '#F07F1E');
  P.clock = ci(32, 32, 26, '#2C5BC4') + ci(32, 32, 20, '#fff') + ln('M32 19v13l9 6', '#18203F', 4) + ci(32, 32, 2.600, '#F07F1E');
  P.swap = ln('M10 24h36l-9-9', '#2C5BC4', 6) + ln('M54 42H18l9 9', '#F07F1E', 6);
  P.ring = '<circle cx="32" cy="41" r="16" fill="none" stroke="#D99A0B" stroke-width="6"/><circle cx="32" cy="41" r="16" fill="none" stroke="#FFC93C" stroke-width="3"/>' + pa('M22 6h20l7 9-17 15L15 15z', '#79AEE6') + pa('M22 6h20l-10 24z', '#BFE0FF') + ln('M15 15h34', '#4472D6', 1.6);
  P.pen = pa('M12 52l4-15L43 10l11 11-27 27z', '#FFC93C') + pa('M12 52l4-15 11 11z', '#fff') + pa('M12 52l2-7 5 5z', '#18203F') + pa('M38 15l5-5 11 11-5 5z', '#E0567C');

  /* giấy tờ, công ty */
  P.doc = paper + ln('M21 18h22M21 26h22M21 34h14', '#A9B8DA', 3);
  P.docok = P.doc + ci(44, 46, 12, '#1E9E5A') + ln('M38 46l4.500 5 8-9', '#fff', 3.6);
  P.docpen = P.doc + pa('M34 54l3-9 16-16 7 7-16 16z', '#FFC93C') + pa('M34 54l3-9 7 7z', '#fff') + pa('M34 54l1.500-4 3 3z', '#18203F');
  P.plan = paper + ln('M20 46l8-9 7 4 10-15', '#2C5BC4', 3.4) + ci(20, 46, 3, '#FFC93C') + ci(28, 37, 3, '#FFC93C') + ci(35, 41, 3, '#FFC93C') + ln('M45 26V14', '#C2402C', 2.4) + pa('M45 14l-9 3 9 4z', '#C2402C') + ln('M20 16h10', '#A9B8DA');
  P.office = re(10, 10, 26, 47, 2, '#2C5BC4') + re(36, 26, 20, 31, 2, '#4472D6') + [0, 1, 2, 3].map(function (i) { return re(15, 16 + i * 9, 6, 5, 1, '#FFE08A') + re(25, 16 + i * 9, 6, 5, 1, i === 1 ? '#fff' : '#FFE08A'); }).join('') + re(41, 32, 4, 5, 1, '#fff') + re(48, 32, 4, 5, 1, '#fff') + re(41, 41, 4, 5, 1, '#fff') + re(48, 41, 4, 5, 1, '#fff');
  P.factory = pa('M6 56V30l14-9v9l14-9v9l14-9v35z', '#4472D6') + re(48, 10, 9, 46, 1, '#2149A6') + ci(54, 7, 4, '#D3E0F6') + ci(60, 4, 3, '#D3E0F6') + re(12, 38, 7, 7, 1, '#FFE08A') + re(25, 38, 7, 7, 1, '#FFE08A') + re(37, 38, 7, 7, 1, '#FFE08A') + re(4, 54, 56, 4, 1, '#4A5275');
  P.rural = pa('M0 46Q14 22 28 40 42 16 64 42v16H0z', '#9BD3AE') + pa('M24 40l12-9 12 9z', '#C2402C') + re(27, 40, 18, 15, 1, '#fff') + re(33, 45, 6, 10, 1, '#4472D6') + ln('M10 58V48', '#8A5A2B') + ci(10, 43, 7, '#1E9E5A') + ci(53, 11, 6, '#FFC93C');
  P.calendar = re(8, 12, 48, 44, 5, '#fff') + '<rect x="8" y="12" width="48" height="44" rx="5" fill="none" stroke="#A9B8DA" stroke-width="2"/>' + pa('M8 17a5 5 0 015-5h38a5 5 0 015 5v8H8z', '#C2402C') + ln('M20 8v8M44 8v8', '#18203F') + [0, 1, 2].map(function (i) { return re(15 + i * 13, 31, 8, 7, 1, '#D3E0F6') + re(15 + i * 13, 42, 8, 7, 1, i === 2 ? '#FFC93C' : '#D3E0F6'); }).join('');
  P.wallet = re(6, 18, 50, 36, 6, '#8A5A2B') + pa('M10 18l32-9q4-1 5 3l1 6z', '#1E9E5A') + re(38, 29, 20, 14, 4, '#B57D05') + ci(46, 36, 3, '#FFE08A');
  P.phone = re(17, 5, 30, 54, 6, '#18203F') + re(20, 11, 24, 39, 1, '#D3E0F6') + ci(32, 54.500, 2, '#fff') + ci(32, 30, 10, '#1E9E5A') + pa('M27 25q3-2 4 2l-1 2q1 3 4 4l2-1q4 1 2 4-3 3-8-2t-3-9z', '#fff');

  /* kỹ năng, xử lý */
  P.bulb = pa('M32 6q18 0 18 18 0 9-8 16v6H22v-6q-8-7-8-16Q14 6 32 6z', '#FFC93C') + re(23, 46, 18, 5, 2, '#4A5275') + re(26, 52, 12, 5, 2, '#4A5275') + ln('M26 27l6 5 6-5M32 32v13', '#B57D05', 2.6);
  P.link = '<g transform="rotate(-35 32 32)"><rect x="4" y="22" width="32" height="20" rx="10" fill="none" stroke="#2C5BC4" stroke-width="7"/><rect x="28" y="22" width="32" height="20" rx="10" fill="none" stroke="#F07F1E" stroke-width="7"/><path d="M28 32a10 10 0 018-9.800" fill="none" stroke="#2C5BC4" stroke-width="7"/></g>';
  P.scale = ln('M32 10v42M14 18h36', '#4A5275', 4) + re(20, 51, 24, 6, 2, '#4A5275') + ln('M14 18l-8 20M14 18l8 20M50 18l-8 20M50 18l8 20', '#A9B8DA', 2) + pa('M4 38h20q-1 9-10 9T4 38z', '#2C5BC4') + pa('M40 38h20q-1 9-10 9t-10-9z', '#F07F1E');
  P.stop = pa('M22 6h20l16 16v20L42 58H22L6 42V22z', '#C2402C') + re(21, 20, 8, 24, 2, '#fff') + re(35, 20, 8, 24, 2, '#fff');
  P.test = re(4, 34, 24, 22, 3, '#4472D6') + re(36, 34, 24, 22, 3, '#F07F1E') + tt(16, 51, 15, 'A') + tt(48, 51, 15, 'B') + pa('M22 6h20v10l-6 8h-8l-6-8z', '#4A5275') + ln('M26 26l-8 5M38 26l8 5', '#A9B8DA');
  P.magnify = re(6, 34, 14, 14, 2, '#4472D6') + re(23, 34, 14, 14, 2, '#C2402C') + re(40, 34, 14, 14, 2, '#4472D6') + '<circle cx="30" cy="28" r="17" fill="rgba(211,224,246,.75)" stroke="#18203F" stroke-width="4.500"/>' + ln('M42 40l13 15', '#18203F', 7) + ln('M24 21l5 6-3 5 7 5', '#C2402C', 3);
  P.jp = pa('M8 8h48q4 0 4 4v30q0 4-4 4H30L16 58V46H8q-4 0-4-4V12q0-4 4-4z', '#7A55D3') + tt(32, 37, 26, 'あ');
  P.talk = pa('M6 8h32q4 0 4 4v16q0 4-4 4H20l-9 9v-9H6q-4 0-4-4V12q0-4 4-4z', '#2C5BC4') + pa('M28 30h28q4 0 4 4v14q0 4-4 4v8l-9-8H28q-4 0-4-4V34q0-4 4-4z', '#FFC93C') + ln('M10 17h22M10 24h14', '#fff') + ln('M32 38h20M32 45h12', '#7A5200');
  P.exit = re(10, 6, 30, 52, 2, '#4A5275') + pa('M14 10h22v44L14 58z', '#D3E0F6') + ci(31, 34, 2.200, '#18203F') + ln('M42 32h17l-8-8M59 32l-8 8', '#1E9E5A', 5);
  P.nofee = P.coins + ci(17, 18, 13, '#C2402C') + ln('M11 12l12 12M23 12L11 24', '#fff', 4);
  P.chart = re(8, 40, 10, 16, 1, '#A9B8DA') + re(23, 31, 10, 25, 1, '#4472D6') + re(38, 20, 10, 36, 1, '#2C5BC4') + ln('M8 30l16-11 10 3 18-15M44 6l9 1-1 9', '#F07F1E', 4) + ln('M4 58h54', '#4A5275');
  P.cad = re(4, 10, 56, 38, 4, '#18203F') + re(8, 14, 48, 30, 2, '#D3E0F6') + pa('M22 24l10-5 10 5v11l-10 5-10-5z', '#4472D6') + pa('M22 24l10 5 10-5-10-5z', '#9DB8EE') + ln('M32 29v11', '#fff', 1.600) + re(26, 48, 12, 6, 1, '#4A5275') + re(18, 53, 28, 4, 2, '#4A5275');
  P.shield = pa('M32 5l23 8v17q0 19-23 29Q9 49 9 30V13z', '#F07F1E') + ln('M21 32l8 8 15-17', '#fff', 5.500);
  P.pulse = re(6, 10, 52, 44, 10, '#1E9E5A') + ln('M11 33h11l5-10 8 19 6-12 2 3h10', '#fff', 3.600);
  P.wrench = pa('M50 8q-12-3-17 6-3 6 0 12L9 48q-3 4 1 7t7 0l23-24q7 3 13-1 8-6 5-17l-9 9-8-2-2-8z', '#4472D6') + ci(13.500, 51, 2.500, '#fff');

  /* đồ vật trong cảnh */
  P.board = re(4, 8, 56, 38, 3, '#fff') + '<rect x="4" y="8" width="56" height="38" rx="3" fill="none" stroke="#4A5275" stroke-width="3"/>' + ['#1E9E5A', '#1E9E5A', '#D99A0B', '#C2402C'].map(function (c, i) { return ci(13, 16 + i * 7.500, 2.600, c) + (i < 2 ? ln('M20 ' + (16 + i * 7.500) + 'h30', '#4A5275', 2.600) : ln('M20 ' + (16 + i * 7.500) + 'h' + (i === 2 ? 10 : 4), '#A9B8DA', 2.600)); }).join('') + tt(41, 41, 9, '?', '#C2402C') + ln('M20 46l-6 12M44 46l6 12', '#4A5275');
  P.caliper = re(4, 20, 56, 8, 1, '#A9B8DA') + pa('M4 20h8v30l-8-8z', '#4A5275') + pa('M30 15h16v18h-8v17l-8-8z', '#2C5BC4') + ln('M50 22v3M54 22v3M58 22v3M18 22v3M22 22v3M26 22v3', '#4A5275', 1.400) + re(33, 18, 10, 6, 1, '#D8F5E4') + re(12, 34, 18, 8, 1, '#D99A0B');
  P.bento = re(5, 18, 54, 34, 6, '#18203F') + re(9, 22, 26, 26, 3, '#fff') + ci(22, 35, 4, '#C2402C') + re(38, 22, 17, 12, 2, '#F07F1E') + re(38, 36, 17, 12, 2, '#1E9E5A') + ln('M12 12h42', '#8A5A2B', 3);
  P.micro = '<path d="M34 12H20q-12 0-12 16t12 16" fill="none" stroke="#4A5275" stroke-width="7"/>' + re(30, 8, 6, 9, 1, '#A9B8DA') + re(20, 40, 14, 8, 1, '#A9B8DA') + re(34, 37, 14, 14, 2, '#2C5BC4') + re(48, 40, 12, 8, 2, '#18203F') + ln('M38 40v8M42 40v8', '#fff', 1.400) + re(29, 18, 9, 19, 1, '#D99A0B');
  P.jig = re(4, 48, 56, 9, 2, '#4A5275') + re(10, 34, 12, 14, 1, '#2C5BC4') + re(42, 34, 12, 14, 1, '#2C5BC4') + re(22, 38, 20, 10, 1, '#D99A0B') + ln('M32 36V14M24 14h16', '#18203F', 4) + ln('M16 34v-8M48 34v-8', '#A9B8DA', 5);
  P.moon = ci(32, 32, 22, '#FFE08A') + ci(41, 26, 18, '#2B3A6B');
  P.valley = pa('M2 58L26 20l12 18 8-10 16 30z', '#A9B8DA');
  P.mold = re(8, 34, 48, 20, 2, '#4A5275') + re(8, 12, 48, 14, 2, '#2C5BC4') + pa('M20 34h24l-5 8H25z', '#FFC93C') + pa('M22 26h20l-4 5H26z', '#D3E0F6') + ln('M14 26v8M50 26v8', '#A9B8DA', 3);
  P.digger = re(6, 46, 34, 10, 5, '#18203F') + pa('M10 30h22l4 14H8z', '#FFC93C') + pa('M20 16h12v14H20z', '#D3E0F6') + ln('M34 34l10-20 12 14', '#D99A0B', 6) + pa('M50 26h12l-2 13q-9 2-11-6z', '#4A5275');
  P.parking = re(8, 4, 48, 54, 3, '#D3E0F6') + ln('M8 22h48M8 40h48M32 4v54', '#4A5275', 2.600) + [[11, 11, '#C2402C'], [36, 11, '#2C5BC4'], [36, 29, '#1E9E5A'], [11, 47, '#F07F1E']].map(function (c) { return pa('M' + c[0] + ' ' + (c[1] + 7) + 'v-4l3-1 2-3h7l2 3 3 1v4z', c[2]); }).join('');
  P.pc = P.cad;

  A.PIC = P;
  A.pic = function (n, s) { return '<svg class="pic" viewBox="0 0 64 64"' + (s ? ' width="' + s + '" height="' + s + '"' : '') + ' aria-hidden="true">' + (P[n] || '') + '</svg>'; };
  var BG = {
    day: '<rect width="320" height="150" fill="#E9F0FC"/><path d="M0 118h320v32H0z" fill="#D3E0F6"/>',
    shop: '<rect width="320" height="150" fill="#EAF0FA"/><path d="M0 20h320M0 40h320" stroke="#DCE5F5" stroke-width="3"/><path d="M0 116h320v34H0z" fill="#C9D3E8"/><path d="M0 116h320" stroke="#A9B8DA" stroke-width="3"/><path d="M10 134h50M80 134h50M150 134h50M220 134h50" stroke="#FFC93C" stroke-width="4"/>',
    food: '<rect width="320" height="150" fill="#FFF6E1"/><path d="M0 112h320v38H0z" fill="#E9C98B"/>',
    dusk: '<rect width="320" height="150" fill="#FBE3D0"/><path d="M0 116h320v34H0z" fill="#C9B8C8"/><circle cx="270" cy="116" r="26" fill="#F9A35B"/><path d="M0 116h320v34H0z" fill="#B9C2DC"/>',
    night: '<rect width="320" height="150" fill="#2B3A6B"/><path d="M0 118h320v32H0z" fill="#3D4F8A"/><g fill="#fff"><circle cx="30" cy="26" r="1.600"/><circle cx="90" cy="16" r="1.600"/><circle cx="150" cy="34" r="1.600"/><circle cx="210" cy="14" r="1.600"/></g>'
  };
  A.scene = function (bg, l) { return '<svg class="scene" viewBox="0 0 320 150" aria-hidden="true">' + BG[bg] + l.map(function (x) { return '<g transform="translate(' + x[1] + ' ' + x[2] + ') scale(' + x[3] + ')">' + (P[x[0]] || '') + '</g>'; }).join('') + '</svg>'; };

  /* xưởng dập: ca = d/n/all, lô = A/B/all; bấm được vào cửa sổ và cuộn thép */
  A.press = function (ca, lo) {
    var sky = ca === 'n' ? '#2B3A6B' : ca === 'd' ? '#BFE0FF' : 'url(#dn)', col = lo === 'A' ? '#4472D6' : lo === 'B' ? '#F07F1E' : 'url(#ab)', dark = ca === 'n';
    return '<svg class="scene press" viewBox="0 0 320 168" role="img" aria-label="Xưởng dập"><defs><linearGradient id="dn"><stop offset=".5" stop-color="#BFE0FF"/><stop offset=".5" stop-color="#2B3A6B"/></linearGradient><linearGradient id="ab"><stop offset=".5" stop-color="#4472D6"/><stop offset=".5" stop-color="#F07F1E"/></linearGradient></defs>' +
      '<rect width="320" height="168" fill="' + (dark ? '#C3CCE2' : '#EAF0FA') + '"/><path d="M0 128h320v40H0z" fill="' + (dark ? '#9BA8C8' : '#C9D3E8') + '"/>' +
      '<g data-tg="ca" class="tg"><rect x="206" y="12" width="100" height="50" rx="4" fill="' + sky + '" stroke="#4A5275" stroke-width="4"/>' + (ca !== 'n' ? ci(ca === 'd' ? 256 : 230, 34, 11, '#FFC93C') : '') + (ca !== 'd' ? ci(ca === 'n' ? 256 : 282, 34, 10, '#FFE08A') + ci(ca === 'n' ? 261 : 287, 30, 8.500, '#2B3A6B') : '') + '<path d="M256 12v50" stroke="#4A5275" stroke-width="3"/></g>' +
      '<g data-tg="lo" class="tg"><circle cx="46" cy="96" r="32" fill="' + col + '"/><circle cx="46" cy="96" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="46" cy="96" r="16" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="46" cy="96" r="9" fill="#EAF0FA"/>' + (lo === 'all' ? '' : '<rect x="30" y="58" width="32" height="22" rx="5" fill="#18203F"/>' + tt(46, 74, 14, lo)) + '<path d="M24 128l22-32 22 32z" fill="none" stroke="#4A5275" stroke-width="5"/></g>' +
      '<path d="M46 64H132" stroke="' + (lo === 'B' ? '#F07F1E' : '#4472D6') + '" stroke-width="5"/>' + (lo === 'all' ? '<path d="M88 64h44" stroke="#F07F1E" stroke-width="5"/>' : '') +
      '<rect x="112" y="18" width="78" height="20" rx="4" fill="#2149A6"/><rect x="112" y="38" width="10" height="92" fill="#2149A6"/><rect x="180" y="38" width="10" height="92" fill="#2149A6"/><g class="ram"><rect x="143" y="36" width="16" height="16" fill="#A9B8DA"/><rect x="130" y="50" width="42" height="12" rx="2" fill="#4A5275"/></g><rect x="126" y="70" width="50" height="10" rx="2" fill="#4A5275"/><rect x="122" y="80" width="58" height="50" fill="#4472D6"/><circle cx="136" cy="96" r="5" fill="#1E9E5A"/><circle cx="152" cy="96" r="5" fill="#FFC93C"/>' +
      '<rect x="196" y="112" width="112" height="9" rx="4" fill="#4A5275"/><path d="M208 121v14M296 121v14" stroke="#4A5275" stroke-width="5"/>' + [208, 230, 252, 274].map(function (x, i) { var bad = i === 2 && lo !== 'A'; return '<rect x="' + x + '" y="98" width="16" height="14" rx="2" fill="' + (bad ? '#C2402C' : '#A9B8DA') + '"/>' + (bad ? ln('M' + (x + 5) + ' 99l3 5-3 3 4 4', '#fff', 1.800) : ''); }).join('') + '</svg>';
  };

  /* Giám đốc trong cuộc gọi video. mood: hi (bình thường) · smile · think */
  A.boss = function (m) {
    return '<svg class="scene" viewBox="0 0 320 190" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><rect width="320" height="190" fill="#DCE6F8"/><rect x="18" y="18" width="84" height="66" rx="3" fill="#BFE0FF" stroke="#fff" stroke-width="5"/><path d="M60 18v66M18 51h84" stroke="#fff" stroke-width="4"/><rect x="232" y="22" width="70" height="8" rx="2" fill="#8A5A2B"/><rect x="238" y="2" width="9" height="20" fill="#C2402C"/><rect x="249" y="4" width="9" height="18" fill="#2C5BC4"/><rect x="260" y="1" width="9" height="21" fill="#FFC93C"/><rect x="274" y="6" width="22" height="16" rx="2" fill="#1E9E5A"/><path d="M262 130q-14-22 2-44 14 20 2 44z" fill="#1E9E5A"/><path d="M264 132q10-20 26-22-2 20-24 24z" fill="#46B87B"/><path d="M250 128h32l-4 30h-24z" fill="#F07F1E"/>' +
      '<g class="nod"><path d="M116 86q-4-52 44-52t44 52q2 26-6 34h-76q-8-8-6-34z" fill="#3B3F55"/><path d="M80 190q2-48 52-54h56q50 6 52 54z" fill="#2B3A6B"/><path d="M140 118h40v22l-20 20-20-20z" fill="#F3CFAF"/><path d="M134 134l26 32 26-32 6 6-18 50h-28l-18-50z" fill="#fff"/><ellipse cx="160" cy="88" rx="32" ry="37" fill="#FBDDC1"/><path d="M126 84q2-38 36-38 32 0 32 38-12-6-18-22-14 18-50 22z" fill="#3B3F55"/><path d="M170 50q10 6 14 22" stroke="#8C92AD" stroke-width="3" fill="none"/>' +
      (m === 'think' ? '<path d="M141 79q6-4 13-1M168 76q7-3 12 2" stroke="#3B3F55" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="149" cy="88" r="3.400" fill="#18203F"/><circle cx="175" cy="88" r="3.400" fill="#18203F"/><path d="M153 109h13" stroke="#B0573F" stroke-width="3.400" stroke-linecap="round"/>' :
        m === 'smile' ? '<path d="M140 80q7-6 14-2M167 78q7-4 13 2" stroke="#3B3F55" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M143 90q5-6 10 0M168 90q5-6 10 0" stroke="#18203F" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M149 103q11 12 22 0z" fill="#B0573F"/><circle cx="138" cy="99" r="5" fill="#F7B7A6"/><circle cx="183" cy="99" r="5" fill="#F7B7A6"/>' :
          '<path d="M140 80q7-5 14-2M167 78q7-3 13 2" stroke="#3B3F55" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="148" cy="89" r="3.400" fill="#18203F"/><circle cx="174" cy="89" r="3.400" fill="#18203F"/><path d="M152 106q8 5 17 0" stroke="#B0573F" stroke-width="3.400" fill="none" stroke-linecap="round"/>') +
      '<path d="M160 91l-3 8h5" stroke="#E0A986" stroke-width="2.400" fill="none" stroke-linecap="round"/></g></svg>';
  };

  /* kế hoạch 5 năm rõ đến mức nào (0–4): một kỹ sư trẻ và tờ kế hoạch trên bìa kẹp. Mức càng cao thì tờ giấy càng được viết kín. */
  A.years = function (v) {
    var on = [0, 0, 0, 2, 5][v] || 0, s, i, y, ic = ['talk', 'gear', 'blueprint', 'team', 'factory'], w = [70, 58, 74, 62, 52];
    function pic(n, x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + (P[n] || '') + '</g>'; }
    /* phòng và mặt bàn */
    s = re(0, 0, 330, 206, 16, '#E8F0FD') + pa('M0 172h330v18q0 16-16 16H16q-16 0-16-16z', '#C99A5B') + pa('M0 172h330v5H0z', '#DDB67C');
    /* kỹ sư: mũ bảo hộ, áo đồng phục */
    s += '<g>' + pa('M12 172q2-44 34-48h26q32 4 34 48z', '#2C5BC4') + pa('M47 124l12 14 12-14-4-8H51z', '#fff') + pa('M59 138l-6 34h12z', '#2149A6') + re(78, 146, 18, 13, 2, '#4472D6') + pa('M51 108h16v14q-8 8-16 0z', '#E9B58F') +
      pa('M36 82h46v16q-3 22-23 22T36 98z', '#F6CDA8') + pa('M34 84q-3 24 1 34 8 2 8-6-4-12-2-26zM84 84q3 24-1 34-8 2-8-6 4-12 2-26z', '#3A2A22') +
      pa('M32 82q0-28 27-28t27 28z', '#FFC93C') + pa('M54 53h10v29H54z', '#F0B21E') + re(27, 80, 64, 7, 3.5, '#E6A512') +
      ci(50, 99, 2.8, '#18203F') + ci(68, 99, 2.8, '#18203F') + ln(['M54 110h10', 'M54 110q5 2 10-1', 'M53 109q6 4 12 0', 'M52 108q7 6 14 0', 'M51 107q8 9 16 0'][v] || '', '#B0573F', 2.6) + '</g>';
    /* điều đang nghĩ trong đầu, chưa viết ra */
    if (v < 2) s += '<g>' + ci(86, 48, 4, '#fff') + ci(94, 38, 5.500, '#fff') + '<path d="M84 25a13 13 0 0115-13 17 17 0 0131-1 13 13 0 014 25H98a11 11 0 01-14-11z" transform="translate(-6 1)" fill="#fff"/>' + (v ? pic('plane', 84, 11, .33) + pic('gear', 106, 11, .33) : ci(94, 24, 2.6, '#A9B8DA') + ci(104, 24, 2.6, '#A9B8DA') + ci(114, 24, 2.6, '#A9B8DA')) + '</g>';
    /* bìa kẹp và tờ kế hoạch */
    s += re(138, 14, 180, 184, 9, '#8A5A2B') + re(145, 24, 166, 168, 4, '#fff') + re(204, 8, 48, 14, 5, '#A9B8DA') + re(214, 4, 28, 9, 4.500, '#7C8AB3');
    s += v ? '<text x="228" y="44" font-size="14.500" font-weight="700" fill="#1A3A85" text-anchor="middle">Kế hoạch 5 năm</text>' : ln('M182 40h92', '#E3E8F4', 7);
    if (v === 2) s += re(153, 51, 150, 24, 6, '#FFF1C9') + pic('gear', 157, 52, .34) + '<text x="184" y="68" font-size="13" font-weight="700" fill="#6B4A00">Ngành của mình</text>';
    for (i = 0; i < 5; i++) {
      y = v === 2 ? 87 + i * 22.500 : 62 + i * 27;
      s += '<text x="154" y="' + (y + 9) + '" font-size="12.500" font-weight="700" fill="' + (i < on ? '#1A3A85' : '#6F7BA3') + '">Năm ' + (i + 1) + '</text>';
      if (i < on) s += pic(ic[i], 198, y - 6, .34) + ln('M226 ' + (y + 1) + 'h' + w[i] * .72, '#2C5BC4', 3) + ln('M226 ' + (y + 8) + 'h' + w[i] * .46, '#A9C0EE', 3) + (v === 4 ? re(286, y - 4, 17, 17, 4, '#1E9E5A') + ln('M290 ' + (y + 5) + 'l3.500 3.500 6-7', '#fff', 2.6) : '<rect x="287" y="' + (y - 3) + '" width="15" height="15" rx="4" fill="#fff" stroke="#A9B8DA" stroke-width="2"/>');
      else s += v > 1 ? '<text x="248" y="' + (y + 10) + '" font-size="15" font-weight="700" fill="#D99A0B" text-anchor="middle">?</text>' : ln('M200 ' + (y + 5) + 'h100', '#E3E8F4', 2.4);
      if (i < 4) s += '<path d="M152 ' + (y + (v === 2 ? 15.500 : 19)) + 'h152" stroke="#EDF1FA" stroke-width="1.500"/>';
    }
    /* bút: đang viết dở (mức 3, 4) thì nằm trên tờ giấy, còn lại thì nằm trên bàn */
    s += '<g transform="' + (v < 2 || v > 3 ? 'translate(60 190) rotate(4)' : 'translate(' + (v === 2 ? '262 88' : '264 118') + ') rotate(38)') + '">' + pa('M0 0l9-4.500v9z', '#F1D2A4') + pa('M0 0l3.500-1.700v3.400z', '#18203F') + re(9, -4.500, 40, 9, 1, '#C2402C') + re(43, -4.500, 7, 9, 2, '#8F1B14') + '</g>';
    return '<svg class="art yrs" viewBox="0 0 330 206" role="img" aria-label="' + ['Tờ kế hoạch còn trống', 'Bạn đã nghĩ trong đầu nhưng tờ kế hoạch còn trống', 'Tờ kế hoạch mới ghi tên ngành', 'Tờ kế hoạch đã ghi năm 1 và năm 2', 'Tờ kế hoạch đã ghi đủ 5 năm và có dấu kiểm tra'][v] + '">' + s + '</svg>';
  };
})(window);
