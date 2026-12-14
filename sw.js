// ציטי כאפליקציה: קודם רשת (כדי שהכל יהיה עדכני), ואם אין חיבור – מהעותק השמור בטלפון.
var C = 'citi-v1';
var SKIP = /\.(mp4|webm|mov|glb|hdr)(\?|$)|\.b64\.txt|script\.google|workers\.dev|googleusercontent/;
function ok(u) { return (u.indexOf(self.location.origin) === 0 || /fonts\.(googleapis|gstatic)\.com/.test(u)) && !SKIP.test(u); }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== C; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
});
// הדף שולח את רשימת הקבצים שכבר נטענו, כדי לשמור אותם מיד
self.addEventListener('message', function (e) {
  var l = (e.data && e.data.cache) || [];
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(l.filter(ok).map(function (u) { return fetch(u, { mode: /^https?:\/\/fonts/.test(u) && u.indexOf(self.location.origin) !== 0 ? 'no-cors' : 'same-origin' }).then(function (r) { if (r.ok || r.type === 'opaque') return c.put(u, r); }).catch(function () {}); }));
  }));
});
var OFFLINE = '<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ציטי</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#17123F;color:#fff;font:18px system-ui,Arial;text-align:center;padding:24px"><div><b style="color:#FFD24A;font-size:24px">אין חיבור לאינטרנט</b><p>פתחו את ציטי פעם אחת עם אינטרנט, ואחר כך אפשר יהיה לחפש בעלי מקצוע גם בלי חיבור.</p><button onclick="location.reload()" style="font:inherit;font-weight:800;border:0;border-radius:12px;padding:12px 22px;background:#FFC21A;color:#17123F">לנסות שוב</button></div></body></html>';
self.addEventListener('fetch', function (e) {
  var q = e.request, u = q.url;
  if (q.method !== 'GET' || q.headers.has('range') || !ok(u)) return;
  // דפים: תמיד בודקים מול השרת אם יש גרסה חדשה (בלי לחכות לעותק שמור בדפדפן)
  var page = q.mode === 'navigate' || /\.html(\?|$)/.test(u);
  e.respondWith((page ? fetch(u, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(q)).then(function (r) {
    if (r && (r.ok || r.type === 'opaque')) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(q, cp); }); }
    return r;
  }).catch(function () {
    return caches.match(q).then(function (m) {
      if (m) return m;
      if (q.mode === 'navigate') return caches.match(q, { ignoreSearch: true }).then(function (m2) { return m2 || new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); });
      return caches.match(q, { ignoreSearch: true }).then(function (m3) { return m3 || Response.error(); });
    });
  }));
});
