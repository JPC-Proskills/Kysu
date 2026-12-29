/* =========================================================
   CDKS · CẤT LỜI NHẮN (letter.js): ga 1, sau khi học viên viết và ký tên.
   Cảnh chạy khoảng 6 giây (0.32.0 nhanh hơn, trước là 11 giây): lá thư hiện ra → gấp làm ba → vào phong thư → đóng nắp → đóng dấu sáp.
   Mốc giờ của từng đoạn nằm ở cdks.css, phần "cất lời nhắn". Máy tắt chuyển động thì hiện ngay phong thư đã đóng.
   open({ text, sign, name, snd, done }): done chạy khi học viên bấm nút ở cuối.
   ========================================================= */
var CDKS_LETTER = function (E) {
  'use strict';
  var T_FOLD = 1900, T_SEAL = 5250, T_END = 5900;
  /* ba phần của lá thư cùng chứa một nội dung, mỗi phần chỉ cho thấy đoạn của mình */
  function part(c, o) {
    return '<div class="lmg__p lmg__p--' + c + '"><div class="lmg__f"><div class="lmg__c"><b>Gửi mình,</b><p>' + E.esc(o.text) + '</p>' + (o.sign ? '<img alt="" src="' + o.sign + '">' : '') + '</div></div><div class="lmg__k"></div></div>';
  }
  return {
    open: function (o) {
      var d = document.createElement('div'), tm = [];
      /* lời nhắn dài thì chữ nhỏ hơn để vẫn nằm gọn trên tờ thư */
      d.className = 'lmg' + (E.RM ? ' lmg--end' : '') + (o.text.split('\n').reduce(function (n, l) { return n + Math.max(1, Math.ceil(l.length / 26)); }, 0) > 5 ? ' lmg--s' : ''); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Cất lời nhắn vào phong thư');
      d.innerHTML = '<div class="lmg__in"><p class="lmg__cap" id="ltc">Lời nhắn cho chính mình</p><div class="lmg__st">' +
        '<svg class="lmg__pen" viewBox="0 0 34 210" aria-hidden="true"><path d="M17 208l-6-26h12z" fill="#E8C25A"/><path d="M17 208l-1.500-20h3z" fill="#6B4A00"/><path d="M8 182q-2-14 0-28h18q2 14 0 28z" fill="#0F1B3D"/><path d="M6 154V76h22v78z" fill="#1A2A5E"/><path d="M6 80h22v-8H6zM6 152h22v5H6z" fill="#E8C25A"/><path d="M7 72V16q0-12 10-12t10 12v56z" fill="#1A2A5E"/><path d="M22 18h5v50h-5z" fill="#E8C25A"/><path d="M10 20q0-9 5-11v60h-5z" fill="#fff" opacity=".18"/></svg><div class="lmg__env"><svg class="lmg__b" viewBox="0 0 280 180" aria-hidden="true"><rect width="280" height="180" rx="8" fill="#1A3A85"/><path d="M8 6h264v90H8z" fill="none" stroke="#E8C25A" stroke-width="1.500" opacity=".8"/></svg></div><div class="lmg__env lmg__env--p"><div class="lmg__flap"><svg viewBox="0 0 280 104" aria-hidden="true"><path d="M4 0h272q4 0 1 4L150 99q-10 7-20 0L3 4Q0 0 4 0z" fill="#EAD09B" stroke="#C9A767" stroke-width="1.5"/></svg><svg class="lmg__li" viewBox="0 0 280 104" aria-hidden="true"><g transform="matrix(1 0 0 -1 0 104)"><path d="M4 0h272q4 0 1 4L150 99q-10 7-20 0L3 4Q0 0 4 0z" fill="#EAD09B"/><path d="M14 0h252L148 89q-8 6-16 0z" fill="#1A3A85"/><path d="M24 3h232L146 83q-6 4-12 0z" fill="none" stroke="#E8C25A" stroke-width="1.500" opacity=".8"/></g></svg></div></div>' +
        '<div class="lmg__pp">' + part('t', o) + part('m', o) + part('b', o) + '</div>' +
        '<div class="lmg__env lmg__env--f"><svg viewBox="0 0 280 180" aria-hidden="true"><path d="M0 4l118 86q22 15 44 0L280 4v168a8 8 0 01-8 8H8a8 8 0 01-8-8z" fill="#F3DFB4"/><path d="M4 177l116-88M276 177L160 89" stroke="#DCC189" stroke-width="1.6" fill="none"/></svg><p class="lmg__ad">Gửi ' + E.esc(o.name) + ', mở ở ga 12</p></div>' +
        '<div class="lmg__seal"><i></i><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4c7 0 9 5 15 7s12 1 15 7-1 10 1 16 6 8 5 14-7 7-10 12-3 11-9 14-10-1-17-1-11 4-17 1-6-9-9-14-9-6-10-12 3-8 5-14-2-10 1-16 9-5 15-7 8-7 15-7z" fill="#B3271E"/><circle cx="40" cy="40" r="24" fill="#C93A2D" stroke="#8F1B14" stroke-width="2"/><text x="40" y="51" text-anchor="middle" font-size="29" font-weight="700" fill="#FFE3C2">志</text></svg></div>' +
        '</div><div class="lmg__end"><h2>Đã cất lời nhắn của ' + E.esc(o.name) + '</h2><p>Đến ga 12, bạn sẽ tự tay mở ra và đọc lại.</p><button type="button" class="btn btn--go" id="lte">Đi tiếp</button></div>' +
        '<button type="button" class="lmg__sk" id="lts">Bỏ qua</button></div>';
      document.getElementById('app').appendChild(d);
      function end() { tm.forEach(clearTimeout); d.classList.add('lmg--end'); }
      function cap(t) { var c = d.querySelector('#ltc'); if (c) c.textContent = t; }
      if (!E.RM) {
        tm.push(setTimeout(function () { cap('Gấp lại thật cẩn thận'); }, T_FOLD), setTimeout(function () { cap('Cất vào phong thư'); }, 3080), setTimeout(function () { o.snd('stamp'); }, T_SEAL), setTimeout(end, T_END));
      }
      d.querySelector('#lts').addEventListener('click', end);
      d.querySelector('#lte').addEventListener('click', o.done);
    }
  };
};
