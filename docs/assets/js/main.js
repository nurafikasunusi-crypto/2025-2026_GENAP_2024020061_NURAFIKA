/* =====================================================================
   UNIVERSITAS HANDAYANI MAKASSAR — main.js
   Perilaku umum yang dipakai di seluruh halaman:
   navbar, menu mobile, reveal-on-scroll, back-to-top, tahun footer,
   partikel hero, tab program studi, filter berita, galeri + lightbox.
   Menggunakan jQuery jika tersedia untuk efek yang lebih ringkas,
   namun tetap berjalan murni dengan Vanilla JS bila jQuery tidak ada.
   ===================================================================== */
(function () {
  'use strict';
  var $ = window.jQuery || null;

  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initRevealOnScroll();
    initBackToTop();
    initFooterYear();
    initHeroParticles();
    initFacultyTabs();
    initGallery();
    initSmoothAnchors();
  });

  /* ---------- Navbar: background saat scroll + menu mobile ---------- */
  function initNavbar() {
    var nav = document.querySelector('.navbar');
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');
    if (!nav) return;

    var onScroll = function () {
      if (window.scrollY > 30) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle && links) {
      toggle.addEventListener('click', function () {
        var open = links.classList.toggle('is-open');
        toggle.classList.toggle('is-active', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          links.classList.remove('is-open');
          toggle.classList.remove('is-active');
        });
      });
    }
  }

  /* ---------- Animasi muncul saat elemen masuk viewport ---------- */
  function initRevealOnScroll() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Tombol kembali ke atas ---------- */
  function initBackToTop() {
    var btn = document.querySelector('.back-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-visible', window.scrollY > 480);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Tahun otomatis di footer ---------- */
  function initFooterYear() {
    var el = document.querySelector('#footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Partikel dekoratif pada hero ---------- */
  function initHeroParticles() {
    var wrap = document.querySelector('.hero-network');
    if (!wrap) return;
    var total = window.innerWidth < 680 ? 10 : 22;
    for (var i = 0; i < total; i++) {
      var dot = document.createElement('span');
      dot.style.top = Math.random() * 100 + '%';
      dot.style.left = Math.random() * 100 + '%';
      dot.style.animationDelay = (Math.random() * 6).toFixed(2) + 's';
      dot.style.animationDuration = (6 + Math.random() * 6).toFixed(2) + 's';
      dot.style.opacity = (0.3 + Math.random() * 0.5).toFixed(2);
      wrap.appendChild(dot);
    }
  }

  /* ---------- Tab Fakultas / Program Studi (halaman program-studi.html) ---------- */
  function initFacultyTabs() {
    var tabs = document.querySelectorAll('.faculty-tab');
    if (!tabs.length) return;
    var panels = document.querySelectorAll('.prodi-list');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-target');
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        tab.classList.add('is-active');
        panels.forEach(function (p) {
          p.classList.toggle('is-active', p.id === target);
        });
      });
    });
  }

  /* ---------- Galeri + Lightbox sederhana (halaman galeri.html) ---------- */
  function initGallery() {
    var items = document.querySelectorAll('.gallery-item');
    var lightbox = document.querySelector('#lightbox');
    if (!items.length || !lightbox) return;

    var box = lightbox.querySelector('.lightbox-box');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-prev');
    var nextBtn = lightbox.querySelector('.lightbox-next');
    var list = Array.prototype.slice.call(items);
    var current = 0;

    function open(index) {
      current = index;
      render();
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    var photoEl = box.querySelector('.lightbox-photo');

    function render() {
      var el = list[current];
      var img = el.querySelector('img');
      var figcaption = el.querySelector('figcaption');

      if (photoEl && img) {
        photoEl.src = img.getAttribute('src');
        photoEl.alt = img.getAttribute('alt') || '';
      }
      var captionEl = box.querySelector('.lightbox-caption');
      if (captionEl) {
        captionEl.textContent = el.getAttribute('data-caption') || (figcaption ? figcaption.textContent : '');
      }
    }
    function close() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    items.forEach(function (el, i) {
      el.addEventListener('click', function () { open(i); });
      el.setAttribute('tabindex', '0');
      el.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') open(i);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () {
      current = (current - 1 + list.length) % list.length; render();
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      current = (current + 1) % list.length; render();
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    });
  }

  /* ---------- Smooth scroll untuk tautan anchor (#id) ---------- */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href.length < 2) return;
      a.addEventListener('click', function (e) {
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }
})();
