"use strict";

const CACHE_NAME = "taios-pwa-shell-v1";

const OFFLINE_URL = "/offline.html";

const SAFE_STATIC_ASSETS = [
  OFFLINE_URL,
  "/images/tobee-logo.jpg",
  "/icon-192x192.png",
  "/icon-512x512.png",
  "/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SAFE_STATIC_ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("taios-pwa-shell-") &&
                key !== CACHE_NAME,
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  /*
   * Never intercept or cache API traffic.
   * Authentication and CRM/business data must remain network-authoritative.
   */
  if (url.pathname.startsWith("/api/")) {
    return;
  }

  /*
   * Cache only the explicitly approved static PWA shell assets.
   */
  if (SAFE_STATIC_ASSETS.includes(url.pathname)) {
    event.respondWith(
      caches
        .match(request)
        .then((cached) => cached || fetch(request)),
    );

    return;
  }

  /*
   * For page navigation:
   * - use the live network response whenever available;
   * - do not store authenticated pages;
   * - show the static offline page only when the network is unavailable.
   */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match(OFFLINE_URL)),
    );
  }
});
