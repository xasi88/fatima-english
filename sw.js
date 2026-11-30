// Работа без интернета. Свой кэш с приставкой проекта (скилл «Выкладка», 5).
const CACHE = "fatima-english-v5";
// Картинки слов и львёнка (js/pics.js, брендбук 3)
const IMG = ("apple ball cat dog egg fish gift hat ink jam kite leaf moon nut orange pig queen rain sun tree umbrella van web box "
  + "yoyo zip bag map bed pen hen fox pot bus cup bug lev lev-rad parovoz fon vagon-letters vagon-sounds vagon-syllables vagon-words").split(" ").map((n) => `img/${n}.webp`);
const FILES = [
  "./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png",
  "fonts/nunito.woff2", "css/vars.css", "css/app.css", "css/home.css", "css/game.css",
  "js/app.js", "js/screens.js", "js/store.js", "js/data.js", "js/pics.js", "js/levels.js",
  "js/play.js", "js/speech.js", "js/art.js", "js/install.js", "js/version.js",
];

self.addEventListener("install", (e) => {
  // Свои файлы и все живые записи голоса из audio/index.json.
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll([...FILES, ...IMG].map((f) => new Request(f, { cache: "no-cache" })));
    const j = await (await fetch("audio/index.json", { cache: "no-cache" })).json();
    await c.addAll(["audio/index.json", ...Object.values(j.clips).map((x) => "audio/" + x.f)]);
  }));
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
