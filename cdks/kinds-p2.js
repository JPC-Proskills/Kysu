/* =========================================================
   CDKS · CÁC KIỂU MÀN CỦA PHẦN 2 (kinds-p2.js), ga 6 đến 9 — ES5, nạp trước engine.js.
   engine.js gọi CDKS_MORE(E) và nhận thêm kiểu màn; E là các hàm dùng chung của bộ máy.
   Mỗi kiểu: { h: vẽ, w: gắn thao tác, ok: đã làm xong chưa, val: chữ để hiện trong Sổ }.
   Bài lưu: duelA, duelB (12 cặp) · top (4 điều, bỏ 1, thứ tự 3 điều) · price · sign6 · match · cover · mirror · clash · plan (mốc → năm) · slip · judge · pace · goal.
   ========================================================= */
(function (W) {
  'use strict';
  W.CDKS_MORE = function (E) {
    var A = E.A, K = {}, esc = E.esc, q = E.q, qa = E.qa, on = E.on, each = E.each, head = E.head, btn = E.btn, shinSay = E.shinSay, P2 = W.CDKS_P2;
    function d() { return E.S().d; }
    function get(s) { return d()[s.key] || (d()[s.key] = {}); }
    function redo() { E.save(); E.draw(1); }
    function V(k) { return P2.values[k]; }
    function top3() { var t = d().top; return t && t.o && t.cut ? t.o : []; }
    function area(l, v, ph, k) { return '<label class="fl">' + esc(l) + '<textarea rows="2" maxlength="220"' + (k ? ' data-k="' + k + '"' : '') + ' placeholder="' + esc(ph || '') + '">' + esc(v) + '</textarea></label>'; }
    function typing(o, k) { each('textarea', 'input', function (t) { o[t.getAttribute('data-k') || k] = t.value; E.save(); E.nav(); }); }

    /* ================= ga 6 ================= */
    /* so từng cặp: mỗi nhóm 4 điều, đủ 6 cặp; tìm chỗ lựa chọn đi vòng (A hơn B, B hơn C, C hơn A) */
    function wins(s, r) { var w = {}; s.g.forEach(function (v) { w[v] = 0; }); s.pairs.forEach(function (p, i) { if (r[i] != null) w[p[r[i]].v]++; }); return w; }
    function beat(s, r, a, b) { var k = -1; s.pairs.forEach(function (p, i) { if ((p[0].v === a && p[1].v === b) || (p[0].v === b && p[1].v === a)) k = i; }); return k < 0 || r[k] == null ? null : { i: k, w: s.pairs[k][r[k]].v }; }
    function order(s, r) { var w = wins(s, r); return s.g.slice().sort(function (a, b) { var x = beat(s, r, a, b); return w[b] - w[a] || (x && x.w === a ? -1 : 1); }); }
    function loop(s, r) { var g = s.g, i, j, k, o; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) for (k = 0; k < 4; k++) if (i !== j && j !== k && i !== k) { o = [beat(s, r, g[i], g[j]), beat(s, r, g[j], g[k]), beat(s, r, g[k], g[i])]; if (o[0] && o[1] && o[2] && o[0].w === g[i] && o[1].w === g[j] && o[2].w === g[k]) return { v: [g[i], g[j], g[k]], i: o[2].i }; } return null; }
    K.duel = {
      h: function (s) {
        var x = get(s), r = x.r || (x.r = []), n = 0, w, p, l; while (n < s.pairs.length && r[n] != null) n++; w = wins(s, r); p = s.pairs[n];
        var bars = '<div class="dl__b">' + s.g.map(function (v) { return '<div>' + A.pic(V(v).pic, 30) + '<b>' + esc(V(v).t) + '</b><i>' + [1, 2, 3].map(function (k) { return '<u' + (k <= w[v] ? ' class="on"' : '') + '></u>'; }).join('') + '</i></div>'; }).join('') + '</div>';
        if (p) return head(s) + '<div class="dl" id="dl"><small class="dl__n">Cặp ' + (n + 1) + ' trên ' + s.pairs.length + '. Hai công ty giống nhau, chỉ khác điều này.</small><div class="dl__p">' + p.map(function (c, i) { return '<button type="button" class="dlc" data-i="' + i + '">' + A.scene(V(c.v).bg, V(c.v).sc).replace('0 0 320 150', '12 0 236 150') + '<b>' + esc(V(c.v).t) + '</b><span>' + esc(c.t) + '</span></button>'; }).join('<em>hay</em>') + '</div></div>' + bars + (n ? btn('un', 'Chọn lại cặp trước', 'btn--link') : '');
        l = loop(s, r); w = order(s, r);
        return head({ h: s.end }) + bars + shinSay('Nhóm này bạn giữ lại ' + V(w[0]).t + ' và ' + V(w[1]).t + '.', 'proud') +
          (l ? '<div class="qbox" id="lp"><small>Có một chỗ đi vòng</small><p>Bạn chọn ' + esc(V(l.v[0]).t) + ' hơn ' + esc(V(l.v[1]).t) + ', ' + esc(V(l.v[1]).t) + ' hơn ' + esc(V(l.v[2]).t) + ', rồi lại chọn ' + esc(V(l.v[2]).t) + ' hơn ' + esc(V(l.v[0]).t) + '. Chuyện này hay gặp khi các điều gần ngang nhau.</p></div>' + btn('rl', 'Xem lại cặp ' + esc(V(l.v[2]).t) + ' và ' + esc(V(l.v[0]).t), 'btn--soft') : '') + btn('ra', 'So lại từ đầu', 'btn--link');
      },
      w: function (s) {
        var x = get(s), r = x.r, n = 0; while (n < s.pairs.length && r[n] != null) n++;
        function clr() { d().top = null; d().price = null; }
        each('.dlc', 'click', function (b) { r[n] = +b.getAttribute('data-i'); clr(); b.classList.add('win'); E.save(); W.setTimeout(function () { if (b.isConnected) redo(); }, E.RM ? 0 : 260); });
        on(q('#un'), 'click', function () { r[n - 1] = null; clr(); redo(); });
        on(q('#rl'), 'click', function () { r[loop(s, r).i] = null; clr(); redo(); });
        on(q('#ra'), 'click', function () { x.r = []; clr(); redo(); });
      },
      ok: function (s) { var r = get(s).r || []; return s.pairs.every(function (p, i) { return r[i] != null; }); }
    };

    /* còn 4 điều: bỏ 1, rồi xếp thứ tự 3 điều còn lại */
    K.cut4 = {
      four: function (s) { var l = []; s.from.forEach(function (k) { var st = E.stepOf(6, k), r = (d()[k] || {}).r || []; l = l.concat(order(st, r).slice(0, 2)); }); return l; },
      h: function (s) {
        var t = d().top, me = this; if (!t) t = d().top = { l: me.four(s) };
        if (!t.cut) return head(s) + '<div class="ct">' + t.l.map(function (v) { return '<button type="button" class="ctc" data-v="' + v + '" aria-pressed="' + (E.U().c === v) + '">' + A.pic(V(v).pic, 52) + '<b>' + esc(V(v).t) + '</b></button>'; }).join('') + '</div>' + (E.U().c ? '<div class="det" id="det"><b class="det__t">Nếu bỏ ' + esc(V(E.U().c).t) + '</b><p>Bạn chấp nhận: ' + esc(V(E.U().c).loss) + '.</p>' + btn('cx', 'Bỏ điều này', 'btn--soft') + '</div>' : '');
        return head({ h: s.h2, p: s.p2 }) + '<ol class="rk3">' + t.o.map(function (v, i) { return '<li><i>' + (i + 1) + '</i>' + A.pic(V(v).pic, 44) + '<b>' + esc(V(v).t) + '</b><span><button type="button" data-u="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="Đưa ' + esc(V(v).t) + ' lên">▲</button><button type="button" data-w="' + i + '"' + (i < 2 ? '' : ' disabled') + ' aria-label="Đưa ' + esc(V(v).t) + ' xuống">▼</button></span></li>'; }).join('') + '</ol><p class="ctx">' + A.pic(V(t.cut).pic, 30) + 'Đã bỏ: ' + esc(V(t.cut).t) + ' ' + btn('cb', 'Chọn lại', 'btn--link') + '</p>' + area('Vì sao bạn bỏ được ' + V(t.cut).t + '?', t.w, 'Ví dụ: Mình còn trẻ, vài năm đầu thiếu điều này vẫn chịu được.');
      },
      w: function (s) {
        var t = d().top; function sw(i) { var x = t.o[i]; t.o[i] = t.o[i + 1]; t.o[i + 1] = x; redo(); }
        each('.ctc', 'click', function (b) { E.U().c = b.getAttribute('data-v'); E.draw(1); E.show('#det'); });
        on(q('#cx'), 'click', function () { t.cut = E.U().c; t.o = t.l.filter(function (v) { return v !== t.cut; }); d().price = null; redo(); });
        on(q('#cb'), 'click', function () { t.cut = null; t.o = null; d().price = null; redo(); });
        each('[data-u]', 'click', function (b) { sw(+b.getAttribute('data-u') - 1); }); each('[data-w]', 'click', function (b) { sw(+b.getAttribute('data-w')); });
        typing(t, 'w');
      },
      ok: function () { var t = d().top || {}; return t.cut && (t.w || '').trim(); },
      val: function (s, t) { return t.o ? t.o.map(function (v, i) { return (i + 1) + '. ' + V(v).t; }).join('\n') + '\nĐã bỏ: ' + V(t.cut).t + (t.w ? '. Vì: ' + t.w : '') : ''; }
    };

    /* mỗi điều đáng giá bao nhiêu: kéo đến mức bạn bắt đầu đồng ý đổi */
    K.price = {
      mx: 11,
      lab: function (v, n) { return n >= this.mx ? 'Bao nhiêu cũng không đổi' : v === 'tien' ? 'Bớt ' + n + ' giờ làm mỗi tuần thì mình đồng ý' : 'Thêm ' + n + ' man mỗi tháng thì mình đồng ý'; },
      pile: function (n, v) { var h = '', i; for (i = 0; i < Math.min(n, 10); i++) h += '<ellipse cx="' + (24 + (i % 5) * 32) + '" cy="' + (i < 5 ? 44 : 32) + '" rx="14" ry="6" fill="' + (v === 'tien' ? '#BFD1F7" stroke="#2C5BC4' : '#FFC93C" stroke="#D99A0B') + '" stroke-width="2"/>'; return '<svg viewBox="0 0 176 56" aria-hidden="true">' + (n >= this.mx ? '<rect x="4" y="8" width="168" height="42" rx="10" fill="#E3F5EA" stroke="#1E9E5A" stroke-width="2"/><path d="M76 29l8 8 16-17" fill="none" stroke="#1E9E5A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' : h) + '</svg>'; },
      say: function (o, x) {
        var a = this, i, j, lo = o.filter(function (v) { return x[v] <= 3; })[0];
        for (i = 0; i < 3; i++) for (j = i + 1; j < 3; j++) if (o[i] !== 'tien' && o[j] !== 'tien' && x[o[j]] > x[o[i]] + 1) return { t: 'Bạn xếp ' + V(o[i]).t + ' trên ' + V(o[j]).t + ', nhưng lại đòi nhiều hơn mới chịu bỏ ' + V(o[j]).t + '. Bạn đổi thứ tự hay giữ nguyên?', sw: 1 };
        if (o.every(function (v) { return x[v] >= a.mx; })) return { t: 'Cả ba điều bạn đều không đổi. Khi hai điều đụng nhau, bạn vẫn sẽ phải chọn. Lúc đó bạn dùng thứ tự ở màn trước.' };
        if (lo) return { t: 'Với ' + V(lo).t + ', chỉ cần ' + (lo === 'tien' ? 'bớt ' : 'thêm ') + x[lo] + (lo === 'tien' ? ' giờ làm mỗi tuần' : ' man mỗi tháng') + ' là bạn đồng ý bỏ. Vậy điều này có thật sự nằm trong 3 điều đầu không?' };
        return { t: 'Thứ tự và mức đổi của bạn khớp nhau. Khi đọc một lời mời, bạn so mức chênh lương với các con số này.' };
      },
      h: function (s) {
        var o = top3(), x = d()[s.key], me = this, all, r; if (!o.length) return head(s) + shinSay('Bạn chọn 3 điều ở màn trước rồi quay lại đây nhé.');
        if (!x) x = d()[s.key] = {}; all = o.every(function (v) { return x[v] != null; }); r = all && this.say(o, x);
        return head(s) + o.map(function (v, i) { return '<div class="prc" data-v="' + v + '"><div class="prc__h">' + A.pic(V(v).pic, 44) + '<p><small>Bỏ ' + esc(V(v).t) + '</small><b>' + esc(V(v).loss) + '</b></p></div><div class="prc__p">' + me.pile(x[v] || 0, v) + '</div><input type="range" min="1" max="' + me.mx + '" step="1" value="' + (x[v] || 1) + '" aria-label="Mức đổi cho ' + esc(V(v).t) + '"><p class="prc__l' + (x[v] == null ? ' off' : '') + '">' + (x[v] == null ? 'Kéo đến mức bạn bắt đầu đồng ý' : me.lab(v, x[v])) + '</p></div>'; }).join('') +
          '<div id="pr">' + (r ? shinSay(r.t, r.sw ? 'curious' : 'proud') + (r.sw ? btn('sw', 'Xếp lại theo mức đổi này', 'btn--soft') : '') : '') + '</div>';
      },
      w: function (s) {
        var x = d()[s.key], me = this, o = top3();
        each('.prc input', 'input', function (b) { var p = b.parentNode, v = p.getAttribute('data-v'); x[v] = +b.value; q('.prc__p', p).innerHTML = me.pile(x[v], v); var l = q('.prc__l', p); l.textContent = me.lab(v, x[v]); l.classList.remove('off'); E.save(); E.nav(); });
        each('.prc input', 'change', function () { if (o.every(function (v) { return x[v] != null; })) E.draw(1); });
        on(q('#sw'), 'click', function () { d().top.o = o.slice().sort(function (a, b) { return x[b] - x[a]; }); redo(); });
      },
      ok: function (s) { var x = d()[s.key] || {}, o = top3(); return o.length && o.every(function (v) { return x[v] != null; }); },
      val: function (s, x) { var me = this; return top3().map(function (v) { return x[v] == null ? '' : V(v).t + ': ' + me.lab(v, x[v]).toLowerCase(); }).filter(Boolean).join('\n'); }
    };

    /* nhìn vào đâu để biết công ty có điều này */
    K.sign3 = {
      h: function (s) {
        var x = get(s), o = top3(), n = 0; while (n < o.length && x[o[n]] != null) n++;
        return head(s) + o.map(function (v, i) {
          var g = V(v), c = x[v]; if (i > n) return '';
          return '<section class="sg"><header>' + A.pic(g.pic, 40) + '<b>' + esc(g.t) + '</b></header><div class="opts opts--1">' + g.sign.map(function (z, k) { return '<button type="button" class="opt opt--q' + (c == null ? '' : z[2] ? ' yes' : k === c ? ' non' : ' oth') + '" data-v="' + v + '" data-i="' + k + '"' + (c == null ? '' : ' disabled') + '>' + (c != null && (z[2] || k === c) ? '<small class="mk">' + (z[2] ? (k === c ? 'Bạn chọn đúng' : 'Nên xem chỗ này') : 'Bạn chọn') + '</small>' : '') + '<b>' + esc(z[0]) + '</b>' + (c == null ? '' : '<span>' + esc(z[1]) + '</span>') + '</button>'; }).join('') + '</div>' + (c == null ? '' : '<div class="qa"><small class="lab">Câu để hỏi công ty</small>' + E.jpH(g.ask) + '</div>') + '</section>';
        }).join('') + (n >= o.length && n ? shinSay(s.after, 'proud') : '');
      },
      w: function (s) { var x = get(s); each('.sg .opt', 'click', function (b) { x[b.getAttribute('data-v')] = +b.getAttribute('data-i'); redo(); E.show('.sg:last-of-type'); }); },
      ok: function (s) { var x = get(s), o = top3(); return o.length && o.every(function (v) { return x[v] != null; }); },
      val: function () { return top3().map(function (v) { return V(v).ask.ja + '\n' + V(v).ask.vi; }).join('\n'); }
    };

    /* đặt 3 điều cạnh hai lý do và công ty đã chọn ở ga 1 */
    K.recall = {
      h: function (s) {
        var x = get(s), o = top3(), y = d().why || [], st = E.stepOf(1, 'why'), c = (d().offer1 || {}).v, hit = y.filter(function (v) { return (P2.why[v] || []).some(function (z) { return o.indexOf(z) >= 0; }); }), t;
        t = !y.length ? 'Bạn chưa làm ga 1, nên màn này chưa có gì để so. Bạn vẫn viết được câu bên dưới.' : hit.length === y.length ? 'Hai lý do ở ga 1 đều khớp với 3 điều hôm nay. Bạn khá chắc về điều mình muốn.' : hit.length ? 'Có một lý do khớp, một lý do không còn thấy trong 3 điều hôm nay. Bạn nghĩ vì sao?' : 'Hai lý do ở ga 1 và 3 điều hôm nay khác nhau. Không sao, nhưng bạn nên biết vì sao.';
        if (c && P2.offer1[c]) t += ' Ở ga 1 bạn chọn công ty ' + c + '. ' + P2.offer1[c][o.some(function (v) { return P2.offer1[c][2].indexOf(v) >= 0; }) ? 0 : 1];
        function li(v, pic, tt, m) { return '<li class="' + (m ? 'on' : '') + '">' + A.pic(pic, 36) + '<b>' + esc(tt) + '</b></li>'; }
        return head(s) + '<div class="rc"><div><small>Ga 1, lý do đi Nhật</small><ul>' + (y.length ? y.map(function (v) { var z = E.find(st.opts, v); return li(v, z.pic, v === 'khac' ? (d().whyOwn || z.t) : z.t, hit.indexOf(v) >= 0); }).join('') : '<li><b>Chưa có</b></li>') + '</ul></div><div><small>Hôm nay, 3 điều</small><ul>' + o.map(function (v) { return li(v, V(v).pic, V(v).t, y.some(function (z) { return (P2.why[z] || []).indexOf(v) >= 0; })); }).join('') + '</ul></div></div>' + shinSay(t, 'curious') + area(s.l, x.w, s.ph, 'w');
      },
      w: function (s) { typing(get(s)); }, ok: function (s) { return (get(s).w || '').trim(); }, val: function (s, x) { return x.w || ''; }
    };

    /* ================= ga 7 ================= */
    /* ghép người với công việc nhiều năm sau, đúng thì hiện con đường của người đó */
    K.match = {
      h: function (s) {
        var x = get(s), u = E.U(), a = u.a, dn = x.d || (x.d = []), left = s.who.filter(function (w, i) { return dn.indexOf(i) < 0; });
        return head(s) + dn.map(function (i) { var w = s.who[i]; return '<article class="mtc mtc--ok"><header>' + A.pic(w.pic, 40) + '<p><b>' + esc(w.n) + '</b><small>' + esc(w.r) + '</small></p></header><ol>' + w.p.map(function (z) { return '<li><i>' + esc(z[0]) + '</i><span>' + esc(z[1]) + '</span></li>'; }).join('') + '</ol></article>'; }).join('') +
          (left.length ? '<p class="lt">Lúc mới sang Nhật</p><div class="mtl">' + s.who.map(function (w, i) { return dn.indexOf(i) >= 0 ? '' : '<button type="button" class="mts1" data-a="' + i + '" aria-pressed="' + (a === i) + '">' + A.pic(w.pic, 40) + '<span><b>' + esc(w.n) + '</b><small>' + esc(w.s) + '</small></span></button>'; }).join('') + '</div><p class="lt" id="mr">Nhiều năm sau' + (a == null ? '' : ': chọn cho ' + esc(s.who[a].n.replace(/^A/, 'a'))) + '</p><div class="mtr">' + s.ord.map(function (i) { return dn.indexOf(i) >= 0 ? '' : '<button type="button" class="mte' + (u.bad === i ? ' bad' : '') + '" data-b="' + i + '">' + A.pic(s.who[i].ep, 36) + '<b>' + esc(s.who[i].e) + '</b></button>'; }).join('') + '</div>' + (u.bad != null ? '<div class="qbox qbox--n"><p>' + esc(s.who[u.ba].no) + '</p></div>' : '') : shinSay(s.after, 'proud'));
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('[data-a]', 'click', function (b) { u.a = +b.getAttribute('data-a'); u.bad = null; E.draw(1); E.show('.mtr'); });
        each('[data-b]', 'click', function (b) { var i = +b.getAttribute('data-b'); if (u.a == null) { E.say('Bạn chọn một người ở trên trước nhé.'); return; } if (i === u.a) { x.d.push(i); u.a = u.bad = null; redo(); var c = qa('.mtc'); c[c.length - 1].scrollIntoView({ block: 'center', behavior: 'smooth' }); } else { u.bad = i; u.ba = u.a; E.draw(1); E.show('.qbox--n'); } });
      },
      ok: function (s) { return (get(s).d || []).length === s.who.length; }
    };

    /* bìa tạp chí: một bố cục dùng chung cho hình trên màn (SVG) và ảnh lưu về (canvas) */
    var F = '"Be Vietnam Pro",sans-serif', MC = document.createElement('canvas').getContext('2d');
    function lines(t, sz, wt, w, mx) { var l = [], c = ''; MC.font = wt + ' ' + sz + 'px ' + F; t.split(/\s+/).forEach(function (k) { if (c && MC.measureText(c + ' ' + k).width > w) { l.push(c); c = k; } else c = c ? c + ' ' + k : k; }); if (c) l.push(c); return l.slice(0, mx); }
    function yr10() { return new Date().getFullYear() + 10; }
    function role(s, c) { return c.r === 'own' ? { t: (c.ro || '').trim() || 'Vị trí bạn tự viết', pic: 'pen' } : E.find(s.roles, c.r) || s.roles[0]; }
    function layout(s, c) {
      var co = s.colors[c.c || 0], pl = E.find(s.places, c.p) || s.places[0], r = role(s, c), t = [], y = 256, hl = (c.h || '').trim() || s.heads[0], o = top3();
      function T(x, y, z, w, f, tx, a) { t.push({ x: x, y: y, z: z, w: w, f: f, t: tx, a: a || 'start' }); }
      T(16, 50, 42, 800, '#fff', 'KỸ SƯ'); T(284, 34, 20, 800, co[1], String(yr10()), 'end'); T(284, 50, 10.5, 600, '#fff', 'Số đặc biệt', 'end');
      lines(hl, 23, 800, 268, 3).forEach(function (k) { T(16, y, 23, 800, '#fff', k); y += 27; });
      T(16, y + 1, 13, 700, co[1], E.S().name || 'Bạn'); lines(r.t, 12.5, 500, 268, 1).forEach(function (k) { T(16, y + 18, 12.5, 500, '#fff', k); });
      T(16, 384, 34, 800, co[1], String(c.n || 1)); MC.font = '800 34px ' + F; T(24 + MC.measureText(String(c.n || 1)).width, 384, 12.5, 600, '#fff', c.u || s.units[0]);
      if (o.length) T(284, 384, 11, 600, '#fff', o.slice(0, 2).map(function (v) { return V(v).t; }).join(', '), 'end');
      return { t: t, art: '<rect width="300" height="400" fill="' + co[0] + '"/>' + A.scene(pl.bg, pl.sc).replace('<svg class="scene"', '<svg x="0" y="64" width="300" height="141"') + '<circle cx="252" cy="196" r="33" fill="' + co[1] + '"/><circle cx="252" cy="196" r="29" fill="#fff"/><svg x="232" y="176" width="40" height="40" viewBox="0 0 64 64">' + (A.PIC[r.pic] || '') + '</svg>' };
    }
    function coverSVG(s, c, cl) { var l = layout(s, c); return '<svg class="cv ' + (cl || '') + '" viewBox="0 0 300 400" role="img" aria-label="Trang bìa của bạn">' + l.art + l.t.map(function (x) { return '<text x="' + x.x + '" y="' + x.y + '" font-size="' + x.z + '" font-weight="' + x.w + '" fill="' + x.f + '" text-anchor="' + x.a + '">' + esc(x.t) + '</text>'; }).join('') + '</svg>'; }
    function coverPNG(s, c, cb) {
      var l = layout(s, c), im = new Image(), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = 900; cv.height = 1200;
      im.onload = function () { g.drawImage(im, 0, 0, 900, 1200); g.scale(3, 3); l.t.forEach(function (x) { g.fillStyle = x.f; g.font = x.w + ' ' + x.z + 'px ' + F; g.textAlign = x.a === 'end' ? 'right' : 'left'; g.fillText(x.t, x.x, x.y); }); cb(cv.toDataURL('image/png')); };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 300 400">' + l.art + '</svg>');
    }
    K.cover = {
      h: function (s) {
        var c = get(s), t = E.U().t || 'p'; if (c.c == null) { c.c = 0; c.n = 1; }
        var tabs = [['p', 'Nơi làm'], ['r', 'Vị trí'], ['h', 'Tít lớn'], ['n', 'Con số'], ['c', 'Màu']], has = { p: c.p, r: c.r && (c.r !== 'own' || (c.ro || '').trim()), h: (c.h || '').trim(), n: c.u, c: 1 }, b = '';
        if (t === 'p') b = '<div class="cvg">' + s.places.map(function (x) { return '<button type="button" class="cvp" data-p="' + x.v + '" aria-pressed="' + (c.p === x.v) + '">' + A.scene(x.bg, x.sc) + '<b>' + esc(x.t) + '</b></button>'; }).join('') + '</div>';
        if (t === 'r') b = '<div class="cvg cvg--r">' + s.roles.concat([{ v: 'own', t: 'Tự viết', pic: 'pen' }]).map(function (x) { return '<button type="button" class="opt opt--i" data-r="' + x.v + '" aria-pressed="' + (c.r === x.v) + '">' + A.pic(x.pic, 36) + '<span>' + esc(x.t) + '</span></button>'; }).join('') + '</div>' + (c.r === 'own' ? '<label class="fl">Công việc của bạn năm ' + yr10() + '<input type="text" maxlength="34" data-t="ro" value="' + esc(c.ro) + '"></label>' : '');
        if (t === 'h') b = '<label class="fl">Tít lớn, viết về bạn<input type="text" maxlength="52" data-t="h" value="' + esc(c.h) + '" placeholder="Viết hoặc chọn một câu bên dưới"></label><div class="sug">' + s.heads.map(function (x, i) { return '<button type="button" data-h="' + i + '">' + esc(x) + '</button>'; }).join('') + '</div>';
        if (t === 'n') b = '<div class="stp2"><button type="button" data-n="-1" aria-label="Bớt">−</button><input type="number" inputmode="numeric" min="1" max="999" value="' + c.n + '" data-num aria-label="Con số"><button type="button" data-n="1" aria-label="Thêm">+</button></div><div class="sug sug--u">' + s.units.map(function (x) { return '<button type="button" data-un="' + esc(x) + '" aria-pressed="' + (c.u === x) + '">' + esc(x) + '</button>'; }).join('') + '</div>';
        if (t === 'c') b = '<div class="cvc">' + s.colors.map(function (x, i) { return '<button type="button" data-c="' + i + '" aria-pressed="' + (c.c === i) + '" aria-label="' + esc(x[2]) + '" style="background:' + x[0] + '"><i style="background:' + x[1] + '"></i></button>'; }).join('') + '</div>';
        return head(s) + '<div class="cvw">' + coverSVG(s, c) + '</div><div class="cvt" role="group" aria-label="Phần của trang bìa">' + tabs.map(function (x) { return '<button type="button" data-tb="' + x[0] + '" aria-pressed="' + (t === x[0]) + '">' + (has[x[0]] ? A.ic('check', 13) : '') + x[1] + '</button>'; }).join('') + '</div><div class="cvb">' + b + '</div>' + (this.ok(s) ? btn('im', 'Tạo ảnh để lưu', 'btn--soft') + '<div id="io"></div>' : '');
      },
      w: function (s) {
        var c = get(s), u = E.U(); function rf() { q('.cvw').innerHTML = coverSVG(s, c); E.save(); E.nav(); }
        each('[data-tb]', 'click', function (b) { u.t = b.getAttribute('data-tb'); E.draw(1); });
        each('[data-p]', 'click', function (b) { c.p = b.getAttribute('data-p'); redo(); }); each('[data-r]', 'click', function (b) { c.r = b.getAttribute('data-r'); redo(); });
        each('[data-t]', 'input', function (b) { c[b.getAttribute('data-t')] = b.value; rf(); });
        each('[data-h]', 'click', function (b) { c.h = s.heads[+b.getAttribute('data-h')]; redo(); });
        each('[data-n]', 'click', function (b) { c.n = Math.max(1, Math.min(999, c.n + +b.getAttribute('data-n'))); q('[data-num]').value = c.n; rf(); });
        each('[data-num]', 'input', function (b) { var v = parseInt(b.value, 10); if (v > 0) { c.n = Math.min(999, v); rf(); } });
        each('[data-un]', 'click', function (b) { c.u = b.getAttribute('data-un'); redo(); }); each('[data-c]', 'click', function (b) { c.c = +b.getAttribute('data-c'); redo(); });
        on(q('#im'), 'click', function () { coverPNG(s, c, function (p) { var o = q('#io'); if (!o) return; o.innerHTML = '<img class="cardimg" alt="Trang bìa của bạn" src="' + p + '"><a class="btn btn--soft" download="trang-bia-' + yr10() + '.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); }); });
      },
      ok: function (s) { var c = get(s); return c.p && c.r && (c.r !== 'own' || (c.ro || '').trim()) && (c.h || '').trim() && c.u; },
      val: function (s, c) { return c.h ? c.h + '\n' + role(s, c).t + '\n' + c.n + ' ' + (c.u || '') : ''; }
    };

    /* ba điều ở ga 6 có trên trang bìa không */
    K.mirror = {
      h: function (s) {
        var x = get(s), o = top3(), cs = E.stepOf(7, 'cover'), c = d().cover || {}, no;
        if (!o.length) return head(s) + '<div class="cvw cvw--s">' + coverSVG(cs, c) + '</div>' + shinSay('Bạn chưa chọn 3 điều quan trọng ở ga 6. Bạn làm ga 6 rồi quay lại màn này nhé. Bây giờ bạn vẫn đi tiếp được.') + '<a class="btn btn--soft" href="#/ga/6">Đến ga 6</a>';
        no = o.filter(function (v) { return x[v] === 0; });
        return head(s) + '<div class="mr"><div class="cvw cvw--s">' + coverSVG(cs, c) + '</div><div class="mr__l">' + o.map(function (v) { return '<div>' + A.pic(V(v).pic, 34) + '<b>' + esc(V(v).t) + '</b><span><button type="button" data-v="' + v + '" data-o="1" aria-pressed="' + (x[v] === 1) + '">Có</button><button type="button" data-v="' + v + '" data-o="0" aria-pressed="' + (x[v] === 0) + '">Chưa</button></span></div>'; }).join('') + '</div></div>' +
          (o.some(function (v) { return x[v] == null; }) ? '' : no.length ? '<div class="qbox" id="mq"><small>Trang bìa chưa có ' + esc(no.map(function (v) { return V(v).t; }).join(', ')) + '</small><p>Có thể trang bìa chưa đúng với bạn. Cũng có thể điều đó chưa thật sự quan trọng. Bạn thấy là trường hợp nào?</p></div><a class="btn btn--soft" href="#/7/3">Sửa trang bìa</a>' + area('Nếu giữ nguyên, vì sao?', x.w, 'Ví dụ: Mười năm sau mình vẫn cần thời gian cho gia đình, chỉ là bìa báo không ghi.', 'w') : shinSay('Trang bìa có đủ 3 điều của bạn. Đây là bản để so khi bạn lập kế hoạch 5 năm ở ga 8.', 'proud'));
      },
      w: function (s) { var x = get(s); each('[data-o]', 'click', function (b) { x[b.getAttribute('data-v')] = +b.getAttribute('data-o'); redo(); E.show('#mq'); }); typing(x); },
      ok: function (s) { var x = get(s), o = top3(); return !o.length || (o.every(function (v) { return x[v] != null; }) && (o.every(function (v) { return x[v]; }) || (x.w || '').trim())); },
      val: function (s, x) { return x.w || ''; }
    };

    /* ================= ga 8 ================= */
    /* bảng năm: mỗi năm một hàng; thẻ kéo bằng tay nắm, hoặc bấm thẻ rồi bấm năm */
    function chip(m, id, sel, cl) { return '<div class="mc' + (sel === id ? ' sel' : '') + (cl || '') + '" data-m="' + id + '"><button type="button" class="mc__b">' + A.pic(m.pic, 26) + '<b>' + esc(m.t) + '</b></button><i class="mc__g" aria-hidden="true"></i></div>'; }
    function lanesH(ls, pos, name, sel, cl) { return '<div class="yb' + (sel ? ' pick1' : '') + '">' + ls.map(function (l) { var in_ = Object.keys(pos).filter(function (k) { return pos[k] === l[0]; }); return '<div class="yl" data-y="' + l[0] + '"><button type="button" class="yl__n"' + (sel ? '' : ' tabindex="-1"') + '>' + esc(l[1]) + '</button><div class="yl__c">' + in_.map(function (k) { return chip(name(k), k, sel, cl ? cl(k) : ''); }).join('') + '</div></div>'; }).join('') + '</div>'; }
    function lanesW(put) {
      var u = E.U();
      each('.mc', 'click', function (el, e) { e.stopPropagation(); if (el._mv) return; var k = el.getAttribute('data-m'); u.m = u.m === k ? null : k; E.draw(1); });
      each('.yl', 'click', function (el) { if (u.m) put(u.m, +el.getAttribute('data-y')); });
      qa('.mc').forEach(function (el) { E.drag(el, { h: q('.mc__g', el), move: function (x, y) { qa('.yl').forEach(function (l) { l.classList.toggle('over', E.inside(l, x, y)); }); }, done: function (x, y) { var l = qa('.yl').filter(function (z) { z.classList.remove('over'); return E.inside(z, x, y); })[0]; if (l) { put(el.getAttribute('data-m'), +l.getAttribute('data-y')); return 1; } } }); });
    }

    /* kế hoạch của người khác có 4 mốc đặt sai năm: tìm và chuyển */
    K.clash = {
      pos: function (s) { var x = get(s); if (!x.p) { x.p = {}; s.items.forEach(function (m) { x.p[m.id] = m.at; }); x.f = []; x.e = 0; } return x; },
      h: function (s) {
        var x = this.pos(s), u = E.U(), left = s.items.filter(function (m) { return m.fix && x.f.indexOf(m.id) < 0; }).length, it = {}; s.items.forEach(function (m) { it[m.id] = m; });
        return head(s) + '<div class="who">' + A.pic('cap', 40) + '<p>' + esc(s.who) + '</p><b>' + (left ? 'Còn ' + left + ' lỗi' : 'Hết lỗi') + '</b></div><p class="cap">' + esc(s.note) + '</p>' + lanesH(s.lanes, x.p, function (k) { return it[k]; }, u.m, function (k) { return x.f.indexOf(k) >= 0 ? ' ok' : ''; }) +
          '<div id="cm">' + (u.n ? '<div class="qbox' + (u.n[0] ? '' : ' qbox--n') + '"><p>' + esc(u.n[1]) + '</p></div>' : left ? '<p class="cap">' + (u.m ? 'Bấm vào năm bạn muốn chuyển đến.' : 'Bấm một mốc, rồi bấm năm mới. Hoặc kéo mốc bằng tay nắm bên phải.') + '</p>' : '') + '</div>' + (left && x.e >= 3 ? btn('hn', 'Cho mình một gợi ý', 'btn--link') : '') + (left ? '' : shinSay(s.after, 'proud'));
      },
      w: function (s) {
        var x = this.pos(s), u = E.U();
        lanesW(function (id, y) {
          var m = E.find(s.items.map(function (z) { z.v = z.id; return z; }), id); u.m = null; if (x.p[id] === y) { E.draw(1); return; }
          if (!m.fix || x.f.indexOf(id) >= 0) { if (!m.fix) x.e++; u.n = [0, m.fix ? 'Mốc này bạn đã sửa xong.' : 'Mốc này không sai. ' + m.why]; }
          else if (m.fix.indexOf(y) >= 0) { x.p[id] = y; x.f.push(id); u.n = [1, m.why]; } else { x.e++; u.n = [0, 'Mốc này đúng là có vấn đề, nhưng chuyển đến đây vẫn chưa được. ' + m.hint]; }
          redo(); E.show('#cm');
        });
        on(q('#hn'), 'click', function () { var m = s.items.filter(function (z) { return z.fix && x.f.indexOf(z.id) < 0; })[0]; u.n = [1, 'Bạn xem mốc “' + m.t + '”. ' + m.hint]; x.e = 0; redo(); });
      },
      ok: function (s) { var x = this.pos(s); return s.items.every(function (m) { return !m.fix || x.f.indexOf(m.id) >= 0; }); }
    };

    /* kế hoạch của mình */
    var MS = P2.stones;
    function fld() { return (d().pf || {}).f || d().field || 'ck'; }
    function stone(k) { var m = MS[k], f = P2.field[fld()], p = d().plan || {}; if (/^own/.test(k)) return { t: ((p.own || {})[k] || ((d().fin18 || {}).own || {})[k] || '').trim() || 'Mốc tự viết', pic: 'pen', c: 'ts' }; return { t: k === 'a' ? f[0] : k === 'b' ? f[1] : k === 'cc1' ? f[2] : k === 'cc2' ? f[3] : m.t, pic: k === 'a' || k === 'b' ? E.find(W.CDKS_FIELDS, fld()).pic : m.pic, c: m.c }; }
    function kset() { return Object.keys(MS).filter(function (k) { return k !== 'cc2' || P2.field[fld()][3]; }); }
    function scan(p) { /* no = phải sửa, wa = nên xem lại */
      var no = [], wa = [], y, n, k; Object.keys(p).forEach(function (k) {
        var m = MS[k], v = p[k]; if (!m) return; if (v === 0 && !m.z) no.push([k, 'Mốc “' + stone(k).t + '” chỉ làm được sau khi đã sang Nhật.']);
        (m.r || []).forEach(function (r) { if (r[0] === 'min') { if (v < r[1]) wa.push([k, r[2]]); } else if (r[0] === 'max') { if (v > r[1]) wa.push([k, r[2]]); } else if (p[r[0]] == null) { if (r[3]) no.push([k, r[2]]); } else if (v < p[r[0]] + r[1] && (v || p[r[0]])) no.push([k, r[2]]); });
      });
      for (y = 1; y <= 5; y++) { n = Object.keys(p).filter(function (z) { return p[z] === y; }).length; if (n > 3) wa.push([null, 'Năm ' + y + ' có ' + n + ' mốc. Bạn vẫn đi làm cả tuần, nên giữ 3 mốc thôi.']); } return { no: no, wa: wa };
    }
    function gaps(p) { var l = [], y; for (y = 1; y <= 5; y++) if (!Object.keys(p).some(function (k) { return p[k] === y; })) l.push(y); return l; }
    function planVal(s, x) { var p = (x || d().plan || {}).p || {}, h = [], y; for (y = 0; y <= 5; y++) { var l = Object.keys(p).filter(function (k) { return p[k] === y; }).map(function (k) { return stone(k).t; }); if (l.length) h.push((y ? 'Năm ' + y : 'Trước khi bay') + ': ' + l.join('; ')); } return h.join('\n'); }
    W.CDKS_PLAN = { stone: stone, kset: kset, scan: scan, gaps: gaps, chip: chip, lanesH: lanesH, lanesW: lanesW, val: planVal, cat: function (k) { return (MS[k] || {}).c; } }; /* ga 18 và 19 dùng lại */
    K.plan5 = {
      st: function (s) { var x = get(s); if (!x.p) x.p = {}; if (!x.own) x.own = {}; return x; },
      h: function (s) {
        var x = this.st(s), u = E.U(), t = u.t || 'ng', c = scan(x.p), n = Object.keys(x.p).length, g = gaps(x.p), bad = {}, tray; c.wa.forEach(function (z) { bad[z[0]] = ' wa'; }); c.no.forEach(function (z) { bad[z[0]] = ' no'; });
        tray = (t === 'own' ? ['own1', 'own2', 'own3'].filter(function (k) { return x.own[k] != null; }) : kset().filter(function (k) { return MS[k].c === t; })).filter(function (k) { return x.p[k] == null; });
        return head(s) + '<div class="try"><div class="try__t">' + s.tabs.map(function (z) { return '<button type="button" data-tb="' + z[0] + '" aria-pressed="' + (t === z[0]) + '">' + esc(z[1]) + '</button>'; }).join('') + '</div><div class="try__c">' + (tray.map(function (k) { return chip(stone(k), k, u.m); }).join('') || (t === 'own' ? '' : '<p class="cap">Nhóm này bạn đã xếp hết.</p>')) + (t === 'own' && Object.keys(x.own).length < 3 ? '<form id="of"><input type="text" id="oi" maxlength="44" placeholder="Viết một mốc của riêng bạn" aria-label="Mốc tự viết"><button type="submit" class="btn btn--s">Thêm</button></form>' : '') + '</div></div>' +
          '<div class="tip1' + (u.m ? ' on' : '') + '">' + (u.m ? '<b>' + esc(stone(u.m).t) + '</b><span>Bấm vào một năm để đặt.</span>' + (x.p[u.m] != null ? '<button type="button" id="rm">Lấy ra</button>' : '') : '<span>Bấm một mốc rồi bấm năm, hoặc kéo bằng tay nắm.</span>') + '</div>' +
          lanesH([[0, 'Trước khi bay'], [1, 'Năm 1'], [2, 'Năm 2'], [3, 'Năm 3'], [4, 'Năm 4'], [5, 'Năm 5']], x.p, stone, u.m, function (k) { return bad[k] || ''; }) +
          '<div class="chk" id="ck1">' + c.no.map(function (z) { return '<p class="no">' + esc(z[1]) + '</p>'; }).join('') + c.wa.map(function (z) { return '<p class="wa">' + esc(z[1]) + '</p>'; }).join('') + (u.i ? '<p class="in">' + esc(u.i) + '</p>' : '') + '</div>' +
          '<ul class="req"><li class="' + (n >= s.min ? 'on' : '') + '">' + n + ' trên ' + s.min + ' mốc</li><li class="' + (g.length ? '' : 'on') + '">' + (g.length ? 'Chưa có mốc: năm ' + g.join(', ') : 'Năm nào cũng có mốc') + '</li><li class="' + (n && !c.no.length ? 'on' : '') + '">' + (c.no.length ? c.no.length + ' chỗ phải sửa' : 'Không có chỗ nào mâu thuẫn') + '</li></ul>' + (this.ok(s) ? shinSay(c.wa.length ? 'Kế hoạch chạy được. Còn ' + c.wa.length + ' chỗ màu vàng: bạn giữ cũng được, nếu bạn có lý do.' : 'Kế hoạch bản đầu xong. Màn sau mình thử xem mốc nào không được trễ.', 'proud') : '');
      },
      w: function (s) {
        var x = this.st(s), u = E.U();
        each('[data-tb]', 'click', function (b) { u.t = b.getAttribute('data-tb'); u.m = null; E.draw(1); });
        lanesW(function (k, y) { x.p[k] = y; u.m = null; u.i = k === 'cc1' ? P2.cert[fld()] || '' : (MS[k] || {}).i || ''; d().slip = null; redo(); });
        on(q('#rm'), 'click', function () { delete x.p[u.m]; if (/^own/.test(u.m)) delete x.own[u.m]; u.m = null; d().slip = null; redo(); });
        on(q('#of'), 'submit', function (e) { e.preventDefault(); var t = q('#oi').value.trim(), i; if (!t) return; for (i = 1; i < 4; i++) if (x.own['own' + i] == null) { x.own['own' + i] = t; u.m = 'own' + i; break; } redo(); });
      },
      ok: function (s) { var x = this.st(s); return Object.keys(x.p).length >= s.min && !gaps(x.p).length && !scan(x.p).no.length; },
      val: planVal
    };

    /* cho một mốc trễ 1 năm, xem mốc nào trễ theo */
    function delay(p, k, by) { var z = {}, ch = 1, m; for (m in p) z[m] = p[m]; z[k] += by || 1; while (ch) { ch = 0; for (m in z) ((MS[m] || {}).r || []).forEach(function (r) { if (z[r[0]] != null && r[0] !== 'min' && r[0] !== 'max' && !(z[m] === 0 && z[r[0]] === 0) && z[m] < z[r[0]] + r[1]) { z[m] = z[r[0]] + r[1]; ch = 1; } }); } return { p: z, mv: Object.keys(p).filter(function (m) { return m !== k && z[m] !== p[m]; }) }; }
    K.slip = {
      best: function (p, by) { var b = 0; Object.keys(p).forEach(function (k) { b = Math.max(b, delay(p, k, by).mv.length); }); return b; },
      room: function (p, k) { var i; for (i = 1; i <= 5; i++) if (delay(p, k, i).mv.length) return i - 1; return -1; }, /* trễ được mấy năm mà chưa ảnh hưởng mốc khác; -1 là không mốc nào phụ thuộc */
      h: function (s) {
        var p = (d().plan || {}).p || {}, x = get(s), u = E.U(), ks = Object.keys(p).filter(function (k) { return p[k] < 5; }), g = x.g, r, by = x.by || 1, b = this.best(p, by), hit, rm;
        if (ks.length < 3) return head(s) + shinSay('Bạn xếp kế hoạch ở chặng 2 trước nhé.') + '<a class="btn btn--soft" href="#/8/3">Đến kế hoạch của bạn</a>';
        r = u.k ? delay(p, u.k, by) : null; hit = g && delay(p, g, by).mv.length === b; rm = u.k ? this.room(p, u.k) : 0;
        return head(g ? { h: s.h2, p: s.p2 } : s) + (g ? '<div class="seg2"><div>' + [1, 2].map(function (z) { return '<button type="button" class="cp" data-by="' + z + '" aria-pressed="' + (by === z) + '">Trễ ' + z + ' năm</button>'; }).join('') + '</div></div>' : '') + '<div class="sl">' + ks.sort(function (a, c) { return p[a] - p[c]; }).map(function (k) { var n = g ? delay(p, k, by).mv.length : 0; return '<button type="button" data-k="' + k + '" aria-pressed="' + ((u.k || g) === k) + '">' + A.pic(stone(k).pic, 30) + '<b>' + esc(stone(k).t) + '</b><small>' + (p[k] ? 'Năm ' + p[k] : 'Trước khi bay') + '</small>' + (g && (x.s || []).indexOf(k) >= 0 ? '<em class="' + (n ? 'hv' : '') + '">' + (n ? 'Kéo theo ' + n : 'Không kéo theo') + '</em>' : '') + '</button>'; }).join('') + '</div>' +
          (r ? '<div class="slr" id="slr"><b>Nếu “' + esc(stone(u.k).t) + '” trễ ' + by + ' năm</b><ul>' + [u.k].concat(r.mv).map(function (m) { return '<li' + (r.p[m] > 5 ? ' class="out"' : '') + '><span>' + esc(stone(m).t) + '</span><i>' + (p[m] ? 'Năm ' + p[m] : 'Trước khi bay') + ' → ' + (r.p[m] > 5 ? 'sau năm 5' : 'năm ' + r.p[m]) + '</i></li>'; }).join('') + '</ul>' + '<p>' + (rm < 0 ? 'Không mốc nào phụ thuộc vào mốc này, nên phần còn lại vẫn giữ được.' : rm ? 'Mốc này trễ được tối đa ' + rm + ' năm mà chưa ảnh hưởng mốc khác.' : 'Mốc này không trễ được: chỉ 1 năm là mốc sau phải dời theo.') + '</p>' + '</div>' : '') +
          (g && (x.s || []).length >= Math.min(3, ks.length) ? shinSay(!b ? (by === 1 ? 'Trễ 1 năm thì chưa mốc nào kéo theo mốc khác. Bạn đã chừa thời gian khá tốt. Bạn thử bấm Trễ 2 năm xem sao.' : 'Trễ 2 năm mà vẫn không mốc nào phải dời theo. Các mốc của bạn gần như không phụ thuộc nhau.') : (hit ? 'Bạn đoán đúng từ đầu. ' : '') + 'Mốc kéo theo nhiều nhất: ' + ks.filter(function (k) { return delay(p, k, by).mv.length === b; }).map(function (k) { return stone(k).t; }).join(', ') + '. Bạn nên bắt đầu mốc này sớm nhất.', 'proud') : '');
      },
      w: function (s) { var x = get(s), u = E.U(); each('[data-by]', 'click', function (b) { x.by = +b.getAttribute('data-by'); redo(); }); each('.sl button', 'click', function (b) { var k = b.getAttribute('data-k'); if (!x.g) { x.g = k; x.s = []; } if (x.s.indexOf(k) < 0) x.s.push(k); u.k = k; redo(); E.show('#slr'); }); },
      ok: function (s) { var x = d()[s.key] || {}; return x.g && x.s.length >= 3; },
      val: function (s, x) { var p = (d().plan || {}).p || {}, by = this.best(p, 1) ? 1 : 2, b = this.best(p, by); return b ? Object.keys(p).filter(function (k) { return p[k] < 5 && delay(p, k, by).mv.length === b; }).map(function (k) { return stone(k).t; }).join('\n') : ''; }
    };

    /* ================= ga 9 ================= */
    /* ba người đọc cùng một mục tiêu và cùng một kết quả: khi nào họ nói giống nhau? */
    K.judge = {
      h: function (s) {
        var x = get(s), n = x.n || 0, it = s.items[Math.min(n, s.items.length - 1)], u = E.U(), fin = n >= s.items.length, c = u.c || (u.c = []), ok = u.r && u.r.every(function (r, i) { return it.slots[i].o[r].ok; }), nm = { y: 'Đạt', n: 'Chưa đạt', q: 'Không rõ' };
        if (fin) return head({ h: s.h2 }) + s.items.map(function (z) { return '<div class="jg__f"><small>Lúc đầu</small><p>' + esc(z.v) + '</p><small>Sau khi sửa</small><b>' + esc(z.good) + '</b></div>'; }).join('') + shinSay(s.after, 'proud') + btn('ra', 'Làm lại', 'btn--link');
        return head(s) + '<div class="jg"><small>Mục tiêu ' + (n + 1) + ' trên ' + s.items.length + '</small><h2>“' + esc(it.v) + '”</h2><div class="jg__r">' + A.pic(it.pic, 46) + '<div><small>Kết quả thật</small>' + it.rec.map(function (z) { return '<p>' + esc(z) + '</p>'; }).join('') + '</div></div></div>' +
          '<div class="jg__w">' + s.who.map(function (w, i) { var o = u.r && it.slots[i].o[u.r[i]], v = ok ? it.end[0] : o ? (o.ok ? it.end[0] : o.v) : it.first[i][0]; return '<div class="v-' + v + '">' + A.pic(w[1], 38) + '<b>' + esc(w[0]) + '</b><em>' + nm[v] + '</em><p>' + esc(ok ? it.end[1][i] : o ? (o.ok ? it.end[1][i] : o.s) : it.first[i][1]) + '</p></div>'; }).join('') + '</div>' +
          (ok ? shinSay(it.done, 'proud') + btn('nx', n + 1 < s.items.length ? 'Mục tiêu tiếp theo' : 'Xem lại hai mục tiêu', 'btn--soft') : '<p class="lt">Sửa mục tiêu để cả ba nói giống nhau</p>' + it.slots.map(function (z, k) { return '<fieldset class="jg__s"><legend>' + esc(z.l) + '</legend>' + z.o.map(function (o, i) { return '<button type="button" class="pc" data-k="' + k + '" data-i="' + i + '" aria-pressed="' + (c[k] === i) + '">' + esc(o.t) + '</button>'; }).join('') + '</fieldset>'; }).join('') + btn('as', 'Hỏi lại ba người', 'btn--soft'));
      },
      w: function (s) {
        var x = get(s), u = E.U();
        each('.pc', 'click', function (b) { var k = b.getAttribute('data-k'); u.c[k] = +b.getAttribute('data-i'); qa('.pc[data-k="' + k + '"]').forEach(function (z) { z.setAttribute('aria-pressed', z === b); }); });
        on(q('#as'), 'click', function () { if ([0, 1, 2].some(function (k) { return u.c[k] == null; })) { E.say('Bạn chọn đủ 3 phần nhé.'); return; } u.r = u.c.slice(); E.draw(1); q('.jg__w').scrollIntoView({ block: 'start', behavior: 'smooth' }); });
        on(q('#nx'), 'click', function () { x.n = (x.n || 0) + 1; u.c = []; u.r = null; E.save(); E.draw(); }); on(q('#ra'), 'click', function () { x.n = 0; E.save(); E.draw(); });
      },
      ok: function (s) { return (get(s).n || 0) >= s.items.length; }
    };

    /* tính giờ học đến kỳ thi JLPT: chủ nhật đầu tiên của tháng 7 và tháng 12 */
    function nf(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.'); }
    function exams() { var l = [], n = new Date(), y = n.getFullYear(), i, t; for (i = 0; l.length < 4; i++) { t = new Date(y + Math.floor(i / 2), i % 2 ? 11 : 6, 1); t.setDate(1 + (7 - t.getDay()) % 7); if (t - n > 14 * 864e5) l.push(t); } return l; }
    K.pace = {
      st: function (s) { var x = get(s); if (x.h == null) { x.h = 400; x.g = 'n3'; x.e = 0; x.d = 2; x.w = 5; } return x; },
      calc: function (s, x) {
        var e = exams()[x.e], wk = Math.floor((e - new Date()) / 6048e5), b = s.hrs[x.g], t = Math.round(x.h + x.d * x.w * wk), pw = x.d * x.w, k = t < b[0] ? 'no' : t < b[0] * 1.15 || pw > 50 ? 'wa' : 'ok', m;
        m = k === 'no' ? 'Còn thiếu khoảng ' + nf(b[0] - t) + ' giờ so với mức thấp nhất. Bạn tăng giờ học, hoặc chọn kỳ thi sau.' : pw > 50 ? 'Mỗi tuần ' + pw + ' giờ là rất nhiều. Bạn thử xem lịch của mình có đủ giờ ngủ và ôn bài cũ không.' : k === 'wa' ? 'Vừa chạm mức thấp nhất. Chỉ cần ốm một tuần là thiếu. Bạn nên có thêm ít nhất 15%.' : 'Bạn qua mức thấp nhất và còn dư một ít. Số giờ này chưa bảo đảm đậu, nhưng là một mốc hợp lý để bắt đầu.';
        return { wk: wk, t: t, b: b, k: k, m: m, e: e, pw: pw };
      },
      lv: function (h) { return h < 325 ? 'dưới mức N5' : h < 575 ? 'khoảng N5' : h < 950 ? 'khoảng N4' : 'khoảng N3'; },
      dt: function (e) { return (e.getDate() < 10 ? '0' : '') + e.getDate() + '/' + (e.getMonth() + 1) + '/' + e.getFullYear(); },
      body: function (s, x) {
        var c = this.calc(s, x), mx = Math.max(c.b[1] * 1.08, c.t * 1.25), Y = function (h) { return (150 - h / mx * 132).toFixed(1); }, y1 = Y(c.t), col = { no: '#C2402C', wa: '#D99A0B', ok: '#1E9E5A' }[c.k];
        return '<svg class="pcg" viewBox="0 0 320 178" role="img" aria-label="Đến kỳ thi bạn học được khoảng ' + c.t + ' giờ"><rect x="34" y="' + Y(c.b[1]) + '" width="276" height="' + (Y(c.b[0]) - Y(c.b[1])).toFixed(1) + '" fill="#E3F5EA"/><path d="M34 ' + Y(c.b[0]) + 'h276" stroke="#1E9E5A" stroke-width="2" stroke-dasharray="6 5"/><path d="M34 12v138h276" fill="none" stroke="#A9B8DA" stroke-width="2"/><text x="40" y="' + (Y(c.b[0]) - 6) + '" font-size="11.500" font-weight="600" fill="#0F6237">' + x.g.toUpperCase() + ': từ ' + nf(c.b[0]) + ' giờ</text><path d="M34 ' + Y(x.h) + 'L286 ' + y1 + '" stroke="' + col + '" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="' + Y(x.h) + '" r="6" fill="#2C5BC4"/><circle cx="286" cy="' + y1 + '" r="8" fill="' + col + '" stroke="#fff" stroke-width="3"/><text x="290" y="' + (y1 - 13) + '" font-size="14" font-weight="800" fill="#18203F" stroke="#fff" stroke-width="4" paint-order="stroke" text-anchor="end">' + nf(c.t) + ' giờ</text><text x="34" y="168" font-size="11.500" fill="#4A5275">Hôm nay</text><text x="310" y="168" font-size="11.500" fill="#4A5275" text-anchor="end">' + this.dt(c.e) + ', còn ' + c.wk + ' tuần</text></svg><div class="lamp lamp--' + c.k + '"><i></i><b>' + ({ no: 'Chưa kịp', wa: 'Rất sát', ok: 'Kịp' })[c.k] + '</b><span>' + esc(c.m) + '</span></div>';
      },
      h: function (s) {
        var x = this.st(s), ex = exams(), me = this;
        return head(s) + '<div class="seg2"><div>' + ['n3', 'n2'].map(function (g) { return '<button type="button" class="cp" data-g="' + g + '" aria-pressed="' + (x.g === g) + '">' + g.toUpperCase() + '</button>'; }).join('') + '</div><div>' + ex.map(function (e, i) { return '<button type="button" class="cp" data-e="' + i + '" aria-pressed="' + (x.e === i) + '">' + (e.getMonth() + 1) + '/' + e.getFullYear() + '</button>'; }).join('') + '</div></div><div class="pcb" id="pcb">' + this.body(s, x) + '</div><div class="ctl">' +
          [['h', 'Đã học', 0, 1500, 25], ['d', 'Mỗi ngày', .5, 9, .5], ['w', 'Mỗi tuần', 2, 7, 1]].map(function (r) { return '<label><span class="ctl__l"><b>' + r[1] + '</b><i data-l="' + r[0] + '">' + me.lab(r[0], x) + '</i></span><input type="range" min="' + r[2] + '" max="' + r[3] + '" step="' + r[4] + '" value="' + x[r[0]] + '" data-k="' + r[0] + '"></label>'; }).join('') + '</div><p class="cap">' + esc(s.src) + '</p>' +
          (x.set ? '<p class="picked" id="pk1">' + A.ic('check', 20) + esc(me.val(s, x)) + '</p>' : '') + btn('st', x.set ? 'Đổi sang mức đang chọn' : 'Chọn mức này', 'btn--soft') + (x.set ? shinSay(s.after, 'proud') : '');
      },
      lab: function (k, x) { return k === 'h' ? nf(x.h) + ' giờ, ' + this.lv(x.h) : k === 'd' ? String(x.d).replace('.', ',') + ' giờ' : x.w + ' ngày'; },
      w: function (s) {
        var x = this.st(s), me = this;
        each('[data-g]', 'click', function (b) { x.g = b.getAttribute('data-g'); redo(); }); each('[data-e]', 'click', function (b) { x.e = +b.getAttribute('data-e'); redo(); });
        each('.ctl input', 'input', function (b) { var k = b.getAttribute('data-k'); x[k] = +b.value; q('[data-l="' + k + '"]').textContent = me.lab(k, x); q('#pcb').innerHTML = me.body(s, x); E.save(); });
        on(q('#st'), 'click', function () { var c = me.calc(s, x); if (c.k === 'no') { E.say('Mức này chưa kịp. Bạn chỉnh thêm nhé.'); return; } x.set = { g: x.g, t: me.dt(c.e), d: x.d, w: x.w }; redo(); E.show('#pk1'); });
      },
      ok: function (s) { return get(s).set; },
      val: function (s, x) { var z = x.set; return z ? 'Thi ' + z.g.toUpperCase() + ' ngày ' + z.t + ', học ' + String(z.d).replace('.', ',') + ' giờ mỗi ngày, ' + z.w + ' ngày mỗi tuần' : ''; }
    };

    /* viết mục tiêu, máy kiểm tra từng phần khi đang gõ */
    K.goal = {
      months: function () { var l = [], n = new Date(), i, t; for (i = 1; i <= 14; i++) { t = new Date(n.getFullYear(), n.getMonth() + i, 1); l.push((t.getMonth() + 1) + '/' + t.getFullYear()); } return l; },
      from: function () { var p = (d().plan || {}).p || {}, l = Object.keys(p).filter(function (k) { return p[k] <= 1; }); return l.length ? l : ['n3', 'ht', 'quy']; },
      test: function (s, x) {
        var g = (x.g || '').trim(), n = g.replace(/N[1-5]/gi, ''), v = g.match(/giỏi hơn|tốt hơn|nhiều hơn|cố gắng|chăm hơn|cải thiện|sớm nhất|thành thạo/i), i = this.months().indexOf(x.dl), how = E.find(s.how, x.how);
        return [[/\d/.test(n), /\d/.test(n) ? 'Có con số' : n !== g ? 'N3, N2 là tên kỳ thi. Bạn thêm một con số, ví dụ 95 điểm.' : 'Chưa có con số. Bạn viết bằng chữ số, ví dụ 95 điểm.'], [g && !v, v ? 'Chữ “' + v[0] + '” mỗi người hiểu một kiểu. Bạn thay bằng con số.' : 'Không có chữ hiểu nhiều cách'], [i >= 0 && i < 12, i < 0 ? 'Chưa có hạn' : i < 12 ? 'Hạn trong 12 tháng' : 'Hạn hơn 12 tháng, dễ để đó rồi quên. Bạn lấy một mốc gần hơn.'], [how && !how.no, how && how.no ? 'Mình tự thấy thì người khác không kiểm tra được.' : how ? 'Người khác kiểm tra được' : 'Chưa có cách kiểm tra'], [/\d/.test(x.wk || ''), /\d/.test(x.wk || '') ? 'Việc mỗi tuần đếm được' : 'Việc mỗi tuần cần số lần hoặc số giờ']];
      },
      chk: function (s, x) { return this.test(s, x).map(function (z) { return '<li class="' + (z[0] ? 'on' : '') + '">' + esc(z[1]) + '</li>'; }).join(''); },
      h: function (s) {
        var x = get(s), me = this, all = this.ok(s);
        return head(s) + '<p class="lt">Bắt đầu từ mốc nào?</p><div class="sug sug--u">' + this.from().map(function (k) { return '<button type="button" data-m="' + k + '" aria-pressed="' + (x.m === k) + '">' + esc(stone(k).t) + '</button>'; }).join('') + '</div>' + area('Mục tiêu của bạn', x.g, s.phg, 'g') + '<div class="row"><label class="fl">Hạn<select data-s="dl"><option value="">Chọn tháng</option>' + this.months().map(function (m) { return '<option' + (x.dl === m ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select></label><label class="fl">Ai kiểm tra giúp?<input type="text" maxlength="30" data-t="by" value="' + esc(x.by) + '" placeholder="Tên một người"></label></div><p class="lt">Kiểm tra bằng gì?</p><div class="opts">' + s.how.map(function (o) { return '<button type="button" class="opt" data-hw="' + o.v + '" aria-pressed="' + (x.how === o.v) + '">' + esc(o.t) + '</button>'; }).join('') + '</div>' + area('Việc bạn làm mỗi tuần', x.wk, s.phw, 'wk') + '<ul class="req req--v" id="rq">' + me.chk(s, x) + '</ul><div id="gi">' + (all ? btn('im', 'Tạo ảnh để dán ở bàn học', 'btn--soft') : '') + '</div><div id="io"></div>';
      },
      w: function (s) {
        var x = get(s), me = this;
        function rf() { E.save(); q('#rq').innerHTML = me.chk(s, x); if (me.ok(s) !== !!q('#im')) { q('#gi').innerHTML = me.ok(s) ? btn('im', 'Tạo ảnh để dán ở bàn học', 'btn--soft') : ''; img(); } q('#io').innerHTML = ''; E.nav(); }
        function img() { on(q('#im'), 'click', function () { var p = me.png(s, x); q('#io').innerHTML = '<img class="cardimg" alt="Mục tiêu của bạn" src="' + p + '"><a class="btn btn--soft" download="muc-tieu.png" href="' + p + '">Lưu ảnh vào máy</a><p class="cap">Trên iPhone, bạn nhấn giữ vào ảnh rồi chọn Lưu vào Ảnh.</p>'; E.show('#io'); }); }
        each('[data-m]', 'click', function (b) { x.m = b.getAttribute('data-m'); if (!(x.g || '').trim()) x.g = stone(x.m).t + ' '; redo(); });
        each('textarea,[data-t]', 'input', function (b) { x[b.getAttribute('data-k') || b.getAttribute('data-t')] = b.value; rf(); });
        each('[data-s]', 'change', function (b) { x.dl = b.value; rf(); });
        each('[data-hw]', 'click', function (b) { x.how = b.getAttribute('data-hw'); qa('[data-hw]').forEach(function (z) { z.setAttribute('aria-pressed', z === b); }); rf(); }); img();
      },
      ok: function (s) { var x = get(s); return !!(x.by || '').trim() && this.test(s, x).every(function (z) { return z[0]; }); },
      png: function (s, x) {
        var c = document.createElement('canvas'), g = c.getContext('2d'), y = 150; c.width = 900; c.height = 1000;
        g.fillStyle = '#2149A6'; g.fillRect(0, 0, 900, 1000); g.fillStyle = '#fff'; g.fillRect(40, 40, 820, 920); g.fillStyle = '#FFC93C'; g.fillRect(40, 40, 820, 22);
        function b(l, t, z, w, f) { g.fillStyle = '#4A5275'; g.font = '600 26px ' + F; g.fillText(l, 90, y); y += z + 14; g.fillStyle = f || '#18203F'; g.font = w + ' ' + z + 'px ' + F; lines(t, z, w, 720, 4).forEach(function (k) { g.fillText(k, 90, y); y += z * 1.28; }); y += 30; }
        b('Mục tiêu của ' + (E.S().name || 'mình'), x.g.trim(), 46, 800, '#2149A6'); b('Hạn', x.dl, 40, 700); b('Kiểm tra bằng', E.find(s.how, x.how).t + '. Người kiểm tra giúp: ' + x.by.trim(), 32, 600); b('Mỗi tuần', x.wk.trim(), 32, 600);
        g.fillStyle = '#4A5275'; g.font = '600 24px ' + F; g.fillText('Career Design cho Kỹ sư', 90, 920); return c.toDataURL('image/png');
      },
      val: function (s, x) { return x.g ? [x.g.trim(), x.dl && 'Hạn: ' + x.dl, x.how && 'Kiểm tra bằng: ' + E.find(s.how, x.how).t, x.wk && 'Mỗi tuần: ' + x.wk, x.by && 'Người kiểm tra giúp: ' + x.by].filter(Boolean).join('\n') : ''; }
    };
    return K;
  };
})(window);
