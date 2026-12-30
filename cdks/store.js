/* =========================================================
   CDKS · LƯU BÀI (store.js)
   Bản chạy thử lưu ngay trên máy người học, không gửi đi đâu.
   Khi đưa vào Proskills Hub: có window.PS thì dùng PS.load / PS.save / PS.report,
   nên engine.js không phải sửa.
   ========================================================= */
(function (W) {
  'use strict';
  var ID = 'cdks', KEY = 'ps.mod.' + ID;
  function blank() { return { v: 1, name: '', done: {}, pos: {}, d: {} }; }
  function load() {
    var s = null;
    try { s = W.PS ? W.PS.load(ID) : JSON.parse(W.localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s || s.v !== 1) s = blank();
    if (W.PS && W.PS.given) s.name = W.PS.given() || s.name;
    return s;
  }
  function save(s, total) {
    if (W.CDKS_NOSAVE) return true; /* vừa khôi phục bản sao lưu, đang mở lại trang */
    try {
      if (W.PS) { W.PS.save(ID, s); W.PS.report(ID, { done: Object.keys(s.done).length, total: total, days: s.d.dy, ver: W.CDKS_VER }); }
      else W.localStorage.setItem(KEY, JSON.stringify(s));
      return true;
    } catch (e) { return false; }
  }
  function clear() { try { W.localStorage.removeItem(KEY); } catch (e) {} return blank(); }
  W.CDKS_STORE = { load: load, save: save, clear: clear };
})(window);
