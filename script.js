// Atomic VPN — lightweight site script: atom animation, mobile menu, footer year.
(function () {
  "use strict";

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  // Glowing atom animation (Canvas, no libraries)
  var canvas = document.getElementById("atom");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2;
  var orbits = [
    { rx: 150, ry: 58, rot: 0,               color: "#00E0FF", speed: 0.011, phase: 0 },
    { rx: 150, ry: 58, rot: Math.PI / 3,     color: "#8B3DFF", speed: 0.013, phase: 2.1 },
    { rx: 150, ry: 58, rot: -Math.PI / 3,    color: "#FF2FD6", speed: 0.009, phase: 4.2 }
  ];

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    // Orbits
    orbits.forEach(function (o) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(o.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = o.color;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 2;
      ctx.shadowColor = o.color;
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.restore();
    });

    // Nucleus glow
    var pulse = reduced ? 1 : 1 + Math.sin(t / 600) * 0.08;
    var grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 46 * pulse);
    grad.addColorStop(0, "rgba(190,245,255,1)");
    grad.addColorStop(0.35, "rgba(0,224,255,0.95)");
    grad.addColorStop(0.7, "rgba(0,120,255,0.45)");
    grad.addColorStop(1, "rgba(0,120,255,0)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 46 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Electrons
    orbits.forEach(function (o) {
      var a = o.phase + (reduced ? 0 : t * o.speed / 16.7);
      var ex = Math.cos(a) * o.rx, ey = Math.sin(a) * o.ry;
      var cos = Math.cos(o.rot), sin = Math.sin(o.rot);
      var x = cx + ex * cos - ey * sin;
      var y2 = cy + ex * sin + ey * cos;
      ctx.beginPath();
      ctx.arc(x, y2, 7, 0, Math.PI * 2);
      ctx.fillStyle = o.color;
      ctx.shadowColor = o.color;
      ctx.shadowBlur = 18;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    if (!reduced) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
