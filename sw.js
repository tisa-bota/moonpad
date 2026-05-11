// Moon Pad — Service Worker
// __BUILD_HASH__ は GitHub Actions が自動でコミットSHAに置換します
const VERSION = '__BUILD_HASH__';
const CACHE_NAME = `moonpad-${VERSION}`;

const ASSETS = [
  '/moonpad/',
  '/moonpad/index.html',
  '/moonpad/manifest.json',
  '/moonpad/icon-192.png',
  '/moonpad/icon-512.png',
];

// インストール：アセットをキャッシュに追加
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// アクティベート：古いバージョンのキャッシュを全削除
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith('moonpad-') && k !== CACHE_NAME)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// フェッチ：キャッシュ優先、なければネットワーク
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request)
      .then(cached => cached || fetch(e.request))
  );
});
