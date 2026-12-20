const CACHE = "eight-track-v4";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./img/bassgtr.webp", "./img/boombox.webp", "./img/console.webp", "./img/drumkit.webp", "./img/drummachine.webp", "./img/duet.webp", "./img/guitar.webp", "./img/headphones.webp", "./img/horns.webp", "./img/metronome.webp", "./img/mic.webp", "./img/modular.webp", "./img/monitors.webp", "./img/pencil.webp", "./img/phone.webp", "./img/piano.webp", "./img/radio.webp", "./img/rhodes.webp", "./img/sampler.webp", "./img/strings.webp", "./img/subwoofer.webp", "./img/synth.webp", "./img/tex-paper.webp", "./img/tex-vinyl.webp", "./img/turntable.webp"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ASSETS.map((u) =>
        fetch(new Request(u, { cache: "reload" }))
          .then((r) => (r.ok ? c.put(u, r) : undefined))
          .catch(() => undefined)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "skipWaiting") self.skipWaiting();
});

const isPage = (req) => req.mode === "navigate" || /\/(index\.html)?$/.test(new URL(req.url).pathname);

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const path = new URL(req.url).pathname;
  if (/\/(sw\.js|version\.json)$/.test(path)) {
    e.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }
  if (isPage(req)) {
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")))
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
