(function () {
  'use strict';

  // 스크립트가 정상 로드된 경우에만 스크롤 등장 효과를 활성화합니다.
  // JS 로드 실패 시에도 모든 콘텐츠는 그대로 보입니다.
  document.documentElement.classList.add('js');

  var body = document.body;
  var header = document.getElementById('siteHeader');
  var toggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    body.classList.remove('menu-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '모바일 메뉴 열기');
    }
    if (mobileMenu) {
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  }

  function openMenu() {
    body.classList.add('menu-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', '모바일 메뉴 닫기');
    }
    if (mobileMenu) {
      mobileMenu.setAttribute('aria-hidden', 'false');
    }
  }

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function () {
      if (body.classList.contains('menu-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) {
        closeMenu();
      }
    });
  }

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  var yearNodes = document.querySelectorAll('[data-year]');
  yearNodes.forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  var revealNodes = document.querySelectorAll('.reveal');
  if (revealNodes.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      });

      revealNodes.forEach(function (node, index) {
        node.style.transitionDelay = Math.min(index % 4, 3) * 55 + 'ms';
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    }
  }
})();
