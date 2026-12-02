/* Colophon Edge Kit — tiny i18n core: {placeholder} interpolation, language picking, fallback to English.
 * Dictionaries live in i18n/en.js, i18n/zh-Hans.js, i18n/es.js (loaded as classic scripts so file:// works).
 * Classic script (window.CEK.i18n) or CommonJS module (Node, for tests).
 */
(function (global) {
  'use strict';

  var LANGS = [
    { code: 'en', label: 'EN', htmlLang: 'en' },
    { code: 'zh-Hans', label: '中文', htmlLang: 'zh-Hans' },
    { code: 'es', label: 'ES', htmlLang: 'es' }
  ];

  /** Replace {name} with params.name. Unknown placeholders stay visible, which makes bugs obvious. */
  function interpolate(str, params) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return params && Object.prototype.hasOwnProperty.call(params, k) ? String(params[k]) : m;
    });
  }

  /** List of {placeholders} used in a string, sorted and unique. */
  function placeholders(str) {
    var found = {};
    String(str).replace(/\{(\w+)\}/g, function (m, k) { found[k] = true; return m; });
    return Object.keys(found).sort();
  }

  /** Map any language tag ("zh-CN", "es-MX", "EN") to one of our codes, or null. */
  function normalizeLang(tag) {
    if (!tag) return null;
    var s = String(tag).toLowerCase();
    if (s === 'zh' || s.indexOf('zh-') === 0 || s.indexOf('zh_') === 0) return 'zh-Hans';
    if (s === 'es' || s.indexOf('es-') === 0 || s.indexOf('es_') === 0) return 'es';
    if (s === 'en' || s.indexOf('en-') === 0 || s.indexOf('en_') === 0) return 'en';
    return null;
  }

  function createI18n(dicts, lang, fallback) {
    var fb = fallback || 'en';
    var current = dicts[lang] ? lang : fb;
    return {
      t: function (key, params) {
        var d = dicts[current];
        var s = d && Object.prototype.hasOwnProperty.call(d, key) ? d[key] : (dicts[fb] && dicts[fb][key]);
        if (s == null) return key;
        return interpolate(s, params);
      },
      setLang: function (l) { if (dicts[l]) current = l; return current; },
      getLang: function () { return current; }
    };
  }

  var api = {
    LANGS: LANGS,
    interpolate: interpolate,
    placeholders: placeholders,
    normalizeLang: normalizeLang,
    createI18n: createI18n
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    global.CEK = global.CEK || {};
    global.CEK.i18n = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
