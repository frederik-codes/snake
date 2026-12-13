// Eingabe und Spielsteuerung: verbindet Logik und Darstellung.
(function () {
  'use strict';

  var game = SnakeGame.createGame();
  var renderer = SnakeRender.createRenderer(document.getElementById('canvas'));
  var store = SnakeStorage.createHighscoreStore();
  var highscore = store.load();
  var newHighscore = false;
  var highscoreEl = document.getElementById('highscore');
  var scoreEl = document.getElementById('score');
  var overlay = document.getElementById('overlay');
  var titleEl = document.getElementById('overlay-title');
  var textEl = document.getElementById('overlay-text');
  var hintEl = document.getElementById('overlay-hint');

  var phase = 'start'; // 'start' | 'running' | 'paused' | 'gameover'
  var timer = null;

  var KEYS = {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    w: 'up', a: 'left', s: 'down', d: 'right',
    W: 'up', A: 'left', S: 'down', D: 'right'
  };
  var CONTROLS = 'Pfeiltasten oder WASD steuern, P oder Esc pausiert';

  function showOverlay(title, text, hint) {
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
      store.save(highscore);
    }
    scoreEl.textContent = s.score;
    highscoreEl.textContent = highscore;
    renderer.draw(s);
  }

  function pause() {
    if (phase !== 'running') return;
    phase = 'paused';
    clearInterval(timer);
    timer = null;
    overlay.classList.add('paused');
    showOverlay('Pausiert', CONTROLS, 'P oder Esc zum Fortsetzen');
  }

  function resume() {
    if (phase !== 'paused') return;
    phase = 'running';
    overlay.classList.add('hidden');
    overlay.classList.remove('paused');
    timer = setInterval(step, SnakeGame.TICK_MS);
  }

  function startRound() {
    game.reset();
    newHighscore = false;
    phase = 'running';
    overlay.classList.add('hidden');
    overlay.classList.remove('paused');
    render();
    clearInterval(timer);
    timer = setInterval(step, SnakeGame.TICK_MS);
  }

  function step() {
    game.tick();
    render();
    if (game.getState().status === 'gameover') {
      clearInterval(timer);
      timer = null;
      phase = 'gameover';
      showOverlay(newHighscore ? 'Game Over – Neuer Highscore!' : 'Game Over',
        'Dein Punktestand: ' + game.getState().score + ' · Highscore: ' + highscore,
        'Enter oder Leertaste für eine neue Runde');
    }
  }

  function isStartKey(e) {
    return e.key === 'Enter' || e.key === ' ' || e.code === 'Space';
  }

  document.addEventListener('keydown', function (e) {
    if (KEYS[e.key]) {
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
  showOverlay('Snake', 'Highscore: ' + highscore + ' · ' + CONTROLS, 'Enter oder Leertaste zum Starten');
})();
