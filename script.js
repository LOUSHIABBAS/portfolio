/* ==========================================================
   Portfolio — script.js
   ========================================================== */

'use strict';

// ---------- Navbar: add .scrolled class on scroll ----------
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
  updateNavbar(); // run on page load
})();


// ---------- Mobile nav toggle ----------
(function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  const icon = toggle ? toggle.querySelector('i') : null;
  if (!toggle || !links) return;

  function closeMenu() {
    links.classList.remove('open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (icon) {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
    document.body.classList.remove('nav-open');
  }

  function openMenu() {
    links.classList.add('open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    if (icon) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    }
    document.body.classList.add('nav-open');
  }

  toggle.addEventListener('click', function () {
    const isOpen = links.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function (event) {
    if (!links.classList.contains('open')) return;
    if (toggle.contains(event.target) || links.contains(event.target)) return;
    closeMenu();
  });

  // Close menu with Escape key
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // Ensure desktop resize resets nav state
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
})();


// ---------- Footer: auto-update year ----------
(function initFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();


// ---------- Scroll reveal animations ----------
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


// ---------- Page transitions ----------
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


// ---------- Reset contact form on back navigation ----------
(function resetContactFormOnReturn() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  function clearForm() {
    form.reset();
  }

  // BFCache restore (common when navigating back from Formspree)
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

