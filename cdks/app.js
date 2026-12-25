/* =========================================================
   CDKS · CHẠY NHƯ ỨNG DỤNG (app.js): chặn phóng to, bàn phím, cài lên màn hình chính, âm thanh.
   Cử chỉ và thanh đáy theo Proskills Hub (core/pwa.js, core/core.js). Âm thanh tự soạn bằng Web Audio, không cần tệp.
   ========================================================= */
(function (W, D) {
  'use strict';
  var P = {}, N = W.navigator, H = D.documentElement, ask = null, AC = null, NZ = null;
  function mq(s) { return !!(W.matchMedia && W.matchMedia(s).matches); }
  var touch = mq('(pointer:coarse)');
  function field(t) { return t && t.closest && t.closest('textarea,select,[contenteditable],input:not([type=range]):not([type=checkbox])'); }
  function stop(e) { if (e.cancelable) e.preventDefault(); }

  /* iPhone bỏ qua user-scalable=no, nên chặn thêm ở đây */
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (n) { D.addEventListener(n, stop, { passive: false }); });
  D.addEventListener('touchmove', function (e) { if (e.touches && e.touches.length > 1) stop(e); }, { passive: false });
  D.addEventListener('contextmenu', function (e) { if (touch && !field(e.target) && !(e.target.closest && e.target.closest('.cardimg'))) stop(e); });
  /* bàn phím mở thì ẩn thanh đáy để không che ô viết; đóng bàn phím thì hiện lại ngay, dù con trỏ vẫn ở trong ô */
  if (touch) {
    var VV = W.visualViewport, kb = function () { H.classList.toggle('kb', !!field(D.activeElement) && (VV ? VV.height * VV.scale < W.innerHeight - 120 : true)); };
    D.addEventListener('focusin', kb); D.addEventListener('focusout', function () { setTimeout(kb, 120); });
    if (VV) VV.addEventListener('resize', kb);
  }

  /* ---------- cài lên màn hình chính ---------- */
  P.ios = /iPad|iPhone|iPod/.test(N.userAgent) || (N.platform === 'MacIntel' && N.maxTouchPoints > 1);
  P.installed = function () { return mq('(display-mode: standalone)') || N.standalone === true; };
  P.canAsk = function () { return !!ask; };
  P.offer = function () { return touch && !P.installed(); };
  P.install = function (done) { if (!ask) return; var a = ask; ask = null; a.prompt(); a.userChoice.then(function (r) { done(r.outcome === 'accepted'); }); };
  W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; if (P.onask) P.onask(); });
  if ('serviceWorker' in N && (W.location.protocol === 'https:' || W.location.hostname === 'localhost')) W.addEventListener('load', function () { N.serviceWorker.register('sw.js').catch(function () {}); });

  /* ---------- âm thanh: tàu vào ga, chuông ga, đóng dấu ---------- */
  var OUT = null, PRT = null; /* OUT: tiếng máy in đi qua một nút riêng để tắt được giữa chừng */
  function env(c, t, a, peak, dec, vol) { var g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, t + a + peak); g.gain.exponentialRampToValueAtTime(.0001, t + a + peak + dec); g.connect(OUT || c.destination); return g; }
  function noise(c) { if (!NZ) { var n = Math.floor(c.sampleRate * 1.5), d, i; NZ = c.createBuffer(1, n, c.sampleRate); d = NZ.getChannelData(0); for (i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; } return NZ; }
  function nz(c, t, dur, vol, type, f) { var s = c.createBufferSource(), l = c.createBiquadFilter(); s.buffer = noise(c); l.type = type; l.frequency.value = f; s.connect(l); l.connect(env(c, t, .005, 0, dur, vol)); s.start(t, Math.random() * .4); s.stop(t + dur + .06); }
  function tone(c, t, f, dur, vol) { var o = c.createOscillator(); o.frequency.value = f; o.connect(env(c, t, .006, 0, dur, vol)); o.start(t); o.stop(t + dur + .05); }
  function bell(c, t, f, dur, vol) { tone(c, t, f, dur, vol); tone(c, t, f * 2.76, dur * .45, vol * .18); }
  P.sound = function (k) {
    try {
      AC = AC || new (W.AudioContext || W.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      var c = AC, t0 = c.currentTime + .03, t, gap = .22, vol = .15, i, m = k === 'done' ? [523, 659, 784, 1047] : [1047, 1319, 1568, 1319, 1760, 1568];
      if (k === 'tick') { bell(c, t0, 1568, .3, .06); return; }
      if (k === 'print' || k === 'ting') { /* trang vừa mở lại, chưa chạm vào máy thì trình duyệt không cho phát, bỏ qua để khỏi kêu muộn */
        if (N.userActivation && !N.userActivation.hasBeenActive) return; if (k === 'ting') { bell(c, t0, 2093, .9, .09); return; }
        OUT = PRT = c.createGain(); OUT.connect(c.destination);
        for (t = t0, i = 0; t < t0 + 2.75; i++) { nz(c, t, .045, .16, 'bandpass', i % 2 ? 1500 : 1850); tone(c, t, i % 2 ? 196 : 220, .05, .035); t += i % 9 === 8 ? .2 : .075; }
        OUT = null; return;
      }
      if (k === 'stamp') { nz(c, t0, .12, .3, 'lowpass', 420); tone(c, t0, 110, .14, .2); return; }
      if (k === 'train') { /* bánh xe chậm dần, xì phanh, rồi chuông ga */
        for (t = t0 + .3; t < t0 + 1.75; t += gap) { nz(c, t, .05, vol, 'lowpass', 900); nz(c, t + gap * .3, .05, vol * .8, 'lowpass', 820); gap *= 1.17; vol *= .93; }
        nz(c, t0 + 1.85, .8, .05, 'highpass', 2600); t0 += 2.4;
      }
      for (i = 0; i < m.length; i++) bell(c, t0 + i * .17, m[i], i === m.length - 1 ? 1 : .5, .07);
    } catch (e) {}
  };
  P.quiet = function () { if (PRT) try { PRT.gain.value = 0; } catch (e) {} PRT = null; };
  W.CDKS_APP = P;
})(window, document);
