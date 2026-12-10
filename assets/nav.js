// Marks the navigation item for the section being read.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".topnav a"));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  var queued = false;

  function update() {
    queued = false;
    var active = 0;
    var atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    sections.forEach(function (s, i) {
      if (atEnd || s.getBoundingClientRect().top <= innerHeight * 0.35) active = i;
    });
    links.forEach(function (a, i) {
      if (i === active) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  function queue() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }

  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue, { passive: true });
  update();
})();
