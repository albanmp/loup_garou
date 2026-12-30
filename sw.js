/* Jeu hors ligne : tout est mis en cache à la première visite.
   En ligne, la version la plus récente est toujours demandée d'abord. */
const CACHE = 'loup-garou-v7';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192-v5.png', 'icon-512-v5.png',
  'icon-plein-192-v4.png', 'icon-plein-512-v4.png', 'apple-touch-icon-v4.png',
  /* Voix par défaut et fonds sonores ; les autres voix sont gardées dès leur première écoute */
  'sons/voix.json', 'sons/voix-conteur.mp3', 'sons/pluie.mp3', 'sons/orage.mp3', 'sons/riviere.mp3', 'sons/feu.mp3', 'sons/foret.mp3', 'sons/tambours.mp3',
  'fonts/alegreya-sans-latin-400-normal.woff2', 'fonts/alegreya-sans-latin-500-normal.woff2',
  'fonts/alegreya-sans-latin-700-normal.woff2', 'fonts/alegreya-sans-latin-800-normal.woff2',
  'fonts/grenze-gotisch-latin-700-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('loup-garou-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(r, { ignoreSearch: true });
    if (saved && r.url.includes('/sons/')) return saved;
    const net = fetch(r).then(async res => { if (res.ok) await cache.put(r, res.clone()); return res; });
    if (!saved) return net;
    /* Réseau absent, trop lent (3 s) ou en erreur : la copie enregistrée prend le relais */
    const late = new Promise(ok => setTimeout(ok, 3000));
    e.waitUntil(net.catch(() => {}));
    const res = await Promise.race([net.catch(() => null), late]);
    return res && res.ok ? res : saved;
  })());
});
