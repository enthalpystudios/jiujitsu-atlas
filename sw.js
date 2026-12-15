/* Offline for the mat: the shell is served fresh when online and from the
   cache when not; the card images are cache-first, since they never change
   once a technique's frames are set. */
const CACHE = "jj-atlas-v116";
const CORE = [
  "./",
  "./index.html",
  "./404.html",
  "./guide.html",
  "./styles.css",
  "./guide.css",
  "./learn.css",
  "./app.js",
  "./learn.js",
  "./learn-data.js",
  "./guide-data.js",
  "./guide.js",
  "./i18n.js",
  "./data.js",
  "./manifest.webmanifest",
  "./favicon.png",
  "./apple-touch-icon.png",
  "./icon-512.png",
  "./t/atlas-map.js",
  "./count/bell.wav",
  "./count/blip.wav",
  "./count/en-n1.wav",
  "./count/en-n2.wav",
  "./count/en-n3.wav",
  "./count/en-n4.wav",
  "./count/en-n5.wav",
  "./count/en-start.wav",
  "./count/en-go.wav",
  "./count/en-rest.wav",
  "./count/en-stop.wav",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Everything cross-origin (YouTube, fonts) is left alone.
  if (url.origin !== self.location.origin) return;

  const cachePut = (response, key) => {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(key || request, copy)).catch(() => {});
    return response;
  };

  // Pronunciation clips play straight from the network: media range requests
  // routed through a service worker fail in some browsers, which silently
  // dropped playback back to the device's built-in voice.
  if (request.destination === "audio" || url.pathname.indexOf("/audio/") >= 0) return;

  // Images are immutable here: take them from the cache first.
  if (request.destination === "image") {
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((res) => cachePut(res))));
    return;
  }

  // A deep link such as /repo/learn is not a real file on a static host. Serve
  // the shell instead, so reloads, shared links and offline all reach the app.
  // The shell is revalidated (no-cache) so a new build is never masked by the
  // cached copy — which is exactly what makes a stale shell ship with fresh JS.
  if (request.mode === "navigate") {
    const path = url.pathname;
    const isRealPage = path.endsWith("/") || /\.html?$/i.test(path);
    const shell = () =>
      fetch("./index.html", { cache: "no-cache" })
        .then((response) => {
          if (response && response.ok) return cachePut(response, "./index.html");
          return caches.match("./index.html").then((hit) => hit || response);
        })
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")));
    /* A recap link adds ?r= to a real share page; when offline, look that
       page up with or without the query before falling back to the shell. */
    const cachedPage = () => {
      if (!isRealPage) return Promise.resolve(null);
      const clean = new URL(url.href);
      clean.search = "";
      return caches
        .match(request)
        .then((hit) => hit || caches.match(clean.href))
        .then((hit) => hit || null);
    };
    /* /learn and /teach are app routes, not files on the host: go straight to
       the shell instead of asking GitHub Pages for a 404 first. Real pages
       (/, /index.html, /guide.html, /t/…, /w/…) are fetched normally. */
    event.respondWith(
      (isRealPage ? fetch(request, { cache: "no-cache" }) : Promise.resolve(null))
        .then((response) => (response && response.ok ? cachePut(response) : cachedPage().then((hit) => hit || shell())))
        .catch(() => cachedPage().then((hit) => hit || shell()))
    );
    return;
  }

  // The shell and the data: fresh when online, cached when not.
  event.respondWith(
    fetch(request, { cache: "no-cache" })
      .then((response) => cachePut(response))
      .catch(() => caches.match(request).then((hit) => hit || caches.match("./index.html")))
  );
});
