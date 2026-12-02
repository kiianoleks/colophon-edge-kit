/* Colophon Edge Kit - survey renderer (browser only). Builds the form from survey-data.js, validates, and prepares the
 * answers for sending WITHOUT a server: mailto: link, copy to clipboard, or .txt download.
 * Needs: config.js, common.js, survey-data.js, survey-core.js. No network, no cookies, no storage. */
(function () {
  'use strict';

  var D = window.CEK_SURVEY_DATA;
  var C = window.CEK_SURVEY_CORE;
  var body = document.body;
  var sid = body.getAttribute('data-survey');
  var lang = body.getAttribute('data-lang');
  var survey = D.surveys[sid];
  var text = D.text[lang].surveys[sid];
  var ui = D.ui[lang];
  var cfg = window.CEK_CONFIG || {};
  var form = document.getElementById('form');
  var uid = 0;

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'class') e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function fmt(s, p) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return p && p[k] != null ? p[k] : m; }); }
  function nid(p) { uid++; return p + '-' + uid; }
  function surveyEmail() { return cfg.SURVEY_EMAIL || 'REPLACE_BEFORE_PUBLISH@example.org'; }
  function srcTag() {
    try { return C.sanitizeSrc(new URLSearchParams(window.location.search).get('src')); } catch (e) { return ''; }
  }

  // ---------------------------------------------------------------- header texts
  document.getElementById('title').textContent = ui.surveyName[sid];
  document.getElementById('intro').textContent = text.intro;
  document.getElementById('privacy-text').textContent = text.privacy;
  document.getElementById('privacy-head').textContent = ui.privacyHead;

  // ---------------------------------------------------------------- build questions
  function qNumber(q) { return fmt(ui.qLabel, { n: q.id.replace(/\D/g, '') }); }

  function badge(required) {
    return el('span', { class: 'tag ' + (required ? 'tag-req' : 'tag-opt'), text: required ? ui.required : ui.optional });
  }

  function legend(q, qt, required) {
    var lg = el('legend', {}, [
      el('span', { class: 'qnum', text: qNumber(q) }),
      el('span', { class: 'qtext', text: ' ' + (qt.text || '') }),
      badge(required)
    ]);
    return lg;
  }

  function hintText(q, qt) {
    var parts = [];
    if (q.type === 'single') parts.push(ui.hintSingle);
    if (q.type === 'multi') parts.push(q.max ? fmt(ui.hintMax, { n: q.max }) : ui.hintMulti);
    if (qt.hint) parts.push(qt.hint.replace(/[.。]$/, '') + (lang === 'zh-Hans' ? '。' : '.'));
    return parts.join(' ');
  }

  function otherInput(q, optId) {
    return el('input', {
      type: 'text', class: 'other-text', maxlength: String(C.MAX_OTHER), hidden: 'hidden',
      placeholder: ui.otherPlaceholder, 'aria-label': ui.otherPlaceholder, 'data-other-for': q.id, autocomplete: 'off'
    });
  }

  function buildChoice(q, qt) {
    var fs = el('fieldset', { class: 'q', id: 'q-' + q.id, 'data-qid': q.id });
    fs.appendChild(legend(q, qt, q.required));
    var h = hintText(q, qt);
    if (h) fs.appendChild(el('p', { class: 'qhint', text: h }));
    var list = el('div', { class: 'opts' });
    var type = q.type === 'multi' ? 'checkbox' : 'radio';
    C.orderOptions(q).forEach(function (o) {
      var idx = q.options.indexOf(o);
      var label = qt.options[idx];
      var id = nid(q.id);
      var input = el('input', { type: type, name: q.id, value: o.id, id: id });
      var lab = el('label', { class: 'opt', for: id }, [input, el('span', { class: 'olabel', text: label + (o.other ? ui.otherLabelColon : '') })]);
      var row = el('div', { class: 'optrow' + (o.other ? ' optrow-other' : '') }, [lab]);
      if (o.other) row.appendChild(otherInput(q, o.id));
      list.appendChild(row);
    });
    fs.appendChild(list);
    fs.appendChild(el('p', { class: 'errmsg', role: 'alert', hidden: 'hidden' }));
    return fs;
  }

  function numberField(name, labelText, unitText) {
    var id = nid(name);
    var input = el('input', { type: 'number', inputmode: 'decimal', min: '0', step: 'any', id: id, name: name, autocomplete: 'off' });
    return el('div', { class: 'numfield' }, [
      el('label', { for: id, text: labelText }),
      el('div', { class: 'numwrap' }, [input, el('span', { class: 'unit', text: 'USD' })])
    ]);
  }

  function buildNumber(q, qt) {
    var fs = el('fieldset', { class: 'q', id: 'q-' + q.id, 'data-qid': q.id });
    fs.appendChild(legend(q, qt, q.required));
    fs.appendChild(numberField(q.id, ui.numberLabel));
    fs.appendChild(el('p', { class: 'errmsg', role: 'alert', hidden: 'hidden' }));
    return fs;
  }

  function buildVw(q, qt) {
    var fs = el('fieldset', { class: 'q q-vw', id: 'q-' + q.id, 'data-qid': q.id });
    fs.appendChild(legend(q, qt, q.required));
    q.fields.forEach(function (f, i) { fs.appendChild(numberField(q.id + '_' + f, qt.fields[i])); });
    var id = nid(q.id + '_never');
    var cb = el('input', { type: 'checkbox', id: id, name: q.id + '_never', value: '1' });
    fs.appendChild(el('div', { class: 'optrow' }, [el('label', { class: 'opt', for: id }, [cb, el('span', { class: 'olabel', text: qt.never })])]));
    fs.appendChild(el('p', { class: 'errmsg', role: 'alert', hidden: 'hidden' }));
    return fs;
  }

  function buildOptional(q, qt) {
    var fs = el('fieldset', { class: 'q', id: 'q-' + q.id, 'data-qid': q.id });
    fs.appendChild(legend(q, { text: '' }, false));
    fs.appendChild(el('p', { class: 'qsub', text: qt.region.text }));
    var list = el('div', { class: 'opts' });
    q.regionOptions.forEach(function (rid, i) {
      var id = nid(q.id + '_region');
      var input = el('input', { type: 'radio', name: q.id + '_region', value: rid, id: id });
      list.appendChild(el('div', { class: 'optrow' }, [el('label', { class: 'opt', for: id }, [input, el('span', { class: 'olabel', text: qt.region.options[i] })])]));
    });
    fs.appendChild(list);
    var eid = nid(q.id + '_email');
    fs.appendChild(el('div', { class: 'numfield' }, [
      el('label', { for: eid, text: qt.email.text }),
      el('input', { type: 'email', id: eid, name: q.id + '_email', autocomplete: 'off', maxlength: '120', class: 'emailin' })
    ]));
    fs.appendChild(el('p', { class: 'errmsg', role: 'alert', hidden: 'hidden' }));
    return fs;
  }

  survey.questions.forEach(function (q) {
    var qt = text.q[q.id];
    var node = q.type === 'number' ? buildNumber(q, qt) :
      q.type === 'vw' ? buildVw(q, qt) :
      q.type === 'optional' ? buildOptional(q, qt) : buildChoice(q, qt);
    form.appendChild(node);
  });

  // ---------------------------------------------------------------- collect answers from the DOM
  function collect() {
    var a = {};
    survey.questions.forEach(function (q) {
      var fs = document.getElementById('q-' + q.id);
      if (q.type === 'single') {
        var r = fs.querySelector('input[type=radio]:checked');
        if (r) a[q.id] = r.value;
        var ot = fs.querySelector('.other-text');
        if (ot) a[q.id + '_other'] = ot.value;
      } else if (q.type === 'multi') {
        a[q.id] = Array.prototype.map.call(fs.querySelectorAll('input[type=checkbox]:checked'), function (i) { return i.value; });
        var ot2 = fs.querySelector('.other-text');
        if (ot2) a[q.id + '_other'] = ot2.value;
      } else if (q.type === 'number') {
        var inp = fs.querySelector('input[type=number]');
        a[q.id] = inp.validity && inp.validity.badInput ? 'x' : inp.value;
      } else if (q.type === 'vw') {
        q.fields.forEach(function (f) {
          var i2 = fs.querySelector('input[name="' + q.id + '_' + f + '"]');
          a[q.id + '_' + f] = i2.validity && i2.validity.badInput ? 'x' : i2.value;
        });
        a[q.id + '_never'] = fs.querySelector('input[type=checkbox]').checked;
      } else if (q.type === 'optional') {
        var rr = fs.querySelector('input[type=radio]:checked');
        if (rr) a[q.id + '_region'] = rr.value;
        a[q.id + '_email'] = fs.querySelector('input[type=email]').value;
      }
    });
    return a;
  }

  // ---------------------------------------------------------------- behaviour: other boxes, exclusive, max, vw "never"
  function updateChoice(q) {
    var fs = document.getElementById('q-' + q.id);
    var boxes = fs.querySelectorAll('input[type=checkbox], input[type=radio]');
    var other = fs.querySelector('.other-text');
    if (other) {
      var otherOpt = q.options.filter(function (o) { return o.other; })[0];
      var on = fs.querySelector('input[value="' + otherOpt.id + '"]').checked;
      other.hidden = !on;
    }
    if (q.type === 'multi' && q.max) {
      var checked = fs.querySelectorAll('input[type=checkbox]:checked').length;
      Array.prototype.forEach.call(boxes, function (b) {
        b.disabled = !b.checked && checked >= q.max;
        b.parentNode.classList.toggle('is-disabled', b.disabled);
      });
    }
  }

  function onChange(ev) {
    var t = ev.target;
    var fs = t.closest ? t.closest('fieldset.q') : null;
    if (!fs) return;
    var q = survey.questions.filter(function (x) { return x.id === fs.getAttribute('data-qid'); })[0];
    if (q.type === 'multi' && q.exclusive && t.type === 'checkbox' && t.checked) {
      var boxes = fs.querySelectorAll('input[type=checkbox]');
      Array.prototype.forEach.call(boxes, function (b) {
        if (t.value === q.exclusive && b !== t) b.checked = false;
        if (t.value !== q.exclusive && b.value === q.exclusive) b.checked = false;
      });
    }
    if (q.type === 'single' || q.type === 'multi') updateChoice(q);
    if (q.type === 'vw') {
      var never = fs.querySelector('input[type=checkbox]').checked;
      Array.prototype.forEach.call(fs.querySelectorAll('input[type=number]'), function (i) { i.disabled = never; });
    }
    clearError(fs);
    updateProgress();
  }

  form.addEventListener('change', onChange);
  form.addEventListener('input', onChange);

  // ---------------------------------------------------------------- progress
  var bar = document.getElementById('bar-fill');
  var barText = document.getElementById('bar-text');
  function updateProgress() {
    var p = C.progress(survey, collect());
    bar.style.width = (p.total ? Math.round(100 * p.done / p.total) : 0) + '%';
    barText.textContent = fmt(ui.progress, { done: p.done, total: p.total });
    document.getElementById('bar').setAttribute('aria-valuenow', String(p.done));
    document.getElementById('bar').setAttribute('aria-valuemax', String(p.total));
  }

  // ---------------------------------------------------------------- errors
  var ERR = { required: 'errRequired', number: 'errNumber', vwMissing: 'errVwMissing', vw: 'errVw', email: 'errEmail', max: 'errRequired' };
  function clearError(fs) {
    fs.classList.remove('has-error');
    var m = fs.querySelector('.errmsg');
    if (m) { m.hidden = true; m.textContent = ''; }
  }
  function showErrors(errors) {
    Array.prototype.forEach.call(form.querySelectorAll('fieldset.q'), clearError);
    errors.forEach(function (e) {
      var fs = document.getElementById('q-' + e.qid);
      fs.classList.add('has-error');
      var m = fs.querySelector('.errmsg');
      m.textContent = ui[ERR[e.code]];
      m.hidden = false;
    });
    var summary = document.getElementById('summary');
    summary.textContent = errors.length ? ui.errSummary : '';
    summary.hidden = !errors.length;
    if (errors.length) {
      var first = document.getElementById('q-' + errors[0].qid);
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // ---------------------------------------------------------------- send / copy / download
  var status = document.getElementById('status');
  var preview = document.getElementById('preview');
  var previewBox = document.getElementById('preview-box');
  document.getElementById('preview-title').textContent = ui.previewTitle;

  function setStatus(msg, kind) {
    status.textContent = msg;
    status.className = 'status' + (kind ? ' status-' + kind : '');
    status.hidden = !msg;
  }

  function prepare() {
    var answers = collect();
    var errors = C.validate(survey, answers);
    showErrors(errors);
    if (errors.length) { setStatus('', ''); return null; }
    var bodyText = C.buildBody({ survey: sid, lang: lang, src: srcTag(), version: cfg.SITE_VERSION }, survey, answers);
    preview.value = bodyText;
    preview.rows = Math.min(24, bodyText.split('\n').length + 1);
    previewBox.hidden = false;
    return bodyText;
  }

  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return legacyCopy(); });
    }
    return Promise.resolve(legacyCopy());
  }
  function legacyCopy() {
    try {
      preview.focus();
      preview.select();
      preview.setSelectionRange(0, preview.value.length);
      return !!document.execCommand('copy');
    } catch (e) { return false; }
  }

  document.getElementById('btn-mail').addEventListener('click', function () {
    var t = prepare();
    if (!t) return;
    var m = C.buildMailto(surveyEmail(), C.mailSubject(sid, lang), t);
    if (!m.ok) { setStatus(fmt(ui.mailTooLong, { email: surveyEmail() }), 'warn'); return; }
    setStatus(ui.mailOpened, 'ok');
    window.location.href = m.url;
  });

  document.getElementById('btn-copy').addEventListener('click', function () {
    var t = prepare();
    if (!t) return;
    copyText(t).then(function (ok) {
      setStatus(ok ? fmt(ui.copied, { email: surveyEmail() }) : ui.copyFailed, ok ? 'ok' : 'warn');
    });
  });

  document.getElementById('btn-download').addEventListener('click', function () {
    var t = prepare();
    if (!t) return;
    var name = C.fileName(sid, lang);
    try {
      var blob = new Blob([t], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    } catch (e) {
      var a2 = document.createElement('a');
      a2.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(t);
      a2.download = name;
      a2.click();
    }
    setStatus(fmt(ui.downloaded, { email: surveyEmail() }), 'ok');
  });

  // static labels for the send block
  document.getElementById('send-title').textContent = ui.sendTitle;
  document.getElementById('anon-note').textContent = ui.anonNote;
  document.getElementById('copy-help').textContent = fmt(ui.copyHelp, { email: surveyEmail() });
  document.getElementById('btn-mail').textContent = ui.btnMail;
  document.getElementById('btn-copy').textContent = ui.btnCopy;
  document.getElementById('btn-download').textContent = ui.btnDownload;

  // keep ?src= on the language links
  var src = srcTag();
  if (src) {
    Array.prototype.forEach.call(document.querySelectorAll('a[data-keep-src]'), function (a) {
      var href = a.getAttribute('href');
      if (href && !/[?#]/.test(href)) a.setAttribute('href', href + '?src=' + encodeURIComponent(src));
    });
  }

  updateProgress();
})();
