/* inclusiva — interazioni leggere */
(function () {
  'use strict';

  // Anno corrente in footer
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('primary-menu');
  if (toggle && menu) {
    // A menu aperto il drawer copre tutta la pagina: il contenuto dietro
    // diventa `inert`, così il focus da tastiera e gli screen reader non
    // finiscono su elementi nascosti dal menu.
    var behind = document.querySelectorAll('.skip-link, main, .site-footer');
    var isOpen = function () { return toggle.getAttribute('aria-expanded') === 'true'; };
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      menu.setAttribute('data-open', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      behind.forEach(function (el) { el.inert = open; });
    };

    toggle.addEventListener('click', function () { setOpen(!isOpen()); });
    // Chiudi al click su un link interno
    menu.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.tagName === 'A') setOpen(false);
    });
    // Esc per chiudere
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Passando al layout desktop il drawer non esiste più: ripristina la pagina
    var desktop = window.matchMedia('(min-width: 861px)');
    var onDesktop = function (e) { if (e.matches && isOpen()) setOpen(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
    else if (desktop.addListener) desktop.addListener(onDesktop);
  }

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Marquee dell'hero: scorre solo se c'è modo di fermarlo (WCAG 2.2.2)
  var hero = document.querySelector('.hero');
  var marquee = document.querySelector('.hero-marquee');
  var motionBtn = document.querySelector('.marquee-toggle');
  if (hero && marquee && motionBtn && !prefersReduced) {
    var motionLabel = motionBtn.querySelector('.visually-hidden');
    marquee.classList.add('is-animated');
    motionBtn.hidden = false;
    motionBtn.addEventListener('click', function () {
      var paused = hero.classList.toggle('is-motion-paused');
      motionLabel.textContent = paused ? 'Riprendi le animazioni' : 'Metti in pausa le animazioni';
    });
  }

  // Reveal on scroll (rispetta reduced-motion)
  if (!prefersReduced && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.section-tag, .section-title, .section-body, .kpi-list, .card, .principle, .step, .method-goal, .manifesto-title, .manifesto-text, .contact, .footer-cols'
    );
    targets.forEach(function (el) { el.classList.add('reveal'); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    targets.forEach(function (el) { io.observe(el); });
  }

  // Header shadow al scroll
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
