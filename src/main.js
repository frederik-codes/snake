// Eingabe und Spielsteuerung: verbindet Logik und Darstellung.
(function () {
  'use strict';

  var game = SnakeGame.createGame();
  var renderer = SnakeRender.createRenderer(document.getElementById('canvas'));
  var scoreEl = document.getElementById('score');
  var overlay = document.getElementById('overlay');
  var titleEl = document.getElementById('overlay-title');
  var textEl = document.getElementById('overlay-text');
  var hintEl = document.getElementById('overlay-hint');

  var phase = 'start'; // 'start' | 'running' | 'gameover'
  var timer = null;

  var KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };

  function showOverlay(title, text, hint) {
    titleEl.textContent = title;
    textEl.textContent = text;
    hintEl.textContent = hint;
    overlay.classList.remove('hidden');
  }

  function render() {
    var s = game.getState();
    scoreEl.textContent = s.score;
    renderer.draw(s);
  }

  function startRound() {
    game.reset();
    phase = 'running';
    overlay.classList.add('hidden');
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
      showOverlay('Game Over', 'Dein Punktestand: ' + game.getState().score,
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
    } else if (isStartKey(e)) {
      e.preventDefault();
      if (e.repeat) return;
      if (phase === 'start' || phase === 'gameover') startRound();
    }
  });

  render();
  showOverlay('Snake', 'Steuerung: Pfeiltasten', 'Enter oder Leertaste zum Starten');
})();
