// "Email me" opens a small box with choices, because mailto: links do nothing
// useful for visitors without an email app. Without JavaScript they stay mailto:.
(function () {
  var dialog = document.getElementById("email-dialog");
  if (!dialog || !dialog.showModal) return;
  var address = document.getElementById("email-address");
  var status = document.getElementById("email-status");

  document.querySelectorAll('a[href^="mailto:"]:not([data-direct])').forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      status.textContent = "";
      dialog.showModal();
    });
  });

  document.getElementById("email-copy").addEventListener("click", function () {
    var copied = navigator.clipboard
      ? navigator.clipboard.writeText(address.textContent)
      : Promise.reject();
    copied.then(
      function () {
        status.textContent = "Address copied";
      },
      function () {
        getSelection().selectAllChildren(address);
        status.textContent = "Press Ctrl+C or Cmd+C to copy";
      },
    );
  });

  document.getElementById("email-close").addEventListener("click", function () {
    dialog.close();
  });

  // A click on the dimmed area outside the box closes it
  dialog.addEventListener("click", function (e) {
    var r = dialog.getBoundingClientRect();
    var inside =
      e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (e.target === dialog && !inside) dialog.close();
  });
})();
