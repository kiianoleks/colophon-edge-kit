/* Colophon Edge Kit - survey core: pure functions (no DOM, no network). Used by survey.js and by the Node tests.
 * Classic script (window.CEK_SURVEY_CORE) or CommonJS module. */
(function (g) {
  'use strict';

  var SCHEMA = 'CEK-SURVEY/1';
  var MAX_URL = 1800;      // mailto URL budget (characters, URL-encoded)
  var MAX_OTHER = 200;     // free-text answers are cut to this many characters

  /** `?src=` community label: letters, digits, dot, dash, underscore; max 32 chars. Anything else is dropped. */
  function sanitizeSrc(s) {
    if (s == null) return '';
    return String(s).replace(/[^A-Za-z0-9._-]/g, '').slice(0, 32);
  }

  /** Parse an amount typed by a person. Returns a Number >= 0, or null when it is not a plain number. */
  function parseNumber(raw) {
    if (raw == null) return null;
    var s = String(raw).trim();
    if (!s) return null;
    if (/^\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.');           // decimal comma (1,5)
    if (!/^\d{1,9}(\.\d{1,6})?$/.test(s)) return null;               // no signs, no exponents, no thousands separators
    var n = Number(s);
    return isFinite(n) && n >= 0 ? n : null;
  }

  /** Canonical text of a parsed number ("12.50" -> "12.5"). */
  function numText(n) { return String(Number(n)); }

  /**
   * Van Westendorp order check: too cheap < bargain < expensive < too expensive (strict).
   * vals: {cheap, bargain, expensive, toocostly} raw strings.
   * Returns null when fine, else 'missing' (a field is empty), 'number' (a field is not a number) or 'order'.
   */
  function vwCheck(vals) {
    var keys = ['cheap', 'bargain', 'expensive', 'toocostly'];
    var nums = [];
    for (var i = 0; i < keys.length; i++) {
      var raw = vals ? vals[keys[i]] : '';
      if (raw == null || String(raw).trim() === '') return 'missing';
      var n = parseNumber(raw);
      if (n === null) return 'number';
      nums.push(n);
    }
    for (var j = 1; j < nums.length; j++) {
      if (!(nums[j - 1] < nums[j])) return 'order';
    }
    return null;
  }

  function getSurvey(data, id) { return data.surveys[id]; }

  function looksLikeEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || '').trim()); }

  function cleanText(s) {
    return String(s == null ? '' : s)
      .replace(/[\u0000-\u001f\u007f]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_OTHER);
  }

  function hasOther(q, answers) {
    var v = answers[q.id];
    var ids = q.type === 'multi' ? (v || []) : (v ? [v] : []);
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].other && ids.indexOf(q.options[i].id) !== -1) return true;
    }
    return false;
  }

  function isNonEmpty(v) { return v != null && String(v).trim() !== ''; }

  /**
   * Validate answers against the survey structure.
   * answers (flat): q1: 'id' | ['id',..], q1_other: text, q8: '12', q11_cheap/_bargain/_expensive/_toocostly: '..', q11_never: true,
   *                 q12_region: 'id', q12_email: 'text'.
   * Returns [{qid, code}], codes: required | number | vwMissing | vw | email | max.
   */
  function validate(survey, answers) {
    var errors = [];
    survey.questions.forEach(function (q) {
      var v = answers[q.id];
      if (q.type === 'single') {
        if (q.required && !isNonEmpty(v)) errors.push({ qid: q.id, code: 'required' });
      } else if (q.type === 'multi') {
        var arr = v || [];
        if (q.required && arr.length === 0) errors.push({ qid: q.id, code: 'required' });
        else if (q.max && arr.length > q.max) errors.push({ qid: q.id, code: 'max' });
      } else if (q.type === 'number') {
        if (!isNonEmpty(v)) { if (q.required) errors.push({ qid: q.id, code: 'required' }); }
        else if (parseNumber(v) === null) errors.push({ qid: q.id, code: 'number' });
      } else if (q.type === 'vw') {
        if (answers[q.id + '_never']) return;
        var vals = {};
        q.fields.forEach(function (f) { vals[f] = answers[q.id + '_' + f]; });
        var r = vwCheck(vals);
        if (r === 'missing') errors.push({ qid: q.id, code: 'vwMissing' });
        else if (r === 'number') errors.push({ qid: q.id, code: 'number' });
        else if (r === 'order') errors.push({ qid: q.id, code: 'vw' });
      } else if (q.type === 'optional') {
        var em = answers[q.id + '_email'];
        if (isNonEmpty(em) && !looksLikeEmail(em)) errors.push({ qid: q.id, code: 'email' });
      }
    });
    return errors;
  }

  /** Number of required questions answered so far (for the progress bar). Returns {done, total}. */
  function progress(survey, answers) {
    var done = 0, total = 0;
    survey.questions.forEach(function (q) {
      if (!q.required) return;
      total++;
      var v = answers[q.id];
      if (q.type === 'single' && isNonEmpty(v)) done++;
      else if (q.type === 'multi' && v && v.length) done++;
      else if (q.type === 'number' && isNonEmpty(v)) done++;
      else if (q.type === 'vw') {
        if (answers[q.id + '_never']) { done++; return; }
        var all = q.fields.every(function (f) { return isNonEmpty(answers[q.id + '_' + f]); });
        if (all) done++;
      }
    });
    return { done: done, total: total };
  }

  /** One `key=value` line per answer, in question order. Only answered items appear. */
  function answerLines(survey, answers) {
    var lines = [];
    survey.questions.forEach(function (q) {
      var v = answers[q.id];
      if (q.type === 'single') {
        if (isNonEmpty(v)) lines.push(q.id + '=' + v);
        if (hasOther(q, answers) && isNonEmpty(answers[q.id + '_other'])) lines.push(q.id + '_other=' + cleanText(answers[q.id + '_other']));
      } else if (q.type === 'multi') {
        if (v && v.length) {
          var ordered = q.options.map(function (o) { return o.id; }).filter(function (id) { return v.indexOf(id) !== -1; });
          lines.push(q.id + '=' + ordered.join(','));
        }
        if (hasOther(q, answers) && isNonEmpty(answers[q.id + '_other'])) lines.push(q.id + '_other=' + cleanText(answers[q.id + '_other']));
      } else if (q.type === 'number') {
        var n = parseNumber(v);
        if (n !== null) lines.push(q.id + '=' + numText(n));
      } else if (q.type === 'vw') {
        if (answers[q.id + '_never']) { lines.push(q.id + '_never=1'); return; }
        q.fields.forEach(function (f) {
          var n2 = parseNumber(answers[q.id + '_' + f]);
          if (n2 !== null) lines.push(q.id + '_' + f + '=' + numText(n2));
        });
      } else if (q.type === 'optional') {
        if (isNonEmpty(answers[q.id + '_region'])) lines.push(q.id + '_region=' + answers[q.id + '_region']);
        if (isNonEmpty(answers[q.id + '_email'])) lines.push(q.id + '_email=' + cleanText(answers[q.id + '_email']));
      }
    });
    return lines;
  }

  /** Full machine-parsable text. meta: {survey, lang, src, version}. Lines end with \n. */
  function buildBody(meta, survey, answers) {
    var head = ['#' + SCHEMA, 'survey=' + meta.survey, 'lang=' + meta.lang];
    var src = sanitizeSrc(meta.src);
    if (src) head.push('src=' + src);
    head.push('version=' + String(meta.version || '').replace(/[^A-Za-z0-9._-]/g, ''));
    return head.concat(answerLines(survey, answers)).concat(['#CEK-END']).join('\n') + '\n';
  }

  /** mailto: URL. Returns {url, length, ok}; ok=false when longer than maxLen (caller falls back to copy / download). */
  function buildMailto(to, subject, body, maxLen) {
    var limit = maxLen || MAX_URL;
    var addr = String(to || '').trim().replace(/[^A-Za-z0-9@.+\-_]/g, encodeURIComponent);
    var url = 'mailto:' + addr + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(String(body).replace(/\r?\n/g, '\r\n'));
    return { url: url, length: url.length, ok: url.length <= limit };
  }

  function mailSubject(surveyId, lang) { return 'Colophon Edge Kit survey ' + surveyId + ' (' + lang + ')'; }

  function fileName(surveyId, lang) { return 'colophon-edge-kit-survey-' + surveyId + '-' + lang + '.txt'; }

  /** Options in display order: shuffled when q.randomize, anchored options ("Other", "None") stay last. rng: () => [0,1). */
  function orderOptions(q, rng) {
    var opts = q.options.slice();
    if (!q.randomize) return opts;
    var anchors = q.anchor || [];
    var free = opts.filter(function (o) { return anchors.indexOf(o.id) === -1; });
    var tail = opts.filter(function (o) { return anchors.indexOf(o.id) !== -1; });
    var r = rng || Math.random;
    for (var i = free.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = free[i]; free[i] = free[j]; free[j] = t;
    }
    return free.concat(tail);
  }

  var api = {
    SCHEMA: SCHEMA, MAX_URL: MAX_URL, MAX_OTHER: MAX_OTHER,
    sanitizeSrc: sanitizeSrc, parseNumber: parseNumber, vwCheck: vwCheck, getSurvey: getSurvey,
    looksLikeEmail: looksLikeEmail, cleanText: cleanText, validate: validate, progress: progress,
    answerLines: answerLines, buildBody: buildBody, buildMailto: buildMailto,
    mailSubject: mailSubject, fileName: fileName, orderOptions: orderOptions
  };

  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else { g.CEK_SURVEY_CORE = api; }
})(typeof globalThis !== 'undefined' ? globalThis : this);
