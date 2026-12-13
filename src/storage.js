// Speicherung des Highscores im localStorage; Fehler führen nie zum Abbruch.
(function (global) {
  'use strict';

  var KEY = 'snake.highscore';      // Präfix; je Stufe: snake.highscore.<stufe>
  var LEVEL_KEY = 'snake.level';

  function parse(raw) {
    if (typeof raw !== 'string' || !/^\d+$/.test(raw)) return 0;
    var n = Number(raw);
    return Number.isSafeInteger(n) ? n : 0;
  }

  function createHighscoreStore(storage) {
    function backend() {
      try { return storage || global.localStorage || null; } catch (e) { return null; }
    }
    // Highscore je Stufe; ohne Stufe der ältere, stufenlose Schlüssel.
    function load(level) {
      try {
        var b = backend();
        if (!b) return 0;
        if (!level) return parse(b.getItem(KEY));
        var raw = b.getItem(KEY + '.' + level);
        // Alter Highscore (vor den Stufen) gehört zu "Normal"
        if (raw === null && level === 'normal') raw = b.getItem(KEY);
        return parse(raw);
      } catch (e) { return 0; }
    }
    function save(value, level) {
      try {
        var b = backend();
        if (b) b.setItem(level ? KEY + '.' + level : KEY, String(value));
      } catch (e) { /* Speicher nicht verfügbar: Spiel läuft weiter */ }
    }
    // Zuletzt gewählte Stufe; null, wenn nichts gespeichert ist
    function loadLevel() {
      try {
        var b = backend();
        return b ? b.getItem(LEVEL_KEY) : null;
      } catch (e) { return null; }
    }
    function saveLevel(id) {
      try {
        var b = backend();
        if (b) b.setItem(LEVEL_KEY, String(id));
      } catch (e) { /* ignorieren */ }
    }
    return { load: load, save: save, loadLevel: loadLevel, saveLevel: saveLevel };
  }

  global.SnakeStorage = { createHighscoreStore: createHighscoreStore, KEY: KEY, LEVEL_KEY: LEVEL_KEY };
  if (typeof module !== 'undefined') module.exports = global.SnakeStorage;
})(typeof window !== 'undefined' ? window : globalThis);
