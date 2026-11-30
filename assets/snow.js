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
    var count = Math.round(Math.min(70, Math.max(25, (w * h) / 18000)));
    while (flakes.length < count) flakes.push(makeFlake(true));
    flakes.length = count;
  }

  function makeFlake(anywhere) {
    var r = 0.8 + Math.random() * 2;
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -5,
      r: r,
      speed: 12 + r * 14 + Math.random() * 10, // px per second
      drift: Math.random() * Math.PI * 2,
      sway: 8 + Math.random() * 14,
      alpha: 0.35 + Math.random() * 0.5,
    };
  }

  function frame(t) {
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    ctx.clearRect(0, 0, w, h);
    var color = root.classList.contains("dark") ? "255,255,255" : "148,163,184";
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed * dt;
      f.drift += dt * 0.8;
      var x = f.x + Math.sin(f.drift) * f.sway;
      if (f.y - f.r > h) {
        flakes[i] = makeFlake(false);
        continue;
      }
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + color + "," + f.alpha + ")";
      ctx.fill();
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
