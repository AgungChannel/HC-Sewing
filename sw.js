// Service Worker v2 — Khusus aset lokal PWA, TIDAK mencegat request API Google Apps Script
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url || '';

  // Jangan cegat request POST atau request lintas domain (script.google.com, CDN, dll)
  if (
    event.request.method !== 'GET' ||
    !url.startsWith(self.location.origin) ||
    url.includes('script.google.com') ||
    url.includes('googleusercontent.com')
  ) {
    return;
  }

  event.respondWith(fetch(event.request));
});
