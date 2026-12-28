// Geen caching van accountgegevens, configuratie, engine of spelvoortgang.
// Alleen een vriendelijk alternatief wanneer de homepage niet bereikbaar is.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !['/', '/index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Schaakacademie – Geen verbinding</title><style>body{background:#162336;color:#f2f0eb;font:17px/1.6 system-ui,sans-serif;max-width:28rem;margin:20vh auto;padding:24px}h1{color:#e5bc75;font-size:1.55rem}a{display:inline-block;background:#e5bc75;color:#162336;padding:10px 18px;border-radius:6px;font-weight:650;text-decoration:none}</style><h1>Geen internetverbinding</h1><p>Maak opnieuw verbinding om met De Ridder te spelen.</p><a href="/">Probeer opnieuw</a></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'"}}
  )));
});
