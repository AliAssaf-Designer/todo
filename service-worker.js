const CACHE_NAME = "todo-react-v1";

// ❌ لا تضع manifest هنا أبداً
const STATIC_ASSETS = ["./", "./index.html"];

/* Install */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)),
  );
  self.skipWaiting();
});

/* Activate */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        }),
      ),
    ),
  );
  self.clients.claim();
});

/* Fetch */
self.addEventListener("fetch", (event) => {
  // ✅ تجاهل أي شيء غير http/https
  if (!event.request.url.startsWith("http")) return;

  // ✅ تجاهل manifest
  if (event.request.url.endsWith("manifest.json")) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        // لا تخزن إلا GET و responses صحيحة
        if (
          event.request.method === "GET" &&
          response &&
          response.status === 200
        ) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone);
          });
        }
        return response;
      });
    }),
  );
});
