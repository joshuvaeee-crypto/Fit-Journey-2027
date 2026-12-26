const CACHE = “fit-journey-2027-v4”;

self.addEventListener(“install”, event => {
self.skipWaiting();
});

self.addEventListener(“activate”, event => {
event.waitUntil(
caches.keys().then(keys =>
Promise.all(keys.map(key => caches.delete(key)))
).then(() => self.clients.claim())
);
});

self.addEventListener(“fetch”, event => {
if (event.request.method !== “GET”) return;

event.respondWith(
fetch(event.request).catch(() =>
caches.match(event.request).then(cached =>
cached || caches.match(”./index.html”)
)
)
);
});
