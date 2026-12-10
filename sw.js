/* HDYC 2027 Service Worker */
var CACHE = "hdyc27-v8"; // Increased version to force phones to update

var SHELL = [
  "/", "/index.html", "/programme.html", "/guide.html", "/speakers.html", "/offline.html", "/manifest.webmanifest",
  "/assets/site.js", "/assets/payments.js",
  "/assets/logo-dyc.jpg", "/assets/logo-youth.jpg",
  "/assets/favicon.png", "/assets/icon-192.png", "/assets/icon-512.png"
];

// 1. INSTALL & CACHE
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

// 2. ACTIVATE & CLEANUP OLD CACHES
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// 3. FETCH (Offline support)
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  
  if (url.hostname === "cdn.jsdelivr.net") {
    e.respondWith(caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.status === 200 || res.type === "opaque")) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    }));
    return;
  }
  
  if (url.origin !== location.origin) return;
  
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.status === 200) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || (req.mode === "navigate" ? caches.match("/offline.html") : Response.error());
    });
  }));
});

// ==========================================
// 4. PUSH NOTIFICATIONS (The Lock Screen Logic)
// ==========================================
self.addEventListener('push', function(event) {
  if (event.data) {
    try {
      const data = event.data.json();
      
      const options = {
        body: data.body,
        icon: '/assets/icon-192.png',
        badge: '/assets/icon-192.png', // The small icon next to the text (Android)
        vibrate: [200, 100, 200, 100, 200], // Vibrate pattern
        data: { url: data.url || '/' }, // Where to go when clicked
        tag: 'dyc-alert', // Replaces older notifications instead of stacking them
        renotify: true
      };

      event.waitUntil(
        self.registration.showNotification(data.title || 'DYC 2027 Update', options)
      );
    } catch (e) {
      // Fallback if the push wasn't JSON
      event.waitUntil(
        self.registration.showNotification('DYC 2027 Update', { body: event.data.text() })
      );
    }
  }
});

// 5. NOTIFICATION CLICK (What happens when they tap it)
self.addEventListener('notificationclick', function(event) {
  event.notification.close(); // Close the notification drawer
  
  // If the app is already open, focus it. Otherwise, open a new window.
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (var i = 0; i < clientList.length; i++) {
        var client = clientList[i];
        if (client.url.includes(location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data.url || '/');
      }
    })
  );
});
