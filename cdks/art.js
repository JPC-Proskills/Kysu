/* =========================================================
   CDKS · HÌNH VẼ (art.js) — SVG tự vẽ, không dùng ảnh ngoài.
   ========================================================= */
(function (W) {
  'use strict';
  var A = {};
  A.ic = function (n, s) {
    var P = {
      back: '<path d="M15 5l-7 7 7 7"/>', map: '<path d="M9 4L3.5 6.5v13L9 17l6 3 5.5-2.5v-13L15 7zM9 4v13M15 7v13"/>', train: '<rect x="5" y="3.5" width="14" height="13" rx="4"/><path d="M5 11h14M9 20l1.5-3.5M15 20l-1.5-3.5M9 14h.01M15 14h.01"/>', gear: '<circle cx="12" cy="12" r="2.8"/><path d="M10.5 5.9L10.6 3.1L13.4 3.1L13.5 5.9L15.2 6.6L17.3 4.7L19.3 6.7L17.4 8.8L18.1 10.5L20.9 10.6L20.9 13.4L18.1 13.5L17.4 15.2L19.3 17.3L17.3 19.3L15.2 17.4L13.5 18.1L13.4 20.9L10.6 20.9L10.5 18.1L8.8 17.4L6.7 19.3L4.7 17.3L6.6 15.2L5.9 13.5L3.1 13.4L3.1 10.6L5.9 10.5L6.6 8.8L4.7 6.7L6.7 4.7L8.8 6.6z"/>', lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', flag: '<path d="M6 21V4M6 5h12l-2.5 4L18 13H6"/>', phone: '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M12 7.5v6M9.5 11l2.5 2.5 2.5-2.5"/>', next: '<path d="M9 5l7 7-7 7"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', out: '<path d="M10 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-4M14 4h6v6M20 4l-9 9"/>', down: '<path d="M6 9.5l6 6 6-6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
      book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11M9 8h6"/>', redo: '<path d="M5 12a7.200 7.200 0 107.200-7.200c-2.200 0-4.100.9-5.500 2.400L4.500 9.500M4.500 4.500v5h5"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
      hand: '<path d="M9 11.500V5a1.700 1.700 0 013.400 0v5.500l5 1.100a2.300 2.300 0 011.800 2.700l-.8 3.700a3.500 3.500 0 01-3.400 2.700h-3a4 4 0 01-3-1.400L4.800 14.500a1.600 1.600 0 012.300-2.200L9 14z"/>',
      play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', image: '<path d="M4 8h3.5l1.5-2.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.2"/>', sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01"/>'
    };
    return '<svg class="ic" width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>';
  };
  /* Shin lớn dần theo số ga đã qua (shin.js). A.grow = [giai đoạn, số vết nứt trên vỏ trứng], engine.js đặt lại trước mỗi lần vẽ */
  A.grow = [0, 0];
  A.shin = function (mood, stg) { return W.CDKS_SHIN.svg(mood, stg == null ? A.grow[0] : stg, A.grow[1]); };
  A.env = function (state) { /* closed · open · letter */
    return '<svg viewBox="0 0 300 200" class="env env--' + state + '" aria-hidden="true">' +
      '<rect x="20" y="40" width="260" height="150" rx="10" fill="#E9C98B"/>' +
      '<g class="env__paper"><rect x="44" y="52" width="212" height="126" rx="6" fill="#fff"/><path d="M64 82h120M64 102h170M64 122h150M64 142h90" stroke="#C9D3D9" stroke-width="6" stroke-linecap="round"/></g>' +
      '<path d="M20 190V60l130 78 130-78v120a10 10 0 01-10 10H30a10 10 0 01-10-10z" fill="#F4DCAB"/>' +
      '<path class="env__flap" d="M22 44h256L150 126z" fill="#DDB46A"/>' +
      '<g class="env__seal"><circle cx="150" cy="112" r="20" fill="#C8442F"/><path d="M141 112l6 7 12-13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
  };
  /* mặt cô Masako Wakamiya, hình vẽ vui cho bài phỏng vấn ở ga 2 */
  A.waka = function () {
    var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
    return '<svg viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" fill="#DCE8FF"/><path d="M12 80c1-13 11-18 28-18s27 5 28 18z" fill="#C94F7C"/><path d="M31 56h18v7q-9 8-18 0z" fill="#F1C7A5"/>' +
      '<path d="M15 41C11 20 24 8 41 8s29 13 24 34q-1 8-7 9H22q-6-2-7-10z" fill="#C9CDD8"/><ellipse cx="18.500" cy="42" rx="4" ry="5" fill="#F7D3B5"/><ellipse cx="61.500" cy="42" rx="4" ry="5" fill="#F7D3B5"/>' +
      '<path d="M19 36q0-17 21-17t21 17q1 13-6 19-7 6-15 6t-15-6q-7-6-6-19z" fill="#FCE0C6"/><path d="M17 38c-1-14 8-24 24-24s23 10 22 23q-4-3-6-10-6 5-17 4-9-1-14-4-3 8-9 11z" fill="#E3E6EE"/>' + ln('M27 20q6-5 14-5M46 16q8 2 12 9', '#C9CDD8', 1.8) +
      '<circle cx="26" cy="49" r="4" fill="#F6A9A0" opacity=".65"/><circle cx="54" cy="49" r="4" fill="#F6A9A0" opacity=".65"/><g class="wk__e">' + ln('M27.500 42.500q3-4 6 0M46.500 42.500q3-4 6 0', '#2B2F45', 2.6) + '</g>' +
      '<g fill="rgba(255,255,255,.35)" stroke="#8A3B5C" stroke-width="2"><circle cx="30.500" cy="41.500" r="7"/><circle cx="49.500" cy="41.500" r="7"/></g>' + ln('M37.500 41q2.500-2 5 0', '#8A3B5C', 2) + ln('M39.500 47q1 1.500 2.500.5', '#D79B78', 1.6) + '<path d="M33 52.500q7 7 14 0-1.500 7-7 7t-7-7z" fill="#C8442F"/><path d="M35 53.500q5 3 10 0l-.6 1.800q-4.400 1.600-8.800 0z" fill="#fff"/></svg>';
  };
  A.game = function () {
    var doll = function (x, y, c, h) { return '<path d="M' + (x - 13) + ' ' + (y + 24) + 'q0-20 13-20t13 20z" fill="' + c + '"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="#FCE8D2"/><path d="M' + (x - 8) + ' ' + y + 'a8 8 0 0116 0q-8-6-16 0z" fill="#2A2118"/>' + (h ? '<path d="M' + (x - 5) + ' ' + (y - 9) + 'h10l-5-6z" fill="#E5A50A"/>' : ''); };
    return '<svg viewBox="0 0 300 180" class="art" aria-hidden="true"><rect x="40" y="8" width="220" height="164" rx="18" fill="#18203F"/><rect x="54" y="20" width="192" height="140" rx="6" fill="#FFF6E6"/>' +
      '<path d="M96 60h108v34h16v34h16v32H64v-32h16V94h16z" fill="#C8442F"/><path d="M96 60h108v6H96zM80 94h140v6H80zM64 128h172v6H64z" fill="#A63320"/>' +
      doll(130, 36, '#2C5BC4', 1) + doll(170, 36, '#D24E7A', 1) + doll(110, 71, '#fff') + doll(150, 71, '#fff') + '<circle cx="190" cy="80" r="14" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/>' + doll(95, 105, '#22906A') + doll(150, 105, '#E5A50A') + doll(205, 105, '#7A55D3') + '</svg>';
  };
  /* hình công việc, không vẽ người để không gắn với nam hay nữ */
  A.job = function (k) {
    return '<svg viewBox="0 0 140 100" aria-hidden="true">' + (k === 'cnc' ?
      '<rect x="14" y="16" width="112" height="72" rx="8" fill="#4472D6"/><rect x="24" y="26" width="64" height="46" rx="5" fill="#E9F0FC"/><path d="M52 26h12v16l-6 8-6-8z" fill="#4A5275"/><path d="M34 72V60h44v12z" fill="#A9B8DA"/><path d="M50 60v-7h16v7z" fill="#FFC93C"/><rect x="96" y="28" width="22" height="26" rx="3" fill="#18203F"/><path d="M101 35h12M101 41h8M101 47h10" stroke="#7FE0B0" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="66" r="3.6" fill="#FFC93C"/><circle cx="112" cy="66" r="3.6" fill="#fff"/>' :
      '<path d="M40 48h44l-6 42H46z" fill="#A9B8DA"/><path d="M36 42h52v9H36z" fill="#7A82A3"/><path d="M44 42a18 16 0 0136 0" fill="none" stroke="#4A5275" stroke-width="4"/><path d="M112 10L98 66" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M86 64l26 6-2 20H76z" fill="#E5A50A"/><path d="M86 90l4-14M97 90l3-12" stroke="#B57D05" stroke-width="2.4"/>') + '</svg>';
  };
  /* mặt đồng hồ: kim ngắn chỉ giờ h, vạch cam là giờ cần đến */
  A.clock = function (h, target) {
    var i, t = '', a, r;
    for (i = 1; i <= 12; i++) { a = i * Math.PI / 6; t += '<text x="' + (110 + 80 * Math.sin(a)).toFixed(1) + '" y="' + (116 - 80 * Math.cos(a)).toFixed(1) + '" text-anchor="middle" class="ck__n">' + i + '</text>'; }
    r = (target % 12) * 30;
    return '<svg viewBox="0 0 220 220" class="ck" id="ck" role="img" aria-label="Đồng hồ ' + h + ' giờ"><circle cx="110" cy="110" r="104" fill="#fff" stroke="#18203F" stroke-width="6"/>' + t +
      (target !== h ? '<g transform="rotate(' + r + ' 110 110)"><circle cx="110" cy="58" r="15" fill="#FFE9B0" stroke="#D98A0B" stroke-width="3" stroke-dasharray="5 4"/></g>' : '') +
      '<g id="ckh" transform="rotate(' + (h % 12) * 30 + ' 110 110)"><path d="M110 110V62" stroke="#2C5BC4" stroke-width="9" stroke-linecap="round"/><circle cx="110" cy="58" r="11" fill="#2C5BC4"/></g><circle cx="110" cy="110" r="8" fill="#18203F"/></svg>';
  };
  W.CDKS_ART = A;
})(window);
