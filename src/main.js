// Eingabe und Spielsteuerung: verbindet Logik und Darstellung.
(function () {
  'use strict';

  var game = SnakeGame.createGame();
  var renderer = SnakeRender.createRenderer(document.getElementById('canvas'));
  var store = SnakeStorage.createHighscoreStore();
  var LEVELS = SnakeGame.LEVELS;
  var ORDER = SnakeGame.LEVEL_ORDER;
  var saved = store.loadLevel();
  var level = LEVELS[saved] ? saved : SnakeGame.DEFAULT_LEVEL;
  game.setLevel(level);
  var highscore = store.load(level);
  var newHighscore = false;
  var highscoreEl = document.getElementById('highscore');
  var scoreEl = document.getElementById('score');
  var overlay = document.getElementById('overlay');
  var titleEl = document.getElementById('overlay-title');
  var textEl = document.getElementById('overlay-text');
  var hintEl = document.getElementById('overlay-hint');
  var levelEl = document.getElementById('level');
  var levelsEl = document.getElementById('overlay-levels');

  var phase = 'start'; // 'start' | 'running' | 'paused' | 'gameover'
  var timer = null;

  var KEYS = {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    w: 'up', a: 'left', s: 'down', d: 'right',
    W: 'up', A: 'left', S: 'down', D: 'right'
  };
  var CONTROLS = 'Pfeiltasten oder WASD steuern, P oder Esc pausiert';

  function showOverlay(title, text, hint) {
    levelsEl.hidden = true;
    titleEl.textContent = title;
    textEl.textContent = text;
    hintEl.textContent = hint;
    overlay.classList.remove('hidden');
  }

  function render() {
    var s = game.getState();
    if (s.score > highscore) {
      highscore = s.score;
      newHighscore = true;
      store.save(highscore, level);
    }
    levelEl.textContent = LEVELS[level].label;
    scoreEl.textContent = s.score;
    highscoreEl.textContent = highscore;
    renderer.draw(s);
  }

  function showLevels() {
    levelsEl.textContent = 'Stufe (←/→): ' + ORDER.map(function (id) {
      return id === level ? '[ ' + LEVELS[id].label + ' ]' : LEVELS[id].label;
    }).join('  ');
    levelsEl.hidden = false;
  }

  function startScreen() {
    showOverlay('Snake', 'Highscore (' + LEVELS[level].label + '): ' + highscore + ' · ' + CONTROLS,
      'Enter oder Leertaste zum Starten');
    showLevels();
  }

  function showGameOver() {
    var s = game.getState();
    var title = s.status === 'won' ? 'Gewonnen!' : 'Game Over';
    showOverlay(newHighscore ? title + ' – Neuer Highscore!' : title,
      'Dein Punktestand: ' + s.score + ' · Highscore (' + LEVELS[level].label + '): ' + highscore,
      'Enter oder Leertaste für eine neue Runde');
    showLevels();
  }

  // Stufe wechseln (nur auf Start- und Game-Over-Bildschirm)
  function changeLevel(delta) {
    var i = (ORDER.indexOf(level) + delta + ORDER.length) % ORDER.length;
    level = ORDER[i];
    game.setLevel(level);
    store.saveLevel(level);
    highscore = store.load(level);
    newHighscore = false;
    levelEl.textContent = LEVELS[level].label;
    highscoreEl.textContent = highscore;
    if (phase === 'start') startScreen();
    else showGameOver();
  }

  function pause() {
    if (phase !== 'running') return;
    phase = 'paused';
    clearTimeout(timer);
    timer = null;
    overlay.classList.add('paused');
    showOverlay('Pausiert', CONTROLS, 'P oder Esc zum Fortsetzen');
  }

  function resume() {
    if (phase !== 'paused') return;
    phase = 'running';
    overlay.classList.add('hidden');
    overlay.classList.remove('paused');
    schedule();
  }

  // Schrittdauer wird je Schritt neu bestimmt (Geschwindigkeit steigt mit der Länge)
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(step, game.getTickMs());
  }

  function startRound() {
    game.reset();
    newHighscore = false;
    phase = 'running';
    overlay.classList.add('hidden');
    overlay.classList.remove('paused');
    levelsEl.hidden = true;
    render();
    schedule();
  }

  function step() {
    game.tick();
    render();
    var status = game.getState().status;
    if (status !== 'running') {
      clearTimeout(timer);
      timer = null;
      phase = 'gameover';
      showGameOver();
    } else {
      schedule();
    }
  }

  function isStartKey(e) {
    return e.key === 'Enter' || e.key === ' ' || e.code === 'Space';
  }

  document.addEventListener('keydown', function (e) {
    if ((phase === 'start' || phase === 'gameover') &&
        (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'a' || e.key === 'A' ||
         e.key === 'd' || e.key === 'D')) {
      e.preventDefault();
      if (!e.repeat) changeLevel(e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A' ? -1 : 1);
    } else if (KEYS[e.key]) {
      e.preventDefault();
      if (phase === 'running') game.setDirection(KEYS[e.key]);
    } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
      e.preventDefault();
      if (e.repeat) return;
      if (phase === 'running') pause();
      else if (phase === 'paused') resume();
    } else if (isStartKey(e)) {
      e.preventDefault();
      if (e.repeat) return;
      if (phase === 'start' || phase === 'gameover') startRound();
    }
  });

  window.addEventListener('blur', pause);
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); });

  render();
  startScreen();
})();
