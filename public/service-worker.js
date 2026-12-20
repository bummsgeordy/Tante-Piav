const scope = self.registration.scope;
const prefix = "tante-piav-pwa-" + scope + ":";
const version = prefix + "__RELEASE__";
const files = ["__FILES__"];
const assets = new Set(files.map(file => new URL(file, scope).href));

self.addEventListener("install", event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(Array.from(assets, url => new Request(url, { cache: "reload" })))
  ));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(key => key.startsWith(prefix) && key !== version)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") event.waitUntil(self.skipWaiting());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;

  const url = new URL(request.url);
  url.search = "";
  // All hash routes share the same cached HTML document.
  url.hash = "";
  const index = new URL("index.html", scope).href;
  const target = url.href === scope ? index : url.href;
  if (!assets.has(target)) return;

  // Never mix HTML from a waiting release with older cached chunks.
  event.respondWith(caches.open(version)
    .then(cache => cache.match(target, { ignoreVary: true }))
    .then(response => response || fetch(request)));
});
