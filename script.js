'use strict';

(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function updateNavbar() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();
})();


(function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  if (!toggle || !links) return;

  function syncMobileNavA11y(isOpen) {
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) {
      links.removeAttribute('aria-hidden');
      links.removeAttribute('inert');
      return;
    }

    if (isOpen) {
      links.setAttribute('aria-hidden', 'false');
      links.removeAttribute('inert');
    } else {
      links.setAttribute('aria-hidden', 'true');
      links.setAttribute('inert', '');
    }
  }

  function closeMenu() {
    links.classList.remove('open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
    syncMobileNavA11y(false);
  }

  function openMenu() {
    links.classList.add('open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
    syncMobileNavA11y(true);
  }

  toggle.addEventListener('click', function () {
    const isOpen = links.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  document.addEventListener('click', function (event) {
    if (!links.classList.contains('open')) return;
    if (toggle.contains(event.target) || links.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeMenu();
      return;
    }

    syncMobileNavA11y(links.classList.contains('open'));
  });

  syncMobileNavA11y(false);
})();


(function initFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();


(function initRevealAnimations() {
  const targets = document.querySelectorAll('.section, .page-intro, .highlight-card, .project-card, .skill-category, .contact-item, .experience-card, .timeline-item, .cert-card, .detail-card');
  if (!targets.length) return;

  targets.forEach(function (el, index) {
    el.classList.add('reveal');
    el.style.transitionDelay = (index % 6) * 50 + 'ms';
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();


(function initPageTransitions() {
  const body = document.body;
  if (!body) return;

  body.classList.add('page-transition');
  requestAnimationFrame(function () {
    body.classList.add('is-visible');
  });

  function isInternalNavigableLink(link) {
    if (!link || !link.href) return false;
    if (link.target === '_blank' || link.hasAttribute('download')) return false;

    const href = link.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    if (url.pathname === window.location.pathname && url.hash) return false;

    return true;
  }

  document.querySelectorAll('a[href]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!isInternalNavigableLink(link)) return;

      event.preventDefault();
      body.classList.add('is-exiting');

      window.setTimeout(function () {
        window.location.href = link.href;
      }, 200);
    });
  });
})();


(function resetContactFormOnReturn() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  function clearForm() {
    form.reset();
  }

  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      clearForm();
      return;
    }

    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation && navigation.type === 'back_forward') {
      clearForm();
    }
  });
})();

