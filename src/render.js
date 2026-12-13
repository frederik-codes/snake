// Darstellung: zeichnet den Spielzustand auf das Canvas.
(function (global) {
  'use strict';

  function createRenderer(canvas) {
    var ctx = canvas.getContext('2d');

    function draw(state) {
      var cell = canvas.width / state.size;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Körper: gefülltes Quadrat mit Rand
      ctx.fillStyle = '#4cd964';
      ctx.strokeStyle = '#003300';
      ctx.lineWidth = 2;
      state.snake.forEach(function (s, i) {
        if (i === 0) return;
        ctx.fillRect(s.x * cell + 1, s.y * cell + 1, cell - 2, cell - 2);
        ctx.strokeRect(s.x * cell + 2, s.y * cell + 2, cell - 4, cell - 4);
      });

      // Kopf: hell, voll gefüllt mit dunklem "Auge" (Form-Unterschied)
      var h = state.snake[0];
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(h.x * cell, h.y * cell, cell, cell);
      ctx.fillStyle = '#003300';
      ctx.fillRect(h.x * cell + cell * 0.35, h.y * cell + cell * 0.35, cell * 0.3, cell * 0.3);

      // Futter: Raute
      if (state.food) {
        var cx = state.food.x * cell + cell / 2, cy = state.food.y * cell + cell / 2;
        var r = cell / 2 - 2;
        ctx.fillStyle = '#ff5a5a';
        ctx.strokeStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r, cy);
        ctx.lineTo(cx, cy + r);
        ctx.lineTo(cx - r, cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    return { draw: draw };
  }

  global.SnakeRender = { createRenderer: createRenderer };
})(window);
