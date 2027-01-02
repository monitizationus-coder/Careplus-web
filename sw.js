const CACHE = "careplus-pwa-v81";
const SHELL = ["./", "./index.html", "./manifest.json", "./icon-cp.svg", "./privacy.html", "./terms.html", "./404.html"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  // Firebase/Auth/Firestore and any cross-origin or non-GET traffic: network only, never cached.
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (event.request.mode === "navigate") {
    // v7.0 instant open: cached app shell foran khulta hai (network ka
    // intezar nahi), fresh copy background me cache ho jati hai aur
    // agli dafa khulne par naya version milta hai. Pehli dafa (cache
    // khali) network se aata hai. Ctrl+F5 hamesha fresh lata hai.
    event.respondWith(caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(c => c.put(event.request, copy));
        }
        return response;
      });
      if (cached) {
        event.waitUntil(network.catch(() => {}));
        return cached;
      }
      return network.catch(() => caches.match("./index.html"));
    }));
    return;
  }
  // Icons/manifest: cache-first.
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(c => c.put(event.request, copy));
    return response;
  })));
});
