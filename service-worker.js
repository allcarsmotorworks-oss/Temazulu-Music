const CACHE='temazulu-production-2';
const FILES=['./','./index.html','./css/app.css','./js/app.js','./data/songs.json','./assets/images/temazulu.jpg','./assets/images/lusuku.jpg','./assets/images/jesu.jpg','./assets/images/awungimelanga.jpg','./assets/images/church.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
