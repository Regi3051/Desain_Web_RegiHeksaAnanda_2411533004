const CACHE_NAME = "regi-pwa-v2";
const ASSETS_TO_CACHE = [
"./",
"./index.html",
"./offline.html",
"./manifest.json",
"./style.css",
"./script.js",
"./Image/main.jpg",
"./Image/main1.JPG",
"./Image/Icons/Logo-512.png",
"./Image/Icons/Logo-192.png"
];

// Install service worker dan cache asset
self.addEventListener("install", (event) => {
console.log("Service Worker: Installing...");
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
console.log("Caching all assets");
return cache.addAll(ASSETS_TO_CACHE);
})
);
self.skipWaiting();
});

// Activate service worker dan hapus cache lama
self.addEventListener("activate", (event) => {
console.log("Service Worker: Activating...");
event.waitUntil(
caches.keys().then((keys) => {
return Promise.all(
keys
.filter((key) => key !== CACHE_NAME)
.map((key) => caches.delete(key))
);
})
);
self.clients.claim();
});

// Fetch event — tampilkan offline.html jika gagal
self.addEventListener("fetch", (event) => {
if (event.request.mode === "navigate") {
event.respondWith(
fetch(event.request).catch(() => {
return caches.match("offline.html");
})
);
} else {
event.respondWith(
caches.match(event.request).then((cachedResponse) => {
return cachedResponse || fetch(event.request);
})
);
}
});