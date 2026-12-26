/* NFIU 취업·비자 PWA service worker (root, minimal, static assets only) */
const CACHE_NAME = "nfiu-root-pwa-v3";
const SCOPE_PATH = new URL("./", self.location.href).pathname;

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./data.js",
  "./i18n.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./pages/join-apply.html",
  "./pages/counsel.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // 외부 요청(구글 맵 등)은 절대 가로채지 않는다.
  if (url.origin !== self.location.origin) return;
  // 루트 범위 밖 경로는 건드리지 않는다.
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  // 같은 출처 정적 자산: 네트워크 우선, 실패 시 캐시 폴백
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then(hit => {
          if (hit) return hit;
          if (req.mode === "navigate") return caches.match("./index.html");
          return Response.error();
        })
      )
  );
});
