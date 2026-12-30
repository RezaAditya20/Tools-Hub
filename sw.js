/* Tools Hub - Service Worker
 * Cache: network-first untuk navigasi (halaman selalu segar saat online),
 * stale-while-revalidate untuk aset statis same-origin.
 * /api/* tidak pernah disentuh (data dinamis: settings).
 */
// Bump this version on every deploy so stale-while-revalidate drops old assets.
const CACHE = "tools-hub-v4";

const PRECACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
  "/tools.js",
  "/navbar.js",
  "/page/shared.css",
  "/page/confirm.js",
  "/page/lazy-libs.js",
  "/page/settings.js",
  "/page/theme.js",
  "/page/theme-splash.js",
  "/fontawesome/css/fontawesome.css",
  "/fontawesome/css/regular.css",
  "/fontawesome/css/solid.css",
  "/fontawesome/css/duotone.css",
  "/fontawesome/webfonts/fa-regular-400.woff2",
  "/fontawesome/webfonts/fa-solid-900.woff2",
  "/fontawesome/webfonts/fa-duotone-900.woff2",
  "/page/Address-Fixer.html",
  "/page/Data-Comparer.html",
  "/page/Date-Formatter.html",
  "/page/Document-Scanner.html",
  "/page/Excel-Compare.html",
  "/page/Extract-Subjects.html",
  "/page/Fix-Name.html",
  "/page/HTML-Report-Inspector.html",
  "/page/Italic-Fixer.html",
  "/page/Kalender-Akademik.html",
  "/page/OCR.html",
  "/page/Query-Data-Update.html",
  "/page/Subject-Comparer.html",
  "/page/Username-Maker.html",
  "/page/Variable-Python.html",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.allSettled(
        PRECACHE.map((url) =>
          cache.add(url).catch(() => {
            /* satu gagal tidak boleh menggagalkan install */
          })
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

function isCacheable(res) {
  return res && res.ok && res.type === "basic" && !res.redirected;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  /* Hanya same-origin */
  if (url.origin !== self.location.origin) return;
  /* Endpoint API dinamis: biarkan lewat langsung */
  if (url.pathname.startsWith("/api/")) return;

  /* Navigasi halaman: network-first, fallback cache (offline) */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (isCacheable(res)) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE);
          const cached = await cache.match(req);
          if (cached) return cached;
          const fallback = await cache.match("/index.html");
          if (fallback) return fallback;
          return new Response("Offline", {
            status: 503,
            statusText: "Offline",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        })
    );
    return;
  }

  /* Aset statis: stale-while-revalidate */
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      const network = fetch(req)
        .then((res) => {
          if (isCacheable(res)) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);
      if (cached) return cached;
      const res = await network;
      if (res) return res;
      return new Response("", { status: 504, statusText: "Offline" });
    })
  );
});
