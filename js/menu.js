/* ============================================================
   NOOMA — menu.js
   Category filter tabs for menu page
   ============================================================ */

(function () {
  'use strict';

  var tabs      = document.querySelectorAll('.filter-tab');
  var items     = document.querySelectorAll('.menu-item');
  var emptyMsg  = document.querySelector('.menu-empty');

  if (!tabs.length || !items.length) return;

  function filterMenu(category) {
    var visible = 0;

    items.forEach(function (item) {
      var itemCat = item.getAttribute('data-category');
      var show    = category === 'all' || itemCat === category;

      if (show) {
        item.classList.remove('menu-item--hidden');
        visible++;
      } else {
        item.classList.add('menu-item--hidden');
      }
    });

    if (emptyMsg) {
      if (visible === 0) {
        emptyMsg.classList.add('is-visible');
      } else {
        emptyMsg.classList.remove('is-visible');
      }
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      // Update active state
      tabs.forEach(function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');

      var category = tab.getAttribute('data-filter');
      filterMenu(category);
    });
  });

  // Init with "all" active
  filterMenu('all');

})();
