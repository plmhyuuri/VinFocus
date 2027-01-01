// Service worker for VinFocus.
// Version comes from the registration URL (`/sw.js?v=<asset version>`), so a
// new deploy automatically gets fresh caches and removes old ones.
const VERSION = new URL(self.location.href).searchParams.get("v") || "dev";
const STATIC_CACHE = `vinfocus-static-${VERSION}`;
const API_CACHE = `vinfocus-api-${VERSION}`;
const API_TIMEOUT_MS = 5000;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  const keepCaches = [STATIC_CACHE, API_CACHE];
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names
          .filter((name) => name.startsWith("vinfocus-") && !keepCaches.includes(name))
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

async function networkFirstWithTimeout(request, timeoutMs = API_TIMEOUT_MS) {
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("timeout")), timeoutMs)
  );

  try {
    const response = await Promise.race([fetch(request), timeoutPromise]);
    if (response.ok) {
      const clone = response.clone();
      caches.open(API_CACHE).then((cache) => cache.put(request, clone));
    }
    return response;
  } catch (error) {
    // Only fall back to the persistent cache on genuine offline/network errors.
    // A timeout means the network is slow but we still prefer the live response
    // over serving stale cached data to the user.
    if (error.message === "timeout") {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const clone = response.clone();
          caches.open(API_CACHE).then((cache) => cache.put(request, clone));
        }
        return response;
      } catch {
        // Network truly failed; fall through to cached data below.
      }
    }
    const cached = await caches.match(request);
    if (cached) {
      const headers = new Headers(cached.headers);
      headers.set("X-Offline", "true");
      return new Response(cached.body, {
        status: cached.status,
        statusText: cached.statusText,
        headers,
      });
    }
    return new Response(
      JSON.stringify({ error: "You are offline. Showing cached data." }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }
}

// Static assets are served from the cache while a fresh copy updates the cache
// in the background. CSS/JS URLs are versioned, so cached entries never go stale.
async function staleWhileRevalidate(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);

  if (cached) {
    network.catch(() => {});
    return cached;
  }
  const response = await network;
  if (response) return response;
  return new Response("", { status: 504, statusText: "Offline" });
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.method !== "GET") return;

  if (url.pathname.startsWith("/api/")) {
    event.respondWith(networkFirstWithTimeout(event.request));
    return;
  }

  if (url.pathname.startsWith("/static/")) {
    event.respondWith(staleWhileRevalidate(event.request));
  }
});
