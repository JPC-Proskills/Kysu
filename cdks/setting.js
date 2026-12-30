/* =========================================================
   CDKS · CÀI ĐẶT (setting.js), từ bản 0.37.0. ES5.
   Cùng khuôn với Cài đặt của CD01, CD02 (core/core.js của Oden Hub, PS.settingsHTML): mỗi mục một hàng, bấm mới mở ra.
   Có window.PS (chạy trong Oden Hub) thì dùng thẳng bảng của Hub. Chạy riêng thì dùng bảng ở đây, tên lớp và thứ tự các hàng giống Hub.
   Lưu: S.d.hv = { n: họ tên, id: mã học viên, cls: lớp, t: Thầy Cô }, S.d.fs = 1 là chữ Lớn, S.d.snd = 0 là tắt tiếng,
        S.d.bu = lần sao lưu gần nhất, S.d.dy = { 'yyyy-mm-dd': số phút học }.
   Tệp sao lưu theo khuôn proskills-backup của Hub, nên khi khóa này vào Oden Hub thì khôi phục được ở đó.
   ========================================================= */
(function (W, D) {
  'use strict';
  W.CDKS_SET = function (E) {
    var A = E.A, AP = W.CDKS_APP, esc = E.esc, on = E.on, KEY = 'ps.mod.cdks', NM = 'Career Design cho Kỹ sư', DUE = 14 * 864e5, R = {};
    var P = {
      user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.500 20c1.200-3.800 4-5.600 7.500-5.600s6.300 1.800 7.500 5.600"/>', people: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3 19.500c.9-3.300 3.200-5 6-5s5.100 1.700 6 5"/><path d="M15.500 5.600a3 3 0 010 5.800M18 14.800c1.600.7 2.600 2.200 3 4.700"/>',
      flame: '<path d="M12 21c-3.900 0-6.500-2.600-6.500-6.100 0-3.400 2.400-5.300 3.600-8.400.4 2.100 1.600 3.300 2.900 3.800-.3-3 1.100-5.600 3.300-7.300-.2 3.300 4.200 5.700 4.200 11.900 0 3.500-3.100 6.100-7.500 6.100z"/>', sound: '<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15.500 9a4.200 4.200 0 010 6M18 6.500a8 8 0 010 11"/>', mute: '<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>',
      text: '<path d="M3.500 19L8 6h1.400l4.500 13"/><path d="M5.200 14.500h7"/><path d="M15.500 12.200c.6-.9 1.600-1.400 2.700-1.400 1.600 0 2.500 1 2.500 2.600V19"/><path d="M20.700 15.200c-2.800 0-4.900.6-4.900 2.200 0 1 .8 1.700 2 1.700 1.600 0 2.900-1.200 2.900-3.100"/>', shield: '<path d="M12 3.500L19 6v5.500c0 4.400-2.900 7.700-7 9-4.100-1.300-7-4.600-7-9V6z"/><path d="M8.800 12l2.200 2.200 4.300-4.400"/>',
      phone: '<rect x="7" y="2.800" width="10" height="18.400" rx="2.400"/><path d="M10.500 18h3"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', trash: '<path d="M4.500 7h15M9.500 7V4.800h5V7M6.500 7l.9 12.700h9.200L17.500 7"/>', save: '<path d="M12 4v11M7.500 10.500L12 15l4.500-4.500M4.500 19.500h15"/>', upload: '<path d="M12 15V4M7.500 8.500L12 4l4.500 4.500M4.500 19.500h15"/>', expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', next: '<path d="M9 5l7 7-7 7"/>', stamp: '<path d="M4 8.500a2 2 0 012-2h12a2 2 0 012 2v1.700a1.900 1.900 0 000 3.600v1.700a2 2 0 01-2 2H6a2 2 0 01-2-2v-1.700a1.900 1.900 0 000-3.600zM14 7v2M14 11v2M14 15v2"/>'
    };
    function ic(n, s) { return '<svg class="ps-ic" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>'; }
    function hub() { return !!(W.PS && W.PS.settingsHTML); }
    function S() { return E.S(); } function d() { return S().d; } function pf() { return d().hv || {}; }
    function two(n) { return (n < 10 ? '0' : '') + n; }
    function day(t) { var x = t ? new Date(t) : new Date(); return x.getFullYear() + '-' + two(x.getMonth() + 1) + '-' + two(x.getDate()); }
    function dmy(t) { var x = new Date(t); return x.getDate() + '/' + (x.getMonth() + 1) + '/' + x.getFullYear(); }
    function clk(t) { var x = new Date(t); return x.getHours() + ':' + two(x.getMinutes()); }
    function q(s, r) { return (r || D).querySelector(s); }

    /* ---------- ngày học và số phút ----------
       Mỗi 15 giây có mở khóa và có thao tác trong 1 phút gần nhất thì cộng 1/4 phút, như CD01. Bài học trước bản 0.37.0 thì tính theo ngày đóng dấu ga. */
    var last = Date.now();
    function days() {
      var o = d().dy, i, t; if (o) return o; o = d().dy = {};
      for (i = 1; i <= E.TOTAL; i++) if ((t = S().done[i]) > 1e6) { t = day(t); o[t] = (o[t] || 0) + E.parts(i).reduce(function (n, p) { return n + (p[4] || 0); }, 0); }
      return o;
    }
    function mins() { var o = days(), n = 0, k; for (k in o) n += o[k]; return Math.round(n); }
    function streak() {
      if (hub()) return W.PS.streak(); var o = days(), t = new Date(), n = 0; if (!o[day(t)]) t.setDate(t.getDate() - 1);
      while (o[day(t)]) { n++; t.setDate(t.getDate() - 1); } return n;
    }
    function mark() { var o, k = day(); if (!S().name || (o = days())[k]) return; o[k] = .25; E.save(); } /* vào một màn học là tính ngày đó, như CD01 */
    ['pointerdown', 'keydown', 'scroll'].forEach(function (k) { D.addEventListener(k, function () { last = Date.now(); }, { passive: true, capture: true }); });
    W.setInterval(function () { if (D.hidden || !S().name || Date.now() - last > 6e4) return; var o = days(), k = day(); o[k] = Math.round(((o[k] || 0) + .25) * 100) / 100; E.save(); }, 15000);

    /* ---------- cỡ chữ Vừa / Lớn: chép tệp CSS với cỡ chữ lớn hơn, đặt sau tệp gốc. Chữ trong hình SVG giữ nguyên ---------- */
    function big() { return !hub() && d().fs === 1; }
    function font() {
      var e = D.getElementById('fsl'), l = q('link[href^="cdks.css"]'), x; D.documentElement.classList.toggle('fs-l', big());
      if (!big()) { if (e) e.parentNode.removeChild(e); return; } if (e || !l) return;
      try {
        x = new XMLHttpRequest(); x.open('GET', l.getAttribute('href'), false); x.send(); if (x.status && x.status !== 200) return;
        e = D.createElement('style'); e.id = 'fsl';
        e.textContent = x.responseText.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{}]+)\{([^{}]*)\}/g, function (a, s, b) {
          return /svg|\btext\b|tspan/.test(s) ? a : s + '{' + b.replace(/(font(?:-size)?:[^;]*?)(\d+(?:\.\d+)?)px/g, function (z, h, n) { n = +n; return h + Math.round(n * (n <= 24 ? 1.12 : n <= 40 ? 1.05 : 1) * 10) / 10 + 'px'; }) + '}';
        });
        l.parentNode.insertBefore(e, l.nextSibling);
      } catch (z) {}
    }

    /* ---------- hộp hỏi lại ---------- */
    function close() { var e = D.getElementById('sdl'); if (e) e.parentNode.removeChild(e); }
    function ask(t, h, B) {
      close(); var e = D.createElement('div'); e.id = 'sdl'; e.className = 'ov'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', t);
      e.innerHTML = '<div class="ov__b sdl"><h2>' + esc(t) + '</h2>' + h + B.map(function (b, i) { return '<button type="button" class="btn ' + (b[1] || '') + '" data-i="' + i + '">' + b[0] + '</button>'; }).join('') + '</div>'; D.body.appendChild(e);
      on(e, 'click', function (v) { var b = v.target.closest('[data-i]'); if (v.target === e) { close(); return; } if (b) { b = B[+b.getAttribute('data-i')]; if (!b[3]) close(); if (b[2]) b[2](); } }); q('.btn', e).focus();
    }
    W.addEventListener('popstate', close); D.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    /* ---------- sao lưu và khôi phục ---------- */
    function low(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
    function backup(done) {
      var f, b, a, n = 'Career-Design-Ky-su_' + (low(pf().n || S().name) || 'hoc-vien') + '_' + day() + '.json', o, k = {}, old = d().bu; d().bu = Date.now(); E.save(); k[KEY] = JSON.stringify(S());
      o = JSON.stringify({ kind: 'proskills-backup', v: 1, app: 'Proskills', appVer: 'CDKS ' + W.CDKS_VER, at: Date.now(), mods: { cdks: { title: NM, keys: k, sum: { done: E.doneN(), total: E.TOTAL } } } });
      function ok() { E.say('Đã sao lưu. Bạn gửi tệp này cho chính mình qua Teams hoặc email để giữ thêm một bản nhé.'); if (done) done(); }
      try {
        /* iPhone mở từ màn hình chính không tải tệp về được, nên mở bảng chia sẻ để lưu vào Tệp */
        if (AP.ios) { f = new File([o], n, { type: 'application/json' }); if (W.navigator.canShare && W.navigator.canShare({ files: [f] })) { W.navigator.share({ files: [f] }).then(ok, function () { if (old) d().bu = old; else delete d().bu; E.save(); if (done) done(); }); return; } }
        b = new Blob([o], { type: 'application/json' }); a = D.createElement('a'); a.href = W.URL.createObjectURL(b); a.download = n; D.body.appendChild(a); a.click(); W.setTimeout(function () { W.URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1500); ok();
      } catch (e) { if (old) d().bu = old; else delete d().bu; E.save(); E.say('Máy này chưa cho tải tệp về. Bạn thử mở khóa học bằng Chrome hoặc Safari nhé.'); }
    }
    function pick() {
      var i = D.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.hidden = true; D.body.appendChild(i);
      on(i, 'change', function () { var f = i.files && i.files[0], r; i.parentNode.removeChild(i); if (!f) return; if (f.size > 32 * 1024 * 1024) { E.say('Tệp này quá lớn, không phải tệp sao lưu của khóa.'); return; } r = new FileReader(); r.onload = function () { restore(String(r.result)); }; r.readAsText(f); }); i.click();
    }
    function plain(x) { return !!x && typeof x === 'object' && !(x instanceof Array); }
    function restore(t) {
      var o, s, n; try { o = JSON.parse(t); s = JSON.parse(o.mods.cdks.keys[KEY]); } catch (e) {}
      if (!o || o.kind !== 'proskills-backup' || !plain(s) || s.v !== 1 || typeof s.name !== 'string' || !plain(s.done) || !plain(s.pos) || !plain(s.d)) { E.say('Tệp này không phải bản sao lưu của khóa Career Design cho Kỹ sư.'); return; }
      n = Object.keys(s.done).length;
      ask('Khôi phục bài làm?', '<p>Bản sao lưu của <b>' + esc(s.name) + '</b>' + (+o.at ? ', lúc ' + clk(+o.at) + ' ngày ' + dmy(+o.at) : '') + ', đã qua ' + n + '/' + E.TOTAL + ' ga.</p><p>Bài làm trên máy này đang ở ' + E.doneN() + '/' + E.TOTAL + ' ga, và sẽ được thay bằng bản sao lưu.</p>', [['Khôi phục', 'btn--go', function () {
        s.d.bk = 0; try { W.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { E.say('Máy này không còn chỗ để lưu. Bài làm cũ vẫn được giữ.'); return; }
        W.CDKS_NOSAVE = 1; W.location.reload(); /* từ đây đến lúc mở lại thì không ghi đè bản vừa khôi phục */
      }], ['Để sau', 'btn--soft']]);
    }
    function first() { var k = Object.keys(days()).sort()[0]; return k ? new Date(k).getTime() : Date.now(); }
    function due() { return !hub() && E.doneN() > 0 && Date.now() - (d().bu || first()) >= DUE; }

    /* ---------- học khi không có internet: chữ và hình vẽ đã tải sẵn khi mở khóa, còn ảnh thật thì tải ở đây ---------- */
    var OFF = { n: 0, t: 0, run: 0 };
    function photos() { return W.CDKS_PHOTO.all().map(function (f) { return new W.URL(f, W.location.href).href; }); }
    function offSee() {
      var e = q('.ps-srow[data-k="off"]'), y = OFF.t && OFF.n >= OFF.t; if (!e) return;
      q('.ps-srow__st', e).textContent = !W.caches ? 'Máy này chưa hỗ trợ' : OFF.run ? 'Đang tải ' + OFF.n + '/' + OFF.t : y ? 'Đã sẵn sàng' : 'Chưa tải đủ';
      q('.ps-offbar i', e).style.width = (OFF.t ? Math.round(OFF.n / OFF.t * 100) : 0) + '%'; q('#offb', e).hidden = !W.caches || y || !!OFF.run;
      q('.off__p', e).textContent = y ? 'Khóa học đã được tải về máy này. Bạn học được cả khi không có internet.' : 'Chữ và hình vẽ đã có sẵn trong máy. Bạn tải thêm ảnh thật (khoảng 2 MB) thì học được cả khi không có internet.';
    }
    function offRun(get) {
      if (!W.caches || OFF.run) return; var l = photos(), bad = 0; OFF.t = l.length + 1; OFF.n = 0; OFF.run = get ? 1 : 0;
      Promise.all([W.caches.open('cdkm-1'), W.caches.has('cdks-' + W.CDKS_VER)]).then(function (x) {
        var c = x[0], i = 0; if (x[1]) OFF.n++; else bad = 1;
        function one() { var u = l[i++]; if (!u) return; return c.match(u).then(function (m) { return m || (get ? W.fetch(u).then(function (r) { if (!r.ok) throw 0; return c.put(u, r).then(function () { return 1; }); }) : 0); }).then(function (k) { if (k) OFF.n++; else bad = 1; }, function () { bad = 1; }).then(function () { if (get) offSee(); return one(); }); }
        return Promise.all([one(), one(), one(), one()]);
      }).catch(function () { bad = 1; }).then(function () { OFF.run = 0; offSee(); if (get) E.say(bad ? 'Chưa tải được hết. Bạn thử lại khi có mạng nhé.' : 'Đã tải xong. Bạn học được cả khi không có internet.'); });
    }

    /* ---------- bảng cài đặt ---------- */
    function row(k, i, t, st, b, c) { return '<div class="ps-srow ' + (c || '') + '" data-k="' + k + '"><button type="button" class="ps-srow__h" data-row aria-expanded="false"><span class="ps-srow__ic">' + ic(i) + '</span><b>' + t + '</b><span class="ps-srow__st">' + (st || '') + '</span>' + ic('next', 16) + '</button><div class="ps-srow__b">' + b + '</div></div>'; }
    function fld(k, l, v, mx, ph) { return '<label>' + l + '<input class="ps-inp" data-pf="' + k + '" maxlength="' + mx + '" autocomplete="off" value="' + esc(v) + '" placeholder="' + (ph || '') + '"></label>'; }
    function sb(id, i, t, c) { return '<button type="button" class="btn btn--s ' + (c || '') + '" id="' + id + '">' + ic(i, 16) + t + '</button>'; }
    function who() { return esc(S().name) + (pf().cls ? ', lớp ' + esc(pf().cls) : ''); }
    function bst() { return d().bu ? 'Lần cuối ' + dmy(d().bu).replace(/\/\d+$/, '') : 'Chưa sao lưu'; }
    var PACE = '<p>Mỗi ga học khoảng 20 đến 25 phút. Bạn không cần học hết một ga trong một lần, vì khóa học luôn mở lại đúng trang bạn đang học dở.</p><p>Khóa có 19 ga và đi cùng chương trình trên lớp trong khoảng 3 tháng, nên mỗi tuần học 1 đến 2 ga là vừa.</p>';
    function h() {
      if (hub()) return W.PS.settingsHTML({ ctx: 'module', mod: 'cdks', ver: W.CDKS_VER, pace: { status: '1–2 ga mỗi tuần', body: PACE } });
      var p = pf(), y = d().snd !== 0, g = big(), ins = AP.installed(), fsc = !ins && D.documentElement.requestFullscreen;
      return '<div class="ps-set">' + (due() ? '<section class="ps-backup-warning"><b>Đã hơn 14 ngày bạn chưa sao lưu</b><p>Bạn sao lưu để còn lấy lại được bài làm nếu điện thoại bị hỏng hoặc bị mất nhé.</p>' + sb('bkw', 'save', 'Sao lưu ngay') + '</section>' : '') +
        row('info', 'user', 'Thông tin của bạn', who(), '<div class="ps-form">' + fld('name', 'Tên Shin dùng để gọi bạn', S().name, 24) + fld('n', 'Họ và tên', p.n, 40, 'Ví dụ: Nguyễn Minh An') + '<div class="ps-row2">' + fld('id', 'Mã học viên', p.id, 30) + fld('cls', 'Lớp tiếng Nhật', p.cls, 20) + '</div></div><p>Họ tên, mã học viên và lớp chỉ dùng trong báo cáo bạn gửi cho Thầy Cô.</p>') +
        row('tch', 'people', 'Thầy Cô hướng dẫn', p.t ? esc(p.t) : 'Chưa có', '<div class="ps-form">' + fld('t', 'Tên Thầy Cô hướng dẫn lớp bạn', p.t, 40, 'Ví dụ: Cô Lan') + '</div><p>Tên này được ghi ở đầu báo cáo. Khi chuyển lớp thì bạn đổi lại nhé.</p>') +
        row('pace', 'flame', 'Nhịp học', '1–2 ga mỗi tuần', PACE) +
        '<div class="ps-srow ps-srow--sw"><div class="ps-srow__h"><span class="ps-srow__ic" id="sndi">' + ic(y ? 'sound' : 'mute') + '</span><b>Âm thanh</b><button type="button" class="ps-sw' + (y ? ' on' : '') + '" id="snd" role="switch" aria-checked="' + y + '" aria-label="Âm thanh"><i></i></button></div></div>' +
        '<div class="ps-srow ps-srow--sw"><div class="ps-srow__h"><span class="ps-srow__ic">' + ic('text') + '</span><b>Cỡ chữ</b><span class="ps-seg" role="radiogroup" aria-label="Cỡ chữ">' + [['Vừa', 0], ['Lớn', 1]].map(function (x) { return '<button type="button" role="radio" data-fs="' + x[1] + '" aria-checked="' + (g === !!x[1]) + '">' + x[0] + '</button>'; }).join('') + '</span></div></div>' +
        row('safe', 'shield', 'Sao lưu và khôi phục', bst(), '<p>Bài làm chỉ được lưu trên máy này. Bạn bấm Sao lưu để tải về một tệp chứa toàn bộ bài làm. Khi đổi máy hoặc lỡ xóa dữ liệu trình duyệt, bạn bấm Khôi phục rồi chọn lại tệp đó.</p><div class="ps-btnrow">' + sb('bku', 'save', 'Sao lưu') + sb('bkr', 'upload', 'Khôi phục', 'btn--soft') + '</div><p><b>Nên giữ thêm một bản:</b> bạn gửi tệp vừa tải cho chính mình qua Teams hoặc email.</p>') +
        row('app', 'phone', 'Cài khóa học lên điện thoại', ins ? 'Đã cài' : '', (ins ? '<p>Bạn đang mở khóa học từ ứng dụng đã cài.</p>' : (AP.canAsk() || fsc ? '<div class="ps-btnrow">' + (AP.canAsk() ? sb('appb', 'save', 'Cài ứng dụng') : '') + (fsc ? sb('fsb', 'expand', 'Toàn màn hình', 'btn--soft') : '') + '</div>' : '') + '<p><b>iPhone:</b> bạn mở bằng Safari, bấm nút Chia sẻ, rồi chọn “Thêm vào MH chính”.</p><p><b>Android:</b> bạn mở bằng Chrome, bấm nút ⋮, rồi chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.</p>')) +
        row('off', 'check', 'Học khi không có internet', '', '<p class="off__p"></p><span class="ps-offbar"><i></i></span><div class="ps-btnrow">' + sb('offb', 'save', 'Tải về máy ngay') + '</div><p>Clip và các trang web khác vẫn cần internet.</p>') +
        row('reset', 'trash', 'Xóa bài làm của khóa này', '', '<p>Bài làm, con dấu và ghi chú trên máy này sẽ bị xóa để bạn học lại từ đầu. Thông tin của bạn vẫn được giữ.</p><div class="ps-btnrow">' + sb('wipe', 'trash', 'Xóa bài làm', 'btn--del') + '</div>', 'ps-srow--danger') +
        '<p class="ps-ver">' + NM + ', bản ' + W.CDKS_VER + '<br>Cập nhật lúc ' + W.CDKS_AT + '</p></div>';
    }
    /* o.wipe(): engine.js xóa bài rồi về bản đồ; o.redraw(): vẽ lại Sổ tay */
    function w(r, o) {
      if (!r) return; if (hub()) { W.PS.wireSettings(r, { ctx: 'module', mod: 'cdks', onChange: function () {} }); return; }
      function st(k, t) { q('.ps-srow[data-k="' + k + '"] .ps-srow__st', r).innerHTML = t; }
      function full() { var e = q('.ps-backup-warning', r); if (e) e.parentNode.removeChild(e); st('safe', bst()); }
      on(r, 'click', function (e) {
        var b = e.target.closest('[data-row]'), x, y; if (!b) return; x = b.parentNode; y = !x.classList.contains('open');
        [].forEach.call(r.querySelectorAll('.ps-srow.open'), function (z) { z.classList.remove('open'); q('.ps-srow__h', z).setAttribute('aria-expanded', 'false'); });
        if (y) { x.classList.add('open'); b.setAttribute('aria-expanded', 'true'); y = x.getBoundingClientRect(); if (y.top < 8 || y.bottom > W.innerHeight) x.scrollIntoView({ block: y.height > W.innerHeight - 40 || y.top < 8 ? 'start' : 'end', behavior: E.RM ? 'auto' : 'smooth' }); }
      });
      on(r, 'change', function (e) {
        var k = e.target.getAttribute && e.target.getAttribute('data-pf'), v; if (!k) return; v = e.target.value.trim();
        if (k === 'name') { if (!v) { e.target.value = S().name; E.say('Bạn gõ tên để Shin biết cách gọi nhé.'); return; } S().name = v; } else { v = v.replace(/\s+/g, ' '); (d().hv = d().hv || {})[k] = v; }
        E.save(); st('info', who()); st('tch', pf().t ? esc(pf().t) : 'Chưa có'); E.say('Đã lưu.');
      });
      on(q('#snd', r), 'click', function () { var y = d().snd === 0; d().snd = +y; E.save(); this.classList.toggle('on', y); this.setAttribute('aria-checked', y); q('#sndi', r).innerHTML = ic(y ? 'sound' : 'mute'); if (y) E.snd('chime'); });
      [].forEach.call(r.querySelectorAll('[data-fs]'), function (b) { on(b, 'click', function () { d().fs = +b.getAttribute('data-fs'); E.save(); font(); [].forEach.call(r.querySelectorAll('[data-fs]'), function (z) { z.setAttribute('aria-checked', z === b); }); }); });
      on(q('#bkw', r), 'click', function () { backup(full); }); on(q('#bku', r), 'click', function () { backup(full); }); on(q('#bkr', r), 'click', pick);
      on(q('#appb', r), 'click', function () { AP.install(function (ok) { if (ok) E.say('Đang cài. Lát nữa, bạn mở khóa học từ màn hình chính nhé.'); o.redraw(); }); });
      on(q('#fsb', r), 'click', function () { if (D.fullscreenElement) D.exitFullscreen(); else D.documentElement.requestFullscreen().catch(function () {}); });
      on(q('#offb', r), 'click', function () { offRun(1); offSee(); });
      on(q('#wipe', r), 'click', function () {
        ask('Xóa bài làm?', '<p>Bạn sẽ học lại từ ga 1. Đã xóa thì không lấy lại được, trừ khi bạn có tệp sao lưu.</p>', [['Sao lưu trước', 'btn--soft', function () { backup(full); }, 1], ['Xóa và học lại từ đầu', 'btn--del', o.wipe], ['Thôi', 'btn--link']]);
      });
      offRun(0); offSee();
    }
    /* thông tin học viên cho báo cáo */
    function me() { var p = pf(); return [p.n || S().name || '', p.cls ? 'lớp ' + p.cls : '', p.id ? 'mã học viên ' + p.id : ''].filter(Boolean).join(', '); }
    R = { ic: ic, h: h, w: w, font: font, mins: mins, streak: streak, due: due, me: me, bst: bst, days: days, mark: mark, hub: hub, dmy: dmy, clk: clk };
    return R;
  };
})(window, document);
