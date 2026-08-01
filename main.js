/* The page is deliberately static. The only thing JS does here is keep the
   footer year current, and the HTML carries a hardcoded fallback so nothing
   depends on this running. */

(function () {
  'use strict';

  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();
