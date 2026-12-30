// Juega sin internet: guarda el juego la primera vez y busca una versión nueva cuando hay red.
const C = 'mazmorra-VERSION_CACHE', F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('mazmorra-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || /\.(apk|zip|gz)$/.test(u.pathname)) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))); });

// La ronda: se juega desde la notificación. El estado queda guardado aparte; la página cobra lo ganado al volver.
/*RONDA*/
const RC = 'ronda-guardada', RK = new URL('ronda.json', self.registration.scope).href;
const leeR = () => caches.open(RC).then(c => c.match(RK)).then(r => r ? r.json() : null), ponR = v => caches.open(RC).then(c => c.put(RK, new Response(JSON.stringify(v))));
async function turnoR(a, t) { const g = await leeR() || {}; t = t || g.t; if (!t) return; const s = ronda(g.s, a, Math.random), x = rondaTxt(s, t); await ponR({ s, t }); await self.registration.showNotification(x.tit, { body: x.txt, tag: 'ronda', silent: true, icon: 'icono-192.png', actions: s.fin ? [{ action: 'n', title: t.otra }] : [{ action: 'g', title: t.golpe }, { action: 'c', title: t.cubre }] }); }
self.addEventListener('message', e => { if (e.data && e.data.ronda) e.waitUntil(turnoR('n', e.data.ronda)); });
self.addEventListener('notificationclick', e => { if (['g', 'c', 'n'].includes(e.action)) return e.waitUntil(turnoR(e.action)); e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
