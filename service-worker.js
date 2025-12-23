var CACHE_NAME = "madwork-v1";
var FILES = [
  "./",
  "index.html",
  "offline.html",
  "manifest.json"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES);
    })
  );
});

self.addEventListener("fetch", function (e) {
  e.respondWith(
    fetch(e.request).catch(function () {
      return caches.match(e.request)
        .then(function (res) {
          return res || caches.match("offline.html");
        });
    })
  );
});
