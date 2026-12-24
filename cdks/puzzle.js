/* =========================================================
   CDKS · GHÉP HÌNH (puzzle.js): trò ghép 12 mảnh ở phần Khởi động, ghép xong mới hiện tên và lời giải thích.
   Ga nào có trò này: CDKS_GA.puz ở content.js. Đang thử ở ga 1.
   Bài lưu: S.d.jz[ga] = [mảnh nằm ở từng ô] khi đang ghép, = 1 khi đã xong.
   ========================================================= */
var CDKS_PUZZLE = function (E) {
  'use strict';
  var C = 4, R = 3, N = C * R, sel = null, peek = 0;
  function all() { var d = E.S().d; return d.jz || (d.jz = {}); }
  function mix() { var o = [], i, j, t; for (i = 0; i < N; i++) o.push(i); do { for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = o[i]; o[i] = o[j]; o[j] = t; } } while (o.some(function (x, k) { return x === k; })); return o; }
  function got(o) { return o.filter(function (x, k) { return x === k; }).length; }
  /* một mảnh là cả tấm hình, thu khung nhìn vào phần của mảnh đó */
  function piece(pic, k) { return pic.replace(/viewBox="[^"]*" preserveAspectRatio="[^"]*"/, 'viewBox="' + [(k % C) * 120 / C, Math.floor(k / C) * 100 / R, 120 / C, 100 / R].join(' ') + '" preserveAspectRatio="none"'); }
  function board(o, pic, hit) {
    return o.map(function (k, s) { var ok = k === s; return '<button type="button" class="pz__p' + (ok ? ' ok' : '') + (hit && hit.indexOf(s) >= 0 ? ok ? ' hit' : ' mv' : '') + '" data-s="' + s + '" aria-pressed="' + (sel === s) + '"' + (ok ? ' disabled' : '') + ' aria-label="Ô ' + (s + 1) + (ok ? ', đã đúng chỗ' : ', mảnh ' + (k + 1)) + '">' + piece(pic, k) + '</button>'; }).join('');
  }
  return {
    done: function (n) { return all()[n] === 1; },
    clear: function (n) { delete all()[n]; },
    h: function (n, pic) {
      var o = all()[n]; if (!o) { o = all()[n] = mix(); E.save(); } sel = null;
      return '<article class="tk pz" id="pz"><div class="pz__h"><small>Trò chơi ghép hình</small><h2>Đây là thành tựu kỹ thuật nào?</h2><p>Bạn ghép đủ 12 mảnh thì tên và câu chuyện sẽ hiện ra. Bấm vào hai mảnh để đổi chỗ cho nhau, hoặc kéo mảnh này sang mảnh kia.</p></div>' +
        '<div class="pz__w"><div class="pz__b" id="pzb">' + board(o, pic) + '</div><div class="pz__v" id="pzv" aria-hidden="true">' + pic + '</div></div>' +
        '<div class="pz__f"><p id="pzc" role="status">Đúng chỗ: ' + got(o) + '/' + N + ' mảnh</p><button type="button" class="btn btn--soft btn--s" id="pzk">Xem hình mẫu</button></div><button type="button" class="btn btn--link" id="pzs">Bỏ qua, xem luôn câu chuyện</button></article>';
    },
    /* cb(đã ghép xong hay bỏ qua) */
    w: function (n, pic, snd, cb) {
      var b = E.q('#pzb'), o = all()[n]; if (!b) return;
      function fin(won) { all()[n] = 1; E.save(); cb(won); }
      function swap(i, j) {
        var t = o[i]; o[i] = o[j]; o[j] = t; sel = null; E.save(); b.innerHTML = board(o, pic, [i, j]); wire();
        E.q('#pzc').textContent = 'Đúng chỗ: ' + got(o) + '/' + N + ' mảnh';
        if (o[i] === i || o[j] === j) snd('tick');
        if (got(o) === N) { b.parentNode.classList.add('full'); E.q('#pzc').textContent = 'Bạn ghép xong rồi!'; snd('done'); setTimeout(function () { if (E.q('#pzb') === b) fin(1); }, E.RM ? 300 : 1900); }
      }
      function wire() {
        E.qa('.pz__p:not(.ok)').forEach(function (e) {
          var s = +e.getAttribute('data-s');
          E.drag(e, {
            tap: function () { if (sel === null) sel = s; else if (sel === s) sel = null; else { swap(sel, s); return; } E.qa('.pz__p').forEach(function (x, k) { x.setAttribute('aria-pressed', k === sel); }); },
            done: function (x, y) { var to = E.qa('.pz__p:not(.ok)').filter(function (z) { var r = z.getBoundingClientRect(); return z !== e && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; })[0]; if (!to) return false; swap(s, +to.getAttribute('data-s')); return true; }
          });
        });
      }
      wire();
      E.on(E.q('#pzk'), 'click', function () { var v = E.q('#pzv'); clearTimeout(peek); v.classList.add('on'); peek = setTimeout(function () { v.classList.remove('on'); }, 1800); });
      E.on(E.q('#pzs'), 'click', function () { fin(0); });
    }
  };
};
