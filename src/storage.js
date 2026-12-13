// Speicherung des Highscores im localStorage; Fehler führen nie zum Abbruch.
(function (global) {
  'use strict';

  var KEY = 'snake.highscore';

  function parse(raw) {
    if (typeof raw !== 'string' || !/^\d+$/.test(raw)) return 0;
    var n = Number(raw);
    return Number.isSafeInteger(n) ? n : 0;
  }

  function createHighscoreStore(storage) {
    function backend() {
      try { return storage || global.localStorage || null; } catch (e) { return null; }
    }
    function load() {
      try {
        var b = backend();
        return b ? parse(b.getItem(KEY)) : 0;
      } catch (e) { return 0; }
    }
    function save(value) {
      try {
        var b = backend();
        if (b) b.setItem(KEY, String(value));
      } catch (e) { /* Speicher nicht verfügbar: Spiel läuft weiter */ }
    }
    return { load: load, save: save };
  }

  global.SnakeStorage = { createHighscoreStore: createHighscoreStore, KEY: KEY };
  if (typeof module !== 'undefined') module.exports = global.SnakeStorage;
})(typeof window !== 'undefined' ? window : globalThis);
