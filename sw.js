// Keeps the game usable with no connection. Pages and scripts always come from the network when
// there is one, so updates show up straight away; the saved copy is only a fallback. Models and
// pictures the player chose to download are served from the device.
const SHELL = 'apexhour-shell-v1', PACK = 'apexhour-pack';
const OUTSIDE = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url), own = u.origin === location.origin;
  if (!own && !OUTSIDE.includes(u.hostname)) return;
  if (own && /\/(models|assets|sounds)\//.test(u.pathname)) {
    e.respondWith(caches.open(PACK).then(c => c.match(u.origin + u.pathname)).then(hit => hit || fetch(r)));
    return;
  }
  const key = own ? u.origin + u.pathname : r.url;                 // one saved copy per page, whatever is after the question mark
  e.respondWith(fetch(r).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(key, copy)).catch(() => {}); }
    return res;
  }).catch(() => caches.open(SHELL).then(c => c.match(key)).then(hit => hit || Response.error())));
});
