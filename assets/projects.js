// Slides project rows open and closed. Rows are native <details>, so they
// still work without this script or with reduced motion turned on.
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll(".match").forEach(function (row) {
    var body = row.querySelector(".match-body");
    var running = null;
    var opening = false;

    row.querySelector("summary").addEventListener("click", function (e) {
      if (reduce.matches || !body.animate) return;
      e.preventDefault();

      // A click mid-animation reverses from the current height
      opening = running ? !opening : !row.open;
      var from = row.open ? body.offsetHeight : 0;
      if (running) running.cancel();
      row.open = true;
      row.classList.toggle("closing", !opening);
      var full = body.offsetHeight;

      var anim = body.animate(
        {
          height: [from + "px", (opening ? full : 0) + "px"],
          opacity: [full ? from / full : 0, opening ? 1 : 0],
        },
        { duration: 320, easing: "cubic-bezier(0.3, 0, 0.1, 1)", fill: "forwards" },
      );
      running = anim;
      anim.onfinish = function () {
        if (!opening) row.open = false;
        row.classList.remove("closing");
        running = null;
        anim.cancel();
      };
    });
  });
})();
