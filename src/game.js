// Spiellogik: Zustand und Regeln, ohne Darstellung und Eingabe.
(function (global) {
  'use strict';

  var GRID_SIZE = 20;
  var START_LENGTH = 3;
  var POINTS_PER_FOOD = 10;

  // Geschwindigkeit (an einer Stelle einstellbar)
  var START_SPEED = 1000 / 150; // Schritte pro Sekunde zu Rundenbeginn
  var SPEED_STEP_FOOD = 5;      // nach so vielen gefressenen Futterstücken wird es schneller
  var SPEED_FACTOR = 1.1;       // Steigerung je Stufe (1,1 = 10 % schneller)
  var MAX_SPEED = 15;           // Höchstgeschwindigkeit in Schritten pro Sekunde

  // Schrittdauer in ms nach `eaten` gefressenen Futterstücken
  function tickMs(eaten) {
    var speed = START_SPEED * Math.pow(SPEED_FACTOR, Math.floor(eaten / SPEED_STEP_FOOD));
    return 1000 / Math.min(speed, MAX_SPEED);
  }

  var DIRS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
  };

  // rng: () => Zahl in [0, 1), austauschbar für Tests
  function createGame(rng) {
    rng = rng || Math.random;
    var state;

    function reset() {
      var mid = Math.floor(GRID_SIZE / 2);
      var snake = [];
      for (var i = 0; i < START_LENGTH; i++) snake.push({ x: mid - i, y: mid });
      state = {
        size: GRID_SIZE,
        snake: snake, // snake[0] ist der Kopf
        direction: 'right',
        queue: [], // gepufferte Richtungswechsel für die nächsten Takte
        food: null,
        score: 0,
        eaten: 0,
        status: 'running' // 'running' | 'gameover' | 'won'
      };
      state.food = placeFood();
    }

    function placeFood() {
      var occupied = {};
      state.snake.forEach(function (s) { occupied[s.x + ',' + s.y] = true; });
      var free = [];
      for (var y = 0; y < GRID_SIZE; y++) {
        for (var x = 0; x < GRID_SIZE; x++) {
          if (!occupied[x + ',' + y]) free.push({ x: x, y: y });
        }
      }
      if (free.length === 0) return null;
      return free[Math.floor(rng() * free.length)];
    }

    // Richtungswechsel vormerken; 180°-Umkehr (relativ zur zuletzt
    // vorgemerkten Richtung) und Wiederholungen werden ignoriert.
    function setDirection(name) {
      if (state.status !== 'running' || !DIRS[name]) return;
      var last = state.queue.length ? state.queue[state.queue.length - 1] : state.direction;
      var a = DIRS[last], b = DIRS[name];
      if (name === last || (a.x + b.x === 0 && a.y + b.y === 0)) return;
      if (state.queue.length >= 2) return;
      state.queue.push(name);
    }

    function tick() {
      if (state.status !== 'running') return;
      if (state.queue.length) state.direction = state.queue.shift();
      var d = DIRS[state.direction];
      var head = state.snake[0];
      var next = { x: head.x + d.x, y: head.y + d.y };
      var eats = state.food && next.x === state.food.x && next.y === state.food.y;

      if (next.x < 0 || next.y < 0 || next.x >= GRID_SIZE || next.y >= GRID_SIZE) {
        state.status = 'gameover';
        return;
      }
      // Schwanzende wird frei, außer die Schlange wächst
      var body = eats ? state.snake : state.snake.slice(0, -1);
      for (var i = 0; i < body.length; i++) {
        if (body[i].x === next.x && body[i].y === next.y) {
          state.status = 'gameover';
          return;
        }
      }

      state.snake.unshift(next);
      if (eats) {
        state.score += POINTS_PER_FOOD;
        state.eaten++;
        state.food = placeFood();
        // Kein freies Feld mehr für Futter: Schlange füllt das Feld = Sieg
        if (!state.food) state.status = 'won';
      } else {
        state.snake.pop();
      }
    }

    reset();
    return {
      getState: function () { return state; },
      setDirection: setDirection,
      tick: tick,
      reset: reset,
      getTickMs: function () { return tickMs(state.eaten); }
    };
  }

  global.SnakeGame = { createGame: createGame, GRID_SIZE: GRID_SIZE, tickMs: tickMs };
  if (typeof module !== 'undefined') module.exports = global.SnakeGame;
})(typeof window !== 'undefined' ? window : globalThis);
