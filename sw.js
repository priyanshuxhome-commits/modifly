const CACHE_NAME = 'flappy-game-v1';
// Add all your game files to this list
const ASSETS_TO_CACHE = [
  'flappy_game.html',
  'manifest.json',
  'sw.js',
  'character.png',
  'obstacle.png',
  'fly_sound.mp3',
  'ladgaya.mp3',
  'lostplayagain.png',
  'https://placehold.co/192x192/70c5ce/ffffff?text=Bird',
  'https://placehold.co/512x512/70c5ce/ffffff?text=Bird'
];

// --- Install Event ---
// This runs when the service worker is first installed.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('ServiceWorker: Caching all assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .catch(err => {
        console.error('ServiceWorker: Cache addAll failed', err);
      })
  );
});

// --- Activate Event ---
// This runs when the service worker is activated.
// It's a good place to clean up old caches.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('ServiceWorker: Clearing old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// --- Fetch Event ---
// This runs every time the app makes a network request (e.g., for an image or file).
// It checks the cache first before going to the network.
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response from cache
        if (response) {
          return response;
        }
        
        // Not in cache - fetch from network
        return fetch(event.request);
      })
  );
});

