// Seasonal snowfall: on from Nov 24 to Jan 6, off the rest of the year.
// Add ?snow=1 to the URL to preview it out of season.
(function () {
  var now = new Date();
  var m = now.getMonth();
  var d = now.getDate();
  var inSeason = (m === 10 && d >= 24) || m === 11 || (m === 0 && d <= 6);
  if (!inSeason && !/[?&]snow=1\b/.test(location.search)) return;

  var root = document.documentElement;
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saved = null;
  try { saved = localStorage.getItem("snow"); } catch (e) {}
  var enabled = saved ? saved === "on" : !reduceMotion;

  // Wreath around the profile photo
  var wreath = document.getElementById("wreath");
  if (wreath) wreath.removeAttribute("hidden"); // SVG has no .hidden property

  // Holiday greeting in the footer
  var note = document.getElementById("holiday-note");
  if (note) note.hidden = false;

  // Toggle button
  var btn = document.getElementById("snow-toggle");
  if (btn) btn.hidden = false;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");

  var flakes = [];
  var w = 0, h = 0, raf = 0, last = 0;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(Math.min(45, Math.max(18, (w * h) / 26000)));
    while (flakes.length < count) flakes.push(makeFlake(true));
    flakes.length = count;
  }

  function makeFlake(anywhere) {
    var r = 3 + Math.random() * 4.5; // arm length in px
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -5,
      r: r,
      speed: 14 + r * 5 + Math.random() * 10, // px per second
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.8, // radians per second
      drift: Math.random() * Math.PI * 2,
      sway: 8 + Math.random() * 14,
      alpha: 0.4 + Math.random() * 0.45,
    };
  }

  // Six-armed snowflake with a small V branch on each arm
  function drawFlake(x, y, r, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(0.8, r / 6);
    ctx.lineCap = "round";
    ctx.beginPath();
    for (var k = 0; k < 6; k++) {
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(-r * 0.28, -r * 0.8);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(r * 0.28, -r * 0.8);
      ctx.rotate(Math.PI / 3);
    }
    ctx.stroke();
    ctx.restore();
  }

  function frame(t) {
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    ctx.clearRect(0, 0, w, h);
    var color = root.classList.contains("dark") ? "255,255,255" : "100,116,139";
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed * dt;
      f.drift += dt * 0.8;
      var x = f.x + Math.sin(f.drift) * f.sway;
      if (f.y - f.r > h) {
        flakes[i] = makeFlake(false);
        continue;
      }
      f.angle += f.spin * dt;
      drawFlake(x, f.y, f.r, f.angle, "rgba(" + color + "," + f.alpha + ")");
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || !enabled || document.hidden) return;
    canvas.style.display = "block";
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function sync() {
    if (btn) {
      btn.setAttribute("aria-pressed", String(enabled));
      btn.setAttribute("aria-label", enabled ? "Turn off snow" : "Turn on snow");
    }
    if (enabled) start();
    else {
      stop();
      canvas.style.display = "none";
    }
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", function () {
    document.hidden ? stop() : start();
  });
  if (btn) {
    btn.addEventListener("click", function () {
      enabled = !enabled;
      try { localStorage.setItem("snow", enabled ? "on" : "off"); } catch (e) {}
      sync();
    });
  }

  resize();
  sync();
})();
