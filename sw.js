const CACHE = "bahja-bike-v24-4-navigation-fix";
const CORE = [
  "./", "./index.html", "./manifest.webmanifest", "./route.json",
  "./Ride_to_Koutoubia_Gardens.gpx", "./icon-192.png", "./icon-512.png",
  "./hero-koutoubia-bahja.jpeg", "./bahja-bike-real-bicycle.webp", "./start-recording.mp3", "./start-recording-ar.mp3", "./bahja-bike-logo.png",
  "./audio/bahia-palace-en.mp3", "./audio/bahia-palace-ar.mp3", "./audio/jemaa-elfna-en.mp3", "./audio/jemaa-elfna-ar.mp3",
  "./welcome-photos/marrakech-medina-archway.jpg",
  "./welcome-photos/marrakech-medina-alley.jpg",
  "./welcome-photos/jemaa-elfna-sunset-user.jpg",
  "./welcome-photos/marrakech-garden-pavilion-user.jpg",
  "./welcome-photos/bahja-bike-koutoubia-cycling-user.jpg",
  "./welcome-photos/saadian-tombs-user.jpeg",
  "./welcome-photos/el-badi-palace-user.jpeg",
  "./welcome-photos/koutoubia-gardens-user.jpeg",
  "./welcome-photos/IMG_1554.jpeg",
  "./welcome-photos/IMG_1555.jpeg",
  "./welcome-photos/IMG_1556.jpeg",
  "./welcome-photos/IMG_1557.jpeg",
  "./welcome-photos/IMG_1565.jpeg",
  "./welcome-photos/IMG_1570.jpeg",
  "./welcome-photos/IMG_1571.jpeg",
  "./welcome-photos/IMG_1572.jpeg",
  "./welcome-photos/IMG_1573.jpeg",
  "./welcome-photos/IMG_1574.jpeg",
  "./welcome-photos/IMG_1575.jpeg",
  "./welcome-photos/IMG_1576.jpeg",
  "./welcome-photos/IMG_1578.jpeg",
  "./welcome-photos/IMG_1757.jpeg",
  "./welcome-photos/IMG_1758.jpeg",
  "./welcome-photos/IMG_1759.jpeg",
  "./landmarks/bahia-01.jpg", "./landmarks/bahia-02.jpg", "./landmarks/bahia-03.jpg",
  "./landmarks/bahia-04.jpg", "./landmarks/bahia-05.jpg", "./landmarks/bahia-06.jpg",
  "./landmarks/bahia-07.jpg", "./landmarks/bahia-souk-01.jpg",
  "./landmarks/bahia-01.jpg", "./landmarks/bahia-02.jpg", "./landmarks/bahia-03.jpg",
  "./landmarks/bahia-04.jpg", "./landmarks/bahia-05.jpg", "./landmarks/bahia-06.jpg",
  "./landmarks/bahia-07.jpg", "./landmarks/bahia-souk-01.jpg"
];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(async cache => {
      // Cache core files independently: one optional/missing photo must not
      // prevent the whole app shell from being installed for offline use.
      await Promise.allSettled([...new Set(CORE)].map(async asset => {
        try {
          const response = await fetch(asset, { cache: "reload" });
          if (response.ok) await cache.put(asset, response);
        } catch (error) {
          console.warn("BAHJA BIKE: offline asset not cached", asset, error);
        }
      }));
    }).then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Leave third-party map tiles and CDN assets to their own network/cache behavior.
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone(); caches.open(CACHE).then(cache => cache.put("./index.html", copy));
      return response;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(request, copy)); }
    return response;
  })));
});
