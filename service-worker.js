const CACHE_VERSION = "familia-trotamundos-v8";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icons/app-icon.png",
  "./assets/images/familia-costa-placeholder.png",
  "./css/tokens.css",
  "./css/base.css",
  "./css/layout.css",
  "./css/components.css",
  "./css/views.css",
  "./css/responsive.css",
  "./data/trip-data.js",
  "./js/app.js",
  "./js/router.js",
  "./js/store.js",
  "./js/components/navigation.js",
  "./js/components/checklist.js",
  "./js/services/storage-service.js",
  "./js/services/weather-service.js",
  "./js/services/checklist-sync-service.js",
  "./js/utils/dates.js",
  "./js/utils/dom.js",
  "./js/views/home-view.js",
  "./js/views/route-view.js",
  "./js/views/destinations-view.js",
  "./js/views/stays-view.js",
  "./js/views/more-view.js"
  ,"./js/views/install-view.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached ?? caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached ?? fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
