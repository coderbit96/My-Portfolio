/* global caches, fetch, self, URL */

const CACHE_NAME = "joydip-portfolio-v3";
const APP_SHELL = ["/", "/manifest.webmanifest", "/icons/favicon-192.png", "/icons/favicon-512.png", "/images/logo-180.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(cacheNames.filter((cacheName) => cacheName !== CACHE_NAME).map((cacheName) => caches.delete(cacheName)))
      )
      .then(() => self.clients.claim())
  );
});

const putInCache = async (request, response) => {
  if (!response || !response.ok) {
    return response;
  }

  const cache = await caches.open(CACHE_NAME);
  cache.put(request, response.clone());
  return response;
};

const networkFirst = async (request) => {
  try {
    return await putInCache(request, await fetch(request));
  } catch {
    return (await caches.match(request)) || (await caches.match("/"));
  }
};

const cacheFirst = async (request) => {
  const cachedResponse = await caches.match(request);
  return cachedResponse || putInCache(request, await fetch(request));
};

/**
 * Serve from cache for speed, but always refresh the entry in the
 * background. Used for code and styles: those are rebuilt on every deploy,
 * and a pure cache-first strategy would pin whatever chunk was cached first
 * and never revalidate it — leaving the browser running stale JavaScript
 * against fresh HTML, which surfaces as "module factory is not available".
 */
const staleWhileRevalidate = async (request) => {
  const cachedResponse = await caches.match(request);
  const networkPromise = fetch(request)
    .then((response) => putInCache(request, response))
    .catch(() => cachedResponse);

  return cachedResponse || networkPromise;
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  // Fonts and images are content-addressed or long-lived, so cache-first is
  // safe. Scripts and styles change on every deploy and must revalidate.
  if (["font", "image"].includes(request.destination)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (["script", "style"].includes(request.destination)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
