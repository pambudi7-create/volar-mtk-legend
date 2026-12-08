const CACHE_NAME = "prisma-legends-v2.0";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "../ranks/warior.png",
  "../ranks/elite.png",
  "../ranks/master.png",
  "../ranks/grandmaster.png",
  "../ranks/epic.png",
  "../ranks/legend.png",
  "../ranks/mythic.png",
  "../ranks/mythicprisma.png",
  "../ranks/mythicvolume.png",
  "../ranks/immortalgeometri.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Jangan cache request API Google Apps Script agar soal dan skor selalu real-time
  if (event.request.url.includes("script.google.com")) {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
