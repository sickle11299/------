(function () {
  var menuToggle = document.getElementById('menuToggle');
  var sidebar = document.getElementById('sidebar');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function () {
      var open = sidebar.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open);
    });

    document.addEventListener('click', function (e) {
      if (sidebar.classList.contains('is-open') && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 平滑滚动已在 CSS scroll-behavior: smooth 处理
})();
