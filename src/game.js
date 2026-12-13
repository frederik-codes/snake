// Spiellogik: Zustand und Regeln, ohne Darstellung und Eingabe.
(function (global) {
  'use strict';

  var GRID_SIZE = 20;
  var START_LENGTH = 3;
  var POINTS_PER_FOOD = 10;
  var TICK_MS = 150;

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
        status: 'running' // 'running' | 'gameover'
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
        state.food = placeFood();
      } else {
        state.snake.pop();
      }
    }

    reset();
    return {
      getState: function () { return state; },
      setDirection: setDirection,
      tick: tick,
      reset: reset
    };
  }

  global.SnakeGame = { createGame: createGame, GRID_SIZE: GRID_SIZE, TICK_MS: TICK_MS };
  if (typeof module !== 'undefined') module.exports = global.SnakeGame;
})(typeof window !== 'undefined' ? window : globalThis);
