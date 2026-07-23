/* Service worker: hace que la app funcione sin conexión.
   ESTRATEGIA:
     - contenido.js  -> RED PRIMERO. Así, si tú publicas materia nueva,
                        el móvil la coge en cuanto tenga internet.
     - lo demás      -> CACHÉ PRIMERO. Arranca instantáneo y sin datos.
   Si cambias index.html o los estilos, sube el número de CACHE. */

const CACHE = "estudia2eso-v4";
const BASE = [
  "./",
  "./index.html",
  "./contenido.js",
  "./manifest.json",
  "./icono-192.png",
  "./icono-512.png",
  "./icono-512-mask.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const esContenido = e.request.url.includes("contenido.js");

  if (esContenido) {
    e.respondWith(
      fetch(e.request)
        .then(r => {
          const copia = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
          return r;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(r => {
        const propio = e.request.url.startsWith(self.location.origin);
      const fuente = /fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
      if (r.ok && (propio || fuente)) {
          const copia = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
        }
        return r;
      }).catch(() => new Response("Sin conexión", {status: 503}));
    })
  );
});
