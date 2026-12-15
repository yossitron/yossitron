// ציטי כאפליקציה: קודם רשת (כדי שהכל יהיה עדכני), ואם אין חיבור – מהעותק השמור בטלפון.
var C = 'citi-v2';
var SKIP = /\.(mp4|webm|mov|glb|hdr)(\?|$)|\.b64\.txt|script\.google|workers\.dev|googleusercontent/;
function ok(u) { return (u.indexOf(self.location.origin) === 0 || /fonts\.(googleapis|gstatic)\.com/.test(u)) && !SKIP.test(u); }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== C && x !== 'citi-fo'; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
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

// פורום: בדיקת הודעות חדשות ברקע (כשהטלפון מאפשר) והתראה
function foCheck() {
  return caches.open('citi-fo').then(function (c) { return c.match('/__fo_state'); }).then(function (r) { return r ? r.json() : null; }).then(function (st) {
    if (!st || !st.url) return;
    return fetch(st.url + '?forum=1').then(function (r) { return r.json(); }).then(function (j) {
      var T = (j && j.topics) || [], n = 0, first = null;
      T.forEach(function (x) {
        if (x.k === 'main') return;
        var s = st.d[x.id], rel = st.adm || !st.f.length || st.f.indexOf(x.f) >= 0 || s != null;
        if (!rel) return;
        var k = s == null ? ((x.at || 0) > st.base ? Math.max(1, x.n || 0) : 0) : Math.max(0, (x.n || 0) - s);
        if (k) { n += k; if (!first || x.at > first.at) first = x; }
      });
      if (n > (st.total || 0)) {
        st.total = n;
        caches.open('citi-fo').then(function (c) { c.put('/__fo_state', new Response(JSON.stringify(st))); });
        return self.registration.showNotification('הודעה חדשה בפורום', { body: first ? first.t : 'יש הודעות חדשות', icon: 'img/citi.webp', badge: 'img/citi.webp', tag: 'fo-news', data: { u: 'index.html?app=1#forum' } });
      }
    });
  }).catch(function () {});
}
self.addEventListener('periodicsync', function (e) { if (e.tag === 'fo-news') e.waitUntil(foCheck()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var u = (e.notification.data && e.notification.data.u) || 'index.html?app=1';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) {
    for (var i = 0; i < L.length; i++) { if ('focus' in L[i]) { L[i].postMessage({ fo: 'news' }); return L[i].focus(); } }
    return self.clients.openWindow(u);
  }));
});
