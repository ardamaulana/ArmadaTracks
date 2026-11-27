// Service worker minimal: syarat install PWA, tanpa cache,
// supaya data armada selalu diambil langsung dari server.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
