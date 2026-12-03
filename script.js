/* ============================================================
   S&S HYDRAULICS — shared behaviour
   Theme, navigation, reveals, FAQ, search, form validation
   ============================================================ */
(function () {
  'use strict';

  var html = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ── Theme ─────────────────────────────────────────────── */
  var themeBtn = $('#theme-toggle');
  var iconSun = $('#icon-sun');
  var iconMoon = $('#icon-moon');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    try { localStorage.setItem('ss-theme', theme); } catch (e) {}
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === 'light' ? 'block' : 'none';
      iconMoon.style.display = theme === 'light' ? 'none' : 'block';
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ── Navbar scroll state ───────────────────────────────── */
  var navbar = $('#navbar');
  var backTop = $('#back-top');
  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Mobile drawer ─────────────────────────────────────── */
  var hamburger = $('#hamburger');
  var mobileMenu = $('#mobile-menu');

  function closeMobile() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('.mobile-dropdown-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-target'));
        if (!target) return;
        var open = target.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    $$('#mobile-menu a').forEach(function (link) {
      link.addEventListener('click', closeMobile);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobile();
    });
  }

  /* ── Scroll reveal ─────────────────────────────────────── */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── FAQ accordion ─────────────────────────────────────── */
  $$('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var group = item.parentElement;
      var isOpen = item.classList.contains('open');
      $$('.faq-item.open', group).forEach(function (openItem) {
        openItem.classList.remove('open');
        var q = $('.faq-q', openItem);
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── Datasheet live search ─────────────────────────────── */
  var searchInput = $('#partsSearch');
  if (searchInput) {
    var table = $('#partsTable');
    var rows = table ? $$('tbody tr', table) : [];
    var empty = $('#noResults');
    searchInput.addEventListener('input', function () {
      var filter = searchInput.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var match = !filter || row.textContent.toLowerCase().indexOf(filter) !== -1;
        row.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      if (empty) empty.classList.toggle('show', shown === 0);
    });
  }

  /* ── Contact form -> WhatsApp ──────────────────────────── */
  var form = $('#quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fname = $('#fname', form);
      var lname = $('#lname', form);
      var email = $('#email', form);
      var service = $('#service', form);
      var messageField = $('#message', form);
      var error = $('#formError', form);

      var firstName = fname ? fname.value.trim() : '';
      var lastName = lname ? lname.value.trim() : '';
      var emailVal = email ? email.value.trim() : '';
      var serviceText = '';
      if (service && service.value) {
        var selectedOpt = service.options[service.selectedIndex];
        serviceText = selectedOpt ? selectedOpt.text.trim() : service.value;
      }
      var details = messageField ? messageField.value.trim() : '';

      var valid = firstName && emailVal && /.+@.+\..+/.test(emailVal);
      if (!valid) {
        if (error) error.classList.add('show');
        if (!firstName && fname) fname.focus();
        else if (email) email.focus();
        return;
      }

      if (error) error.classList.remove('show');

      var isRtl = html.getAttribute('dir') === 'rtl';
      var fullName = (firstName + ' ' + lastName).trim();

      var lines = isRtl
        ? [
            'طلب استشارة جديد — إس آند إس للهيدروليك',
            '',
            'الاسم: ' + fullName,
            'البريد الإلكتروني: ' + emailVal,
            'الخدمة المطلوبة: ' + (serviceText || 'غير محدد'),
            'تفاصيل المشروع: ' + (details || 'غير مذكور')
          ]
        : [
            'New Consultation Request — S&S Hydraulics',
            '',
            'Name: ' + fullName,
            'Email: ' + emailVal,
            'Required Service: ' + (serviceText || 'Not specified'),
            'Project Details: ' + (details || 'None provided')
          ];

      var waNumber = '963967500915';
      var waUrl = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(lines.join('\n'));
      window.location.href = waUrl;
    });
  }

  /* ── Year ──────────────────────────────────────────────── */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();