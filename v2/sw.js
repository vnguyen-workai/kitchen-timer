// v2 has been retired. This replaces the old service worker on devices that installed it:
// it deletes the saved offline copy, removes itself and reloads open windows onto the retired notice.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('kitchen-log-v2app')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    wins.forEach(w => w.navigate(w.url).catch(() => {}));
  })());
});
