// bitelang 서비스 워커: 앱 파일을 저장해 두고 오프라인에서도 열리게 한다.
// 앱을 고친 뒤 배포할 때 아래 버전 숫자를 하나 올리면 옛 저장본이 지워진다.
const CACHE_NAME = 'bitelang-v15';
const APP_FILES = [
  './',
  './index.html',
  './data/en-placement.js',
  './data/en-business.js',
  './data/en-interview.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
const NETWORK_TIMEOUT_MS = 3000; // 인터넷이 느리면 3초 뒤 저장본을 보여 준다

// 설치: 앱 파일 저장
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// 활성화: 옛 버전 저장본 삭제
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  // 우리 사이트 파일만 다룬다 (Gemini API 요청은 건드리지 않음)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    // 화면(index.html): 인터넷 먼저 → 실패하거나 느리면 저장본
    event.respondWith(networkFirst(req));
  } else {
    // 아이콘 등: 저장본 먼저 → 없으면 인터넷
    event.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
  }
});

function networkFirst(req) {
  return new Promise(resolve => {
    let settled = false;
    const fromCache = () =>
      caches.match(req).then(hit => hit || caches.match('./index.html'));

    // 느리면 일단 저장본으로
    const timer = setTimeout(() => {
      fromCache().then(hit => {
        if (hit && !settled) { settled = true; resolve(hit); }
      });
    }, NETWORK_TIMEOUT_MS);

    fetch(req)
      .then(res => {
        clearTimeout(timer);
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        if (!settled) { settled = true; resolve(res); }
      })
      .catch(() => {
        clearTimeout(timer);
        fromCache().then(hit => {
          if (!settled) {
            settled = true;
            resolve(hit || new Response('오프라인입니다. 인터넷에 연결한 뒤 다시 열어 주세요.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            }));
          }
        });
      });
  });
}
