/* ============================================================
   MALDONADO TREE SERVICE - script.js
   Entrances, the hero shutter, the drifting portrait,
   drag-scroll for the review strip. Everything degrades to a
   finished page if this file never runs.
   ============================================================ */
(function () {
  'use strict';
  window.__mts = true;

  /* 1 - the hero photograph opens like a shutter (the signature move) */
  function armShutter() {
    var s = document.querySelector('.shutter');
    if (!s) return;
    setTimeout(function () { s.classList.add('is-in'); }, 420);
  }

  /* 2 - section entrances: heading, then text, then picture.
     A fast scroll can enter and leave between callbacks, so an element
     whose top has already passed the root bottom counts as seen. */
  var groups = document.querySelectorAll('[data-rise-group]');
  function reveal(g) { if (!g.classList.contains('is-in')) g.classList.add('is-in'); }
  function backstop() {
    var vh = window.innerHeight, remaining = 0;
    groups.forEach(function (g) {
      if (g.classList.contains('is-in')) return;
      if (g.getBoundingClientRect().top < vh - 40) reveal(g); else remaining++;
    });
    if (!remaining) window.removeEventListener('scroll', backstop, true);
  }
  if ('IntersectionObserver' in window && groups.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var rb = e.rootBounds;
        var passed = rb ? e.boundingClientRect.top < rb.bottom
                         : e.boundingClientRect.top < window.innerHeight;
        if (e.isIntersecting || passed) { reveal(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    groups.forEach(function (g) { io.observe(g); });
    window.addEventListener('scroll', backstop, { capture: true, passive: true });
    backstop();
    /* hero is in view on load - arm it straight away */
    var hero = document.querySelector('.hero');
    if (hero) requestAnimationFrame(function () { reveal(hero); });
  } else {
    groups.forEach(function (g) { g.classList.add('is-in'); });
  }

  /* 3 - the moving picture: pause the drift off-screen and on hidden tabs */
  var drifts = document.querySelectorAll('[data-drift]');
  if (drifts.length) {
    if ('IntersectionObserver' in window) {
      var dio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          e.target.classList.toggle('is-off', !e.isIntersecting);
        });
      }, { threshold: 0.05 });
      drifts.forEach(function (d) { dio.observe(d); });
    }
    document.addEventListener('visibilitychange', function () {
      drifts.forEach(function (d) {
        d.classList.toggle('is-off', document.hidden);
      });
    });
  }

  /* 4 - drag-scroll for the review strip (mouse); touch already scrolls */
  var strip = document.querySelector('.reviews__strip');
  if (strip && window.PointerEvent) {
    var down = false, startX = 0, startLeft = 0, moved = false;
    strip.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false;
      startX = e.clientX;
      startLeft = strip.scrollLeft;
      strip.classList.add('is-dragging');
    });
    strip.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      strip.scrollLeft = startLeft - dx;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ty) {
      strip.addEventListener(ty, function () {
        down = false;
        strip.classList.remove('is-dragging');
      });
    });
    strip.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); moved = false; }
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', armShutter);
  } else {
    armShutter();
  }
})();
