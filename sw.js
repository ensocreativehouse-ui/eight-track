const CACHE = "eight-track-v7-1";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192-b8.png", "./icon-512-b8.png", "./apple-touch-icon-b8.png", "./favicon-32-b8.png", "./icon-maskable-512-b8.png", "./img/bassgtr.webp", "./img/boombox.webp", "./img/chaos.webp", "./img/check.webp", "./img/clipboard.webp", "./img/console.webp", "./img/cut.webp", "./img/delay.webp", "./img/dice.webp", "./img/disco.webp", "./img/drumkit.webp", "./img/drummachine.webp", "./img/duet.webp", "./img/filter.webp", "./img/gang.webp", "./img/guitar.webp", "./img/headphones.webp", "./img/heart.webp", "./img/horns.webp", "./img/hourglass.webp", "./img/hum.webp", "./img/ice.webp", "./img/key-major.webp", "./img/key-minor.webp", "./img/layers.webp", "./img/loop.webp", "./img/metronome.webp", "./img/mic.webp", "./img/miniradio.webp", "./img/modular.webp", "./img/monitors.webp", "./img/moon.webp", "./img/pencil.webp", "./img/phone.webp", "./img/piano.webp", "./img/playful.webp", "./img/radio.webp", "./img/rhodes.webp", "./img/robot.webp", "./img/sampler.webp", "./img/silence.webp", "./img/speed-fast.webp", "./img/speed-mid.webp", "./img/speed-slow.webp", "./img/spiral.webp", "./img/storm.webp", "./img/street.webp", "./img/strings.webp", "./img/structure.webp", "./img/subwoofer.webp", "./img/sunrise.webp", "./img/synth.webp", "./img/tapereel.webp", "./img/tex-paper.webp", "./img/tex-vinyl.webp", "./img/trophy.webp", "./img/turntable.webp", "./img/upload.webp", "./img/vinyl.webp", "./img/vortex.webp", "./img/wild.webp"];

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
