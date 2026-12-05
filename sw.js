// অফলাইনে চালানোর জন্য সার্ভিস ওয়ার্কার (v6)
var CACHE = "emi-calc-v6";
var FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png",
  "./logo-mark.png", "./google-config.js", "./fira-Medium.woff", "./fira-SemiBold.woff", "./fira-Bold.woff"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
// নেটওয়ার্ক আগে, না পেলে ক্যাশ: আপডেট সবসময় পাওয়া যায়, অফলাইনেও চলে
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
