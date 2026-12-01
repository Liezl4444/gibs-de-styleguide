/* ============================================================
   GIBS Style Guide: interactions (v2.0)
   Patterns follow the GIBS Interactive Build Checklist v6:
   real buttons, aria-expanded / aria-selected, roving tabindex,
   arrow + Home/End keys, render once then toggle.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Main nav (vertical ARIA tabs, roving tabindex) ---- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.sidenav .sidenav-item'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('main > .panel'));
  var mobileSectionName = document.getElementById('mobile-section-name');

  function activate(id, push, moveFocus) {
    tabs.forEach(function (t) {
      var on = t.id === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      if (on && mobileSectionName) {
        var lbl = t.querySelector('.nav-label');
        if (lbl) mobileSectionName.textContent = lbl.textContent;
      }
      if (on && moveFocus) t.focus();
    });
    panels.forEach(function (p) {
      p.classList.toggle('active', p.id === 'p-' + id.slice(2));
    });
    if (push) {
      try { history.replaceState(null, '', '#' + id.slice(2)); } catch (e) {}
      try { localStorage.setItem('gibs-guide-tab', id); } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.dispatchEvent(new CustomEvent('gibs:tabchange', { detail: { id: id } }));
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      var wasOpen = navSidenav && navSidenav.classList.contains('open');
      activate(t.id, true, false);
      if (wasOpen) {
        closeNav(false);
        var main = document.getElementById('main');
        if (main) main.focus();
      }
    });
    t.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      activate(tabs[next].id, true, true);
    });
  });

  /* In-page links to a tab, e.g. <a href="#governance" data-tab-link="t-governance"> */
  document.querySelectorAll('[data-tab-link]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.getElementById(a.getAttribute('data-tab-link'));
      if (!target) return;
      e.preventDefault();
      activate(target.id, true, true);
    });
  });

  /* ---- Mobile hamburger ---- */
  var navToggle  = document.getElementById('nav-toggle');
  var navSidenav = document.getElementById('sidenav');
  var navOverlay = document.getElementById('nav-overlay');

  function openNav() {
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation');
    navSidenav.classList.add('open');
    navOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    var current = navSidenav.querySelector('[aria-selected="true"]');
    if (current) requestAnimationFrame(function () { current.focus(); });
  }
  function closeNav(returnFocus) {
    if (!navToggle || !navSidenav.classList.contains('open')) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
    navSidenav.classList.remove('open');
    navOverlay.classList.remove('show');
    document.body.style.overflow = '';
    if (returnFocus) navToggle.focus();
  }

  if (navToggle) {
    navToggle.setAttribute('aria-controls', 'sidenav');
    navToggle.addEventListener('click', function () {
      navSidenav.classList.contains('open') ? closeNav(true) : openNav();
    });
  }
  if (navOverlay) navOverlay.addEventListener('click', function () { closeNav(true); });
  var navClose = document.getElementById('nav-close');
  if (navClose) navClose.addEventListener('click', function () { closeNav(true); });
  /* Keep Tab inside the open mobile menu: close button and the current section */
  if (navSidenav) navSidenav.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !navSidenav.classList.contains('open')) return;
    var current = navSidenav.querySelector('[aria-selected="true"]');
    var items = [navClose, current].filter(Boolean);
    var idx = items.indexOf(document.activeElement);
    e.preventDefault();
    var next = e.shiftKey ? (idx <= 0 ? items.length - 1 : idx - 1) : (idx + 1) % items.length;
    items[next].focus();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navSidenav && navSidenav.classList.contains('open')) closeNav(true);
  });

  /* Restore from hash or storage */
  var start = null;
  if (location.hash) {
    var byHash = document.getElementById('t-' + location.hash.slice(1));
    if (byHash) start = byHash.id;
  }
  if (!start) {
    try {
      var saved = localStorage.getItem('gibs-guide-tab');
      if (saved && document.getElementById(saved)) start = saved;
    } catch (e) {}
  }
  if (start) activate(start, false, false);

  /* ---- Reveal cards (accessible replacement for 3D flip cards) ---- */
  document.querySelectorAll('.reveal-btn').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.hidden = open;
    });
  });

  /* ---- Accordion demo: buttons, arrows, Home/End, expand/collapse all ---- */
  document.querySelectorAll('[data-accordion]').forEach(function (acc) {
    var btns = Array.prototype.slice.call(acc.querySelectorAll('.accd-btn'));
    function set(btn, open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = !open;
    }
    btns.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        set(btn, btn.getAttribute('aria-expanded') !== 'true');
      });
      btn.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowDown') n = (i + 1) % btns.length;
        else if (e.key === 'ArrowUp') n = (i - 1 + btns.length) % btns.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = btns.length - 1;
        if (n === null) return;
        e.preventDefault();
        btns[n].focus();
      });
    });
    acc.querySelectorAll('[data-acc-all]').forEach(function (ctrl) {
      ctrl.addEventListener('click', function () {
        var open = ctrl.getAttribute('data-acc-all') === 'open';
        btns.forEach(function (b) { set(b, open); });
      });
    });
    /* Print: expand everything so the PDF is complete */
    window.addEventListener('beforeprint', function () { btns.forEach(function (b) { set(b, true); }); });
  });

  /* ---- Mini tab widgets (ARIA tabs, roving tabindex) ---- */
  document.querySelectorAll('.mtabs').forEach(function (group) {
    var mtabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    function select(i, focus) {
      mtabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) mtabs[i].focus();
    }
    mtabs.forEach(function (mt, i) {
      mt.addEventListener('click', function () { select(i, false); });
      mt.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % mtabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + mtabs.length) % mtabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = mtabs.length - 1;
        if (n === null) return;
        e.preventDefault();
        select(n, true);
      });
    });
  });
})();
