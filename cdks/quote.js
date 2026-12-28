/* CDKS · LỜI NÓI IN NGHIÊNG (quote.js, từ bản 0.24.0): câu nói của người khác nằm trong “ ” thì tự in nghiêng ở mọi màn.
   Tên nút, tên mục, một từ hay một cụm từ trong “ ” không phải lời nói nên giữ chữ thẳng.
   Viết nội dung như bình thường, không cần đánh dấu. Câu nào nhận nhầm thì sửa NOT hoặc END ở dưới. */
(function (W, D) {
  'use strict';
  var RE = /“([^“”]+)”/g,
    END = /([.?!…]|\s(ạ|nhé|đâu|đã|nha|không|với))$/i, /* câu nói thường kết thúc như vậy */
    NOT = /(nút|bấm|bấm vào|mục|thẻ|chữ|dòng chữ|mốc|mẫu|phần|chọn|chỗ|cột|ô|tên là|thói quen|nghĩa là|từ|cụm từ|cụm)\s*:?\s*$/i,
    ASK = /(^|\s)(nói|hỏi|trả lời|quát|dặn|kể|báo)\s*:?\s*$/i; /* đứng ngay trước lời nói thì câu ngắn cũng là lời nói */
  function say(t, before) { t = t.trim(); var n = t.split(/\s+/).length; return !NOT.test(before) && (ASK.test(before) || n >= 3 && (END.test(t) || (n >= 5 && /:\s*$/.test(before)) || (n >= 3 && /^(em|dạ|mình|tôi)\s/i.test(t)) || (n >= 6 && !before.trim()))); }
  function text(n) {
    var t = n.nodeValue, p = n.parentNode, i = 0, m, f, d, w, on = 0, b; if (!p || t.indexOf('“') < 0 || !p.closest || p.closest('q-i,svg,textarea,script,style')) return;
    RE.lastIndex = 0; while ((m = RE.exec(t))) { b = t.slice(0, m.index); on = say(m[1], b) || (on && /”(,| và| hoặc| hay)\s*$/.test(b)); if (!on) continue; f = f || D.createDocumentFragment(); if (m.index > i) f.appendChild(D.createTextNode(t.slice(i, m.index))); w = D.createElement('q-i'); w.textContent = m[0]; f.appendChild(w); i = m.index + m[0].length; }
    if (!f) return; if (i < t.length) f.appendChild(D.createTextNode(t.slice(i)));
    /* trong khung flex, grid thì mỗi đoạn chữ sẽ thành một ô riêng, nên gói cả câu lại trước */
    if (/flex|grid/.test(W.getComputedStyle(p).display)) { d = D.createElement('q-w'); d.appendChild(f); f = d; }
    p.replaceChild(f, n);
  }
  function walk(e) {
    if (e.nodeType === 3) { text(e); return; } if (e.nodeType !== 1 || e.textContent.indexOf('“') < 0) return;
    var w = D.createTreeWalker(e, 4, null, false), l = []; while (w.nextNode()) l.push(w.currentNode); l.forEach(text);
  }
  if (!W.MutationObserver) return;
  new W.MutationObserver(function (l) { l.forEach(function (x) { if (x.type === 'characterData') walk(x.target); else [].forEach.call(x.addedNodes, walk); }); }).observe(D.body, { childList: true, characterData: true, subtree: true });
  walk(D.body);
  W.CDKS_QUOTE = say;
})(window, document);
