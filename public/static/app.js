/* TANSTONE – lively interactions (progressive enhancement) */
(function () {
  'use strict';
  window.__tsReady = true;
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    var items = [].slice.call(doc.querySelectorAll('.reveal, .stagger > *'));
    doc.querySelectorAll('.stagger').forEach(function (g) {
      [].slice.call(g.children).forEach(function (c, i) {
        c.classList.add('reveal');
        c.style.transitionDelay = Math.min(i, 8) * 90 + 'ms';
      });
    });
    items = [].slice.call(doc.querySelectorAll('.reveal'));
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Count-up ---------- */
  function setupCounters() {
    var els = [].slice.call(doc.querySelectorAll('[data-count]'));
    if (!els.length) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(target)) return;
      if (reduce) { el.textContent = target; return; }
      var dur = 1400, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step); else el.textContent = target;
      }
      el.textContent = '0';
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Header, progress bar, back-to-top, parallax ---------- */
  function setupScroll() {
    var header = doc.querySelector('.site-header');
    var bar = doc.createElement('div'); bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(bar);
    var top = doc.createElement('button');
    top.className = 'back-to-top'; top.type = 'button'; top.setAttribute('aria-label', 'Back to top');
    top.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    doc.body.appendChild(top);
    var frame = doc.querySelector('.hero-video-frame');
    var ticking = false;
    function update() {
      var y = window.pageYOffset || root.scrollTop;
      var h = root.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')';
      top.classList.toggle('show', y > 600);
      if (frame && !reduce && y < 900) {
        var v = frame.querySelector('.hero-video-el, .hero-video-fallback');
        if (v) v.style.transform = 'translate3d(0,' + (y * 0.06).toFixed(1) + 'px,0) scale(1.04)';
      }
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Smooth in-page anchors ---------- */
  function setupAnchors() {
    doc.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      var t = id && doc.getElementById(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }

  function init() { setupReveal(); setupCounters(); setupScroll(); setupAnchors(); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
