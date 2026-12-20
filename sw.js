// Offline-Cache für die Web-App: alles, was das Spiel einmal geladen hat, kommt danach aus dem Cache.
// Bei einer neuen Version CACHE hochzählen, dann wird der alte Cache verworfen.
const CACHE = 'couch-tycoon-17a392adf6';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./","./apple-touch-icon.png","./assets/index-B6adKTKx.js","./gfx/bottle.png","./gfx/controller.png","./gfx/eyes_new_half.png","./gfx/eyes_new_red.png","./gfx/eyes_old_half.png","./gfx/eyes_old_red.png","./gfx/gf_coke.png","./gfx/gf_drink.png","./gfx/gf_empty.png","./gfx/gf_food.png","./gfx/gf_sit.png","./gfx/gf_tray.png","./gfx/h_bite.png","./gfx/h_idle.png","./gfx/m_end.png","./gfx/m_new_idle.png","./gfx/m_new_nobeer.png","./gfx/m_new_puff.png","./gfx/m_new_puff_nobeer.png","./gfx/m_new_vr1.png","./gfx/m_new_vr2.png","./gfx/m_old_idle.png","./gfx/m_old_nobeer.png","./gfx/m_old_puff.png","./gfx/m_old_puff_nobeer.png","./gfx/m_old_vr1.png","./gfx/m_old_vr2.png","./gfx/mirror.png","./gfx/pizza.png","./gfx/room0.png","./gfx/room1.png","./gfx/room2.png","./gfx/room3.png","./gfx/room4.png","./gfx/table.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"])));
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
