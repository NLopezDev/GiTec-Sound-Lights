/* ═══════════════════════════════════════════════════════
   GiTec — main.js
   Funcionalidades: Nav scroll, hero slider, scroll reveal,
   dark/light toggle, burger menu, active nav links
   ═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── DOM refs ───────────────────────────────────────── */
  const nav         = document.getElementById('nav');
  const burger      = document.getElementById('burger');
  const navLinks    = document.getElementById('navLinks');
  const themeToggle = document.getElementById('themeToggle');
  const html        = document.documentElement;

  /* ══════════════════════════════════════════════════════
     1. NAV — scroll effect
     ══════════════════════════════════════════════════════ */
  function handleNavScroll () {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // initial call

  /* ══════════════════════════════════════════════════════
     2. BURGER MENU
     ══════════════════════════════════════════════════════ */
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ══════════════════════════════════════════════════════
     3. THEME TOGGLE — persiste con localStorage
     ══════════════════════════════════════════════════════ */
  const savedTheme = localStorage.getItem('gitec-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('gitec-theme', next);
  });

  /* ══════════════════════════════════════════════════════
     4. SCROLL REVEAL — IntersectionObserver
     ══════════════════════════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Staggered delay for groups of elements
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ══════════════════════════════════════════════════════
     6. ACTIVE NAV LINK — on scroll (Intersection)
     ══════════════════════════════════════════════════════ */
  const sections   = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkEls.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px'
    }
  );

  sections.forEach(s => sectionObserver.observe(s));

  /* ══════════════════════════════════════════════════════
     7. HERO — trigger reveal animations on load
     ══════════════════════════════════════════════════════ */
  window.addEventListener('load', () => {
    const heroReveals = document.querySelectorAll('.hero .reveal');
    heroReveals.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('visible');
      }, 300 + i * 180);
    });
  });

  /* ══════════════════════════════════════════════════════
     8. SMOOTH ANCHOR SCROLL (fallback para browsers sin
        scroll-behavior nativo)
     ══════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

})();
