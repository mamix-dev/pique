// Pique service worker: lets the app open offline and install to the home screen.
// Supabase (logins, scores) is never cached; it always goes to the network.
const VERSION = "pique-v32";
const APP = ["./", "index.html", "themes.js", "media.js", "media-more.js", "coach.js", "verbs.js", "content.js", "app.js", "course.js", "course-extra.js", "trainers.js", "side-index.js", "sides/acu.js", "sides/ani.js", "sides/arq.js", "sides/art.js", "sides/beb.js", "sides/cue.js", "sides/dep.js", "sides/esq.js", "sides/hob.js", "sides/hum.js", "sides/ia.js", "sides/med.js", "sides/mun.js", "sides/nat.js", "sides/ofi.js", "sides/par.js", "sides/pop.js", "sides/sci.js", "sides/soc.js", "sides/tec.js", "sides/tra.js", "sides/via.js", "sides/vid.js", "more.js", "dict.js", "dict-side.js", "dict-core.js", "config.js", "vendor/supabase.js", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Fonts: cache first.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION + "-fonts").then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === "opaque") c.put(req, res.clone());
      return res;
    }));
    return;
  }
  // Anything else off this site (Supabase included): leave alone.
  if (url.origin !== self.location.origin) return;
  // The app itself: network first so updates show up, cache when offline.
  e.respondWith(fetch(req, {cache: "no-cache"}).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
