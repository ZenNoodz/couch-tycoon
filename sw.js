// Offline-Cache für die Web-App: alles, was das Spiel einmal geladen hat, kommt danach aus dem Cache.
// Bei einer neuen Version CACHE hochzählen, dann wird der alte Cache verworfen.
const CACHE = 'couch-tycoon-22f98c4aed';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./","./apple-touch-icon.png","./assets/index-Nfe6CO8l.js","./gfx/bottle.png","./gfx/controller.png","./gfx/eyes_new_half.png","./gfx/eyes_new_red.png","./gfx/eyes_old_half.png","./gfx/eyes_old_red.png","./gfx/gf_coke.png","./gfx/gf_drink.png","./gfx/gf_empty.png","./gfx/gf_food.png","./gfx/gf_tray.png","./gfx/h_bite.png","./gfx/h_idle.png","./gfx/m_call.png","./gfx/m_new_idle.png","./gfx/m_new_phone.png","./gfx/m_new_phone_sip.png","./gfx/m_new_sip.png","./gfx/m_old_idle.png","./gfx/m_old_phone.png","./gfx/m_old_phone_sip.png","./gfx/m_old_sip.png","./gfx/mirror.png","./gfx/pizza.png","./gfx/roller.png","./gfx/room0.jpg","./gfx/room1.jpg","./gfx/room2.jpg","./gfx/room3.jpg","./gfx/room4.jpg","./gfx/sany_call.png","./gfx/street_loop.jpg","./gfx/table.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"])));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Seite selbst: zuerst Netz (für Updates), sonst Cache. Alles andere: zuerst Cache.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => { caches.open(CACHE).then((c) => c.put(req, res.clone())); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html'))),
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })),
  );
});
