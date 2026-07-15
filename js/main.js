(function () {
  'use strict';

  var NAV_BREAKPOINT = 1200;

  var header = document.querySelector('.header');
  var topbar = document.querySelector('.topbar');
  var toggle = document.querySelector('.header__toggle');
  var nav = document.querySelector('.header__nav');
  var overlay = document.querySelector('.header__overlay');
  var body = document.body;

  function isDesktop() {
    return window.innerWidth > NAV_BREAKPOINT;
  }

  function setChromeHeight() {
    var topbarHeight = topbar ? topbar.offsetHeight : 0;
    var headerHeight = header ? header.offsetHeight : 0;
    document.documentElement.style.setProperty(
      '--site-chrome-height',
      topbarHeight + headerHeight + 'px'
    );
  }

  function isMenuOpen() {
    return body.classList.contains('is-menu-open');
  }

  function syncNavAria() {
    if (!nav) return;

    if (isDesktop()) {
      nav.setAttribute('aria-hidden', 'false');
      if (overlay) overlay.setAttribute('aria-hidden', 'true');
      return;
    }

    var open = isMenuOpen();
    nav.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (overlay) overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function openMenu() {
    body.classList.add('is-menu-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
    }
    syncNavAria();
  }

  function closeMenu() {
    body.classList.remove('is-menu-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }
    syncNavAria();
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      toggleMenu();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      closeMenu();
    });
  }

  if (nav) {
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu();
    }
  });

  window.addEventListener('resize', function () {
    setChromeHeight();
    if (isDesktop() && isMenuOpen()) {
      closeMenu();
    } else {
      syncNavAria();
    }
  });

  setChromeHeight();
  syncNavAria();

  if (header) {
    var headerObserver = new ResizeObserver(function () {
      setChromeHeight();
    });
    headerObserver.observe(header);
  }

  if (topbar) {
    var topbarObserver = new ResizeObserver(function () {
      setChromeHeight();
    });
    topbarObserver.observe(topbar);
  }

  window.addEventListener('load', setChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setChromeHeight);
  }

  var leadForm = document.querySelector('.lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', function (event) {
      event.preventDefault();
    });
  }
})();
