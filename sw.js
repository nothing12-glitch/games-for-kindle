var CACHE = 'kindle-games-v5.12';

var CORE = [
  './', 'index.html', 'manifest.json', 'icon.svg', 'style.css',
  'about.html', 'stats.html', 'records.html', '404.html',
  'modern/index.html', 'guide.html', 'classic/index.html',
  'modern/sudoku.html', 'modern/minesweeper.html', 'modern/puzzle15.html',
  'modern/game2048.html', 'modern/tetris.html', 'modern/lightsout.html',
  'modern/mastermind.html', 'modern/solitaire.html',
  'modern/snake.html', 'modern/reaction.html', 'modern/tictactoe.html',
  'modern/memory.html', 'modern/simon.html', 'modern/pong.html',
  'modern/bowling.html', 'modern/melody.html', 'modern/whack.html',
  'modern/hangman.html', 'modern/wordle.html', 'modern/quiz.html',
  'modern/chess.html', 'modern/connect4.html', 'modern/reversi.html',
  'modern/battleship.html', 'modern/checkers.html', 'modern/yahtzee.html',
  'modern/hanoi.html', 'modern/rps.html', 'modern/blackjack.html', 'modern/anagram.html','modern/nonogram.html', 'modern/sound.js', 'modern/chess12.html', 'modern/wordsearch.html',
  'classic/lighthouse.html', 'classic/spacestation.html', 'classic/castle.html',
  'classic/detective.html', 'classic/shipwreck.html', 'classic/train.html',
  'classic/riddles.html',
  'classic/capitals/index.html', 'classic/maze/index.html', 'classic/mine/index.html',
  'classic/radio/index.html', 'classic/lodge/index.html', 'classic/newyear/index.html', 'classic/newyear/kitchen.html', 'classic/newyear/attic.html', 'classic/newyear/courtyard.html', 'classic/newyear/final.html', 'classic/newyear/final_quiet.html', 'classic/lighthouse/index.html'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) {
      return Promise.all(CORE.map(function(url) {
        return c.add(url).catch(function() { console.warn('skip', url); });
      }));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  var sameOrigin = url.origin === self.location.origin;
  var isHTML = e.request.mode === 'navigate' ||
    (sameOrigin && (url.pathname.endsWith('.html') || url.pathname.endsWith('/') ||
      url.pathname.endsWith('.css') || url.pathname.endsWith('.js')));

  if (isHTML) {
    // NETWORK-FIRST: свіжий деплой завжди видно онлайн; офлайн — кеш
    e.respondWith(
      fetch(e.request).then(function(resp) {
        if (resp.ok) {
          var clone = resp.clone();
          e.waitUntil(caches.open(CACHE).then(function(c) { return c.put(e.request, clone); }));
        }
        return resp;
      }).catch(function() {
        return caches.match(e.request).then(function(r) {
          return r || caches.match('index.html');
        });
      })
    );
    return;
  }

  // CACHE-FIRST для ассетів
  e.respondWith(
    caches.match(e.request).then(function(r) {
      if (r) return r;
      return fetch(e.request).then(function(resp) {
        if (resp.ok && sameOrigin) {
          var clone = resp.clone();
          e.waitUntil(caches.open(CACHE).then(function(c) { return c.put(e.request, clone); }));
        }
        return resp;
      });
    })
  );
});
