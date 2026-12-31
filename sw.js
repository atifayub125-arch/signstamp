
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  e.respondWith(caches.open('signstamp-v1').then(async cache => {
    try {
      const res = await fetch(e.request);
      cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(e.request)) || Response.error();
    }
  }));
});
