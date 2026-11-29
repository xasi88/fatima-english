// Работа без интернета. Свой кэш с приставкой проекта (скилл «Выкладка», 5).
const CACHE = "fatima-english-v2";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png",
  "fonts/nunito.woff2", "css/vars.css", "css/app.css", "css/map.css", "css/game.css", "css/sheet.css",
  "js/app.js", "js/screens.js", "js/store.js", "js/words.js", "js/lessons.js", "js/lessons-a.js",
  "js/lessons-b.js", "js/levels.js", "js/play.js", "js/speech.js", "js/art.js", "js/install.js", "js/version.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" })))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k.startsWith("fatima-english-") && k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Сначала сеть, без сети из кэша: новая версия видна сразу.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    const copy = r.clone();
    if (r.ok) caches.open(CACHE).then((c) => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))));
});
