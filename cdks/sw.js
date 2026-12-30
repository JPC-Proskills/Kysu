/* CDKS · chạy được khi mất mạng. Trang và tệp không có ?v= lấy từ mạng trước, tệp có ?v= và ảnh trong img lấy từ máy trước.
   Ảnh trong img và font nằm ở kho riêng M, ra bản mới vẫn giữ nên học viên không phải tải lại. Ảnh nào được mở trước (photos.js) thì vào kho ảnh đó.
   Đổi C theo CDKS_VER mỗi lần ra bản mới để xóa tệp cũ. */
var C = 'cdks-0.37.0', M = 'cdkm-1', V = '?v=0.37.0';
var F = ['./', 'manifest.webmanifest', 'icons/app-192.png', 'cdks.css' + V].concat(['store', 'shin', 'art', 'pics', 'stories', 'trip', 'move', 'app', 'news', 'content', 'content-p2', 'content-p3', 'content-p4', 'content-p5', 'content-skill', 'content-skill2', 'content-skill3', 'recall', 'kinds-p1', 'kinds-p2', 'kinds-p3', 'kinds-p4', 'kinds-p5', 'kinds-skill', 'kinds-skill2', 'kinds-skill3', 'kinds-ga3', 'letter', 'puzzle', 'zoom', 'quote', 'photos', 'pager', 'setting', 'finish', 'engine'].map(function (n) { return n + '.js' + V; }));
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); })); });
/* kho của bản trước: chuyển ảnh và font sang M rồi mới xóa */
function keep(u) { return /\/img\//.test(u) || /fonts\.(googleapis|gstatic)\.com\//.test(u); }
function move(n) { return Promise.all([caches.open(n), caches.open(M)]).then(function (c) { return c[0].keys().then(function (l) { return Promise.all(l.filter(function (r) { return keep(r.url); }).map(function (r) { return c[0].match(r).then(function (x) { return x && c[1].put(r, x); }); })); }); }).catch(function () {}).then(function () { return caches.delete(n); }); }
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('cdks-') === 0 && n !== C; }).map(move)); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname), img = u.pathname.indexOf('/img/') > 0, key = img ? u.origin + u.pathname : r;
  if (r.method !== 'GET' || (u.origin !== self.location.origin && !font)) return;
  /* waitUntil: học viên chuyển màn khi ảnh đang tải thì vẫn cất được ảnh */
  /* tệp không có ?v=: luôn hỏi lại máy chủ, vì GitHub Pages cho trình duyệt giữ bản cũ 10 phút */
  function net() { return (font || img || u.search.indexOf('v=') > 0 ? fetch(r) : fetch(r, { cache: 'no-cache' })).then(function (x) { if (x.ok || x.type === 'opaque') { var y = x.clone(); e.waitUntil(caches.open(font || img ? M : C).then(function (c) { return c.put(key, y); }).catch(function () {})); } return x; }); }
  e.respondWith(font || img || u.search.indexOf('v=') > 0 ? caches.match(key).then(function (x) { return x || net(); }) : net().catch(function () { return caches.match(r, { ignoreSearch: true }).then(function (x) { return x || (r.mode === 'navigate' ? caches.match('./') : Response.error()); }); }));
});
