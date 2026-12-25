/* ==========================================================================
   Yasar Memon — Data Analytics Portfolio
   Vanilla JS. No dependencies, no build step.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var toastEl = $('#toast');
  var toastTimer;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2600);
  }

  /* ------------------------------------------------------------------ */
  /* Theme                                                               */
  /* ------------------------------------------------------------------ */
  var themeBtn = $('#themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem('ym-theme', theme); } catch (e) { /* private mode */ }
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.setAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#060b10' : '#f6fafb');
    }
  }

  applyTheme(root.dataset.theme || 'dark', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Navigation                                                          */
  /* ------------------------------------------------------------------ */
  var nav = $('#nav');
  var menuBtn = $('#menuBtn');
  var navLinks = $('#navLinks');
  var progress = $('#progress');
  var toTop = $('#toTop');
  var sections = $$('main section[id]');
  var navAnchors = $$('.nav-links a');

  function closeMenu() {
    if (!nav) return;
    nav.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open menu');
    }
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('no-scroll', open);
    });
  }

  $$('.nav-links a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', function (e) {
    if (nav && nav.classList.contains('is-open') && !nav.contains(e.target)) closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeMenu();
  });

  /* --- scroll: progress, nav state, active link, back-to-top --- */
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;

    if (progress) progress.style.width = pct + '%';
    if (nav) nav.classList.toggle('is-scrolled', y > 12);
    if (toTop) toTop.classList.toggle('show', y > 700);

    var current = '';
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 140) current = section.id;
    });

    navAnchors.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + current;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                    */
  /* ------------------------------------------------------------------ */
  var revealEls = $$('.reveal');

  if ('IntersectionObserver' in window && !prefersReduced) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = parseInt(el.dataset.delay || '0', 10);
        if (delay) el.style.transitionDelay = delay + 'ms';
        el.classList.add('in');
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ------------------------------------------------------------------ */
  /* Animated counters                                                   */
  /* ------------------------------------------------------------------ */
  function animateCount(el) {
    var target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    if (prefersReduced) {
      el.textContent = target.toLocaleString('en-IN');
      return;
    }
    var duration = 1500;
    var start = null;

    function step(now) {
      if (!start) start = now;
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN');
      if (t < 1) window.requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-IN');
    }
    window.requestAnimationFrame(step);
  }

  var counters = $$('[data-count]');
  if (!prefersReduced) {
    /* Keep the real values in the HTML for no-JS visitors, then count up. */
    counters.forEach(function (el) { el.textContent = '0'; });
  }
  if ('IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { countObserver.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ------------------------------------------------------------------ */
  /* Project filters                                                     */
  /* ------------------------------------------------------------------ */
  var filterButtons = $$('.filter-btn');
  var projectCards = $$('#projectsGrid .project');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.dataset.filter;

      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      projectCards.forEach(function (card) {
        var tags = (card.dataset.tags || '').split(/\s+/);
        var show = filter === 'all' || tags.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.remove('is-entering');
          void card.offsetWidth; // restart the animation
          card.classList.add('is-entering');
        }
      });
    });
  });

  /* ------------------------------------------------------------------ */
  /* Case study modal                                                    */
  /* ------------------------------------------------------------------ */
  var modal = $('#projectModal');
  var modalBody = $('#modalBody');
  var modalClose = $('#modalClose');

  function openCase(key) {
    if (!modal || !modalBody) return;
    var tpl = document.getElementById('tpl-' + key);
    if (!tpl) return;

    modalBody.innerHTML = '';
    modalBody.appendChild(tpl.content.cloneNode(true));
    var title = modalBody.querySelector('h2');
    if (title) modal.setAttribute('aria-label', title.textContent.trim());

    if (typeof modal.showModal === 'function') {
      modal.showModal();
      var inner = modal.querySelector('.modal-inner');
      if (inner) inner.scrollTop = 0;
      document.body.classList.add('no-scroll');
    }
  }

  $$('[data-case]').forEach(function (btn) {
    btn.addEventListener('click', function () { openCase(btn.dataset.case); });
  });

  if (modal) {
    modal.addEventListener('close', function () {
      document.body.classList.remove('no-scroll');
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.close();
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', function () { modal.close(); });
  }

  /* ------------------------------------------------------------------ */
  /* Copy email                                                          */
  /* ------------------------------------------------------------------ */
  var copyBtn = $('#copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.dataset.email;
      var done = function () {
        copyBtn.classList.add('is-copied');
        toast('Email copied — ' + email);
        setTimeout(function () { copyBtn.classList.remove('is-copied'); }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var input = document.createElement('textarea');
        input.value = email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { toast('Email: ' + email); }
        document.body.removeChild(input);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Contact form -> mailto                                              */
  /* ------------------------------------------------------------------ */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = $('#cf-name');
      var company = $('#cf-company');
      var message = $('#cf-message');
      var valid = true;

      [name, message].forEach(function (field) {
        var empty = !field.value.trim();
        field.style.borderColor = empty ? 'var(--danger)' : '';
        if (empty && valid) {
          field.focus();
          valid = false;
        }
      });

      if (!valid) {
        toast('Please add your name and a short message.');
        return;
      }

      var subject = 'Data Analyst enquiry — ' + name.value.trim();
      var body = 'Hi Yasar,\n\n' + message.value.trim() + '\n\n— ' + name.value.trim();
      if (company.value.trim()) body += '\n' + company.value.trim();

      window.location.href = 'mailto:memanyasar1@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      toast('Opening your email app…');
    });

    $$('input, textarea', form).forEach(function (field) {
      field.addEventListener('input', function () { field.style.borderColor = ''; });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Subtle 3D tilt on the hero dashboard                                */
  /* ------------------------------------------------------------------ */
  var dash = $('[data-tilt]');
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  if (dash && finePointer && !prefersReduced) {
    dash.addEventListener('pointermove', function (e) {
      var rect = dash.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      dash.style.transition = 'transform 0.08s linear';
      dash.style.transform = 'perspective(1200px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg)';
    });

    dash.addEventListener('pointerleave', function () {
      dash.style.transition = 'transform 0.5s cubic-bezier(0.22, 0.68, 0.3, 1)';
      dash.style.transform = 'none';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Footer year                                                         */
  /* ------------------------------------------------------------------ */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
