// El simulador comparte memoria entre la ventana y el programa que corre, y el navegador solo lo permite si la página llega con estas
// dos cabeceras. GitHub Pages no deja ponerlas, así que las agrega este archivo. No guarda ni envía nada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const q = e.request; if (new URL(q.url).origin !== self.location.origin || (q.cache === 'only-if-cached' && q.mode !== 'same-origin')) return;
  e.respondWith(fetch(q).then(r => {
    if (!r.status || r.type === 'opaque' || r.type === 'opaqueredirect') return r;
    const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'require-corp'); h.set('Cross-Origin-Resource-Policy', 'same-origin');
    return new Response([204, 205, 304].includes(r.status) ? null : r.body, { status: r.status, statusText: r.statusText, headers: h });
  }));
});
