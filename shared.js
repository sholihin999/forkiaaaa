(function () {
  // Shared helpers for the surprise website (no manual music UI here)
  // Music is handled by: assets/js/music-autoplay.js

  function enableSmoothNavigation() {
    document.addEventListener("click", function (e) {
      const a = e.target.closest && e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href) return;

      // allow external / anchors / downloads
      if (href.startsWith("#")) return;
      if (href.startsWith("http")) return;
      if (href.startsWith("mailto:") || href.startsWith("tel:")) return;

      // only handle same-folder html navigation
      if (!href.endsWith(".html")) return;

      e.preventDefault();
      document.body.classList.add("page-leave");
      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  }

  function main() {
    enableSmoothNavigation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", main);
  } else {
    main();
  }
})();