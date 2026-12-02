/* Colophon Edge Kit - shared page helpers: config check + red "not configured" banner, e-mail links, ?src= passthrough.
 * Needs config.js loaded first (window.CEK_CONFIG). No network, no cookies, no storage.
 * Classic script (window.CEK_COMMON) or CommonJS module (Node tests; DOM part is skipped there). */
(function (g) {
  'use strict';

  var PLACEHOLDER = 'REPLACE_BEFORE_PUBLISH@example.org';

  /** True when a value is still a placeholder (empty, the REPLACE marker, or a reserved example domain). */
  function isPlaceholder(v) {
    var s = String(v == null ? '' : v).trim();
    if (!s) return true;
    if (/REPLACE_BEFORE_PUBLISH/i.test(s)) return true;
    if (/@(?:[a-z0-9-]+\.)*example\.(?:org|com|net)$/i.test(s)) return true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return true;
    return false;
  }

  /** Names of config keys that still need the owner's attention. */
  function configProblems(cfg) {
    var p = [];
    if (!cfg || typeof cfg !== 'object') return ['config.js'];
    if (isPlaceholder(cfg.CONTACT_EMAIL)) p.push('CONTACT_EMAIL');
    if (isPlaceholder(cfg.SURVEY_EMAIL)) p.push('SURVEY_EMAIL');
    if (!cfg.SITE_VERSION || !/^[A-Za-z0-9._-]+$/.test(String(cfg.SITE_VERSION))) p.push('SITE_VERSION');
    return p;
  }

  function sanitizeSrc(s) { return String(s == null ? '' : s).replace(/[^A-Za-z0-9._-]/g, '').slice(0, 32); }

  var api = { PLACEHOLDER: PLACEHOLDER, isPlaceholder: isPlaceholder, configProblems: configProblems, sanitizeSrc: sanitizeSrc };

  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  g.CEK_COMMON = api;

  if (typeof document === 'undefined') return;

  function currentSrc() {
    try { return sanitizeSrc(new URLSearchParams(window.location.search).get('src')); } catch (e) { return ''; }
  }

  function banner(problems) {
    var b = document.createElement('div');
    b.className = 'cek-banner';
    b.setAttribute('role', 'alert');
    b.textContent = 'NOT CONFIGURED: ' + problems.join(', ') +
      (problems.indexOf('config.js') !== -1 ? ' (config.js is missing or broken)' : ' still hold placeholder values in config.js') +
      '. Do not publish this site yet.';
    document.body.insertBefore(b, document.body.firstChild);
  }

  function init() {
    var cfg = g.CEK_CONFIG;
    var problems = configProblems(cfg);
    if (problems.length) banner(problems);
    cfg = cfg || {};
    var contact = cfg.CONTACT_EMAIL || PLACEHOLDER;

    // plain e-mail text / mailto links: <a data-cek-email="contact"> (SURVEY_EMAIL for "survey")
    Array.prototype.forEach.call(document.querySelectorAll('[data-cek-email]'), function (el) {
      var addr = el.getAttribute('data-cek-email') === 'survey' ? (cfg.SURVEY_EMAIL || PLACEHOLDER) : contact;
      var subject = el.getAttribute('data-subject');
      var body = el.getAttribute('data-body');
      if (el.tagName === 'A') {
        var href = 'mailto:' + addr;
        var q = [];
        if (subject) q.push('subject=' + encodeURIComponent(subject));
        if (body) q.push('body=' + encodeURIComponent(body.replace(/\\n/g, '\r\n')));
        el.setAttribute('href', href + (q.length ? '?' + q.join('&') : ''));
        if (!el.hasAttribute('data-keep-text')) el.textContent = addr;
      } else {
        el.textContent = addr;
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-cek-version]'), function (el) {
      el.textContent = cfg.SITE_VERSION || '';
    });

    // pass ?src= on to survey links
    var src = currentSrc();
    if (src) {
      Array.prototype.forEach.call(document.querySelectorAll('a[data-keep-src]'), function (a) {
        var href = a.getAttribute('href');
        if (!href || /[?#]/.test(href)) return;
        a.setAttribute('href', href + '?src=' + encodeURIComponent(src));
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof globalThis !== 'undefined' ? globalThis : this);
