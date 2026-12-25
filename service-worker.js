const CACHE_VERSION = "familia-trotamundos-launcher-v7";
const APP_SHELL = [
  "./",
  "./index.html",
  "./elegir-viaje.html",
  "./acceso.html",
  "./access.js?v=7",
  "./gate.js?v=7",
  "./entre-acantilados-y-mareas.html",
  "./selva-negra-2026/assets/colmar.jpg",
  "./manifest.webmanifest",
  "./assets/icons/app-icon.png",
  "./assets/images/familia-costa-placeholder.png",
  "./css/tokens.css",
  "./css/base.css",
  "./css/layout.css?v=7",
  "./css/components.css",
  "./css/views.css",
  "./css/responsive.css?v=7",
  "./data/trip-data.js",
  "./js/app.js?v=7",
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
  "./js/views/more-view.js?v=7"
  ,"./js/views/install-view.js"
];

const root = new URL(self.registration.scope);
const absolute = path => new URL(path, root).href;
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache =>
    cache.addAll(APP_SHELL.map(path => new Request(absolute(path), {cache: "reload"})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key =>
    key !== CACHE_VERSION && (/^familia-trotamundos-v\d+$/.test(key) || key.startsWith("familia-trotamundos-launcher-"))
  ).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const relative = url.pathname.slice(root.pathname.length);
  // The winter guide has its own narrower service worker. Never serve summer HTML for its URLs.
  if (relative.startsWith("selva-negra-2026/") && relative !== "selva-negra-2026/assets/colmar.jpg") return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    try {
      const response = await fetch(request, {cache: "no-cache"});
      if (!response.ok) return response;
      await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch {
      const stored = await cache.match(request) || await cache.match(request, {ignoreSearch:true});
      if (stored) return stored;
      if (request.mode === "navigate") {
        // Only the two exact selector paths may resolve to the main selector.
        if (relative === "" || relative === "index.html") return await cache.match(absolute("./index.html")) || Response.error();
        if (relative === "acceso.html") return await cache.match(absolute("./acceso.html")) || Response.error();
        if (relative === "elegir-viaje.html") return await cache.match(absolute("./elegir-viaje.html")) || Response.error();
        if (relative === "entre-acantilados-y-mareas.html") return await cache.match(absolute("./entre-acantilados-y-mareas.html")) || Response.error();
      }
      return Response.error();
    }
  })());
});
