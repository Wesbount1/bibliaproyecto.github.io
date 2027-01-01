const CACHE_NAME = 'biblia-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './buscador.html',
  './capitulo.html',
  './style.css',
  './manifest.json',
  './img/biblia.jpeg',
  './img/fondoazul.avif',
  './img/fondonegro.webp',
  './img/atardecer.avif',
  './img/favicon.jpeg'
];

// Instalar el service worker y cachear archivos
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// Activar y limpiar cachés viejos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
});

// Interceptar peticiones y servir desde caché (offline first)
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
