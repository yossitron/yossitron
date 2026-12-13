// ציטי כאפליקציה: עובר תמיד לרשת, כדי שהאתר יתעדכן מיד. בלי רשת מציג הודעה קצרה.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ציטי</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#17123F;color:#fff;font:18px system-ui,Arial;text-align:center;padding:24px"><div><b style="color:#FFD24A;font-size:24px">אין חיבור לאינטרנט</b><p>ציטי צריך אינטרנט כדי לענות. נסו שוב כשיש קליטה.</p><button onclick="location.reload()" style="font:inherit;font-weight:800;border:0;border-radius:12px;padding:12px 22px;background:#FFC21A;color:#17123F">לנסות שוב</button></div></body></html>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
