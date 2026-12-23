'use strict';
/* 困りごとから相談へ・そよぎ Service Worker
   ・install時に実行ファイルをprecache / HTMLはnetwork-first / その他はcache-first
   ・開発/検証用ファイル(_始まり)はキャッシュしない
   🔴 更新のたびに CACHE 名を上げる。screens/ に画面を足したら ASSETS にも足す(_check.js が照合) */
const CACHE = 'komari-v39';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './audio.js',
  './tap.js',
  './i18n.js',
  './data.js',
  './photo.js',
  './app.js',
  './screens/router.js',
  './screens/ui.js',
  './screens/home.js',
  './screens/flow.js',
  './screens/names.js',
  './screens/madoguchi.js',
  './screens/learn.js',
  './manifest.json',
  './privacy.html',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // 消すのは自分の古い箱だけ。同じ置き場(GitHub Pages)のほかのアプリや SOYOAI の AI本体の箱を消さない(2026-12-23)
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.indexOf('komari-v') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin && u.pathname.split('/').pop().startsWith('_')) return;
  const isHTML = e.request.mode === 'navigate' || (e.request.headers.get('accept') || '').includes('text/html');
  if (isHTML) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res.ok && u.origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && u.origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }))
  );
});
