// Offline-Cache für die Web-App: alles, was das Spiel einmal geladen hat, kommt danach aus dem Cache.
// Bei einer neuen Version CACHE hochzählen, dann wird der alte Cache verworfen.
const CACHE = 'couch-tycoon-v5'; // v5: Book-of-Rah-Sound

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./","./apple-touch-icon.png","./assets/index-oR2s5aLq.js","./gfx/bottle.png","./gfx/controller.png","./gfx/eyes_new_half.png","./gfx/eyes_new_red.png","./gfx/eyes_old_half.png","./gfx/eyes_old_red.png","./gfx/gf_coke.png","./gfx/gf_drink.png","./gfx/gf_empty.png","./gfx/gf_food.png","./gfx/gf_tray.png","./gfx/h_bite.png","./gfx/h_idle.png","./gfx/m_call.png","./gfx/m_new_idle.png","./gfx/m_new_phone.png","./gfx/m_new_phone_sip.png","./gfx/m_new_sip.png","./gfx/m_old_idle.png","./gfx/m_old_phone.png","./gfx/m_old_phone_sip.png","./gfx/m_old_sip.png","./gfx/mirror.png","./gfx/pizza.png","./gfx/roller.png","./gfx/room0.jpg","./gfx/room1.jpg","./gfx/room2.jpg","./gfx/room3.jpg","./gfx/room4.jpg","./gfx/sany_call.png","./gfx/street.jpg","./gfx/table.png","./gfx/w2_boombox.png","./gfx/w2_cables.png","./gfx/w2_daniel.png","./gfx/w2_dawid.png","./gfx/w2_hannes.png","./gfx/w2_hannes_hit.png","./gfx/w2_jan.png","./gfx/w2_kevin.png","./gfx/w2_mk_hit.png","./gfx/w2_mk_idle.png","./gfx/w2_mk_punch.png","./gfx/w2_mk_sip.png","./gfx/w2_mk_syr_stab.png","./gfx/w2_mk_syr_up.png","./gfx/w2_mk_twitch.png","./gfx/w2_mk_wake.png","./gfx/w2_mk_windup.png","./gfx/w2_park0.jpg","./gfx/w2_park1.jpg","./gfx/w2_park2.jpg","./gfx/w2_park3.jpg","./gfx/w2_park4.jpg","./gfx/w2_sany.png","./gfx/w2_stephan.png","./gfx/w3_dawid.png","./gfx/w3_dawid_benzo.png","./gfx/w3_dawid_chain.png","./gfx/w3_dawid_pills.png","./gfx/w3_end.jpg","./gfx/w3_front1.png","./gfx/w3_front2.png","./gfx/w3_hannes.png","./gfx/w3_hannes_mega.png","./gfx/w3_jan.png","./gfx/w3_kevin.png","./gfx/w3_mani.png","./gfx/w3_mani_game.png","./gfx/w3_room0.jpg","./gfx/w3_room1.jpg","./gfx/w3_room2.jpg","./gfx/w3_zombie.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./sfx/rah_spin.m4a","./sfx/rah_win.m4a"])));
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
