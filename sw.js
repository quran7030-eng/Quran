/* حفظي — service worker
   shell: app files, cached on install.
   pages: the Madinah mushaf images from jsDelivr, cached as she reads or when she
          asks for the full download. Kept across app updates.
   audio: never here. Each surah she downloads is stored whole in IndexedDB by the app. */
const V='276';
const APP = 'hifzi-';            /* every cache this app owns starts with this */
const SHELL = APP + 'shell-v' + V;
const PAGES = APP + 'pages-v1';
const PAGES_HOST = 'cdn.jsdelivr.net';

const ASSETS = [
  './', './index.html', './read.html', './manifest.webmanifest', './manifest-quran.webmanifest',
  './icon-192.png', './icon-512.png',
  './AmiriQuran.woff2', './uh9.woff2',
  './cover-pin-clean.webp', './cover-pin2-clean.webp', './cover-sky2.webp', './cover-sky3.webp',
  './cover-loop.mp4',
  /* the ayah text the استماع strip draws from: in the shell so the card renders on a cold
     offline start, with no search run first. The same file feeds the search panel. */
  './quran-search.json',
  /* the mutashabihat groups: a small CC0 file, in the shell so the sheet works offline */
  './mutashabihat.json',
  /* معنى الكلمة: the layer and the word boxes it reads */
  './wakelock.js', './wordboxes.json',
  /* the meanings themselves: in the shell so a card works offline from the first launch */
  './gharib.json',
  /* أسباب النزول: معاها في الهيكل عشان الشيت يشتغل من غير نت */
  './asbab_s1_v343.json',
  /* أحكام المدود: التلوين على كارت الاستماع — أوفلاين من أول تشغيل */
  './tajweed_madd_v1.json', './tajweed_ahkam_v1.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(SHELL)
      .then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      /* only this app's own obsolete caches. Other apps on the same origin
         (Azkar, Salah, anything else under the same github.io account) keep theirs. */
      .then(keys => Promise.all(
        keys.filter(k => k.indexOf(APP + 'shell-v') === 0 && k !== SHELL)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* mushaf page images: cache first, then network, and keep what we get */
  if (url.hostname === PAGES_HOST && url.pathname.indexOf('/mushaf-madani-cdn') > -1) {
    e.respondWith(
      caches.open(PAGES).then(c =>
        c.match(req).then(hit => hit || fetch(req).then(res => {
          if (res && res.ok) c.put(req, res.clone()).catch(() => {});
          return res;
        }).catch(() => hit))
      )
    );
    return;
  }

  /* audio and other CDNs: straight to the network, the app stores downloads itself */
  if (url.origin !== self.location.origin) return;

  /* the page itself: network first, cache only when offline. A cache-first page is what
     pinned a phone to the previous build after an upload and needed a second open. */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)).catch(() => {}); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true })
        .then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(SHELL).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
