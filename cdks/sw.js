/* CDKS · chạy được khi mất mạng. Trang và tệp không có ?v= lấy từ mạng trước, tệp có ?v= và ảnh trong img lấy từ máy trước.
   Ảnh trong img không tải sẵn: học viên mở ga nào mới tải ảnh của ga đó.
   Đổi C theo CDKS_VER mỗi lần ra bản mới để xóa tệp cũ. */
var C = 'cdks-0.20.4', V = '?v=0.20.4';
var F = ['./', 'manifest.webmanifest', 'icons/app-192.png', 'cdks.css' + V].concat(['store', 'shin', 'art', 'pics', 'stories', 'trip', 'app', 'news', 'content', 'content-p2', 'content-p3', 'content-p4', 'content-p5', 'content-skill', 'content-skill2', 'content-skill3', 'kinds-p1', 'kinds-p2', 'kinds-p3', 'kinds-p4', 'kinds-p5', 'kinds-skill', 'kinds-skill2', 'kinds-skill3', 'letter', 'puzzle', 'photos', 'pager', 'finish', 'engine'].map(function (n) { return n + '.js' + V; }));
self.addEventListener('install', function (e) { e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('cdks-') === 0 && n !== C; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (r.method !== 'GET' || (u.origin !== self.location.origin && !font)) return;
  function net() { return fetch(r).then(function (x) { if (x.ok || x.type === 'opaque') { var y = x.clone(); caches.open(C).then(function (c) { c.put(r, y); }); } return x; }); }
  e.respondWith(font || u.search.indexOf('v=') > 0 || u.pathname.indexOf('/img/') > 0 ? caches.match(r).then(function (x) { return x || net(); }) : net().catch(function () { return caches.match(r, { ignoreSearch: true }).then(function (x) { return x || (r.mode === 'navigate' ? caches.match('./') : Response.error()); }); }));
});
