/* Guarda toda la página en el dispositivo para usarla sin internet.
   Si cambiás algún archivo, subí el número de VERSION: así los celulares bajan lo nuevo. */
const VERSION = "nyc-5";
const ARCHIVOS = [
 "./",
 "index.html",
 "estilo.css",
 "app.js",
 "lugares.js",
 "viaje.js",
 "ayuda.js",
 "ingles.js",
 "rutas.js",
 "mapas.js",
 "manifest.webmanifest",
 "icono-192.png",
 "icono-512.png",
 "leaflet.css",
 "leaflet.js",
 "overpass-latin-ext-wght-normal.woff2",
 "overpass-latin-wght-normal.woff2",
 "manhattan.webp",
 "bahia.webp"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("nyc-") && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
